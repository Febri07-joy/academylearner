import {SNBT_TRYOUT_DATA} from "./snbt-tryout-data.js";
const ORDER = Object.entries(SNBT_TRYOUT_DATA).map(([key,section])=>({key,...section}));
const SESSION_KEY = 'fjs-snbt-tryout-v1';
const HISTORY_KEY = 'fjs-snbt-tryout-history-v1';
const loadHistory=()=>{try{return JSON.parse(localStorage.getItem(HISTORY_KEY)||'[]')}catch{return []}};
const saveHistory=rows=>{try{localStorage.setItem(HISTORY_KEY,JSON.stringify(rows))}catch{}};
const STORAGE_LABEL = 'Tryout Simulasi FJIS';
let timerId = null;
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const loadSession = () => { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; } };
const saveSession = session => { try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch {} };
const answerArray = value => Array.isArray(value) ? value.map(Number).sort((a,b)=>a-b) : (Number.isInteger(value) ? [value] : []);
const sameAnswer = (selected, expected) => {
  const a = answerArray(selected), b = answerArray(expected);
  return a.length === b.length && a.every((value,index) => value === b[index]);
};
const labels = answer => answerArray(answer).map(index => String.fromCharCode(65 + index)).join(', ') || 'Belum dijawab';
const shuffleFromSets = (sets, count) => {
  const queues = (sets || []).map(set => set.questions || []);
  const result = [];
  for (let round = 0; result.length < count; round++) {
    let found = false;
    for (const queue of queues) {
      if (queue[round] && result.length < count) { result.push(queue[round]); found = true; }
    }
    if (!found) break;
  }
  return result;
};
const prepareSections = () => ORDER.map(section => {
  const questions = section.questions || [];
  if (questions.length !== section.count) throw new Error(section.name+': jumlah soal pada data tryout tidak sesuai dengan count.');
  return {...section, questions};
});
const formatTime = milliseconds => {
  const total = Math.max(0, Math.ceil(milliseconds / 1000));
  const hours = Math.floor(total / 3600), minutes = Math.floor((total % 3600) / 60), seconds = total % 60;
  return [hours, minutes, seconds].map(value => String(value).padStart(2,'0')).join(':');
};
const escapeId = value => String(value).replace(/[^a-z0-9_-]/gi,'-');

