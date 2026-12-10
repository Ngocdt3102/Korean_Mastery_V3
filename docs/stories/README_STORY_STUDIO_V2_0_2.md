# Story Studio V2 UI 0.2 — cải tiến biên soạn

Yêu cầu: đã cài Foundation, Vocabulary Mapper, Grammar Mapper, Segment Builder và Studio UI 0.1; giữ nguyên DATA nguồn và Python/Kiwi đang hoạt động. Không cài thêm thư viện. Dừng server (Ctrl+C), tải Workspace JSON từ 0.1 trước khi đóng trang. Giải nén tại thư mục gốc D:\Korean_Mastery_V3, cho phép ghi đè 4 file: `studio_server.py`, `ui/studio.html`, `ui/studio.js`, `ui/studio.css` trong `tools/story-studio`. Thêm `ui/studio-helpers.js` và `tests/test_studio_helpers.cjs`. Khởi động lại server `python tools/story-studio/studio_server.py --port 8766`; Ctrl+F5. Không sửa Schema, Mapper, Validator, dữ liệu từ vựng/ngữ pháp hay trình học chính.

## Nghiệm thu nhanh

1. Chạy `node tools/story-studio/tests/test_studio_helpers.cjs` (16/16 PASS) và `python tools/story-studio/tests/test_studio_ui_api.py` (5/5).
2. Mở `http://127.0.0.1:8766/` và kiểm tra V2 · 0.2. Mở Workspace ST-01-999 đã lưu từ 0.1; kiểm tra 4/4 quyết định, 2 chú giải và metadata. Nếu không còn file, phân tích `저는 학생입니다. 여기는 학교입니다.` với bài 01; chọn từng cụm theo hướng dẫn nghiệm thu 0.1.
3. Trong Tách cụm hoặc Chú giải, mở `학교입니다.`. Sửa nghĩa, công thức, giải thích, thêm/xóa thành phần. Chọn ID ngữ pháp GL-01-001 và nhấn Dùng ID ngữ pháp đã rà soát. Lưu & xác nhận; kiểm tra nghĩa trong Xem trước. Xóa thử một trường bắt buộc; phải chặn xác nhận. Nhập lại đúng nội dung. Cụm `저는` không được có chú giải. ID gợi ý có thể nhấn để thêm; sau khi tự gõ ID, nhấn Cập nhật phân loại theo ID đã nhập. Nếu có JSON chưa áp dụng từ bản cũ, mở JSON nâng cao, sửa rồi nhấn Áp dụng JSON vào biểu mẫu (hoặc bỏ bản sửa); sau đó mới xác nhận. Không tự chọn nghĩa cho từ đồng âm.
4. Xác nhận theo lô: dùng Workspace mới với hai câu ngắn trên (lưu file cũ trước khi phân tích lại). Mở Xác nhận theo lô tại Tách cụm; `학생입니다.` là ứng viên dự kiến, `저는` cần rà soát ngữ cảnh và `여기는` mơ hồ không được chọn tự động; `학교입니다.` mở rộng không được đưa vào lô. Đánh dấu dòng và thử xác nhận khi chưa chọn ô đã rà soát (phải chặn); đánh dấu xác nhận rà soát sau khi kiểm tra rồi lưu. Tối đa 80 ứng viên đầu tiên/lượt; các dòng đã xác nhận biến mất. Không tự động xác nhận nội dung ngôn ngữ. Các dòng mơ hồ, ngoài phạm vi, có cụm ghép hoặc ngữ pháp chưa xử lý phải làm thủ công.
5. Tự lưu: sửa nội dung/metadata/chú giải, chờ dòng Đã tự lưu lúc... rồi F5. Nhấn Khôi phục bản tự lưu; kiểm tra các trường và quyết định. Nếu bản tự lưu có fingerprint khác, phải chặn khôi phục. Bỏ bản tự lưu chỉ xóa bản phục hồi trình duyệt, không xóa JSON đã tải. Một bản phục hồi cho mỗi origin/hồ sơ trình duyệt; chỉ dùng một tab Studio tại một thời điểm. Chờ báo đã lưu trước khi đóng/tải lại. IndexedDB không đồng bộ giữa máy hoặc cổng khác; xóa dữ liệu site có thể mất bản tự lưu. Vẫn xuất JSON thủ công khi làm việc quan trọng. Review JSON cần nạp lại sau khôi phục.
6. Xuất Story JSON nháp vẫn cần đủ quyết định hợp lệ. Foundation Validator vẫn chặn truyện quá ngắn/chưa thẩm định. Modal chỉ mở với cụm mở rộng đã xác nhận. Ảnh vẫn là placeholder, chưa thêm trình xem ảnh thật.

## Kiểm thử thực hiện khi đóng gói

- Python: 17 Validator + 11 Vocabulary + 12 Grammar + 16 Segment + 5 Studio API = 61 kiểm thử cũ đạt trên DATA thực tế (token fixture từ các kết quả Kiwi trước).
- Node: 16 kiểm thử quy tắc form và lô đạt; cú pháp JS hợp lệ.
- Chromium: 7 luồng UI (chọn lô, biểu mẫu, JSON nâng cao, khôi phục, xuất nháp/chặn Validator, modal/ESC, 375px) đạt với fetch và kho lưu trữ mô phỏng. Chưa thử IndexedDB thật, server HTTP trực tiếp hoặc Kiwi trực tiếp tại môi trường đóng gói; cần nghiệm thu Windows.

Giới hạn: không tự sinh bản dịch, không tự chứng nhận ngữ pháp, không tạo Review DATA cuối cùng, không xuất bản; chưa hỗ trợ đầy đủ Story 15 từ ngoài giáo trình. Bản 0.2 chỉ giảm thao tác biên soạn, không thay thế thẩm định. Không thay đổi quy tắc độ bao phủ A/B/C.
