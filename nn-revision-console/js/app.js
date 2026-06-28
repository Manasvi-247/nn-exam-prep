/*
 * app.js — rendering + interaction engine.
 * Reads the question arrays defined in data.js (loaded first).
 * You normally do NOT need to edit this file to add questions —
 * only when adding a brand-new module or changing behavior.
 */

/* ---------- collapsible ---------- */
function toggle(head){
  const body = head.nextElementSibling;
  const open = head.classList.toggle('open');
  body.style.maxHeight = open ? body.scrollHeight + 'px' : 0;
  // resize parent if nested explains change height later
}

/* ---------- progress bar ---------- */
const pfill = document.getElementById('pfill');
window.addEventListener('scroll',()=>{
  const h = document.documentElement;
  const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
  pfill.style.width = (scrolled*100)+'%';
});

/* ============ MODULE 2 — WHY DEEP LEARNING? ============ */
/* type: 'single' (default) = one correct (a = index)
   type: 'multi'             = several correct (a = [indices])
   type: 'formula'           = single correct, tagged as formula/numerical
   NOTE: the longest option is deliberately NOT the correct one. */

/* ============ MODULE 3 — PERCEPTRON TO THE MLP ============ */

/* ============ MODULE 4 — REGULARIZATION (W3·S1) ============ */
/* NOTE: the longest option is deliberately NOT the correct one. */

/* ============ MODULE 5 — INIT · NORM · DEBUG (W3·S2) ============ */
/* NOTE: the longest option is deliberately NOT the correct one. */

/* ---------- generalized render + interaction engine ---------- */

function tagFor(item){
  if(item.type==='formula') return '<span class="qtag formula-tag">Formula</span>';
  if(item.type==='multi')   return '<span class="qtag multi-tag">Select all that apply</span>';
  return '<span class="qtag">Single answer</span>';
}

function renderQuiz(questions, containerId, score){
  const quizEl=document.getElementById(containerId);
  document.getElementById(score.tot).textContent=questions.length;
  const state={answered:0, correct:0};

  questions.forEach((item,qi)=>{
    const card=document.createElement('div');
    card.className='q';
    const multi=item.type==='multi';
    let optsHtml='';
    item.opts.forEach((o,oi)=>{
      optsHtml+=`<div class="opt${multi?' multi':''}" data-q="${qi}" data-o="${oi}" role="button" tabindex="0">
        <span class="lab">${LETTERS[oi]}</span><span>${o}</span></div>`;
    });
    const hint = multi ? `<div class="qhint">tap all that apply, then check</div>` : '';
    const btn  = multi ? `<button class="checkbtn" data-q="${qi}">Check answer</button>` : '';
    card.innerHTML=`
      <div class="qtag-row">${tagFor(item)} <span class="qtag">· Question ${qi+1}</span></div>
      <div class="qtext">${item.q}</div>
      ${hint}
      ${optsHtml}
      ${btn}
      <div class="explain" id="${containerId}-exp-${qi}"><div class="box">
        <div class="verdict"></div><div class="txt"></div>
      </div></div>`;
    quizEl.appendChild(card);
  });

  function bump(){
    document.getElementById(score.val).textContent=state.correct;
    document.getElementById(score.ans).textContent=state.answered;
  }

  function reveal(card, exp, ok, verdictText, whyText){
    if(ok){ exp.classList.add('ok'); }
    else  { exp.classList.add('no'); }
    exp.querySelector('.verdict').textContent=verdictText;
    exp.querySelector('.txt').textContent=whyText;
    exp.classList.add('show');
  }

  /* SINGLE / FORMULA */
  function handleSingle(opt){
    const qi=+opt.dataset.q, oi=+opt.dataset.o, item=questions[qi];
    const card=opt.closest('.q');
    if(card.dataset.done) return;
    card.dataset.done="1"; state.answered++;
    card.querySelectorAll('.opt').forEach(o=>o.classList.add('locked'));
    const correctOpt=card.querySelector(`.opt[data-o="${item.a}"]`);
    const exp=document.getElementById(`${containerId}-exp-${qi}`);
    if(oi===item.a){
      opt.classList.add('correct'); state.correct++; burst(opt);
      reveal(card,exp,true,'✓ Correct',item.why);
    }else{
      opt.classList.add('wrong'); correctOpt.classList.add('correct');
      reveal(card,exp,false,'✕ Not quite — answer is '+LETTERS[item.a],item.why);
    }
    bump();
  }

  /* MULTI */
  function handleMultiPick(opt){
    const card=opt.closest('.q');
    if(card.dataset.done) return;
    opt.classList.toggle('picked');
  }
  function handleMultiCheck(btn){
    const qi=+btn.dataset.q, item=questions[qi];
    const card=btn.closest('.q');
    if(card.dataset.done) return;
    card.dataset.done="1"; state.answered++;
    btn.disabled=true;
    const correctSet=new Set(item.a);
    const exp=document.getElementById(`${containerId}-exp-${qi}`);
    let allRight=true; let anyCorrectPicked=false;
    card.querySelectorAll('.opt').forEach(o=>{
      const oi=+o.dataset.o;
      const picked=o.classList.contains('picked');
      const shouldPick=correctSet.has(oi);
      o.classList.add('locked');
      if(picked && shouldPick){ o.classList.remove('picked'); o.classList.add('correct'); anyCorrectPicked=true; }
      else if(picked && !shouldPick){ o.classList.remove('picked'); o.classList.add('wrong'); allRight=false; }
      else if(!picked && shouldPick){ o.classList.add('missed'); allRight=false; }
    });
    if(allRight){
      state.correct++; burst(btn);
      reveal(card,exp,true,'✓ All correct',item.why);
    }else{
      const letters=item.a.map(i=>LETTERS[i]).join(', ');
      reveal(card,exp,false,'✕ Not exact — correct set is '+letters,item.why);
    }
    bump();
  }

  quizEl.addEventListener('click',e=>{
    const btn=e.target.closest('.checkbtn');
    if(btn){ handleMultiCheck(btn); return; }
    const opt=e.target.closest('.opt');
    if(!opt) return;
    const item=questions[+opt.dataset.q];
    if(item.type==='multi') handleMultiPick(opt); else handleSingle(opt);
  });
  quizEl.addEventListener('keydown',e=>{
    if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('opt')){
      e.preventDefault();
      const item=questions[+e.target.dataset.q];
      if(item.type==='multi') handleMultiPick(e.target); else handleSingle(e.target);
    }
  });
}

