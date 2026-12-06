// Bài 08 – 음식 / Thức ăn
const GRAMMAR_LESSON_08 = [
  {
    id: "GL-08-001",
    lesson: 8,
    order: 1,
    level: "beginner-1",
    title: "Ý định",
    koreanTitle: "V + -겠-",
    formula: "V + -겠-",
    category: "tense",
    tags: ["Ý định", "tense"],
    summary: "Trong bài này nhấn mạnh ý định/quyết tâm, không phải mọi tương lai.",
    description: [
      "Thân động từ + 겠 + đuôi câu.",
      "Trong bài này nhấn mạnh ý định/quyết tâm, không phải mọi tương lai.",
      "겠 còn có thể biểu thị phỏng đoán: 맛있겠어요.",
      "잘 먹겠습니다 là lời nói trước bữa ăn.",
    ],
    applicableTo: ["Động từ"],
    usages: [
      {
        id: "main",
        title: "Ý định",
        description: "Trong bài này nhấn mạnh ý định/quyết tâm, không phải mọi tương lai.",
        examples: [
          {
            id: "EX-01",
            korean: "비빔밥을 먹겠습니다.",
            vietnamese: "Tôi sẽ ăn cơm trộn.",
          },
          {
            id: "EX-02",
            korean: "제가 하겠습니다.",
            vietnamese: "Tôi sẽ làm.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Thân động từ + 겠 + đuôi câu.",
        formula: "V + -겠-",
        explanation: "Thân động từ + 겠 + đuôi câu.",
        examples: [
          {
            base: "먹다",
            result: "먹겠습니다",
          },
          {
            base: "주문하다",
            result: "주문하겠습니다",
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
        ["먹다", "먹겠습니다"],
        ["주문하다", "주문하겠습니다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "비빔밥을 먹겠습니다.",
        vietnamese: "Tôi sẽ ăn cơm trộn.",
      },
      {
        id: "EX-02",
        korean: "제가 하겠습니다.",
        vietnamese: "Tôi sẽ làm.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -(으)ㄹ 거예요",
        title: "Phân biệt với V/A + -(으)ㄹ 거예요",
        difference: "Dự định hoặc dự đoán.",
        grammarId: "GL-11-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Trong bài này nhấn mạnh ý định/quyết tâm, không phải mọi tương lai.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "겠 còn có thể biểu thị phỏng đoán: 맛있겠어요.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "잘 먹겠습니다 là lời nói trước bữa ăn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "먹겠어요습니다",
        correct: "먹겠습니다",
        reason: "Chỉ một đuôi kết thúc.",
        errorType: "tense",
      },
    ],
    keyTakeaways: [
      "Thân động từ + 겠 + đuôi câu.",
      "Trong bài này nhấn mạnh ý định/quyết tâm, không phải mọi tương lai.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-11-003", "GL-08-002", "GL-08-003"],
    relatedVocabulary: ["먹다", "주문하다"],
    practiceRefs: {
      lesson: 8,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 8; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V + -겠-"],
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
    id: "GL-08-002",
    lesson: 8,
    order: 2,
    level: "beginner-1",
    title: "Phủ định dài",
    koreanTitle: "V/A + -지 않다",
    formula: "V/A + -지 않다",
    category: "construction",
    tags: ["Phủ định dài", "construction"],
    summary: "Quá khứ: 먹지 않았어요.",
    description: [
      "Thân + 지 않다; chia 않다 theo thì và đuôi câu.",
      "Quá khứ: 먹지 않았어요.",
      "Không nhầm 않다 (phủ định) với 안다 (ôm) và 알다 (biết).",
      "Không dùng để phủ định danh tính thay 아니다 trong mẫu cơ bản.",
    ],
    applicableTo: ["Động từ", "Tính từ"],
    usages: [
      {
        id: "main",
        title: "Phủ định dài",
        description: "Quá khứ: 먹지 않았어요.",
        examples: [
          {
            id: "EX-01",
            korean: "저는 고기를 먹지 않습니다.",
            vietnamese: "Tôi không ăn thịt.",
          },
          {
            id: "EX-02",
            korean: "이 음식은 맵지 않아요.",
            vietnamese: "Món này không cay.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Thân + 지 않다; chia 않다 theo thì và đuôi câu.",
        formula: "V/A + -지 않다",
        explanation: "Thân + 지 않다; chia 않다 theo thì và đuôi câu.",
        examples: [
          {
            base: "먹다",
            result: "먹지 않습니다",
          },
          {
            base: "맵다",
            result: "맵지 않아요",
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
        ["먹다", "먹지 않습니다"],
        ["맵다", "맵지 않아요"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "저는 고기를 먹지 않습니다.",
        vietnamese: "Tôi không ăn thịt.",
      },
      {
        id: "EX-02",
        korean: "이 음식은 맵지 않아요.",
        vietnamese: "Món này không cay.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "안 + V/A",
        title: "Phân biệt với 안 + V/A",
        difference: "Phủ định ngắn.",
        grammarId: "GL-05-005",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Quá khứ: 먹지 않았어요.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Phân biệt 않다 (phủ định), 안다 (ôm), 알다 (biết; dạng định ngữ hiện tại 아는).",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không dùng để phủ định danh tính thay 아니다 trong mẫu cơ bản.",
      },
    ],
    commonMistakes: [
      {
        wrong: "먹지않습니다",
        correct: "먹지 않습니다",
        reason: "Viết cách 않다.",
        errorType: "construction",
      },
    ],
    keyTakeaways: ["Thân + 지 않다; chia 않다 theo thì và đuôi câu.", "Quá khứ: 먹지 않았어요."],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-05-005", "GL-08-001", "GL-08-003"],
    relatedVocabulary: ["먹다", "맵다"],
    practiceRefs: {
      lesson: 8,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 8; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V/A + -지 않다"],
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
    id: "GL-08-003",
    lesson: 8,
    order: 3,
    level: "beginner-1",
    title: "Yêu cầu lịch sự",
    koreanTitle: "V + -(으)세요",
    formula: "V + -(으)세요",
    category: "ending",
    tags: ["Yêu cầu lịch sự", "ending"],
    summary: "Có thể là yêu cầu hoặc trần thuật/hỏi kính ngữ tùy ngữ cảnh.",
    description: [
      "Không 받침 + 세요; có 받침 trừ ㄹ + 으세요; bỏ ㄹ trước 시.",
      "Có thể là yêu cầu hoặc trần thuật/hỏi kính ngữ tùy ngữ cảnh.",
      "Dạng kính ngữ từ vựng: 드세요, 주무세요.",
      "Phủ định yêu cầu dùng -지 마세요, không phải -지 않으세요.",
    ],
    applicableTo: ["Động từ"],
    usages: [
      {
        id: "main",
        title: "Yêu cầu lịch sự",
        description: "Có thể là yêu cầu hoặc trần thuật/hỏi kính ngữ tùy ngữ cảnh.",
        examples: [
          {
            id: "EX-01",
            korean: "여기에 앉으세요.",
            vietnamese: "Mời ngồi ở đây.",
          },
          {
            id: "EX-02",
            korean: "많이 드세요.",
            vietnamese: "Mời ăn nhiều.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Không 받침 + 세요; có 받침 trừ ㄹ + 으세요; bỏ ㄹ trước 시.",
        formula: "V + -(으)세요",
        explanation: "Không 받침 + 세요; có 받침 trừ ㄹ + 으세요; bỏ ㄹ trước 시.",
        examples: [
          {
            base: "가다",
            result: "가세요",
          },
          {
            base: "앉다",
            result: "앉으세요",
          },
          {
            base: "살다",
            result: "사세요",
          },
          {
            base: "먹다",
            result: "드세요",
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
        ["가다", "가세요"],
        ["앉다", "앉으세요"],
        ["살다", "사세요"],
        ["먹다", "드세요"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "여기에 앉으세요.",
        vietnamese: "Mời ngồi ở đây.",
      },
      {
        id: "EX-02",
        korean: "많이 드세요.",
        vietnamese: "Mời ăn nhiều.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -(으)시-",
        title: "Phân biệt với V/A + -(으)시-",
        difference: "Kính ngữ chủ thể.",
        grammarId: "GL-10-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể là yêu cầu hoặc trần thuật/hỏi kính ngữ tùy ngữ cảnh.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Dạng kính ngữ từ vựng: 드세요, 주무세요.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Phủ định yêu cầu dùng -지 마세요, không phải -지 않으세요.",
      },
    ],
    commonMistakes: [
      {
        wrong: "앉세요",
        correct: "앉으세요",
        reason: "Có 받침.",
        errorType: "ending",
      },
    ],
    keyTakeaways: [
      "Không 받침 + 세요; có 받침 trừ ㄹ + 으세요; bỏ ㄹ trước 시.",
      "Có thể là yêu cầu hoặc trần thuật/hỏi kính ngữ tùy ngữ cảnh.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-10-003", "GL-08-001", "GL-08-002"],
    relatedVocabulary: ["가다", "앉다", "살다", "먹다"],
    practiceRefs: {
      lesson: 8,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 8; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V + -(으)세요"],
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
];
