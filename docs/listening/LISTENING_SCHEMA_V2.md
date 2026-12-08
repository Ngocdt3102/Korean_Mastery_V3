# Listening Schema V2 — Korean Mastery V3

**Phiên bản hợp đồng:** 2.0.0 · **Phạm vi:** SC1, 15 bài, 104 exercise theo `LISTENING_INVENTORY.md`. **Trạng thái:** đặc tả kỹ thuật để triển khai; chưa phải DATA đã thẩm định hoặc Listening Engine hoàn chỉnh.

## 1. Nguyên tắc

- 1 Lesson = 1 file JS, 3 mục theo sách (Làm quen, Luyện nghe, Nâng cao). Một Exercise giữ nguyên số mục, số bài tập và CD/Track in trên sách.
- `blocks` chỉ quyết định bố cục; `responses` là nguồn duy nhất cho lựa chọn, đáp án và điểm. Mỗi response được tham chiếu đúng một lần. Không nhúng đáp án vào prompt, alt hoặc label.
- Số lượng bài tập, nhóm, dòng, lựa chọn, cột, ô trống đều động. Không nhân bản file audio hoặc dữ liệu dùng chung. Hình ảnh dùng chung được đặt ở block content ngoài các câu hỏi.
- Số câu in trên sách, số response, số cạnh nối, số điểm là bốn đại lượng khác nhau. Ví dụ 2 nhóm nối có thể là 2 response, 4 cạnh đúng.
- Nội dung chưa biết dùng `null`, không dùng chuỗi `"?"` hoặc `""` làm đáp án; không tạo đáp án mẫu như thể đáp án chính thức. Bản nháp không được đưa vào bộ đề phát hành.
- Các file `.json` là dữ liệu thuần; `.js` chỉ là wrapper const để dùng với script cổ điển, tương thích cách nạp offline hiện tại. Không dùng eval để nhập JS.

## 2. Hợp đồng cấp cao

| Cấp | Trường bắt buộc | Ý nghĩa |
|---|---|---|
| Lesson | schemaVersion, collection, lessonId, status, title, sections | `schemaVersion: "2.0.0"`, `collection: "SC1"`, lessonId 1–15, status draft/ready, title song ngữ |
| Section | id, order, title, exercises | ID `LS-01-01`; order là số mục gốc |
| Exercise | id, order, revision, instruction, source, audio, blocks, responses, transcript | ID `LE-01-01-01`; order là số BT gốc trong mục; revision nguyên dương |
| Source | exercisePages, answerPages | `{start,end}` là số trang in; answerPages null khi chưa biết; phạm vi theo bài có thể thu hẹp sau khi đối chiếu |
| Audio | disc, number | Hai số nguyên; collection lấy từ Lesson. Không lưu lặp đường dẫn |
| Transcript | status, sourcePages, segments | Có thể null; nếu có, từng segment chứa id, speaker, korean, vietnamese, start, end |

`title`: `{korean, vietnamese}`. Các trường nội dung dạng chuỗi chưa nhập dùng null. `instruction` lưu nguyên hướng dẫn cần thiết, không lưu số Track lần hai. Không dùng `exercise.type` làm cơ chế chấm bài.

```json
{
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 1,
  "status": "draft",
  "title": {"korean": "소개", "vietnamese": "Giới thiệu"},
  "sections": [{
    "id": "LS-01-01", "order": 1,
    "title": {"korean": "알아봅시다", "vietnamese": "Làm quen"},
    "exercises": []
  }]
}
```
Ví dụ rút gọn (mảng exercises rỗng chỉ minh họa, không vượt qua schema). Xem `lesson-01.draft.json` để có object hợp lệ đầy đủ.

## 3. Quy ước định danh, file và registry

| Đối tượng | Ví dụ | Phạm vi duy nhất |
|---|---|---|
| Lesson | SC1 / 01 | collection |
| Section | LS-01-01 | lesson |
| Exercise | LE-01-01-01 | collection |
| Block | LE-01-01-01-B01 | exercise (prefix đầy đủ) |
| Response | LE-01-01-01-R01 | exercise (prefix đầy đủ) |
| Option | a, b, c | response |
| Matching column | C1, C2, C3 | response |
| Matching node | L1, a, T1 | response; duy nhất xuyên mọi cột |
| Transcript segment | S01 | exercise |

