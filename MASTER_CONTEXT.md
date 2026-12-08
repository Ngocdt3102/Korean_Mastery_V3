# MASTER_CONTEXT — Korean Mastery V3

> Ngữ cảnh chuyển giao dự án sang cuộc trò chuyện mới. Cập nhật đến **08/12/2026, GMT+7**, sau yêu cầu tối giản DATA từ vựng. Tài liệu là bản tóm tắt quyết định và trạng thái, không thay thế mã nguồn.

## Cách sử dụng tài liệu này

- Đọc toàn bộ tài liệu trước khi đề xuất hoặc sửa mã. Tiếp tục từ phiên bản hiện tại, không xây dựng lại dự án từ đầu.
- Thứ tự ưu tiên: yêu cầu mới nhất của người dùng → mã nguồn hiện tại trên máy người dùng → các hợp đồng dữ liệu và quyết định trong tài liệu → thông tin lịch sử.
- Phân biệt **đã tạo/đã báo kiểm thử**, **người dùng đã xác nhận chạy ổn**, **đã cài đặt trên máy** và **chưa thực hiện**. Không đồng nhất bốn trạng thái này.
- Tài liệu tổng hợp từ các lượt trao đổi còn truy xuất được, các bản tóm tắt lịch sử và mã nguồn đã gửi. Một số lượt cũ đã bị rút gọn; không thể bảo đảm phục hồi nguyên văn mọi trao đổi. Các ZIP/JSON do trợ lý tạo trước đây không còn được mount trong phiên tạo tài liệu này, vì vậy tên, số liệu và kết quả kiểm thử của chúng là theo báo cáo trước đó, chưa tái kiểm định. Cần cung cấp lại file thực tế khi tiếp tục sửa.
- Ngôn ngữ trao đổi, hướng dẫn, giao diện: tiếng Việt; nội dung học: Hàn–Việt. Khi phát sinh xung đột giữa mã nguồn mới và tài liệu, xác minh trước khi thay đổi.

## 1. Mục tiêu tổng thể

**Korean Mastery V3 / Study Desk** là ứng dụng tự học tiếng Hàn dành cho người Việt, phạm vi toàn bộ 15 bài của giáo trình *Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1*. Tập trung học kiến thức, luyện tập, ôn lại phần sai và theo dõi tiến độ cá nhân; tránh phụ thuộc dịch vụ trực tuyến trả phí.

Các phân hệ hiện tại:

- Tổng quan (Dashboard): điều hướng, thống kê ngân hàng và tiến độ học thực tế.
- Học từ vựng: thư viện theo bài, tìm kiếm, loại từ, ví dụ và liên kết kiến thức.
- Học ngữ pháp: thư viện mẫu ngữ pháp, công thức, cách dùng, ví dụ và liên kết.
- Luyện tập: 6 nhóm câu hỏi (từ vựng, dịch câu, số đếm, ngữ pháp, Edit Inline, đọc hiểu).
- Luyện nghe (Listening Lab): bài nghe bám cấu trúc giáo trình, MP3 và ảnh bài tập, nhiều dạng trả lời, bản dịch câu hỏi, transcript, chấm điểm.
- Tiến độ: theo dõi và quản lý kết quả luyện tập/luyện nghe.
- Công cụ biên soạn local: Listening Image Studio và Listening DATA Studio, hỗ trợ nhập liệu bán thủ công/bán tự động.

Phạm vi bài học theo danh mục đang dùng trong `study-ui.js`:

| Bài | Chủ đề |
|---|---|
| 01 | Giới thiệu — 소개 |
| 02 | Trường học — 학교 |
| 03 | Sinh hoạt hằng ngày — 일상생활 |
| 04 | Ngày và thứ |
| 05 | Công việc trong ngày |
| 06 | Cuối tuần |
| 07 | Mua sắm |
| 08 | Thức ăn |
| 09 | Nhà cửa |
| 10 | Gia đình |
| 11 | Thời tiết |
| 12 | Điện thoại |
| 13 | Sinh nhật |
| 14 | Sở thích |
| 15 | Giao thông |

**Không nhầm dự án:** `Learning_Korean_Vocab` (React/Vite/Material UI, .NET API, SQL Server) là dự án khác được đưa vào trao đổi để tham khảo; không phải kiến trúc của Korean Mastery V3. Bàn phím ảo Hangul HTML độc lập cũng là công cụ của dự án khác, chưa có quyết định tích hợp vào V3. Không đưa backend, SQL Server, ASR hoặc gói nhận dạng giọng nói vào V3 chỉ vì đã từng thảo luận.

## 2. Yêu cầu đã thống nhất

### 2.1. Phạm vi nội dung và quy tắc học

- Bao phủ bài 01–15 sơ cấp 1; phân biệt nội dung có trong giáo trình, từ mở rộng theo chủ đề và câu hỏi tự biên soạn. Không khẳng định toàn bộ dữ liệu là đề/từ gốc chính thức của sách khi chưa đối chiếu.
- Ưu tiên đuôi trang trọng `습니다/ㅂ니다`, `입니다`, `습니까/ㅂ니까` cho ví dụ và đáp án chuẩn. Khi chấm dịch câu/grammar, chấp nhận các mức lịch sự khác và biến thể ngữ pháp đúng nếu phù hợp đề bài, không đánh sai chỉ vì khác cách diễn đạt mẫu.
- Từ vựng phải có nghĩa tiếng Việt chính xác, đúng loại từ và câu ví dụ song ngữ tự nhiên. Bài mới biên soạn cần rà soát ngay trước khi sang bài tiếp theo. Rà soát cấu trúc không đồng nghĩa kiểm định toàn bộ ngôn ngữ.
- Dịch câu cần bao phủ biến thể hợp lệ: có/không chủ ngữ khi được phép, đại từ phù hợp, có/không trợ từ nếu câu vẫn đúng, vị trí trạng ngữ hợp lý, mức lịch sự, cách chia đúng. Không cho qua biến thể làm sai nghĩa/ngữ pháp. Dùng danh sách `ans`; trường hợp khác mẫu nhưng có thể đúng cho tự đối chiếu và xác nhận thủ công.
- Số thuần Hàn/Hán Hàn phải đúng ngữ cảnh, đơn vị đếm, số giờ/phút, cách biến đổi 한/두/세/네/스무…; không đổi chữ Hàn thành chữ số Ả Rập nếu đề yêu cầu viết tiếng Hàn.
- Edit Inline hiển thị bảng: hàng là từ gốc, cột là ngữ pháp/công thức cần chia, từng ô là một câu độc lập; hàng mẫu không tính điểm. Đa dạng lemma, không lặp cùng một từ gốc 4–5 câu liên tiếp cùng dạng; có thể lặp khi ngữ pháp khác. Rà soát bất quy tắc, kính ngữ và các dạng chuẩn/biến thể hợp lệ.
- Đọc hiểu cần đủ thông tin, không quá ngắn, câu hỏi có cơ sở từ đoạn đọc. Các bài đọc cũ từng được giữ lại để bảo toàn tiến độ. Không tự thay toàn bộ ngân hàng chỉ để sửa một dạng bài.

### 2.2. Giao diện

- Phong cách Study Desk/Office: nền trắng, xanh lá, đen, đỏ cho sai/cảnh báo, ít màu trang trí; gọn gàng, dễ đọc.
- Responsive desktop, tablet, điện thoại; bố cục tùy biến theo kích thước, không ép bảng hoặc thẻ làm tràn viewport.
- Card từ vựng: chỉ hiển thị từ tiếng Hàn, nghĩa tiếng Việt, câu ví dụ và nút xem chi tiết; loại thông tin thừa, giảm kích thước/padding/font hợp lý. Card ngữ pháp áp dụng bố cục tương đồng, nội dung phù hợp ngữ pháp.
- Trang chi tiết từ vựng ưu tiên bố cục dọc gọn. Bố cục hai cột cố định theo từng cặp section đã bị người dùng bác bỏ vì dữ liệu dài/ngắn không đều gây khoảng trống.
- **Không sử dụng hình ảnh minh họa cho toàn bộ thư viện từ vựng** (quyết định cuối cùng của người dùng). Không khôi phục luồng tìm ảnh tự động/thủ công cho từ vựng. Hình ảnh bài tập nghe là tài nguyên riêng, vẫn bắt buộc với dạng bài có tranh.
- Tổng quan và Tiến độ cần thống kê động từ DATA và kết quả làm bài thật. Không hardcode số liệu minh họa. Cần có quản lý chi tiết hơn, không chỉ tổng điểm hoặc một thanh tiến độ.

