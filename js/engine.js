const questionsById = new Map(
  [
    ...VOCABULARY_DATA,
    ...TRANSLATION_DATA,
    ...NUMBERS_DATA,
    ...GRAMMAR_DATA,
    ...INLINE_QUESTIONS_DATA,
    ...READING_QUESTIONS_DATA,
  ].map((question) => [question.id, question]),
);

const DATA = {
  q: QUESTION_ORDER.map((id) => {
    const question = questionsById.get(id);
    if (!question) throw new Error(`Missing question ID ${id}`);
    return question;
  }),
  p: READING_PASSAGES_DATA,
  tables: INLINE_TABLES_DATA,
  meta: METADATA,
};

// Practice Workspace V1.0 — giữ API DATA, Q, state, norm, result, mastery.
const Q = DATA.q,
  P = DATA.p,
  $ = (id) => document.getElementById(id);
const KM_PROGRESS_KEY = "korean-v3-progress";
const norm = KMExam.norm;
let state = KMExam.cleanState({});
let kmLastStored = null,
  kmConflict = false;
try {
  kmLastStored = localStorage.getItem(KM_PROGRESS_KEY);
  state = KMExam.cleanState(JSON.parse(kmLastStored));
} catch (e) {}
const kmModel = KMExam.createModel(DATA);
function el(tag, txt, cls) {
  const e = document.createElement(tag);
  if (txt != null) e.textContent = txt;
  if (cls) e.className = cls;
  return e;
}
function result(q) {
  return KMExam.globalResult(state, q);
}
function kmWarnStorage(msg) {
  let el = document.getElementById("pw-storage-warning");
  if (!el) {
    el = document.createElement("div");
    el.id = "pw-storage-warning";
    el.className = "pw-storage-warning";
    el.setAttribute("role", "alert");
    document.body.prepend(el);
  }
  el.textContent = msg;
}
function save() {
  try {
    if (kmConflict || localStorage.getItem(KM_PROGRESS_KEY) !== kmLastStored)
      throw Error(
        "Tiến độ đã thay đổi ở tab khác. Hãy tải lại trang trước khi tiếp tục.",
      );
    const v = JSON.stringify(state);
    localStorage.setItem(KM_PROGRESS_KEY, v);
    kmLastStored = v;
  } catch (e) {
    kmWarnStorage(
      "Không lưu được thay đổi mới. Hãy xuất tiến độ làm bản dự phòng, sau đó tải lại trang. " +
        (e.message || ""),
    );
    if (!kmConflict) {
      alert(e.message || "Không thể lưu tiến độ. Hãy xuất bản sao.");
    }
    kmConflict = true;
  }
}
window.addEventListener("storage", (e) => {
  if (e.key === KM_PROGRESS_KEY || e.key === null) {
    if (localStorage.getItem(KM_PROGRESS_KEY) !== kmLastStored) {
      kmConflict = true;
      kmWarnStorage(
        "Tiến độ đã thay đổi ở cửa sổ khác. Các thay đổi tiếp theo ở đây không được lưu; hãy tải lại trang.",
      );
      alert(
        "Tiến độ đã thay đổi ở cửa sổ khác. Tải lại trang để tránh ghi đè.",
      );
    }
  }
});
function stats() {
  let a = 0,
    g = 0,
    b = 0,
    r = 0;
  for (const q of Q) {
    if (norm(state.a[q.id])) a++;
    if (state.g[q.id]) {
      const v = result(q);
      if (v === "good") g++;
      else if (v === "bad") b++;
      else if (v === "review") r++;
    }
  }
  $("progress").style.width = (100 * a) / Q.length + "%";
  $("status").textContent =
    `Đã làm ${a}/${Q.length} · Đúng đã xác nhận ${g} · Sai ${b} · Cần đối chiếu ${r}`;
}
const kmWorkspace = KMPracticeUI(DATA, kmModel, {
  get: () => state,
  save,
  stats,
});
function render() {
  kmWorkspace.refresh();
}
$("reset").onclick = () => {
  if (
    confirm(
      "Xóa toàn bộ tiến độ luyện tập và đề đang lưu? Không ảnh hưởng các phân hệ khác.",
    )
  ) {
    state = KMExam.cleanState({});
    save();
    stats();
    render();
  }
};
$("backup").onclick = () => {
  const a = el("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ version: 3, state })], {
      type: "application/json",
    }),
  );
  a.download = "korean-v3-progress.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$("restore").onclick = () => $("importfile").click();
$("importfile").onchange = async () => {
  try {
    const f = $("importfile").files[0];
    if (!f) return;
    const x = JSON.parse(await f.text());
    if (![2, 3].includes(x.version) || !x.state || !x.state.a || !x.state.g)
      throw Error("File sao lưu không hợp lệ");
    if (confirm("Thay thế tiến độ luyện tập và đề đang lưu bằng bản sao?")) {
      state = KMExam.cleanState(x.state);
      save();
      stats();
      render();
    }
  } catch (e) {
    alert(e.message || "File sao lưu không hợp lệ");
  } finally {
    $("importfile").value = "";
  }
};
function mastery() {
  let map = new Map();
  for (let q of Q) {
    if (q.sec !== "v" || !q.word) continue;
    let key = q.word + " | " + q.meaning;
    let r = map.get(key) || {
      k: q.word,
      v: q.meaning,
      n: 0,
      done: 0,
      good: 0,
    };
    r.n++;
    if (norm(state.a[q.id])) r.done++;
    if (state.g[q.id] && result(q) === "good") r.good++;
    map.set(key, r);
  }
  let term = $("wordsearch").value.toLowerCase();
  let rows = [...map.values()].filter((x) =>
    (x.k + " " + x.v).toLowerCase().includes(term),
  );
  let t = el("table"),
    head = el("tr");
  for (let x of ["Từ", "Nghĩa", "Đã làm", "Đúng / tổng"])
    head.append(el("th", x));
  t.append(head);
  for (let x of rows) {
    let tr = el("tr");
    for (let a of [
      x.k,
      x.v,
      x.done + "/" + x.n,
      x.good + "/" + x.n + " (" + Math.round((x.good / x.n) * 100) + "%)",
    ])
      tr.append(el("td", a));
    t.append(tr);
  }
  $("mastery").replaceChildren(t);
}
$("showmastery").onclick = mastery;
$("wordsearch").oninput = mastery;
mastery();

stats();
