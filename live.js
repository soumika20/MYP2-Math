/* The exam sends its state to /api/progress. xLive() is the parent dashboard: exam settings and live progress (also at #parent). */
const lvText=h=>String(h).replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g,'($1) / ($2)').replace(/<sup>2<\/sup>/g,'²').replace(/<sup>3<\/sup>/g,'³').replace(/<br>|<span class="ln">/g,' \n').replace(/<[^>]+>/g,'').trim();
let lvBusy=false,lvNext=null;
/* one request at a time, always the newest state; a finished exam is kept and retried until it arrives */
async function lvPush(p){if(p)lvNext=p;if(lvBusy||!lvNext)return;lvBusy=true;const s=lvNext;lvNext=null;let ok=false;
 try{const r=await fetch('/api/progress',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(s),keepalive:true});ok=r.ok||r.status==400}catch(e){}
 lvBusy=false;if(ok&&s.done&&save.examP&&save.examP.id==s.id){delete save.examP;store()}
 if(lvNext)lvPush();else if(!ok&&s.done)setTimeout(()=>{if(!lvNext&&save.examP)lvPush(save.examP)},20000)}
function lvSend(x,done){if(!x.id){x.id=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,'0')).join('');if(!done)store()}
 const q=x.qs[x.i],a=x.a[x.i],left=Math.min(x.sec||XDEF.sec,Math.max(0,Math.ceil((x.qend-Date.now())/1000)));
 const p={id:x.id,i:x.i,left,done:done?1:0,retest:x.retest||0,evn:x.evn||0,sh:x.sh||0,nofs:x.nofs||0,ev:(x.ev||[]).map(e=>({k:e.k,q:e.q,s:e.s,ago:Math.max(0,Math.round((Date.now()-e.at)/1000))})),q:lvText(q.q),chosen:a.s.map(j=>lvText(q.o[j].t)).join('  |  '),qs:x.qs.map((k,n)=>({s:k.s,m:done||n<x.i?xMark(k,x.a[n]):''}))};
 if(done){save.examP=p;store()}lvPush(p)}
if(save.examP)lvPush(save.examP);