ID block/response cấp khi tạo; không tái đánh số khi kéo đổi vị trí hoặc xóa block. Khi sửa nội dung làm thay đổi đáp án/cơ chế chấm, tăng `exercise.revision` để bảo toàn lịch sử. Sửa chính tả không đổi ý nghĩa có thể giữ revision; không tái sử dụng ID đã xóa. Số mục/bài tập gốc (`order`) khác với thứ tự thao tác trong Studio. Trong SC1, khóa tiến độ đầy đủ là collection + exerciseId + revision + responseId.

File chính thức `data/listening/lesson-01.js` … `lesson-15.js`, biến `const LISTENING_LESSON_01 = {...};` … `LISTENING_LESSON_15`. Registry dự kiến nạp sau các script bài học, chỉ nhận lesson ready đã kiểm tra. Không sửa DATA.q, engine.js hay LocalStorage hiện tại. File mẫu `.draft.js` cố ý không nằm trong thư mục production.

## 4. Audio & ảnh

`audio: {disc:1,number:5}` → `assets/audio/listening/beginner-01/005.mp3`.
`audio: {disc:2,number:5}` → `assets/audio/listening/beginner-01/089.mp3`.

Bộ MP3 SC1 lưu phẳng 001–153: CD1 Track 1–84 giữ số, CD2 Track 1–69 cộng 84. Đã xác nhận điểm chuyển qua MP3 085/086 bởi người dùng.
Khóa logic: `SC1-CD01-005` và `SC1-CD02-005`. Pad CD 2 chữ số, Track 3 chữ số. File gốc không đổi tên. Bộ resolver trong `validate-semantic.js` đang dùng cấu trúc thư mục đã đề xuất; khi thư mục thực tế khác, điều chỉnh resolver duy nhất. Không lưu đường dẫn tuyệt đối D:\\ trong DATA.

Ảnh lưu tên file trong content: `{type:"image",file:"39-2-01-a.webp",alt:"Tranh A"}`. Resolver thêm `assets/images/listening/lesson-01/`. Tên: `{page}-{exercise}-{question:02}[-{option/role}].webp`. Giữ quy ước V1; mở rộng suffix `scene`, `map`, `person`, `example` nếu cần; ví dụ `60-2-01-scene.webp`. Đối với ảnh dùng chung, `question` là số nhóm trong đề. Số trang tránh trùng tên giữa các mục. Cùng ảnh có thể tham chiếu nhiều lần. Alt mô tả trung tính, không tiết lộ đáp án; hình có chữ/số cần giữ rõ nét. Kiểm tra file tồn tại và đúng chữ hoa/thường trước publish; validator chỉ liệt kê đường dẫn cần kiểm tra, không tự đọc ổ đĩa. Không đưa file sách/MP3 lên công khai nếu chưa có quyền.

## 5. Content và layout block

### 5.1 Content atom (không chấm điểm)

| type | Trường | Mục đích |
|---|---|---|
| text | text | Nội dung Hàn/Việt hoặc số/nhãn |
| image | file, alt | Tranh, sơ đồ, ảnh, thẻ lịch |
| group | layout, items | Ghép atom (stack/row/grid), ví dụ phiếu thông tin có nhiều dòng |

### 5.2 Block (cây bố cục)

Mọi block có `id`, `type`. Những trường khác phụ thuộc type.

| type | Trường riêng | Ví dụ |
|---|---|---|
| content | content[] | Bản đồ chung hoặc tranh dùng cho nhiều câu |
| group | label, layout, children[] | Nhóm theo nhân vật, nhóm câu, lưới tranh |
| question | label, prompt[], responseId | Một câu hỏi có hoặc không có văn bản/ảnh |
| inline | label, lines[] | Hội thoại, chọn từ nằm giữa câu, phiếu ghi chú |
| table | label, rows[][] | Bảng lịch, thời gian, thông tin; các hàng cùng số cột |
| example | content[] | Ví dụ mẫu không chấm điểm, không tính response |

