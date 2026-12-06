# Korean Mastery V3 — Quy tắc tách mã nguồn

## 1. Mục tiêu và phạm vi

Tách file HTML nguyên khối của Korean Mastery V3 thành các file HTML, CSS, JavaScript và DATA JavaScript độc lập để dễ đọc, bảo trì, chỉnh sửa dữ liệu và phát triển chức năng sau này.

Đây chỉ là bước tổ chức lại mã nguồn V3, **không phải nâng cấp lên V4**.

- Giữ nguyên Vanilla JavaScript, HTML5 và CSS hiện tại.
- Giữ nguyên giao diện, chức năng, thuật toán chấm điểm và cấu trúc dữ liệu.
- Không chuyển sang React, Vue, ES Modules, JSON fetch, Vite hoặc Backend.
- Không yêu cầu npm, Node.js hay máy chủ để sử dụng ứng dụng.
- Tiếp tục hỗ trợ mở trực tiếp `index.html` trên trình duyệt và chạy offline.
- Chỉ thay đổi cách lưu trữ, khai báo và liên kết mã nguồn cần thiết cho việc tách file.

## 2. Cấu trúc thư mục mục tiêu

```text
Korean-Mastery-V3/
├── index.html
├── css/
│   └── style.css
├── data/
│   ├── metadata.js
│   ├── vocabulary.js
│   ├── translation.js
│   ├── numbers.js
│   ├── grammar.js
│   ├── inline-questions.js
│   ├── inline-tables.js
│   ├── reading-questions.js
│   └── reading-passages.js
├── js/
│   └── engine.js
└── README.md
```

Tổng cộng **12 file vận hành ứng dụng**, chưa tính README.md. Ba thư mục chính là `css/`, `data/`, `js/`. Chưa chia nhỏ engine hoặc CSS thành các module.

## 3. Phân công nội dung từng file

| STT | File | Nội dung | Biến dữ liệu |
|---:|---|---|---|
| 1 | `index.html` | Toàn bộ cấu trúc HTML, ID phần tử, nút bấm và liên kết tài nguyên | — |
| 2 | `css/style.css` | Toàn bộ CSS, kể cả feedback, Edit Inline, responsive và in ấn | — |
| 3 | `data/metadata.js` | Phiên bản, tên bài học, thống kê dữ liệu và metadata khác | `METADATA` |
| 4 | `data/vocabulary.js` | Tất cả câu hỏi `sec: "v"` | `VOCABULARY_DATA` |
| 5 | `data/translation.js` | Tất cả câu hỏi `sec: "t"` | `TRANSLATION_DATA` |
| 6 | `data/numbers.js` | Tất cả câu hỏi `sec: "n"` | `NUMBERS_DATA` |
| 7 | `data/grammar.js` | Tất cả câu hỏi `sec: "g"` | `GRAMMAR_DATA` |
| 8 | `data/inline-questions.js` | Tất cả ô luyện tập `sec: "i"` | `INLINE_QUESTIONS_DATA` |
| 9 | `data/inline-tables.js` | Cấu trúc bảng, cột, hàng mẫu và liên kết ID ô | `INLINE_TABLES_DATA` |
| 10 | `data/reading-questions.js` | Tất cả câu hỏi `sec: "r"` | `READING_QUESTIONS_DATA` |
| 11 | `data/reading-passages.js` | Toàn bộ đoạn văn đọc hiểu | `READING_PASSAGES_DATA` |
| 12 | `js/engine.js` | Tổng hợp DATA và toàn bộ logic xử lý hiện tại | `DATA`, `Q`, `P` và các biến engine |

## 4. Quy tắc đối với HTML và CSS

### index.html

- Giữ nguyên doctype, ngôn ngữ, charset UTF-8, viewport, cấu trúc DOM và mọi ID/class đang được engine sử dụng.
- Chuyển nội dung khối `<style>...</style>` sang `css/style.css`; không mang thẻ `<style>` vào file CSS.
- Chuyển các khối JavaScript dữ liệu và engine ra file tương ứng; không mang thẻ `<script>` vào file `.js`.
- Không đổi tên các phần tử giao diện, không xóa chức năng hoặc sửa nội dung giao diện trong bước này.
- Liên kết CSS trong `<head>`:

