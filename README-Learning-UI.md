# Korean Mastery V3 — nâng cấp thư viện kiến thức

Giải nén vào thư mục gốc của dự án V3 đã tách file. Sao lưu index.html, css/style.css, js/study-ui.js và tiến độ trước khi thay thế. Đây là gói cập nhật, không phải dự án độc lập: cần giữ nguyên engine.js và các file data bài tập hiện có.

## Phạm vi
- index.html: giữ các ID mà engine dùng, bổ sung khung danh sách và trang chi tiết từ vựng/ngữ pháp.
- css/style.css: bổ sung kiểu trình bày nội dung chi tiết, responsive, hover, click, focus và reduced motion; giữ CSS bài tập.
- js/study-ui.js: thay toàn bộ controller giao diện cũ; lấy kiến thức từ GRAMMAR_LEARNING và VOCABULARY_LEARNING, không lấy từ DATA.q. DATA.q chỉ dùng cho thống kê ngân hàng luyện tập.
- data/learning/grammar/: 15 bài, 52 chủ điểm; giữ nguyên byte của bộ ngữ pháp đã cung cấp trước đó. Dữ liệu vẫn ở trạng thái draft, không phải đã kiểm định đầy đủ.
- data/learning/vocabulary/lesson-01.js: 3 mục mẫu để test giao diện, chưa phải bài 1 hoàn chỉnh.
- data/learning/vocabulary-learning.js: registry hỗ trợ 15 bài; bài chưa tải trả về mảng rỗng.

Nếu đã chỉnh sửa dữ liệu ngữ pháp sau lần nhận file trước, giữ bản ngữ pháp của bạn thay vì ghi đè bằng bản trong ZIP.

## Thêm từ vựng
Tạo `data/learning/vocabulary/lesson-02.js` với `const VOCABULARY_LESSON_02 = [...]` (ID duy nhất, lesson bằng 2). Tương tự đến bài 15. Thêm `<script src="./data/learning/vocabulary/lesson-02.js"></script>` trước script `./data/learning/vocabulary-learning.js` trong index.html. Không cần sửa registry hay controller. Mỗi mục hỗ trợ word, meaning (chuỗi hoặc mảng), type, pronunciation, description, conjugations, examples, collocations, notes, commonMistakes, relatedWords, synonyms, antonyms, grammarRefs, sources, metadata. Không tạo file trống chỉ để đủ số lượng.

## Điều hướng
- #grammar, #vocab: danh sách, tìm kiếm, lọc bài và loại kiến thức, phân trang 24 mục.
- #grammar/GL-01-003, #vocab/VL-01-001: trang chi tiết; có mục lục, bảng cuộn ngang, liên kết kiến thức, mục trước/sau. Quay lại danh sách giữ bộ lọc và trang.
- Trường trống được ẩn. Nguồn tham khảo chỉ mở trực tuyến khi nhấn liên kết. Dữ liệu chính dùng script cổ điển, không fetch, không ES module, không cần cài thư viện.
- Nút luyện tập chỉ điều hướng đến khu vực luyện tập, chưa tự lọc theo kiến thức. Không thay đổi cách lưu tiến độ. Chưa triển khai phát âm/audio, ghi nhớ từ hay theo dõi kiến thức riêng.

## Kiểm thử
Cú pháp JS được kiểm tra bằng Node.js. Kiểm thử Chromium bằng nội dung HTML/CSS/JS nạp trực tiếp (chính sách môi trường chặn điều hướng file:// và HTTP), trên bộ dữ liệu V3 gốc và engine cập nhật dùng làm fixture, không phải bản dự án mới nhất trên máy người dùng. Kiểm tra danh sách 52 chủ điểm, lọc bài 1, mở chi tiết 은/는, quay lại giữ bộ lọc, mở từ mẫu 학생, chuyển sang ngữ pháp liên quan, hiển thị luyện tập và không tràn ngang trang chi tiết ở 1366/768/390/320px. Không kiểm thử đầy đủ các chức năng luyện tập hoặc cách mở file:// trên máy người dùng.
