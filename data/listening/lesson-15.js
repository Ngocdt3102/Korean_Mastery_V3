/* Listening Schema V2 · ready */
const LISTENING_LESSON_15 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 15,
  "status": "ready",
  "title": {
    "korean": "교통 (1)",
    "vietnamese": "Giao thông (1)"
  },
  "sections": [
    {
      "id": "LS-15-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-15-01-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe hội thoại sau và liên kết với những hình ảnh phù hợp.",
          "source": {
            "exercisePages": {
              "start": 319,
              "end": 319
            },
            "answerPages": {
              "start": 364,
              "end": 364
            }
          },
          "audio": {
            "disc": 2,
            "number": 59
          },
          "blocks": [
            {
              "id": "LE-15-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-15-01-01-R01",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-15-01-01-R01",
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
                          "text": "1"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "2"
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "text",
                          "text": "3"
                        }
                      ]
                    },
                    {
                      "id": "L4",
                      "content": [
                        {
                          "type": "text",
                          "text": "4"
                        }
                      ]
                    },
                    {
                      "id": "L5",
                      "content": [
                        {
                          "type": "text",
                          "text": "5"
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
                          "file": "319-1-01-a.webp",
                          "alt": "Tàu thủy"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "image",
                          "file": "319-1-01-b.webp",
                          "alt": "Máy bay"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "image",
                          "file": "319-1-01-c.webp",
                          "alt": "Tàu điện ngầm"
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "image",
                          "file": "319-1-01-d.webp",
                          "alt": "Taxi"
                        }
                      ]
                    },
                    {
                      "id": "e",
                      "content": [
                        {
                          "type": "image",
                          "file": "319-1-01-e.webp",
                          "alt": "Xe buýt"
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
                    "to": "e"
                  },
                  {
                    "from": "L2",
                    "to": "c"
                  },
                  {
                    "from": "L3",
                    "to": "a"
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
                  "page": 364,
                  "original": "(1) ⓔ (2) ⓒ (3) ⓐ (4) ⓑ (5) ⓓ"
                },
                "explanation": "Lần lượt: xe buýt, tàu điện ngầm, tàu thủy, máy bay, taxi."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 343,
              "end": 343
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "어떻게 가요?",
                "vietnamese": "Bạn đi bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "버스로 가요.",
                "vietnamese": "Tôi đi bằng xe buýt.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "어떻게 가요?",
                "vietnamese": "Bạn đi bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "지하철로 가요.",
                "vietnamese": "Tôi đi bằng tàu điện ngầm.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "어떻게 왔어요?",
                "vietnamese": "Bạn đã đến bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "배로 왔어요.",
                "vietnamese": "Tôi đã đến bằng tàu thủy.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "어떻게 왔어요?",
                "vietnamese": "Bạn đã đến bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "비행기로 왔어요.",
                "vietnamese": "Tôi đã đến bằng máy bay.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "A",
                "korean": "어떻게 가요?",
                "vietnamese": "Bạn đi bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "B",
                "korean": "택시로 가요.",
                "vietnamese": "Tôi đi bằng taxi.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-15-01-02",
          "order": 2,
          "revision": 1,
          "instruction": "Bạn đi đâu? Nghe hội thoại và chọn các hình phù hợp theo mẫu dưới đây.",
          "source": {
            "exercisePages": {
              "start": 319,
              "end": 319
            },
            "answerPages": {
              "start": 364,
              "end": 364
            }
          },
          "audio": {
            "disc": 2,
            "number": 60
          },
          "blocks": [
            {
              "id": "LE-15-01-02-B01",
              "type": "example",
              "content": [
                {
                  "type": "image",
                  "file": "319-2-01-example.webp",
                  "alt": "Ví dụ: hai ảnh núi và biển, ảnh núi được đánh dấu chọn"
                }
              ],
              "translation": null
            },
            {
              "id": "LE-15-01-02-B02",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-15-01-02-R01",
              "translation": null
            },
            {
              "id": "LE-15-01-02-B03",
              "type": "question",
              "label": "2",
              "prompt": [],
              "responseId": "LE-15-01-02-R02",
              "translation": null
            },
            {
              "id": "LE-15-01-02-B04",
              "type": "question",
              "label": "3",
              "prompt": [],
              "responseId": "LE-15-01-02-R03",
              "translation": null
            },
            {
              "id": "LE-15-01-02-B05",
              "type": "question",
              "label": "4",
              "prompt": [],
              "responseId": "LE-15-01-02-R04",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-15-01-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "319-2-01-a.webp",
                      "alt": "Chợ"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "319-2-01-b.webp",
                      "alt": "Công viên"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 364,
                  "original": "(1) ⓐ"
                },
                "explanation": "Đến chợ Namdaemun mua quần áo."
              }
            },
            {
              "id": "LE-15-01-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "319-2-02-a.webp",
                      "alt": "Ngôi nhà"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "319-2-02-b.webp",
                      "alt": "Tòa nhà cửa hàng bách hóa"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 364,
                  "original": "(2) ⓐ"
                },
                "explanation": "Về nhà làm bài tập."
              }
            },
            {
              "id": "LE-15-01-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "319-2-03-a.webp",
                      "alt": "Hiệu thuốc"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "319-2-03-b.webp",
                      "alt": "Phòng khám hoặc hành lang bệnh viện"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 364,
                  "original": "(3) ⓐ"
                },
                "explanation": "Đến hiệu thuốc mua thuốc."
              }
            },
            {
              "id": "LE-15-01-02-R04",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "319-2-04-a.webp",
                      "alt": "Tòa nhà lớn"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "319-2-04-b.webp",
                      "alt": "Rạp chiếu phim"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 364,
                  "original": "(4) ⓑ"
                },
                "explanation": "Đến rạp chiếu phim xem phim."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 343,
              "end": 343
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "어디에 가요?",
                "vietnamese": "Bạn đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "등산하러 설악산에 가요.",
                "vietnamese": "Tôi đến núi Seorak để leo núi.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "어디에 가요?",
                "vietnamese": "Bạn đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "옷 사러 남대문시장에 가요.",
                "vietnamese": "Tôi đến chợ Namdaemun mua quần áo.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "어디에 가요?",
                "vietnamese": "Bạn đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "숙제하러 집에 가요.",
                "vietnamese": "Tôi về nhà làm bài tập.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "어디에 가요?",
                "vietnamese": "Bạn đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "약 사러 약국에 가요.",
                "vietnamese": "Tôi đến hiệu thuốc mua thuốc.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "A",
                "korean": "어디에 가요?",
                "vietnamese": "Bạn đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "B",
                "korean": "영화 보러 영화관에 가요.",
                "vietnamese": "Tôi đến rạp chiếu phim xem phim.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-15-01-03",
          "order": 3,
          "revision": 1,
          "instruction": "Nghe và liên kết các thông tin dưới đây.",
          "source": {
            "exercisePages": {
              "start": 319,
              "end": 319
            },
            "answerPages": {
              "start": 364,
              "end": 364
            }
          },
          "audio": {
            "disc": 2,
            "number": 61
          },
          "blocks": [
            {
              "id": "LE-15-01-03-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-15-01-03-R01",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-15-01-03-R01",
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
                          "text": "공항"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "쇼핑센터"
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "text",
                          "text": "식당"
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
                          "text": "버스"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "text",
                          "text": "걷다"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "text",
                          "text": "지하철"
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
                          "text": "1시간 35분"
                        }
                      ]
                    },
                    {
                      "id": "C3N2",
                      "content": [
                        {
                          "type": "text",
                          "text": "10분"
                        }
                      ]
                    },
                    {
                      "id": "C3N3",
                      "content": [
                        {
                          "type": "text",
                          "text": "1시간 45분"
                        }
                      ]
                    },
                    {
                      "id": "C3N4",
                      "content": [
                        {
                          "type": "text",
                          "text": "25분"
                        }
                      ]
                    },
                    {
                      "id": "C3N5",
                      "content": [
                        {
                          "type": "text",
                          "text": "15분"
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
                    "to": "a"
                  },
                  {
                    "from": "a",
                    "to": "C3N3"
                  },
                  {
                    "from": "L2",
                    "to": "c"
                  },
                  {
                    "from": "c",
                    "to": "C3N4"
                  },
                  {
                    "from": "L3",
                    "to": "b"
                  },
                  {
                    "from": "b",
                    "to": "C3N2"
                  }
                ],
                "evidence": {
                  "page": 364,
                  "original": "(1) ①-ⓒ (2) ③-ⓓ (3) ②-ⓑ"
                },
                "explanation": "Sân bay: xe buýt, khoảng 1 giờ 45 phút. Trung tâm mua sắm: tàu điện ngầm, khoảng 25 phút. Nhà hàng: đi bộ khoảng 10 phút."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 344,
              "end": 344
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "어디에 가요?",
                "vietnamese": "Bạn đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "친구를 만나러 공항에 가요.",
                "vietnamese": "Tôi đến sân bay để gặp bạn.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "공항까지 어떻게 가요?",
                "vietnamese": "Bạn đi đến sân bay bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "버스로 가요. 한 시간 사십오 분쯤 걸려요.",
                "vietnamese": "Tôi đi xe buýt. Mất khoảng 1 giờ 45 phút.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "어디에 가요?",
                "vietnamese": "Bạn đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "옷 사러 쇼핑센터에 가요.",
                "vietnamese": "Tôi đến trung tâm mua sắm mua quần áo.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "여기서 거기까지 어떻게 가요?",
                "vietnamese": "Từ đây đến đó đi bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "지하철로 가요. 이십오 분쯤 걸려요.",
                "vietnamese": "Tôi đi tàu điện ngầm. Mất khoảng 25 phút.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "A",
                "korean": "어디에 가요?",
                "vietnamese": "Bạn đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "B",
                "korean": "밥 먹으러 식당에 가요.",
                "vietnamese": "Tôi đến nhà hàng ăn cơm.",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "A",
                "korean": "식당까지 어떻게 가요?",
                "vietnamese": "Bạn đến nhà hàng bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S12",
                "speaker": "B",
                "korean": "걸어서 십 분쯤 가요.",
                "vietnamese": "Đi bộ khoảng 10 phút.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-15-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-15-02-01",
          "order": 1,
          "revision": 1,
          "instruction": "Hãy nghe hội thoại, nếu đúng nội dung thì đánh dấu ○; nếu sai nội dung đánh dấu ×.",
          "source": {
            "exercisePages": {
              "start": 320,
              "end": 320
            },
            "answerPages": {
              "start": 364,
              "end": 364
            }
          },
          "audio": {
            "disc": 2,
            "number": 62
          },
          "blocks": [
            {
              "id": "LE-15-02-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "호텔까지 호텔 버스로 갑니다."
                }
              ],
              "responseId": "LE-15-02-01-R01",
              "translation": "Đi đến khách sạn bằng xe buýt của khách sạn."
            },
            {
              "id": "LE-15-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "롯데월드까지 30분 걸립니다."
                }
              ],
              "responseId": "LE-15-02-01-R02",
              "translation": "Đến Lotte World mất 30 phút."
            },
            {
              "id": "LE-15-02-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "부산까지 배로 2시간 50분 걸립니다."
                }
              ],
              "responseId": "LE-15-02-01-R03",
              "translation": "Đi tàu thủy đến Busan mất 2 giờ 50 phút."
            },
            {
              "id": "LE-15-02-01-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": "학교까지 걸어서 갑니다."
                }
              ],
              "responseId": "LE-15-02-01-R04",
              "translation": "Đi bộ đến trường."
            }
          ],
          "responses": [
            {
              "id": "LE-15-02-01-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 364,
                  "original": "(1) ○"
                },
                "explanation": "Đi bằng xe buýt limousine của khách sạn."
              }
            },
            {
              "id": "LE-15-02-01-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 364,
                  "original": "(2) ×"
                },
                "explanation": "Thực tế mất 35 phút."
              }
            },
            {
              "id": "LE-15-02-01-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 364,
                  "original": "(3) ×"
                },
                "explanation": "2 giờ 50 phút là thời gian đi tàu hỏa, không phải tàu thủy."
              }
            },
            {
              "id": "LE-15-02-01-R04",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 364,
                  "original": "(4) ○"
                },
                "explanation": "Lời thoại xác nhận đi bộ, khoảng 15 phút."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 344,
              "end": 344
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "공항에서 호텔까지 어떻게 갑니까?",
                "vietnamese": "Từ sân bay đến khách sạn đi bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "호텔 리무진 버스로 갑니다.",
                "vietnamese": "Đi bằng xe buýt limousine của khách sạn.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "시간이 얼마나 걸립니까?",
                "vietnamese": "Mất bao lâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "한 시간 반 걸립니다.",
                "vietnamese": "Mất một giờ rưỡi.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "롯데월드까지 어떻게 갑니까?",
                "vietnamese": "Đi đến Lotte World bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "지하철로 갑니다.",
                "vietnamese": "Đi bằng tàu điện ngầm.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "시간이 얼마나 걸립니까?",
                "vietnamese": "Mất bao lâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "삼십오 분 걸립니다.",
                "vietnamese": "Mất 35 phút.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "A",
                "korean": "부산까지 어떻게 갑니까?",
                "vietnamese": "Đi đến Busan bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "B",
                "korean": "버스나 기차로 갑니다.",
                "vietnamese": "Đi bằng xe buýt hoặc tàu hỏa.",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "A",
                "korean": "시간이 얼마나 걸립니까?",
                "vietnamese": "Mất bao lâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S12",
                "speaker": "B",
                "korean": "버스로 네 시간, 기차로 두 시간 오십 분 걸립니다.",
                "vietnamese": "Xe buýt mất 4 giờ, tàu hỏa mất 2 giờ 50 phút.",
                "start": null,
                "end": null
              },
              {
                "id": "S13",
                "speaker": "A",
                "korean": "학교까지 어떻게 갑니까?",
                "vietnamese": "Đi đến trường bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S14",
                "speaker": "B",
                "korean": "걸어서 갑니다.",
                "vietnamese": "Đi bộ.",
                "start": null,
                "end": null
              },
              {
                "id": "S15",
                "speaker": "A",
                "korean": "시간이 얼마나 걸립니까?",
                "vietnamese": "Mất bao lâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S16",
                "speaker": "B",
                "korean": "십오 분쯤 걸립니다.",
                "vietnamese": "Mất khoảng 15 phút.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-15-02-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 320,
              "end": 320
            },
            "answerPages": {
              "start": 364,
              "end": 364
            }
          },
          "audio": {
            "disc": 2,
            "number": 63
          },
          "blocks": [
            {
              "id": "LE-15-02-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "다음 중 맞는 것을 고르세요."
                }
              ],
              "responseId": "LE-15-02-02-R01",
              "translation": "Hãy chọn nội dung đúng trong các câu sau."
            },
            {
              "id": "LE-15-02-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "지원 씨는 여기까지 어떻게 왔습니까?"
                }
              ],
              "responseId": "LE-15-02-02-R02",
              "translation": "Jiwon đã đến đây bằng phương tiện gì?"
            }
          ],
          "responses": [
            {
              "id": "LE-15-02-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "지원과 뚜안은 자주 만납니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "지원은 여기까지 45분 걸렸습니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "두 사람은 밥 먹으러 갈 겁니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 364,
                  "original": "(1) ⓒ"
                },
                "explanation": "Hai người sẽ đi ăn. Họ lâu rồi mới gặp và Jiwon đi khoảng 35 phút."
              }
            },
            {
              "id": "LE-15-02-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "버스"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "지하철"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "전차"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 364,
                  "original": "(2) ⓑ"
                },
                "explanation": "Jiwon đến bằng tàu điện ngầm."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 344,
              "end": 344
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "뚜안",
                "korean": "지원 씨, 정말 오랜만이에요!",
                "vietnamese": "Jiwon, thật lâu rồi không gặp!",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "지원",
                "korean": "네, 오랜만이에요. 뚜안 씨, 정말 반가워요.",
                "vietnamese": "Vâng, lâu rồi không gặp. Tuấn, rất vui được gặp bạn.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "뚜안",
                "korean": "여기까지 시간이 많이 걸리지 않았어요?",
                "vietnamese": "Đến đây có mất nhiều thời gian không?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "지원",
                "korean": "아니요, 지하철로 와서 오래 걸리지 않았어요. 삼십오 분쯤 걸렸어요.",
                "vietnamese": "Không, vì đi tàu điện ngầm nên không mất lâu. Mất khoảng 35 phút.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "뚜안",
                "korean": "그래요? 이제 우리 밥 먹으러 갈까요?",
                "vietnamese": "Vậy à? Bây giờ chúng ta đi ăn nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "지원",
                "korean": "네, 맛있는 거 먹으러 가요.",
                "vietnamese": "Vâng, đi ăn món ngon nào.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "뚜안",
                "korean": "한국 음식 좋아해요? 한국 음식 먹으러 갈까요?",
                "vietnamese": "Bạn thích món Hàn không? Chúng ta đi ăn món Hàn nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "지원",
                "korean": "네, 좋아요. 빨리 갑시다.",
                "vietnamese": "Vâng, được. Đi nhanh thôi.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-15-02-03",
          "order": 3,
          "revision": 1,
          "instruction": "Nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 320,
              "end": 320
            },
            "answerPages": {
              "start": 364,
              "end": 364
            }
          },
          "audio": {
            "disc": 2,
            "number": 64
          },
          "blocks": [
            {
              "id": "LE-15-02-03-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "호영 씨는 이번 주말에 붕타우에 왜 갑니까?"
                }
              ],
              "responseId": "LE-15-02-03-R01",
              "translation": "Tại sao Ho-yeong đi Vũng Tàu cuối tuần này?"
            },
            {
              "id": "LE-15-02-03-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "다음 중 맞는 것은 무엇입니까?"
                }
              ],
              "responseId": "LE-15-02-03-R02",
              "translation": "Nội dung nào sau đây đúng?"
            }
          ],
          "responses": [
            {
              "id": "LE-15-02-03-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "여행하러 갈 겁니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "친척 결혼식에 갈 겁니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "친구의 결혼식에 갈 겁니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 364,
                  "original": "(1) ⓒ"
                },
                "explanation": "Đi dự đám cưới của bạn."
              }
            },
            {
              "id": "LE-15-02-03-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "붕타우까지 버스로 갈 겁니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "호영 씨의 친척은 붕타우에서 삽니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "두 사람은 이번 주말에 만날 겁니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 364,
                  "original": "(2) ⓐ"
                },
                "explanation": "Ho-yeong sẽ đi xe buýt."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 344,
              "end": 344
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "퐁",
                "korean": "호영 씨, 이번 주말에 뭐 할 거예요?",
                "vietnamese": "Ho-yeong, cuối tuần này bạn sẽ làm gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "호영",
                "korean": "이번 주말에 붕타우에 갈 거예요. 친구 결혼식이 있어요.",
                "vietnamese": "Cuối tuần này tôi sẽ đi Vũng Tàu. Có đám cưới của bạn.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "퐁",
                "korean": "와! 친구가 결혼을 해요? 그런데 붕타우까지 어떻게 가요?",
                "vietnamese": "Ồ! Bạn của bạn kết hôn à? Thế bạn đến Vũng Tàu bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "호영",
                "korean": "보통 버스나 배로 가요. 저는 버스로 갈 거예요.",
                "vietnamese": "Thông thường đi xe buýt hoặc tàu thủy. Tôi sẽ đi xe buýt.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "퐁",
                "korean": "호치민에서 붕타우까지 버스로 시간이 얼마나 걸려요?",
                "vietnamese": "Từ Hồ Chí Minh đến Vũng Tàu bằng xe buýt mất bao lâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "호영",
                "korean": "한 네 시간 반 정도 걸려요.",
                "vietnamese": "Mất khoảng bốn tiếng rưỡi.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "퐁",
                "korean": "그래요? 잘 다녀오세요.",
                "vietnamese": "Vậy à? Chúc bạn đi vui vẻ và trở về an toàn.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "호영",
                "korean": "네.",
                "vietnamese": "Vâng.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-15-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-15-03-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 321,
              "end": 321
            },
            "answerPages": {
              "start": 364,
              "end": 364
            }
          },
          "audio": {
            "disc": 2,
            "number": 65
          },
          "blocks": [
            {
              "id": "LE-15-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "호영 씨, 이번 주말에 뭐 할 거예요?"
                    }
                  ]
                },
                {
                  "speaker": "호영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "이번 주말에 붕타우에 갈 거예요. 친구 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-15-03-01-R01"
                    },
                    {
                      "type": "text",
                      "text": " 있어요."
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "와! 친구가 결혼을 해요? 그런데 붕타우까지 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-15-03-01-R02"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "호영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "보통 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-15-03-01-R03"
                    },
                    {
                      "type": "text",
                      "text": "(으)로 가요. 저는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-15-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": "(으)로 갈 거예요."
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "호치민에서 붕타우까지 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-15-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "호영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "한 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-15-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": " 정도 걸려요."
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그래요? 잘 다녀오세요."
                    }
                  ]
                },
                {
                  "speaker": "호영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "네."
                    }
                  ]
                }
              ],
              "translation": "퐁: Ho-yeong, cuối tuần này bạn sẽ làm gì?\n호영: Cuối tuần này tôi sẽ đi Vũng Tàu. Bạn tôi có ___.\n퐁: Ồ! Bạn của bạn kết hôn à? Thế đến Vũng Tàu ___?\n호영: Thông thường đi bằng ___. Tôi sẽ đi bằng ___.\n퐁: Từ Hồ Chí Minh đến Vũng Tàu ___?\n호영: Mất khoảng ___.\n퐁: Vậy à? Chúc bạn đi vui vẻ.\n호영: Vâng."
            },
            {
              "id": "LE-15-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "루이엔",
                  "parts": [
                    {
                      "type": "text",
                      "text": "준영 씨, 어디에 가요?"
                    }
                  ]
                },
                {
                  "speaker": "준영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "도서관에 가요. 루이엔 씨는요?"
                    }
                  ]
                },
                {
                  "speaker": "루이엔",
                  "parts": [
                    {
                      "type": "text",
                      "text": "저는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-15-03-01-R07"
                    },
                    {
                      "type": "text",
                      "text": " 시내에 가요."
                    }
                  ]
                },
                {
                  "speaker": "준영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "어디에서 아르바이트를 해요?"
                    }
                  ]
                },
                {
                  "speaker": "루이엔",
                  "parts": [
                    {
                      "type": "text",
                      "text": "한국식당에서 해요."
                    }
                  ]
                },
                {
                  "speaker": "준영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그래요? "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-15-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "루이엔",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-15-03-01-R09"
                    },
                    {
                      "type": "text",
                      "text": " 분쯤 걸려요. 학교에서 멀지 않아서 좋아요."
                    }
                  ]
                }
              ],
              "translation": "루이엔: Jun-yeong, bạn đi đâu?\n준영: Tôi đến thư viện. Còn bạn?\n루이엔: Tôi vào trung tâm thành phố để ___.\n준영: Bạn làm thêm ở đâu?\n루이엔: Tôi làm ở nhà hàng Hàn Quốc.\n준영: Vậy à? ___?\n루이엔: ___ phút. Thật tốt vì không xa trường."
            }
          ],
          "responses": [
            {
              "id": "LE-15-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "결혼식이",
                "evidence": {
                  "page": 364,
                  "original": "(1) 결혼식이"
                },
                "explanation": "Có đám cưới của bạn; tiểu từ 이 nằm trong ô.",
                "accepted": []
              }
            },
            {
              "id": "LE-15-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "어떻게 가요",
                "evidence": {
                  "page": 364,
                  "original": "(1) 어떻게 가요"
                },
                "explanation": "Hỏi đi bằng cách nào.",
                "accepted": []
              }
            },
            {
              "id": "LE-15-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "버스나 배",
                "evidence": {
                  "page": 364,
                  "original": "(1) 버스나 배"
                },
                "explanation": "Xe buýt hoặc tàu thủy; (으)로 đã có sẵn.",
                "accepted": []
              }
            },
            {
              "id": "LE-15-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "버스",
                "evidence": {
                  "page": 364,
                  "original": "(1) 버스"
                },
                "explanation": "Xe buýt; (으)로 đã có sẵn.",
                "accepted": []
              }
            },
            {
              "id": "LE-15-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "버스로 시간이 얼마나 걸려요",
                "evidence": {
                  "page": 364,
                  "original": "(1) 버스로 시간이 얼마나 걸려요"
                },
                "explanation": "Hỏi mất bao lâu khi đi xe buýt.",
                "accepted": []
              }
            },
            {
              "id": "LE-15-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "네 시간 반",
                "evidence": {
                  "page": 364,
                  "original": "(1) 4시간 반"
                },
                "explanation": "Bốn tiếng rưỡi; 한 và 정도 nằm ngoài ô.",
                "accepted": [
                  "4시간 반",
                  "4 시간 반"
                ]
              }
            },
            {
              "id": "LE-15-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "아르바이트 하러",
                "evidence": {
                  "page": 364,
                  "original": "(2) 아르바이트 하러"
                },
                "explanation": "Đi để làm thêm.",
                "accepted": [
                  "아르바이트하러"
                ]
              }
            },
            {
              "id": "LE-15-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "거기까지 어떻게 가요",
                "evidence": {
                  "page": 364,
                  "original": "(2) 거기까지 어떻게 가요"
                },
                "explanation": "Hỏi đi đến đó bằng cách nào.",
                "accepted": []
              }
            },
            {
              "id": "LE-15-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "걸어서 이십오",
                "evidence": {
                  "page": 364,
                  "original": "(2) 걸어서 25(이십오)"
                },
                "explanation": "Đi bộ 25 phút; 분쯤 đã có sẵn.",
                "accepted": [
                  "걸어서 25",
                  "걸어서 이십 오"
                ]
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 344,
              "end": 344
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "퐁",
                "korean": "호영 씨, 이번 주말에 뭐 할 거예요?",
                "vietnamese": "Ho-yeong, cuối tuần này bạn sẽ làm gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "호영",
                "korean": "이번 주말에 붕타우에 갈 거예요. 친구 결혼식이 있어요.",
                "vietnamese": "Cuối tuần này tôi sẽ đi Vũng Tàu. Có đám cưới của bạn.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "퐁",
                "korean": "와! 친구가 결혼을 해요? 그런데 붕타우까지 어떻게 가요?",
                "vietnamese": "Ồ! Bạn của bạn kết hôn à? Thế bạn đến Vũng Tàu bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "호영",
                "korean": "보통 버스나 배로 가요. 저는 버스로 갈 거예요.",
                "vietnamese": "Thông thường đi xe buýt hoặc tàu thủy. Tôi sẽ đi xe buýt.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "퐁",
                "korean": "호치민에서 붕타우까지 버스로 시간이 얼마나 걸려요?",
                "vietnamese": "Từ Hồ Chí Minh đến Vũng Tàu bằng xe buýt mất bao lâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "호영",
                "korean": "한 네 시간 반 정도 걸려요.",
                "vietnamese": "Mất khoảng bốn tiếng rưỡi.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "퐁",
                "korean": "그래요? 잘 다녀오세요.",
                "vietnamese": "Vậy à? Chúc bạn đi vui vẻ và trở về an toàn.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "호영",
                "korean": "네.",
                "vietnamese": "Vâng.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "루이엔",
                "korean": "준영 씨, 어디에 가요?",
                "vietnamese": "Jun-yeong, bạn đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "준영",
                "korean": "도서관에 가요. 루이엔 씨는요?",
                "vietnamese": "Tôi đến thư viện. Còn bạn, Rui-en?",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "루이엔",
                "korean": "저는 아르바이트 하러 시내에 가요.",
                "vietnamese": "Tôi vào trung tâm thành phố để làm thêm.",
                "start": null,
                "end": null
              },
              {
                "id": "S12",
                "speaker": "준영",
                "korean": "어디에서 아르바이트를 해요?",
                "vietnamese": "Bạn làm thêm ở đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S13",
                "speaker": "루이엔",
                "korean": "한국 식당에서 해요.",
                "vietnamese": "Tôi làm ở nhà hàng Hàn Quốc.",
                "start": null,
                "end": null
              },
              {
                "id": "S14",
                "speaker": "준영",
                "korean": "그래요? 거기까지 어떻게 가요?",
                "vietnamese": "Vậy à? Bạn đi đến đó bằng gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S15",
                "speaker": "루이엔",
                "korean": "걸어서 이십오 분쯤 걸려요. 학교에서 멀지 않아서 좋아요.",
                "vietnamese": "Đi bộ mất khoảng 25 phút. Thật tốt vì không xa trường.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-15-03-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và chọn câu/nội dung đúng.",
          "source": {
            "exercisePages": {
              "start": 321,
              "end": 321
            },
            "answerPages": {
              "start": 364,
              "end": 364
            }
          },
          "audio": {
            "disc": 2,
            "number": 66
          },
          "blocks": [
            {
              "id": "LE-15-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "준영 씨는 어디를 여행했습니까?"
                }
              ],
              "responseId": "LE-15-03-02-R01",
              "translation": "Jun-yeong đã đi du lịch ở đâu?"
            },
            {
              "id": "LE-15-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "다음 중 맞는 것은 무엇입니까?"
                }
              ],
              "responseId": "LE-15-03-02-R02",
              "translation": "Nội dung nào sau đây đúng?"
            }
          ],
          "responses": [
            {
              "id": "LE-15-03-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "서울"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "부산"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "제주도"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 364,
                  "original": "(1) ⓒ"
                },
                "explanation": "Jun-yeong đi du lịch đảo Jeju."
              }
            },
            {
              "id": "LE-15-03-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "준영 씨는 비행기로 갔습니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "준영 씨는 배를 11시간 동안 탔습니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "두 사람은 다음에 같이 여행갈 겁니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 364,
                  "original": "(2) ⓑ"
                },
                "explanation": "Đi tàu thủy từ Busan đến Jeju mất khoảng 11 giờ."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 344,
              "end": 345
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "준영 씨, 제주도에 잘 다녀왔어요? 재미있었어요?",
                "vietnamese": "Jun-yeong, chuyến đi Jeju tốt đẹp chứ? Có vui không?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "네, 정말 재미있었어요.",
                "vietnamese": "Vâng, thực sự rất vui.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "어떻게 갔어요? 비행기로 갔어요?",
                "vietnamese": "Bạn đi bằng gì? Đi máy bay à?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "아니요, 배로 갔어요.",
                "vietnamese": "Không, tôi đi tàu thủy.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "제주도까지 배로 갈 수 있어요?",
                "vietnamese": "Có thể đi tàu thủy đến đảo Jeju sao?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "네, 서울에서 부산까지 기차로 갔어요. 그리고 거기에서 배로 갈아탔어요.",
                "vietnamese": "Vâng, tôi đi tàu hỏa từ Seoul đến Busan. Rồi chuyển sang tàu thủy ở đó.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "시간이 얼마나 걸렸어요?",
                "vietnamese": "Mất bao lâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "부산까지 두 시간 오십 분 걸렸고, 거기에서 제주도까지는 열한 시간쯤 걸렸어요.",
                "vietnamese": "Đến Busan mất 2 giờ 50 phút, từ đó đến Jeju mất khoảng 11 giờ.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "A",
                "korean": "힘들지 않았어요?",
                "vietnamese": "Bạn không thấy mệt à?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "B",
                "korean": "힘들었지만 재미있었어요. 하옌 씨도 제주도에 배로 여행 한번 가 보세요.",
                "vietnamese": "Tuy mệt nhưng rất vui. Ha-yen cũng thử đi du lịch Jeju bằng tàu thủy một lần nhé.",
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
