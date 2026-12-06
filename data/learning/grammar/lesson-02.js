// Bài 02 – 학교 / Trường học
const GRAMMAR_LESSON_02 = [
  {
    id: "GL-02-001",
    lesson: 2,
    order: 1,
    level: "beginner-1",
    title: "Đại từ chỉ nơi chốn",
    koreanTitle: "여기 / 거기 / 저기",
    formula: "여기 / 거기 / 저기",
    category: "demonstrative",
    tags: ["Đại từ chỉ nơi chốn", "demonstrative"],
    summary: "Có thể kết hợp 에/에서/가: 여기에, 여기에서, 여기가.",
    description: [
      "여기 gần người nói, 거기 gần người nghe hoặc nơi đã nhắc, 저기 xa cả hai.",
      "Có thể kết hợp 에/에서/가: 여기에, 여기에서, 여기가.",
      "거기 cũng có thể chỉ nơi đã nói đến.",
    ],
    applicableTo: ["Đại từ chỉ định"],
    usages: [
      {
        id: "main",
        title: "Đại từ chỉ nơi chốn",
        description: "Có thể kết hợp 에/에서/가: 여기에, 여기에서, 여기가.",
        examples: [
          {
            id: "EX-01",
            korean: "여기가 학교입니다.",
            vietnamese: "Đây là trường học.",
          },
          {
            id: "EX-02",
            korean: "저기에 은행이 있습니다.",
            vietnamese: "Đằng kia có ngân hàng.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "여기 gần người nói, 거기 gần người nghe hoặc nơi đã nhắc, 저기 xa cả hai.",
        formula: "여기 / 거기 / 저기",
        explanation: "여기 gần người nói, 거기 gần người nghe hoặc nơi đã nhắc, 저기 xa cả hai.",
        examples: [
          {
            base: "여기",
            result: "ở đây",
          },
          {
            base: "거기",
            result: "ở đó",
          },
          {
            base: "저기",
            result: "ở đằng kia",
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
        ["여기", "ở đây"],
        ["거기", "ở đó"],
        ["저기", "ở đằng kia"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "여기가 학교입니다.",
        vietnamese: "Đây là trường học.",
      },
      {
        id: "EX-02",
        korean: "저기에 은행이 있습니다.",
        vietnamese: "Đằng kia có ngân hàng.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "이것 / 그것 / 저것",
        title: "Phân biệt với 이것 / 그것 / 저것",
        difference: "Chỉ đồ vật, không phải nơi chốn.",
        grammarId: "GL-02-002",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể kết hợp 에/에서/가: 여기에, 여기에서, 여기가.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "거기 cũng có thể chỉ nơi đã nói đến.",
      },
    ],
    commonMistakes: [
      {
        wrong: "여기 책",
        correct: "이 책",
        reason: "여기 chỉ nơi chốn, 이 bổ nghĩa danh từ.",
        errorType: "demonstrative",
      },
    ],
    keyTakeaways: [
      "여기 gần người nói, 거기 gần người nghe hoặc nơi đã nhắc, 저기 xa cả hai.",
      "Có thể kết hợp 에/에서/가: 여기에, 여기에서, 여기가.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-02-002", "GL-02-003", "GL-02-004", "GL-02-005"],
    relatedVocabulary: ["여기", "거기", "저기"],
    practiceRefs: {
      lesson: 2,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 2; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["여기 / 거기 / 저기"],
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
    id: "GL-02-002",
    lesson: 2,
    order: 2,
    level: "beginner-1",
    title: "Đại từ chỉ vật",
    koreanTitle: "이것 / 그것 / 저것",
    formula: "이것 / 그것 / 저것",
    category: "demonstrative",
    tags: ["Đại từ chỉ vật", "demonstrative"],
    summary: "Dạng hội thoại 이거, 그거, 저거.",
    description: [
      "이것 gần người nói, 그것 gần người nghe hoặc đã nhắc, 저것 xa cả hai.",
      "Dạng hội thoại 이거, 그거, 저거.",
      "이것이→이게, 이것은→이건, 이것을→이걸.",
      "Không dùng như định từ đứng trước danh từ.",
    ],
    applicableTo: ["Đại từ chỉ định"],
    usages: [
      {
        id: "main",
        title: "Đại từ chỉ vật",
        description: "Dạng hội thoại 이거, 그거, 저거.",
        examples: [
          {
            id: "EX-01",
            korean: "이것은 책입니다.",
            vietnamese: "Đây là sách.",
          },
          {
            id: "EX-02",
            korean: "저것이 무엇입니까?",
            vietnamese: "Cái kia là gì?",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "이것 gần người nói, 그것 gần người nghe hoặc đã nhắc, 저것 xa cả hai.",
        formula: "이것 / 그것 / 저것",
        explanation: "이것 gần người nói, 그것 gần người nghe hoặc đã nhắc, 저것 xa cả hai.",
        examples: [
          {
            base: "이것",
            result: "cái này",
          },
          {
            base: "그것",
            result: "cái đó",
          },
          {
            base: "저것",
            result: "cái kia",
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
        ["이것", "cái này"],
        ["그것", "cái đó"],
        ["저것", "cái kia"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "이것은 책입니다.",
        vietnamese: "Đây là sách.",
      },
      {
        id: "EX-02",
        korean: "저것이 무엇입니까?",
        vietnamese: "Cái kia là gì?",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "여기 / 거기 / 저기",
        title: "Phân biệt với 여기 / 거기 / 저기",
        difference: "Chỉ nơi chốn.",
        grammarId: "GL-02-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Dạng hội thoại 이거, 그거, 저거.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "이것이→이게, 이것은→이건, 이것을→이걸.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không dùng như định từ đứng trước danh từ.",
      },
    ],
    commonMistakes: [
      {
        wrong: "이것 책",
        correct: "이 책",
        reason: "Dùng 이 trước danh từ.",
        errorType: "demonstrative",
      },
    ],
    keyTakeaways: [
      "이것 gần người nói, 그것 gần người nghe hoặc đã nhắc, 저것 xa cả hai.",
      "Dạng hội thoại 이거, 그거, 저거.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-02-001", "GL-02-003", "GL-02-004", "GL-02-005"],
    relatedVocabulary: ["이것", "그것", "저것"],
    practiceRefs: {
      lesson: 2,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 2; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["이것 / 그것 / 저것"],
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
    id: "GL-02-003",
    lesson: 2,
    order: 3,
    level: "beginner-1",
    title: "Trợ từ chủ ngữ",
    koreanTitle: "N + 이/가",
    formula: "N + 이/가",
    category: "particle",
    tags: ["Trợ từ chủ ngữ", "particle"],
    summary: "Có thể đánh dấu chủ thể của trạng thái hoặc sự tồn tại.",
    description: [
      "Có 받침 dùng 이; không có 받침 dùng 가.",
      "Có thể đánh dấu chủ thể của trạng thái hoặc sự tồn tại.",
      "Không đồng nhất với 은/는",
      " có thể dùng để xác định chủ thể.",
      "Trong hội thoại có thể lược nếu rõ, nhưng bài yêu cầu trợ từ phải giữ.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Trợ từ chủ ngữ",
        description: "Có thể đánh dấu chủ thể của trạng thái hoặc sự tồn tại.",
        examples: [
          {
            id: "EX-01",
            korean: "책이 있습니다.",
            vietnamese: "Có sách.",
          },
          {
            id: "EX-02",
            korean: "누가 학생입니까?",
            vietnamese: "Ai là học sinh?",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Có 받침 dùng 이; không có 받침 dùng 가.",
        formula: "N + 이/가",
        explanation: "Có 받침 dùng 이; không có 받침 dùng 가.",
        examples: [
          {
            base: "책",
            result: "책이",
          },
          {
            base: "의자",
            result: "의자가",
          },
          {
            base: "저",
            result: "제가",
          },
          {
            base: "나",
            result: "내가",
          },
          {
            base: "누구",
            result: "누가",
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
        ["책", "책이"],
        ["의자", "의자가"],
        ["저", "제가"],
        ["나", "내가"],
        ["누구", "누가"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "책이 있습니다.",
        vietnamese: "Có sách.",
      },
      {
        id: "EX-02",
        korean: "누가 학생입니까?",
        vietnamese: "Ai là học sinh?",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 은/는",
        title: "Phân biệt với N + 은/는",
        difference: "Chủ đề/đối chiếu.",
        grammarId: "GL-01-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể đánh dấu chủ thể của trạng thái hoặc sự tồn tại.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Không đồng nhất với 은/는",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: " có thể dùng để xác định chủ thể.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Trong hội thoại có thể lược nếu rõ, nhưng bài yêu cầu trợ từ phải giữ.",
      },
    ],
    commonMistakes: [
      {
        wrong: "책가",
        correct: "책이",
        reason: "Có 받침.",
        errorType: "particle",
      },
      {
        wrong: "저가",
        correct: "제가",
        reason: "Dạng đại từ thông thường là 제가.",
        errorType: "particle",
      },
    ],
    keyTakeaways: [
      "Có 받침 dùng 이; không có 받침 dùng 가.",
      "Có thể đánh dấu chủ thể của trạng thái hoặc sự tồn tại.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-01-003", "GL-02-001", "GL-02-002", "GL-02-004", "GL-02-005"],
    relatedVocabulary: ["책", "의자", "저", "나", "누구"],
    practiceRefs: {
      lesson: 2,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 2; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 이/가"],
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
    id: "GL-02-004",
    lesson: 2,
    order: 4,
    level: "beginner-1",
    title: "Chỉ vị trí tồn tại",
    koreanTitle: "N + 에 있습니다",
    formula: "N + 에 있습니다",
    category: "particle",
    tags: ["Chỉ vị trí tồn tại", "particle"],
    summary: "Có thể đảo địa điểm lên đầu câu.",
    description: [
      "Địa điểm + 에, chủ thể + 이/가, 있다 chia 있습니다.",
      "Có thể đảo địa điểm lên đầu câu.",
      "없습니다 là phủ định của 있습니다.",
      "Kính ngữ chỉ sự hiện diện: 계십니다 (bài 10).",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Chỉ vị trí tồn tại",
        description: "Có thể đảo địa điểm lên đầu câu.",
        examples: [
          {
            id: "EX-01",
            korean: "책이 책상 위에 있습니다.",
            vietnamese: "Sách ở trên bàn.",
          },
          {
            id: "EX-02",
            korean: "교실에 학생이 있습니다.",
            vietnamese: "Trong lớp có học sinh.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Địa điểm + 에, chủ thể + 이/가, 있다 chia 있습니다.",
        formula: "N + 에 있습니다",
        explanation: "Địa điểm + 에, chủ thể + 이/가, 있다 chia 있습니다.",
        examples: [
          {
            base: "학교",
            result: "학교에",
          },
          {
            base: "집",
            result: "집에",
          },
          {
            base: "책상 위",
            result: "책상 위에",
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
        ["학교", "학교에"],
        ["집", "집에"],
        ["책상 위", "책상 위에"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "책이 책상 위에 있습니다.",
        vietnamese: "Sách ở trên bàn.",
      },
      {
        id: "EX-02",
        korean: "교실에 학생이 있습니다.",
        vietnamese: "Trong lớp có học sinh.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 에서",
        title: "Phân biệt với N + 에서",
        difference: "Địa điểm diễn ra hành động.",
        grammarId: "GL-03-004",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể đảo địa điểm lên đầu câu.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "없습니다 là phủ định của 있습니다.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Kính ngữ chỉ sự hiện diện: 계십니다 (bài 10).",
      },
    ],
    commonMistakes: [
      {
        wrong: "책이 책상에서 있습니다.",
        correct: "책이 책상에 있습니다.",
        reason: "Vị trí tồn tại dùng 에.",
        errorType: "particle",
      },
    ],
    keyTakeaways: [
      "Địa điểm + 에, chủ thể + 이/가, 있다 chia 있습니다.",
      "Có thể đảo địa điểm lên đầu câu.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-03-004", "GL-02-001", "GL-02-002", "GL-02-003", "GL-02-005"],
    relatedVocabulary: ["학교", "집"],
    practiceRefs: {
      lesson: 2,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 2; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 에 있습니다"],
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
    id: "GL-02-005",
    lesson: 2,
    order: 5,
    level: "beginner-1",
    title: "Phủ định danh tính",
    koreanTitle: "N + 이/가 아닙니다",
    formula: "N + 이/가 아닙니다",
    category: "particle",
    tags: ["Phủ định danh tính", "particle"],
    summary: "아니다 là từ độc lập, viết cách danh từ/trợ từ.",
    description: [
      "Danh từ có 받침 + 이 아닙니다; không có 받침 + 가 아닙니다.",
      "아니다 là từ độc lập, viết cách danh từ/trợ từ.",
      "Dạng lịch sự 아니에요, không phải 아니예요.",
      "Trong hội thoại có thể bỏ 이/가 nếu rõ.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Phủ định danh tính",
        description: "아니다 là từ độc lập, viết cách danh từ/trợ từ.",
        examples: [
          {
            id: "EX-01",
            korean: "저는 학생이 아닙니다.",
            vietnamese: "Tôi không phải học sinh.",
          },
          {
            id: "EX-02",
            korean: "이것은 책이 아닙니다.",
            vietnamese: "Đây không phải sách.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Danh từ có 받침 + 이 아닙니다; không có 받침 + 가 아닙니다.",
        formula: "N + 이/가 아닙니다",
        explanation: "Danh từ có 받침 + 이 아닙니다; không có 받침 + 가 아닙니다.",
        examples: [
          {
            base: "학생",
            result: "학생이 아닙니다",
          },
          {
            base: "의사",
            result: "의사가 아닙니다",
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
        ["학생", "학생이 아닙니다"],
        ["의사", "의사가 아닙니다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "저는 학생이 아닙니다.",
        vietnamese: "Tôi không phải học sinh.",
      },
      {
        id: "EX-02",
        korean: "이것은 책이 아닙니다.",
        vietnamese: "Đây không phải sách.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 입니다",
        title: "Phân biệt với N + 입니다",
        difference: "Khẳng định danh tính.",
        grammarId: "GL-01-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "아니다 là từ độc lập, viết cách danh từ/trợ từ.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Dạng lịch sự 아니에요, không phải 아니예요.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Trong hội thoại có thể bỏ 이/가 nếu rõ.",
      },
    ],
    commonMistakes: [
      {
        wrong: "학생 아닙니다",
        correct: "학생이 아닙니다",
        reason: "Dạng đầy đủ theo công thức trong bài; trong hội thoại có thể lược trợ từ.",
        errorType: "particle",
      },
    ],
    keyTakeaways: [
      "Danh từ có 받침 + 이 아닙니다; không có 받침 + 가 아닙니다.",
      "아니다 là từ độc lập, viết cách danh từ/trợ từ.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-01-001", "GL-02-001", "GL-02-002", "GL-02-003", "GL-02-004"],
    relatedVocabulary: ["학생", "의사"],
    practiceRefs: {
      lesson: 2,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 2; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 이/가 아닙니다"],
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
