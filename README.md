# Chùa Thi Cử HaUI — Đi chùa thắp hương, gieo quẻ ôn thi

Website **đi chùa thắp hương lấy tài liệu môn thi** + **gieo quẻ (lắc ống xăm) rút câu hỏi ôn lại** sau mỗi bài học, đọc trực tiếp **20/20 môn HaUI** (`243` chương, `396` bài lý thuyết, `127` mục trắc nghiệm, `418` sơ đồ & ảnh) từ `out/catalog.json`.

## Chạy website cục bộ

Không cần cài npm hay pip (chỉ cần Python 3.12+):

```powershell
python serve.py --port 8787
```

Mở trình duyệt tại `http://127.0.0.1:8787/`.

### Tính năng chính
- **Ban thờ & thắp hương:** chọn môn thi (hoặc **Xin quẻ ngẫu nhiên**), nhập lời khấn, châm 3 nén nhang kèm khói `<canvas>` và tiếng chuông chùa tổng hợp bằng Web Audio để nhận sớ quẻ tài liệu.
- **Trình đọc tài liệu Giấy Dó / Nền Đêm:** sidebar cây chương có lọc nhanh, thanh tiến độ & đánh dấu **Đã ôn ✓**, mục lục tự động, phóng to ảnh (lightbox), cỡ chữ `A-`/`A+`, in/lưu PDF qua `@media print`.
- **Gieo quẻ ôn bài (ống xăm SVG):** tự động lắc và rút 1 quẻ có câu hỏi trích trực tiếp từ chính bài vừa học (`2,191` câu trên `396` bài: Đúng/Sai từ đề thi, trắc nghiệm định nghĩa 4 đáp án, điền khuyết/flashcard), chấm điểm ngay kèm trích dẫn gốc và lưu chuỗi trả lời đúng trong `localStorage`.
- **Tìm kiếm toàn kho không dấu (`Ctrl+K`):** tìm xuyên suốt `out/search_index.json`.

---

# Bộ xuất dữ liệu ôn thi HaUI từ Ôn thi EZ

Bộ công cụ gồm 3 file chính trong thư mục này:

- `courses_haui.json`: danh sách 20 khóa học HaUI (`category_id=324`) đã kiểm tra ngày `2026-12-29`.
- `export_from_browser.js`: script chạy trong DevTools Console trên tab `https://www.onthiez.com` đã đăng nhập để lấy dữ liệu bằng `GET /get-lesson-detail?id=<sectionId>` (không mở `/bai-tap/hoc-ly-thuyet.<id>` nên không tốn giới hạn 15 lượt xem/bài).
- `process_export.py`: script Python 3.12 thuần stdlib để chuẩn hóa `onthiez_haui_raw.json` thành dataset sạch cho website (`catalog.json`, `courses/*.json`, `search_index.json`, `exercises.json`, Markdown, HTML, và tùy chọn tải ảnh).

## Cảnh báo quan trọng trước khi chạy

- Theo popup trên trang `/tong-quan`, Onthiez giới hạn tối đa **2 thiết bị/tài khoản** (1 máy tính + 1 điện thoại); đăng nhập trên thiết bị thứ 3 sẽ bị khóa tài khoản. Hãy mở DevTools ngay trên **trình duyệt đang đăng nhập sẵn trên máy tính này**, không đăng nhập thêm thiết bị mới.
- Mặc định `EXPORT_QUIZZES = false` để không làm tụt số lượt làm bài trắc nghiệm (mỗi bài chỉ có 6 lượt). Khi cần xuất HTML thô của các bài trắc nghiệm, tự đổi thành `true` trong `CONFIG`.
- Lưu ý: Hai khóa `279` (*Kinh tế vĩ mô*) và `278` (*Kinh tế vi mô*) đều dùng slug `haui-kinh-te-vi-mo`, nên toàn bộ file đầu ra đều gắn tiền tố `course_id` (`279-haui-kinh-te-vi-mo`, `278-haui-kinh-te-vi-mo`).

## Bước 1: Xuất file `onthiez_haui_raw.json` từ trình duyệt

