/* Thinking exam: timer, screens, marking, report and retest. Questions come from exam-questions.js.
   save.exam = exam in progress, save.examR = last report, save.examH = past scores. */
const XDEF={n:24,sec:180}; // used until the parent dashboard has saved other settings. Each question has its own time. Question numbers and totals are not shown while he is writing it.
const xBy=id=>XT.find(t=>t.id===id),xShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=RR(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const xClock=s=>{s=Math.max(0,s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

/* questions and time per question, set on the parent dashboard; falls back to the last known settings */
async function xSettings(){try{const r=await fetch('/api/progress?settings=1',{signal:AbortSignal.timeout(4000)}),d=await r.json();if(r.ok&&d.settings){save.examSet=d.settings;store()}}catch(e){}return save.examSet||XDEF}
const xMin=s=>{const m=s/60;return (Number.isInteger(m)?m:m.toFixed(1))+(m==1?' minute':' minutes')};

/* spread evenly over the sections (substitution gets the first extra one), preferring ones not seen last time; easier ones first */
function xPick(n=XDEF.n){const last=save.examL||[],S=SECS.length,base=Math.floor(n/S),ext=[S-1].concat(xShuf(SECS.slice(0,-1).map((_,i)=>i))).slice(0,n%S);let out=[];
 SECS.forEach((_,s)=>{const pool=xShuf(XT.filter(t=>t.s===s)).sort((a,b)=>(b.must||0)-(a.must||0)||last.includes(a.id)-last.includes(b.id));out=out.concat(pool.slice(0,base+(ext.includes(s)?1:0)))});
 save.examL=out.map(t=>t.id);return xShuf(out).sort((a,b)=>a.d-b.d)}
function xStart(ts,retest,sec=XDEF.sec){
 const qs=ts.map(t=>({id:t.id,s:t.s,ch:t.ch||0,...t.fn()}));
 let w=xShuf(qs.filter(q=>q.r));const keep=new Set(w.filter(q=>xBy(q.id).must));w.forEach(q=>{if(keep.size<Math.ceil(qs.length/2))keep.add(q)});
 qs.forEach(q=>{if(!keep.has(q))q.r=null;delete q._bad});
 save.exam={sec,qend:Date.now()+sec*1000,retest:retest?1:0,qs,a:qs.map(()=>({s:[],r:-1,lock:0})),i:0};store();xShow()}
function examResume(){const x=save.exam;if(!x||!x.qs)return false;x.sec=x.sec||XDEF.sec;if(!x.qend)x.qend=Date.now()+x.sec*1000;xwResume();if(Date.now()>=x.qend)xNext(1);else xShow();return true}
const xLeave=()=>{xTools(true);home()},xTools=on=>{g('tb').hidden=!on;if(!on)g('tp').hidden=true};

function examHome(){clearInterval(TM);CUR={};SESS=null;xTools(false);const H=save.examH||[];
 app.innerHTML=`<button class="back" id="bk">Back to all lessons</button><h1>Thinking exam</h1><p class="sub">It checks how you think, not how fast you calculate.</p>
 <div class="card"><b>Before you start</b><ul><li>You get <b><span id="xt">${xMin((save.examSet||XDEF).sec)}</span> for each question</b>. When the time runs out, the next question appears.</li><li>The clock keeps running if you close or refresh the page.</li><li>Round boxes mean one answer. Square boxes mean select <b>every</b> correct answer.</li><li>Sometimes “nothing cancels” or “no mistake” is the right answer.</li><li>Some questions then ask why. Your first answer locks when the “why” appears.</li><li>You can skip, but you can’t go back.</li><li>The exam opens in full screen. Stay in it until you finish.</li><li>Your progress is shared live with the person who set this exam. They are also told if you leave full screen, switch to another tab, app or desktop, close the page or press screenshot keys.</li><li>Keep rough paper next to you and write your steps.</li></ul><div class="row"><button class="go" id="go">Start the exam</button>${save.examR?'<button id="lr">See the last report</button>':''}</div></div>
 ${H.length?`<h2>Past attempts</h2><div class="card">${H.slice().reverse().map(h=>`<div class="xb"><span>${new Date(h.t).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}${h.retest?' · retest':''}</span><b>${Math.round(h.sc/h.n*100)}%</b></div>`).join('')}</div>`:''}`;
 g('bk').onclick=xLeave;const st=xSettings().then(s=>{if(g('xt'))g('xt').textContent=xMin(s.sec);return s});g('go').onclick=async()=>{fsGo();g('go').disabled=true;const s=await st;if(g('go'))xStart(xPick(s.n),0,s.sec)};if(g('lr'))g('lr').onclick=xReport}

const xOpts=(os,on,multi,dis,k)=>os.map((o,j)=>`<button class="opt" data-${k}="${j}" aria-pressed="${on(j)}" ${dis?'disabled':''}><span class="mk ${multi?'':'o'}" aria-hidden="true">${on(j)?'✓':''}</span><span>${o.t}</span></button>`).join('');
/* one question at a time, forward only: Next, or the time running out, moves on */
function xNext(out){const x=save.exam;if(out)x.a[x.i].out=1;if(x.i>=x.qs.length-1)return xFinish();x.i++;x.qend=Date.now()+x.sec*1000;store();xShow();scrollTo(0,0)}
function xShow(ask){clearInterval(TM);xTools(false);CUR={};SESS=null;const x=save.exam,q=x.qs[x.i],a=x.a[x.i],lockNext=q.r&&!a.lock&&a.s.length;
 app.innerHTML=`<div class="xb"><b>Thinking exam</b><span class="pill" id="tmr" role="timer"></span></div>
 <div class="card"><p class="sub" style="margin:0">${SECS[q.s]}${q.ch?' · Challenge':''}</p><div class="exq">${q.q}</div><p class="sub" style="margin:.4em 0">${q.multi?'<b>Select every correct answer.</b> There can be more than one.':'Choose one.'}</p>${xOpts(q.o,j=>a.s.includes(j),q.multi,a.lock,'o')}
 ${q.r&&a.lock?`<div id="why" style="margin-top:20px"><p class="sub" style="margin:0">Your answer is locked in. Now explain it.</p><div class="exq">${q.r.q}</div>${xOpts(q.r.o,j=>a.r===j,0,0,'r')}</div>`:''}</div>
 <div class="row"><button class="go" id="nx">${lockNext?'Lock in and explain':a.s.length?'Next':'Skip'}</button><button id="hi">End the exam</button></div>
 ${ask?'<div class="card" id="cf"><b>End the exam now?</b><p>Anything you haven’t reached will count as not answered.</p><div class="row"><button class="go" id="yes">End it</button><button id="no">Keep working</button></div></div>':''}`;
 const tk=()=>{const r=Math.ceil((x.qend-Date.now())/1000);g('tmr').textContent=xClock(r)+' left';if(r<=0)xNext(1)};
 app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const j=+b.dataset.o,had=a.s.includes(j);
  if(!q.multi)a.s=[j];else if(had)a.s=a.s.filter(k=>k!=j);else if(q.o[j].none)a.s=[j];else a.s=a.s.filter(k=>!q.o[k].none).concat(j);
  store();xShow();app.querySelector(`[data-o="${j}"]`).focus({preventScroll:true})});
 app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const j=+b.dataset.r;a.r=j;store();xShow();app.querySelector(`[data-r="${j}"]`).focus({preventScroll:true})});
 g('nx').onclick=()=>{if(lockNext){a.lock=1;store();xShow();g('why').scrollIntoView({block:'nearest'})}else xNext()};
 g('hi').onclick=()=>{xShow(1);g('cf').scrollIntoView({block:'nearest'});g('no').focus({preventScroll:true})};
 if(ask){g('yes').onclick=xFinish;g('no').onclick=()=>xShow()}
 xwStart();if(!ask)lvSend(x);TM=setInterval(tk,500);tk()}