### 2.3. Luyện nghe

- Khảo sát toàn bộ 15 bài trước khi thiết kế khung; mỗi bài có các dạng khác nhau, không ép một schema câu hỏi cứng.
- Gắn trực tiếp mỗi bài tập với CD/Track theo giáo trình, phát bằng một nút, không yêu cầu người học tìm MP3 thủ công.
- Dữ liệu cần đầy đủ đề, đáp án, transcript từ phụ lục, dịch câu hỏi; ảnh đúng thứ tự và tên theo quy ước.
- Trước khi nộp bài, nút xem transcript chỉ xuất hiện sau ít nhất **3 lượt phát hoàn chỉnh từ đầu đến cuối (100%)**. Tua không tính là nghe trọn vẹn. Bản dịch câu hỏi dùng ngay, không bị khóa.
- Bản thử nghiệm đã được người dùng xác nhận hoạt động ổn với cách triển khai giữ transcript xem được sau khi nộp để ôn tập (kể cả chưa đủ 3 lượt); giữ hành vi này khi nâng cấp, trừ khi người dùng thay đổi yêu cầu.
- Quản lý tiến độ riêng: reset từng Track, từng bài hoặc toàn bộ luyện nghe, không xóa dữ liệu phân hệ khác; tích hợp thống kê vào Tổng quan/Tiến độ.

## 3. Kiến trúc hệ thống và công nghệ

| Thành phần | Công nghệ / cách triển khai |
|---|---|
| Web chính | HTML5, CSS, JavaScript thuần (Vanilla JS), classic script |
| Dữ liệu | File DATA `.js` tách theo mục/bài; không cần SQL/database server |
| Điều hướng chính | `index.html`, hash views: `#home`, `#vocab`, `#grammar`, `#practice`, `#progress-view` |
| Luyện tập | `js/engine.js`, ngân hàng `DATA.q`, `DATA.p`, `DATA.tables`, `DATA.meta` |
| Thư viện học | `js/study-ui.js`, `VOCABULARY_LEARNING`, `GRAMMAR_LEARNING` |
| Luyện nghe | `listening.html`, engine/UI/gate/catalog/validation độc lập |
| Âm thanh | HTML `<audio>`, MP3 local, media events để đếm lượt nghe |
| Tiến độ | Browser LocalStorage; hai key riêng cho luyện tập và luyện nghe |
| Studio local | HTML/CSS/JS, chọn thư mục dự án qua quyền truy cập file của trình duyệt; đọc/ghi file JSON/JS/WebP |
| Công cụ bảo trì | Python (script tích hợp menu, HTTP server đơn giản), Node.js để chuyển đổi/kiểm thử DATA. Công cụ compact yêu cầu Node.js 18+ |
| Triển khai | Live Server hoặc HTTP static local; GitHub Pages qua GitHub Actions theo thiết lập đã trao đổi |

Kiến trúc tách file ban đầu giữ nguyên V3, không chuyển sang V4, React/Vue, ES Modules, Vite/npm build hoặc backend. Ngoại lệ đã triển khai: Listening Lab tải từng file JS DATA bằng `fetch` qua HTTP và phân tích nội dung JSON, Studio cũng dùng fetch tài nguyên/khung. Không chuyển ngân hàng luyện tập và thư viện học cũ sang JSON fetch một cách không cần thiết.

Ứng dụng không cần AI API hay kết nối internet khi sử dụng đầy đủ tài nguyên local. Trang nghe/Studio cần được phục vụ qua HTTP local, không nên mở `file://` do fetch/quyền trình duyệt. HTTP static server không phải backend nghiệp vụ. Có thể dùng GitHub Pages để truy cập từ thiết bị khác; tiến độ không tự đồng bộ giữa origin hoặc thiết bị.

Luồng chính:

```text
index.html ── study-ui.js ── registries ── learning lesson JS
           └─ engine.js ─── practice DATA ─── korean-v3-progress
           └─ listen-progress.js ─────────── km-listening-history-v1
           └─ liên kết listening.html ── listen-ui.js
                    ├─ listen-engine.js + listen-validation.js + listen-catalog.js
                    ├─ listen-gate.js + MP3/ảnh
                    ├─ data/listening/lesson-NN.js (ready)
                    └─ km-listening-history-v1

Giáo trình ── Image Studio ── assets/images/listening/lesson-NN/
           └─ DATA Studio ── JSON nháp ── kiểm định ── JS ready
```

## 4. Cấu trúc thư mục và dữ liệu

### 4.1. Cấu trúc dự án

Thư mục gốc theo hướng dẫn đã sử dụng: `D:\Korean_Mastery_V3\` (xác nhận đường dẫn thực tế nếu đã đổi). Đây là cây hợp nhất các thành phần đang dùng theo những bản vá đã giao, không phải kết quả liệt kê ổ đĩa Windows hiện tại.

```text
Korean_Mastery_V3/
├── index.html
├── listening.html
├── listening-test.html                 # Trang thử nghiệm cũ, giữ để đối chiếu
├── css/
│   ├── style.css
│   ├── listening.css
│   └── listening-progress.css
├── js/
│   ├── engine.js
│   ├── study-ui.js
│   └── listening/
│       ├── listen-engine.js
│       ├── listen-ui.js
│       ├── listen-gate.js
│       ├── listen-catalog.js
│       ├── listen-validation.js
│       ├── listen-progress.js
│       ├── test-core.js                # Bản test cũ
│       └── test-ui.js                 # Bản test cũ
├── data/
│   ├── metadata.js
│   ├── vocabulary.js                  # Ngân hàng câu hỏi, KHÔNG phải thư viện từ
│   ├── translation.js
│   ├── numbers.js
│   ├── grammar.js                     # Ngân hàng câu hỏi ngữ pháp
│   ├── inline-questions.js
│   ├── inline-tables.js
│   ├── reading-questions.js
│   ├── reading-passages.js
│   ├── learning/
│   │   ├── vocabulary-learning.js     # Registry VOCABULARY_LEARNING
│   │   ├── grammar-learning.js        # Registry GRAMMAR_LEARNING
│   │   ├── vocabulary/lesson-01.js ... lesson-15.js
│   │   └── grammar/lesson-01.js ... lesson-15.js
│   └── listening/
│       ├── lesson-01.js ...           # Chỉ JS chính thức đã xuất; không giả lập 15 bài ready
│       ├── drafts/lesson-NN.js        # Khung nháp JS
│       └── workspace/lesson-NN.json   # Bản nháp chỉnh sửa đã lưu trên đĩa
├── assets/
│   ├── audio/listening/beginner-01/001.mp3 ... 153.mp3
│   └── images/listening/lesson-01/ ... lesson-15/
├── tools/
│   ├── compact-vocabulary.cjs
│   ├── install-listening-nav.py
│   ├── install-listening-progress.py
│   └── listening-studio/
│       ├── image-studio.html
│       ├── image-studio.js            # File V1 có thể còn, chưa cần xóa
│       ├── data-studio.html
│       ├── data-studio.js             # File V1 có thể còn
│       ├── data-studio-v2.js
│       ├── data-studio-v2.css
│       ├── common.js, studio.css      # Các file hỗ trợ theo bản Studio đã cài
│       ├── start-local.bat
│       ├── listening.schema.json
│       ├── schema-check.js
│       ├── validate-semantic.js
│       └── templates/
│           ├── manifest.json
│           ├── image-manifest.json
│           ├── lesson-01.json ... lesson-15.json
│           └── lesson-01-translations.json
├── docs/listening/                    # Schema, tài liệu, validator, test
├── backups/                           # Bản sao lưu, không phải DATA runtime
├── INSTALL_LISTENING.bat
├── INSTALL_LISTENING_PROGRESS.bat
└── .github/workflows/                 # Nếu dùng Pages; tên workflow thực tế chưa xác minh
```

Các file hỗ trợ Image Studio V2 và manifest cần lấy đúng từ gói đang cài; không suy ra tên file chưa xác minh từ sơ đồ này. Gói compact có `snapshot/data/learning/vocabulary/` để tham khảo, không phải thư mục runtime.

### 4.2. Practice DATA (ngân hàng bài tập)

`DATA.q` là danh sách câu hỏi/ô trả lời; `DATA.p` là bài đọc; `DATA.tables` là cấu trúc bảng Edit Inline; `DATA.meta` chứa thông tin bài và số lượng. Các section:

| `sec` | Nội dung |
|---|---|
| `v` | Từ vựng trắc nghiệm hai chiều |
| `t` | Dịch Việt–Hàn |
| `n` | Số thuần Hàn/Hán Hàn |
| `g` | Ngữ pháp ngữ cảnh |
| `i` | Ngữ pháp Edit Inline |
| `r` | Đọc hiểu |

Ví dụ câu dịch (giữ cấu trúc hiện tại):

```js
{ id: 4001, sec: 't', lesson: 1,
  prompt: 'Tôi là học sinh.',
  ans: ['저는 학생입니다.', '저는 학생이에요.', '저는 학생이야.',
        '학생입니다.', '학생이에요.', '학생이야.', '나는 학생이야.'] }
