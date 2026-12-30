/* The exam sends its state to /api/progress. xLive() is the parent dashboard: exam settings and live progress (also at #parent). */
const lvText=h=>String(h).replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g,'($1) / ($2)').replace(/<sup>2<\/sup>/g,'²').replace(/<sup>3<\/sup>/g,'³').replace(/<br>|<span class="ln">/g,' \n').replace(/<[^>]+>/g,'').trim();
if(!AbortSignal.timeout)AbortSignal.timeout=ms=>{const c=new AbortController();setTimeout(()=>c.abort(),ms);return c.signal}; /* older Safari */
let lvBusy=false,lvNext=null,lvOut=false,lvBad=false;
/* one request at a time, always the newest state. A request that hangs is dropped after 8 seconds, so it can't hold up the ones after it.
   A finished exam (save.examP) is kept until it arrives. lvOut = the server says this login is no longer valid. */
async function lvPush(p){if(p)lvNext=p;if(lvBusy)return;const s=lvNext||save.examP;if(!s)return;lvBusy=true;lvNext=null;let ok=false;
 try{const r=await fetch('/api/progress',{method:'POST',headers:{'Content-Type':'application/json','x-kid-token':KID&&KID.token||''},body:JSON.stringify(s),keepalive:!lvBad,signal:AbortSignal.timeout(8000)});ok=r.ok||r.status==400;lvBad=false;lvOut=r.status==401;if(r.ok&&!s.done){const d=await r.json();if(save.exam&&save.exam.id==s.id)setTimeout(xPause,0,!!d.pause)}}catch(e){lvBad=!lvBad} /* after a failure, try the plain way */
 lvBusy=false;if(ok&&s.done&&save.examP&&save.examP.id==s.id){delete save.examP;store()}
 if(lvNext||(ok&&save.examP))lvPush()}
/* every 5 seconds: send the running exam again (the answer says whether it is paused). Every 15: whatever has not arrived yet */
let lvTick=0;setInterval(()=>{lvTick++;if(xwLive&&save.exam){if(!lvBusy)lvSend(save.exam)}else if(lvTick%3==0&&!lvOut){lvPush();if(KID&&save.reps&&save.reps.some(p=>!p.up))rpPush()}},5000);
function lvSend(x,done){if(!x.id){x.id=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,'0')).join('');if(!done)store()}
 const q=x.qs[x.i],a=x.a[x.i],left=Math.min(x.sec||XDEF.sec,Math.max(0,Math.ceil((x.pz!=null?x.pz:x.qend-Date.now())/1000)));
 const p={id:x.id,i:x.i,left,done:done?1:0,retest:x.retest||0,mk:x.mk||0,hd:x.hd||0,evn:x.evn||0,sh:x.sh||0,nofs:x.nofs||0,pz:x.pz==null?0:x.pr?2:1,ev:(x.ev||[]).map(e=>({k:e.k,q:e.q,s:e.s,ago:Math.max(0,Math.round((Date.now()-e.at)/1000))})),q:lvText(q.q),chosen:a.s.map(j=>lvText(q.o[j].t)).join('  |  '),qs:x.qs.map((k,n)=>({s:k.s,p:k.p,m:done||(n<=x.hi&&n!=x.i)?xMark(k,x.a[n]):''}))};
 if(done){save.examP=p;store()}lvPush(p)}
if(save.examP)lvPush();