```html
<link rel="stylesheet" href="./css/style.css">
```

### css/style.css

Sao chép toàn bộ CSS theo đúng thứ tự ban đầu, kể cả media queries, CSS in ấn, các trạng thái `.feedback.good`, `.feedback.bad`, `.feedback.review`, `.feedback.blank` và `.answer-variants` nếu có. Không thiết kế lại. Nếu có `url(...)` trỏ tới tài nguyên cục bộ, điều chỉnh đường dẫn tương đối theo vị trí file CSS để tài nguyên vẫn tải đúng.

## 5. Quy tắc đối với DATA JavaScript

### 5.1. Phân loại

| SEC | Phần bài tập |
|---|---|
| `v` | Từ vựng |
| `t` | Dịch Việt – Hàn |
| `n` | Số đếm thuần Hàn và Hán Hàn |
| `g` | Ngữ pháp |
| `i` | Ngữ pháp Edit Inline |
| `r` | Đọc hiểu |

Mỗi file khai báo một biến `const` riêng theo bảng ở mục 3. Không sử dụng `export`, `import`, `fetch()` hay `type="module"`. Không khai báo trùng tên biến giữa các file. Tất cả file lưu bằng UTF-8.

Ví dụ cấu trúc `translation.js` (minh họa, không phải dữ liệu đầy đủ):

```js
const TRANSLATION_DATA = [
  {
    id: 4040,
    sec: "t",
    prompt: "Tuần trước tôi đã đến thư viện.",
    ans: [
      "저는 지난주에 도서관에 갔습니다.",
      "저는 지난주에 도서관에 갔어요.",
      "나는 지난주에 도서관에 갔어.",
      "지난주 도서관에 갔어요.",
      "지난주에 도서관에 갔어요."
    ],
    lesson: 6,
    sampleAnswers: {
      formal: "저는 지난주에 도서관에 갔습니다.",
      polite: "저는 지난주에 도서관에 갔어요.",
      informal: "나는 지난주에 도서관에 갔어."
    },
    explain: "지난주 và 지난주에 đều đúng khi chỉ thời điểm."
  }
];
```

Khi tách thực tế phải sao chép **toàn bộ** trường `ans` và các thuộc tính đang có, không sử dụng mảng minh họa trên để thay thế dữ liệu thật.

### 5.2. Bảo toàn dữ liệu

- Dùng file HTML V3 mới nhất đang sử dụng làm nguồn chuẩn; không lấy phiên bản cũ thay cho những dữ liệu đã chỉnh sửa.
- Xác định DATA cuối cùng sau khi đã áp dụng các bản vá hiện có, bao gồm Edit Inline và Translation nếu có.
- Không thay đổi ID, `sec`, `lesson`, `prompt`, `ans`, `opts`, `strict`, `lemma`, `kind`, `sampleAnswers`, `explain`, `table`, `passage` hoặc bất kỳ trường nào khác.
- Không sinh thêm, xóa, sửa hoặc rút gọn câu hỏi trong quá trình tách file.
- Không trùng ID trên toàn bộ sáu nhóm câu hỏi.
- Giữ nguyên thứ tự trong từng nhóm và thứ tự tổng thể của `DATA.q`.
- Giữ nguyên thứ tự `DATA.p`: trường `passage` có thể là chỉ số của đoạn văn trong mảng.
- Giữ nguyên ID bảng, thứ tự hàng/cột, hàng mẫu và các ID tại `rows[].cells` trong Edit Inline.
- Không đổi ID để đánh số liên tục; ID đang được dùng làm khóa lưu tiến độ.
- `sampleAnswers` chỉ dùng hiển thị; `ans` đầy đủ vẫn dùng chấm điểm. Không thêm trường hoặc chỉnh sửa nội dung nếu bản nguồn chưa có.
- Kiểm tra `DATA.meta.counts` khớp số câu thực tế của từng SEC. Không dùng số lượng từ phiên bản cũ làm chuẩn cứng.

## 6. Thứ tự liên kết JavaScript

Đặt các thẻ sau ngay trước `</body>` trong `index.html`:

