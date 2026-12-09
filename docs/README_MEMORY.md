# Korean Mastery V3 – Vocabulary Memory Lab V1.0

## Cài đặt
1. Sao lưu dự án. Giải nén ZIP **vào thư mục gốc** `D:\Korean_Mastery_V3`, sao cho `memory.html` nằm cạnh `index.html`.
2. Chạy `INSTALL_MEMORY.bat` hoặc `python tools/install-memory.py` tại thư mục gốc. Chỉ bổ sung 1 liên kết nav, 1 CSS, 2 script cuối index; không thay thế index gốc, không chạm DATA, engine, Story Lab, Listening. Bản sao index được lưu ở `index.before-memory.html.bak` (tên khác nếu đã tồn tại). Chạy lại không chèn trùng. Nếu thiếu `#home`, `#progress-view`, `nav.mainnav` hoặc Registry script thì installer dừng, không ghi index.
3. Mở index bằng Live Server đang dùng (ví dụ `http://127.0.0.1:5500/index.html`), Ctrl+F5. Bấm Luyện viết. Không cần chạy Story Studio hoặc cài thư viện. Dùng cùng địa chỉ host và cổng cho mọi trang để chia sẻ localStorage.
4. Kiểm tra `node tools/test-memory.cjs`. Bộ test đọc các file DATA có sẵn, không ghi DATA.

## Cấu trúc
- memory.html: trang luyện độc lập, nạp 15 file vocabulary lesson và vocabulary-learning.js theo đúng thứ tự.
- css/memory.css: CSS phạm vi `.km-memory`, `.km-mast`, responsive, dùng chung với hai panel dashboard.
- js/memory/memory-core.js: lọc theo `lessons`, lấy mẫu Fisher–Yates, chấm Unicode NFC, timer deadline, thống kê, lưu/nhập/xuất.
- js/memory/memory-ui.js: UI ba chế độ, chuyển câu, phản hồi, kết quả, tiếp tục phiên.
- js/memory/memory-dashboard.js: panel riêng append vào #home và #progress-view (ngoài #desk-home và #desk-progress để không bị render lại của dashboard cũ xóa mất).
- tools/install-memory.py: installer; tools/test-memory.cjs: kiểm thử logic.

## Quy tắc
- Theo bài: toàn bộ mục ID thuộc bài được chọn, thứ tự ngẫu nhiên, không timer.
- Đề ngẫu nhiên: N mục ID khác nhau thuộc hợp của bài 1 đến n, 1 <= N <= số mục có sẵn; không timer. Từ dùng chung tính một lần trong đề. Các ID đồng âm khác nghĩa vẫn độc lập.
- Thử thách: một mục ngẫu nhiên của tất cả 15 bài, 30s kể từ lúc bắt đầu. Hết giờ là timeout kể cả có đáp án chưa gửi hoặc đúng nhưng gửi muộn. Bốc lượt mới sau màn hình kết quả. Deadline lưu theo timestamp; chuyển tab không dừng thời gian, tải lại không cấp lại 30s. Nếu đã đóng trang, hết giờ được ghi nhận khi mở lại memory.html. Hủy phiên giữ các câu đã chấm; câu chưa chấm không tính.
- Đề: toàn bộ meaning + loại từ + phạm vi bài. Chấm theo word mục tiêu, không phải dịch tự luận. Chuẩn hóa NFC, trim, gộp khoảng trắng liên tiếp; giữ khoảng cách giữa các từ, dấu câu và dạng từ gốc. Từ đồng nghĩa khác mục tiêu không tự động chấp nhận. Không chấm Hàn–Việt. Không SRS, không tự nhận định đã thuộc lâu dài.
- Một lần trả lời kết luận gồm đúng, sai, không nhớ, hết giờ. Hiển thị đáp án và tối đa hai ví dụ hiện có sau chấm. Điểm = đúng / lượt đã chấm; số từ đã luyện = số ID khác nhau đã chấm. Cần ôn lại = kết quả gần nhất chưa đúng trong phạm vi lọc.
- Không lưu phần chữ chưa nộp nếu tải lại. Tiếp tục phiên với thứ tự, câu hiện tại, deadline, kết quả đã nộp.

