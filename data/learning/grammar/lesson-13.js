// Bài 13 – 생일 / Sinh nhật
const GRAMMAR_LESSON_13 = [
  {
    id: "GL-13-001",
    lesson: 13,
    order: 1,
    level: "beginner-1",
    title: "Nguyên nhân và trình tự",
    koreanTitle: "V/A + -아/어서",
    formula: "V/A + -아/어서",
    category: "ending",
    tags: ["Nguyên nhân và trình tự", "ending"],
    summary: "Trong mẫu nguyên nhân sơ cấp thường không nối trực tiếp mệnh lệnh/rủ rê",
    description: [
      "Thân nguyên âm cuối ㅏ/ㅗ + 아서, còn lại + 어서; 하다→해서; danh từ +(이)라서.",
      "Trong mẫu nguyên nhân sơ cấp thường không nối trực tiếp mệnh lệnh/rủ rê",
      " dùng -(으)니까 khi phù hợp.",
      "Với nghĩa trình tự có thể đi cùng mệnh lệnh: 가서 보세요.",
      "Thì thường thể hiện ở vế cuối trong mẫu cơ bản",
      " không tuyên bố mọi dạng 았/었어서 đều sai tuyệt đối.",
      "Cảm ơn/xin lỗi có thể dùng 늦어서 죄송합니다.",
    ],
    applicableTo: ["Động từ", "Tính từ"],
    usages: [
      {
        id: "main",
        title: "Nguyên nhân và trình tự",
        description: "Trong mẫu nguyên nhân sơ cấp thường không nối trực tiếp mệnh lệnh/rủ rê",
        examples: [
          {
            id: "EX-01",
            korean: "비가 와서 집에 있습니다.",
            vietnamese: "Vì mưa nên tôi ở nhà.",
          },
          {
            id: "EX-02",
            korean: "학교에 가서 공부합니다.",
            vietnamese: "Tôi đến trường rồi học.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Thân nguyên âm cuối ㅏ/ㅗ + 아서, còn lại + 어서; 하다→해서; danh từ +(이)라서.",
        formula: "V/A + -아/어서",
        explanation: "Thân nguyên âm cuối ㅏ/ㅗ + 아서, còn lại + 어서; 하다→해서; danh từ +(이)라서.",
        examples: [
          {
            base: "가다",
            result: "가서",
          },
          {
            base: "먹다",
            result: "먹어서",
          },
          {
            base: "바쁘다",
            result: "바빠서",
          },
          {
            base: "하다",
            result: "해서",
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
        ["가다", "가서"],
        ["먹다", "먹어서"],
        ["바쁘다", "바빠서"],
        ["하다", "해서"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "비가 와서 집에 있습니다.",
        vietnamese: "Vì mưa nên tôi ở nhà.",
      },
      {
        id: "EX-02",
        korean: "학교에 가서 공부합니다.",
        vietnamese: "Tôi đến trường rồi học.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -고",
        title: "Phân biệt với V/A + -고",
        difference: "Trình tự/liệt kê, không nhấn nguyên nhân.",
        grammarId: "GL-11-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Trong mẫu nguyên nhân sơ cấp thường không nối trực tiếp mệnh lệnh/rủ rê",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " dùng -(으)니까 khi phù hợp.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Với nghĩa trình tự có thể đi cùng mệnh lệnh: 가서 보세요.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Thì thường thể hiện ở vế cuối trong mẫu cơ bản",
      },
      {
        type: "important",
        title: "Lưu ý 5",
        content: " không tuyên bố mọi dạng 았/었어서 đều sai tuyệt đối.",
      },
      {
        type: "important",
        title: "Lưu ý 6",
        content: "Cảm ơn/xin lỗi có thể dùng 늦어서 죄송합니다.",
      },
    ],
    commonMistakes: [
      {
        wrong: "바쁘어서",
        correct: "바빠서",
        reason: "Giản lược ㅡ.",
        errorType: "ending",
      },
    ],
    keyTakeaways: [
      "Thân nguyên âm cuối ㅏ/ㅗ + 아서, còn lại + 어서; 하다→해서; danh từ +(이)라서.",
      "Trong mẫu nguyên nhân sơ cấp thường không nối trực tiếp mệnh lệnh/rủ rê",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-11-001", "GL-13-002", "GL-13-003"],
    relatedVocabulary: ["가다", "먹다", "바쁘다", "하다"],
    practiceRefs: {
      lesson: 13,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 13; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V/A + -아/어서"],
        scope: "Tra cứu quy tắc và ngữ nghĩa; chưa đối chiếu riêng toàn bộ mục",
        verification: "reference-index",
      },
      {
        id: "SRC-DIRECT",
        organization: "국립국어원",
        resource: "Mục tham chiếu trực tiếp",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=80215",
        scope: "Nghĩa nguyên nhân và trình tự",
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
    id: "GL-13-002",
    lesson: 13,
    order: 2,
    level: "beginner-1",
    title: "Rủ rê/hỏi ý kiến",
    koreanTitle: "V + -(으)ㄹ까요?",
    formula: "V + -(으)ㄹ까요?",
    category: "ending",
    tags: ["Rủ rê/hỏi ý kiến", "ending"],
    summary: "Ngôi một/cùng nhau thường hỏi ý kiến, đề nghị giúp.",
    description: [
      "Không 받침 + ㄹ까요; có 받침 trừ ㄹ + 을까요; ㄹ giữ nguyên + 까요.",
      "Ngôi một/cùng nhau thường hỏi ý kiến, đề nghị giúp.",
      "V/A cũng có thể hỏi phỏng đoán: 내일 추울까요?",
      "Không đồng nhất với câu mệnh lệnh.",
    ],
    applicableTo: ["Động từ"],
    usages: [
      {
        id: "main",
        title: "Rủ rê/hỏi ý kiến",
        description: "Ngôi một/cùng nhau thường hỏi ý kiến, đề nghị giúp.",
        examples: [
          {
            id: "EX-01",
            korean: "같이 점심을 먹을까요?",
            vietnamese: "Cùng ăn trưa nhé?",
          },
          {
            id: "EX-02",
            korean: "제가 도와드릴까요?",
            vietnamese: "Tôi giúp bạn nhé?",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Không 받침 + ㄹ까요; có 받침 trừ ㄹ + 을까요; ㄹ giữ nguyên + 까요.",
        formula: "V + -(으)ㄹ까요?",
        explanation: "Không 받침 + ㄹ까요; có 받침 trừ ㄹ + 을까요; ㄹ giữ nguyên + 까요.",
        examples: [
          {
            base: "가다",
            result: "갈까요?",
          },
          {
            base: "먹다",
            result: "먹을까요?",
          },
          {
            base: "만들다",
            result: "만들까요?",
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
        ["가다", "갈까요?"],
        ["먹다", "먹을까요?"],
        ["만들다", "만들까요?"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "같이 점심을 먹을까요?",
        vietnamese: "Cùng ăn trưa nhé?",
      },
      {
        id: "EX-02",
        korean: "제가 도와드릴까요?",
        vietnamese: "Tôi giúp bạn nhé?",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V + -(으)ㅂ시다",
        title: "Phân biệt với V + -(으)ㅂ시다",
        difference: "Rủ trực tiếp.",
        grammarId: "GL-06-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Ngôi một/cùng nhau thường hỏi ý kiến, đề nghị giúp.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "V/A cũng có thể hỏi phỏng đoán: 내일 추울까요?",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không đồng nhất với câu mệnh lệnh.",
      },
    ],
    commonMistakes: [
      {
        wrong: "먹ㄹ까요",
        correct: "먹을까요",
        reason: "Có 받침.",
        errorType: "ending",
      },
    ],
    keyTakeaways: [
      "Không 받침 + ㄹ까요; có 받침 trừ ㄹ + 을까요; ㄹ giữ nguyên + 까요.",
      "Ngôi một/cùng nhau thường hỏi ý kiến, đề nghị giúp.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-06-003", "GL-13-001", "GL-13-003"],
    relatedVocabulary: ["가다", "먹다", "만들다"],
    practiceRefs: {
      lesson: 13,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 13; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V + -(으)ㄹ까요?"],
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
    id: "GL-13-003",
    lesson: 13,
    order: 3,
    level: "beginner-1",
    title: "Không thể làm",
    koreanTitle: "못 + V",
    formula: "못 + V",
    category: "adverb",
    tags: ["Không thể làm", "adverb"],
    summary: "Chỉ thiếu khả năng hoặc bị cản trở, khác 안 là phủ định thông thường.",
    description: [
      "못 đứng trước động từ; với nhiều danh từ + 하다 đặt trước 하다.",
      "Chỉ thiếu khả năng hoặc bị cản trở, khác 안 là phủ định thông thường.",
      "못하다 viết liền có nghĩa riêng như làm không giỏi",
      " xét ngữ cảnh.",
      "Dạng dài -지 못하다.",
    ],
    applicableTo: ["Động từ"],
    usages: [
      {
        id: "main",
        title: "Không thể làm",
        description: "Chỉ thiếu khả năng hoặc bị cản trở, khác 안 là phủ định thông thường.",
        examples: [
          {
            id: "EX-01",
            korean: "오늘은 학교에 못 갑니다.",
            vietnamese: "Hôm nay tôi không thể đến trường.",
          },
          {
            id: "EX-02",
            korean: "저는 수영을 못 해요.",
            vietnamese: "Tôi không biết bơi.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "못 đứng trước động từ; với nhiều danh từ + 하다 đặt trước 하다.",
        formula: "못 + V",
        explanation: "못 đứng trước động từ; với nhiều danh từ + 하다 đặt trước 하다.",
        examples: [
          {
            base: "가다",
            result: "못 가다",
          },
          {
            base: "먹다",
            result: "못 먹다",
          },
          {
            base: "수영하다",
            result: "수영을 못 하다",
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
        ["가다", "못 가다"],
        ["먹다", "못 먹다"],
        ["수영하다", "수영을 못 하다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "오늘은 학교에 못 갑니다.",
        vietnamese: "Hôm nay tôi không thể đến trường.",
      },
      {
        id: "EX-02",
        korean: "저는 수영을 못 해요.",
        vietnamese: "Tôi không biết bơi.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V + -(으)ㄹ 수 없다",
        title: "Phân biệt với V + -(으)ㄹ 수 없다",
        difference: "Không có khả năng/điều kiện.",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Chỉ thiếu khả năng hoặc bị cản trở, khác 안 là phủ định thông thường.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "못하다 viết liền có nghĩa riêng như làm không giỏi",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: " xét ngữ cảnh.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Dạng dài -지 못하다.",
      },
    ],
    commonMistakes: [
      {
        wrong: "못갑니다",
        correct: "못 갑니다",
        reason: "Phó từ viết cách.",
        errorType: "adverb",
      },
    ],
    keyTakeaways: [
      "못 đứng trước động từ; với nhiều danh từ + 하다 đặt trước 하다.",
      "Chỉ thiếu khả năng hoặc bị cản trở, khác 안 là phủ định thông thường.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-13-001", "GL-13-002"],
    relatedVocabulary: ["가다", "먹다", "수영하다"],
    practiceRefs: {
      lesson: 13,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 13; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["못 + V"],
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
