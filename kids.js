/* Student logins and the biology home page. KID (set in index.html) = the student signed in on this browser. */
let LG={},kidGuest=false;
const kidAny=()=>LG.k1||LG.k2;
function kidOut(){try{localStorage.removeItem('kid')}catch(e){}location.reload()}
function kidLogin(msg){clearInterval(TM);xTools(false);document.title='Sign in';
 app.innerHTML=`<h1>Sign in</h1><p class="sub">Use the username and password you were given.</p><div class="card"><form id="kf"><div class="row"><label for="ku" style="min-width:6em">Username</label><input type="text" id="ku" autocomplete="username" autocapitalize="none" spellcheck="false" required></div><div class="row"><label for="kp" style="min-width:6em">Password</label><input type="password" id="kp" autocomplete="current-password" required></div><div class="row"><button class="go" id="kb">Sign in</button></div></form><div id="ke" role="alert">${msg?`<div class="fb no">${msg}</div>`:''}</div></div>
 <div class="row">${LG.k1?'':'<button id="kg">Continue to maths without signing in</button>'}<button id="lv">Parent dashboard</button></div>`;
 g('lv').onclick=()=>xLive();if(g('kg'))g('kg').onclick=()=>{kidGuest=true;if(!examResume())home()};g('ku').focus();
 g('kf').onsubmit=async e=>{e.preventDefault();g('kb').disabled=true;let m='Can’t sign in right now. Check the internet connection.';
  try{const r=await fetch('/api/progress?login=1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({user:g('ku').value,pw:g('kp').value})}),d=await r.json();
   if(r.ok&&d.kid){localStorage.setItem('kid',JSON.stringify(d.kid));return location.reload()}
   if(r.status==401)m='That username or password is not right.';if(r.status==429)m='Too many wrong tries. Wait 15 minutes.'}catch(e){}
  if(g('ke')){g('ke').innerHTML=`<div class="fb no">${m}</div>`;g('kb').disabled=false}}}
function homeBio(){clearInterval(TM);CUR={};SESS=null;
 app.innerHTML=`<h1>Biology: Life Processes</h1><p class="sub">Class 10 CBSE, harder level.</p><div class="card"><b>Thinking exam</b><p class="sub" style="margin:.2em 0">Experiments, data, assertion and reason, and real-life problems. There is a timer on each question.</p><div class="row"><button class="go" id="xm">Open the exam</button><button id="pa">Past reports</button></div></div>
 <h2>What it covers</h2><div class="card"><ul style="margin:0;padding-left:1.2em">${BIO.secs.map(s=>`<li>${s}</li>`).join('')}</ul></div>`;
 g('xm').onclick=examHome;g('pa').onclick=rpHome}
const homeMain=home;
home=function(){lvCode='';if(kidAny()&&!KID&&!kidGuest)return kidLogin();const bio=KID&&KID.sub=='bio';document.title=bio?'Biology: Life Processes':'Maths from the Basics';
 if(bio)homeBio();else{homeMain();if(g('lv')){const b=g('lv').cloneNode();b.id='pa';b.textContent='Past reports';b.onclick=rpHome;g('lv').before(b);if(KID)g('lv').remove()}}g('tb').hidden=!!bio;if(bio)g('tp').hidden=true;
 if(KID){app.insertAdjacentHTML('afterbegin','<div class="xb noprint" style="margin-bottom:12px"><span class="sub" style="margin:0" id="kn"></span><button id="ko">Sign out</button></div>');g('kn').textContent='Signed in'+(KID.name?' as '+KID.name:'');g('ko').onclick=kidOut}};
(async()=>{const dash=/^#(live|parent)$/.test(location.hash);
 if(KID){if(KID.sub=='bio')document.title='Biology: Life Processes';if(!examResume()&&!xGoOn()){if(dash)history.replaceState(null,'',location.pathname);home()}xSettings();rpPush();return}
 app.innerHTML='<p class="sub">Loading…</p>';
 try{LG=JSON.parse(localStorage.getItem('lg')||'{}')}catch(e){}
 try{const r=await fetch('/api/progress?settings=1',{signal:AbortSignal.timeout(4000)}),d=await r.json();if(r.ok&&d.login){LG=d.login;localStorage.setItem('lg',JSON.stringify(LG))}}catch(e){}
 if(dash)xLive();else if(kidAny())kidLogin();else if(!examResume())home()})();
