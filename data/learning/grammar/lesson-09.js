// Bài 09 – 집 / Nhà cửa
const GRAMMAR_LESSON_09 = [
  {
    id: "GL-09-001",
    lesson: 9,
    order: 1,
    level: "beginner-1",
    title: "Phương hướng",
    koreanTitle: "N + (으)로 (방향)",
    formula: "N + (으)로 (방향)",
    category: "particle",
    tags: ["Phương hướng", "particle"],
    summary: "Chỉ hướng hoặc đường đi",
    description: [
      "Có 받침 trừ ㄹ + 으로; không 받침 hoặc ㄹ + 로.",
      "Chỉ hướng hoặc đường đi",
      " không luôn khẳng định đã đến đích.",
      "Có thể kết hợp 쪽: 학교 쪽으로.",
      "Không nhầm với 로 chỉ phương tiện ở bài 15.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Phương hướng",
        description: "Chỉ hướng hoặc đường đi",
        examples: [
          {
            id: "EX-01",
            korean: "오른쪽으로 가세요.",
            vietnamese: "Hãy đi về bên phải.",
          },
          {
            id: "EX-02",
            korean: "이 길로 가세요.",
            vietnamese: "Hãy đi theo đường này.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Có 받침 trừ ㄹ + 으로; không 받침 hoặc ㄹ + 로.",
        formula: "N + (으)로 (방향)",
        explanation: "Có 받침 trừ ㄹ + 으로; không 받침 hoặc ㄹ + 로.",
        examples: [
          {
            base: "왼쪽",
            result: "왼쪽으로",
          },
          {
            base: "오른쪽",
            result: "오른쪽으로",
          },
          {
            base: "길",
            result: "길로",
          },
          {
            base: "학교",
            result: "학교로",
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
        ["왼쪽", "왼쪽으로"],
        ["오른쪽", "오른쪽으로"],
        ["길", "길로"],
        ["학교", "학교로"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "오른쪽으로 가세요.",
        vietnamese: "Hãy đi về bên phải.",
      },
      {
        id: "EX-02",
        korean: "이 길로 가세요.",
        vietnamese: "Hãy đi theo đường này.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 에 가다",
        title: "Phân biệt với N + 에 가다",
        difference: "Đích đến.",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Chỉ hướng hoặc đường đi",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " không luôn khẳng định đã đến đích.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Có thể kết hợp 쪽: 학교 쪽으로.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Không nhầm với 로 chỉ phương tiện ở bài 15.",
      },
    ],
    commonMistakes: [
      {
        wrong: "길으로",
        correct: "길로",
        reason: "받침 ㄹ dùng 로.",
        errorType: "particle",
      },
    ],
    keyTakeaways: ["Có 받침 trừ ㄹ + 으로; không 받침 hoặc ㄹ + 로.", "Chỉ hướng hoặc đường đi"],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-09-002", "GL-09-003"],
    relatedVocabulary: ["왼쪽", "오른쪽", "길", "학교"],
    practiceRefs: {
      lesson: 9,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 9; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + (으)로 (방향)"],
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
    id: "GL-09-002",
    lesson: 9,
    order: 2,
    level: "beginner-1",
    title: "Ý muốn/lựa chọn",
    koreanTitle: "V + -(으)ㄹ래요",
    formula: "V + -(으)ㄹ래요",
    category: "ending",
    tags: ["Ý muốn/lựa chọn", "ending"],
    summary: "Thường dùng với động từ hành động, chủ thể ngôi một trong trần thuật, ngôi hai trong câu hỏi.",
    description: [
      "Không 받침 + ㄹ래요; có 받침 trừ ㄹ + 을래요; ㄹ giữ nguyên + 래요.",
      "Thường dùng với động từ hành động, chủ thể ngôi một trong trần thuật, ngôi hai trong câu hỏi.",
      "Mang tính hội thoại, cần cân nhắc khi nói với cấp trên.",
      "Không phải đuôi dự đoán thời tiết.",
    ],
    applicableTo: ["Động từ"],
    usages: [
      {
        id: "main",
        title: "Ý muốn/lựa chọn",
        description: "Thường dùng với động từ hành động, chủ thể ngôi một trong trần thuật, ngôi hai trong câu hỏi.",
        examples: [
          {
            id: "EX-01",
            korean: "저는 집에 갈래요.",
            vietnamese: "Tôi muốn về nhà.",
          },
          {
            id: "EX-02",
            korean: "뭐 먹을래요?",
            vietnamese: "Bạn muốn ăn gì?",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Không 받침 + ㄹ래요; có 받침 trừ ㄹ + 을래요; ㄹ giữ nguyên + 래요.",
        formula: "V + -(으)ㄹ래요",
        explanation: "Không 받침 + ㄹ래요; có 받침 trừ ㄹ + 을래요; ㄹ giữ nguyên + 래요.",
        examples: [
          {
            base: "가다",
            result: "갈래요",
          },
          {
            base: "먹다",
            result: "먹을래요",
          },
          {
            base: "살다",
            result: "살래요",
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
        ["가다", "갈래요"],
        ["먹다", "먹을래요"],
        ["살다", "살래요"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "저는 집에 갈래요.",
        vietnamese: "Tôi muốn về nhà.",
      },
      {
        id: "EX-02",
        korean: "뭐 먹을래요?",
        vietnamese: "Bạn muốn ăn gì?",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V + -고 싶다",
        title: "Phân biệt với V + -고 싶다",
        difference: "Mong muốn; -ㄹ래요 nhấn lựa chọn.",
        grammarId: "GL-07-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Thường dùng với động từ hành động, chủ thể ngôi một trong trần thuật, ngôi hai trong câu hỏi.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Mang tính hội thoại, cần cân nhắc khi nói với cấp trên.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không phải đuôi dự đoán thời tiết.",
      },
    ],
    commonMistakes: [
      {
        wrong: "살을래요",
        correct: "살래요",
        reason: "Không thêm 을 sau ㄹ.",
        errorType: "ending",
      },
    ],
    keyTakeaways: [
      "Không 받침 + ㄹ래요; có 받침 trừ ㄹ + 을래요; ㄹ giữ nguyên + 래요.",
      "Thường dùng với động từ hành động, chủ thể ngôi một trong trần thuật, ngôi hai trong câu hỏi.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-07-003", "GL-09-001", "GL-09-003"],
    relatedVocabulary: ["가다", "먹다", "살다"],
    practiceRefs: {
      lesson: 9,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 9; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V + -(으)ㄹ래요"],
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
    id: "GL-09-003",
    lesson: 9,
    order: 3,
    level: "beginner-1",
    title: "Cũng",
    koreanTitle: "N + 도",
    formula: "N + 도",
    category: "particle",
    tags: ["Cũng", "particle"],
    summary: "Thường thay 이/가, 은/는, 을/를",
    description: [
      "Danh từ + 도, không đổi theo 받침.",
      "Thường thay 이/가, 은/는, 을/를",
      " có thể theo 에/에서: 학교에도.",
      "Trong phủ định có thể mang nghĩa ngay cả: 하나도 없어요.",
      "Không phải luôn dịch là cũng trong mọi ngữ cảnh.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Cũng",
        description: "Thường thay 이/가, 은/는, 을/를",
        examples: [
          {
            id: "EX-01",
            korean: "저도 학생입니다.",
            vietnamese: "Tôi cũng là học sinh.",
          },
          {
            id: "EX-02",
            korean: "커피도 마셔요.",
            vietnamese: "Tôi cũng uống cà phê.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Danh từ + 도, không đổi theo 받침.",
        formula: "N + 도",
        explanation: "Danh từ + 도, không đổi theo 받침.",
        examples: [
          {
            base: "저",
            result: "저도",
          },
          {
            base: "친구",
            result: "친구도",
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
        ["저", "저도"],
        ["친구", "친구도"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "저도 학생입니다.",
        vietnamese: "Tôi cũng là học sinh.",
      },
      {
        id: "EX-02",
        korean: "커피도 마셔요.",
        vietnamese: "Tôi cũng uống cà phê.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 은/는",
        title: "Phân biệt với N + 은/는",
        difference: "Chủ đề hoặc đối chiếu, không phải bổ sung.",
        grammarId: "GL-01-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Thường thay 이/가, 은/는, 을/를",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " có thể theo 에/에서: 학교에도.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Trong phủ định có thể mang nghĩa ngay cả: 하나도 없어요.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Không phải luôn dịch là cũng trong mọi ngữ cảnh.",
      },
    ],
    commonMistakes: [
      {
        wrong: "저는도",
        correct: "저도",
        reason: "Trong mẫu cơ bản 도 thay 은/는.",
        errorType: "particle",
      },
    ],
    keyTakeaways: ["Danh từ + 도, không đổi theo 받침.", "Thường thay 이/가, 은/는, 을/를"],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-01-003", "GL-09-001", "GL-09-002"],
    relatedVocabulary: ["저", "친구"],
    practiceRefs: {
      lesson: 9,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 9; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 도"],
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
