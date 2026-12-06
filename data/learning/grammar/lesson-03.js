// Bài 03 – 일상생활 / Sinh hoạt hằng ngày
const GRAMMAR_LESSON_03 = [
  {
    id: "GL-03-001",
    lesson: 3,
    order: 1,
    level: "beginner-1",
    title: "Đuôi trần thuật trang trọng",
    koreanTitle: "V/A + -ㅂ니다/습니다",
    formula: "V/A + -ㅂ니다/습니다",
    category: "ending",
    tags: ["Đuôi trần thuật trang trọng", "ending"],
    summary: "Không phải dấu hiệu thì hiện tại tuyệt đối",
    description: [
      "Bỏ 다; thân không 받침 + ㅂ니다, có 받침 trừ ㄹ + 습니다; ㄹ bỏ trước ㅂ.",
      "Không phải dấu hiệu thì hiện tại tuyệt đối",
      " có thể gắn sau 았/었 hoặc 겠.",
      "Đuôi trang trọng với người nghe, không tự tạo kính ngữ chủ thể.",
      "Danh từ dùng 입니다.",
    ],
    applicableTo: ["Động từ", "Tính từ"],
    usages: [
      {
        id: "main",
        title: "Đuôi trần thuật trang trọng",
        description: "Không phải dấu hiệu thì hiện tại tuyệt đối",
        examples: [
          {
            id: "EX-01",
            korean: "저는 한국어를 공부합니다.",
            vietnamese: "Tôi học tiếng Hàn.",
          },
          {
            id: "EX-02",
            korean: "날씨가 좋습니다.",
            vietnamese: "Thời tiết đẹp.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Không 받침",
        condition: "Không 받침",
        formula: "V/A + ㅂ니다",
        explanation: "V/A + ㅂ니다",
        examples: [
          {
            base: "가다",
            result: "갑니다",
          },
          {
            base: "보다",
            result: "봅니다",
          },
        ],
      },
      {
        id: "RULE-02",
        title: "Có 받침 trừ ㄹ",
        condition: "Có 받침 trừ ㄹ",
        formula: "V/A + 습니다",
        explanation: "V/A + 습니다",
        examples: [
          {
            base: "먹다",
            result: "먹습니다",
          },
          {
            base: "읽다",
            result: "읽습니다",
          },
        ],
      },
      {
        id: "RULE-03",
        title: "Thân ㄹ",
        condition: "Thân ㄹ",
        formula: "Bỏ ㄹ + ㅂ니다",
        explanation: "Bỏ ㄹ + ㅂ니다",
        examples: [
          {
            base: "살다",
            result: "삽니다",
          },
          {
            base: "만들다",
            result: "만듭니다",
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
        ["가다", "갑니다"],
        ["먹다", "먹습니다"],
        ["살다", "삽니다"],
        ["공부하다", "공부합니다"],
        ["좋다", "좋습니다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "저는 한국어를 공부합니다.",
        vietnamese: "Tôi học tiếng Hàn.",
      },
      {
        id: "EX-02",
        korean: "날씨가 좋습니다.",
        vietnamese: "Thời tiết đẹp.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -아/어요",
        title: "Phân biệt với V/A + -아/어요",
        difference: "Phong cách lịch sự thân thiện.",
        grammarId: "GL-05-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Không phải dấu hiệu thì hiện tại tuyệt đối",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " có thể gắn sau 았/었 hoặc 겠.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Đuôi trang trọng với người nghe, không tự tạo kính ngữ chủ thể.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Danh từ dùng 입니다.",
      },
    ],
    commonMistakes: [
      {
        wrong: "먹ㅂ니다",
        correct: "먹습니다",
        reason: "Có 받침.",
        errorType: "ending",
      },
      {
        wrong: "살습니다",
        correct: "삽니다",
        reason: "Bỏ ㄹ.",
        errorType: "ending",
      },
    ],
    keyTakeaways: [
      "Bỏ 다; thân không 받침 + ㅂ니다, có 받침 trừ ㄹ + 습니다; ㄹ bỏ trước ㅂ.",
      "Không phải dấu hiệu thì hiện tại tuyệt đối",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-05-003", "GL-03-002", "GL-03-003", "GL-03-004"],
    relatedVocabulary: ["가다", "먹다", "살다", "공부하다", "좋다"],
    practiceRefs: {
      lesson: 3,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 3; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V/A + -ㅂ니다/습니다"],
        scope: "Tra cứu quy tắc và ngữ nghĩa; chưa đối chiếu riêng toàn bộ mục",
        verification: "reference-index",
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
    id: "GL-03-002",
    lesson: 3,
    order: 2,
    level: "beginner-1",
    title: "Đuôi nghi vấn trang trọng",
    koreanTitle: "V/A + -ㅂ니까/습니까?",
    formula: "V/A + -ㅂ니까/습니까?",
    category: "ending",
    tags: ["Đuôi nghi vấn trang trọng", "ending"],
    summary: "Không dùng đồng thời 입니다 với động từ.",
    description: [
      "Không 받침 + ㅂ니까; có 받침 trừ ㄹ + 습니까; bỏ ㄹ trước ㅂ.",
      "Không dùng đồng thời 입니다 với động từ.",
      "Từ hỏi đứng tại vị trí thành phần cần hỏi, không nhất thiết ở đầu câu.",
    ],
    applicableTo: ["Động từ", "Tính từ"],
    usages: [
      {
        id: "main",
        title: "Đuôi nghi vấn trang trọng",
        description: "Không dùng đồng thời 입니다 với động từ.",
        examples: [
          {
            id: "EX-01",
            korean: "무엇을 먹습니까?",
            vietnamese: "Bạn ăn gì?",
          },
          {
            id: "EX-02",
            korean: "어디에 갑니까?",
            vietnamese: "Bạn đi đâu?",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Không 받침 + ㅂ니까; có 받침 trừ ㄹ + 습니까; bỏ ㄹ trước ㅂ.",
        formula: "V/A + -ㅂ니까/습니까?",
        explanation: "Không 받침 + ㅂ니까; có 받침 trừ ㄹ + 습니까; bỏ ㄹ trước ㅂ.",
        examples: [
          {
            base: "가다",
            result: "갑니까?",
          },
          {
            base: "먹다",
            result: "먹습니까?",
          },
          {
            base: "알다",
            result: "압니까?",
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
        ["가다", "갑니까?"],
        ["먹다", "먹습니까?"],
        ["알다", "압니까?"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "무엇을 먹습니까?",
        vietnamese: "Bạn ăn gì?",
      },
      {
        id: "EX-02",
        korean: "어디에 갑니까?",
        vietnamese: "Bạn đi đâu?",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -ㅂ니다/습니다",
        title: "Phân biệt với V/A + -ㅂ니다/습니다",
        difference: "Trần thuật.",
        grammarId: "GL-03-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Không dùng đồng thời 입니다 với động từ.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Từ hỏi đứng tại vị trí thành phần cần hỏi, không nhất thiết ở đầu câu.",
      },
    ],
    commonMistakes: [
      {
        wrong: "먹니까?",
        correct: "먹습니까?",
        reason: "Cần đuôi trang trọng đúng.",
        errorType: "ending",
      },
    ],
    keyTakeaways: [
      "Không 받침 + ㅂ니까; có 받침 trừ ㄹ + 습니까; bỏ ㄹ trước ㅂ.",
      "Không dùng đồng thời 입니다 với động từ.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-03-001", "GL-03-003", "GL-03-004"],
    relatedVocabulary: ["가다", "먹다", "알다"],
    practiceRefs: {
      lesson: 3,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 3; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V/A + -ㅂ니까/습니까?"],
        scope: "Tra cứu quy tắc và ngữ nghĩa; chưa đối chiếu riêng toàn bộ mục",
        verification: "reference-index",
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
    id: "GL-03-003",
    lesson: 3,
    order: 3,
    level: "beginner-1",
    title: "Trợ từ tân ngữ",
    koreanTitle: "N + 을/를",
    formula: "N + 을/를",
    category: "particle",
    tags: ["Trợ từ tân ngữ", "particle"],
    summary: "Đánh dấu đối tượng của hành động",
    description: [
      "Có 받침 + 을, không có 받침 + 를.",
      "Đánh dấu đối tượng của hành động",
      " không tự động thêm vào mọi danh từ.",
      "Có thể lược trong hội thoại rõ nghĩa: 책 읽어요.",
      "하다 có thể tạo từ ghép như 공부하다 hoặc cấu trúc 공부를 하다.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Trợ từ tân ngữ",
        description: "Đánh dấu đối tượng của hành động",
        examples: [
          {
            id: "EX-01",
            korean: "책을 읽습니다.",
            vietnamese: "Tôi đọc sách.",
          },
          {
            id: "EX-02",
            korean: "커피를 마십니다.",
            vietnamese: "Tôi uống cà phê.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Có 받침 + 을, không có 받침 + 를.",
        formula: "N + 을/를",
        explanation: "Có 받침 + 을, không có 받침 + 를.",
        examples: [
          {
            base: "책",
            result: "책을",
          },
          {
            base: "커피",
            result: "커피를",
          },
          {
            base: "저",
            result: "저를",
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
        ["책", "책을"],
        ["커피", "커피를"],
        ["저", "저를"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "책을 읽습니다.",
        vietnamese: "Tôi đọc sách.",
      },
      {
        id: "EX-02",
        korean: "커피를 마십니다.",
        vietnamese: "Tôi uống cà phê.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 이/가",
        title: "Phân biệt với N + 이/가",
        difference: "Chủ ngữ, không phải tân ngữ.",
        grammarId: "GL-02-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Đánh dấu đối tượng của hành động",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " không tự động thêm vào mọi danh từ.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Có thể lược trong hội thoại rõ nghĩa: 책 읽어요.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "하다 có thể tạo từ ghép như 공부하다 hoặc cấu trúc 공부를 하다.",
      },
    ],
    commonMistakes: [
      {
        wrong: "책를",
        correct: "책을",
        reason: "Có 받침.",
        errorType: "particle",
      },
    ],
    keyTakeaways: ["Có 받침 + 을, không có 받침 + 를.", "Đánh dấu đối tượng của hành động"],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-02-003", "GL-03-001", "GL-03-002", "GL-03-004"],
    relatedVocabulary: ["책", "커피", "저"],
    practiceRefs: {
      lesson: 3,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 3; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 을/를"],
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
    id: "GL-03-004",
    lesson: 3,
    order: 4,
    level: "beginner-1",
    title: "Địa điểm hành động",
    koreanTitle: "N + 에서",
    formula: "N + 에서",
    category: "particle",
    tags: ["Địa điểm hành động", "particle"],
    summary: "에서 còn chỉ điểm xuất phát (bài 15).",
    description: [
      "Địa điểm + 에서, sau đó là hành động.",
      "에서 còn chỉ điểm xuất phát (bài 15).",
      "Không thay 에 trong cấu trúc tồn tại thông thường.",
      "Có thể dùng 여기서, 거기서, 저기서 trong hội thoại.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Địa điểm hành động",
        description: "에서 còn chỉ điểm xuất phát (bài 15).",
        examples: [
          {
            id: "EX-01",
            korean: "도서관에서 책을 읽습니다.",
            vietnamese: "Tôi đọc sách ở thư viện.",
          },
          {
            id: "EX-02",
            korean: "집에서 쉽니다.",
            vietnamese: "Tôi nghỉ ở nhà.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Địa điểm + 에서, sau đó là hành động.",
        formula: "N + 에서",
        explanation: "Địa điểm + 에서, sau đó là hành động.",
        examples: [
          {
            base: "학교",
            result: "학교에서",
          },
          {
            base: "집",
            result: "집에서",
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
        ["학교", "학교에서"],
        ["집", "집에서"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "도서관에서 책을 읽습니다.",
        vietnamese: "Tôi đọc sách ở thư viện.",
      },
      {
        id: "EX-02",
        korean: "집에서 쉽니다.",
        vietnamese: "Tôi nghỉ ở nhà.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 에 있습니다",
        title: "Phân biệt với N + 에 있습니다",
        difference: "Chỉ vị trí tồn tại.",
        grammarId: "GL-02-004",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "에서 còn chỉ điểm xuất phát (bài 15).",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Không thay 에 trong cấu trúc tồn tại thông thường.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Có thể dùng 여기서, 거기서, 저기서 trong hội thoại.",
      },
    ],
    commonMistakes: [
      {
        wrong: "학교에 공부합니다.",
        correct: "학교에서 공부합니다.",
        reason: "Hành động học diễn ra tại trường.",
        errorType: "particle",
      },
    ],
    keyTakeaways: ["Địa điểm + 에서, sau đó là hành động.", "에서 còn chỉ điểm xuất phát (bài 15)."],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-02-004", "GL-03-001", "GL-03-002", "GL-03-003"],
    relatedVocabulary: ["학교", "집"],
    practiceRefs: {
      lesson: 3,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 3; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 에서"],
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
