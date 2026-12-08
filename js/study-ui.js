/* V3 Learning UI — independent knowledge registries; practice engine unchanged. */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const views = ["home", "vocab", "grammar", "practice", "progress-view"];
  const bank = typeof DATA !== "undefined" ? DATA : null;
  const names = bank?.meta?.lessonNames || [
    "GIỚI THIỆU",
    "TRƯỜNG HỌC",
    "SINH HOẠT HẰNG NGÀY",
    "NGÀY VÀ THỨ",
    "CÔNG VIỆC TRONG NGÀY",
    "CUỐI TUẦN",
    "MUA SẮM",
    "THỨC ĂN",
    "NHÀ CỬA",
    "GIA ĐÌNH",
    "THỜI TIẾT",
    "ĐIỆN THOẠI",
    "SINH NHẬT",
    "SỞ THÍCH",
    "GIAO THÔNG",
  ];
  const registries = {
    grammar: typeof GRAMMAR_LEARNING !== "undefined" ? GRAMMAR_LEARNING : null,
    vocab:
      typeof VOCABULARY_LEARNING !== "undefined" ? VOCABULARY_LEARNING : null,
  };
  const arr = (x) => (Array.isArray(x) ? x : x == null || x === "" ? [] : [x]);
  const txt = (x) =>
    x == null ? "" : typeof x === "object" ? JSON.stringify(x) : String(x);
  const el = (tag, text, cls) => {
    const e = document.createElement(tag);
    if (text != null) e.textContent = txt(text);
    if (cls) e.className = cls;
    return e;
  };
  const link = (text, href, cls) => {
    const a = el("a", text, cls);
    a.href = href;
    return a;
  };
  const norm = (s) =>
    txt(s)
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/đ/gi, "d")
      .toLowerCase()
      .normalize("NFC");
  const labels = {
    noun: "Danh từ",
    verb: "Động từ",
    adjective: "Tính từ",
    adverb: "Phó từ",
    particle: "Trợ từ",
    ending: "Đuôi câu",
    honorific: "Kính ngữ",
    pronoun: "Đại từ",
    numeral: "Số từ",
    irregular: "Bất quy tắc",
    expression: "Biểu hiện",
    connector: "Liên kết",
    number: "Số đếm",
    counter: "Đơn vị đếm",
    interjection: "Thán từ",
    determiner: "Định từ",
    numeral_determiner: "Định từ số",
    adnominal: "Định từ",
    phrase: "Cụm từ",
  };
  const label = (s) => labels[s] || s || "Chưa phân loại";
  const fmt = (n) => n.toLocaleString("vi-VN");
  const pad = (n) => String(n).padStart(2, "0");
  const url = (kind, id) => `#${kind}/${encodeURIComponent(id)}`;
  const state = {};
  // lesson is the storage owner; lessons describes actual lesson membership.
  const lessonNumbers = (item) =>
    [
      ...new Set(
        arr(item.lessons?.length ? item.lessons : item.lesson)
          .map(Number)
          .filter((n) => Number.isInteger(n) && n >= 1 && n <= 15),
      ),
    ].sort((a, b) => a - b);
  const displayLesson = (kind, item) => {
    const selected = Number($(`${kind}-lesson`)?.value);
    return lessonNumbers(item).includes(selected)
      ? selected
      : Number(item.lesson);
  };
  const lessonCaption = (kind, item) => `Bài ${pad(displayLesson(kind, item))}`;
  const membershipCaption = (item) =>
    lessonNumbers(item)
      .map((n) => pad(n))
      .join(", ");
  const sameMeaning = (a, b) =>
    norm(txt(a))
      .trim()
      .replace(/[.!?]+$/, "") ===
    norm(txt(b))
      .trim()
      .replace(/[.!?]+$/, "");
  const categoryOf = (kind, item) =>
    kind === "vocab" ? item.type || item.category : item.category || item.type;

  for (const [sec, title] of [
    ["v", "Từ vựng"],
    ["t", "Dịch câu"],
    ["n", "Số đếm"],
    ["g", "Ngữ pháp"],
    ["i", "Edit Inline"],
    ["r", "Đọc hiểu"],
  ]) {
    const c = el("div", null, "stat");
    c.append(
      el("span", title),
      el(
        "strong",
        bank ? fmt((bank.q || []).filter((q) => q.sec === sec).length) : "—",
      ),
    );
    $("bank-stats").append(c);
  }
  function listText(parent, items) {
    const a = arr(items);
    if (!a.length) return;
    const ul = el("ul", null, "knowledge-list");
    for (const item of a) ul.append(el("li", item));
    parent.append(ul);
  }
  function paragraph(parent, value, cls) {
    for (const v of arr(value))
      if (txt(v).trim()) parent.append(el("p", v, cls));
  }
  function table(parent, columns, rows) {
    if (!arr(rows).length) return;
    const wrap = el("div", null, "knowledge-table-wrap");
    wrap.tabIndex = 0;
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-label", "Bảng kiến thức, có thể cuộn ngang");
    const t = el("table", null, "knowledge-table");
    if (arr(columns).length) {
      const h = el("thead"),
        r = el("tr");
      for (const c of columns) {
        const th = el("th", c);
        th.scope = "col";
        r.append(th);
      }
      h.append(r);
      t.append(h);
    }
    const b = el("tbody");
    for (const row of rows) {
      const r = el("tr");
      for (const cell of arr(row))
        r.append(el("td", Array.isArray(cell) ? cell.join(" / ") : cell));
      b.append(r);
    }
    t.append(b);
    wrap.append(t);
    parent.append(wrap);
  }
  function example(parent, x) {
    if (typeof x === "string") {
      paragraph(parent, x);
      return;
    }
    if (Array.isArray(x)) {
      paragraph(parent, x.join(" → "));
      return;
    }
    const e = el("div", null, "knowledge-example");
    if (x.korean) e.append(el("div", x.korean, "ko-example"));
    paragraph(e, x.vietnamese, "translation-line");
    if (x.base || x.result)
      paragraph(e, [`${x.base || ""} → ${x.result || ""}`], "ko-example");
    if (x.meaning) paragraph(e, x.meaning);
    if (x.batchim != null) paragraph(e, `받침: ${x.batchim}`, "muted");
    paragraph(e, x.note, "muted");
    if (x.breakdown?.length)
      table(
        e,
        ["Thành phần", "Loại / giải thích"],
        x.breakdown.map((b) => [
          b.text,
          [b.type, b.explanation].filter(Boolean).join(" · "),
        ]),
      );
    if (x.variants?.length) {
      e.append(el("h4", "Biến thể"));
      listText(e, x.variants);
    }
    parent.append(e);
  }
  function reference(parent, kind, id) {
    const item = registries[kind]?.getById(id);
    if (item)
      parent.append(
        link(
          item.formula || item.word || item.title,
          url(kind, id),
          "knowledge-ref",
        ),
      );
    else parent.append(el("span", `${id} · chưa có dữ liệu`, "muted"));
  }
  function detail(kind, item) {
    const root = $(`${kind}-detail`);
    root.replaceChildren();
    const nav = el("div", null, "detail-nav");
    nav.append(
      link("← Quay lại danh sách", `#${kind}`, "launch"),
      el("span", `${lessonCaption(kind, item)} · ${item.id}`, "muted"),
    );
    root.append(nav);
    const shell = el("div", null, "detail-shell"),
      article = el("article", null, "knowledge-article"),
      toc = el("aside", null, "knowledge-toc");
    shell.append(article, toc);
    root.append(shell);
    article.append(
      el(
        "div",
        `${lessonCaption(kind, item).toUpperCase()} · ${label(categoryOf(kind, item))}`,
        "eyebrow",
      ),
      el("h1", item.formula || item.word || item.title, "knowledge-title"),
    );
    if (kind === "vocab" && lessonNumbers(item).length > 1)
      paragraph(
        article,
        `Xuất hiện tại các bài: ${membershipCaption(item)}`,
        "muted",
      );
    paragraph(
      article,
      item.word ? item.meaning : item.title,
      "knowledge-subtitle",
    );
    paragraph(article, item.summary, "knowledge-lead");
    if (item.pronunciation)
      paragraph(article, `Phát âm: ${item.pronunciation}`, "muted");
    if (item.metadata?.reviewed !== true)
      article.append(
        el(
          "p",
          item.metadata?.status === "sample"
            ? "Dữ liệu mẫu để kiểm thử, chưa phải bài học đầy đủ."
            : "Bản biên soạn chưa được thẩm định toàn bộ. Xem trạng thái nguồn ở cuối bài.",
          "knowledge-warning",
        ),
      );
    window.KMStudyProgress?.attach(article, kind, item);
    toc.append(el("h2", "Trong bài này"));
    let sections = 0;
    function section(title, values, render) {
      if (!arr(values).length) return;
      const id = `knowledge-${kind}-${++sections}`;
      const block = el("section", null, "knowledge-section");
      block.id = id;
      block.append(el("h2", `${pad(sections)}. ${title}`));
      render(block, values);
      article.append(block);
      const b = el("button", title, "toc-button");
      b.onclick = () =>
        block.scrollIntoView({
          block: "start",
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
      toc.append(b);
    }
    section("Ý nghĩa và phạm vi", item.description, paragraph);
    section("Áp dụng với", item.applicableTo, listText);
    section("Cách sử dụng", item.usages, (p, a) => {
      for (const x of a) {
        p.append(el("h3", x.title));
        paragraph(p, x.description);
        for (const e of arr(x.examples)) example(p, e);
      }
    });
    section("Công thức và quy tắc", item.rules, (p, a) => {
      for (const x of a) {
        const b = el("div", null, "rule-block");
        b.append(el("h3", x.title || x.condition || "Quy tắc"));
        paragraph(b, x.condition, "muted");
        paragraph(b, x.formula, "formula-line");
        paragraph(b, x.explanation);
        paragraph(b, x.note, "muted");
        for (const e of arr(x.examples)) example(b, e);
        p.append(b);
      }
    });
    section("Ngoại lệ", item.exceptions, (p, a) => {
      for (const x of a) {
        if (typeof x === "string") {
          paragraph(p, x);
          continue;
        }
        const b = el("div", null, "rule-block");
        paragraph(
          b,
          [x.base, x.honorific || x.result || x.correct]
            .filter(Boolean)
            .join(" → "),
          "formula-line",
        );
        paragraph(b, x.note || x.explanation || x.reason || x.description);
        for (const e of arr(x.examples)) example(b, e);
        if (!b.textContent.trim()) paragraph(b, x);
        p.append(b);
      }
    });
    section("Bảng kết hợp", item.conjugationTable?.rows, (p, a) => {
      paragraph(p, item.conjugationTable.title);
      table(p, item.conjugationTable.columns, a);
    });
    section("Bảng chia từ", item.conjugations, (p, a) =>
      table(
        p,
        ["Dạng", "Công thức", "Kết quả", "Biến thể"],
        a.map((x) => [
          x.type || x.title,
          x.formula,
          x.result,
          arr(x.alternatives).join(" / "),
        ]),
      ),
    );
    section("Dạng rút gọn", item.contractions, (p, a) =>
      table(
        p,
        ["Dạng đầy đủ", "Rút gọn", "Nghĩa / ngữ cảnh"],
        a.map((x) => [
          x.original,
          x.contracted,
          [x.meaning, x.register, x.note].filter(Boolean).join(" · "),
        ]),
      ),
    );
    section("Ví dụ và phân tích", item.examples, (p, a) =>
      a.forEach((x) => example(p, x)),
    );
    section("Cụm từ thường gặp", item.collocations, (p, a) =>
      a.forEach((x) => example(p, x)),
    );
    section("Lược bỏ thành phần câu", item.omissions, (p, a) => {
      for (const x of a) {
        p.append(el("h3", x.title));
        paragraph(p, x.explanation);
        if (typeof x.allowed === "boolean")
          paragraph(
            p,
            x.allowed
              ? "Có thể lược bỏ trong điều kiện nêu dưới đây."
              : "Không nên lược bỏ trong ngữ cảnh này.",
            "muted",
          );
        paragraph(p, x.condition, "muted");
        if (x.original)
          paragraph(
            p,
            `${x.original} → ${x.alternative || ""}`,
            "formula-line",
          );
        paragraph(p, x.warning, "knowledge-warning");
      }
    });
    section("So sánh và phân biệt", item.comparisons, (p, a) => {
      for (const x of a) {
        p.append(el("h3", x.title || x.formula));
        paragraph(p, x.difference || x.description);
        if (x.differences?.length)
          table(
            p,
            ["Tiêu chí", "Cấu trúc hiện tại", "Cấu trúc khác"],
            x.differences.map((y) => [y.aspect, y.current, y.other]),
          );
        for (const y of arr(x.examples)) {
          paragraph(
            p,
            [y.current, y.other].filter(Boolean).join(" ↔ "),
            "formula-line",
          );
          paragraph(p, y.explanation);
        }
        paragraph(p, x.warning, "knowledge-warning");
        if (x.grammarId) reference(p, "grammar", x.grammarId);
      }
    });
    section("Lưu ý quan trọng", item.notes, (p, a) => {
      for (const x of a) {
        const b = el(
          "div",
          null,
          "note-block " + (x.type === "warning" ? "note-warning" : ""),
        );
        if (typeof x === "string") paragraph(b, x);
        else {
          b.append(el("h3", x.title || label(x.type)));
          paragraph(b, x.content || x.explanation);
        }
        p.append(b);
      }
    });
    section("Lỗi thường gặp", item.commonMistakes, (p, a) => {
      for (const x of a) {
        const b = el("div", null, "mistake-block");
        b.append(
          el("div", `✗ ${x.wrong}`, "mistake-wrong"),
          el("div", `✓ ${x.correct}`, "mistake-right"),
        );
        paragraph(b, x.reason);
        p.append(b);
      }
    });
    section("Kiến thức cần ghi nhớ", item.keyTakeaways, listText);
    section(
      "Từ liên quan",
      item.relatedWords || item.relatedVocabulary,
      (p, a) => {
        for (const x of a) {
          const word = typeof x === "string" ? x : x.word;
          const found = registries.vocab?.all.find((y) => y.word === word);
          if (found) reference(p, "vocab", found.id);
          else p.append(el("span", word, "knowledge-ref static-ref"));
          if (x.relation) paragraph(p, x.relation, "muted");
        }
      },
    );
    section("Từ đồng nghĩa", item.synonyms, (p, a) =>
      listText(
        p,
        a.map((x) =>
          typeof x === "string"
            ? x
            : [x.word, x.meaning].filter(Boolean).join(" · "),
        ),
      ),
    );
    section("Từ trái nghĩa", item.antonyms, (p, a) =>
      listText(
        p,
        a.map((x) =>
          typeof x === "string"
            ? x
            : [x.word, x.meaning].filter(Boolean).join(" · "),
        ),
      ),
    );
    section(
      "Kiến thức liên quan",
      [
        ...new Set([
          ...arr(item.prerequisiteGrammar),
          ...arr(item.relatedGrammar),
          ...arr(item.grammarRefs),
        ]),
      ],
      (p, a) => a.forEach((x) => reference(p, "grammar", x)),
    );
    section("Nguồn tham khảo", item.sources, (p, a) => {
      for (const x of a) {
        const b = el("div", null, "source-block");
        b.append(el("h3", x.organization || x.resource || "Nguồn"));
        if (/^https?:\/\//i.test(x.url || "")) {
          const l = link(x.resource || x.url, x.url);
          l.target = "_blank";
          l.rel = "noopener noreferrer";
          b.append(l);
        } else paragraph(b, x.resource);
        paragraph(b, x.scope);
        if (x.lookup)
          paragraph(b, `Tra cứu: ${arr(x.lookup).join(", ")}`, "muted");
        if (x.verification)
          paragraph(b, `Trạng thái nguồn: ${x.verification}`, "muted");
        p.append(b);
      }
    });
    const foot = el("div", null, "detail-footer");
    foot.append(
      el(
        "p",
        `Phiên bản: ${item.metadata?.version || "—"} · ${item.metadata?.reviewed === true ? "Đã đánh dấu kiểm duyệt" : "Chưa thẩm định toàn bộ"}`,
        "muted",
      ),
    );
    if (item.practiceRefs) {
      foot.append(link("Mở khu vực luyện tập", "#practice", "launch"));
      foot.append(
        el(
          "p",
          `Gợi ý: chọn bài ${displayLesson(kind, item) || item.practiceRefs.lesson || item.lesson} và phần luyện tập phù hợp. Nút này không tự lọc câu hỏi.`,
          "muted",
        ),
      );
    }
    article.append(foot);
    const s = state[kind];
    const sequence = s.rows.some((x) => x.id === item.id)
      ? s.rows
      : registries[kind].all;
    const i = sequence.findIndex((x) => x.id === item.id);
    const bottom = el("div", null, "bottom detail-pagination");
    if (i > 0)
      bottom.append(
        link("← Mục trước", url(kind, sequence[i - 1].id), "launch"),
      );
    else bottom.append(el("span"));
    if (i + 1 < sequence.length)
      bottom.append(
        link("Mục tiếp theo →", url(kind, sequence[i + 1].id), "launch"),
      );
    root.append(bottom);
  }
  function setup(kind) {
    const items = arr(registries[kind]?.all);
    const s = (state[kind] = { page: 0, rows: items, scroll: 0 });
    const select = $(`${kind}-lesson`),
      search = $(`${kind}-search`),
      cat = $(`${kind}-category`),
      target = $(`${kind}-items`),
      lessons = $(`${kind}-lessons`);
    const pageSize = 24;
    for (let n = 1; n <= 15; n++) {
      const o = el("option", `Bài ${pad(n)} · ${names[n - 1] || ""}`);
      o.value = n;
      select.append(o);
      const count = items.filter((x) => lessonNumbers(x).includes(n)).length;
      const b = el("button", null, "lesson-card");
      b.dataset.lesson = n;
      b.append(
        el("small", `BÀI ${pad(n)}`),
        el("strong", names[n - 1] || `Bài ${n}`),
        el("span", count ? `${count} mục` : "Chưa có dữ liệu", "muted"),
      );
      b.onclick = () => {
        select.value = n;
        s.page = 0;
        render();
      };
      lessons.append(b);
    }
    for (const c of [
      ...new Set(items.map((x) => categoryOf(kind, x)).filter(Boolean)),
    ]) {
      const o = el("option", label(c));
      o.value = c;
      cat.append(o);
    }
    function render() {
      const term = norm(search.value).trim();
      s.rows = items.filter(
        (x) =>
          (!+select.value || lessonNumbers(x).includes(+select.value)) &&
          (!cat.value || categoryOf(kind, x) === cat.value) &&
          norm(kind === "vocab" ? x.word : JSON.stringify(x)).includes(term),
      );
      const pages = Math.max(1, Math.ceil(s.rows.length / pageSize));
      s.page = Math.max(0, Math.min(s.page, pages - 1));
      target.replaceChildren();
      for (const b of lessons.children)
        b.setAttribute(
          "aria-pressed",
          String(+b.dataset.lesson === +select.value),
        );
      $(`${kind}-count`).textContent =
        `${fmt(s.rows.length)} mục · Trang ${s.page + 1}/${pages}`;
      for (const item of s.rows.slice(
        s.page * pageSize,
        (s.page + 1) * pageSize,
      )) {
        // FLASHCARD TỪ VỰNG
        if (kind === "vocab") {
          const card = el(
            "article",
            null,
            "study-card knowledge-card vocab-card",
          );

          card.id = `vocab-card-${item.id}`;
          card.tabIndex = -1;

          // HEADER: Từ tiếng Hàn + Loại từ
          const head = el("div", null, "vocab-card-head");

          head.append(
            el("h2", item.word),

            el(
              "span",
              item.typeLabel || label(categoryOf(kind, item)),
              "vocab-type",
            ),
          );

          card.append(head);

          // Nghĩa tiếng Việt
          paragraph(card, arr(item.meaning).join("; "), "card-meaning");

          // Tìm câu ví dụ hợp lệ đầu tiên
          const ex = arr(item.examples).find(
            (x) => x && typeof x.korean === "string" && x.korean.trim(),
          );

          // Khu vực câu ví dụ
          if (ex) {
            const box = el("div", null, "card-example");

            box.append(el("div", ex.korean, "card-ko"));

            paragraph(box, ex.vietnamese, "card-vi");

            card.append(box);
          }

          target.append(card);

          continue;
        }

        // CARD NGỮ PHÁP - GIỮ NGUYÊN
        const card = link("", url(kind, item.id), "study-card knowledge-card");
        card.onclick = () => {
          s.scroll = window.scrollY;
        };
        card.append(el("h2", item.formula || item.word || item.title));
        paragraph(
          card,
          item.word ? arr(item.meaning).join("; ") : item.title,
          "card-meaning",
        );
        const candidates = [
          ...arr(item.examples),
          ...arr(item.usages).flatMap((x) => arr(x?.examples)),
          ...arr(item.rules).flatMap((x) => arr(x?.examples)),
        ];
        const ex =
          candidates.find(
            (x) =>
              x &&
              typeof x === "object" &&
              typeof x.korean === "string" &&
              x.korean.trim(),
          ) ||
          candidates.find((x) => typeof x === "string" && /[가-힣]/.test(x));
        if (ex) {
          const box = el("div", null, "card-example");
          box.append(
            el("div", typeof ex === "string" ? ex : ex.korean, "card-ko"),
          );
          if (ex.vietnamese) paragraph(box, ex.vietnamese, "card-vi");
          card.append(box);
        }
        card.append(el("span", "Xem chi tiết →", "card-open"));
        target.append(card);
      }
      if (!s.rows.length)
        target.append(
          el(
            "p",
            !items.length
              ? "Chưa có dữ liệu kiến thức độc lập. Kiểm tra file liên kết và dữ liệu từng bài."
              : +select.value &&
                  !items.some((x) => lessonNumbers(x).includes(+select.value))
                ? "Bài này chưa được biên soạn dữ liệu kiến thức."
                : "Không tìm thấy nội dung phù hợp.",
            "empty-state",
          ),
        );
      $(`${kind}-prev`).disabled = s.page === 0;
      $(`${kind}-next`).disabled = s.page + 1 >= pages;
    }
    for (const [node, event] of [
      [select, "change"],
      [search, "input"],
      [cat, "change"],
    ])
      node.addEventListener(event, () => {
        s.page = 0;
        render();
      });
    $(`${kind}-prev`).onclick = () => {
      s.page--;
      render();
    };
    $(`${kind}-next`).onclick = () => {
      s.page++;
      render();
    };

    // Tìm đúng flashcard theo ID
    if (kind === "vocab") {
      s.focusItem = (id) => {
        const index = items.findIndex((x) => x.id === id);

        if (index < 0) return null;

        // Bỏ bộ lọc để đảm bảo tìm thấy từ
        select.value = "0";
        search.value = "";
        cat.value = "";

        // Xác định trang chứa từ
        s.page = Math.floor(index / pageSize);

        render();

        return document.getElementById(`vocab-card-${id}`);
      };
    }

    render();
  }
  if (matchMedia("(max-width: 760px)").matches)
    document.querySelectorAll(".lesson-picker").forEach((x) => {
      x.open = false;
    });
  setup("vocab");
  setup("grammar");
  let previous = { kind: "", id: "" };
  function route() {
    const [raw, encoded] = location.hash.slice(1).split("/");
    const kind = views.includes(raw) ? raw : "home";
    let id = "";
    try {
      id = decodeURIComponent(encoded || "");
    } catch {}
    for (const v of views) $(v).hidden = v !== kind;
    for (const a of document.querySelectorAll("[data-view]")) {
      if (a.dataset.view === kind) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    let focusedCard = null;

    // TỪ VỰNG: chỉ sử dụng danh sách flashcard
    if (kind === "vocab") {
      $("vocab-list").hidden = false;

      if (id) {
        focusedCard = state.vocab.focusItem(id);

        const item = registries.vocab?.getById(id);

        if (focusedCard && item) {
          window.KMStudyProgress?.markViewed?.("vocab", item);
        }
      }
    }

    // NGỮ PHÁP: giữ nguyên trang chi tiết
    else if (kind === "grammar") {
      const item = id ? registries[kind]?.getById(id) : null;

      $(`${kind}-list`).hidden = !!id;
      $(`${kind}-detail`).hidden = !id;

      if (item) {
        detail(kind, item);
      } else if (id) {
        const root = $(`${kind}-detail`);

        root.replaceChildren(
          link("← Quay lại danh sách", `#${kind}`, "launch"),

          el("p", "Không tìm thấy nội dung kiến thức này.", "empty-state"),
        );
      }
    }
    if (kind === "progress-view" && typeof mastery === "function") mastery();
    const restore = state[kind] && !id && previous.kind === kind && previous.id;
    if (focusedCard) {
      focusedCard.focus({
        preventScroll: true,
      });

      focusedCard.scrollIntoView({
        block: "center",
      });
    } else {
      window.scrollTo(0, restore ? state[kind].scroll : 0);
    }
    previous = { kind, id };
  }
  window.addEventListener("hashchange", route);
  route();
})();
