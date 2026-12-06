// Bài 07 – 물건 사기 / Mua sắm
const GRAMMAR_LESSON_07 = [
  {
    id: "GL-07-001",
    lesson: 7,
    order: 1,
    level: "beginner-1",
    title: "Giản lược ㅡ",
    koreanTitle: "ㅡ 탈락",
    formula: "ㅡ 탈락",
    category: "conjugation",
    tags: ["Giản lược ㅡ", "conjugation"],
    summary: "Không bỏ ㅡ trước đuôi không có 아/어: 씁니다, 바쁩니다.",
    description: [
      "Khi thân kết thúc nguyên âm ㅡ gặp 아/어, bỏ ㅡ; xét nguyên âm âm tiết trước (ㅏ/ㅗ→아, khác→어; nếu không có→어).",
      "Không bỏ ㅡ trước đuôi không có 아/어: 씁니다, 바쁩니다.",
      "르 bất quy tắc có cơ chế riêng: 모르다→몰라요.",
      "Quy tắc cũng áp dụng với 았/었: 바빴어요.",
    ],
    applicableTo: ["Thân động từ / tính từ phù hợp"],
    usages: [
      {
        id: "main",
        title: "Giản lược ㅡ",
        description: "Không bỏ ㅡ trước đuôi không có 아/어: 씁니다, 바쁩니다.",
        examples: [
          {
            id: "EX-01",
            korean: "오늘은 바빠요.",
            vietnamese: "Hôm nay tôi bận.",
          },
          {
            id: "EX-02",
            korean: "배가 아파요.",
            vietnamese: "Tôi đau bụng.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Khi thân kết thúc nguyên âm ㅡ gặp 아/어, bỏ ㅡ; xét nguyên âm âm tiết trước (ㅏ/ㅗ→아, khác→어; nếu không có→어).",
        formula: "ㅡ 탈락",
        explanation: "Khi thân kết thúc nguyên âm ㅡ gặp 아/어, bỏ ㅡ; xét nguyên âm âm tiết trước (ㅏ/ㅗ→아, khác→어; nếu không có→어).",
        examples: [
          {
            base: "쓰다",
            result: "써요",
          },
          {
            base: "크다",
            result: "커요",
          },
          {
            base: "바쁘다",
            result: "바빠요",
          },
          {
            base: "예쁘다",
            result: "예뻐요",
          },
          {
            base: "아프다",
            result: "아파요",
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
        ["쓰다", "써요"],
        ["크다", "커요"],
        ["바쁘다", "바빠요"],
        ["예쁘다", "예뻐요"],
        ["아프다", "아파요"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "오늘은 바빠요.",
        vietnamese: "Hôm nay tôi bận.",
      },
      {
        id: "EX-02",
        korean: "배가 아파요.",
        vietnamese: "Tôi đau bụng.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -아/어요",
        title: "Phân biệt với V/A + -아/어요",
        difference: "Môi trường biến đổi.",
        grammarId: "GL-05-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Không bỏ ㅡ trước đuôi không có 아/어: 씁니다, 바쁩니다.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "르 bất quy tắc có cơ chế riêng: 모르다→몰라요.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Quy tắc cũng áp dụng với 았/었: 바빴어요.",
      },
    ],
    commonMistakes: [
      {
        wrong: "바쁘어요",
        correct: "바빠요",
        reason: "Bỏ ㅡ và chọn 아.",
        errorType: "conjugation",
      },
    ],
    keyTakeaways: [
      "Khi thân kết thúc nguyên âm ㅡ gặp 아/어, bỏ ㅡ; xét nguyên âm âm tiết trước (ㅏ/ㅗ→아, khác→어; nếu không có→어).",
      "Không bỏ ㅡ trước đuôi không có 아/어: 씁니다, 바쁩니다.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-05-003", "GL-07-002", "GL-07-003"],
    relatedVocabulary: ["쓰다", "크다", "바쁘다", "예쁘다", "아프다"],
    practiceRefs: {
      lesson: 7,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 7; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["ㅡ 탈락"],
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
        url: "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=73&pageIndex=1&qna_seq=332191",
        scope: "Giản lược ㄹ và ㅡ",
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
  {
    id: "GL-07-002",
    lesson: 7,
    order: 2,
    level: "beginner-1",
    title: "Đối chiếu",
    koreanTitle: "N + 은/는 (대조)",
    formula: "N + 은/는 (대조)",
    category: "particle",
    tags: ["Đối chiếu", "particle"],
    summary: "Có thể đối chiếu thời gian hoặc địa điểm: 오늘은, 학교에서는.",
    description: [
      "Có 받침 + 은, không có 받침 + 는; dùng để đặt đối tượng vào quan hệ đối chiếu.",
      "Có thể đối chiếu thời gian hoặc địa điểm: 오늘은, 학교에서는.",
      "Không cần cả hai vế xuất hiện nếu đối tượng đối chiếu được ngầm hiểu.",
      "Bỏ trợ từ có thể làm mất hàm ý.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Đối chiếu",
        description: "Có thể đối chiếu thời gian hoặc địa điểm: 오늘은, 학교에서는.",
        examples: [
          {
            id: "EX-01",
            korean: "사과는 좋아합니다. 바나나는 안 좋아합니다.",
            vietnamese: "Tôi thích táo, còn chuối thì không.",
          },
          {
            id: "EX-02",
            korean: "이 가방은 비싸요. 저 가방은 싸요.",
            vietnamese: "Túi này đắt, túi kia rẻ.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Có 받침 + 은, không có 받침 + 는; dùng để đặt đối tượng vào quan hệ đối chiếu.",
        formula: "N + 은/는 (대조)",
        explanation: "Có 받침 + 은, không có 받침 + 는; dùng để đặt đối tượng vào quan hệ đối chiếu.",
        examples: [
          {
            base: "사과",
            result: "사과는",
          },
          {
            base: "책",
            result: "책은",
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
        ["사과", "사과는"],
        ["책", "책은"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "사과는 좋아합니다. 바나나는 안 좋아합니다.",
        vietnamese: "Tôi thích táo, còn chuối thì không.",
      },
      {
        id: "EX-02",
        korean: "이 가방은 비싸요. 저 가방은 싸요.",
        vietnamese: "Túi này đắt, túi kia rẻ.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 은/는",
        title: "Phân biệt với N + 은/는",
        difference: "Chức năng chủ đề ở bài 1.",
        grammarId: "GL-01-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể đối chiếu thời gian hoặc địa điểm: 오늘은, 학교에서는.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Không cần cả hai vế xuất hiện nếu đối tượng đối chiếu được ngầm hiểu.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Bỏ trợ từ có thể làm mất hàm ý.",
      },
    ],
    commonMistakes: [
      {
        wrong: "사과은",
        correct: "사과는",
        reason: "Không 받침.",
        errorType: "particle",
      },
    ],
    keyTakeaways: [
      "Có 받침 + 은, không có 받침 + 는; dùng để đặt đối tượng vào quan hệ đối chiếu.",
      "Có thể đối chiếu thời gian hoặc địa điểm: 오늘은, 학교에서는.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-01-003", "GL-07-001", "GL-07-003"],
    relatedVocabulary: ["사과", "책"],
    practiceRefs: {
      lesson: 7,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 7; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 은/는 (대조)"],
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
    id: "GL-07-003",
    lesson: 7,
    order: 3,
    level: "beginner-1",
    title: "Mong muốn",
    koreanTitle: "V + -고 싶다",
    formula: "V + -고 싶다",
    category: "construction",
    tags: ["Mong muốn", "construction"],
    summary: "Trần thuật thông thường diễn tả mong muốn người nói",
    description: [
      "Thân động từ + 고 싶다; chia 싶다 theo đuôi câu.",
      "Trần thuật thông thường diễn tả mong muốn người nói",
      " hỏi mong muốn người nghe.",
      "Nói về người thứ ba thường dùng -고 싶어 하다.",
      "Phủ định mong muốn: -고 싶지 않다.",
    ],
    applicableTo: ["Động từ"],
    usages: [
      {
        id: "main",
        title: "Mong muốn",
        description: "Trần thuật thông thường diễn tả mong muốn người nói",
        examples: [
          {
            id: "EX-01",
            korean: "한국에 가고 싶습니다.",
            vietnamese: "Tôi muốn đến Hàn Quốc.",
          },
          {
            id: "EX-02",
            korean: "무엇을 먹고 싶어요?",
            vietnamese: "Bạn muốn ăn gì?",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Thân động từ + 고 싶다; chia 싶다 theo đuôi câu.",
        formula: "V + -고 싶다",
        explanation: "Thân động từ + 고 싶다; chia 싶다 theo đuôi câu.",
        examples: [
          {
            base: "가다",
            result: "가고 싶습니다",
          },
          {
            base: "먹다",
            result: "먹고 싶어요",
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
        ["가다", "가고 싶습니다"],
        ["먹다", "먹고 싶어요"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "한국에 가고 싶습니다.",
        vietnamese: "Tôi muốn đến Hàn Quốc.",
      },
      {
        id: "EX-02",
        korean: "무엇을 먹고 싶어요?",
        vietnamese: "Bạn muốn ăn gì?",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V + -(으)ㄹ래요",
        title: "Phân biệt với V + -(으)ㄹ래요",
        difference: "Ý muốn/lựa chọn trong giao tiếp.",
        grammarId: "GL-09-002",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Trần thuật thông thường diễn tả mong muốn người nói",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " hỏi mong muốn người nghe.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Nói về người thứ ba thường dùng -고 싶어 하다.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Phủ định mong muốn: -고 싶지 않다.",
      },
    ],
    commonMistakes: [
      {
        wrong: "가고 싶어요습니다",
        correct: "가고 싶습니다",
        reason: "Chỉ dùng một đuôi kết thúc.",
        errorType: "construction",
      },
    ],
    keyTakeaways: [
      "Thân động từ + 고 싶다; chia 싶다 theo đuôi câu.",
      "Trần thuật thông thường diễn tả mong muốn người nói",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-09-002", "GL-07-001", "GL-07-002"],
    relatedVocabulary: ["가다", "먹다"],
    practiceRefs: {
      lesson: 7,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 7; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V + -고 싶다"],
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
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar/view.do?id=790&mode=view",
        scope: "Mong muốn và ngôi của chủ thể",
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