export function mountSnbtTryout(deps) {
  const { view, practiceHistory, savePracticeHistory, evaluationNotebook, addAttemptToEvaluations, markActive, recordStudyVisit } = deps;
  if (!view) return;
  let sections;
  try { sections = prepareSections(); }
  catch (error) { view.innerHTML = `<section class="snbt-topic-card"><h2>Tryout belum bisa dibuka</h2><p>${esc(error.message)}</p></section>`; return; }

  const switchToTryout = () => {
    document.body.classList.remove('snbt-home-view');
    document.body.classList.add('snbt-in-learning');
    view.classList.add('active');
    markActive('tryout');
  };
  const totalQuestionCount = sections.reduce((sum,section)=>sum+section.count,0);
  const totalMinutes = Number(sections.reduce((sum,section)=>sum+section.minutes,0).toFixed(1));
  const getSession = () => loadSession();
  const sectionResults = session => session?.results || {};
  const stopTimer = () => { if (timerId) clearInterval(timerId); timerId = null; };
  const summaryRows = () => sections.map(section => `<tr><td>${esc(section.name)}</td><td>${section.count}</td><td>${section.minutes} menit</td><td>${esc(section.note)}</td></tr>`).join('');

  function renderLanding() {
    stopTimer(); switchToTryout();
    const session = getSession();
    if (session?.status === 'running') return renderSection();
    if (session?.status === 'completed') return renderHistory();
    view.innerHTML = `
      <header class="snbt-learning-head snbt-tryout-heading"><span class="eyebrow">SIMULASI UTBK-SNBT</span><h1>Tryout SNBT</h1><p>Simulasi berlangsung berurutan tanpa jeda. Saat waktu subtes habis, jawaban disimpan dan sesi otomatis berpindah ke subtes berikutnya.</p></header>
      <section class="snbt-topic-card snbt-tryout-intro"><div><h2>Siapkan sesi ${totalMinutes} menit</h2><p>Paket Tryout 1 berisi soal baru yang dibuat khusus untuk tryout. Waktu tiap bagian disesuaikan secara proporsional dengan alokasi resmi UTBK-SNBT 2026.</p><p class="snbt-tryout-note"><b>Catatan nilai:</b> hasil 0–1000 adalah skor simulasi FJIS dari proporsi jawaban benar per subtes. Setiap soal berbobot sama; soal pilih-jamak mendapat nilai jika semua kunci dipilih dan tidak ada opsi tambahan. SNPMB tidak memublikasikan rumus konversi skor resmi, jadi angka ini bukan prediksi atau skor resmi UTBK.</p><button class="btn primary" type="button" data-tryout-start>Mulai tryout</button></div></section>
      <section class="snbt-topic-card"><h2>Riwayat nilai tryout</h2><div data-tryout-history></div></section><section class="snbt-topic-card"><h2>Urutan dan waktu pengerjaan</h2><div class="snbt-tryout-table-wrap"><table class="snbt-tryout-table"><thead><tr><th>Subtes</th><th>Soal</th><th>Waktu</th><th>Komponen</th></tr></thead><tbody>${summaryRows()}</tbody><tfoot><tr><th>Total</th><th>${totalQuestionCount}</th><th>${totalMinutes} menit</th><th>Paket berdurasi proporsional</th></tr></tfoot></table></div><p class="snbt-source">Acuan format dan durasi: <a href="https://snpmb.id/fr/" target="_blank" rel="noopener noreferrer">Framework UTBK-SNBT 2026 · SNPMB</a>. Soal tryout adalah latihan orisinal FJIS dari bank soal lokal, bukan soal resmi atau bocoran.</p></section>`;
    markActive('tryout');
    renderHistoryList();
  }

  function renderHistoryList(){const host=view.querySelector('[data-tryout-history]');if(!host)return;const history=loadHistory().slice().reverse();host.innerHTML=history.length?'<div class="snbt-tryout-table-wrap"><table class="snbt-tryout-table"><thead><tr><th>Sesi</th><th>Tanggal</th><th>Skor rata-rata simulasi</th><th>Jumlah benar</th></tr></thead><tbody>'+history.map((row,i)=>'<tr><td>Tryout '+(history.length-i)+'</td><td>'+esc(new Date(row.completedAt).toLocaleString('id-ID'))+'</td><td>'+Number(row.meanScore).toFixed(2)+' / 1000</td><td>'+row.correct+' / '+row.total+'</td></tr>').join('')+'</tbody></table></div>':'<p>Nilai tiap sesi yang selesai akan tersimpan di perangkat ini dan tampil di sini.</p>'}

  function saveCompletedHistory(session){if(session.historySaved)return;const total=sections.reduce((n,x)=>n+x.count,0),correct=sections.reduce((n,x)=>n+(session.results[x.key]?.correct||0),0),meanScore=sections.reduce((n,x)=>n+(session.results[x.key]?.scaledScore||0),0)/sections.length;const row={id:session.id,title:STORAGE_LABEL,startedAt:session.startedAt,completedAt:session.completedAt,total,correct,meanScore:Number(meanScore.toFixed(2)),results:session.results};const history=loadHistory();if(!history.some(item=>item.id===row.id))history.push(row);saveHistory(history.slice(-100));session.historySaved=true;saveSession(session)}

  function renderHistory(){stopTimer();switchToTryout();const history=loadHistory().slice().reverse();const rows=history.map((row,i)=>'<tr><td>Tryout '+(history.length-i)+'</td><td>'+esc(new Date(row.completedAt).toLocaleString('id-ID'))+'</td><td>'+Number(row.meanScore).toFixed(2)+' / 1000</td><td>'+row.correct+' / '+row.total+'</td></tr>').join('');view.innerHTML='<header class="snbt-learning-head snbt-tryout-heading"><span class="eyebrow">RIWAYAT SIMULASI</span><h1>Catatan Tryout</h1><p>Setiap sesi selesai tercatat beserta skor rata-rata dan jumlah jawaban benar. Skor adalah rubrik simulasi FJIS, bukan nilai resmi UTBK.</p><button class="btn primary" data-tryout-new>Mulai tryout baru</button></header><section class="snbt-topic-card"><h2>Nilai tryout tersimpan</h2><div class="snbt-tryout-table-wrap"><table class="snbt-tryout-table"><thead><tr><th>Sesi</th><th>Tanggal</th><th>Skor rata-rata</th><th>Benar</th></tr></thead><tbody>'+(rows||'<tr><td colspan="4">Belum ada sesi tryout selesai.</td></tr>')+'</tbody></table></div></section><p class="snbt-source">Jumlah skor per subtes tetap tersimpan pada Progress SNBT.</p>';markActive('tryout')}

  function startNewSession() {
    stopTimer();
    const now = Date.now();
    const session = {
      id: `tryout-${now}`,
      title: STORAGE_LABEL,
      status: 'running',
      startedAt: new Date(now).toISOString(),
      sectionIndex: 0,
      questionIndex: 0,
      sectionDeadline: now + sections[0].minutes * 60000,
      answers: Object.fromEntries(sections.map(section => [section.key, Array(section.count).fill(null)])),
      results: {}
    };
    saveSession(session);
    renderSection();
  }

  function renderSection() {
    stopTimer(); switchToTryout();
    const session = getSession();
    if (!session || session.status !== 'running') return renderLanding();
    if (session.sectionIndex >= sections.length) { session.status = 'completed'; session.completedAt = new Date().toISOString(); saveSession(session); return renderResults(); }
    const section = sections[session.sectionIndex];
    const index = Math.max(0, Math.min(section.count - 1, Number(session.questionIndex) || 0));
    session.questionIndex = index; saveSession(session);
    const question = section.questions[index];
    const picked = session.answers[section.key]?.[index];
    const selected = Array.isArray(picked) ? picked.map(Number) : (Number.isInteger(picked) ? [picked] : []);
    const isMultiple = Array.isArray(question.answer);
    const choices = (question.choices || []).map((choice, choiceIndex) => `<label class="snbt-tryout-choice"><input type="${isMultiple ? 'checkbox' : 'radio'}" name="tryout-choice" value="${choiceIndex}" data-tryout-answer ${selected.includes(choiceIndex) ? 'checked' : ''}><span class="snbt-tryout-letter">${String.fromCharCode(65+choiceIndex)}</span><span>${esc(choice)}</span></label>`).join('');
    const palette = section.questions.map((_, questionIndex) => {
      const answer = session.answers[section.key]?.[questionIndex];
      const answered = Array.isArray(answer) ? answer.length > 0 : Number.isInteger(answer);
      return `<button type="button" class="snbt-tryout-number${questionIndex===index?' is-current':''}${answered?' is-answered':''}" data-tryout-go="${questionIndex}" aria-label="Buka soal ${questionIndex+1}">${questionIndex+1}</button>`;
    }).join('');
    view.innerHTML = `
      <header class="snbt-learning-head snbt-tryout-heading"><div class="snbt-tryout-heading-row"><div><span class="eyebrow">SUBTES ${session.sectionIndex+1} DARI ${sections.length} · ${esc(section.note)}</span><h1>${esc(section.name)}</h1><p>${section.count} soal · alokasi waktu ${section.minutes} menit.</p></div><div class="snbt-tryout-clock" role="timer" aria-live="off"><small>Sisa waktu subtes</small><b data-tryout-clock>${formatTime(session.sectionDeadline-Date.now())}</b></div></div><div class="snbt-tryout-overall"><span>Urutan subtes</span>${sections.map((item,i)=>`<i class="${i<session.sectionIndex?'is-done':i===session.sectionIndex?'is-active':''}" title="${esc(item.name)}"></i>`).join('')}</div></header>
      <section class="snbt-tryout-workspace"><aside class="snbt-topic-card snbt-tryout-palette"><h2>Navigasi soal</h2><p>${section.count} nomor · ${selected.length ? 'jawaban nomor ini tersimpan' : 'jawab dengan cermat'}</p><div class="snbt-tryout-numbers">${palette}</div><div class="snbt-tryout-legend"><span><i class="is-current"></i>Aktif</span><span><i class="is-answered"></i>Terjawab</span><span><i></i>Belum</span></div></aside>
      <article class="snbt-topic-card snbt-tryout-question"><div class="snbt-tryout-question-head"><span>SOAL ${index+1} / ${section.count}</span><span class="snbt-tryout-kind">${isMultiple?'Pilih semua jawaban yang benar':'Pilih satu jawaban'}</span></div>${question.stimulus?`<div class="snbt-practice-stimulus snbt-tryout-stimulus">${esc(question.stimulus).split('\n').map(paragraph=>`<p>${paragraph}</p>`).join('')}</div>`:''}<h2>${esc(question.q)}</h2><div class="snbt-tryout-choices">${choices}</div><div class="snbt-tryout-controls"><button type="button" class="btn secondary" data-tryout-prev ${index===0?'disabled':''}>← Sebelumnya</button><span>${selected.length?'Jawaban tersimpan otomatis':'Belum dijawab'}</span><button type="button" class="btn secondary" data-tryout-next>${index===section.count-1?'Nomor terakhir':'Berikutnya →'}</button></div><button type="button" class="btn primary snbt-tryout-finish" data-tryout-finish>${session.sectionIndex===sections.length-1?'Selesaikan tryout':'Selesaikan subtes dan lanjut'}</button></article></section>`;
    markActive('tryout');
    startTimer();
  }

  function startTimer() {
    stopTimer();
    timerId = setInterval(() => {
      const session = getSession();
      if (!session || session.status !== 'running') return stopTimer();
      const clock = view.querySelector('[data-tryout-clock]');
      const remaining = session.sectionDeadline - Date.now();
      if (clock) { clock.textContent = formatTime(remaining); clock.classList.toggle('is-urgent', remaining <= 60000); }
      if (remaining <= 0) finishSection(true);
    }, 250);
  }

  function finishSection(auto = false) {
    stopTimer();
    const session = getSession();
    if (!session || session.status !== 'running') return;
    const section = sections[session.sectionIndex];
    const answers = session.answers[section.key] || Array(section.count).fill(null);
    const normalizedAnswers = answers.map((answer,index) => {
      if (Number.isInteger(answer)) return answer;
      if (Array.isArray(answer) && answer.length) return answer;
      return -1;
    });
    const stats = {};
    let correct = 0;
    section.questions.forEach((question,index) => {
      const topic = question.topic || 'Kemampuan umum';
      if (!stats[topic]) stats[topic] = {right:0,count:0};
      stats[topic].count++;
      if (sameAnswer(normalizedAnswers[index],question.answer)) { correct++; stats[topic].right++; }
    });
    const scaledScore = Number((correct / section.count * 1000).toFixed(2));
    const percent = Number((correct / section.count * 100).toFixed(2));
    session.results[section.key] = { correct, total:section.count, percent, scaledScore, answers:normalizedAnswers, completedAt:new Date().toISOString(), timedOut:auto };
    const attempt = {date:new Date().toISOString(),setId:session.id,title:`Tryout SNBT · ${section.name}`,score:correct,total:section.count,percent:Math.round(percent),scaledScore,answers:normalizedAnswers,missed:normalizedAnswers.map((answer,index)=>sameAnswer(answer,section.questions[index].answer)?null:index+1).filter(Boolean),byTopic:stats};
    practiceHistory[section.key] = practiceHistory[section.key] || [];
    practiceHistory[section.key].push(attempt);
    if (practiceHistory[section.key].length > 40) practiceHistory[section.key] = practiceHistory[section.key].slice(-40);
    savePracticeHistory();
    addAttemptToEvaluations(section.key,{id:session.id,title:STORAGE_LABEL},section.questions,normalizedAnswers);
    recordStudyVisit(section.key);
    session.sectionIndex++;
    session.questionIndex = 0;
    if (session.sectionIndex >= sections.length) {
      session.status = 'completed'; session.completedAt = new Date().toISOString(); session.sectionDeadline = null;
      saveCompletedHistory(session); saveSession(session); renderResults(); return;
    }
    session.sectionDeadline = Date.now() + sections[session.sectionIndex].minutes * 60000;
    saveSession(session);
    renderSection();
    if (auto) {
      const notice = document.createElement('p');
      notice.className = 'snbt-tryout-auto-notice';
      notice.setAttribute('role','status');
      notice.textContent = `Waktu ${section.name} habis. Jawaban tersimpan; tryout otomatis lanjut ke ${sections[session.sectionIndex].name}.`;
      view.prepend(notice);
      setTimeout(() => notice.remove(), 6500);
    }
  }

  function renderResults() {
    stopTimer(); switchToTryout();
    const session = getSession();
    if (!session || session.status !== 'completed') return renderLanding();
    const rows = sections.map(section => {
      const result = session.results[section.key] || {correct:0,total:section.count,scaledScore:0,percent:0,answers:Array(section.count).fill(-1)};
      const review = section.questions.map((question,index) => {
        const selected = result.answers[index] ?? -1;
        const correct = sameAnswer(selected,question.answer);
        const options = question.choices.map((choice,choiceIndex) => {
          const isKey = answerArray(question.answer).includes(choiceIndex);
          const isSelected = answerArray(selected).includes(choiceIndex);
          return `<li class="${isKey?'is-key':''}${isSelected&&!isKey?' is-wrong':''}"><span>${String.fromCharCode(65+choiceIndex)}.</span> ${esc(choice)}${isKey?' <b>· Kunci</b>':''}${isSelected&&!isKey?' <b>· Jawabanmu</b>':''}</li>`;
        }).join('');
        return `<article class="snbt-tryout-review ${correct?'is-correct':'is-wrong'}"><div class="snbt-tryout-question-head"><b>Soal ${index+1}</b><span>${correct?'BENAR':'PERLU DITINJAU'}</span></div>${question.stimulus?`<div class="snbt-practice-stimulus"><p>${esc(question.stimulus)}</p></div>`:''}<h3>${esc(question.q)}</h3><p class="snbt-tryout-your-answer">Jawabanmu: <b>${esc(labels(selected))}</b> · Kunci: <b>${esc(labels(question.answer))}</b></p><ol class="snbt-tryout-review-options">${options}</ol><div class="snbt-tryout-explanation"><b>Pembahasan</b><p>${esc(question.explain)}</p></div></article>`;
      }).join('');
      return `<details class="snbt-tryout-result-section"><summary><span>${esc(section.name)}</span><b>${Number(result.scaledScore).toFixed(2)} / 1000</b><small>${result.correct} benar dari ${result.total} · ${Number(result.percent).toFixed(2)}%</small></summary><div class="snbt-tryout-review-list">${review}</div></details>`;
    }).join('');
    const totalCorrect = sections.reduce((sum,section)=>sum+(session.results[section.key]?.correct||0),0);
    const meanScore = sections.reduce((sum,section)=>sum+(session.results[section.key]?.scaledScore||0),0)/sections.length;
    view.innerHTML = `<header class="snbt-learning-head snbt-tryout-heading"><span class="eyebrow">HASIL SIMULASI FJIS</span><h1>Tryout selesai</h1><p>${totalCorrect} jawaban benar dari ${totalQuestionCount} soal · rata-rata simulasi ${meanScore.toFixed(2)} / 1000. Nilai ini merupakan rubrik latihan FJIS, bukan skor resmi UTBK.</p><p>Jawaban per subtes tersimpan di Progress SNBT. Jawaban yang keliru masuk ke Evaluasiku dan dapat dihapus setelah kamu menandai materi terkait sudah dipahami.</p><button class="btn primary" type="button" data-tryout-new>Mulai tryout baru</button></header><section class="snbt-topic-card"><h2>Nilai per subtes dan pembahasan</h2><div class="snbt-tryout-results">${rows}</div></section><p><button class="btn secondary" type="button" data-tryout-history-open>Lihat riwayat nilai tryout</button></p><p class="snbt-source">Paket latihan orisinal FJIS · <a href="https://snpmb.id/fr/" target="_blank" rel="noopener noreferrer">Acuan format dan durasi SNPMB 2026</a>.</p>`;
    markActive('tryout');
  }

  if (!view.dataset.tryoutEventsBound) {
    view.dataset.tryoutEventsBound = 'true';
    view.addEventListener('click', event => {
      const start = event.target.closest('[data-tryout-start]');
      if (start) return startNewSession();
      const historyOpen=event.target.closest('[data-tryout-history-open]');if(historyOpen)return renderHistory();
      const restart = event.target.closest('[data-tryout-new]');
      if (restart) { const session = getSession(); if (session?.status==='running' && !window.confirm('Tryout sedang berjalan. Buat sesi baru dan hapus sesi yang belum selesai?')) return; return startNewSession(); }
      const go = event.target.closest('[data-tryout-go]');
      if (go) { const session=getSession(); if(session?.status==='running'){session.questionIndex=Number(go.dataset.tryoutGo)||0;saveSession(session);renderSection();} return; }
      const prev = event.target.closest('[data-tryout-prev]');
      if (prev) { const session=getSession();if(session?.status==='running'&&session.questionIndex>0){session.questionIndex--;saveSession(session);renderSection();}return; }
      const next = event.target.closest('[data-tryout-next]');
      if (next) { const session=getSession(),section=sections[session?.sectionIndex||0];if(session?.status==='running'&&session.questionIndex<section.count-1){session.questionIndex++;saveSession(session);renderSection();}return; }
      const finish = event.target.closest('[data-tryout-finish]');
      if (finish) { const session=getSession(),section=sections[session?.sectionIndex||0];if(session?.status!=='running')return;const missing=(session.answers[section.key]||[]).filter(answer=>Array.isArray(answer)?!answer.length:!Number.isInteger(answer)).length;if(missing&&!window.confirm(`${missing} soal belum dijawab. Tetap akhiri subtes dan simpan jawaban yang ada?`))return;finishSection(false); }
    });
    view.addEventListener('change', event => {
      const input = event.target.closest('[data-tryout-answer]');
      if (!input) return;
      const session = getSession();
      if (!session || session.status !== 'running') return;
      const section = sections[session.sectionIndex], index = session.questionIndex, question = section.questions[index];
      const oldValue = session.answers[section.key][index];
      if (Array.isArray(question.answer)) {
        const chosen = new Set(Array.isArray(oldValue) ? oldValue : []);
        const value = Number(input.value);
        if (input.checked) chosen.add(value); else chosen.delete(value);
        session.answers[section.key][index] = Array.from(chosen).sort((a,b)=>a-b);
      } else session.answers[section.key][index] = Number(input.value);
      saveSession(session);
      const status = view.querySelector('.snbt-tryout-controls span');
      if (status) status.textContent = 'Jawaban tersimpan otomatis';
      view.querySelectorAll('.snbt-tryout-number')[index]?.classList.add('is-answered');
    });
  }
  renderLanding();
}

