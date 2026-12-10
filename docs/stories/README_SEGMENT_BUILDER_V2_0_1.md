# Story Lab V2 — Segment & Annotation Builder 0.1

Bản bổ sung, không ghi đè Foundation, Vocabulary Mapper, Grammar Mapper, DATA hoặc UI. Cần các bản trước và jsonschema. Giải nén tại thư mục gốc dự án.

## Kiểm thử

```powershell
python tools/story-studio/tests/test_segment_builder.py
```

16 kiểm thử mới và 40 kiểm thử hồi quy đã chạy thành công trên DATA thật và token mẫu đã cung cấp. Chưa thử nghiệm trên Windows với bản bổ sung này.

## Tạo workspace

```powershell
python tools/story-studio/build_segments.py tools/story-studio/examples/kiwi-test.txt --grammar-report tools/story-studio/generated/grammar-test-01.json --out tools/story-studio/generated/segments-test-01.json --decisions-out tools/story-studio/generated/decisions-test-01.json
```

Có thể thay `01` bằng `03` hoặc `06` tương ứng với báo cáo Grammar Mapper đã tạo. Kết quả mẫu: 1 đoạn (dòng trống mới ngăn đoạn), 6 câu, 13 cụm, bài 01 có 3 core-candidate, 2 extension-candidate, 8 needs-lexical-review, 2 annotation tasks. Bài 03/06 có 13 core-candidate, 0 task. Đây chỉ là phân loại từ vựng; trạng thái ngữ pháp được giữ riêng, không được xem là đạt kiểm định.

- Workspace giữ chuỗi nguyên bản, offset Unicode code point (không phải offset UTF-16 của JS), token, ứng viên từ, ứng viên ngữ pháp, cụm từ ghép, unresolved markers.
- Tách cụm sơ bộ theo eojeol và gợi ý dấu kết câu SF, xuống dòng. Không phải bộ phân tích cú pháp đầy đủ.
- Cụm mở rộng có ứng viên duy nhất và không còn đơn vị lexical chưa giải quyết sẽ được đưa vào annotationTasks. Cụm có nhiều ứng viên, từ chưa nhận diện, ngoài phạm vi cần xử lý thủ công. Không có cụm nào interactive hoặc reviewed tự động.
- Có thể gộp các cụm liền kề trong cùng câu bằng `--merges file.json`, file là mảng `[start,end]` tuyệt đối theo workspace. Ví dụ với fixture 6 câu không BOM và LF sau khi đọc Python, `[[37,46]]` gộp `\n책을 읽습니다.`. Chọn offset từ báo cáo thực tế, không đoán. Không gộp qua câu hoặc cắt hình vị. Tạo lại decisions sau khi đổi merges.

## Xuất nháp

`--decisions-out` tạo mẫu gồm metadata và quyết định mỗi segment. Các `confirmed` mặc định false; từ và chú giải chỉ là gợi ý. Người biên soạn cần xác nhận ID theo nghĩa, sửa phân đoạn hoặc văn bản nếu sai, điền grammarRefs theo ngữ cảnh, điền annotation cho cụm chứa từ C và không điền cho cụm A/B. Annotation có surface, meaning, components, formula, explanation, grammarRefs. Không tự điền bản dịch giả hoặc công thức sai phạm vi. Metadata cần id, revision, title (korean/vietnamese), genre.

```powershell
python tools/story-studio/export_story_draft.py tools/story-studio/generated/segments-test-01.json --decisions tools/story-studio/generated/decisions-test-01.json --out tools/story-studio/generated/story-draft-01.json
```

Chạy với mẫu decisions chưa sửa sẽ bị chặn. Sáu câu thử không phù hợp bài 01, nên cần sửa nội dung hoặc dùng truyện phù hợp thay vì ép ID ngữ pháp/từ vựng. Export chỉ tạo story.schema.json-compatible draft, không xuất review xác nhận, catalog hoặc publish. Phải thêm ảnh, thẩm định review evidence theo Foundation, kiểm tra độ dài, độ bao phủ và chạy Validator trước khi xuất bản. Việc xác nhận từng segment không chứng minh mọi grammar marker hoặc lexical span đã được giải quyết; Validator và thẩm định ngôn ngữ vẫn bắt buộc.

## Giới hạn

Chưa hỗ trợ phân tích toàn bộ 52 mục ngữ pháp, tên riêng, external vocabulary bài 15, token zero-length, token qua khoảng trắng, tự sinh bản dịch hoặc bằng chứng thẩm định, nhận diện cú pháp đầy đủ. Ngữ pháp còn mơ hồ không bị loại bỏ. Không có UI Story Studio hoặc Reader trong bản này. Quy ước phân đoạn và trường workspace sẽ được nghiệm thu trước khi xây UI.
