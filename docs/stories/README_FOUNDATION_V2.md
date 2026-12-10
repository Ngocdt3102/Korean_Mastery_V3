# Story Lab V2 — Foundation 0.1

Bản nền tảng biên soạn, không phải Reader/Studio UI, không cài đè V1. Dữ liệu phân tích từ chính learning.zip gồm 32 JS. Không chỉnh sửa dữ liệu gốc. Đặt các thư mục tools/ và docs/ vào root Korean_Mastery_V3.

## Chạy trên Windows (PowerShell, từ root dự án)

```powershell
node tools/story-studio/build-scope.cjs data/learning
python -m pip install -r tools/story-studio/requirements.txt
python tools/story-studio/test_validator.py
python tools/story-studio/validate_story.py tools/story-studio/examples/story-draft.json --review tools/story-studio/examples/review-draft.json --out tools/story-studio/examples/draft-report.json
```

Lệnh cuối trả exit code 1 là **đúng**: ví dụ ngắn chỉ là draft. Test fixture tổng hợp kiểm tra logic, không phải truyện tự nhiên hay thẩm định ngôn ngữ. Node.js 18+; Python 3.10+. Chỉ chạy build-scope với JS DATA nội bộ tin cậy. Không chạy JS lạ. Snapshot hiện có trong generated/, chạy lại sau mỗi cập nhật DATA. Nếu fingerprint thay đổi, tạo lại bản thẩm định, không chỉ sửa chuỗi hash.

## Kết quả dữ liệu nguồn

1.051 ID, 1.011 mặt chữ NFC, 38 nhóm trùng mặt chữ, 122 mục thuộc nhiều bài, 112 mục nhiều từ cách nhau bởi khoảng trắng, 2.121 ví dụ. 52 ID ngữ pháp, tất cả metadata.reviewed=false. Không có grammarRefs trỏ đến ID bị thiếu trong vocabulary. Đây là kiểm định dữ liệu, không xác nhận chính xác từ điển hay giáo trình.

`generated/source-index.json`: từ gốc, loại từ, nghĩa, membership, công thức ngữ pháp, phạm vi A/B/C, hash 32 file nguồn. `scope-NN.tsv` (UTF-8 BOM) dành cho người viết truyện, đọc bằng Excel hoặc VS Code. `collision-review.json`: các nhóm cần phân xử ngữ cảnh. `source-audit.json`: tổng hợp.

A = tất cả ID có lesson n trong lessons; B = union bài trước trừ A; C = bài n+1 trừ A/B. Bài 15 dùng externalVocabulary đã thẩm định, không sửa registry. Độ bao phủ A tính ID. Những ID đồng nghĩa/trùng mục phải được người biên soạn rà soát, không tự gán nhiều ID cho một lần xuất hiện. Nếu C cùng mặt chữ với A/B, phải giải quyết nghĩa thực tế; nếu cùng nghĩa đã học thì không bật dịch, không tính là từ mở rộng. Hiện máy chỉ kiểm tra có ghi quyết định ngữ cảnh, không hiểu nghĩa. Quy ước thận trọng tạm thời: 15 mặt chữ mở rộng khác nhau; ID và số mặt chữ báo cáo riêng. Chưa chốt cách hợp nhất từ đồng âm/đa nghĩa và ID tương đương.

## Schema và evidence

`story.schema.json` và `review.schema.json` là draft 2.0.0. Story runtime lưu blocks, sentences, segments và annotation chỉ cho C. Tách riêng review sidecar cho số từ, mapping, grammar. Không dịch toàn câu. ID duy nhất toàn bộ block/câu/cụm của một truyện. Nối segments.text phải bằng korean nguyên văn. Khoảng trắng giữa câu phải được giữ khi renderer nối câu (ví dụ thêm dấu cách giữa sentence trong cùng paragraph); trong câu không chèn thêm dấu. Đoạn heading không tính coverage/word count; chỉ đoạn paragraph tính số đoạn tối thiểu; dialogue có tính từ. Hình ảnh dùng đường dẫn assets/images/stories/lesson-NN/st-NN-NNN/...; tạm yêu cầu ít nhất 2 ảnh và ít nhất một ảnh giữa 2 đoạn, chờ xác nhận. Kiểm tra file tồn tại, chưa kiểm tra định dạng/kích thước/nội dung ảnh. Caption/alt/tiêu đề không tính độ dài/coverage. Heading tiếng Hàn có thể có annotation và phải đúng phạm vi, nhưng không tính coverage.

