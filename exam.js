/* Thinking exam: timer, screens, marking, report and retest. Questions come from exam-questions.js.
   save.exam = exam in progress, save.reps = finished exams (full reports are built from them), save.examH = past scores. */
const XBIG=4,XPARTS=4; // a very hard exam (settings.hard = 2, maths only): questions, and linked parts in each
const XHARD=10; // how many questions a hard exam has: only the hardest level, chosen on the parent dashboard (settings.hard)
const XDEF={n:24,sec:180}; // used until the parent dashboard has saved other settings. Each question has its own time. Question numbers and totals are not shown during the exam.
/* the question bank and marking for this student */
const QBS=sub=>sub=='bio'?BIO:{t:XT,secs:SECS,tags:TAGS,big:XT.big,ext:[7,6],gap:4},QB=()=>QBS(KID&&KID.sub),isBio=()=>!!KID&&KID.sub=='bio';
const xMarks=x=>x.mk?{ok:4,part:2,wrong:-1,blank:0}:{ok:1,part:.5,wrong:0,blank:0};
const xBigOf=(B,id)=>(B.big||[]).find(v=>v.id===String(id).split('-')[0]),xBy=id=>QB().t.find(t=>t.id===id)||xBigOf(QB(),id),xShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=RR(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
/* the number shown to the parent and in reports: 7, or 2b for a part of a very hard question */
const xLab=(l,k)=>l[k]&&l[k].p||k+1;
const xClock=s=>{s=Math.max(0,s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

/* questions and time per question, set on the parent dashboard; falls back to the last known settings */
/* xVer = the site version this page was loaded from. When a newer one is live, xFresh reloads before anything starts and then carries on with p. */
let xVer='',xNew=false;
function xFresh(p){if(!xNew||save.exam)return false;try{sessionStorage.setItem('xgo',JSON.stringify(p))}catch(e){return false}location.reload();return true}
function xGoOn(){let p=null;try{p=JSON.parse(sessionStorage.getItem('xgo')||'null');sessionStorage.removeItem('xgo')}catch(e){}if(!p||save.exam)return false;if(p.ids){const t=p.ids.map(xBy).filter(Boolean);if(t.length){xStart(t,1,p.sec);return true}}examHome();return true}
async function xSettings(){try{const r=await fetch('/api/progress?settings=1&kid='+(KID?KID.id:'k1'),{headers:{'x-kid-token':KID&&KID.token||''},signal:AbortSignal.timeout(4000)}),d=await r.json();if(r.ok&&KID&&d.me===false&&!save.exam){kidOut();return new Promise(()=>{})}if(r.ok&&d.v){if(!xVer)xVer=d.v;else if(d.v!=xVer)xNew=true}if(r.ok&&d.settings){save.examSet=d.settings;store()}}catch(e){}return save.examSet||XDEF}
const xMin=s=>{const m=s/60;return (Number.isInteger(m)?m:m.toFixed(1))+(m==1?' minute':' minutes')};

/* spread evenly over the sections (B.ext get the extra ones first). The questions used longest ago, or never, come first; easier ones are asked first */
function xPick(n=XDEF.n,hard){const B=QB(),used={},S=B.secs.length,now=rpAll().length+1,base=Math.floor(n/S);let out=[];
 rpAll().map(r=>r.qs.map(q=>q.id)).concat([save.examL||[]]).forEach((l,i)=>l.forEach(id=>used[id]=i+1));
 /* a hard exam has fewer questions to choose from, so its extra ones come from the sections with the most unused ones */
 const all=xShuf(B.secs.map((_,i)=>i)),left=s=>B.t.filter(t=>t.s===s&&t.d===3&&!used[t.id]).length,X0=hard?all.sort((a,b)=>left(b)-left(a)):B.ext||[S-1],ext=X0.concat(all.filter(i=>!X0.includes(i))).slice(0,n%S);
 B.secs.forEach((_,s)=>{const k=base+(ext.includes(s)?1:0),pool=xShuf(B.t.filter(t=>t.s===s&&(!hard||t.d===3))).sort((a,b)=>(used[a.id]||0)-(used[b.id]||0)||(b.must||0)-(a.must||0));
  if(hard){out=out.concat(pool.slice(0,k));return}
  /* about a third of each section has several correct answers */
  const want=k<2?(RR(0,2)?0:1):Math.max(1,Math.round(k/3)),got=[],mu=pool.filter(xMulti),si=pool.filter(t=>!xMulti(t));
  /* maths has few of these, so one is not asked again until B.gap exams have passed */
  const old=t=>!B.gap||!used[t.id]||used[t.id]<=now-B.gap;
  while(got.length<k&&got.length<want&&mu.length&&old(mu[0]))got.push(mu.shift());
  while(got.length<k&&(si.length||mu.length))got.push((si.length?si:mu).shift());out=out.concat(got)});
 save.examL=out.map(t=>t.id);return xShuf(out).sort((a,b)=>a.d-b.d)}
/* the very hard questions used longest ago, or never, come first */
function xPickBig(){const B=QB(),used={};rpAll().map(r=>r.qs.map(q=>q.id)).concat([save.examL||[]]).forEach((l,i)=>l.forEach(id=>used[String(id).split('-')[0]]=i+1));const p=xShuf(B.big).sort((a,b)=>(used[a.id]||0)-(used[b.id]||0)).slice(0,XBIG);save.examL=p.map(t=>t.id);return xShuf(p)}
const xMulti=t=>t.mu==null?(t.mu=!!t.fn().multi):t.mu;
function xStart(ts,retest,sec=XDEF.sec,hd=0){
 let gn=0;const qs=[...new Set(ts)].flatMap(t=>{if(!t.big)return[{id:t.id,s:t.s,ch:t.ch||0,...t.fn()}];gn++;return t.fn().map((q,i)=>({id:t.id+'-'+i,ch:1,...q,p:gn+'abcd'[i]}))});
 let w=xShuf(qs.filter(q=>q.r));const keep=new Set(w.filter(q=>xBy(q.id).must));w.forEach(q=>{if(keep.size<Math.ceil(qs.length/2))keep.add(q)});
 qs.forEach(q=>{if(!keep.has(q))q.r=null;delete q._bad});
 save.exam={mk:1,hd,sec,qend:Date.now()+sec*1000,retest:retest?1:0,qs,a:qs.map(()=>({s:[],r:-1,lock:0})),i:0,hi:0,tl:qs.map(()=>sec*1000)};store();xShow()}
function examResume(){const x=save.exam;if(!x||!x.qs)return false;if(x.pz!=null){xwResume();xPaused();return true}x.sec=x.sec||XDEF.sec;if(!x.qend)x.qend=Date.now()+x.sec*1000;if(!x.tl){x.tl=x.qs.map((_,n)=>n<x.i?0:x.sec*1000);x.hi=x.i}xwResume();if(Date.now()>=x.qend)xNext(1);else xShow();return true}
const xLeave=()=>{xTools(true);home()},xTools=on=>{g('tb').hidden=!on;if(!on)g('tp').hidden=true};

function examHome(){clearInterval(TM);CUR={};SESS=null;xTools(false);const RP=rpAll();
 app.innerHTML=`<button class="back" id="bk">Back</button><h1>Thinking exam</h1><p class="sub">${isBio()?'Life Processes, harder level. It checks whether you can use the chapter, not just remember it.':'It checks how you think, not how fast you calculate.'}</p>
 <div class="card"><b>Before you start</b><ul><li>You get <b><span id="xt">${xMin((save.examSet||XDEF).sec)}</span> for each question</b>. When the time runs out, the next question appears.</li><li>The clock keeps running if you close or refresh the page.</li><li>Round boxes mean one answer. Square boxes mean select <b>every</b> correct answer.</li>${isBio()?'<li>Read every option. More than one can sound true, but only the correct ones answer the question.</li>':'<li>Sometimes “nothing cancels” or “no mistake” is the right answer.</li>'}<li><b>Marks:</b> +4 for fully correct, −1 for wrong, 0 for skipped. If a question has several correct answers and you choose only some of them, with no wrong ones, you get +2.</li><li>Tap your answer again to clear it.</li><li>Some questions then ask why. Your first answer locks when the “why” appears.</li><li>You can skip a question and go back to it later.</li><li>Use A+ and A− to make the question bigger or smaller.</li><li>Each question has its own clock. It stops when you move to another question, and carries on from the same time when you go back. Once a question’s time has run out, you can’t open it again.</li><li>The exam opens in full screen. Stay in it until you finish.</li><li>The person who set this exam can pause it. Your clock stops until you continue. They can also end it, and then your answers so far are marked.</li><li>Your progress is shared live with the person who set this exam. They are also told if you leave full screen, switch to another tab, app or desktop, close the page or press screenshot keys.</li>${isBio()?'':'<li>Keep rough paper next to you and write your steps.</li>'}</ul><div class="row"><button class="go" id="go">Start the exam</button>${RP.length?'<button id="lr">See the last report</button>':''}</div></div>
 <h2>Past reports</h2><div id="rl"></div>`;rpList(g('rl'));
 g('bk').onclick=xLeave;const st=xSettings().then(s=>{if(g('xt'))g('xt').textContent=xMin(s.sec);xFresh({});return s});g('go').onclick=async()=>{fsGo();g('go').disabled=true;const s=await st;if(g('go')&&!xNew){const v=s.hard==2&&QB().big;xStart(v?xPickBig():xPick(s.hard?XHARD:s.n,s.hard),0,s.sec,v?2:s.hard?1:0)}};if(g('lr'))g('lr').onclick=()=>xReport(RP[RP.length-1])}

/* The parent can pause the exam. x.pz = the time left (ms) on the question when it was paused, x.pr = the parent has let it go on.
   The question stays hidden, and the clock starts again only when the student presses Continue. */
function xPause(on){const x=save.exam;if(!x)return;if(on){if(x.pz==null){if(!xwLive)return;xwClose();x.pz=Math.max(1000,x.qend-Date.now())}else if(!x.pr)return;x.pr=0}else{if(x.pz==null||x.pr)return;x.pr=1}store();xPaused();lvSend(x)}
function xPaused(){clearInterval(TM);xTools(false);CUR={};SESS=null;const x=save.exam;xwStart();xwCover();
 app.innerHTML=`<h1>Exam paused</h1><div class="card"><p>${x.pr?'You can go on now. The clock starts when you press the button.':'The person who set this exam has paused it. Your clock has stopped and your answers are safe.'}</p><p class="sub" role="status">${x.pr?'':'Keep this page open. A button appears here when you can go on.'}</p>${x.pr?'<div class="row"><button class="go" id="pg">Continue the exam</button></div>':''}</div>`;
 if(x.pr)g('pg').onclick=()=>{fsGo();x.qend=Date.now()+x.pz;delete x.pz;delete x.pr;xwSeen=false;store();xShow();scrollTo(0,0);setTimeout(xwEvent,1200)}}

const xOpts=(os,on,multi,dis,k)=>os.map((o,j)=>`<button class="opt" data-${k}="${j}" aria-pressed="${on(j)}" ${dis?'disabled':''}><span class="mk ${multi?'':'o'}" aria-hidden="true">${on(j)?'✓':''}</span><span>${o.t}</span></button>`).join('');
/* One question at a time. Each has its own clock: x.tl holds the time left (ms) on the ones not on screen, x.qend is when the one on screen runs out.
   A question with no time left can't be opened again. x.hi is the furthest question reached. */
function xGo(j){const x=save.exam;x.tl[x.i]=Math.max(0,x.qend-Date.now());x.i=j;x.hi=Math.max(x.hi,j);x.qend=Date.now()+x.tl[j];store();xShow();scrollTo(0,0)}
const xPrev=()=>{const x=save.exam;for(let j=x.i-1;j>=0;j--)if(x.tl[j]>=1000)return j;return -1};
/* out = the time ran out: carry on with the next question, then with unanswered ones that still have time, then finish */
function xNext(out){const x=save.exam;if(out)x.a[x.i].out=1;let j=x.tl.findIndex((t,n)=>n>x.i&&t>=1000);
 if(j<0&&out)j=x.tl.findIndex((t,n)=>n<x.i&&t>=1000&&!x.a[n].s.length);
 if(j>=0)xGo(j);else if(out)xFinish();else{xShow(2);g('cf').scrollIntoView({block:'nearest'});g('no').focus({preventScroll:true})}}
/* zoom for the question and its answers, remembered for this student */
const XZ=[1,1.2,1.4,1.7,2],xzI=()=>Math.max(0,XZ.indexOf(save.xz||1));
function xZoom(d){const i=Math.min(XZ.length-1,Math.max(0,xzI()+d));save.xz=XZ[i];store();g('qc').style.zoom=XZ[i];g('zo').disabled=!i;g('zi').disabled=i==XZ.length-1;g('zo').style.opacity=i?1:.45;g('zi').style.opacity=i<XZ.length-1?1:.45;g('zp').textContent=Math.round(XZ[i]*100)+'%'}
function xShow(ask){clearInterval(TM);xTools(false);CUR={};SESS=null;const x=save.exam,q=x.qs[x.i],a=x.a[x.i],lockNext=q.r&&!a.lock&&a.s.length,pv=xPrev();
 const gp=k=>k<0||!x.qs[k]||!x.qs[k].p?'':x.qs[k].p.slice(0,-1),same=k=>!!q.p&&gp(k)==gp(x.i),ltr=k=>x.qs[k].p.slice(-1); /* parts of the same question */
 app.innerHTML=`<div class="xb"><b>${x.retest?'Retest':'Thinking exam'}</b><span class="pill" id="tmr" role="timer"></span></div>
 <div class="row" style="margin:8px 0 0" role="group" aria-label="Question size"><button id="zo" aria-label="Smaller question">A−</button><span id="zp" role="status"></span><button id="zi" aria-label="Bigger question">A+</button></div>
 <div class="card" id="qc" style="overflow-x:auto"><p class="sub" style="margin:0">${QB().secs[q.s]}${q.ch?' · Challenge':''}</p><div class="exq">${q.q}</div><p class="sub" style="margin:.4em 0">${q.multi?'<b>Select every correct answer.</b> There can be more than one.':'Choose one.'}${q.p&&ltr(x.i)!='a'?' You can use your earlier parts, and go back to change them.':''}</p>${xOpts(q.o,j=>a.s.includes(j),q.multi,a.lock,'o')}
 ${q.r&&a.lock?`<div id="why" style="margin-top:20px"><p class="sub" style="margin:0">Your answer is locked in. Now explain it.</p><div class="exq">${q.r.q}</div>${xOpts(q.r.o,j=>a.r===j,0,0,'r')}</div>`:''}</div>
 <div class="row">${pv<0?'':`<button id="pv">${same(pv)?'Go back to part ('+ltr(pv)+')':q.p?'Go back to the last question':'Go back'}</button>`}<button class="go" id="nx">${lockNext?'Lock in and explain':a.s.length?(same(x.i+1)?'Next part':q.p&&x.i+1<x.qs.length?'Next question':'Next'):same(x.i+1)?'Skip this part':'Skip'}</button><button id="hi">End the exam</button></div>
 ${ask?'<div class="card" id="cf">'+(ask==2?'<b>You have reached the end. Finish the exam?</b>'+(pv<0?'':'<p>You can still go back to questions that have time left.</p>'):'<b>End the exam now?</b><p>Anything you haven’t answered will count as not answered.</p>')+'<div class="row"><button class="go" id="yes">Finish the exam</button><button id="no">Keep working</button></div></div>':''}`;
 const tk=()=>{const r=Math.ceil((x.qend-Date.now())/1000);g('tmr').textContent=xClock(r)+' left';if(r<=0)xNext(1)};
 app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const j=+b.dataset.o,had=a.s.includes(j);
  if(!q.multi)a.s=had?[]:[j];else if(had)a.s=a.s.filter(k=>k!=j);else if(q.o[j].none)a.s=[j];else a.s=a.s.filter(k=>!q.o[k].none).concat(j);
  store();xShow();app.querySelector(`[data-o="${j}"]`).focus({preventScroll:true})});
 app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const j=+b.dataset.r;a.r=j;store();xShow();app.querySelector(`[data-r="${j}"]`).focus({preventScroll:true})});
 g('nx').onclick=()=>{if(lockNext){a.lock=1;store();xShow();g('why').scrollIntoView({block:'nearest'})}else xNext()};
 xZoom(0);g('zo').onclick=()=>xZoom(-1);g('zi').onclick=()=>xZoom(1);
 if(pv>=0)g('pv').onclick=()=>xGo(pv);
 g('hi').onclick=()=>{xShow(1);g('cf').scrollIntoView({block:'nearest'});g('no').focus({preventScroll:true})};
 if(ask){g('yes').onclick=xFinish;g('no').onclick=()=>xShow()}
 xwStart();if(!ask)lvSend(x);TM=setInterval(tk,500);tk()}