`label` và `speaker` có thể null nếu sách không ghi. `group.children` có thể chứa group lồng nhau. `inline.lines` gồm `{speaker,parts}`; part là `{type:"text",text}` hoặc `{type:"response",responseId}`. `table.rows` gồm cell `{content:[...]}` hoặc `{responseId:"..."}`. Inline/table không chứa matching. Renderer phải escape dữ liệu bằng textContent, không render raw HTML từ DATA.

## 6. Response — năm loại object chấm điểm

Về nghiệp vụ có sáu cơ chế đã phân loại (chọn một, chọn nhiều, O/X, nhập, nối, điền nội tuyến); về lưu trữ, điền nội tuyến dùng lại response nhập hoặc lựa chọn thông thường, còn `inline` là block. Vì vậy chỉ cần năm discriminated response kinds, không xây grader thứ sáu trùng chức năng.

Mọi response có `id`, `kind`, `points` (dương, mặc định Studio 1), `answer`. `answer` luôn gồm `status` (unverified/verified), `correct`, `evidence: {page,original}`, `explanation`; loại text thêm `accepted[]`. `correct:null` khi chưa biết. `evidence.page` là trang in chứa đáp án thực sự, không mặc định 346 cho cả sách. `evidence.original` lưu cách viết gốc nếu có, không tự động đưa vào accepted.

| kind | Trường thêm | correct | Dữ liệu bài làm |
|---|---|---|---|
| single-choice | options[] | ID option dạng chuỗi | ID option |
| multiple-choice | options[] | mảng ID không trùng | mảng ID không trùng |
| true-false | không | boolean true/false | boolean true/false |
| text-input | normalization | chuỗi | chuỗi |
| matching | columns[], limits[], scoring | mảng cạnh `{from,to}` | mảng cạnh `{from,to}` |

### 6.1 Chọn một/chọn nhiều (tranh hoặc văn bản)

Option `{id:"a",label:"A",content:[{type:"text",text:null}]}`. Có thể thay content text bằng image hoặc group. Đáp án dùng ID, không lưu index; không bị sai khi đổi thứ tự lựa chọn. Chọn nhiều dùng so sánh tập hợp không phụ thuộc thứ tự. Không tự động chọn đáp án đầu tiên khi người dùng chưa làm. Với CD1/020, CD1/072 và CD2/055 dùng multiple-choice ở đúng response; các câu còn lại vẫn single-choice.

### 6.2 O/X

`correct:true` = O; `correct:false` = X; `correct:null` = chưa có đáp án. Bài làm `false` là đã trả lời, không dùng kiểm tra `if (!value)` để kết luận trống. Tranh có thể nằm trong prompt hoặc block dùng chung (CD1/015, CD2/003). Renderer O/X không phụ thuộc màu sắc.

### 6.3 Nhập văn bản/số/giờ/điện thoại

| normalization | Quy tắc chuẩn hóa (cả bài làm lẫn đáp án) |
|---|---|
| text | Unicode NFC, trim, gom khoảng trắng liên tiếp thành 1; giữ khoảng trắng giữa từ, dấu câu và hoa/thường |
| integer | Chỉ chữ số 0–9, bỏ số 0 ở đầu trừ số 0 độc lập; không chuyển qua Number để tránh mất độ chính xác |
| phone | Chuỗi chữ số có thể kèm dấu cách, ngoặc, gạch ngang; loại dấu phân cách, giữ số 0 đầu |
| time | Giờ 0–23, phút 00–59, cú pháp H:mm hoặc HH:mm; chuẩn HH:mm |

Nếu cần chấp nhận cách viết Hàn và chữ số cùng lúc, chọn `text` và nhập từng biến thể đã xác minh; không suy diễn từ máy dịch. Nếu đề yêu cầu số, dùng integer/time tương ứng; `evidence.original` giữ đáp án chữ Hàn từ sách (CD1/047). Ngày tháng có thể dùng text + biến thể; không tự đảo ngày/tháng. `accepted[]` bổ sung, không thay cho correct. Đáp án trống, null, hoặc chuẩn hóa không hợp lệ không được chấm đúng. Text khác mẫu mà người học tự đối chiếu: trạng thái review/manual-confirmed riêng, không ghi đè DATA. Chính sách review này triển khai ở engine sau.

