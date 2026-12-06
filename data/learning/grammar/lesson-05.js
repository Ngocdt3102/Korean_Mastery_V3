// Bài 05 – 하루 일과 / Công việc trong ngày
const GRAMMAR_LESSON_05 = [
  {
    id: "GL-05-001",
    lesson: 5,
    order: 1,
    level: "beginner-1",
    title: "Số thuần Hàn",
    koreanTitle: "고유어 수사",
    formula: "고유어 수사",
    category: "number",
    tags: ["Số thuần Hàn", "number"],
    summary: "Dạng đứng trước đơn vị: 한 두 세 네 스무.",
    description: [
      "하나 둘 셋 넷 다섯 여섯 일곱 여덟 아홉 열; 스물 서른 마흔 쉰 예순 일흔 여든 아흔.",
      "Dạng đứng trước đơn vị: 한 두 세 네 스무.",
      "Số ghép 21 dùng 스물한 trước đơn vị, không phải 스무한.",
      "Phút dùng số Hán Hàn.",
    ],
    applicableTo: ["Số từ / định từ số"],
    usages: [
      {
        id: "main",
        title: "Số thuần Hàn",
        description: "Dạng đứng trước đơn vị: 한 두 세 네 스무.",
        examples: [
          {
            id: "EX-01",
            korean: "사람이 다섯 명입니다.",
            vietnamese: "Có năm người.",
          },
          {
            id: "EX-02",
            korean: "지금 두 시입니다.",
            vietnamese: "Bây giờ là hai giờ.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "하나 둘 셋 넷 다섯 여섯 일곱 여덟 아홉 열; 스물 서른 마흔 쉰 예순 일흔 여든 아흔.",
        formula: "고유어 수사",
        explanation: "하나 둘 셋 넷 다섯 여섯 일곱 여덟 아홉 열; 스물 서른 마흔 쉰 예순 일흔 여든 아흔.",
        examples: [
          {
            base: "21",
            result: "스물하나",
          },
          {
            base: "35",
            result: "서른다섯",
          },
          {
            base: "99",
            result: "아흔아홉",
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
        ["21", "스물하나"],
        ["35", "서른다섯"],
        ["99", "아흔아홉"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "사람이 다섯 명입니다.",
        vietnamese: "Có năm người.",
      },
      {
        id: "EX-02",
        korean: "지금 두 시입니다.",
        vietnamese: "Bây giờ là hai giờ.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "한자어 수사",
        title: "Phân biệt với 한자어 수사",
        difference: "Dùng cho phút và nhiều đại lượng khác.",
        grammarId: "GL-04-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Dạng đứng trước đơn vị: 한 두 세 네 스무.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Số ghép 21 dùng 스물한 trước đơn vị, không phải 스무한.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Phút dùng số Hán Hàn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "이 시",
        correct: "두 시",
        reason: "Giờ thông thường dùng số thuần Hàn.",
        errorType: "number",
      },
    ],
    keyTakeaways: [
      "하나 둘 셋 넷 다섯 여섯 일곱 여덟 아홉 열; 스물 서른 마흔 쉰 예순 일흔 여든 아흔.",
      "Dạng đứng trước đơn vị: 한 두 세 네 스무.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-04-001", "GL-05-002", "GL-05-003", "GL-05-004", "GL-05-005"],
    relatedVocabulary: [],
    practiceRefs: {
      lesson: 5,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 5; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["고유어 수사"],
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
    id: "GL-05-002",
    lesson: 5,
    order: 2,
    level: "beginner-1",
    title: "Định từ số và giờ",
    koreanTitle: "수 관형사 (1)",
    formula: "수 관형사 (1)",
    category: "number",
    tags: ["Định từ số và giờ", "number"],
    summary: "Giờ dùng số thuần, phút dùng số Hán.",
    description: [
      "하나→한, 둘→두, 셋→세, 넷→네, 스물→스무 khi đứng trước đơn vị.",
      "Giờ dùng số thuần, phút dùng số Hán.",
      "Số viết bằng chữ và đơn vị thường cách nhau: 세 시, 두 권.",
      "Không áp dụng 스무 cho 스물한.",
    ],
    applicableTo: ["Số từ / định từ số"],
    usages: [
      {
        id: "main",
        title: "Định từ số và giờ",
        description: "Giờ dùng số thuần, phút dùng số Hán.",
        examples: [
          {
            id: "EX-01",
            korean: "일곱 시 삼십 분에 일어납니다.",
            vietnamese: "Tôi thức dậy lúc 7 giờ 30.",
          },
          {
            id: "EX-02",
            korean: "책 두 권을 삽니다.",
            vietnamese: "Tôi mua hai quyển sách.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "하나→한, 둘→두, 셋→세, 넷→네, 스물→스무 khi đứng trước đơn vị.",
        formula: "수 관형사 (1)",
        explanation: "하나→한, 둘→두, 셋→세, 넷→네, 스물→스무 khi đứng trước đơn vị.",
        examples: [
          {
            base: "하나",
            result: "한 시",
          },
          {
            base: "둘",
            result: "두 시",
          },
          {
            base: "열셋",
            result: "열세 개",
          },
          {
            base: "스물",
            result: "스무 개",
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
        ["하나", "한 시"],
        ["둘", "두 시"],
        ["열셋", "열세 개"],
        ["스물", "스무 개"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "일곱 시 삼십 분에 일어납니다.",
        vietnamese: "Tôi thức dậy lúc 7 giờ 30.",
      },
      {
        id: "EX-02",
        korean: "책 두 권을 삽니다.",
        vietnamese: "Tôi mua hai quyển sách.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "수 관형사 (2)",
        title: "Phân biệt với 수 관형사 (2)",
        difference: "Tuổi và đơn vị đếm người.",
        grammarId: "GL-10-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Giờ dùng số thuần, phút dùng số Hán.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Số viết bằng chữ và đơn vị thường cách nhau: 세 시, 두 권.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Không áp dụng 스무 cho 스물한.",
      },
    ],
    commonMistakes: [
      {
        wrong: "둘 시",
        correct: "두 시",
        reason: "Dùng định từ số.",
        errorType: "number",
      },
    ],
    keyTakeaways: [
      "하나→한, 둘→두, 셋→세, 넷→네, 스물→스무 khi đứng trước đơn vị.",
      "Giờ dùng số thuần, phút dùng số Hán.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-10-001", "GL-05-001", "GL-05-003", "GL-05-004", "GL-05-005"],
    relatedVocabulary: ["하나", "둘", "열셋", "스물"],
    practiceRefs: {
      lesson: 5,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 5; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["수 관형사 (1)"],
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
    id: "GL-05-003",
    lesson: 5,
    order: 3,
    level: "beginner-1",
    title: "Đuôi lịch sự thân thiện",
    koreanTitle: "V/A + -아/어요",
    formula: "V/A + -아/어요",
    category: "ending",
    tags: ["Đuôi lịch sự thân thiện", "ending"],
    summary: "Một số dạng đầy đủ/rút gọn đều được: 보아요/봐요, 주어요/줘요.",
    description: [
      "Nguyên âm cuối thân ㅏ/ㅗ + 아요, còn lại + 어요; 하다→해요; xét biến đổi thân từ.",
      "Một số dạng đầy đủ/rút gọn đều được: 보아요/봐요, 주어요/줘요.",
      "Không suy diễn bất quy tắc chỉ từ 받침.",
      "이다 dùng 이에요/예요, 아니다 dùng 아니에요.",
      "Cùng đuôi có thể dùng hỏi bằng ngữ điệu và dấu hỏi.",
    ],
    applicableTo: ["Động từ", "Tính từ"],
    usages: [
      {
        id: "main",
        title: "Đuôi lịch sự thân thiện",
        description: "Một số dạng đầy đủ/rút gọn đều được: 보아요/봐요, 주어요/줘요.",
        examples: [
          {
            id: "EX-01",
            korean: "저는 밥을 먹어요.",
            vietnamese: "Tôi ăn cơm.",
          },
          {
            id: "EX-02",
            korean: "학교에 가요.",
            vietnamese: "Tôi đi học.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Nguyên âm ㅏ/ㅗ",
        condition: "Nguyên âm ㅏ/ㅗ",
        formula: "-아요",
        explanation: "-아요",
        examples: [
          {
            base: "가다",
            result: "가요",
          },
          {
            base: "보다",
            result: "봐요",
          },
        ],
      },
      {
        id: "RULE-02",
        title: "Nguyên âm khác",
        condition: "Nguyên âm khác",
        formula: "-어요",
        explanation: "-어요",
        examples: [
          {
            base: "먹다",
            result: "먹어요",
          },
          {
            base: "마시다",
            result: "마셔요",
          },
        ],
      },
      {
        id: "RULE-03",
        title: "하다",
        condition: "하다",
        formula: "-해요",
        explanation: "-해요",
        examples: [
          {
            base: "공부하다",
            result: "공부해요",
          },
          {
            base: "일하다",
            result: "일해요",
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
        ["가다", "가요"],
        ["먹다", "먹어요"],
        ["보다", "봐요"],
        ["마시다", "마셔요"],
        ["하다", "해요"],
        ["있다", "있어요"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "저는 밥을 먹어요.",
        vietnamese: "Tôi ăn cơm.",
      },
      {
        id: "EX-02",
        korean: "학교에 가요.",
        vietnamese: "Tôi đi học.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -ㅂ니다/습니다",
        title: "Phân biệt với V/A + -ㅂ니다/습니다",
        difference: "Trang trọng hơn.",
        grammarId: "GL-03-001",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Một số dạng đầy đủ/rút gọn đều được: 보아요/봐요, 주어요/줘요.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "Không suy diễn bất quy tắc chỉ từ 받침.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "이다 dùng 이에요/예요, 아니다 dùng 아니에요.",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Cùng đuôi có thể dùng hỏi bằng ngữ điệu và dấu hỏi.",
      },
    ],
    commonMistakes: [
      {
        wrong: "먹아요",
        correct: "먹어요",
        reason: "Nguyên âm ㅓ.",
        errorType: "ending",
      },
      {
        wrong: "공부하아요",
        correct: "공부해요",
        reason: "하다 biến đổi thành 해요.",
        errorType: "ending",
      },
    ],
    keyTakeaways: [
      "Nguyên âm cuối thân ㅏ/ㅗ + 아요, còn lại + 어요; 하다→해요; xét biến đổi thân từ.",
      "Một số dạng đầy đủ/rút gọn đều được: 보아요/봐요, 주어요/줘요.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-03-001", "GL-05-001", "GL-05-002", "GL-05-004", "GL-05-005"],
    relatedVocabulary: ["가다", "먹다", "보다", "마시다", "하다", "있다"],
    practiceRefs: {
      lesson: 5,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 5; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["V/A + -아/어요"],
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
    id: "GL-05-004",
    lesson: 5,
    order: 4,
    level: "beginner-1",
    title: "Đích đến",
    koreanTitle: "N + 에 가다/오다",
    formula: "N + 에 가다/오다",
    category: "particle",
    tags: ["Đích đến", "particle"],
    summary: "에서 có thể chỉ điểm xuất phát, không đồng nghĩa với 에.",
    description: [
      "Danh từ địa điểm + 에, kết hợp động từ di chuyển.",
      "에서 có thể chỉ điểm xuất phát, không đồng nghĩa với 에.",
      "가다/오다 phụ thuộc hướng nhìn của người nói.",
      "Trong hội thoại có thể bỏ 에 ở một số cụm rõ nghĩa nhưng nên giữ khi học mẫu.",
    ],
    applicableTo: ["Danh từ / cụm danh từ"],
    usages: [
      {
        id: "main",
        title: "Đích đến",
        description: "에서 có thể chỉ điểm xuất phát, không đồng nghĩa với 에.",
        examples: [
          {
            id: "EX-01",
            korean: "저는 학교에 갑니다.",
            vietnamese: "Tôi đến trường.",
          },
          {
            id: "EX-02",
            korean: "친구가 집에 옵니다.",
            vietnamese: "Bạn đến nhà.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "Danh từ địa điểm + 에, kết hợp động từ di chuyển.",
        formula: "N + 에 가다/오다",
        explanation: "Danh từ địa điểm + 에, kết hợp động từ di chuyển.",
        examples: [
          {
            base: "학교",
            result: "학교에 가다",
          },
          {
            base: "집",
            result: "집에 오다",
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
        ["학교", "학교에 가다"],
        ["집", "집에 오다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "저는 학교에 갑니다.",
        vietnamese: "Tôi đến trường.",
      },
      {
        id: "EX-02",
        korean: "친구가 집에 옵니다.",
        vietnamese: "Bạn đến nhà.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "N + 에서",
        title: "Phân biệt với N + 에서",
        difference: "Nơi thực hiện hành động hoặc điểm xuất phát.",
        grammarId: "GL-03-004",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "에서 có thể chỉ điểm xuất phát, không đồng nghĩa với 에.",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: "가다/오다 phụ thuộc hướng nhìn của người nói.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Trong hội thoại có thể bỏ 에 ở một số cụm rõ nghĩa nhưng nên giữ khi học mẫu.",
      },
    ],
    commonMistakes: [
      {
        wrong: "학교에서 갑니다.",
        correct: "학교에 갑니다.",
        reason: "Nếu trường là đích đến.",
        errorType: "particle",
      },
    ],
    keyTakeaways: [
      "Danh từ địa điểm + 에, kết hợp động từ di chuyển.",
      "에서 có thể chỉ điểm xuất phát, không đồng nghĩa với 에.",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-03-004", "GL-05-001", "GL-05-002", "GL-05-003", "GL-05-005"],
    relatedVocabulary: ["학교", "집"],
    practiceRefs: {
      lesson: 5,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 5; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["N + 에 가다/오다"],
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
    id: "GL-05-005",
    lesson: 5,
    order: 5,
    level: "beginner-1",
    title: "Phủ định ngắn",
    koreanTitle: "안 + V/A",
    formula: "안 + V/A",
    category: "adverb",
    tags: ["Phủ định ngắn", "adverb"],
    summary: "Không phải mọi từ đều tự nhiên với 안",
    description: [
      "안 đặt trước động từ/tính từ; với nhiều động từ danh từ + 하다, đặt trước 하다.",
      "Không phải mọi từ đều tự nhiên với 안",
      " dùng 없다/아니다 cho nghĩa tương ứng.",
      "Phân biệt 안 (không) và 못 (không thể).",
      "Đuôi câu vẫn chia ở vị ngữ.",
    ],
    applicableTo: ["Động từ / tính từ theo công thức"],
    usages: [
      {
        id: "main",
        title: "Phủ định ngắn",
        description: "Không phải mọi từ đều tự nhiên với 안",
        examples: [
          {
            id: "EX-01",
            korean: "오늘은 학교에 안 갑니다.",
            vietnamese: "Hôm nay tôi không đến trường.",
          },
          {
            id: "EX-02",
            korean: "저는 공부를 안 합니다.",
            vietnamese: "Tôi không học.",
          },
        ],
      },
    ],
    rules: [
      {
        id: "RULE-01",
        title: "Cách kết hợp",
        condition: "안 đặt trước động từ/tính từ; với nhiều động từ danh từ + 하다, đặt trước 하다.",
        formula: "안 + V/A",
        explanation: "안 đặt trước động từ/tính từ; với nhiều động từ danh từ + 하다, đặt trước 하다.",
        examples: [
          {
            base: "먹다",
            result: "안 먹다",
          },
          {
            base: "좋다",
            result: "안 좋다",
          },
          {
            base: "공부하다",
            result: "공부 안 하다",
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
        ["먹다", "안 먹다"],
        ["좋다", "안 좋다"],
        ["공부하다", "공부 안 하다"],
      ],
    },
    examples: [
      {
        id: "EX-01",
        korean: "오늘은 학교에 안 갑니다.",
        vietnamese: "Hôm nay tôi không đến trường.",
      },
      {
        id: "EX-02",
        korean: "저는 공부를 안 합니다.",
        vietnamese: "Tôi không học.",
      },
    ],
    omissions: [],
    comparisons: [
      {
        formula: "V/A + -지 않다",
        title: "Phân biệt với V/A + -지 않다",
        difference: "Phủ định dài.",
        grammarId: "GL-08-002",
      },
    ],
    notes: [
      {
        type: "important",
        title: "Lưu ý 1",
        content: "Không phải mọi từ đều tự nhiên với 안",
      },
      {
        type: "important",
        title: "Lưu ý 2",
        content: " dùng 없다/아니다 cho nghĩa tương ứng.",
      },
      {
        type: "important",
        title: "Lưu ý 3",
        content: "Phân biệt 안 (không) và 못 (không thể).",
      },
      {
        type: "important",
        title: "Lưu ý 4",
        content: "Đuôi câu vẫn chia ở vị ngữ.",
      },
    ],
    commonMistakes: [
      {
        wrong: "안먹습니다",
        correct: "안 먹습니다",
        reason: "안 là phó từ, viết cách.",
        errorType: "adverb",
      },
    ],
    keyTakeaways: [
      "안 đặt trước động từ/tính từ; với nhiều động từ danh từ + 하다, đặt trước 하다.",
      "Không phải mọi từ đều tự nhiên với 안",
    ],
    prerequisiteGrammar: [],
    relatedGrammar: ["GL-08-002", "GL-05-001", "GL-05-002", "GL-05-003", "GL-05-004"],
    relatedVocabulary: ["먹다", "좋다", "공부하다"],
    practiceRefs: {
      lesson: 5,
      sections: ["g", "i", "t"],
      questionIds: [],
    },
    sources: [
      {
        id: "SRC-TEXTBOOK",
        organization: "KF / KB Kookmin Bank (giáo trình)",
        resource: "Tiếng Hàn tổng hợp dành cho người Việt Nam – Sơ cấp 1",
        url: "https://kanata.edu.vn/wp-content/uploads/2022/10/Giao-trinh-Tieng-Han-Tong-hop-so-cap-1.pdf#page=15",
        scope: "Phạm vi bài 5; mục lục bản PDF",
        verification: "scope-checked",
      },
      {
        id: "SRC-NIKL",
        organization: "국립국어원",
        resource: "한국어교수학습샘터 – 문법·표현 내용 검색",
        url: "https://klp.korean.go.kr/kcenter/search/dgrammar.do",
        lookup: ["안 + V/A"],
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