/* ok | part (some correct answers, no traps) | wrong | blank */
function xMark(q,a){const right=q.o.map((o,j)=>o.ok?j:-1).filter(j=>j>=0);if(!a.s.length)return'blank';if(a.s.some(j=>!q.o[j].ok))return'wrong';return a.s.length==right.length?'ok':'part'}
/* end = the parent ended it from the dashboard. What was answered so far is marked. */
function xFinish(end){end=end===1?1:0;clearInterval(TM);const x=save.exam;if(!x)return;xwStop();lvSend(x,1);
 const rec={id:x.id,t:Date.now(),evn:(x.evn||0)-(x.sh||0),sh:x.sh||0,mk:x.mk||0,retest:x.retest||0,end,qs:x.qs,a:x.a},b=xBuild(rec);save.reps=rpAll().concat(rec);rpTrim();
 save.examH=(save.examH||[]).concat({t:rec.t,sc:b.sc,n:b.max,retest:x.retest}).slice(-20);delete save.exam;store();rpPush();xReport(rec);scrollTo(0,0)}

/* marks, topics and thinking errors, worked out from the questions and answers */
function xBuild(x,sub=KID&&KID.sub){const mk=xMarks(x);let sc=0;const tags={},m=[],byS=QBS(sub).secs.map(()=>[0,0]),hit=(t,k)=>{if(t)(tags[t]=tags[t]||new Set()).add(k)};
 x.qs.forEach((q,k)=>{const a=x.a[k],v=xMark(q,a),p=mk[v];sc+=p;byS[q.s][0]+=p;byS[q.s][1]+=mk.ok;
  a.s.forEach(j=>hit(q.o[j].tag,k));const w=q.r?(a.r<0?'none':q.r.o[a.r].ok?'ok':'wrong'):'';if(w=='wrong')hit(q.r.o[a.r].tag,k);m.push({v,w})});
 return{...x,sc,max:x.qs.length*mk.ok,m,byS,tags:Object.entries(tags).map(([t,s])=>[t,[...s]]).sort((a,b)=>b[1].length-a[1].length)}}

