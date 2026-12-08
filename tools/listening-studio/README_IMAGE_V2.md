# Image Studio V2 — Korean Mastery V3

## Cài đặt
Giải nén ZIP vào thư mục gốc dự án, ví dụ `D:\Korean_Mastery_V3\`. Chỉ `tools/listening-studio/image-studio.html` được thay thế; các file V1 còn lại, DATA, manifest và Engine không bị sửa. File HTML mới tự chứa CSS, JS và bản sao nguyên vẹn danh sách ảnh từ bộ Listening DATA Templates V2 (schema 2.0.0).

Khởi chạy bằng Live Server (Chrome/Edge máy tính): `http://127.0.0.1:5500/tools/listening-studio/image-studio.html` (điều chỉnh cổng thực tế). Hoặc sử dụng `start-local.bat` của V1 trong cùng thư mục rồi mở `http://127.0.0.1:8765/image-studio.html`. Không cần cài package, Backend hoặc CDN. Không nên mở HTML qua trình xem file của điện thoại; quyền ghi thư mục phụ thuộc File System Access API.

## Quy trình
1. Chọn thư mục gốc Korean_Mastery_V3 và cấp quyền đọc/ghi. Nếu thư mục đổi tên, công cụ cần thấy index.html và assets rồi bạn xác nhận.
2. Công cụ đọc `tools/listening-studio/templates/image-manifest.json` trong thư mục dự án và đối chiếu thứ tự, ID, đường dẫn, vai trò. Nếu không có file này, dùng bản manifest nhúng từ ZIP Templates V2. Nếu khác, chặn ghi để tránh sai DATA. Khi thay đổi manifest, cần cập nhật Studio tương ứng.
3. Chọn bài/Track cần ảnh; có 194 vị trí ảnh thuộc 35 Track trong 104 bài tập. Các Track không cần ảnh không được đưa vào danh mục.
4. Mở PDF song song, cắt ảnh bằng Win + Shift + S, Ctrl + V vào Studio. Mỗi ảnh gắn với vị trí còn thiếu theo thứ tự manifest. Có thể kéo thả hoặc chọn nhiều file. Nếu số ảnh vượt số vị trí trống, cả lô bị từ chối. Không cần nhập lại tên ảnh.
5. Nếu cần gán vào một vị trí cụ thể, nhấn Chọn vị trí ở thẻ tương ứng rồi dán. Khi xóa một ảnh chờ, các ảnh khác không đổi tên. Nút ↑/↓ đổi ảnh chờ với vị trí liền kề (kể cả vị trí trống), không đổi manifest. Nếu thay file có sẵn, bật cho phép thay và xác nhận lúc lưu.
6. Kiểm tra ảnh xem trước, tên và thứ tự. Lưu Track này hoặc lưu tất cả ảnh chờ. Mặc định WebP 92%, cạnh dài tối đa 1200px, không phóng to ảnh gốc. Tùy chỉnh trước khi lưu.
7. Sau khi lưu, trạng thái được kiểm tra lại theo file thực tế. Quét lại nếu có thay đổi từ bên ngoài. Nút Track còn thiếu tiếp theo bỏ qua các vị trí đã có ảnh chờ. Xuất checklist CSV (UTF-8 BOM) để mở Excel.

## Bài 01
- CD1/005: trang 39, 5 ảnh `39-1-01.webp` tới `39-1-05.webp`.
- CD1/006: trang 39, 12 ảnh theo thứ tự 01-a, 01-b, 02-a, 02-b... 06-a, 06-b.
- CD1/008: trang 40, 6 ảnh, hai nhóm, mỗi nhóm A/B/C.
- Đích: `assets/images/listening/lesson-01/`.

## An toàn và giới hạn
- Ảnh chờ nằm trong RAM, không lưu tự động sau khi đóng/tải lại trang. Có cảnh báo beforeunload nếu trình duyệt cho phép; lưu thường xuyên.
- Không có chức năng xóa file trên đĩa. Ghi đè mặc định tắt; kiểm tra tồn tại trước khi ghi và trước từng lần tạo file. Không bảo đảm chống việc một chương trình khác đồng thời ghi vào cùng đường dẫn.
- Lưu theo từng file, không phải giao dịch nguyên tử cả lô. Nếu lỗi, ảnh thành công được bỏ khỏi danh sách chờ; ảnh lỗi được giữ và báo đường dẫn. Một lần ghi lỗi có thể tạo file rỗng; kiểm tra và thay file đó khi thử lại.
- Trạng thái đã lưu dựa trên kích thước và header RIFF/WEBP, không phải kiểm định giải mã toàn bộ hoặc xác minh đúng nội dung. Xem ảnh lớn để kiểm tra trực quan. Không đọc được file được phân biệt với file thiếu.
- Manifest 194 ảnh vẫn là kế hoạch thu thập của Templates V2, không phải kết quả xác minh lại giáo trình. Chưa có ảnh thật được thu thập ở bước này.
- Không truyền ảnh lên mạng. Kiểm tra quyền phân phối tài liệu giáo trình trước khi đưa ảnh lên repository công khai.
- Công cụ DATA Studio V1 không thay đổi và chưa dùng được cấu trúc V2; chưa sửa Engine hoặc index.html.
