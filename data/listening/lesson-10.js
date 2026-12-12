/* Listening Schema V2 · ready */
const LISTENING_LESSON_10 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 10,
  "status": "ready",
  "title": {
    "korean": "가족",
    "vietnamese": "Gia đình"
  },
  "sections": [
    {
      "id": "LS-10-01",
      "order": 1,
      "title": {
        "korean": "알아봅시다",
        "vietnamese": "Làm quen"
      },
      "exercises": [
        {
          "id": "LE-10-01-01",
          "order": 1,
          "revision": 2,
          "instruction": "Nghe và nối tên người với nghề nghiệp của họ.",
          "source": {
            "exercisePages": {
              "start": 219,
              "end": 219
            },
            "answerPages": {
              "start": 357,
              "end": 358
            }
          },
          "audio": {
            "disc": 2,
            "number": 10
          },
          "blocks": [
            {
              "id": "LE-10-01-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-10-01-01-R01",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-10-01-01-R01",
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
                          "text": "민수 씨"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "상훈 씨"
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "text",
                          "text": "영희 씨"
                        }
                      ]
                    },
                    {
                      "id": "L4",
                      "content": [
                        {
                          "type": "text",
                          "text": "진수 씨"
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
                          "file": "219-1-01-a.webp",
                          "alt": "Người đàn ông mặc vest đứng cạnh bục"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "image",
                          "file": "219-1-01-b.webp",
                          "alt": "Người phụ nữ đeo kính đứng cạnh bảng"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "image",
                          "file": "219-1-01-c.webp",
                          "alt": "Người bán quần áo"
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "image",
                          "file": "219-1-01-d.webp",
                          "alt": "Người mặc đồng phục cảnh sát"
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
                  }
                ],
                "evidence": {
                  "page": 357,
                  "original": "(1) ⓓ (2) ⓐ (3) ⓑ (4) ⓒ"
                },
                "explanation": "Minsu là cảnh sát; Sanghun kinh doanh; Yeonghui dạy ở trường đại học; Jinsu bán quần áo ở chợ."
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
                "korean": "민수 씨는 경찰관입니다.",
                "vietnamese": "Minsu là cảnh sát.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "상훈 씨는 2년 전부터 사업을 합니다.",
                "vietnamese": "Sanghun kinh doanh từ hai năm trước.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "영희 씨는 대학에서 학생들을 가르칩니다.",
                "vietnamese": "Yeonghui dạy sinh viên ở trường đại học.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "진수 씨는 시장에서 옷을 팝니다.",
                "vietnamese": "Jinsu bán quần áo ở chợ.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-10-01-02",
          "order": 2,
          "revision": 2,
          "instruction": "Nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 219,
              "end": 219
            },
            "answerPages": {
              "start": 357,
              "end": 358
            }
          },
          "audio": {
            "disc": 2,
            "number": 11
          },
          "blocks": [
            {
              "id": "LE-10-01-02-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "언니는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-01-02-R01"
                    },
                    {
                      "type": "text",
                      "text": " 살입니다."
                    }
                  ]
                }
              ],
              "translation": "Chị gái ___ tuổi."
            },
            {
              "id": "LE-10-01-02-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "현우 씨는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-01-02-R02"
                    },
                    {
                      "type": "text",
                      "text": " 살입니다."
                    }
                  ]
                }
              ],
              "translation": "Hyeonu ___ tuổi."
            },
            {
              "id": "LE-10-01-02-B03",
              "type": "inline",
              "label": "3",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "민재 씨는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-01-02-R03"
                    },
                    {
                      "type": "text",
                      "text": " 살입니다."
                    }
                  ]
                }
              ],
              "translation": "Minjae ___ tuổi."
            },
            {
              "id": "LE-10-01-02-B04",
              "type": "inline",
              "label": "4",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "제 동생은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-01-02-R04"
                    },
                    {
                      "type": "text",
                      "text": " 살입니다."
                    }
                  ]
                }
              ],
              "translation": "Em của tôi ___ tuổi."
            },
            {
              "id": "LE-10-01-02-B05",
              "type": "inline",
              "label": "5",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "준영 씨는 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-01-02-R05"
                    },
                    {
                      "type": "text",
                      "text": " 살입니다."
                    }
                  ]
                }
              ],
              "translation": "Junyeong ___ tuổi."
            }
          ],
          "responses": [
            {
              "id": "LE-10-01-02-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "28",
                "evidence": {
                  "page": 357,
                  "original": "(1) 28"
                },
                "explanation": "Chị gái 28 tuổi; số thuần Hàn trước 살 là 스물여덟.",
                "accepted": [
                  "스물여덟",
                  "스물 여덟"
                ]
              }
            },
            {
              "id": "LE-10-01-02-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "26",
                "evidence": {
                  "page": 357,
                  "original": "(2) 26"
                },
                "explanation": "Hyeonu 26 tuổi; số thuần Hàn trước 살 là 스물여섯.",
                "accepted": [
                  "스물여섯",
                  "스물 여섯"
                ]
              }
            },
            {
              "id": "LE-10-01-02-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "34",
                "evidence": {
                  "page": 357,
                  "original": "(3) 34"
                },
                "explanation": "Minjae 34 tuổi; số thuần Hàn trước 살 là 서른네.",
                "accepted": [
                  "서른네",
                  "서른 네"
                ]
              }
            },
            {
              "id": "LE-10-01-02-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "19",
                "evidence": {
                  "page": 357,
                  "original": "(4) 19"
                },
                "explanation": "Em của tôi 19 tuổi; số thuần Hàn trước 살 là 열아홉.",
                "accepted": [
                  "열아홉",
                  "열 아홉"
                ]
              }
            },
            {
              "id": "LE-10-01-02-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "20",
                "evidence": {
                  "page": 357,
                  "original": "(5) 20"
                },
                "explanation": "Junyeong 20 tuổi; số thuần Hàn trước 살 là 스무.",
                "accepted": [
                  "스무"
                ]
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
                "korean": "언니는 스물여덟 살입니다.",
                "vietnamese": "Chị gái 28 tuổi.",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": null,
                "korean": "현우 씨는 스물여섯 살입니다.",
                "vietnamese": "Hyeonu 26 tuổi.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": null,
                "korean": "민재 씨는 서른네 살입니다.",
                "vietnamese": "Minjae 34 tuổi.",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": null,
                "korean": "제 동생은 열아홉 살입니다.",
                "vietnamese": "Em của tôi 19 tuổi.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": null,
                "korean": "준영 씨는 스무 살입니다.",
                "vietnamese": "Junyeong 20 tuổi.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-10-01-03",
          "order": 3,
          "revision": 2,
          "instruction": "Hãy nghe hội thoại, nếu đúng nội dung thì đánh dấu ○; nếu sai nội dung đánh dấu ×.",
          "source": {
            "exercisePages": {
              "start": 219,
              "end": 219
            },
            "answerPages": {
              "start": 357,
              "end": 358
            }
          },
          "audio": {
            "disc": 2,
            "number": 12
          },
          "blocks": [
            {
              "id": "LE-10-01-03-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "뜨엉 씨는 여동생이 한 명 있습니다."
                }
              ],
              "responseId": "LE-10-01-03-R01",
              "translation": "Tường có một em gái."
            },
            {
              "id": "LE-10-01-03-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "가족이 모두 세 명입니다."
                }
              ],
              "responseId": "LE-10-01-03-R02",
              "translation": "Gia đình có tất cả ba người."
            },
            {
              "id": "LE-10-01-03-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "퐁 씨는 누나가 있습니다."
                }
              ],
              "responseId": "LE-10-01-03-R03",
              "translation": "Phong có chị gái."
            }
          ],
          "responses": [
            {
              "id": "LE-10-01-03-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": true,
                "evidence": {
                  "page": 357,
                  "original": "(1) ○"
                },
                "explanation": "Người trả lời nói có một em gái."
              }
            },
            {
              "id": "LE-10-01-03-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 357,
                  "original": "(2) ×"
                },
                "explanation": "Gia đình gồm bố mẹ, em gái và bản thân người nói: bốn người."
              }
            },
            {
              "id": "LE-10-01-03-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "verified",
                "correct": false,
                "evidence": {
                  "page": 357,
                  "original": "(3) ×"
                },
                "explanation": "Phong không có chị gái; có một anh trai."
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
                "speaker": "A",
                "korean": "뜨엉 씨, 동생 있어요?",
                "vietnamese": "Tường, bạn có em không?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "네, 여동생이 한 명 있어요.",
                "vietnamese": "Vâng, tôi có một em gái.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "가족이 모두 몇 명이에요?",
                "vietnamese": "Gia đình có tất cả mấy người?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "부모님하고 여동생하고 저예요.",
                "vietnamese": "Gồm bố mẹ, em gái và tôi.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "퐁 씨는 누나가 있어요?",
                "vietnamese": "Phong có chị gái không?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "아니요, 없어요.",
                "vietnamese": "Không, tôi không có.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "A",
                "korean": "형은요?",
                "vietnamese": "Còn anh trai thì sao?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "B",
                "korean": "형은 한 명 있어요.",
                "vietnamese": "Tôi có một anh trai.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-10-02",
      "order": 2,
      "title": {
        "korean": "들어 봅시다",
        "vietnamese": "Luyện nghe"
      },
      "exercises": [
        {
          "id": "LE-10-02-01",
          "order": 1,
          "revision": 2,
          "instruction": "Nghe và nối đúng với nghề nghiệp của từng người.",
          "source": {
            "exercisePages": {
              "start": 220,
              "end": 220
            },
            "answerPages": {
              "start": 357,
              "end": 358
            }
          },
          "audio": {
            "disc": 2,
            "number": 13
          },
          "blocks": [
            {
              "id": "LE-10-02-01-B01",
              "type": "question",
              "label": "1",
              "prompt": [],
              "responseId": "LE-10-02-01-R01",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-10-02-01-R01",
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
                          "text": "하옌 씨"
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": "언니"
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "text",
                          "text": "남동생"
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
                          "file": "220-1-01-a.webp",
                          "alt": "Người phụ nữ đứng trước tòa nhà"
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "image",
                          "file": "220-1-01-b.webp",
                          "alt": "Người đeo túi đứng cạnh các địa điểm tham quan"
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "image",
                          "file": "220-1-01-c.webp",
                          "alt": "Người phụ nữ ngồi trước bàn học"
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
                    "to": "b"
                  }
                ],
                "evidence": {
                  "page": 357,
                  "original": "(1) ⓒ (2) ⓐ (3) ⓑ"
                },
                "explanation": "Hayeon đang học; chị gái là công chức làm ở tòa thị chính; em trai là hướng dẫn viên du lịch."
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
                "speaker": "A",
                "korean": "하옌 씨, 요즘 학교 공부는 어때요?",
                "vietnamese": "Hayeon, dạo này việc học ở trường thế nào?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "아주 재미있어요.",
                "vietnamese": "Rất thú vị.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "열심히 하세요. 그래서 한국어 통역사가 되세요. 하옌 씨 언니도 대학생이에요?",
                "vietnamese": "Hãy cố gắng học nhé, rồi trở thành phiên dịch viên tiếng Hàn. Chị gái của Hayeon cũng là sinh viên à?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "아니요, 작년에 대학교를 졸업했어요. 공무원이에요. 올해부터 시청에서 일해요.",
                "vietnamese": "Không, chị ấy tốt nghiệp đại học năm ngoái. Chị ấy là công chức, làm ở tòa thị chính từ năm nay.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "아, 그래요? 하옌 씨의 남동생은요?",
                "vietnamese": "À, vậy sao? Còn em trai của Hayeon thì sao?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "제 남동생은 여행 안내원이에요.",
                "vietnamese": "Em trai tôi là hướng dẫn viên du lịch.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-10-02-02",
          "order": 2,
          "revision": 2,
          "instruction": "Nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 220,
              "end": 220
            },
            "answerPages": {
              "start": 357,
              "end": 358
            }
          },
          "audio": {
            "disc": 2,
            "number": 14
          },
          "blocks": [
            {
              "id": "LE-10-02-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "부모님께서는 어디에 계십니까?"
                }
              ],
              "responseId": "LE-10-02-02-R01",
              "translation": "Bố mẹ đang ở đâu?"
            },
            {
              "id": "LE-10-02-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": "어머니 연세는 어떻게 되십니까?"
                }
              ],
              "responseId": "LE-10-02-02-R02",
              "translation": "Mẹ bao nhiêu tuổi?"
            },
            {
              "id": "LE-10-02-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": "할아버지께서는 어디에 계십니까?"
                }
              ],
              "responseId": "LE-10-02-02-R03",
              "translation": "Ông đang ở đâu?"
            }
          ],
          "responses": [
            {
              "id": "LE-10-02-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "한국"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "베트남"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "말레이시아"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 357,
                  "original": "(1) ⓑ"
                },
                "explanation": "Cả hai sống ở Thành phố Hồ Chí Minh, Việt Nam."
              }
            },
            {
              "id": "LE-10-02-02-R02",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "48세"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "56세"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "58세"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "c",
                "evidence": {
                  "page": 357,
                  "original": "(2) ⓒ"
                },
                "explanation": "어머니는 쉰여덟이세요: mẹ 58 tuổi."
              }
            },
            {
              "id": "LE-10-02-02-R03",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "하노이에 계십니다."
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "호치민에 계십니다."
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "서울에 사십니다."
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "a",
                "evidence": {
                  "page": 357,
                  "original": "(3) ⓐ"
                },
                "explanation": "Ông đang ở Hà Nội."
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
                "speaker": "A",
                "korean": "부모님께서는 지금 어디에 계세요?",
                "vietnamese": "Bố mẹ bạn hiện đang ở đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "B",
                "korean": "두 분 모두 호치민에 사세요.",
                "vietnamese": "Cả hai đều sống ở Thành phố Hồ Chí Minh.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "A",
                "korean": "연세가 어떻게 되세요?",
                "vietnamese": "Hai bác bao nhiêu tuổi?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "B",
                "korean": "아버지는 예순하나세요. 그리고 어머니는 쉰여덟이세요.",
                "vietnamese": "Bố 61 tuổi. Còn mẹ 58 tuổi.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "A",
                "korean": "할아버지께서는 어디에 계세요?",
                "vietnamese": "Ông của bạn đang ở đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "B",
                "korean": "하노이에 계세요. 건강하세요.",
                "vietnamese": "Ông ở Hà Nội. Ông khỏe mạnh.",
                "start": null,
                "end": null
              }
            ]
          }
        }
      ]
    },
    {
      "id": "LS-10-03",
      "order": 3,
      "title": {
        "korean": "더 알아봅시다",
        "vietnamese": "Nâng cao"
      },
      "exercises": [
        {
          "id": "LE-10-03-01",
          "order": 1,
          "revision": 2,
          "instruction": "Nghe và điền vào chỗ trống.",
          "source": {
            "exercisePages": {
              "start": 221,
              "end": 221
            },
            "answerPages": {
              "start": 357,
              "end": 358
            }
          },
          "audio": {
            "disc": 2,
            "number": 15
          },
          "blocks": [
            {
              "id": "LE-10-03-01-B01",
              "type": "inline",
              "label": "1",
              "lines": [
                {
                  "speaker": "유나",
                  "parts": [
                    {
                      "type": "text",
                      "text": "부모님께서는 지금 어디에 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-01-R01"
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
                      "text": "두 분 모두 호치민에 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-01-R02"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                },
                {
                  "speaker": "유나",
                  "parts": [
                    {
                      "type": "text",
                      "text": "연세가 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-01-R03"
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
                      "text": "아버지는 예순하나세요. 그리고 어머니는 쉰여덟이세요."
                    }
                  ]
                },
                {
                  "speaker": "유나",
                  "parts": [
                    {
                      "type": "text",
                      "text": "할아버지께서는 어디에 계세요?"
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "하노이에 계세요. "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "유나: Bố mẹ bạn hiện ___ ở đâu?\n퐁: Cả hai đều ___ ở Thành phố Hồ Chí Minh.\n유나: Tuổi của hai bác ___?\n퐁: Bố 61 tuổi. Còn mẹ 58 tuổi.\n유나: Ông của bạn đang ở đâu?\n퐁: Ông ở Hà Nội. ___."
            },
            {
              "id": "LE-10-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": "유나",
                  "parts": [
                    {
                      "type": "text",
                      "text": "퐁 씨의 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": " 하노이에 계세요?"
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "네, 하노이에서 회사에 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                },
                {
                  "speaker": "유나",
                  "parts": [
                    {
                      "type": "text",
                      "text": "그래요? 어머니께서는 집에 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-01-R07"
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
                      "text": "네, "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                },
                {
                  "speaker": "유나",
                  "parts": [
                    {
                      "type": "text",
                      "text": "두 분은 한국말을 하세요?"
                    }
                  ]
                },
                {
                  "speaker": "퐁",
                  "parts": [
                    {
                      "type": "text",
                      "text": "아니요, 그렇지만 한국 드라마를 아주 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-01-R09"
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
                      "text": "한국 음식도 잘 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-01-R10"
                    },
                    {
                      "type": "text",
                      "text": "."
                    }
                  ]
                }
              ],
              "translation": "유나: ___ của Phong đang ở Hà Nội à?\n퐁: Vâng, ở Hà Nội, bố ___ ở công ty.\n유나: Vậy sao? Mẹ bạn ___ ở nhà à?\n퐁: Vâng, ___.\n유나: Hai bác có nói tiếng Hàn không?\n퐁: Không, nhưng hai bác rất ___ phim truyền hình Hàn Quốc. Hai bác cũng ___ món Hàn rất tốt."
            }
          ],
          "responses": [
            {
              "id": "LE-10-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "계세요",
                "evidence": {
                  "page": 358,
                  "original": "계세요"
                },
                "explanation": "Có, ở (kính ngữ của 있다).",
                "accepted": []
              }
            },
            {
              "id": "LE-10-03-01-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "사세요",
                "evidence": {
                  "page": 358,
                  "original": "사세요"
                },
                "explanation": "Sống (kính ngữ của 살다).",
                "accepted": []
              }
            },
            {
              "id": "LE-10-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "어떻게 되세요",
                "evidence": {
                  "page": 358,
                  "original": "어떻게 되세요"
                },
                "explanation": "Cách hỏi tuổi lịch sự, kính ngữ.",
                "accepted": []
              }
            },
            {
              "id": "LE-10-03-01-R04",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "건강하세요",
                "evidence": {
                  "page": 358,
                  "original": "건강하세요"
                },
                "explanation": "Khỏe mạnh (kính ngữ).",
                "accepted": []
              }
            },
            {
              "id": "LE-10-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "아버지께서는",
                "evidence": {
                  "page": 358,
                  "original": "아버지께서는"
                },
                "explanation": "Bố + tiểu từ chủ đề kính ngữ.",
                "accepted": []
              }
            },
            {
              "id": "LE-10-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "다니세요",
                "evidence": {
                  "page": 358,
                  "original": "다니세요"
                },
                "explanation": "Đi làm, đi lại thường xuyên (kính ngữ).",
                "accepted": []
              }
            },
            {
              "id": "LE-10-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "계세요",
                "evidence": {
                  "page": 358,
                  "original": "계세요"
                },
                "explanation": "Ở (kính ngữ).",
                "accepted": []
              }
            },
            {
              "id": "LE-10-03-01-R08",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "주부세요",
                "evidence": {
                  "page": 358,
                  "original": "주부세요"
                },
                "explanation": "Là nội trợ (kính ngữ).",
                "accepted": []
              }
            },
            {
              "id": "LE-10-03-01-R09",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "좋아하세요",
                "evidence": {
                  "page": 358,
                  "original": "좋아하세요"
                },
                "explanation": "Thích (kính ngữ).",
                "accepted": []
              }
            },
            {
              "id": "LE-10-03-01-R10",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "드세요",
                "evidence": {
                  "page": 358,
                  "original": "드세요"
                },
                "explanation": "Ăn (kính ngữ của 먹다).",
                "accepted": []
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
                "speaker": "유나",
                "korean": "부모님께서는 지금 어디에 계세요?",
                "vietnamese": "Bố mẹ bạn hiện đang ở đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "퐁",
                "korean": "두 분 모두 호치민에 사세요.",
                "vietnamese": "Cả hai đều sống ở Thành phố Hồ Chí Minh.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "유나",
                "korean": "연세가 어떻게 되세요?",
                "vietnamese": "Hai bác bao nhiêu tuổi?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "퐁",
                "korean": "아버지는 예순하나세요. 그리고 어머니는 쉰여덟이세요.",
                "vietnamese": "Bố 61 tuổi. Còn mẹ 58 tuổi.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "유나",
                "korean": "할아버지께서는 어디에 계세요?",
                "vietnamese": "Ông của bạn đang ở đâu?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "퐁",
                "korean": "하노이에 계세요. 건강하세요.",
                "vietnamese": "Ông ở Hà Nội. Ông khỏe mạnh.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "유나",
                "korean": "퐁 씨의 아버지께서는 하노이에 계세요?",
                "vietnamese": "Bố của Phong đang ở Hà Nội à?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "퐁",
                "korean": "네, 하노이에서 회사에 다니세요.",
                "vietnamese": "Vâng, bố đi làm ở công ty tại Hà Nội.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "유나",
                "korean": "그래요? 어머니께서는 집에 계세요?",
                "vietnamese": "Vậy sao? Mẹ bạn ở nhà à?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "퐁",
                "korean": "네, 주부세요.",
                "vietnamese": "Vâng, mẹ là nội trợ.",
                "start": null,
                "end": null
              },
              {
                "id": "S11",
                "speaker": "유나",
                "korean": "두 분은 한국말을 하세요?",
                "vietnamese": "Hai bác có nói tiếng Hàn không?",
                "start": null,
                "end": null
              },
              {
                "id": "S12",
                "speaker": "퐁",
                "korean": "아니요, 그렇지만 한국 드라마를 아주 좋아하세요. 한국 음식도 잘 드세요.",
                "vietnamese": "Không, nhưng hai bác rất thích phim truyền hình Hàn Quốc. Hai bác cũng ăn món Hàn rất tốt.",
                "start": null,
                "end": null
              }
            ]
          }
        },
        {
          "id": "LE-10-03-02",
          "order": 2,
          "revision": 2,
          "instruction": "Nghe hội thoại và trả lời câu hỏi.",
          "source": {
            "exercisePages": {
              "start": 221,
              "end": 221
            },
            "answerPages": {
              "start": 357,
              "end": 358
            }
          },
          "audio": {
            "disc": 2,
            "number": 16
          },
          "blocks": [
            {
              "id": "LE-10-03-02-B01",
              "type": "question",
              "label": "1",
              "prompt": [
                {
                  "type": "text",
                  "text": "루이엔 씨의 가족으로 맞는 것은 무엇입니까?"
                }
              ],
              "responseId": "LE-10-03-02-R01",
              "translation": "Phương án nào đúng về gia đình của 루이엔?"
            },
            {
              "id": "LE-10-03-02-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "루이엔 씨 언니의 직업은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-02-R02"
                    },
                    {
                      "type": "text",
                      "text": "입니다."
                    }
                  ]
                }
              ],
              "translation": "Nghề nghiệp của chị gái là ___."
            },
            {
              "id": "LE-10-03-02-B03",
              "type": "inline",
              "label": "3",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": "루이엔 씨의 동생은 "
                    },
                    {
                      "type": "response",
                      "responseId": "LE-10-03-02-R03"
                    },
                    {
                      "type": "text",
                      "text": " 살입니다."
                    }
                  ]
                }
              ],
              "translation": "Em của cô ấy ___ tuổi."
            }
          ],
          "responses": [
            {
              "id": "LE-10-03-02-R01",
              "kind": "single-choice",
              "points": 1,
              "options": [
                {
                  "id": "a",
                  "label": "A",
                  "content": [
                    {
                      "type": "text",
                      "text": "아버지, 어머니, 언니, 루이엔, 남동생"
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": "아버지, 어머니, 언니, 루이엔, 여동생"
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": "아버지, 어머니, 오빠, 루이엔, 여동생"
                    }
                  ]
                },
                {
                  "id": "d",
                  "label": "D",
                  "content": [
                    {
                      "type": "text",
                      "text": "아버지, 어머니, 오빠, 루이엔, 남동생"
                    }
                  ]
                }
              ],
              "answer": {
                "status": "verified",
                "correct": "b",
                "evidence": {
                  "page": 358,
                  "original": "(1) ⓑ"
                },
                "explanation": "Gia đình năm người, có chị gái và em gái."
              }
            },
            {
              "id": "LE-10-03-02-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "약사",
                "evidence": {
                  "page": 358,
                  "original": "(2) 약사"
                },
                "explanation": "Chị gái là dược sĩ.",
                "accepted": []
              }
            },
            {
              "id": "LE-10-03-02-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "verified",
                "correct": "17",
                "evidence": {
                  "page": 358,
                  "original": "(3) 17"
                },
                "explanation": "Em gái 17 tuổi (열일곱).",
                "accepted": [
                  "열일곱",
                  "열 일곱"
                ]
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
                "speaker": "남",
                "korean": "루이엔 씨 가족은 몇 명이에요?",
                "vietnamese": "Gia đình bạn có mấy người?",
                "start": null,
                "end": null
              },
              {
                "id": "S02",
                "speaker": "루이엔",
                "korean": "모두 다섯 명이에요.",
                "vietnamese": "Tất cả có năm người.",
                "start": null,
                "end": null
              },
              {
                "id": "S03",
                "speaker": "남",
                "korean": "언니, 동생이 있어요?",
                "vietnamese": "Bạn có chị gái và em không?",
                "start": null,
                "end": null
              },
              {
                "id": "S04",
                "speaker": "루이엔",
                "korean": "네, 언니 하나, 여동생 하나 있어요.",
                "vietnamese": "Vâng, tôi có một chị gái và một em gái.",
                "start": null,
                "end": null
              },
              {
                "id": "S05",
                "speaker": "남",
                "korean": "언니는 결혼했어요?",
                "vietnamese": "Chị gái đã kết hôn chưa?",
                "start": null,
                "end": null
              },
              {
                "id": "S06",
                "speaker": "루이엔",
                "korean": "아니요, 결혼 안 했어요. 지금 호치민에서 일해요.",
                "vietnamese": "Chưa, chị chưa kết hôn. Hiện chị làm việc ở Thành phố Hồ Chí Minh.",
                "start": null,
                "end": null
              },
              {
                "id": "S07",
                "speaker": "남",
                "korean": "언니는 무슨 일을 해요?",
                "vietnamese": "Chị gái làm nghề gì?",
                "start": null,
                "end": null
              },
              {
                "id": "S08",
                "speaker": "루이엔",
                "korean": "약사예요.",
                "vietnamese": "Chị là dược sĩ.",
                "start": null,
                "end": null
              },
              {
                "id": "S09",
                "speaker": "남",
                "korean": "그래요? 여동생은 몇 살이에요?",
                "vietnamese": "Vậy sao? Em gái bao nhiêu tuổi?",
                "start": null,
                "end": null
              },
              {
                "id": "S10",
                "speaker": "루이엔",
                "korean": "열일곱 살이에요. 고등학교에 다녀요.",
                "vietnamese": "Em 17 tuổi. Em học trung học phổ thông.",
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
