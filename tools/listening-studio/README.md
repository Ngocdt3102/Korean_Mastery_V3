# Listening Dataset Studio V1

Hai trang web local, không cần backend, không CDN, không API. Dùng Chrome hoặc Edge trên Windows. Công cụ biên soạn độc lập, không thay đổi engine học tập.

## Cài đặt và chạy
1. Giải nén cả thư mục `tools/listening-studio` vào thư mục gốc Korean_Mastery_V3.
2. Mở `image-studio.html` hoặc `data-studio.html` bằng Live Server trong VS Code (Open with Live Server). Hoặc mở PowerShell trong thư mục listening-studio và chạy `py -m http.server 8765 --bind 127.0.0.1`, rồi mở `http://127.0.0.1:8765/image-studio.html`. Python chỉ phục vụ các file tĩnh, không ghi dữ liệu hay xử lý API. Có thể dùng `start-local.bat` để chạy lệnh này.
3. Nhấn **Chọn thư mục**, chọn chính thư mục gốc Korean_Mastery_V3, cấp quyền đọc/ghi. Trang còn lại có nút **Dùng lại thư mục** (có thể hỏi quyền lại; nếu không được thì chọn lại). Không nhập đường dẫn Windows vào form. Không chọn thư mục Windows hệ thống.
4. Đặt các MP3 có tên 3 chữ số + `.mp3` vào `assets/audio/listening/beginner-01/cd-01/` (CD 2: `cd-02`, v.v.). Nếu bộ MP3 chỉ có một thư mục thì sử dụng CD 01. Không đổi tên file gốc. Các đường dẫn được quy định trong `common.js` và cùng quy tắc xuất DATA.

## Trang 1 - Image Studio
- Nhập bài học, trang sách, số bài tập trên trang, câu bắt đầu. Chọn 1 ảnh/câu hoặc 2–4 lựa chọn/câu. Nếu đang bổ sung một ảnh giữa chừng, chọn câu và lựa chọn bắt đầu.
- Cắt ảnh bằng Win+Shift+S, chuyển sang trang và Ctrl+V. Lặp lại cho từng ảnh; clipboard Windows thông thường chỉ chứa lần cắt mới nhất, nhưng Studio tích lũy mọi lần dán. Có thể chọn/kéo thả nhiều file ảnh một lần.
- Kiểm tra thứ tự, tên file xem trước; dùng ↑ ↓, × để chỉnh. Mặc định chuyển WebP 90%, cạnh dài tối đa 1000px, không phóng to ảnh nhỏ.
- Submit lưu cả nhóm vào `assets/images/listening/lesson-XX/`. Nếu có tên trùng, mặc định dừng trước khi ghi; chỉ ghi đè khi bật tùy chọn và xác nhận. Nếu lỗi giữa chừng, báo tên các file đã ghi và giữ danh sách để xử lý. Không xóa file đã lưu khi xóa danh sách.
- Ví dụ trang 39 bài tập 1, 5 ảnh: `39-1-01.webp` ... `39-1-05.webp`. Bài tập 2, 2 lựa chọn/câu: `39-2-01-a.webp`, `39-2-01-b.webp`, ... `39-2-06-b.webp`. Nếu hai bài tập có cùng số trên cùng trang, tránh trùng tên bằng số bài tập ảnh khác và chọn thủ công ảnh tương ứng.

