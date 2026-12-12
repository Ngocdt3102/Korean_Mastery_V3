/* Listening Schema V2 · ready */
const LISTENING_LESSON_13 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 13,
  "status": "ready",
  "title": {
    "korean": "생일",
    "vietnamese": "Sinh nhật"
  },
  "sections": [
    {
      "id": "LS-13-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-13-01-01",
          "order": 1,
          "revision": 1,
          "instruction": "Bạn thích quà gì? Hãy nghe và nối các câu phù hợp.",
          "source": {
            "exercisePages": {
              "start": 279,
              "end": 279
            },
            "answerPages": {
              "start": 361,
              "end": 362
            }
          },
          "audio": {
            "disc": 2,
            "number": 40
          },
          "blocks": [
            {
              "id": "LE-13-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-13-01-01-R01",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-13-01-01-R01",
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
                          "text": "어머니 생신"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "친구 생일"
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "text",
                          "text": "동생 생일"
                        }
                      ]
                    },
                    {
                      "id": "L4",
                      "content": [
                        {
                          "type": "text",
                          "text": "할아버지 생신"
                        }
                      ]
                    },
                    {
                      "id": "L5",
                      "content": [
                        {
                          "type": "text",
                          "text": "선생님 생신"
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
                          "type": "image",
                          "file": "279-1-01-a.webp",
                          "alt": "Khuyên tai"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "image",
                          "file": "279-1-01-b.webp",
                          "alt": "Mỹ phẩm (hộp phấn)"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "image",
                          "file": "279-1-01-c.webp",
                          "alt": "Áo len sọc vàng đen"
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "image",
                          "file": "279-1-01-d.webp",
                          "alt": "Ví tiền"
                        }
                      ]
                    },
                    {
                      "id": "e",
                      "content": [
                        {
                          "type": "image",
                          "file": "279-1-01-e.webp",
                          "alt": "Quyển sách"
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
                    "to": "b"
                  },
                  {
                    "from": "L2",
                    "to": "d"
                  },
                  {
                    "from": "L3",
                    "to": "a"
                  },
                  {
                    "from": "L4",
                    "to": "c"
                  },
                  {
                    "from": "L5",
                    "to": "e"
                  }
                ],
                "evidence": {
                  "page": 361,
                  "original": "(1) ⓑ (2) ⓓ (3) ⓐ (4) ⓒ (5) ⓔ"
                },
                "explanation": "Mẹ: mỹ phẩm; bạn: ví; em: khuyên tai; ông: quần áo; giáo viên: sách."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 341,
              "end": 341
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "어머니 생신에 뭘 드릴까요?",
                "vietnamese": "Nên tặng gì vào sinh nhật mẹ?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "화장품을 드리세요.",
                "vietnamese": "Hãy tặng mỹ phẩm.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "친구 생일에 뭘 선물할까요?",
                "vietnamese": "Nên tặng gì vào sinh nhật bạn?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "지갑을 선물하세요.",
                "vietnamese": "Hãy tặng ví.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "동생 생일에 뭘 선물할까요?",
                "vietnamese": "Nên tặng gì vào sinh nhật em?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "귀걸이를 선물하세요.",
                "vietnamese": "Hãy tặng khuyên tai.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "할아버지 생신에 뭘 드릴까요?",
                "vietnamese": "Nên tặng gì vào sinh nhật ông?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "옷을 선물하세요.",
                "vietnamese": "Hãy tặng quần áo.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "A",
                "korean": "선생님 생신에 뭘 드릴까요?",
                "vietnamese": "Nên tặng gì vào sinh nhật thầy/cô?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "B",
                "korean": "책을 선물하세요.",
                "vietnamese": "Hãy tặng sách.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-13-01-02",
          "order": 2,
          "revision": 1,
          "instruction": "Tại sao không mua? Nghe và chọn lý do đúng.",
          "source": {
            "exercisePages": {
              "start": 279,
              "end": 279
            },
            "answerPages": {
              "start": 361,
              "end": 362
            }
          },
          "audio": {
            "disc": 2,
            "number": 41
          },
          "blocks": [
            {
              "id": "LE-13-01-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-13-01-02-R01",
              "translation": null
            },
            {
              "id": "LE-13-01-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [],
              "responseId": "LE-13-01-02-R02",
              "translation": null
            },
            {
              "id": "LE-13-01-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [],
              "responseId": "LE-13-01-02-R03",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-13-01-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "짧아서"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "작아서"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "싸서"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 361,
                  "original": "(1) ⓐ"
                },
                "explanation": "Vì váy quá ngắn (너무 짧아서)."
              }
            },
            {
              "id": "LE-13-01-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "무거워서"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "많아서"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "길어서"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 361,
                  "original": "(2) ⓐ"
                },
                "explanation": "Vì túi quá nặng (너무 무거워서)."
              }
            },
            {
              "id": "LE-13-01-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "커서"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "비싸서"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "안 예뻐서"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 361,
                  "original": "(3) ⓑ"
                },
                "explanation": "Vì nhẫn quá đắt nên không mua được (너무 비싸서 못 샀어요)."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 341,
              "end": 341
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "치마를 샀어요?",
                "vietnamese": "Bạn đã mua váy chưa?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "아니요, 너무 짧아서 안 샀어요.",
                "vietnamese": "Không, vì quá ngắn nên tôi không mua.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "가방을 샀어요?",
                "vietnamese": "Bạn đã mua túi chưa?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "아니요, 너무 무거워서 안 샀어요.",
                "vietnamese": "Không, vì quá nặng nên tôi không mua.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "반지를 샀어요?",
                "vietnamese": "Bạn đã mua nhẫn chưa?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "아니요, 너무 비싸서 못 샀어요.",
                "vietnamese": "Không, vì quá đắt nên tôi không mua được.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-13-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-13-02-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và xác định đúng hoặc sai.",
          "source": {
            "exercisePages": {
              "start": 280,
              "end": 280
            },
            "answerPages": {
              "start": 361,
              "end": 362
            }
          },
          "audio": {
            "disc": 2,
            "number": 42
          },
          "blocks": [
            {
              "id": "LE-13-02-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "두 사람은 영화를 볼 겁니다."
                }
              ],
              "responseId": "LE-13-02-01-R01",
              "translation": "Hai người sẽ xem phim."
            },
            {
              "id": "LE-13-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "두 사람은 케이크를 샀습니다."
                }
              ],
              "responseId": "LE-13-02-01-R02",
              "translation": "Hai người đã mua bánh kem."
            },
            {
              "id": "LE-13-02-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "네 시에 만나려고 합니다."
                }
              ],
              "responseId": "LE-13-02-01-R03",
              "translation": "Họ định gặp nhau lúc 4 giờ."
            },
            {
              "id": "LE-13-02-01-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": "여자는 아침에 밥을 먹었습니다."
                }
              ],
              "responseId": "LE-13-02-01-R04",
              "translation": "Người phụ nữ đã ăn cơm vào buổi sáng."
            }
          ],
          "responses": [
            {
              "id": "LE-13-02-01-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 361,
                  "original": "(1) ○"
                },
                "explanation": "Hai người đồng ý xem phim ngày mai."
              }
            },
            {
              "id": "LE-13-02-01-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 361,
                  "original": "(2) ×"
                },
                "explanation": "바트 씨 đã mua bánh kem, không phải hai người đang nói chuyện."
              }
            },
            {
              "id": "LE-13-02-01-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 361,
                  "original": "(3) ○"
                },
                "explanation": "Đáp án in là ○. Lời thoại in có vẻ thiếu 시 trong 네 에 만납시다; cần đối chiếu MP3."
              }
            },
            {
              "id": "LE-13-02-01-R04",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 361,
                  "original": "(4) ×"
                },
                "explanation": "Người nói đã ăn bánh mì vào buổi sáng, không phải cơm."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 341,
              "end": 342
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "내일 같이 영화를 볼까요?",
                "vietnamese": "Ngày mai cùng xem phim nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "좋아요.",
                "vietnamese": "Được.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "케이크를 살까요?",
                "vietnamese": "Chúng ta mua bánh kem nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "아니요, 케이크는 바트 씨가 샀어요.",
                "vietnamese": "Không, bạn Bat đã mua bánh kem rồi.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "몇 시에 만날까요?",
                "vietnamese": "Mấy giờ chúng ta gặp nhau?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "네 에 만납시다.",
                "vietnamese": "Chúng ta gặp lúc 4 giờ nhé. (Bản in có vẻ thiếu chữ 시.)",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "빵을 먹을까요?",
                "vietnamese": "Chúng ta ăn bánh mì nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "저는 아침에도 빵을 먹었어요. 밥을 먹읍시다.",
                "vietnamese": "Buổi sáng tôi cũng đã ăn bánh mì rồi. Chúng ta ăn cơm nhé.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-13-02-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và trả lời các câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 280,
              "end": 280
            },
            "answerPages": {
              "start": 361,
              "end": 362
            }
          },
          "audio": {
            "disc": 2,
            "number": 43
          },
          "blocks": [
            {
              "id": "LE-13-02-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "두 사람은 커피를 마시고 어디에 갈 겁니까?"
                }
              ],
              "responseId": "LE-13-02-02-R01",
              "translation": "Hai người sẽ đi đâu sau khi uống cà phê?"
            },
            {
              "id": "LE-13-02-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "여자는 왜 목도리를 사지 않습니까?"
                }
              ],
              "responseId": "LE-13-02-02-R02",
              "translation": "Tại sao người phụ nữ không mua khăn quàng cổ?"
            },
            {
              "id": "LE-13-02-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "아버지 생신이 언제입니까?"
                }
              ],
              "responseId": "LE-13-02-02-R03",
              "translation": "Sinh nhật bố là khi nào?"
            },
            {
              "id": "LE-13-02-02-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": "여자는 아버지 선물로 무엇을 사려고 합니까?"
                }
              ],
              "responseId": "LE-13-02-02-R04",
              "translation": "Người phụ nữ định mua gì làm quà cho bố?"
            }
          ],
          "responses": [
            {
              "id": "LE-13-02-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "공원"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "은행"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "백화점"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 361,
                  "original": "(1) ⓒ"
                },
                "explanation": "Hai người định đến cửa hàng bách hóa."
              }
            },
            {
              "id": "LE-13-02-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "집에 많아서"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "안 예뻐서"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "너무 길어서"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 361,
                  "original": "(2) ⓐ"
                },
                "explanation": "Bố đã có nhiều khăn quàng cổ."
              }
            },
            {
              "id": "LE-13-02-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "다음 주 월요일"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "다음 주 일요일"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "이번 주 일요일"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 361,
                  "original": "(3) ⓐ"
                },
                "explanation": "Sinh nhật bố là thứ hai tuần sau."
              }
            },
            {
              "id": "LE-13-02-02-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "운동화",
                "evidence": {
                  "page": 361,
                  "original": "(4) 운동화"
                },
                "explanation": "Bố mới bắt đầu tập thể dục nên cô ấy muốn mua giày thể thao.",
                "accepted": [
                  "운동화를",
                  "운동화를 사려고 합니다",
                  "운동화를 사려고 합니다.",
                  "운동화를 사려고 해요",
                  "운동화를 사려고 해요."
                ]
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 342,
              "end": 342
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "유진",
                "korean": "우리 커피 마시고 같이 백화점에 갈까요?",
                "vietnamese": "Chúng ta uống cà phê rồi cùng đến cửa hàng bách hóa nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "준영",
                "korean": "네, 좋아요. 같이 가요. 그런데 뭘 살 거예요?",
                "vietnamese": "Vâng, được. Cùng đi nhé. Nhưng bạn định mua gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "유진",
                "korean": "다음 주 월요일이 아버지 생신이라서 선물을 사려고 해요. 뭘 살까요?",
                "vietnamese": "Vì thứ hai tuần sau là sinh nhật bố nên tôi định mua quà. Nên mua gì nhỉ?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "준영",
                "korean": "음……, 목도리는 어때요?",
                "vietnamese": "Ừm… khăn quàng cổ thì sao?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "유진",
                "korean": "아버지는 목도리가 많아요.",
                "vietnamese": "Bố tôi có nhiều khăn quàng cổ.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "준영",
                "korean": "그럼 신발은 어때요?",
                "vietnamese": "Vậy giày thì sao?",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "유진",
                "korean": "아! 요즘 아버지가 운동을 시작하셨어요. 운동화가 좋겠어요.",
                "vietnamese": "À! Dạo này bố tôi mới bắt đầu tập thể dục. Giày thể thao chắc sẽ tốt.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-13-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-13-03-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 281,
              "end": 281
            },
            "answerPages": {
              "start": 361,
              "end": 362
            }
          },
          "audio": {
            "disc": 2,
            "number": 44
          },
          "blocks": [
            {
              "id": "LE-13-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "우리 커피 마시고 같이 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R01"
                    },
                    {
                      "type": "text",
                      "text": " 갈까요?"
                    }
                  ]
                },
                {
                  "speaker": "준영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "네, 좋아요. 같이 가요. 그런데 뭘 살 거예요?"
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "다음 주 월요일이 아버지 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R02"
                    },
                    {
                      "type": "text",
                      "text": " 선물을 사려고 해요."
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "뭘 살까요?"
                    }
                  ]
                },
                {
                  "speaker": "준영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "음……, 목도리는 어때요?"
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "아버지는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R03"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                },
                {
                  "speaker": "준영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그럼 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": " 어때요?"
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "아! 요즘 아버지가 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": " 시작하셨어요."
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": " 좋겠어요."
                    }
                  ]
                }
              ],
              "translation": "유진: Chúng ta uống cà phê rồi cùng đến ___ nhé?\n준영: Vâng, được. Cùng đi nhé. Nhưng bạn định mua gì?\n유진: Vì thứ hai tuần sau là ___ của bố nên tôi định mua quà. Nên mua gì nhỉ?\n준영: Ừm… khăn quàng cổ thì sao?\n유진: Bố tôi ___.\n준영: Vậy ___ thì sao?\n유진: À! Dạo này bố tôi mới bắt đầu ___. ___ chắc sẽ tốt."
            },
            {
              "id": "LE-13-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "지훈",
                  "parts": [
                    {
                      "type": "text",
                      "text": "내일이 동생 생일이라서 선물을 사려고 해요. 뭘 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R07"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "수진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "남동생이에요?"
                    }
                  ]
                },
                {
                  "speaker": "지훈",
                  "parts": [
                    {
                      "type": "text",
                      "text": "아니요, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": "이에요."
                    }
                  ]
                },
                {
                  "speaker": "수진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그럼, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R09"
                    },
                    {
                      "type": "text",
                      "text": " 선물하세요."
                    }
                  ]
                },
                {
                  "speaker": "지훈",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R10"
                    },
                    {
                      "type": "text",
                      "text": " 아직 화장은 하지 않아요."
                    }
                  ]
                },
                {
                  "speaker": "수진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그럼, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R11"
                    },
                    {
                      "type": "text",
                      "text": " 어때요?"
                    }
                  ]
                },
                {
                  "speaker": "지훈",
                  "parts": [
                    {
                      "type": "text",
                      "text": "아! 동생이 요리를 좋아해요. "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-13-03-01-R12"
                    },
                    {
                      "type": "text",
                      "text": " 좋겠어요."
                    }
                  ]
                }
              ],
              "translation": "지훈: Vì ngày mai là sinh nhật em tôi nên tôi định mua quà. Nên ___ gì nhỉ?\n수진: Em trai à?\n지훈: Không, là ___.\n수진: Vậy hãy tặng ___.\n지훈: Vì ___ nên em ấy chưa trang điểm.\n수진: Vậy ___ thì sao?\n지훈: À! Em tôi thích nấu ăn. ___ chắc sẽ tốt."
            }
          ],
          "responses": [
            {
              "id": "LE-13-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "백화점에",
                "evidence": {
                  "page": 361,
                  "original": "백화점에"
                },
                "explanation": "Địa điểm đến: cửa hàng bách hóa, kèm 에.",
                "accepted": []
              }
            },
            {
              "id": "LE-13-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "생신이라서",
                "evidence": {
                  "page": 361,
                  "original": "생신이라서"
                },
                "explanation": "Vì là sinh nhật (kính ngữ 생신 + 이라서).",
                "accepted": []
              }
            },
            {
              "id": "LE-13-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "목도리가 많아요",
                "evidence": {
                  "page": 361,
                  "original": "목도리가 많아요"
                },
                "explanation": "Bố có nhiều khăn quàng cổ.",
                "accepted": []
              }
            },
            {
              "id": "LE-13-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "신발은",
                "evidence": {
                  "page": 361,
                  "original": "신발은"
                },
                "explanation": "Đề xuất giày, dùng 은.",
                "accepted": []
              }
            },
            {
              "id": "LE-13-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "운동을",
                "evidence": {
                  "page": 362,
                  "original": "운동을"
                },
                "explanation": "Tân ngữ của 시작하다: 운동을.",
                "accepted": []
              }
            },
            {
              "id": "LE-13-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "운동화가",
                "evidence": {
                  "page": 362,
                  "original": "운동화가"
                },
                "explanation": "Giày thể thao là lựa chọn tốt, dùng 가.",
                "accepted": []
              }
            },
            {
              "id": "LE-13-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "살까요",
                "evidence": {
                  "page": 362,
                  "original": "살까요"
                },
                "explanation": "Hỏi nên mua gì: 뭘 살까요?",
                "accepted": []
              }
            },
            {
              "id": "LE-13-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "여동생",
                "evidence": {
                  "page": 362,
                  "original": "여동생"
                },
                "explanation": "Em gái; 이에요 đã có sẵn sau ô trống.",
                "accepted": []
              }
            },
            {
              "id": "LE-13-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "화장품을",
                "evidence": {
                  "page": 362,
                  "original": "화장품을"
                },
                "explanation": "Mỹ phẩm + tiểu từ tân ngữ 을.",
                "accepted": []
              }
            },
            {
              "id": "LE-13-03-01-R10",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "학생이라서",
                "evidence": {
                  "page": 362,
                  "original": "학생이라서"
                },
                "explanation": "Vì là học sinh (학생 + 이라서).",
                "accepted": []
              }
            },
            {
              "id": "LE-13-03-01-R11",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "책은",
                "evidence": {
                  "page": 362,
                  "original": "책은"
                },
                "explanation": "Đề xuất sách, dùng 은.",
                "accepted": []
              }
            },
            {
              "id": "LE-13-03-01-R12",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "요리책이",
                "evidence": {
                  "page": 362,
                  "original": "요리책이"
                },
                "explanation": "Sách dạy nấu ăn + tiểu từ chủ ngữ 이.",
                "accepted": []
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 342,
              "end": 342
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "유진",
                "korean": "우리 커피 마시고 같이 백화점에 갈까요?",
                "vietnamese": "Chúng ta uống cà phê rồi cùng đến cửa hàng bách hóa nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "준영",
                "korean": "네, 좋아요. 같이 가요. 그런데 뭘 살 거예요?",
                "vietnamese": "Vâng, được. Cùng đi nhé. Nhưng bạn định mua gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "유진",
                "korean": "다음 주 월요일이 아버지 생신이라서 선물을 사려고 해요. 뭘 살까요?",
                "vietnamese": "Vì thứ hai tuần sau là sinh nhật bố nên tôi định mua quà. Nên mua gì nhỉ?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "준영",
                "korean": "음……, 목도리는 어때요?",
                "vietnamese": "Ừm… khăn quàng cổ thì sao?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "유진",
                "korean": "아버지는 목도리가 많아요.",
                "vietnamese": "Bố tôi có nhiều khăn quàng cổ.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "준영",
                "korean": "그럼 신발은 어때요?",
                "vietnamese": "Vậy giày thì sao?",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "유진",
                "korean": "아! 요즘 아버지가 운동을 시작하셨어요. 운동화가 좋겠어요.",
                "vietnamese": "À! Dạo này bố tôi mới bắt đầu tập thể dục. Giày thể thao chắc sẽ tốt.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "지훈",
                "korean": "내일이 동생 생일이라서 선물을 사려고 해요. 뭘 살까요?",
                "vietnamese": "Vì ngày mai là sinh nhật em tôi nên tôi định mua quà. Nên mua gì nhỉ?",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "수진",
                "korean": "남동생이에요?",
                "vietnamese": "Em trai à?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "지훈",
                "korean": "아니요, 여동생이에요.",
                "vietnamese": "Không, là em gái.",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "수진",
                "korean": "그럼, 화장품을 선물하세요.",
                "vietnamese": "Vậy hãy tặng mỹ phẩm.",
                "start": null,
                "end": null
              },
              {
                "id": "S12",
                "speaker": "지훈",
                "korean": "학생이라서 아직 화장은 하지 않아요.",
                "vietnamese": "Vì còn là học sinh nên em ấy chưa trang điểm.",
                "start": null,
                "end": null
              },
              {
                "id": "S13",
                "speaker": "수진",
                "korean": "그럼, 책은 어때요?",
                "vietnamese": "Vậy sách thì sao?",
                "start": null,
                "end": null
              },
              {
                "id": "S14",
                "speaker": "지훈",
                "korean": "아! 동생이 요리를 좋아해요. 요리책이 좋겠어요.",
                "vietnamese": "À! Em tôi thích nấu ăn. Sách dạy nấu ăn chắc sẽ tốt.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-13-03-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và trả lời các câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 281,
              "end": 281
            },
            "answerPages": {
              "start": 361,
              "end": 362
            }
          },
          "audio": {
            "disc": 2,
            "number": 45
          },
          "blocks": [
            {
              "id": "LE-13-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "민준 씨는 누구에게 선물을 하려고 합니까?"
                }
              ],
              "responseId": "LE-13-03-02-R01",
              "translation": "Minjun định tặng quà cho ai?"
            },
            {
              "id": "LE-13-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "민준 씨는 무엇을 샀습니까?"
                }
              ],
              "responseId": "LE-13-03-02-R02",
              "translation": "Minjun đã mua gì?"
            }
          ],
          "responses": [
            {
              "id": "LE-13-03-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "어머니"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "여동생"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "여자 친구"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 362,
                  "original": "(1) ⓒ"
                },
                "explanation": "Minjun mua quà sinh nhật cho bạn gái."
              }
            },
            {
              "id": "LE-13-03-02-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "시계",
                "evidence": {
                  "page": 362,
                  "original": "(2) 시계"
                },
                "explanation": "Anh ấy mua đồng hồ nhỏ và đẹp.",
                "accepted": [
                  "시계를",
                  "시계를 샀습니다",
                  "시계를 샀습니다.",
                  "시계를 샀어요",
                  "시계를 샀어요."
                ]
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 342,
              "end": 342
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "민준 씨, 여자 친구 생일 선물 샀어요?",
                "vietnamese": "Minjun, bạn đã mua quà sinh nhật cho bạn gái chưa?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "네, 어제 백화점에서 세 시간 동안 선물을 골랐어요.",
                "vietnamese": "Rồi, hôm qua tôi đã chọn quà ở cửa hàng bách hóa suốt ba tiếng.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "왜 그렇게 오래 골랐어요?",
                "vietnamese": "Sao bạn chọn lâu thế?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "처음에는 목걸이를 사고 싶었어요. 하지만 목걸이는 너무 비싸서 못 샀어요. 그 다음에는 가방을 사려고 했어요. 하지만 그 가방은 너무 무거워서 안 샀어요.",
                "vietnamese": "Ban đầu tôi muốn mua dây chuyền. Nhưng dây chuyền quá đắt nên tôi không mua được. Sau đó tôi định mua túi. Nhưng chiếc túi ấy quá nặng nên tôi không mua.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "그래서 뭘 샀어요?",
                "vietnamese": "Vậy bạn đã mua gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "시계를 샀어요. 작고 예뻐요.",
                "vietnamese": "Tôi mua đồng hồ. Nó nhỏ và đẹp.",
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
