// Bài 01 – 소개 | Rà soát tổng hợp, chưa kiểm định toàn diện
const VOCABULARY_LESSON_01 = [
  {
    id: "VL-01-004",
    lesson: 1,
    lessons: [1],
    order: 1,
    level: "beginner-1",
    word: "공무원",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["công chức"],
    summary: "Công chức",
    pronunciation: "공무원",
    images: [
    ],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["공무원"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=23113",
        scope: "Mục từ: nghĩa chính, loại từ, phát âm, Hanja",
        verification: "Đã đối chiếu mục từ trực tiếp trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 7,
        meaning: "công chức",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: null,
        fullVerification: false,
        dictionaryPronunciation: "공무원",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=23113",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "công chức",
        explanation: "Nghĩa trong bài giới thiệu: công chức.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "공무원은",
          vietnamese: "công chức (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "공무원 시험",
        vietnamese: "kỳ thi công chức",
      },
    ],
    examples: [
      {
        korean: "제 아버지는 공무원입니다.",
        vietnamese: "Bố tôi là công chức.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "공무원 시험을 준비합니다.",
        vietnamese: "Tôi chuẩn bị thi công chức.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "제 삼촌은 공무원입니다.",
        vietnamese: "Chú tôi là công chức.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Không đồng nhất với 회사원 (nhân viên công ty).",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "공무원 kết hợp với 은: 공무원은. Viết liền trợ từ.",
      },
    ],
    commonMistakes: [
      {
        wrong: "공무원는",
        correct: "공무원은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Không đồng nhất với 회사원 (nhân viên công ty)."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 아버지는 공무원입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["공무원", "công chức"],
    audio: null,
    etymology: {
      hanja: "公務員",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: công chức.",
      "Không đồng nhất với 회사원 (nhân viên công ty).",
    ],
  },
  {
    id: "VL-01-005",
    lesson: 1,
    lessons: [1],
    order: 2,
    level: "beginner-1",
    word: "관광 가이드",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["hướng dẫn viên du lịch"],
    summary: "Hướng dẫn viên du lịch",
    pronunciation: "관광 가이드",
    images: [
    ],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["관광 가이드"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 8,
        meaning: "hướng dẫn viên du lịch",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "hướng dẫn viên du lịch",
        explanation: "Nghĩa trong bài giới thiệu: hướng dẫn viên du lịch.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "관광 가이드는",
          vietnamese: "hướng dẫn viên du lịch (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "관광 가이드로 일하다",
        vietnamese: "làm hướng dẫn viên du lịch",
      },
    ],
    examples: [
      {
        korean: "저는 관광 가이드입니다.",
        vietnamese: "Tôi là hướng dẫn viên du lịch.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "관광 가이드와 함께 여행합니다.",
        vietnamese: "Tôi đi du lịch cùng hướng dẫn viên.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "관광 가이드가 한국어를 잘합니다.",
        vietnamese: "Hướng dẫn viên du lịch nói tiếng Hàn giỏi.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "관광 chỉ hoạt động tham quan, du lịch; 가이드 là từ vay mượn.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "관광 가이드 kết hợp với 는: 관광 가이드는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "관광 가이드은",
        correct: "관광 가이드는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: [
      "관광 chỉ hoạt động tham quan, du lịch; 가이드 là từ vay mượn.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 관광 가이드입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["관광 가이드", "hướng dẫn viên du lịch"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: hướng dẫn viên du lịch.",
      "관광 chỉ hoạt động tham quan, du lịch; 가이드 là từ vay mượn.",
    ],
  },
  {
    id: "VL-01-006",
    lesson: 1,
    lessons: [1],
    order: 3,
    level: "beginner-1",
    word: "국어국문학과",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["khoa ngôn ngữ và văn học Hàn"],
    summary: "Khoa ngôn ngữ và văn học hàn",
    pronunciation: "구거궁문학꽈",
    images: [
    ],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["국어국문학과"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 9,
        meaning: "khoa ngôn ngữ và văn học Hàn",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "khoa ngôn ngữ và văn học Hàn",
        explanation:
          "Nghĩa trong bài giới thiệu: khoa ngôn ngữ và văn học Hàn.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "국어국문학과는",
          vietnamese: "khoa ngôn ngữ và văn học Hàn (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "국어국문학과 학생",
        vietnamese: "sinh viên ngành ngôn ngữ và văn học Hàn",
      },
    ],
    examples: [
      {
        korean: "제 친구는 국어국문학과 학생입니다.",
        vietnamese: "Bạn tôi là sinh viên ngành ngôn ngữ và văn học Hàn.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "국어국문학과에서 공부합니다.",
        vietnamese: "Tôi học ở khoa Ngôn ngữ và Văn học Hàn Quốc.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "국어국문학과 학생을 만납니다.",
        vietnamese: "Tôi gặp một sinh viên khoa Ngôn ngữ và Văn học Hàn Quốc.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "Phân biệt với 한국어과, ngành tiếng Hàn; tên ngành cụ thể tùy trường.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content:
          "국어국문학과 kết hợp với 는: 국어국문학과는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "국어국문학과은",
        correct: "국어국문학과는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: [
      "Phân biệt với 한국어과, ngành tiếng Hàn; tên ngành cụ thể tùy trường.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "제 친구는 국어국문학과 학생입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["국어국문학과", "khoa ngôn ngữ và văn học Hàn"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: khoa ngôn ngữ và văn học Hàn.",
      "Phân biệt với 한국어과, ngành tiếng Hàn; tên ngành cụ thể tùy trường.",
    ],
  },
  {
    id: "VL-01-007",
    lesson: 1,
    lessons: [1],
    order: 4,
    level: "beginner-1",
    word: "국적",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["quốc tịch"],
    summary: "Quốc tịch",
    pronunciation: "국쩍",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        lookup: ["국적"],
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=24524",
        verification:
          "Đã đối chiếu mục từ cho nội dung trọng tâm; không xác nhận toàn bộ ví dụ biên soạn.",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=24524",
        scope: "Mục từ: nghĩa chính, loại từ, phát âm, Hanja",
        verification: "Đã đối chiếu mục từ trực tiếp trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 10,
        meaning: "quốc tịch",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: true,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: "국쩍",
        fullVerification: false,
        dictionaryPronunciation: "국쩍",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=24524",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "quốc tịch",
        explanation: "Nghĩa trong bài giới thiệu: quốc tịch.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "국적은",
          vietnamese: "quốc tịch (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "국적을 묻다",
        vietnamese: "hỏi quốc tịch",
      },
    ],
    examples: [
      {
        korean: "국적이 무엇입니까?",
        vietnamese: "Quốc tịch của bạn là gì?",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "제 국적은 베트남입니다.",
        vietnamese: "Quốc tịch của tôi là Việt Nam.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "국적을 씁니다.",
        vietnamese: "Tôi ghi quốc tịch.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "국적 chỉ quốc tịch, không nhất thiết là nơi cư trú.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "국적 kết hợp với 은: 국적은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đã đối chiếu mục từ",
        content: "Âm căng: ㄱ cuối quốc âm làm ㅈ thành ㅉ.",
      },
    ],
    commonMistakes: [
      {
        wrong: "국적는",
        correct: "국적은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["국적 chỉ quốc tịch, không nhất thiết là nơi cư trú."],
    memoryTips: [
      {
        type: "sentence",
        content: "국적이 무엇입니까?",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["국적", "quốc tịch"],
    audio: null,
    etymology: {
      hanja: "國籍",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: quốc tịch.",
      "국적 chỉ quốc tịch, không nhất thiết là nơi cư trú.",
    ],
  },
  {
    id: "VL-01-008",
    lesson: 1,
    lessons: [1],
    order: 5,
    level: "beginner-1",
    word: "나라",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["đất nước"],
    summary: "Đất nước",
    pronunciation: "나라",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["나라"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 11,
        meaning: "đất nước",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "đất nước",
        explanation: "Nghĩa trong bài giới thiệu: đất nước.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "나라는",
          vietnamese: "đất nước (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "우리나라",
        vietnamese: "đất nước chúng tôi",
      },
    ],
    examples: [
      {
        korean: "베트남은 아름다운 나라입니다.",
        vietnamese: "Việt Nam là một đất nước đẹp.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "어느 나라에서 왔습니까?",
        vietnamese: "Bạn đến từ nước nào?",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "우리나라는 베트남입니다.",
        vietnamese: "Đất nước chúng tôi là Việt Nam.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "우리나라 thường dùng khi nói về đất nước mình; không mặc định là Hàn Quốc trong mọi ngữ cảnh.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "나라 kết hợp với 는: 나라는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "나라은",
        correct: "나라는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: [
      "우리나라 thường dùng khi nói về đất nước mình; không mặc định là Hàn Quốc trong mọi ngữ cảnh.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "베트남은 아름다운 나라입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["나라", "đất nước"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: đất nước.",
      "우리나라 thường dùng khi nói về đất nước mình; không mặc định là Hàn Quốc trong mọi ngữ cảnh.",
    ],
  },
  {
    id: "VL-01-009",
    lesson: 1,
    lessons: [1],
    order: 6,
    level: "beginner-1",
    word: "대학교",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["trường đại học"],
    summary: "Trường đại học",
    pronunciation: "대학꾜",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["대학교"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 12,
        meaning: "trường đại học",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "trường đại học",
        explanation: "Nghĩa trong bài giới thiệu: trường đại học.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "대학교는",
          vietnamese: "trường đại học (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "대학교에 다니다",
        vietnamese: "học tại trường đại học",
      },
    ],
    examples: [
      {
        korean: "저는 대학교에 다닙니다.",
        vietnamese: "Tôi học đại học.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "대학교에서 한국어를 공부합니다.",
        vietnamese: "Tôi học tiếng Hàn ở trường đại học.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "어느 대학교에 다닙니까?",
        vietnamese: "Bạn học trường đại học nào?",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "대학교 là cơ sở giáo dục, 대학생 là người học đại học.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "대학교 kết hợp với 는: 대학교는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đề xuất cần kiểm chứng",
        content: "Âm căng: ㄱ đầu 교 thành ㄲ sau ㄱ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "대학교은",
        correct: "대학교는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["대학교 là cơ sở giáo dục, 대학생 là người học đại học."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 대학교에 다닙니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["대학교", "trường đại học"],
    audio: null,
    etymology: {
      hanja: "大學校",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: trường đại học.",
      "대학교 là cơ sở giáo dục, 대학생 là người học đại học.",
    ],
  },
  {
    id: "VL-01-002",
    lesson: 1,
    lessons: [1],
    order: 7,
    level: "beginner-1",
    word: "대학생",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["sinh viên"],
    summary: "Sinh viên",
    pronunciation: "대학쌩",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["대학생"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=66320",
        scope: "Mục từ hoặc từ gốc liên quan",
        verification:
          "Đã tìm thấy mục từ; chưa kiểm định toàn bộ nội dung biên soạn",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=66320",
        scope: "Mục từ: nghĩa chính, loại từ, phát âm, Hanja",
        verification: "Đã đối chiếu mục từ trực tiếp trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 13,
        meaning: "sinh viên",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: "대학쌩",
        fullVerification: false,
        dictionaryPronunciation: "대ː학쌩",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=66320",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    description: [
      "Nghĩa trong bài giới thiệu: sinh viên.",
      "학생 có nghĩa rộng hơn 대학생.",
    ],
    examples: [
      {
        korean: "저는 대학생입니다.",
        vietnamese: "Tôi là sinh viên đại học.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "제 동생도 대학생입니다.",
        vietnamese: "Em tôi cũng là sinh viên đại học.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "대학생 두 명을 만났습니다.",
        vietnamese: "Tôi đã gặp hai sinh viên đại học.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    relatedWords: [
      {
        word: "학생",
        relation: "Từ liên quan",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "학생 có nghĩa rộng hơn 대학생.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "대학생 kết hợp với 은: 대학생은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đã đối chiếu mục từ",
        content: "Âm căng: ㅅ thành ㅆ sau ㄱ.",
      },
    ],
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "sinh viên",
        explanation: "Nghĩa trong bài giới thiệu: sinh viên.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "대학생은",
          vietnamese: "sinh viên (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "대학생이 되다",
        vietnamese: "trở thành sinh viên",
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    commonMistakes: [
      {
        wrong: "대학생는",
        correct: "대학생은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["학생 có nghĩa rộng hơn 대학생."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 대학생입니다.",
      },
    ],
    searchKeywords: ["대학생", "sinh viên"],
    audio: null,
    etymology: {
      hanja: "大學生",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
  },
  {
    id: "VL-01-010",
    lesson: 1,
    lessons: [1],
    order: 8,
    level: "beginner-1",
    word: "독일",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Đức"],
    summary: "Đức",
    pronunciation: "도길",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["독일"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 14,
        meaning: "Đức",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Đức",
        explanation: "Nghĩa trong bài giới thiệu: Đức.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "독일은",
          vietnamese: "Đức (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "독일 사람",
        vietnamese: "người Đức",
      },
    ],
    examples: [
      {
        korean: "제 친구는 독일 사람입니다.",
        vietnamese: "Bạn tôi là người Đức.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "독일에서 공부합니다.",
        vietnamese: "Tôi học ở Đức.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "독일에 갑니다.",
        vietnamese: "Tôi đi Đức.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Tên quốc gia + 사람 chỉ người thuộc quốc gia đó.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "독일 kết hợp với 은: 독일은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đề xuất cần kiểm chứng",
        content: "Nối âm ㄱ sang âm tiết 일.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "독일는",
        correct: "독일은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Tên quốc gia + 사람 chỉ người thuộc quốc gia đó."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 친구는 독일 사람입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["독일", "Đức"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Đức.",
      "Tên quốc gia + 사람 chỉ người thuộc quốc gia đó.",
    ],
  },
  {
    id: "VL-01-011",
    lesson: 1,
    lessons: [1],
    order: 9,
    level: "beginner-1",
    word: "러시아",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Nga"],
    summary: "Nga",
    pronunciation: "러시아",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["러시아"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 15,
        meaning: "Nga",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Nga",
        explanation: "Nghĩa trong bài giới thiệu: Nga.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "러시아는",
          vietnamese: "Nga (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "러시아 사람",
        vietnamese: "người Nga",
      },
    ],
    examples: [
      {
        korean: "저는 러시아에서 왔습니다.",
        vietnamese: "Tôi đến từ Nga.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "러시아 사람을 만났습니다.",
        vietnamese: "Tôi đã gặp một người Nga.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "러시아에 친구가 있습니다.",
        vietnamese: "Tôi có bạn ở Nga.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "에서 với 오다 có thể chỉ nơi xuất phát.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "러시아 kết hợp với 는: 러시아는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "러시아은",
        correct: "러시아는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["에서 với 오다 có thể chỉ nơi xuất phát."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 러시아에서 왔습니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["러시아", "Nga"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Nga.",
      "에서 với 오다 có thể chỉ nơi xuất phát.",
    ],
  },
  {
    id: "VL-01-012",
    lesson: 1,
    lessons: [1],
    order: 10,
    level: "beginner-1",
    word: "말레이시아",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Malaysia"],
    summary: "Malaysia",
    pronunciation: "말레이시아",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["말레이시아"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 16,
        meaning: "Malaysia",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Malaysia",
        explanation: "Nghĩa trong bài giới thiệu: Malaysia.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "말레이시아는",
          vietnamese: "Malaysia (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "말레이시아 사람",
        vietnamese: "người Malaysia",
      },
    ],
    examples: [
      {
        korean: "제 친구는 말레이시아 사람입니다.",
        vietnamese: "Bạn tôi là người Malaysia.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "말레이시아에서 왔습니다.",
        vietnamese: "Tôi đến từ Malaysia.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "말레이시아에 갑니다.",
        vietnamese: "Tôi đi Malaysia.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Tên quốc gia không cần thêm 사람 khi chỉ địa danh.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "말레이시아 kết hợp với 는: 말레이시아는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "말레이시아은",
        correct: "말레이시아는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Tên quốc gia không cần thêm 사람 khi chỉ địa danh."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 친구는 말레이시아 사람입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["말레이시아", "Malaysia"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Malaysia.",
      "Tên quốc gia không cần thêm 사람 khi chỉ địa danh.",
    ],
  },
  {
    id: "VL-01-013",
    lesson: 1,
    lessons: [1],
    order: 11,
    level: "beginner-1",
    word: "몽골",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Mông Cổ"],
    summary: "Mông cổ",
    pronunciation: "몽골",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["몽골"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 17,
        meaning: "Mông Cổ",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Mông Cổ",
        explanation: "Nghĩa trong bài giới thiệu: Mông Cổ.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "몽골은",
          vietnamese: "Mông Cổ (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "몽골 사람",
        vietnamese: "người Mông Cổ",
      },
    ],
    examples: [
      {
        korean: "저는 몽골에서 왔습니다.",
        vietnamese: "Tôi đến từ Mông Cổ.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "몽골 사람이 한국어를 공부합니다.",
        vietnamese: "Một người Mông Cổ học tiếng Hàn.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "몽골에 친구가 있습니다.",
        vietnamese: "Tôi có bạn ở Mông Cổ.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Phân biệt 몽골 (đất nước) và 몽골 사람 (người).",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "몽골 kết hợp với 은: 몽골은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "몽골는",
        correct: "몽골은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Phân biệt 몽골 (đất nước) và 몽골 사람 (người)."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 몽골에서 왔습니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["몽골", "Mông Cổ"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Mông Cổ.",
      "Phân biệt 몽골 (đất nước) và 몽골 사람 (người).",
    ],
  },
  {
    id: "VL-01-014",
    lesson: 1,
    lessons: [1],
    order: 12,
    level: "beginner-1",
    word: "미국",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Mỹ"],
    summary: "Mỹ",
    pronunciation: "미국",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["미국"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 18,
        meaning: "Mỹ",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Mỹ",
        explanation: "Nghĩa trong bài giới thiệu: Mỹ.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "미국은",
          vietnamese: "Mỹ (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "미국 사람",
        vietnamese: "người Mỹ",
      },
    ],
    examples: [
      {
        korean: "제 친구는 미국 사람입니다.",
        vietnamese: "Bạn tôi là người Mỹ.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "미국에서 일합니다.",
        vietnamese: "Tôi làm việc ở Mỹ.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "미국에 갑니다.",
        vietnamese: "Tôi đi Mỹ.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "미국은 là dạng có trợ từ chủ đề.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "미국 kết hợp với 은: 미국은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "미국는",
        correct: "미국은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["미국은 là dạng có trợ từ chủ đề."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 친구는 미국 사람입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["미국", "Mỹ"],
    audio: null,
    etymology: {
      hanja: "美國",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Mỹ.",
      "미국은 là dạng có trợ từ chủ đề.",
    ],
  },
  {
    id: "VL-01-015",
    lesson: 1,
    lessons: [1],
    order: 13,
    level: "beginner-1",
    word: "베트남",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Việt Nam"],
    summary: "Việt nam",
    pronunciation: "베트남",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["베트남"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 19,
        meaning: "Việt Nam",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Việt Nam",
        explanation: "Nghĩa trong bài giới thiệu: Việt Nam.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "베트남은",
          vietnamese: "Việt Nam (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "베트남 사람",
        vietnamese: "người Việt Nam",
      },
    ],
    examples: [
      {
        korean: "저는 베트남 사람입니다.",
        vietnamese: "Tôi là người Việt Nam.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "베트남에서 왔습니다.",
        vietnamese: "Tôi đến từ Việt Nam.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "베트남에 가족이 있습니다.",
        vietnamese: "Tôi có gia đình ở Việt Nam.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Không viết dính 베트남사람 trong mẫu thông thường.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "베트남 kết hợp với 은: 베트남은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "베트남는",
        correct: "베트남은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Không viết dính 베트남사람 trong mẫu thông thường."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 베트남 사람입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["베트남", "Việt Nam"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Việt Nam.",
      "Không viết dính 베트남사람 trong mẫu thông thường.",
    ],
  },
  {
    id: "VL-01-016",
    lesson: 1,
    lessons: [1],
    order: 14,
    level: "beginner-1",
    word: "보기",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["mẫu, ví dụ"],
    summary: "Mẫu, ví dụ",
    pronunciation: "보기",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["보기"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 20,
        meaning: "mẫu, ví dụ",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "mẫu, ví dụ",
        explanation: "Nghĩa trong bài giới thiệu: mẫu, ví dụ.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "보기는",
          vietnamese: "mẫu, ví dụ (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "보기를 읽다",
        vietnamese: "đọc mẫu",
      },
    ],
    examples: [
      {
        korean: "보기를 읽으십시오.",
        vietnamese: "Hãy đọc mẫu.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "보기와 같이 쓰십시오.",
        vietnamese: "Hãy viết theo mẫu.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "보기를 보고 대답하십시오.",
        vietnamese: "Hãy xem mẫu rồi trả lời.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "Trong đề bài, 보기 có thể chỉ mẫu hoặc phương án cho sẵn; không phải mọi trường hợp đều mang nghĩa ví dụ.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "보기 kết hợp với 는: 보기는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "보기은",
        correct: "보기는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: [
      "Trong đề bài, 보기 có thể chỉ mẫu hoặc phương án cho sẵn; không phải mọi trường hợp đều mang nghĩa ví dụ.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "보기를 읽으십시오.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["보기", "mẫu, ví dụ"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: mẫu, ví dụ.",
      "Trong đề bài, 보기 có thể chỉ mẫu hoặc phương án cho sẵn; không phải mọi trường hợp đều mang nghĩa ví dụ.",
    ],
  },
  {
    id: "VL-01-017",
    lesson: 1,
    lessons: [1],
    order: 15,
    level: "beginner-1",
    word: "사람",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["người"],
    summary: "Người",
    pronunciation: "사람",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["사람"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 21,
        meaning: "người",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      senseReview: "pending",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    possibleRelatedEntryIds: ["VL-07-044"],
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "người",
        explanation: "Nghĩa trong bài giới thiệu: người.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "사람은",
          vietnamese: "người (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "한국 사람",
        vietnamese: "người Hàn Quốc",
      },
    ],
    examples: [
      {
        korean: "저 사람은 제 친구입니다.",
        vietnamese: "Người kia là bạn tôi.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "한국 사람을 만납니다.",
        vietnamese: "Tôi gặp người Hàn Quốc.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "사람이 많습니다.",
        vietnamese: "Có nhiều người.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "사람 là người, không phải kính ngữ 분.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "사람 kết hợp với 은: 사람은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "사람는",
        correct: "사람은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["사람 là người, không phải kính ngữ 분."],
    memoryTips: [
      {
        type: "sentence",
        content: "저 사람은 제 친구입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["사람", "người"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: người.",
      "사람 là người, không phải kính ngữ 분.",
    ],
  },
  {
    id: "VL-01-018",
    lesson: 1,
    lessons: [1],
    order: 16,
    level: "beginner-1",
    word: "선생님",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["giáo viên"],
    summary: "Giáo viên",
    pronunciation: "선생님",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["선생님"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 22,
        meaning: "giáo viên",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "giáo viên",
        explanation: "Nghĩa trong bài giới thiệu: giáo viên.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "선생님은",
          vietnamese: "giáo viên (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "한국어 선생님",
        vietnamese: "giáo viên tiếng Hàn",
      },
    ],
    examples: [
      {
        korean: "저분은 선생님입니다.",
        vietnamese: "Vị kia là giáo viên.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "선생님께 질문합니다.",
        vietnamese: "Tôi hỏi thầy cô.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "선생님은 교실에 계십니다.",
        vietnamese: "Thầy cô đang ở trong lớp.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "님 biểu thị sự tôn kính; 선생님 cũng dùng để xưng gọi.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "선생님 kết hợp với 은: 선생님은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
      {
        type: "important",
        title: "Cách xưng hô",
        content:
          "Ngoài giáo viên, có thể là cách gọi tôn trọng trong một số nghề hoặc tình huống.",
      },
    ],
    commonMistakes: [
      {
        wrong: "선생님는",
        correct: "선생님은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["님 biểu thị sự tôn kính; 선생님 cũng dùng để xưng gọi."],
    memoryTips: [
      {
        type: "sentence",
        content: "저분은 선생님입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["선생님", "giáo viên"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: giáo viên.",
      "님 biểu thị sự tôn kính; 선생님 cũng dùng để xưng gọi.",
    ],
  },
  {
    id: "VL-01-019",
    lesson: 1,
    lessons: [1],
    order: 17,
    level: "beginner-1",
    word: "약사",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["dược sĩ"],
    summary: "Dược sĩ",
    pronunciation: "약싸",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["약사"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=91379",
        scope: "Mục từ: nghĩa chính, loại từ, phát âm, Hanja",
        verification: "Đã đối chiếu mục từ trực tiếp trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 23,
        meaning: "dược sĩ",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: null,
        fullVerification: false,
        dictionaryPronunciation: "약싸",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=91379",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "dược sĩ",
        explanation: "Nghĩa trong bài giới thiệu: dược sĩ.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "약사는",
          vietnamese: "dược sĩ (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "약사로 일하다",
        vietnamese: "làm dược sĩ",
      },
    ],
    examples: [
      {
        korean: "제 어머니는 약사입니다.",
        vietnamese: "Mẹ tôi là dược sĩ.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "약사에게 약을 삽니다.",
        vietnamese: "Tôi mua thuốc từ dược sĩ.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "그분은 약사입니다.",
        vietnamese: "Vị ấy là dược sĩ.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Phân biệt 약사 và 의사; 약국 là nhà thuốc.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "약사 kết hợp với 는: 약사는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đã đối chiếu mục từ",
        content: "Âm căng: ㅅ thành ㅆ sau ㄱ.",
      },
    ],
    commonMistakes: [
      {
        wrong: "약사은",
        correct: "약사는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Phân biệt 약사 và 의사; 약국 là nhà thuốc."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 어머니는 약사입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["약사", "dược sĩ"],
    audio: null,
    etymology: {
      hanja: "藥師",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: dược sĩ.",
      "Phân biệt 약사 và 의사; 약국 là nhà thuốc.",
    ],
  },
  {
    id: "VL-01-020",
    lesson: 1,
    lessons: [1],
    order: 18,
    level: "beginner-1",
    word: "영국",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Anh"],
    summary: "Anh",
    pronunciation: "영국",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["영국"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=70054",
        scope: "Mục từ: nghĩa chính, loại từ, phát âm, Hanja",
        verification: "Đã đối chiếu mục từ trực tiếp trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 24,
        meaning: "Anh",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: null,
        fullVerification: false,
        dictionaryPronunciation: "영국",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=70054",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Anh",
        explanation: "Nghĩa trong bài giới thiệu: Anh.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "영국은",
          vietnamese: "Anh (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "영국 사람",
        vietnamese: "người Anh",
      },
    ],
    examples: [
      {
        korean: "저는 영국에서 왔습니다.",
        vietnamese: "Tôi đến từ Anh.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "영국 사람입니다.",
        vietnamese: "Tôi là người Anh.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "영국에서 공부합니다.",
        vietnamese: "Tôi học ở Vương quốc Anh.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "영국 là tên quốc gia; 영어 là tiếng Anh.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "영국 kết hợp với 은: 영국은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phạm vi nghĩa",
        content: "영국 là Vương quốc Anh (UK), không chỉ riêng England.",
      },
    ],
    commonMistakes: [
      {
        wrong: "영국는",
        correct: "영국은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["영국 là tên quốc gia; 영어 là tiếng Anh."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 영국에서 왔습니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["영국", "Anh"],
    audio: null,
    etymology: {
      hanja: "英國",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Anh.",
      "영국 là tên quốc gia; 영어 là tiếng Anh.",
    ],
  },
  {
    id: "VL-01-021",
    lesson: 1,
    lessons: [1, 5],
    order: 19,
    level: "beginner-1",
    word: "영문과",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["khoa ngữ văn Anh"],
    summary: "Khoa ngữ văn anh",
    pronunciation: "영문꽈",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["영문과"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 25,
        meaning: "khoa ngữ văn Anh",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
      {
        sheet: "05 Công việc trong ngày",
        row: 24,
        meaning: "khoa ngữ văn Anh",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/5",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "khoa ngữ văn Anh",
        explanation: "Nghĩa trong bài giới thiệu: khoa ngữ văn Anh.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "영문과는",
          vietnamese: "khoa ngữ văn Anh (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "영문과 학생",
        vietnamese: "sinh viên khoa ngữ văn Anh",
      },
    ],
    examples: [
      {
        korean: "제 친구는 영문과 학생입니다.",
        vietnamese: "Bạn tôi là sinh viên khoa ngữ văn Anh.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "영문과에서 공부합니다.",
        vietnamese: "Tôi học ở khoa Ngữ văn Anh.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "영문과 학생이 많습니다.",
        vietnamese: "Có nhiều sinh viên khoa Ngữ văn Anh.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Tên khoa cụ thể có thể khác giữa các trường.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "영문과 kết hợp với 는: 영문과는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "영문과은",
        correct: "영문과는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Tên khoa cụ thể có thể khác giữa các trường."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 친구는 영문과 학생입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["영문과", "khoa ngữ văn Anh"],
    audio: null,
    etymology: {
      hanja: "英文科",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: khoa ngữ văn Anh.",
      "Tên khoa cụ thể có thể khác giữa các trường.",
    ],
  },
  {
    id: "VL-01-022",
    lesson: 1,
    lessons: [1, 5],
    order: 20,
    level: "beginner-1",
    word: "영어",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["tiếng Anh"],
    summary: "Tiếng anh",
    pronunciation: "영어",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["영어"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 26,
        meaning: "tiếng Anh",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
      {
        sheet: "05 Công việc trong ngày",
        row: 25,
        meaning: "tiếng Anh",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/5",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "tiếng Anh",
        explanation: "Nghĩa trong bài giới thiệu: tiếng Anh.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "영어는",
          vietnamese: "tiếng Anh (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "영어를 배우다",
        vietnamese: "học tiếng Anh",
      },
    ],
    examples: [
      {
        korean: "저는 영어를 공부합니다.",
        vietnamese: "Tôi học tiếng Anh.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "영어를 잘합니다.",
        vietnamese: "Tôi giỏi tiếng Anh.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "영어 책을 읽습니다.",
        vietnamese: "Tôi đọc sách tiếng Anh.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "영어 không có 받침 nên dùng 를.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "영어 kết hợp với 는: 영어는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "영어은",
        correct: "영어는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["영어 không có 받침 nên dùng 를."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 영어를 공부합니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["영어", "tiếng Anh"],
    audio: null,
    etymology: {
      hanja: "英語",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: tiếng Anh.",
      "영어 không có 받침 nên dùng 를.",
    ],
  },
  {
    id: "VL-01-023",
    lesson: 1,
    lessons: [1],
    order: 21,
    level: "beginner-1",
    word: "외국인",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["người nước ngoài"],
    summary: "Người nước ngoài",
    pronunciation: "외구긴",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["외국인"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 27,
        meaning: "người nước ngoài",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "người nước ngoài",
        explanation: "Nghĩa trong bài giới thiệu: người nước ngoài.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "외국인은",
          vietnamese: "người nước ngoài (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "외국인 학생",
        vietnamese: "học sinh nước ngoài",
      },
    ],
    examples: [
      {
        korean: "저분은 외국인입니다.",
        vietnamese: "Vị kia là người nước ngoài.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "외국인 친구가 있습니다.",
        vietnamese: "Tôi có bạn người nước ngoài.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "외국인이 한국어를 배웁니다.",
        vietnamese: "Một người nước ngoài học tiếng Hàn.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "외국인 là người nước ngoài xét theo quốc gia/ngữ cảnh tham chiếu.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "외국인 kết hợp với 은: 외국인은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đề xuất cần kiểm chứng",
        content: "Nối âm ㄱ sang âm tiết 인.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "외국인는",
        correct: "외국인은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: [
      "외국인 là người nước ngoài xét theo quốc gia/ngữ cảnh tham chiếu.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "저분은 외국인입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["외국인", "người nước ngoài"],
    audio: null,
    etymology: {
      hanja: "外國人",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: người nước ngoài.",
      "외국인 là người nước ngoài xét theo quốc gia/ngữ cảnh tham chiếu.",
    ],
  },
  {
    id: "VL-01-024",
    lesson: 1,
    lessons: [1, 15],
    order: 22,
    level: "beginner-1",
    word: "운전기사",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["tài xế"],
    summary: "Tài xế",
    pronunciation: "운전기사",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["운전기사"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=69306",
        scope: "Phát âm, loại từ, nghĩa",
        verification: "Đối chiếu trực tiếp mục từ trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 28,
        meaning: "tài xế",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
      {
        sheet: "15 Giao thông",
        row: 42,
        meaning: "tài xế",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/15",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: null,
        fullVerification: false,
        dictionaryPronunciation: "운ː전기사",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=69306",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "dictionary-verified-current-turn",
        pronunciationReview: "dictionary-verified-current-turn",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "tài xế",
        explanation: "Nghĩa trong bài giới thiệu: tài xế.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "운전기사는",
          vietnamese: "tài xế (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "택시 운전기사",
        vietnamese: "tài xế taxi",
      },
    ],
    examples: [
      {
        korean: "제 아버지는 운전기사입니다.",
        vietnamese: "Bố tôi là tài xế.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "운전기사에게 길을 묻습니다.",
        vietnamese: "Tôi hỏi đường tài xế.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "운전기사가 버스를 운전합니다.",
        vietnamese: "Tài xế lái xe buýt.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "운전하다 là lái xe; 운전기사 là người làm nghề lái xe.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "운전기사 kết hợp với 는: 운전기사는. Viết liền trợ từ.",
      },
    ],
    commonMistakes: [
      {
        wrong: "운전기사은",
        correct: "운전기사는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["운전하다 là lái xe; 운전기사 là người làm nghề lái xe."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 아버지는 운전기사입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["운전기사", "tài xế"],
    audio: null,
    etymology: {
      origin: "Sino-Korean",
      hanja: "運轉技士",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: tài xế.",
      "운전하다 là lái xe; 운전기사 là người làm nghề lái xe.",
    ],
  },
  {
    id: "VL-01-025",
    lesson: 1,
    lessons: [1, 2],
    order: 23,
    level: "beginner-1",
    word: "은행",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["ngân hàng"],
    summary: "Ngân hàng",
    pronunciation: "은행",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["은행"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 29,
        meaning: "ngân hàng",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
      {
        sheet: "02 Trường học",
        row: 36,
        meaning: "ngân hàng",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/2",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "ngân hàng",
        explanation: "Nghĩa trong bài giới thiệu: ngân hàng.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "은행은",
          vietnamese: "ngân hàng (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "은행에 가다",
        vietnamese: "đến ngân hàng",
      },
    ],
    examples: [
      {
        korean: "저는 은행에 갑니다.",
        vietnamese: "Tôi đến ngân hàng.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "은행에서 돈을 찾습니다.",
        vietnamese: "Tôi rút tiền ở ngân hàng.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "은행이 학교 옆에 있습니다.",
        vietnamese: "Ngân hàng ở cạnh trường.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "Ở nghĩa ngân hàng, phân biệt với 은행 chỉ quả bạch quả (từ đồng âm).",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "은행 kết hợp với 은: 은행은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "은행는",
        correct: "은행은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: [
      "Ở nghĩa ngân hàng, phân biệt với 은행 chỉ quả bạch quả (từ đồng âm).",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 은행에 갑니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["은행", "ngân hàng"],
    audio: null,
    etymology: {
      hanja: "銀行",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: ngân hàng.",
      "Ở nghĩa ngân hàng, phân biệt với 은행 chỉ quả bạch quả (từ đồng âm).",
    ],
  },
  {
    id: "VL-01-026",
    lesson: 1,
    lessons: [1],
    order: 24,
    level: "beginner-1",
    word: "은행원",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["nhân viên ngân hàng"],
    summary: "Nhân viên ngân hàng",
    pronunciation: "은행원",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["은행원"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=72324",
        scope: "Mục từ: nghĩa chính, loại từ, phát âm, Hanja",
        verification: "Đã đối chiếu mục từ trực tiếp trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 30,
        meaning: "nhân viên ngân hàng",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: null,
        fullVerification: false,
        dictionaryPronunciation: "은행원",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=72324",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "nhân viên ngân hàng",
        explanation: "Nghĩa trong bài giới thiệu: nhân viên ngân hàng.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "은행원은",
          vietnamese: "nhân viên ngân hàng (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "은행원으로 일하다",
        vietnamese: "làm nhân viên ngân hàng",
      },
    ],
    examples: [
      {
        korean: "제 언니는 은행원입니다.",
        vietnamese: "Chị tôi là nhân viên ngân hàng.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "은행원에게 질문합니다.",
        vietnamese: "Tôi hỏi nhân viên ngân hàng.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "제 친구는 은행원입니다.",
        vietnamese: "Bạn tôi là nhân viên ngân hàng.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "은행 là nơi làm việc, 은행원 là người làm việc tại đó.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "은행원 kết hợp với 은: 은행원은. Viết liền trợ từ.",
      },
    ],
    commonMistakes: [
      {
        wrong: "은행원는",
        correct: "은행원은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["은행 là nơi làm việc, 은행원 là người làm việc tại đó."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 언니는 은행원입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["은행원", "nhân viên ngân hàng"],
    audio: null,
    etymology: {
      hanja: "銀行員",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: nhân viên ngân hàng.",
      "은행 là nơi làm việc, 은행원 là người làm việc tại đó.",
    ],
  },
  {
    id: "VL-01-003",
    lesson: 1,
    lessons: [1],
    order: 25,
    level: "beginner-1",
    word: "의사",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["bác sĩ"],
    summary: "Bác sĩ",
    pronunciation: "의사",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["의사"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 31,
        meaning: "bác sĩ",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: "의사",
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    description: [
      "Nghĩa trong bài giới thiệu: bác sĩ.",
      "Phân biệt 의사 (醫師) bác sĩ với 의사 (意思) ý định.",
    ],
    examples: [
      {
        korean: "제 형은 의사입니다.",
        vietnamese: "Anh tôi là bác sĩ.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "의사에게 진료를 받습니다.",
        vietnamese: "Tôi được bác sĩ khám bệnh.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "그분은 의사입니다.",
        vietnamese: "Vị ấy là bác sĩ.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Phân biệt 의사 (醫師) bác sĩ với 의사 (意思) ý định.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "의사 kết hợp với 는: 의사는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "bác sĩ",
        explanation: "Nghĩa trong bài giới thiệu: bác sĩ.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "의사는",
          vietnamese: "bác sĩ (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "의사 선생님",
        vietnamese: "bác sĩ",
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    commonMistakes: [
      {
        wrong: "의사은",
        correct: "의사는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Phân biệt 의사 (醫師) bác sĩ với 의사 (意思) ý định."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 형은 의사입니다.",
      },
    ],
    searchKeywords: ["의사", "bác sĩ"],
    audio: null,
    etymology: {
      hanja: "醫師",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
  },
  {
    id: "VL-01-027",
    lesson: 1,
    lessons: [1],
    order: 26,
    level: "beginner-1",
    word: "이름",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["tên"],
    summary: "Tên",
    pronunciation: "이름",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["이름"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 32,
        meaning: "tên",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "tên",
        explanation: "Nghĩa trong bài giới thiệu: tên.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "이름은",
          vietnamese: "tên (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "이름을 쓰다",
        vietnamese: "viết tên",
      },
    ],
    examples: [
      {
        korean: "이름이 무엇입니까?",
        vietnamese: "Tên bạn là gì?",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "제 이름을 씁니다.",
        vietnamese: "Tôi viết tên mình.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "이름을 알려 주십시오.",
        vietnamese: "Xin cho biết tên.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "성함 là cách gọi tên mang tính kính trọng.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "이름 kết hợp với 은: 이름은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "이름는",
        correct: "이름은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["성함 là cách gọi tên mang tính kính trọng."],
    memoryTips: [
      {
        type: "sentence",
        content: "이름이 무엇입니까?",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["이름", "tên"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: tên.",
      "성함 là cách gọi tên mang tính kính trọng.",
    ],
  },
  {
    id: "VL-01-028",
    lesson: 1,
    lessons: [1, 3],
    order: 27,
    level: "beginner-1",
    word: "이메일",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["email"],
    summary: "Email",
    pronunciation: "이메일",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["이메일"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 33,
        meaning: "email",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
      {
        sheet: "03 Sinh hoạt hằng ngày",
        row: 24,
        meaning: "email",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/3",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "email",
        explanation: "Nghĩa trong bài giới thiệu: email.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "이메일은",
          vietnamese: "email (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "이메일 주소",
        vietnamese: "địa chỉ email",
      },
    ],
    examples: [
      {
        korean: "이메일 주소를 알려 주세요.",
        vietnamese: "Hãy cho tôi biết địa chỉ email.",
        id: "EX-01",
        speechStyle: "polite",
      },
      {
        id: "EX-02",
        korean: "이메일을 보냅니다.",
        vietnamese: "Tôi gửi email.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "이메일을 받았습니다.",
        vietnamese: "Tôi đã nhận email.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "이메일 và 이메일 주소 không hoàn toàn đồng nghĩa.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "이메일 kết hợp với 은: 이메일은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "이메일는",
        correct: "이메일은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["이메일 và 이메일 주소 không hoàn toàn đồng nghĩa."],
    memoryTips: [
      {
        type: "sentence",
        content: "이메일 주소를 알려 주세요.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["이메일", "email"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: email.",
      "이메일 và 이메일 주소 không hoàn toàn đồng nghĩa.",
    ],
  },
  {
    id: "VL-01-029",
    lesson: 1,
    lessons: [1],
    order: 28,
    level: "beginner-1",
    word: "인도",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Ấn Độ"],
    summary: "Ấn độ",
    pronunciation: "인도",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["인도"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 34,
        meaning: "Ấn Độ",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Ấn Độ",
        explanation: "Nghĩa trong bài giới thiệu: Ấn Độ.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "인도는",
          vietnamese: "Ấn Độ (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "인도 사람",
        vietnamese: "người Ấn Độ",
      },
    ],
    examples: [
      {
        korean: "제 친구는 인도 사람입니다.",
        vietnamese: "Bạn tôi là người Ấn Độ.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "인도에서 왔습니다.",
        vietnamese: "Tôi đến từ Ấn Độ.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "인도에 갑니다.",
        vietnamese: "Tôi đi Ấn Độ.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Đây là tên quốc gia, phân biệt các từ đồng âm 인도.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "인도 kết hợp với 는: 인도는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "인도은",
        correct: "인도는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Đây là tên quốc gia, phân biệt các từ đồng âm 인도."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 친구는 인도 사람입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["인도", "Ấn Độ"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Ấn Độ.",
      "Đây là tên quốc gia, phân biệt các từ đồng âm 인도.",
    ],
  },
  {
    id: "VL-01-030",
    lesson: 1,
    lessons: [1],
    order: 29,
    level: "beginner-1",
    word: "인도네시아",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Indonesia"],
    summary: "Indonesia",
    pronunciation: "인도네시아",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["인도네시아"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 35,
        meaning: "Indonesia",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Indonesia",
        explanation: "Nghĩa trong bài giới thiệu: Indonesia.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "인도네시아는",
          vietnamese: "Indonesia (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "인도네시아 사람",
        vietnamese: "người Indonesia",
      },
    ],
    examples: [
      {
        korean: "저는 인도네시아에서 왔습니다.",
        vietnamese: "Tôi đến từ Indonesia.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "인도네시아 사람을 만났습니다.",
        vietnamese: "Tôi đã gặp một người Indonesia.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "인도네시아에 친구가 있습니다.",
        vietnamese: "Tôi có bạn ở Indonesia.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Tên quốc gia + 에서 có thể chỉ xuất xứ khi dùng với 오다.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "인도네시아 kết hợp với 는: 인도네시아는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "인도네시아은",
        correct: "인도네시아는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Tên quốc gia + 에서 có thể chỉ xuất xứ khi dùng với 오다."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 인도네시아에서 왔습니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["인도네시아", "Indonesia"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Indonesia.",
      "Tên quốc gia + 에서 có thể chỉ xuất xứ khi dùng với 오다.",
    ],
  },
  {
    id: "VL-01-031",
    lesson: 1,
    lessons: [1],
    order: 30,
    level: "beginner-1",
    word: "일본",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Nhật Bản"],
    summary: "Nhật bản",
    pronunciation: "일본",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["일본"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 36,
        meaning: "Nhật Bản",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Nhật Bản",
        explanation: "Nghĩa trong bài giới thiệu: Nhật Bản.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "일본은",
          vietnamese: "Nhật Bản (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "일본 사람",
        vietnamese: "người Nhật",
      },
    ],
    examples: [
      {
        korean: "제 친구는 일본 사람입니다.",
        vietnamese: "Bạn tôi là người Nhật.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "일본에서 공부합니다.",
        vietnamese: "Tôi học ở Nhật Bản.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "일본에 갑니다.",
        vietnamese: "Tôi đi Nhật Bản.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "일본어 là tiếng Nhật.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "일본 kết hợp với 은: 일본은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "일본는",
        correct: "일본은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["일본어 là tiếng Nhật."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 친구는 일본 사람입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["일본", "Nhật Bản"],
    audio: null,
    etymology: {
      hanja: "日本",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Nhật Bản.",
      "일본어 là tiếng Nhật.",
    ],
  },
  {
    id: "VL-01-032",
    lesson: 1,
    lessons: [1, 12],
    order: 31,
    level: "beginner-1",
    word: "전화",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["điện thoại"],
    summary: "Điện thoại",
    pronunciation: "전화",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["전화"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 37,
        meaning: "điện thoại",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
      {
        sheet: "12 Điện thoại",
        row: 26,
        meaning: "điện thoại",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/12",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "điện thoại",
        explanation: "Nghĩa trong bài giới thiệu: điện thoại.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "전화는",
          vietnamese: "điện thoại (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "전화를 하다",
        vietnamese: "gọi điện",
      },
    ],
    examples: [
      {
        korean: "친구에게 전화를 합니다.",
        vietnamese: "Tôi gọi điện cho bạn.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "전화가 옵니다.",
        vietnamese: "Có cuộc gọi đến.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "전화를 받습니다.",
        vietnamese: "Tôi nghe điện thoại.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "전화 có thể chỉ điện thoại hoặc cuộc gọi; 전화번호 là số điện thoại.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "전화 kết hợp với 는: 전화는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "전화은",
        correct: "전화는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: [
      "전화 có thể chỉ điện thoại hoặc cuộc gọi; 전화번호 là số điện thoại.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "친구에게 전화를 합니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["전화", "điện thoại"],
    audio: null,
    etymology: {
      hanja: "電話",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: điện thoại.",
      "전화 có thể chỉ điện thoại hoặc cuộc gọi; 전화번호 là số điện thoại.",
    ],
  },
  {
    id: "VL-01-033",
    lesson: 1,
    lessons: [1],
    order: 32,
    level: "beginner-1",
    word: "주부",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["người nội trợ"],
    summary: "Người nội trợ",
    pronunciation: "주부",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["주부"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 38,
        meaning: "người nội trợ",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "người nội trợ",
        explanation: "Nghĩa trong bài giới thiệu: người nội trợ.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "주부는",
          vietnamese: "người nội trợ (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "가정주부",
        vietnamese: "người nội trợ",
      },
    ],
    examples: [
      {
        korean: "제 어머니는 주부입니다.",
        vietnamese: "Mẹ tôi là người nội trợ.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "제 누나는 주부입니다.",
        vietnamese: "Chị tôi là người nội trợ.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "그분은 주부입니다.",
        vietnamese: "Vị ấy là người nội trợ.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Không nhầm 주부 với 직업 chỉ nghề nghiệp nói chung.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "주부 kết hợp với 는: 주부는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
      {
        type: "important",
        title: "Phạm vi nghĩa",
        content:
          "Chỉ người phụ nữ đảm nhiệm việc nội trợ trong nghĩa truyền thống; 전업주부 thường chỉ người nội trợ toàn thời gian.",
      },
    ],
    commonMistakes: [
      {
        wrong: "주부은",
        correct: "주부는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Không nhầm 주부 với 직업 chỉ nghề nghiệp nói chung."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 어머니는 주부입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["주부", "người nội trợ"],
    audio: null,
    etymology: {
      hanja: "主婦",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: người nội trợ.",
      "Không nhầm 주부 với 직업 chỉ nghề nghiệp nói chung.",
    ],
  },
  {
    id: "VL-01-034",
    lesson: 1,
    lessons: [1, 9],
    order: 33,
    level: "beginner-1",
    word: "주소",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["địa chỉ"],
    summary: "Địa chỉ",
    pronunciation: "주소",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["주소"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 39,
        meaning: "địa chỉ",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
      {
        sheet: "09 Nhà cửa",
        row: 59,
        meaning: "địa chỉ",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/9",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "địa chỉ",
        explanation: "Nghĩa trong bài giới thiệu: địa chỉ.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "주소는",
          vietnamese: "địa chỉ (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "주소를 쓰다",
        vietnamese: "viết địa chỉ",
      },
    ],
    examples: [
      {
        korean: "주소를 써 주세요.",
        vietnamese: "Hãy viết địa chỉ.",
        id: "EX-01",
        speechStyle: "polite",
      },
      {
        id: "EX-02",
        korean: "집 주소를 씁니다.",
        vietnamese: "Tôi viết địa chỉ nhà.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "주소가 무엇입니까?",
        vietnamese: "Địa chỉ là gì?",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "주소 là địa chỉ, 전화번호 là số điện thoại.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "주소 kết hợp với 는: 주소는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "주소은",
        correct: "주소는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["주소 là địa chỉ, 전화번호 là số điện thoại."],
    memoryTips: [
      {
        type: "sentence",
        content: "주소를 써 주세요.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["주소", "địa chỉ"],
    audio: null,
    etymology: {
      hanja: "住所",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: địa chỉ.",
      "주소 là địa chỉ, 전화번호 là số điện thoại.",
    ],
  },
  {
    id: "VL-01-035",
    lesson: 1,
    lessons: [1],
    order: 34,
    level: "beginner-1",
    word: "중국",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Trung Quốc"],
    summary: "Trung quốc",
    pronunciation: "중국",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["중국"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 40,
        meaning: "Trung Quốc",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Trung Quốc",
        explanation: "Nghĩa trong bài giới thiệu: Trung Quốc.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "중국은",
          vietnamese: "Trung Quốc (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "중국 사람",
        vietnamese: "người Trung Quốc",
      },
    ],
    examples: [
      {
        korean: "저는 중국에서 왔습니다.",
        vietnamese: "Tôi đến từ Trung Quốc.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "중국 사람입니다.",
        vietnamese: "Tôi là người Trung Quốc.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "중국에 친구가 있습니다.",
        vietnamese: "Tôi có bạn ở Trung Quốc.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "중국어 là tiếng Trung.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "중국 kết hợp với 은: 중국은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "중국는",
        correct: "중국은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["중국어 là tiếng Trung."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 중국에서 왔습니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["중국", "Trung Quốc"],
    audio: null,
    etymology: {
      hanja: "中國",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Trung Quốc.",
      "중국어 là tiếng Trung.",
    ],
  },
  {
    id: "VL-01-036",
    lesson: 1,
    lessons: [1, 10],
    order: 35,
    level: "beginner-1",
    word: "직업",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["nghề nghiệp"],
    summary: "Nghề nghiệp",
    pronunciation: "지겁",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["직업"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=83178",
        scope: "Mục từ: nghĩa chính, loại từ, phát âm, Hanja",
        verification: "Đã đối chiếu mục từ trực tiếp trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 41,
        meaning: "nghề nghiệp",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
      {
        sheet: "10 Gia đình",
        row: 62,
        meaning: "nghề nghiệp",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/10",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: null,
        fullVerification: false,
        dictionaryPronunciation: "지겁",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=83178",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "nghề nghiệp",
        explanation: "Nghĩa trong bài giới thiệu: nghề nghiệp.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "직업은",
          vietnamese: "nghề nghiệp (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "직업을 묻다",
        vietnamese: "hỏi nghề nghiệp",
      },
    ],
    examples: [
      {
        korean: "직업이 무엇입니까?",
        vietnamese: "Nghề nghiệp của bạn là gì?",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "직업을 소개합니다.",
        vietnamese: "Tôi giới thiệu nghề nghiệp của mình.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "제 직업은 교사입니다.",
        vietnamese: "Nghề của tôi là giáo viên.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "직업 chỉ nghề; 회사 chỉ công ty.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "직업 kết hợp với 은: 직업은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đã đối chiếu mục từ",
        content: "Nối âm: ㄱ cuối 직 chuyển sang âm tiết 업.",
      },
    ],
    commonMistakes: [
      {
        wrong: "직업는",
        correct: "직업은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["직업 chỉ nghề; 회사 chỉ công ty."],
    memoryTips: [
      {
        type: "sentence",
        content: "직업이 무엇입니까?",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["직업", "nghề nghiệp"],
    audio: null,
    etymology: {
      hanja: "職業",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: nghề nghiệp.",
      "직업 chỉ nghề; 회사 chỉ công ty.",
    ],
  },
  {
    id: "VL-01-037",
    lesson: 1,
    lessons: [1],
    order: 36,
    level: "beginner-1",
    word: "태국",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Thái Lan"],
    summary: "Thái lan",
    pronunciation: "태국",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["태국"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 42,
        meaning: "Thái Lan",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Thái Lan",
        explanation: "Nghĩa trong bài giới thiệu: Thái Lan.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "태국은",
          vietnamese: "Thái Lan (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "태국 사람",
        vietnamese: "người Thái Lan",
      },
    ],
    examples: [
      {
        korean: "제 친구는 태국 사람입니다.",
        vietnamese: "Bạn tôi là người Thái Lan.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "태국에서 왔습니다.",
        vietnamese: "Tôi đến từ Thái Lan.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "태국에 갑니다.",
        vietnamese: "Tôi đi Thái Lan.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Không nhầm với 태국어, tiếng Thái.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "태국 kết hợp với 은: 태국은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "태국는",
        correct: "태국은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Không nhầm với 태국어, tiếng Thái."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 친구는 태국 사람입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["태국", "Thái Lan"],
    audio: null,
    etymology: {
      hanja: "泰國",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Thái Lan.",
      "Không nhầm với 태국어, tiếng Thái.",
    ],
  },
  {
    id: "VL-01-038",
    lesson: 1,
    lessons: [1],
    order: 37,
    level: "beginner-1",
    word: "프랑스",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Pháp"],
    summary: "Pháp",
    pronunciation: "프랑스",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["프랑스"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 43,
        meaning: "Pháp",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Pháp",
        explanation: "Nghĩa trong bài giới thiệu: Pháp.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "프랑스는",
          vietnamese: "Pháp (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "프랑스 사람",
        vietnamese: "người Pháp",
      },
    ],
    examples: [
      {
        korean: "저는 프랑스에서 왔습니다.",
        vietnamese: "Tôi đến từ Pháp.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "프랑스 사람을 만났습니다.",
        vietnamese: "Tôi đã gặp một người Pháp.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "프랑스에서 공부합니다.",
        vietnamese: "Tôi học ở Pháp.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "프랑스어 là tiếng Pháp.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "프랑스 kết hợp với 는: 프랑스는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "프랑스은",
        correct: "프랑스는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["프랑스어 là tiếng Pháp."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 프랑스에서 왔습니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["프랑스", "Pháp"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Pháp.",
      "프랑스어 là tiếng Pháp.",
    ],
  },
  {
    id: "VL-01-039",
    lesson: 1,
    lessons: [1],
    order: 38,
    level: "beginner-1",
    word: "필리핀",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Philippines"],
    summary: "Philippines",
    pronunciation: "필리핀",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["필리핀"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 44,
        meaning: "Philippines",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Philippines",
        explanation: "Nghĩa trong bài giới thiệu: Philippines.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "필리핀은",
          vietnamese: "Philippines (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "필리핀 사람",
        vietnamese: "người Philippines",
      },
    ],
    examples: [
      {
        korean: "제 친구는 필리핀 사람입니다.",
        vietnamese: "Bạn tôi là người Philippines.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "필리핀에서 왔습니다.",
        vietnamese: "Tôi đến từ Philippines.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "필리핀에 친구가 있습니다.",
        vietnamese: "Tôi có bạn ở Philippines.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Tên quốc gia kết thúc có 받침 ㄴ.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "필리핀 kết hợp với 은: 필리핀은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "필리핀는",
        correct: "필리핀은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Tên quốc gia kết thúc có 받침 ㄴ."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 친구는 필리핀 사람입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["필리핀", "Philippines"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Philippines.",
      "Tên quốc gia kết thúc có 받침 ㄴ.",
    ],
  },
  {
    id: "VL-01-040",
    lesson: 1,
    lessons: [1],
    order: 39,
    level: "beginner-1",
    word: "학과",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["khoa, ngành"],
    summary: "Khoa, ngành",
    pronunciation: "학꽈",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["학과"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 45,
        meaning: "khoa, ngành",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "khoa, ngành",
        explanation: "Nghĩa trong bài giới thiệu: khoa, ngành.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "학과는",
          vietnamese: "khoa, ngành (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "학과를 소개하다",
        vietnamese: "giới thiệu ngành học",
      },
    ],
    examples: [
      {
        korean: "학과가 무엇입니까?",
        vietnamese: "Bạn học ngành gì?",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "학과를 소개합니다.",
        vietnamese: "Tôi giới thiệu khoa của mình.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "어느 학과 학생입니까?",
        vietnamese: "Bạn là sinh viên khoa nào?",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Tùy cơ cấu trường, 학과 có thể chỉ khoa hoặc ngành.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "학과 kết hợp với 는: 학과는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đề xuất cần kiểm chứng",
        content: "Âm căng ㄱ thành ㄲ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "학과은",
        correct: "학과는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Tùy cơ cấu trường, 학과 có thể chỉ khoa hoặc ngành."],
    memoryTips: [
      {
        type: "sentence",
        content: "학과가 무엇입니까?",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["학과", "khoa, ngành"],
    audio: null,
    etymology: {
      hanja: "學科",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: khoa, ngành.",
      "Tùy cơ cấu trường, 학과 có thể chỉ khoa hoặc ngành.",
    ],
  },
  {
    id: "VL-01-041",
    lesson: 1,
    lessons: [1],
    order: 40,
    level: "beginner-1",
    word: "학번",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["mã sinh viên"],
    summary: "Mã sinh viên",
    pronunciation: "학뻔",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["학번"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=84321",
        scope: "Mục từ: nghĩa chính, loại từ, phát âm, Hanja",
        verification: "Đã đối chiếu mục từ trực tiếp trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 46,
        meaning: "mã sinh viên",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: null,
        fullVerification: false,
        dictionaryPronunciation: "학뻔",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=84321",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "mã sinh viên",
        explanation: "Nghĩa trong bài giới thiệu: mã sinh viên.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "학번은",
          vietnamese: "mã sinh viên (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "학번을 쓰다",
        vietnamese: "viết mã sinh viên",
      },
    ],
    examples: [
      {
        korean: "학번을 알려 주세요.",
        vietnamese: "Hãy cho tôi biết mã sinh viên.",
        id: "EX-01",
        speechStyle: "polite",
      },
      {
        id: "EX-02",
        korean: "학번을 씁니다.",
        vietnamese: "Tôi ghi mã sinh viên.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "학번이 무엇입니까?",
        vietnamese: "Mã sinh viên là gì?",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "학번 không phải số năm học; 학년 chỉ năm/lớp học.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "학번 kết hợp với 은: 학번은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đã đối chiếu mục từ",
        content: "Âm căng ㅂ thành ㅃ.",
      },
      {
        type: "important",
        title: "Nghĩa mở rộng đã đối chiếu",
        content:
          "Ngoài mã sinh viên, 학번 còn có thể chỉ khóa/năm nhập học. Không đồng nhất với 학년.",
      },
    ],
    commonMistakes: [
      {
        wrong: "학번는",
        correct: "학번은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["학번 không phải số năm học; 학년 chỉ năm/lớp học."],
    memoryTips: [
      {
        type: "sentence",
        content: "학번을 알려 주세요.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["학번", "mã sinh viên"],
    audio: null,
    etymology: {
      hanja: "學番",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: mã sinh viên.",
      "학번 không phải số năm học; 학년 chỉ năm/lớp học.",
    ],
  },
  {
    id: "VL-01-001",
    lesson: 1,
    lessons: [1],
    order: 41,
    level: "beginner-1",
    word: "학생",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["học sinh"],
    summary: "Học sinh",
    pronunciation: "학쌩",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["학생"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 47,
        meaning: "học sinh",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: "학쌩",
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    description: [
      "Nghĩa trong bài giới thiệu: học sinh.",
      "학생 có thể chỉ người đang học nói chung, không chỉ học sinh phổ thông.",
    ],
    examples: [
      {
        korean: "저는 학생입니다.",
        vietnamese: "Tôi là học sinh.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "학생이 교실에 있습니다.",
        vietnamese: "Học sinh đang ở trong lớp.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "학생 두 명이 공부합니다.",
        vietnamese: "Hai học sinh đang học.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    collocations: [
      {
        korean: "학생이 되다",
        vietnamese: "trở thành học sinh/sinh viên",
      },
    ],
    relatedWords: [
      {
        word: "대학생",
        relation: "Sinh viên",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "학생 có thể chỉ người đang học nói chung, không chỉ học sinh phổ thông.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "학생 kết hợp với 은: 학생은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đề xuất cần kiểm chứng",
        content: "Âm căng ㅅ thành ㅆ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
      {
        type: "important",
        title: "Phạm vi nghĩa",
        content:
          "학생 có thể chỉ học sinh hoặc sinh viên tùy ngữ cảnh; 대학생 chỉ sinh viên đại học.",
      },
    ],
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "học sinh",
        explanation: "Nghĩa trong bài giới thiệu: học sinh.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "학생은",
          vietnamese: "học sinh (chủ đề)",
        },
      },
    ],
    conjugations: [],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    commonMistakes: [
      {
        wrong: "학생는",
        correct: "학생은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: [
      "학생 có thể chỉ người đang học nói chung, không chỉ học sinh phổ thông.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 학생입니다.",
      },
    ],
    searchKeywords: ["학생", "học sinh"],
    audio: null,
    etymology: {
      hanja: "學生",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
  },
  {
    id: "VL-01-042",
    lesson: 1,
    lessons: [1],
    order: 42,
    level: "beginner-1",
    word: "학생증",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["thẻ học sinh", "thẻ sinh viên"],
    summary: "Thẻ học sinh/sinh viên",
    pronunciation: "학쌩쯩",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["학생증"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 48,
        meaning: "thẻ sinh viên",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "thẻ học sinh/sinh viên",
        explanation: "Thẻ xác nhận tư cách học sinh hoặc sinh viên.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "학생증은",
          vietnamese: "thẻ sinh viên (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "학생증을 보여 주다",
        vietnamese: "cho xem thẻ học sinh/sinh viên",
      },
    ],
    examples: [
      {
        korean: "학생증이 있습니다.",
        vietnamese: "Tôi có thẻ học sinh/sinh viên.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "학생증을 보여 주십시오.",
        vietnamese: "Xin hãy cho xem thẻ học sinh/sinh viên.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "학생증을 잃어버렸습니다.",
        vietnamese: "Tôi đã làm mất thẻ học sinh/sinh viên.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "증 trong 학생증 chỉ giấy/thẻ chứng nhận.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "학생증 kết hợp với 은: 학생증은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đề xuất cần kiểm chứng",
        content: "Âm căng trong từ ghép; cần đối chiếu mục từ trực tiếp.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "학생증는",
        correct: "학생증은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["증 trong 학생증 chỉ giấy/thẻ chứng nhận."],
    memoryTips: [
      {
        type: "sentence",
        content: "학생증이 있습니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["학생증", "thẻ sinh viên"],
    audio: null,
    etymology: {
      hanja: "學生證",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: thẻ sinh viên.",
      "증 trong 학생증 chỉ giấy/thẻ chứng nhận.",
    ],
  },
  {
    id: "VL-01-043",
    lesson: 1,
    lessons: [1],
    order: 43,
    level: "beginner-1",
    word: "한국",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Hàn Quốc"],
    summary: "Hàn quốc",
    pronunciation: "한국",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["한국"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 49,
        meaning: "Hàn Quốc",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Hàn Quốc",
        explanation: "Nghĩa trong bài giới thiệu: Hàn Quốc.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "한국은",
          vietnamese: "Hàn Quốc (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "한국 사람",
        vietnamese: "người Hàn Quốc",
      },
    ],
    examples: [
      {
        korean: "제 친구는 한국 사람입니다.",
        vietnamese: "Bạn tôi là người Hàn Quốc.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "한국에서 공부합니다.",
        vietnamese: "Tôi học ở Hàn Quốc.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "한국에 갑니다.",
        vietnamese: "Tôi đi Hàn Quốc.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "한국어 chỉ tiếng Hàn, không phải người Hàn.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "한국 kết hợp với 은: 한국은. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "한국는",
        correct: "한국은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["한국어 chỉ tiếng Hàn, không phải người Hàn."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 친구는 한국 사람입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["한국", "Hàn Quốc"],
    audio: null,
    etymology: {
      hanja: "韓國",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Hàn Quốc.",
      "한국어 chỉ tiếng Hàn, không phải người Hàn.",
    ],
  },
  {
    id: "VL-01-044",
    lesson: 1,
    lessons: [1],
    order: 44,
    level: "beginner-1",
    word: "한국어",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["tiếng Hàn"],
    summary: "Tiếng hàn",
    pronunciation: "한구거",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["한국어"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 50,
        meaning: "tiếng Hàn",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "tiếng Hàn",
        explanation: "Nghĩa trong bài giới thiệu: tiếng Hàn.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "한국어는",
          vietnamese: "tiếng Hàn (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "한국어를 공부하다",
        vietnamese: "học tiếng Hàn",
      },
    ],
    examples: [
      {
        korean: "저는 한국어를 공부합니다.",
        vietnamese: "Tôi học tiếng Hàn.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "한국어를 배웁니다.",
        vietnamese: "Tôi học tiếng Hàn.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "한국어 책을 읽습니다.",
        vietnamese: "Tôi đọc sách tiếng Hàn.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "한국어 và 한국말 đều có thể chỉ tiếng Hàn.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "한국어 kết hợp với 는: 한국어는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Phát âm – đề xuất cần kiểm chứng",
        content: "Nối âm ㄱ sang âm tiết 어.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "한국어은",
        correct: "한국어는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["한국어 và 한국말 đều có thể chỉ tiếng Hàn."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 한국어를 공부합니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["한국어", "tiếng Hàn"],
    audio: null,
    etymology: {
      hanja: "韓國語",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: tiếng Hàn.",
      "한국어 và 한국말 đều có thể chỉ tiếng Hàn.",
    ],
  },
  {
    id: "VL-01-045",
    lesson: 1,
    lessons: [1],
    order: 45,
    level: "beginner-1",
    word: "한국어과",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["khoa tiếng Hàn"],
    summary: "Khoa tiếng hàn",
    pronunciation: "한구거꽈",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["한국어과"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 51,
        meaning: "khoa tiếng Hàn",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "khoa tiếng Hàn",
        explanation: "Nghĩa trong bài giới thiệu: khoa tiếng Hàn.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "한국어과는",
          vietnamese: "khoa tiếng Hàn (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "한국어과 학생",
        vietnamese: "sinh viên ngành tiếng Hàn",
      },
    ],
    examples: [
      {
        korean: "저는 한국어과 학생입니다.",
        vietnamese: "Tôi là sinh viên ngành tiếng Hàn.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "한국어과에서 공부합니다.",
        vietnamese: "Tôi học ở khoa tiếng Hàn.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "한국어과 학생이 많습니다.",
        vietnamese: "Có nhiều sinh viên khoa tiếng Hàn.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Tên ngành học không đồng nghĩa với tên ngôn ngữ.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "한국어과 kết hợp với 는: 한국어과는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "한국어과은",
        correct: "한국어과는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["Tên ngành học không đồng nghĩa với tên ngôn ngữ."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 한국어과 학생입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["한국어과", "khoa tiếng Hàn"],
    audio: null,
    etymology: null,
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: khoa tiếng Hàn.",
      "Tên ngành học không đồng nghĩa với tên ngôn ngữ.",
    ],
  },
  {
    id: "VL-01-046",
    lesson: 1,
    lessons: [1],
    order: 46,
    level: "beginner-1",
    word: "호주",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["Úc"],
    summary: "Úc",
    pronunciation: "호주",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["호주"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 52,
        meaning: "Úc",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "Úc",
        explanation: "Nghĩa trong bài giới thiệu: Úc.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "호주는",
          vietnamese: "Úc (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "호주 사람",
        vietnamese: "người Úc",
      },
    ],
    examples: [
      {
        korean: "저는 호주에서 왔습니다.",
        vietnamese: "Tôi đến từ Úc.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "호주 사람입니다.",
        vietnamese: "Tôi là người Úc.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "호주에 친구가 있습니다.",
        vietnamese: "Tôi có bạn ở Úc.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "오스트레일리아 cũng là tên gọi nước Úc.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "호주 kết hợp với 는: 호주는. Viết liền trợ từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "호주은",
        correct: "호주는",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["오스트레일리아 cũng là tên gọi nước Úc."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 호주에서 왔습니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["호주", "Úc"],
    audio: null,
    etymology: {
      hanja: "濠洲",
    },
    grammarProperties: {
      batchim: false,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: Úc.",
      "오스트레일리아 cũng là tên gọi nước Úc.",
    ],
  },
  {
    id: "VL-01-047",
    lesson: 1,
    lessons: [1],
    order: 47,
    level: "beginner-1",
    word: "회사원",
    type: "noun",
    typeLabel: "Danh từ",
    meaning: ["nhân viên công ty"],
    summary: "Nhân viên công ty",
    pronunciation: "회사원",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한글 맞춤법 제41항",
        url: "https://korean.go.kr/kornorms/m/m_regltn.do",
        scope: "Viết liền trợ từ",
        verification: "Đối chiếu quy tắc chung",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["회사원"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=88134",
        scope: "Mục từ: nghĩa chính, loại từ, phát âm, Hanja",
        verification: "Đã đối chiếu mục từ trực tiếp trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 53,
        meaning: "nhân viên công ty",
        type: "Danh từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: null,
        fullVerification: false,
        dictionaryPronunciation: "회ː사원 / 훼ː사원",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=88134",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "nhân viên công ty",
        explanation: "Nghĩa trong bài giới thiệu: nhân viên công ty.",
      },
    ],
    sentencePatterns: [
      {
        formula: "N + 은/는",
        description: "Đánh dấu chủ đề khi phù hợp ngữ cảnh.",
        example: {
          korean: "회사원은",
          vietnamese: "nhân viên công ty (chủ đề)",
        },
      },
    ],
    conjugations: [],
    collocations: [
      {
        korean: "회사원으로 일하다",
        vietnamese: "làm nhân viên công ty",
      },
    ],
    examples: [
      {
        korean: "제 형은 회사원입니다.",
        vietnamese: "Anh tôi là nhân viên công ty.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "제 친구는 회사원입니다.",
        vietnamese: "Bạn tôi là nhân viên công ty.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "회사원이 회사에서 일합니다.",
        vietnamese: "Nhân viên công ty làm việc ở công ty.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "회사 là công ty; 회사원 là người làm việc ở công ty.",
      },
      {
        type: "important",
        title: "Trợ từ chủ đề",
        content: "회사원 kết hợp với 은: 회사원은. Viết liền trợ từ.",
      },
    ],
    commonMistakes: [
      {
        wrong: "회사원는",
        correct: "회사원은",
        reason: "Chọn 은 nếu có 받침, 는 nếu không có 받침.",
      },
    ],
    keyTakeaways: ["회사 là công ty; 회사원 là người làm việc ở công ty."],
    memoryTips: [
      {
        type: "sentence",
        content: "제 형은 회사원입니다.",
      },
    ],
    grammarRefs: ["GL-01-003", "GL-01-001"],
    searchKeywords: ["회사원", "nhân viên công ty"],
    audio: null,
    etymology: {
      hanja: "會社員",
    },
    grammarProperties: {
      batchim: true,
    },
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: nhân viên công ty.",
      "회사 là công ty; 회사원 là người làm việc ở công ty.",
    ],
  },
  {
    id: "VL-01-048",
    lesson: 1,
    lessons: [1, 10],
    order: 48,
    level: "beginner-1",
    word: "나",
    type: "pronoun",
    typeLabel: "Đại từ",
    meaning: ["tôi (thân mật)"],
    summary: "Tôi (thân mật)",
    pronunciation: "나",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["나"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 54,
        meaning: "tôi (thân mật)",
        type: "Đại từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
      {
        sheet: "10 Gia đình",
        row: 74,
        meaning: "tôi (thân mật)",
        type: "Đại từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/10",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
        usageReview: "editorial",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "tôi (thân mật)",
        explanation: "Nghĩa trong bài giới thiệu: tôi (thân mật).",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "나는",
        vietnamese: "tôi (chủ đề)",
      },
    ],
    examples: [
      {
        korean: "나는 학생이야.",
        vietnamese: "Tôi là học sinh.",
        id: "EX-01",
        speechStyle: "informal",
      },
      {
        id: "EX-02",
        korean: "나는 베트남 사람이야.",
        vietnamese: "Tôi là người Việt Nam.",
        speechStyle: "informal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "나도 학생이야.",
        vietnamese: "Tôi cũng là học sinh.",
        speechStyle: "informal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "Dùng trong quan hệ thân mật; với người cần lịch sự ưu tiên 저.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
      {
        type: "important",
        title: "Trợ từ",
        content: "나 + 가 → 내가; 나의 → 내. 나는, 나를 giữ nguyên 나.",
      },
    ],
    commonMistakes: [
      {
        wrong: "나가 학생이야.",
        correct: "내가 학생이야.",
        reason: "Đại từ 나 khi kết hợp với 가 có dạng 내가.",
        errorType: "usage",
      },
    ],
    keyTakeaways: [
      "Dùng trong quan hệ thân mật; với người cần lịch sự ưu tiên 저.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "나는 학생이야.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["나", "tôi (thân mật)"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: tôi (thân mật).",
      "Dùng trong quan hệ thân mật; với người cần lịch sự ưu tiên 저.",
    ],
  },
  {
    id: "VL-01-049",
    lesson: 1,
    lessons: [1],
    order: 49,
    level: "beginner-1",
    word: "저",
    type: "pronoun",
    typeLabel: "Đại từ",
    meaning: ["tôi (khiêm nhường)"],
    summary: "Tôi (khiêm nhường)",
    pronunciation: "저",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["저"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=44506",
        scope: "Dạng đại từ khiêm nhường và sở hữu",
        verification: "Đối chiếu kết quả mục từ trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 55,
        meaning: "tôi (khiêm nhường)",
        type: "Đại từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: null,
        fullVerification: false,
        dictionaryPronunciation: "저",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=44506",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "dictionary-verified-current-turn",
        usageReview: "dictionary-supported",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "tôi (khiêm nhường)",
        explanation: "Nghĩa trong bài giới thiệu: tôi (khiêm nhường).",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "저는",
        vietnamese: "tôi (chủ đề)",
      },
    ],
    examples: [
      {
        korean: "저는 베트남 사람입니다.",
        vietnamese: "Tôi là người Việt Nam.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "저는 한국어를 배웁니다.",
        vietnamese: "Tôi học tiếng Hàn.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "제가 민수입니다.",
        vietnamese: "Tôi là Minsu.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "저 là đại từ khiêm nhường; 저 + 가 thành 제가.",
      },
    ],
    commonMistakes: [
      {
        wrong: "저가 학생입니다.",
        correct: "제가 학생입니다.",
        reason: "Đại từ khiêm nhường 저 kết hợp với 가 thành 제가.",
        errorType: "usage",
      },
    ],
    keyTakeaways: ["저 là đại từ khiêm nhường; 저 + 가 thành 제가."],
    memoryTips: [
      {
        type: "sentence",
        content: "저는 베트남 사람입니다.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["저", "tôi (khiêm nhường)"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: tôi (khiêm nhường).",
      "저 là đại từ khiêm nhường; 저 + 가 thành 제가.",
    ],
  },
  {
    id: "VL-01-050",
    lesson: 1,
    lessons: [1],
    order: 50,
    level: "beginner-1",
    word: "제",
    type: "pronoun",
    typeLabel: "Đại từ",
    meaning: ["của tôi (khiêm nhường)"],
    summary: "Của tôi (khiêm nhường)",
    pronunciation: "제",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["제"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=75826",
        scope: "Dạng đại từ khiêm nhường và sở hữu",
        verification: "Đối chiếu kết quả mục từ trong lượt này",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 56,
        meaning: "của tôi (khiêm nhường)",
        type: "Đại từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "partial",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "dictionary-verified",
        dictionaryEntryChecked: true,
        previousPronunciation: null,
        fullVerification: false,
        dictionaryPronunciation: "제",
        dictionaryUrl:
          "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=44506",
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "dictionary-verified-current-turn",
        usageReview: "dictionary-supported",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "của tôi (khiêm nhường)",
        explanation: "Nghĩa trong bài giới thiệu: của tôi (khiêm nhường).",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "제 이름",
        vietnamese: "tên của tôi",
      },
    ],
    examples: [
      {
        korean: "제 이름은 민수입니다.",
        vietnamese: "Tên tôi là Minsu.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "제 친구는 학생입니다.",
        vietnamese: "Bạn tôi là học sinh.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "제 직업은 의사입니다.",
        vietnamese: "Nghề của tôi là bác sĩ.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "Trong 제 이름, 제 là dạng rút gọn của 저의. Khi kết hợp với trợ từ chủ ngữ 가, 저 trở thành 제가.",
      },
      {
        type: "important",
        title: "Phân biệt",
        content:
          "제 이름 = 저의 이름; 제가 = 저 + 가, không phân tích là sở hữu 제 + 가.",
      },
    ],
    commonMistakes: [],
    keyTakeaways: [
      "Trong 제 이름, 제 là dạng rút gọn của 저의. Khi kết hợp với trợ từ chủ ngữ 가, 저 trở thành 제가.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "제 이름은 민수입니다.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["제", "của tôi (khiêm nhường)"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: của tôi (khiêm nhường).",
      "Trong 제 이름, 제 là dạng rút gọn của 저의. Khi kết hợp với trợ từ chủ ngữ 가, 저 trở thành 제가.",
    ],
  },
  {
    id: "VL-01-051",
    lesson: 1,
    lessons: [1],
    order: 51,
    level: "beginner-1",
    word: "이",
    type: "determiner",
    typeLabel: "Định từ",
    meaning: ["này"],
    summary: "Này",
    pronunciation: "이",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["이"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 57,
        meaning: "này",
        type: "Định từ",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      senseReview: "pending",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
        usageReview: "editorial",
      },
    },
    possibleRelatedEntryIds: ["VL-04-071"],
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "này",
        explanation: "Nghĩa trong bài giới thiệu: này.",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "이 사람",
        vietnamese: "người này",
      },
    ],
    examples: [
      {
        korean: "이 사람은 제 친구입니다.",
        vietnamese: "Người này là bạn tôi.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "이 책은 제 책입니다.",
        vietnamese: "Quyển sách này là sách của tôi.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "이 학생은 민수입니다.",
        vietnamese: "Học sinh này là Minsu.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "이 ở đây là định từ chỉ vật/người gần người nói, không phải trợ từ chủ ngữ 이.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "이사람",
        correct: "이 사람",
        reason: "Định từ 이 viết tách khỏi danh từ.",
        errorType: "usage",
      },
    ],
    keyTakeaways: [
      "이 ở đây là định từ chỉ vật/người gần người nói, không phải trợ từ chủ ngữ 이.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "이 사람은 제 친구입니다.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["이", "này"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: này.",
      "이 ở đây là định từ chỉ vật/người gần người nói, không phải trợ từ chủ ngữ 이.",
    ],
  },
  {
    id: "VL-01-052",
    lesson: 1,
    lessons: [1],
    order: 52,
    level: "beginner-1",
    word: "씨",
    type: "dependent-noun",
    typeLabel: "Danh từ phụ thuộc",
    meaning: ["anh/chị (sau tên)"],
    summary: "Anh/chị (sau tên)",
    pronunciation: "씨",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["씨"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 58,
        meaning: "anh/chị (sau tên)",
        type: "Danh từ phụ thuộc",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
        usageReview: "editorial",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "anh/chị (sau tên)",
        explanation: "Nghĩa trong bài giới thiệu: anh/chị (sau tên).",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "민수 씨",
        vietnamese: "anh/chị Minsu",
      },
    ],
    examples: [
      {
        korean: "민수 씨는 학생입니까?",
        vietnamese: "Minsu là học sinh phải không?",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "수진 씨는 한국 사람입니다.",
        vietnamese: "Sujin là người Hàn Quốc.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "민수 씨, 어디에 갑니까?",
        vietnamese: "Minsu, bạn đi đâu?",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "Viết cách sau tên; dùng tùy quan hệ, không phải cách xưng hô kính trọng cho mọi người lớn tuổi.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [
      {
        wrong: "민수씨",
        correct: "민수 씨",
        reason: "Danh từ phụ thuộc 씨 dùng sau tên người được viết tách.",
        errorType: "usage",
      },
    ],
    keyTakeaways: [
      "Viết cách sau tên; dùng tùy quan hệ, không phải cách xưng hô kính trọng cho mọi người lớn tuổi.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "민수 씨는 학생입니까?",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["씨", "anh/chị (sau tên)"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: anh/chị (sau tên).",
      "Viết cách sau tên; dùng tùy quan hệ, không phải cách xưng hô kính trọng cho mọi người lớn tuổi.",
    ],
  },
  {
    id: "VL-01-053",
    lesson: 1,
    lessons: [1],
    order: 53,
    level: "beginner-1",
    word: "네",
    type: "interjection",
    typeLabel: "Thán từ",
    meaning: ["vâng"],
    summary: "Vâng",
    pronunciation: "네",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        lookup: ["네"],
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=17294",
        verification:
          "Đã đối chiếu mục từ cho nội dung trọng tâm; không xác nhận toàn bộ ví dụ biên soạn.",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 59,
        meaning: "vâng",
        type: "Biểu hiện giao tiếp",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      senseReview: "pending",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: true,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
        usageReview: "editorial",
      },
    },
    possibleRelatedEntryIds: ["VL-05-030"],
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "vâng",
        explanation: "Nghĩa trong bài giới thiệu: vâng.",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "네, 맞습니다.",
        vietnamese: "vâng, đúng vậy",
      },
    ],
    examples: [
      {
        korean: "네, 저는 학생입니다.",
        vietnamese: "Vâng, tôi là học sinh.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "네, 맞습니다.",
        vietnamese: "Vâng, đúng vậy.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "네, 알겠습니다.",
        vietnamese: "Vâng, tôi hiểu rồi.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "Dùng để đáp lời hoặc xác nhận; không phải lúc nào cũng đồng nghĩa với sự đồng ý hoàn toàn.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [],
    keyTakeaways: [
      "Dùng để đáp lời hoặc xác nhận; không phải lúc nào cũng đồng nghĩa với sự đồng ý hoàn toàn.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "네, 저는 학생입니다.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["네", "vâng"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: vâng.",
      "Dùng để đáp lời hoặc xác nhận; không phải lúc nào cũng đồng nghĩa với sự đồng ý hoàn toàn.",
    ],
    koreanType: "감탄사",
  },
  {
    id: "VL-01-054",
    lesson: 1,
    lessons: [1],
    order: 54,
    level: "beginner-1",
    word: "반갑습니다",
    type: "expression",
    typeLabel: "Biểu hiện giao tiếp",
    meaning: ["rất vui được gặp"],
    summary: "Rất vui được gặp",
    pronunciation: "반갑씀니다",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["반갑습니다"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=70861",
        scope: "Mục từ hoặc từ gốc liên quan",
        verification:
          "Đã tìm thấy mục từ; chưa kiểm định toàn bộ nội dung biên soạn",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 60,
        meaning: "rất vui được gặp",
        type: "Biểu hiện giao tiếp",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "rất vui được gặp",
        explanation: "Nghĩa trong bài giới thiệu: rất vui được gặp.",
      },
    ],
    sentencePatterns: [],
    conjugations: [
      {
        type: "Lịch sự",
        formula: "-아/어요",
        result: "반가워요",
      },
      {
        type: "Trang trọng",
        formula: "-습니다",
        result: "반갑습니다",
      },
    ],
    collocations: [
      {
        korean: "만나서 반갑습니다.",
        vietnamese: "Rất vui được gặp bạn.",
      },
    ],
    examples: [
      {
        korean: "안녕하십니까? 만나서 반갑습니다.",
        vietnamese: "Xin chào. Rất vui được gặp bạn.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "만나서 반갑습니다.",
        vietnamese: "Rất vui được gặp bạn.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "여러분, 반갑습니다.",
        vietnamese: "Rất vui được gặp mọi người.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "반갑다 là tính từ bất quy tắc ㅂ: 반가워요, nhưng 반갑습니다 giữ ㅂ.",
      },
      {
        type: "important",
        title: "Phát âm – đề xuất cần kiểm chứng",
        content: "ㅅ thành ㅆ sau ㅂ; ㅂ trước ㄴ trong 습니다 đọc thành ㅁ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [],
    keyTakeaways: [
      "반갑다 là tính từ bất quy tắc ㅂ: 반가워요, nhưng 반갑습니다 giữ ㅂ.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "안녕하십니까? 만나서 반갑습니다.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["반갑습니다", "rất vui được gặp"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: rất vui được gặp.",
      "반갑다 là tính từ bất quy tắc ㅂ: 반가워요, nhưng 반갑습니다 giữ ㅂ.",
    ],
  },
  {
    id: "VL-01-055",
    lesson: 1,
    lessons: [1],
    order: 55,
    level: "beginner-1",
    word: "아니요",
    type: "interjection",
    typeLabel: "Thán từ",
    meaning: ["không"],
    summary: "Không",
    pronunciation: "아니요",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        lookup: ["아니요"],
        url: "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=17189",
        verification:
          "Đã đối chiếu mục từ cho nội dung trọng tâm; không xác nhận toàn bộ ví dụ biên soạn.",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 61,
        meaning: "không",
        type: "Biểu hiện giao tiếp",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: true,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
        usageReview: "editorial",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "không",
        explanation: "Nghĩa trong bài giới thiệu: không.",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "아니요, 아닙니다.",
        vietnamese: "Không, không phải.",
      },
    ],
    examples: [
      {
        korean: "아니요, 저는 회사원입니다.",
        vietnamese: "Không, tôi là nhân viên công ty.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "아니요, 학생이 아닙니다.",
        vietnamese: "Không, tôi không phải học sinh.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "아니요, 한국 사람이 아닙니다.",
        vietnamese: "Không, tôi không phải người Hàn Quốc.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "아니요 là lời đáp phủ định; 아니다 là vị từ phủ định danh từ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [],
    keyTakeaways: [
      "아니요 là lời đáp phủ định; 아니다 là vị từ phủ định danh từ.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "아니요, 저는 회사원입니다.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["아니요", "không"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: không.",
      "아니요 là lời đáp phủ định; 아니다 là vị từ phủ định danh từ.",
    ],
    koreanType: "감탄사",
  },
  {
    id: "VL-01-056",
    lesson: 1,
    lessons: [1],
    order: 56,
    level: "beginner-1",
    word: "안녕하세요",
    type: "expression",
    typeLabel: "Biểu hiện giao tiếp",
    meaning: ["xin chào"],
    summary: "Xin chào",
    pronunciation: "안녕하세요",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["안녕하세요"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=72523",
        scope: "Mục từ hoặc từ gốc liên quan",
        verification:
          "Đã tìm thấy mục từ; chưa kiểm định toàn bộ nội dung biên soạn",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 62,
        meaning: "xin chào",
        type: "Biểu hiện giao tiếp",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "xin chào",
        explanation: "Nghĩa trong bài giới thiệu: xin chào.",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "안녕하세요, 선생님.",
        vietnamese: "Em chào thầy/cô.",
      },
    ],
    examples: [
      {
        korean: "안녕하세요? 저는 민수입니다.",
        vietnamese: "Xin chào, tôi là Minsu.",
        id: "EX-01",
        speechStyle: "formal",
        speechStyleNote:
          "Hội thoại có nhiều mức độ; speechStyle chỉ mức độ câu cuối.",
      },
      {
        id: "EX-02",
        korean: "선생님, 안녕하세요?",
        vietnamese: "Em chào thầy/cô ạ.",
        speechStyle: "polite",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "안녕하세요? 저는 수진이에요.",
        vietnamese: "Xin chào, tôi là Sujin.",
        speechStyle: "polite",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Lời chào lịch sự thông dụng, không chỉ dùng buổi sáng.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [],
    keyTakeaways: ["Lời chào lịch sự thông dụng, không chỉ dùng buổi sáng."],
    memoryTips: [
      {
        type: "sentence",
        content: "안녕하세요? 저는 민수입니다.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["안녕하세요", "xin chào"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: xin chào.",
      "Lời chào lịch sự thông dụng, không chỉ dùng buổi sáng.",
    ],
  },
  {
    id: "VL-01-057",
    lesson: 1,
    lessons: [1],
    order: 57,
    level: "beginner-1",
    word: "안녕하십니까",
    type: "expression",
    typeLabel: "Biểu hiện giao tiếp",
    meaning: ["xin chào (trang trọng)"],
    summary: "Xin chào (trang trọng)",
    pronunciation: "안녕하심니까",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["안녕하십니까"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=72523",
        scope: "Mục từ hoặc từ gốc liên quan",
        verification:
          "Đã tìm thấy mục từ; chưa kiểm định toàn bộ nội dung biên soạn",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 63,
        meaning: "xin chào (trang trọng)",
        type: "Biểu hiện giao tiếp",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "xin chào (trang trọng)",
        explanation: "Nghĩa trong bài giới thiệu: xin chào (trang trọng).",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "안녕하십니까, 여러분.",
        vietnamese: "Xin chào mọi người.",
      },
    ],
    examples: [
      {
        korean: "안녕하십니까? 저는 대학생입니다.",
        vietnamese: "Xin chào. Tôi là sinh viên.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "안녕하십니까, 여러분?",
        vietnamese: "Xin chào mọi người.",
        speechStyle: "informal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "안녕하십니까? 제 이름은 민수입니다.",
        vietnamese: "Xin chào. Tên tôi là Minsu.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Dạng chào trang trọng, phù hợp giới thiệu chính thức.",
      },
      {
        type: "important",
        title: "Phát âm – đề xuất cần kiểm chứng",
        content: "ㅂ trước ㄴ đọc thành ㅁ.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [],
    keyTakeaways: ["Dạng chào trang trọng, phù hợp giới thiệu chính thức."],
    memoryTips: [
      {
        type: "sentence",
        content: "안녕하십니까? 저는 대학생입니다.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["안녕하십니까", "xin chào (trang trọng)"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: xin chào (trang trọng).",
      "Dạng chào trang trọng, phù hợp giới thiệu chính thức.",
    ],
  },
  {
    id: "VL-01-058",
    lesson: 1,
    lessons: [1],
    order: 58,
    level: "beginner-1",
    word: "안녕히 가세요",
    type: "expression",
    typeLabel: "Biểu hiện giao tiếp",
    meaning: ["tạm biệt người ra về"],
    summary: "Tạm biệt người ra về",
    pronunciation: "안녕히 가세요",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["안녕히 가세요"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 64,
        meaning: "tạm biệt người ra về",
        type: "Biểu hiện giao tiếp",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "tạm biệt người ra về",
        explanation: "Nghĩa trong bài giới thiệu: tạm biệt người ra về.",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "안녕히 가십시오.",
        vietnamese: "Xin đi bình an.",
      },
    ],
    examples: [
      {
        korean: "안녕히 가세요. 내일 뵙겠습니다.",
        vietnamese: "Tạm biệt. Ngày mai gặp lại.",
        id: "EX-01",
        speechStyle: "formal",
        speechStyleNote:
          "Hội thoại có nhiều mức độ; speechStyle chỉ mức độ câu cuối.",
      },
      {
        id: "EX-02",
        korean: "민수 씨, 안녕히 가세요.",
        vietnamese: "Minsu, chào bạn nhé.",
        speechStyle: "polite",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "안녕히 가세요. 내일 만나요.",
        vietnamese: "Tạm biệt. Mai gặp nhé.",
        speechStyle: "polite",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "Nói với người rời đi; nếu cả hai rời đi vẫn có thể dùng theo tình huống.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
      {
        type: "important",
        title: "Tình huống",
        content:
          "Nói với người rời đi; đối với người ở lại dùng 안녕히 계세요.",
      },
    ],
    commonMistakes: [],
    keyTakeaways: [
      "Nói với người rời đi; nếu cả hai rời đi vẫn có thể dùng theo tình huống.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "안녕히 가세요. 내일 뵙겠습니다.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["안녕히 가세요", "tạm biệt người ra về"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: tạm biệt người ra về.",
      "Nói với người rời đi; nếu cả hai rời đi vẫn có thể dùng theo tình huống.",
    ],
  },
  {
    id: "VL-01-059",
    lesson: 1,
    lessons: [1],
    order: 59,
    level: "beginner-1",
    word: "안녕히 계세요",
    type: "expression",
    typeLabel: "Biểu hiện giao tiếp",
    meaning: ["tạm biệt người ở lại"],
    summary: "Tạm biệt người ở lại",
    pronunciation: "안녕히 계세요",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["안녕히 계세요"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 65,
        meaning: "tạm biệt người ở lại",
        type: "Biểu hiện giao tiếp",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "tạm biệt người ở lại",
        explanation: "Nghĩa trong bài giới thiệu: tạm biệt người ở lại.",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "안녕히 계십시오.",
        vietnamese: "Xin ở lại bình an.",
      },
    ],
    examples: [
      {
        korean: "선생님, 안녕히 계세요.",
        vietnamese: "Em chào thầy/cô (khi ra về).",
        id: "EX-01",
        speechStyle: "polite",
      },
      {
        id: "EX-02",
        korean: "선생님, 안녕히 계세요. 내일 뵙겠습니다.",
        vietnamese: "Em chào thầy/cô. Ngày mai em sẽ gặp lại thầy/cô.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
        speechStyleNote:
          "Hội thoại có nhiều mức độ; speechStyle chỉ mức độ câu cuối.",
      },
      {
        id: "EX-03",
        korean: "먼저 갈게요. 안녕히 계세요.",
        vietnamese: "Tôi về trước nhé. Chào bạn ở lại.",
        speechStyle: "polite",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content: "Nói với người ở lại khi mình rời đi.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
      {
        type: "important",
        title: "Tình huống",
        content:
          "Nói với người ở lại khi mình rời đi; đối với người rời đi dùng 안녕히 가세요.",
      },
    ],
    commonMistakes: [],
    keyTakeaways: ["Nói với người ở lại khi mình rời đi."],
    memoryTips: [
      {
        type: "sentence",
        content: "선생님, 안녕히 계세요.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["안녕히 계세요", "tạm biệt người ở lại"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: tạm biệt người ở lại.",
      "Nói với người ở lại khi mình rời đi.",
    ],
  },
  {
    id: "VL-01-060",
    lesson: 1,
    lessons: [1],
    order: 60,
    level: "beginner-1",
    word: "처음 뵙겠습니다",
    type: "expression",
    typeLabel: "Biểu hiện giao tiếp",
    meaning: ["hân hạnh lần đầu gặp mặt"],
    summary: "Hân hạnh lần đầu gặp mặt",
    pronunciation: "처음 뵙껟씀니다",
    images: [],
    sources: [
      {
        provider: "Workbook",
        resource: "Tu_vung_Tieng_Han_Tong_hop_So_cap_1(1).xlsx",
        scope: "Danh mục theo chủ đề; chưa đối chiếu từng mục từ",
      },
      {
        organization: "국립국어원",
        resource: "한국어기초사전",
        url: "https://krdict.korean.go.kr/",
        lookup: ["처음 뵙겠습니다"],
        scope: "Nguồn cần đối chiếu nghĩa và phát âm",
        verification: "Chưa kiểm tra mục từ riêng",
      },
    ],
    sourceRows: [
      {
        sheet: "01 Giới thiệu",
        row: 66,
        meaning: "hân hạnh lần đầu gặp mặt",
        type: "Biểu hiện giao tiếp",
        topicUrl: "https://hitopik.app/vi/learn/topik1/1/1",
      },
    ],
    metadata: {
      version: "1.3.0",
      status: "draft",
      reviewed: false,
      sourceReview: "pending",
      textbookStatus: "unverified",
      lastReviewed: null,
      audit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung hiện có và kiểm tra cấu trúc; đối chiếu nguồn chọn lọc",
        dictionaryEntryChecked: false,
        fullVerification: false,
      },
      lexicalAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nghĩa chủ đề, loại từ và phát âm dạng đứng riêng; không kiểm định toàn bộ object",
        pronunciationStatus: "candidate",
        dictionaryEntryChecked: false,
        previousPronunciation: null,
        fullVerification: false,
      },
      integratedAudit: {
        date: "2026-12-06",
        scope:
          "Rà soát nội dung theo ngữ cảnh, ví dụ, trợ từ, nhãn lịch sự và cấu trúc; chưa xác minh đầy đủ từng mục từ",
        fullVerification: false,
        exampleReview: "editorial",
        hanjaReview: "pending",
        pronunciationReview: "prior-status-retained",
      },
    },
    tags: [],
    pronunciationRules: [],
    senses: [
      {
        id: "SENSE-01",
        meaning: "hân hạnh lần đầu gặp mặt",
        explanation: "Nghĩa trong bài giới thiệu: hân hạnh lần đầu gặp mặt.",
      },
    ],
    sentencePatterns: [],
    conjugations: [],
    collocations: [
      {
        korean: "처음 뵙겠습니다.",
        vietnamese: "Hân hạnh lần đầu gặp mặt.",
      },
    ],
    examples: [
      {
        korean: "안녕하십니까? 처음 뵙겠습니다.",
        vietnamese: "Xin chào. Hân hạnh lần đầu gặp mặt.",
        id: "EX-01",
        speechStyle: "formal",
      },
      {
        id: "EX-02",
        korean: "처음 뵙겠습니다. 저는 수진입니다.",
        vietnamese: "Hân hạnh được gặp lần đầu. Tôi là Sujin.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
      {
        id: "EX-03",
        korean: "선생님, 처음 뵙겠습니다.",
        vietnamese: "Em rất hân hạnh lần đầu gặp thầy/cô.",
        speechStyle: "formal",
        breakdown: [],
        variants: [],
      },
    ],
    synonyms: [],
    antonyms: [],
    comparisons: [],
    derivatives: [],
    relatedWords: [],
    notes: [
      {
        type: "important",
        title: "Cách dùng",
        content:
          "뵙다 là dạng khiêm nhường/kính trọng khi gặp người được tôn kính.",
      },
      {
        type: "important",
        title: "Phát âm – đề xuất cần kiểm chứng",
        content: "Âm căng và đồng hóa mũi trong đuôi 겠습니다.",
      },
      {
        type: "important",
        title: "Trạng thái phát âm",
        content:
          "Cách đọc Hangul đề xuất, chưa đối chiếu trực tiếp mục từ; không dùng làm đáp án chấm phát âm chuẩn.",
      },
    ],
    commonMistakes: [],
    keyTakeaways: [
      "뵙다 là dạng khiêm nhường/kính trọng khi gặp người được tôn kính.",
    ],
    memoryTips: [
      {
        type: "sentence",
        content: "안녕하십니까? 처음 뵙겠습니다.",
      },
    ],
    grammarRefs: [],
    searchKeywords: ["처음 뵙겠습니다", "hân hạnh lần đầu gặp mặt"],
    audio: null,
    etymology: null,
    grammarProperties: null,
    practiceRefs: {
      lesson: 1,
      sections: ["v", "t"],
      questionIds: [],
    },
    description: [
      "Nghĩa trong bài giới thiệu: hân hạnh lần đầu gặp mặt.",
      "뵙다 là dạng khiêm nhường/kính trọng khi gặp người được tôn kính.",
    ],
  },
];
