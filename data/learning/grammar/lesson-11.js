// Bài 11 – 날씨 / Thời tiết
const GRAMMAR_LESSON_11 = [
  {
    id: "GL-11-001",
    lesson: 11,
    order: 1,
    level: "beginner-1",
    title: "Nối mệnh đề",
    koreanTitle: "V/A + -고",
    formula: "V/A + -고",
    category: "ending",
    tags: ["Nối mệnh đề", "ending"],
    summary: "Có thể liệt kê hoặc nói trình tự.",
    description: [
      "Thân động từ/tính từ + 고; có thể nối danh từ với 이고.",
      "Có thể liệt kê hoặc nói trình tự.",
      "Không nhất thiết có quan hệ nguyên nhân.",
      "Có thể gắn thì vào vế trước khi cần: 먹었고.",
      "Không nhầm với -고 싶다.",
    ],
    applicableTo: ["Động từ", "Tính từ"],
    usages: [
      {
        id: "main",
        title: "Nối mệnh đề",
        description: "Có thể liệt kê hoặc nói trình tự.",
        examples: [
          {
            id: "EX-01",
            korean: "밥을 먹고 학교에 갑니다.",
            vietnamese: "Tôi ăn cơm rồi đến trường.",
          },
          {
            id: "EX-02",
            korean: "방이 넓고 깨끗합니다.",
            vietnamese: "Phòng rộng và sạch.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Thân động từ/tính từ + 고; có thể nối danh từ với 이고.",
        formula: "V/A + -고",
        explanation: "Thân động từ/tính từ + 고; có thể nối danh từ với 이고.",
        examples: [
          {
            base: "먹다",
            result: "먹고",
          },
          {
            base: "좋다",
            result: "좋고",
          },
          {
            base: "학생이다",
            result: "학생이고",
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
        ["먹다", "먹고"],
        ["좋다", "좋고"],
        ["학생이다", "학생이고"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "밥을 먹고 학교에 갑니다.",
        vietnamese: "Tôi ăn cơm rồi đến trường.",
      },
      {
        id: "EX-02",
        korean: "방이 넓고 깨끗합니다.",
        vietnamese: "Phòng rộng và sạch.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -아/어서",
        title: "Phân biệt với V/A + -아/어서",
        difference: "Có thể chỉ nguyên nhân hoặc trình tự liên kết chặt.",
        grammarId: "GL-13-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể liệt kê hoặc nói trình tự.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Không nhất thiết có quan hệ nguyên nhân.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Có thể gắn thì vào vế trước khi cần: 먹었고.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Không nhầm với -고 싶다.",
      },
    ],
    commonMistakes: [
      {
        wrong: "먹다고 학교에 갑니다.",
        correct: "먹고 학교에 갑니다.",
        reason: "Không thêm 다 trong mẫu nối.",
        errorType: "ending",
      },
    ],
    keyTakeaways: [
      "Thân động từ/tính từ + 고; có thể nối danh từ với 이고.",
      "Có thể liệt kê hoặc nói trình tự.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-13-001", "GL-11-002", "GL-11-003", "GL-11-004"],
    relatedVocabulary: ["먹다", "좋다", "학생이다"],
    practiceRefs: {
      lesson: 11,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 11; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V/A + -고"],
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
    id: "GL-11-002",
    lesson: 11,
    order: 2,
    level: "beginner-1",
    title: "Khoảng thời gian",
    koreanTitle: "N + 부터 ~ N + 까지",
    formula: "N + 부터 ~ N + 까지",
    category: "particle",
    tags: ["Khoảng thời gian", "particle"],
    summary: "Có thể dùng riêng 부터 hoặc 까지.",
    description: [
      "Mốc bắt đầu + 부터, mốc kết thúc + 까지.",
      "Có thể dùng riêng 부터 hoặc 까지.",
      "까지 còn có nghĩa ngay cả/tận tùy ngữ cảnh.",
      "Với địa điểm, 에서~까지 thường tự nhiên hơn.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Khoảng thời gian",
        description: "Có thể dùng riêng 부터 hoặc 까지.",
        examples: [
          {
            id: "EX-01",
            korean: "아홉 시부터 다섯 시까지 일합니다.",
            vietnamese: "Tôi làm từ 9 giờ đến 5 giờ.",
          },
          {
            id: "EX-02",
            korean: "월요일부터 금요일까지 공부합니다.",
            vietnamese: "Tôi học từ thứ hai đến thứ sáu.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Mốc bắt đầu + 부터, mốc kết thúc + 까지.",
        formula: "N + 부터 ~ N + 까지",
        explanation: "Mốc bắt đầu + 부터, mốc kết thúc + 까지.",
        examples: [
          {
            base: "아홉 시",
            result: "아홉 시부터",
          },
          {
            base: "다섯 시",
            result: "다섯 시까지",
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
        ["아홉 시", "아홉 시부터"],
        ["다섯 시", "다섯 시까지"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "아홉 시부터 다섯 시까지 일합니다.",
        vietnamese: "Tôi làm từ 9 giờ đến 5 giờ.",
      },
      {
        id: "EX-02",
        korean: "월요일부터 금요일까지 공부합니다.",
        vietnamese: "Tôi học từ thứ hai đến thứ sáu.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 에서 ",
        title: "Phân biệt với N + 에서 ",
        difference: " N + 까지~Phạm vi không gian.",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể dùng riêng 부터 hoặc 까지.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "까지 còn có nghĩa ngay cả/tận tùy ngữ cảnh.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Với địa điểm, 에서~까지 thường tự nhiên hơn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "아홉 시 부터",
        correct: "아홉 시부터",
        reason: "Trợ từ viết liền.",
        errorType: "particle",
      },
    ],
    keyTakeaways: ["Mốc bắt đầu + 부터, mốc kết thúc + 까지.", "Có thể dùng riêng 부터 hoặc 까지."],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-11-001", "GL-11-003", "GL-11-004"],
    relatedVocabulary: [],
    practiceRefs: {
      lesson: 11,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 11; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 부터 ~ N + 까지"],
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
    id: "GL-11-003",
    lesson: 11,
    order: 3,
    level: "beginner-1",
    title: "Dự định và dự đoán",
    koreanTitle: "V/A + -(으)ㄹ 거예요",
    formula: "V/A + -(으)ㄹ 거예요",
    category: "construction",
    tags: ["Dự định và dự đoán", "construction"],
    summary: "Dự định với hành động, dự đoán với trạng thái",
    description: [
      "Không 받침 + ㄹ; có 받침 trừ ㄹ + 을; ㄹ giữ nguyên; viết cách 거예요.",
      "Dự định với hành động, dự đoán với trạng thái",
      " tùy ngữ cảnh.",
      "Trang trọng: 갈 것입니다/갈 겁니다.",
      "Không tự động coi mọi câu tương lai là ý định chủ thể.",
    ],
    applicableTo: ["Động từ", "Tính từ"],
    usages: [
      {
        id: "main",
        title: "Dự định và dự đoán",
        description: "Dự định với hành động, dự đoán với trạng thái",
        examples: [
          {
            id: "EX-01",
            korean: "내일 공부할 거예요.",
            vietnamese: "Ngày mai tôi sẽ học.",
          },
          {
            id: "EX-02",
            korean: "내일은 추울 거예요.",
            vietnamese: "Ngày mai trời sẽ lạnh.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Không 받침 + ㄹ; có 받침 trừ ㄹ + 을; ㄹ giữ nguyên; viết cách 거예요.",
        formula: "V/A + -(으)ㄹ 거예요",
        explanation: "Không 받침 + ㄹ; có 받침 trừ ㄹ + 을; ㄹ giữ nguyên; viết cách 거예요.",
        examples: [
          {
            base: "가다",
            result: "갈 거예요",
          },
          {
            base: "먹다",
            result: "먹을 거예요",
          },
          {
            base: "살다",
            result: "살 거예요",
          },
          {
            base: "춥다",
            result: "추울 거예요",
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
        ["가다", "갈 거예요"],
        ["먹다", "먹을 거예요"],
        ["살다", "살 거예요"],
        ["춥다", "추울 거예요"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "내일 공부할 거예요.",
        vietnamese: "Ngày mai tôi sẽ học.",
      },
      {
        id: "EX-02",
        korean: "내일은 추울 거예요.",
        vietnamese: "Ngày mai trời sẽ lạnh.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V + -겠-",
        title: "Phân biệt với V + -겠-",
        difference: "Ý định hoặc phỏng đoán.",
        grammarId: "GL-08-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Dự định với hành động, dự đoán với trạng thái",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " tùy ngữ cảnh.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Trang trọng: 갈 것입니다/갈 겁니다.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Không tự động coi mọi câu tương lai là ý định chủ thể.",
      },
    ],
    commonMistakes: [
      {
        wrong: "갈거에요",
        correct: "갈 거예요",
        reason: "Viết cách và đúng 예요.",
        errorType: "construction",
      },
    ],
    keyTakeaways: [
      "Không 받침 + ㄹ; có 받침 trừ ㄹ + 을; ㄹ giữ nguyên; viết cách 거예요.",
      "Dự định với hành động, dự đoán với trạng thái",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-08-001", "GL-11-001", "GL-11-002", "GL-11-004"],
    relatedVocabulary: ["가다", "먹다", "살다", "춥다"],
    practiceRefs: {
      lesson: 11,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 11; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V/A + -(으)ㄹ 거예요"],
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
    id: "GL-11-004",
    lesson: 11,
    order: 4,
    level: "beginner-1",
    title: "Bất quy tắc ㅂ",
    koreanTitle: "ㅂ 불규칙",
    formula: "ㅂ 불규칙",
    category: "conjugation",
    tags: ["Bất quy tắc ㅂ", "conjugation"],
    summary: "Không phải mọi từ ㅂ: 입다, 잡다, 좁다 giữ ㅂ.",
    description: [
      "Một số thân ㅂ đổi ㅂ→우 trước đuôi nguyên âm; 돕다/곱다 đổi 오 trước 아/았.",
      "Không phải mọi từ ㅂ: 입다, 잡다, 좁다 giữ ㅂ.",
      "Trước phụ âm giữ ㅂ: 춥습니다, 춥고.",
      "돕다→도울 거예요, không phải 도올 거예요.",
    ],
    applicableTo: ["Thân động từ / tính từ phù hợp"],
    usages: [
      {
        id: "main",
        title: "Bất quy tắc ㅂ",
        description: "Không phải mọi từ ㅂ: 입다, 잡다, 좁다 giữ ㅂ.",
        examples: [
          {
            id: "EX-01",
            korean: "날씨가 추워요.",
            vietnamese: "Trời lạnh.",
          },
          {
            id: "EX-02",
            korean: "한국어가 어려워요.",
            vietnamese: "Tiếng Hàn khó.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Nhóm bất quy tắc",
        condition: "Nhóm bất quy tắc",
        formula: "ㅂ → 우",
        explanation: "ㅂ → 우",
        examples: [
          {
            base: "춥다",
            result: "추워요",
          },
          {
            base: "어렵다",
            result: "어려워요",
          },
        ],
      },
      {
        id: "RULE-02",
        title: "돕다, 곱다 trước 아/았",
        condition: "돕다, 곱다 trước 아/았",
        formula: "ㅂ → 오",
        explanation: "ㅂ → 오",
        examples: [
          {
            base: "돕다",
            result: "도와요",
          },
          {
            base: "곱다",
            result: "고와요",
          },
        ],
      },
      {
        id: "RULE-03",
        title: "Nhóm chia đều",
        condition: "Nhóm chia đều",
        formula: "Giữ ㅂ",
        explanation: "Giữ ㅂ",
        examples: [
          {
            base: "입다",
            result: "입어요",
          },
          {
            base: "잡다",
            result: "잡아요",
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
        ["춥다", "추워요"],
        ["덥다", "더워요"],
        ["어렵다", "어려워요"],
        ["돕다", "도와요"],
        ["입다", "입어요"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "날씨가 추워요.",
        vietnamese: "Trời lạnh.",
      },
      {
        id: "EX-02",
        korean: "한국어가 어려워요.",
        vietnamese: "Tiếng Hàn khó.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -아/어요",
        title: "Phân biệt với V/A + -아/어요",
        difference: "Đuôi kích hoạt biến đổi.",
        grammarId: "GL-05-003",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Không phải mọi từ ㅂ: 입다, 잡다, 좁다 giữ ㅂ.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Trước phụ âm giữ ㅂ: 춥습니다, 춥고.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "돕다→도울 거예요, không phải 도올 거예요.",
      },
    ],
    commonMistakes: [
      {
        wrong: "춥어요",
        correct: "추워요",
        reason: "ㅂ bất quy tắc.",
        errorType: "conjugation",
      },
    ],
    keyTakeaways: [
      "Một số thân ㅂ đổi ㅂ→우 trước đuôi nguyên âm; 돕다/곱다 đổi 오 trước 아/았.",
      "Không phải mọi từ ㅂ: 입다, 잡다, 좁다 giữ ㅂ.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-05-003", "GL-11-001", "GL-11-002", "GL-11-003"],
    relatedVocabulary: ["춥다", "덥다", "어렵다", "돕다", "입다"],
    practiceRefs: {
      lesson: 11,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 11; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["ㅂ 불규칙"],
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
        url: "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=27&pageIndex=1&qna_seq=326827",
        scope: "돕다/곱다",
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