```

Đây chỉ là ví dụ từ dữ liệu đã gửi, không phải danh sách đáp án đầy đủ cho mọi ngữ cảnh. `opts` dùng cho trắc nghiệm; `lemma`, `kind`, `strict` và các trường bảng tùy dạng. Không tự đổi schema Practice khi chỉ sửa Learning DATA.

Bản V3 gốc có thống kê 9.252 câu/ô: 6.030 từ vựng, 800 dịch, 900 số, 517 ngữ pháp, 605 Edit Inline, 400 câu đọc (40 bài đọc). Đây là **mốc lịch sử**, không phải số liệu xác nhận mới nhất sau khi thay Edit Inline và các gói DATA. Dashboard lấy số thực từ dữ liệu hiện hành. Đề tổng hợp 500 câu từng yêu cầu 70% từ vựng, 10% dịch, 20% số, cộng 5 bài đọc × 5 câu; không đồng nhất đề này với toàn bộ ngân hàng V3.

### 4.3. Learning DATA — từ vựng (ưu tiên mới nhất)

Tách thư viện học khỏi ngân hàng câu hỏi. Mỗi bài là một biến classic script như `VOCABULARY_LESSON_01`, nạp toàn bộ file lesson trước `vocabulary-learning.js`. Registry cung cấp `getById()`/`getByLesson()`. `lesson` là bài lưu mục từ, `lessons` là danh sách bài chứa mục từ; không nhầm membership với nơi lưu. Không nhân bản ID cho cùng một mục chỉ vì nó xuất hiện nhiều bài.

**Compact Vocabulary Schema V2** là hướng rút gọn vừa được trợ lý triển khai trong lượt gần nhất. Yêu cầu chính thức từ người dùng: chỉ giữ từ tiếng Hàn, nghĩa tiếng Việt, loại từ, câu ví dụ, nghĩa ví dụ và các trường định danh/liên kết thực sự cần thiết. Không tạo từ điển phân tích dài. Cấu trúc chuyển đổi đã giao:

```js
{
  id: 'VL-01-004', lesson: 1, lessons: [1], order: 1,
  word: '공무원', type: 'noun', typeLabel: 'Danh từ',
  meaning: ['công chức'],
  examples: [
    {id: 'EX-01', korean: '제 아버지는 공무원입니다.',
     vietnamese: 'Bố tôi là công chức.'},
    {id: 'EX-02', korean: '공무원 시험을 준비합니다.',
     vietnamese: 'Tôi chuẩn bị thi công chức.'},
    {id: 'EX-03', korean: '제 삼촌은 공무원입니다.',
     vietnamese: 'Chú tôi là công chức.'}
  ],
  grammarRefs: ['GL-01-003', 'GL-01-001'],
  practiceRefs: {lesson: 1, sections: ['v', 't'], questionIds: []}
}
```

- Giữ `meaning` và `examples` dạng mảng để hỗ trợ nhiều nghĩa/nhiều ví dụ. Giữ đúng nội dung, ID, thứ tự, loại từ, membership và liên kết có thật.
- Các trường liên kết tùy chọn đã được công cụ compact giữ khi có dữ liệu: `grammarRefs`, `practiceRefs`, `relatedWords`, `possibleRelatedEntryIds`, `alternateTypes`, `images`, `audio`. Đây là hành vi bảo toàn dữ liệu của bản chuyển đổi, **không phải yêu cầu khôi phục ảnh từ vựng**. Không điền trường rỗng hàng loạt. Khi tiếp tục tinh giản, cần xác minh trường nào thật sự được code tiêu thụ; không xóa tùy tiện ID liên kết. `typeLabel` có thể trùng ánh xạ `type` trong UI nhưng hiện còn được giữ; chưa có quyết định xóa.
- Trường đã loại khỏi dữ liệu runtime compact: `summary`, `description`, `pronunciation`, `pronunciationRules`, `sources`, `sourceRows`, `metadata`, `tags`, `senses`, `sentencePatterns`, `conjugations`, `collocations`, `synonyms`, `antonyms`, `comparisons`, `derivatives`, `notes`, `commonMistakes`, `keyTakeaways`, `memoryTips`, `searchKeywords`, `etymology`, `grammarProperties`, `level`, cùng phân tích ví dụ `breakdown`, `variants`, `speechStyle`. Dữ liệu gốc phải giữ trong backup để tra nguồn và phục hồi.
- Báo cáo gói compact: 1.051 mục, 2.121 ví dụ, 4.124 KB → 792 KB (giảm khoảng 80,8%); bài 01 khoảng 322 KB → 53 KB. Các số này thuộc snapshot do trợ lý báo cáo, chưa kiểm tra lại trên máy người dùng. Bài 01 từ `lesson-01(1).js` người dùng gửi; bài 02–15 từ Vocabulary Structural Audit trước đó.
- Gói `Korean_Mastery_V3_Vocabulary_Compact.zip` có `tools/compact-vocabulary.cjs`, `snapshot/`, `report.json`, `README.txt`. Nên chạy công cụ trên file hiện hành thay vì ghi đè snapshot cũ. Chưa có xác nhận người dùng đã cài/chạy công cụ.
- **UI chưa được cập nhật theo compact schema.** `study-ui.js` bản được gửi còn đọc `summary`, `metadata`, nhiều section phân tích và liên kết. Nếu DATA đã compact, có thể hiện cảnh báo chưa thẩm định/phiên bản trống. Không tự đổi metadata thành reviewed để giấu cảnh báo; sửa riêng renderer từ vựng và bộ lọc.

### 4.4. Learning DATA — ngữ pháp

- `GRAMMAR_LEARNING` tách riêng, 15 file lesson, registry `grammar-learning.js` có `getByLesson()` và `getById()`. Theo tài liệu trước, 52 chủ điểm ngữ pháp; cần lấy số thực từ registry khi hiển thị.
- Giữ các ID `GL-…`, liên kết qua `grammarRefs`/các reference hiện hữu. Mỗi mục ngữ pháp có nội dung học, công thức/cách dùng, ví dụ, lưu ý, dữ liệu nguồn/kiểm định theo schema đang dùng. Không áp Compact Vocabulary Schema lên ngữ pháp nếu chưa thống nhất riêng.
- Data từng được rà soát chọn lọc; chưa chứng minh mọi chủ điểm/ví dụ đều đã thẩm định toàn diện. Cần đọc file grammar hiện tại trước khi thay schema.

### 4.5. Listening Schema V2.0.0

Đã khảo sát 15 bài, 45 mục, 104 Exercise/Track, 425 Response, dự kiến 194 ảnh cho toàn bộ khung. Có 153 MP3 nguồn, không phải mọi Track đều là bài nghe chấm điểm. Dạng bài thay đổi theo giáo trình.

Cấu trúc phân cấp: `Lesson → sections[] → exercises[] → blocks[] + responses[] + transcript`.

- Lesson: `schemaVersion: '2.0.0'`, `collection: 'SC1'`, `lessonId`, `title` song ngữ, `status: 'draft' | 'ready'`, `sections`.
- Section: ID và tiêu đề, danh sách exercise. Ba mục: 알아봅시다 (Làm quen), 들어 봅시다 (Luyện nghe), 더 알아봅시다 (Nâng cao).
- Exercise: `id`, `order`, `revision`, `instruction`, `source`, `audio: {disc, number}`, `blocks`, `responses`, `transcript`. Giữ ID/track theo khung; `revision` do Studio quản lý.
- ID Exercise theo mẫu `LE-01-01-02`; Block `LE-01-01-02-B01`, Response `LE-01-01-02-R03`. Mỗi tham chiếu `responseId` phải khớp đúng một Response, không trùng/thiếu/treo.
- Block hỗ trợ `content`, `example`, `question`, `group`, `inline`, `table`; nội dung gồm text, image, group. `inline.lines[].parts[]` chứa text hoặc response; table có các cell nội dung/response. Dùng schema thật để biết trường bắt buộc của từng variant.
- Response có `id`, `kind`, `points`, `answer`; trường khác theo kind. Hỗ trợ `single-choice`, `multiple-choice`, `true-false`, `text-input`, `matching`.
- `answer.status` là `verified`/`unverified`; `correct` tùy kind: string ID đáp án, array ID, boolean, string nhập, array `{from,to}`. Text input có `normalization` (text/integer/phone/time) và `accepted` theo schema; nhiều lựa chọn so sánh theo tập hợp. Matching có columns/items, limits cặp cột, chấm exact hoặc edge-partial theo DATA. Không coi các liên kết cùng một Response là các câu riêng nếu khung đang chấm 1 điểm.
- Đáp án có `evidence: {page, original}` và các trường schema quy định. Chú ý quy ước trang in và trang PDF có thể khác; ghi đúng hệ quy chiếu theo validator đang dùng. Không khóa trang nguồn sai với tài liệu.
- `translation: string | null` ở từng block kể cả block con (tùy chọn). Dịch đề, không dịch nội dung ảnh thành lời giải hoặc điền ô trống trong bản dịch. Ẩn nút dịch nếu chưa có bản dịch.
- `transcript` đã có từ Schema V2, không tạo thêm trường trùng; bổ sung khung rỗng cho bài chưa biên soạn:

```js
transcript: {
  status: 'unverified', sourcePages: null,
  segments: [{id:'S01', speaker:null, korean:null, vietnamese:null,
              start:null, end:null}]
}
```

Khi nhập thật, `sourcePages` chứa start/end trang nguồn; segments chứa câu thoại Hàn, nghĩa Việt, speaker nếu có. Mốc thời gian `start/end` được phép null; không đoán timestamp. Transcript chỉ hiện khi có lời thoại thực sự. Schema giữ `2.0.0` vì translation là trường bổ sung tương thích ngược; dùng validator mới.

- Khung nháp: `status:'draft'`, đáp án chưa xác minh `correct:null`. Bản ready phải vượt kiểm định schema, semantic và tài nguyên, đáp án verified. Runtime chỉ tải `data/listening/lesson-NN.js`, không đọc draft thay cho ready. File chính thức dùng dạng `const LISTENING_LESSON_01 = {...};` với object JSON hợp lệ; parser không `eval` file tùy ý. Danh mục Track phải khớp khung. Bài chưa có ready báo chưa sẵn sàng và xóa UI bài cũ.

### 4.6. Tài nguyên Listening và lưu trữ

- Audio đặt chung tại `assets/audio/listening/beginner-01/001.mp3` đến `153.mp3`, giữ tên 3 chữ số. Đã thống nhất bỏ hai thư mục CD riêng sau khi người dùng nghe đối chiếu mẫu. CD1: số file = số Track, phạm vi 1–84; CD2: số file = Track + 84, phạm vi Track 1–69. Ví dụ CD2/001 → `085.mp3`, CD2/069 → `153.mp3`. Bài nghe chấm điểm đầu tiên bắt đầu `005.mp3`.
- Ảnh bài nghe tại `assets/images/listening/lesson-NN/`, WebP, tên theo manifest: `trang-số_bài_tập-số_câu.webp`, có hậu tố `-a`, `-b`, `-scene`... khi khung yêu cầu. Không đổi tên theo mô tả hoặc theo đáp án. Ví dụ `39-1-01.webp`, `79-1-01-a.webp`, `60-2-01-scene.webp`.
- `tools/listening-studio/templates/lesson-NN.json` là khung mặc định; `data/listening/drafts/lesson-NN.js` là khung JS nháp; `data/listening/workspace/lesson-NN.json` là bản nháp làm việc đã lưu; `data/listening/lesson-NN.js` là JS chính thức. Chỉ file đã được lưu mới tồn tại trên đĩa. Tải JSON qua download khác với lưu nháp vào workspace.
- Studio tự lưu bản nháp trong LocalStorage, ví dụ `km-listening-data-studio-v2-SC1-01`; quyền truy cập thư mục và bản nháp phụ thuộc trình duyệt/origin. Khi chuyển phiên bản, không xóa LocalStorage hoặc workspace.

### 4.7. Tiến độ

- Luyện tập: key `korean-v3-progress`, trạng thái `a` (bài làm), `g` (kết quả/xác nhận thủ công), `m` (đánh dấu), `h` (lịch sử theo engine). `state.g[id] = 'manual'` cho câu tự đối chiếu đúng. Giữ key và ID để không mất lịch sử.
- Listening: key `km-listening-history-v1`, object theo ID Exercise. Mỗi record gồm `attempts`, `best`, `last`, `score`, `max`, `passes`, `date`, `revision`. `best`/`last` là tỷ lệ điểm, không phải điểm thô. Chỉ lưu kết quả đã nộp, không phải nhật ký từng attempt hoặc đáp án chưa nộp.
- Reset phải theo đúng phạm vi key và ID. Không dùng `localStorage.clear()`. Các nút export/import/reset cũ thuộc luyện tập, không tác động Listening. Chưa có export/import Listening riêng.

## 5. Các chức năng đã hoàn thành hoặc đã giao bản cập nhật

### 5.1. Web chính và Practice

- Đã tách dữ liệu V3 ra file JS riêng, engine giữ kiến trúc cũ, không chuyển framework. Có thư viện học từ vựng/ngữ pháp độc lập và trang chi tiết; tìm kiếm, lọc bài, loại từ, phân trang; giao diện gọn, responsive theo các bản UI đã làm.
- Practice: 6 nhóm dạng bài, lọc bài riêng/lũy kế, chấm phần đang xem/toàn đề, ôn câu sai/tự đối chiếu, đánh dấu, tạo lượt luyện 50/100/200/500, ưu tiên câu cần ôn, in đề/phần, lưu và sao lưu tiến độ theo engine.
- Đã có gói thay Edit Inline và chỉnh dữ liệu dịch câu; không tự giả định đã cài mọi gói. Gói thay thế Edit Inline từng dùng ID mới lớn hơn 9252, không tái sử dụng ID cũ, vì vậy lịch sử Edit Inline cũ không tự chuyển. Yêu cầu giữ ID/thứ tự áp dụng cho sửa nội dung cục bộ bài 10; cần phân biệt với migration toàn bộ đã tạo ID mới. Chưa kiểm tra file engine/data mới nhất trên máy để biết gói nào đang dùng.

### 5.2. Listening — công cụ soạn DATA

- Image Studio V2: paste ảnh cắt từ giáo trình, chọn vị trí theo manifest, quy chuẩn tên và thư mục WebP, ghi nhiều ảnh và báo từng file thành công/lỗi. Người dùng phụ trách cắt ảnh; không tự sửa tên/đổi thứ tự theo suy đoán.
- DATA Studio V2.2.1: chọn bài/Track, phát MP3, chọn ảnh/file, nhập nội dung và đáp án, nhập nhanh theo `R01=...`, transcript, bản dịch, xem trước, JSON nâng cao, kiểm định, tải/lưu/nhập nháp JSON, xuất JS chính thức. Tự hydrate bản nháp cũ: thêm translation thiếu, khung transcript rỗng cho bài 02–15 nếu null; không ghi đè dữ liệu đã có.
- JSON nâng cao sửa cấp một Exercise, không phải toàn Lesson. Giữ ID, thứ tự và CD/Track; kiểm tra schema + liên kết, áp dụng có xác nhận. Phiên bản đang được mô tả hủy xác minh toàn bộ đáp án của Track khi áp dụng JSON nâng cao, cần kiểm định/xác minh lại. Muốn nhập nguyên bài dùng **Nhập JSON bản nháp**, không dán toàn Lesson vào JSON nâng cao.
- Nút “Nạp bản dịch mẫu bài 01 (giữ DATA hiện tại)” nằm dưới hướng dẫn bài tập và trước nhập đáp án nhanh, chỉ ở bài 01/tab Soạn nội dung. Điền 8 block nếu chưa có bản dịch và nguồn khớp, không ghi đè đáp án/transcript/ảnh.

### 5.3. Listening — runtime và progress

- Listening Test V1 và V1.1 đã được người dùng báo kiểm thử hoạt động ổn trước khi triển khai chính thức.
- Listening Lab Production V1.0 đã giao: trang riêng `listening.html` có header/menu thống nhất; `listen-engine.js`, `listen-ui.js`, `listen-gate.js`, `listen-catalog.js`, `listen-validation.js`; không sửa engine luyện tập. Nạp bài theo nhu cầu, kiểm định, phát MP3, tốc độ 0.75/1/1.25/1.5, đủ các dạng block/response, chấm điểm, hiện phản hồi và transcript. Matching hiện chọn nguồn/đích và hiển thị liên kết dạng chip; chưa có đường nối đồ họa chính thức.
- Gate: mỗi lượt phải phát tuần tự từ đầu đến ended, tạm dừng/tiếp tục và đổi tốc độ được phép. Seek làm mất lượt đang phát, không mất lượt hoàn thành trước đó; tua về đầu rồi nghe đủ được tính lượt mới. Đổi Track/bài, nạp lại hoặc làm lại reset bộ đếm. Đủ 3 lượt + có transcript thì hiện nút, không tự mở. Sau nộp xem được để ôn. Đây là quy tắc client, không chứng minh người học có nghe thực sự và không chống DevTools.
- Nộp thiếu có xác nhận; chấm đúng/sai/partial/bỏ trống; khóa bài làm sau nộp; làm lại Track không xóa lịch sử. Chưa có lưu session chưa nộp.
- Production V1.1 Progress Management đã giao: thẻ Luyện nghe ở Tổng quan, thống kê số Track đã nộp / 104, % chương trình, lượt nộp, trung bình tỷ lệ điểm tốt nhất, số bài nộp đủ, nút tiếp tục. Tiếp tục ưu tiên Track chưa nộp trong bài gần nhất, sau đó Track chưa nộp đầu tiên; chưa kiểm tra tình trạng ready ngay tại Dashboard.
- Trang Tiến độ có 15 thẻ bài, bảng chi tiết 104 Track, lọc bài/trạng thái/tìm Track hoặc MP3, điểm gần nhất/tốt nhất, lượt nộp, lượt nghe lần cuối, ngày nộp, mở trực tiếp bằng `listening.html?lesson=N&track=LE-...`. Nhãn “Cần ôn” theo quyết định triển khai hiện tại là điểm lần gần nhất dưới 80%; không phải yêu cầu bất biến do người dùng tự đặt.
- Reset từng Track/bài/toàn bộ, có xác nhận và không thể hoàn tác; giữ key progress cũ. Lắng nghe storage/pageshow để làm mới thống kê, cùng origin. Dashboard tính “hoàn thành” theo đã nộp ít nhất một lần, không đồng nghĩa 100% điểm hay DATA đã xuất. Trung bình tốt nhất tính trên các Track đã nộp, trọng số mỗi Track bằng nhau.
- Chưa có xác nhận nghiệm thu đầy đủ Production V1.1 trên máy người dùng. Báo cáo trước: Node kiểm thử logic và Chromium kiểm thử HTML thật với fetch/storage/router mô phỏng; MP3 mẫu trong test gate; mobile 375px. Không coi các kết quả đó là kiểm thử đầy đủ Windows/GitHub Pages hoặc toàn bộ 153 MP3/104 Track thật.

### 5.4. Trạng thái DATA Listening

| Bài | Track CD1 | Response | Ảnh tham chiếu | Transcript | Bản dịch block | Trạng thái |
|---|---|---:|---:|---:|---:|---|
| 01 | 005–010 (6) | 34 | 23 | 46 đoạn | 8 | JSON đã biên soạn; người dùng đã kiểm thử bản nghe; có bản dịch bổ sung qua Studio |
| 02 | 014–020 (7) | 34 | 14 | 47 đoạn | 11 | JSON đã biên soạn và báo kiểm định; chưa xác nhận đã xuất ready/đủ ảnh |
| 03 | 024–030 (7) | 31 | 20 | 55 đoạn | 15 | JSON đã biên soạn; người dùng xác nhận đã chuẩn bị ảnh hai dạng đầu; chưa xác nhận xuất ready |
| 04–15 | Theo catalog/template | 326 theo tổng | Theo manifest | Khung | Khung | Chưa biên soạn hoàn chỉnh trong lịch sử truy xuất được |

Tổng biên soạn đã báo: **3/15 bài (20%), 20/104 Track, 99/425 Response**. Đây là tiến độ nội dung, không phải tiến độ học hay xác nhận đã phát hành trên web. Bản JSON bàn giao giữ `draft` dù từng được test ở chế độ `ready` để người dùng tự kiểm tra tài nguyên trước khi xuất.

- Bài 01: đáp án và lời thoại đầy đủ, 29 tài nguyên = 23 ảnh + 6 MP3. Trang in đề 39–41, transcript 332; đáp án PDF 347 theo bản đã xử lý. Track 008 nối 2 nhóm, 009 có 15 ô trống.
- Bài 02: đề trang in 59–61; transcript 332–333; đáp án PDF 348 theo bản đã xử lý. Track 020 chọn nhiều đáp án A, C; Track 018 chấp nhận `책` và `한국어 책` ở ô tương ứng. 21 tài nguyên = 14 ảnh + 7 MP3.
- Bài 03: đề trang in 79–81 (PDF 80–82 theo báo cáo), transcript 333–334, đáp án in 348–349 (PDF 349–350). Track 024,025 có 20 ảnh; 026–030 không thêm ảnh. Track 028 nối ba cột: 이유나 → 구두 → 사다; 이지훈 → 빵 → 먹다; 박수빈 → 신문 → 읽다. Sáu edge, 1 Response/điểm. Track 029 có 8 ô trống; bản dịch giữ ô trống. 27 tài nguyên = 20 ảnh + 7 MP3.
- 14 khung bài 02–15 đã được nâng cấp trong Production V1.0 (98 Track, 391 Response, 279 trường translation, 98 khung transcript), không đồng nghĩa đã có nội dung thật. Sau đó mới soạn bài 02 và 03.
- Các số trang nêu trên theo báo cáo/ảnh giáo trình đã dùng trước đây; khi nhập các bài tiếp theo cần đối chiếu đúng phiên bản PDF thực tế và trang in, không tự suy ra tất cả trang theo một offset nếu chưa kiểm tra.

## 6. Công việc đang triển khai / chưa hoàn thành

**Ưu tiên mới nhất: đồng bộ giao diện và cấu trúc từ vựng với Compact Vocabulary Schema V2.** Gói compact đã được trợ lý báo tạo và kiểm thử chuyển đổi 15 file; chưa có xác nhận người dùng đã chạy. Phải lấy dữ liệu/mã nguồn hiện hành trước khi sửa.

- Rà soát `study-ui.js`, `style.css`, registry từ vựng; renderer từ vựng card/chi tiết chỉ còn nội dung cốt lõi, liên kết cần thiết. Loại section không có DATA, thông báo kiểm định vô nghĩa, tách hành vi vocab khỏi grammar. Không xóa trường hữu ích của ngữ pháp hoặc làm hỏng Practice/Listening.
- Kiểm tra tìm kiếm, phân loại, bài membership, pagination, điều hướng trước/sau, liên kết ngữ pháp, mở luyện tập và dữ liệu sau chuyển đổi. Xác minh trường liên kết nào thực sự được dùng; chưa thống nhất xóa `typeLabel` hay các reference tùy chọn có dữ liệu.
- Nghiệm thu Listening Progress V1.1 thực tế: Dashboard, bảng 15 bài, filter, reset ba cấp và bảo toàn tiến độ Practice; không có xác nhận chạy trên máy ở lượt cuối.
- Hoàn thiện và xuất DATA bài 02/03 nếu chưa xuất, tiếp tục biên soạn bài 04–15 từ đề + transcript + đáp án giáo trình, ảnh manifest; kiểm định từng bài.
- Các phần chưa có: export/import riêng Listening, lịch sử chi tiết từng lần làm, đồng bộ thiết bị, kiểm tra readiness từ Dashboard, tự vô hiệu điểm cũ theo revision. Không coi đây là yêu cầu bắt buộc mới đã được chốt; chỉ là các giới hạn/tính năng có thể làm sau nếu người dùng yêu cầu.
- Kiểm định ngôn ngữ toàn bộ vocabulary/grammar/practice vẫn chưa hoàn tất độc lập từng mục. Không biến báo cáo structural audit thành tuyên bố chính xác 100%.

## 7. Lỗi đã phát hiện và phương án xử lý

| Lỗi/vấn đề | Cách xử lý đã thống nhất hoặc triển khai | Lưu ý trạng thái |
|---|---|---|
| Edit Inline lặp lemma, thiếu bất quy tắc/kính ngữ, chỉ có một đáp án | Sửa DATA dạng bảng, thêm biến thể hợp lệ, kiểm thử `계시다` + 어요, từ bất quy tắc và bình thường, đa dạng lemma | Cần dùng gói DATA mới nhất; không tự thay thuật toán giao diện |
| Dịch câu đúng nhưng khác mẫu bị báo sai | Mở rộng `ans`, chuẩn hóa, trạng thái review và xác nhận thủ công | Không chấp nhận câu sai nghĩa/chia sai |
| DATA từ vựng quá nặng, trùng nghĩa/ví dụ/phân tích/metadata | Compact Vocabulary Schema V2 + sao lưu gốc | Chưa cập nhật UI thực tế theo schema compact |
| Card ảnh nhỏ, tỷ lệ xấu; layout chi tiết hai cột nhiều khoảng trắng | Quyết định cuối: bỏ ảnh từ vựng, card compact và chi tiết dọc | Không áp bỏ ảnh cho Listening |
| Bài nghe mỗi bài một dạng, form cứng không phù hợp | Khảo sát 15 bài, block + response linh hoạt, Schema V2 | Đã có khung; chưa hoàn thành nội dung 15 bài |
| Image Studio lỗi ghi `An operation that depends on state cached in an interface object was made but the state had changed since it was read from disk.` | Kiểm tra kết quả từng file, kết nối lại thư mục nếu cần và ghi lại file lỗi; người dùng sau đó báo lưu được ảnh bài nghe đầu | Không giả định mọi lỗi ghi file đã biến mất |
| Áp dụng đáp án nhanh không hoạt động | Đã có các lượt chỉnh DATA Studio; sử dụng bản Studio mới nhất, kiểm tra đúng định dạng và Response ID | Nếu tái hiện, lấy JS đang chạy và log; chưa tái kiểm định bản trên máy |
| JS không tải xuống được | Phân biệt lỗi tải artifact với lỗi cú pháp DATA; lấy lại file thực tế và xác nhận tải được | Không tự chẩn đoán lỗi code khi download hỏng |
| Trang đáp án bị khóa 346 trong khi thực tế 347 | Đã có gói Page Fix 2.1.3; sửa phạm vi trang nguồn theo giáo trình, dùng validator cập nhật | Giữ phân biệt trang in/PDF |
| `LE-01-01-02-R03 — Đáp án chưa xác minh` (Track 006) | Kiểm tra đáp án a, trang PDF 347, tích đã đối chiếu, lưu và kiểm định lại | Không đánh dấu verified nếu chưa đối chiếu thực tế |
| Đã xuất JS nhưng không có giao diện nghe | Đã triển khai Listening Test rồi Production page/engine độc lập | Không chỉ tạo thêm DATA mà thiếu renderer |
| Transcript mở sớm khi tua | Gate dùng media events và theo dõi phát tuần tự; kiểm thử seek, đủ 3 lượt, reset | Không phải hệ chống gian lận bảo mật |
| Đổi sang bài chưa xuất có thể giữ UI bài cũ | Production xóa state/UI trước khi tải, chỉ nhận ready, báo chưa sẵn sàng | Không dùng draft chấm điểm |
| JSON nâng cao hủy xác minh cả Track dù chỉ sửa translation | Hiện là cơ chế bảo vệ; xác minh lại sau áp dụng. Có thể cải tiến chỉ hủy đáp án bị đổi nếu có yêu cầu | Chưa triển khai cải tiến |
| Thiếu reset/thống kê/tiến độ Listening | Production V1.1 thêm progress module, ba phạm vi reset, Dashboard | Cần nghiệm thu thực tế |
| UI cũ còn cảnh báo review và phiên bản trống khi compact | Cần sửa riêng renderer vocab, không giả mạo metadata | Công việc ngay tiếp theo |

## 8. Quyết định kỹ thuật quan trọng

1. Tiếp tục V3 static, không chuyển kiến trúc hay làm backend. Chỉ tách logic và DATA khi cần bảo trì.
2. Giữ thư viện học riêng với ngân hàng luyện tập; không đồng nhất 1.051 mục từ với 6.030 câu hỏi từ vựng của snapshot V3 gốc.
3. ID và membership là hợp đồng liên kết; giữ nguyên khi sửa/rút gọn. Migration phá tương thích phải có lý do, sao lưu, báo tác động; gói Edit Inline thay toàn bộ từng là ngoại lệ dùng ID mới.
4. Listening Engine độc lập, trang nghe chính thức riêng có menu thống nhất; không sửa router cũ để ép Listening vào cùng một view. Progress tích hợp bằng module + CSS scoped và script cài đặt bổ sung vào index hiện hành.
5. Không ép schema Listening theo một loại câu hỏi. Phân biệt nội dung hiển thị Block và quy tắc trả lời/chấm Response. Khung nháp không được dùng làm bài ready.
6. MP3 dùng số liên tục 001–153; CD2 cộng 84. Ảnh dùng tên manifest và WebP; người dùng cắt ảnh, trợ lý soạn DATA theo nguồn. Không tìm ảnh từ vựng nữa.
7. Transcript giữ field hiện có, translation bổ sung tùy chọn ở block. Không đưa transcript/đáp án vào bản dịch làm lộ lời giải.
8. Tiến độ Listening lưu riêng để reset an toàn; các số liệu động lấy từ storage/catalog, không hardcode số minh họa.
9. Compact vocabulary lưu nội dung cốt lõi, thông tin mở rộng giữ trong backup thay vì runtime; chưa mở rộng thay đổi sang grammar.
10. Cài bản vá bằng merge file vào gốc, backup và sửa đúng phần cần thiết. Không ghi đè toàn bộ `index.html` cũ khi có thể chèn asset/menu vào bản thực tế.

## 9. Quy tắc bắt buộc khi tiếp tục

- Làm đúng yêu cầu của lượt mới nhất; nếu người dùng chỉ yêu cầu DATA thì không tự thay toàn bộ HTML/CSS/engine. Không phục hồi phương án đã bỏ.
- Không xóa hoặc đổi ID, thứ tự, tên biến registry, key LocalStorage, đường dẫn tài nguyên đã tồn tại nếu không có migration rõ ràng. Giữ backup. Không dùng gói snapshot thay cho file mới nhất nếu người dùng đã chỉnh sửa cục bộ.
- Trước khi sửa mã, đọc các file thực tế liên quan, xác định consumer của từng field; không viết theo tên file ước đoán. Không khẳng định đã cài hoặc kiểm thử trên máy người dùng khi chỉ chạy sandbox.
- Mỗi bản cập nhật cần có file/gói tải, danh sách file thay đổi, hướng dẫn sử dụng, cách kiểm thử, giới hạn. Không bắt người dùng nhập lại dữ liệu đã có.
- Kiểm định: cú pháp, schema, semantic, ID/link, số lượng trước/sau, tài nguyên, chấm đúng/sai/bỏ trống, biến thể, regression phân hệ không sửa, responsive. Chỉ báo PASS cho ca thực sự chạy; phân biệt mock và dữ liệu thực.
- Mỗi lesson tiếng Hàn mới phải rà soát nội dung ngay. Dùng giáo trình và đáp án đã cung cấp; không tự sinh transcript thay cho nguồn. Ví dụ tự biên soạn ghi rõ nếu cần; không khẳng định toàn bộ nội dung có trong sách.
- Listening: không tự thay đổi mapping Track; đủ 3 lượt tuần tự trước nộp mới mở transcript; dịch đề luôn dùng được nếu có; không tiết lộ đáp án; không sửa `source`/evidence theo suy đoán. Khi dùng JSON nâng cao, kiểm định lại xác minh đáp án.
- Reset chỉ xóa tiến độ đã xác nhận trong đúng phạm vi, không xóa DATA/ảnh/MP3 hoặc key phân hệ khác. Lưu và mở cùng origin/cổng để giữ tiến độ.
- Không nhầm thư mục `workspace` (nháp làm việc), `drafts` (khung), `templates` (khung Studio) và JS ready ở `data/listening/`.
- Ưu tiên gói cập nhật nhỏ, không yêu cầu npm install hoặc backend mới. Duy trì khả năng hoạt động local không mạng khi tài nguyên đầy đủ.
- Chỉ đưa tài nguyên giáo trình lên GitHub Pages công khai khi có quyền sử dụng; không mặc định rằng có bản PDF/MP3 là có quyền tái phân phối.

## 10. Phiên bản hiện tại

| Thành phần | Phiên bản / trạng thái mới nhất được giao hoặc đề cập |
|---|---|
| Korean Mastery | V3 / 3.0 (không đổi tên thành V4) |
| Learning UI | Study Desk / compact learning workspace; bản `study-ui.js` hiện tại cần lấy lại |
| Vocabulary DATA | Compact Vocabulary Schema V2, gói tối ưu vừa được giao; chưa xác nhận đã áp dụng local |
| Grammar DATA | Registry 15 bài; dữ liệu cũ có metadata draft; chưa có thay đổi schema mới được chốt |
| Listening Schema | 2.0.0, có translation tùy chọn |
| Image Studio | V2 |
| DATA Studio | V2.2.1 (đã qua Page Fix 2.1.3, V2.2.0 thêm translation) |
| Listening Test | V1.1 (đã xác nhận chạy ổn, giữ để đối chiếu) |
| Listening Lab chính thức | Production V1.0 + Progress Management V1.1 |
| Listening history | `km-listening-history-v1`, giữ key từ V1.0 |
| Practice history | `korean-v3-progress` |

Không có số commit Git, phiên bản trình duyệt tối thiểu, Python cụ thể hay trạng thái deploy hiện tại được xác nhận trong tài liệu này. Dùng mã nguồn/README thực tế để chốt.

## 11. Công việc tiếp theo và cách tiếp tục

### P0 — việc ngay sau cuộc trò chuyện này

1. Lấy `index.html`, `js/study-ui.js`, `css/style.css`, `data/learning/vocabulary-learning.js`, một file vocabulary lesson đã compact (hoặc gói compact + bản gốc nếu chưa chạy), và `grammar-learning.js`/lesson grammar mẫu để kiểm tra tương thích.
2. Nếu chưa áp dụng compact: chạy dry run ở thư mục gốc rồi mới `--apply`. Kiểm tra báo cáo, backup và giữ ID/ý nghĩa/ví dụ. Không ghi đè snapshot khi có chỉnh sửa local.
3. Thiết kế lại card và trang chi tiết từ vựng theo schema mới, giảm phần thừa, chỉ nội dung học, không ảnh; giữ style thống nhất với grammar. Chỉ thay grammar UI nếu cần và được yêu cầu, không rút schema grammar một cách suy diễn.
4. Kiểm thử 15 bài, tìm kiếm Hàn/Việt, loại từ, membership, điều hướng, ví dụ, reference, và không regress Listening/Practice. Xử lý việc `metadata` không còn trong compact bằng UI thích hợp; không tuyên bố đã thẩm định.

### P1 — Listening và DATA còn lại

- Nghiệm thu Production V1.1 trên địa chỉ website hiện dùng. Kiểm tra tiến độ cũ được đọc lại, reset theo phạm vi, tiếp tục học mở đúng Track, Dashboard cập nhật. Nếu người dùng chưa xuất bài 02/03, nhập JSON tương ứng, kiểm tra tài nguyên và xuất ready.
- Từ bài 04 trở đi: người dùng cung cấp đề bài, transcript, đáp án, cắt ảnh đúng manifest; trợ lý dùng template tương ứng, soạn JSON hoàn chỉnh (draft), kiểm tra schema/semantic và chấm đúng/sai; ghi các file ảnh cần chuẩn bị, hướng dẫn nhập Studio. Người dùng xác minh thực tế, xuất JS và nghiệm thu. Không tự tạo dữ liệu nguồn bị thiếu.
- Khi có nhu cầu mới: sao lưu/xuất nhập Listening, lịch sử từng attempt, cải thiện ready detection hoặc matching đồ họa; cần yêu cầu riêng, không tự mở rộng phạm vi.

### Lệnh và quy trình thao tác đã dùng

**Compact vocabulary** (Node.js 18+, giải nén gói vào gốc trước):

```powershell
cd "D:\Korean_Mastery_V3"
node tools/compact-vocabulary.cjs
node tools/compact-vocabulary.cjs --apply
```

Lệnh đầu dry run; lệnh sau mới ghi file và tạo `backups/vocabulary-before-compact-<timestamp>/`. Chỉ chạy khi đã kiểm tra đúng bộ DATA trên máy.

**Cài Listening Production/Progress** (nếu chưa cài): giải nén Production trước, sau đó Progress V1.1 vào gốc, merge file, chạy `INSTALL_LISTENING.bat` và `INSTALL_LISTENING_PROGRESS.bat` hoặc các script Python tương ứng. Installer thêm link/CSS/JS vào index hiện tại, có backup `.bak`, chạy lại không thêm trùng. Không xóa thư mục docs/tools cũ.

```powershell
python tools/install-listening-nav.py
python tools/install-listening-progress.py
```

**Chạy website**: dùng Live Server hiện có (ví dụ 5500) hoặc tại gốc:

```powershell
python -m http.server 8770 --bind 127.0.0.1
```

`http://127.0.0.1:8770/index.html`, `.../listening.html`. Nếu dùng Live Server giữ địa chỉ cũ để LocalStorage không đổi. Không đổi port vô ích. Studio chạy `start-local.bat`, theo thiết lập trước: `http://127.0.0.1:8765/data-studio.html`.