/* ---- past reports: kept on this computer, and sent to the parent dashboard ---- */
function rpAll(){if(!save.reps){const o=save.examR;save.reps=o&&o.qs?[{id:[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,'0')).join(''),t:o.t,evn:o.evn||0,sh:o.sh||0,mk:o.mk||0,retest:o.retest||0,qs:o.qs,a:o.a}]:[];delete save.examR;store()}return save.reps}
/* the browser has limited room, so only the newest reports stay here */
function rpTrim(){while(save.reps.length>1&&(save.reps.length>15||JSON.stringify(save.reps).length>15e5))save.reps.shift()}
/* every finished exam of this student: the reports in this browser plus the ones saved online (exams done on another device or browser).
   Very old attempts have a score but no report, because only the last report used to be kept. */
function rpRows(on){const m=new Map();rpAll().forEach(p=>{const b=xBuild(p);m.set(p.id,{id:p.id,t:p.t,sc:b.sc,max:b.max,retest:p.retest,rec:p})});on.forEach(r=>{if(!m.has(r.id))m.set(r.id,r)});
 const L=[...m.values()];(save.examH||[]).forEach(h=>{if(!L.some(r=>Math.abs(r.t-h.t)<5000))L.push({t:h.t,sc:h.sc,max:h.n,retest:h.retest})});return L.sort((a,b)=>b.t-a.t)}
