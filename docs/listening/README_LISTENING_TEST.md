# Listening Test – bản thử nghiệm độc lập

## Cài đặt
Giải nén ZIP vào thư mục gốc `D:\Korean_Mastery_V3`. Không ghi đè `index.html`, DATA, ảnh, MP3, Studio hoặc engine cũ. Trang này chỉ đọc dữ liệu, không ghi tiến độ và không thay đổi file JS đã xuất.

## Khởi chạy (PowerShell)
```powershell
cd "D:\Korean_Mastery_V3"
python -m http.server 8770 --bind 127.0.0.1
```
Mở `http://127.0.0.1:8770/listening-test.html`. Nếu Python dùng lệnh `py`, thay `python` bằng `py`. Hoặc mở trang từ Live Server ở thư mục gốc (ví dụ `http://127.0.0.1:5500/listening-test.html`). Không sử dụng port 8765 nếu start-local.bat chỉ phục vụ thư mục Studio.

## DATA và tài nguyên
- DATA chính thức `data/listening/lesson-01.js`, định dạng `const LISTENING_LESSON_01 = {...};` với object JSON đúng schema 2.0.0. Công cụ phân tích JSON, không thực thi file nhập. Nếu chưa xuất JS, chọn JSON bản nháp hoặc JS đã xuất qua nút chọn file. DATA draft chỉ để thử nghiệm. Đáp án chưa verified không được tính điểm.
- Âm thanh `assets/audio/listening/beginner-01/001.mp3` ... `153.mp3`: CD1 = số Track; CD2 = số Track + 84.
- 23 ảnh bài 01 `assets/images/listening/lesson-01/*.webp`, tên theo DATA. Kiểm tra tài nguyên qua HTTP HEAD chỉ xác nhận tài nguyên được phục vụ, không xác nhận nội dung ảnh/âm thanh.

## Kiểm thử bài 01
1. Nạp DATA đã xuất. Chọn từng Track. Phát thử và kiểm tra hình ảnh. Nút kiểm tra tài nguyên dự kiến báo 29/29 nếu đủ file.
2. Track 005 nhập 5,1,4,3,2 → 5/5; nhập sai một câu và kiểm tra feedback.
3. Track 006 chọn a,a,a,b,b,a → 6/6.
4. Track 007 chọn O,O,X,O → 4/4.
5. Track 008 nối L1→c, L2→b nhóm 1; L1→a, L2→b nhóm 2 → 2/2 điểm. Chọn nguồn rồi đích; liên kết hiện dưới dạng thẻ; nhấn thẻ để xóa. Kiểm tra ảnh đúng thứ tự.
6. Track 009: 15 ô trống → 15/15 nếu khớp DATA; Track 010: a,b → 2/2.
7. Kiểm tra lời thoại chỉ hiện sau nộp, làm lại Track xóa câu trả lời, không làm mất DATA.

Điểm dựa trên Response: hai nhóm nối của Track 008 mỗi nhóm 1 điểm. Chưa lưu tiến độ, chưa có đường nối đồ họa hay tích hợp menu chính. Trang chỉ đọc mỗi bài khi yêu cầu nạp, có hỗ trợ 15 bài theo schema nhưng hiện chỉ kiểm thử tương tác đầy đủ trên bài 01.

## Test Node.js (sau khi xuất DATA bài 01)
```powershell
node docs/listening/test-listening-core.cjs
```
Script dùng đáp án trong file để kiểm tra cơ chế chấm; nếu có đáp án chưa xác minh, test sẽ báo lỗi. Không phải phép kiểm chứng độ chính xác học thuật của đáp án.