/* ok | part (some correct answers, no traps) | wrong | blank */
function xMark(q,a){const right=q.o.map((o,j)=>o.ok?j:-1).filter(j=>j>=0);if(!a.s.length)return'blank';if(a.s.some(j=>!q.o[j].ok))return'wrong';return a.s.length==right.length?'ok':'part'}
function xFinish(){clearInterval(TM);const x=save.exam;if(!x)return;xwStop();lvSend(x,1);let sc=0;const tags={},m=[],byS=SECS.map(()=>[0,0]),hit=(t,k)=>{if(t)(tags[t]=tags[t]||new Set()).add(k)};
 x.qs.forEach((q,k)=>{const a=x.a[k],v=xMark(q,a),p=v=='ok'?1:v=='part'?.5:0;sc+=p;byS[q.s][0]+=p;byS[q.s][1]++;
  a.s.forEach(j=>hit(q.o[j].tag,k));const w=q.r?(a.r<0?'none':q.r.o[a.r].ok?'ok':'wrong'):'';if(w=='wrong')hit(q.r.o[a.r].tag,k);m.push({v,w})});
 const n=x.qs.length;save.examR={t:Date.now(),evn:(x.evn||0)-(x.sh||0),sh:x.sh||0,sc,n,retest:x.retest,qs:x.qs,a:x.a,m,byS,tags:Object.entries(tags).map(([t,s])=>[t,[...s]]).sort((a,b)=>b[1].length-a[1].length)};
 save.examH=(save.examH||[]).concat({t:save.examR.t,sc,n,retest:x.retest}).slice(-20);delete save.exam;store();xReport();scrollTo(0,0)}

