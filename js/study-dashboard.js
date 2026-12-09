/* Offline dashboard: reads the existing practice store without changing the engine. */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const mk = (tag, text, cls) => {
    const e = document.createElement(tag);
    if (text != null) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };
  const add = (p, tag, text, cls) => {
    const e = mk(tag, text, cls);
    p.append(e);
    return e;
  };
  const link = (p, t, h, cls = "launch") => {
    const e = add(p, "a", t, cls);
    e.href = h;
    return e;
  };
  const btn = (p, t, fn) => {
    const e = add(p, "button", t);
    e.type = "button";
    e.onclick = fn;
    return e;
  };
  const secNames = {
    v: "Từ vựng",
    t: "Dịch câu",
    n: "Số đếm",
    g: "Ngữ pháp",
    i: "Edit Inline",
    r: "Đọc hiểu",
  };
  const Q = typeof DATA !== "undefined" && Array.isArray(DATA.q) ? DATA.q : [];
  const knowledge = {
    vocab:
      typeof VOCABULARY_LEARNING !== "undefined" ? VOCABULARY_LEARNING.all : [],
    grammar:
      typeof GRAMMAR_LEARNING !== "undefined" ? GRAMMAR_LEARNING.all : [],
  };
  const all = Object.entries(knowledge).flatMap(([kind, items]) =>
    items.map((item) => ({ kind, item, key: kind + ":" + item.id })),
  );
  const knownKeys = new Set(all.map((x) => x.key));
  const STORE = "korean-v3-knowledge-progress-v1";
  const practiceKey = "korean-v3-progress";
  const fmt = (n) => Number(n).toLocaleString("vi-VN");
  const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0);
  const norm = (s) =>
    String(s ?? "")
      .normalize("NFC")
      .replace(/[\s.,!?。？！\-]/g, "")
      .toLowerCase();
  const searchNorm = (s) =>
    String(s ?? "")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/đ/gi, "d")
      .toLowerCase()
      .normalize("NFC");
  const days = (ts) => new Date(ts).toLocaleDateString("vi-VN");
  const validTime = (t) =>
    Number.isFinite(t) && t > 0 && t <= Date.now() + 60000;
  let storeProblem = false;
  function read(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null");
      return v && typeof v === "object" && !Array.isArray(v) ? v : fallback;
    } catch {
      storeProblem = true;
      return fallback;
    }
  }
  function cleanKnowledge(x) {
    const out = {};
    if (!x || typeof x !== "object" || Array.isArray(x)) return out;
    for (const [k, v] of Object.entries(x)) {
      if (!knownKeys.has(k) || !v || typeof v !== "object") continue;
      out[k] = {
        viewed: validTime(v.viewed) ? v.viewed : 0,
        learned: v.learned === true,
        saved: v.saved === true,
      };
    }
    return out;
  }
  let kstate = cleanKnowledge(read(STORE, {}));
  function persist() {
    try {
      localStorage.setItem(STORE, JSON.stringify(kstate));
      return true;
    } catch {
      storeProblem = true;
      return false;
    }
  }
  function entry(key) {
    return kstate[key] || { viewed: 0, learned: false, saved: false };
  }
  function update(key, patch) {
    kstate[key] = { ...entry(key), ...patch };
    return persist();
  }
  function name(item) {
    return item.word || item.formula || item.title || item.id;
  }
  function meaning(item) {
    return Array.isArray(item.meaning)
      ? item.meaning.join("; ")
      : item.meaning || item.title || "";
  }
  function inLesson(item, l) {
    return (
      !l ||
      (Array.isArray(item.lessons) && item.lessons.length
        ? item.lessons
        : [item.lesson]
      )
        .map(Number)
        .includes(l)
    );
  }
  window.KMStudyProgress = {
    markViewed(kind, item) {
      const key = kind + ":" + item.id;

      if (knownKeys.has(key)) {
        update(key, {
          viewed: Date.now(),
        });
      }
    },

    attach(parent, kind, item) {
      const key = kind + ":" + item.id;
      if (!knownKeys.has(key)) return;
      update(key, { viewed: Date.now() });
      const box = add(parent, "div", null, "knowledge-actions");
      const learned = btn(box, "", () => {
        update(key, { learned: !entry(key).learned });
        paint();
      });
      const saved = btn(box, "", () => {
        update(key, { saved: !entry(key).saved });
        paint();
      });
      const note = add(box, "span", "", "muted");
      function paint() {
        const x = entry(key);
        learned.textContent = x.learned ? "✓ Đã học" : "Đánh dấu đã học";
        learned.setAttribute("aria-pressed", String(x.learned));
        saved.textContent = x.saved ? "★ Đã lưu" : "☆ Lưu để ôn";
        saved.setAttribute("aria-pressed", String(x.saved));
        note.textContent = storeProblem
          ? "Không lưu được hoặc không đọc được bộ nhớ trình duyệt."
          : "Đã học là tự đánh dấu, không phải kết quả kiểm tra.";
      }
      paint();
    },
  };
  function snapshot() {
    const s = read(practiceKey, {});
    return Q.map((q) => {
      const id = q.id,
        a = s.a?.[id],
        answered = !!norm(a);
      let status = "blank";
      if (answered) {
        if (!s.g?.[id]) status = "pending";
        else if (
          s.g[id] === "manual" ||
          (Array.isArray(q.ans) && q.ans.some((x) => norm(x) === norm(a)))
        )
          status = "good";
        else
          status =
            ["t", "g"].includes(q.sec) && !q.opts && !q.strict
              ? "review"
              : "bad";
      }
      const h = s.h?.[id] || {};
      return {
        q,
        a,
        status,
        marked: !!s.m?.[id],
        tries: Math.max(0, Number(h.tries) || 0),
        correct: Math.max(0, Number(h.correct) || 0),
        last: validTime(h.last) ? h.last : 0,
      };
    });
  }
  function counts(rows) {
    const c = {
      total: rows.length,
      blank: 0,
      pending: 0,
      good: 0,
      bad: 0,
      review: 0,
      marked: 0,
      tries: 0,
      correct: 0,
    };
    for (const r of rows) {
      c[r.status]++;
      c.marked += Number(r.marked);
      c.tries += r.tries;
      c.correct += r.correct;
    }
    c.answered = c.total - c.blank;
    c.graded = c.good + c.bad + c.review;
    return c;
  }
  function panel(p, title) {
    const b = add(p, "section", null, "desk-panel");
    add(b, "h2", title);
    return b;
  }
  function metrics(p, items) {
    const g = add(p, "div", null, "desk-metrics");
    for (const [t, v, sub] of items) {
      const b = add(g, "div", null, "desk-metric");
      add(b, "span", t);
      add(b, "strong", v);
      if (sub) add(b, "small", sub);
    }
    return g;
  }
  function meter(p, n, d) {
    const x = add(p, "div", null, "desk-meter");
    x.setAttribute("role", "progressbar");
    x.setAttribute("aria-label", "Tỷ lệ");
    x.setAttribute("aria-valuemin", "0");
    x.setAttribute("aria-valuemax", "100");
    x.setAttribute("aria-valuenow", pct(n, d));
    add(x, "span").style.width = pct(n, d) + "%";
  }
  function table(p, heads, rows) {
    const wrap = add(p, "div", null, "desk-table-wrap");
    wrap.tabIndex = 0;
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-label", "Bảng thống kê, có thể cuộn ngang");
    const t = add(wrap, "table", null, "desk-table");
    const tr = add(add(t, "thead"), "tr");
    heads.forEach((h) => {
      const th = add(tr, "th", h);
      th.scope = "col";
    });
    const body = add(t, "tbody");
    for (const row of rows) {
      const tr = add(body, "tr");
      for (const cell of row) {
        const td = add(tr, "td");
        if (cell instanceof Node) td.append(cell);
        else td.textContent = cell;
      }
    }
    return t;
  }
  function rowsByType(p, rows) {
    for (const [key, title] of Object.entries(secNames)) {
      const c = counts(rows.filter((x) => x.q.sec === key));
      const line = add(p, "div", null, "desk-type");
      const top = add(line, "div", null, "desk-line");
      add(top, "strong", title);
      add(
        top,
        "span",
        `${fmt(c.answered)} / ${fmt(c.total)} · ${pct(c.answered, c.total)}%`,
      );
      meter(line, c.answered, c.total);
      add(
        line,
        "small",
        `Đúng ${fmt(c.good)} · Sai ${fmt(c.bad)} · Đối chiếu ${fmt(c.review)} · Chưa chấm ${fmt(c.pending)}`,
        "muted",
      );
    }
  }
  function recentKnowledge(p, items) {
    const recent = items
      .filter((x) => entry(x.key).viewed)
      .sort((a, b) => entry(b.key).viewed - entry(a.key).viewed)
      .slice(0, 5);
    if (!recent.length)
      add(
        p,
        "p",
        "Chưa có mục đã mở kể từ khi cài bản giao diện này.",
        "muted",
      );
    for (const x of recent) {
      const r = add(p, "div", null, "desk-line desk-recent");
      link(
        r,
        name(x.item),
        "#" + x.kind + "/" + encodeURIComponent(x.item.id),
        "knowledge-ref",
      );
      add(r, "small", days(entry(x.key).viewed), "muted");
    }
  }
  function warning(p) {
    if (storeProblem)
      add(
        p,
        "p",
        "Không đọc hoặc lưu được một phần bộ nhớ trình duyệt. Số liệu có thể không đầy đủ. Hãy kiểm tra quyền lưu trữ.",
        "knowledge-warning",
      );
  }
  function home() {
    const p = $("desk-home");
    if (!p) return;
    p.replaceChildren();
    $("desk-date").textContent = new Date().toLocaleDateString("vi-VN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const rows = snapshot(),
      c = counts(rows);
    warning(p);
    /* KM_HOME_VISUAL_2 */
    if (window.KMHomeVisual) {
      try {
        if (window.KMHomeVisual.render(p, { rows, all, entry, counts, secNames, inLesson, refresh: home })) return;
      } catch (error) {
        console.warn("Visual home fallback:", error);
        p.querySelector("#km-home-visual")?.remove();
      }
    }

    const v = all.filter((x) => x.kind === "vocab"),
      g = all.filter((x) => x.kind === "grammar");
    metrics(p, [
      [
        "Từ vựng",
        fmt(v.length),
        `${fmt(v.filter((x) => entry(x.key).learned).length)} đã học`,
      ],
      [
        "Ngữ pháp",
        fmt(g.length),
        `${fmt(g.filter((x) => entry(x.key).learned).length)} đã học`,
      ],
      ["Câu / ô luyện tập", fmt(c.total), `${fmt(c.answered)} đã làm`],
      [
        "Độ bao phủ",
        pct(c.answered, c.total) + "%",
        `${fmt(c.blank)} chưa làm`,
      ],
      [
        "Tỷ lệ đúng đã kết luận",
        c.good + c.bad ? pct(c.good, c.good + c.bad) + "%" : "—",
        `${fmt(c.good)} đúng / ${fmt(c.good + c.bad)} đúng hoặc sai`,
      ],
      [
        "Cần xử lý",
        fmt(c.bad + c.review + c.pending),
        `${fmt(c.bad)} sai · ${fmt(c.review)} đối chiếu · ${fmt(c.pending)} chưa chấm`,
      ],
    ]);
    const grid = add(p, "div", null, "desk-grid");
    const a = panel(grid, "Tiến độ luyện tập theo kỹ năng");
    rowsByType(a, rows);
    const b = panel(grid, "Tiếp tục học");
    recentKnowledge(b, all);
    const acts = add(b, "div", null, "desk-actions");
    link(acts, "Từ vựng", "#vocab");
    link(acts, "Ngữ pháp", "#grammar");
    link(acts, "Xem tiến độ", "#progress-view");
    const d = panel(b, "Ưu tiên tiếp theo");
    const weakest = Object.entries(secNames)
      .map(([key, t]) => ({
        t,
        c: counts(rows.filter((x) => x.q.sec === key)),
      }))
      .filter((x) => x.c.bad + x.c.review > 0)
      .sort((a, b) => b.c.bad + b.c.review - (a.c.bad + a.c.review))[0];
    add(
      d,
      "p",
      weakest
        ? `${weakest.t}: ${fmt(weakest.c.bad + weakest.c.review)} câu sai hoặc cần tự đối chiếu.`
        : "Chưa có câu sai hoặc cần đối chiếu trong dữ liệu hiện tại.",
    );
    link(d, "Mở khu luyện tập", "#practice");
  }
  /* KM_SECTION_NAVIGATION_1 */
  let kmKnowledgeKind = "";
  let lesson = 0,
    sec = "",
    queue = "bad",
    query = "",
    qpage = 0,
    kfilter = "saved",
    kquery = "",
    kpage = 0;
  function select(p, label, options, value, fn) {
    const l = add(p, "label", label);
    const s = add(l, "select");
    for (const [v, t] of options) {
      const o = add(s, "option", t);
      o.value = v;
    }
    s.value = value;
    s.onchange = () => fn(s.value);
    return s;
  }
  function progress() {
    const p = $("desk-progress");
    if (!p) return;
    p.replaceChildren();
    const raw = snapshot();
    warning(p);
    const practiceRoot = add(p, "section");
    practiceRoot.id = "practice-progress";
    add(practiceRoot, "h2", "Tiến độ ôn tập – bài tập");
    const filters = add(practiceRoot, "div", null, "desk-filters");
    const names =
      typeof DATA !== "undefined" ? DATA.meta?.lessonNames || [] : [];
    select(
      filters,
      "Bài học",
      [
        ["0", "Tất cả bài"],
        ...Array.from({ length: 15 }, (_, i) => [
          String(i + 1),
          `Bài ${i + 1} · ${names[i] || ""}`,
        ]),
        ["-1", "Chưa phân bài"],
      ],
      String(lesson),
      (v) => {
        lesson = Number(v);
        qpage = kpage = 0;
        progress();
      },
    );
    select(
      filters,
      "Dạng luyện tập",
      [["", "Tất cả dạng"], ...Object.entries(secNames)],
      sec,
      (v) => {
        sec = v;
        qpage = 0;
        progress();
      },
    );
    const r = raw.filter(
      (x) =>
        (!lesson ||
          (lesson === -1
            ? !(Number(x.q.lesson) >= 1 && Number(x.q.lesson) <= 15)
            : Number(x.q.lesson) === lesson)) &&
        (!sec || x.q.sec === sec),
    );
    const c = counts(r);
    metrics(practiceRoot, [
      [
        "Đã làm",
        `${fmt(c.answered)}/${fmt(c.total)}`,
        pct(c.answered, c.total) + "%",
      ],
      ["Đúng", fmt(c.good), "Đã chấm / xác nhận"],
      ["Sai", fmt(c.bad), "Cần ôn lại"],
      ["Cần đối chiếu", fmt(c.review), "Chưa kết luận"],
      ["Chưa chấm", fmt(c.pending), "Đã nhập đáp án"],
      ["Chưa làm", fmt(c.blank), "Câu / ô chưa có đáp án"],
      [
        "Tỷ lệ đúng",
        c.good + c.bad ? pct(c.good, c.good + c.bad) + "%" : "—",
        "Không tính câu cần đối chiếu",
      ],
      ["Đánh dấu", fmt(c.marked), "Câu đã gắn cờ"],
    ]);
    const grid = add(practiceRoot, "div", null, "desk-grid");
    rowsByType(panel(grid, "Phân tích theo dạng"), r);
    const h = panel(grid, "Lịch sử được ghi nhận");
    metrics(h, [
      ["Lần chấm ghi nhận", fmt(c.tries), "Theo bộ đếm của engine"],
      ["Lần đúng ghi nhận", fmt(c.correct), "Có thể gồm tự xác nhận"],
    ]);
    const latest = r.filter((x) => x.last).sort((a, b) => b.last - a.last);
    add(
      h,
      "p",
      latest.length
        ? "Lần chấm gần nhất: " +
            new Date(latest[0].last).toLocaleString("vi-VN")
        : "Chưa có thời điểm chấm được lưu.",
      "muted",
    );
    const dm = new Map();
    for (const x of latest) {
      const k = days(x.last);
      dm.set(k, (dm.get(k) || 0) + 1);
    }
    for (const [d, n] of [...dm].slice(0, 7)) {
      const line = add(h, "div", null, "desk-line desk-recent");
      add(line, "span", d);
      add(line, "strong", fmt(n) + " câu");
    }
    add(
      h,
      "small",
      "Các ngày thể hiện lần chấm cuối của từng câu, không phải nhật ký đầy đủ các lượt học.",
      "muted",
    );
    const lessonP = panel(practiceRoot, "Chi tiết theo bài học");
    const lessonRows = Array.from({ length: 15 }, (_, i) => i + 1)
      .concat(
        raw.some((x) => !(Number(x.q.lesson) >= 1 && Number(x.q.lesson) <= 15))
          ? [-1]
          : [],
      )
      .filter((l) => !lesson || l === lesson)
      .map((l) => {
        const a = counts(
          raw.filter(
            (x) =>
              (l === -1
                ? !(Number(x.q.lesson) >= 1 && Number(x.q.lesson) <= 15)
                : Number(x.q.lesson) === l) &&
              (!sec || x.q.sec === sec),
          ),
        );
        return [
          l === -1 ? "Chưa phân bài" : `Bài ${l}`,
          fmt(a.total),
          `${fmt(a.answered)} (${pct(a.answered, a.total)}%)`,
          fmt(a.good),
          fmt(a.bad),
          fmt(a.review),
          fmt(a.pending),
          fmt(a.blank),
        ];
      });
    table(
      lessonP,
      [
        "Bài",
        "Tổng",
        "Đã làm",
        "Đúng",
        "Sai",
        "Đối chiếu",
        "Chưa chấm",
        "Chưa làm",
      ],
      lessonRows,
    );
    const qp = panel(practiceRoot, "Danh sách câu cần xử lý");
    const f = add(qp, "div", null, "desk-filters");
    select(
      f,
      "Trạng thái",
      [
        ["bad", "Sai"],
        ["review", "Cần đối chiếu"],
        ["pending", "Chưa chấm"],
        ["marked", "Đánh dấu"],
        ["blank", "Chưa làm"],
        ["good", "Đúng"],
        ["all", "Tất cả"],
      ],
      queue,
      (v) => {
        queue = v;
        qpage = 0;
        renderQueue();
      },
    );
    const ql = add(f, "label", "Tìm câu hỏi");
    const qi = add(ql, "input");
    qi.type = "search";
    qi.value = query;
    qi.oninput = () => {
      query = qi.value;
      qpage = 0;
      renderQueue();
    };
    const qr = add(qp, "div");
    function renderQueue() {
      qr.replaceChildren();
      const matched = r.filter(
        (x) =>
          (queue === "all" ||
            (queue === "marked" ? x.marked : x.status === queue)) &&
          searchNorm(
            [x.q.id, x.q.prompt, x.q.word, x.q.meaning].join(" "),
          ).includes(searchNorm(query)),
      );
      const pages = Math.max(1, Math.ceil(matched.length / 20));
      qpage = Math.min(qpage, pages - 1);
      add(
        qr,
        "p",
        `${fmt(matched.length)} câu · Trang ${qpage + 1}/${pages}`,
        "muted",
      );
      if (matched.length)
        table(
          qr,
          ["ID / Dạng", "Câu hỏi", "Bài làm", "Trạng thái"],
          matched.slice(qpage * 20, qpage * 20 + 20).map((x) => [
            `${x.q.id} · ${secNames[x.q.sec] || x.q.sec}`,
            x.q.prompt || x.q.word || "—",
            String(x.a ?? "—") || "—",
            {
              good: "Đúng",
              bad: "Sai",
              review: "Đối chiếu",
              pending: "Chưa chấm",
              blank: "Chưa làm",
            }[x.status] + (x.marked ? " ★" : ""),
          ]),
        );
      else add(qr, "p", "Không có câu phù hợp.", "muted");
      const bar = add(qr, "div", null, "desk-actions");
      btn(bar, "← Trước", () => {
        qpage--;
        renderQueue();
      }).disabled = qpage === 0;
      btn(bar, "Sau →", () => {
        qpage++;
        renderQueue();
      }).disabled = qpage + 1 >= pages;
      link(bar, "Mở luyện tập", "#practice");
    }
    renderQueue();
    const kp = panel(p, "Tiến độ kiến thức");
    kp.id = "knowledge-progress";
    const filtered = all.filter(
      (x) => lesson !== -1 && inLesson(x.item, lesson),
    );
    metrics(kp, [
      [
        "Từ vựng đã học",
        `${fmt(filtered.filter((x) => x.kind === "vocab" && entry(x.key).learned).length)}/${fmt(filtered.filter((x) => x.kind === "vocab").length)}`,
      ],
      [
        "Ngữ pháp đã học",
        `${fmt(filtered.filter((x) => x.kind === "grammar" && entry(x.key).learned).length)}/${fmt(filtered.filter((x) => x.kind === "grammar").length)}`,
      ],
      ["Đã mở", fmt(filtered.filter((x) => entry(x.key).viewed).length)],
      ["Đã lưu", fmt(filtered.filter((x) => entry(x.key).saved).length)],
    ]);
    add(
      kp,
      "p",
      "Từ dùng chung được tính một lần trong tổng, nhưng xuất hiện trong mỗi bài có liên kết. Bộ lọc dạng luyện tập không ảnh hưởng đến kiến thức.",
      "muted",
    );
    const kf = add(kp, "div", null, "desk-filters");
    select(
      kf,
      "Loại kiến thức",
      [
        ["", "Tất cả loại"],
        ["vocab", "Từ vựng"],
        ["grammar", "Ngữ pháp"],
      ],
      kmKnowledgeKind,
      (v) => {
        kmKnowledgeKind = v;
        kpage = 0;
        renderKnowledge();
      },
    ).id = "km-knowledge-kind";
    select(
      kf,
      "Danh sách kiến thức",
      [
        ["saved", "Đã lưu"],
        ["learned", "Đã học"],
        ["viewed", "Đã mở"],
        ["unlearned", "Chưa đánh dấu đã học"],
        ["all", "Tất cả"],
      ],
      kfilter,
      (v) => {
        kfilter = v;
        kpage = 0;
        renderKnowledge();
      },
    ).id = "km-knowledge-status";
    const kl = add(kf, "label", "Tìm từ / công thức");
    const ki = add(kl, "input");
    ki.type = "search";
    ki.value = kquery;
    ki.oninput = () => {
      kquery = ki.value;
      kpage = 0;
      renderKnowledge();
    };
    const kr = add(kp, "div");
    function renderKnowledge() {
      kr.replaceChildren();
      const m = filtered.filter(
        (x) =>
          (!kmKnowledgeKind || x.kind === kmKnowledgeKind) &&
          (kfilter === "all" ||
            (kfilter === "unlearned"
              ? !entry(x.key).learned
              : !!entry(x.key)[kfilter])) &&
          searchNorm(name(x.item) + " " + meaning(x.item)).includes(
            searchNorm(kquery),
          ),
      );
      const pages = Math.max(1, Math.ceil(m.length / 20));
      kpage = Math.min(kpage, pages - 1);
      add(
        kr,
        "p",
        `${fmt(m.length)} mục · Trang ${kpage + 1}/${pages}`,
        "muted",
      );

      if (m.length) {
        table(
          kr,
          ["Kiến thức", "Nghĩa / chủ điểm", "Trạng thái", "Thao tác"],

          m.slice(kpage * 20, kpage * 20 + 20).map((x) => {
            // Liên kết đến flashcard hoặc ngữ pháp
            const a = mk("a", name(x.item), "knowledge-ref");

            a.href = "#" + x.kind + "/" + encodeURIComponent(x.item.id);

            const current = entry(x.key);

            // Trạng thái học tập
            const status = [
              current.learned ? "Đã học" : "Chưa đánh dấu",

              current.saved ? "★ Đã lưu" : "",
            ]
              .filter(Boolean)
              .join(" · ");

            // Khu vực thao tác
            const actions = mk("div", null, "desk-actions");

            if (x.kind === "vocab") {
              // Đánh dấu đã học
              btn(
                actions,

                current.learned ? "Bỏ đánh dấu" : "Đánh dấu đã học",

                () => {
                  update(x.key, {
                    learned: !entry(x.key).learned,
                  });

                  progress();
                },
              );

              // Lưu từ để ôn tập
              btn(
                actions,

                current.saved ? "Bỏ lưu" : "Lưu để ôn",

                () => {
                  update(x.key, {
                    saved: !entry(x.key).saved,
                  });

                  progress();
                },
              );
            } else {
              actions.textContent = "—";
            }

            return [a, meaning(x.item), status, actions];
          }),
        );
      } else {
        add(kr, "p", "Không có mục phù hợp.", "muted");
      }

      const bar = add(kr, "div", null, "desk-actions");
      btn(bar, "← Trước", () => {
        kpage--;
        renderKnowledge();
      }).disabled = kpage === 0;
      btn(bar, "Sau →", () => {
        kpage++;
        renderKnowledge();
      }).disabled = kpage + 1 >= pages;
    }
    renderKnowledge();
    const data = panel(p, "Sao lưu & quản lý tiến độ kiến thức");
    data.id = "knowledge-backup";
    add(
      data,
      "p",
      "Dữ liệu đánh dấu học được lưu riêng để không sửa engine. Sao lưu luyện tập ở mục bên dưới.",
      "muted",
    );
    const ac = add(data, "div", null, "desk-actions");
    btn(ac, "Xuất kiến thức", () => {
      const a = mk("a");
      a.href = URL.createObjectURL(
        new Blob([JSON.stringify({ version: 1, knowledge: kstate }, null, 2)], {
          type: "application/json",
        }),
      );
      a.download = "korean-v3-knowledge-progress.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    const inp = add(ac, "input");
    inp.type = "file";
    inp.accept = ".json,application/json";
    inp.hidden = true;
    btn(ac, "Nhập kiến thức", () => inp.click());
    inp.onchange = async () => {
      try {
        if (!inp.files[0]) return;
        const x = JSON.parse(await inp.files[0].text());
        if (
          x.version !== 1 ||
          !x.knowledge ||
          typeof x.knowledge !== "object" ||
          Array.isArray(x.knowledge)
        )
          throw Error();
        if (confirm("Thay thế tiến độ kiến thức hiện tại?")) {
          kstate = cleanKnowledge(x.knowledge);
          persist();
          progress();
        }
      } catch {
        alert("File tiến độ kiến thức không hợp lệ.");
      } finally {
        inp.value = "";
      }
    };
    btn(ac, "Đặt lại kiến thức", () => {
      if (
        confirm(
          "Xóa trạng thái đã học, đã mở và đã lưu? Không xóa kết quả luyện tập.",
        )
      ) {
        kstate = {};
        persist();
        progress();
      }
    }).classList.add("danger");
  }
  function refresh() {
    const hash = location.hash.slice(1).split("/")[0];
    if (!hash || hash === "home") home();
    else if (hash === "progress-view") progress();
  }
  window.addEventListener("hashchange", refresh);
  window.addEventListener("storage", (e) => {
    if (e.key === STORE) {
      kstate = cleanKnowledge(read(STORE, {}));
    }
    if ([STORE, practiceKey, null].includes(e.key)) refresh();
  });
  document.addEventListener("DOMContentLoaded", () => {
    $("desk-refresh")?.addEventListener("click", refresh);
    const status = $("status");
    if (status)
      new MutationObserver(refresh).observe(status, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    refresh();
  });
})();
