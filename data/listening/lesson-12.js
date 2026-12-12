/* Listening Schema V2 · ready */
const LISTENING_LESSON_12 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 12,
  "status": "ready",
  "title": {
    "korean": "전화 (1)",
    "vietnamese": "Điện thoại (1)"
  },
  "sections": [
    {
      "id": "LS-12-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-12-01-01",
          "order": 1,
          "revision": 1,
          "instruction": "Những người dưới đây định đi đâu? Hãy nghe và nối nội dung phù hợp.",
          "source": {
            "exercisePages": {
              "start": 259,
              "end": 259
            },
            "answerPages": {
              "start": 360,
              "end": 360
            }
          },
          "audio": {
            "disc": 2,
            "number": 29
          },
          "blocks": [
            {
              "id": "LE-12-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-12-01-01-R01",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-12-01-01-R01",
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
                          "text": "내일 오전"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "내일 오후"
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "text",
                          "text": "내일 저녁"
                        }
                      ]
                    },
                    {
                      "id": "L4",
                      "content": [
                        {
                          "type": "text",
                          "text": "모레"
                        }
                      ]
                    },
                    {
                      "id": "L5",
                      "content": [
                        {
                          "type": "text",
                          "text": "주말"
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
                          "text": "박물관"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "text",
                          "text": "대사관"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "text",
                          "text": "미술관"
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "text",
                          "text": "영화관"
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
                    "to": "c"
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
                    "to": "b"
                  },
                  {
                    "from": "L5",
                    "to": "d"
                  }
                ],
                "evidence": {
                  "page": 360,
                  "original": "(1) ⓒ (2) ⓐ (3) ⓔ (4) ⓑ (5) ⓓ"
                },
                "explanation": "Sáng mai đến bảo tàng mỹ thuật; chiều mai đến bảo tàng; tối mai đến thư viện; ngày kia đến đại sứ quán; cuối tuần đến rạp chiếu phim."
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
                "speaker": null,
                "korean": "내일 오전에 미술관에 가려고 합니다.",
                "vietnamese": "Tôi định đến bảo tàng mỹ thuật vào sáng mai.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "내일 오후에 박물관에 가려고 합니다.",
                "vietnamese": "Tôi định đến bảo tàng vào chiều mai.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "내일 저녁에 도서관에 가려고 합니다.",
                "vietnamese": "Tôi định đến thư viện vào tối mai.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "모레 대사관에 가려고 합니다.",
                "vietnamese": "Tôi định đến đại sứ quán vào ngày kia.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": null,
                "korean": "주말에 영화관에 가려고 합니다.",
                "vietnamese": "Tôi định đến rạp chiếu phim vào cuối tuần.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-12-01-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và ghi lại số điện thoại.",
          "source": {
            "exercisePages": {
              "start": 259,
              "end": 259
            },
            "answerPages": {
              "start": 360,
              "end": 360
            }
          },
          "audio": {
            "disc": 2,
            "number": 30
          },
          "blocks": [
            {
              "id": "LE-12-01-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "역사박물관 / 연락처 :"
                }
              ],
              "responseId": "LE-12-01-02-R01",
              "translation": "Bảo tàng lịch sử / Số liên lạc:"
            },
            {
              "id": "LE-12-01-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "(주 베트남) 한국 대사관 / 연락처 :"
                }
              ],
              "responseId": "LE-12-01-02-R02",
              "translation": "Đại sứ quán Hàn Quốc tại Việt Nam / Số liên lạc:"
            },
            {
              "id": "LE-12-01-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "짱디엔 / 연락처 :"
                }
              ],
              "responseId": "LE-12-01-02-R03",
              "translation": "Tràng Tiền / Số liên lạc:"
            }
          ],
          "responses": [
            {
              "id": "LE-12-01-02-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "phone",
              "answer": {
                "status": "verified",
                "correct": "32-5656",
                "evidence": {
                  "page": 360,
                  "original": "(1) 32-5656"
                },
                "explanation": "Số điện thoại được đọc là 32-5656.",
                "accepted": []
              }
            },
            {
              "id": "LE-12-01-02-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "phone",
              "answer": {
                "status": "verified",
                "correct": "31-8470",
                "evidence": {
                  "page": 360,
                  "original": "(2) 31-8470"
                },
                "explanation": "Số điện thoại được đọc là 31-8470.",
                "accepted": []
              }
            },
            {
              "id": "LE-12-01-02-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "phone",
              "answer": {
                "status": "verified",
                "correct": "010-233-0176",
                "evidence": {
                  "page": 360,
                  "original": "(3) 010-233-0176"
                },
                "explanation": "Số điện thoại được đọc là 010-233-0176.",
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
                "speaker": "A",
                "korean": "역사박물관 전화번호가 몇 번이에요?",
                "vietnamese": "Số điện thoại của bảo tàng lịch sử là bao nhiêu?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "삼이에 오육오육이에요.",
                "vietnamese": "Là 32-5656.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "한국 대사관 전화번호가 몇 번이에요?",
                "vietnamese": "Số điện thoại của đại sứ quán Hàn Quốc là bao nhiêu?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "삼일에 팔사칠공이에요.",
                "vietnamese": "Là 31-8470.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "짱디엔 씨 전화번호가 몇 번이에요?",
                "vietnamese": "Số điện thoại của Tràng Tiền là bao nhiêu?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "공일공 이삼삼에 공일칠육이에요.",
                "vietnamese": "Là 010-233-0176.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-12-01-03",
          "order": 3,
          "revision": 1,
          "instruction": "Đây là lịch trình đi du lịch Việt Nam của người bạn Hàn Quốc. Hãy nghe và nối nội dung phù hợp.",
          "source": {
            "exercisePages": {
              "start": 259,
              "end": 259
            },
            "answerPages": {
              "start": 360,
              "end": 360
            }
          },
          "audio": {
            "disc": 2,
            "number": 31
          },
          "blocks": [
            {
              "id": "LE-12-01-03-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-12-01-03-R01",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-12-01-03-R01",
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
                          "text": "7/20 (수)"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "7/21 (목)"
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "text",
                          "text": "7/22 (금)"
                        }
                      ]
                    },
                    {
                      "id": "L4",
                      "content": [
                        {
                          "type": "text",
                          "text": "7/23 (토)"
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
                          "file": "259-3-01-a.webp",
                          "alt": "Người chơi golf"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "image",
                          "file": "259-3-01-b.webp",
                          "alt": "Người đi mua sắm, cầm túi hàng"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "image",
                          "file": "259-3-01-c.webp",
                          "alt": "Người đứng cạnh bảo tàng"
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "image",
                          "file": "259-3-01-d.webp",
                          "alt": "Người nghỉ ngơi trên ghế sofa trong khách sạn"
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
                  },
                  {
                    "from": "L3",
                    "to": "d"
                  },
                  {
                    "from": "L4",
                    "to": "b"
                  }
                ],
                "evidence": {
                  "page": 360,
                  "original": "(1) ⓒ (2) ⓐ (3) ⓑ (4) ⓓ"
                },
                "explanation": "Theo lời thoại trang 340 và hình trang 259: thứ tư đến bảo tàng (c), thứ năm chơi golf (a), thứ sáu nghỉ ở khách sạn (d), thứ bảy mua sắm (b). Đáp án in trang 360 ghi c, a, b, d, mâu thuẫn ở câu 3–4. DATA ưu tiên lời thoại, cần nghe lại MP3 115 để xác nhận trước khi phát hành."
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
                "korean": "수요일에는 뭘 하실 거예요?",
                "vietnamese": "Thứ tư anh sẽ làm gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "그날은 박물관에 가려고 해요.",
                "vietnamese": "Hôm đó tôi định đến bảo tàng.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "목요일에는 뭘 하실 거예요?",
                "vietnamese": "Thứ năm anh sẽ làm gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "그날은 골프를 치려고 해요.",
                "vietnamese": "Hôm đó tôi định chơi golf.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "쇼핑은 안 하세요?",
                "vietnamese": "Anh không đi mua sắm à?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "쇼핑은 토요일에 하려고 해요.",
                "vietnamese": "Tôi định đi mua sắm vào thứ bảy.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "금요일에는 어디에 가실 거예요?",
                "vietnamese": "Thứ sáu anh sẽ đi đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "그날은 호텔에서 쉬려고 해요.",
                "vietnamese": "Hôm đó tôi định nghỉ ngơi ở khách sạn.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-12-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-12-02-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và xác định đúng hoặc sai.",
          "source": {
            "exercisePages": {
              "start": 260,
              "end": 260
            },
            "answerPages": {
              "start": 360,
              "end": 360
            }
          },
          "audio": {
            "disc": 2,
            "number": 32
          },
          "blocks": [
            {
              "id": "LE-12-02-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "한국어과 사무실에서 전화를 받았습니다."
                }
              ],
              "responseId": "LE-12-02-01-R01",
              "translation": "Văn phòng khoa tiếng Hàn đã nhận điện thoại."
            },
            {
              "id": "LE-12-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "민재 씨가 전화를 걸었습니다."
                }
              ],
              "responseId": "LE-12-02-01-R02",
              "translation": "Minjae đã gọi điện."
            },
            {
              "id": "LE-12-02-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "사장님이 지금 사무실에 안 계십니다."
                }
              ],
              "responseId": "LE-12-02-01-R03",
              "translation": "Giám đốc hiện không có mặt ở văn phòng."
            }
          ],
          "responses": [
            {
              "id": "LE-12-02-01-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 360,
                  "original": "(1) ×"
                },
                "explanation": "Người nghe nói gọi nhầm số, không phải văn phòng khoa tiếng Hàn."
              }
            },
            {
              "id": "LE-12-02-01-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 360,
                  "original": "(2) ×"
                },
                "explanation": "Người gọi là 최유진, muốn gặp 조민재."
              }
            },
            {
              "id": "LE-12-02-01-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 360,
                  "original": "(3) ○"
                },
                "explanation": "Người trả lời nói giám đốc chưa có mặt, khoảng 3 giờ sẽ quay lại."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 340,
              "end": 341
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "여보세요. 거기 한국어과 사무실입니까?",
                "vietnamese": "A lô. Đó có phải văn phòng khoa tiếng Hàn không?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "아닙니다. 전화 잘못 거셨어요.",
                "vietnamese": "Không phải. Anh/chị gọi nhầm số rồi.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "여보세요.",
                "vietnamese": "A lô.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "여보세요. 저는 한국대학교 최유진입니다. 조민재 씨 좀 부탁합니다.",
                "vietnamese": "A lô. Tôi là Choi Yujin, trường Đại học Hàn Quốc. Cho tôi gặp Jo Minjae với ạ.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "네. 잠시만 기다리세요.",
                "vietnamese": "Vâng. Xin đợi một lát.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "사장님 계십니까?",
                "vietnamese": "Giám đốc có ở đó không ạ?",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "죄송하지만 지금 안 계십니다. 세 시쯤 들어오실 거예요.",
                "vietnamese": "Xin lỗi, hiện giám đốc không có mặt. Khoảng 3 giờ sẽ về.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-12-02-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và trả lời các câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 260,
              "end": 260
            },
            "answerPages": {
              "start": 360,
              "end": 360
            }
          },
          "audio": {
            "disc": 2,
            "number": 33
          },
          "blocks": [
            {
              "id": "LE-12-02-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "다음 중 맞는 것은 어느 것입니까?"
                }
              ],
              "responseId": "LE-12-02-02-R01",
              "translation": "Trong các câu sau, câu nào đúng?"
            },
            {
              "id": "LE-12-02-02-B02",
              "type": "table",
              "label": "2",
              "rows": [
                [
                  {
                    "content": [
                      {
                        "type": "text",
                        "text": "약속 장소"
                      }
                    ]
                  },
                  {
                    "responseId": "LE-12-02-02-R02"
                  }
                ],
                [
                  {
                    "content": [
                      {
                        "type": "text",
                        "text": "약속 시간"
                      }
                    ]
                  },
                  {
                    "responseId": "LE-12-02-02-R03"
                  }
                ]
              ],
              "translation": "Nghe hội thoại và ghi chú.\nĐịa điểm hẹn: ___\nThời gian hẹn: ___"
            }
          ],
          "responses": [
            {
              "id": "LE-12-02-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "여자는 짐을 찾았습니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "여자는 오래 기다렸습니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "여자가 남자에게 전화를 걸었습니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 360,
                  "original": "(1) ⓒ"
                },
                "explanation": "Yujin gọi điện cho Phong sau khi đến sân bay."
              }
            },
            {
              "id": "LE-12-02-02-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "공항",
                "evidence": {
                  "page": 360,
                  "original": "(2) 공항"
                },
                "explanation": "Địa điểm hẹn là sân bay.",
                "accepted": [
                  "공항에서",
                  "공항에"
                ]
              }
            },
            {
              "id": "LE-12-02-02-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "3시",
                "evidence": {
                  "page": 360,
                  "original": "(2) 3시"
                },
                "explanation": "Phong nói sẽ đến đó trước hoặc chậm nhất lúc 3 giờ.",
                "accepted": [
                  "3 시",
                  "세 시",
                  "세시",
                  "3시에",
                  "세 시에",
                  "오후 3시",
                  "오후 세 시",
                  "3시까지",
                  "세 시까지",
                  "오후 3시까지",
                  "오후 세 시까지"
                ]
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
                "korean": "여보세요?",
                "vietnamese": "A lô?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "퐁 씨예요?",
                "vietnamese": "Có phải Phong không?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "네, 그런데요.",
                "vietnamese": "Vâng, đúng rồi.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "저 유진이에요. 지금 공항에 도착했어요.",
                "vietnamese": "Tôi là Yujin. Tôi vừa đến sân bay.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "짐은 찾았어요?",
                "vietnamese": "Bạn đã lấy hành lý chưa?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "지금 찾으려고 해요.",
                "vietnamese": "Bây giờ tôi định đi lấy.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "짐 찾고 거기에서 기다리세요. 제가 세 시까지 그쪽으로 가겠습니다.",
                "vietnamese": "Bạn lấy hành lý rồi đợi ở đó nhé. Tôi sẽ đến chỗ đó trước hoặc chậm nhất lúc 3 giờ.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "알겠어요. 조금 이따가 봐요.",
                "vietnamese": "Tôi hiểu rồi. Lát nữa gặp nhé.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-12-02-03",
          "order": 3,
          "revision": 1,
          "instruction": "Nghe và chọn phương án phù hợp.",
          "source": {
            "exercisePages": {
              "start": 260,
              "end": 260
            },
            "answerPages": {
              "start": 360,
              "end": 360
            }
          },
          "audio": {
            "disc": 2,
            "number": 34
          },
          "blocks": [
            {
              "id": "LE-12-02-03-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "여자는 내일 어디에 가려고 합니까?"
                }
              ],
              "responseId": "LE-12-02-03-R01",
              "translation": "Ngày mai người phụ nữ định đi đâu?"
            },
            {
              "id": "LE-12-02-03-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "두 사람은 언제 영화를 볼 겁니까?"
                }
              ],
              "responseId": "LE-12-02-03-R02",
              "translation": "Hai người sẽ xem phim khi nào?"
            }
          ],
          "responses": [
            {
              "id": "LE-12-02-03-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "대사관"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "박물관"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "영화관"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 360,
                  "original": "(1) ⓑ"
                },
                "explanation": "Cô ấy định đi bảo tàng cùng bạn của bố."
              }
            },
            {
              "id": "LE-12-02-03-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "내일 저녁"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "토요일 오후"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "월요일 저녁"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 360,
                  "original": "(2) ⓒ"
                },
                "explanation": "Hai người dự định xem phim tối thứ hai."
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
                "speaker": "흐엉",
                "korean": "여보세요?",
                "vietnamese": "A lô?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "준영",
                "korean": "흐엉 씨, 나 준영이에요.",
                "vietnamese": "Hương à, tôi là Junyeong.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "흐엉",
                "korean": "아, 준영 씨, 무슨 일이에요?",
                "vietnamese": "À, Junyeong, có chuyện gì vậy?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "준영",
                "korean": "흐엉 씨, 내일 뭐 할 거예요? 같이 영화 볼래요?",
                "vietnamese": "Hương à, ngày mai bạn sẽ làm gì? Cùng xem phim nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "흐엉",
                "korean": "미안해요. 한국에서 아버지 친구들이 오셨어요. 그래서 내일은 그분들과 박물관에 가려고 해요.",
                "vietnamese": "Xin lỗi. Các bạn của bố tôi từ Hàn Quốc sang. Vì vậy ngày mai tôi định đi bảo tàng với họ.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "준영",
                "korean": "그래요? 그럼 다음 주 월요일 저녁은 어때요?",
                "vietnamese": "Vậy à? Thế tối thứ hai tuần sau thì sao?",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "흐엉",
                "korean": "월요일은 괜찮아요. 월요일 오후에 다시 연락합시다.",
                "vietnamese": "Thứ hai thì được. Chiều thứ hai chúng ta liên lạc lại nhé.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-12-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-12-03-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 261,
              "end": 261
            },
            "answerPages": {
              "start": 360,
              "end": 360
            }
          },
          "audio": {
            "disc": 2,
            "number": 35
          },
          "blocks": [
            {
              "id": "LE-12-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "흐엉",
                  "parts": [
                    {
                      "type": "text",
                      "text": "여보세요?"
                    }
                  ]
                },
                {
                  "speaker": "준영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "흐엉 씨, 나 준영이에요."
                    }
                  ]
                },
                {
                  "speaker": "흐엉",
                  "parts": [
                    {
                      "type": "text",
                      "text": "준영 씨, 무슨 일이에요?"
                    }
                  ]
                },
                {
                  "speaker": "준영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "흐엉 씨, 내일 뭐 할 거예요? 같이 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-12-03-01-R01"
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
                      "type": "text",
                      "text": "미안해요. 한국에서 아버지 친구들이 오셨어요."
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "그래서 내일은 그분들과 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-12-03-01-R02"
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
                      "text": "그래요? 그럼 다음 주 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-12-03-01-R03"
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
                      "type": "text",
                      "text": "월요일은 괜찮아요. 월요일 오후에 다시 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-12-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "흐엉: A lô?\n준영: Hương à, tôi là Junyeong.\n흐엉: Junyeong, có chuyện gì vậy?\n준영: Hương à, ngày mai bạn sẽ làm gì? Cùng ___ nhé?\n흐엉: Xin lỗi. Các bạn của bố tôi từ Hàn Quốc sang. Vì vậy ngày mai tôi định ___ cùng họ.\n준영: Vậy à? Thế tuần sau ___?\n흐엉: Thứ hai thì được. Chiều thứ hai chúng ta ___ nhé."
            },
            {
              "id": "LE-12-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "text",
                      "text": "여보세요?"
                    }
                  ]
                },
                {
                  "speaker": "수빈",
                  "parts": [
                    {
                      "type": "text",
                      "text": "안녕하세요, 남 씨, 저 수빈이에요."
                    }
                  ]
                },
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "text",
                      "text": "아, 수빈 씨, 잘 지냈어요? "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-12-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "수빈",
                  "parts": [
                    {
                      "type": "text",
                      "text": "다음 주 화요일에 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-12-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "남 씨, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-12-03-01-R07"
                    },
                    {
                      "type": "text",
                      "text": "? 같이 가고 싶어요."
                    }
                  ]
                },
                {
                  "speaker": "남",
                  "parts": [
                    {
                      "type": "text",
                      "text": "미안해요. 화요일은 시간이 없어요."
                    }
                  ]
                },
                {
                  "speaker": "수빈",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그럼 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-12-03-01-R08"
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
                      "text": "수요일은 괜찮아요. 수요일에 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-12-03-01-R09"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "남: A lô?\n수빈: Xin chào Nam, tôi là Subin.\n남: À, Subin, bạn vẫn khỏe chứ? ___?\n수빈: Thứ ba tuần sau tôi định ___. Nam à, ___? Tôi muốn đi cùng.\n남: Xin lỗi. Thứ ba tôi không có thời gian.\n수빈: Vậy ___?\n남: Thứ tư thì được. Thứ tư chúng ta ___ nhé."
            }
          ],
          "responses": [
            {
              "id": "LE-12-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "영화 볼래요",
                "evidence": {
                  "page": 360,
                  "original": "영화 볼래요"
                },
                "explanation": "Rủ cùng xem phim.",
                "accepted": []
              }
            },
            {
              "id": "LE-12-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "박물관에 가려고 해요",
                "evidence": {
                  "page": 360,
                  "original": "박물관에 가려고 해요"
                },
                "explanation": "Dự định đến bảo tàng.",
                "accepted": []
              }
            },
            {
              "id": "LE-12-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "월요일 저녁은 어때요",
                "evidence": {
                  "page": 360,
                  "original": "월요일 저녁은 어때요"
                },
                "explanation": "Đề nghị tối thứ hai.",
                "accepted": []
              }
            },
            {
              "id": "LE-12-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "연락합시다",
                "evidence": {
                  "page": 360,
                  "original": "연락합시다"
                },
                "explanation": "Đề nghị liên lạc lại.",
                "accepted": []
              }
            },
            {
              "id": "LE-12-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "무슨 일이에요",
                "evidence": {
                  "page": 360,
                  "original": "무슨 일 이에요"
                },
                "explanation": "Hỏi có chuyện gì.",
                "accepted": [
                  "무슨 일 이에요"
                ]
              }
            },
            {
              "id": "LE-12-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "대사관에 가려고 해요",
                "evidence": {
                  "page": 360,
                  "original": "대사관에 가려고 해요"
                },
                "explanation": "Dự định đến đại sứ quán.",
                "accepted": []
              }
            },
            {
              "id": "LE-12-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "시간이 있어요",
                "evidence": {
                  "page": 360,
                  "original": "시간이 있어요"
                },
                "explanation": "Hỏi có thời gian không.",
                "accepted": []
              }
            },
            {
              "id": "LE-12-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "수요일은 어때요",
                "evidence": {
                  "page": 360,
                  "original": "수요일은 어때요"
                },
                "explanation": "Đề nghị thứ tư.",
                "accepted": []
              }
            },
            {
              "id": "LE-12-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "같이 갑시다",
                "evidence": {
                  "page": 360,
                  "original": "같이 갑시다"
                },
                "explanation": "Rủ cùng đi.",
                "accepted": []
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
                "speaker": "흐엉",
                "korean": "여보세요?",
                "vietnamese": "A lô?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "준영",
                "korean": "흐엉 씨, 나 준영이에요.",
                "vietnamese": "Hương à, tôi là Junyeong.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "흐엉",
                "korean": "아, 준영 씨! 무슨 일이에요?",
                "vietnamese": "À, Junyeong! Có chuyện gì vậy?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "준영",
                "korean": "흐엉 씨, 내일 뭐 할 거예요? 같이 영화 볼래요?",
                "vietnamese": "Hương à, ngày mai bạn sẽ làm gì? Cùng xem phim nhé?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "흐엉",
                "korean": "미안해요. 한국에서 아버지 친구들이 오셨어요. 그래서 내일은 그분들과 박물관에 가려고 해요.",
                "vietnamese": "Xin lỗi. Các bạn của bố tôi từ Hàn Quốc sang. Vì vậy ngày mai tôi định đi bảo tàng với họ.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "준영",
                "korean": "그래요? 그럼 다음 주 월요일 저녁은 어때요?",
                "vietnamese": "Vậy à? Thế tối thứ hai tuần sau thì sao?",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "흐엉",
                "korean": "월요일은 괜찮아요. 월요일 오후에 다시 연락합시다.",
                "vietnamese": "Thứ hai thì được. Chiều thứ hai chúng ta liên lạc lại nhé.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "남",
                "korean": "여보세요?",
                "vietnamese": "A lô?",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "수빈",
                "korean": "안녕하세요, 남 씨, 저 수빈이에요.",
                "vietnamese": "Xin chào Nam, tôi là Subin.",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "남",
                "korean": "아, 수빈 씨, 잘 지냈어요? 무슨 일이에요?",
                "vietnamese": "À, Subin, bạn vẫn khỏe chứ? Có chuyện gì vậy?",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "수빈",
                "korean": "다음 주 화요일에 대사관에 가려고 해요. 남 씨, 시간이 있어요? 같이 가고 싶어요.",
                "vietnamese": "Thứ ba tuần sau tôi định đến đại sứ quán. Nam à, bạn có thời gian không? Tôi muốn đi cùng.",
                "start": null,
                "end": null
              },
              {
                "id": "S12",
                "speaker": "남",
                "korean": "미안해요. 화요일은 시간이 없어요.",
                "vietnamese": "Xin lỗi. Thứ ba tôi không có thời gian.",
                "start": null,
                "end": null
              },
              {
                "id": "S13",
                "speaker": "수빈",
                "korean": "그럼 수요일은 어때요?",
                "vietnamese": "Vậy thứ tư thì sao?",
                "start": null,
                "end": null
              },
              {
                "id": "S14",
                "speaker": "남",
                "korean": "수요일은 괜찮아요. 수요일에 같이 갑시다.",
                "vietnamese": "Thứ tư thì được. Thứ tư chúng ta cùng đi nhé.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-12-03-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe và trả lời các câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 261,
              "end": 261
            },
            "answerPages": {
              "start": 360,
              "end": 360
            }
          },
          "audio": {
            "disc": 2,
            "number": 36
          },
          "blocks": [
            {
              "id": "LE-12-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "다음 중 맞는 것은 어느 것입니까?"
                }
              ],
              "responseId": "LE-12-03-02-R01",
              "translation": "Trong các câu sau, câu nào đúng?"
            },
            {
              "id": "LE-12-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "한강식당의 전화번호는 몇 번입니까?"
                }
              ],
              "responseId": "LE-12-03-02-R02",
              "translation": "Số điện thoại của nhà hàng Hangang là bao nhiêu?"
            }
          ],
          "responses": [
            {
              "id": "LE-12-03-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "베트남 음식을 먹으려고 합니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "두 사람은 내일 만나려고 합니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "한강식당은 서울 병원 옆에 있습니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 360,
                  "original": "(1) ⓒ"
                },
                "explanation": "Nhà hàng Hangang nằm cạnh bệnh viện Seoul."
              }
            },
            {
              "id": "LE-12-03-02-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "phone",
              "answer": {
                "status": "verified",
                "correct": "902-9746",
                "evidence": {
                  "page": 360,
                  "original": "(2) 902-9746"
                },
                "explanation": "Số điện thoại của nhà hàng là 902-9746.",
                "accepted": []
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
                "korean": "여보세요?",
                "vietnamese": "A lô?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "흐엉 씨예요?",
                "vietnamese": "Có phải Hương không?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "네, 그런데요.",
                "vietnamese": "Vâng, đúng rồi.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "저, 민재예요. 내일 가족들과 한국 식당에 가려고 해요. 어디가 좋아요?",
                "vietnamese": "Tôi là Minjae. Ngày mai tôi định đến nhà hàng Hàn Quốc với gia đình. Chỗ nào tốt nhỉ?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "음……, 한강식당 알아요? 거기 음식이 맛있어요. 가격도 비싸지 않아요.",
                "vietnamese": "Ừm… bạn biết nhà hàng Hangang không? Đồ ăn ở đó ngon. Giá cũng không đắt.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "그래요? 한강식당이 어디에 있어요?",
                "vietnamese": "Vậy à? Nhà hàng Hangang ở đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "서울병원 옆에 있어요.",
                "vietnamese": "Ở cạnh bệnh viện Seoul.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "전화번호를 알아요?",
                "vietnamese": "Bạn biết số điện thoại không?",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "A",
                "korean": "잠깐만요. 구공이에 구칠사육이에요.",
                "vietnamese": "Đợi một lát nhé. Là 902-9746.",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "B",
                "korean": "구공이에 구칠사육이요? 알겠어요. 고마워요.",
                "vietnamese": "902-9746 phải không? Tôi hiểu rồi. Cảm ơn nhé.",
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
