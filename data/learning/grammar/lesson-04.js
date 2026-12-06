// Bài 04 – 날짜와 요일 / Ngày và thứ
const GRAMMAR_LESSON_04 = [
  {
    id: "GL-04-001",
    lesson: 4,
    order: 1,
    level: "beginner-1",
    title: "Số Hán Hàn",
    koreanTitle: "한자어 수사",
    formula: "한자어 수사",
    category: "number",
    tags: ["Số Hán Hàn", "number"],
    summary: "Dùng cho ngày tháng, tiền, phút, số điện thoại, nhiều số đo.",
    description: [
      "일 이 삼 사 오 육 칠 팔 구 십; hàng chục/trăm/nghìn ghép theo 십 백 천 만, thường bỏ 일 ở đầu đơn vị.",
      "Dùng cho ngày tháng, tiền, phút, số điện thoại, nhiều số đo.",
      "0 dùng 영 hoặc 공 tùy ngữ cảnh, 공 thường dùng khi đọc số điện thoại.",
      "Không dùng số Hán Hàn để thay số thuần trong cách nói giờ thông thường.",
    ],
    applicableTo: ["Số từ / định từ số"],
    usages: [
      {
        id: "main",
        title: "Số Hán Hàn",
        description: "Dùng cho ngày tháng, tiền, phút, số điện thoại, nhiều số đo.",
        examples: [
          {
            id: "EX-01",
            korean: "오늘은 삼월 이일입니다.",
            vietnamese: "Hôm nay là ngày 2 tháng 3.",
          },
          {
            id: "EX-02",
            korean: "전화번호는 공일공으로 시작합니다.",
            vietnamese: "Số điện thoại bắt đầu bằng 010.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "일 이 삼 사 오 육 칠 팔 구 십; hàng chục/trăm/nghìn ghép theo 십 백 천 만, thường bỏ 일 ở đầu đơn vị.",
        formula: "한자어 수사",
        explanation: "일 이 삼 사 오 육 칠 팔 구 십; hàng chục/trăm/nghìn ghép theo 십 백 천 만, thường bỏ 일 ở đầu đơn vị.",
        examples: [
          {
            base: "12",
            result: "십이",
          },
          {
            base: "35",
            result: "삼십오",
          },
          {
            base: "100",
            result: "백",
          },
          {
            base: "1000",
            result: "천",
          },
          {
            base: "10000",
            result: "만",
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
        ["12", "십이"],
        ["35", "삼십오"],
        ["100", "백"],
        ["1000", "천"],
        ["10000", "만"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "오늘은 삼월 이일입니다.",
        vietnamese: "Hôm nay là ngày 2 tháng 3.",
      },
      {
        id: "EX-02",
        korean: "전화번호는 공일공으로 시작합니다.",
        vietnamese: "Số điện thoại bắt đầu bằng 010.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "고유어 수사",
        title: "Phân biệt với 고유어 수사",
        difference: "Số thuần Hàn.",
        grammarId: "GL-05-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Dùng cho ngày tháng, tiền, phút, số điện thoại, nhiều số đo.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "0 dùng 영 hoặc 공 tùy ngữ cảnh; 공 thường dùng khi đọc số điện thoại.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không dùng số Hán Hàn để thay số thuần trong cách nói giờ thông thường.",
      },
    ],
    commonMistakes: [
      {
        wrong: "육월",
        correct: "유월",
        reason: "Tên tháng 6 đặc biệt.",
        errorType: "number",
      },
      {
        wrong: "십월",
        correct: "시월",
        reason: "Tên tháng 10 đặc biệt.",
        errorType: "number",
      },
    ],
    keyTakeaways: [
      "일 이 삼 사 오 육 칠 팔 구 십; hàng chục/trăm/nghìn ghép theo 십 백 천 만, thường bỏ 일 ở đầu đơn vị.",
      "Dùng cho ngày tháng, tiền, phút, số điện thoại, nhiều số đo.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-05-001", "GL-04-002", "GL-04-003"],
    relatedVocabulary: [],
    practiceRefs: {
      lesson: 4,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 4; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["한자어 수사"],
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
    id: "GL-04-002",
    lesson: 4,
    order: 2,
    level: "beginner-1",
    title: "Liên kết danh từ",
    koreanTitle: "N + 와/과",
    formula: "N + 와/과",
    category: "particle",
    tags: ["Liên kết danh từ", "particle"],
    summary: "Có thể mang nghĩa và hoặc cùng với.",
    description: [
      "Có 받침 + 과; không có 받침 + 와.",
      "Có thể mang nghĩa và hoặc cùng với.",
      "Trợ từ tân ngữ thường đặt sau danh từ cuối trong nhóm.",
      "하고, (이)랑 là cách khác thường gặp trong hội thoại.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Liên kết danh từ",
        description: "Có thể mang nghĩa và hoặc cùng với.",
        examples: [
          {
            id: "EX-01",
            korean: "책과 공책을 삽니다.",
            vietnamese: "Tôi mua sách và vở.",
          },
          {
            id: "EX-02",
            korean: "친구와 공부합니다.",
            vietnamese: "Tôi học cùng bạn.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Có 받침 + 과; không có 받침 + 와.",
        formula: "N + 와/과",
        explanation: "Có 받침 + 과; không có 받침 + 와.",
        examples: [
          {
            base: "책",
            result: "책과",
          },
          {
            base: "사과",
            result: "사과와",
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
        ["책", "책과"],
        ["사과", "사과와"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "책과 공책을 삽니다.",
        vietnamese: "Tôi mua sách và vở.",
      },
      {
        id: "EX-02",
        korean: "친구와 공부합니다.",
        vietnamese: "Tôi học cùng bạn.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 하고",
        title: "Phân biệt với N + 하고",
        difference: "Liên kết danh từ không đổi theo 받침.",
        grammarId: "GL-06-002",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Có thể mang nghĩa và hoặc cùng với.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Trợ từ tân ngữ thường đặt sau danh từ cuối trong nhóm.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "하고, (이)랑 là cách khác thường gặp trong hội thoại.",
      },
    ],
    commonMistakes: [
      {
        wrong: "책와",
        correct: "책과",
        reason: "Có 받침.",
        errorType: "particle",
      },
    ],
    keyTakeaways: ["Có 받침 + 과; không có 받침 + 와.", "Có thể mang nghĩa và hoặc cùng với."],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-06-002", "GL-04-001", "GL-04-003"],
    relatedVocabulary: ["책", "사과"],
    practiceRefs: {
      lesson: 4,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 4; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 와/과"],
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
    id: "GL-04-003",
    lesson: 4,
    order: 3,
    level: "beginner-1",
    title: "Thời điểm",
    koreanTitle: "N + 에 (시간)",
    formula: "N + 에 (시간)",
    category: "particle",
    tags: ["Thời điểm", "particle"],
    summary: "오늘, 어제, 내일, 모레, 지금, 언제 thường không thêm 에 khi chỉ thời điểm.",
    description: [
      "Thời điểm cụ thể + 에.",
      "오늘, 어제, 내일, 모레, 지금, 언제 thường không thêm 에 khi chỉ thời điểm.",
      "지난주/지난주에 đều dùng được",
      " một số trạng ngữ khác cũng có thể bỏ 에 khi rõ.",
      "Hai 에 có thể cùng xuất hiện nếu chức năng khác nhau.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Thời điểm",
        description: "오늘, 어제, 내일, 모레, 지금, 언제 thường không thêm 에 khi chỉ thời điểm.",
        examples: [
          {
            id: "EX-01",
            korean: "월요일에 학교에 갑니다.",
            vietnamese: "Thứ hai tôi đến trường.",
          },
          {
            id: "EX-02",
            korean: "지난주에 도서관에 갔습니다.",
            vietnamese: "Tuần trước tôi đến thư viện.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Thời điểm cụ thể + 에.",
        formula: "N + 에 (시간)",
        explanation: "Thời điểm cụ thể + 에.",
        examples: [
          {
            base: "월요일",
            result: "월요일에",
          },
          {
            base: "세 시",
            result: "세 시에",
          },
          {
            base: "지난주",
            result: "지난주에",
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
        ["월요일", "월요일에"],
        ["세 시", "세 시에"],
        ["지난주", "지난주에"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "월요일에 학교에 갑니다.",
        vietnamese: "Thứ hai tôi đến trường.",
      },
      {
        id: "EX-02",
        korean: "지난주에 도서관에 갔습니다.",
        vietnamese: "Tuần trước tôi đến thư viện.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 에 가다",
        title: "Phân biệt với N + 에 가다",
        difference: "Đích đến, không phải thời điểm.",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "오늘, 어제, 내일, 모레, 지금, 언제 thường không thêm 에 khi chỉ thời điểm.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "지난주/지난주에 đều dùng được",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: " một số trạng ngữ khác cũng có thể bỏ 에 khi rõ.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Hai 에 có thể cùng xuất hiện nếu chức năng khác nhau.",
      },
    ],
    commonMistakes: [
      {
        wrong: "어제에 갔습니다.",
        correct: "어제 갔습니다.",
        reason: "어제 thường không dùng 에 chỉ thời điểm.",
        errorType: "particle",
      },
    ],
    keyTakeaways: [
      "Thời điểm cụ thể + 에.",
      "오늘, 어제, 내일, 모레, 지금, 언제 thường không thêm 에 khi chỉ thời điểm.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-04-001", "GL-04-002"],
    relatedVocabulary: ["월요일", "지난주"],
    practiceRefs: {
      lesson: 4,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 4; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 에 (시간)"],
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
