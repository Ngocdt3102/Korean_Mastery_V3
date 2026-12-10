# Story Lab V2 — Vocabulary Mapper 0.1

## Cài đặt
Giải nén ZIP vào gốc Korean_Mastery_V3 sau Foundation 0.1. Không thay thế DATA, Schema, Validator, UI hoặc tiến độ. Cần source-index.json do build-scope.cjs tạo. Python và Kiwi 0.24.1 đã cài theo hướng dẫn trước; chế độ --preview không cần Kiwi.

```powershell
python tools/story-studio/tests/test_mapper.py
python tools/story-studio/analyze_story.py tools/story-studio/examples/kiwi-test.txt --lesson 3 --preview tools/story-studio/generated/kiwi-test.json --out tools/story-studio/generated/mapper-test-03.json
python tools/story-studio/analyze_story.py tools/story-studio/examples/kiwi-test.txt --lesson 1 --out tools/story-studio/generated/mapper-test-01.json
```

Chế độ preview lấy token từ file đã có. Văn bản phải đúng nội dung đã chạy Kiwi; kiểm tra surface, span và độ phủ ký tự, nhưng không xác thực nguồn gốc token hay tính đúng nghĩa. Tất cả offset là Unicode code point trong chuỗi Python đọc UTF-8-sig, chuẩn hóa xuống dòng theo cách đọc văn bản Python. Không chuyển trực tiếp thành UTF-16 JS offset.

## Đầu ra
- `segments`: cụm sơ bộ theo khoảng trắng, giữ nguyên văn bản (gồm cả dấu câu, khoảng trắng, xuống dòng). Chưa phải cụm ngữ pháp cuối cùng. `units` là ứng viên từ vựng; `grammarTokens` chứa các hình vị còn lại, không phải kết quả kiểm định ngữ pháp.
- `candidate`: có đúng một ứng viên ID trong phạm vi. `ambiguous`: nhiều ID cùng mặt chữ; không tự chọn. `outside-scope`: một ứng viên nhưng ngoài phạm vi. `unmatched`: chưa tìm được từ gốc trong registry. `suggestedId` chỉ là gợi ý.
- `compoundCandidates`: ứng viên cụm nhiều từ, biểu hiện cố định và một số từ ghép danh từ. Không tự cộng vào độ bao phủ; có thể chồng lấn với đơn vị riêng lẻ. Chưa nhận diện đầy đủ dạng biến đổi trong mọi thành phần của cụm.
- `summary.provisionalLexicalCount`: số đơn vị từ vựng tạm tính, loại trợ từ/đuôi câu/dấu câu, gộp một số gốc + XSV/XSA. Chưa dùng làm wordCount xuất bản. `coverage` thống kê gợi ý ID duy nhất, không thay thế thẩm định.
- Bài 15: danh mục ngoài giáo trình chưa được nhập ở module này; các mục chưa ánh xạ cần rà soát thủ công.

## Kết quả mẫu
Sáu câu user đã chạy trên Kiwi: 13 đơn vị, 13 ID duy nhất. Story 03: A 8/62, B 5/117, C 0/86, không có ứng viên ngoài phạm vi. Story 01: A 3/60, B 0/0, C 2/60, 8 đơn vị ngoài phạm vi. Không có kết luận về ngữ pháp được phép. Đây là mẫu kỹ thuật, không phải truyện xuất bản.

## Kiểm thử và giới hạn
11/11 unittest bằng fixture chép từ đầu ra Kiwi do người dùng cung cấp và DATA source-index thật (fingerprint 0dc498357ea9aff24c55583841873d148ac670774eff4a3eeb7449e1cad9dc07). 17/17 kiểm thử Foundation không hồi quy. CLI --preview chạy thành công. Kiwi không được cài trong môi trường đóng gói; đường chạy live cần nghiệm thu trên Windows của người dùng. Các test phụ cho từ đồng âm, biểu hiện cố định, lỗi offset và whitespace sử dụng token mô phỏng.

Chưa triển khai Grammar Mapper đầy đủ, Segment Builder ngữ nghĩa, trình soạn chú giải, tự sinh Review DATA hoặc Story Studio UI. Không có kết quả nào được đánh dấu reviewed hoặc ready. Không bỏ qua Validator khi xuất bản.