## Tiến độ
Key localStorage riêng: `km-vocabulary-memory-v1`, version 1. Gồm `attempts` (mỗi lần trả lời: ID phiên/câu, ID từ, mode, phạm vi, bài làm, đáp án, outcome, thời gian, ms) và `active`. Không sửa tiến độ cũ. Quản lý: lọc bài, mode, trạng thái, tìm từ/nghĩa (Enter hoặc rời ô), bảng từng từ, lịch sử, reset từ/bài/toàn bộ, xuất JSON lịch sử, nhập thay thế toàn bộ lịch sử sau xác nhận. Nhập/reset kết thúc phiên hiện tại. Reset bài xóa theo ID của mọi từ thuộc bài đó, kể cả từ dùng chung ở bài khác; có cảnh báo trước. Import không khôi phục phiên đang làm. Export vẫn giữ lượt có ID bị bỏ khỏi DATA, nhưng không tính vào thống kê hiện tại. Không cắt lịch sử tự động; localStorage giới hạn theo trình duyệt, hãy xuất JSON định kỳ. Nếu lưu lỗi, hiển thị thông báo, không báo đã lưu. Nên luyện trong một tab, vì localStorage không có transaction đồng thời giữa nhiều tab.

## Tích hợp thủ công (nếu installer chặn)
Thêm trong head index:
```html
<link rel="stylesheet" href="./css/memory.css?v=1.0">
```
Thêm trong nav.mainnav (không thêm data-view):
```html
<a href="./memory.html">Luyện viết</a>
```
Thêm sau Vocabulary Registry và trước `</body>`:
```html
<script src="./js/memory/memory-core.js?v=1.0"></script>
<script src="./js/memory/memory-dashboard.js?v=1.0"></script>
```
Không thay `index.html` bằng bản cũ. Để gỡ tích hợp, bỏ 4 dòng trên; hoặc dùng backup nếu chưa chỉnh thêm index. Dữ liệu tiến độ Memory Lab vẫn tồn tại đến khi reset riêng.

## Nghiệm thu trên Windows
1. Bài 06 hiển thị 84 mục nếu đã cập nhật đủ các liên kết; bài 15 hiển thị 85. Toàn bộ 1062 mục nếu DATA đúng như bản chuẩn hóa.
2. Đề ngẫu nhiên bài 01–03 chọn 3 từ. Nhập đúng một, sai một, Không nhớ một; xem kết quả 1/3, tải lại giữa phiên.
3. Thử thách: bắt đầu, chờ 10s, F5; còn khoảng 20s. Chờ hết, tự chấm timeout đúng một lần. Nhập đúng trước hạn phải ghi đúng.
4. Về Tổng quan xem lượt trả lời và tỷ lệ đúng; Tiến độ lọc theo mode, bài, trạng thái; mở lịch sử.
5. Xuất JSON, reset riêng Memory Lab, nhập JSON và đối chiếu số lượt. Đảm bảo tiến độ cũ vẫn tồn tại.
6. Kiểm tra giao diện điện thoại; bấm Enter khi IME tiếng Hàn đang composition không được chấm sớm.

## Giới hạn kiểm thử
Node 14/14 trên bản sao DATA đã sửa 15 bài + đồng bộ 06, 08, 15 (1062). Installer thử trên index(3).html, chạy hai lần SHA-256 giống nhau sau lần đầu. Chromium bị chặn điều hướng localhost/file trong môi trường này; kiểm thử giao diện bằng HTML/CSS/JS thật được inline và localStorage mô phỏng, có các root dashboard thử nghiệm; không chứng nhận Live Server thật, tải file JSON thật hoặc toàn bộ engine trên máy người dùng. Chưa kiểm thử đồng thời nhiều tab, IME thật trên Windows. Không có DATA mới trong ZIP.