/* synapse burst on correct (shared) */
function burst(el){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card=el.closest('.q');
  const rect=el.getBoundingClientRect();
  const cardRect=card.getBoundingClientRect();
  const cx=rect.left-cardRect.left+24, cy=rect.top-cardRect.top+rect.height/2;
  for(let i=0;i<10;i++){
    const p=document.createElement('span');
    p.className='burst';
    p.style.left=cx+'px'; p.style.top=cy+'px';
    const ang=(Math.PI*2/10)*i, dist=30+Math.random()*30;
    p.style.setProperty('--dx',Math.cos(ang)*dist+'px');
    p.style.setProperty('--dy',Math.sin(ang)*dist+'px');
    p.style.animation='fly .6s ease-out forwards';
    card.appendChild(p);
    setTimeout(()=>p.remove(),650);
  }
}

/* ---------- reveal engine for descriptive + coding ---------- */
function escapeHtml(s){
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function bankTag(item){
  if(item.type==='descriptive') return '<span class="qtag desc-tag">Descriptive</span>';
  if(item.type==='coding' && item.mode==='fib') return '<span class="qtag fib-tag">Coding · fill in the blank</span>';
  if(item.type==='coding') return '<span class="qtag code-tag">Coding · write from scratch</span>';
  return '<span class="qtag">Question</span>';
}
function renderReveal(items, containerId){
  const mount=document.getElementById(containerId);
  items.forEach((item,qi)=>{
    const card=document.createElement('div');
    card.className='q';
    const isCode = item.type==='coding';
    let starterHtml='';
    if(item.starter){
      starterHtml = `<p class="code-cap">Fill in the blanks (____):</p>`+
                    `<pre class="code starter"><code>${escapeHtml(item.starter)}</code></pre>`;
    }
    const btnLabel = isCode ? 'Show solution' : 'Show model answer';
    const answerInner = isCode
      ? `<div class="albl">Solution</div><pre class="code"><code>${escapeHtml(item.answer)}</code></pre>`
      : `<div class="albl">Model answer</div><div class="atext">${item.answer}</div>`;
    card.innerHTML = `
      <div class="qtag-row">${bankTag(item)} <span class="qtag">· Question ${qi+1}</span></div>
      <div class="qtext">${item.q}</div>
      ${starterHtml}
      <button type="button" class="revealbtn" data-q="${qi}">${btnLabel}</button>
      <div class="answer" id="${containerId}-ans-${qi}">${answerInner}</div>`;
    mount.appendChild(card);
  });
  mount.addEventListener('click',e=>{
    const btn=e.target.closest('.revealbtn');
    if(!btn) return;
    const qi=btn.dataset.q;
    const isCode=items[qi].type==='coding';
    const ans=document.getElementById(`${containerId}-ans-${qi}`);
    const open=ans.classList.toggle('show');
    btn.classList.toggle('open',open);
    btn.textContent = open ? (isCode?'Hide solution':'Hide model answer')
                           : (isCode?'Show solution':'Show model answer');
  });
}

/* ---------- render all three modules ---------- */
renderQuiz(QUESTIONS,  'quiz',  {val:'scoreVal',  ans:'ansVal',  tot:'totVal'});
renderQuiz(QUESTIONS2, 'quiz2', {val:'scoreVal2', ans:'ansVal2', tot:'totVal2'});
renderQuiz(QUESTIONS3, 'quiz3', {val:'scoreVal3', ans:'ansVal3', tot:'totVal3'});
renderQuiz(QUESTIONS4, 'quiz4', {val:'scoreVal4', ans:'ansVal4', tot:'totVal4'});
renderQuiz(QUESTIONS5, 'quiz5', {val:'scoreVal5', ans:'ansVal5', tot:'totVal5'});

/* ---------- render question bank ---------- */
renderQuiz(BANK_MCQ, 'bank-mcq', {val:'scoreValMCQ', ans:'ansValMCQ', tot:'totValMCQ'});
renderQuiz(BANK_MSQ, 'bank-msq', {val:'scoreValMSQ', ans:'ansValMSQ', tot:'totValMSQ'});
renderReveal(BANK_DESC, 'bank-desc');
renderReveal(BANK_CODE, 'bank-code');

/* ---------- theme toggle (light / dark) ---------- */
(function(){
  const btn=document.getElementById('themetoggle');
  if(!btn) return;
  const root=document.documentElement;
  function sync(){
    const light=root.getAttribute('data-theme')==='light';
    btn.setAttribute('aria-pressed', String(light));
    btn.title = light ? 'Switch to dark theme' : 'Switch to light theme';
  }
  btn.addEventListener('click',()=>{
    const next = root.getAttribute('data-theme')==='light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try{ localStorage.setItem('nnTheme', next); }catch(e){}
    sync();
  });
  sync();
})();

/* ---------- sidebar: toggle (mobile) + scroll-spy ---------- */
(function(){
  const nav=document.getElementById('sidenav');
  const toggle=document.getElementById('navtoggle');
  const scrim=document.getElementById('navscrim');
  const spyLinks=[...document.querySelectorAll('.navlink.spy')];
  const items=spyLinks.map(l=>({link:l, el:document.getElementById(l.dataset.target)})).filter(i=>i.el);

  function openNav(){nav.classList.add('open');scrim.classList.add('show');toggle.setAttribute('aria-expanded','true');}
  function closeNav(){nav.classList.remove('open');scrim.classList.remove('show');toggle.setAttribute('aria-expanded','false');}
  toggle.addEventListener('click',()=>nav.classList.contains('open')?closeNav():openNav());
  scrim.addEventListener('click',closeNav);

  /* Nav buttons scroll via data-target. We use buttons (not <a href="#..">)
     because the sandboxed artifact frame intercepts hash-link navigation
     at the capture phase and shows an "Open external link" dialog.
     Buttons have no navigable href, so nothing is intercepted, and we
     scroll manually. (history.replaceState is illegal on about:srcdoc,
     so it is intentionally not used.) */
  nav.addEventListener('click',e=>{
    const link=e.target.closest('.navlink');
    if(!link) return;
    const id=link.dataset.target;
    const target = id==='top' ? document.getElementById('top') : document.getElementById(id);
    if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
    if(window.innerWidth<1080) closeNav();
  });

  function topOf(el){return el.getBoundingClientRect().top + window.scrollY;}
  function spy(){
    const y=window.scrollY + 150;
    let active=items[0];
    for(const it of items){ if(topOf(it.el)<=y) active=it; }
    spyLinks.forEach(l=>l.classList.remove('active'));
    if(active) active.link.classList.add('active');
  }
  window.addEventListener('scroll',spy,{passive:true});
  window.addEventListener('resize',spy);
  spy();
})();