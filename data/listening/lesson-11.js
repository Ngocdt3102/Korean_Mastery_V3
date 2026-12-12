/* Listening Schema V2 · ready */
const LISTENING_LESSON_11 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 11,
  "status": "ready",
  "title": {
    "korean": "날씨",
    "vietnamese": "Thời tiết"
  },
  "sections": [
    {
      "id": "LS-11-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-11-01-01",
          "order": 1,
          "revision": 2,
          "instruction": "Nghe và liên kết các hiện tượng thời tiết với những ngày phù hợp.",
          "source": {
            "exercisePages": {
              "start": 239,
              "end": 239
            },
            "answerPages": {
              "start": 359,
              "end": 359
            }
          },
          "audio": {
            "disc": 2,
            "number": 20
          },
          "blocks": [
            {
              "id": "LE-11-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-11-01-01-R01",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-11-01-01-R01",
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
                          "text": "월요일"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "화요일"
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "text",
                          "text": "수요일"
                        }
                      ]
                    },
                    {
                      "id": "L4",
                      "content": [
                        {
                          "type": "text",
                          "text": "목요일"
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
                          "file": "239-1-01-a.webp",
                          "alt": "Mặt trời"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "image",
                          "file": "239-1-01-b.webp",
                          "alt": "Mây"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "image",
                          "file": "239-1-01-c.webp",
                          "alt": "Ô và mưa"
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "image",
                          "file": "239-1-01-d.webp",
                          "alt": "Người tuyết và tuyết rơi"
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
                    "to": "c"
                  },
                  {
                    "from": "L3",
                    "to": "b"
                  },
                  {
                    "from": "L4",
                    "to": "d"
                  }
                ],
                "evidence": {
                  "page": 359,
                  "original": "(1) ⓐ (2) ⓒ (3) ⓑ (4) ⓓ"
                },
                "explanation": "Thứ hai trời quang, thứ ba mưa, thứ tư nhiều mây, thứ năm có tuyết."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 339,
              "end": 339
            },
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": "월요일에는 맑습니다.",
                "vietnamese": "Thứ hai trời quang đãng.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "화요일에는 비가 옵니다.",
                "vietnamese": "Thứ ba trời mưa.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "수요일에는 흐립니다.",
                "vietnamese": "Thứ tư trời nhiều mây.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "목요일에는 눈이 옵니다.",
                "vietnamese": "Thứ năm tuyết rơi.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-11-01-02",
          "order": 2,
          "revision": 2,
          "instruction": "Nghe bản tin thời tiết của các thành phố và đánh dấu tất cả hiện tượng phù hợp.",
          "source": {
            "exercisePages": {
              "start": 239,
              "end": 239
            },
            "answerPages": {
              "start": 359,
              "end": 359
            }
          },
          "audio": {
            "disc": 2,
            "number": 21
          },
          "blocks": [
            {
              "id": "LE-11-01-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "중국, 베이징"
                }
              ],
              "responseId": "LE-11-01-02-R01",
              "translation": "Trung Quốc, Bắc Kinh"
            },
            {
              "id": "LE-11-01-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "한국, 서울"
                }
              ],
              "responseId": "LE-11-01-02-R02",
              "translation": "Hàn Quốc, Seoul"
            },
            {
              "id": "LE-11-01-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "일본, 도쿄"
                }
              ],
              "responseId": "LE-11-01-02-R03",
              "translation": "Nhật Bản, Tokyo"
            },
            {
              "id": "LE-11-01-02-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": "베트남, 하노이"
                }
              ],
              "responseId": "LE-11-01-02-R04",
              "translation": "Việt Nam, Hà Nội"
            }
          ],
          "responses": [
            {
              "id": "LE-11-01-02-R01",
              "kind": "multiple-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "맑다"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "흐리다"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "따뜻하다"
                    }
                  ]
                },
                {
                  "id": "d",
                  "label": "D",
                  "content": [
                    {
                      "type": "text",
                      "text": "비가 오다"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": [
                  "a",
                  "c"
                ],
                "evidence": {
                  "page": 359,
                  "original": "맑다, 따뜻하다"
                },
                "explanation": "Trời quang và ấm áp."
              }
            },
            {
              "id": "LE-11-01-02-R02",
              "kind": "multiple-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "맑다"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "흐리다"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "따뜻하다"
                    }
                  ]
                },
                {
                  "id": "d",
                  "label": "D",
                  "content": [
                    {
                      "type": "text",
                      "text": "비가 오다"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": [
                  "b",
                  "d"
                ],
                "evidence": {
                  "page": 359,
                  "original": "흐리다, 비가 오다"
                },
                "explanation": "Trời nhiều mây và có mưa."
              }
            },
            {
              "id": "LE-11-01-02-R03",
              "kind": "multiple-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "춥다"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "흐리다"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "쌀쌀하다"
                    }
                  ]
                },
                {
                  "id": "d",
                  "label": "D",
                  "content": [
                    {
                      "type": "text",
                      "text": "눈이 내리다"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": [
                  "c",
                  "d"
                ],
                "evidence": {
                  "page": 359,
                  "original": "쌀쌀하다, 눈이 내리다"
                },
                "explanation": "Trời se lạnh và có tuyết."
              }
            },
            {
              "id": "LE-11-01-02-R04",
              "kind": "multiple-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "춥다"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "흐리다"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "쌀쌀하다"
                    }
                  ]
                },
                {
                  "id": "d",
                  "label": "D",
                  "content": [
                    {
                      "type": "text",
                      "text": "바람이 불다"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": [
                  "a",
                  "d"
                ],
                "evidence": {
                  "page": 359,
                  "original": "춥다, 바람이 불다"
                },
                "explanation": "Trời lạnh và có gió."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 339,
              "end": 340
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "베이징은 날씨가 어때요?",
                "vietnamese": "Thời tiết Bắc Kinh thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B (여자)",
                "korean": "맑고 따뜻해요.",
                "vietnamese": "Trời quang và ấm áp.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "서울은 날씨가 어때요?",
                "vietnamese": "Thời tiết Seoul thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "흐리고 비가 와요.",
                "vietnamese": "Trời nhiều mây và mưa.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "도쿄는 날씨가 어때요?",
                "vietnamese": "Thời tiết Tokyo thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "쌀쌀하고 눈이 내려요.",
                "vietnamese": "Trời se lạnh và có tuyết rơi.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "하노이는 날씨가 어때요?",
                "vietnamese": "Thời tiết Hà Nội thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "춥고 바람이 불어요.",
                "vietnamese": "Trời lạnh và có gió.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-11-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-11-02-01",
          "order": 1,
          "revision": 2,
          "instruction": "Nghe hội thoại giữa hai người và chọn câu trả lời phù hợp.",
          "source": {
            "exercisePages": {
              "start": 240,
              "end": 240
            },
            "answerPages": {
              "start": 359,
              "end": 359
            }
          },
          "audio": {
            "disc": 2,
            "number": 22
          },
          "blocks": [
            {
              "id": "LE-11-02-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "오늘 날씨가 어떻습니까?"
                }
              ],
              "responseId": "LE-11-02-01-R01",
              "translation": "Hôm nay thời tiết thế nào?"
            },
            {
              "id": "LE-11-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "유진 씨는 오늘 오후에 무엇을 할 겁니까?"
                }
              ],
              "responseId": "LE-11-02-01-R02",
              "translation": "Chiều nay Yujin sẽ làm gì?"
            }
          ],
          "responses": [
            {
              "id": "LE-11-02-01-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "240-1-01-a.webp",
                      "alt": "Mặt trời"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "240-1-01-b.webp",
                      "alt": "Mây"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "image",
                      "file": "240-1-01-c.webp",
                      "alt": "Ô và mưa"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 359,
                  "original": "(1) ⓐ"
                },
                "explanation": "Trời quang và ấm áp (맑고 따뜻해요)."
              }
            },
            {
              "id": "LE-11-02-01-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "숙제를 할 겁니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "집에서 쉴 겁니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "공원에 갈 겁니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 359,
                  "original": "(2) ⓐ"
                },
                "explanation": "Yujin sẽ làm bài tập ở thư viện."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 340,
              "end": 340
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "와! 날씨가 정말 좋아요.",
                "vietnamese": "Oa! Thời tiết thật đẹp.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "네, 맑고 따뜻해요.",
                "vietnamese": "Vâng, trời quang và ấm áp.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "유진 씨, 오늘 오후에 뭐 할 거예요? 같이 공원에 갈래요?",
                "vietnamese": "Yujin, chiều nay bạn sẽ làm gì? Bạn có muốn cùng đi công viên không?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "미안해요. 숙제가 있어요. 도서관에서 숙제를 할 거예요.",
                "vietnamese": "Xin lỗi. Tôi có bài tập. Tôi sẽ làm bài tập ở thư viện.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-11-02-02",
          "order": 2,
          "revision": 2,
          "instruction": "Nghe hội thoại giữa hai người và chọn câu trả lời phù hợp.",
          "source": {
            "exercisePages": {
              "start": 240,
              "end": 240
            },
            "answerPages": {
              "start": 359,
              "end": 359
            }
          },
          "audio": {
            "disc": 2,
            "number": 23
          },
          "blocks": [
            {
              "id": "LE-11-02-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "한국은 요즘 날씨가 어떻습니까?"
                }
              ],
              "responseId": "LE-11-02-02-R01",
              "translation": "Dạo này thời tiết Hàn Quốc thế nào?"
            },
            {
              "id": "LE-11-02-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "유진 씨는 언제 베트남에 올 겁니까?"
                }
              ],
              "responseId": "LE-11-02-02-R02",
              "translation": "Khi nào Yujin sẽ đến Việt Nam?"
            }
          ],
          "responses": [
            {
              "id": "LE-11-02-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "춥습니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "쌀쌀합니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "따뜻합니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 359,
                  "original": "(1) ⓑ"
                },
                "explanation": "Hàn Quốc dạo này hơi se lạnh (조금 쌀쌀해요)."
              }
            },
            {
              "id": "LE-11-02-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "11월"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "12월"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "1월"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 359,
                  "original": "(2) ⓒ"
                },
                "explanation": "Yujin sẽ đi Việt Nam vào tháng 1."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 340,
              "end": 340
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "퐁",
                "korean": "유진 씨, 한국은 요즘 날씨가 어때요?",
                "vietnamese": "Yujin, dạo này thời tiết Hàn Quốc thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "유진",
                "korean": "조금 쌀쌀해요. 베트남은 어때요?",
                "vietnamese": "Hơi se lạnh. Việt Nam thì thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "퐁",
                "korean": "요즘은 춥고 바람이 많이 불어요. 유진 씨는 베트남에 언제 올 거예요?",
                "vietnamese": "Dạo này trời lạnh và gió thổi nhiều. Khi nào Yujin sẽ đến Việt Nam?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "유진",
                "korean": "저는 1월에 갈 거예요.",
                "vietnamese": "Tôi sẽ đi vào tháng 1.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "퐁",
                "korean": "그래요? 그때는 아주 추워요. 옷 많이 입고 오세요.",
                "vietnamese": "Vậy à? Lúc đó trời rất lạnh. Hãy mặc nhiều quần áo khi đến nhé.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-11-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-11-03-01",
          "order": 1,
          "revision": 2,
          "instruction": "Nghe và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 241,
              "end": 241
            },
            "answerPages": {
              "start": 359,
              "end": 359
            }
          },
          "audio": {
            "disc": 2,
            "number": 24
          },
          "blocks": [
            {
              "id": "LE-11-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "유진 씨, 한국은 요즘 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-11-03-01-R01"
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
                      "text": "조금 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-11-03-01-R02"
                    },
                    {
                      "type": "text",
                      "text": ". 베트남은 어때요?"
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "요즘은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-11-03-01-R03"
                    },
                    {
                      "type": "text",
                      "text": " 바람이 많이 불어요."
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "유진 씨는 베트남에 언제 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-11-03-01-R04"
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
                      "text": "저는 1월에 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-11-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그래요? 그때는 아주 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-11-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": ". 옷 많이 입고 오세요."
                    }
                  ]
                }
              ],
              "translation": "퐁: Yujin, dạo này Hàn Quốc ___?\n유진: Hơi ___. Việt Nam thì thế nào?\n퐁: Dạo này ___ và gió thổi nhiều. Khi nào Yujin sẽ ___ Việt Nam?\n유진: Tôi sẽ ___ vào tháng 1.\n퐁: Vậy à? Lúc đó rất ___. Hãy mặc nhiều quần áo khi đến nhé."
            },
            {
              "id": "LE-11-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "베트남은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-11-03-01-R07"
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
                      "type": "response",
                      "responseId": "LE-11-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": " 좋아요. 한국은 어때요?"
                    }
                  ]
                },
                {
                  "speaker": "유진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "한국은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-11-03-01-R09"
                    },
                    {
                      "type": "text",
                      "text": " 비가 많이 와요."
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "아! 베트남에 여행 가고 싶어요."
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "친구들하고 같이 오세요. 요즘 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-11-03-01-R10"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "유진: Việt Nam ___?\n퐁: ___ và dễ chịu. Hàn Quốc thì thế nào?\n유진: Hàn Quốc ___ và mưa nhiều. A! Tôi muốn đi du lịch Việt Nam.\n퐁: Hãy đến cùng các bạn nhé. Dạo này ___."
            }
          ],
          "responses": [
            {
              "id": "LE-11-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "날씨가 어때요",
                "evidence": {
                  "page": 359,
                  "original": "날씨가 어때요"
                },
                "explanation": "Thời tiết thế nào?",
                "accepted": []
              }
            },
            {
              "id": "LE-11-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "쌀쌀해요",
                "evidence": {
                  "page": 359,
                  "original": "쌀쌀해요"
                },
                "explanation": "Se lạnh.",
                "accepted": []
              }
            },
            {
              "id": "LE-11-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "춥고",
                "evidence": {
                  "page": 359,
                  "original": "춥고"
                },
                "explanation": "Lạnh và…",
                "accepted": []
              }
            },
            {
              "id": "LE-11-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "올 거예요",
                "evidence": {
                  "page": 359,
                  "original": "올 거예요"
                },
                "explanation": "Sẽ đến.",
                "accepted": []
              }
            },
            {
              "id": "LE-11-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "갈 거예요",
                "evidence": {
                  "page": 359,
                  "original": "갈 거예요"
                },
                "explanation": "Sẽ đi.",
                "accepted": []
              }
            },
            {
              "id": "LE-11-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "추워요",
                "evidence": {
                  "page": 359,
                  "original": "추워요"
                },
                "explanation": "Lạnh.",
                "accepted": []
              }
            },
            {
              "id": "LE-11-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "요즘 날씨가 어때요",
                "evidence": {
                  "page": 359,
                  "original": "요즘 날씨가 어때요"
                },
                "explanation": "Dạo này thời tiết thế nào?",
                "accepted": []
              }
            },
            {
              "id": "LE-11-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "따뜻하고",
                "evidence": {
                  "page": 359,
                  "original": "따뜻하고"
                },
                "explanation": "Ấm áp và…",
                "accepted": []
              }
            },
            {
              "id": "LE-11-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "덥고",
                "evidence": {
                  "page": 359,
                  "original": "덥고"
                },
                "explanation": "Nóng và…",
                "accepted": []
              }
            },
            {
              "id": "LE-11-03-01-R10",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "날씨가 아주 좋아요",
                "evidence": {
                  "page": 359,
                  "original": "날씨가 아주 좋아요"
                },
                "explanation": "Thời tiết rất đẹp.",
                "accepted": []
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 340,
              "end": 340
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "퐁",
                "korean": "유진 씨, 한국은 요즘 날씨가 어때요?",
                "vietnamese": "Yujin, dạo này thời tiết Hàn Quốc thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "유진",
                "korean": "조금 쌀쌀해요. 베트남은 어때요?",
                "vietnamese": "Hơi se lạnh. Việt Nam thì thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "퐁",
                "korean": "요즘은 춥고 바람이 많이 불어요. 유진 씨는 베트남에 언제 올 거예요?",
                "vietnamese": "Dạo này trời lạnh và gió thổi nhiều. Khi nào Yujin sẽ đến Việt Nam?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "유진",
                "korean": "저는 1월에 갈 거예요.",
                "vietnamese": "Tôi sẽ đi vào tháng 1.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "퐁",
                "korean": "그래요? 그때는 아주 추워요. 옷 많이 입고 오세요.",
                "vietnamese": "Vậy à? Lúc đó trời rất lạnh. Hãy mặc nhiều quần áo khi đến nhé.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "유진",
                "korean": "베트남은 요즘 날씨가 어때요?",
                "vietnamese": "Dạo này thời tiết Việt Nam thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "퐁",
                "korean": "따뜻하고 좋아요. 한국은 어때요?",
                "vietnamese": "Trời ấm áp và dễ chịu. Hàn Quốc thì thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "유진",
                "korean": "한국은 덥고 비가 많이 와요. 아! 베트남에 여행 가고 싶어요.",
                "vietnamese": "Hàn Quốc trời nóng và mưa nhiều. A! Tôi muốn đi du lịch Việt Nam.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "퐁",
                "korean": "친구들하고 같이 오세요. 요즘 날씨가 아주 좋아요.",
                "vietnamese": "Hãy đến cùng các bạn nhé. Dạo này thời tiết rất đẹp.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-11-03-02",
          "order": 2,
          "revision": 2,
          "instruction": "Nghe hội thoại giữa hai người và chọn câu trả lời phù hợp.",
          "source": {
            "exercisePages": {
              "start": 241,
              "end": 241
            },
            "answerPages": {
              "start": 359,
              "end": 359
            }
          },
          "audio": {
            "disc": 2,
            "number": 25
          },
          "blocks": [
            {
              "id": "LE-11-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "베트남은 요즘 날씨가 어떻습니까?"
                }
              ],
              "responseId": "LE-11-03-02-R01",
              "translation": "Dạo này thời tiết Việt Nam thế nào?"
            },
            {
              "id": "LE-11-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "다음 중 맞는 메모를 고르세요."
                }
              ],
              "responseId": "LE-11-03-02-R02",
              "translation": "Chọn ghi chú đúng trong số các ghi chú sau."
            }
          ],
          "responses": [
            {
              "id": "LE-11-03-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "덥습니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "따뜻합니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "춥습니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 359,
                  "original": "(1) ⓒ"
                },
                "explanation": "Việt Nam dạo này hơi lạnh (조금 추워요)."
              }
            },
            {
              "id": "LE-11-03-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "241-2-02-a.webp",
                      "alt": "시간: 토요일 아침 9시 / 장소: 대우호텔 앞"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "241-2-02-b.webp",
                      "alt": "시간: 토요일 아침 10시 / 장소: 대우호텔 1층"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "image",
                      "file": "241-2-02-c.webp",
                      "alt": "시간: 일요일 아침 10시 / 장소: 대우호텔 1층"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 359,
                  "original": "(2) ⓒ"
                },
                "explanation": "Hẹn 10 giờ sáng Chủ nhật tại tầng 1 khách sạn Daewoo."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 340,
              "end": 340
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "수빈",
                "korean": "저 다음 주말에 베트남에 가요. 일요일에 시간 괜찮아요?",
                "vietnamese": "Cuối tuần sau tôi đi Việt Nam. Chủ nhật bạn có rảnh không?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "퐁",
                "korean": "네, 수빈 씨. 좋아요. 어느 호텔에 있을 거예요?",
                "vietnamese": "Vâng, Subin. Được thôi. Bạn sẽ ở khách sạn nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "수빈",
                "korean": "대우호텔에 있을 거예요.",
                "vietnamese": "Tôi sẽ ở khách sạn Daewoo.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "퐁",
                "korean": "그럼 일요일 아침 열 시에 대우호텔 1층에서 볼래요?",
                "vietnamese": "Vậy gặp nhau lúc 10 giờ sáng Chủ nhật tại tầng 1 khách sạn Daewoo nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "수빈",
                "korean": "네, 좋아요. 그런데 요즘 베트남 날씨는 어때요?",
                "vietnamese": "Vâng, được. Nhưng dạo này thời tiết Việt Nam thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "퐁",
                "korean": "조금 추워요. 겨울옷 입고 오세요.",
                "vietnamese": "Hơi lạnh. Hãy mặc quần áo mùa đông khi đến nhé.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "수빈",
                "korean": "알겠어요. 다음 주에 만나요.",
                "vietnamese": "Tôi hiểu rồi. Hẹn gặp tuần sau.",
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
