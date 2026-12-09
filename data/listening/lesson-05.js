/* Listening Schema V2 · ready */
const LISTENING_LESSON_05 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 5,
  "status": "ready",
  "title": {
    "korean": "하루 일과",
    "vietnamese": "Công việc trong ngày"
  },
  "sections": [
    {
      "id": "LS-05-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-05-01-01",
          "order": 1,
          "revision": 1,
          "instruction": "Hãy liên kết nội dung phù hợp.",
          "source": {
            "exercisePages": {
              "start": 119,
              "end": 119
            },
            "answerPages": {
              "start": 351,
              "end": 351
            }
          },
          "audio": {
            "disc": 1,
            "number": 45
          },
          "blocks": [
            {
              "id": "LE-05-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-05-01-01-R01",
              "translation": "Nối người với thời điểm phù hợp.\n(1) Hiền; (2) Minjun.\nA. Buổi sáng; B. Buổi trưa; C. Buổi tối/đêm."
            }
          ],
          "responses": [
            {
              "id": "LE-05-01-01-R01",
              "kind": "matching",
              "points": 1,
              "columns": [
                {
                  "id": "C1",
                  "title": null,
                  "items": [
                    {
                      "id": "L1",
                      "content": [
                        {
                          "type": "text",
                          "text": "히엔"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "민준"
                        }
                      ]
                    }
                  ]
                },
                {
                  "id": "C2",
                  "title": null,
                  "items": [
                    {
                      "id": "a",
                      "content": [
                        {
                          "type": "text",
                          "text": "아침"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "text",
                          "text": "점심"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "text",
                          "text": "밤"
                        }
                      ]
                    }
                  ]
                }
              ],
              "limits": [
                {
                  "fromColumn": "C1",
                  "toColumn": "C2",
                  "maxOutgoing": 1,
                  "maxIncoming": 1
                }
              ],
              "scoring": "exact",
              "answer": {
                "status": "verified",
                "correct": [
                  {
                    "from": "L1",
                    "to": "c"
                  },
                  {
                    "from": "L2",
                    "to": "a"
                  }
                ],
                "evidence": {
                  "page": 351,
                  "original": "(1) ⓒ 히엔 씨는 밤에 운동을 합니다. (2) ⓐ 김민준 씨는 아침에 운동을 합니다."
                },
                "explanation": "Hiền tập thể dục vào buổi tối; Minjun tập thể dục vào buổi sáng."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 335,
              "end": 335
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "히엔 씨는 언제 운동을 해요?",
                "vietnamese": "Hiền tập thể dục khi nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "밤에 운동을 해요.",
                "vietnamese": "Tập thể dục vào buổi tối.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "민준 씨는 언제 운동을 해요?",
                "vietnamese": "Minjun tập thể dục khi nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "아침에 운동을 해요.",
                "vietnamese": "Tập thể dục vào buổi sáng.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-05-01-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và chọn bức tranh đúng.",
          "source": {
            "exercisePages": {
              "start": 119,
              "end": 119
            },
            "answerPages": {
              "start": 351,
              "end": 351
            }
          },
          "audio": {
            "disc": 1,
            "number": 46
          },
          "blocks": [
            {
              "id": "LE-05-01-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-05-01-02-R01",
              "translation": "A. Thức dậy; B. Ăn cơm; C. Rửa mặt."
            },
            {
              "id": "LE-05-01-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [],
              "responseId": "LE-05-01-02-R02",
              "translation": "A. Ngồi viết ở bàn; B. Đọc sách; C. Xem ti vi."
            },
            {
              "id": "LE-05-01-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [],
              "responseId": "LE-05-01-02-R03",
              "translation": "A. Đi học; B. Ngủ; C. Mua hàng ở chợ."
            }
          ],
          "responses": [
            {
              "id": "LE-05-01-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "119-2-01-a.webp",
                      "alt": "일어나요."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "119-2-01-b.webp",
                      "alt": "밥을 먹어요."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "image",
                      "file": "119-2-01-c.webp",
                      "alt": "세수해요."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 351,
                  "original": "(1) ⓑ 밥을 먹어요."
                },
                "explanation": "Hình B là cảnh ăn cơm."
              }
            },
            {
              "id": "LE-05-01-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "119-2-02-a.webp",
                      "alt": "책상에서 글을 써요."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "119-2-02-b.webp",
                      "alt": "책을 읽어요."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "image",
                      "file": "119-2-02-c.webp",
                      "alt": "텔레비전을 봐요."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 351,
                  "original": "(2) ⓒ 텔레비전을 봐요."
                },
                "explanation": "Hình C là cảnh xem ti vi."
              }
            },
            {
              "id": "LE-05-01-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "119-2-03-a.webp",
                      "alt": "학교에 가요."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "119-2-03-b.webp",
                      "alt": "잠을 자요."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "image",
                      "file": "119-2-03-c.webp",
                      "alt": "시장에서 물건을 사요."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 351,
                  "original": "(3) ⓐ 학교에 가요."
                },
                "explanation": "Hình A là cảnh đi đến trường."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 335,
              "end": 335
            },
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": "밥을 먹어요.",
                "vietnamese": "Ăn cơm.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "텔레비전을 봐요.",
                "vietnamese": "Xem ti vi.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "학교에 가요.",
                "vietnamese": "Đi đến trường.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-05-01-03",
          "order": 3,
          "revision": 1,
          "instruction": "Nghe và viết thời gian bằng số.",
          "source": {
            "exercisePages": {
              "start": 119,
              "end": 119
            },
            "answerPages": {
              "start": 351,
              "end": 351
            }
          },
          "audio": {
            "disc": 1,
            "number": 47
          },
          "blocks": [
            {
              "id": "LE-05-01-03-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "김민준 씨는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-05-01-03-R01"
                    },
                    {
                      "type": "text",
                      "text": "에 일어나요."
                    }
                  ]
                }
              ],
              "translation": "Kim Minjun thức dậy lúc ___."
            },
            {
              "id": "LE-05-01-03-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "남 씨는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-05-01-03-R02"
                    },
                    {
                      "type": "text",
                      "text": "에 아침을 먹어요."
                    }
                  ]
                }
              ],
              "translation": "Nam ăn sáng lúc ___."
            },
            {
              "id": "LE-05-01-03-B03",
              "type": "inline",
              "label": "3",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "이유나 씨는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-05-01-03-R03"
                    },
                    {
                      "type": "text",
                      "text": "에 학교에 가요."
                    }
                  ]
                }
              ],
              "translation": "Lee Yuna đi học lúc ___."
            },
            {
              "id": "LE-05-01-03-B04",
              "type": "inline",
              "label": "4",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "디엠 씨는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-05-01-03-R04"
                    },
                    {
                      "type": "text",
                      "text": "에 점심을 먹어요."
                    }
                  ]
                }
              ],
              "translation": "Diễm ăn trưa lúc ___."
            },
            {
              "id": "LE-05-01-03-B05",
              "type": "inline",
              "label": "5",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "호영 씨는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-05-01-03-R05"
                    },
                    {
                      "type": "text",
                      "text": "에 운동을 해요."
                    }
                  ]
                }
              ],
              "translation": "Hoyeong tập thể dục lúc ___."
            }
          ],
          "responses": [
            {
              "id": "LE-05-01-03-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "time",
              "answer": {
                "status": "verified",
                "correct": "06:00",
                "evidence": {
                  "page": 351,
                  "original": "여섯 시"
                },
                "explanation": "6 giờ.",
                "accepted": [
                  "6:00"
                ]
              }
            },
            {
              "id": "LE-05-01-03-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "time",
              "answer": {
                "status": "verified",
                "correct": "07:30",
                "evidence": {
                  "page": 351,
                  "original": "일곱 시 반"
                },
                "explanation": "7 giờ 30 phút.",
                "accepted": [
                  "7:30"
                ]
              }
            },
            {
              "id": "LE-05-01-03-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "time",
              "answer": {
                "status": "verified",
                "correct": "08:00",
                "evidence": {
                  "page": 351,
                  "original": "여덟 시"
                },
                "explanation": "8 giờ.",
                "accepted": [
                  "8:00"
                ]
              }
            },
            {
              "id": "LE-05-01-03-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "time",
              "answer": {
                "status": "verified",
                "correct": "12:00",
                "evidence": {
                  "page": 351,
                  "original": "열두 시"
                },
                "explanation": "12 giờ trưa.",
                "accepted": []
              }
            },
            {
              "id": "LE-05-01-03-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "time",
              "answer": {
                "status": "verified",
                "correct": "16:30",
                "evidence": {
                  "page": 351,
                  "original": "오후 네 시 삼십 분"
                },
                "explanation": "4 giờ 30 chiều, tức 16:30.",
                "accepted": []
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 335,
              "end": 335
            },
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": "김민준 씨는 여섯 시에 일어나요.",
                "vietnamese": "Kim Minjun thức dậy lúc 6 giờ.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "남 씨는 일곱 시 반에 아침을 먹어요.",
                "vietnamese": "Nam ăn sáng lúc 7 giờ 30 phút.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "이유나 씨는 여덟 시에 학교에 가요.",
                "vietnamese": "Lee Yuna đi học lúc 8 giờ.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "디엠 씨는 열두 시에 점심을 먹어요.",
                "vietnamese": "Diễm ăn trưa lúc 12 giờ trưa.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": null,
                "korean": "호영 씨는 오후 네 시 삼십 분에 운동을 해요.",
                "vietnamese": "Hoyeong tập thể dục lúc 4 giờ 30 chiều, tức 16:30.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-05-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-05-02-01",
          "order": 1,
          "revision": 1,
          "instruction": "Hãy nghe hội thoại, nếu đúng nội dung thì đánh dấu O; nếu sai nội dung đánh dấu X.",
          "source": {
            "exercisePages": {
              "start": 120,
              "end": 120
            },
            "answerPages": {
              "start": 351,
              "end": 351
            }
          },
          "audio": {
            "disc": 1,
            "number": 48
          },
          "blocks": [
            {
              "id": "LE-05-02-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "김민준 씨는 아침에 신문을 읽어요."
                }
              ],
              "responseId": "LE-05-02-01-R01",
              "translation": "Kim Minjun đọc báo vào buổi sáng."
            },
            {
              "id": "LE-05-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "디엠 씨는 8시에 일어나요."
                }
              ],
              "responseId": "LE-05-02-01-R02",
              "translation": "Diễm thức dậy lúc 8 giờ."
            },
            {
              "id": "LE-05-02-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "이유나 씨는 오후에 도서관에 가요."
                }
              ],
              "responseId": "LE-05-02-01-R03",
              "translation": "Lee Yuna đến thư viện vào buổi chiều."
            },
            {
              "id": "LE-05-02-01-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": "남 씨는 새벽 3:30에 시장에 가요."
                }
              ],
              "responseId": "LE-05-02-01-R04",
              "translation": "Nam đi chợ lúc 3:30 sáng sớm."
            }
          ],
          "responses": [
            {
              "id": "LE-05-02-01-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 351,
                  "original": "(1) ○"
                },
                "explanation": "Minjun đọc báo lúc 9 giờ sáng."
              }
            },
            {
              "id": "LE-05-02-01-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 351,
                  "original": "(2) ×"
                },
                "explanation": "Diễm thức dậy lúc 6 giờ, không phải 8 giờ."
              }
            },
            {
              "id": "LE-05-02-01-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 351,
                  "original": "(3) ○"
                },
                "explanation": "Yuna đến thư viện lúc 7 giờ tối (오후 일곱 시); câu nêu 오후 đúng theo lời nghe."
              }
            },
            {
              "id": "LE-05-02-01-R04",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 351,
                  "original": "(4) ×"
                },
                "explanation": "Nam đi chợ lúc 4 giờ 30 sáng sớm, không phải 3:30."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 335,
              "end": 335
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "김민준 씨는 저녁에 신문을 읽어요?",
                "vietnamese": "Kim Minjun đọc báo vào buổi tối phải không?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "아니요. 오전 9시에 신문을 읽어요.",
                "vietnamese": "Không. Đọc báo lúc 9 giờ sáng.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "디엠 씨는 아침 몇 시에 일어나요?",
                "vietnamese": "Diễm thức dậy lúc mấy giờ sáng?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "6시에 일어나요.",
                "vietnamese": "Thức dậy lúc 6 giờ.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "이유나 씨 오늘 몇 시에 도서관에 가요?",
                "vietnamese": "Lee Yuna, hôm nay bạn đến thư viện lúc mấy giờ?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "오후 일곱 시에 도서관에 가요.",
                "vietnamese": "Đến thư viện lúc 7 giờ tối.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "남 씨는 보통 몇 시에 시장에 가요?",
                "vietnamese": "Nam thường đi chợ lúc mấy giờ?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "새벽 네 시 반에 시장에 가요.",
                "vietnamese": "Đi chợ lúc 4 giờ 30 sáng sớm.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-05-02-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 120,
              "end": 120
            },
            "answerPages": {
              "start": 351,
              "end": 351
            }
          },
          "audio": {
            "disc": 1,
            "number": 49
          },
          "blocks": [
            {
              "id": "LE-05-02-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "여자는 몇 시에 운동을 해요?"
                }
              ],
              "responseId": "LE-05-02-02-R01",
              "translation": "Người phụ nữ tập thể dục lúc mấy giờ?\nA. 5:00; B. 6:00; C. 7:00."
            },
            {
              "id": "LE-05-02-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "남자는 언제 친구를 만나요?"
                }
              ],
              "responseId": "LE-05-02-02-R02",
              "translation": "Người đàn ông gặp bạn khi nào?\nA. 3:00; B. 3:30; C. 4:00."
            },
            {
              "id": "LE-05-02-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "여자는 몇 시에 시장에 가요?"
                }
              ],
              "responseId": "LE-05-02-02-R03",
              "translation": "Người phụ nữ đi chợ lúc mấy giờ?\nA. 10:00; B. 3:00; C. 4:00."
            }
          ],
          "responses": [
            {
              "id": "LE-05-02-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "5:00"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "6:00"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "7:00"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 351,
                  "original": "(1) ⓑ"
                },
                "explanation": "Tập thể dục lúc 6 giờ sáng."
              }
            },
            {
              "id": "LE-05-02-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "3:00"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "3:30"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "4:00"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 351,
                  "original": "(2) ⓑ"
                },
                "explanation": "Gặp bạn lúc 3 giờ 30 chiều."
              }
            },
            {
              "id": "LE-05-02-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "10:00"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "3:00"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "4:00"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 351,
                  "original": "(3) ⓒ"
                },
                "explanation": "10 giờ sáng đi thư viện; 4 giờ chiều đi chợ."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 335,
              "end": 335
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "저는 운동을 좋아해요. 매일 운동을 해요.",
                "vietnamese": "Tôi thích thể dục. Tôi tập thể dục mỗi ngày.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "그래요? 보통 몇 시에 운동을 해요?",
                "vietnamese": "Vậy à? Bạn thường tập thể dục lúc mấy giờ?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "오전 여섯 시에 운동을 해요.",
                "vietnamese": "Tôi tập thể dục lúc 6 giờ sáng.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "A",
                "korean": "오늘 친구를 만나요.",
                "vietnamese": "Hôm nay tôi gặp bạn.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "B",
                "korean": "몇 시에 만나요?",
                "vietnamese": "Gặp lúc mấy giờ?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "A",
                "korean": "오후 세 시 반에 만나요.",
                "vietnamese": "Gặp lúc 3 giờ 30 chiều.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "미안해요. 오전 열 시에 도서관에 가요.",
                "vietnamese": "Xin lỗi. Tôi đến thư viện lúc 10 giờ sáng.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "그럼, 몇 시에 시장에 가요?",
                "vietnamese": "Vậy bạn đi chợ lúc mấy giờ?",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "A",
                "korean": "오후 네 시에 시장에 가요.",
                "vietnamese": "Tôi đi chợ lúc 4 giờ chiều.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-05-02-03",
          "order": 3,
          "revision": 1,
          "instruction": "Nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 120,
              "end": 120
            },
            "answerPages": {
              "start": 351,
              "end": 351
            }
          },
          "audio": {
            "disc": 1,
            "number": 50
          },
          "blocks": [
            {
              "id": "LE-05-02-03-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "유진 씨는 몇 시에 공부를 해요?"
                }
              ],
              "responseId": "LE-05-02-03-R01",
              "translation": "Yujin học lúc mấy giờ?"
            },
            {
              "id": "LE-05-02-03-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "유진 씨는 몇 시에 점심을 먹어요?"
                }
              ],
              "responseId": "LE-05-02-03-R02",
              "translation": "Yujin ăn trưa lúc mấy giờ?"
            },
            {
              "id": "LE-05-02-03-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "유진 씨는 오후에 어디에 가요?"
                }
              ],
              "responseId": "LE-05-02-03-R03",
              "translation": "Yujin đi đâu vào buổi chiều?"
            }
          ],
          "responses": [
            {
              "id": "LE-05-02-03-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "오전 열 시에 공부를 해요.",
                "evidence": {
                  "page": 351,
                  "original": "오전 열 시에 공부를 해요."
                },
                "explanation": "Yujin học ở trường lúc 10 giờ sáng.",
                "accepted": [
                  "오전 열 시에 공부를 해요",
                  "오전 열 시에 공부해요.",
                  "오전 열 시에 공부해요",
                  "오전 10시에 공부를 해요.",
                  "오전 10시에 공부를 해요",
                  "오전 10시에 공부해요.",
                  "오전 10시에 공부해요",
                  "오전 열 시에 학교에서 공부를 해요.",
                  "오전 열 시에 학교에서 공부를 해요",
                  "오전 10시에 학교에서 공부를 해요.",
                  "오전 10시에 학교에서 공부를 해요",
                  "오전 열 시에",
                  "오전 10시에",
                  "열 시에",
                  "10시에",
                  "10:00",
                  "오전 열 시",
                  "오전 10시"
                ]
              }
            },
            {
              "id": "LE-05-02-03-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "오후 한 시에 먹어요.",
                "evidence": {
                  "page": 351,
                  "original": "오후 한 시에 먹어요."
                },
                "explanation": "Yujin ăn trưa lúc 1 giờ chiều.",
                "accepted": [
                  "오후 한 시에 먹어요",
                  "오후 한 시에 점심을 먹어요.",
                  "오후 한 시에 점심을 먹어요",
                  "오후 1시에 먹어요.",
                  "오후 1시에 먹어요",
                  "오후 1시에 점심을 먹어요.",
                  "오후 1시에 점심을 먹어요",
                  "오후 한 시에",
                  "오후 1시에",
                  "오후 한 시",
                  "오후 1시",
                  "13:00"
                ]
              }
            },
            {
              "id": "LE-05-02-03-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "컴퓨터실에 가요.",
                "evidence": {
                  "page": 351,
                  "original": "컴퓨터실에 가요."
                },
                "explanation": "Yujin đến phòng máy tính và sử dụng Internet ở đó.",
                "accepted": [
                  "컴퓨터실에 가요",
                  "컴퓨터실에",
                  "컴퓨터실",
                  "오후에 컴퓨터실에 가요.",
                  "오후에 컴퓨터실에 가요"
                ]
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 335,
              "end": 335
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "남",
                "korean": "유진 씨, 보통 오전에 뭘 해요?",
                "vietnamese": "Yujin, bạn thường làm gì vào buổi sáng?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "유진",
                "korean": "열 시에 학교에서 공부를 해요.",
                "vietnamese": "Tôi học ở trường lúc 10 giờ.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "남",
                "korean": "점심은 몇 시에 먹어요?",
                "vietnamese": "Bạn ăn trưa lúc mấy giờ?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "유진",
                "korean": "오후 한 시에 먹어요.",
                "vietnamese": "Tôi ăn lúc 1 giờ chiều.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "남",
                "korean": "오후에 뭘 해요?",
                "vietnamese": "Bạn làm gì vào buổi chiều?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "유진",
                "korean": "컴퓨터실에 가요. 거기에서 인터넷을 해요.",
                "vietnamese": "Tôi đến phòng máy tính. Tôi sử dụng Internet ở đó.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-05-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-05-03-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe hội thoại và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 121,
              "end": 121
            },
            "answerPages": {
              "start": 351,
              "end": 351
            }
          },
          "audio": {
            "disc": 1,
            "number": 51
          },
          "blocks": [
            {
              "id": "LE-05-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "text",
                      "text": "유진 씨, 보통 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R01"
                    },
                    {
                      "type": "text",
                      "text": " 뭘 해요?"
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R02"
                    },
                    {
                      "type": "text",
                      "text": " 학교에서 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R03"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                },
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "text",
                      "text": "점심은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": " 먹어요?"
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": " 먹어요."
                    }
                  ]
                },
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": " 뭘 해요?"
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R07"
                    },
                    {
                      "type": "text",
                      "text": ". "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": " 인터넷을 해요."
                    }
                  ]
                }
              ],
              "translation": "Nam: Yujin, bạn thường làm gì ___?\nYujin: ___ ở trường ___.\nNam: Bạn ăn trưa ___?\nYujin: Tôi ăn ___.\nNam: ___ bạn làm gì?\nYujin: ___. ___ sử dụng Internet."
            },
            {
              "id": "LE-05-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "히엔 씨, 내일 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R09"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "히엔",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R10"
                    },
                    {
                      "type": "text",
                      "text": " 친구를 만나요."
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R11"
                    },
                    {
                      "type": "text",
                      "text": " 만나요?"
                    }
                  ]
                },
                {
                  "speaker": "히엔",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R12"
                    },
                    {
                      "type": "text",
                      "text": " 만나요."
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "영화가 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R13"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "히엔",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-05-03-01-R14"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "Phong: Hiền, ngày mai ___?\nHiền: Tôi gặp bạn ___.\nPhong: ___ gặp?\nHiền: Tôi gặp ___.\nPhong: Bộ phim ___?\nHiền: ___."
            }
          ],
          "responses": [
            {
              "id": "LE-05-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "오전에",
                "evidence": {
                  "page": 351,
                  "original": "오전에"
                },
                "explanation": "Vào buổi sáng.",
                "accepted": [
                  "오전 에"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "열 시에",
                "evidence": {
                  "page": 351,
                  "original": "열 시에"
                },
                "explanation": "Lúc 10 giờ.",
                "accepted": [
                  "10시에",
                  "10 시에",
                  "열시에"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "공부를 해요",
                "evidence": {
                  "page": 351,
                  "original": "공부를 해요"
                },
                "explanation": "Học tập.",
                "accepted": [
                  "공부를해요",
                  "공부해요"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "몇 시에",
                "evidence": {
                  "page": 351,
                  "original": "몇 시에"
                },
                "explanation": "Lúc mấy giờ?",
                "accepted": [
                  "몇시에"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "오후 한 시에",
                "evidence": {
                  "page": 351,
                  "original": "오후 한 시에"
                },
                "explanation": "Lúc 1 giờ chiều.",
                "accepted": [
                  "오후 1시에",
                  "오후 1 시에",
                  "오후 한시에"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "오후에",
                "evidence": {
                  "page": 351,
                  "original": "오후에"
                },
                "explanation": "Vào buổi chiều.",
                "accepted": [
                  "오후 에"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "컴퓨터실에 가요",
                "evidence": {
                  "page": 351,
                  "original": "컴퓨터실에 가요"
                },
                "explanation": "Đi đến phòng máy tính.",
                "accepted": [
                  "컴퓨터실에가요"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "거기에서",
                "evidence": {
                  "page": 351,
                  "original": "거기에서"
                },
                "explanation": "Ở đó, nơi diễn ra hành động.",
                "accepted": [
                  "거기서"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "뭘 해요",
                "evidence": {
                  "page": 351,
                  "original": "뭘 해요"
                },
                "explanation": "Làm gì?",
                "accepted": [
                  "뭘해요",
                  "무엇을 해요",
                  "무엇을해요"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R10",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "극장에서",
                "evidence": {
                  "page": 351,
                  "original": "극장에서"
                },
                "explanation": "Ở rạp chiếu phim.",
                "accepted": [
                  "극장 에서"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R11",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "몇 시에",
                "evidence": {
                  "page": 351,
                  "original": "몇 시에"
                },
                "explanation": "Lúc mấy giờ?",
                "accepted": [
                  "몇시에"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R12",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "오후 7시에",
                "evidence": {
                  "page": 351,
                  "original": "오후 7시에"
                },
                "explanation": "Lúc 7 giờ tối.",
                "accepted": [
                  "오후 7 시에",
                  "오후 일곱 시에",
                  "오후 일곱시에"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R13",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "몇 시에 시작해요",
                "evidence": {
                  "page": 351,
                  "original": "몇 시에 시작해요"
                },
                "explanation": "Bắt đầu lúc mấy giờ?",
                "accepted": [
                  "몇시에 시작해요",
                  "몇 시에 시작 해요"
                ]
              }
            },
            {
              "id": "LE-05-03-01-R14",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "오후 7시 반에 시작해요",
                "evidence": {
                  "page": 351,
                  "original": "오후 7시 반에 시작해요"
                },
                "explanation": "Bắt đầu lúc 7 giờ 30 tối.",
                "accepted": [
                  "오후 7 시 반에 시작해요",
                  "오후 일곱 시 반에 시작해요",
                  "오후 7시 30분에 시작해요",
                  "오후 일곱 시 삼십 분에 시작해요"
                ]
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 335,
              "end": 335
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "남",
                "korean": "유진 씨, 보통 오전에 뭘 해요?",
                "vietnamese": "Yujin, bạn thường làm gì vào buổi sáng?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "유진",
                "korean": "열 시에 학교에서 공부를 해요.",
                "vietnamese": "Tôi học ở trường lúc 10 giờ.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "남",
                "korean": "점심은 몇 시에 먹어요?",
                "vietnamese": "Bạn ăn trưa lúc mấy giờ?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "유진",
                "korean": "오후 한 시에 먹어요.",
                "vietnamese": "Tôi ăn lúc 1 giờ chiều.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "남",
                "korean": "오후에 뭘 해요?",
                "vietnamese": "Bạn làm gì vào buổi chiều?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "유진",
                "korean": "컴퓨터실에 가요. 거기에서 인터넷을 해요.",
                "vietnamese": "Tôi đến phòng máy tính. Tôi sử dụng Internet ở đó.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "퐁",
                "korean": "히엔 씨, 내일 뭘 해요?",
                "vietnamese": "Hiền, ngày mai bạn làm gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "히엔",
                "korean": "극장에서 친구를 만나요.",
                "vietnamese": "Tôi gặp bạn ở rạp chiếu phim.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "퐁",
                "korean": "몇 시에 만나요?",
                "vietnamese": "Bạn gặp lúc mấy giờ?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "히엔",
                "korean": "오후 7시에 만나요.",
                "vietnamese": "Tôi gặp lúc 7 giờ tối.",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "퐁",
                "korean": "영화가 몇 시에 시작해요?",
                "vietnamese": "Phim bắt đầu lúc mấy giờ?",
                "start": null,
                "end": null
              },
              {
                "id": "S12",
                "speaker": "히엔",
                "korean": "오후 7시 반에 시작해요.",
                "vietnamese": "Phim bắt đầu lúc 7 giờ 30 tối.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-05-03-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe hội thoại giữa hai người và chọn câu trả lời phù hợp.",
          "source": {
            "exercisePages": {
              "start": 121,
              "end": 121
            },
            "answerPages": {
              "start": 351,
              "end": 351
            }
          },
          "audio": {
            "disc": 1,
            "number": 52
          },
          "blocks": [
            {
              "id": "LE-05-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "수빈 씨는 몇 시에 회사에 갑니까?"
                }
              ],
              "responseId": "LE-05-03-02-R01",
              "translation": "Subin đến công ty lúc mấy giờ?\nA. 08:30; B. 08:40; C. 09:00."
            },
            {
              "id": "LE-05-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "대화의 내용에 맞는 말을 고르세요."
                }
              ],
              "responseId": "LE-05-03-02-R02",
              "translation": "Chọn câu phù hợp với nội dung hội thoại.\nA. Subin uống cà phê lúc 08:30.\nB. Subin bắt đầu làm việc lúc 08:40.\nC. Subin về nhà lúc 22:00 (10 giờ tối)."
            }
          ],
          "responses": [
            {
              "id": "LE-05-03-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "08:30"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "08:40"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "09:00"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 351,
                  "original": "(1) ⓐ"
                },
                "explanation": "Subin đến công ty lúc 8 giờ 30 sáng."
              }
            },
            {
              "id": "LE-05-03-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "수빈 씨는 08:30에 커피를 마셔요."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "수빈 씨는 08:40에 일을 시작해요."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "수빈 씨는 22:00(오후 10시)에 집에 와요."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 351,
                  "original": "(2) ⓒ"
                },
                "explanation": "Subin đến công ty 8:30, uống cà phê 8:40, bắt đầu làm việc 9:00, về nhà lúc 22:00."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 335,
              "end": 336
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "지훈",
                "korean": "수빈 씨, 보통 몇 시에 회사에 가요?",
                "vietnamese": "Subin, bạn thường đến công ty lúc mấy giờ?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "수빈",
                "korean": "여덟 시 반에 가요. 여덟 시 사십 분에 커피를 마셔요.",
                "vietnamese": "Tôi đến lúc 8 giờ 30. Tôi uống cà phê lúc 8 giờ 40.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "지훈",
                "korean": "그럼, 몇 시에 일을 시작해요?",
                "vietnamese": "Vậy bạn bắt đầu làm việc lúc mấy giờ?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "수빈",
                "korean": "아홉 시에 시작해요. 오후 여섯 시에 끝나요.",
                "vietnamese": "Tôi bắt đầu lúc 9 giờ. Kết thúc lúc 6 giờ chiều.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "지훈",
                "korean": "저녁에 뭘 해요?",
                "vietnamese": "Bạn làm gì vào buổi tối?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "수빈",
                "korean": "공원에서 운동을 해요. 밤 열 시에 집에 와요.",
                "vietnamese": "Tôi tập thể dục ở công viên. Tôi về nhà lúc 10 giờ tối.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    }
  ]
};