**Soạn bài nghe**: sao lưu JSON → chọn bài → nhập JSON bản nháp → kết nối đúng thư mục gốc → Lưu nháp JSON → kiểm tra tài nguyên → Kiểm định → Xuất JS chính thức → mở website/Track. Mong đợi 0 lỗi, 0 cảnh báo và đủ tài nguyên thực tế. Không cần sửa engine khi xuất thêm bài ready có Track đúng catalog.

**Test đã giao** (chạy khi các file tương ứng tồn tại):

```powershell
node docs/listening/test-production.cjs
node docs/listening/test-production.cjs data/listening/lesson-01.js
node docs/listening/test-progress.cjs
node docs/listening/test-listen-gate.cjs
```

Test bài 01 theo fixture gốc 34 Response, 29 tài nguyên; nếu nội dung đã thay đổi có chủ ý, cập nhật fixture/test đúng thay đổi, không sửa test để che lỗi. Ctrl+F5 khi trình duyệt còn cache JS/CSS. GitHub Pages: commit/push file thật đã cập nhật, không đưa backup nhạy cảm hoặc nội dung không có quyền lên công khai.

## 12. File quan trọng cần cung cấp lại trong chat mới

Chỉ gửi file cần cho công việc tiếp theo; không cần gửi toàn bộ 153 MP3 hoặc tất cả ảnh ngay nếu chỉ sửa UI/data vocabulary. Nếu có thể, một ZIP mã nguồn mới nhất không gồm media lớn sẽ hữu ích hơn nhiều bản vá rời. Không gửi secret/key hoặc dữ liệu không liên quan.