async function rpList(box){let L=[],note='';const paint=on=>{L=rpRows(on);box.innerHTML=`<div class="card">${L.map((r,n)=>`<div class="xb" style="margin:6px 0"><span>${new Date(r.t).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})}${r.retest?' <span class="pill">Retest</span>':''}</span><span class="row" style="margin:0"><b>${M(r.sc)} out of ${r.max} (${xPct(r.sc,r.max)})</b>${r.id?`<button data-rp="${n}">Open report</button>`:'<span class="sub" style="margin:0">Only the score was kept</span>'}</span></div>`).join('')||'<p class="sub" style="margin:0">No finished exams yet.</p>'}</div><p class="sub" id="rn" role="status">${note}</p>`;
  box.querySelectorAll('[data-rp]').forEach(b=>b.onclick=async()=>{const r=L[b.dataset.rp];let rec=r.rec;if(!rec){b.disabled=true;try{rec=rpClean((await rpGet(r.id)).report,KID.sub)}catch(e){}if(!box.isConnected)return;if(!rec){b.disabled=false;g('rn').textContent='Can’t open that report right now. Try again.';return}}xReport(rec);scrollTo(0,0)})};
 paint([]);if(!KID)return;try{const d=await rpGet('list');if(box.isConnected)paint(d.reports)}catch(e){note='Reports from other devices can’t be loaded right now.';if(box.isConnected)paint([])}}
