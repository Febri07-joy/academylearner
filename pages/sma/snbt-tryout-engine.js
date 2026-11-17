import {SNBT_TRYOUT_DATA} from "./snbt-tryout-data.js";
import {SNBT_TRYOUT_DATA_PAKET2} from "./snbt-tryout-paket2-data.js";
import {SNBT_TRYOUT_DATA, SNBT_TRYOUT_DATA_PAKET2} from "./snbt-tryout-data.js";

const SESSION_KEY = 'fjs-snbt-tryout-v4';
const HISTORY_KEY = 'fjs-snbt-tryout-history-v4';
const PACKAGE_DEFS = [
  { id: 'paket-1', title: 'Paket 1', available: true, data: SNBT_TRYOUT_DATA },
  { id: 'paket-2', title: 'Paket 2', available: true, data: SNBT_TRYOUT_DATA_PAKET2 },
  { id: 'paket-3', title: 'Paket 3', available: false, data: null }
];
const loadHistory=()=>{try{return JSON.parse(localStorage.getItem(HISTORY_KEY)||'[]')}catch{return []}};
const saveHistory=rows=>{try{localStorage.setItem(HISTORY_KEY,JSON.stringify(rows))}catch{}};
let timerId = null;
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const loadSession = () => { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; } };
const saveSession = session => { try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch {} };
const answerArray = value => Array.isArray(value) ? value.map(Number).sort((a,b)=>a-b) : (Number.isInteger(value) ? [value] : []);
const sameAnswer = (selected, expected) => {const a=answerArray(selected),b=answerArray(expected);return a.length===b.length&&a.every((value,index)=>value===b[index])};
const labels = answer => answerArray(answer).map(index=>String.fromCharCode(65+index)).join(', ')||'Belum dijawab';
const prepareSections = data => Object.entries(data||{}).map(([key,section])=>{const questions=section.questions||[];if(questions.length!==section.count)throw new Error(section.name+': jumlah soal pada data tryout tidak sesuai dengan count.');return {...section,key,questions}});
const renderStimulus = question => question.stimulusHtml || (question.stimulus ? String(question.stimulus).split(/\n\s*\n/).filter(Boolean).map(paragraph=>'<p>'+esc(paragraph.trim())+'</p>').join('') : '');
const formatTime = milliseconds => {const total=Math.max(0,Math.ceil(milliseconds/1000)),hours=Math.floor(total/3600),minutes=Math.floor((total%3600)/60),seconds=total%60;return [hours,minutes,seconds].map(value=>String(value).padStart(2,'0')).join(':')};