const LVK={hide:'switched to another tab or app, or minimised the page',blur:'moved to another window or desktop',fs:'left full screen',reload:'closed or refreshed the page',shot:'may have taken a screenshot (pressed screenshot or print keys)'};
const lvDur=s=>s<60?s+' sec':Math.floor(s/60)+' min '+s%60+' sec';
let lvAudio=null;
function lvBeep(){if(!lvAudio)return;try{[0,.25,.5].forEach(d=>{const o=lvAudio.createOscillator(),v=lvAudio.createGain(),t=lvAudio.currentTime+d;o.frequency.value=880;v.gain.setValueAtTime(.25,t);v.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(v).connect(lvAudio.destination);o.start(t);o.stop(t+.2)})}catch(e){}}
function lvAlert(t){lvBeep();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}try{if(window.Notification&&Notification.permission=='granted')new Notification('Exam alert',{body:t,tag:'exam-'+Date.now()})}catch(e){}}
let lvCode='';
function xLive(msg){clearInterval(TM);CUR={};SESS=null;try{lvCode=lvCode||sessionStorage.getItem('lv')||''}catch(e){}
 const leave=()=>{clearInterval(TM);if(location.hash)history.replaceState(null,'',location.pathname);xLeave()};xTools(false);
 if(!lvCode||msg){app.innerHTML=`<button class="back" id="bk">Back to all lessons</button><h1>Parent dashboard</h1><div class="card"><form id="lf"><label for="lc"><b>Enter your private code</b></label><div class="row"><input type="password" id="lc" autocomplete="off"><button class="go">Open</button></div></form>${msg?`<div class="fb no" role="alert">${msg}</div>`:''}</div>`;
  g('bk').onclick=leave;g('lf').onsubmit=e=>{e.preventDefault();lvCode=g('lc').value.trim();if(lvCode)xLive()};g('lc').focus();return}
 app.innerHTML=`<button class="back" id="bk">Back to all lessons</button><h1>Parent dashboard</h1><div class="card" id="sc"><b>Exam settings</b><form id="sf" hidden><div class="row"><label for="sn">Number of questions</label><input type="number" id="sn" min="5" max="50" step="1" required></div><div class="row"><label for="sm">Minutes for each question</label><input type="number" id="sm" min="0.5" max="10" step="0.5" required></div><p class="sub" id="st" style="margin:10px 0 0"></p><div class="row"><button class="go" id="sb">Save settings</button><span id="so" role="status"></span></div></form></div><div class="card"><b>Alerts</b><p class="sub" style="margin:.2em 0">Sound and a pop-up when he leaves the exam or presses screenshot keys. Keep this page open for them to work.</p><div class="row"><button id="al">Turn on alerts</button><span id="as" role="status"></span></div></div><h2>Live progress</h2><p class="sub" id="ls">Loading…</p><div id="lb"></div>`;g('bk').onclick=leave;
 const alS=()=>{const n=window.Notification?Notification.permission:'none';if(lvAudio){g('al').hidden=true;g('as').textContent='Alerts are on ✓'+(n=='granted'?'':' (sound only: this browser is not showing pop-ups)')}};alS();
 g('al').onclick=async()=>{try{lvAudio=new (window.AudioContext||window.webkitAudioContext)();await lvAudio.resume()}catch(e){}try{if(window.Notification&&Notification.permission=='default')await Notification.requestPermission()}catch(e){}if(g('al')){alS();lvBeep()}};
 const seen={};let first=true;
 const watch=()=>{D.forEach(e=>{const n=e.evn||0,was=seen[e.id],nw=was==null?(first?(e.done?[]:e.ev.filter(v=>v.s<0)):e.ev):n>was?e.ev.slice(-(n-was)):[];if(nw.length)lvAlert([...new Set(nw.map(l=>'He '+LVK[l.k]+' on question '+(l.q+1)+'.'))].join(' '));seen[e.id]=n});first=false};
 let D=null,off=0,busy=false,n=0;const V={ok:['✓','var(--ok)','right'],part:['½','var(--pen)','partly right'],wrong:['✗','var(--bad)','not right'],blank:['–','var(--mute)','not answered']};
 const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const draw=()=>{if(!D||!g('lb'))return;const now=Date.now()+off;
  g('lb').innerHTML=D.length?D.map((e,k)=>{const N=e.qs.length,left=e.left-Math.floor((now-e.t)/1000),sc=e.qs.reduce((s,q)=>s+(q.m=='ok'?1:q.m=='part'?.5:0),0),seen=e.done?N:e.i,live=!e.done&&left>-15;
   const when=new Date(e.t).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
   return `<div class="card"><div class="xb"><b>${e.done?'Finished':live?'Writing now':'Stopped or page closed'}${e.retest?' · retest':''}</b><span class="sub" style="margin:0">Last update ${when}</span></div>
   <div class="big">${e.done?`Score: ${sc} out of ${N}`:`Question ${e.i+1} of ${N}`}</div>
   ${e.ev.length?`<div class="fb no" style="margin:10px 0"><b>${!e.done&&e.ev.some(v=>v.s<0)?'Away from the exam now. ':''}${[[e.evn-(e.sh||0),'Left the exam'],[e.sh||0,'Possible screenshot']].filter(p=>p[0]>0).map(p=>p[1]+' '+(p[0]==1?'once':p[0]+' times')).join(' · ')}</b>${e.ev.slice().reverse().slice(0,8).map(v=>`<br>${new Date(v.at).toLocaleTimeString('en-GB',{hour:'numeric',minute:'2-digit'})} · question ${v.q+1}: ${LVK[v.k]}${v.k=='shot'?'':v.s<0?(e.done?', did not return':', not back yet'):', away '+lvDur(v.s)}`).join('')}${e.evn>8?'<br>Showing the latest 8.':''}</div>`:e.done||e.i?'<p class="sub" style="margin:0">Has not left the exam.</p>':''}${e.nofs?'<p class="sub" style="margin:0">Full screen would not open on his device. Leaving the page is still recorded.</p>':''}
   ${e.done?'':`<p>${live?`<span class="pill">${xClock(left)} left on this question</span> `:''}Score so far: ${sc} out of ${seen}</p><p class="sub" style="margin:0">${SECS[e.qs[e.i].s]}</p><p style="white-space:pre-line;margin:.2em 0"><b>${esc(e.q)}</b></p><p>His choice: ${e.chosen?esc(e.chosen):'nothing chosen yet'}</p>`}
   <div style="display:flex;flex-wrap:wrap;gap:6px">${e.qs.map((q,j)=>{const v=V[q.m],cur=!e.done&&j==e.i;return `<span title="Question ${j+1}: ${SECS[q.s]}, ${v?v[2]:cur?'now':'not reached'}" style="width:44px;text-align:center;border:2px solid ${cur?'var(--ac)':'var(--line)'};border-radius:8px;font-size:.85rem;line-height:1.4;padding:2px 0">${j+1}<br><b style="color:${v?v[1]:'inherit'}">${v?v[0]:cur?'now':'·'}</b></span>`}).join('')}</div></div>`}).join(''):'<div class="card">No exam yet. It appears here when he starts one.</div>'};
 const tot=()=>{const n=+g('sn').value,m=+g('sm').value;g('so').textContent='';g('st').textContent=(n>0&&m>0?`Longest possible exam: ${n*m} minutes. `:'')+'Changes apply to the next exam he starts. A retest uses the new time, but only has the questions he missed.'};
 const fill=s=>{if(!g('sf').hidden)return;s=s||XDEF;g('sn').value=s.n;g('sm').value=s.sec/60;g('sf').hidden=false;tot();g('sn').oninput=g('sm').oninput=tot;
  g('sf').onsubmit=async e=>{e.preventDefault();g('sb').disabled=true;let m='Not saved. Check your connection and try again.';
   try{const r=await fetch('/api/progress',{method:'PUT',headers:{'Content-Type':'application/json','x-parent-code':encodeURIComponent(lvCode)},body:JSON.stringify({n:+g('sn').value,sec:Math.round(+g('sm').value*60)})});if(r.ok)m='Saved ✓';else if(r.status==400)m='Not saved. Use 5 to 50 questions and 0.5 to 10 minutes.'}catch(e){}
   if(g('so')){g('so').textContent=m;g('sb').disabled=false}}};
 const get=async()=>{if(busy)return;busy=true;const st=t=>{if(g('ls'))g('ls').textContent=t};
  try{const r=await fetch('/api/progress',{headers:{'x-parent-code':encodeURIComponent(lvCode)}}),d=await r.json().catch(()=>({}));if(!g('ls'))return;
   if(r.status==401){lvCode='';try{sessionStorage.removeItem('lv')}catch(e){}return xLive('That code is not right.')}
   if(r.status==429){lvCode='';return xLive('Too many wrong tries. Wait 15 minutes.')}
   if(r.status==503){clearInterval(TM);return st(d.missing=='code'?'Setup is not finished: add PARENT_CODE (8 characters or more) in Vercel, then redeploy.':'Setup is not finished: connect the Redis database in Vercel, then redeploy.')}
   if(!r.ok||!d.exams)throw 0;try{sessionStorage.setItem('lv',lvCode)}catch(e){}D=d.exams;D.forEach(e=>e.ev=e.ev||[]);fill(d.settings);watch();off=d.now-Date.now();st('Updates every 5 seconds.');draw()}
  catch(e){st('Can’t reach the progress store right now. Trying again.')}finally{busy=false}};
 get();TM=setInterval(()=>{if(!g('ls'))return clearInterval(TM);if(!document.hidden)draw();if(++n%5==0)get()},1000)}
addEventListener('hashchange',()=>{if(/^#(live|parent)$/.test(location.hash)&&!save.exam)xLive()});
