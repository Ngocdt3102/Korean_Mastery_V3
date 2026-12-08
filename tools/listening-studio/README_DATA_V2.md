# Listening DATA Studio V2 — SC1 / Korean Mastery V3

## Cài đặt (bản cập nhật trên Full Setup)
1. Sao lưu thư mục `tools/listening-studio` nếu bạn đã chỉnh tay.
2. Giải nén ZIP vào gốc `D:\Korean_Mastery_V3`. Cho phép ghi đè các file công cụ được liệt kê. ZIP không chứa template bài 01–15 (đã có từ Full Setup), không chứa DATA tác giả, MP3 hoặc WebP. Giữ nguyên 15 file JSON ở `tools/listening-studio/templates` và `image-manifest.json`.
3. Chạy `tools/listening-studio/start-local.bat` (cần Python launcher `py`). Mở Chrome/Edge desktop tại http://127.0.0.1:8765/data-studio.html. Hoặc Live Server từ gốc dự án: http://127.0.0.1:5500/tools/listening-studio/data-studio.html.
4. Nhấn Kết nối dự án, chọn **gốc dự án**, cấp quyền đọc/ghi. Nếu không hỗ trợ File System Access API, vẫn có thể nhập nội dung và tải JSON/JS nháp thủ công.

## Âm thanh
Tất cả 153 file nằm trực tiếp tại `assets/audio/listening/beginner-01/001.mp3` ... `153.mp3`. CD1 số 1–84 giữ nguyên; CD2 số 1–69 cộng 84. Ví dụ CD2/001 → 085.mp3. Không đổi `disc`/`number` trong 15 template. `templates/manifest.json`, validator và manifest nhúng trong Image Studio đã được cập nhật. Không dùng chung.js / data-studio.js V1 để xuất schema V2.

## Soạn dữ liệu
- Chọn bài và Track. Sidebar hiển thị số đáp án được người dùng đánh dấu xác minh (không phải tỷ lệ nội dung hoàn tất).
- Đối chiếu trang đề, nghe MP3. Kiểm tra tài nguyên để nạp ảnh theo tên có sẵn; chọn ảnh khác cùng bài nếu cần. Có thể thêm/xóa content và chỉnh alt. Alt nên mô tả trung tính, không tiết lộ đáp án.
- Nhập đáp án chính xác, trang nguồn, đáp án gốc; chỉ đánh dấu xác minh sau khi đối chiếu. Chọn O/X dùng boolean, X = false. Chọn nhiều dùng ID; Matching chọn node nguồn rồi node ở cột kề, có thể thêm nhiều cạnh. Điều chỉnh giới hạn theo sách nếu cần.
- Nhập đáp án nhanh: mỗi dòng `R01=...`, O/X dùng O hoặc X, chọn nhiều dùng `a,c`, văn bản/số giữ nguyên; bài nối nhập riêng. Có thể gán trang đáp án chung. Không tự đánh dấu xác minh.
- Inline: nhập từng đoạn trước/sau ô trống và người nói. Nếu sách không có chữ ở một vị trí placeholder, dùng Bỏ đoạn rỗng (không xóa response). Hội thoại có ô trống và câu hỏi hỗn hợp được nạp theo template.
- Xem trước là renderer thử nghiệm của Studio, chưa phải Listening Engine; đáp án không được hiển thị. Matching preview dùng select nhiều lựa chọn, chưa có đường nối. JSON nâng cao cho phép thay cấu trúc trong một exercise, nhưng giữ ID, order, CD/Track, kiểm định tham chiếu và reset xác minh; không tự sinh thêm exercise ngoài manifest.
- Transcript tùy chọn; điền lời thoại, trang nguồn, bản dịch và mốc thời gian nếu có. Kiểm tra mốc giây trước khi xuất.

## Lưu trữ và xuất
- Tự lưu browser localStorage theo bài trên cùng origin, không đồng bộ máy khác. Bản nháp không hợp lệ ở lần nạp sau được yêu cầu tải bản cứu hộ; hãy tải JSON thường xuyên (kể cả còn lỗi). Không dùng localStorage làm bản sao lưu duy nhất.
- **Tải JSON**: tải trạng thái hiện tại, kể cả dữ liệu chưa hợp lệ; **Lưu nháp JSON**: yêu cầu hợp lệ cấu trúc/logic, cho phép nội dung chưa hoàn thiện; ghi vào `data/listening/workspace/lesson-XX.json`. Mở bản nháp trên đĩa để tiếp tục. Nhập JSON đúng bài, đúng manifest, không dùng JS import.
- **Tải JS nháp**: dữ liệu hợp lệ nhưng status draft; không nạp vào app chính.
- **Xuất JS chính thức**: thử status ready, chạy kiểm định cấu trúc + semantic, kiểm tra file tồn tại và header MP3/WebP, yêu cầu người dùng xác nhận đã đối chiếu; ghi `data/listening/lesson-XX.js` với const LISTENING_LESSON_XX. Không tự sửa index/engine. Chưa có registry/renderer học tập.
- File đích tồn tại: hỏi ghi đè; yêu cầu tải bản backup trước khi ghi (không xác nhận browser đã lưu backup). Không tự xóa file nào.
- Sửa nội dung, đáp án, normalization hoặc liên kết làm mất dấu xác minh tương ứng; cần đối chiếu lại. Bản nháp vẫn lưu riêng kể cả sau khi xuất ready.

## Kiểm định
Browser structural checker triển khai tập từ khóa của JSON Schema hiện tại, không phải JSON Schema validator tổng quát. Validator logic dùng chung bản Node. Có thể chạy `node docs/listening/test-semantic.cjs` nếu đã cài đủ template; `node docs/listening/validate-drafts.cjs` nếu có bộ DATA Templates V2 gốc đầy đủ (gồm 15 file draft JS, không phải các JSON đang soạn). `python docs/listening/validate-structure.py` dùng jsonschema nếu có sẵn. Kiểm tra header chỉ phát hiện một số lỗi, không chứng minh âm thanh và hình ảnh đúng nội dung.

## Giới hạn
Chưa kiểm thử hộp cấp quyền ghi thật trên Windows; Chromium test dùng fetch/localStorage/FS mô phỏng do môi trường chặn localhost. Không kèm giáo trình, không nhập thay đáp án và không thay đổi engine chính. Tài nguyên sách cần quyền phù hợp nếu triển khai công khai. Các khung có thể cần hiệu chỉnh khi đối chiếu sách.