### 12.1. Ưu tiên cao nhất cho nhiệm vụ vocabulary hiện tại

| File | Mục đích |
|---|---|
| `MASTER_CONTEXT.md` (tài liệu này) | Ngữ cảnh dự án và quyết định |
| `index.html` thực tế sau mọi bản vá | Kiểm tra menu/script load/DOM, không dùng bản index cũ nếu đã sửa |
| `js/study-ui.js`, `css/style.css` | Renderer vocabulary/grammar và responsive |
| `data/learning/vocabulary-learning.js` | Registry và hợp đồng truy vấn |
| `data/learning/vocabulary/lesson-01.js` và các lesson còn lại hoặc ZIP | DATA hiện tại để xác minh compact, ID, field, count |
| `data/learning/grammar-learning.js`, grammar lesson mẫu | Tránh làm hỏng thư viện grammar/reference |
| `Korean_Mastery_V3_Vocabulary_Compact.zip` | Gói vừa giao, tool chuyển đổi và báo cáo |
| `lesson-01(1).js` | Bản nguồn vocab bài 01 người dùng gửi trước khi rút gọn; dùng để đối chiếu, không tự ghi đè |
| `js/engine.js`, `data/metadata.js` | Kiểm tra tích hợp Practice nếu UI có liên quan |

