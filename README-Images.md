# Korean Mastery V3 — Cấu trúc lưu trữ hình ảnh

## Phạm vi
Bước 1: chỉ tạo thư mục lưu trữ ảnh từ vựng, placeholder và tài liệu quản lý nguồn. Chưa tải ảnh thật, chưa biên soạn DATA và chưa sửa HTML/CSS/JS. Giải nén ZIP tại thư mục gốc chứa `index.html`.

## Cấu trúc
```text
assets/images/vocabulary/
├── lesson-01/
├── lesson-02/
├── ...
├── lesson-15/
└── shared/
    └── placeholder.svg
```
Mỗi thư mục bài có `.gitkeep` để được giữ lại khi dùng Git. Đây không phải ảnh.

## Quy tắc đặt tên
- ID từ: `VL-03-001` (ví dụ minh họa, chưa cấp ID chính thức).
- ID ảnh: `IMG-VL-03-001-01`.
- Ảnh chi tiết: `VL-03-001-01.webp`.
- Thumbnail: `VL-03-001-01-thumb.webp`.
- Ảnh tiếp theo: tăng hậu tố `02`, `03`...
- Đặt ảnh trong bài sở hữu object chính; từ xuất hiện ở nhiều bài có thể tham chiếu cùng ảnh. Không nhân bản file.
- `shared/` dành cho placeholder và ảnh dùng chung có hồ sơ nguồn rõ ràng.

## Đường dẫn DATA
Đường dẫn tương đối được giải quyết theo trang `index.html`, không theo vị trí file JS. Ví dụ sau chỉ minh họa tên file tương lai, chưa tồn tại:
```js
images: [{
  id: "IMG-VL-03-001-01",
  role: "cover",
  type: "photo",
  src: "./assets/images/vocabulary/lesson-03/VL-03-001-01.webp",
  thumbnail: "./assets/images/vocabulary/lesson-03/VL-03-001-01-thumb.webp",
  alt: "Người đang học bài"
}]
```
Khi chưa có ảnh thật, dùng `images: []`. Giao diện có thể dùng `./assets/images/vocabulary/shared/placeholder.svg` làm fallback hoặc hiển thị card chữ. Không đưa đường dẫn ảnh chưa tồn tại vào DATA vận hành.

## Kích thước mục tiêu
| Loại | Kích thước tối đa đề xuất | Dung lượng mục tiêu |
|---|---|---|
| Thumbnail WebP | 320 × 240 | 10–25 KB |
| Ảnh chi tiết WebP | 800 × 600 | 40–100 KB |

Giữ tỷ lệ gốc nếu việc cắt ảnh làm sai nghĩa; không kéo giãn ảnh. Dung lượng là mục tiêu, không phải giới hạn bắt buộc. Sử dụng lazy loading cho danh sách ảnh khi triển khai UI.

## Nguồn ảnh
Ưu tiên từ điển 한국어기초사전 (kiểm tra điều kiện từng tài nguyên), Wikimedia Commons và Openverse (kiểm tra lại trang gốc). Lưu hồ sơ nguồn, tác giả, giấy phép, ghi công và thay đổi trong DATA và `IMAGE_LICENSES.md`. Không tải ảnh có watermark hoặc chưa rõ quyền phân phối.

## Bước tiếp theo
Chốt danh mục và ID từ vựng từng bài trước khi thu thập ảnh. Sau đó xây dựng công cụ tìm ảnh, duyệt nội dung và giấy phép, tải ảnh, chuyển WebP, tạo thumbnail và kiểm tra đường dẫn. Không cần máy chủ hay Python để người học mở ứng dụng; công cụ biên soạn sẽ được bổ sung riêng.
