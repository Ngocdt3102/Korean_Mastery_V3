/* Listening Schema V2 · ready */
const LISTENING_LESSON_09 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 9,
  "status": "ready",
  "title": {
    "korean": "집",
    "vietnamese": "Nhà cửa"
  },
  "sections": [
    {
      "id": "LS-09-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-09-01-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và nối nội dung phù hợp.",
          "source": {
            "exercisePages": {
              "start": 199,
              "end": 199
            },
            "answerPages": {
              "start": 356,
              "end": 356
            }
          },
          "audio": {
            "disc": 2,
            "number": 1
          },
          "blocks": [
            {
              "id": "LE-09-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-09-01-01-R01",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-09-01-01-R01",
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
                          "type": "group",
                          "layout": "row",
                          "items": [
                            {
                              "type": "text",
                              "text": "유정 씨"
                            },
                            {
                              "type": "image",
                              "file": "199-1-01-person.webp",
                              "alt": "Ảnh nhân vật 유정"
                            }
                          ]
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "group",
                          "layout": "row",
                          "items": [
                            {
                              "type": "text",
                              "text": "준영 씨"
                            },
                            {
                              "type": "image",
                              "file": "199-1-02-person.webp",
                              "alt": "Ảnh nhân vật 준영"
                            }
                          ]
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "group",
                          "layout": "row",
                          "items": [
                            {
                              "type": "text",
                              "text": "지연 씨"
                            },
                            {
                              "type": "image",
                              "file": "199-1-03-person.webp",
                              "alt": "Ảnh nhân vật 지연"
                            }
                          ]
                        }
                      ]
                    },
                    {
                      "id": "L4",
                      "content": [
                        {
                          "type": "group",
                          "layout": "row",
                          "items": [
                            {
                              "type": "text",
                              "text": "영민 씨"
                            },
                            {
                              "type": "image",
                              "file": "199-1-04-person.webp",
                              "alt": "Ảnh nhân vật 영민"
                            }
                          ]
                        }
                      ]
                    },
                    {
                      "id": "L5",
                      "content": [
                        {
                          "type": "group",
                          "layout": "row",
                          "items": [
                            {
                              "type": "text",
                              "text": "정은 씨"
                            },
                            {
                              "type": "image",
                              "file": "199-1-05-person.webp",
                              "alt": "Ảnh nhân vật 정은"
                            }
                          ]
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
                          "text": "집"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "text",
                          "text": "한국"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "text",
                          "text": "공항"
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "text",
                          "text": "서울"
                        }
                      ]
                    },
                    {
                      "id": "e",
                      "content": [
                        {
                          "type": "text",
                          "text": "도서관"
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
                    "to": "a"
                  },
                  {
                    "from": "L2",
                    "to": "e"
                  },
                  {
                    "from": "L3",
                    "to": "c"
                  },
                  {
                    "from": "L4",
                    "to": "b"
                  },
                  {
                    "from": "L5",
                    "to": "d"
                  }
                ],
                "evidence": {
                  "page": 356,
                  "original": "(1) ⓐ (2) ⓔ (3) ⓒ (4) ⓑ (5) ⓓ"
                },
                "explanation": "Yujeong về nhà; Junyeong đến thư viện; Jiyeon đến sân bay; Yeongmin đến Hàn Quốc; Jeongeun đến Seoul."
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
                "korean": "유정 씨는 어디로 가요?",
                "vietnamese": "Yujeong đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "집으로 가요.",
                "vietnamese": "Về nhà.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "준영 씨는 어디로 가요?",
                "vietnamese": "Junyeong đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "도서관으로 가요.",
                "vietnamese": "Đến thư viện.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "지연 씨는 어디로 가요?",
                "vietnamese": "Jiyeon đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "공항으로 가요.",
                "vietnamese": "Đến sân bay.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "영민 씨는 어디로 가요?",
                "vietnamese": "Yeongmin đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "한국으로 가요.",
                "vietnamese": "Đến Hàn Quốc.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "A",
                "korean": "정은 씨는 어디로 가요?",
                "vietnamese": "Jeongeun đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "B",
                "korean": "서울로 가요.",
                "vietnamese": "Đến Seoul.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-09-01-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và chọn vị trí phù hợp.",
          "source": {
            "exercisePages": {
              "start": 199,
              "end": 199
            },
            "answerPages": {
              "start": 356,
              "end": 356
            }
          },
          "audio": {
            "disc": 2,
            "number": 2
          },
          "blocks": [
            {
              "id": "LE-09-01-02-B01",
              "type": "content",
              "content": [
                {
                  "type": "image",
                  "file": "199-2-01-map.webp",
                  "alt": "Bản đồ khu phố có bốn vị trí đánh số 1–4"
                }
              ],
              "translation": null
            },
            {
              "id": "LE-09-01-02-B02",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-09-01-02-R01",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-09-01-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "1"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "2"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "3"
                    }
                  ]
                },
                {
                  "id": "d",
                  "label": "D",
                  "content": [
                    {
                      "type": "text",
                      "text": "4"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 356,
                  "original": "②"
                },
                "explanation": "Nhà Mai nằm đối diện hiệu thuốc ở cạnh công viên, tương ứng vị trí số 2."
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
                "korean": "유진 씨, 내일 우리 집에 올래요? 같이 저녁 먹어요.",
                "vietnamese": "Yujin, ngày mai bạn đến nhà tôi nhé? Cùng ăn tối.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "네, 좋아요. 마이 씨, 집이 어디에 있어요?",
                "vietnamese": "Vâng, được. Mai, nhà bạn ở đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "공원 옆에 약국이 있어요. 약국 건너편이 우리 집이에요.",
                "vietnamese": "Có hiệu thuốc cạnh công viên. Nhà tôi ở đối diện hiệu thuốc.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "네, 알겠어요. 내일 만나요.",
                "vietnamese": "Vâng, tôi hiểu rồi. Hẹn gặp ngày mai.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-09-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-09-02-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và xác định đúng hoặc sai.",
          "source": {
            "exercisePages": {
              "start": 200,
              "end": 200
            },
            "answerPages": {
              "start": 356,
              "end": 356
            }
          },
          "audio": {
            "disc": 2,
            "number": 3
          },
          "blocks": [
            {
              "id": "LE-09-02-01-B01",
              "type": "content",
              "content": [
                {
                  "type": "image",
                  "file": "200-1-01-scene.webp",
                  "alt": "Sơ đồ bố trí các phòng và đồ đạc trong nhà"
                }
              ],
              "translation": null
            },
            {
              "id": "LE-09-02-01-B02",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "화장실이 안방 안에 있습니다."
                }
              ],
              "responseId": "LE-09-02-01-R01",
              "translation": "Nhà vệ sinh ở bên trong phòng ngủ chính."
            },
            {
              "id": "LE-09-02-01-B03",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "거실에 탁자는 없습니다."
                }
              ],
              "responseId": "LE-09-02-01-R02",
              "translation": "Trong phòng khách không có bàn."
            },
            {
              "id": "LE-09-02-01-B04",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "문 왼쪽에 공부방이 있습니다."
                }
              ],
              "responseId": "LE-09-02-01-R03",
              "translation": "Bên trái cửa có phòng học."
            }
          ],
          "responses": [
            {
              "id": "LE-09-02-01-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 356,
                  "original": "(1) ×"
                },
                "explanation": "Nhà vệ sinh ở bên trái phòng ngủ chính."
              }
            },
            {
              "id": "LE-09-02-01-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 356,
                  "original": "(2) ×"
                },
                "explanation": "Phòng khách có tivi và cũng có bàn."
              }
            },
            {
              "id": "LE-09-02-01-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 356,
                  "original": "(3) ○"
                },
                "explanation": "Phòng học nằm bên trái cửa."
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
                "speaker": null,
                "korean": "화장실이 안방 왼쪽에 있습니다.",
                "vietnamese": "Nhà vệ sinh ở bên trái phòng ngủ chính.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "거실에 텔레비전이 있습니다. 탁자도 있습니다.",
                "vietnamese": "Trong phòng khách có tivi. Cũng có bàn.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "문 왼쪽에 공부방이 있습니다.",
                "vietnamese": "Bên trái cửa có phòng học.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-09-02-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và chọn phương án phù hợp.",
          "source": {
            "exercisePages": {
              "start": 200,
              "end": 200
            },
            "answerPages": {
              "start": 356,
              "end": 356
            }
          },
          "audio": {
            "disc": 2,
            "number": 4
          },
          "blocks": [
            {
              "id": "LE-09-02-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "유진 씨는 언제 남자 집에 갑니까?"
                }
              ],
              "responseId": "LE-09-02-02-R01",
              "translation": "Yujin đến nhà người nam khi nào?"
            },
            {
              "id": "LE-09-02-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "남자 집에서 두 사람은 무엇을 합니까?"
                }
              ],
              "responseId": "LE-09-02-02-R02",
              "translation": "Hai người làm gì ở nhà người nam?"
            }
          ],
          "responses": [
            {
              "id": "LE-09-02-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "화요일 오전"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "화요일 오후"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "수요일 오후"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 356,
                  "original": "(1) ⓒ"
                },
                "explanation": "Yujin có hẹn thứ Ba và sẽ đến chiều thứ Tư."
              }
            },
            {
              "id": "LE-09-02-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "밥을 먹습니다. 그리고 컴퓨터 게임을 합니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "컴퓨터 게임을 합니다. 그리고 영화를 봅니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "음식을 만듭니다. 그리고 영화를 봅니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 356,
                  "original": "(2) ⓑ"
                },
                "explanation": "Hai người chơi trò chơi máy tính và xem phim."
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
                "speaker": "퐁",
                "korean": "유진 씨, 우리 집에 올래요? 집에서 같이 컴퓨터 게임을 해요. 그리고 영화도 봐요.",
                "vietnamese": "Yujin, bạn đến nhà tôi nhé? Cùng chơi trò chơi máy tính ở nhà. Và xem phim nữa.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "유진",
                "korean": "좋아요. 언제 만날래요?",
                "vietnamese": "Được. Bạn muốn gặp khi nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "퐁",
                "korean": "저는 화요일이 좋아요. 수요일 오후도 괜찮아요. 유진 씨는요?",
                "vietnamese": "Tôi thích thứ Ba. Chiều thứ Tư cũng được. Còn Yujin?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "유진",
                "korean": "화요일에는 약속이 있어요. 수요일 오후에 가겠습니다.",
                "vietnamese": "Thứ Ba tôi có hẹn. Tôi sẽ đến vào chiều thứ Tư.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-09-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-09-03-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 201,
              "end": 201
            },
            "answerPages": {
              "start": 356,
              "end": 356
            }
          },
          "audio": {
            "disc": 2,
            "number": 5
          },
          "blocks": [
            {
              "id": "LE-09-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "유진 씨, 우리 집에 올래요?"
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "집에서 같이 컴퓨터 게임을 해요. 그리고 영화도 봐요."
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "좋아요. "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-09-03-01-R01"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "저는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-09-03-01-R02"
                    },
                    {
                      "type": "text",
                      "text": "이 좋아요. "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-09-03-01-R03"
                    },
                    {
                      "type": "text",
                      "text": "도 괜찮아요."
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "유진 씨는요?"
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-09-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": " 약속이 있어요. "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-09-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": "에 가겠습니다."
                    }
                  ]
                }
              ],
              "translation": "퐁: Yujin, bạn đến nhà tôi nhé?\nCùng chơi trò chơi máy tính ở nhà. Và xem phim nữa.\n유진: Được. ___?\n퐁: Tôi thích ___. ___ cũng được.\nCòn Yujin?\n유진: ___ tôi có hẹn. Tôi sẽ đến vào ___."
            },
            {
              "id": "LE-09-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "text",
                      "text": "내일 우리 집에 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-09-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "네, 좋아요. 그런데 집이 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-09-03-01-R07"
                    },
                    {
                      "type": "text",
                      "text": " 있어요?"
                    }
                  ]
                },
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "text",
                      "text": "베트콤바크(Vietcombank) 은행 바로 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-09-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": " 있어요."
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "알겠어요."
                    }
                  ]
                },
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "text",
                      "text": "집에서 베트남 음식을 같이 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-09-03-01-R09"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "와, 좋아요. "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-09-03-01-R10"
                    },
                    {
                      "type": "text",
                      "text": " 만들어요."
                    }
                  ]
                },
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "text",
                      "text": "네, 그럼 내일 만나요."
                    }
                  ]
                }
              ],
              "translation": "남: Ngày mai bạn ___ nhà tôi không?\n유진: Vâng, được. Nhưng nhà bạn ___?\n남: Ở ngay ___ ngân hàng Vietcombank.\n유진: Tôi hiểu rồi.\n남: Ở nhà chúng ta cùng ___ món ăn Việt Nam nhé?\n유진: Oa, thích quá. Hãy làm ___ nhé.\n남: Vâng, vậy hẹn gặp ngày mai."
            }
          ],
          "responses": [
            {
              "id": "LE-09-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "언제 만날래요",
                "evidence": {
                  "page": 356,
                  "original": "언제 만날래요"
                },
                "explanation": "Hẹn gặp khi nào?",
                "accepted": []
              }
            },
            {
              "id": "LE-09-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "화요일",
                "evidence": {
                  "page": 356,
                  "original": "화요일"
                },
                "explanation": "Thứ Ba",
                "accepted": []
              }
            },
            {
              "id": "LE-09-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "수요일 오후",
                "evidence": {
                  "page": 356,
                  "original": "수요일 오후"
                },
                "explanation": "Chiều thứ Tư",
                "accepted": []
              }
            },
            {
              "id": "LE-09-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "화요일에는",
                "evidence": {
                  "page": 356,
                  "original": "화요일에는"
                },
                "explanation": "Vào thứ Ba (nêu chủ đề thời gian)",
                "accepted": []
              }
            },
            {
              "id": "LE-09-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "수요일 오후",
                "evidence": {
                  "page": 356,
                  "original": "수요일 오후"
                },
                "explanation": "Chiều thứ Tư",
                "accepted": []
              }
            },
            {
              "id": "LE-09-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "올래요",
                "evidence": {
                  "page": 356,
                  "original": "올래요"
                },
                "explanation": "Muốn đến không?",
                "accepted": []
              }
            },
            {
              "id": "LE-09-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "어디에",
                "evidence": {
                  "page": 356,
                  "original": "어디에"
                },
                "explanation": "Ở đâu",
                "accepted": []
              }
            },
            {
              "id": "LE-09-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "옆에",
                "evidence": {
                  "page": 356,
                  "original": "옆에"
                },
                "explanation": "Bên cạnh",
                "accepted": []
              }
            },
            {
              "id": "LE-09-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "만들래요",
                "evidence": {
                  "page": 356,
                  "original": "만들래요"
                },
                "explanation": "Muốn cùng làm không?",
                "accepted": []
              }
            },
            {
              "id": "LE-09-03-01-R10",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "한국 음식도",
                "evidence": {
                  "page": 356,
                  "original": "한국 음식도"
                },
                "explanation": "Cả món ăn Hàn Quốc nữa",
                "accepted": []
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
                "speaker": "퐁",
                "korean": "유진 씨, 우리 집에 올래요? 집에서 같이 컴퓨터 게임을 해요. 그리고 영화도 봐요.",
                "vietnamese": "Yujin, bạn đến nhà tôi nhé? Cùng chơi trò chơi máy tính ở nhà. Và xem phim nữa.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "유진",
                "korean": "좋아요. 언제 만날래요?",
                "vietnamese": "Được. Bạn muốn gặp khi nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "퐁",
                "korean": "저는 화요일이 좋아요. 수요일 오후도 괜찮아요. 유진 씨는요?",
                "vietnamese": "Tôi thích thứ Ba. Chiều thứ Tư cũng được. Còn Yujin?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "유진",
                "korean": "화요일에는 약속이 있어요. 수요일 오후에 가겠습니다.",
                "vietnamese": "Thứ Ba tôi có hẹn. Tôi sẽ đến vào chiều thứ Tư.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "남",
                "korean": "내일 우리 집에 올래요?",
                "vietnamese": "Ngày mai bạn đến nhà tôi nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "유진",
                "korean": "네, 좋아요. 그런데 집이 어디에 있어요?",
                "vietnamese": "Vâng, được. Nhưng nhà bạn ở đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "남",
                "korean": "베트콤바크 은행 바로 옆에 있어요.",
                "vietnamese": "Ở ngay cạnh ngân hàng Vietcombank.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "유진",
                "korean": "알겠어요.",
                "vietnamese": "Tôi hiểu rồi.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "남",
                "korean": "집에서 베트남 음식을 같이 만들래요?",
                "vietnamese": "Chúng ta cùng làm món ăn Việt Nam ở nhà nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "유진",
                "korean": "와, 좋아요. 한국 음식도 만들어요.",
                "vietnamese": "Oa, thích quá. Hãy làm cả món ăn Hàn Quốc nữa.",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "남",
                "korean": "네, 그럼 내일 만나요.",
                "vietnamese": "Vâng, vậy hẹn gặp ngày mai.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-09-03-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và trả lời các câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 201,
              "end": 201
            },
            "answerPages": {
              "start": 356,
              "end": 356
            }
          },
          "audio": {
            "disc": 2,
            "number": 6
          },
          "blocks": [
            {
              "id": "LE-09-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "두 사람은 언제 만납니까?"
                }
              ],
              "responseId": "LE-09-03-02-R01",
              "translation": "Hai người gặp nhau khi nào?"
            },
            {
              "id": "LE-09-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "두 사람은 어디에서 만납니까?"
                }
              ],
              "responseId": "LE-09-03-02-R02",
              "translation": "Hai người gặp nhau ở đâu?"
            },
            {
              "id": "LE-09-03-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "두 사람은 내일 무엇을 합니까?"
                }
              ],
              "responseId": "LE-09-03-02-R03",
              "translation": "Ngày mai hai người làm gì?"
            }
          ],
          "responses": [
            {
              "id": "LE-09-03-02-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "내일 저녁 6시에",
                "evidence": {
                  "page": 356,
                  "original": "(1) 내일 저녁에(6시)"
                },
                "explanation": "Hai người hẹn gặp lúc 6 giờ tối mai.",
                "accepted": [
                  "내일 저녁에",
                  "내일 저녁",
                  "내일 저녁 6시",
                  "내일 저녁에 6시에",
                  "내일 오후 6시",
                  "내일 오후 6시에",
                  "내일 저녁 여섯 시",
                  "내일 저녁 여섯 시에",
                  "내일 저녁 6시에 만납니다",
                  "내일 저녁에 만납니다",
                  "내일 저녁 여섯 시에 만납니다",
                  "6시",
                  "6시에",
                  "여섯 시",
                  "여섯 시에",
                  "내일 저녁에(6시)"
                ]
              }
            },
            {
              "id": "LE-09-03-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "학교 앞"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "우체국 앞"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "우체국 옆"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 356,
                  "original": "(2) ⓑ"
                },
                "explanation": "Hai người gặp nhau trước bưu điện phía sau trường."
              }
            },
            {
              "id": "LE-09-03-02-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "같이 저녁을 먹습니다.",
                "evidence": {
                  "page": 356,
                  "original": "(3) 같이 저녁을 먹습니다."
                },
                "explanation": "Hai người cùng ăn tối.",
                "accepted": [
                  "같이 저녁을 먹습니다",
                  "같이 저녁 먹습니다",
                  "같이 저녁 먹습니다.",
                  "같이 저녁을 먹어요",
                  "같이 저녁을 먹어요.",
                  "같이 저녁 먹어요",
                  "같이 저녁 먹어요.",
                  "저녁을 같이 먹습니다",
                  "저녁을 같이 먹습니다.",
                  "저녁을 먹습니다",
                  "저녁을 먹습니다."
                ]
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
                "speaker": "호엔",
                "korean": "여보세요?",
                "vietnamese": "A lô?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "남",
                "korean": "호엔 씨예요? 저 남이에요. 내일 저녁에 시간 있어요? 같이 저녁 먹을래요?",
                "vietnamese": "Hoen phải không? Tôi là Nam đây. Tối mai bạn có thời gian không? Bạn muốn cùng ăn tối không?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "호엔",
                "korean": "네, 좋아요. 어디에서 만날래요?",
                "vietnamese": "Vâng, được. Gặp nhau ở đâu nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "남",
                "korean": "제가 호엔 씨 학교 앞으로 가겠습니다.",
                "vietnamese": "Tôi sẽ đến trước trường của bạn.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "호엔",
                "korean": "학교 앞은 너무 복잡해요. 학교 뒤쪽 우체국 앞에서 만나요.",
                "vietnamese": "Trước trường đông đúc quá. Gặp nhau trước bưu điện phía sau trường nhé.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "남",
                "korean": "좋아요. 제가 6시에 우체국 앞으로 가겠습니다.",
                "vietnamese": "Được. Tôi sẽ đến trước bưu điện lúc 6 giờ.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "호엔",
                "korean": "네. 내일 만나요.",
                "vietnamese": "Vâng. Hẹn gặp ngày mai.",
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