Nếu cần sửa ngân hàng Practice, gửi thêm đúng các file `data/vocabulary.js`, `translation.js`, `numbers.js`, `grammar.js`, `inline-questions.js`, `inline-tables.js`, `reading-questions.js`, `reading-passages.js`; không dùng vocabulary learning thay ngân hàng bài tập.

### 12.2. Các file và gói Listening cần giữ

| Tên đã bàn giao / đường dẫn | Vai trò |
|---|---|
| `Korean_Mastery_V3_Listening_Production_V1.zip` | Runtime, khung 14 bài đã nâng cấp, Studio 2.2.1, schema/validator và installer |
| `Korean_Mastery_V3_Listening_Progress_V1_1.zip` | Bản vá mới nhất cho Dashboard/Tiến độ/reset, engine/UI cập nhật |
| `Korean_Mastery_V3_Listening_Studio_Full_Setup.zip` hoặc bộ Studio đang cài | Image Studio, DATA Studio và cấu hình nền |
| `Korean_Mastery_V3_Listening_DATA_Templates_V2.zip` | Khung/manifest gốc nếu cần truy nguyên; ưu tiên template đã nâng cấp |
| `listening.html`, `css/listening.css`, `css/listening-progress.css` | UI hiện hành |
| `js/listening/listen-*.js` | Engine/UI/gate/catalog/validation/progress |
| `tools/listening-studio/` (bản đang dùng) | Tool nhập liệu, schema-check, semantic validator, manifest, lesson templates |
| `docs/listening/` | README, schema, tài liệu và test |
| `Listening_Lesson_01_Completed.json` | DATA nháp bài 01 trước các chỉnh sửa local/bản dịch mẫu |
| `Listening_Lesson_02_Completed.json` | DATA nháp bài 02 đã giao |
| `Listening_Lesson_03_Completed.json` | DATA nháp bài 03 đã giao |
| `data/listening/workspace/lesson-NN.json` | Bản nháp hiện hành, ưu tiên hơn JSON bàn giao cũ nếu đã chỉnh |
| `data/listening/lesson-NN.js` | JS ready thật để kiểm tra runtime |
| `assets/images/listening/lesson-NN/`, MP3 liên quan | Chỉ gửi bài/Track đang lỗi hoặc đang biên soạn |

