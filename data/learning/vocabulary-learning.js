const VOCABULARY_LEARNING_DATA = [
  ...(typeof VOCABULARY_LESSON_01 !== "undefined" ? VOCABULARY_LESSON_01 : []),
  ...(typeof VOCABULARY_LESSON_02 !== "undefined" ? VOCABULARY_LESSON_02 : []),
  ...(typeof VOCABULARY_LESSON_03 !== "undefined" ? VOCABULARY_LESSON_03 : []),
  ...(typeof VOCABULARY_LESSON_04 !== "undefined" ? VOCABULARY_LESSON_04 : []),
  ...(typeof VOCABULARY_LESSON_05 !== "undefined" ? VOCABULARY_LESSON_05 : []),
  ...(typeof VOCABULARY_LESSON_06 !== "undefined" ? VOCABULARY_LESSON_06 : []),
  ...(typeof VOCABULARY_LESSON_07 !== "undefined" ? VOCABULARY_LESSON_07 : []),
  ...(typeof VOCABULARY_LESSON_08 !== "undefined" ? VOCABULARY_LESSON_08 : []),
  ...(typeof VOCABULARY_LESSON_09 !== "undefined" ? VOCABULARY_LESSON_09 : []),
  ...(typeof VOCABULARY_LESSON_10 !== "undefined" ? VOCABULARY_LESSON_10 : []),
  ...(typeof VOCABULARY_LESSON_11 !== "undefined" ? VOCABULARY_LESSON_11 : []),
  ...(typeof VOCABULARY_LESSON_12 !== "undefined" ? VOCABULARY_LESSON_12 : []),
  ...(typeof VOCABULARY_LESSON_13 !== "undefined" ? VOCABULARY_LESSON_13 : []),
  ...(typeof VOCABULARY_LESSON_14 !== "undefined" ? VOCABULARY_LESSON_14 : []),
  ...(typeof VOCABULARY_LESSON_15 !== "undefined" ? VOCABULARY_LESSON_15 : [])
];
const VOCABULARY_LEARNING_INDEX = new Map(VOCABULARY_LEARNING_DATA.map(x => [x.id, x]));
if (VOCABULARY_LEARNING_INDEX.size !== VOCABULARY_LEARNING_DATA.length) throw new Error("Trùng ID từ vựng");
const VOCABULARY_LEARNING_BY_LESSON = Object.freeze(Object.fromEntries(Array.from({length:15},(_,i)=>[i+1,VOCABULARY_LEARNING_DATA.filter(x=>(x.lessons || [x.lesson]).includes(i+1))])));
const VOCABULARY_LEARNING = Object.freeze({all:VOCABULARY_LEARNING_DATA,getByLesson(n){return VOCABULARY_LEARNING_BY_LESSON[Number(n)] || [];},getById(id){return VOCABULARY_LEARNING_INDEX.get(id)||null;}});