1. Mở tab `https://www.onthiez.com/khoa-hoc?category_id=324` trên đúng trình duyệt đã đăng nhập.
2. Bấm `F12` → chọn tab **Console**. (Nếu Chrome/Edge chặn paste, gõ `allow pasting` rồi Enter trước.)
3. Copy toàn bộ nội dung file `export_from_browser.js`, dán vào Console và nhấn Enter.
4. Script sẽ:
   - Quét đủ 20 khóa (và tự ghép thêm nếu danh mục có khóa mới).
   - Với khóa chưa kích hoạt: chỉ gửi kích hoạt khi nút là **"Kích hoạt miễn phí"** và phản hồi `/course/beforeBuy` xác nhận **`0 đồng`** (không có số tiền khác 0).
   - Gọi `GET /get-lesson-detail?id=<sectionId>` tuần tự với độ trễ `450ms` và tự động tải xuống `onthiez_haui_raw.json` khi chạy xong.
5. Điều khiển nhanh trong lúc chạy:
   - Dừng an toàn sau request hiện tại: `window.__ONTHIEZ_STOP__ = true`
   - Tải lại dữ liệu đã lấy được bất kỳ lúc nào: `window.__ONTHIEZ_DOWNLOAD__()`

## Bước 2: Chuẩn hóa dữ liệu cho website

Chạy Python (không cần cài thêm thư viện):

```powershell
cd C:\Users\ADMIN\.gemini\antigravity\scratch\onthiez-haui
python process_export.py "$env:USERPROFILE\Downloads\onthiez_haui_raw.json" --out out --download-assets
```

Bỏ cờ `--download-assets` nếu chỉ muốn giữ nguyên link ảnh gốc.

## Cấu trúc thư mục đầu ra (`out/`)

- `catalog.json`: danh mục khóa học, chương và bài học (phù hợp làm sidebar/menu/routing).
- `courses/<course_id>-<slug>.json`: nội dung đầy đủ của từng khóa (`content_html`, `content_md`, `content_text`, `images`, `links`, `media`).
- `search_index.json`: danh sách phẳng để dựng tìm kiếm full-text (Fuse.js, MiniSearch, SQLite FTS).
- `exercises.json`: danh sách các bài trắc nghiệm (`is_exercise: true`) và số câu hỏi.
- `markdown/<course_id>-<slug>/<stt>-<chuong>/<stt>-<id>-<bai>.md`: file Markdown có YAML frontmatter.
- `html/<course_id>-<slug>/<stt>-<chuong>/<stt>-<id>-<bai>.html`: file HTML độc lập.
- `assets/<course_id>/`: ảnh và media đã tải về (nếu bật `--download-assets`).
- `report.json`: thống kê số khóa thành công/lỗi, số chương, số bài, số bài rỗng, số ảnh tải được/thất bại.

## Các phần chưa được xác minh thực tế trên live site

- **Payload của `POST /course/beforeBuy` và `POST /course/buy`:** sandbox trình duyệt trước đó ẩn thẻ `<script>`, nên script suy luận kiểu gửi form-urlencoded với `_token`, `course_id` và header `X-CSRF-TOKEN` từ `<input type="hidden">` và `<meta name="csrf-token">`. Nếu khóa nào trả về lỗi ở bước kích hoạt, hãy bấm "Kích hoạt miễn phí" thủ công trên web rồi chạy lại với `CONFIG.COURSE_IDS = [id_khoa_do]`.
- **Cấu trúc câu hỏi trắc nghiệm khi `EXPORT_QUIZZES = true`:** trang `/bai-tap/lesson/<slug>.<id>/lam-bai-tap` chỉ render 1 câu/lần và nạp các câu còn lại từ script inline chưa đọc được trong sandbox; đáp án đúng cũng không xuất hiện trước khi nộp bài.
- **Tải ảnh trực tiếp từ Python:** chưa kiểm tra xem các URL `/public/images/course/...` có cho phép tải không kèm cookie hay không. Nếu `report.json` báo lỗi `401`/`403` hoặc `unexpected_content_type:text/html` ở mục `assets_failed`, cần kiểm tra lại bằng trình duyệt.
