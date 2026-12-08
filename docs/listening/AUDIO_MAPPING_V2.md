# SC1 Audio mapping — cập nhật lưu phẳng

Quyết định đã được người dùng xác nhận bằng MP3 085 và 086 đối chiếu bài 09. Tất cả 153 file MP3 lưu trực tiếp trong `assets/audio/listening/beginner-01/`.

- CD1: track 1–84 → filename = track, đệm 3 chữ số.
- CD2: track 1–69 → filename = track + 84, đệm 3 chữ số.
- Không đổi `audio.disc` hoặc `audio.number` trong các template. Không đổi tên MP3.
- 104 bài tập nghe tham chiếu 104 file; 49 file còn lại thuộc bảng chữ và phát âm.
- Validator `audioPath` từ chối CD/Track ngoài phạm vi. Manifest đã cập nhật toàn bộ 104 đường dẫn. Tất cả tài liệu cũ nói về cd-01/cd-02 phải đọc theo quy ước thay thế này.

Ví dụ: CD1/005 → 005.mp3; CD2/001 → 085.mp3; CD2/066 → 150.mp3; CD2/069 → 153.mp3.