Các gói thử nghiệm/đính chính cũ (`Korean_Mastery_V3_Listening_Test_V1.zip`, `Korean_Mastery_V3_Listening_Hints_V1_1.zip`, `DATA_Studio_2.1.3_Page_Fix.zip`) chỉ giữ để đối chiếu/khôi phục nếu cần, không áp lại lên Production mới. Không cần gửi toàn bộ lịch sử gói vá nếu đã có snapshot mã nguồn cuối.

### 12.3. Nguồn học và tài liệu tham khảo

- `Ebook GT Tieng Han Tong Hop - So Cap 1.pdf`: giáo trình gốc dùng soạn dữ liệu nghe; nếu file quá lớn, gửi ảnh trang đề, transcript và đáp án của đúng bài. Phụ lục transcript bắt đầu vùng trang in 332 trở đi; phân biệt phụ lục lời thoại và đáp án.
- `Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx`: workbook 15 sheet về từ vựng/ngữ pháp, có mở rộng chủ đề; không khẳng định mọi từ đều nằm trong sách.
- `so_thuan_han_va_han_han(1).html`: tài liệu số thuần Hàn/Hán Hàn đã dùng.
- `sec-t-questions.json`: dữ liệu câu dịch đã gửi, dùng đối chiếu nếu cần.
- `README(2).md`, `README-Learning-UI.md` và tài liệu audit nếu còn: tham khảo hợp đồng ban đầu, ưu tiên mã nguồn mới nhất nếu khác.

Không cần gửi lại `TONG_QUAN_DU_AN.md`, `TONG_QUAN_CO_SO_DU_LIEU.md`, `korean_keyboard.html` cho công việc V3 hiện tại: chúng thuộc dự án/công cụ khác. Không cần `candidates.json`, `plan.json` ảnh từ vựng cũ: hướng hình ảnh từ vựng đã bị hủy.

---

## Điểm khởi tạo ngắn cho cuộc trò chuyện mới

> Đây là dự án Korean Mastery V3, web tĩnh HTML/CSS/JS cho sơ cấp 1 (15 bài), đã có Practice, thư viện từ vựng/ngữ pháp và Listening Production V1.1. Hãy đọc MASTER_CONTEXT.md, ưu tiên mã nguồn tôi gửi mới nhất và không xây lại kiến trúc. Việc đang làm là tối giản DATA từ vựng; gói compact đã được giao nhưng cần xác nhận đã áp dụng và cập nhật UI theo schema mới. Giữ nguyên ID, liên kết, tiến độ và phân hệ khác. Không sử dụng ảnh từ vựng, không xây backend. Khi hoàn thành, cung cấp gói cập nhật và kết quả kiểm thử thực tế, nêu rõ phần chưa xác minh.
