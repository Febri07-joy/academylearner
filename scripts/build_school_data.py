"""Ambil data SMA Top 1000 UTBK 2022 dari tabel LTMPT dan simpan sebagai JSON."""

from __future__ import annotations

import asyncio
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from playwright.async_api import async_playwright


# File ini diasumsikan berada di project/scripts/build_school_data.py
ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "pages" / "sma" / "data" / "top-1000-utbk-2022.json"

BASE_URL = "https://www.ltmpt.ac.id/top-1000-sekolah-sub"
SOURCE_URL = f"{BASE_URL}/site/index"
TOTAL_PAGES = 10


def clean(value: str) -> str:
    return re.sub(r"\s+", " ", value or "").strip()


async def collect_schools() -> list[dict[str, Any]]:
    schools_by_npsn: dict[str, dict[str, Any]] = {}

    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch()

        try:
            page = await browser.new_page(locale="id-ID")

            for page_number in range(1, TOTAL_PAGES + 1):
                url = (
                    SOURCE_URL
                    if page_number == 1
                    else f"{BASE_URL}/page-{page_number}-per-page-100"
                )

                print(f"Membaca halaman {page_number}/{TOTAL_PAGES}...")
                await page.goto(url, wait_until="domcontentloaded", timeout=60_000)
                await page.locator("table tr td").first.wait_for(timeout=20_000)

                rows = await page.locator("table tr").evaluate_all(
                    """trs => trs.map(tr =>
                      Array.from(tr.querySelectorAll('td'))
                        .map(td => (td.innerText || '').trim())
                    ).filter(cells => cells.length >= 8)"""
                )

                if not rows:
                    raise RuntimeError(
                        f"Tabel ranking tidak terbaca di halaman {page_number}."
                    )

                for cells in rows:
                    try:
                        rank = int(clean(cells[0]).replace(".", ""))
                    except (ValueError, IndexError):
                        continue

                    # Kolom tabel LTMPT: rank, ..., NPSN, nama, nilai,
                    # provinsi, kota/kabupaten, jenis sekolah.
                    school_type = clean(cells[7]).upper()
                    if school_type != "SMA":
                        continue

                    npsn = clean(cells[2])
                    name = re.sub(
                        r"\s*More\.\.\s*$",
                        "",
                        clean(cells[3]),
                        flags=re.IGNORECASE,
                    )

                    if not npsn.isdigit() or not name or not 1 <= rank <= 1000:
                        continue

                    schools_by_npsn.setdefault(
                        npsn,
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
                        },
                    )
        finally:
            await browser.close()

    schools = sorted(schools_by_npsn.values(), key=lambda school: school["rank"])

    # Cegah file kosong atau rusak menimpa data yang sudah ada.
    if len(schools) < 500:
        raise RuntimeError(
            f"Hanya {len(schools)} SMA yang terbaca. "
            "File JSON lama tidak ditimpa."
        )

    return schools


async def main() -> None:
    schools = await collect_schools()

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

    print(f"Berhasil menyimpan {len(schools)} SMA ke:")
    print(OUTPUT)


if __name__ == "__main__":
    asyncio.run(main())
