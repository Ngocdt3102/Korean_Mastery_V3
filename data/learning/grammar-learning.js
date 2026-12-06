// Nạp sau 15 file grammar/lesson-XX.js (classic scripts).
const GRAMMAR_LEARNING_BY_LESSON = Object.freeze({
  1: GRAMMAR_LESSON_01,
  2: GRAMMAR_LESSON_02,
  3: GRAMMAR_LESSON_03,
  4: GRAMMAR_LESSON_04,
  5: GRAMMAR_LESSON_05,
  6: GRAMMAR_LESSON_06,
  7: GRAMMAR_LESSON_07,
  8: GRAMMAR_LESSON_08,
  9: GRAMMAR_LESSON_09,
  10: GRAMMAR_LESSON_10,
  11: GRAMMAR_LESSON_11,
  12: GRAMMAR_LESSON_12,
  13: GRAMMAR_LESSON_13,
  14: GRAMMAR_LESSON_14,
  15: GRAMMAR_LESSON_15,
});
const GRAMMAR_LEARNING_DATA = Object.values(GRAMMAR_LEARNING_BY_LESSON).flat();
const GRAMMAR_LEARNING_INDEX = new Map(
  GRAMMAR_LEARNING_DATA.map((item) => [item.id, item]),
);
if (GRAMMAR_LEARNING_INDEX.size !== GRAMMAR_LEARNING_DATA.length)
  throw new Error("Trùng ID kiến thức ngữ pháp");
const GRAMMAR_LEARNING = Object.freeze({
  all: GRAMMAR_LEARNING_DATA,
  getByLesson(lesson) {
    return GRAMMAR_LEARNING_BY_LESSON[Number(lesson)] || [];
  },
  getById(id) {
    return GRAMMAR_LEARNING_INDEX.get(id) || null;
  },
});
