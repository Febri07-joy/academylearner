/* FJIS ACADEMY — TRYOUT KEDINASAN
   110 soal | 100 menit | TWK 30 | TIU 35 | TKP 45
   Mendukung Paket 1 & Paket 2 serta struktur TKP score-per-option / score-array.
*/
(() => {
  "use strict";

  function injectTryoutStyle() {
    if (document.getElementById("fjsTryoutStyle")) return;
    const style = document.createElement("style");
    style.id = "fjsTryoutStyle";
    style.textContent = `
      :root{--fjs-surface:var(--surface,#fff);--fjs-soft:var(--surface-soft,#f6f8f5);--fjs-ink:var(--ink,#18251f);--fjs-muted:var(--muted,#66736c);--fjs-line:var(--line,#dfe7e1);--fjs-green:var(--green,#245b45);--fjs-green-soft:var(--green-soft,#e8f2eb);--fjs-shadow:var(--shadow,0 12px 30px rgba(27,54,40,.08));}
      #questionArea{min-width:0;padding:clamp(17px,3vw,28px);border:1px solid var(--fjs-line);border-radius:21px;background:var(--fjs-surface);color:var(--fjs-ink);box-shadow:var(--fjs-shadow);}
      .question-meta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:13px;color:var(--fjs-muted);font-size:12px;font-weight:800;}
      .question-meta span:first-child{padding:6px 10px;border-radius:999px;background:var(--fjs-green-soft);color:var(--fjs-green);letter-spacing:.06em;}
      #questionArea h2{margin:0;padding:clamp(15px,3vw,23px);border:1px solid var(--fjs-line);border-left:4px solid var(--fjs-green);border-radius:16px;background:var(--fjs-soft);color:var(--fjs-ink);font-size:clamp(16px,2.1vw,19px);line-height:1.75;letter-spacing:0;white-space:pre-line;overflow-wrap:anywhere;}
      #fjsOptions{display:grid;gap:10px;margin-top:17px;}
      #fjsOptions .option{display:flex;align-items:flex-start;gap:12px;width:100%;min-height:56px;padding:13px 14px;border:1px solid var(--fjs-line);border-radius:15px;background:var(--fjs-surface);color:var(--fjs-ink);text-align:left;line-height:1.6;cursor:pointer;box-shadow:0 3px 10px rgba(25,55,39,.04);transition:background .16s,border-color .16s,box-shadow .16s,transform .16s;}
      #fjsOptions .option>strong{display:grid;place-items:center;flex:0 0 30px;width:30px;height:30px;border:1px solid var(--fjs-line);border-radius:50%;background:var(--fjs-soft);color:var(--fjs-green);font-size:13px;font-weight:900;}
      #fjsOptions .option>span{flex:1;min-width:0;overflow-wrap:anywhere;}
      #fjsOptions .option:hover{border-color:var(--fjs-green);background:var(--fjs-green-soft);transform:translateY(-1px);}
      #fjsOptions .option.selected{border:2px solid var(--fjs-green);padding:12px 13px;background:var(--fjs-green-soft);box-shadow:0 0 0 3px color-mix(in srgb,var(--fjs-green) 12%,transparent);font-weight:650;}
      #fjsOptions .option.selected>strong{border-color:var(--fjs-green);background:var(--fjs-green);color:#fff;}
      body.fjis-dark #fjsOptions .option.selected>strong{color:#142219;}
      .question-grid{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:6px;width:100%;margin:0 0 12px;padding:12px;border:1px solid var(--fjs-line);border-radius:16px;background:var(--fjs-surface);box-shadow:var(--fjs-shadow);}
      .question-number{min-width:0;min-height:38px;padding:4px;border:1px solid var(--fjs-line);border-radius:10px;background:var(--fjs-soft);color:var(--fjs-ink);font-size:12px;font-weight:750;cursor:pointer;}
      .question-number.current{outline:2px solid var(--fjs-green);outline-offset:1px;color:var(--fjs-green);}.question-number.answered{background:var(--fjs-green-soft);border-color:var(--fjs-green);color:var(--fjs-green);}.question-number.unanswered{color:var(--fjs-muted);}
      .nav-buttons,.fjs-finish-bar{display:flex;justify-content:space-between;gap:10px;margin:14px 0 18px;}.fjs-finish-bar{justify-content:flex-end;}
      #fjsFinishBtn{min-height:46px;border:0;border-radius:13px;padding:11px 17px;background:linear-gradient(135deg,var(--fjs-green),var(--green-2,#397458));color:#fff;font-weight:800;cursor:pointer;}
      #fjsResultScreen{margin:16px 0 40px;padding:0;border:0;border-radius:20px;background:transparent;color:var(--fjs-ink);scroll-margin-top:80px;}.fjs-result-card{padding:clamp(16px,3vw,26px);border:1px solid var(--fjs-line);border-radius:21px;background:var(--fjs-surface);color:var(--fjs-ink);box-shadow:var(--fjs-shadow);}
      .fjs-score-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:16px 0;}.fjs-score-grid>div{padding:13px;border:1px solid var(--fjs-line);border-radius:14px;background:var(--fjs-soft);color:var(--fjs-muted);text-align:center;}.fjs-score-grid b,.fjs-score-grid strong{display:block;color:var(--fjs-ink);}.fjs-score-grid strong{margin-top:4px;font-size:20px;}
      .fjs-review-shell{margin-top:22px;padding-top:18px;border-top:1px solid var(--fjs-line);}.fjs-review-heading{display:flex;justify-content:space-between;align-items:end;gap:10px;margin-bottom:12px;}.fjs-review-heading h3{margin:0;color:var(--fjs-ink);}.fjs-review-heading p{margin:3px 0 0;color:var(--fjs-muted);font-size:12px;}
      .fjs-review-jump{display:flex;align-items:center;gap:7px;}.fjs-review-jump label{color:var(--fjs-muted);font-size:12px;font-weight:700;}.fjs-review-jump input{width:76px;min-height:40px;padding:7px 9px;border:1px solid var(--fjs-line);border-radius:11px;background:var(--fjs-soft);color:var(--fjs-ink);font:inherit;}.fjs-review-jump button,.fjs-review-step{min-height:40px;padding:8px 12px;border:1px solid var(--fjs-line);border-radius:11px;background:var(--fjs-surface);color:var(--fjs-ink);font-weight:750;cursor:pointer;}
      .fjs-review-numbers{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:6px;max-height:178px;overflow:auto;padding:2px 4px 8px 2px;border-bottom:1px solid var(--fjs-line);overscroll-behavior:contain;}.fjs-review-number{min-width:0;min-height:35px;border:1px solid var(--fjs-line);border-radius:9px;background:var(--fjs-soft);color:var(--fjs-muted);font-size:11px;font-weight:750;cursor:pointer;}.fjs-review-number.is-current{outline:2px solid var(--fjs-green);color:var(--fjs-green);}.fjs-review-number.is-correct{background:var(--fjs-green-soft);border-color:var(--fjs-green);color:var(--fjs-green);}.fjs-review-number.is-wrong{border-color:#d58078;background:color-mix(in srgb,#d58078 13%,var(--fjs-surface));color:var(--danger,#a53e36);}.fjs-review-number.is-blank{border-style:dashed;}
      .fjs-review-card{margin-top:14px;padding:clamp(15px,3vw,22px);border:1px solid var(--fjs-line);border-radius:17px;background:var(--fjs-soft);color:var(--fjs-ink);}.fjs-review-card h4{margin:0 0 12px;font-size:16px;line-height:1.45;}.fjs-review-status{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px;}.fjs-review-chip{padding:5px 9px;border:1px solid var(--fjs-line);border-radius:999px;background:var(--fjs-surface);color:var(--fjs-muted);font-size:11px;font-weight:800;}.fjs-review-chip.is-correct{color:var(--fjs-green);border-color:var(--fjs-green);background:var(--fjs-green-soft);}
      .fjs-review-choices{display:grid;gap:7px;margin:14px 0;}.fjs-review-choice{display:flex;align-items:flex-start;gap:9px;padding:10px 11px;border:1px solid var(--fjs-line);border-radius:12px;background:var(--fjs-surface);color:var(--fjs-ink);font-size:13px;line-height:1.55;}.fjs-review-choice>b{display:grid;place-items:center;flex:0 0 25px;height:25px;border-radius:50%;background:var(--fjs-soft);color:var(--fjs-green);font-size:11px;}.fjs-review-choice.is-correct{border-color:var(--fjs-green);background:var(--fjs-green-soft);}.fjs-review-choice.is-selected{box-shadow:inset 0 0 0 1px var(--fjs-green);}.fjs-review-choice small,.fjs-review-choice strong{display:block;margin-top:3px;color:var(--fjs-muted);font-size:11px;}
      .fjs-explanation{margin-top:14px;padding:13px 14px;border-left:3px solid var(--gold,#d5ad62);border-radius:0 12px 12px 0;background:var(--fjs-surface);color:var(--fjs-ink);line-height:1.7;}.fjs-review-controls{display:flex;justify-content:space-between;gap:9px;margin-top:14px;}.fjs-review-controls button:disabled{opacity:.45;cursor:not-allowed;}.fjs-hidden,.hidden{display:none!important;}
      @media(max-width:700px){.question-grid{grid-template-columns:repeat(8,minmax(0,1fr));gap:5px;padding:10px}.fjs-score-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}
      @media(max-width:520px){#questionArea{padding:15px;border-radius:17px}.question-meta{font-size:11px}#questionArea h2{padding:14px;border-radius:14px;font-size:16px;line-height:1.7}#fjsOptions{gap:8px;margin-top:14px}#fjsOptions .option{min-height:52px;padding:11px;border-radius:13px;font-size:14px}#fjsOptions .option.selected{padding:10px}.question-grid{grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;padding:9px}.question-number{min-height:35px;font-size:11px}.fjs-review-heading{align-items:flex-start;flex-direction:column}.fjs-review-jump{width:100%}.fjs-review-jump label{flex:1}.fjs-review-numbers{grid-template-columns:repeat(7,minmax(0,1fr));max-height:156px;gap:5px}.fjs-review-number{min-height:34px}.fjs-review-card{padding:14px}.fjs-review-controls button{flex:1;padding:8px 6px;font-size:12px}}
    `;
    document.head.appendChild(style);
  }
  const TOTAL_TIME = 100 * 60;
  const EXPECTED = { TWK: 30, TIU: 35, TKP: 45 };
  const LETTERS = ["A", "B", "C", "D", "E"];

  let questions = [], answers = [], current = 0;
  let remaining = TOTAL_TIME, timer = null, started = false, finished = false;
  let reviewCurrent = 0;

  const $ = id => document.getElementById(id);
  const find = (...ids) => ids.map($).find(Boolean) || null;

  function activePackage() {
    return String(
      window.FJIS_ACTIVE_PACKAGE ??
      window.FJIS_TRYOUT_PACKAGE ??
      window.ACTIVE_TRYOUT_PACKAGE ??
      window.TRYOUT_PACKAGE ??
      ""
    ).toUpperCase().replace(/\s+/g, "");
  }

  function bank(section) {
    const p = activePackage();
    const names = p.includes("2")
      ? { TWK: ["TWK_PAKET2"], TIU: ["TIU_PAKET2"], TKP: ["TKP_PAKET2"] }
      : p.includes("1")
        ? { TWK: ["TWK_QUESTIONS"], TIU: ["TIU_QUESTIONS"], TKP: ["TKP_QUESTIONS"] }
        : {
            TWK: ["TWK_QUESTIONS", "TWK_PAKET2"],
            TIU: ["TIU_QUESTIONS", "TIU_PAKET2"],
            TKP: ["TKP_QUESTIONS", "TKP_PAKET2"]
          };
    for (const key of names[section]) if (Array.isArray(window[key])) return window[key];
    return null;
  }

  function normalizeOptions(raw) {
    if (Array.isArray(raw)) {
      return raw.map((o, i) => {
        if (typeof o === "string") return { k: LETTERS[i], t: o, score: null };
        if (!o || typeof o !== "object") return null;
        return {
          k: String(o.k ?? o.key ?? o.label ?? LETTERS[i]).toUpperCase(),
          t: String(o.t ?? o.text ?? o.value ?? o.option ?? o.labelText ?? ""),
          score: o.score ?? o.scoring ?? o.nilai ?? o.weight ?? null,
          image: o.image ?? o.imageUrl ?? o.img ?? o.src ?? o.svg ?? o.figure ?? o.visual ?? null
        };
      });
    }
    if (raw && typeof raw === "object") {
      return LETTERS.map(k => {
        const o = raw[k];
        if (typeof o === "string") return { k, t: o, score: null };
        if (o && typeof o === "object") return {
          k,
          t: String(o.t ?? o.text ?? o.value ?? ""),
          score: o.score ?? o.scoring ?? o.nilai ?? o.weight ?? null,
          image: o.image ?? o.imageUrl ?? o.img ?? o.src ?? o.svg ?? o.figure ?? o.visual ?? null
        };
        return { k, t: "", score: null };
      });
    }
    return [];
  }

  function normalizeQuestion(q, section, index) {
    const options = normalizeOptions(q?.options ?? q?.choices ?? q?.answers);
    const optionScores = options.map(o => o?.score == null ? null : Number(o.score));
    const rawScore = q?.score ?? q?.scores ?? q?.scoring ?? q?.nilai ?? q?.weights ?? null;
    return {
      ...q,
      id: q?.id || `${section}-${String(index + 1).padStart(3, "0")}`,
      section,
      question: String(q?.question ?? q?.text ?? ""),
      options,
      correct: String(q?.correct ?? q?.answer ?? "").toUpperCase(),
      explanation: String(q?.explanation ?? q?.pembahasan ?? ""),
      score: Array.isArray(rawScore) ? rawScore.map(Number) : (section === "TKP" ? optionScores : null),
      image: q?.image ?? q?.imageUrl ?? q?.img ?? q?.src ?? q?.svg ?? q?.figure ?? q?.visual ?? null
    };
  }

  function loadBanks() {
    const twk = bank("TWK"), tiu = bank("TIU"), tkp = bank("TKP");
    if (!twk || !tiu || !tkp) throw new Error("Bank soal belum lengkap.");
    if (twk.length !== 30 || tiu.length !== 35 || tkp.length !== 45) {
      throw new Error(`Jumlah bank tidak sesuai. TWK=${twk.length}, TIU=${tiu.length}, TKP=${tkp.length}.`);
    }
    questions = [
      ...twk.map((q,i) => normalizeQuestion(q,"TWK",i)),
      ...tiu.map((q,i) => normalizeQuestion(q,"TIU",i)),
      ...tkp.map((q,i) => normalizeQuestion(q,"TKP",i))
    ];
    answers = Array(questions.length).fill(null);

    const invalid = [];
    questions.forEach(q => {
      if (q.options.length !== 5) invalid.push(`${q.id}: opsi=${q.options.length}`);
      if (q.section === "TKP") {
        if (!Array.isArray(q.score) || q.score.length !== 5 || q.score.some(v => ![1,2,3,4,5].includes(Number(v)))) {
          invalid.push(`${q.id}: score TKP tidak valid`);
        }
      } else if (!LETTERS.includes(q.correct)) {
        invalid.push(`${q.id}: kunci=${q.correct}`);
      }
    });
    if (invalid.length) throw new Error("Format soal tidak valid:\n" + invalid.slice(0,20).join("\n"));
    console.log(`[FJIS] Tryout siap: 30 TWK + 35 TIU + 45 TKP = 110`);
  }

  function esc(s) {
    return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");
  }
  function visual(v) {
    if (typeof v !== "string" || !v.trim()) return "";
    const x = v.trim();
    if (x.startsWith("<svg")) return `<div class="tryout-visual">${x}</div>`;
    if (/^https?:\/\//i.test(x) || /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(x)) return `<div class="tryout-visual"><img src="${esc(x)}" alt="Visual soal"></div>`;
    return "";
  }

  function setupExistingUI() {
    const root = find("questionArea","questionContainer","questionsContainer","question-area","soalContainer");
    if (!root) return false;

    // Pakai struktur HTML yang sudah ada; jangan mengganti seluruh halaman.
    let grid = $("questionGrid");
    if (!grid) {
      grid = document.createElement("div"); grid.id = "questionGrid"; grid.className = "question-grid";
      root.parentNode?.insertBefore(grid, root);
    }
    return true;
  }

  function renderTabs() {
    const tabs = $("sectionTabs");
    if (!tabs) return;
    tabs.innerHTML = "";
    ["TWK","TIU","TKP"].forEach(section => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = section;
      b.className = "section-tab" + (questions[current]?.section === section ? " active" : "");
      b.onclick = () => {
        const i = questions.findIndex(q => q.section === section);
        if (i >= 0) { current = i; render(); }
      };
      tabs.appendChild(b);
    });
  }

  function renderNavigator() {
    const grid = $("questionGrid") || $("questionNavigator");
    if (!grid) return;
    grid.innerHTML = "";
    questions.forEach((q,i) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = i + 1;
      b.className = "question-number";
      if (i === current) b.classList.add("current");
      if (answers[i] !== null) b.classList.add("answered");
      else b.classList.add("unanswered");
      b.title = `${q.section} — ${q.id}`;
      b.onclick = () => { current = i; render(); };
      grid.appendChild(b);
    });
  }

  function renderQuestion() {
    const q = questions[current];
    const root = find("questionArea","questionContainer","questionsContainer","question-area","soalContainer");
    if (!q || !root) return;

    root.innerHTML = `
      <div class="question-meta"><span>${q.section}</span><span>Soal ${current + 1} dari ${questions.length}</span></div>
      <h2>${esc(q.question)}</h2>
      ${visual(q.image)}
      <div id="fjsOptions"></div>`;

    const options = $("fjsOptions");
    q.options.forEach(o => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "option" + (answers[current] === o.k ? " selected" : "");
      b.innerHTML = `<strong>${esc(o.k)}.</strong><span>${esc(o.t)}${visual(o.image)}</span>`;
      b.onclick = () => { answers[current] = o.k; render(); };
      options.appendChild(b);
    });

    const prev = find("prevBtn","fjsPrev");
    const next = find("nextBtn","fjsNext");
    if (prev) { prev.disabled = current === 0; prev.onclick = () => { if (current > 0) { current--; render(); } }; }
    if (next) {
      next.textContent = current === questions.length - 1 ? "Selesai" : "Selanjutnya →";
      next.onclick = () => current === questions.length - 1 ? finish(false) : (current++, render());
    }

    let finishBar = $("fjsFinishBar");
    if (!finishBar) {
      finishBar = document.createElement("div");
      finishBar.id = "fjsFinishBar";
      finishBar.className = "fjs-finish-bar";
      root.parentNode?.insertBefore(finishBar, root.nextSibling);
    }
    let finishButton = $("fjsFinishBtn");
    if (!finishButton) {
      finishButton = document.createElement("button");
      finishButton.id = "fjsFinishBtn";
      finishButton.type = "button";
      finishButton.textContent = "Selesai & Lihat Hasil";
      finishBar.appendChild(finishButton);
    }
    finishButton.disabled = finished;
    finishButton.onclick = (ev) => { ev.preventDefault(); ev.stopPropagation(); finish(false); };

    renderNavigator(); renderTabs(); updateProgress();
  }

  function render() { renderQuestion(); }

  function updateProgress() {
    const n = answers.filter(v => v !== null).length;
    const blank = questions.length - n;
    ["answeredCount","jumlahTerjawab"].forEach(id => { if ($(id)) $(id).textContent = n; });
    ["unansweredCount","jumlahBelumDijawab"].forEach(id => { if ($(id)) $(id).textContent = blank; });
    if ($("progressText")) $("progressText").textContent = `${n}/${questions.length}`;
  }

  function updateTimer() {
    const m = Math.floor(Math.max(0,remaining)/60), s = Math.max(0,remaining)%60;
    const text = `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
    ["timer","timerDisplay","countdown"].forEach(id => { if ($(id)) $(id).textContent = text; });
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
      if (!started || finished) return;
      remaining--; updateTimer();
      if (remaining <= 0) finish(true);
    },1000);
  }

  function sectionScore(section) {
    let score = 0;
    questions.forEach((q,i) => {
      if (q.section !== section || answers[i] == null) return;
      if (section === "TKP") {
        const idx = q.options.findIndex(o => o.k === answers[i]);
        if (idx >= 0) score += Number(q.score[idx]) || 0;
      } else if (answers[i] === q.correct) score += 5;
    });
    return score;
  }

  function resultData() {
    const twk = sectionScore("TWK"), tiu = sectionScore("TIU"), tkp = sectionScore("TKP");
    return {
      twk, tiu, tkp, total: twk + tiu + tkp,
      correctTWK: questions.filter((q,i) => q.section === "TWK" && answers[i] === q.correct).length,
      correctTIU: questions.filter((q,i) => q.section === "TIU" && answers[i] === q.correct).length,
      answered: answers.filter(v => v !== null).length,
      blank: answers.filter(v => v === null).length
    };
  }

  function finish(auto) {
    if (finished) return;
    finished = true; clearInterval(timer);
    const r = resultData();
    const questionRoot = find("questionArea","questionContainer","questionsContainer","question-area","soalContainer");
    const navRoot = $("questionGrid");
    const tabs = $("sectionTabs");
    const finishBar = $("fjsFinishBar");
    if (questionRoot) questionRoot.classList.add("fjs-hidden");
    if (navRoot) navRoot.classList.add("fjs-hidden");
    if (tabs) tabs.classList.add("fjs-hidden");
    if (finishBar) finishBar.classList.add("fjs-hidden");
    const questionControls = document.querySelector(".nav-buttons");
    if (questionControls) questionControls.classList.add("fjs-hidden");

    // Selalu buat layar hasil sendiri agar tidak bergantung pada ID HTML tertentu.
    let root = $("fjsResultScreen");
    if (!root) {
      root = document.createElement("section");
      root.id = "fjsResultScreen";
      root.className = "fjs-result-screen";
      const host = questionRoot?.parentNode || document.querySelector("main") || document.body;
      host.appendChild(root);
    }
    root.classList.remove("fjs-hidden");
    root.style.display = "block";
    root.innerHTML = `<div class="fjs-result-card"><h2>Hasil Tryout</h2>
      <p>${auto ? "Waktu habis. Jawaban dikumpulkan otomatis." : "Tryout selesai."}</p>
      <div class="fjs-score-grid">
        <div><b>TWK</b><strong>${r.twk}/150</strong></div>
        <div><b>TIU</b><strong>${r.tiu}/175</strong></div>
        <div><b>TKP</b><strong>${r.tkp}/225</strong></div>
        <div><b>Total</b><strong>${r.total}/550</strong></div>
      </div>
      <p>Terjawab: <b>${r.answered}</b> · Kosong: <b>${r.blank}</b></p>
      <div id="fjsReview"></div></div>`;
    renderReview($("fjsReview"));
    root.scrollIntoView({behavior:"smooth",block:"start"});
    console.log("[FJIS] Tryout selesai:", r);
    document.dispatchEvent(new CustomEvent("fjs:tryoutFinished", {detail:{result:r,questions,answers}}));
  }

  function renderReview(root, requestedIndex = reviewCurrent) {
    if (!root || !questions.length) return;
    reviewCurrent = Math.max(0, Math.min(questions.length - 1, Number(requestedIndex) || 0));
    const i = reviewCurrent, q = questions[i], selected = answers[i] || "", selectedOption = q.options.find(o => o.k === selected);
    const correct = q.section === "TKP" ? null : selected === q.correct;
    const statusText = q.section === "TKP" ? (selectedOption ? `Skor pilihan: ${Number(selectedOption.score ?? q.score[q.options.indexOf(selectedOption)] ?? 0)}/5` : "Belum dijawab") : (!selected ? "Belum dijawab" : correct ? "Jawaban benar" : "Jawaban belum tepat");
    const numberButtons = questions.map((item,index) => {
      const answer = answers[index] || "", right = item.section !== "TKP" && answer === item.correct;
      const state = !answer ? "is-blank" : item.section === "TKP" ? "is-answered" : right ? "is-correct" : "is-wrong";
      return `<button type="button" class="fjs-review-number ${state}${index === i ? " is-current" : ""}" data-review-index="${index}" aria-label="Buka pembahasan nomor ${index+1}" aria-current="${index === i}">${index+1}</button>`;
    }).join("");
    const choices = q.options.map(option => {
      const isSelected = option.k === selected, isCorrect = q.section !== "TKP" && option.k === q.correct, n = q.options.indexOf(option);
      const score = q.section === "TKP" ? `<strong>Skor pilihan: ${Number(option.score ?? q.score[n] ?? 0)}/5</strong>` : "";
      const tags = [isSelected ? "Pilihan Anda" : "",isCorrect ? "Kunci jawaban" : ""].filter(Boolean).join(" · ");
      return `<div class="fjs-review-choice${isSelected ? " is-selected" : ""}${isCorrect ? " is-correct" : ""}"><b>${esc(option.k)}</b><span>${esc(option.t)}${score}${tags ? `<small>${esc(tags)}</small>` : ""}${visual(option.image)}</span></div>`;
    }).join("");
    root.innerHTML = `<div class="fjs-review-shell"><div class="fjs-review-heading"><div><h3>Pembahasan per soal</h3><p>Pilih nomor untuk membuka pembahasan tanpa menggulir daftar panjang.</p></div><div class="fjs-review-jump"><label for="fjsReviewJump">Lompat ke nomor</label><input id="fjsReviewJump" type="number" min="1" max="${questions.length}" value="${i+1}" inputmode="numeric"><button id="fjsReviewGo" type="button">Buka</button></div></div><div class="fjs-review-numbers" aria-label="Navigasi pembahasan nomor soal">${numberButtons}</div><article class="fjs-review-card" aria-live="polite"><div class="fjs-review-status"><span class="fjs-review-chip">${esc(q.section)} · ${i+1}/${questions.length}</span><span class="fjs-review-chip${correct ? " is-correct" : ""}">${esc(statusText)}</span></div><h4>${esc(q.question)}</h4><div class="fjs-review-choices">${choices}</div><div class="fjs-explanation"><strong>Pembahasan</strong><br>${q.explanation ? esc(q.explanation) : "Pembahasan untuk soal ini belum tersedia."}</div><div class="fjs-review-controls"><button type="button" class="fjs-review-step" id="fjsReviewPrev" ${i===0 ? "disabled" : ""}>← Sebelumnya</button><button type="button" class="fjs-review-step" id="fjsReviewNext" ${i===questions.length-1 ? "disabled" : ""}>Berikutnya →</button></div></article></div>`;
    const panel = root.querySelector(".fjs-review-numbers");
    panel?.querySelectorAll("[data-review-index]").forEach(button => button.addEventListener("click", () => { const top=panel.scrollTop; renderReview(root,Number(button.dataset.reviewIndex)); const nextPanel=root.querySelector(".fjs-review-numbers"); if(nextPanel) nextPanel.scrollTop=top; }));
    const input=$("fjsReviewJump"), go=$("fjsReviewGo");
    const jump=()=>{const n=Number(input?.value); if(Number.isInteger(n)&&n>=1&&n<=questions.length) renderReview(root,n-1); else if(input) input.value=String(i+1);};
    go?.addEventListener("click",jump); input?.addEventListener("keydown",event=>{if(event.key==="Enter")jump();});
    $("fjsReviewPrev")?.addEventListener("click",()=>renderReview(root,i-1)); $("fjsReviewNext")?.addEventListener("click",()=>renderReview(root,i+1));
  }
  function exposeAPI() {
    window.FJIS_TRYOUT = {
      start() {
        if (started) return;
        started = true; finished = false; current = 0; remaining = TOTAL_TIME;
        updateTimer(); render(); startTimer();
      },
      submit() { finish(false); },
      getState() { return {current,remaining,started,finished,answers:[...answers],total:questions.length}; }
    };
  }

  function init() {
    try {
      injectTryoutStyle();
      loadBanks();
      if (!setupExistingUI()) {
        // Fallback jika HTML belum memiliki questionArea.
        const host = document.querySelector("main") || document.body;
        const root = document.createElement("div"); root.id = "questionArea"; host.appendChild(root);
        setupExistingUI();
      }
      exposeAPI();
      const submit = find("finishBtn","submitBtn","submitButton","btnSubmit");
      if (submit) submit.onclick = () => finish(false);
      const start = find("startBtn","startButton","btnStart");
      if (start) start.onclick = () => window.FJIS_TRYOUT.start();
      window.FJIS_TRYOUT.start();
    } catch (err) {
      console.error("[FJIS] Gagal memuat tryout:", err);
      const box = $("fjsEngineError") || document.createElement("div");
      box.id = "fjsEngineError";
      box.innerHTML = `<strong>Tryout gagal dimuat.</strong><pre>${esc(err.message)}</pre>`;
      if (!box.parentNode) document.body.prepend(box);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();

