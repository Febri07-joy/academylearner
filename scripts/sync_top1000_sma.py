"""Build the FJIS school search data from the public LTMPT UTBK 2022 table."""

from __future__ import annotations

import asyncio
import json
import re
from datetime import datetime, timezone
from pathlib import Path

from playwright.async_api import async_playwright


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "pages/sma/data/top-1000-utbk-2022.json"
BASE_URL = "https://www.ltmpt.ac.id/top-1000-sekolah-sub"
SOURCE_URL = BASE_URL + "/site/index"


def clean(value: str) -> str:
    return re.sub(r"\s+", " ", value or "").strip()


async def collect() -> list[dict[str, str | int]]:
    all_rows: list[dict[str, str | int]] = []

    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch()
        page = await browser.new_page(locale="id-ID")

        for page_number in range(1, 11):
            url = (
                SOURCE_URL
                if page_number == 1
                else f"{BASE_URL}/page-{page_number}-per-page-100"
            )

            await page.goto(
                url,
                wait_until="domcontentloaded",
                timeout=60_000,
            )
            await page.locator("table tr").first.wait_for(timeout=20_000)
            await page.wait_for_timeout(700)

            rows = await page.locator("table tr").evaluate_all(
                """trs => trs.map(tr => Array.from(tr.querySelectorAll('td'))
                  .map(td => (td.innerText || '').trim()))
                  .filter(cells => cells.length >= 8)"""
            )

            if not rows:
                raise RuntimeError(
                    f"Tabel ranking tidak terbaca pada halaman {page_number}."
                )

            for cells in rows:
                try:
                    rank = int(clean(cells[0]).replace(".", ""))
                except ValueError:
                    continue

                kind = clean(cells[7]).upper()
                if kind != "SMA":
                    continue

                name = re.sub(
                    r"\s*More\.\.\s*$",
                    "",
                    clean(cells[3]),
                    flags=re.IGNORECASE,
                )
                npsn = clean(cells[2])

                if (
                    not name
                    or not npsn
                    or not npsn.isdigit()
                    or not 1 <= rank <= 1000
                ):
                    continue

                all_rows.append(
                    {
                        "rank": rank,
                        "npsn": npsn,
                        "name": name,
                        "score": clean(cells[4]),
                        "province": re.sub(
                            r"^Prov\.\s*",
                            "",
                            clean(cells[5]),
                            flags=re.IGNORECASE,
                        ),
                        "city": clean(cells[6]),
                        "type": "SMA",
                    }
                )

        await browser.close()

    unique: dict[str, dict[str, str | int]] = {}

    for row in all_rows:
        unique.setdefault(str(row["npsn"]), row)

    schools = sorted(
        unique.values(),
        key=lambda row: int(row["rank"]),
    )

    if len(schools) < 500:
        raise RuntimeError(
            f"Hanya {len(schools)} SMA yang terbaca. "
            "Data lama tidak akan ditimpa; periksa perubahan situs sumber."
        )

    return schools


async def main() -> None:
    schools = await collect()

    payload = {
        "title": "Top 1000 Sekolah Berdasarkan Nilai UTBK 2022 — SMA",
        "source": "LTMPT",
        "sourceUrl": SOURCE_URL,
        "updatedAt": (
            datetime.now(timezone.utc)
            .isoformat(timespec="seconds")
            .replace("+00:00", "Z")
        ),
        "rankingYear": 2022,
        "schools": schools,
    }

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(f"Data ranking UTBK 2022 diperbarui: {len(schools)} SMA.")


if __name__ == "__main__":
    asyncio.run(main())