async function rpGet(k){const r=await fetch('/api/progress?mine='+k,{headers:{'x-kid-token':KID.token||''},signal:AbortSignal.timeout(10000)});if(!r.ok)throw 0;return r.json()}
/* the past reports on a page of their own */
function rpHome(){clearInterval(TM);CUR={};SESS=null;xTools(false);app.innerHTML='<button class="back" id="bk">Back</button><h1>Past reports</h1><div id="rl"></div>';g('bk').onclick=xLeave;rpList(g('rl'))}
let rpBusy=false;
async function rpPush(){if(rpBusy)return;rpBusy=true;try{for(const p of rpAll().filter(p=>!p.up)){const b=xBuild(p),{up,...rec}=p;
  const r=await fetch('/api/progress?report=1',{method:'POST',headers:{'Content-Type':'application/json','x-kid-token':KID&&KID.token||''},body:JSON.stringify({...rec,sc:b.sc,max:b.max}),signal:AbortSignal.timeout(20000)});if(r.status==401)lvOut=true;
  if(r.ok||r.status==400){p.up=1;store()}else break}}catch(e){}rpBusy=false}
/* A report that came from the server was written by a browser we don't control: keep plain text and simple formatting only. */
function rpText(h){const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),walk=n=>[...n.childNodes].map(c=>{if(c.nodeType==3)return esc(c.data);if(c.nodeType!=1||/^(script|style|template)$/i.test(c.tagName))return'';const t=c.tagName.toLowerCase();
  if(t=='br')return'<br>';if(!['span','sup','sub','b','i','small'].includes(t))return walk(c);const k=c.getAttribute('class');return '<'+t+(k=='fr'||k=='ln'?' class="'+k+'"':'')+'>'+walk(c)+'</'+t+'>'}).join('');
 return walk(new DOMParser().parseFromString('<body>'+String(h==null?'':h).slice(0,5000),'text/html').body)}
