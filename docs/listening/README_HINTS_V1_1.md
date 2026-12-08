# Listening Test 1.1 / DATA Studio 2.2.0 — Hỗ trợ học nghe

## Cài đặt
Sao lưu bản nháp DATA (Tải JSON/Lưu nháp JSON). Giải nén ZIP vào thư mục gốc dự án, hợp nhất thư mục, ghi đè các file công cụ trùng tên. Không xóa docs/tools. Bản vá không chứa `data/`, `assets/`, `index.html` hoặc 15 template gốc; không thay đổi ID, đáp án, MP3, ảnh.

Mở lại Studio bằng `start-local.bat` (cổng 8765), Ctrl+F5. Mở Listening Test qua Live Server hoặc `python -m http.server 8770 --bind 127.0.0.1` từ thư mục gốc và truy cập `http://127.0.0.1:8770/listening-test.html`, Ctrl+F5.

## DATA tương thích ngược
- `exercise.transcript` đã có trong schema 2.0.0: null nếu chưa nhập; hoặc `{status,sourcePages,segments:[{id,speaker,korean,vietnamese,start,end}]}`. Lời thoại tiếng Hàn lấy từ phụ lục sách; bản dịch và thời điểm tùy chọn.
- `blocks[].translation`: trường mới, string hoặc null, tùy chọn ở mọi Block kể cả block con. Khung/JSON cũ không cần sửa tay. Studio tự bổ sung null khi nạp. Khi lưu/xuất, trường sẽ có trong DATA đã nạp. Hai bản schema đã đồng bộ, schemaVersion giữ 2.0.0 (bổ sung trường tùy chọn; phải dùng validator mới khi đọc DATA có trường mới).
- Bản dịch là nội dung đề bài, không phải lời thoại hoặc đáp án. Khi đề có ô trống, giữ ô trống tương ứng. Không dịch alt ảnh thành đáp án hoặc giải nghĩa nghề nghiệp cho bài chỉ có tranh.

## Bài 01
Mở bản nháp đã soạn ở DATA Studio. Chọn nút "Nạp bản dịch mẫu bài 01 (giữ DATA hiện tại)" để thêm 8 bản dịch thuộc Track 007, 009, 010. Chỉ điền block có ID và nội dung nguồn khớp với mẫu, chưa có bản dịch. Không đổi đáp án, lời thoại hoặc ảnh. Nếu đã thay đổi nội dung block, công cụ bỏ qua; nhập bản dịch thủ công trong mục "Dịch câu hỏi (tùy chọn)". Kiểm tra lại lời dịch. Lưu nháp JSON, kiểm định, xuất lại JS chính thức. Listening Test cũng có thể nhập trực tiếp JSON để thử trước khi xuất.

## Quy tắc transcript
- Mỗi lần làm một Track bắt đầu từ 0/3, không dùng chung với Track khác. Làm lại, đổi Track, nạp lại bài hoặc F5 đặt lại bộ đếm giống câu trả lời hiện tại.
- Một lượt nghe được tính khi trình phát bắt đầu từ đầu, phát tuần tự và báo ended ở cuối file. Tạm dừng rồi tiếp tục được phép; thay tốc độ được phép. Mọi thao tác tua làm mất lượt đang nghe; tua về đầu rồi nghe đầy đủ lại bắt đầu lượt mới. Các lượt đã hoàn tất không bị trừ khi tua.
- Nút transcript chỉ hiện trước nộp khi đủ 3 lượt hoàn tất và có lời thoại. Không tự mở nội dung. Sau khi nộp, lời thoại có thể xem để ôn như bản V1 (kể cả chưa đủ 3 lượt). Không có lời thoại thì không hiện nút.
- Bản dịch đề bài hiển thị dưới nút "Dịch câu hỏi", có thể mở ngay, không phụ thuộc lượt nghe hoặc nộp bài. Không hiện nút khi block chưa có bản dịch.
- Theo dõi sự kiện play/playing, timeupdate, pause, seeking/seeked, ratechange, ended. Có dung sai nhỏ của đồng hồ trình phát để tránh bỏ lượt vì độ trễ giải mã; không xác minh được người dùng thực sự đang nghe hay tắt tiếng. Đây là quy tắc học trên client, không phải bảo mật chống sửa DevTools.

## Kiểm thử
`node docs/listening/test-listen-gate.cjs`
`node docs/listening/test-listening-core.cjs` (dùng file DATA bài 01 đã xuất)

Để thử trực tiếp: mở Track 005, tua gần cuối và phát hết (0/3), phát trọn 2 lượt (2/3, chưa có nút), phát trọn lượt 3 (nút xuất hiện). Mở lời thoại khi chưa nộp. Làm lại, kiểm tra reset 0/3. Track 007 mở dịch ngay. Nộp trước 3 lượt vẫn xem transcript để ôn tập sau nộp. Kiểm tra đủ 6 Track như README_LISTENING_TEST.md, điểm chấm không thay đổi.

## Giới hạn
Chưa kiểm thử HTTP localhost và quyền file thật trên máy Windows của người dùng. Kiểm thử Chromium nạp trực tiếp mã và MP3 thử nghiệm, mô phỏng fetch/LocalStorage; không xác nhận nội dung âm thanh của 153 file. Các bài 02–15 chưa có bản dịch/lời thoại mới, chỉ có khả năng nhập liệu và hiển thị. Chưa tích hợp index.html hoặc dashboard.
