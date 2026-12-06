// Bài 10 – 가족 / Gia đình
const GRAMMAR_LESSON_10 = [
  {
    id: "GL-10-001",
    lesson: 10,
    order: 1,
    level: "beginner-1",
    title: "Định từ số: người và tuổi",
    koreanTitle: "수 관형사 (2)",
    formula: "수 관형사 (2)",
    category: "number",
    tags: ["Định từ số: người và tuổi", "number"],
    summary: "분 là đơn vị đếm người kính trọng",
    description: [
      "Dùng số thuần trước 명, 분, 살; đổi 한 두 세 네 스무.",
      "분 là đơn vị đếm người kính trọng",
      " phân biệt 분 chỉ phút (số Hán).",
      "Tuổi cũng có thể dùng số Hán với 세 trong văn cảnh trang trọng.",
      "Không tự động dùng 분 cho mọi người kể cả bản thân.",
    ],
    applicableTo: ["Số từ / định từ số"],
    usages: [
      {
        id: "main",
        title: "Định từ số: người và tuổi",
        description: "분 là đơn vị đếm người kính trọng",
        examples: [
          {
            id: "EX-01",
            korean: "가족이 네 명입니다.",
            vietnamese: "Gia đình có bốn người.",
          },
          {
            id: "EX-02",
            korean: "동생은 열두 살입니다.",
            vietnamese: "Em tôi 12 tuổi.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Dùng số thuần trước 명, 분, 살; đổi 한 두 세 네 스무.",
        formula: "수 관형사 (2)",
        explanation: "Dùng số thuần trước 명, 분, 살; đổi 한 두 세 네 스무.",
        examples: [
          {
            base: "둘",
            result: "두 분",
          },
          {
            base: "넷",
            result: "네 명",
          },
          {
            base: "스물",
            result: "스무 살",
          },
          {
            base: "스물하나",
            result: "스물한 살",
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
        ["둘", "두 분"],
        ["넷", "네 명"],
        ["스물", "스무 살"],
        ["스물하나", "스물한 살"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "가족이 네 명입니다.",
        vietnamese: "Gia đình có bốn người.",
      },
      {
        id: "EX-02",
        korean: "동생은 열두 살입니다.",
        vietnamese: "Em tôi 12 tuổi.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "수 관형사 (1)",
        title: "Phân biệt với 수 관형사 (1)",
        difference: "Giờ và đơn vị đếm.",
        grammarId: "GL-05-002",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "분 là đơn vị đếm người kính trọng",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " phân biệt 분 chỉ phút (số Hán).",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Tuổi cũng có thể dùng số Hán với 세 trong văn cảnh trang trọng.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Không tự động dùng 분 cho mọi người kể cả bản thân.",
      },
    ],
    commonMistakes: [
      {
        wrong: "스물 살",
        correct: "스무 살",
        reason: "Định từ số.",
        errorType: "number",
      },
    ],
    keyTakeaways: [
      "Dùng số thuần trước 명, 분, 살; đổi 한 두 세 네 스무.",
      "분 là đơn vị đếm người kính trọng",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-05-002", "GL-10-002", "GL-10-003", "GL-10-004"],
    relatedVocabulary: ["둘", "넷", "스물", "스물하나"],
    practiceRefs: {
      lesson: 10,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 10; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["수 관형사 (2)"],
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
    id: "GL-10-002",
    lesson: 10,
    order: 2,
    level: "beginner-1",
    title: "Trợ từ chủ ngữ kính ngữ",
    koreanTitle: "N + 께서",
    formula: "N + 께서",
    category: "particle",
    tags: ["Trợ từ chủ ngữ kính ngữ", "particle"],
    summary: "께서 khác 께 (người nhận).",
    description: [
      "Danh từ chỉ người cần tôn kính + 께서; không đổi theo 받침.",
      "께서 khác 께 (người nhận).",
      "Thường đi với vị ngữ kính ngữ phù hợp.",
      "Không tự tôn kính bản thân",
      " 이/가 vẫn có thể dùng với chủ thể được kính trọng tùy văn cảnh.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Trợ từ chủ ngữ kính ngữ",
        description: "께서 khác 께 (người nhận).",
        examples: [
          {
            id: "EX-01",
            korean: "할머니께서 집에 계십니다.",
            vietnamese: "Bà đang ở nhà.",
          },
          {
            id: "EX-02",
            korean: "선생님께서 오십니다.",
            vietnamese: "Giáo viên đến.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Danh từ chỉ người cần tôn kính + 께서; không đổi theo 받침.",
        formula: "N + 께서",
        explanation: "Danh từ chỉ người cần tôn kính + 께서; không đổi theo 받침.",
        examples: [
          {
            base: "아버지",
            result: "아버지께서",
          },
          {
            base: "선생님",
            result: "선생님께서",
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
        ["아버지", "아버지께서"],
        ["선생님", "선생님께서"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "할머니께서 집에 계십니다.",
        vietnamese: "Bà đang ở nhà.",
      },
      {
        id: "EX-02",
        korean: "선생님께서 오십니다.",
        vietnamese: "Giáo viên đến.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 이/가",
        title: "Phân biệt với N + 이/가",
        difference: "Trợ từ chủ ngữ thông thường.",
        grammarId: "GL-02-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "께서 khác 께 (người nhận).",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Thường đi với vị ngữ kính ngữ phù hợp.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không tự tôn kính bản thân",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: " 이/가 vẫn có thể dùng với chủ thể được kính trọng tùy văn cảnh.",
      },
    ],
    commonMistakes: [
      {
        wrong: "선생님께 오십니다.",
        correct: "선생님께서 오십니다.",
        reason: "Nếu giáo viên là chủ thể.",
        errorType: "particle",
      },
    ],
    keyTakeaways: [
      "Danh từ chỉ người cần tôn kính + 께서; không đổi theo 받침.",
      "께서 khác 께 (người nhận).",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-02-003", "GL-10-001", "GL-10-003", "GL-10-004"],
    relatedVocabulary: ["아버지", "선생님"],
    practiceRefs: {
      lesson: 10,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 10; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 께서"],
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
    id: "GL-10-003",
    lesson: 10,
    order: 3,
    level: "beginner-1",
    title: "Kính ngữ chủ thể",
    koreanTitle: "V/A + -(으)시-",
    formula: "V/A + -(으)시-",
    category: "honorific",
    tags: ["Kính ngữ chủ thể", "honorific"],
    summary: "Phân biệt kính ngữ chủ thể và đuôi lịch sự với người nghe.",
    description: [
      "Không 받침 + 시; có 받침 trừ ㄹ + 으시; bỏ ㄹ trước 시.",
      "Phân biệt kính ngữ chủ thể và đuôi lịch sự với người nghe.",
      "있다 chỉ hiện diện→계시다, sở hữu hoặc kính ngữ gián tiếp có thể dùng 있으시다.",
      "먹다/마시다 thường dùng 드시다, 말하다→말씀하시다.",
      "계세요 và 계셔요 đều có thể dùng",
      " quá khứ 계셨어요.",
    ],
    applicableTo: ["Động từ", "Tính từ"],
    usages: [
      {
        id: "main",
        title: "Kính ngữ chủ thể",
        description: "Phân biệt kính ngữ chủ thể và đuôi lịch sự với người nghe.",
        examples: [
          {
            id: "EX-01",
            korean: "아버지께서 일하십니다.",
            vietnamese: "Bố làm việc.",
          },
          {
            id: "EX-02",
            korean: "할머니께서 주무세요.",
            vietnamese: "Bà đang ngủ.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Không 받침",
        condition: "Không 받침",
        formula: "-시-",
        explanation: "-시-",
        examples: [
          {
            base: "가다",
            result: "가시다",
          },
          {
            base: "오다",
            result: "오시다",
          },
        ],
      },
      {
        id: "RULE-02",
        title: "Có 받침 trừ ㄹ",
        condition: "Có 받침 trừ ㄹ",
        formula: "-으시-",
        explanation: "-으시-",
        examples: [
          {
            base: "읽다",
            result: "읽으시다",
          },
          {
            base: "앉다",
            result: "앉으시다",
          },
        ],
      },
      {
        id: "RULE-03",
        title: "Thân ㄹ",
        condition: "Thân ㄹ",
        formula: "Bỏ ㄹ + 시",
        explanation: "Bỏ ㄹ + 시",
        examples: [
          {
            base: "살다",
            result: "사시다",
          },
          {
            base: "알다",
            result: "아시다",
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
        ["가다", "가시다"],
        ["읽다", "읽으시다"],
        ["살다", "사시다"],
        ["자다", "주무시다"],
        ["있다", "계시다"],
        ["먹다", "드시다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "아버지께서 일하십니다.",
        vietnamese: "Bố làm việc.",
      },
      {
        id: "EX-02",
        korean: "할머니께서 주무세요.",
        vietnamese: "Bà đang ngủ.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V + -(으)세요",
        title: "Phân biệt với V + -(으)세요",
        difference: "Đuôi lịch sự có yếu tố 시.",
        grammarId: "GL-08-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Phân biệt kính ngữ chủ thể và đuôi lịch sự với người nghe.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "있다 chỉ hiện diện→계시다, sở hữu hoặc kính ngữ gián tiếp có thể dùng 있으시다.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "먹다/마시다 thường dùng 드시다, 말하다→말씀하시다.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "계세요 và 계셔요 đều có thể dùng",
      },
      {
        type: "important",
        title: "Lưu ý 5",
        content: " quá khứ 계셨어요.",
      },
    ],
    commonMistakes: [
      {
        wrong: "살으십니다",
        correct: "사십니다",
        reason: "Bỏ ㄹ.",
        errorType: "honorific",
      },
      {
        wrong: "저는 집에 계십니다.",
        correct: "저는 집에 있습니다.",
        reason: "Không tự nâng kính ngữ.",
        errorType: "honorific",
      },
    ],
    keyTakeaways: [
      "Không 받침 + 시; có 받침 trừ ㄹ + 으시; bỏ ㄹ trước 시.",
      "Phân biệt kính ngữ chủ thể và đuôi lịch sự với người nghe.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-08-003", "GL-10-001", "GL-10-002", "GL-10-004"],
    relatedVocabulary: ["가다", "읽다", "살다", "자다", "있다", "먹다"],
    practiceRefs: {
      lesson: 10,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 10; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V/A + -(으)시-"],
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
    id: "GL-10-004",
    lesson: 10,
    order: 4,
    level: "beginner-1",
    title: "Giản lược ㄹ",
    koreanTitle: "ㄹ 탈락",
    formula: "ㄹ 탈락",
    category: "conjugation",
    tags: ["Giản lược ㄹ", "conjugation"],
    summary: "Giữ ㄹ trước 아/어, 고: 살아요, 살고.",
    description: [
      "Thân kết thúc ㄹ bỏ ㄹ trước các đuôi như -ㅂ니다, -는, -시-, -ㄴ.",
      "Giữ ㄹ trước 아/어, 고: 살아요, 살고.",
      "Với -(으)ㄹ, không thêm ㄹ thứ hai: 살 거예요.",
      "삽니다 cũng có thể từ 사다, nên phải xét nghĩa.",
    ],
    applicableTo: ["Thân động từ / tính từ phù hợp"],
    usages: [
      {
        id: "main",
        title: "Giản lược ㄹ",
        description: "Giữ ㄹ trước 아/어, 고: 살아요, 살고.",
        examples: [
          {
            id: "EX-01",
            korean: "저는 다낭에 삽니다.",
            vietnamese: "Tôi sống ở Đà Nẵng.",
          },
          {
            id: "EX-02",
            korean: "할아버지께서 서울에 사십니다.",
            vietnamese: "Ông sống ở Seoul.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Thân kết thúc ㄹ bỏ ㄹ trước các đuôi như -ㅂ니다, -는, -시-, -ㄴ.",
        formula: "ㄹ 탈락",
        explanation: "Thân kết thúc ㄹ bỏ ㄹ trước các đuôi như -ㅂ니다, -는, -시-, -ㄴ.",
        examples: [
          {
            base: "살다",
            result: "삽니다",
          },
          {
            base: "알다",
            result: "아십니다",
          },
          {
            base: "만들다",
            result: "만드는",
          },
          {
            base: "살다",
            result: "살아요",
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
        ["살다", "삽니다"],
        ["알다", "아십니다"],
        ["만들다", "만드는"],
        ["살다", "살아요"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "저는 다낭에 삽니다.",
        vietnamese: "Tôi sống ở Đà Nẵng.",
      },
      {
        id: "EX-02",
        korean: "할아버지께서 서울에 사십니다.",
        vietnamese: "Ông sống ở Seoul.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -(으)시-",
        title: "Phân biệt với V/A + -(으)시-",
        difference: "Một môi trường giản lược.",
        grammarId: "GL-10-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Giữ ㄹ trước 아/어, 고: 살아요, 살고.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Với -(으)ㄹ, không thêm ㄹ thứ hai: 살 거예요.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "삽니다 cũng có thể từ 사다, nên phải xét nghĩa.",
      },
    ],
    commonMistakes: [
      {
        wrong: "살습니다",
        correct: "삽니다",
        reason: "Bỏ ㄹ trước ㅂ.",
        errorType: "conjugation",
      },
    ],
    keyTakeaways: [
      "Thân kết thúc ㄹ bỏ ㄹ trước các đuôi như -ㅂ니다, -는, -시-, -ㄴ.",
      "Giữ ㄹ trước 아/어, 고: 살아요, 살고.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-10-003", "GL-10-001", "GL-10-002"],
    relatedVocabulary: ["살다", "알다", "만들다", "살다"],
    practiceRefs: {
      lesson: 10,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 10; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["ㄹ 탈락"],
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
];