Review: `segments` map theo segment ID. `units` là phân đoạn đếm đã rà soát (offset Python Unicode code point, [start,end), tương đối với segment.text, không chồng lấp, phủ hết ký tự không phải khoảng trắng). Từ gốc + biến tố/trợ từ có thể gộp trong một unit lexical nếu được người rà soát xác nhận; các hình vị chức năng không đếm riêng. Cụm nhiều từ phải tách số đơn vị từ vựng đúng, không đếm số ref; `occurrences` có thể phủ nhiều units và được rà soát theo ngữ cảnh. Mỗi unit lexical phải được ánh xạ occurrence; mỗi occurrence ghi ID, lemma, span thực tế, reason; các trường hợp trùng mặt chữ với nền tảng thêm collisionDecision. grammarRefs ghi cấu trúc thực tế đã kiểm tra; không phải tất cả grammarRefs gợi ý từ DATA từ vựng. unresolved phải rỗng. Tên riêng không có trong DATA và chữ số chưa có chính sách miễn trừ; đánh dấu unresolved, không tự chấp nhận. Biểu hiện cố định đã học (안녕히 가세요 v.v.) có thể ghi fixedExpressions nếu toàn cụm khớp mục expression; không suy rộng mẫu ngữ pháp từ biểu hiện đó. Dấu câu có thể để segment riêng. Tất cả grammar flags phải được rà soát thủ công; việc chỉ khai báo ID hợp lệ không đủ chứng minh đã dùng đúng.

`reviewed` chỉ bật sau khi người có chuyên môn thực sự rà soát. `storyFingerprint` = SHA256 của JSON canonical theo hàm fingerprint() trong validate_story.py. `sourceFingerprint` từ build-scope. Không dùng bản review của truyện khác. Tính số từ lặp lại theo unit lexical; chưa tự phân tích ngôn ngữ. `structural-and-reviewed-evidence-pass` chỉ nghĩa là cấu trúc và evidence khai báo đạt, không phải xác nhận ngôn ngữ tự động. Không kết nối publish gate vào web ở phiên bản này.

## Kiwi (tùy chọn, chưa test runtime tại môi trường tạo gói)

```powershell
python -m pip install kiwipiepy==0.24.1
python tools/story-studio/kiwi_preview.py story.txt --out tokens.json
```

Kiwi xuất token form/tag/start/end/surface để người biên soạn kiểm tra. Không dùng số token thô làm độ dài. Chưa tích hợp chuẩn hóa động từ, từ ghép, danh sách tên riêng, mapping tự động ID, nhận diện ngữ pháp hoặc quyết định ngữ nghĩa. Cần thử trên máy thật rồi khóa phiên bản và hoàn thiện mapper. Tài liệu API: https://bab2min.github.io/kiwipiepy/ .

## Bước tiếp theo

1. Rà soát collision-review và scope-01.tsv. Bài 01 chỉ có 3 mục ngữ pháp: N+입니다, N+입니까?, N+은/는. Truyện 1000 từ với 60 từ trọng tâm và ít nhất 15 mở rộng phải thiết kế kỹ; chưa chứng minh khả thi với văn phong tự nhiên. Không thêm cấu trúc bài 2, 3 ngầm.
2. Chốt chính sách từ ghép, tên riêng, ID trùng nghĩa, biểu hiện cố định, thử Kiwi trên mẫu. Xây dựng mapping và giao diện Studio.
3. Biên soạn một Story thật, ảnh và thẩm định, sau đó phát triển Reader theo design đã thống nhất.
