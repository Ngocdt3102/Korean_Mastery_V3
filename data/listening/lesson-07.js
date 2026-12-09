/* Listening Schema V2 · ready */
const LISTENING_LESSON_07 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 7,
  "status": "ready",
  "title": {
    "korean": "물건 사기 (1)",
    "vietnamese": "Mua sắm (1)"
  },
  "sections": [
    {
      "id": "LS-07-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-07-01-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và chọn câu/ nội dung đúng.",
          "source": {
            "exercisePages": {
              "start": 159,
              "end": 159
            },
            "answerPages": {
              "start": 354,
              "end": 354
            }
          },
          "audio": {
            "disc": 1,
            "number": 66
          },
          "blocks": [
            {
              "id": "LE-07-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-07-01-01-R01",
              "translation": "Cột 1: cá, nước ép, sách. Cột 2: 1, 2, 3. Cột 3: chai (병), quyển (권), con (마리)."
            }
          ],
          "responses": [
            {
              "id": "LE-07-01-01-R01",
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
                          "type": "image",
                          "file": "159-1-01.webp",
                          "alt": "생선"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "image",
                          "file": "159-1-02.webp",
                          "alt": "주스"
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "image",
                          "file": "159-1-03.webp",
                          "alt": "책"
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
                          "text": "1"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "text",
                          "text": "2"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "text",
                          "text": "3"
                        }
                      ]
                    }
                  ]
                },
                {
                  "id": "C3",
                  "title": null,
                  "items": [
                    {
                      "id": "C3N1",
                      "content": [
                        {
                          "type": "text",
                          "text": "병"
                        }
                      ]
                    },
                    {
                      "id": "C3N2",
                      "content": [
                        {
                          "type": "text",
                          "text": "권"
                        }
                      ]
                    },
                    {
                      "id": "C3N3",
                      "content": [
                        {
                          "type": "text",
                          "text": "마리"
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
                },
                {
                  "fromColumn": "C2",
                  "toColumn": "C3",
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
                    "to": "a"
                  },
                  {
                    "from": "L3",
                    "to": "c"
                  },
                  {
                    "from": "b",
                    "to": "C3N3"
                  },
                  {
                    "from": "a",
                    "to": "C3N1"
                  },
                  {
                    "from": "c",
                    "to": "C3N2"
                  }
                ],
                "evidence": {
                  "page": 354,
                  "original": "(1) ②–ⓒ (2) ①–ⓐ (3) ③–ⓑ"
                },
                "explanation": "Cá: 2 con; nước ép: 1 chai; sách: 3 quyển."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 336,
              "end": 336
            },
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": "생선 두 마리 주세요.",
                "vietnamese": "Cho tôi hai con cá.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "아주머니, 주스 한 병 주세요.",
                "vietnamese": "Cô ơi, cho tôi một chai nước ép.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "이 책 세 권 주세요.",
                "vietnamese": "Cho tôi ba quyển sách này.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-07-01-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và chọn bức tranh đúng.",
          "source": {
            "exercisePages": {
              "start": 159,
              "end": 159
            },
            "answerPages": {
              "start": 354,
              "end": 354
            }
          },
          "audio": {
            "disc": 1,
            "number": 67
          },
          "blocks": [
            {
              "id": "LE-07-01-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-07-01-02-R01",
              "translation": "A. Cửa hàng quần áo; B. Quầy hàng ở chợ; C. Cửa hàng giày dép."
            },
            {
              "id": "LE-07-01-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [],
              "responseId": "LE-07-01-02-R02",
              "translation": "A. Cửa hàng quần áo; B. Cửa hàng hoa; C. Cửa hàng trái cây."
            },
            {
              "id": "LE-07-01-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [],
              "responseId": "LE-07-01-02-R03",
              "translation": "A. Hiệu sách; B. Tách và bát đĩa; C. Cửa hàng mỹ phẩm."
            }
          ],
          "responses": [
            {
              "id": "LE-07-01-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-2-01-a.webp",
                      "alt": "옷 가게"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-2-01-b.webp",
                      "alt": "시장 상품 진열대"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-2-01-c.webp",
                      "alt": "신발 가게"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 354,
                  "original": "(1) ⓐ"
                },
                "explanation": null
              }
            },
            {
              "id": "LE-07-01-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-2-02-a.webp",
                      "alt": "옷 가게"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-2-02-b.webp",
                      "alt": "꽃 가게"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-2-02-c.webp",
                      "alt": "과일 가게"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 354,
                  "original": "(2) ⓑ"
                },
                "explanation": null
              }
            },
            {
              "id": "LE-07-01-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-2-03-a.webp",
                      "alt": "서점"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-2-03-b.webp",
                      "alt": "찻잔과 그릇"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-2-03-c.webp",
                      "alt": "화장품 가게"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 354,
                  "original": "(3) ⓐ"
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 337,
              "end": 337
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "바지를 사고 싶어요.",
                "vietnamese": "Tôi muốn mua quần.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "이 바지는 어때요?",
                "vietnamese": "Chiếc quần này thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "이 장미 어때요?",
                "vietnamese": "Hoa hồng này thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "아, 예뻐요.",
                "vietnamese": "Ồ, đẹp quá.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "이 책 한 권 주세요.",
                "vietnamese": "Cho tôi một quyển sách này.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "네, 여기 있습니다.",
                "vietnamese": "Vâng, đây ạ.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-07-01-03",
          "order": 3,
          "revision": 1,
          "instruction": "Nghe hội thoại và chọn đồ vật mà nhân vật trong đoạn băng đã mua.",
          "source": {
            "exercisePages": {
              "start": 159,
              "end": 159
            },
            "answerPages": {
              "start": 354,
              "end": 354
            }
          },
          "audio": {
            "disc": 1,
            "number": 68
          },
          "blocks": [
            {
              "id": "LE-07-01-03-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-07-01-03-R01",
              "translation": "A. Một táo, một lê; B. Một táo, hai lê; C. Hai táo, một lê."
            }
          ],
          "responses": [
            {
              "id": "LE-07-01-03-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-3-01-a.webp",
                      "alt": "사과 한 개, 배 한 개"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-3-01-b.webp",
                      "alt": "사과 한 개, 배 두 개"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "image",
                      "file": "159-3-01-c.webp",
                      "alt": "사과 두 개, 배 한 개"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 354,
                  "original": "ⓒ"
                },
                "explanation": "Người mua yêu cầu hai quả táo và một quả lê."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 337,
              "end": 337
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "아주머니, 이 사과 얼마예요?",
                "vietnamese": "Cô ơi, táo này giá bao nhiêu?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "한 개에 1,000원이에요.",
                "vietnamese": "1.000 won một quả.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "배는 얼마예요?",
                "vietnamese": "Lê giá bao nhiêu?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "한 개에 1,000원이에요.",
                "vietnamese": "1.000 won một quả.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "사과 두 개하고 배 한 개 주세요.",
                "vietnamese": "Cho tôi hai quả táo và một quả lê.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "네, 여기 있습니다.",
                "vietnamese": "Vâng, đây ạ.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-07-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-07-02-01",
          "order": 1,
          "revision": 1,
          "instruction": "Hãy nghe hội thoại, nếu đúng nội dung thì đánh dấu ○; nếu sai nội dung thì đánh dấu ×.",
          "source": {
            "exercisePages": {
              "start": 160,
              "end": 160
            },
            "answerPages": {
              "start": 354,
              "end": 354
            }
          },
          "audio": {
            "disc": 1,
            "number": 69
          },
          "blocks": [
            {
              "id": "LE-07-02-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "공책은 비싸요."
                }
              ],
              "responseId": "LE-07-02-01-R01",
              "translation": "Vở đắt."
            },
            {
              "id": "LE-07-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "흐엉 씨는 키가 커요."
                }
              ],
              "responseId": "LE-07-02-01-R02",
              "translation": "Hương cao."
            },
            {
              "id": "LE-07-02-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "과자는 맛있어요."
                }
              ],
              "responseId": "LE-07-02-01-R03",
              "translation": "Bánh kẹo ngon."
            },
            {
              "id": "LE-07-02-01-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": "교실에 시계는 없어요."
                }
              ],
              "responseId": "LE-07-02-01-R04",
              "translation": "Trong phòng học không có đồng hồ."
            }
          ],
          "responses": [
            {
              "id": "LE-07-02-01-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 354,
                  "original": "(1) ×"
                },
                "explanation": "Vở rẻ, sách đắt."
              }
            },
            {
              "id": "LE-07-02-01-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 354,
                  "original": "(2) ○"
                },
                "explanation": "Hương cao, Hoa thấp."
              }
            },
            {
              "id": "LE-07-02-01-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 354,
                  "original": "(3) ×"
                },
                "explanation": "Trái cây ngon, bánh kẹo không ngon."
              }
            },
            {
              "id": "LE-07-02-01-R04",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 354,
                  "original": "(4) ○"
                },
                "explanation": "Trong lớp có bàn học nhưng không có đồng hồ."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 337,
              "end": 337
            },
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": "공책은 싸요. 책은 비싸요.",
                "vietnamese": "Vở rẻ. Sách đắt.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "흐엉 씨는 키가 커요. 화 씨는 키가 작아요.",
                "vietnamese": "Hương cao. Hoa thấp.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "과일은 맛있어요. 과자는 맛없어요.",
                "vietnamese": "Trái cây ngon. Bánh kẹo không ngon.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "교실에 책상은 있어요. 시계는 없어요.",
                "vietnamese": "Trong lớp có bàn học. Không có đồng hồ.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-07-02-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 160,
              "end": 160
            },
            "answerPages": {
              "start": 354,
              "end": 354
            }
          },
          "audio": {
            "disc": 1,
            "number": 70
          },
          "blocks": [
            {
              "id": "LE-07-02-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "사과는 얼마입니까?"
                }
              ],
              "responseId": "LE-07-02-02-R01",
              "translation": "Táo giá bao nhiêu?"
            },
            {
              "id": "LE-07-02-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "이 사람은 무엇을 샀습니까?"
                }
              ],
              "responseId": "LE-07-02-02-R02",
              "translation": "Người này đã mua gì?"
            },
            {
              "id": "LE-07-02-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "이 사람이 산 것은 모두 얼마입니까?"
                }
              ],
              "responseId": "LE-07-02-02-R03",
              "translation": "Tất cả những thứ người này mua giá bao nhiêu?"
            }
          ],
          "responses": [
            {
              "id": "LE-07-02-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "한 개에 1,000원"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "한 개에 2,000원"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "한 개에 3,000원"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 354,
                  "original": "(1) ⓐ"
                },
                "explanation": "Táo giá 1.000 won một quả."
              }
            },
            {
              "id": "LE-07-02-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "160-2-02-a.webp",
                      "alt": "사과 한 개, 생선 한 마리"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "160-2-02-b.webp",
                      "alt": "사과 두 개, 생선 세 마리"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "image",
                      "file": "160-2-02-c.webp",
                      "alt": "사과 세 개, 생선 두 마리"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 354,
                  "original": "(2) ⓑ"
                },
                "explanation": "Hai quả táo và ba con cá."
              }
            },
            {
              "id": "LE-07-02-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "16,000원"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "7,000원"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "4,000원"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 354,
                  "original": "(3) ⓑ"
                },
                "explanation": "2 × 1.000 + 5.000 = 7.000 won."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 337,
              "end": 337
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "유나",
                "korean": "아주머니, 이 사과 얼마예요?",
                "vietnamese": "Cô ơi, táo này giá bao nhiêu?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "주인",
                "korean": "한 개에 1,000원이에요.",
                "vietnamese": "1.000 won một quả.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "유나",
                "korean": "생선은 얼마예요?",
                "vietnamese": "Cá giá bao nhiêu?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "주인",
                "korean": "세 마리에 5,000원이에요.",
                "vietnamese": "5.000 won ba con.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "유나",
                "korean": "사과 두 개하고 생선 세 마리 주세요.",
                "vietnamese": "Cho tôi hai quả táo và ba con cá.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-07-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-07-03-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 161,
              "end": 161
            },
            "answerPages": {
              "start": 354,
              "end": 354
            }
          },
          "audio": {
            "disc": 1,
            "number": 71
          },
          "blocks": [
            {
              "id": "LE-07-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "유나",
                  "parts": [
                    {
                      "type": "text",
                      "text": "아주머니, 이 사과 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R01"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "주인",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R02"
                    },
                    {
                      "type": "text",
                      "text": "에 1,000원이에요."
                    }
                  ]
                },
                {
                  "speaker": "유나",
                  "parts": [
                    {
                      "type": "text",
                      "text": "생선은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R03"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "주인",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": "에 5,000원이에요."
                    }
                  ]
                },
                {
                  "speaker": "유나",
                  "parts": [
                    {
                      "type": "text",
                      "text": "사과 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": "하고 생선 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": " 주세요."
                    }
                  ]
                }
              ],
              "translation": "Yuna: Cô ơi, táo này ___?\nChủ cửa hàng: ___ giá 1.000 won.\nYuna: Cá thì ___?\nChủ cửa hàng: ___ giá 5.000 won.\nYuna: Cho tôi ___ táo và ___ cá."
            },
            {
              "id": "LE-07-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "유나",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R07"
                    },
                    {
                      "type": "text",
                      "text": " 가요?"
                    }
                  ]
                },
                {
                  "speaker": "흐엉",
                  "parts": [
                    {
                      "type": "text",
                      "text": "저는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": " 가요."
                    }
                  ]
                },
                {
                  "speaker": "유나",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그래요? 저는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R09"
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R10"
                    },
                    {
                      "type": "text",
                      "text": " 싶어요."
                    }
                  ]
                },
                {
                  "speaker": "흐엉",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그럼 같이 가요."
                    }
                  ]
                }
              ],
              "translation": "Yuna: Bạn đi ___?\nHương: Tôi đi ___.\nYuna: Vậy à? Tôi muốn ___ ___.\nHương: Vậy thì cùng đi nhé."
            }
          ],
          "responses": [
            {
              "id": "LE-07-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "얼마예요",
                "evidence": {
                  "page": 354,
                  "original": "얼마예요"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-07-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "한 개",
                "evidence": {
                  "page": 354,
                  "original": "한 개"
                },
                "explanation": null,
                "accepted": [
                  "1개",
                  "1 개"
                ]
              }
            },
            {
              "id": "LE-07-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "얼마예요",
                "evidence": {
                  "page": 354,
                  "original": "얼마예요"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-07-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "세 마리",
                "evidence": {
                  "page": 354,
                  "original": "세 마리"
                },
                "explanation": null,
                "accepted": [
                  "3마리",
                  "3 마리"
                ]
              }
            },
            {
              "id": "LE-07-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "두 개",
                "evidence": {
                  "page": 354,
                  "original": "두 개"
                },
                "explanation": null,
                "accepted": [
                  "2개",
                  "2 개"
                ]
              }
            },
            {
              "id": "LE-07-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "세 마리",
                "evidence": {
                  "page": 354,
                  "original": "세 마리"
                },
                "explanation": null,
                "accepted": [
                  "3마리",
                  "3 마리"
                ]
              }
            },
            {
              "id": "LE-07-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "어디에",
                "evidence": {
                  "page": 354,
                  "original": "어디에"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-07-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "시장에",
                "evidence": {
                  "page": 354,
                  "original": "시장에"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-07-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "채소를",
                "evidence": {
                  "page": 354,
                  "original": "채소를"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-07-03-01-R10",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "사고",
                "evidence": {
                  "page": 354,
                  "original": "사고"
                },
                "explanation": null,
                "accepted": []
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 337,
              "end": 337
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "유나",
                "korean": "아주머니, 이 사과 얼마예요?",
                "vietnamese": "Cô ơi, táo này giá bao nhiêu?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "주인",
                "korean": "한 개에 1,000원이에요.",
                "vietnamese": "1.000 won một quả.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "유나",
                "korean": "생선은 얼마예요?",
                "vietnamese": "Cá giá bao nhiêu?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "주인",
                "korean": "세 마리에 5,000원이에요.",
                "vietnamese": "5.000 won ba con.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "유나",
                "korean": "사과 두 개하고 생선 세 마리 주세요.",
                "vietnamese": "Cho tôi hai quả táo và ba con cá.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "유나",
                "korean": "어디에 가요?",
                "vietnamese": "Bạn đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "흐엉",
                "korean": "저는 시장에 가요.",
                "vietnamese": "Tôi đi chợ.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "유나",
                "korean": "그래요? 저는 채소를 사고 싶어요.",
                "vietnamese": "Vậy à? Tôi muốn mua rau.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "흐엉",
                "korean": "그럼 같이 가요.",
                "vietnamese": "Vậy thì cùng đi nhé.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-07-03-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe hội thoại giữa hai người và chọn câu trả lời phù hợp.",
          "source": {
            "exercisePages": {
              "start": 161,
              "end": 161
            },
            "answerPages": {
              "start": 354,
              "end": 354
            }
          },
          "audio": {
            "disc": 1,
            "number": 72
          },
          "blocks": [
            {
              "id": "LE-07-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "이 사람이 무엇을 샀습니까? 모두 고르세요."
                }
              ],
              "responseId": "LE-07-03-02-R01",
              "translation": "Người này đã mua gì? Hãy chọn tất cả đáp án phù hợp."
            },
            {
              "id": "LE-07-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "필통은 어때요?"
                }
              ],
              "responseId": "LE-07-03-02-R02",
              "translation": "Hộp bút thế nào?"
            }
          ],
          "responses": [
            {
              "id": "LE-07-03-02-R01",
              "kind": "multiple-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "책"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "연필"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "공책"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": [
                  "c"
                ],
                "evidence": {
                  "page": 354,
                  "original": "(1) ⓒ"
                },
                "explanation": "Trong các lựa chọn, chỉ có vở được mua. Hộp bút cũng được mua nhưng không có trong lựa chọn."
              }
            },
            {
              "id": "LE-07-03-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "좋아요"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "예뻐요"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "비싸요"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 354,
                  "original": "(2) ⓑ"
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 337,
              "end": 337
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "공책을 사고 싶어요.",
                "vietnamese": "Tôi muốn mua vở.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "이 공책은 어때요?",
                "vietnamese": "Quyển vở này thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "좋아요. 필통은 어디에 있어요?",
                "vietnamese": "Tốt đấy. Hộp bút ở đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "저기 있습니다.",
                "vietnamese": "Ở đằng kia.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "저 필통이 예뻐요. 공책 세 권하고 필통 한 개 주세요.",
                "vietnamese": "Hộp bút kia đẹp. Cho tôi ba quyển vở và một hộp bút.",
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