## Trang 2 - DATA Studio
- Mỗi file là một bài học; mặc định một object bài tập, một câu. Nhập tên bài, số mục, tiêu đề mục, số bài tập trong mục, trang đề và trang đáp án thật, hướng dẫn, loại, CD. Chọn MP3 từ danh sách có tìm kiếm và nghe thử. Chỉ tên file được điền vào input. Track tự suy ra từ tên khi xuất.
- Thêm object, thêm câu, thêm 5 câu, thêm/xóa lựa chọn theo nhu cầu. Nhân bản cấu trúc giữ loại và số lượng câu/lựa chọn nhưng không sao chép đáp án hay ảnh. Số bài tập trong mỗi mục cần duy nhất. Tên mục cùng số phải giống nhau.
- Chọn ảnh từng ô với hộp tìm kiếm và xem trước; hoặc dùng **Điền ảnh theo tên chuẩn** để điền các ảnh đã tồn tại dựa vào trang/số bài tập/câu/lựa chọn, không thay ô có dữ liệu. Nếu số bài tập ảnh khác số bài tập trong mục, dùng chọn thủ công.
- Đáp án dạng chọn ảnh/chữ: a, b, c...; đúng/sai: O/X; đánh số tranh: số nguyên từ 1 đến số câu; dạng tự luận: chuỗi, có thể nhập đáp án khác phân tách bằng `|`. Dán đáp án hàng loạt theo thứ tự câu bằng `|` hoặc xuống dòng. Matching/ordering dùng biểu diễn chuỗi thống nhất (vd 1-a;2-b, 2,1,3); engine luyện nghe tương lai phải hỗ trợ quy ước này. Không có chấm bài ở Studio.
- Ghi nhận xác minh theo đề, audio, đáp án, transcript; chỉ đánh dấu khi đã đối chiếu. `reviewed` luôn false cho tới đợt kiểm định độc lập. Không tự tạo đáp án hay transcript. Trang đáp án để trống nếu chưa xác định.
- Bản nháp tự lưu localStorage nếu trình duyệt cho phép. Tải/mở bản nháp JSON để tiếp tục sửa hoặc sao lưu. Không nhập lại JS trực tiếp trong V1; hãy giữ file JSON trước khi chuyển bài. Ảnh đang chờ ở Image Studio chỉ nằm trong RAM, cần Submit trước khi đóng trang.
- Cuối form điền tên file (gợi ý `lesson-01.js`). Kiểm tra & xem mã; Submit ghi vào `data/listening/`. Tải JS về cũng khả dụng nếu chưa cấp quyền thư mục. Mặc định không xuất khi còn lỗi; có tùy chọn draft nhưng không nên đưa draft vào engine chính. Không tự ghi đè.

## Hợp đồng DATA v1
File classic JS khai báo `const LISTENING_LESSON_01 = {...};` (số bài thay đổi). Không thực thi mã do người dùng nhập; tạo bằng JSON.stringify. Tên file có thể tùy chọn nhưng tên const theo lessonId, vì vậy không nạp hai file cùng lessonId cùng lúc.

- Lesson: `lessonId`, `title:{korean,vietnamese}`, `sections[]`.
- Section: `id: LS-01-01`, `order`, `title`, `exercises[]`.
- Exercise: `id: LE-01-01-01`, `lessonId`, `sectionId`, `order`, `page`, `instruction`, `type`, `source:{textbook,exercisePage,answerPage,exerciseNumber,sectionNumber}`, `audio:{collection:"SC1",disc:1,number:5}`, `transcript` (chuỗi hoặc null), `translation` (chuỗi hoặc null), `questions[]`, `verification`.
- Question: `id: LQ-01-01-01-01`, `order`, `prompt`, `image` (null hoặc `{src,alt}`), `options` (mảng `{id,text,image}`), `correctAnswer` (number/string/null), `acceptedAnswers` (mảng chuỗi), `explanation`, `points`, `reviewed:false`.
- Audio resolver: `assets/audio/listening/beginner-01/cd-${String(disc).padStart(2,'0')}/${String(number).padStart(3,'0')}.mp3`.
- ID sinh từ số bài, mục, bài tập và vị trí câu; không đổi thứ tự câu đã phát hành nếu muốn giữ tiến độ cũ. Các file JS mới chưa được engine chính nạp tự động; tích hợp registry và trình luyện nghe sau khi schema được chốt qua bài 1.

## Kiểm thử và giới hạn
- Node.js kiểm tra cú pháp 3 file JS.
- Chromium kiểm tra chuyển PNG thành WebP, ghi file với directory handle mô phỏng, tìm/chọn tên MP3 và ảnh, sinh JS đúng liên kết, thêm object/câu, chặn ghi đè và phát hiện thiếu đáp án. Không có lỗi JS trong các luồng thử.
- Môi trường kiểm thử chặn localhost; chưa thử hộp cấp quyền Windows thật, clipboard Win+Shift+S thật, phát âm thanh MP3 thật hay lưu LocalStorage/IndexedDB trong origin thực. Kiểm tra trên Chrome/Edge của bạn bằng một thư mục test trước.
- File System Access API cần quyền người dùng; không thể truy cập thư mục tùy ý mà chưa chọn. Quyền có thể hết hạn; dùng lại hoặc chọn lại. Không sử dụng mạng ngoại trừ máy chủ tĩnh localhost. Công cụ không tự xác minh đáp án/giáo trình. Chỉ kiểm tra cấu trúc và sự tồn tại file.
- Không đưa tài nguyên giáo trình lên GitHub Pages công khai khi chưa có quyền phân phối.
