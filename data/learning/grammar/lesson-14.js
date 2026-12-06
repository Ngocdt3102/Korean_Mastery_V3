// Bài 14 – 취미 / Sở thích
const GRAMMAR_LESSON_14 = [
  {
    id: "GL-14-001",
    lesson: 14,
    order: 1,
    level: "beginner-1",
    title: "Khả năng",
    koreanTitle: "V + -(으)ㄹ 수 있다/없다",
    formula: "V + -(으)ㄹ 수 있다/없다",
    category: "construction",
    tags: ["Khả năng", "construction"],
    summary: "Có thể chỉ khả năng hoặc điều kiện cho phép.",
    description: [
      "Không 받침 + ㄹ 수; có 받침 trừ ㄹ + 을 수; ㄹ giữ nguyên; viết cách 수 và 있다/없다.",
      "Có thể chỉ khả năng hoặc điều kiện cho phép.",
      "Phủ định bằng 없다",
      " có thể dùng 못 tùy ngữ cảnh.",
      "수도 있다 mang nghĩa cũng có thể/có khả năng (mở rộng).",
    ],
    applicableTo: ["Động từ"],
    usages: [
      {
        id: "main",
        title: "Khả năng",
        description: "Có thể chỉ khả năng hoặc điều kiện cho phép.",
        examples: [
          {
            id: "EX-01",
            korean: "한국어를 읽을 수 있습니다.",
            vietnamese: "Tôi có thể đọc tiếng Hàn.",
          },
          {
            id: "EX-02",
            korean: "오늘은 갈 수 없어요.",
            vietnamese: "Hôm nay không thể đi.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Không 받침 + ㄹ 수; có 받침 trừ ㄹ + 을 수; ㄹ giữ nguyên; viết cách 수 và 있다/없다.",
        formula: "V + -(으)ㄹ 수 있다/없다",
        explanation: "Không 받침 + ㄹ 수; có 받침 trừ ㄹ + 을 수; ㄹ giữ nguyên; viết cách 수 và 있다/없다.",
        examples: [
          {
            base: "가다",
            result: "갈 수 있다",
          },
          {
            base: "먹다",
            result: "먹을 수 있다",
          },
          {
            base: "만들다",
            result: "만들 수 있다",
          },
          {
            base: "듣다",
            result: "들을 수 있다",
          },
        ],
      },
    ],
    contractions: [],
    exceptions: [],
    conjugationTable: {
      title: "Bảng minh họa",
      columns: ["Từ gốc / dữ liệu", "Kết quả"],
      rows: [
        ["가다", "갈 수 있다"],
        ["먹다", "먹을 수 있다"],
        ["만들다", "만들 수 있다"],
        ["듣다", "들을 수 있다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "한국어를 읽을 수 있습니다.",
        vietnamese: "Tôi có thể đọc tiếng Hàn.",
      },
      {
        id: "EX-02",
        korean: "오늘은 갈 수 없어요.",
        vietnamese: "Hôm nay không thể đi.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "못 + V",
        title: "Phân biệt với 못 + V",
        difference: "Phủ định khả năng ngắn.",
        grammarId: "GL-13-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể chỉ khả năng hoặc điều kiện cho phép.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Phủ định bằng 없다",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: " có thể dùng 못 tùy ngữ cảnh.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "수도 있다 mang nghĩa cũng có thể/có khả năng (mở rộng).",
      },
    ],
    commonMistakes: [
      {
        wrong: "갈수있어요",
        correct: "갈 수 있어요",
        reason: "수 là danh từ phụ thuộc.",
        errorType: "construction",
      },
    ],
    keyTakeaways: [
      "Không 받침 + ㄹ 수; có 받침 trừ ㄹ + 을 수; ㄹ giữ nguyên; viết cách 수 và 있다/없다.",
      "Có thể chỉ khả năng hoặc điều kiện cho phép.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-13-003", "GL-14-002", "GL-14-003"],
    relatedVocabulary: ["가다", "먹다", "만들다", "듣다"],
    practiceRefs: {
      lesson: 14,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 14; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V + -(으)ㄹ 수 있다/없다"],
        scope: "Tra cứu quy tắc và ngữ nghĩa; chưa đối chiếu riêng toàn bộ mục",
        verification: "reference-index",
      },
      {
        id: "SRC-ORTHO",
        organization: "국립국어원",
        resource: "한글 맞춤법",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0001",
        scope: "Điều 41 (trợ từ), điều 18 (biến đổi thân từ), điều 42–43 (danh từ phụ thuộc, đơn vị đếm)",
        verification: "reference; điều 41 đã đối chiếu",
      },
    ],
    metadata: {
      version: "1.0.0",
      language: "vi",
      status: "draft",
      reviewed: false,
      lastReviewed: null,
      sourceReview: "partial",
    },
  },
  {
    id: "GL-14-002",
    lesson: 14,
    order: 2,
    level: "beginner-1",
    title: "Danh từ hóa hành động",
    koreanTitle: "V + -기 / -는 것",
    formula: "V + -기 / -는 것",
    category: "construction",
    tags: ["Danh từ hóa hành động", "construction"],
    summary: "-기 và -는 것 không thay thế được trong mọi cấu trúc cố định.",
    description: [
      "Thân + 기; với động từ hiện tại dùng 는 것, thân ㄹ bỏ ㄹ trước 는.",
      "-기 và -는 것 không thay thế được trong mọi cấu trúc cố định.",
      "Dạng hội thoại 보는 거, 보는 걸.",
      "Tính từ hiện tại thường dùng -(으)ㄴ 것, không áp dụng 는 것 máy móc.",
    ],
    applicableTo: ["Động từ"],
    usages: [
      {
        id: "main",
        title: "Danh từ hóa hành động",
        description: "-기 và -는 것 không thay thế được trong mọi cấu trúc cố định.",
        examples: [
          {
            id: "EX-01",
            korean: "제 취미는 책 읽기입니다.",
            vietnamese: "Sở thích của tôi là đọc sách.",
          },
          {
            id: "EX-02",
            korean: "저는 영화 보는 것을 좋아해요.",
            vietnamese: "Tôi thích xem phim.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Thân + 기; với động từ hiện tại dùng 는 것, thân ㄹ bỏ ㄹ trước 는.",
        formula: "V + -기 / -는 것",
        explanation: "Thân + 기; với động từ hiện tại dùng 는 것, thân ㄹ bỏ ㄹ trước 는.",
        examples: [
          {
            base: "읽다",
            result: "읽기 / 읽는 것",
          },
          {
            base: "만들다",
            result: "만들기 / 만드는 것",
          },
        ],
      },
    ],
    contractions: [],
    exceptions: [],
    conjugationTable: {
      title: "Bảng minh họa",
      columns: ["Từ gốc / dữ liệu", "Kết quả"],
      rows: [
        ["읽다", "읽기 / 읽는 것"],
        ["만들다", "만들기 / 만드는 것"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "제 취미는 책 읽기입니다.",
        vietnamese: "Sở thích của tôi là đọc sách.",
      },
      {
        id: "EX-02",
        korean: "저는 영화 보는 것을 좋아해요.",
        vietnamese: "Tôi thích xem phim.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V + -고 싶다",
        title: "Phân biệt với V + -고 싶다",
        difference: "Mong muốn làm hành động, không phải danh từ hóa.",
        grammarId: "GL-07-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "-기 và -는 것 không thay thế được trong mọi cấu trúc cố định.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Dạng hội thoại 보는 거, 보는 걸.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Tính từ hiện tại thường dùng -(으)ㄴ 것, không áp dụng 는 것 máy móc.",
      },
    ],
    commonMistakes: [
      {
        wrong: "읽는것",
        correct: "읽는 것",
        reason: "것 là danh từ phụ thuộc.",
        errorType: "construction",
      },
    ],
    keyTakeaways: [
      "Thân + 기; với động từ hiện tại dùng 는 것, thân ㄹ bỏ ㄹ trước 는.",
      "-기 và -는 것 không thay thế được trong mọi cấu trúc cố định.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-07-003", "GL-14-001", "GL-14-003"],
    relatedVocabulary: ["읽다", "만들다"],
    practiceRefs: {
      lesson: 14,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 14; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V + -기 / -는 것"],
        scope: "Tra cứu quy tắc và ngữ nghĩa; chưa đối chiếu riêng toàn bộ mục",
        verification: "reference-index",
      },
      {
        id: "SRC-ORTHO",
        organization: "국립국어원",
        resource: "한글 맞춤법",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0001",
        scope: "Điều 41 (trợ từ), điều 18 (biến đổi thân từ), điều 42–43 (danh từ phụ thuộc, đơn vị đếm)",
        verification: "reference; điều 41 đã đối chiếu",
      },
    ],
    metadata: {
      version: "1.0.0",
      language: "vi",
      status: "draft",
      reviewed: false,
      lastReviewed: null,
      sourceReview: "partial",
    },
  },
  {
    id: "GL-14-003",
    lesson: 14,
    order: 3,
    level: "beginner-1",
    title: "Bất quy tắc ㄷ",
    koreanTitle: "ㄷ 불규칙",
    formula: "ㄷ 불규칙",
    category: "conjugation",
    tags: ["Bất quy tắc ㄷ", "conjugation"],
    summary: "Không đổi trước phụ âm: 듣습니다, 듣고.",
    description: [
      "Một số thân kết thúc ㄷ đổi ㄷ→ㄹ trước đuôi bắt đầu bằng nguyên âm.",
      "Không đổi trước phụ âm: 듣습니다, 듣고.",
      "닫다, 받다, 믿다 thường chia đều.",
      "묻다 nghĩa hỏi đổi ㄷ, nghĩa chôn thường giữ ㄷ.",
      "Với -(으)ㄹ 수 있다: 들을 수 있다.",
    ],
    applicableTo: ["Thân động từ / tính từ phù hợp"],
    usages: [
      {
        id: "main",
        title: "Bất quy tắc ㄷ",
        description: "Không đổi trước phụ âm: 듣습니다, 듣고.",
        examples: [
          {
            id: "EX-01",
            korean: "음악을 들어요.",
            vietnamese: "Tôi nghe nhạc.",
          },
          {
            id: "EX-02",
            korean: "공원에서 걸어요.",
            vietnamese: "Tôi đi bộ trong công viên.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Nhóm bất quy tắc trước nguyên âm",
        condition: "Nhóm bất quy tắc trước nguyên âm",
        formula: "ㄷ → ㄹ",
        explanation: "ㄷ → ㄹ",
        examples: [
          {
            base: "듣다",
            result: "들어요",
          },
          {
            base: "걷다",
            result: "걸어요",
          },
        ],
      },
      {
        id: "RULE-02",
        title: "Trước phụ âm",
        condition: "Trước phụ âm",
        formula: "Giữ ㄷ",
        explanation: "Giữ ㄷ",
        examples: [
          {
            base: "듣다",
            result: "듣습니다",
          },
          {
            base: "걷다",
            result: "걷고",
          },
        ],
      },
      {
        id: "RULE-03",
        title: "Nhóm chia đều",
        condition: "Nhóm chia đều",
        formula: "Giữ ㄷ",
        explanation: "Giữ ㄷ",
        examples: [
          {
            base: "닫다",
            result: "닫아요",
          },
          {
            base: "받다",
            result: "받아요",
          },
        ],
      },
    ],
    contractions: [],
    exceptions: [],
    conjugationTable: {
      title: "Bảng minh họa",
      columns: ["Từ gốc / dữ liệu", "Kết quả"],
      rows: [
        ["듣다", "들어요"],
        ["걷다", "걸어요"],
        ["묻다(질문)", "물어요"],
        ["닫다", "닫아요"],
        ["받다", "받아요"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "음악을 들어요.",
        vietnamese: "Tôi nghe nhạc.",
      },
      {
        id: "EX-02",
        korean: "공원에서 걸어요.",
        vietnamese: "Tôi đi bộ trong công viên.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -아/어요",
        title: "Phân biệt với V/A + -아/어요",
        difference: "Đuôi kích hoạt biến đổi.",
        grammarId: "GL-05-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Không đổi trước phụ âm: 듣습니다, 듣고.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "닫다, 받다, 믿다 thường chia đều.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "묻다 nghĩa hỏi đổi ㄷ, nghĩa chôn thường giữ ㄷ.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Với -(으)ㄹ 수 있다: 들을 수 있다.",
      },
    ],
    commonMistakes: [
      {
        wrong: "듣어요",
        correct: "들어요",
        reason: "ㄷ bất quy tắc.",
        errorType: "conjugation",
      },
    ],
    keyTakeaways: [
      "Một số thân kết thúc ㄷ đổi ㄷ→ㄹ trước đuôi bắt đầu bằng nguyên âm.",
      "Không đổi trước phụ âm: 듣습니다, 듣고.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-05-003", "GL-14-001", "GL-14-002"],
    relatedVocabulary: ["듣다", "걷다", "닫다", "받다"],
    practiceRefs: {
      lesson: 14,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 14; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["ㄷ 불규칙"],
        scope: "Tra cứu quy tắc và ngữ nghĩa; chưa đối chiếu riêng toàn bộ mục",
        verification: "reference-index",
      },
      {
        id: "SRC-ORTHO",
        organization: "국립국어원",
        resource: "한글 맞춤법",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0001",
        scope: "Điều 41 (trợ từ), điều 18 (biến đổi thân từ), điều 42–43 (danh từ phụ thuộc, đơn vị đếm)",
        verification: "reference; điều 41 đã đối chiếu",
      },
    ],
    metadata: {
      version: "1.0.0",
      language: "vi",
      status: "draft",
      reviewed: false,
      lastReviewed: null,
      sourceReview: "partial",
    },
  },
];