```html
<!-- Dữ liệu -->
<script src="./data/metadata.js"></script>
<script src="./data/vocabulary.js"></script>
<script src="./data/translation.js"></script>
<script src="./data/numbers.js"></script>
<script src="./data/grammar.js"></script>
<script src="./data/inline-questions.js"></script>
<script src="./data/inline-tables.js"></script>
<script src="./data/reading-questions.js"></script>
<script src="./data/reading-passages.js"></script>

<!-- Engine luôn tải cuối cùng -->
<script src="./js/engine.js"></script>
```

Sử dụng script thông thường (classic script), không dùng `async` hoặc `type="module"`. Cách này đảm bảo các biến DATA được khai báo trước khi engine chạy và DOM đã sẵn sàng.

## 7. Tổng hợp DATA trong engine.js

Giữ nguyên giao diện dữ liệu mà engine đang sử dụng:

```js
const DATA = {
  q: [
    ...VOCABULARY_DATA,
    ...TRANSLATION_DATA,
    ...NUMBERS_DATA,
    ...GRAMMAR_DATA,
    ...INLINE_QUESTIONS_DATA,
    ...READING_QUESTIONS_DATA
  ],
  p: READING_PASSAGES_DATA,
  tables: INLINE_TABLES_DATA,
  meta: METADATA
};

const Q = DATA.q,
      P = DATA.p;

// Giữ nguyên phần engine hiện tại bên dưới.
```

**Lưu ý về thứ tự:** đoạn ghép mảng trên chỉ sử dụng trực tiếp nếu thứ tự tổng thể của DATA nguồn đúng với thứ tự ghép. Nếu các SEC đang xen kẽ, cần lưu thêm danh sách ID theo thứ tự gốc trong `metadata.js` (ví dụ `QUESTION_ORDER`) và tái lập `DATA.q` theo danh sách đó trước khi khởi tạo `Q` và `byId`. Không tự ý sắp xếp theo ID.

Ví dụ cho trường hợp dữ liệu xen kẽ (chỉ dùng nếu cần):

```js
const questionMap = new Map(DATA.q.map(q => [q.id, q]));
DATA.q = QUESTION_ORDER.map(id => {
  const q = questionMap.get(id);
  if (!q) throw new Error(`Thiếu câu hỏi ID ${id}`);
  return q;
});
// Sau đó mới khởi tạo Q, P, byId.
```

Khi dữ liệu đã được tổng hợp từ phiên bản cuối cùng, bỏ các đoạn vá cũ đã được tích hợp (ví dụ đoạn lọc `sec !== "i"` rồi nối `EDIT_INLINE_DATA.q`, hoặc ghép Translation theo ID). Không áp dụng bản vá hai lần và không xóa các bản vá chưa được đưa vào file dữ liệu mới.

Giữ nguyên các hàm chấm điểm, render, thống kê, luyện tập, lọc bài, phân trang, tự đối chiếu, Edit Inline, lưu tiến độ, xuất/nhập sao lưu và in ấn. Không đưa thêm thuật toán mới vào lần tách file này.

## 8. Quy trình thực hiện

1. Sao lưu file HTML V3 mới nhất và xuất bản sao tiến độ từ chức năng Backup của ứng dụng.
2. Xác định dữ liệu hiệu lực cuối cùng, đếm câu hỏi theo SEC và lưu danh sách ID theo thứ tự nguồn.
3. Tạo cây thư mục theo mục 2.
4. Trích xuất CSS và HTML, giữ nguyên thứ tự quy tắc CSS và cấu trúc DOM.
5. Tách DATA thành chín file theo mục 3; giữ nguyên dữ liệu và liên kết giữa các phần.
6. Tách engine vào `js/engine.js`, thêm phần tổng hợp DATA và bỏ các bản vá đã được hợp nhất.
7. Thêm liên kết CSS/JS vào `index.html` đúng thứ tự.
8. Kiểm tra dữ liệu và cú pháp JavaScript; mở `index.html` trực tiếp để kiểm thử giao diện.
9. Khôi phục tiến độ bằng file backup nếu LocalStorage cũ không xuất hiện.
10. Chỉ thay thế phiên bản đang sử dụng sau khi hoàn thành checklist nghiệm thu.

