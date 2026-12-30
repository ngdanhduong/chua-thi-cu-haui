# HANDOFF — Onthiez HaUI Dataset & Chùa Thi Cử HaUI Website (20/20 Complete)

## Measured Facts (verified directly in this session)
- All **20 / 20** HaUI courses from `https://www.onthiez.com/khoa-hoc?category_id=324` (`0₫ / 150 days`) have been activated, extracted via `GET /get-lesson-detail?id=<sectionId>` (without opening `/bai-tap/hoc-ly-thuyet.<id>` or `/lam-bai-tap`), decoded losslessly with `lzssB64` / `decode_chunks.py`, merged into `raw_haui_all_20.json`, and normalized into `out/`.
- **Totals in `out/` (`report.json` + direct check):**
  - `courses_total`: `20` (`courses_ok`: `20`, `courses_non_ok`: `[]`)
  - `sections_total`: `243`
  - `theory_lessons_total`: `396` (`theory_empty`: 1 item from source — `208:5700:16562` *"Tự luận từ đề thi thật (update 2026)"*)
  - `exercises_total`: `127` (metadata only; quiz HTML not fetched to protect the 6-attempt limit)
  - `total_html_chars`: `5,045,081`
  - `assets_referenced`: `419` (`334` downloaded + `84` cached = **`418` real files, `71,999,473` bytes**)
  - `assets_failed`: 1 broken source URL in Onthiez HTML (`https://www.onthiez.com/1`, `http_404`, inside `204:10575` alongside its valid PNG `assets/204/1747220005-image_e081eaa4.png`)
- Duplicate-slug courses `279` (*Kinh tế vĩ mô*, 9 sections) and `278` (*Kinh tế vi mô*, 10 sections) are cleanly separated by `course_id` (`279-haui-kinh-te-vi-mo`, `278-haui-kinh-te-vi-mo`).
- Local website **Chùa Thi Cử HaUI** is served by `serve.py --port 8787` (`http://127.0.0.1:8787/`), reading `out/catalog.json` live with `Cache-Control: no-store`.

## Key Files in `C:\Users\ADMIN\.gemini\antigravity\scratch\onthiez-haui`
- `raw_haui_all_20.json` — merged raw export for all 20 courses
- `out/` — website-ready dataset (`catalog.json`, `courses/*.json`, `search_index.json`, `exercises.json`, `markdown/`, `html/`, `assets/`, `report.json`)
- `serve.py`, `web/index.html`, `web/styles.css`, `web/app.js` — Chùa Thi Cử HaUI web app
- `courses_haui.json`, `export_from_browser.js`, `export_remaining_14.js`, `merge_exports.py`, `process_export.py`, `README.md`

## Known Gaps / Follow-ups
- The `127` interactive quiz items (`is_exercise: true`) currently store metadata only (title, question count, source link) to avoid spending the 6-attempt limit on Onthiez.
- `web/` has not yet been tested at a `390px` mobile viewport.
