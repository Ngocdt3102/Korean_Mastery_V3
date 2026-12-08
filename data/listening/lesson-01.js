/* Listening Schema V2 · ready */
const LISTENING_LESSON_01 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 1,
  "status": "ready",
  "title": {
    "korean": "소개",
    "vietnamese": "Giới thiệu"
  },
  "sections": [
    {
      "id": "LS-01-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-01-01-01",
          "order": 1,
          "revision": 2,
          "instruction": "Nghe và ghi số hiệu đúng với bức tranh.",
          "source": {
            "exercisePages": {
              "start": 39,
              "end": 39
            },
            "answerPages": {
              "start": 346,
              "end": 346
            }
          },
          "audio": {
            "disc": 1,
            "number": 5
          },
          "blocks": [
            {
              "id": "LE-01-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "image",
                  "file": "39-1-01.webp",
                  "alt": "Bác sĩ mặc áo blouse"
                }
              ],
              "responseId": "LE-01-01-01-R01",
              "translation": null
            },
            {
              "id": "LE-01-01-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "image",
                  "file": "39-1-02.webp",
                  "alt": "Nữ sinh cầm sách"
                }
              ],
              "responseId": "LE-01-01-01-R02",
              "translation": null
            },
            {
              "id": "LE-01-01-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "image",
                  "file": "39-1-03.webp",
                  "alt": "Hướng dẫn viên và khách tham quan"
                }
              ],
              "responseId": "LE-01-01-01-R03",
              "translation": null
            },
            {
              "id": "LE-01-01-01-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "image",
                  "file": "39-1-04.webp",
                  "alt": "Giáo viên cùng học sinh"
                }
              ],
              "responseId": "LE-01-01-01-R04",
              "translation": null
            },
            {
              "id": "LE-01-01-01-B05",
              "type": "question",
              "label": "5",
              "prompt": [
                {
                  "type": "image",
                  "file": "39-1-05.webp",
                  "alt": "Nhân viên tại quầy ngân hàng"
                }
              ],
              "responseId": "LE-01-01-01-R05",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-01-01-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "integer",
              "answer": {
                "status": "verified",
                "correct": "5",
                "evidence": {
                  "page": 347,
                  "original": "⑤"
                },
                "explanation": "의사 – Bác sĩ",
                "accepted": []
              }
            },
            {
              "id": "LE-01-01-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "integer",
              "answer": {
                "status": "verified",
                "correct": "1",
                "evidence": {
                  "page": 347,
                  "original": "①"
                },
                "explanation": "학생 – Học sinh",
                "accepted": []
              }
            },
            {
              "id": "LE-01-01-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "integer",
              "answer": {
                "status": "verified",
                "correct": "4",
                "evidence": {
                  "page": 347,
                  "original": "④"
                },
                "explanation": "관광 가이드 – Hướng dẫn viên du lịch",
                "accepted": []
              }
            },
            {
              "id": "LE-01-01-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "integer",
              "answer": {
                "status": "verified",
                "correct": "3",
                "evidence": {
                  "page": 347,
                  "original": "③"
                },
                "explanation": "선생님 – Giáo viên",
                "accepted": []
              }
            },
            {
              "id": "LE-01-01-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "integer",
              "answer": {
                "status": "verified",
                "correct": "2",
                "evidence": {
                  "page": 347,
                  "original": "②"
                },
                "explanation": "은행원 – Nhân viên ngân hàng",
                "accepted": []
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 332,
              "end": 332
            },
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": "학생입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "은행원입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "선생님입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "관광 가이드입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": null,
                "korean": "의사입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-01-01-02",
          "order": 2,
          "revision": 2,
          "instruction": "Nghe và chọn bức tranh đúng.",
          "source": {
            "exercisePages": {
              "start": 39,
              "end": 39
            },
            "answerPages": {
              "start": 346,
              "end": 346
            }
          },
          "audio": {
            "disc": 1,
            "number": 6
          },
          "blocks": [
            {
              "id": "LE-01-01-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-01-01-02-R01",
              "translation": null
            },
            {
              "id": "LE-01-01-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [],
              "responseId": "LE-01-01-02-R02",
              "translation": null
            },
            {
              "id": "LE-01-01-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [],
              "responseId": "LE-01-01-02-R03",
              "translation": null
            },
            {
              "id": "LE-01-01-02-B04",
              "type": "question",
              "label": "4",
              "prompt": [],
              "responseId": "LE-01-01-02-R04",
              "translation": null
            },
            {
              "id": "LE-01-01-02-B05",
              "type": "question",
              "label": "5",
              "prompt": [],
              "responseId": "LE-01-01-02-R05",
              "translation": null
            },
            {
              "id": "LE-01-01-02-B06",
              "type": "question",
              "label": "6",
              "prompt": [],
              "responseId": "LE-01-01-02-R06",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-01-01-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-01-a.webp",
                      "alt": "Nữ sinh mặc đồng phục"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-01-b.webp",
                      "alt": "Người phụ nữ đeo ống nghe"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 347,
                  "original": "ⓐ"
                },
                "explanation": null
              }
            },
            {
              "id": "LE-01-01-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-02-a.webp",
                      "alt": "Người phụ nữ đeo kính"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-02-b.webp",
                      "alt": "Người đội mũ đầu bếp"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 347,
                  "original": "ⓐ"
                },
                "explanation": null
              }
            },
            {
              "id": "LE-01-01-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-03-a.webp",
                      "alt": "Người đàn ông đeo thẻ và cầm túi"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-03-b.webp",
                      "alt": "Người đàn ông đứng cạnh bảng"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 347,
                  "original": "ⓐ"
                },
                "explanation": null
              }
            },
            {
              "id": "LE-01-01-02-R04",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-04-a.webp",
                      "alt": "Người mặc áo dài xanh"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-04-b.webp",
                      "alt": "Người đeo kính cầm que chỉ"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 347,
                  "original": "ⓑ"
                },
                "explanation": null
              }
            },
            {
              "id": "LE-01-01-02-R05",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-05-a.webp",
                      "alt": "Người cạnh cờ Anh"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-05-b.webp",
                      "alt": "Người cạnh cờ Nhật Bản"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 347,
                  "original": "ⓑ"
                },
                "explanation": null
              }
            },
            {
              "id": "LE-01-01-02-R06",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-06-a.webp",
                      "alt": "Người cạnh cờ Việt Nam"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "image",
                      "file": "39-2-06-b.webp",
                      "alt": "Người cạnh cờ Hàn Quốc"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 347,
                  "original": "ⓐ"
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 332,
              "end": 332
            },
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": "저는 학생입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "저는 선생님입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "와완 씨는 은행원입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "히엔 씨는 선생님입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": null,
                "korean": "준 씨는 일본 사람입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": null,
                "korean": "안 씨는 베트남 사람입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-01-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-01-02-01",
          "order": 1,
          "revision": 3,
          "instruction": "Hãy nghe hội thoại, nếu đúng nội dung thì đánh dấu O; nếu sai nội dung đánh dấu X.",
          "source": {
            "exercisePages": {
              "start": 40,
              "end": 40
            },
            "answerPages": {
              "start": 346,
              "end": 346
            }
          },
          "audio": {
            "disc": 1,
            "number": 7
          },
          "blocks": [
            {
              "id": "LE-01-02-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "남 씨는 학생입니다."
                }
              ],
              "responseId": "LE-01-02-01-R01",
              "translation": "Nam là học sinh."
            },
            {
              "id": "LE-01-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "이지훈 씨는 회사원입니다."
                }
              ],
              "responseId": "LE-01-02-01-R02",
              "translation": "Lee Ji-hun là nhân viên công ty."
            },
            {
              "id": "LE-01-02-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "조현우 씨는 공무원입니다."
                }
              ],
              "responseId": "LE-01-02-01-R03",
              "translation": "Jo Hyeon-u là công chức."
            },
            {
              "id": "LE-01-02-01-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": "와완 씨는 의사입니다."
                }
              ],
              "responseId": "LE-01-02-01-R04",
              "translation": "Wawan là bác sĩ."
            }
          ],
          "responses": [
            {
              "id": "LE-01-02-01-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 347,
                  "original": "O"
                },
                "explanation": null
              }
            },
            {
              "id": "LE-01-02-01-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 347,
                  "original": "O"
                },
                "explanation": null
              }
            },
            {
              "id": "LE-01-02-01-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 347,
                  "original": "X"
                },
                "explanation": "조현우 씨는 은행원입니다. – Anh Jo Hyeon-u là nhân viên ngân hàng."
              }
            },
            {
              "id": "LE-01-02-01-R04",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 347,
                  "original": "O"
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 332,
              "end": 332
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "A",
                "korean": "남 씨는 학생입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "네, 학생입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "이지훈 씨는 선생님입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "아니요, 회사원입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "조현우 씨는 공무원입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "아니요, 은행원입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "와완 씨는 의사입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "네, 의사입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-01-02-02",
          "order": 2,
          "revision": 2,
          "instruction": "Nghe và nối tên người với nghề nghiệp của họ.",
          "source": {
            "exercisePages": {
              "start": 40,
              "end": 40
            },
            "answerPages": {
              "start": 346,
              "end": 346
            }
          },
          "audio": {
            "disc": 1,
            "number": 8
          },
          "blocks": [
            {
              "id": "LE-01-02-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-01-02-02-R01",
              "translation": null
            },
            {
              "id": "LE-01-02-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [],
              "responseId": "LE-01-02-02-R02",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-01-02-02-R01",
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
                          "text": "최정우"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "만"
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
                          "file": "40-2-01-a.webp",
                          "alt": "Người đàn ông cạnh bảng"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "image",
                          "file": "40-2-01-b.webp",
                          "alt": "Nam sinh mang ba lô"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "image",
                          "file": "40-2-01-c.webp",
                          "alt": "Người đàn ông cầm cặp công sở"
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
                    "to": "b"
                  }
                ],
                "evidence": {
                  "page": 347,
                  "original": "최정우–ⓒ, 만–ⓑ"
                },
                "explanation": null
              }
            },
            {
              "id": "LE-01-02-02-R02",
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
                          "text": "박수빈"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "화"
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
                          "file": "40-2-02-a.webp",
                          "alt": "Người phụ nữ đeo kính cầm que chỉ"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "image",
                          "file": "40-2-02-b.webp",
                          "alt": "Người phụ nữ cạnh biển bệnh viện"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "image",
                          "file": "40-2-02-c.webp",
                          "alt": "Người phụ nữ cầm loa"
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
                    "to": "b"
                  }
                ],
                "evidence": {
                  "page": 347,
                  "original": "박수빈–ⓐ, 화–ⓑ"
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 332,
              "end": 332
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "정우",
                "korean": "안녕하십니까? 저는 최정우입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "만",
                "korean": "안녕하세요? 제 이름은 만입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "정우",
                "korean": "만 씨는 학생입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "만",
                "korean": "네, 학생입니다. 최정우 씨는 회사원입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "정우",
                "korean": "네, 회사원입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "수빈",
                "korean": "안녕하세요? 박수빈입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "화",
                "korean": "저는 화입니다. 반갑습니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "수빈",
                "korean": "화 씨는 회사원입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "화",
                "korean": "아니요, 의사입니다. 박수빈 씨는 선생님입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "수빈",
                "korean": "네, 한국어 선생님입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-01-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-01-03-01",
          "order": 1,
          "revision": 3,
          "instruction": "Nghe và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 41,
              "end": 41
            },
            "answerPages": {
              "start": 346,
              "end": 346
            }
          },
          "audio": {
            "disc": 1,
            "number": 9
          },
          "blocks": [
            {
              "id": "LE-01-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "수빈",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R01"
                    },
                    {
                      "type": "text",
                      "text": "? 박수빈입니다."
                    }
                  ]
                },
                {
                  "speaker": "화",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R02"
                    },
                    {
                      "type": "text",
                      "text": " 화입니다. 반갑습니다."
                    }
                  ]
                },
                {
                  "speaker": "수빈",
                  "parts": [
                    {
                      "type": "text",
                      "text": "화 씨는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R03"
                    },
                    {
                      "type": "text",
                      "text": "입니까?"
                    }
                  ]
                },
                {
                  "speaker": "화",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": ", 의사입니다. 박수빈 씨는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": "입니까?"
                    }
                  ]
                },
                {
                  "speaker": "수빈",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": ", 한국어 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R07"
                    },
                    {
                      "type": "text",
                      "text": "입니다."
                    }
                  ]
                }
              ],
              "translation": "Su-bin: ____? Tôi là Park Su-bin.\nHoa: ____ là Hoa. Rất vui được gặp bạn.\nSu-bin: Hoa có phải là ____ không?\nHoa: ____, tôi là bác sĩ. Park Su-bin có phải là ____ không?\nSu-bin: ____, tôi là ____ tiếng Hàn."
            },
            {
              "id": "LE-01-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "지훈",
                  "parts": [
                    {
                      "type": "text",
                      "text": "히엔 씨, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": " 박준영 씨입니다."
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "박준영 씨, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R09"
                    },
                    {
                      "type": "text",
                      "text": " 히엔 씨입니다."
                    }
                  ]
                },
                {
                  "speaker": "준영",
                  "parts": [
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R10"
                    },
                    {
                      "type": "text",
                      "text": "? 박준영입니다."
                    }
                  ]
                },
                {
                  "speaker": "히엔",
                  "parts": [
                    {
                      "type": "text",
                      "text": "안녕하세요? "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R11"
                    },
                    {
                      "type": "text",
                      "text": " 히엔입니다."
                    }
                  ]
                },
                {
                  "speaker": "준영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "히엔 씨는 학생"
                    },
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R12"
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
                      "type": "text",
                      "text": "네, 학생"
                    },
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R13"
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
                      "text": "박준영 씨는 회사원"
                    },
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R14"
                    },
                    {
                      "type": "text",
                      "text": "?"
                    }
                  ]
                },
                {
                  "speaker": "준영",
                  "parts": [
                    {
                      "type": "text",
                      "text": "아니요, 학생"
                    },
                    {
                      "type": "response",
                      "responseId": "LE-01-03-01-R15"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "Ji-hun: Hiền, ____ là Park Jun-young.\nPark Jun-young, ____ là Hiền.\nJun-young: ____? Tôi là Park Jun-young.\nHiền: Xin chào! ____ là Hiền.\nJun-young: Hiền là học sinh [____]?\nHiền: Vâng, học sinh [____].\nPark Jun-young là nhân viên công ty [____]?\nJun-young: Không, học sinh [____].\n(Các ô trong ngoặc vuông tương ứng với phần đuôi câu cần điền.)"
            }
          ],
          "responses": [
            {
              "id": "LE-01-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "안녕하세요",
                "evidence": {
                  "page": 347,
                  "original": "안녕하세요"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "저는",
                "evidence": {
                  "page": 347,
                  "original": "저는"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "회사원",
                "evidence": {
                  "page": 347,
                  "original": "회사원"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "아니요",
                "evidence": {
                  "page": 347,
                  "original": "아니요"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "선생님",
                "evidence": {
                  "page": 347,
                  "original": "선생님"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "네",
                "evidence": {
                  "page": 347,
                  "original": "네"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "선생님",
                "evidence": {
                  "page": 347,
                  "original": "선생님"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "이 사람은",
                "evidence": {
                  "page": 347,
                  "original": "이 사람은"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "이 사람은",
                "evidence": {
                  "page": 347,
                  "original": "이 사람은"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R10",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "안녕하십니까",
                "evidence": {
                  "page": 347,
                  "original": "안녕하십니까"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R11",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "제 이름은",
                "evidence": {
                  "page": 347,
                  "original": "제 이름은"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R12",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "입니까",
                "evidence": {
                  "page": 347,
                  "original": "입니까"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R13",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "입니다",
                "evidence": {
                  "page": 347,
                  "original": "입니다"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R14",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "입니까",
                "evidence": {
                  "page": 347,
                  "original": "입니까"
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-01-03-01-R15",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "입니다",
                "evidence": {
                  "page": 347,
                  "original": "입니다"
                },
                "explanation": null,
                "accepted": []
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 332,
              "end": 332
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "수빈",
                "korean": "안녕하세요? 박수빈입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "화",
                "korean": "저는 화입니다. 반갑습니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "수빈",
                "korean": "화 씨는 회사원입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "화",
                "korean": "아니요, 의사입니다. 박수빈 씨는 선생님입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "수빈",
                "korean": "네, 한국어 선생님입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "지훈",
                "korean": "히엔 씨, 이 사람은 박준영 씨입니다. 박준영 씨, 이 사람은 히엔 씨입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "준영",
                "korean": "안녕하십니까? 박준영입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "히엔",
                "korean": "안녕하세요? 제 이름은 히엔입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "준영",
                "korean": "히엔 씨는 학생입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "히엔",
                "korean": "네, 학생입니다. 박준영 씨는 회사원입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "준영",
                "korean": "아니요, 학생입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-01-03-02",
          "order": 2,
          "revision": 3,
          "instruction": "Nghe hội thoại giữa hai người và chọn câu trả lời phù hợp.",
          "source": {
            "exercisePages": {
              "start": 41,
              "end": 41
            },
            "answerPages": {
              "start": 346,
              "end": 346
            }
          },
          "audio": {
            "disc": 1,
            "number": 10
          },
          "blocks": [
            {
              "id": "LE-01-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "남 씨는 누구를 찾고 있습니까?"
                }
              ],
              "responseId": "LE-01-03-02-R01",
              "translation": "Nam đang tìm ai?"
            },
            {
              "id": "LE-01-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "남 씨의 직업은 무엇입니까?"
                }
              ],
              "responseId": "LE-01-03-02-R02",
              "translation": "Nghề nghiệp của Nam là gì?"
            }
          ],
          "responses": [
            {
              "id": "LE-01-03-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "박준영 씨"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "최정우 씨"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "이지훈 씨"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 347,
                  "original": "ⓐ"
                },
                "explanation": null
              }
            },
            {
              "id": "LE-01-03-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "의사"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "학생"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "회사원"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 347,
                  "original": "ⓑ"
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "verified",
            "sourcePages": {
              "start": 332,
              "end": 332
            },
            "segments": [
              {
                "id": "S01",
                "speaker": "남",
                "korean": "저, 한국 사람입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "준영",
                "korean": "네, 한국 사람입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "남",
                "korean": "박준영 씨입니까?",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "준영",
                "korean": "네, 박준영입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "남",
                "korean": "안녕하십니까? 제 이름은 남입니다. 베트남대학교 학생입니다.",
                "vietnamese": null,
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "준영",
                "korean": "아, 남 씨. 반갑습니다.",
                "vietnamese": null,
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