function rpClean(d,sub){const B=QBS(sub),N=v=>Number.isFinite(+v)?Math.trunc(+v):0,opt=o=>(Array.isArray(o)?o:[]).slice(0,10).map(o=>({t:rpText(o.t),ok:!!o.ok,w:o.w?rpText(o.w):'',tag:Object.hasOwn(B.tags,String(o.tag))?String(o.tag):''}));
 const qs=(Array.isArray(d.qs)?d.qs:[]).slice(0,100).map(q=>({id:B.t.some(t=>t.id===q.id)||/^v\d+-\d$/.test(q.id)&&xBigOf(B,q.id)?q.id:'',...(/^\d{1,2}[a-d]$/.test(q.p)?{p:q.p}:{}),s:Math.min(B.secs.length-1,Math.max(0,N(q.s))),multi:!!q.multi,q:rpText(q.q),e:rpText(q.e),o:opt(q.o),r:q.r?{q:rpText(q.r.q),o:opt(q.r.o)}:null}));
 return{t:N(d.t),evn:N(d.evn),sh:N(d.sh),mk:d.mk?1:0,retest:d.retest?1:0,end:d.end?1:0,qs,a:qs.map((q,k)=>{const a=(d.a||[])[k]||{},r=N(a.r);return{s:[...new Set((Array.isArray(a.s)?a.s:[]).map(N))].filter(j=>j>=0&&j<q.o.length),r:q.r&&a.r!=null&&r>=0&&r<q.r.o.length?r:-1,out:a.out?1:0}})}}

