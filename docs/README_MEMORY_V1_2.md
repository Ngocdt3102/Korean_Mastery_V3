# Vocabulary Memory Lab V1.2 — Section Navigation

## Cập nhật từ V1.1
Sao lưu ba file hiện tại, giải nén ZIP vào thư mục gốc Korean_Mastery_V3 và thay thế:
- memory.html
- css/memory.css
- js/memory/memory-dashboard.js

Không thay memory-ui.js, memory-core.js, DATA, study-ui.js hoặc study-dashboard.js. Không chạy lại installer. Bản HTML và CSS dựa trên V1.1 Auto Next; dashboard dựa trên V1.

Trong index.html, nếu có phiên bản cache cũ, đổi riêng hai đường dẫn hiện có (không thêm script/link thứ hai):
```html
<link rel="stylesheet" href="./css/memory.css?v=1.2">
<script src="./js/memory/memory-dashboard.js?v=1.2"></script>
```
Giữ nguyên thứ tự nạp script hiện tại. Ctrl+F5 trên index.html và memory.html.

## Điều hướng
- Nút Quản lý tiến độ và mục Tiến độ trong memory.html → ./index.html#progress-view/km-memory-progress.
- Nút Xem thống kê của Memory Lab tại Tổng quan → #progress-view/km-memory-progress.
- Tiến độ chung trong thanh điều hướng index.html vẫn là #progress-view.
- Router study-ui.js mở view theo phần trước dấu `/`. Module KMSectionNavigation trong memory-dashboard.js tìm ID đích trong đúng view, chờ hai animation frame và chờ DOM nếu đích chưa có (tối đa 8 giây).
- Cuộn thẳng tới tiêu đề, bù chiều cao header sticky/fixed, focus không gây cuộn lần hai, viền nhấn 2,2 giây. Không cuộn liên tục trong lúc người học quản lý dữ liệu.
- Hỗ trợ click lại cùng hash. Khi đổi hash, hủy tác vụ chờ cũ. Nếu thiếu đích, giữ view hiện tại sau khi hết thời hạn, không tự chuyển sang view khác.
- Cơ chế dùng lại: #progress-view/<id> hoặc #home/<id>, với ID duy nhất gồm chữ Latin, số, gạch ngang/gạch dưới (bắt đầu bằng chữ), thuộc view đã mở. Đặt ID trên section bao quanh nội dung ổn định; không đặt ID trùng. Ví dụ #progress-view/km-memory-progress, #home/km-memory-home. Với phân hệ khác, kiểm tra ID thật rồi mới sửa link. Chưa sửa link luyện nghe hay Story Lab.

## Nghiệm thu trên Live Server
1. Từ memory.html bấm Quản lý tiến độ: phải tới đúng tiêu đề Tiến độ luyện viết Việt – Hàn, không bị header che.
2. Từ Tổng quan bấm Xem thống kê trong khu Ghi nhớ từ vựng: cùng kết quả.
3. Dán URL đích vào thanh địa chỉ, Enter, Ctrl+F5; kiểm tra cuộn tới đúng mục.
4. Thử cuộn lên, bấm lại link sâu; thử Back/Forward. Mục Tiến độ chung vẫn mở đầu trang theo Router hiện tại.
5. Thử trên màn hình điện thoại; thay bộ lọc, chuyển trang danh sách không bị kéo về đầu mục.
6. Kiểm tra Auto Next 5 giây và thử thách 30 giây; lịch sử cũ vẫn còn.

## Kiểm thử thực hiện
- Node syntax check: PASS.
- Bộ core V1: PASS 14/14, 1062 mục từ thực tế.
- Chromium inline fixture: PASS 8/8: mở trực tiếp hash với Router hiện tại và header sticky; link từ Tổng quan; click cùng hash; route tiến độ chung; đích xuất hiện chậm; hủy điều hướng cũ; không chọn đích ngoài view; 375px với header static.
- Fixture sử dụng index HTML bản lưu cũ bổ sung desk-date theo cấu trúc hiện tại, style(4).css, study-ui(2).js, study-dashboard.js, registry thực tế và localStorage mô phỏng, có thêm khoảng nội dung dài. Chưa kiểm thử chuyển tài liệu thật qua Live Server, reload thực tế, Back/Forward trên môi trường người dùng hoặc các phân hệ khác. Không có thay đổi storage schema.
