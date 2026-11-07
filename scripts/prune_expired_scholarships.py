"""Remove scholarship records 30 days after their deadline (Asia/Jakarta)."""

from __future__ import annotations

import json
import re
from datetime import datetime, time, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo


ROOT = Path(__file__).resolve().parents[1]
FEED = ROOT / "pages/kuliah/sources/scholarship-feed.json"
LOCAL_JS = ROOT / "pages/kuliah/sources/scholarships-kuliah-aktif.js"
TZ = ZoneInfo("Asia/Jakarta")
RETENTION = timedelta(days=30)


def expired(item: dict, now: datetime) -> bool:
    value = item.get("deadline")
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        return False  # No valid deadline: leave it for manual review.
    try:
        deadline = datetime.combine(
            datetime.strptime(value, "%Y-%m-%d").date(),
            time(23, 59, 59, 999999),
            tzinfo=TZ,
        )
    except ValueError:
        return False
    return now > deadline + RETENTION


def parse_js_array(text: str) -> tuple[str, list[dict], str]:
    marker = "window.SCHOLARSHIPS_KULIAH ="
    if marker not in text:
        raise ValueError(f"Tidak menemukan {marker!r} pada file data lokal")
    before, remainder = text.split(marker, 1)
    start = remainder.find("[")
    if start < 0:
        raise ValueError("Array data beasiswa tidak ditemukan")

    depth = 0
    quoted = False
    escaped = False
    end = None
    for index in range(start, len(remainder)):
        char = remainder[index]
        if quoted:
            if escaped:
                escaped = False
            elif char == "\\":
                escaped = True
            elif char == '"':
                quoted = False
            continue
        if char == '"':
            quoted = True
        elif char == "[":
            depth += 1
        elif char == "]":
            depth -= 1
            if depth == 0:
                end = index
                break
    if end is None:
        raise ValueError("Array data beasiswa tidak tertutup dengan benar")

    raw = remainder[start : end + 1]
    raw = re.sub(r",\s*([}\]])", r"\1", raw)
    records = json.loads(raw)
    if not isinstance(records, list) or any(not isinstance(row, dict) for row in records):
        raise ValueError("Format data lokal bukan array objek beasiswa")
    suffix = remainder[end + 1 :]
    return before + marker + "\n", records, suffix


def main() -> None:
    now = datetime.now(TZ)
    changed = False

    feed = json.loads(FEED.read_text(encoding="utf-8"))
    feed_rows = feed.get("scholarships", [])
    kept_feed = [row for row in feed_rows if not expired(row, now)]
    if len(kept_feed) != len(feed_rows):
        feed["scholarships"] = kept_feed
        feed["updatedAt"] = (
            now.astimezone(ZoneInfo("UTC"))
            .isoformat(timespec="seconds")
            .replace("+00:00", "Z")
        )
        FEED.write_text(
            json.dumps(feed, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
        changed = True
        print(
            f"Feed: menghapus "
            f"{len(feed_rows) - len(kept_feed)} beasiswa kedaluwarsa."
        )

    original = LOCAL_JS.read_text(encoding="utf-8")
    prefix, local_rows, suffix = parse_js_array(original)
    kept_local = [row for row in local_rows if not expired(row, now)]
    if len(kept_local) != len(local_rows):
        body = json.dumps(kept_local, ensure_ascii=False, indent=2)
        LOCAL_JS.write_text(prefix + body + suffix, encoding="utf-8")
        changed = True
        print(
            f"Data lokal: menghapus "
            f"{len(local_rows) - len(kept_local)} beasiswa kedaluwarsa."
        )

    if not changed:
        print("Tidak ada beasiswa yang melewati masa simpan 30 hari.")


if __name__ == "__main__":
    main()