function xReport(){clearInterval(TM);xTools(false);const r=save.examR;
 const lucky=r.m.map((x,k)=>x.v=='ok'&&x.w=='wrong'?k:-1).filter(k=>k>=0),sure=r.m.filter(x=>x.v=='ok'&&x.w=='ok').length,part=r.m.map((x,k)=>x.v=='part'?k:-1).filter(k=>k>=0);
 const redo=[...new Set(r.qs.filter((q,k)=>r.m[k].v!='ok'||r.m[k].w=='wrong').map(q=>q.id))],qn=ks=>ks.map((k,n)=>`<a href="#q${k}">${n?'and here':'see it here'}</a>`).join(', ');
 const tg=(l,ti)=>l.length?`<h2>${ti}</h2><div class="card">${l.map(([t,ks])=>`<p><b>${TAGS[t][0]}</b> (${qn(ks)})<br>${TAGS[t][1]}</p>`).join('')}</div>`:'';
 const V={ok:'✓ Right',part:'Partly right',wrong:'✗ Not right',blank:'Not answered'};
 app.innerHTML=`<button class="back" id="bk">Back to all lessons</button><h1>${r.retest?'Retest':'Exam'} report</h1>
 <div class="card"><div class="big">${r.sc} out of ${r.n}</div>${r.evn?`<p>You left the exam screen ${r.evn==1?'once':r.evn+' times'}.</p>`:''}${r.sh?`<p>Screenshot or print keys were pressed ${r.sh==1?'once':r.sh+' times'}.</p>`:''}
 ${r.byS.map((b,s)=>b[1]?`<div class="xb"><span>${SECS[s]}</span><span class="row" style="margin:0"><span class="bar"><i style="width:${b[0]/b[1]*100}%"></i></span><span>${b[0]} / ${b[1]}</span></span></div>`:'').join('')}</div>
 ${tg(r.tags.filter(x=>x[1].length>1),'Habits to fix (seen more than once)')}${tg(r.tags.filter(x=>x[1].length==1),'Seen once')}
 ${lucky.length||part.length||sure?`<h2>How secure is it?</h2><div class="card">${sure?`<p><b>Secure:</b> some answers were right with the right reason.</p>`:''}${lucky.length?`<p><b>Lucky, not secure:</b> right answer, wrong reason (${qn(lucky)}).</p>`:''}${part.length?`<p><b>Missed an equal form:</b> no traps chosen, but another correct answer was left out (${qn(part)}). A factorised form and an expanded form can both be right.</p>`:''}</div>`:''}
 <div class="row noprint">${redo.length?`<button class="go" id="rt">Retest the missed ones with new numbers</button>`:''}<button id="ne">New full exam</button><button id="pp">Print the report</button></div>
 <h2>Answers and corrections</h2>${r.qs.map((q,k)=>{const a=r.a[k],m=r.m[k],line=(o,on,sq)=>`<div style="margin:6px 0">${o.ok?'<b style="color:var(--ok)">✓</b>':on?'<b style="color:var(--bad)">✗</b>':'<span style="opacity:.6">'+(sq?'☐':'○')+'</span>'} ${o.t}${on?' <span class="pill">chosen</span>':''}${on&&!o.ok&&o.w?`<br><span class="sub">The thinking: ${o.w}</span>`:''}</div>`;
  return `<div class="card" id="q${k}"><div class="xb"><b>${SECS[q.s]}</b><span>${V[m.v]}${a.out?' · time ran out':''}</span></div><div class="exq">${q.q}</div><p class="sub" style="margin:.3em 0">${q.multi?'More than one answer can be correct.':'One correct answer.'}</p>${q.o.map((o,j)=>line(o,a.s.includes(j),q.multi)).join('')}<div class="fb ok">${q.e}</div>${q.r?`<p style="margin-bottom:0"><b>${q.r.q}</b>${m.w=='none'?' <span class="sub">Not answered.</span>':''}</p>${q.r.o.map((o,j)=>line(o,a.r===j)).join('')}`:''}</div>`}).join('')}`;
 g('bk').onclick=xLeave;g('ne').onclick=examHome;g('pp').onclick=()=>print();if(g('rt'))g('rt').onclick=async()=>{fsGo();g('rt').disabled=true;const s=await xSettings();if(g('rt'))xStart(redo.map(xBy).sort((a,b)=>a.d-b.d),1,s.sec)}}
