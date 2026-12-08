/* Listening Schema V2 · draft */
const LISTENING_LESSON_07 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 7,
  "status": "draft",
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
          "instruction": "Nghe và liên kết thông tin ở ba cột.",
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
              "translation": null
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
                          "alt": null
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "image",
                          "file": "159-1-02.webp",
                          "alt": null
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "image",
                          "file": "159-1-03.webp",
                          "alt": null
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
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "C3N2",
                      "content": [
                        {
                          "type": "text",
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "C3N3",
                      "content": [
                        {
                          "type": "text",
                          "text": null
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
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "unverified",
            "sourcePages": null,
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": null,
                "vietnamese": null,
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
          "instruction": "Nghe và chọn nội dung phù hợp.",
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
              "translation": null
            },
            {
              "id": "LE-07-01-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [],
              "responseId": "LE-07-01-02-R02",
              "translation": null
            },
            {
              "id": "LE-07-01-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [],
              "responseId": "LE-07-01-02-R03",
              "translation": null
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
                      "alt": null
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
                      "alt": null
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
                      "alt": null
                    }
                  ]
                }
              ],
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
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
                      "alt": null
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
                      "alt": null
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
                      "alt": null
                    }
                  ]
                }
              ],
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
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
                      "alt": null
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
                      "alt": null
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
                      "alt": null
                    }
                  ]
                }
              ],
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "unverified",
            "sourcePages": null,
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": null,
                "vietnamese": null,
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
          "instruction": "Nghe và chọn nội dung phù hợp.",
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
              "translation": null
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
                      "alt": null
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
                      "alt": null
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
                      "alt": null
                    }
                  ]
                }
              ],
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "unverified",
            "sourcePages": null,
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": null,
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
          "instruction": "Nghe và xác định đúng hoặc sai.",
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
                  "text": null
                }
              ],
              "responseId": "LE-07-02-01-R01",
              "translation": null
            },
            {
              "id": "LE-07-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-07-02-01-R02",
              "translation": null
            },
            {
              "id": "LE-07-02-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-07-02-01-R03",
              "translation": null
            },
            {
              "id": "LE-07-02-01-B04",
              "type": "question",
              "label": "4",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-07-02-01-R04",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-07-02-01-R01",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
              }
            },
            {
              "id": "LE-07-02-01-R02",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
              }
            },
            {
              "id": "LE-07-02-01-R03",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
              }
            },
            {
              "id": "LE-07-02-01-R04",
              "kind": "true-false",
              "points": 1,
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "unverified",
            "sourcePages": null,
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": null,
                "vietnamese": null,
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
          "instruction": "Nghe và trả lời các câu hỏi.",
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
                  "text": null
                }
              ],
              "responseId": "LE-07-02-02-R01",
              "translation": null
            },
            {
              "id": "LE-07-02-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-07-02-02-R02",
              "translation": null
            },
            {
              "id": "LE-07-02-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-07-02-02-R03",
              "translation": null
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
                      "text": null
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                }
              ],
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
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
                      "alt": null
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
                      "alt": null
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
                      "alt": null
                    }
                  ]
                }
              ],
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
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
                      "text": null
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                }
              ],
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "unverified",
            "sourcePages": null,
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": null,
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
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": null
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R01"
                    },
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": null
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R02"
                    },
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": null
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R03"
                    },
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": null
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R04"
                    },
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": null
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R05"
                    },
                    {
                      "type": "text",
                      "text": null
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R06"
                    },
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                }
              ],
              "translation": null
            },
            {
              "id": "LE-07-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": null
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R07"
                    },
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": null
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R08"
                    },
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": null
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R09"
                    },
                    {
                      "type": "text",
                      "text": null
                    },
                    {
                      "type": "response",
                      "responseId": "LE-07-03-01-R10"
                    },
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                },
                {
                  "speaker": null,
                  "parts": [
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                }
              ],
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-07-03-01-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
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
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-07-03-01-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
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
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-07-03-01-R05",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-07-03-01-R06",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null,
                "accepted": []
              }
            },
            {
              "id": "LE-07-03-01-R07",
              "kind": "text-input",
              "points": 1,
              "normalization": "text",
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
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
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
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
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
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
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null,
                "accepted": []
              }
            }
          ],
          "transcript": {
            "status": "unverified",
            "sourcePages": null,
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": null,
                "vietnamese": null,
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
          "instruction": "Nghe và trả lời các câu hỏi.",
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
                  "text": null
                }
              ],
              "responseId": "LE-07-03-02-R01",
              "translation": null
            },
            {
              "id": "LE-07-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-07-03-02-R02",
              "translation": null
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
                      "text": null
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                }
              ],
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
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
                      "text": null
                    }
                  ]
                },
                {
                  "id": "b",
                  "label": "B",
                  "content": [
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                },
                {
                  "id": "c",
                  "label": "C",
                  "content": [
                    {
                      "type": "text",
                      "text": null
                    }
                  ]
                }
              ],
              "answer": {
                "status": "unverified",
                "correct": null,
                "evidence": {
                  "page": null,
                  "original": null
                },
                "explanation": null
              }
            }
          ],
          "transcript": {
            "status": "unverified",
            "sourcePages": null,
            "segments": [
              {
                "id": "S01",
                "speaker": null,
                "korean": null,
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
