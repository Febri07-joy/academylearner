"""Collect current, dated listings from SatuBeasiswa into the FJIS feed.

This collector reads only public listing pages. It does not log in, bypass a
captcha, or invent missing dates. Listings without a parseable future deadline
are skipped so they cannot be mislabeled as open.
"""

from __future__ import annotations

import asyncio
import json
import re
from datetime import date, datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from playwright.async_api import async_playwright


ROOT = Path(__file__).resolve().parents[1]
FEED_PATH = ROOT / "pages/kuliah/sources/scholarship-feed.json"
LISTING_URL = "https://satubeasiswa.kemdiktisaintek.go.id/beasiswa"
WIB = ZoneInfo("Asia/Jakarta")
MONTHS = {
    "januari": 1, "january": 1,
    "februari": 2, "february": 2,
    "maret": 3, "march": 3,
    "april": 4,
    "mei": 5, "may": 5,
    "juni": 6, "june": 6,
    "juli": 7, "july": 7,
    "agustus": 8, "august": 8,
    "september": 9,
    "oktober": 10, "october": 10,
    "november": 11,
    "desember": 12, "december": 12,
}


def normalize_name(value: str) -> str:
    return re.sub(r"\s+", " ", value.casefold()).strip()


def parse_deadline(text: str) -> str | None:
    match = re.search(
        r"(?:batas\s*pendaftaran|deadline)\s*:?\s*"
        r"(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})",
        text,
        flags=re.IGNORECASE,
    )
    if not match:
        return None

    day = int(match.group(1))
    month = MONTHS.get(match.group(2).casefold())
    year = int(match.group(3))
    if month is None:
        return None

    try:
        return date(year, month, day).isoformat()
    except ValueError:
        return None


async def collect_cards() -> list[dict[str, str]]:
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch()
        page = await browser.new_page(locale="id-ID")
        await page.goto(LISTING_URL, wait_until="domcontentloaded", timeout=60_000)
        await page.wait_for_timeout(2_000)

        # SatuBeasiswa loads a subset first; scroll/click its public load-more
        # control until the result count stops increasing or the page is done.
        stable_rounds = 0
        previous_count = 0
        for _ in range(80):
            current_count = await page.locator("a[href*='/beasiswa/']").count()
            if current_count == previous_count:
                stable_rounds += 1
            else:
                stable_rounds = 0
                previous_count = current_count

            if stable_rounds >= 4:
                break

            more = page.get_by_role(
                "button",
                name=re.compile(r"(lebih|lainnya|muat|load more)", re.IGNORECASE),
            )
            try:
                if await more.count() and await more.first.is_visible() and await more.first.is_enabled():
                    await more.first.click(timeout=2_000)
                else:
                    await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            except Exception:
                await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            await page.wait_for_timeout(1_000)

        cards = await page.locator("a[href*='/beasiswa/']").evaluate_all(
            """anchors => {
              const result = [];
              const seen = new Set();
              for (const anchor of anchors) {
                const url = new URL(anchor.href);
                if (!/^\\/beasiswa\\/[^/]+$/.test(url.pathname)) continue;
                if (seen.has(url.href)) continue;
                seen.add(url.href);

                let chosen = null;
                for (let node = anchor; node && node !== document.body; node = node.parentElement) {
                  const text = (node.innerText || '').trim();
                  if (text.length > 1800) break;
                  if (text.includes('Batas Pendaftaran') || text.includes('Deadline')) {
                    chosen = node;
                    break;
                  }
                }
                if (!chosen) continue;
                const text = (chosen.innerText || '').trim();
                const lines = text.split(/\\r?\\n/).map(line => line.trim()).filter(Boolean);
                result.push({ url: url.href, lines, text });
              }
              return result;
            }"""
        )
        await browser.close()

    parsed: list[dict[str, str]] = []
    seen_names: set[str] = set()
    today = datetime.now(WIB).date()

    for card in cards:
        lines = card.get("lines", [])
        text = card.get("text", "")
        status_index = next(
            (i for i, line in enumerate(lines) if line.casefold() in {"dibuka", "belum dimulai", "selesai"}),
            None,
        )
        if status_index is None or lines[status_index].casefold() != "dibuka":
            continue

        # The public card structure is status, title, provider, level,
        # location, funding, deadline. If it does not match, skip safely.
        fields = lines[status_index + 1 : status_index + 6]
        if len(fields) < 5:
            continue
        name, organization, level, location, funding = fields
        deadline = parse_deadline(text)
        if not deadline or date.fromisoformat(deadline) < today:
            continue

        key = normalize_name(name)
        if not key or key in seen_names:
            continue
        seen_names.add(key)

        parsed.append({
            "id": "satubeasiswa-" + re.sub(r"[^a-z0-9]+", "-", key).strip("-"),
            "name": name,
            "organization": organization,
            "level": level,
            "location": location,
            "funding": funding,
            "period": deadline[:4],
            "start": "",
            "deadline": deadline,
            "description": "Peluang ini tercantum di portal SatuBeasiswa. Buka detail untuk membaca ketentuan dan tautan pendaftaran resmi.",
            "requirements": [],
            "benefit": "Lihat detail dan ketentuan resmi penyelenggara.",
            "applyUrl": card["url"],
            "infoUrl": card["url"],
            "linkType": "directory",
            "source": "SatuBeasiswa",
        })

    if not parsed:
        raise RuntimeError(
            "Tidak ditemukan kartu Dibuka dengan deadline yang terbaca. "
            "Feed lama dibiarkan utuh agar kegagalan pengambilan tidak menghapus data."
        )
    return parsed