/* the grid of numbered boxes: l = [{s: section, m: mark}], cur = the question being answered now, link = tapping a box opens that question */
const XV={ok:['✓','var(--ok)','right'],part:['½','var(--pen)','partly right'],wrong:['✗','var(--bad)','not right'],blank:['–','var(--mute)','not answered']};
const xGrid=(l,S,cur,link)=>`<div style="display:flex;flex-wrap:wrap;gap:6px">${l.map((q,j)=>{const v=XV[q.m],c=j===cur,t=`Question ${xLab(l,j)}: ${S[q.s]}, ${v?v[2]:c?'now':'not reached'}`,k=link?'a':'span';return `<${k} ${link?`href="#q${j}" aria-label="${t}"`:''} title="${t}" style="width:44px;text-align:center;border:2px solid ${c?'var(--ac)':'var(--line)'};border-radius:8px;font-size:.85rem;line-height:1.4;padding:2px 0;color:inherit;text-decoration:none">${xLab(l,j)}<br><b style="color:${v?v[1]:'inherit'}">${v?v[0]:c?'now':'·'}</b></${k}>`}).join('')}</div>`;
const xPct=(a,b)=>M(Math.round(a/b*100))+'%';
/* p = {box, sub, back} when the parent opens a report from the dashboard */
function xReport(rec,p){if(!p){clearInterval(TM);xTools(false)}const sub=p?p.sub:KID&&KID.sub,B=QBS(sub),bio=sub=='bio',box=p?p.box:app,G=k=>box.querySelector('#'+k),r=xBuild(rec,sub);
 const lucky=r.m.map((x,k)=>x.v=='ok'&&x.w=='wrong'?k:-1).filter(k=>k>=0),sure=r.m.filter(x=>x.v=='ok'&&x.w=='ok').length,part=r.m.map((x,k)=>x.v=='part'?k:-1).filter(k=>k>=0);
 const redo=[...new Set(r.qs.filter((q,k)=>r.m[k].v!='ok'||r.m[k].w=='wrong').map(q=>q.id).filter(id=>id&&(p||xBy(id))))],qn=ks=>ks.map((k,n)=>`<a href="#q${k}">${n?'and here':'see it here'}</a>`).join(', ');
 const tg=(l,ti)=>l.length?`<h2>${ti}</h2><div class="card">${l.map(([t,ks])=>`<p><b>${B.tags[t][0]}</b> (${qn(ks)})<br>${B.tags[t][1]}</p>`).join('')}</div>`:'';
 const V={ok:'✓ Right',part:'Partly right',wrong:'✗ Not right',blank:'Not answered'};
 box.innerHTML=`<button class="back" id="bk">Back</button><h1>${r.retest?'Retest':'Exam'} report</h1><p class="sub">${new Date(r.t).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})}</p>
 <div class="card"><div class="big">${M(r.sc)} out of ${r.max||r.n} (${xPct(r.sc,r.max||r.n)})</div>${r.mk?`<p>${[['ok','right'],['part','partly right'],['wrong','wrong'],['blank','not answered']].map(v=>r.m.filter(x=>x.v==v[0]).length+' '+v[1]).join(', ')}. Marks lost for wrong answers: ${r.m.filter(x=>x.v=='wrong').length}.</p>`:''}${r.end?`<p><b>${p?'You ended this from the dashboard.':'The person who set this has ended it.'}</b> ${p?'Everything answered before that was':'Your answers up to then were'} marked.</p>`:''}${r.evn?`<p>Left the exam screen ${r.evn==1?'once':r.evn+' times'}.</p>`:''}${r.sh?`<p>Screenshot or print keys were pressed ${r.sh==1?'once':r.sh+' times'}.</p>`:''}
 ${r.byS.map((b,s)=>b[1]?`<div class="xb"><span>${B.secs[s]}</span><span class="row" style="margin:0"><span class="bar"><i style="width:${Math.max(0,b[0]/b[1]*100)}%"></i></span><span>${M(b[0])} / ${b[1]} (${xPct(b[0],b[1])})</span></span></div>`:'').join('')}</div>
 <h2>Question by question</h2><div class="card">${xGrid(r.qs.map((q,k)=>({s:q.s,p:q.p,m:r.m[k].v})),B.secs,-1,1)}<p class="sub noprint" style="margin:10px 0 0">Tap a box to see that question.</p></div>
 ${tg(r.tags.filter(x=>x[1].length>1),'Habits to fix (seen more than once)')}${tg(r.tags.filter(x=>x[1].length==1),'Seen once')}
 ${lucky.length||part.length||sure?`<h2>How secure is it?</h2><div class="card">${sure?`<p><b>Secure:</b> some answers were right with the right reason.</p>`:''}${lucky.length?`<p><b>Lucky, not secure:</b> right answer, wrong reason (${qn(lucky)}).</p>`:''}${part.length?`<p><b>Missed a correct answer:</b> no traps chosen, but another correct answer was left out (${qn(part)}). ${bio?'Check every option before moving on.':'A factorised form and an expanded form can both be right.'}</p>`:''}</div>`:''}
 <div class="row noprint">${!p&&redo.length?`<button class="go" id="rt">Retest the missed ones${bio?'':' with new numbers'}</button>`:''}${p?'':'<button id="ne">New full exam</button>'}<button id="pp">Print the report</button></div>
 <h2>Answers and corrections</h2><div class="row noprint" id="rf" role="group" aria-label="Choose which answers to show">${[['','All'],['wrong','Wrong'],['part','Partly right'],['blank','Not answered'],['ok','Right']].map(([v,l])=>{const c=r.m.filter(x=>!v||x.v==v).length;return `<button data-f="${v}" ${c?'':'disabled style="opacity:.45;cursor:default"'}>${l} (${c})</button>`}).join('')}</div>${r.qs.map((q,k)=>{const a=r.a[k],m=r.m[k],line=(o,on,sq)=>`<div style="margin:6px 0">${o.ok?'<b style="color:var(--ok)">✓</b>':on?'<b style="color:var(--bad)">✗</b>':'<span style="opacity:.6">'+(sq?'☐':'○')+'</span>'} ${o.t}${on?' <span class="pill">chosen</span>':''}${on&&!o.ok&&o.w?`<br><span class="sub">The thinking: ${o.w}</span>`:''}</div>`;
  return `<div class="card" id="q${k}" data-v="${m.v}"><div class="xb"><b>${xLab(r.qs,k)}. ${B.secs[q.s]}</b><span>${V[m.v]}${r.mk?' · '+(m.v=='wrong'?'−1':m.v=='ok'?'+4':m.v=='part'?'+2':'0'):''}${a.out?' · time ran out':''}</span></div><div class="exq">${q.q}</div><p class="sub" style="margin:.3em 0">${q.multi?'More than one answer can be correct.':'One correct answer.'}</p>${q.o.map((o,j)=>line(o,a.s.includes(j),q.multi)).join('')}<div class="fb ok">${q.e}</div>${q.r?`<p style="margin-bottom:0"><b>${q.r.q}</b>${m.w=='none'?' <span class="sub">Not answered.</span>':''}</p>${q.r.o.map((o,j)=>line(o,a.r===j)).join('')}`:''}</div>`}).join('')}`;
 /* the tabs show one kind of answer at a time; a "see it here" link always shows its question */
 const show=f=>{box.querySelectorAll('#rf button').forEach(b=>{const on=b.dataset.f==f;b.classList.toggle('go',on);b.setAttribute('aria-pressed',on)});box.querySelectorAll('[data-v]').forEach(c=>c.hidden=!!f&&c.dataset.v!=f)};show('');
 box.querySelectorAll('#rf button').forEach(b=>b.onclick=()=>show(b.dataset.f));box.querySelectorAll('a[href^="#q"]').forEach(a=>a.onclick=e=>{e.preventDefault();show('');G(a.getAttribute('href').slice(1)).scrollIntoView()});
 G('bk').onclick=p?p.back:xLeave;if(G('ne'))G('ne').onclick=examHome;G('pp').onclick=()=>print();if(G('rt'))G('rt').onclick=async()=>{fsGo();G('rt').disabled=true;const s=await xSettings();if(xFresh({ids:redo,sec:s.sec}))return;if(G('rt'))xStart(redo.map(xBy).filter(Boolean).sort((a,b)=>a.d-b.d),1,s.sec)}}
