/* Listening Schema V2 · draft */
const LISTENING_LESSON_12 = {
  "schemaVersion": "2.0.0",
  "collection": "SC1",
  "lessonId": 12,
  "status": "draft",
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
          "instruction": "Nghe và nối nội dung phù hợp.",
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
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "text",
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "L4",
                      "content": [
                        {
                          "type": "text",
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "L5",
                      "content": [
                        {
                          "type": "text",
                          "text": null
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
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "text",
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "text",
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "text",
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "e",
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
                  "text": null
                }
              ],
              "responseId": "LE-12-01-02-R01",
              "translation": null
            },
            {
              "id": "LE-12-01-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-12-01-02-R02",
              "translation": null
            },
            {
              "id": "LE-12-01-02-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-12-01-02-R03",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-12-01-02-R01",
              "kind": "text-input",
              "points": 1,
              "normalization": "phone",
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
              "id": "LE-12-01-02-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "phone",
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
              "id": "LE-12-01-02-R03",
              "kind": "text-input",
              "points": 1,
              "normalization": "phone",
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
          "id": "LE-12-01-03",
          "order": 3,
          "revision": 1,
          "instruction": "Nghe và nối nội dung phù hợp.",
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
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "L2",
                      "content": [
                        {
                          "type": "text",
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "L3",
                      "content": [
                        {
                          "type": "text",
                          "text": null
                        }
                      ]
                    },
                    {
                      "id": "L4",
                      "content": [
                        {
                          "type": "text",
                          "text": null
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
                          "alt": null
                        }
                      ]
                    },
                    {
                      "id": "b",
                      "content": [
                        {
                          "type": "image",
                          "file": "259-3-01-b.webp",
                          "alt": null
                        }
                      ]
                    },
                    {
                      "id": "c",
                      "content": [
                        {
                          "type": "image",
                          "file": "259-3-01-c.webp",
                          "alt": null
                        }
                      ]
                    },
                    {
                      "id": "d",
                      "content": [
                        {
                          "type": "image",
                          "file": "259-3-01-d.webp",
                          "alt": null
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
                  "text": null
                }
              ],
              "responseId": "LE-12-02-01-R01",
              "translation": null
            },
            {
              "id": "LE-12-02-01-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-12-02-01-R02",
              "translation": null
            },
            {
              "id": "LE-12-02-01-B03",
              "type": "question",
              "label": "3",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-12-02-01-R03",
              "translation": null
            }
          ],
          "responses": [
            {
              "id": "LE-12-02-01-R01",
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
              "id": "LE-12-02-01-R02",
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
              "id": "LE-12-02-01-R03",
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
                  "text": null
                }
              ],
              "responseId": "LE-12-02-02-R01",
              "translation": null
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
              "translation": null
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
              "id": "LE-12-02-02-R02",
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
              "id": "LE-12-02-02-R03",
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
                  "text": null
                }
              ],
              "responseId": "LE-12-02-03-R01",
              "translation": null
            },
            {
              "id": "LE-12-02-03-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-12-02-03-R02",
              "translation": null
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
                  "speaker": null,
                  "parts": [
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
                },
                {
                  "speaker": null,
                  "parts": [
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
                      "responseId": "LE-12-03-01-R01"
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
                      "responseId": "LE-12-03-01-R02"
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
                      "responseId": "LE-12-03-01-R03"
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
                      "responseId": "LE-12-03-01-R04"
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
              "id": "LE-12-03-01-B02",
              "type": "inline",
              "label": "2",
              "lines": [
                {
                  "speaker": null,
                  "parts": [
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
                      "responseId": "LE-12-03-01-R05"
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
                      "responseId": "LE-12-03-01-R06"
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
                      "responseId": "LE-12-03-01-R07"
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
                      "responseId": "LE-12-03-01-R08"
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
                      "responseId": "LE-12-03-01-R09"
                    },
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
              "id": "LE-12-03-01-R01",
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
              "id": "LE-12-03-01-R02",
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
              "id": "LE-12-03-01-R03",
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
              "id": "LE-12-03-01-R04",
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
              "id": "LE-12-03-01-R05",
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
              "id": "LE-12-03-01-R06",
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
              "id": "LE-12-03-01-R07",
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
              "id": "LE-12-03-01-R08",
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
              "id": "LE-12-03-01-R09",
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
                  "text": null
                }
              ],
              "responseId": "LE-12-03-02-R01",
              "translation": null
            },
            {
              "id": "LE-12-03-02-B02",
              "type": "question",
              "label": "2",
              "prompt": [
                {
                  "type": "text",
                  "text": null
                }
              ],
              "responseId": "LE-12-03-02-R02",
              "translation": null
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
              "id": "LE-12-03-02-R02",
              "kind": "text-input",
              "points": 1,
              "normalization": "phone",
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
        }
      ]
    }
  ]
};
