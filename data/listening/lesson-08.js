/* Listening Schema V2 · ready */
const LISTENING_LESSON_08 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 8,
  "status": "ready",
  "title": {
    "korean": "음식",
    "vietnamese": "Thức ăn"
  },
  "sections": [
    {
      "id": "LS-08-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-08-01-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và liên kết những thông tin có liên quan đến nhau.",
          "source": {
            "exercisePages": {
              "start": 179,
              "end": 179
            },
            "answerPages": {
              "start": 355,
              "end": 355
            }
          },
          "audio": {
            "disc": 1,
            "number": 76
          },
          "blocks": [
            {
              "id": "LE-08-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-08-01-01-R01",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-08-01-01-R01",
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
                          "file": "179-1-01.webp",
                          "alt": "Kem ốc quế"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "image",
                          "file": "179-1-02.webp",
                          "alt": "Quả chanh vàng"
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "image",
                          "file": "179-1-03.webp",
                          "alt": "Lọ muối"
                        }
                      ]
                    },
                    {
                      "id": "L4",
                      "content": [
                        {
                          "type": "image",
                          "file": "179-1-04.webp",
                          "alt": "Tách cà phê"
                        }
                      ]
                    },
                    {
                      "id": "L5",
                      "content": [
                        {
                          "type": "image",
                          "file": "179-1-05.webp",
                          "alt": "Ớt đỏ và xanh"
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
                          "text": "셔요"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "text",
                          "text": "달아요"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "text",
                          "text": "써요"
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "text",
                          "text": "매워요"
                        }
                      ]
                    },
                    {
                      "id": "e",
                      "content": [
                        {
                          "type": "text",
                          "text": "짜요"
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
                    "to": "a"
                  },
                  {
                    "from": "L3",
                    "to": "e"
                  },
                  {
                    "from": "L4",
                    "to": "c"
                  },
                  {
                    "from": "L5",
                    "to": "d"
                  }
                ],
                "evidence": {
                  "page": 355,
                  "original": "(1) ⓑ (2) ⓐ (3) ⓔ (4) ⓒ (5) ⓓ"
                },
                "explanation": "Kem ngọt, chanh chua, muối mặn, cà phê đắng, ớt cay."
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
                "korean": "아이스크림은 달아요.",
                "vietnamese": "Kem ngọt.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "레몬은 셔요.",
                "vietnamese": "Chanh chua.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "소금은 짜요.",
                "vietnamese": "Muối mặn.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "커피는 써요.",
                "vietnamese": "Cà phê đắng.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": null,
                "korean": "고추는 매워요.",
                "vietnamese": "Ớt cay.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-08-01-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và chọn câu/nội dung đúng.",
          "source": {
            "exercisePages": {
              "start": 179,
              "end": 179
            },
            "answerPages": {
              "start": 355,
              "end": 355
            }
          },
          "audio": {
            "disc": 1,
            "number": 77
          },
          "blocks": [
            {
              "id": "LE-08-01-02-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "비빔밥은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-01-02-R01"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "Cơm trộn thì (cay / không cay)."
            },
            {
              "id": "LE-08-01-02-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "된장찌개는 조금 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-01-02-R02"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "Canh tương đậu thì (hơi mặn / không mặn)."
            },
            {
              "id": "LE-08-01-02-B03",
              "type": "inline",
              "label": "3",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "콜라는 조금 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-01-02-R03"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "Coca thì (hơi ngọt / không ngọt)."
            },
            {
              "id": "LE-08-01-02-B04",
              "type": "inline",
              "label": "4",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "이 커피는 조금 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-01-02-R04"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "Cà phê này (hơi đắng / không đắng)."
            },
            {
              "id": "LE-08-01-02-B05",
              "type": "inline",
              "label": "5",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "이 국은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-01-02-R05"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "Canh này (nhạt / không nhạt)."
            }
          ],
          "responses": [
            {
              "id": "LE-08-01-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "맵습니다"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "맵지 않습니다"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 355,
                  "original": "맵습니다"
                },
                "explanation": "Cơm trộn cay."
              }
            },
            {
              "id": "LE-08-01-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "짭니다"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "짜지 않습니다"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 355,
                  "original": "짭니다"
                },
                "explanation": "Canh tương đậu hơi mặn."
              }
            },
            {
              "id": "LE-08-01-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "답니다"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "달지 않습니다"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 355,
                  "original": "답니다"
                },
                "explanation": "Coca hơi ngọt."
              }
            },
            {
              "id": "LE-08-01-02-R04",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "써요"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "쓰지 않아요"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 355,
                  "original": "써요"
                },
                "explanation": "Cà phê này hơi đắng."
              }
            },
            {
              "id": "LE-08-01-02-R05",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "싱겁습니다"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "싱겁지 않습니다"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 355,
                  "original": "싱겁지 않습니다"
                },
                "explanation": "Canh này không nhạt."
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
                "korean": "비빔밥은 매워요.",
                "vietnamese": "Cơm trộn cay.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "된장찌개는 조금 짜요.",
                "vietnamese": "Canh tương đậu hơi mặn.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "콜라는 조금 달아요.",
                "vietnamese": "Coca hơi ngọt.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "이 커피는 조금 씁니다.",
                "vietnamese": "Cà phê này hơi đắng.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": null,
                "korean": "이 국은 싱겁지 않아요.",
                "vietnamese": "Canh này không nhạt.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-08-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-08-02-01",
          "order": 1,
          "revision": 1,
          "instruction": "Hãy nghe hội thoại, nếu đúng nội dung thì đánh dấu ○; nếu sai nội dung đánh dấu ×.",
          "source": {
            "exercisePages": {
              "start": 180,
              "end": 180
            },
            "answerPages": {
              "start": 355,
              "end": 355
            }
          },
          "audio": {
            "disc": 1,
            "number": 78
          },
          "blocks": [
            {
              "id": "LE-08-02-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "일죽(cháo lươn)이 매워요."
                }
              ],
              "responseId": "LE-08-02-01-R01",
              "translation": "Cháo lươn cay."
            },
            {
              "id": "LE-08-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "멉당국(canh mướp đắng)이 셔요."
                }
              ],
              "responseId": "LE-08-02-01-R02",
              "translation": "Canh mướp đắng chua."
            },
            {
              "id": "LE-08-02-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "된장찌개가 짜요."
                }
              ],
              "responseId": "LE-08-02-01-R03",
              "translation": "Canh tương đậu mặn."
            },
            {
              "id": "LE-08-02-01-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": "김치가 매워요."
                }
              ],
              "responseId": "LE-08-02-01-R04",
              "translation": "Kimchi cay."
            }
          ],
          "responses": [
            {
              "id": "LE-08-02-01-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 355,
                  "original": "(1) ×"
                },
                "explanation": "Cháo lươn không cay."
              }
            },
            {
              "id": "LE-08-02-01-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 355,
                  "original": "(2) ○"
                },
                "explanation": "Người nói xác nhận canh chua."
              }
            },
            {
              "id": "LE-08-02-01-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 355,
                  "original": "(3) ○"
                },
                "explanation": "Canh tương đậu hơi mặn."
              }
            },
            {
              "id": "LE-08-02-01-R04",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 355,
                  "original": "(4) ○"
                },
                "explanation": "Kimchi rất cay."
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
                "korean": "일죽이 매워요?",
                "vietnamese": "Cháo lươn có cay không?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "아니요, 맵지 않아요.",
                "vietnamese": "Không, không cay.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "멉당국이 써요?",
                "vietnamese": "Canh mướp đắng có đắng không?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "아니요, 셔요.",
                "vietnamese": "Không, chua.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "된장찌개가 짜요?",
                "vietnamese": "Canh tương đậu có mặn không?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "네, 조금 짜요.",
                "vietnamese": "Vâng, hơi mặn.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "김치가 매워요?",
                "vietnamese": "Kimchi có cay không?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "네, 아주 매워요.",
                "vietnamese": "Vâng, rất cay.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-08-02-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe hội thoại và đánh dấu ✓ vào món ăn ưa thích của từng người.",
          "source": {
            "exercisePages": {
              "start": 180,
              "end": 180
            },
            "answerPages": {
              "start": 355,
              "end": 355
            }
          },
          "audio": {
            "disc": 1,
            "number": 79
          },
          "blocks": [
            {
              "id": "LE-08-02-02-B01",
              "type": "group",
              "label": "1",
              "layout": "stack",
              "children": [
                {
                  "id": "LE-08-02-02-B02",
                  "type": "question",
                  "label": null,
                  "prompt": [
                    {
                      "type": "group",
                      "layout": "row",
                      "items": [
                        {
                          "type": "text",
                          "text": "수빈"
                        },
                        {
                          "type": "image",
                          "file": "180-2-01-person.webp",
                          "alt": "Nhân vật Subin"
                        }
                      ]
                    }
                  ],
                  "responseId": "LE-08-02-02-R01",
                  "translation": null
                },
                {
                  "id": "LE-08-02-02-B03",
                  "type": "question",
                  "label": null,
                  "prompt": [
                    {
                      "type": "group",
                      "layout": "row",
                      "items": [
                        {
                          "type": "text",
                          "text": "퐁"
                        },
                        {
                          "type": "image",
                          "file": "180-2-02-person.webp",
                          "alt": "Nhân vật Phong"
                        }
                      ]
                    }
                  ],
                  "responseId": "LE-08-02-02-R02",
                  "translation": null
                }
              ],
              "translation": null
            },
            {
              "id": "LE-08-02-02-B04",
              "type": "group",
              "label": "2",
              "layout": "stack",
              "children": [
                {
                  "id": "LE-08-02-02-B05",
                  "type": "question",
                  "label": null,
                  "prompt": [
                    {
                      "type": "group",
                      "layout": "row",
                      "items": [
                        {
                          "type": "text",
                          "text": "남"
                        },
                        {
                          "type": "image",
                          "file": "180-2-03-person.webp",
                          "alt": "Nhân vật Nam"
                        }
                      ]
                    }
                  ],
                  "responseId": "LE-08-02-02-R03",
                  "translation": null
                },
                {
                  "id": "LE-08-02-02-B06",
                  "type": "question",
                  "label": null,
                  "prompt": [
                    {
                      "type": "group",
                      "layout": "row",
                      "items": [
                        {
                          "type": "text",
                          "text": "유나"
                        },
                        {
                          "type": "image",
                          "file": "180-2-04-person.webp",
                          "alt": "Nhân vật Yuna"
                        }
                      ]
                    }
                  ],
                  "responseId": "LE-08-02-02-R04",
                  "translation": null
                }
              ],
              "translation": null
            },
            {
              "id": "LE-08-02-02-B07",
              "type": "group",
              "label": "3",
              "layout": "stack",
              "children": [
                {
                  "id": "LE-08-02-02-B08",
                  "type": "question",
                  "label": null,
                  "prompt": [
                    {
                      "type": "group",
                      "layout": "row",
                      "items": [
                        {
                          "type": "text",
                          "text": "남"
                        },
                        {
                          "type": "image",
                          "file": "180-2-05-person.webp",
                          "alt": "Nhân vật Nam"
                        }
                      ]
                    }
                  ],
                  "responseId": "LE-08-02-02-R05",
                  "translation": null
                },
                {
                  "id": "LE-08-02-02-B09",
                  "type": "question",
                  "label": null,
                  "prompt": [
                    {
                      "type": "group",
                      "layout": "row",
                      "items": [
                        {
                          "type": "text",
                          "text": "지원"
                        },
                        {
                          "type": "image",
                          "file": "180-2-06-person.webp",
                          "alt": "Nhân vật Jiwon"
                        }
                      ]
                    }
                  ],
                  "responseId": "LE-08-02-02-R06",
                  "translation": null
                }
              ],
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-08-02-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-01-a.webp",
                      "alt": "Cơm cuộn kimbap"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-01-b.webp",
                      "alt": "Mì lạnh"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 355,
                  "original": "수빈 - ⓐ"
                },
                "explanation": "Subin thích Cơm cuộn kimbap (김밥)."
              }
            },
            {
              "id": "LE-08-02-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-02-a.webp",
                      "alt": "Cơm trộn bibimbap"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-02-b.webp",
                      "alt": "Canh tương đậu"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 355,
                  "original": "퐁 - ⓑ"
                },
                "explanation": "Phong thích Canh tương đậu (된장찌개)."
              }
            },
            {
              "id": "LE-08-02-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-03-a.webp",
                      "alt": "Mì lạnh"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-03-b.webp",
                      "alt": "Cơm trộn bibimbap"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 355,
                  "original": "남 - ⓑ"
                },
                "explanation": "Nam thích Cơm trộn bibimbap (비빔밥)."
              }
            },
            {
              "id": "LE-08-02-02-R04",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-04-a.webp",
                      "alt": "Mì lạnh"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-04-b.webp",
                      "alt": "Thịt bò bulgogi"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 355,
                  "original": "유나 - ⓑ"
                },
                "explanation": "Yuna thích Thịt bò bulgogi (불고기)."
              }
            },
            {
              "id": "LE-08-02-02-R05",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-05-a.webp",
                      "alt": "Cà phê"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-05-b.webp",
                      "alt": "Trà xanh"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 355,
                  "original": "남 - ⓐ"
                },
                "explanation": "Nam thích Cà phê (커피)."
              }
            },
            {
              "id": "LE-08-02-02-R06",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-06-a.webp",
                      "alt": "Cà phê"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "180-2-06-b.webp",
                      "alt": "Trà xanh"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 355,
                  "original": "지원 - ⓑ"
                },
                "explanation": "Jiwon thích Trà xanh (녹차)."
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
                "speaker": "퐁",
                "korean": "수빈 씨, 무슨 음식을 좋아해요?",
                "vietnamese": "Subin, bạn thích món ăn nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "수빈",
                "korean": "저는 김밥을 좋아해요. 퐁 씨는요?",
                "vietnamese": "Tôi thích kimbap. Còn Phong?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "퐁",
                "korean": "저는 된장찌개를 좋아해요.",
                "vietnamese": "Tôi thích canh tương đậu.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "유나",
                "korean": "남 씨, 냉면을 좋아해요?",
                "vietnamese": "Nam, bạn có thích mì lạnh không?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "남",
                "korean": "아니요, 저는 비빔밥을 좋아해요. 유나 씨는요?",
                "vietnamese": "Không, tôi thích cơm trộn. Còn Yuna?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "유나",
                "korean": "저는 불고기를 좋아해요.",
                "vietnamese": "Tôi thích bulgogi.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "지원",
                "korean": "남 씨, 커피를 좋아해요?",
                "vietnamese": "Nam, bạn có thích cà phê không?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "남",
                "korean": "네, 좋아해요. 지원 씨는요?",
                "vietnamese": "Vâng, tôi thích. Còn Jiwon?",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "지원",
                "korean": "저는 녹차를 좋아해요.",
                "vietnamese": "Tôi thích trà xanh.",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "남",
                "korean": "녹차가 달아요?",
                "vietnamese": "Trà xanh có ngọt không?",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "지원",
                "korean": "아니요, 달지 않아요.",
                "vietnamese": "Không, không ngọt.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-08-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-08-03-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 181,
              "end": 181
            },
            "answerPages": {
              "start": 355,
              "end": 355
            }
          },
          "audio": {
            "disc": 1,
            "number": 80
          },
          "blocks": [
            {
              "id": "LE-08-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "지원",
                  "parts": [
                    {
                      "type": "text",
                      "text": "남 씨, 커피를 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-03-01-R01"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "text",
                      "text": "네, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-03-01-R02"
                    },
                    {
                      "type": "text",
                      "text": ". 지원 씨는요?"
                    }
                  ]
                },
                {
                  "speaker": "지원",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-08-03-01-R03"
                    },
                    {
                      "type": "text",
                      "text": " 녹차를 좋아해요."
                    }
                  ]
                },
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "text",
                      "text": "녹차가 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "지원",
                  "parts": [
                    {
                      "type": "text",
                      "text": "아니요, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "Jiwon: Nam, bạn ___ cà phê không?\nNam: Vâng, ___. Còn Jiwon?\nJiwon: ___ thích trà xanh.\nNam: Trà xanh ___ không?\nJiwon: Không, ___."
            },
            {
              "id": "LE-08-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-08-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": "을 좋아해요?"
                    }
                  ]
                },
                {
                  "speaker": "지원",
                  "parts": [
                    {
                      "type": "text",
                      "text": "네, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-03-01-R07"
                    },
                    {
                      "type": "text",
                      "text": " 좋아해요."
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-08-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": "을 좋아해요?"
                    }
                  ]
                },
                {
                  "speaker": "지원",
                  "parts": [
                    {
                      "type": "text",
                      "text": "일죽을 좋아해요."
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "일죽이 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-03-01-R09"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "지원",
                  "parts": [
                    {
                      "type": "text",
                      "text": "아니요, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-08-03-01-R10"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "Phong: Bạn thích ___ không?\nJiwon: Vâng, tôi ___ thích.\nPhong: Bạn thích ___?\nJiwon: Tôi thích cháo lươn.\nPhong: Cháo lươn ___ không?\nJiwon: Không, ___."
            }
          ],
          "responses": [
            {
              "id": "LE-08-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "좋아해요",
                "evidence": {
                  "page": 355,
                  "original": "좋아해요"
                },
                "explanation": "Thích.",
                "accepted": []
              }
            },
            {
              "id": "LE-08-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "좋아해요",
                "evidence": {
                  "page": 355,
                  "original": "좋아해요"
                },
                "explanation": "Thích.",
                "accepted": []
              }
            },
            {
              "id": "LE-08-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "저는",
                "evidence": {
                  "page": 355,
                  "original": "저는"
                },
                "explanation": "Tôi (chủ đề).",
                "accepted": []
              }
            },
            {
              "id": "LE-08-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "달아요",
                "evidence": {
                  "page": 355,
                  "original": "달아요"
                },
                "explanation": "Ngọt.",
                "accepted": []
              }
            },
            {
              "id": "LE-08-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "달지 않아요",
                "evidence": {
                  "page": 355,
                  "original": "달지 않아요"
                },
                "explanation": "Không ngọt.",
                "accepted": []
              }
            },
            {
              "id": "LE-08-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "베트남 음식",
                "evidence": {
                  "page": 355,
                  "original": "베트남 음식"
                },
                "explanation": "Món ăn Việt Nam.",
                "accepted": []
              }
            },
            {
              "id": "LE-08-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "아주",
                "evidence": {
                  "page": 355,
                  "original": "아주"
                },
                "explanation": "Rất.",
                "accepted": []
              }
            },
            {
              "id": "LE-08-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "무슨 음식",
                "evidence": {
                  "page": 355,
                  "original": "무슨 음식"
                },
                "explanation": "Món ăn nào.",
                "accepted": []
              }
            },
            {
              "id": "LE-08-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "매워요",
                "evidence": {
                  "page": 355,
                  "original": "매워요"
                },
                "explanation": "Cay.",
                "accepted": []
              }
            },
            {
              "id": "LE-08-03-01-R10",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "맵지 않아요",
                "evidence": {
                  "page": 355,
                  "original": "맵지 않아요"
                },
                "explanation": "Không cay.",
                "accepted": []
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 337,
              "end": 338
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "지원",
                "korean": "남 씨, 커피를 좋아해요?",
                "vietnamese": "Nam, bạn có thích cà phê không?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "남",
                "korean": "네, 좋아해요. 지원 씨는요?",
                "vietnamese": "Vâng, tôi thích. Còn Jiwon?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "지원",
                "korean": "저는 녹차를 좋아해요.",
                "vietnamese": "Tôi thích trà xanh.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "남",
                "korean": "녹차가 달아요?",
                "vietnamese": "Trà xanh có ngọt không?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "지원",
                "korean": "아니요, 달지 않아요.",
                "vietnamese": "Không, không ngọt.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "퐁",
                "korean": "베트남 음식을 좋아해요?",
                "vietnamese": "Bạn có thích món ăn Việt Nam không?",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "지원",
                "korean": "네, 아주 좋아해요.",
                "vietnamese": "Vâng, tôi rất thích.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "퐁",
                "korean": "무슨 음식을 좋아해요?",
                "vietnamese": "Bạn thích món gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "지원",
                "korean": "일죽을 좋아해요.",
                "vietnamese": "Tôi thích cháo lươn.",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "남",
                "korean": "일죽이 매워요?",
                "vietnamese": "Cháo lươn có cay không?",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "지원",
                "korean": "아니요, 맵지 않아요.",
                "vietnamese": "Không, không cay.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-08-03-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe hội thoại giữa hai người và chọn câu trả lời phù hợp.",
          "source": {
            "exercisePages": {
              "start": 181,
              "end": 181
            },
            "answerPages": {
              "start": 355,
              "end": 355
            }
          },
          "audio": {
            "disc": 1,
            "number": 81
          },
          "blocks": [
            {
              "id": "LE-08-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "두 사람은 지금 어디에 있습니까?"
                }
              ],
              "responseId": "LE-08-03-02-R01",
              "translation": "Hai người hiện đang ở đâu?"
            },
            {
              "id": "LE-08-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "두 사람은 무엇을 시켰습니까?"
                }
              ],
              "responseId": "LE-08-03-02-R02",
              "translation": "Hai người đã gọi món gì?"
            }
          ],
          "responses": [
            {
              "id": "LE-08-03-02-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "식당",
                "evidence": {
                  "page": 355,
                  "original": "(1) 식당"
                },
                "explanation": "Hai người đang ở nhà hàng.",
                "accepted": [
                  "식당에",
                  "식당에 있습니다",
                  "식당에 있습니다.",
                  "식당입니다",
                  "식당입니다."
                ]
              }
            },
            {
              "id": "LE-08-03-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "김밥 2 + 주스 1"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "비빔밥 2 + 콜라 1"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "김밥 1 + 비빔밥 1 + 콜라 2"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 355,
                  "original": "(2) ⓑ"
                },
                "explanation": "Hai suất cơm trộn và một chai Coca."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 338,
              "end": 338
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "남 씨, 뭘 먹겠어요?",
                "vietnamese": "Nam, bạn sẽ ăn gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "이 식당에서는 뭐가 맛있어요?",
                "vietnamese": "Ở nhà hàng này món gì ngon?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "비빔밥이 맛있어요. 저는 이 식당에서 항상 비빔밥을 먹어요.",
                "vietnamese": "Cơm trộn ngon. Tôi luôn ăn cơm trộn ở nhà hàng này.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "그럼 저는 비빔밥을 먹겠어요.",
                "vietnamese": "Vậy tôi sẽ ăn cơm trộn.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "저도 비빔밥을 먹겠어요. 여기요, 비빔밥 둘 주세요. 그리고 콜라도 한 병 주세요.",
                "vietnamese": "Tôi cũng sẽ ăn cơm trộn. Cho chúng tôi hai suất cơm trộn và một chai Coca nữa.",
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
