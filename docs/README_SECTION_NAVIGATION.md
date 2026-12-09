# Korean Mastery V3 — Shared Section Navigation 1.0

## Mục tiêu
Đi thẳng tới tiến độ của từng phân hệ; mục lục sticky trên desktop, thanh mục lục cuộn ngang trên mobile, Scroll Spy, highlight 2,2 giây, bù chiều cao header, mở details bị đóng, hỗ trợ Back/Forward. Không thay engine, DATA, LocalStorage, các bộ chấm điểm hoặc Auto Next 5 giây.

## Cài đặt
1. Giải nén vào gốc `D:\Korean_Mastery_V3`. Không chép đè index.html bằng một bản HTML cũ. Gói chỉ có 2 tài nguyên mới và công cụ cài đặt.
2. `python tools/install-section-navigation.py` (dry run). Kiểm tra `changedFiles`, `warnings`.
3. `python tools/install-section-navigation.py --apply`. Công cụ sao lưu tất cả file sẽ sửa vào `backups/section-navigation-<timestamp>/` rồi cập nhật tại chỗ. Chạy lại sẽ không chèn trùng.
4. `node --check js/core/section-navigation.js` và nếu có `node tools/test-memory.cjs`.
5. Mở địa chỉ Live Server cũ, Ctrl+F5 ở các trang. Không đổi cổng (LocalStorage theo origin).

## File và phạm vi
- `js/core/section-navigation.js`: module dùng chung `window.KMSectionNavigation`, không sở hữu router; study-ui.js tiếp tục mở view.
- `css/core/section-navigation.css`: bố cục và highlight riêng, giới hạn chiều rộng bảng trong trang Tiến độ.
- `tools/install-section-navigation.py`: thêm link CSS/script vào index; sửa đúng các liên kết HTML của memory, listening, stories/story nếu tồn tại; tách suffix điều hướng Memory V1.2 đã biết bằng kiểm tra SHA256; nếu phiên bản khác giữ nguyên và báo cảnh báo. Script dùng chung được nạp trước memory-dashboard nếu có.
- `js/study-dashboard.js`: chỉ sửa các đoạn đã biết, thêm vùng `practice-progress`, `knowledge-progress`, `knowledge-backup`, bộ lọc loại kiến thức. Nếu không nhận ra phiên bản, không ghi đè file, giữ fallback vào bảng kiến thức chung (không tự lọc).
- Không thay `study-ui.js`, `memory-core.js`, `memory-ui.js`, DATA hay tiến độ trình duyệt.

## Đường dẫn chuẩn
| Mục | Hash |
| --- | --- |
| Tổng hợp | #progress-view/progress-overview |
| Ôn tập | #progress-view/practice-progress |
| Từ vựng | #progress-view/vocabulary-progress |
| Ngữ pháp | #progress-view/grammar-progress |
| Luyện nghe | #progress-view/listening-progress |
| Luyện viết | #progress-view/km-memory-progress |
| Đọc truyện | #progress-view/km-story-progress |
| Thành thạo | #progress-view/progress-mastery |
| Sao lưu kiến thức | #progress-view/knowledge-backup |
| Sao lưu luyện tập | #progress-view/progress-tools |

Từ vựng và ngữ pháp dùng chung bảng `knowledge-progress`. Khi mở link, chọn loại kiến thức tương ứng, chuyển trạng thái sang Tất cả; bộ lọc bài và từ khóa đang dùng được giữ nguyên. Không tách hoặc nhân đôi storage. Story Lab giữ quản lý local, bổ sung link riêng về trung tâm. `#progress-view` vẫn mở đầu trang. Mục lục chỉ hiện mục tìm thấy trong DOM, sắp theo vị trí thật; vùng mới thêm chậm được nhận diện lại. Mục đích chưa xuất hiện sẽ được chờ tối đa 8 giây, rồi báo không tìm thấy ở trang Tiến độ. Không cuộn lại chỉ vì bảng render lại.

## Luyện nghe / phiên bản khác
Không có file `listening.html` và `listen-progress.js` thật trong snapshot kiểm thử. Installer đã kiểm thử sửa href trên fixture; runtime đã kiểm thử nhận diện panel `.klp-panel` xuất hiện chậm. Resolver nhận ID `klp-progress`, `km-listening-progress`, `listening-progress` trong `#progress-view`, hoặc đúng một panel cấp ngoài `.klp-panel`. Nếu trang của bạn có nhiều panel hoặc tên khác, đặt `id="listening-progress"` trên phần bao quanh toàn bộ tiến độ luyện nghe (chỉ khi ID chưa tồn tại), và nếu cần sửa nút quản lý thành `href="./index.html#progress-view/listening-progress"`. Không gán ID dự đoán cho phần khác. Nếu installer báo khác phiên bản study-dashboard hoặc không tìm thấy đích, gửi index.html, study-dashboard.js, listening.html và listen-progress.js hiện tại để hiệu chỉnh. Nếu Story Lab mới chỉ có Studio và chưa có dashboard production, mục Đọc truyện không hiện cho đến khi có panel thực tế.

## Mở rộng
Một phân hệ mới dùng `#progress-view/<id>` hoặc `#home/<id>`; id thuộc đúng view, duy nhất, chữ Latin/số/gạch ngang/gạch dưới bắt đầu bằng chữ. Để đưa vào mục lục, thêm cặp [id, nhãn] trong `entries` của module; liên kết sâu bất kỳ ID hợp lệ trong view vẫn được xử lý mà không cần thêm mục lục.

## Nghiệm thu trên máy thật
- Từ trang từ vựng/ngữ pháp/ôn tập nhấn Quản lý tiến độ, tới đúng bảng; kiểm tra loại kiến thức.
- Từ luyện viết, nghe, đọc truyện nhấn link Tiến độ hoặc Xem tiến độ tổng hợp; không phải tìm thủ công.
- Mục lục bấm đúng đích, cuộn tay đổi mục đang xem, bấm lại cùng mục định vị lại.
- Thử Back/Forward, F5 ở URL sâu, nội dung thu gọn, mobile 375px; kiểm tra console không lỗi. Giữ nguyên tiến độ trước và sau cài đặt.
- Kiểm tra Memory Lab Auto Next và thử thách 30 giây.

## Hoàn tác
Sao chép các file trong thư mục backup tương ứng trở lại gốc (giữ cấu trúc thư mục). Hai file core mới có thể giữ hoặc xóa sau khi khôi phục index. Không reset LocalStorage. Nếu đã chỉnh file sau khi cài, so sánh backup trước khi chép đè để tránh mất sửa đổi mới.