### 6.4 Điền trong hội thoại, câu, tranh, phiếu

Ví dụ minh họa cú pháp (không phải lời thoại/đáp án chính thức):

```json
{"id":"LE-01-03-01-B01","type":"inline","label":"1","lines":[
  {"speaker":"A","parts":[{"type":"response","responseId":"LE-01-03-01-R01"},{"type":"text","text":"? 저는 학생입니다."}]},
  {"speaker":"B","parts":[{"type":"text","text":"저는 "},{"type":"response","responseId":"LE-01-03-01-R02"},{"type":"text","text":"입니다."}]}
]}
```
Mỗi slot tương ứng một response text-input. Một dòng có nhiều slot; thứ tự parts quyết định vị trí. Studio có thể cho người soạn dùng `{{1}}`, `{{2}}` rồi chuyển thành parts có ID; syntax token chỉ thuộc editor, không lưu trong DATA chính thức. Khi đổi text không đổi ID slot. Hai đoạn hội thoại là hai block inline; không lặp text ở mỗi response. Chọn từ trong câu cũng dùng inline + single-choice. Sơ đồ có điểm ①/②: content ảnh chung + 2 question hoặc inline có label tương ứng; không bắt buộc thiết kế hotspot. Phiếu thông tin có thể là inline theo từng trường hoặc table.

### 6.5 Nối nhiều cột / một–nhiều

`columns` chứa cột `{id,title,items:[{id,content}]}`. Tối thiểu hai cột, không giới hạn cứng ba. `limits` chứa đúng một quy tắc cho mỗi cặp cột kề, gồm `fromColumn,toColumn,maxOutgoing,maxIncoming`. null = không giới hạn; số dương = giới hạn số cạnh mỗi node trong cặp cột. Có node dư, không yêu cầu mọi node đều nối. Các cạnh có hướng từ cột trái đến cột kề bên phải. Không nối nhảy cột, không trùng cạnh, không tham chiếu node ngoài group.

| Track trong kiểm kê | Cấu trúc | limits minh họa |
|---|---|---|
| CD1/008 | Hai nhóm độc lập, mỗi nhóm 2 tên và 3 tranh | mỗi nhóm một matching, maxOutgoing 1, maxIncoming 1 |
| CD1/028 | 3–3–3 | hai quy tắc cột kề, 1/1 |
| CD1/056 | 2 người, 4 tranh | maxOutgoing 2, maxIncoming 1 nếu đề xác nhận giới hạn này; null nếu không giới hạn |
| CD2/061 | 3–3–5 | hai quy tắc cột kề, phương án dư được phép |

Ví dụ **giả định** cho 3 cột, không phải đáp án sách: `[{from:"L1",to:"M2"},{from:"M2",to:"T4"}]`. Đáp án lưu các cạnh, không lưu thứ tự kéo thả hoặc tọa độ UI. Với 3 cột đây là một chuỗi kết nối; nếu sau này gặp nhiều chuỗi dùng cùng node và cần giữ danh tính từng đường đi, phải bổ sung kiểu paths ở phiên bản mới; hiện chưa thấy yêu cầu này trong kiểm kê. UI có thể dùng tap–tap trên điện thoại, SVG lines trên desktop; chấm bằng ID chứ không dựa vào đường vẽ.

`scoring:"exact"` mặc định: tập cạnh bài làm phải bằng tập cạnh đúng. `edge-partial` tùy chọn: điểm = points × max(0, (số cạnh đúng - số cạnh thừa) / số cạnh đáp án). Thiếu cạnh làm giảm điểm, cạnh sai bị trừ để tránh nối tất cả. Response rỗng = unanswered. Không cho điểm tối đa nếu có cạnh sai/thừa. Báo riêng cạnh đúng, thiếu, sai. Không tự tính một cạnh là một câu hỏi trên dashboard. Quy tắc điểm này là đề xuất kỹ thuật, không phải cách chấm chính thức của giáo trình.

