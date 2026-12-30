#!/usr/bin/env python3
"""Merge multiple Onthiez raw export JSON files (deduplicating by course_id)."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def merge_raw_exports(inputs: list[Path], output: Path) -> dict[str, Any]:
    by_id: dict[int, dict[str, Any]] = {}
    order: list[int] = []
    source = "https://www.onthiez.com/khoa-hoc?category_id=324"
    exported_at = None

    for path in inputs:
        doc = json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(doc, dict) or not isinstance(doc.get("courses"), list):
            raise ValueError(f"Invalid export JSON: {path}")
        source = doc.get("source") or source
        exported_at = doc.get("exported_at") or exported_at
        for course in doc["courses"]:
            if not isinstance(course, dict) or "course_id" not in course:
                continue
            cid = int(course["course_id"])
            if cid not in by_id:
                order.append(cid)
                by_id[cid] = course
            else:
                # Prefer a non-empty 'ok' record over partial/failed/empty records.
                existing = by_id[cid]
                new_ok = course.get("status") == "ok" and bool(course.get("sections"))
                old_ok = existing.get("status") == "ok" and bool(existing.get("sections"))
                if new_ok and (not old_ok or len(course.get("sections") or []) >= len(existing.get("sections") or [])):
                    by_id[cid] = course

    merged_courses = [by_id[cid] for cid in order]
    ok_count = sum(1 for c in merged_courses if c.get("status") == "ok")
    out_doc = {
        "schema_version": 1,
        "source": source,
        "exported_at": exported_at,
        "status": "completed" if ok_count == len(merged_courses) and len(merged_courses) == 20 else "partial",
        "stopped_reason": None,
        "courses": merged_courses,
    }
    output.parent.mkdir(parents=True, exist_ok=True)
    tmp = output.with_suffix(output.suffix + ".tmp")
    tmp.write_text(json.dumps(out_doc, ensure_ascii=False, indent=2), encoding="utf-8", newline="\n")
    tmp.replace(output)
    return {
        "output": str(output),
        "courses_merged": len(merged_courses),
        "courses_ok": ok_count,
        "course_ids": order,
    }


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description="Merge Onthiez raw export JSON files by course_id.")
    parser.add_argument("inputs", nargs="+", type=Path, help="Input raw JSON files (later 'ok' records override weaker ones)")
    parser.add_argument("--out", type=Path, required=True, help="Output merged raw JSON path")
    args = parser.parse_args(argv)
    for p in args.inputs:
        if not p.is_file():
            print(f"Error: missing input {p}", file=sys.stderr)
            return 1
    summary = merge_raw_exports(args.inputs, args.out)
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