## 9. Checklist nghiệm thu

### Dữ liệu và mã nguồn

- [ ] Đủ 12 file vận hành; mọi đường dẫn tương đối đều đúng.
- [ ] Không lỗi cú pháp JavaScript hoặc lỗi tải file trong Console (F12).
- [ ] Tổng số câu và số câu từng SEC khớp với DATA hiệu lực trước khi tách.
- [ ] Không mất, trùng hoặc đổi ID; thứ tự câu hỏi không đổi.
- [ ] Nội dung và thuộc tính từng câu giống dữ liệu nguồn.
- [ ] Đủ bảng Edit Inline; mỗi ID ô trỏ đến đúng câu hỏi.
- [ ] Mọi chỉ số `passage` trỏ đến đúng đoạn đọc.
- [ ] Metadata phản ánh số lượng thực tế.

### Chức năng

- [ ] Sáu tab từ vựng, dịch, số đếm, ngữ pháp, Edit Inline, đọc hiểu hoạt động.
- [ ] Chấm từng câu, chấm trang, chấm toàn bộ và tự đối chiếu hoạt động như trước.
- [ ] Translation dùng toàn bộ `ans` để chấm; hiển thị `sampleAnswers`, giải thích và biến thể thu gọn như phiên bản nguồn.
- [ ] Lọc bài, phân trang, đánh dấu, ôn sai và tạo lượt luyện tập hoạt động.
- [ ] Edit Inline giữ nguyên hàng mẫu, điều hướng nhập ô và chấm bảng.
- [ ] Thống kê, lịch sử, lưu tiến độ, backup, restore và in ấn hoạt động.
- [ ] Tải lại trang không làm mất tiến độ.
- [ ] Giao diện không thay đổi ngoài những khác biệt kỹ thuật bắt buộc (nếu có).
- [ ] Mở trực tiếp `index.html` khi không có mạng vẫn sử dụng được với tài nguyên cục bộ.

## 10. Cách chạy và bảo toàn tiến độ

Mở thư mục `Korean-Mastery-V3` trong VS Code để chỉnh sửa. Nhấn đúp `index.html` hoặc mở bằng trình duyệt để sử dụng. Không cần cài đặt thêm phần mềm hoặc chạy lệnh npm.

Giữ nguyên khóa LocalStorage `korean-v3-progress` và cấu trúc trạng thái đang dùng. Tuy nhiên, hành vi LocalStorage đối với `file://` phụ thuộc trình duyệt và đường dẫn file. Đổi tên hoặc di chuyển HTML có thể khiến tiến độ cũ không còn xuất hiện. Vì vậy cần xuất backup trước khi tách và dùng Restore nếu cần. Không xóa dữ liệu LocalStorage cũ trong quá trình chuyển đổi.

## 11. Quy tắc phát triển sau khi tách

- Sửa giao diện HTML tại `index.html` và CSS tại `css/style.css`.
- Sửa dữ liệu của phần nào tại file DATA tương ứng; không chỉnh engine chỉ để thay nội dung câu hỏi.
- Sửa thuật toán hoặc hành vi ứng dụng tại `js/engine.js`.
- Khi thêm câu hỏi sau này, cấp ID duy nhất, cập nhật metadata và danh sách thứ tự nếu đang sử dụng.
- Khi chỉnh bảng Edit Inline hoặc đoạn đọc, kiểm tra các quan hệ ID/chỉ số đi kèm.
- Kiểm thử chức năng bị ảnh hưởng sau mỗi lần sửa; giữ bản sao hoặc quản lý phiên bản bằng Git nếu có.
- Chưa triển khai lazy loading, chia module engine, Backend, AI hoặc kiến trúc V4 trong phạm vi công việc này.

---

**Kết quả mong muốn:** Korean Mastery V3 vẫn hoạt động như phiên bản trước, nhưng mã nguồn được tổ chức thành các file riêng biệt, dễ tìm kiếm và bảo trì. Tài liệu này là đặc tả tách file, không phải xác nhận rằng dự án đã được tách hoặc kiểm thử.
