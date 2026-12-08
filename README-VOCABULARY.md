# Korean Mastery V3 — Danh mục từ vựng

Nguồn: workbook Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx, 15 sheet. Danh mục có từ mở rộng; chưa xác nhận mục nào thuộc sách. Không lấy dữ liệu từ ngân hàng bài tập.

1181 dòng nguồn; 1051 mục sau gộp trùng chính xác từ + nghĩa (không phân biệt hoa thường) + loại từ; 1011 cách viết. Giữ các nhóm khác nghĩa/loại từ để thẩm định, không khẳng định là từ đồng âm. `sourceRows` giữ sheet/dòng/giá trị gốc. `lesson` là bài sở hữu ID; `lessons` là tất cả bài xuất hiện. Không đổi ID sau khi cấp. Giữ ID ba mục mẫu bài 1.

## Tích hợp
Sao lưu dự án. Copy data/learning/vocabulary và vocabulary-learning.js vào đúng thư mục. Thay riêng khối script từ vựng trong index.html bằng vocabulary-script-links.txt (trước study-ui.js). Copy js/study-ui.js nếu đang dùng đúng bản Learning UI trước đó; thay đổi chỉ để lọc lessons và báo trạng thái. Nếu đã chỉnh UI riêng, thay điều kiện x.lesson===n và x.lesson===+select.value bằng (x.lessons||[x.lesson]).includes(n) và (x.lessons||[x.lesson]).includes(+select.value). Không ghi đè các thay đổi khác.

## Giới hạn
Đây là bước chuẩn hóa danh mục, không phải bộ 24 nhóm kiến thức hoàn chỉnh. Chưa kiểm chứng từng nghĩa, loại từ, phát âm, sách hay ảnh. images rỗng; pronunciation null trừ dữ liệu mẫu. Không tạo dữ liệu giả. Nguồn tra cứu chính thức: https://krdict.korean.go.kr/ . Không sửa engine hay dữ liệu bài tập.

## Thống kê
| Bài | Dòng nguồn | Mục hiện trong bài | Object lưu vật lý |
|---|---:|---:|---:|
| 01 | 60 | 60 | 60 |
| 02 | 61 | 61 | 60 |
| 03 | 62 | 62 | 59 |
| 04 | 86 | 86 | 86 |
| 05 | 88 | 88 | 83 |
| 06 | 62 | 62 | 52 |
| 07 | 77 | 77 | 68 |
| 08 | 100 | 100 | 87 |
| 09 | 94 | 94 | 78 |
| 10 | 85 | 85 | 77 |
| 11 | 78 | 78 | 72 |
| 12 | 75 | 75 | 69 |
| 13 | 75 | 75 | 59 |
| 14 | 97 | 97 | 75 |
| 15 | 81 | 81 | 66 |
