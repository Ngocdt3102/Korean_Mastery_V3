# Listening DATA Templates V2

## Mục đích
Bộ khung dự thảo cho Korean Mastery V3, dựa trên `LISTENING_INVENTORY.md`, Listening Schema 2.0.0 và đối chiếu trực quan các trang đề nghe của 15 bài. Chưa phải dữ liệu có thể làm bài/chấm điểm. Không sửa engine, UI, DATA cũ hoặc công cụ V1.

## Thành phần
- `data/listening/drafts/lesson-01.js` ... `lesson-15.js`: 15 object JS thuần, tên hằng `LISTENING_LESSON_01` ... `LISTENING_LESSON_15`. **Không thêm vào index.html/registry học tập chính** khi còn draft.
- `tools/listening-studio/templates/lesson-XX.json`: bản JSON tương đương hoàn toàn với JS, dùng để DATA Studio V2 đọc và sinh form. Hai bản là snapshot tương đương, không tự đồng bộ nếu sửa thủ công. Studio V2 sẽ dùng JSON làm bản nhập liệu, xuất lại JS khi hoàn thành.
- `tools/listening-studio/templates/manifest.json`: danh sách bài, 104 exercise, trang, CD/Track, số Response và ảnh theo bài tập.
- `tools/listening-studio/templates/image-manifest.json`: 194 tên ảnh dự kiến, đường dẫn, trang và vai trò, dùng làm đầu vào cho Image Studio nâng cấp.
- `docs/listening/IMAGE_CHECKLIST.csv`: cùng danh sách ảnh, UTF-8 BOM, mở bằng Excel được.
- `docs/listening/`: schema, tài liệu, validator, test và báo cáo.

## Cài đặt
Giải nén vào một thư mục staging riêng trước, kiểm tra rồi mới chép các thư mục con vào thư mục gốc dự án. Không ghi đè DATA cũ hoặc bản nháp đang chỉnh sửa. Nếu đã có tài liệu schema ở docs/listening, đối chiếu trước khi thay thế. Không cần chạy app hoặc thêm script vào index.html. Đây chưa phải bản DATA Studio V2.

## Quy ước
- 15 bài, 45 mục, 104 bài tập; 425 Response, 194 file WebP dự kiến (bao gồm 2 ảnh mẫu nguyên khối không chấm), 104 đường dẫn MP3 riêng biệt; CD1 có 56, CD2 có 48.
- Giữ nguyên ID và thứ tự Response/Block của khung bài 01 V2 cũ. Mỗi bài có `status: "draft"`, mỗi đáp án `status: "unverified"`, `correct: null`, `evidence.page: null`; transcript chưa nhập. `source.answerPages` chỉ là phạm vi đáp án theo bài, không xác nhận trang của từng câu.
- Các trường tiếng Hàn, lựa chọn, tên người, alt ảnh và đoạn lời thoại còn `null` là ô chờ nhập; không phải chuỗi rỗng để hiển thị. Một số nhãn cấu trúc (số vị trí, số thứ tự, nhãn phiếu ghi chú) và hướng dẫn tiếng Việt diễn đạt lại đã điền sẵn.
- Hội thoại giữ số dòng và số vị trí trống theo khảo sát; các `text` null trước/sau slot là vùng nhập linh hoạt, chưa xác nhận chính xác ranh giới từ hoặc dấu câu. DATA Studio phải cho sửa, thêm/bớt text parts và giữ Response ID khi có thể. Không chấm khi chưa hoàn chỉnh.
- Một–nhiều CD1/056: tối đa hai cạnh đi từ mỗi người, một cạnh đến mỗi trái cây theo khung kiểm kê. Nối nhiều cột: chỉ nối cột kề; phương án dư không cần nối.
- Track CD1/070 giữ thứ tự văn bản → hình ảnh → văn bản; CD2/006 nhập → chọn → nhập; CD1/030 câu cuối là lựa chọn nội tuyến. Các block nhóm và bảng không tính điểm riêng.
- Điểm mặc định 1/Response, matching `exact` như schema; đây là điểm đề xuất, không phải thang điểm sách. Các profile nhập liệu là mặc định kỹ thuật; rà lại với đáp án thật, đặc biệt giờ, tuổi, ngày tháng và biến thể chữ/số.
- 194 ảnh là **kế hoạch cắt** không phải ảnh đã có. Hai ví dụ (trang 99 và 319) được cắt nguyên vùng mẫu có đánh dấu đáp án; không tính điểm. Bản đồ/sơ đồ giữ nguyên ảnh chung, phiếu lựa chọn CD2/025 dùng 3 ảnh. Có thể giảm số ảnh bằng cách dựng lịch/phiếu bằng text sau này, nhưng cần cập nhật manifest đồng bộ.
- Tên ảnh vẫn theo `{page}-{exercise}-{question}[-suffix].webp`; trong nhóm nối dùng số nhóm + a/b/c cho ảnh bên phải, ảnh bên trái theo thứ tự phần tử. Với bài có nhân vật, `-person` là ảnh đại diện; `-scene`, `-map` là hình chung; `-example` là ảnh mẫu. Không đặt tên theo số Track vì trang và BT đã định danh hình ảnh trong bài. Danh sách chi tiết tại manifest/CSV.
- MP3 giữ nguyên tên số ba chữ số; tất cả 153 file nằm trực tiếp trong `assets/audio/listening/beginner-01/`; CD2 quy đổi cộng 84. Ảnh tại `assets/images/listening/lesson-XX/`. Chưa có file MP3/ảnh thật để kiểm tra tồn tại/phát/đúng nội dung. Không kèm tài nguyên giáo trình; kiểm tra quyền trước khi phát hành công khai.

## Kiểm thử
Từ thư mục gốc chứa bộ khung:
```
node docs/listening/validate-drafts.cjs
node docs/listening/test-semantic.cjs
python -m pip install jsonschema
python docs/listening/validate-structure.py
```
Tùy chọn kiểm tra đường dẫn tài nguyên có thật trên máy (chỉ tồn tại file, không xác minh nội dung):
```
node docs/listening/validate-drafts.cjs "D:\Korean_Mastery_V3"
```
Validator in danh sách tài nguyên thiếu nếu có; warning nội dung draft là dự kiến và không được nhầm với lỗi schema. Script validate-drafts dành cho bộ khung gốc chưa nhập nội dung, có kiểm tra tất cả đáp án null và từ chối ready; sau khi nhập liệu dùng JSON Schema + validate-semantic.js, không dùng kiểm tra snapshot gốc để chấm dữ liệu đã nhập.

## Tiếp theo
Xây dựng DATA Studio V2 đọc JSON template theo bài, dựng form theo Block và Response Kind; cho phép chỉnh sửa, xem trước, chọn ảnh theo manifest, kiểm tra file thật, nhập và xác minh đáp án, lưu bản nháp, xuất JS. Đồng thời nâng cấp Image Studio để chọn bài tập và lấy danh sách filename dự kiến trực tiếp từ image-manifest.json. Chưa nạp các draft vào app người học.