## 7. Bài hỗn hợp, ví dụ và tài nguyên chung

Một Exercise có nhiều response kinds; chỉ một audio. Ví dụ CD2/053: 1 response single-choice (3 option ảnh) và 3 response true-false; có thể chia group để hiển thị. CD2/033: single-choice + hai text-input trong phiếu. CD2/002: block content bản đồ dùng chung, question chọn label vị trí; không cần cắt ảnh bản đồ thành nhiều mảnh. CD1/079: group theo hội thoại, group con theo người, option có ảnh. CD1/036 và CD2/060: block example riêng; không có response cho ví dụ và không tính vào điểm. Phiếu thông tin làm option bằng group content, bảng cần nhập dùng table block. Bảng kiểm kê 104 dòng → `coverage-map.json` (mapping đề xuất, không phải bộ template đã nhập đầy đủ).

## 8. Transcript

`transcript:null` hợp lệ, không chặn publish nếu bài tập và đáp án đã đủ. Khi có: `status`, `sourcePages` và `segments[]`. Segment chứa `id,speaker,korean,vietnamese,start,end`. start/end tính bằng giây, đều null nếu chưa đánh mốc; nếu đã đánh mốc cần end>start, thứ tự start không giảm, kiểm tra end≤duration bằng MP3 thật sau. Có thể để bản dịch null. Lời thoại và bản dịch cần đối chiếu; chỉ hiển thị transcript verified; Exam Mode ẩn trước khi nộp. Trang lời thoại sách 332–345 là phạm vi chung theo inventory; không gán trang riêng nếu chưa kiểm tra. Không tạo timestamp từ dự đoán.

## 9. Chấm điểm và tiến độ — hợp đồng cho Engine tương lai

Input lưu riêng theo response ID; trạng thái unanswered / correct / incorrect / partial / review / ungraded. Phân biệt null, chuỗi trắng, [] (chưa trả lời) với false, "0", lựa chọn hợp lệ. Nếu đáp án chưa verified hoặc null: ungraded, không tính vào mẫu số điểm tối đa của bộ câu có đáp án; trong production lesson ready không có response chưa verified. Nếu payload sai kiểu hoặc chứa ID không hợp lệ: invalid submission, yêu cầu sửa, không cho điểm. Chấm chỉ khi người học nộp, kết quả có thể bao gồm pointsEarned, pointsPossible, status, diagnostics. Không làm tròn từng response; chỉ làm tròn lúc hiển thị tổng. Tỷ lệ điểm = tổng pointsEarned / tổng pointsPossible của các response đủ điều kiện; nếu không có mẫu số hiển thị —. Tỷ lệ đúng = số response correct / số response đã chấm có kết quả correct, incorrect, partial; ghi nhãn rõ ràng. Độ hoàn thành = số response đã trả lời / tổng response; thống kê theo exercise và lesson, không dùng block count.

Đề xuất storage tách riêng: `korean-v3-listening-progress-v2`. Một attempt có attemptId, collection, exerciseId, revision, mode (practice/exam), startedAt, submittedAt, answers keyed by responseId, grading snapshot, audioPlayedSeconds, playCount, transcriptOpened. Lịch sử theo attempt, không ghi đè kết quả cũ. Dữ liệu đáp án và progress là hai miền độc lập. Khi revision đổi, giữ lịch sử, không tự áp điểm cũ vào câu đã đổi. Dữ liệu client-side có thể xem source/đáp án; Exam Mode chỉ hạn chế UI, không phải hệ thống thi chống gian lận.

## 10. Studio V2 — các form cần triển khai

