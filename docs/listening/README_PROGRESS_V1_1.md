# Listening Lab Production V1.1 — Progress Management

Cập nhật trên Production V1.0. Không chứa DATA, ảnh, MP3, template hoặc bản nháp. Không thay engine.js / study-ui.js của web chính.

## Cài đặt
1. Giữ nguyên thư mục dự án, giải nén ZIP vào gốc (ví dụ D:\Korean_Mastery_V3), đồng ý ghi đè các file có trong ZIP.
2. Chạy `INSTALL_LISTENING_PROGRESS.bat` hoặc `python tools/install-listening-progress.py` từ gốc dự án. Script kiểm tra `#home`, `#progress-view`, `nav.mainnav`, chèn liên kết và asset; sao lưu `index.before-listening-progress.html.bak` (tên có số nếu trùng). Nếu chạy lại không thêm trùng. Không cần chép index mẫu.
3. Mở website qua địa chỉ HTTP cũ, Ctrl+F5. Tổng quan có thẻ Luyện nghe và thống kê. Tiến độ có khu vực Quản lý tiến độ luyện nghe. Trang listening.html có liên kết đến khu vực này.
4. Nếu dùng GitHub Pages, commit/push các file mới/sửa, bao gồm index.html do script đã cập nhật. Giữ origin cũ nếu muốn sử dụng lịch sử cũ.

## Sử dụng
- Track đã nộp / 104 là số Track khác nhau đã nộp ít nhất một lần, không phải số Track đạt 100% hay số DATA đã xuất.
- Bài hoàn thành khi đã nộp đủ Track của bài. Trung bình điểm tốt nhất là trung bình tỷ lệ điểm tốt nhất trên các Track đã nộp, mỗi Track trọng số bằng nhau.
- Tiếp tục học ưu tiên Track chưa nộp cùng bài của lượt nộp gần nhất, sau đó Track chưa nộp đầu tiên trong giáo trình. Nếu chưa xuất DATA, trang nghe sẽ báo chưa sẵn sàng. Không kiểm tra tình trạng xuất DATA từ Tổng quan.
- Lọc theo bài, trạng thái, tìm tên/Track/MP3. Cần ôn = điểm lần nộp gần nhất dưới 80%. Tên CD/Track dùng số của giáo trình; tìm kiếm cũng hỗ trợ số MP3 đã ánh xạ.
- Reset từng Track, từng bài (phải chọn bài cụ thể), hoặc toàn bộ luyện nghe. Xác nhận trước khi xóa; không thể hoàn tác. Làm lại Track trên trang nghe chỉ bắt đầu lượt làm mới, không xóa lịch sử.
- Tiến độ đọc/ghi đúng key `km-listening-history-v1` từ V1.0. Không xóa `korean-v3-progress` hoặc dữ liệu khác. Nút xuất/nhập/xóa tiến độ cũ được đổi nhãn thành tiến độ luyện tập, giữ nguyên cơ chế cũ. Chưa hỗ trợ xuất/nhập lịch sử luyện nghe; nếu cần sao lưu trước reset, có thể dùng DevTools Application > Local Storage, sao chép giá trị key trên vào file riêng.
- Chỉ lưu tổng hợp theo Track như phiên bản trước, không có nhật ký từng lần làm. Điểm lịch sử không tự chấm lại khi DATA được sửa. Cùng origin và trình duyệt; chưa đồng bộ đám mây hoặc giữa các thiết bị.
- Không yêu cầu biên soạn lại DATA. Các quy tắc nghe đủ ba lần, bản dịch, chấm điểm không đổi.

## Kiểm thử
`node docs/listening/test-progress.cjs` (cần catalog của Production V1). Các kiểm thử đã chạy gồm kiểm thử Node, installer và Chromium với HTML thật nhưng router cũ, fetch và LocalStorage mô phỏng do môi trường chặn truy cập HTTP/file. Không phải nghiệm thu trên Windows/GitHub Pages.
