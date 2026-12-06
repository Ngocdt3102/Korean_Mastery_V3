// Bài 15 – 교통 / Giao thông
const GRAMMAR_LESSON_15 = [
  {
    id: "GL-15-001",
    lesson: 15,
    order: 1,
    level: "beginner-1",
    title: "Điểm đi và điểm đến",
    koreanTitle: "N + 에서 ~ N + 까지",
    formula: "N + 에서 ~ N + 까지",
    category: "particle",
    tags: ["Điểm đi và điểm đến", "particle"],
    summary: "Có thể dùng riêng 에서 hoặc 까지.",
    description: [
      "Nơi bắt đầu + 에서; nơi kết thúc + 까지.",
      "Có thể dùng riêng 에서 hoặc 까지.",
      "에서 còn chỉ nơi hành động, phải xét vị ngữ.",
      "Không nhầm 까지 với 에 chỉ đích đến thông thường.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Điểm đi và điểm đến",
        description: "Có thể dùng riêng 에서 hoặc 까지.",
        examples: [
          {
            id: "EX-01",
            korean: "집에서 학교까지 버스로 갑니다.",
            vietnamese: "Tôi đi xe buýt từ nhà đến trường.",
          },
          {
            id: "EX-02",
            korean: "서울에서 부산까지 얼마나 걸려요?",
            vietnamese: "Từ Seoul đến Busan mất bao lâu?",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Nơi bắt đầu + 에서; nơi kết thúc + 까지.",
        formula: "N + 에서 ~ N + 까지",
        explanation: "Nơi bắt đầu + 에서; nơi kết thúc + 까지.",
        examples: [
          {
            base: "집",
            result: "집에서",
          },
          {
            base: "학교",
            result: "학교까지",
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
        ["집", "집에서"],
        ["학교", "학교까지"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "집에서 학교까지 버스로 갑니다.",
        vietnamese: "Tôi đi xe buýt từ nhà đến trường.",
      },
      {
        id: "EX-02",
        korean: "서울에서 부산까지 얼마나 걸려요?",
        vietnamese: "Từ Seoul đến Busan mất bao lâu?",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 부터 ",
        title: "Phân biệt với N + 부터 ",
        difference: " N + 까지~Thường dùng với mốc thời gian.",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể dùng riêng 에서 hoặc 까지.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "에서 còn chỉ nơi hành động, phải xét vị ngữ.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không nhầm 까지 với 에 chỉ đích đến thông thường.",
      },
    ],
    commonMistakes: [
      {
        wrong: "집에 학교까지",
        correct: "집에서 학교까지",
        reason: "집 là điểm xuất phát.",
        errorType: "particle",
      },
    ],
    keyTakeaways: ["Nơi bắt đầu + 에서; nơi kết thúc + 까지.", "Có thể dùng riêng 에서 hoặc 까지."],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-15-002", "GL-15-003"],
    relatedVocabulary: ["집", "학교"],
    practiceRefs: {
      lesson: 15,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 15; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 에서 ~ N + 까지"],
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
    id: "GL-15-002",
    lesson: 15,
    order: 2,
    level: "beginner-1",
    title: "Phương tiện",
    koreanTitle: "N + (으)로 (수단)",
    formula: "N + (으)로 (수단)",
    category: "particle",
    tags: ["Phương tiện", "particle"],
    summary: "Có thể dùng 걸어서 để nói đi bộ",
    description: [
      "Có 받침 trừ ㄹ + 으로; không 받침 hoặc ㄹ + 로.",
      "Có thể dùng 걸어서 để nói đi bộ",
      " 버스를 타고 가다 là cách diễn đạt khác.",
      "로 còn chỉ phương hướng, vật liệu, phương pháp tùy ngữ cảnh.",
      "Dùng 버스로 hoặc 버스를 타고, không ghép hai cấu trúc một cách máy móc.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Phương tiện",
        description: "Có thể dùng 걸어서 để nói đi bộ",
        examples: [
          {
            id: "EX-01",
            korean: "버스로 학교에 갑니다.",
            vietnamese: "Tôi đi xe buýt đến trường.",
          },
          {
            id: "EX-02",
            korean: "지하철로 가요.",
            vietnamese: "Tôi đi bằng tàu điện ngầm.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Có 받침 trừ ㄹ + 으로; không 받침 hoặc ㄹ + 로.",
        formula: "N + (으)로 (수단)",
        explanation: "Có 받침 trừ ㄹ + 으로; không 받침 hoặc ㄹ + 로.",
        examples: [
          {
            base: "버스",
            result: "버스로",
          },
          {
            base: "지하철",
            result: "지하철로",
          },
          {
            base: "자동차",
            result: "자동차로",
          },
          {
            base: "비행기",
            result: "비행기로",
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
        ["버스", "버스로"],
        ["지하철", "지하철로"],
        ["자동차", "자동차로"],
        ["비행기", "비행기로"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "버스로 학교에 갑니다.",
        vietnamese: "Tôi đi xe buýt đến trường.",
      },
      {
        id: "EX-02",
        korean: "지하철로 가요.",
        vietnamese: "Tôi đi bằng tàu điện ngầm.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + (으)로 (방향)",
        title: "Phân biệt với N + (으)로 (방향)",
        difference: "Cùng hình thức, khác chức năng.",
        grammarId: "GL-09-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể dùng 걸어서 để nói đi bộ",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " 버스를 타고 가다 là cách diễn đạt khác.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "로 còn chỉ phương hướng, vật liệu, phương pháp tùy ngữ cảnh.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Dùng 버스로 hoặc 버스를 타고, không ghép hai cấu trúc một cách máy móc.",
      },
    ],
    commonMistakes: [
      {
        wrong: "지하철으로",
        correct: "지하철로",
        reason: "받침 ㄹ dùng 로.",
        errorType: "particle",
      },
    ],
    keyTakeaways: ["Có 받침 trừ ㄹ + 으로; không 받침 hoặc ㄹ + 로.", "Có thể dùng 걸어서 để nói đi bộ"],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-09-001", "GL-15-001", "GL-15-003"],
    relatedVocabulary: ["버스", "지하철", "자동차", "비행기"],
    practiceRefs: {
      lesson: 15,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 15; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + (으)로 (수단)"],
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
    id: "GL-15-003",
    lesson: 15,
    order: 3,
    level: "beginner-1",
    title: "Mục đích di chuyển",
    koreanTitle: "V + -(으)러 가다/오다",
    formula: "V + -(으)러 가다/오다",
    category: "construction",
    tags: ["Mục đích di chuyển", "construction"],
    summary: "Chủ thể thực hiện mục đích và di chuyển thường là cùng một người.",
    description: [
      "Không 받침 hoặc ㄹ + 러; có 받침 khác ㄹ + 으러; theo sau bằng động từ di chuyển.",
      "Chủ thể thực hiện mục đích và di chuyển thường là cùng một người.",
      "Thì và đuôi câu đặt ở động từ di chuyển.",
      "Không dùng với tính từ thông thường hoặc vế sau không thể hiện di chuyển.",
    ],
    applicableTo: ["Động từ"],
    usages: [
      {
        id: "main",
        title: "Mục đích di chuyển",
        description: "Chủ thể thực hiện mục đích và di chuyển thường là cùng một người.",
        examples: [
          {
            id: "EX-01",
            korean: "책을 사러 서점에 갑니다.",
            vietnamese: "Tôi đến hiệu sách để mua sách.",
          },
          {
            id: "EX-02",
            korean: "친구를 만나러 왔어요.",
            vietnamese: "Tôi đến để gặp bạn.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Không 받침 hoặc ㄹ + 러; có 받침 khác ㄹ + 으러; theo sau bằng động từ di chuyển.",
        formula: "V + -(으)러 가다/오다",
        explanation: "Không 받침 hoặc ㄹ + 러; có 받침 khác ㄹ + 으러; theo sau bằng động từ di chuyển.",
        examples: [
          {
            base: "사다",
            result: "사러 가다",
          },
          {
            base: "먹다",
            result: "먹으러 가다",
          },
          {
            base: "놀다",
            result: "놀러 가다",
          },
          {
            base: "듣다",
            result: "들으러 가다",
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
        ["사다", "사러 가다"],
        ["먹다", "먹으러 가다"],
        ["놀다", "놀러 가다"],
        ["듣다", "들으러 가다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "책을 사러 서점에 갑니다.",
        vietnamese: "Tôi đến hiệu sách để mua sách.",
      },
      {
        id: "EX-02",
        korean: "친구를 만나러 왔어요.",
        vietnamese: "Tôi đến để gặp bạn.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V + -(으)려고 하다",
        title: "Phân biệt với V + -(으)려고 하다",
        difference: "Dự định, không bắt buộc di chuyển.",
        grammarId: "GL-12-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Chủ thể thực hiện mục đích và di chuyển thường là cùng một người.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Thì và đuôi câu đặt ở động từ di chuyển.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không dùng với tính từ thông thường hoặc vế sau không thể hiện di chuyển.",
      },
    ],
    commonMistakes: [
      {
        wrong: "먹러 갑니다.",
        correct: "먹으러 갑니다.",
        reason: "Có 받침.",
        errorType: "construction",
      },
    ],
    keyTakeaways: [
      "Không 받침 hoặc ㄹ + 러; có 받침 khác ㄹ + 으러; theo sau bằng động từ di chuyển.",
      "Chủ thể thực hiện mục đích và di chuyển thường là cùng một người.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-12-003", "GL-15-001", "GL-15-002"],
    relatedVocabulary: ["사다", "먹다", "놀다", "듣다"],
    practiceRefs: {
      lesson: 15,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 15; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V + -(으)러 가다/오다"],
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
      {
        id: "SRC-DIRECT",
        organization: "국립국어원",
        resource: "Mục tham chiếu trực tiếp",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=80303",
        scope: "Mục đích di chuyển",
        verification: "selected-claim-checked",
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
