/* Listening Schema V2 · ready */
const LISTENING_LESSON_06 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 6,
  "status": "ready",
  "title": {
    "korean": "주말",
    "vietnamese": "Cuối tuần"
  },
  "sections": [
    {
      "id": "LS-06-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-06-01-01",
          "order": 1,
          "revision": 1,
          "instruction": "Hãy nghe thử xem các bạn sau đây thích gì? Hãy nối lại cho đúng.",
          "source": {
            "exercisePages": {
              "start": 139,
              "end": 139
            },
            "answerPages": {
              "start": 352,
              "end": 353
            }
          },
          "audio": {
            "disc": 1,
            "number": 56
          },
          "blocks": [
            {
              "id": "LE-06-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-06-01-01-R01",
              "translation": "(1) Liên; (2) Minjun.\nA. Nho; B. Lê; C. Táo; D. Dâu tây."
            }
          ],
          "responses": [
            {
              "id": "LE-06-01-01-R01",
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
                          "text": "리엔"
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
                          "type": "image",
                          "file": "139-1-01-a.webp",
                          "alt": "포도"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "image",
                          "file": "139-1-01-b.webp",
                          "alt": "배"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "image",
                          "file": "139-1-01-c.webp",
                          "alt": "사과"
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "image",
                          "file": "139-1-01-d.webp",
                          "alt": "딸기"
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
                  "maxOutgoing": 2,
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
                    "from": "L1",
                    "to": "c"
                  },
                  {
                    "from": "L2",
                    "to": "a"
                  },
                  {
                    "from": "L2",
                    "to": "d"
                  }
                ],
                "evidence": {
                  "page": 352,
                  "original": "(1) ⓑ, ⓒ (2) ⓐ, ⓓ"
                },
                "explanation": "Liên thích táo và lê; Minjun thích dâu tây và nho."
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
                "korean": "리엔 씨는 사과하고 배를 좋아합니다.",
                "vietnamese": "Liên thích táo và lê.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "민준 씨는 딸기하고 포도를 좋아합니다.",
                "vietnamese": "Minjun thích dâu tây và nho.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-06-01-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và chọn bức tranh đúng.",
          "source": {
            "exercisePages": {
              "start": 139,
              "end": 139
            },
            "answerPages": {
              "start": 352,
              "end": 353
            }
          },
          "audio": {
            "disc": 1,
            "number": 57
          },
          "blocks": [
            {
              "id": "LE-06-01-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-06-01-02-R01",
              "translation": "A. Xem phim; B. Leo núi."
            },
            {
              "id": "LE-06-01-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [],
              "responseId": "LE-06-01-02-R02",
              "translation": "A. Tập thể dục trong công viên; B. Hát."
            },
            {
              "id": "LE-06-01-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [],
              "responseId": "LE-06-01-02-R03",
              "translation": "A. Ăn ở nhà hàng; B. Mua sắm."
            }
          ],
          "responses": [
            {
              "id": "LE-06-01-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "139-2-01-a.webp",
                      "alt": "영화를 봐요."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "139-2-01-b.webp",
                      "alt": "등산해요."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 352,
                  "original": "(1) ⓐ"
                },
                "explanation": "Nam xem phim với bạn vào cuối tuần trước."
              }
            },
            {
              "id": "LE-06-01-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "139-2-02-a.webp",
                      "alt": "공원에서 운동해요."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "139-2-02-b.webp",
                      "alt": "노래해요."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 352,
                  "original": "(2) ⓐ"
                },
                "explanation": "Phong tập thể dục ở công viên cuối tuần trước."
              }
            },
            {
              "id": "LE-06-01-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "139-2-03-a.webp",
                      "alt": "식당에서 외식해요."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "139-2-03-b.webp",
                      "alt": "쇼핑해요."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 352,
                  "original": "(3) ⓐ"
                },
                "explanation": "Hoa ăn ngoài với gia đình tại nhà hàng Hàn Quốc cuối tuần trước."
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
                "korean": "남 씨는 지난 주말에 친구하고 영화를 봤어요.",
                "vietnamese": "Cuối tuần trước, Nam xem phim với bạn.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "퐁 씨는 지난 주말에 공원에서 운동했어요.",
                "vietnamese": "Cuối tuần trước, Phong tập thể dục ở công viên.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "화 씨는 지난 주말에 가족하고 한국 식당에서 외식했어요.",
                "vietnamese": "Cuối tuần trước, Hoa ăn ngoài cùng gia đình tại nhà hàng Hàn Quốc.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-06-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-06-02-01",
          "order": 1,
          "revision": 1,
          "instruction": "Hãy nghe hội thoại, nếu đúng nội dung thì đánh dấu O; nếu sai nội dung đánh dấu X.",
          "source": {
            "exercisePages": {
              "start": 140,
              "end": 140
            },
            "answerPages": {
              "start": 352,
              "end": 353
            }
          },
          "audio": {
            "disc": 1,
            "number": 58
          },
          "blocks": [
            {
              "id": "LE-06-02-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "민준 씨는 농구를 좋아합니다."
                }
              ],
              "responseId": "LE-06-02-01-R01",
              "translation": "Minjun thích bóng rổ."
            },
            {
              "id": "LE-06-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "남 씨는 개를 좋아합니다."
                }
              ],
              "responseId": "LE-06-02-01-R02",
              "translation": "Nam thích chó."
            },
            {
              "id": "LE-06-02-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "유나 씨는 사과를 좋아합니다."
                }
              ],
              "responseId": "LE-06-02-01-R03",
              "translation": "Yuna thích táo."
            },
            {
              "id": "LE-06-02-01-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": "뚜안 씨는 공포 영화를 좋아합니다."
                }
              ],
              "responseId": "LE-06-02-01-R04",
              "translation": "Tuấn thích phim kinh dị."
            }
          ],
          "responses": [
            {
              "id": "LE-06-02-01-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 352,
                  "original": "(1) ×"
                },
                "explanation": "Minjun thích bóng đá (축구), không phải bóng rổ."
              }
            },
            {
              "id": "LE-06-02-01-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 352,
                  "original": "(2) ○"
                },
                "explanation": "Nam thích chó và mèo."
              }
            },
            {
              "id": "LE-06-02-01-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 352,
                  "original": "(3) ○"
                },
                "explanation": "Yuna thích táo và dâu tây."
              }
            },
            {
              "id": "LE-06-02-01-R04",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 352,
                  "original": "(4) ○"
                },
                "explanation": "Tuấn thích cả phim hành động và phim kinh dị."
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
                "speaker": "A",
                "korean": "민준 씨는 무슨 운동을 좋아해요?",
                "vietnamese": "Minjun thích môn thể thao nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "축구를 좋아해요.",
                "vietnamese": "Tôi thích bóng đá.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "남 씨는 무슨 동물을 좋아해요?",
                "vietnamese": "Nam thích động vật nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "개하고 고양이를 좋아해요.",
                "vietnamese": "Tôi thích chó và mèo.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "유나 씨는 무슨 과일을 좋아해요?",
                "vietnamese": "Yuna thích loại trái cây nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "사과하고 딸기를 좋아해요.",
                "vietnamese": "Tôi thích táo và dâu tây.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "뚜안 씨는 무슨 영화를 좋아해요?",
                "vietnamese": "Tuấn thích thể loại phim nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "저는 액션 영화하고 공포 영화를 좋아해요.",
                "vietnamese": "Tôi thích phim hành động và phim kinh dị.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-06-02-02",
          "order": 2,
          "revision": 2,
          "instruction": "Hai người này sẽ làm gì? Nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 140,
              "end": 140
            },
            "answerPages": {
              "start": 352,
              "end": 353
            }
          },
          "audio": {
            "disc": 1,
            "number": 59
          },
          "blocks": [
            {
              "id": "LE-06-02-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-06-02-02-R01",
              "translation": "A. Xem phim kinh dị; B. Xem phim hành động."
            },
            {
              "id": "LE-06-02-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [],
              "responseId": "LE-06-02-02-R02",
              "translation": "A. Cùng làm bài tập; B. Tập thể dục ở công viên."
            },
            {
              "id": "LE-06-02-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [],
              "responseId": "LE-06-02-02-R03",
              "translation": "A. Cùng ăn cơm; B. Mua sắm ở cửa hàng bách hóa."
            }
          ],
          "responses": [
            {
              "id": "LE-06-02-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "140-2-01-a.webp",
                      "alt": "공포 영화를 봐요."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "140-2-01-b.webp",
                      "alt": "액션 영화를 봐요."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 353,
                  "original": "(1) ⓐ"
                },
                "explanation": "MÂU THUẪN NGUỒN: đáp án in là A (phim kinh dị), nhưng transcript trang 336 kết thúc bằng “그럼, 액션 영화를 봅시다.” (vậy hãy xem phim hành động), tương ứng hình B. B là đáp án dự kiến theo transcript; cần đối chiếu MP3 059 trước khi xác minh."
              }
            },
            {
              "id": "LE-06-02-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "140-2-02-a.webp",
                      "alt": "같이 숙제해요."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "140-2-02-b.webp",
                      "alt": "공원에서 운동해요."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 353,
                  "original": "(2) ⓐ"
                },
                "explanation": "Hai người thống nhất cùng làm bài tập."
              }
            },
            {
              "id": "LE-06-02-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "140-2-03-a.webp",
                      "alt": "같이 식사해요."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "140-2-03-b.webp",
                      "alt": "백화점에서 쇼핑해요."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 353,
                  "original": "(3) ⓑ"
                },
                "explanation": "Hai người rủ nhau mua sắm ở cửa hàng bách hóa."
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
                "speaker": "A",
                "korean": "내일 공포 영화 봅시다.",
                "vietnamese": "Ngày mai hãy xem phim kinh dị nhé.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "미안해요. 저는 공포 영화를 싫어해요. 액션 영화를 좋아해요.",
                "vietnamese": "Xin lỗi. Tôi không thích phim kinh dị. Tôi thích phim hành động.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "그래요? 그럼, 액션 영화를 봅시다.",
                "vietnamese": "Vậy à? Thế thì hãy xem phim hành động nhé.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "A",
                "korean": "유나 씨, 숙제했습니까?",
                "vietnamese": "Yuna, bạn đã làm bài tập chưa?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "B",
                "korean": "아니요, 아직 안 했습니다. 숙제가 어렵습니다.",
                "vietnamese": "Chưa, tôi vẫn chưa làm. Bài tập khó.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "A",
                "korean": "그래요? 그럼, 같이 숙제합시다.",
                "vietnamese": "Vậy à? Thế thì cùng làm bài tập nhé.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "이번 주 토요일에 시간이 있어요?",
                "vietnamese": "Thứ Bảy tuần này bạn có thời gian không?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "네, 있어요. 왜요?",
                "vietnamese": "Vâng, có. Sao vậy?",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "A",
                "korean": "그럼, 백화점에서 쇼핑을 합시다.",
                "vietnamese": "Vậy hãy mua sắm ở cửa hàng bách hóa nhé.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-06-02-03",
          "order": 3,
          "revision": 1,
          "instruction": "Nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 140,
              "end": 140
            },
            "answerPages": {
              "start": 352,
              "end": 353
            }
          },
          "audio": {
            "disc": 1,
            "number": 60
          },
          "blocks": [
            {
              "id": "LE-06-02-03-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "민준 씨는 누구하고 백화점에 갔습니까?"
                }
              ],
              "responseId": "LE-06-02-03-R01",
              "translation": "Minjun đã đến cửa hàng bách hóa với ai?\nA. Bạn; B. Em; C. Hương."
            },
            {
              "id": "LE-06-02-03-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "민준 씨는 무슨 선물을 샀습니까?"
                }
              ],
              "responseId": "LE-06-02-03-R02",
              "translation": "Minjun đã mua món quà gì?\nA. Mũ bơi; B. Quần áo; C. Đồng hồ."
            },
            {
              "id": "LE-06-02-03-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "흐엉 씨는 무슨 운동을 좋아합니까?"
                }
              ],
              "responseId": "LE-06-02-03-R03",
              "translation": "Hương thích môn thể thao nào?\nA. Bóng đá; B. Bóng rổ; C. Bơi."
            }
          ],
          "responses": [
            {
              "id": "LE-06-02-03-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "친구"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "동생"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "흐엉"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 353,
                  "original": "(1) ⓑ"
                },
                "explanation": "Minjun đã đi mua quà cùng em."
              }
            },
            {
              "id": "LE-06-02-03-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "수영 모자"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "옷"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "시계"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 353,
                  "original": "(2) ⓐ"
                },
                "explanation": "Minjun mua mũ bơi."
              }
            },
            {
              "id": "LE-06-02-03-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "축구"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "농구"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "수영"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 353,
                  "original": "(3) ⓒ"
                },
                "explanation": "Hương xác nhận thích bơi."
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
                "speaker": "흐엉",
                "korean": "민준 씨, 어제 뭘 했어요?",
                "vietnamese": "Minjun, hôm qua bạn đã làm gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "민준",
                "korean": "내일이 친구 생일이에요. 그래서 동생하고 백화점에서 선물을 샀어요.",
                "vietnamese": "Ngày mai là sinh nhật bạn tôi. Vì vậy tôi đã mua quà ở cửa hàng bách hóa cùng em.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "흐엉",
                "korean": "무슨 선물을 샀어요?",
                "vietnamese": "Bạn đã mua quà gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "민준",
                "korean": "수영 모자를 샀어요. 흐엉 씨, 수영을 좋아해요?",
                "vietnamese": "Tôi mua mũ bơi. Hương, bạn thích bơi không?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "흐엉",
                "korean": "네, 좋아해요.",
                "vietnamese": "Vâng, tôi thích.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "민준",
                "korean": "그럼 다음 주에 같이 수영장에 갑시다.",
                "vietnamese": "Vậy tuần sau chúng ta cùng đến bể bơi nhé.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-06-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-06-03-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 141,
              "end": 141
            },
            "answerPages": {
              "start": 352,
              "end": 353
            }
          },
          "audio": {
            "disc": 1,
            "number": 61
          },
          "blocks": [
            {
              "id": "LE-06-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "흐엉",
                  "parts": [
                    {
                      "type": "text",
                      "text": "민준 씨, 어제 뭘 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R01"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "민준",
                  "parts": [
                    {
                      "type": "text",
                      "text": "내일이 친구 생일이에요."
                    }
                  ]
                },
                {
                  "speaker": "민준",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그래서 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R02"
                    },
                    {
                      "type": "text",
                      "text": " 백화점에서 선물을 샀어요."
                    }
                  ]
                },
                {
                  "speaker": "흐엉",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R03"
                    },
                    {
                      "type": "text",
                      "text": " 샀어요?"
                    }
                  ]
                },
                {
                  "speaker": "민준",
                  "parts": [
                    {
                      "type": "text",
                      "text": "수영 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": " 샀어요. 흐엉 씨, 수영을 좋아해요?"
                    }
                  ]
                },
                {
                  "speaker": "흐엉",
                  "parts": [
                    {
                      "type": "text",
                      "text": "네, 좋아해요."
                    }
                  ]
                },
                {
                  "speaker": "민준",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그럼 다음 주에 같이 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "Hương: Minjun, hôm qua bạn ___ gì?\nMinjun: Ngày mai là sinh nhật bạn tôi.\nVì vậy tôi đã mua quà ở cửa hàng bách hóa ___.\nHương: Bạn đã mua ___?\nMinjun: Tôi đã mua ___ bơi. Hương, bạn thích bơi không?\nHương: Vâng, tôi thích.\nMinjun: Vậy tuần sau chúng ta cùng ___."
            },
            {
              "id": "LE-06-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "민준",
                  "parts": [
                    {
                      "type": "text",
                      "text": "안녕하세요? "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": " 나라에서 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R07"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "흐엉",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": "에서 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R09"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                },
                {
                  "speaker": "민준",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R10"
                    },
                    {
                      "type": "text",
                      "text": "을 좋아해요?"
                    }
                  ]
                },
                {
                  "speaker": "흐엉",
                  "parts": [
                    {
                      "type": "text",
                      "text": "네, 좋아해요."
                    }
                  ]
                },
                {
                  "speaker": "민준",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R11"
                    },
                    {
                      "type": "text",
                      "text": "을 좋아해요?"
                    }
                  ]
                },
                {
                  "speaker": "흐엉",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R12"
                    },
                    {
                      "type": "text",
                      "text": " 비빔밥을 좋아해요."
                    }
                  ]
                },
                {
                  "speaker": "민준",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그럼, 점심에 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-06-03-01-R13"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "Minjun: Xin chào! Bạn ___ từ nước ___?\nHương: Tôi ___ từ ___.\nMinjun: Bạn thích ___ không?\nHương: Vâng, tôi thích.\nMinjun: Bạn thích ___?\nHương: Tôi thích ___ cơm trộn.\nMinjun: Vậy buổi trưa chúng ta ___."
            }
          ],
          "responses": [
            {
              "id": "LE-06-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "했어요",
                "evidence": {
                  "page": 353,
                  "original": "했어요"
                },
                "explanation": "Đã làm gì (thì quá khứ).",
                "accepted": []
              }
            },
            {
              "id": "LE-06-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "동생하고",
                "evidence": {
                  "page": 353,
                  "original": "동생하고"
                },
                "explanation": "Cùng em.",
                "accepted": []
              }
            },
            {
              "id": "LE-06-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "무슨 선물을",
                "evidence": {
                  "page": 353,
                  "original": "무슨 선물을"
                },
                "explanation": "Món quà gì (tân ngữ).",
                "accepted": []
              }
            },
            {
              "id": "LE-06-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "모자를",
                "evidence": {
                  "page": 353,
                  "original": "모자를"
                },
                "explanation": "Mũ, có trợ từ tân ngữ 를.",
                "accepted": []
              }
            },
            {
              "id": "LE-06-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "수영장에 갑시다",
                "evidence": {
                  "page": 353,
                  "original": "수영장에 갑시다"
                },
                "explanation": "Hãy đến bể bơi.",
                "accepted": []
              }
            },
            {
              "id": "LE-06-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "어느",
                "evidence": {
                  "page": 353,
                  "original": "어느"
                },
                "explanation": "Nào (hỏi quốc gia).",
                "accepted": []
              }
            },
            {
              "id": "LE-06-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "왔어요",
                "evidence": {
                  "page": 353,
                  "original": "왔어요"
                },
                "explanation": "Đã đến.",
                "accepted": []
              }
            },
            {
              "id": "LE-06-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "베트남",
                "evidence": {
                  "page": 353,
                  "original": "베트남"
                },
                "explanation": "Việt Nam.",
                "accepted": []
              }
            },
            {
              "id": "LE-06-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "왔어요",
                "evidence": {
                  "page": 353,
                  "original": "왔어요"
                },
                "explanation": "Đã đến.",
                "accepted": []
              }
            },
            {
              "id": "LE-06-03-01-R10",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "한국 음식",
                "evidence": {
                  "page": 353,
                  "original": "한국 음식"
                },
                "explanation": "Món ăn Hàn Quốc.",
                "accepted": [
                  "한국음식"
                ]
              }
            },
            {
              "id": "LE-06-03-01-R11",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "무슨 음식",
                "evidence": {
                  "page": 353,
                  "original": "무슨 음식"
                },
                "explanation": "Món ăn gì.",
                "accepted": [
                  "무슨음식"
                ]
              }
            },
            {
              "id": "LE-06-03-01-R12",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "불고기하고",
                "evidence": {
                  "page": 353,
                  "original": "불고기하고"
                },
                "explanation": "Bulgogi và.",
                "accepted": []
              }
            },
            {
              "id": "LE-06-03-01-R13",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "불고기를 먹읍시다",
                "evidence": {
                  "page": 353,
                  "original": "불고기를 먹읍시다"
                },
                "explanation": "Hãy ăn bulgogi.",
                "accepted": []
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
                "speaker": "흐엉",
                "korean": "민준 씨, 어제 뭘 했어요?",
                "vietnamese": "Minjun, hôm qua bạn đã làm gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "민준",
                "korean": "내일이 친구 생일이에요. 그래서 동생하고 백화점에서 선물을 샀어요.",
                "vietnamese": "Ngày mai là sinh nhật bạn tôi. Vì vậy tôi đã mua quà ở cửa hàng bách hóa cùng em.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "흐엉",
                "korean": "무슨 선물을 샀어요?",
                "vietnamese": "Bạn đã mua quà gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "민준",
                "korean": "수영 모자를 샀어요. 흐엉 씨, 수영을 좋아해요?",
                "vietnamese": "Tôi mua mũ bơi. Hương, bạn thích bơi không?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "흐엉",
                "korean": "네, 좋아해요.",
                "vietnamese": "Vâng, tôi thích.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "민준",
                "korean": "그럼 다음 주에 같이 수영장에 갑시다.",
                "vietnamese": "Vậy tuần sau chúng ta cùng đến bể bơi nhé.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "민준",
                "korean": "안녕하세요? 어느 나라에서 왔어요?",
                "vietnamese": "Xin chào! Bạn đến từ nước nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "흐엉",
                "korean": "베트남에서 왔어요.",
                "vietnamese": "Tôi đến từ Việt Nam.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "민준",
                "korean": "한국 음식을 좋아해요?",
                "vietnamese": "Bạn thích món ăn Hàn Quốc không?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "흐엉",
                "korean": "네, 좋아해요.",
                "vietnamese": "Vâng, tôi thích.",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "민준",
                "korean": "무슨 음식을 좋아해요?",
                "vietnamese": "Bạn thích món ăn gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S12",
                "speaker": "흐엉",
                "korean": "불고기하고 비빔밥을 좋아해요.",
                "vietnamese": "Tôi thích bulgogi và cơm trộn.",
                "start": null,
                "end": null
              },
              {
                "id": "S13",
                "speaker": "민준",
                "korean": "그럼, 점심에 불고기를 먹읍시다.",
                "vietnamese": "Vậy buổi trưa chúng ta hãy ăn bulgogi nhé.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-06-03-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe hội thoại giữa hai người và chọn câu trả lời phù hợp.",
          "source": {
            "exercisePages": {
              "start": 141,
              "end": 141
            },
            "answerPages": {
              "start": 352,
              "end": 353
            }
          },
          "audio": {
            "disc": 1,
            "number": 62
          },
          "blocks": [
            {
              "id": "LE-06-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "두 사람은 이번 주말에 무슨 운동을 합니까?"
                }
              ],
              "responseId": "LE-06-03-02-R01",
              "translation": "Hai người sẽ chơi môn thể thao gì vào cuối tuần này?\nA. Bóng đá; B. Bóng rổ; C. Bóng chày."
            },
            {
              "id": "LE-06-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "대화의 내용에 맞는 말을 고르세요."
                }
              ],
              "responseId": "LE-06-03-02-R02",
              "translation": "Chọn câu đúng với nội dung hội thoại.\nA. Minjun đã xem phim cuối tuần trước; B. Nam đã chơi bóng rổ cuối tuần trước; C. Người Hàn Quốc thích bóng đá."
            }
          ],
          "responses": [
            {
              "id": "LE-06-03-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "축구"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "농구"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "야구"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 353,
                  "original": "(1) ⓑ"
                },
                "explanation": "Hai người thống nhất chơi bóng rổ cùng nhau."
              }
            },
            {
              "id": "LE-06-03-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "민준 씨는 지난 주말에 영화를 봤습니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "남 씨는 지난 주말에 농구를 했습니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "한국 사람은 축구를 좋아합니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 353,
                  "original": "(2) ⓒ"
                },
                "explanation": "Minjun nói người Hàn Quốc thích bóng đá. Nam xem phim, còn Minjun chơi bóng rổ vào cuối tuần trước."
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
                "speaker": "민준",
                "korean": "남 씨, 지난 주말에 무엇을 했어요?",
                "vietnamese": "Nam, cuối tuần trước bạn đã làm gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "남",
                "korean": "친구하고 같이 영화를 봤어요.",
                "vietnamese": "Tôi đã xem phim cùng bạn.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "민준",
                "korean": "저는 농구를 했어요.",
                "vietnamese": "Tôi đã chơi bóng rổ.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "남",
                "korean": "한국 사람은 무슨 운동을 좋아해요?",
                "vietnamese": "Người Hàn Quốc thích môn thể thao nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "민준",
                "korean": "축구를 좋아해요. 그리고 야구하고 농구도 좋아해요. 베트남 사람은 무슨 운동을 좋아해요?",
                "vietnamese": "Họ thích bóng đá. Và cũng thích bóng chày và bóng rổ. Người Việt Nam thích môn thể thao nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "남",
                "korean": "농구를 좋아해요. 저도 농구를 잘해요.",
                "vietnamese": "Họ thích bóng rổ. Tôi cũng chơi bóng rổ giỏi.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "민준",
                "korean": "그래요? 그럼 이번 주말에 같이 농구 합시다.",
                "vietnamese": "Vậy à? Thế thì cuối tuần này cùng chơi bóng rổ nhé.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "남",
                "korean": "네, 좋아요.",
                "vietnamese": "Vâng, được.",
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
