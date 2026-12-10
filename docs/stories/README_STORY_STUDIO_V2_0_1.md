# Story Studio V2 UI 0.1

Bản công cụ biên soạn bổ sung; không thay thế Story Reader V1, không sửa HTML/CSS/JS của website, DATA học tập hoặc tiến độ. Yêu cầu đã cài Foundation, Vocabulary Mapper, Grammar Mapper và Segment Builder 0.1, Python/jsonschema/Kiwi và source-index.json đúng phiên bản DATA nguồn.

## Khởi động (PowerShell)

```powershell
cd "D:\Korean_Mastery_V3"
python tools/story-studio/tests/test_studio_ui_api.py
python tools/story-studio/studio_server.py --port 8766
```

Mở `http://127.0.0.1:8766/` bằng trình duyệt. Hoặc chạy `tools/story-studio/START_STORY_STUDIO.bat`. Giữ cửa sổ server mở khi dùng Studio; Ctrl+C để dừng. Server chỉ lắng nghe loopback, không dùng API bên ngoài, không phục vụ tùy ý các file trong máy. Nếu DATA nguồn thay đổi, chạy `node tools/story-studio/build-scope.cjs data/learning`; workspace cũ cần phân tích lại và thẩm định lại.

## Nghiệm thu nhanh

1. Chọn bài 01. Mở `tools/story-studio/examples/kiwi-test.txt` bằng ô mở TXT. Nhấn Phân tích nội dung để chạy Kiwi trực tiếp. Hoặc nạp thêm `generated/kiwi-test.json` ở ô Kiwi Preview để dùng token đã có. Preview phải khớp chính xác nội dung; không dùng preview sau khi thay đổi văn bản.
2. Trang Từ vựng dự kiến 13 từ, 3 cụm nền tảng, 2 cụm mở rộng, 8 cụm cần rà soát. Các chỉ số là ứng viên. Trang Ngữ pháp giữ 1 ứng viên trong phạm vi, 12 ngoài phạm vi, 2 cần ngữ cảnh, 1 marker chưa xử lý.
3. Tách cụm & xác nhận: có 13 cụm. Chọn một cụm để xem token, từ gốc, ID ứng viên và ngữ pháp. Sửa ID từ vựng/ngữ pháp theo kết quả thẩm định. Chú giải là JSON theo Schema (null cho cụm không có từ C). Lưu & xác nhận quyết định cụm là thao tác thủ công, không chứng nhận độ chính xác ngôn ngữ. Gộp với cụm tiếp theo chỉ trong một câu và sẽ reset toàn bộ quyết định; lưu bản sao workspace trước.
4. Chú giải: lọc cụm mở rộng, tạo khung, nhập nghĩa cả cụm, components, formula, explanation, grammarRefs. Ví dụ `components` gồm `{ "surface": "학교", "lemma": "학교", "type": "noun", "meaning": "Trường học", "role": "Danh từ" }`. Các mục ngữ pháp phải có ID hợp lệ trong phạm vi. Cụm nền tảng phải có annotation null. Nội dung chú giải chưa được xác nhận không hiện tương tác trong preview.
5. Hình ảnh & xem trước: khai báo file ảnh đã đặt trong `assets/images/stories/lesson-NN/st-nn-nnn/`, vị trí sau đoạn, alt, kích thước, layout. Preview hiện ô giữ chỗ ảnh, chưa tải ảnh thật. Validator kiểm tra file ảnh tại thư mục gốc dự án. Trình đọc thử hiển thị văn bản liền mạch và dialog cho cụm C đã xác nhận.
6. Lưu workspace JSON (trình duyệt tải xuống). Mở lại bằng ô Mở workspace. Dữ liệu không tự ghi vào thư mục dự án và không tự lưu khi đóng tab. Lưu thường xuyên; các sửa đổi annotation chưa xác nhận được lưu trong studioDraft. Workspace bao gồm văn bản, report, quyết định, merge, hình ảnh. Không dùng như DATA xuất bản.
7. Kiểm định & xuất DATA: nhấn Xuất Story JSON nháp khi chưa xác nhận cụm đầu tiên; mong đợi `SEG000001: decision not confirmed`. Chỉ khi toàn bộ quyết định hợp lệ và metadata đầy đủ mới xuất nháp. Foundation Validator nhận Review JSON độc lập nếu đã có; thiếu review luôn bị chặn. Không có nút publish, không tự ghi catalog. Gói này không tự sinh Review DATA từ quyết định cụm.

## Giới hạn

- Chưa xử lý hoàn chỉnh từ ghép, tên riêng, token zero-length, 10 mục ngữ pháp chưa hỗ trợ, external vocabulary bài 15. Kế thừa hạn chế các Mapper trước.
- Chưa có editor Review DATA đầy đủ hoặc xác nhận hàng loạt, chưa tự dịch, chưa tạo ảnh, chưa lưu tự động. Quản lý hình ảnh hiện là metadata và placeholder. Chưa phải công cụ sản xuất truyện hoàn chỉnh.
- 1000–5000 từ, 5 đoạn, 100% nhóm A, ít nhất 15 từ C, phạm vi ngữ pháp và ảnh được kiểm định tại Foundation Validator với Review DATA độc lập. Chỉ số ứng viên trên UI không thay cho kiểm định.
- Kiểm thử Python chạy trên DATA nguồn thật và token fixture. Chromium kiểm thử HTML/CSS/JS với cầu nối fetch tới hàm Python thực tế, không qua HTTP vì môi trường chặn localhost. Chưa chạy live Kiwi/server trên Windows hoặc thử tải 5000 từ thực tế.

## File bổ sung

`studio_server.py`, `START_STORY_STUDIO.bat`, `ui/studio.html`, `ui/studio.css`, `ui/studio.js`, `tests/test_studio_ui_api.py`, tài liệu này.