1. Chọn lesson → nạp preset 104 exercise, mặc định có ID, CD/Track, trang, dạng đã khảo sát. Preset dựa trên coverage + kiểm tra sách; không sinh đáp án. Cho sửa/thêm đối với sai lệch kiểm kê.
2. Bên trái outline Section/Exercise/Block; giữa form nội dung; bên phải hoặc tab preview. Có thể thêm, xóa, đổi thứ tự block và response; giữ ID cũ, cảnh báo reference khi xóa.
3. Thông tin chung: chọn audio từ thư mục CD, hiển thị file tìm kiếm và nghe thử; xác định Track từ tên file 3 chữ số, không lấy track trùng của CD khác. Chọn ảnh chỉ điền filename, preview; tự fill tên chuẩn nếu tồn tại; cảnh báo file thiếu.
4. Form question chọn kind, thêm option, nhập đáp án; O/X radio; multi checkbox; text chọn normalization, nhập biến thể; matching chỉnh số cột, node, limits, nối đáp án; inline editor thêm dòng, speaker, slot; table thêm dòng/cột và chọn ô trả lời; content/example chỉ nhập nội dung. Preview dùng chính resolver và renderer dự kiến.
5. Mỗi answer có source page, original, explanation, xác nhận đã đối chiếu; lưu draft JSON ngay khi chỉnh. Xuất nháp tách khỏi production. Chỉ khi tất cả lỗi kiểm tra đã được xử lý, xác minh audio/ảnh, người soạn xác nhận mới set status ready.
6. Export: xem trước JS, tên `lesson-XX.js` theo lessonId, lưu qua File System Access API khi có quyền, không ghi đè nếu chưa đồng ý. Khi không có quyền ghi thư mục, tải file xuống. Không cần backend hoặc API AI. Import lại JSON draft an toàn, không eval JS.

## 11. Validation ba lớp

| Lớp | Công việc |
|---|---|
| Structural | JSON Schema draft 2020-12: discriminated objects, kiểu dữ liệu, required, enum, pattern, không nhận field lạ; null có chủ đích |
| Semantic | ID, refs đúng một lần, option tồn tại, trang nguồn, giới hạn nối, normalize, rectangular table, timestamps, ready không thiếu nội dung hoặc đáp án |
| Assets & human review | Kiểm tra tên/file thật, đúng CD/track, phát thử MP3, xem ảnh, số câu đúng inventory, đối chiếu đề/đáp án và transcript; kiểm tra release toàn bộ 15 lesson |

`validate-semantic.js` yêu cầu chạy sau structural validator; không thay thế JSON Schema. `validate(lesson)` trả `{valid,errors,warnings,assets}`. Với draft, thiếu nội dung là warning, nhưng sai ID/liên kết vẫn là error. Ready biến thiếu nội dung thành lỗi. Asset existence và đối chiếu PDF chưa triển khai. `coverage-map.json` có 104 exercise dự kiến, dùng để kiểm tra ID/CD/Track/lesson và cấu trúc preset, không dùng để chấm điểm. Bộ kiểm tra vẫn cần tích hợp vào Studio trước khi phát hành. Validator không xác minh chân lý đáp án chỉ vì status được đặt verified; đó là thao tác kiểm duyệt của người soạn.

## 12. Kiểm thử và phạm vi hiện tại

- `listening.schema.json`: schema máy đọc được, dùng JSON Schema Draft 2020-12.
- `lesson-01.draft.json` và `.draft.js`: 6 exercise, 34 response (2 nhóm nối tính 2 response), 23 đường dẫn ảnh dự kiến; lời thoại và đáp án chưa nhập. Các dòng placeholder hội thoại chỉ giữ số ô trống, không giữ chính xác số dòng sách.
- `coverage-map.json`: 104 dòng tương ứng inventory; đề xuất block/response kinds cho mọi exercise, không phải 104 object đầy đủ.
- `validate-semantic.js`: validator logic và resolver dùng Node.js hoặc browser; chưa có grader/renderers.
- `test-semantic.cjs`: kiểm thử fixtures, chạy `node test-semantic.cjs`. Không truy cập MP3 hoặc ảnh thật.
- JSON schema được kiểm tra bằng Python jsonschema; fixture hợp lệ. Bước tiếp theo: kiểm tra lại số câu và hình ảnh khi tạo 15 preset, thử nghiệm Studio bằng bài 01, rồi tạo lần lượt các lesson; chưa đưa bất kỳ dữ liệu nào vào app chính.
