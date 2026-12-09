# Korean Mastery V3 — Visual Home V2.0

## Cài đặt (yêu cầu đã cài Shared Section Navigation và Dashboard Compatibility Fix)
Giải nén vào thư mục gốc dự án. Không thay thế toàn bộ index.html hoặc study-dashboard.js bằng bản cũ.

```powershell
cd D:\Korean_Mastery_V3
python tools/install-home-visual.py
python tools/install-home-visual.py --apply
node --check js/dashboard/home-visual.js
node --check js/study-dashboard.js
node tools/test-memory.cjs
python tools/install-section-navigation.py
```

Installer mặc định dry-run; chỉ sửa index.html và study-dashboard.js khi `--apply`, sao lưu ở `backups/home-visual-<timestamp>/`. Kiểm tra các anchor và marker compatibility trước khi ghi; nếu BLOCKED thì dừng và gửi log. Chạy lần nữa phải không còn changedFiles. Ctrl+F5, dùng đúng origin Live Server cũ. Không cần thêm thư viện, internet, backend, DATA hay reset tiến độ.

## Thiết kế và nguồn số liệu
- KPI từ vựng/ngữ pháp: số ID được tự đánh dấu đã học / tổng ID registry; không gọi là đã thuộc.
- Ôn tập: dùng snapshot/counts hiện có trong study-dashboard.js. Vòng trạng thái: đúng, sai, cần tự đối chiếu, chưa chấm, chưa làm. Tỷ lệ giữa vòng = đúng / (đúng + sai). Biểu đồ theo dạng bài = đã trả lời / tổng câu dạng đó.
- 15 bài: chọn từ vựng, ngữ pháp, ôn tập hoặc luyện viết. Từ dùng chung xuất hiện ở các bài liên kết nhưng tổng toàn bộ theo ID riêng. Ôn tập theo q.lesson; mục chưa phân bài không thuộc biểu đồ 15 bài.
- Luyện viết: gọi KMMemory.Store và summarize, chỉ đọc. Biểu đồ đường 7/14/30 ngày tính theo ngày địa phương; chỉ lượt có ID trong registry hiện tại. Vòng kết quả và 3 chế độ tính theo lịch sử lưu. Không có dữ liệu: hiển thị dấu — đối với tỷ lệ không xác định.
- Luyện nghe: chỉ hiện nếu phát hiện module/panel nghe. Dùng bản ghi `km-listening-history-v1` dạng map LE-NN-NN-NN; tính score/max của bản ghi hợp lệ, bỏ qua bản ghi không hợp lệ và hiển thị cảnh báo. Không tự suy ra số track sẵn sàng hoặc lịch sử từng ngày. Giữ nguyên panel luyện nghe cũ để xem số liệu catalog chi tiết. Chưa kiểm thử trên listen-progress.js phiên bản thực tế mới nhất.
- Các liên kết sâu dùng Shared Section Navigation đã cài. Không sửa trang tiến độ; giữ nguyên panel Memory Lab, Listening Lab, bank-stats và liên kết nhanh nằm ngoài #desk-home. Story Lab chưa triển khai nên không thêm biểu đồ giả.
- Biểu đồ HTML/CSS và SVG thuần, hỗ trợ bảng số liệu của biểu đồ đường, màn hình nhỏ, reduced motion. Tất cả đọc localStorage, không ghi.
- Làm mới khi vào Tổng quan, bấm Làm mới, đổi filter, pageshow/visibilitychange hoặc storage event nghe/viết. Các filter lưu trong phiên trang, không lưu vào tiến độ. Nếu module lỗi, home cũ vẫn được render.

## Khôi phục
Sao chép index.html và js/study-dashboard.js từ đúng thư mục backup về vị trí cũ, giữ các file mới nếu muốn (sẽ không được nạp). Không xóa LocalStorage.

## Kiểm thử
Xem TEST_HOME_VISUAL.txt. Registry thực tế 1062/52; HTML test tích hợp từ bản sao cũ và module hiện có; practice và listening dùng fixture. Chưa chạy trên máy người học, chưa kiểm thử full bank/production listening module.
