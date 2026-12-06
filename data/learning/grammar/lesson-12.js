// Bài 12 – 전화 / Điện thoại
const GRAMMAR_LESSON_12 = [
  {
    id: "GL-12-001",
    lesson: 12,
    order: 1,
    level: "beginner-1",
    title: "Trợ từ người nhận",
    koreanTitle: "N + 에게/한테/께",
    formula: "N + 에게/한테/께",
    category: "particle",
    tags: ["Trợ từ người nhận", "particle"],
    summary: "한테 thường dùng trong hội thoại",
    description: [
      "Danh từ chỉ người/động vật + 에게 hoặc 한테; người cần tôn kính + 께.",
      "한테 thường dùng trong hội thoại",
      " 에게 trung tính hơn.",
      "께 không phải 께서.",
      "Với vật/địa điểm thường dùng 에",
      " nguồn nhận có thể dùng 에게서/한테서.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Trợ từ người nhận",
        description: "한테 thường dùng trong hội thoại",
        examples: [
          {
            id: "EX-01",
            korean: "친구에게 전화를 합니다.",
            vietnamese: "Tôi gọi điện cho bạn.",
          },
          {
            id: "EX-02",
            korean: "선생님께 선물을 드립니다.",
            vietnamese: "Tôi biếu quà giáo viên.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Danh từ chỉ người/động vật + 에게 hoặc 한테; người cần tôn kính + 께.",
        formula: "N + 에게/한테/께",
        explanation: "Danh từ chỉ người/động vật + 에게 hoặc 한테; người cần tôn kính + 께.",
        examples: [
          {
            base: "친구",
            result: "친구에게",
          },
          {
            base: "동생",
            result: "동생한테",
          },
          {
            base: "선생님",
            result: "선생님께",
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
        ["친구", "친구에게"],
        ["동생", "동생한테"],
        ["선생님", "선생님께"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "친구에게 전화를 합니다.",
        vietnamese: "Tôi gọi điện cho bạn.",
      },
      {
        id: "EX-02",
        korean: "선생님께 선물을 드립니다.",
        vietnamese: "Tôi biếu quà giáo viên.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 께서",
        title: "Phân biệt với N + 께서",
        difference: "Chủ thể kính ngữ.",
        grammarId: "GL-10-002",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "한테 thường dùng trong hội thoại",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " 에게 trung tính hơn.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "께 không phải 께서.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Với vật/địa điểm thường dùng 에",
      },
      {
        type: "important",
        title: "Lưu ý 5",
        content: " nguồn nhận có thể dùng 에게서/한테서.",
      },
    ],
    commonMistakes: [
      {
        wrong: "선생님께서 선물을 드립니다.",
        correct: "선생님께 선물을 드립니다.",
        reason: "Nếu giáo viên là người nhận, dùng 께; câu gốc có thể đúng trong ngữ cảnh khác.",
        errorType: "particle",
      },
    ],
    keyTakeaways: [
      "Danh từ chỉ người/động vật + 에게 hoặc 한테; người cần tôn kính + 께.",
      "한테 thường dùng trong hội thoại",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-10-002", "GL-12-002", "GL-12-003"],
    relatedVocabulary: ["친구", "동생", "선생님"],
    practiceRefs: {
      lesson: 12,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 12; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 에게/한테/께"],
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
    id: "GL-12-002",
    lesson: 12,
    order: 2,
    level: "beginner-1",
    title: "Tương phản",
    koreanTitle: "V/A + -지만",
    formula: "V/A + -지만",
    category: "ending",
    tags: ["Tương phản", "ending"],
    summary: "Có thể gắn quá khứ trước 지만: 갔지만.",
    description: [
      "Thân + 지만; danh từ + 이지만 (sau nguyên âm có thể 지만).",
      "Có thể gắn quá khứ trước 지만: 갔지만.",
      "Hai vế có thể khác chủ ngữ.",
      "Không nhất thiết là phủ định.",
    ],
    applicableTo: ["Động từ", "Tính từ"],
    usages: [
      {
        id: "main",
        title: "Tương phản",
        description: "Có thể gắn quá khứ trước 지만: 갔지만.",
        examples: [
          {
            id: "EX-01",
            korean: "비싸지만 맛있습니다.",
            vietnamese: "Đắt nhưng ngon.",
          },
          {
            id: "EX-02",
            korean: "바쁘지만 공부합니다.",
            vietnamese: "Bận nhưng tôi học.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Thân + 지만; danh từ + 이지만 (sau nguyên âm có thể 지만).",
        formula: "V/A + -지만",
        explanation: "Thân + 지만; danh từ + 이지만 (sau nguyên âm có thể 지만).",
        examples: [
          {
            base: "좋다",
            result: "좋지만",
          },
          {
            base: "먹다",
            result: "먹지만",
          },
          {
            base: "학생이다",
            result: "학생이지만",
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
        ["좋다", "좋지만"],
        ["먹다", "먹지만"],
        ["학생이다", "학생이지만"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "비싸지만 맛있습니다.",
        vietnamese: "Đắt nhưng ngon.",
      },
      {
        id: "EX-02",
        korean: "바쁘지만 공부합니다.",
        vietnamese: "Bận nhưng tôi học.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -고",
        title: "Phân biệt với V/A + -고",
        difference: "Nối liệt kê, không biểu thị tương phản rõ.",
        grammarId: "GL-11-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể gắn quá khứ trước 지만: 갔지만.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Hai vế có thể khác chủ ngữ.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không nhất thiết là phủ định.",
      },
    ],
    commonMistakes: [
      {
        wrong: "비싸다지만",
        correct: "비싸지만",
        reason: "Mẫu cơ bản bỏ 다.",
        errorType: "ending",
      },
    ],
    keyTakeaways: [
      "Thân + 지만; danh từ + 이지만 (sau nguyên âm có thể 지만).",
      "Có thể gắn quá khứ trước 지만: 갔지만.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-11-001", "GL-12-001", "GL-12-003"],
    relatedVocabulary: ["좋다", "먹다", "학생이다"],
    practiceRefs: {
      lesson: 12,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 12; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V/A + -지만"],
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
    id: "GL-12-003",
    lesson: 12,
    order: 3,
    level: "beginner-1",
    title: "Dự định",
    koreanTitle: "V + -(으)려고 하다",
    formula: "V + -(으)려고 하다",
    category: "construction",
    tags: ["Dự định", "construction"],
    summary: "Thường dùng động từ hành động có chủ ý",
    description: [
      "Không 받침 hoặc ㄹ + 려고 하다; có 받침 khác ㄹ + 으려고 하다.",
      "Thường dùng động từ hành động có chủ ý",
      " không dùng tính từ trạng thái thông thường.",
      "하다 chịu thì và đuôi câu",
      " 하려고 했어요 diễn đạt ý định trong quá khứ.",
      "Không cần động từ di chuyển ở vế sau.",
    ],
    applicableTo: ["Động từ"],
    usages: [
      {
        id: "main",
        title: "Dự định",
        description: "Thường dùng động từ hành động có chủ ý",
        examples: [
          {
            id: "EX-01",
            korean: "한국어를 배우려고 합니다.",
            vietnamese: "Tôi định học tiếng Hàn.",
          },
          {
            id: "EX-02",
            korean: "친구에게 전화하려고 해요.",
            vietnamese: "Tôi định gọi điện cho bạn.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Không 받침 hoặc ㄹ + 려고 하다; có 받침 khác ㄹ + 으려고 하다.",
        formula: "V + -(으)려고 하다",
        explanation: "Không 받침 hoặc ㄹ + 려고 하다; có 받침 khác ㄹ + 으려고 하다.",
        examples: [
          {
            base: "가다",
            result: "가려고 합니다",
          },
          {
            base: "먹다",
            result: "먹으려고 합니다",
          },
          {
            base: "살다",
            result: "살려고 합니다",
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
        ["가다", "가려고 합니다"],
        ["먹다", "먹으려고 합니다"],
        ["살다", "살려고 합니다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "한국어를 배우려고 합니다.",
        vietnamese: "Tôi định học tiếng Hàn.",
      },
      {
        id: "EX-02",
        korean: "친구에게 전화하려고 해요.",
        vietnamese: "Tôi định gọi điện cho bạn.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V + -(으)러 가다",
        title: "Phân biệt với V + -(으)러 가다",
        difference: "Mục đích đi/đến.",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Thường dùng động từ hành động có chủ ý",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " không dùng tính từ trạng thái thông thường.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "하다 chịu thì và đuôi câu",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: " 하려고 했어요 diễn đạt ý định trong quá khứ.",
      },
      {
        type: "important",
        title: "Lưu ý 5",
        content: "Không cần động từ di chuyển ở vế sau.",
      },
    ],
    commonMistakes: [
      {
        wrong: "먹려고 합니다.",
        correct: "먹으려고 합니다.",
        reason: "Có 받침 ㄱ.",
        errorType: "construction",
      },
    ],
    keyTakeaways: [
      "Không 받침 hoặc ㄹ + 려고 하다; có 받침 khác ㄹ + 으려고 하다.",
      "Thường dùng động từ hành động có chủ ý",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-12-001", "GL-12-002"],
    relatedVocabulary: ["가다", "먹다", "살다"],
    practiceRefs: {
      lesson: 12,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 12; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V + -(으)려고 하다"],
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
