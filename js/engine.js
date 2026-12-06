const questionsById = new Map([
  ...VOCABULARY_DATA,
  ...TRANSLATION_DATA,
  ...NUMBERS_DATA,
  ...GRAMMAR_DATA,
  ...INLINE_QUESTIONS_DATA,
  ...READING_QUESTIONS_DATA,
].map((question) => [question.id, question]));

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

      const Q = DATA.q,
        P = DATA.p;
      const names = {
        v: "A · Từ vựng",
        t: "B · Dịch Việt – Hàn",
        n: "C · Số thuần Hàn & Hán Hàn",
        g: "D · Ngữ pháp",
        i: "E · Ngữ pháp Edit Inline",
        r: "F · Đọc hiểu",
      };
      const tips = {
        v: "Chọn một trong bốn đáp án đúng. Hai chiều Hàn – Việt và Việt – Hàn.",
        t: "Viết câu tiếng Hàn hoàn chỉnh. Chấp nhận đuôi trang trọng, lịch sự thân thiện hoặc thân mật khi phù hợp; tự đối chiếu nếu khác mẫu.",
        n: "Nhập câu trả lời theo yêu cầu. Không thay chữ Hàn bằng chữ số, trừ câu yêu cầu chữ số Ả Rập.",
        g: "Luyện trợ từ, chia động từ và nhận diện cấu trúc. Với câu tự luận, nhập phần còn thiếu.",
        i: "Nhập trực tiếp từng ô theo công thức ở đầu cột. Hàng mẫu không tính điểm. Tab hoặc Enter để chuyển ô.",
        r: "Đọc đoạn văn và chọn một đáp án đúng cho mỗi câu hỏi.",
      };
      const $ = (id) => document.getElementById(id);
      let state = { a: {}, g: {} };
      try {
        state = JSON.parse(localStorage.getItem("korean-v3-progress")) || state;
      } catch (e) {}
      let sec = "v",
        page = 0,
        filter = 0,
        retry = false,
        printing = false;
      const size = 10;
      let session = null,
        markedOnly = false;
      state.a = state.a || {};
      state.g = state.g || {};
      state.m = state.m || {};
      state.h = state.h || {};
      function save() {
        try {
          localStorage.setItem("korean-v3-progress", JSON.stringify(state));
        } catch (e) {}
      }
      function norm(s) {
        return String(s || "")
          .normalize("NFC")
          .replace(/[\s.,!?。？！\-]/g, "")
          .toLowerCase();
      }
      // Cache theo đối tượng câu hỏi và tham chiếu mảng đáp án.
      const answerCache = new WeakMap();
      function getAnswerSet(q) {
        let cached = answerCache.get(q);
        if (!cached || cached.source !== q.ans) {
          cached = { source: q.ans, values: new Set(q.ans.map(norm).filter(Boolean)) };
          answerCache.set(q, cached);
        }
        return cached.values;
      }
      function result(q) {
        const userAnswer = norm(state.a[q.id]);
        if (!userAnswer) return "blank";
        if (state.g[q.id] === "manual") return "good";
        if (getAnswerSet(q).has(userAnswer)) return "good";
        return ["t", "g"].includes(q.sec) && !q.opts && !q.strict
          ? "review" : "bad";
      }
      const byId = new Map(Q.map((q) => [q.id, q]));
      let scope = "single";
      function inScope(q) {
        return (
          !filter ||
          (q.lesson != null &&
            (scope === "cumulative" ? q.lesson <= filter : q.lesson === filter))
        );
      }
      function diversity(a) {
        if (a.length < 2) return a;
        let groups = new Map();
        for (const q of a) {
          let key = q.lemma || q.kind || "id" + q.id;
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(q);
        }
        let out = [],
          prev = "";
        while (groups.size) {
          let best = null;
          for (let [k, v] of groups)
            if (k !== prev && (!best || v.length > groups.get(best).length))
              best = k;
          if (best === null) best = groups.keys().next().value;
          let g = groups.get(best);
          out.push(g.shift());
          if (!g.length) groups.delete(best);
          prev = best;
        }
        return out;
      }
      function list() {
        let a = (
          session ? session.map((id) => byId.get(id)).filter(Boolean) : Q
        ).filter(
          (q) =>
            q.sec === sec &&
            (!markedOnly || state.m[q.id]) &&
            inScope(q) &&
            (!retry ||
              (state.g[q.id] && ["bad", "review"].includes(result(q)))),
        );
        return sec === "g" && !session ? diversity(a) : a;
      }
      function sheetGroups(l = list()) {
        let m = new Map();
        for (const q of l) {
          if (!m.has(q.table)) m.set(q.table, []);
          m.get(q.table).push(q);
        }
        return [...m.entries()];
      }
      function el(tag, txt, cls) {
        let e = document.createElement(tag);
        if (txt != null) e.textContent = txt;
        if (cls) e.className = cls;
        return e;
      }
      function stats() {
        let a = Q.filter((q) => norm(state.a[q.id])).length,
          g = Q.filter((q) => state.g[q.id] && result(q) === "good").length,
          b = Q.filter((q) => state.g[q.id] && result(q) === "bad").length,
          r = Q.filter((q) => state.g[q.id] && result(q) === "review").length;
        $("progress").style.width = (a / Q.length) * 100 + "%";
        $("status").textContent =
          `Đã làm ${a}/${Q.length} · Đúng đã xác nhận ${g} · Sai ${b} · Cần đối chiếu ${r}`;
        save();
      }
      function answer(q, val) {
        if (state.a[q.id] === val) return;
        state.a[q.id] = val;
        delete state.g[q.id];
        if (state.h[q.id]) state.h[q.id].signature = "";
        stats();
      }
      function nav() {
        let l = list();
        $("nav").replaceChildren();
        for (
          let i = Math.max(0, page * size - 40);
          i < Math.min(l.length, page * size + 50);
          i++
        ) {
          let q = l[i],
            b = el("button", q.id);
          if (norm(state.a[q.id])) b.classList.add("done");
          if (state.g[q.id] && result(q) === "bad") b.classList.add("bad");
          if (Math.floor(i / size) === page) b.classList.add("current");
          b.onclick = () => {
            page = Math.floor(i / size);
            render();
            document
              .getElementById("q" + q.id)
              ?.scrollIntoView({ block: "center" });
          };
          $("nav").append(b);
        }
      }
      function render() {
        if (sec === "i" && !printing) return renderInline();
        let l = printing ? Q : list();
        page = Math.max(
          0,
          Math.min(page, Math.max(0, Math.ceil(l.length / size) - 1)),
        );
        $("heading").textContent = printing ? "Toàn bộ đề ôn tập" : names[sec];
        $("instruction").textContent = printing
          ? "Làm bài trực tiếp trên giấy."
          : tips[sec];
        $("questions").replaceChildren();
        let last = -1,
          ls = "";
        for (const q of printing
          ? l
          : l.slice(page * size, page * size + size)) {
          if (printing && ls !== q.sec) {
            $("questions").append(el("h2", names[q.sec]));
            ls = q.sec;
          }
          if (q.sec === "r" && q.passage !== last) {
            last = q.passage;
            let p = el("div", null, "passage");
            p.append(
              el("b", `Bài đọc ${last + 1} · ${P[last].title}`),
              el("div", P[last].body),
            );
            $("questions").append(p);
          }
          let card = el("article", null, "q");
          card.id = "q" + q.id;
          let head = el("div", null, "qhead");
          head.append(
            el("span", String(q.id).padStart(3, "0") + ".", "num"),
            el("span", q.prompt, "prompt"),
          );
          card.append(head);
          if (q.lesson)
            card.append(
              el(
                "div",
                "Bài " + q.lesson + (q.kind ? " · " + q.kind : ""),
                "muted",
              ),
            );
          if (q.opts) {
            let opts = el("div", null, "options");
            q.opts.forEach((o, i) => {
              let label = el("label", null, "opt"),
                input = el("input");
              input.type = "radio";
              input.name = "q" + q.id;
              input.checked = !printing && state.a[q.id] === o;
              input.onchange = () => {
                answer(q, o);
                render();
              };
              label.append(input, el("span", "ABCD"[i] + ". " + o));
              if (!printing && state.g[q.id]) {
                if (q.ans.includes(o)) label.classList.add("correct");
                else if (input.checked) label.classList.add("wrong");
              }
              opts.append(label);
            });
            card.append(opts);
          } else {
            let input = el("textarea");
            input.placeholder = "Nhập đáp án tiếng Hàn…";
            input.value = printing ? "" : state.a[q.id] || "";
            input.setAttribute("aria-label", "Đáp án câu " + q.id);
            input.oninput = () => {
              answer(q, input.value);
              card.querySelector(".feedback")?.remove();
            };
            card.append(input);
          }
          if (!printing) {
            let actions = el("div", null, "actions"),
              b = el("button", "Kiểm tra câu này", "smallbtn");
            b.onclick = () => {
              if (state.g[q.id] !== "manual") {
                state.g[q.id] = "checked";
                record(q);
              }
              save();
              render();
            };
            actions.append(b);
            let mark = el(
              "button",
              state.m[q.id] ? "★ Đã đánh dấu" : "☆ Đánh dấu",
              "smallbtn",
            );
            mark.onclick = () => {
              state.m[q.id] = !state.m[q.id];
              save();
              render();
            };
            actions.append(mark);
            card.append(actions);

            if (state.g[q.id]) {
              let r = result(q);

              const labels = {
                formal: "Trang trọng",
                polite: "Lịch sự",
                informal: "Thân mật",
              };

              const samples = Object.entries(q.sampleAnswers || {})
                .filter(([key, value]) => labels[key] && typeof value === "string" && value.trim() && getAnswerSet(q).has(norm(value)));
              const displayAnswers = q.sec === "t"
                ? (samples.length
                    ? samples.map(([key, value]) => `${labels[key]}: ${value}`).join("\n")
                    : q.ans.slice(0, 3).join("\n"))
                : q.ans.join(" / ");

              let f = el(
                "div",
                {
                  good: "Đúng",
                  bad: "Chưa đúng",
                  blank: "Chưa trả lời",
                  review: "Cần tự đối chiếu (khác đáp án mẫu)",
                }[r] +
                  "\n\nĐáp án tham khảo:\n" +
                  displayAnswers +
                  (q.explain ? "\n\nGiải thích: " + q.explain : ""),
                "feedback " + r,
              );

              // Hiển thị các biến thể đáp án mở rộng
              if (q.sec === "t" && q.ans.length > 3) {
                let details = document.createElement("details");

                let summary = el(
                  "summary",
                  `Xem tất cả ${q.ans.length} biến thể đáp án`,
                );

                details.append(summary);

                let answers = el(
                  "div",
                  q.ans
                    .map((answer, index) => `${index + 1}. ${answer}`)
                    .join("\n"),
                  "answer-variants",
                );

                details.append(answers);
                f.append(details);
              }

              // Giữ nguyên chức năng tự đối chiếu
              if (r === "review") {
                let m = el("button", "Xác nhận câu của tôi đúng", "smallbtn");

                m.onclick = () => {
                  state.g[q.id] = "manual";

                  if (state.h[q.id]) {
                    state.h[q.id].correct = Math.min(
                      state.h[q.id].tries,
                      state.h[q.id].correct + 1,
                    );
                  }

                  save();
                  render();
                };

                f.append(el("div"), m);
              }

              card.append(f);
            }
          }
          $("questions").append(card);
        }
        if (!l.length)
          $("questions").append(el("p", "Không có câu phù hợp với bộ lọc."));
        $("pageinfo").textContent =
          `Trang ${page + 1}/${Math.max(1, Math.ceil(l.length / size))} · ${l.length} câu`;
        $("prev").disabled = page === 0;
        $("next").disabled = (page + 1) * size >= l.length;
        $("lesson").disabled = !["v", "t", "g", "i", "r"].includes(sec);
        document
          .querySelectorAll("#tabs button")
          .forEach((b) => b.classList.toggle("active", b.dataset.sec === sec));
        stats();
        nav();
      }
      for (let k in names) {
        let b = el("button", names[k]);
        b.dataset.sec = k;
        b.onclick = () => {
          sec = k;
          session = null;
          markedOnly = false;
          filter = 0;
          page = 0;
          retry = false;
          $("lesson").value = 0;
          $("summary").textContent = "";
          render();
        };
        $("tabs").append(b);
      }
      for (const i of [
        ...new Set(Q.map((q) => q.lesson).filter(Number.isInteger)),
      ].sort((a, b) => a - b)) {
        let o = el("option", "Bài " + i + " · " + DATA.meta.lessonNames[i - 1]);
        o.value = i;
        $("lesson").append(o);
      }
      $("scope").onchange = () => {
        scope = $("scope").value;
        page = 0;
        session = null;
        render();
      };
      $("lesson").onchange = () => {
        filter = +$("lesson").value;
        page = 0;
        session = null;
        render();
      };
      $("prev").onclick = () => {
        page--;
        render();
      };
      $("next").onclick = () => {
        page++;
        render();
      };
      function grade(l) {
        for (let q of l)
          if (state.g[q.id] !== "manual") {
            state.g[q.id] = "checked";
            record(q);
          }
        let c = { good: 0, bad: 0, review: 0, blank: 0 };
        l.forEach((q) => c[result(q)]++);
        $("summary").textContent =
          `Kết quả ${l.length} câu: ${c.good} đúng · ${c.bad} sai · ${c.review} cần tự đối chiếu · ${c.blank} bỏ trống.`;
        render();
      }
      $("grade").onclick = () =>
        grade(
          sec === "i"
            ? sheetGroups()[page]?.[1] || []
            : list().slice(page * size, page * size + size),
        );
      $("allgrade").onclick = () => grade(Q);
      $("retry").onclick = () => {
        retry = !retry;
        page = 0;
        $("retry").textContent = retry
          ? "Thoát chế độ ôn sai"
          : "Ôn câu sai / cần tự đối chiếu";
        render();
      };
      $("reset").onclick = () => {
        if (confirm("Xóa tất cả câu trả lời và kết quả?")) {
          state = { a: {}, g: {}, m: {}, h: {} };
          session = null;
          markedOnly = false;
          retry = false;
          page = 0;
          $("summary").textContent = "";
          render();
        }
      };
      $("print").onclick = () => {
        window.print();
      };
      $("printall").onclick = () => {
        if (
          confirm("In toàn bộ " + Q.length + " câu/ô? Tài liệu sẽ rất dài.")
        ) {
          printing = true;
          render();
          window.print();
          printing = false;
          render();
        }
      };
      function record(q) {
        const signature = norm(state.a[q.id]);
        if (!signature) return;
        let h = state.h[q.id] || {
          tries: 0,
          correct: 0,
          last: 0,
          signature: "",
        };
        if (norm(h.signature) !== signature || !h.last) {
          h.tries++;
          if (result(q) === "good") h.correct++;
          h.last = Date.now();
          h.signature = signature;
          state.h[q.id] = h;
        }
      }
      function pool() {
        return Q.filter((q) => q.sec === sec && inScope(q));
      }
      function shuffle(a) {
        for (let i = a.length - 1; i > 0; i--) {
          let j = Math.floor(Math.random() * (i + 1));
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      }
      function startSession(smart) {
        let p = pool(),
          n = +$("drawsize").value;
        if (sec === "i") {
          let groups = sheetGroups(p);
          shuffle(groups);
          if (smart)
            groups.sort(
              (a, b) =>
                Math.max(...b[1].map(priority)) -
                Math.max(...a[1].map(priority)),
            );
          session = [];
          for (const [, qs] of groups) {
            session.push(...qs.map((q) => q.id));
            if (session.length >= n) break;
          }
        } else if (sec === "r") {
          let ids = shuffle([...new Set(p.map((q) => q.passage))]).slice(
            0,
            Math.ceil(n / 10),
          );
          session = p.filter((q) => ids.includes(q.passage)).map((q) => q.id);
        } else {
          shuffle(p);
          if (smart) p.sort((a, b) => priority(b) - priority(a));
          let chosen = p.slice(0, n);
          session = (sec === "g" ? diversity(chosen) : chosen).map((q) => q.id);
        }
        markedOnly = false;
        retry = false;
        page = 0;
        render();
        $("summary").textContent =
          "Lượt luyện tập: " +
          session.length +
          " câu. Tiến độ được lưu chung với ngân hàng.";
      }
      function priority(q) {
        let h = state.h[q.id];
        if (!h) return 2;
        let age = (Date.now() - h.last) / 86400000;
        return (
          (result(q) === "bad" || result(q) === "review" ? 5 : 0) +
          (1 - h.correct / Math.max(1, h.tries)) * 3 +
          Math.min(age, 7) / 7
        );
      }
      $("draw").onclick = () => startSession(false);
      $("smart").onclick = () => startSession(true);
      $("bank").onclick = () => {
        session = null;
        markedOnly = false;
        retry = false;
        page = 0;
        $("summary").textContent = "";
        render();
      };
      $("marks").onclick = () => {
        markedOnly = !markedOnly;
        session = null;
        retry = false;
        page = 0;
        render();
      };
      $("backup").onclick = () => {
        let a = el("a");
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
          let x = JSON.parse(await $("importfile").files[0].text());
          if (
            ![2, 3].includes(x.version) ||
            !x.state ||
            !x.state.a ||
            !x.state.g
          )
            throw Error();
          if (confirm("Thay thế tiến độ hiện tại bằng bản sao lưu?")) {
            state = {
              a: x.state.a,
              g: x.state.g,
              m: x.state.m || {},
              h: x.state.h || {},
            };
            save();
            render();
          }
        } catch (e) {
          alert("File sao lưu không hợp lệ.");
        }
        $("importfile").value = "";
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

      function renderInline() {
        const groups = sheetGroups();
        page = Math.max(0, Math.min(page, Math.max(0, groups.length - 1)));
        $("heading").textContent = names.i;
        $("instruction").textContent = tips.i;
        $("questions").replaceChildren();
        $("nav").replaceChildren();
        document
          .querySelectorAll("#tabs button")
          .forEach((b) => b.classList.toggle("active", b.dataset.sec === sec));
        $("lesson").disabled = false;
        groups.forEach(([tid, qs], i) => {
          let b = el("button", String(i + 1));
          if (qs.every((q) => norm(state.a[q.id]))) b.classList.add("done");
          if (qs.some((q) => state.g[q.id] && result(q) === "bad"))
            b.classList.add("bad");
          if (i === page) b.classList.add("current");
          b.title = DATA.tables.find((t) => t.id === tid)?.title || tid;
          b.onclick = () => {
            page = i;
            render();
          };
          $("nav").append(b);
        });
        $("pageinfo").textContent =
          `Bảng ${groups.length ? page + 1 : 0}/${groups.length} · ${list().length} ô`;
        $("prev").disabled = page === 0;
        $("next").disabled = page + 1 >= groups.length;
        if (!groups.length) {
          $("questions").append(el("p", "Không có ô luyện phù hợp bộ lọc."));
          stats();
          return;
        }
        const [tid, qs] = groups[page],
          t = DATA.tables.find((x) => x.id === tid),
          allowed = new Set(qs.map((q) => q.id));
        const title = el("div", null, "sheethead");
        title.append(
          el("div", `WORKSHEET ${tid} · Bài ${t.lesson}`, "muted"),
          el("h2", t.title),
        );
        $("questions").append(title);
        const tools = el("div", null, "sheettools");
        let check = el("button", "Chấm bảng này", "primary");
        check.onclick = () => grade(qs);
        let reveal = el("button", "Hiện / ẩn đáp án");
        let show = false;
        reveal.onclick = () => {
          show = !show;
          wrap
            .querySelectorAll(".answerhint")
            .forEach((x) => (x.hidden = !show));
        };
        let clear = el("button", "Làm lại bảng", "danger");
        clear.onclick = () => {
          if (confirm("Xóa câu trả lời của các ô đang luyện?")) {
            for (let q of qs) {
              delete state.a[q.id];
              delete state.g[q.id];
              if (state.h[q.id]) state.h[q.id].signature = "";
            }
            render();
          }
        };
        tools.append(check, reveal, clear);
        $("questions").append(tools);
        let info = el(
          "p",
          `${qs.filter((q) => norm(state.a[q.id])).length}/${qs.length} ô đã nhập · ${qs.filter((q) => state.g[q.id] && result(q) === "good").length} đúng đã chấm`,
          "muted",
        );
        $("questions").append(info);
        const wrap = el("div", null, "sheetwrap"),
          table = el("table", null, "gramtable");
        const thead = el("thead"),
          hr = el("tr");
        hr.append(el("th", "Từ gốc / Nghĩa"));
        for (let c of t.columns) {
          let th = el("th");
          th.append(el("b", c.name), el("div", c.formula, "muted"));
          hr.append(th);
        }
        thead.append(hr);
        table.append(thead);
        const body = el("tbody");
        let er = el("tr", null, "example"),
          eh = el("td");
        eh.append(
          el("b", t.example.word),
          el("div", "Mẫu · " + t.example.meaning, "muted"),
        );
        er.append(eh);
        for (let a of t.example.answers) er.append(el("td", a));
        body.append(er);
        for (let r of t.rows) {
          if (!r.cells.some((id) => allowed.has(id))) continue;
          let tr = el("tr"),
            h = el("td");
          h.append(el("b", r.word), el("div", r.meaning, "muted"));
          tr.append(h);
          for (let id of r.cells) {
            let td = el("td"),
              q = byId.get(id);
            if (!allowed.has(id)) {
              td.append(el("span", "—", "muted"));
              tr.append(td);
              continue;
            }
            let inp = el("input");
            inp.type = "text";
            inp.value = state.a[id] || "";
            inp.placeholder = "Nhập…";
            inp.autocomplete = "off";
            inp.setAttribute("aria-label", q.prompt);
            inp.dataset.qid = id;
            let note = el("div", "", "cellnote");
            if (state.g[id]) {
              let rs = result(q);
              if (rs === "good" || rs === "bad") {
                inp.classList.add(rs);
                note.classList.add(rs);
                note.textContent =
                  rs === "good" ? "✓ Đúng" : "Chưa đúng · " + q.ans.join(" / ");
              }
            }
            let hint = el(
              "div",
              "Đáp án: " + q.ans.join(" / "),
              "cellnote answerhint",
            );
            hint.hidden = true;
            inp.oninput = () => {
              answer(q, inp.value);
              inp.classList.remove("good", "bad");
              note.textContent = "";
              info.textContent = `${qs.filter((q) => norm(state.a[q.id])).length}/${qs.length} ô đã nhập`;
            };
            inp.onkeydown = (e) => {
              if (e.key === "Enter" && !e.isComposing) {
                e.preventDefault();
                let ins = [...wrap.querySelectorAll("input[data-qid]")];
                let i = ins.indexOf(inp);
                ins[i + (e.shiftKey ? -1 : 1)]?.focus();
              }
            };
            let mark = el("button", state.m[id] ? "★" : "☆", "markmini");
            mark.title = "Đánh dấu ô";
            mark.onclick = () => {
              state.m[id] = !state.m[id];
              mark.textContent = state.m[id] ? "★" : "☆";
              save();
            };
            td.append(mark, inp, note, hint);
            tr.append(td);
          }
          body.append(tr);
        }
        table.append(body);
        wrap.append(table);
        $("questions").append(wrap);
        stats();
      }
      render();
