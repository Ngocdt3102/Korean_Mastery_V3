// Bài 06 – 주말 / Cuối tuần
const GRAMMAR_LESSON_06 = [
  {
    id: "GL-06-001",
    lesson: 6,
    order: 1,
    level: "beginner-1",
    title: "Thì quá khứ",
    koreanTitle: "V/A + -았/었-",
    formula: "V/A + -았/었-",
    category: "tense",
    tags: ["Thì quá khứ", "tense"],
    summary: "Có thể gặp 보았어요/봤어요.",
    description: [
      "Thân có nguyên âm cuối ㅏ/ㅗ + 았, còn lại + 었; 하다→했; sau đó thêm đuôi câu.",
      "Có thể gặp 보았어요/봤어요.",
      "Danh từ: 학생이었습니다, 의사였습니다.",
      "Không tự động thêm 에 sau 어제.",
      "Thì quá khứ cũng dùng cho trạng thái đã xảy ra.",
    ],
    applicableTo: ["Động từ", "Tính từ"],
    usages: [
      {
        id: "main",
        title: "Thì quá khứ",
        description: "Có thể gặp 보았어요/봤어요.",
        examples: [
          {
            id: "EX-01",
            korean: "어제 친구를 만났습니다.",
            vietnamese: "Hôm qua tôi gặp bạn.",
          },
          {
            id: "EX-02",
            korean: "지난주에 도서관에 갔어요.",
            vietnamese: "Tuần trước tôi đến thư viện.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Thân có nguyên âm cuối ㅏ/ㅗ + 았, còn lại + 었; 하다→했; sau đó thêm đuôi câu.",
        formula: "V/A + -았/었-",
        explanation: "Thân có nguyên âm cuối ㅏ/ㅗ + 았, còn lại + 었; 하다→했; sau đó thêm đuôi câu.",
        examples: [
          {
            base: "가다",
            result: "갔습니다",
          },
          {
            base: "먹다",
            result: "먹었습니다",
          },
          {
            base: "보다",
            result: "봤어요",
          },
          {
            base: "하다",
            result: "했어요",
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
        ["가다", "갔습니다"],
        ["먹다", "먹었습니다"],
        ["보다", "봤어요"],
        ["하다", "했어요"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "어제 친구를 만났습니다.",
        vietnamese: "Hôm qua tôi gặp bạn.",
      },
      {
        id: "EX-02",
        korean: "지난주에 도서관에 갔어요.",
        vietnamese: "Tuần trước tôi đến thư viện.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -아/어요",
        title: "Phân biệt với V/A + -아/어요",
        difference: "Đuôi hiện tại/lịch sự thân thiện.",
        grammarId: "GL-05-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể gặp 보았어요/봤어요.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Danh từ: 학생이었습니다, 의사였습니다.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không tự động thêm 에 sau 어제.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Thì quá khứ cũng dùng cho trạng thái đã xảy ra.",
      },
    ],
    commonMistakes: [
      {
        wrong: "어제 학교에 가았어요.",
        correct: "어제 학교에 갔어요.",
        reason: "Rút gọn 가+았.",
        errorType: "tense",
      },
    ],
    keyTakeaways: [
      "Thân có nguyên âm cuối ㅏ/ㅗ + 았, còn lại + 었; 하다→했; sau đó thêm đuôi câu.",
      "Có thể gặp 보았어요/봤어요.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-05-003", "GL-06-002", "GL-06-003"],
    relatedVocabulary: ["가다", "먹다", "보다", "하다"],
    practiceRefs: {
      lesson: 6,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 6; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V/A + -았/었-"],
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
    id: "GL-06-002",
    lesson: 6,
    order: 2,
    level: "beginner-1",
    title: "Và / cùng với",
    koreanTitle: "N + 하고",
    formula: "N + 하고",
    category: "particle",
    tags: ["Và / cùng với", "particle"],
    summary: "Không nhầm 하고 trợ từ với 하다 + 고.",
    description: [
      "Danh từ + 하고, không đổi theo 받침.",
      "Không nhầm 하고 trợ từ với 하다 + 고.",
      "와/과, (이)랑 có thể tương đương tùy văn cảnh.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Và / cùng với",
        description: "Không nhầm 하고 trợ từ với 하다 + 고.",
        examples: [
          {
            id: "EX-01",
            korean: "친구하고 영화를 봤습니다.",
            vietnamese: "Tôi xem phim cùng bạn.",
          },
          {
            id: "EX-02",
            korean: "사과하고 바나나를 샀어요.",
            vietnamese: "Tôi mua táo và chuối.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Danh từ + 하고, không đổi theo 받침.",
        formula: "N + 하고",
        explanation: "Danh từ + 하고, không đổi theo 받침.",
        examples: [
          {
            base: "책",
            result: "책하고",
          },
          {
            base: "친구",
            result: "친구하고",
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
        ["책", "책하고"],
        ["친구", "친구하고"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "친구하고 영화를 봤습니다.",
        vietnamese: "Tôi xem phim cùng bạn.",
      },
      {
        id: "EX-02",
        korean: "사과하고 바나나를 샀어요.",
        vietnamese: "Tôi mua táo và chuối.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 와/과",
        title: "Phân biệt với N + 와/과",
        difference: "Biến đổi theo 받침.",
        grammarId: "GL-04-002",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Không nhầm 하고 trợ từ với 하다 + 고.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "와/과, (이)랑 có thể tương đương tùy văn cảnh.",
      },
    ],
    commonMistakes: [
      {
        wrong: "친구 하고",
        correct: "친구하고",
        reason: "Trợ từ viết liền.",
        errorType: "particle",
      },
    ],
    keyTakeaways: ["Danh từ + 하고, không đổi theo 받침.", "Không nhầm 하고 trợ từ với 하다 + 고."],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-04-002", "GL-06-001", "GL-06-003"],
    relatedVocabulary: ["책", "친구"],
    practiceRefs: {
      lesson: 6,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 6; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 하고"],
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
    id: "GL-06-003",
    lesson: 6,
    order: 3,
    level: "beginner-1",
    title: "Rủ cùng làm",
    koreanTitle: "V + -(으)ㅂ시다",
    formula: "V + -(으)ㅂ시다",
    category: "ending",
    tags: ["Rủ cùng làm", "ending"],
    summary: "Dùng với hành động mà người nói đề nghị cùng thực hiện.",
    description: [
      "Không 받침 + ㅂ시다; có 받침 trừ ㄹ + 읍시다; bỏ ㄹ trước ㅂ.",
      "Dùng với hành động mà người nói đề nghị cùng thực hiện.",
      "Có thể thiếu tế nhị khi rủ cấp trên, nên cân nhắc 같이 ... 할까요?",
      "Không dùng cho tính từ trạng thái thông thường.",
    ],
    applicableTo: ["Động từ"],
    usages: [
      {
        id: "main",
        title: "Rủ cùng làm",
        description: "Dùng với hành động mà người nói đề nghị cùng thực hiện.",
        examples: [
          {
            id: "EX-01",
            korean: "같이 공부합시다.",
            vietnamese: "Chúng ta cùng học nhé.",
          },
          {
            id: "EX-02",
            korean: "점심을 먹읍시다.",
            vietnamese: "Cùng ăn trưa nào.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Không 받침 + ㅂ시다; có 받침 trừ ㄹ + 읍시다; bỏ ㄹ trước ㅂ.",
        formula: "V + -(으)ㅂ시다",
        explanation: "Không 받침 + ㅂ시다; có 받침 trừ ㄹ + 읍시다; bỏ ㄹ trước ㅂ.",
        examples: [
          {
            base: "가다",
            result: "갑시다",
          },
          {
            base: "먹다",
            result: "먹읍시다",
          },
          {
            base: "만들다",
            result: "만듭시다",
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
        ["가다", "갑시다"],
        ["먹다", "먹읍시다"],
        ["만들다", "만듭시다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "같이 공부합시다.",
        vietnamese: "Chúng ta cùng học nhé.",
      },
      {
        id: "EX-02",
        korean: "점심을 먹읍시다.",
        vietnamese: "Cùng ăn trưa nào.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V + -(으)ㄹ까요?",
        title: "Phân biệt với V + -(으)ㄹ까요?",
        difference: "Hỏi ý kiến/rủ rê mềm hơn.",
        grammarId: "GL-13-002",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Dùng với hành động mà người nói đề nghị cùng thực hiện.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Có thể thiếu tế nhị khi rủ cấp trên, nên cân nhắc 같이 ... 할까요?",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không dùng cho tính từ trạng thái thông thường.",
      },
    ],
    commonMistakes: [
      {
        wrong: "가읍시다",
        correct: "갑시다",
        reason: "Không 받침.",
        errorType: "ending",
      },
    ],
    keyTakeaways: [
      "Không 받침 + ㅂ시다; có 받침 trừ ㄹ + 읍시다; bỏ ㄹ trước ㅂ.",
      "Dùng với hành động mà người nói đề nghị cùng thực hiện.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-13-002", "GL-06-001", "GL-06-002"],
    relatedVocabulary: ["가다", "먹다", "만들다"],
    practiceRefs: {
      lesson: 6,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 6; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V + -(으)ㅂ시다"],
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