export function mountSnbtTryout(deps) {
  const {view,practiceHistory,savePracticeHistory,addAttemptToEvaluations,markActive,recordStudyVisit}=deps;
  if(!view)return;
  const switchToTryout=()=>{document.body.classList.remove('snbt-home-view');document.body.classList.add('snbt-in-learning');view.classList.add('active');markActive('tryout')};
  const stopTimer=()=>{if(timerId)clearInterval(timerId);timerId=null};
  const getSession=()=>{const session=loadSession();if(session?.status==='running'&&!session.packageId)session.packageId='paket-1';return session};
  const packageFor=id=>PACKAGE_DEFS.find(item=>item.id===id);
  const sectionsFor=id=>{const item=packageFor(id);return item?.available?prepareSections(item.data):[]};
  const sectionSummary=sections=>sections.map(section=>'<tr><td>'+esc(section.name)+'</td><td>'+section.count+'</td><td>'+section.minutes+' menit</td><td>'+esc(section.note)+'</td></tr>').join('');
  const packageCounts=sections=>({questions:sections.reduce((sum,item)=>sum+item.count,0),minutes:Number(sections.reduce((sum,item)=>sum+item.minutes,0).toFixed(1))});

  function renderLanding(){
    stopTimer();switchToTryout();
    const session=getSession(),active=session?.status==='running',history=loadHistory().slice().reverse();
    let cards='';
    PACKAGE_DEFS.forEach(item=>{
      if(!item.available){cards+='<article class="snbt-tryout-package is-locked"><span class="snbt-tryout-package-label">'+esc(item.title)+'</span><h2>'+esc(item.title)+'</h2><p>Paket soal berbeda sedang disiapkan. Paket ini belum bisa dimulai.</p><span class="snbt-tryout-package-state">SEGERA</span></article>';return}
      const sections=sectionsFor(item.id),counts=packageCounts(sections),recent=history.find(row=>row.packageId===item.id);
      cards+='<article class="snbt-tryout-package is-ready"><span class="snbt-tryout-package-label">PAKET LATIHAN · 7 SUBTES</span><h2>'+esc(item.title)+'</h2><p>'+counts.questions+' soal · '+counts.minutes+' menit · semua subtes berurutan.</p>'+(recent?'<p class="snbt-tryout-package-last">Percobaan terakhir: '+Number(recent.meanScore||0).toFixed(2)+'/1000</p>':'<p class="snbt-tryout-package-last">Belum pernah dikerjakan</p>')+(active?'<button class="btn primary" type="button" data-tryout-resume>Lanjutkan tryout yang berjalan</button>':'<button class="btn primary" type="button" data-tryout-start="'+item.id+'">Mulai '+esc(item.title)+'</button>')+'</article>';
    });
    const first=sectionsFor('paket-1'),counts=packageCounts(first),historyRows=history.slice(0,6).map((row,index)=>'<tr><td>'+esc(row.title||('Paket '+(index+1)))+'</td><td>'+esc(new Date(row.completedAt).toLocaleString('id-ID'))+'</td><td>'+Number(row.meanScore||0).toFixed(2)+'/1000</td><td>'+row.correct+'/'+row.total+'</td><td><button class="snbt-tryout-history-open" type="button" data-open-tryout-history="'+esc(row.id)+'">Lihat hasil</button></td></tr>').join('');
    view.innerHTML='<header class="snbt-learning-head snbt-tryout-heading"><span class="eyebrow">SIMULASI UTBK-SNBT</span><h1>Pilih Paket Tryout</h1><p>Timer baru berjalan setelah kamu menekan tombol mulai. Setiap paket berisi simulasi tujuh subtes berurutan, nilai per subtes, pembahasan, dan catatan evaluasi.</p></header>'+(active?'<section class="snbt-tryout-resume-note"><b>Tryout sedang berjalan.</b> Timer dan jawabanmu tersimpan di perangkat ini. Tekan lanjutkan untuk meneruskan sesi.</section>':'')+'<section class="snbt-tryout-package-grid">'+cards+'</section><section class="snbt-topic-card snbt-tryout-detail"><h2>Susunan '+esc(PACKAGE_DEFS[0].title)+'</h2><p>'+counts.questions+' soal dalam '+counts.minutes+' menit. Waktu setiap subtes berjalan sendiri dan otomatis berpindah saat habis.</p><div class="snbt-tryout-table-wrap"><table class="snbt-tryout-table"><thead><tr><th>Subtes</th><th>Jumlah soal</th><th>Waktu</th><th>Fokus</th></tr></thead><tbody>'+sectionSummary(first)+'</tbody><tfoot><tr><th>Total</th><th>'+counts.questions+'</th><th>'+counts.minutes+' menit</th><th>Tujuh subtes</th></tr></tfoot></table></div><p class="snbt-tryout-note"><b>Catatan skor:</b> nilai 0–1000 adalah skor simulasi FJIS, bukan nilai resmi atau prediksi pasti UTBK. Skor resmi memakai metode penskalaan yang tidak dipublikasikan sebagai rumus sederhana.</p><p class="snbt-source">Acuan struktur: <a href="https://snpmb.id/fr/" target="_blank" rel="noopener noreferrer">Framework UTBK-SNBT · SNPMB</a>. Paket 1 saat ini berisi '+counts.questions+' soal dari bank latihan FJIS; jumlah ini mengikuti data paket dan bukan jumlah resmi UTBK.</p></section><section class="snbt-topic-card"><div class="snbt-tryout-history-head"><h2>Riwayat nilai tryout</h2><button class="btn secondary" type="button" data-tryout-history-open>Semua riwayat</button></div><div data-tryout-history-list>'+(historyRows?'<div class="snbt-tryout-table-wrap"><table class="snbt-tryout-table"><thead><tr><th>Paket</th><th>Tanggal</th><th>Rata-rata skor</th><th>Benar</th><th>Detail</th></tr></thead><tbody>'+historyRows+'</tbody></table></div>':'<p>Hasil paket yang selesai akan tercatat di sini.</p>')+'</div></section>';
    markActive('tryout');
  }

  function startNewSession(packageId){
    const pkg=packageFor(packageId);if(!pkg?.available)return renderLanding();
    const sections=sectionsFor(packageId);if(!sections.length)return renderLanding();
    stopTimer();const now=Date.now();
    const session={id:'tryout-'+packageId+'-'+now,packageId,title:pkg.title,status:'running',startedAt:new Date(now).toISOString(),sectionIndex:0,questionIndex:0,sectionDeadline:now+sections[0].minutes*60000,answers:Object.fromEntries(sections.map(section=>[section.key,Array(section.count).fill(null)])),results:{}};
    saveSession(session);renderSection();
  }

  function renderSection(){
    stopTimer();switchToTryout();const session=getSession();if(!session||session.status!=='running')return renderLanding();
    const pkg=packageFor(session.packageId)||PACKAGE_DEFS[0],sections=sectionsFor(pkg.id);
    if(session.sectionIndex>=sections.length){session.status='completed';session.completedAt=new Date().toISOString();saveCompletedHistory(session,sections);saveSession(session);return renderResults(session)}
    const section=sections[session.sectionIndex],index=Math.max(0,Math.min(section.count-1,Number(session.questionIndex)||0));session.questionIndex=index;saveSession(session);
    const question=section.questions[index],picked=session.answers[section.key]?.[index],selected=Array.isArray(picked)?picked.map(Number):(Number.isInteger(picked)?[picked]:[]),isMultiple=Array.isArray(question.answer);
    const choices=(question.choices||[]).map((choice,choiceIndex)=>'<label class="snbt-tryout-choice"><input type="'+(isMultiple?'checkbox':'radio')+'" name="tryout-choice" value="'+choiceIndex+'" data-tryout-answer '+(selected.includes(choiceIndex)?'checked':'')+'><span class="snbt-tryout-letter">'+String.fromCharCode(65+choiceIndex)+'</span><span>'+esc(choice)+'</span></label>').join('');
    const palette=section.questions.map((_,questionIndex)=>{const answer=session.answers[section.key]?.[questionIndex],answered=Array.isArray(answer)?answer.length>0:Number.isInteger(answer);return '<button type="button" class="snbt-tryout-number'+(questionIndex===index?' is-current':'')+(answered?' is-answered':'')+'" data-tryout-go="'+questionIndex+'" aria-label="Buka soal '+(questionIndex+1)+'">'+(questionIndex+1)+'</button>'}).join('');
    view.innerHTML='<header class="snbt-learning-head snbt-tryout-heading"><div class="snbt-tryout-heading-row"><div><button class="btn secondary snbt-tryout-back" type="button" data-tryout-packages>← Paket tryout</button><span class="eyebrow">'+esc(pkg.title.toUpperCase())+' · SUBTES '+(session.sectionIndex+1)+' DARI '+sections.length+' · '+esc(section.note)+'</span><h1>'+esc(section.name)+'</h1><p>'+section.count+' soal · alokasi waktu '+section.minutes+' menit.</p></div><div class="snbt-tryout-clock" role="timer" aria-live="off"><small>Sisa waktu subtes</small><b data-tryout-clock>'+formatTime(session.sectionDeadline-Date.now())+'</b></div></div><div class="snbt-tryout-overall"><span>Urutan subtes</span>'+sections.map((item,i)=>'<i class="'+(i<session.sectionIndex?'is-done':i===session.sectionIndex?'is-active':'')+'" title="'+esc(item.name)+'"></i>').join('')+'</div></header><section class="snbt-tryout-workspace"><aside class="snbt-topic-card snbt-tryout-palette"><h2>Navigasi soal</h2><p>'+section.count+' nomor · '+(selected.length?'jawaban nomor ini tersimpan':'jawab dengan cermat')+'</p><div class="snbt-tryout-numbers">'+palette+'</div><div class="snbt-tryout-legend"><span><i class="is-current"></i>Aktif</span><span><i class="is-answered"></i>Terjawab</span><span><i></i>Belum</span></div></aside><article class="snbt-topic-card snbt-tryout-question"><div class="snbt-tryout-question-head"><span>SOAL '+(index+1)+' / '+section.count+'</span>'+(question.difficulty?'<span class="snbt-tryout-difficulty difficulty-'+esc(String(question.difficulty).toLowerCase())+'">'+esc(question.difficulty)+'</span>':'')+'<span class="snbt-tryout-kind">'+(isMultiple?'Pilih semua jawaban yang benar':'Pilih satu jawaban')+'</span></div>'+((question.stimulusHtml||question.stimulus)?'<div class="snbt-practice-stimulus snbt-tryout-stimulus">'+renderStimulus(question)+'</div>':'')+'<h2>'+esc(question.q)+'</h2><div class="snbt-tryout-choices">'+choices+'</div><div class="snbt-tryout-controls"><button type="button" class="btn secondary" data-tryout-prev '+(index===0?'disabled':'')+'>← Sebelumnya</button><span>'+((Array.isArray(picked)&&picked.length)||Number.isInteger(picked)?'Jawaban tersimpan otomatis':'Belum dijawab')+'</span><button type="button" class="btn secondary" data-tryout-next>'+(index===section.count-1?'Nomor terakhir':'Berikutnya →')+'</button></div><button type="button" class="btn primary snbt-tryout-finish" data-tryout-finish>'+(session.sectionIndex===sections.length-1?'Selesaikan tryout':'Selesaikan subtes dan lanjut')+'</button></article></section>';
    markActive('tryout');startTimer();
  }

  function startTimer(){stopTimer();timerId=setInterval(()=>{const session=getSession();if(!session||session.status!=='running')return stopTimer();const clock=view.querySelector('[data-tryout-clock]'),remaining=session.sectionDeadline-Date.now();if(clock){clock.textContent=formatTime(remaining);clock.classList.toggle('is-urgent',remaining<=60000)}if(remaining<=0)finishSection(true)},250)}

  function finishSection(auto=false){
    stopTimer();const session=getSession();if(!session||session.status!=='running')return;
    const pkg=packageFor(session.packageId)||PACKAGE_DEFS[0],sections=sectionsFor(pkg.id),section=sections[session.sectionIndex],answers=session.answers[section.key]||Array(section.count).fill(null),normalized=answers.map(answer=>Number.isInteger(answer)?answer:(Array.isArray(answer)&&answer.length?answer:-1)),stats={};let correct=0;
    section.questions.forEach((question,index)=>{const topic=question.topic||'Kemampuan umum';if(!stats[topic])stats[topic]={right:0,count:0};stats[topic].count++;if(sameAnswer(normalized[index],question.answer)){correct++;stats[topic].right++}});
    const scaledScore=Number((correct/section.count*1000).toFixed(2)),percent=Number((correct/section.count*100).toFixed(2));session.results[section.key]={correct,total:section.count,percent,scaledScore,answers:normalized,completedAt:new Date().toISOString(),timedOut:auto};
    const attempt={date:new Date().toISOString(),setId:session.id,title:pkg.title+' · '+section.name,score:correct,total:section.count,percent:Math.round(percent),scaledScore,answers:normalized,missed:normalized.map((answer,index)=>sameAnswer(answer,section.questions[index].answer)?null:index+1).filter(Boolean),byTopic:stats};
    practiceHistory[section.key]=practiceHistory[section.key]||[];practiceHistory[section.key].push(attempt);if(practiceHistory[section.key].length>40)practiceHistory[section.key]=practiceHistory[section.key].slice(-40);savePracticeHistory();
    addAttemptToEvaluations(section.key,{id:session.id,title:pkg.title},section.questions,normalized);recordStudyVisit(section.key);
    session.sectionIndex++;session.questionIndex=0;
    if(session.sectionIndex>=sections.length){session.status='completed';session.completedAt=new Date().toISOString();session.sectionDeadline=null;saveCompletedHistory(session,sections);saveSession(session);renderResults(session);return}
    session.sectionDeadline=Date.now()+sections[session.sectionIndex].minutes*60000;saveSession(session);renderSection();
    if(auto){const notice=document.createElement('p');notice.className='snbt-tryout-auto-notice';notice.setAttribute('role','status');notice.textContent='Waktu '+section.name+' habis. Jawaban tersimpan; sesi otomatis lanjut ke '+sections[session.sectionIndex].name+'.';view.prepend(notice);setTimeout(()=>notice.remove(),6500)}
  }

  function saveCompletedHistory(session,sections){if(session.historySaved)return;const total=sections.reduce((sum,item)=>sum+item.count,0),correct=sections.reduce((sum,item)=>sum+(session.results[item.key]?.correct||0),0),meanScore=sections.reduce((sum,item)=>sum+(session.results[item.key]?.scaledScore||0),0)/sections.length;const history=loadHistory();if(!history.some(row=>row.id===session.id))history.push({id:session.id,packageId:session.packageId,title:session.title||'Paket 1',startedAt:session.startedAt,completedAt:session.completedAt,total,correct,meanScore:Number(meanScore.toFixed(2)),results:session.results});saveHistory(history.slice(-100));session.historySaved=true;saveSession(session)}

  function renderResults(source){
    stopTimer();switchToTryout();const session=source||getSession();if(!session||session.status!=='completed')return renderLanding();const pkg=packageFor(session.packageId)||PACKAGE_DEFS[0],sections=sectionsFor(pkg.id);
    const rows=sections.map(section=>{const result=session.results?.[section.key]||{correct:0,total:section.count,scaledScore:0,percent:0,answers:Array(section.count).fill(-1)};const review=section.questions.map((question,index)=>{const selected=result.answers?.[index]??-1,correct=sameAnswer(selected,question.answer),options=question.choices.map((choice,choiceIndex)=>{const key=answerArray(question.answer).includes(choiceIndex),picked=answerArray(selected).includes(choiceIndex);return '<li class="'+(key?'is-key':'')+(picked&&!key?' is-wrong':'')+'"><span>'+String.fromCharCode(65+choiceIndex)+'.</span> '+esc(choice)+(key?' <b>· Kunci</b>':'')+(picked&&!key?' <b>· Jawabanmu</b>':'')+'</li>'}).join('');return '<article class="snbt-tryout-review '+(correct?'is-correct':'is-wrong')+'"><div class="snbt-tryout-question-head"><b>Soal '+(index+1)+'</b><span>'+(correct?'BENAR':'PERLU DITINJAU')+'</span></div>'+((question.stimulusHtml||question.stimulus)?'<div class="snbt-practice-stimulus">'+renderStimulus(question)+'</div>':'')+'<h3>'+esc(question.q)+'</h3><p class="snbt-tryout-your-answer">Jawabanmu: <b>'+esc(labels(selected))+'</b> · Kunci: <b>'+esc(labels(question.answer))+'</b></p><ol class="snbt-tryout-review-options">'+options+'</ol><div class="snbt-tryout-explanation"><b>Pembahasan</b><p>'+esc(question.explain)+'</p></div></article>'}).join('');return '<details class="snbt-tryout-result-section"><summary><span>'+esc(section.name)+'</span><b>'+Number(result.scaledScore).toFixed(2)+' / 1000</b><small>'+result.correct+' benar dari '+result.total+' · '+Number(result.percent).toFixed(2)+'%</small></summary><div class="snbt-tryout-review-list">'+review+'</div></details>'}).join('');
    const totalCorrect=sections.reduce((sum,item)=>sum+(session.results?.[item.key]?.correct||0),0),meanScore=sections.reduce((sum,item)=>sum+(session.results?.[item.key]?.scaledScore||0),0)/sections.length;
    view.innerHTML='<header class="snbt-learning-head snbt-tryout-heading"><button class="btn secondary" type="button" data-tryout-packages>← Daftar paket</button><span class="eyebrow">HASIL '+esc((session.title||pkg.title).toUpperCase())+'</span><h1>Tryout selesai</h1><p>'+totalCorrect+' jawaban benar dari '+sections.reduce((sum,item)=>sum+item.count,0)+' soal · rata-rata simulasi '+meanScore.toFixed(2)+' / 1000. Skor ini merupakan rubrik latihan FJIS, bukan nilai resmi UTBK.</p><p>Nilai per subtes masuk ke Progress SNBT. Jawaban yang keliru dicatat di Evaluasiku bersama kunci dan pembahasan.</p><button class="btn primary" type="button" data-tryout-start="'+pkg.id+'">Ulangi '+esc(pkg.title)+'</button></header><section class="snbt-topic-card"><h2>Nilai per subtes dan pembahasan</h2><div class="snbt-tryout-results">'+rows+'</div></section><p class="snbt-source">Latihan orisinal FJIS · skor simulasi, bukan prediksi skor resmi.</p>';
    markActive('tryout');
  }

  function renderHistory(){stopTimer();switchToTryout();const rows=loadHistory().slice().reverse();view.innerHTML='<header class="snbt-learning-head snbt-tryout-heading"><button class="btn secondary" type="button" data-tryout-packages>← Paket tryout</button><span class="eyebrow">RIWAYAT SKOR</span><h1>Riwayat Tryout</h1><p>Setiap sesi selesai tersimpan beserta rata-rata skor, jumlah benar, dan hasil per subtes.</p></header><section class="snbt-topic-card"><div class="snbt-tryout-table-wrap"><table class="snbt-tryout-table"><thead><tr><th>Paket</th><th>Tanggal</th><th>Skor rata-rata</th><th>Benar</th><th>Detail</th></tr></thead><tbody>'+(rows.length?rows.map(row=>'<tr><td>'+esc(row.title||'Paket 1')+'</td><td>'+esc(new Date(row.completedAt).toLocaleString('id-ID'))+'</td><td>'+Number(row.meanScore||0).toFixed(2)+'/1000</td><td>'+row.correct+'/'+row.total+'</td><td><button class="snbt-tryout-history-open" type="button" data-open-tryout-history="'+esc(row.id)+'">Lihat hasil</button></td></tr>').join(''):'<tr><td colspan="5">Belum ada sesi yang selesai.</td></tr>')+'</tbody></table></div></section>';markActive('tryout')}

  if(!view.dataset.tryoutEventsBound){
    view.dataset.tryoutEventsBound='true';
    view.addEventListener('click',event=>{
      const start=event.target.closest('[data-tryout-start]');if(start){const session=getSession();if(session?.status==='running'){if(!window.confirm('Tryout sedang berjalan. Mulai sesi baru dan buang sesi berjalan ini?'))return}return startNewSession(start.dataset.tryoutStart)}
      if(event.target.closest('[data-tryout-resume]'))return renderSection();
      const historyItem=event.target.closest('[data-open-tryout-history]');if(historyItem){const row=loadHistory().find(item=>item.id===historyItem.dataset.openTryoutHistory);if(row)return renderResults({...row,status:'completed'})}
      if(event.target.closest('[data-tryout-history-open]')||event.target.closest('[data-tryout-history-all]'))return renderHistory()
      if(event.target.closest('[data-tryout-packages]'))return renderLanding();
      const go=event.target.closest('[data-tryout-go]');if(go){const session=getSession();if(session?.status==='running'){session.questionIndex=Number(go.dataset.tryoutGo)||0;saveSession(session);renderSection()}return}
      if(event.target.closest('[data-tryout-prev]')){const session=getSession();if(session?.status==='running'&&session.questionIndex>0){session.questionIndex--;saveSession(session);renderSection()}return}
      if(event.target.closest('[data-tryout-next]')){const session=getSession(),sections=sectionsFor(session?.packageId||'paket-1'),section=sections[session?.sectionIndex||0];if(session?.status==='running'&&session.questionIndex<section.count-1){session.questionIndex++;saveSession(session);renderSection()}return}
      if(event.target.closest('[data-tryout-finish]')){const session=getSession(),sections=sectionsFor(session?.packageId||'paket-1'),section=sections[session?.sectionIndex||0];if(session?.status!=='running')return;const missing=(session.answers[section.key]||[]).filter(answer=>Array.isArray(answer)?!answer.length:!Number.isInteger(answer)).length;if(missing&&!window.confirm(missing+' soal belum dijawab. Tetap akhiri subtes dan simpan jawaban yang ada?'))return;finishSection(false)}
    });
    view.addEventListener('change',event=>{const input=event.target.closest('[data-tryout-answer]');if(!input)return;const session=getSession();if(!session||session.status!=='running')return;const sections=sectionsFor(session.packageId),section=sections[session.sectionIndex],index=session.questionIndex,question=section.questions[index],old=session.answers[section.key][index];if(Array.isArray(question.answer)){const chosen=new Set(Array.isArray(old)?old:[]),value=Number(input.value);if(input.checked)chosen.add(value);else chosen.delete(value);session.answers[section.key][index]=Array.from(chosen).sort((a,b)=>a-b)}else session.answers[section.key][index]=Number(input.value);saveSession(session);const status=view.querySelector('.snbt-tryout-controls span');if(status)status.textContent='Jawaban tersimpan otomatis';view.querySelectorAll('.snbt-tryout-number')[index]?.classList.add('is-answered')});
  }
  renderLanding();
}




