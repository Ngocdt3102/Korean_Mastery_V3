# Story Lab V2 — Grammar Mapper 0.1

Patch bổ sung 4 file, không ghi đè Foundation/Mapper hoặc DATA. Cần cài Foundation 0.1, Vocabulary Mapper 0.1 và Kiwi 0.24.1 (nếu dùng phân tích trực tiếp). Giải nén vào D:\Korean_Mastery_V3.

## Kiểm thử

```powershell
python tools/story-studio/tests/test_grammar_mapper.py
python tools/story-studio/tests/test_mapper.py
python tools/story-studio/test_validator.py
```

## Chạy với preview đã tạo trên Windows

```powershell
python tools/story-studio/analyze_grammar.py tools/story-studio/examples/kiwi-test.txt --lesson 3 --preview tools/story-studio/generated/kiwi-test.json --out tools/story-studio/generated/grammar-test-03.json
python tools/story-studio/analyze_grammar.py tools/story-studio/examples/kiwi-test.txt --lesson 1 --out tools/story-studio/generated/grammar-test-01.json
python tools/story-studio/analyze_grammar.py tools/story-studio/examples/kiwi-test.txt --lesson 6 --out tools/story-studio/generated/grammar-test-06.json
```

Kỳ vọng trên fixture sáu câu do người dùng gửi:

| Bài | inScopeCandidates | outsideScopeCandidates | contextReviewCandidates | unresolvedMarkers |
|---|---:|---:|---:|---:|
| 01 | 1 | 12 | 2 | 1 |
| 03 | 11 | 2 | 2 | 1 |
| 06 | 13 | 0 | 2 | 1 |

Đếm số lần xuất hiện ứng viên cấu trúc, không đếm số ID khác nhau. Ví dụ thì quá khứ xuất hiện 2 lần. Các token 은/는 và 에서 là 2 dấu hiệu cần xét ngữ cảnh. VV-I là dấu hiệu động từ bất quy tắc, KHÔNG đồng nghĩa đã sử dụng phép biến đổi bất quy tắc. Không tự coi 듣습니다 là vượt bài 14. Đây là một mục cần rà soát. Các từ chỉ nơi chốn/đồ vật thuộc DATA có thể là từ mở rộng hợp lệ; ứng viên ngữ pháp GL-02-001/002 không phải lỗi tự động.

## Kết quả

- `grammarCandidates`: vị trí codepoint, nguyên văn, token chứng cứ, ID/công thức ứng viên, trạng thái phạm vi và lý do.
- `unresolvedGrammar`: dấu hiệu chưa có quy tắc hoặc cần phân tích thủ công.
- `segments`, `lexicalSummary`, `compoundCandidates`: tái sử dụng kết quả Vocabulary Mapper.
- `summary`: thống kê và danh sách ID chưa hỗ trợ.
- `candidate-in-scope` / `candidate-outside-scope`: ứng viên, không phải kết luận ngữ pháp.
- `manual-review`: không chọn ID theo phạm vi để né lỗi.

## Giới hạn

42/52 ID có ít nhất một quy tắc gợi ý dấu hiệu, KHÔNG phải 42 cấu trúc được nhận diện đầy đủ. Còn 10 ID chưa có quy tắc. Các cấu trúc nhiều từ, đuôi biến thể, kính ngữ, từ đồng âm, số từ, bất quy tắc, biểu hiện cố định và ngữ pháp không nằm trong registry cần thẩm định. Không tự tạo review đã xác nhận hoặc xuất bản. Không sửa Validator. Grammar Mapper dùng lại giới hạn của Vocabulary Mapper 0.1: token có độ dài bằng 0 hoặc vượt ranh giới khoảng trắng có thể bị chặn; cần nâng cấp trong bản tiếp theo.

Đã chạy 12 kiểm thử mới, 11 kiểm thử Mapper cũ, 17 kiểm thử Foundation trên source-index thật đi kèm Foundation và fixture token do người dùng cung cấp. Không chạy trực tiếp Kiwi trong môi trường đóng gói. Cần nghiệm thu live trên máy Windows. Cấu trúc tag tham khảo: https://github.com/bab2min/kiwipiepy#품사-태그 .