def merge_feed(incoming: list[dict[str, str]]) -> bool:
    if not FEED_PATH.exists():
        raise FileNotFoundError(f"Feed tidak ditemukan: {FEED_PATH}")

    feed = json.loads(FEED_PATH.read_text(encoding="utf-8"))
    existing = feed.get("scholarships", [])
    if not isinstance(existing, list):
        raise ValueError("Isi 'scholarships' pada feed harus berupa daftar.")
    # Update in place by first matching name so duplicate legacy records are
    # preserved; never rebuild the feed through a dict that drops old entries.
    positions: dict[str, int] = {}
    for index, item in enumerate(existing):
        if isinstance(item, dict):
            positions.setdefault(normalize_name(item.get("name", "")), index)
    merged_items = list(existing)
    changed = False

    for item in incoming:
        key = normalize_name(item["name"])
        index = positions.get(key)
        if index is not None:
            previous = merged_items[index]
            merged = {**previous, **item}
            # Keep richer locally maintained details and direct official links.
            for field in ("description", "requirements", "benefit"):
                if previous.get(field):
                    merged[field] = previous[field]
            if previous.get("linkType") == "official" and previous.get("applyUrl"):
                merged["applyUrl"] = previous["applyUrl"]
            if merged != previous:
                merged_items[index] = merged
                changed = True
        else:
            positions[key] = len(merged_items)
            merged_items.append(item)
            changed = True

    if not changed:
        print(f"Tidak ada perubahan. SatuBeasiswa terbaca: {len(incoming)} item.")
        return False

    feed["version"] = max(int(feed.get("version", 0)), 1) + 1
    feed["updatedAt"] = datetime.now(ZoneInfo("UTC")).isoformat(timespec="seconds").replace("+00:00", "Z")
    feed["source"] = feed.get("source") or "FJIS Academy — sumber beasiswa publik"
    feed["scholarships"] = merged_items
    FEED_PATH.write_text(json.dumps(feed, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Feed diperbarui. Item baru/berubah: {len(incoming)}; total: {len(feed['scholarships'])}.")
    return True


async def main() -> None:
    incoming = await collect_cards()
    merge_feed(incoming)


if __name__ == "__main__":
    asyncio.run(main())
