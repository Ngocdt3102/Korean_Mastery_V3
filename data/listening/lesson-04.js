/* Listening Schema V2 · ready */
const LISTENING_LESSON_04 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 4,
  "status": "ready",
  "title": {
    "korean": "날짜와 요일",
    "vietnamese": "Ngày và thứ"
  },
  "sections": [
    {
      "id": "LS-04-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-04-01-01",
          "order": 1,
          "revision": 1,
          "instruction": "Hãy nghe và nối với ngày phù hợp dưới đây.",
          "source": {
            "exercisePages": {
              "start": 99,
              "end": 99
            },
            "answerPages": {
              "start": 350,
              "end": 350
            }
          },
          "audio": {
            "disc": 1,
            "number": 34
          },
          "blocks": [
            {
              "id": "LE-04-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-04-01-01-R01",
              "translation": "Nối ngày với nội dung phù hợp.\nNgày: 6/5; 10/12; 12/10; 19/5; 1/1.\nA. Kỳ thi; B. Leo núi; C. Du lịch; D. Quán cà phê; E. Tết Seollal."
            }
          ],
          "responses": [
            {
              "id": "LE-04-01-01-R01",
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
                          "text": "5월 6일"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "12월 10일"
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "text",
                          "text": "10월 12일"
                        }
                      ]
                    },
                    {
                      "id": "L4",
                      "content": [
                        {
                          "type": "text",
                          "text": "5월 19일"
                        }
                      ]
                    },
                    {
                      "id": "L5",
                      "content": [
                        {
                          "type": "text",
                          "text": "1월 1일"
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
                          "text": "시험"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "text",
                          "text": "등산"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "text",
                          "text": "여행"
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "text",
                          "text": "커피숍"
                        }
                      ]
                    },
                    {
                      "id": "e",
                      "content": [
                        {
                          "type": "text",
                          "text": "설날"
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
                    "to": "d"
                  },
                  {
                    "from": "L2",
                    "to": "a"
                  },
                  {
                    "from": "L3",
                    "to": "b"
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
                  "page": 350,
                  "original": "(1) ⓓ (2) ⓐ (3) ⓑ (4) ⓒ (5) ⓔ"
                },
                "explanation": "Lời nghe lần lượt nêu ngày 6/5 gặp bạn ở quán cà phê, 10/12 thi, 12/10 leo núi, 19/5 du lịch và 1/1 là Seollal."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 334,
              "end": 334
            },
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": "5월 6일에 커피숍에서 친구를 만납니다.",
                "vietnamese": "Ngày 6 tháng 5 gặp bạn ở quán cà phê.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "12월 10일에 시험을 봅니다.",
                "vietnamese": "Ngày 10 tháng 12 thi.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "10월 12일에 등산을 합니다.",
                "vietnamese": "Ngày 12 tháng 10 đi leo núi.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "5월 19일에 여행갑니다.",
                "vietnamese": "Ngày 19 tháng 5 đi du lịch.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": null,
                "korean": "1월 1일은 설날입니다.",
                "vietnamese": "Ngày 1 tháng 1 là Tết Seollal.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-04-01-02",
          "order": 2,
          "revision": 1,
          "instruction": "Hãy nghe và viết nội dung sau. Hãy viết số, ngày... bằng chữ số.",
          "source": {
            "exercisePages": {
              "start": 99,
              "end": 99
            },
            "answerPages": {
              "start": 350,
              "end": 350
            }
          },
          "audio": {
            "disc": 1,
            "number": 35
          },
          "blocks": [
            {
              "id": "LE-04-01-02-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-04-01-02-R01"
                    },
                    {
                      "type": "text",
                      "text": "월 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-01-02-R02"
                    },
                    {
                      "type": "text",
                      "text": "일에 한국을 여행합니다."
                    }
                  ]
                }
              ],
              "translation": "Ngày ___ tháng ___ đi du lịch Hàn Quốc (ô nhập theo thứ tự tháng, ngày)."
            },
            {
              "id": "LE-04-01-02-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "주말은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-01-02-R03"
                    },
                    {
                      "type": "text",
                      "text": "과 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-01-02-R04"
                    },
                    {
                      "type": "text",
                      "text": "입니다."
                    }
                  ]
                }
              ],
              "translation": "Cuối tuần là ___ và ___."
            },
            {
              "id": "LE-04-01-02-B03",
              "type": "inline",
              "label": "3",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "우리 집 전화번호는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-01-02-R05"
                    },
                    {
                      "type": "text",
                      "text": "-"
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-01-02-R06"
                    },
                    {
                      "type": "text",
                      "text": "입니다."
                    }
                  ]
                }
              ],
              "translation": "Số điện thoại nhà tôi là ___-___."
            },
            {
              "id": "LE-04-01-02-B04",
              "type": "inline",
              "label": "4",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "한국학과 사무실은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-01-02-R07"
                    },
                    {
                      "type": "text",
                      "text": "층 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-01-02-R08"
                    },
                    {
                      "type": "text",
                      "text": "호입니다."
                    }
                  ]
                }
              ],
              "translation": "Văn phòng khoa Hàn Quốc học ở tầng ___, phòng ___."
            }
          ],
          "responses": [
            {
              "id": "LE-04-01-02-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "integer",
              "answer": {
                "status": "verified",
                "correct": "2",
                "evidence": {
                  "page": 350,
                  "original": "2"
                },
                "explanation": "Tháng 2 (2월).",
                "accepted": []
              }
            },
            {
              "id": "LE-04-01-02-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "integer",
              "answer": {
                "status": "verified",
                "correct": "20",
                "evidence": {
                  "page": 350,
                  "original": "20"
                },
                "explanation": "Ngày 20 (20일).",
                "accepted": []
              }
            },
            {
              "id": "LE-04-01-02-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "토요일",
                "evidence": {
                  "page": 350,
                  "original": "토요일"
                },
                "explanation": "Thứ Bảy.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-01-02-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "일요일",
                "evidence": {
                  "page": 350,
                  "original": "일요일"
                },
                "explanation": "Chủ nhật.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-01-02-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "phone",
              "answer": {
                "status": "verified",
                "correct": "764",
                "evidence": {
                  "page": 350,
                  "original": "764"
                },
                "explanation": "Phần đầu số điện thoại là 764.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-01-02-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "phone",
              "answer": {
                "status": "verified",
                "correct": "7825",
                "evidence": {
                  "page": 350,
                  "original": "7825"
                },
                "explanation": "Phần sau số điện thoại là 7825.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-01-02-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "integer",
              "answer": {
                "status": "verified",
                "correct": "3",
                "evidence": {
                  "page": 350,
                  "original": "3"
                },
                "explanation": "Tầng 3 (3층).",
                "accepted": []
              }
            },
            {
              "id": "LE-04-01-02-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "integer",
              "answer": {
                "status": "verified",
                "correct": "307",
                "evidence": {
                  "page": 350,
                  "original": "307"
                },
                "explanation": "Phòng 307 (307호).",
                "accepted": []
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 334,
              "end": 334
            },
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": "2월 20일에 한국 여행을 합니다.",
                "vietnamese": "Ngày 20 tháng 2 đi du lịch Hàn Quốc.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "주말은 토요일, 일요일을 말합니다.",
                "vietnamese": "Cuối tuần chỉ thứ Bảy và Chủ nhật.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "우리 집 전화번호는 764-7825입니다.",
                "vietnamese": "Số điện thoại nhà tôi là 764-7825.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "한국어학과 사무실은 3층 307호(삼백칠 호)입니다.",
                "vietnamese": "Văn phòng khoa tiếng Hàn ở tầng 3, phòng 307.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-04-01-03",
          "order": 3,
          "revision": 1,
          "instruction": "Hãy nghe và chọn nội dung đúng với mẫu dưới đây.",
          "source": {
            "exercisePages": {
              "start": 99,
              "end": 99
            },
            "answerPages": {
              "start": 350,
              "end": 350
            }
          },
          "audio": {
            "disc": 1,
            "number": 36
          },
          "blocks": [
            {
              "id": "LE-04-01-03-B01",
              "type": "example",
              "content": [
                {
                  "type": "image",
                  "file": "99-3-01-example.webp",
                  "alt": "Mẫu: lịch ngày 7 và 17 tháng 8; câu hỏi 언제 여행갑니까?; phương án A được đánh dấu."
                }
              ],
              "translation": "Mẫu: Khi nào đi du lịch?"
            },
            {
              "id": "LE-04-01-03-B02",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "유나 씨를 언제 만납니까?"
                }
              ],
              "responseId": "LE-04-01-03-R01",
              "translation": "Khi nào gặp Yuna?"
            },
            {
              "id": "LE-04-01-03-B03",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "내일은 며칠입니까?"
                }
              ],
              "responseId": "LE-04-01-03-R02",
              "translation": "Ngày mai là ngày mấy?"
            },
            {
              "id": "LE-04-01-03-B04",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "언제 회의를 합니까?"
                }
              ],
              "responseId": "LE-04-01-03-R03",
              "translation": "Khi nào họp?"
            },
            {
              "id": "LE-04-01-03-B05",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": "유나 씨 집은 몇 호입니까?"
                }
              ],
              "responseId": "LE-04-01-03-R04",
              "translation": "Nhà Yuna là số phòng bao nhiêu?"
            }
          ],
          "responses": [
            {
              "id": "LE-04-01-03-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "99-3-01-a.webp",
                      "alt": "10월 10일 수요일"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "99-3-01-b.webp",
                      "alt": "10월 11일 목요일"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 350,
                  "original": "(1) ⓑ"
                },
                "explanation": "Lời thoại nêu ngày 11 tháng 10."
              }
            },
            {
              "id": "LE-04-01-03-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "99-3-02-a.webp",
                      "alt": "1월 4일 금요일"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "99-3-02-b.webp",
                      "alt": "1월 5일 토요일"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 350,
                  "original": "(2) ⓑ"
                },
                "explanation": "Lời thoại hỏi hôm nay và trả lời ngày 4, thứ Sáu. Đề hỏi ngày mai, nên là ngày 5, thứ Bảy."
              }
            },
            {
              "id": "LE-04-01-03-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "99-3-03-a.webp",
                      "alt": "8월 19일 화요일"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "99-3-03-b.webp",
                      "alt": "8월 20일 수요일"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 350,
                  "original": "(3) ⓑ"
                },
                "explanation": "Người trả lời phủ định thứ Ba và nói họp vào thứ Tư."
              }
            },
            {
              "id": "LE-04-01-03-R04",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "99-3-04-a.webp",
                      "alt": "1501"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "99-3-04-b.webp",
                      "alt": "1051"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 350,
                  "original": "(4) ⓐ"
                },
                "explanation": "Lời thoại nêu phòng 1501."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 334,
              "end": 334
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "유나 씨를 언제 만납니까?",
                "vietnamese": "Khi nào gặp Yuna?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "10월 11일에 만납니다.",
                "vietnamese": "Gặp vào ngày 11 tháng 10.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "오늘이 며칠입니까?",
                "vietnamese": "Hôm nay là ngày mấy?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "4일입니다. 금요일입니다.",
                "vietnamese": "Ngày 4. Thứ Sáu.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "화요일에 회의를 합니까?",
                "vietnamese": "Có họp vào thứ Ba không?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "아니요. 수요일에 합니다.",
                "vietnamese": "Không. Họp vào thứ Tư.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "유나 씨 집은 몇 호입니까?",
                "vietnamese": "Nhà Yuna là số phòng bao nhiêu?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "1501호(천오백일 호)입니다.",
                "vietnamese": "Phòng số 1501.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-04-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-04-02-01",
          "order": 1,
          "revision": 1,
          "instruction": "Hãy nghe hội thoại, nếu đúng nội dung thì đánh dấu ○; nếu sai nội dung đánh dấu ×.",
          "source": {
            "exercisePages": {
              "start": 100,
              "end": 100
            },
            "answerPages": {
              "start": 350,
              "end": 350
            }
          },
          "audio": {
            "disc": 1,
            "number": 37
          },
          "blocks": [
            {
              "id": "LE-04-02-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "평일에 한국어를 공부합니다."
                }
              ],
              "responseId": "LE-04-02-01-R01",
              "translation": "Học tiếng Hàn vào ngày thường."
            },
            {
              "id": "LE-04-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "시험은 12월 17일과 18일에 봅니다."
                }
              ],
              "responseId": "LE-04-02-01-R02",
              "translation": "Thi vào ngày 17 và 18 tháng 12."
            },
            {
              "id": "LE-04-02-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "이번 달은 1월입니다."
                }
              ],
              "responseId": "LE-04-02-01-R03",
              "translation": "Tháng này là tháng 1."
            },
            {
              "id": "LE-04-02-01-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": "오늘 읽기와 말하기 숙제가 있습니다."
                }
              ],
              "responseId": "LE-04-02-01-R04",
              "translation": "Hôm nay có bài tập đọc và nói."
            }
          ],
          "responses": [
            {
              "id": "LE-04-02-01-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 350,
                  "original": "(1) ×"
                },
                "explanation": "Học vào thứ Bảy và Chủ nhật, không phải ngày thường."
              }
            },
            {
              "id": "LE-04-02-01-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 350,
                  "original": "(2) ○"
                },
                "explanation": "Ngày thi đúng là 17 và 18 tháng 12."
              }
            },
            {
              "id": "LE-04-02-01-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 350,
                  "original": "(3) ○"
                },
                "explanation": "Tháng sau là tháng 2 nên tháng này là tháng 1."
              }
            },
            {
              "id": "LE-04-02-01-R04",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 350,
                  "original": "(4) ×"
                },
                "explanation": "Bài tập là đọc và viết (읽기와 쓰기), không phải nói."
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 334,
              "end": 334
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "평일에 한국어를 공부합니까?",
                "vietnamese": "Bạn học tiếng Hàn vào ngày thường phải không?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "아니요, 토요일과 일요일에 한국어를 공부합니다.",
                "vietnamese": "Không, tôi học tiếng Hàn vào thứ Bảy và Chủ nhật.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "언제 시험을 봅니까?",
                "vietnamese": "Khi nào thi?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "12월 17일과 18일에 시험을 봅니다.",
                "vietnamese": "Thi vào ngày 17 và 18 tháng 12.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "민준 씨 생일이 언제입니까?",
                "vietnamese": "Sinh nhật Minjun là khi nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "2월 12일입니다. 다음 달입니다.",
                "vietnamese": "Ngày 12 tháng 2. Là tháng sau.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "오늘 숙제가 무엇입니까?",
                "vietnamese": "Bài tập hôm nay là gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "읽기와 쓰기입니다.",
                "vietnamese": "Là đọc và viết.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-04-02-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 100,
              "end": 100
            },
            "answerPages": {
              "start": 350,
              "end": 350
            }
          },
          "audio": {
            "disc": 1,
            "number": 38
          },
          "blocks": [
            {
              "id": "LE-04-02-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "오늘은 며칠입니까?"
                }
              ],
              "responseId": "LE-04-02-02-R01",
              "translation": "Hôm nay là ngày mấy?\nA. Ngày 3; B. Ngày 11; C. Ngày 13."
            },
            {
              "id": "LE-04-02-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "이번 주 금요일에 무엇을 합니까?"
                }
              ],
              "responseId": "LE-04-02-02-R02",
              "translation": "Thứ Sáu tuần này làm gì?\nA. Học tiết nói tiếng Hàn.\nB. Gặp bạn ở Hàn Quốc.\nC. Gặp bạn người Hàn Quốc."
            },
            {
              "id": "LE-04-02-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "수빈 씨의 친구는 무엇을 좋아합니까?"
                }
              ],
              "responseId": "LE-04-02-02-R03",
              "translation": "Bạn của Subin thích gì?"
            }
          ],
          "responses": [
            {
              "id": "LE-04-02-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "3일"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "11일"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "13일"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 350,
                  "original": "(1) ⓑ"
                },
                "explanation": "Mốt là thứ Sáu ngày 13; hôm nay là ngày 11."
              }
            },
            {
              "id": "LE-04-02-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "한국어 말하기 수업을 듣습니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "한국에서 친구를 만납니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "한국 친구를 만납니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 350,
                  "original": "(2) ⓒ"
                },
                "explanation": "Subin gặp người bạn từ Hàn Quốc đến Việt Nam."
              }
            },
            {
              "id": "LE-04-02-02-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "베트남 요리",
                "evidence": {
                  "page": 350,
                  "original": "(3) 베트남 요리"
                },
                "explanation": "Lời thoại nói 베트남 요리를 좋아합니다.",
                "accepted": [
                  "베트남 요리를 좋아합니다.",
                  "베트남 요리를 좋아합니다",
                  "베트남 요리입니다.",
                  "베트남 요리입니다"
                ]
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 334,
              "end": 334
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "수빈 씨, 모레 금요일에 약속이 있습니까?",
                "vietnamese": "Subin, ngày kia, thứ Sáu, bạn có hẹn không?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "금요일이 13일입니까? 네, 약속이 있습니다. 친구를 만납니다. 한국에서 친구가 옵니다.",
                "vietnamese": "Thứ Sáu là ngày 13 phải không? Vâng, tôi có hẹn. Tôi gặp bạn. Một người bạn từ Hàn Quốc đến.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "아, 친구가 옵니까? 그 친구가 베트남에서 무엇을 합니까?",
                "vietnamese": "À, bạn của bạn đến à? Người bạn đó làm gì ở Việt Nam?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "그 친구는 베트남 요리를 배웁니다. 베트남 요리를 좋아합니다.",
                "vietnamese": "Người bạn ấy học nấu món Việt Nam. Người ấy thích món ăn Việt Nam.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-04-02-03",
          "order": 3,
          "revision": 1,
          "instruction": "Hai người nói chuyện về kỳ nghỉ. Hãy nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 100,
              "end": 100
            },
            "answerPages": {
              "start": 350,
              "end": 350
            }
          },
          "audio": {
            "disc": 1,
            "number": 39
          },
          "blocks": [
            {
              "id": "LE-04-02-03-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "수진 씨의 휴가가 언제입니까? "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-02-03-R01"
                    },
                    {
                      "type": "text",
                      "text": "월 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-02-03-R02"
                    },
                    {
                      "type": "text",
                      "text": "일"
                    }
                  ]
                }
              ],
              "translation": "Kỳ nghỉ của Sujin là khi nào? Tháng ___, ngày ___."
            },
            {
              "id": "LE-04-02-03-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "퐁 씨는 휴가에 무엇을 합니까?"
                }
              ],
              "responseId": "LE-04-02-03-R03",
              "translation": "Phong làm gì trong kỳ nghỉ?"
            }
          ],
          "responses": [
            {
              "id": "LE-04-02-03-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "integer",
              "answer": {
                "status": "verified",
                "correct": "8",
                "evidence": {
                  "page": 350,
                  "original": "(1) 8, 30"
                },
                "explanation": "Kỳ nghỉ của Sujin vào tháng 8.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-02-03-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "integer",
              "answer": {
                "status": "verified",
                "correct": "30",
                "evidence": {
                  "page": 350,
                  "original": "(1) 8, 30"
                },
                "explanation": "Kỳ nghỉ của Sujin vào ngày 30.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-02-03-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "나트랑에 여행을 갑니다.",
                "evidence": {
                  "page": 350,
                  "original": "(2) 나트랑에 여행(을) 갑니다."
                },
                "explanation": "Phong đi du lịch Nha Trang.",
                "accepted": [
                  "나트랑에 여행을 갑니다",
                  "나트랑에 여행 갑니다.",
                  "나트랑에 여행 갑니다",
                  "나트랑에 여행갑니다.",
                  "나트랑에 여행갑니다"
                ]
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 334,
              "end": 334
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "퐁",
                "korean": "수진 씨, 수진 씨는 휴가가 8월 30일입니까?",
                "vietnamese": "Sujin, kỳ nghỉ của bạn là ngày 30 tháng 8 phải không?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "수진",
                "korean": "네. 퐁 씨는 휴가 날짜가 언제입니까?",
                "vietnamese": "Vâng. Phong nghỉ vào ngày nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "퐁",
                "korean": "제 휴가는 8월 3일입니다.",
                "vietnamese": "Kỳ nghỉ của tôi là ngày 3 tháng 8.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "수진",
                "korean": "와! 휴가에 무엇을 합니까?",
                "vietnamese": "Ồ! Bạn làm gì trong kỳ nghỉ?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "퐁",
                "korean": "나트랑에 여행을 갑니다. 나트랑은 바다가 아주 아름답습니다.",
                "vietnamese": "Tôi đi du lịch Nha Trang. Biển Nha Trang rất đẹp.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-04-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-04-03-01",
          "order": 1,
          "revision": 1,
          "instruction": "Nghe và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 101,
              "end": 101
            },
            "answerPages": {
              "start": 350,
              "end": 350
            }
          },
          "audio": {
            "disc": 1,
            "number": 40
          },
          "blocks": [
            {
              "id": "LE-04-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "수진 씨, 수진 씨는 휴가가 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-03-01-R01"
                    },
                    {
                      "type": "text",
                      "text": "입니까?"
                    }
                  ]
                },
                {
                  "speaker": "수진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "네. 퐁 씨는 휴가 날짜가 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-03-01-R02"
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
                      "text": "제 휴가는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-03-01-R03"
                    },
                    {
                      "type": "text",
                      "text": "입니다."
                    }
                  ]
                },
                {
                  "speaker": "수진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "와! 휴가에 무엇을 합니까?"
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-04-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": "에 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": "을 갑니다."
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-04-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": "은 바다가 아주 아름답습니다."
                    }
                  ]
                }
              ],
              "translation": "Phong: Sujin, kỳ nghỉ của bạn là ___ phải không?\nSujin: Vâng. Ngày nghỉ của Phong là ___?\nPhong: Kỳ nghỉ của tôi là ___.\nSujin: Ồ! Bạn làm gì trong kỳ nghỉ?\nPhong: Tôi đến ___ để ___.\n___ có biển rất đẹp."
            },
            {
              "id": "LE-04-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "수진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "퐁 씨, 이것이 무엇입니까?"
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "이번 달 시험 계획표입니다."
                    }
                  ]
                },
                {
                  "speaker": "수진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "시험이 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-03-01-R07"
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
                      "responseId": "LE-04-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": " 시험은 9일입니다. "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-03-01-R09"
                    },
                    {
                      "type": "text",
                      "text": " 시험은 10일입니다."
                    }
                  ]
                },
                {
                  "speaker": "수진",
                  "parts": [
                    {
                      "type": "text",
                      "text": "언제 시험공부를 합니까?"
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-04-03-01-R10"
                    },
                    {
                      "type": "text",
                      "text": ", 수요일, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-04-03-01-R11"
                    },
                    {
                      "type": "text",
                      "text": "에 공부를 합니다."
                    }
                  ]
                }
              ],
              "translation": "Sujin: Phong, đây là gì?\nPhong: Là bảng kế hoạch thi tháng này.\nSujin: Kỳ thi là ___?\nPhong: Kỳ thi ___ vào ngày 9. Kỳ thi ___ vào ngày 10.\nSujin: Khi nào bạn ôn thi?\nPhong: Tôi học vào ___, thứ Tư, ___."
            }
          ],
          "responses": [
            {
              "id": "LE-04-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "8월 30일",
                "evidence": {
                  "page": 350,
                  "original": "8월 30일"
                },
                "explanation": "Ngày 30 tháng 8.",
                "accepted": [
                  "8월30일"
                ]
              }
            },
            {
              "id": "LE-04-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "언제입니까",
                "evidence": {
                  "page": 350,
                  "original": "언제입니까"
                },
                "explanation": "Hỏi khi nào.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "8월 3일",
                "evidence": {
                  "page": 350,
                  "original": "8월 3일"
                },
                "explanation": "Ngày 3 tháng 8.",
                "accepted": [
                  "8월3일"
                ]
              }
            },
            {
              "id": "LE-04-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "나트랑",
                "evidence": {
                  "page": 350,
                  "original": "나트랑"
                },
                "explanation": "Địa danh Nha Trang; 에 đã có sẵn.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "여행",
                "evidence": {
                  "page": 350,
                  "original": "여행"
                },
                "explanation": "Du lịch; 을 đã có sẵn.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "나트랑",
                "evidence": {
                  "page": 350,
                  "original": "나트랑"
                },
                "explanation": "Nha Trang; 은 đã có sẵn.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "며칠입니까",
                "evidence": {
                  "page": 350,
                  "original": "며칠입니까"
                },
                "explanation": "Hỏi ngày mấy.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "말하기",
                "evidence": {
                  "page": 350,
                  "original": "말하기"
                },
                "explanation": "Môn nói thi ngày 9.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "듣기",
                "evidence": {
                  "page": 350,
                  "original": "듣기"
                },
                "explanation": "Môn nghe thi ngày 10.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-03-01-R10",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "월요일",
                "evidence": {
                  "page": 350,
                  "original": "월요일"
                },
                "explanation": "Thứ Hai.",
                "accepted": []
              }
            },
            {
              "id": "LE-04-03-01-R11",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "금요일",
                "evidence": {
                  "page": 350,
                  "original": "금요일"
                },
                "explanation": "Thứ Sáu.",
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
                "speaker": "퐁",
                "korean": "수진 씨, 수진 씨는 휴가가 8월 30일입니까?",
                "vietnamese": "Sujin, kỳ nghỉ của bạn là ngày 30 tháng 8 phải không?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "수진",
                "korean": "네. 퐁 씨는 휴가 날짜가 언제입니까?",
                "vietnamese": "Vâng. Phong nghỉ vào ngày nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "퐁",
                "korean": "제 휴가는 8월 3일입니다.",
                "vietnamese": "Kỳ nghỉ của tôi là ngày 3 tháng 8.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "수진",
                "korean": "와! 휴가에 무엇을 합니까?",
                "vietnamese": "Ồ! Bạn làm gì trong kỳ nghỉ?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "퐁",
                "korean": "나트랑에 여행을 갑니다. 나트랑은 바다가 아주 아름답습니다.",
                "vietnamese": "Tôi đi du lịch Nha Trang. Biển Nha Trang rất đẹp.",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "수진",
                "korean": "퐁 씨, 이것이 무엇입니까?",
                "vietnamese": "Phong, đây là gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "퐁",
                "korean": "이번 달 시험 계획표입니다.",
                "vietnamese": "Là bảng kế hoạch thi tháng này.",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "수진",
                "korean": "시험이 며칠입니까?",
                "vietnamese": "Thi vào ngày mấy?",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "퐁",
                "korean": "말하기 시험은 9일입니다. 듣기 시험은 10일입니다.",
                "vietnamese": "Thi nói vào ngày 9. Thi nghe vào ngày 10.",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "수진",
                "korean": "언제 시험공부를 합니까?",
                "vietnamese": "Khi nào bạn ôn thi?",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "퐁",
                "korean": "월요일, 수요일, 금요일에 공부를 합니다.",
                "vietnamese": "Tôi học vào thứ Hai, thứ Tư và thứ Sáu.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-04-03-02",
          "order": 2,
          "revision": 1,
          "instruction": "Nghe hội thoại giữa hai người và chọn câu trả lời phù hợp.",
          "source": {
            "exercisePages": {
              "start": 101,
              "end": 101
            },
            "answerPages": {
              "start": 350,
              "end": 350
            }
          },
          "audio": {
            "disc": 1,
            "number": 41
          },
          "blocks": [
            {
              "id": "LE-04-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "지금 누구와 누가 이야기를 합니까?"
                }
              ],
              "responseId": "LE-04-03-02-R01",
              "translation": "Bây giờ ai đang nói chuyện với ai?\nA. Ruyen và Minjun.\nB. Minjae và Yujin.\nC. Minjae và Ruyen."
            },
            {
              "id": "LE-04-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "남자는 크리스마스에 무엇을 합니까?"
                }
              ],
              "responseId": "LE-04-03-02-R02",
              "translation": "Người nam làm gì vào dịp Giáng sinh?\nA. Nghỉ ở nhà.\nB. Đi du lịch.\nC. Xem phim."
            }
          ],
          "responses": [
            {
              "id": "LE-04-03-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "루이엔과 민준"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "민재와 유진"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "민재와 루이엔"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 350,
                  "original": "(1) ⓒ"
                },
                "explanation": "Hai người nói chuyện là Minjae và 루이엔."
              }
            },
            {
              "id": "LE-04-03-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "집에서 쉽니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "여행합니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "영화를 봅니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 350,
                  "original": "(2) ⓑ"
                },
                "explanation": "Minjae nói sẽ đi du lịch vào Giáng sinh."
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
                "speaker": "루이엔",
                "korean": "민재 씨, 올해 크리스마스가 무슨 요일입니까?",
                "vietnamese": "Minjae, Giáng sinh năm nay là thứ mấy?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "민재",
                "korean": "금요일입니다.",
                "vietnamese": "Thứ Sáu.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "루이엔",
                "korean": "크리스마스에 뭐 합니까?",
                "vietnamese": "Bạn làm gì vào dịp Giáng sinh?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "민재",
                "korean": "이번 크리스마스에 여행갑니다. 루이엔 씨는 뭐 합니까?",
                "vietnamese": "Giáng sinh này tôi đi du lịch. Còn bạn làm gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "루이엔",
                "korean": "저는 집에서 쉽니다.",
                "vietnamese": "Tôi nghỉ ở nhà.",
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
