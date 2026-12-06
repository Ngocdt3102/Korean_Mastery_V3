// Bài 01 – 소개 / Giới thiệu
const GRAMMAR_LESSON_01 = [
  {
    id: "GL-01-001",
    lesson: 1,
    order: 1,
    level: "beginner-1",
    title: "Khẳng định danh tính",
    koreanTitle: "N + 입니다",
    formula: "N + 입니다",
    category: "particle",
    tags: ["Khẳng định danh tính", "particle"],
    summary: "입니다 là dạng trang trọng của 이다, không dùng để diễn tả hành động.",
    description: [
      "Danh từ + 입니다, không phụ thuộc 받침; viết liền với danh từ.",
      "입니다 là dạng trang trọng của 이다, không dùng để diễn tả hành động.",
      "Có thể bỏ chủ đề khi ngữ cảnh rõ.",
      "Dạng lịch sự là 이에요 sau phụ âm, 예요 sau nguyên âm",
      " dạng thân mật là 이야/야.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Khẳng định danh tính",
        description: "입니다 là dạng trang trọng của 이다, không dùng để diễn tả hành động.",
        examples: [
          {
            id: "EX-01",
            korean: "저는 학생입니다.",
            vietnamese: "Tôi là học sinh.",
          },
          {
            id: "EX-02",
            korean: "저는 베트남 사람입니다.",
            vietnamese: "Tôi là người Việt Nam.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Danh từ + 입니다, không phụ thuộc 받침; viết liền với danh từ.",
        formula: "N + 입니다",
        explanation: "Danh từ + 입니다, không phụ thuộc 받침; viết liền với danh từ.",
        examples: [
          {
            base: "학생",
            result: "학생입니다",
          },
          {
            base: "의사",
            result: "의사입니다",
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
        ["학생", "학생입니다"],
        ["의사", "의사입니다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "저는 학생입니다.",
        vietnamese: "Tôi là học sinh.",
      },
      {
        id: "EX-02",
        korean: "저는 베트남 사람입니다.",
        vietnamese: "Tôi là người Việt Nam.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 입니까?",
        title: "Phân biệt với N + 입니까?",
        difference: "Dạng hỏi thay vì khẳng định.",
        grammarId: "GL-01-002",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "입니다 là dạng trang trọng của 이다, không dùng để diễn tả hành động.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Có thể bỏ chủ đề khi ngữ cảnh rõ.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Dạng lịch sự là 이에요 sau phụ âm, 예요 sau nguyên âm",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: " dạng thân mật là 이야/야.",
      },
    ],
    commonMistakes: [
      {
        wrong: "학생 입니다",
        correct: "학생입니다",
        reason: "Không tách 이다 khỏi danh từ.",
        errorType: "particle",
      },
    ],
    keyTakeaways: [
      "Danh từ + 입니다, không phụ thuộc 받침; viết liền với danh từ.",
      "입니다 là dạng trang trọng của 이다, không dùng để diễn tả hành động.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-01-002", "GL-01-003"],
    relatedVocabulary: ["학생", "의사"],
    practiceRefs: {
      lesson: 1,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 1; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 입니다"],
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
    id: "GL-01-002",
    lesson: 1,
    order: 2,
    level: "beginner-1",
    title: "Hỏi danh tính",
    koreanTitle: "N + 입니까?",
    formula: "N + 입니까?",
    category: "ending",
    tags: ["Hỏi danh tính", "ending"],
    summary: "Đuôi hỏi trang trọng, không phải kính ngữ chủ thể.",
    description: [
      "Danh từ + 입니까? với cả danh từ có và không có 받침.",
      "Đuôi hỏi trang trọng, không phải kính ngữ chủ thể.",
      "Có thể trả lời 네, 학생입니다 hoặc 아니요, 학생이 아닙니다 (bài 2).",
      "Không cần thêm 당신 trong câu hỏi thông thường.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Hỏi danh tính",
        description: "Đuôi hỏi trang trọng, không phải kính ngữ chủ thể.",
        examples: [
          {
            id: "EX-01",
            korean: "학생입니까?",
            vietnamese: "Bạn là học sinh phải không?",
          },
          {
            id: "EX-02",
            korean: "어느 나라 사람입니까?",
            vietnamese: "Bạn là người nước nào?",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Danh từ + 입니까? với cả danh từ có và không có 받침.",
        formula: "N + 입니까?",
        explanation: "Danh từ + 입니까? với cả danh từ có và không có 받침.",
        examples: [
          {
            base: "학생",
            result: "학생입니까?",
          },
          {
            base: "의사",
            result: "의사입니까?",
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
        ["학생", "학생입니까?"],
        ["의사", "의사입니까?"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "학생입니까?",
        vietnamese: "Bạn là học sinh phải không?",
      },
      {
        id: "EX-02",
        korean: "어느 나라 사람입니까?",
        vietnamese: "Bạn là người nước nào?",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 입니다",
        title: "Phân biệt với N + 입니다",
        difference: "Câu khẳng định.",
        grammarId: "GL-01-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Đuôi hỏi trang trọng, không phải kính ngữ chủ thể.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Có thể trả lời 네, 학생입니다 hoặc 아니요, 학생이 아닙니다 (bài 2).",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không cần thêm 당신 trong câu hỏi thông thường.",
      },
    ],
    commonMistakes: [
      {
        wrong: "학생습니까?",
        correct: "학생입니까?",
        reason: "Danh từ cần 이다.",
        errorType: "ending",
      },
    ],
    keyTakeaways: [
      "Danh từ + 입니까? với cả danh từ có và không có 받침.",
      "Đuôi hỏi trang trọng, không phải kính ngữ chủ thể.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-01-001", "GL-01-003"],
    relatedVocabulary: ["학생", "의사"],
    practiceRefs: {
      lesson: 1,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 1; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 입니까?"],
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
    id: "GL-01-003",
    lesson: 1,
    order: 3,
    level: "beginner-1",
    title: "Trợ từ chủ đề",
    koreanTitle: "N + 은/는",
    formula: "N + 은/는",
    category: "particle",
    tags: ["Trợ từ chủ đề", "particle"],
    summary: "Đánh dấu chủ đề, đối chiếu hoặc nhấn mạnh, không nhất thiết là chủ ngữ.",
    description: [
      "Có 받침 dùng 은, không có 받침 dùng 는; viết liền.",
      "Đánh dấu chủ đề, đối chiếu hoặc nhấn mạnh, không nhất thiết là chủ ngữ.",
      "Không bắt buộc dịch là thì.",
      "Có thể bỏ cả chủ đề nếu ngữ cảnh rõ",
      " bỏ riêng trợ từ trong hội thoại có thể mất sắc thái.",
      "저는→전, 나는→난, 너는→넌.",
      "Có thể đứng sau trợ từ khác: 에는, 에서는 (nâng cao).",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "topic",
        title: "Chủ đề",
        description: "Xác lập đối tượng được nói tới.",
        examples: [
          {
            id: "EX-01",
            korean: "저는 학생입니다.",
            vietnamese: "Tôi là học sinh.",
            breakdown: [
              {
                text: "저",
                explanation: "Đại từ ngôi một khiêm nhường.",
              },
              {
                text: "는",
                explanation: "Trợ từ chủ đề.",
              },
              {
                text: "학생입니다",
                explanation: "Danh từ 학생 + dạng trang trọng của 이다.",
              },
            ],
          },
        ],
      },
      {
        id: "contrast",
        title: "Đối chiếu",
        description: "Đặt đối tượng trong quan hệ đối chiếu.",
        examples: [
          {
            korean: "저는 학생입니다. 형은 회사원입니다.",
            vietnamese: "Tôi là học sinh. Còn anh trai là nhân viên công ty.",
          },
        ],
      },
      {
        id: "emphasis",
        title: "Nhấn mạnh",
        description: "Làm nổi bật thành phần được nói đến.",
        examples: [
          {
            id: "EX-03",
            korean: "오늘은 공부합니다.",
            vietnamese: "Riêng hôm nay tôi học.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Có 받침",
        condition: "Âm tiết cuối có phụ âm cuối.",
        formula: "N + 은",
        explanation: "Dùng 은 sau danh từ có 받침.",
        examples: [
          {
            base: "학생",
            result: "학생은",
          },
          {
            base: "선생님",
            result: "선생님은",
          },
          {
            base: "한국",
            result: "한국은",
          },
        ],
      },
      {
        id: "RULE-02",
        title: "Không có 받침",
        condition: "Âm tiết cuối kết thúc bằng nguyên âm.",
        formula: "N + 는",
        explanation: "Dùng 는 sau danh từ không có 받침.",
        examples: [
          {
            base: "저",
            result: "저는",
          },
          {
            base: "친구",
            result: "친구는",
          },
          {
            base: "의사",
            result: "의사는",
          },
        ],
      },
      {
        id: "RULE-03",
        title: "Viết liền",
        condition: "Cả hai dạng",
        formula: "N+은/는",
        explanation: "Trợ từ viết liền với từ đứng trước.",
        examples: [
          {
            base: "저 + 는",
            result: "저는",
          },
        ],
      },
    ],
    contractions: [
      {
        original: "저는",
        contracted: "전",
        register: "Hội thoại",
      },
      {
        original: "나는",
        contracted: "난",
        register: "Hội thoại",
      },
      {
        original: "너는",
        contracted: "넌",
        register: "Hội thoại",
      },
      {
        original: "이것은",
        contracted: "이건",
        register: "Hội thoại",
      },
    ],
    exceptions: [],
    conjugationTable: {
      title: "Bảng minh họa",
      columns: ["Từ gốc / dữ liệu", "Kết quả"],
      rows: [
        ["학생", "학생은"],
        ["저", "저는"],
        ["친구", "친구는"],
        ["선생님", "선생님은"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "저는 학생입니다.",
        vietnamese: "Tôi là học sinh.",
        breakdown: [
          {
            text: "저",
            explanation: "Đại từ ngôi một khiêm nhường.",
          },
          {
            text: "는",
            explanation: "Trợ từ chủ đề.",
          },
          {
            text: "학생입니다",
            explanation: "Danh từ 학생 + dạng trang trọng của 이다.",
          },
        ],
      },
      {
        id: "EX-02",
        korean: "형은 회사원입니다.",
        vietnamese: "Còn anh trai tôi là nhân viên công ty.",
      },
      {
        id: "EX-03",
        korean: "오늘은 공부합니다.",
        vietnamese: "Riêng hôm nay tôi học.",
      },
    ],
    omissions: [
      {
        title: "Bỏ chủ đề",
        allowed: true,
        original: "저는 학생입니다.",
        alternative: "학생입니다.",
        condition: "Ngữ cảnh đã xác định người nói.",
        explanation: "Không làm mất thông tin trong ngữ cảnh tự giới thiệu.",
      },
      {
        title: "Bỏ riêng trợ từ",
        allowed: true,
        original: "나는 학생이야.",
        alternative: "나 학생이야.",
        condition: "Hội thoại thân mật, không có yêu cầu dùng trợ từ.",
        explanation: "Không áp dụng máy móc vào văn viết.",
      },
      {
        title: "Giữ sắc thái đối chiếu",
        allowed: false,
        explanation: "Nếu đối chiếu là thông tin cần truyền tải thì không bỏ trợ từ một cách máy móc.",
      },
    ],
    comparisons: [
      {
        formula: "N + 이/가",
        title: "Phân biệt với N + 이/가",
        difference: "Đánh dấu chủ ngữ; sự khác biệt tùy ngữ cảnh, không tuyệt đối cũ/mới.",
        grammarId: "GL-02-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Đánh dấu chủ đề, đối chiếu hoặc nhấn mạnh, không nhất thiết là chủ ngữ.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Không bắt buộc dịch là thì.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Có thể bỏ cả chủ đề nếu ngữ cảnh rõ",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: " bỏ riêng trợ từ trong hội thoại có thể mất sắc thái.",
      },
      {
        type: "important",
        title: "Lưu ý 5",
        content: "저는→전, 나는→난, 너는→넌.",
      },
      {
        type: "important",
        title: "Lưu ý 6",
        content: "Có thể đứng sau trợ từ khác: 에는, 에서는 (nâng cao).",
      },
    ],
    commonMistakes: [
      {
        wrong: "저은 학생입니다.",
        correct: "저는 학생입니다.",
        reason: "저 không có 받침.",
        errorType: "particle",
      },
      {
        wrong: "학생는",
        correct: "학생은",
        reason: "Có 받침 ㅇ.",
        errorType: "particle",
      },
      {
        wrong: "저 는",
        correct: "저는",
        reason: "Viết liền.",
        errorType: "particle",
      },
    ],
    keyTakeaways: [
      "Có 받침 dùng 은, không có 받침 dùng 는; viết liền.",
      "Đánh dấu chủ đề, đối chiếu hoặc nhấn mạnh, không nhất thiết là chủ ngữ.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-02-003", "GL-01-001", "GL-01-002"],
    relatedVocabulary: ["학생", "저", "친구", "선생님"],
    practiceRefs: {
      lesson: 1,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 1; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 은/는"],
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