const LVK={hide:'switched to another tab or app, or minimised the page',blur:'moved to another window or desktop',fs:'left full screen',reload:'closed or refreshed the page',shot:'may have taken a screenshot (pressed screenshot or print keys)'};
const lvDur=s=>s<60?s+' sec':Math.floor(s/60)+' min '+s%60+' sec';
let lvAudio=null;
function lvBeep(){if(!lvAudio)return;try{[0,.25,.5].forEach(d=>{const o=lvAudio.createOscillator(),v=lvAudio.createGain(),t=lvAudio.currentTime+d;o.frequency.value=880;v.gain.setValueAtTime(.25,t);v.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(v).connect(lvAudio.destination);o.start(t);o.stop(t+.2)})}catch(e){}}
function lvAlert(t){lvBeep();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}try{if(window.Notification&&Notification.permission=='granted')new Notification('Exam alert',{body:t,tag:'exam-'+Date.now()})}catch(e){}}
/* the parent's code is only kept while the dashboard is open: home() clears it, and it is never stored */
let lvCode='';try{sessionStorage.removeItem('lv')}catch(e){}
addEventListener('pageshow',e=>{if(e.persisted&&g('dw'))location.reload()});
const LVSUB={maths:'Maths',bio:'Biology'};
function xLive(msg){if(KID){if(location.hash)history.replaceState(null,'',location.pathname);return home()} /* never while a student is signed in */
 clearInterval(TM);CUR={};SESS=null;
 const leave=()=>{clearInterval(TM);if(location.hash)history.replaceState(null,'',location.pathname);xLeave()};xTools(false);document.title='Parent dashboard';
 if(!lvCode||msg){app.innerHTML=`<button class="back" id="bk">Back</button><h1>Parent dashboard</h1><div class="card"><form id="lf"><label for="lc"><b>Enter your private code</b></label><div class="row"><input type="password" id="lc" autocomplete="off"><button class="go">Open</button></div></form>${msg?`<div class="fb no" role="alert">${msg}</div>`:''}</div>`;
  g('bk').onclick=leave;g('lf').onsubmit=e=>{e.preventDefault();lvCode=g('lc').value.trim();if(lvCode)xLive()};g('lc').focus();return}
 app.innerHTML=`<div id="dw"><button class="back" id="bk">Back</button><h1>Parent dashboard</h1><div class="card"><b>Alerts</b><p class="sub" style="margin:.2em 0">Sound and a pop-up when a student leaves the exam or presses screenshot keys. Keep this page open for them to work.</p><div class="row"><button id="al">Turn on alerts</button><span id="as" role="status"></span></div></div><h2>Live progress</h2><p class="sub" id="ls">Loading…</p><div id="lb"></div><div class="row"><button id="lo" hidden></button></div><h2>Past reports</h2><div id="pr"></div><h2>Logins and exam settings</h2><div id="sc"></div></div><div id="rv"></div>`;
 g('bk').onclick=leave;
 const alS=()=>{const n=window.Notification?Notification.permission:'none';if(lvAudio){g('al').hidden=true;g('as').textContent='Alerts are on ✓'+(n=='granted'?'':' (sound only: this browser is not showing pop-ups)')}};alS();
 g('al').onclick=async()=>{try{lvAudio=new (window.AudioContext||window.webkitAudioContext)();await lvAudio.resume()}catch(e){}try{if(window.Notification&&Notification.permission=='default')await Notification.requestPermission()}catch(e){}if(g('al')){alS();lvBeep()}};
 let D=null,KS=[],off=0,busy=false,n=0,prAt=0,prDone='',old=false;const got=new Set();const seen={};let first=true;
 const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const kid=id=>KS.find(k=>k.id==id)||KS[0]||{sub:'maths'},who=k=>k.name||LVSUB[k.sub]+' student';
 const watch=()=>{D.forEach(e=>{const n=e.evn||0,was=seen[e.id],nw=was==null?(first?(e.done?[]:e.ev.filter(v=>v.s<0)):e.ev):n>was?e.ev.slice(-(n-was)):[];if(nw.length)lvAlert([...new Set(nw.map(l=>who(kid(e.kid))+(e.retest?' (retest) ':' ')+LVK[l.k]+' on question '+xLab(e.qs,l.q)+'.'))].join(' '));seen[e.id]=n});first=false};
 /* unfinished exams only: finished ones are under Past reports. One card for each student: the exam being written now, or else their latest
    one if it stopped. Older unfinished ones are behind a button. An exam whose report has arrived is finished, even if its last update never came. */
 const isLive=(e,now)=>!e.done&&!got.has(e.id)&&now-e.t<90000; /* an open exam reports every 5 seconds */
 let pzBusy=false,hold=false;
 const draw=()=>{if(!D||!g('lb')||hold)return;const fo=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.pz:'';const now=Date.now()+off,A=D.slice().sort((a,b)=>isLive(b,now)-isLive(a,now)||b.t-a.t),L=A.filter(e=>!e.done&&!got.has(e.id)),top=L.filter(e=>A.find(f=>f.kid==e.kid)==e),rest=L.filter(e=>!top.includes(e));
  g('lo').hidden=!rest.length;g('lo').textContent=old?'Hide unfinished exams':'Show unfinished exams ('+rest.length+')';
  g('lb').innerHTML=(top.length?'':'<div class="card">No one is writing an exam or retest now. Finished ones are under Past reports.</div>')+top.concat(old?rest:[]).map(e=>{const K=kid(e.kid),S=QBS(K.sub).secs,mk=xMarks(e),N=e.qs.length,left=e.left-Math.floor((now-e.t)/1000),sc=e.qs.reduce((s,q)=>s+(mk[q.m]||0),0),upto=e.qs.filter(q=>q.m).length,live=isLive(e,now),cnt=v=>e.qs.filter(q=>q.m==v).length;
   const when=new Date(e.t).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
   return `<div class="card"><div class="xb"><b>${esc(who(K))} · ${LVSUB[K.sub]}${e.retest?' · <span class="pill">Retest</span>':e.hd?' · <span class="pill">'+(e.hd==2?'Very hard':'Hard')+'</span>':''} · ${!live?'No updates arriving':e.pz==1?'Paused':e.pz==2?'Ready to continue':'Writing now'}</b><span class="sub" style="margin:0">Last update ${when}</span></div>
   ${live?'':`<div class="fb no" style="margin:10px 0">Nothing has arrived for ${lvDur(Math.floor((now-e.t)/1000))}. The page may be closed, the computer asleep or the internet off. If the exam is still open on the student’s screen, refresh that page: the exam continues from the same place.</div>`}<div class="big">Question ${e.qs[e.i].p?e.qs[e.i].p.slice(0,-1)+', part ('+e.qs[e.i].p.slice(-1)+')':e.i+1+' of '+N}</div>
   <p>${live?`<span class="pill">${xClock(e.pz?e.left:left)} left on this ${e.qs[0].p?'part':'question'}</span> `:''}Score so far: ${M(sc)} out of ${upto*mk.ok}</p><p><b>Still to complete: ${N-upto}${e.qs[0].p?' parts':''}</b> (including the current ${e.qs[0].p?'part':'question'}) · Answered or skipped: ${upto}</p><p>${cnt('ok')} right, ${cnt('part')} partly right, ${cnt('wrong')} wrong, ${cnt('blank')} skipped or out of time</p>
   ${e.ev.length?`<div class="fb no" style="margin:10px 0"><b>${e.ev.some(v=>v.s<0)?'Away from the exam now. ':''}${[[e.evn-(e.sh||0),'Left the exam'],[e.sh||0,'Possible screenshot']].filter(p=>p[0]>0).map(p=>p[1]+' '+(p[0]==1?'once':p[0]+' times')).join(' · ')}</b>${e.ev.slice().reverse().slice(0,8).map(v=>`<br>${new Date(v.at).toLocaleTimeString('en-GB',{hour:'numeric',minute:'2-digit'})} · question ${xLab(e.qs,v.q)}: ${LVK[v.k]}${v.k=='shot'?'':v.s<0?', not back yet':', away '+lvDur(v.s)}`).join('')}${e.evn>8?'<br>Showing the latest 8.':''}</div>`:e.i?'<p class="sub" style="margin:0">Has not left the exam.</p>':''}${e.nofs?'<p class="sub" style="margin:0">Full screen would not open on this device. Leaving the page is still recorded.</p>':''}
   <p class="sub" style="margin:0">${S[e.qs[e.i].s]}</p><p style="white-space:pre-line;margin:.2em 0"><b>${esc(e.q)}</b></p><p>Current choice: ${e.chosen?esc(e.chosen):'nothing chosen yet'}</p>
   ${xGrid(e.qs,S,e.i)}${live||e.pause||e.pz?`<div class="row"><button data-pz="${esc(e.id)}" data-on="${e.pause?0:1}" ${pzBusy?'disabled':''}>${e.pause?'Resume':'Pause'} ${e.retest?'retest':'exam'}</button><span>${e.pause?(e.pz==1?'The question is hidden and the clock has stopped.':'Pausing… it takes a few seconds.'):e.pz==1?'Resuming…':e.pz==2?'The student has to press Continue. The clock is still stopped.':''}</span></div>`:''}</div>`}).join('');if(fo){const b=g('lb').querySelector(`[data-pz="${fo}"]`);if(b)b.focus({preventScroll:true})}};
 /* the cards are redrawn every second, so wait while a button is being pressed */
 g('lb').onpointerdown=e=>{if(e.target.closest('[data-pz]')){hold=true;setTimeout(()=>{hold=false},1500)}};
 g('lb').onclick=async e=>{const b=e.target.closest('[data-pz]');hold=false;if(!b||pzBusy)return;pzBusy=true;b.disabled=true;let ok=false;
  try{ok=(await fetch('/api/progress?pause=1',{method:'PUT',headers:{'Content-Type':'application/json','x-parent-code':encodeURIComponent(lvCode)},body:JSON.stringify({id:b.dataset.pz,on:+b.dataset.on}),signal:AbortSignal.timeout(10000)})).ok}catch(e){}
  pzBusy=false;if(!g('lb'))return;if(ok){const x=D.find(e=>e.id==b.dataset.pz);if(x)x.pause=b.dataset.on=='1'}else alert('That did not work. Check your internet connection and try again.');draw()};
 /* past reports: a report opens over the dashboard, which keeps updating and alerting behind it */
 let prKey='';const prAll={};
 const past=l=>{const key=JSON.stringify([l,KS.map(who)]);if(key==prKey)return;prKey=key;const row=(k,p)=>`<div class="xb" style="margin:6px 0"><span>${new Date(p.t).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})}${p.retest?' <span class="pill">Retest</span>':''}</span><span class="row" style="margin:0"><b>${M(p.sc)} out of ${p.max} (${xPct(p.sc,p.max)})</b><button data-k="${k.id}" data-r="${esc(p.id)}">Open</button></span></div>`;
  const paint=()=>{g('pr').innerHTML=KS.map(k=>{const a=l[k.id]||[],show=prAll[k.id]?a:a.slice(0,8);return `<div class="card"><b>${esc(who(k))} · ${LVSUB[k.sub]}</b>${show.map(p=>row(k,p)).join('')||'<p class="sub" style="margin:.2em 0">No reports yet.</p>'}${a.length>show.length?`<div class="row"><button data-all="${k.id}">Show all ${a.length}</button></div>`:''}</div>`}).join('')+'<p class="sub" id="pe" role="status"></p>';
   g('pr').querySelectorAll('[data-all]').forEach(b=>b.onclick=()=>{prAll[b.dataset.all]=1;paint()});
   g('pr').querySelectorAll('[data-r]').forEach(b=>b.onclick=async()=>{b.disabled=true;let t='Can’t open that report right now. Try again.';
    try{const r=await fetch('/api/progress?report='+b.dataset.r+'&kid='+b.dataset.k,{headers:{'x-parent-code':encodeURIComponent(lvCode)}}),d=await r.json();
     if(r.ok&&d.report&&g('dw')){const y=scrollY,k=kid(b.dataset.k);g('dw').hidden=true;xReport(rpClean(d.report,k.sub),{box:g('rv'),sub:k.sub,back:()=>{g('rv').innerHTML='';g('dw').hidden=false;scrollTo(0,y)}});g('rv').querySelector('h1').textContent+=': '+who(k);scrollTo(0,0);t=''}else if(r.status==404)t='That report is no longer stored.'}catch(e){}
    b.disabled=false;if(g('pe'))g('pe').textContent=t})};paint()};
 const ERR={'bad settings':'Use 5 to 50 questions and 0.5 to 10 minutes.','bad username':'The username needs 3 to 20 letters or numbers, without spaces.','username taken':'The other student already has that username.','bad password':'The password needs at least 6 characters.'};
 /* the forms are drawn once, so that a refresh never wipes what is being typed */
 const fill=()=>{if(g('sc').firstChild)return;const row=(k,l,x)=>`<div class="row"><label for="${k}" style="min-width:12em">${l}</label><input id="${k}" ${x}></div>`;
  /* the password box appears only when asked for, so that a browser can't fill it in and change the password by accident */
  const pwRow=(i,l)=>row(i+'pw',l,'type="password" maxlength="64" autocomplete="new-password"'),pwBtn=i=>{const b=g(i+'pc');if(b)b.onclick=()=>{g(i+'pb').innerHTML=pwRow(i,'New password');g(i+'pw').focus()}};
  g('sc').innerHTML=KS.map(k=>{const i=k.id,s=k.settings||XDEF;return `<form class="card" data-k="${i}"><b>${LVSUB[k.sub]}${k.sub=='bio'?' · Class 10':''}</b>
   ${row(i+'nm','Student’s name',`type="text" maxlength="30" autocomplete="off" value="${esc(k.name)}"`)}${row(i+'us','Username',`type="text" maxlength="20" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(k.user)}"`)}<div id="${i}pb">${k.has?`<div class="row"><span style="min-width:12em">Password</span><button type="button" id="${i}pc">Change password</button></div>`:pwRow(i,'Password')}</div>
   <div class="row"><label for="${i}hd" style="min-width:12em">Exam type</label><select id="${i}hd"><option value="0">Normal (mixed levels)</option><option value="1"${s.hard==1?' selected':''}>${XHARD} hard questions</option>${k.sub=='maths'?`<option value="2"${s.hard==2?' selected':''}>${XBIG} very hard questions with parts</option>`:''}</select></div>
   ${row(i+'sn','Number of questions',`type="number" min="5" max="50" step="1" required value="${s.n}"`)}${row(i+'sm','Minutes for each question',`type="number" min="0.5" max="10" step="0.5" required value="${s.sec/60}"`)}
   <p class="sub" id="${i}st" style="margin:10px 0 0"></p><div class="row"><button class="go" id="${i}sb">Save</button><span id="${i}so" role="status"></span></div></form>`}).join('');
  KS.forEach(k=>{const i=k.id,v=x=>g(i+x)?g(i+x).value:'',say=t=>{g(i+'so').textContent=t};pwBtn(i);
   const tot=()=>{const h=+v('hd'),m=(h==2?XBIG*XPARTS:h?XHARD:v('sn'))*v('sm');g(i+'sn').disabled=!!h;app.querySelector(`label[for="${i}sm"]`).textContent='Minutes for each '+(h==2?'part':'question');g(i+'sn').parentNode.style.display=h?'none':'';g(i+'st').textContent=(m>0?`Longest possible exam: ${m} minutes. `:'')+(h?`Every new exam has ${h==2?XBIG+' very hard questions with '+XPARTS+' parts each':XHARD+' hard questions'} until you change this back to Normal.`:'These settings apply from the next exam.')};tot();
   app.querySelector(`[data-k="${i}"]`).oninput=()=>{say('');tot()};
   app.querySelector(`[data-k="${i}"]`).onsubmit=async e=>{e.preventDefault();g(i+'sb').disabled=true;let t='Not saved. Check your connection and try again.';
    try{const r=await fetch('/api/progress',{method:'PUT',headers:{'Content-Type':'application/json','x-parent-code':encodeURIComponent(lvCode)},body:JSON.stringify({kid:i,name:v('nm'),user:v('us'),pw:v('pw'),n:+v('sn'),hard:+v('hd'),sec:Math.round(v('sm')*60)})}),d=await r.json();
     if(r.ok){t='Saved ✓'+(v('us')?'':' (no login yet)')+(v('pw')&&k.has?' Password changed: the student must sign in again.':'');if(v('us')){LG[i]=true;try{localStorage.setItem('lg',JSON.stringify(LG))}catch(e){}if(v('pw'))k.has=true;if(k.has&&g(i+'pw')){g(i+'pb').innerHTML=`<div class="row"><span style="min-width:12em">Password</span><button type="button" id="${i}pc">Change password</button></div>`;pwBtn(i)}}}else if(ERR[d.error])t='Not saved. '+ERR[d.error]}catch(e){}
    if(g(i+'so')){say(t);g(i+'sb').disabled=false}}})};
 const get=async()=>{if(busy)return;busy=true;const st=t=>{if(g('ls'))g('ls').textContent=t};
  try{const want=!prAt||Date.now()-prAt>60000,r=await fetch('/api/progress'+(want?'?reports=1':''),{headers:{'x-parent-code':encodeURIComponent(lvCode)},signal:AbortSignal.timeout(10000)}),d=await r.json().catch(()=>({}));if(!g('ls'))return;
   if(r.status==401){lvCode='';return xLive('That code is not right.')}
   if(r.status==429){lvCode='';return xLive('Too many wrong tries. Wait 15 minutes.')}
   if(r.status==503){clearInterval(TM);return st(d.missing=='code'?'Setup is not finished: add PARENT_CODE (8 characters or more) in Vercel, then redeploy.':'Setup is not finished: connect the Redis database in Vercel, then redeploy.')}
   if(!r.ok||!d.exams||!d.kids)throw 0;D=d.exams;KS=d.kids;D.forEach(e=>e.ev=e.ev||[]);fill();if(d.reports){prAt=Date.now();Object.values(d.reports).flat().forEach(p=>got.add(p.id));past(d.reports)}{const k=D.filter(e=>e.done).map(e=>e.id).join();if(k!=prDone){prDone=k;if(!want)prAt=0}}if(D.some(e=>e.done&&!got.has(e.id)&&d.now-e.t<120000))prAt=0; /* just finished: its report is on the way */watch();off=d.now-Date.now();st('Updates every 5 seconds. Last checked '+new Date().toLocaleTimeString('en-GB')+'.');draw()}
  catch(e){st('Can’t reach the progress store right now. Trying again.')}finally{busy=false}};
 g('lo').onclick=()=>{old=!old;draw()};
 get();TM=setInterval(()=>{if(!g('ls'))return clearInterval(TM);if(!document.hidden)draw();if(++n%5==0)get()},1000)}
addEventListener('hashchange',()=>{if(/^#(live|parent)$/.test(location.hash)&&!KID&&!save.exam)xLive()});
