/* Full screen during the exam, and a record of every time he leaves it.
   x.ev = [{k, q, at, s}]: what happened, on which question, when, and for how many seconds (-1 = still away). x.evn = how many in total.
   k: hide = another tab, app or minimised; blur = another window or desktop; fs = left full screen; reload = closed or refreshed the page;
   shot = pressed screenshot or print keys (x.sh counts these). Browsers do not report screenshots, so this only sees the keys, never a phone's buttons or a camera. */
const fsRoot=document.documentElement,fsOn=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
const fsCan=()=>!!(fsRoot.requestFullscreen||fsRoot.webkitRequestFullscreen)&&(document.fullscreenEnabled||document.webkitFullscreenEnabled||false);
const fsGo=async()=>{if(!fsCan()||fsOn())return;try{await (fsRoot.requestFullscreen?fsRoot.requestFullscreen({navigationUI:'hide'}):fsRoot.webkitRequestFullscreen())}catch(e){}};
const fsEnd=()=>{if(fsOn())try{const p=(document.exitFullscreen||document.webkitExitFullscreen).call(document);if(p&&p.catch)p.catch(()=>{})}catch(e){}};
let xwLive=false,xwSeen=false,xwWait=0;const XRANK={fs:1,blur:2,hide:3,reload:4};
const xwPz=()=>!!save.exam&&save.exam.pz!=null; /* paused by the parent: nothing is recorded */
const xwNeed=()=>save.exam&&!xwPz()&&fsCan()&&!save.exam.nofs&&!fsOn();
const xwNow=()=>document.hidden?'hide':!document.hasFocus()?'blur':xwSeen&&xwNeed()?'fs':'';
function xwLog(k){const x=save.exam;x.ev=(x.ev||[]).concat({k,q:x.i,at:Date.now(),s:-1}).slice(-30);x.evn=(x.evn||0)+1}
const xwOpen=()=>(save.exam&&save.exam.ev||[]).find(e=>e.s<0)||null;
const xwClose=()=>{const e=xwOpen();if(e)e.s=Math.round((Date.now()-e.at)/1000)};
function xwCheck(){if(!xwLive||!save.exam||xwPz())return;const k=xwNow(),e=xwOpen();
 if(k&&!e)xwLog(k);else if(k&&XRANK[k]>XRANK[e.k])e.k=k;else if(!k&&e)xwClose();else return;
 store();lvSend(save.exam)}
/* hiding is recorded at once because the page may be frozen; the rest waits a moment so a flicker is not reported */
function xwEvent(){if(!xwLive)return;if(fsOn())xwSeen=true;xwCover();clearTimeout(xwWait);if(document.hidden)xwCheck();else xwWait=setTimeout(xwCheck,700)}
function xwCover(){let c=g('xc');if(!xwLive||!xwNeed()){if(c)c.remove();return}if(c)return;
 document.body.insertAdjacentHTML('beforeend',`<div id="xc" role="dialog" aria-modal="true" aria-labelledby="xch" style="position:fixed;inset:0;z-index:9;background:var(--bg);display:grid;place-items:center;padding:20px"><div class="card" style="max-width:460px"><b id="xch">The exam needs full screen</b><p>${xwSeen?'You left full screen. This has been noted, and the clock is still running.':'The clock is running.'}</p><button class="go" id="xcb">Continue in full screen</button></div></div>`);
 g('xcb').onclick=async()=>{await fsGo();setTimeout(()=>{if(xwLive&&xwNeed()&&save.exam){save.exam.nofs=1;store();lvSend(save.exam)}xwEvent()},1500);xwEvent()};g('xcb').focus()}
/* called on every exam screen; starts watching once. The short delay gives full screen time to open. */
function xwStart(){if(xwLive)return;xwLive=true;xwSeen=fsOn();setTimeout(xwEvent,1200)}
function xwStop(){if(!xwLive)return;xwClose();xwLive=false;clearTimeout(xwWait);xwCover();fsEnd()}
/* the page was closed or refreshed during the exam */
function xwResume(){if(xwPz())return;const e=xwOpen();if(!e)xwLog('reload');else e.k='reload';xwClose();store()}
['fullscreenchange','webkitfullscreenchange','visibilitychange'].forEach(t=>document.addEventListener(t,xwEvent));
addEventListener('blur',xwEvent);addEventListener('focus',xwEvent);
addEventListener('pagehide',()=>{if(xwLive&&save.exam&&!xwPz()&&!xwOpen()){xwLog('hide');store();lvSend(save.exam)}});
let xwKeys=0,xwShotAt=0,xwShotWait=0;
function xwShot(){clearTimeout(xwShotWait);if(!xwLive||!save.exam||xwPz()||Date.now()-xwShotAt<2000)return;xwShotAt=Date.now();xwKeys=0;xwLog('shot');const x=save.exam;x.ev[x.ev.length-1].s=0;x.sh=(x.sh||0)+1;store();lvSend(x)}
/* Print Screen; Cmd/Win + Shift + 3, 4, 5, 6 or S. macOS usually hides the last key from the page, so Cmd + Shift alone counts
   after a moment, unless another key shows that it was an ordinary shortcut such as Cmd + Shift + T. */
const xwKey=e=>{if(!xwLive)return;if(e.key=='PrintScreen'||e.code=='PrintScreen')return xwShot();if(e.type!='keydown'||e.repeat||!e.metaKey||!e.shiftKey)return;
 if(/^(KeyS|Digit[3-6])$/.test(e.code))return xwShot();clearTimeout(xwShotWait);
 if(/^(Shift|Meta|OS|Control|Alt)/.test(e.code||e.key)){xwKeys=Date.now();xwShotWait=setTimeout(xwShot,1200)}else xwKeys=0};
addEventListener('keydown',xwKey,true);addEventListener('keyup',xwKey,true);addEventListener('beforeprint',xwShot);
addEventListener('blur',()=>{if(xwKeys&&Date.now()-xwKeys<1500)xwShot()});
