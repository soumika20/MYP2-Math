/* Thinking exam: question bank.
   Uses RR, M, sn, fp from index.html. Every wrong option carries a tag (the thinking error) and a thought (what the student was thinking).
   Options may carry a function so that a trap which happens to be right for the chosen numbers is dropped automatically. */
const TAGS={
 cut:['Cancels something that is only added','Only cancel what multiplies the whole top and the whole bottom. Factorise first, then look.'],
 sgn:['Lets a minus sign reach only the first term','A minus in front of a bracket changes the sign of every term inside.'],
 part:['Moves only part of a bracket or denominator','A bracket or a denominator is one piece. Move all of it together.'],
 half:['Takes a factor out of one term only','2x + 4 is 2(x + 2), because both terms are divided by 2. Multiply back to check.'],
 one:['Multiplies only one of the terms','The number outside multiplies every term, not just the nearest one.'],
 add:['Adds numbers that should be multiplied','Factors taken out of two multiplied brackets multiply: 2 and 3 give 6, not 5.'],
 like:['Joins unlike terms','x², x and plain numbers are different things. Only add terms with the same letter and power.'],
 mid:['Loses the middle terms','Two brackets give four small products. Write all four before collecting.'],
 sq:['Uses a square on the wrong part','A square applies to everything inside its own bracket and nothing outside it.'],
 blind:['Does not see a move that is there','Before saying “nothing can be done”, look for a common factor inside each bracket.'],
 over:['Simplifies something that is already finished','Sometimes nothing cancels. Being sure about that is a skill too.'],
 unfin:['Stops before fully factorising','Check whether what is left inside a bracket still has a common factor or a difference of squares.'],
 order:['Does the operations in the wrong order','Multiplication comes before subtraction, so 6 − 2(…) does not start with 6 − 2.'],
 bal:['Does not treat both sides equally','Do the same thing to the whole of both sides.'],
 dir:['Uses the wrong opposite operation','Undo + with −, and undo × with ÷. Ask what is being done to x.'],
 cross:['Cross-multiplies the wrong way','Each top multiplies the bottom from the other side.'],
 zero:['Forgets about zero','Never divide by something that could be 0. Move everything to one side and factorise.'],
 tryone:['Decides from too few examples','Test 0, 1, a negative number and a fraction before saying always or never.'],
 solve:['Tries to solve when there is no equation','No equals sign means simplify, not solve.'],
 chk:['Loses track when checking a solution','Compare each line only with the line just above it.'],
 keep:['Keeps the letter after putting the number in','If x = 2, then 2x is 2 × 2 = 4, not 2 × 2x. The number replaces the letter, so the letter goes.'],
 side:['Writes the number beside instead of multiplying','2x means 2 × x. If x = 3, that is 6, not 23.'],
 letter:['Puts a value in for the wrong letter','Each letter has its own value. A letter with no value stays as it is.'],
 stop:['Stops before the final step','Read the last sentence again. Selling price = cost price + profit.'],
 base:['Takes the percentage of the wrong amount','Profit and loss percentages are taken on the cost price.'],
 pile:['Adds or cancels percentages of different amounts','Do one percentage at a time. The second one uses the new amount.'],
 slip:['Small sign or number slip','Put a number in for x in both versions and compare.']};
const SECS=['What can cancel?','What can move across?','Hidden common factors','Signs and brackets','Always, sometimes or never?','Profit and loss','Substitution'];

const XT=(()=>{
const pick=a=>a[RR(0,a.length-1)],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=RR(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),pm=(a,b)=>RR(a,b)*(RR(0,1)?1:-1);
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,X=k=>`x ${sn(k)}`,Sq='<sup>2</sup>',rs=n=>'₹'+n.toLocaleString('en-IN'),pc=n=>(Number.isInteger(n)?n:'about '+n.toFixed(1))+'%';
const c=(t,f)=>({t,f,ok:1}),t=(t,tag,w,f,must)=>({t,tag,w,f,must});
const NC='Nothing cancels. It is already as simple as it gets.',NF='No common factor. Nothing can be taken out.',NS='It can’t be simplified. Nothing is common.';
const none=(t,ok,w)=>ok?{t,ok:1,none:1}:{t,tag:'blind',w:w||'“They look different, so nothing can be done.”',none:1};
const PT=[2.3137,-1.7291,4.1713,.6173];
/* o: q, ok[], tr[], none, e, r{q,ok,tr}, multi, nk (correct options shown), nt (traps shown), f (target) or x0 (solution), keep (no shuffling), fix (no letter change) */
function mk(o){
 const same=o.x0!=null?f=>Math.abs(f(o.x0))<1e-7:o.f?f=>PT.every(v=>Math.abs(f(v)-o.f(v))<1e-7):()=>false;
 const ok=shuf(o.ok||[]).slice(0,o.nk||(o.multi?9:1)),seen=new Set((o.ok||[]).map(a=>a.t)),tr=[];
 shuf(o.tr||[]).sort((a,b)=>(b.must||0)-(a.must||0)).forEach(a=>{if(seen.has(a.t)||(a.f&&same(a.f)))return;seen.add(a.t);tr.push(a)});
 let os=o.keep||shuf(ok.concat(tr.slice(0,o.nt||4)));if(o.none)os=os.concat(o.none);
 const L=o.fix?'x':pick(['x','x','x','y','n','m']),s=h=>h==null?h:String(h).replace(/(?<![A-Za-z])x(?![A-Za-z])/g,L);
 const cl=a=>({t:s(a.t),ok:a.ok?1:0,none:a.none?1:0,tag:a.tag,w:s(a.w)});
 return{q:s(o.q),multi:o.multi?1:0,o:os.map(cl),e:s(o.e),r:o.r?{q:s(o.r.q),o:shuf(o.r.ok.concat(o.r.tr.filter((b,i,l)=>b.t!=o.r.ok[0].t&&l.findIndex(y=>String(y.t)==String(b.t))==i))).map(cl)}:null,_bad:ok.filter(a=>a.f&&!same(a.f)).length}}
const why=(q,right,...tr)=>({q,ok:[c(right)],tr:tr.map(a=>t(a[0],a[1],a[2]||'“'+a[0]+'”'))});
/* a worked solution: k = index of the first wrong line, or 0 for no mistake */
const spot=(lines,k,e,r,fix)=>mk({fix,q:'Here is a student’s solution. Which is the <b>first wrong line</b>?<br>'+lines.map((l,i)=>`<span class="ln"><small>Line ${i+1}</small> ${l}</span>`).join(''),
 keep:lines.slice(1).map((l,i)=>i+1==k?c('Line '+(i+2)):t('Line '+(i+2),'chk',k&&i+1>k?'This line follows from the one above it. The mistake happened earlier.':'This line follows correctly from the one above it.')).concat(k?t('There is no mistake','chk','“It looks fine.” One of the lines does not follow.'):c('There is no mistake')),e,r});
const T=[],add=(id,s,d,fn,x={})=>T.push({id,s,d,fn,...x});

/* ---------- 1. what can cancel ---------- */
add('c1',0,1,()=>{const p=RR(2,6),a=pick([2,3,4,5,7]);let k;do{k=pm(1,9)}while(gcd(gcd(a,p),k)>1);
 return mk({q:`Simplify ${fr(a+'x',`x(${fp([p,k])})`)}`,f:x=>a/(p*x+k),ok:[c(fr(a,fp([p,k])),x=>a/(p*x+k))],
 tr:[t(fr(a,`${p} ${sn(k)}`),'cut','“There is an x on top, so I cross out every x below.”',x=>a/(p+k),1),t(fr(a,`x(${p} ${sn(k)})`),'cut',`“The x on top cancels with the ${p}x.”`,x=>a/(x*(p+k)),1),t(fr(a+'x',fp([p,k])),'bal','“I cross out the x at the bottom only.”',x=>a*x/(p*x+k)),t(fr(a,M(k)),'cut','“Everything with x in it goes.”',x=>a/k)],
 none:none(NC,0,'“There is a bracket in the way, so I can’t cancel.”'),
 e:`The x multiplies the whole top and the whole bottom, so it cancels once. The ${p}x is inside a sum, so it stays: ${fr(a,fp([p,k]))} (as long as x is not 0).`,
 r:why('Why can that x be cancelled?','It multiplies the whole top and the whole bottom',['There is an x somewhere on the top and on the bottom','cut'],['Every x in a fraction can be crossed out','cut'],['It moves to the other side','part'])})},{must:1,ch:1});
add('c2',0,1,()=>{const k=RR(3,9);return mk({q:`Simplify ${fr(X(k),k)} by cancelling`,none:none(NC,1),
 tr:[t('x + 1','cut',`“${k} ÷ ${k} = 1, so x + 1.”`,null,1),t('x','cut',`“The ${k}s cross out.”`),t(X(k),'cut','“I can drop the bottom.”'),t(`${k}x`,'like','“Put the x and the number together.”')],
 e:`${k} is added on the top, not multiplied, so it is not a factor of the whole top. Test x = 1: ${fr(1+k,k)} is not 2.`,
 r:why(`What top would let the ${k} cancel?`,`${k}x + ${k}`,[`x + ${2*k}`,'cut'],[`x − ${k}`,'cut'],[`x² + ${k}`,'cut'])})},{ch:1});
add('c3',0,1,()=>{const a=RR(2,7),k=RR(2,6)*pick([1,1,-1]);return mk({q:`Simplify ${fr(fp([a,a*k]),a)}`,f:x=>x+k,ok:[c(X(k),x=>x+k)],
 tr:[t(X(a*k),'cut',`“${a}x ÷ ${a} = x and the other number stays.”`,x=>x+a*k,1),t(fp([a,k]),'cut',`“${a*k} ÷ ${a} = ${k} and the ${a}x stays.”`,x=>a*x+k),t(fp([1+k,0]),'like','“Join the x and the number.”',x=>(1+k)*x)],none:none(NC,0,`“${Math.abs(a*k)} is only added, so I can’t cancel.” Here both terms share ${a}.`),
 e:`Both terms on top have ${a} as a factor: ${fr(`${a}(${X(k)})`,a)} = ${X(k)}.`})},{ch:1});
add('c4',0,2,()=>{const k=RR(2,9);return mk({q:`Simplify ${fr(fp([1,k,0]),'x')}`,f:x=>x+k,ok:[c(X(k),x=>x+k)],
 tr:[t(`x${Sq} + ${k}`,'cut',`“The x under the line cancels the x in ${k}x.”`,x=>x*x+k,1),t(fp([1,k,0]).replace('<sup>2</sup>',''),'cut','“x² becomes x, and the rest stays.”',x=>x+k*x),t(`${1+k}`,'cut','“Cross out every x.”',x=>1+k)],none:none(NC,0,'“There is a plus, so nothing cancels.” But both terms contain x.'),
 e:`Take x out of both terms: ${fr(`x(${X(k)})`,'x')} = ${X(k)}, for x not 0.`,
 r:why('What makes this one cancel?','x is a factor of both terms on the top',['There is an x² on the top','cut'],['The top has two terms','cut'],['Any x can cancel any x','cut'])})},{ch:1});
add('c5',0,2,()=>{const k=RR(2,12);return mk({q:`Simplify ${fr(`x − ${k}`,`${k} − x`)}`,f:()=>-1,ok:[c('−1',()=>-1)],
 tr:[t('1','sgn','“Same things top and bottom, so 1.”',()=>1,1),t('0','slip','“They cancel, so nothing is left.”',()=>0)],none:none(NC,0,'“The order is different, so they don’t match.”'),
 e:`${k} − x = −(x − ${k}). So the fraction is ${fr(`x − ${k}`,`−(x − ${k})`)} = −1, for x not ${k}.`,
 r:why(`How are x − ${k} and ${k} − x related?`,'One is −1 times the other',['They are equal','sgn'],['They are not related','blind'],['They add up to 1','slip'])})},{ch:1});
add('c6',0,3,()=>{const k=RR(2,9);return mk({q:`Simplify ${fr(`x${Sq} − ${k*k}`,`x − ${k}`)}`,f:x=>x+k,ok:[c(X(k),x=>x+k)],
 tr:[t(X(-k),'slip','“It has a minus above and below, so a minus in the answer.”',x=>x-k,1),t(X(-k*k),'cut','“Only the x cancels.”',x=>x-k*k),t(`x${Sq} − ${k}`,'cut',`“Only the ${k} cancels.”`,x=>x*x-k)],none:none(NC,0,'“x² and x are different.” But the top factorises.'),
 e:`x${Sq} − ${k*k} = (x + ${k})(x − ${k}), and the whole bracket (x − ${k}) cancels, for x not ${k}.`,
 r:why('Why is that the answer?',`The top is (x + ${k})(x − ${k}), and one whole bracket cancels`,[`x² ÷ x = x and ${k*k} ÷ ${k} = ${k}`,'cut','This gives the right answer by luck. Dividing term by term fails for almost every other fraction.'],['A square always cancels with the same letter','cut'],['You can subtract the bottom from the top','dir'])})},{ch:1});
add('c7',0,3,()=>{const a=RR(1,6);let b;do{b=RR(2,7)}while(b==a);return mk({q:`Simplify ${fr(fp([1,a+b,a*b]),X(a))}`,f:x=>x+b,ok:[c(X(b),x=>x+b)],
 tr:[t(X(a),'slip','“I cancelled the wrong bracket.”',x=>x+a),t(fp([1+a+b,b]),'cut',`“x² ÷ x = x and ${a*b} ÷ ${a} = ${b}. Keep the middle.”`,x=>(1+a+b)*x+b,1),t(X(a*b),'cut','“x² ÷ x = x and keep the last number.”',x=>x+a*b),t(fp([1,b,0]),'cut',`“Take ${a} away from the middle.”`,x=>x*x+b*x)],none:none(NC,0,'“Three terms above and two below don’t match.”'),
 e:`Factorise: ${fp([1,a+b,a*b])} = (x + ${a})(x + ${b}). The whole bracket (x + ${a}) cancels.`,
 r:why('What should you do first?','Factorise the top',['Cancel x² with x','cut'],[`Subtract ${a} from the top and bottom`,'cut'],['Multiply both by x','dir'])})},{ch:1});
add('c8',0,2,()=>{const a=RR(2,5),k=RR(2,9);return mk({q:`Simplify ${fr(fp([a,k]),X(k))}`,none:none(NC,1),
 tr:[t(a,'cut',`“The ${k}s cancel, then the x cancels.”`,null,1),t(a+1,'cut',`“${a}x ÷ x = ${a} and ${k} ÷ ${k} = 1.”`),t(a+'x','cut','“Cross out everything that is below.”'),t(fp([a-1,0]),'dir','“Take the bottom away from the top.”')],
 e:`x and ${k} are added, not multiplied, and the two brackets are different. Test x = 1: ${fr(a+k,1+k)} is not ${a}.`})},{ch:1});
add('c9',0,2,()=>{const [a,b]=pick([[2,3],[3,4],[3,5],[2,5],[4,5],[5,2],[5,3]]),k=RR(2,6);return mk({q:`Simplify ${fr(fp([a,a*k]),fp([b,b*k]))}`,f:()=>a/b,ok:[c(fr(a,b),()=>a/b)],
 tr:[t(fr(2*a,b),'cut',`“${a}x over ${b}x, and ${a*k} over ${b*k}, then add.”`,()=>2*a/b,1),t('1','cut','“Everything matches, so 1.”',()=>1),t(fr(X(a*k),X(b*k)),'half','“Take the first numbers out and leave the rest.”',x=>(x+a*k)/(x+b*k))],none:none(NC,0,`“${a}x + ${a*k} and ${b}x + ${b*k} are different.” Both hide (x + ${k}).`),
 e:`${fr(`${a}(x + ${k})`,`${b}(x + ${k})`)}: the whole bracket cancels, leaving ${fr(a,b)}.`})},{ch:1});
add('c10',0,3,()=>{const n=()=>RR(2,9);return mk({q:'In which of these can <b>x be cancelled</b>?',multi:1,nk:RR(2,3),nt:3,
 ok:[c(fr(n()+'x',`x(x + ${n()})`)),c(fr(`x${Sq} + ${n()}x`,'7x')),c(fr(`x(x − ${n()})`,'2x'))],
 tr:[t(fr(`x + ${n()}`,'x'),'cut','“x above and x below.” But x is only added on the top.'),t(fr(`x + ${n()}`,`x − ${n()}`),'cut','“x above and x below.” But both are parts of sums.'),t(fr(`${n()} + x`,'5x'),'cut','“5x contains x.” But the top is a sum without a common x.'),t(fr(`x${Sq} + ${n()}`,'x'),'cut','“x² has an x to spare.” But the other term has none.')],
 e:'x cancels only when it is a factor of the whole top and the whole bottom: every term must contain it.'})},{ch:1});

/* ---------- 2. what can move across ---------- */
add('m1',1,1,()=>{const p=RR(2,5),a=pick([2,3,4,5,7]),r=RR(2,6);let k;do{k=RR(1,9)}while(k==r);const x0=(a/r-k)/p,D=fp([p,k]);
 return mk({q:`${fr(a+'x',`x(${D})`)} = ${r}<br>Which next line is correct?`,x0,ok:[c(`${a} = ${r}(${D})`,x=>a-r*(p*x+k))],
 tr:[t(`${fr(a,p+'x')} = ${r} − ${k}`,'part',`“Send the ${k} to the other side.”`,x=>a/(p*x)-r+k,1),t(`${a} = ${r*p}x + ${k}`,'one',`“Multiply ${r} by the first term.”`,x=>a-r*p*x-k,1),t(`${a} − ${k} = ${r*p}x`,'part',`“Move the ${k} first, then the ${p}x.”`,x=>a-k-r*p*x),t(`${D} = ${a} × ${r}`,'dir','“Swap everything over.”',x=>p*x+k-a*r),t(`${a} = ${r} + ${D}`,'dir','“The bottom goes across with a plus.”',x=>a-r-p*x-k)],
 e:`Cancel the x that multiplies top and bottom: ${fr(a,D)} = ${r}. Then multiply both sides by the whole denominator: ${a} = ${r}(${D}).`,
 r:why(`Why can’t the ${k} move on its own?`,`${a} is divided by the whole of ${D}, so it moves as one piece`,[`Because ${k} is smaller than ${p}x`,'part'],['Because numbers can never change sides','bal'],['It can, if its sign changes','part'])})},{must:1,ch:1});
add('m2',1,2,()=>{const a=RR(2,5),b=RR(2,6),d=RR(2,6),r=b+d;let k;do{k=RR(1,9)}while(k==b);const x0=a*d-k;
 return mk({q:`${fr(X(k),a)} + ${b} = ${r}<br>Which first steps are correct?`,multi:1,nt:4,x0,ok:[c(`${fr(X(k),a)} = ${r} − ${b}`,x=>(x+k)/a-d),c(`x + ${k} + ${a*b} = ${a*r}`,x=>x+k+a*b-a*r)],
 tr:[t(`${fr('x',a)} + ${b} = ${r} − ${k}`,'part',`“Send the ${k} across first.”`,x=>x/a+b-r+k,1),t(`x + ${k} + ${b} = ${a*r}`,'one',`“Multiply by ${a}, but leave the ${b}.”`,x=>x+k+b-a*r,1),t(`${fr(X(k),a)} = ${r} + ${b}`,'dir','“Move it without changing the sign.”',x=>(x+k)/a-r-b),t(`x + ${k} + ${b} = ${r} − ${a}`,'dir',`“Undo ÷ ${a} by subtracting ${a}.”`,x=>x+k+b-r+a)],
 e:`Subtract ${b} from both sides, or multiply <b>every</b> term by ${a}. The ${k} is stuck on top of the fraction until the ${a} has gone. Both ways give x = ${M(x0)}.`,
 r:why(`Why can’t the ${k} go first?`,`It is part of the top, and the whole top is divided by ${a}`,['It is on the left','bal'],['It is positive','sgn'],['It can go first','part'])})});
add('m3',1,2,()=>{const a=RR(2,5),m=2,b=a*m,p=RR(1,4),q=RR(1,6),x0=q+2*p;
 return mk({q:`${fr(a,X(-p))} = ${fr(b,X(q))}<br>Which next line is correct?`,x0,ok:[c(`${a}(${X(q)}) = ${b}(${X(-p)})`,x=>a*(x+q)-b*(x-p))],
 tr:[t(`${a}(${X(-p)}) = ${b}(${X(q)})`,'cross','“Each top multiplies its own bottom.”',x=>a*(x-p)-b*(x+q),1),t(`${a}x + ${q} = ${b}x − ${p}`,'one','“Multiply only the x.”',x=>a*x+q-b*x+p),t(`${a} × ${b} = (${X(-p)})(${X(q)})`,'cross','“Tops together, bottoms together.”',x=>a*b-(x-p)*(x+q)),t(`${a} − ${b} = (${X(-p)}) − (${X(q)})`,'dir','“Move them with a minus.”',x=>a-b+p+q)],
 e:`Multiply both sides by both denominators. Each top meets the other side’s bottom: ${a}(${X(q)}) = ${b}(${X(-p)}), which gives x = ${x0}.`})});
add('m4',1,3,()=>{const p=RR(2,6),q=RR(2,8),s=p+q;return mk({q:`Solve x(x − ${p}) = ${q}x`,ok:[c(`x = 0 or x = ${s}`)],
 tr:[t(`x = ${s} only`,'zero','“Divide both sides by x.”',null,1),t(`x = 0 or x = ${p}`,'bal','“Each part on the left is 0.” But the right side is not 0.'),t(`x = ${q} or x = ${s}`,'bal',`“Each part equals ${q}.”`),t('x = 0 only','zero','“Both sides are 0, so I’m done.”')],
 e:`Bring everything to one side: x(x − ${p}) − ${q}x = 0, so x(x − ${s}) = 0. That gives x = 0 or x = ${s}.`,
 r:why('What is wrong with dividing both sides by x?','x could be 0, so you would lose a solution',['Nothing is wrong with it','zero'],['You can only divide by numbers','dir'],['It changes the signs','sgn'])})});
add('m5',1,3,()=>mk({fix:1,...pick([
 {q:'A = ½h(a + b). Make a the subject.',ok:[c(`a = ${fr('2A','h')} − b`)],tr:[t(`a = ${fr('2A − b','h')}`,'part','“Move b first.” But b is locked inside the bracket.',null,1),t(`a = ${fr('A','2h')} − b`,'dir','“½ goes across as ÷ 2.”'),t('a = 2A − h − b','dir','“Everything goes across with a minus.”')],e:`Multiply by 2, divide by h, then subtract b: a = ${fr('2A','h')} − b.`},
 {q:'P = 2(l + w). Make l the subject.',ok:[c(`l = ${fr('P','2')} − w`)],tr:[t(`l = ${fr('P − w','2')}`,'part','“Move w first.” But w is locked inside the bracket.',null,1),t('l = P − 2 − w','dir','“Everything goes across with a minus.”'),t('l = 2P − w','dir','“The 2 goes across as × 2.”')],e:`Divide by 2 first to free the bracket, then subtract w: l = ${fr('P','2')} − w.`},
 {q:'v = u + at. Make t the subject.',ok:[c(`t = ${fr('v − u','a')}`)],tr:[t(`t = ${fr('v','a')} − u`,'bal','“Divide by a, but leave the u alone.”',null,1),t('t = v − u − a','dir','“a goes across with a minus.”'),t(`t = ${fr('v + u','a')}`,'dir','“u moves without changing sign.”')],e:`Subtract u, then divide the whole of that side by a: t = ${fr('v − u','a')}.`}]),
 r:why('How do you decide what to move first?','Undo the operations in reverse order, starting from the outside',['Move the letters in alphabetical order','order'],['Always move the plus or minus first','part','That fails when the plus is inside a bracket.'],['Move whatever is closest to the equals sign','order'])}));
add('m6',1,1,()=>{const a=RR(2,6),x0=-RR(1,6),k=RR(2,9),r=k-a*x0;return mk({q:`${k} − ${a}x = ${r}<br>Which next line is correct?`,x0,ok:[c(`−${a}x = ${r} − ${k}`,x=>-a*x-r+k)],
 tr:[t(`${a}x = ${r} − ${k}`,'sgn','“The minus belonged to the number that left.”',x=>a*x-r+k,1),t(`−${a}x = ${r} + ${k}`,'dir','“Move it without changing the sign.”',x=>-a*x-r-k),t(`${fp([k-a,0])} = ${r}`,'like',`“${k} − ${a}, then x.”`,x=>(k-a)*x-r),t(`x = ${r} − ${k} + ${a}`,'dir',`“−${a} goes across as + ${a}.”`,x=>x-r+k-a)],
 e:`Subtract ${k} from both sides. The minus stays with the ${a}x: −${a}x = ${r-k}, so x = ${M(x0)}.`})});
add('m7',1,2,()=>{const r=RR(2,5);let k;do{k=RR(2,6)}while(k==r);const x=RR(1,6),a=r*(x+k),b=RR(0,2);
 const L=[`${fr(a,X(k))} = ${r}`];let w;
 if(b==1){L.push(`${fr(a,'x')} = ${r} − ${k}`,`${a} = ${fp([r-k,0])}`);w=`Line 2 is wrong. The ${k} is part of the denominator, so it can’t leave alone.`}
 else{L.push(`${a} = ${r}(x + ${k})`);if(b==2){L.push(`${a} = ${r}x + ${k}`,`${a-k} = ${r}x`);w=`Line 3 is wrong. ${r} multiplies both terms: ${r}x + ${r*k}.`}else{L.push(`${a} = ${r}x + ${r*k}`,`${r*x} = ${r}x`,`x = ${x}`);w=`Every line follows from the one above. Check: ${a} ÷ ${x+k} = ${r}.`}}
 return spot(L,b,w)});
add('m8',1,1,()=>{const a=RR(2,6),k=RR(2,7),d=RR(2,7),r=a*d,x0=d+k;return mk({q:`${a}(x − ${k}) = ${r}<br>Which first steps are correct?`,multi:1,x0,ok:[c(`x − ${k} = ${d}`,x=>x-k-d),c(`${a}x − ${a*k} = ${r}`,x=>a*x-a*k-r)],
 tr:[t(`${a}x = ${r} + ${k}`,'part',`“Send the ${k} across first.”`,x=>a*x-r-k,1),t(`${a}x − ${k} = ${r}`,'one','“Multiply only the first term.”',x=>a*x-k-r,1),t(`x − ${k} = ${r-a}`,'dir',`“Undo × ${a} by subtracting ${a}.”`,x=>x-k-r+a)],
 e:`Divide both sides by ${a} (quickest here), or expand the whole bracket. Both give x = ${x0}.`})});

/* ---------- 3. hidden common factors ---------- */
add('f1',2,2,()=>{let a=RR(2,4),b;do{b=RR(2,5)}while(b==a);const k=RR(2,5)*pick([1,1,1,-1]),N=a*b,B=`(${X(k)})`,S=x=>(x+k)*(x+k),ex=fp([N,2*N*k,N*k*k]);
 return mk({q:`Which of these are equal to (${fp([a,a*k])})(${fp([b,b*k])})?`,multi:1,nk:RR(2,3),nt:4,f:x=>N*S(x),
 ok:[c(`${N}${B}${Sq}`,x=>N*S(x)),c(ex,x=>N*x*x+2*N*k*x+N*k*k),c(`${N}(${fp([1,2*k,k*k])})`,x=>N*(x*x+2*k*x+k*k)),c(`${N}${B}${B}`,x=>N*S(x)),c(`${B}(${fp([N,N*k])})`,x=>(x+k)*(N*x+N*k)),c(`${a}${B}(${fp([b,b*k])})`,x=>a*(x+k)*(b*x+b*k))],
 tr:[t(`${N}(${X(a*k)})(${X(b*k)})`,'half',`“Take out ${a} and ${b}, and leave the rest alone.”`,x=>N*(x+a*k)*(x+b*k),1),
  t(`${a+b}${B}${Sq}`,'add',`“${a} and ${b} came out, so ${a} + ${b}.”`,x=>(a+b)*S(x)),t(`${N}${B}`,'sq','“Both brackets are the same, so I write it once.”',x=>N*(x+k)),
  t(`${N}(${fp([2,2*k])})`,'add',`“Two (${X(k)})s make 2(${X(k)}).”`,x=>N*(2*x+2*k)),t(`${N*N}${B}${Sq}`,'sq',`“The square is for the ${N} as well.”`,x=>N*N*S(x)),
  t(fp([N,0,N*k*k]),'mid','“First times first, last times last.”',x=>N*x*x+N*k*k),t(fp([N,N*k,N*k*k]),'mid','“I already wrote the middle term, so I don’t need it again.”',x=>N*x*x+N*k*x+N*k*k),
  t(fp([N,2*N*k,a*k+b*k]),'add','“Add the last numbers.”',x=>N*x*x+2*N*k*x+a*k+b*k),t(`${N}x ${sn(2*N*k)}x ${sn(N*k*k)}`,'like','“x times x is just x.”',x=>N*x+2*N*k*x+N*k*k),
  t(fp([N+2*N*k,0,N*k*k]),'like','“Both have x in them, so add them.”',x=>(N+2*N*k)*x*x+N*k*k),t(fp([a+b,(a+b)*k]),'add','“Two brackets together, so add them.”',x=>(a+b)*(x+k)),
  t(`x = ${M(-k)}`,'solve','“There’s a letter, so I must solve it.” There is no equals sign.')],
 none:none(NS,0,`“The brackets are different, so nothing is common.” Both hide (${X(k)}).`),
 e:`${fp([a,a*k])} = ${a}${B} and ${fp([b,b*k])} = ${b}${B}. Multiply: ${a} × ${b} = ${N}, so it is ${N}${B}${Sq}. Expanded, that is ${ex}. Both are correct.`,
 r:why('These are all equal. Which one is <b>fully factorised</b>?',`${N}${B}${Sq}`,[ex,'unfin','“It is the longest answer.” That is fully expanded.'],[`${B}(${fp([N,N*k])})`,'unfin',`The second bracket still has ${N} in common.`],[`${a}${B}(${fp([b,b*k])})`,'unfin',`The second bracket still has ${b} in common.`])})},{must:1});
add('f2',2,2,()=>{const [a,k,b,j]=pick([[2,3,3,5],[2,5,3,4],[3,2,4,5],[2,7,5,3],[3,4,2,1],[4,3,3,7],[5,2,2,9]]),N=a*b;return mk({q:`Can a common number be taken out of either bracket in (${fp([a,k])})(${fp([b,j])})?`,none:none(NF,1),
 tr:[t(`Yes: ${N}(x + ${k})(x + ${j})`,'half',`“Take out the ${a} and the ${b}.”`,null,1),t(`Yes: ${a+b}(x + ${k})(x + ${j})`,'add',`“Take out ${a} + ${b}.”`),t(`Yes: ${N}(x${Sq} + ${k*j})`,'mid','“Numbers out, then first times first, last times last.”')],
 e:`${a} and ${k} share no factor, and neither do ${b} and ${j}. It can still be <b>expanded</b>, but no number comes out.`})});
add('f3',2,2,()=>{const a=RR(2,5),k=RR(2,5)*pick([1,1,-1]),B=`(${X(k)})`;return mk({q:`Factorise fully: (${fp([a,a*k])})${Sq}`,f:x=>a*a*(x+k)**2,ok:[c(`${a*a}${B}${Sq}`,x=>a*a*(x+k)**2)],
 tr:[t(`${a}${B}${Sq}`,'sq',`“The ${a} comes out. The square stays on the bracket.”`,x=>a*(x+k)**2,1),t(`${a*a}(${X(a*k)})${Sq}`,'half','“Square the number and leave the rest.”',x=>a*a*(x+a*k)**2),t(fp([a*a,0,a*a*k*k]),'mid','“Square each part.”',x=>a*a*x*x+a*a*k*k),t(`${2*a}${B}${Sq}`,'sq',`“${a} squared is ${a} × 2.”`,x=>2*a*(x+k)**2)],none:none(NF,0),
 e:`(${fp([a,a*k])})${Sq} = (${a}${B})${Sq} = ${a}${Sq} × ${B}${Sq} = ${a*a}${B}${Sq}. The ${a} is inside the square, so it is squared too.`,
 r:why(`Why does the ${a} become ${a*a}?`,`It is inside the square, so it is multiplied by itself`,[`Because ${a} + ${a} = ${2*a}`,'sq'],['Because there are two terms','sq'],['It is a rule for even numbers','sq'])})});
add('f4',2,3,()=>{const a=RR(2,5),k=RR(2,6),B=`(x − ${k})`;return mk({q:`Factorise fully: (${fp([a,-a*k])})(${k} − x)`,f:x=>-a*(x-k)**2,ok:[c(`−${a}${B}${Sq}`,x=>-a*(x-k)**2)],
 tr:[t(`${a}${B}${Sq}`,'sgn','“The order doesn’t matter.” It does when you subtract.',x=>a*(x-k)**2,1),t(`${a}(x${Sq} − ${k*k})`,'mid','“One of each sign makes a difference of squares.”',x=>a*(x*x-k*k)),t(`${a}(x − ${a*k})(${k} − x)`,'half',`“Take out ${a} and leave the rest.”`,x=>a*(x-a*k)*(k-x)),t(`−${a}(x + ${k})${Sq}`,'sgn','“A minus comes out, so everything turns positive.”',x=>-a*(x+k)**2)],none:none(NS,0),
 e:`${fp([a,-a*k])} = ${a}${B} and ${k} − x = −${B}. Multiply: −${a}${B}${Sq}.`,
 r:why(`What is ${k} − x the same as?`,`−(x − ${k})`,[`x − ${k}`,'sgn'],[`−(x + ${k})`,'sgn'],[`−x − ${k}`,'sgn'])})});
add('f5',2,3,()=>{const a=RR(2,6),k=RR(2,6);let d;do{d=RR(2,9)}while(gcd(a,d)>1);const B=`(x − ${k})`;return mk({q:`Factorise ${a}x${B} + ${d}${B}`,f:x=>(x-k)*(a*x+d),ok:[c(`${B}(${fp([a,d])})`,x=>(x-k)*(a*x+d))],
 tr:[t(`${B}${Sq}(${fp([a,d])})`,'sq','“There are two of the bracket, so square it.”',x=>(x-k)**2*(a*x+d),1),t(`${a+d}x${B}`,'like',`“${a} + ${d}, and keep the rest.”`,x=>(a+d)*x*(x-k)),t(`${a*d}x${B}`,'add',`“${a} times ${d}.”`,x=>a*d*x*(x-k)),t(`2${B}(${fp([a,d])})`,'add','“Two brackets, so 2 of them.”',x=>2*(x-k)*(a*x+d))],none:none(NF,0,'“There is a plus in the middle.” But both parts contain the same bracket.'),
 e:`Treat ${B} as one object: ${a}x of them plus ${d} of them is (${fp([a,d])}) of them. So ${B}(${fp([a,d])}).`})});
add('f6',2,2,()=>{const a=RR(2,5),k=RR(2,6);return mk({q:`Factorise fully: ${fp([a,0,-a*k*k])}`,f:x=>a*(x*x-k*k),ok:[c(`${a}(x + ${k})(x − ${k})`,x=>a*(x+k)*(x-k))],
 tr:[t(`${a}(x − ${k})${Sq}`,'sq','“A minus with squares, so square the bracket.”',x=>a*(x-k)**2,1),t(`${a}(x${Sq} − ${k*k})`,'unfin','“The common factor is out, so I’m done.” It is equal, but not finished.',null,1),t(`(${fp([a,a*k])})(x − ${k})`,'unfin',`It is equal, but the first bracket still has ${a} in common.`),t(`${a}(x${Sq} − ${a*k*k})`,'half','“Take the number out of the first term.”',x=>a*(x*x-a*k*k))],none:none(NF,0),
 e:`First take out ${a}: ${a}(x${Sq} − ${k*k}). That is a difference of squares, so ${a}(x + ${k})(x − ${k}).`})});
add('f7',2,3,()=>{const k=RR(3,9),B=`(x + ${k})`;return mk({q:`Factorise ${B}${Sq} − ${B}`,f:x=>(x+k)*(x+k-1),ok:[c(`${B}(x + ${k-1})`,x=>(x+k)*(x+k-1))],
 tr:[t(B.slice(1,-1),'cut','“One of them cancels, so one is left.”',x=>x+k,1),t(`${B}(x + ${k+1})`,'sgn','“Take the bracket out and 1 is left.” The sign was lost.',x=>(x+k)*(x+k+1)),t(`${B}${B}`,'slip','“Take the bracket out and nothing is left.”',x=>(x+k)**2),t(`${B}(x − ${k})`,'slip','“It has a square and a minus, so it is a difference of squares.”',x=>(x+k)*(x-k))],none:none(NF,0),
 e:`Take out ${B}: ${B}[${B} − 1] = ${B}(x + ${k-1}). When a whole term comes out, 1 is left behind.`,
 r:why(`When ${B} is taken out of the second part, what is left there?`,'1',['0','slip','“Nothing is left.” A term divided by itself is 1.'],['x','slip'],[k,'slip'])})});
add('f8',2,1,()=>{const g=RR(2,4),[a,b]=pick([[2,3],[3,2],[2,5],[3,4],[1,3],[4,3],[5,2]]);return mk({q:`Factorise fully: ${fp([g*a,g*b,0])}`,f:x=>g*x*(a*x+b),ok:[c(`${g}x(${fp([a,b])})`,x=>g*x*(a*x+b))],
 tr:[t(`${g}x(${fp([a,g*b])})`,'half','“Take it out of the first term only.”',x=>g*x*(a*x+g*b),1),t(`${g}(${fp([a,b,0])})`,'unfin','“The number is out.” But x is common too.',null,1),t(`${g*a+g*b}x<sup>3</sup>`,'like','“Add everything together.”',x=>(g*a+g*b)*x**3),t(`x(${fp([g*a,g*b])})`,'unfin',`“The x is out.” But ${g} is common too.`)],none:none(NF,0,'“x² and x are different.” Both contain x.'),
 e:`${g} and x are both common: ${fp([g*a,0,0])} ÷ ${g}x = ${fp([a,0])} and ${g*b}x ÷ ${g}x = ${b}. So ${g}x(${fp([a,b])}).`})});
add('f9',2,2,()=>{const k=RR(3,9);return mk({q:`Factorise x${Sq} + ${k*k}`,none:none('It doesn’t factorise. Leave it as it is.',1),
 tr:[t(`(x + ${k})${Sq}`,'mid','“Both are squares, so square the bracket.”',null,1),t(`(x + ${k})(x − ${k})`,'sgn','“It is the difference of squares.” That needs a minus.'),t(`x(x + ${k*k})`,'half','“Take x out of the first term.”')],
 e:`(x + ${k})${Sq} has a middle term, ${2*k}x. (x + ${k})(x − ${k}) gives x${Sq} − ${k*k}. Nothing gives a plus with no middle term, so it stays.`,
 r:why(`What is (x + ${k})${Sq} really?`,`x${Sq} + ${2*k}x + ${k*k}`,[`x${Sq} + ${k*k}`,'mid'],[`x${Sq} + ${k}x + ${k*k}`,'mid'],[`x${Sq} + ${2*k}`,'sq'])})});
add('f10',2,1,()=>{const a=RR(2,6),k=RR(2,6);return mk({q:`Which is equal to ${fp([a,a*k])}?`,f:x=>a*(x+k),ok:[c(`${a}(x + ${k})`,x=>a*(x+k))],
 tr:[t(`${a}(x + ${a*k})`,'half',`“Take the ${a} out of the ${a}x.”`,x=>a*(x+a*k),1),t(`${a+a*k}x`,'like','“Join them.”',x=>(a+a*k)*x),t(`${a}(x + ${a*k-a})`,'dir',`“Take ${a} away from ${a*k}.”`,x=>a*(x+a*k-a))],none:none(NF,0),
 e:`Both terms are divided by ${a}: ${a}(x + ${k}). Multiply back to check: ${a}x + ${a*k}.`,
 r:why('What is a quick way to check it?','Multiply the bracket back out',['Solve for x','solve'],['Check that the numbers look the same','half'],['Add the numbers','add'])})});

/* ---------- 4. signs and brackets ---------- */
add('s1',3,1,()=>{const a=RR(2,5),p=a+RR(1,6),k=RR(2,6);return mk({q:`Simplify ${p} − ${a}(x − ${k})`,f:x=>p-a*(x-k),ok:[c(fp([-a,p+a*k]),x=>-a*x+p+a*k)],
 tr:[t(`${p-a==1?'':p-a}(x − ${k})`,'order',`“${p} − ${a} first.”`,x=>(p-a)*(x-k),1),t(fp([-a,p-a*k]),'sgn','“The minus is only for the x.”',x=>-a*x+p-a*k,1),t(fp([-a,p-k]),'one',`“${a} times x, and the ${k} stays.”`,x=>-a*x+p-k),t(fp([a,p-a*k]),'sgn','“Expand first and forget the minus.”',x=>a*x+p-a*k)],none:none('It can’t be simplified.',0),
 e:`−${a} multiplies both terms: −${a}x and +${a*k}. So ${p} − ${a}x + ${a*k} = ${fp([-a,p+a*k])}.`,
 r:why(`What exactly multiplies the bracket?`,`−${a}`,[`${a}`,'sgn'],[`${p-a}`,'order'],[`${p}`,'order'])})});
add('s2',3,3,()=>{const a=RR(2,8);let b;do{b=RR(1,9)}while(b==a);return mk({q:`Simplify x − [${a} − (x − ${b})]`,f:x=>2*x-a-b,ok:[c(fp([2,-a-b]),x=>2*x-a-b)],
 tr:[t(M(-a-b),'sgn','“The outside minus changes only the first number.”',x=>-a-b,1),t(M(b-a),'sgn','“The x’s cancel.”',x=>b-a),t(fp([2,b-a]),'sgn','“Two minuses always make a plus.”',x=>2*x+b-a),t(fp([2,a-b]),'sgn','“The first number keeps its sign.”',x=>2*x+a-b)],
 e:`Work from the inside: ${a} − (x − ${b}) = ${a+b} − x. Then x − (${a+b} − x) = 2x − ${a+b}.`})});
add('s3',3,3,()=>{const a=RR(2,4),k=RR(1,9);return mk({q:`Simplify x − ${fr(`x − ${k}`,a)}`,f:x=>x-(x-k)/a,ok:[c(fr(fp([a-1,k]),a),x=>((a-1)*x+k)/a)],
 tr:[t(fr(fp([a-1,-k]),a),'sgn',`“The minus is only for the x on top.”`,x=>((a-1)*x-k)/a,1),t(fr(k,a),'one',`“x − x = 0, so ${k} is left.” The first x was not put over ${a}.`,x=>k/a),t(fr(M(-k),a),'sgn',`“x − x = 0, so −${k} is left.”`,x=>-k/a)],none:none('It can’t be simplified.',0),
 e:`Write x as ${fr(a+'x',a)}. The fraction line works like a bracket: ${fr(`${a}x − (x − ${k})`,a)} = ${fr(fp([a-1,k]),a)}.`,
 r:why('What does the fraction line do to the top?','It holds the whole top together like a bracket',['Nothing','sgn'],['It only affects the first term','sgn'],['It makes the top negative','sgn'])})},{ch:1});
add('s4',3,3,()=>{const k=RR(2,7);return mk({q:`Simplify (x + ${k})${Sq} − (x − ${k})${Sq}`,f:x=>4*k*x,ok:[c(`${4*k}x`,x=>4*k*x)],
 tr:[t('0','mid',`“Both are x² and ${k*k}, so they cancel.”`,()=>0,1),t(2*k*k,'mid',`“x² + ${k*k} minus x² − ${k*k}.”`,()=>2*k*k,1),t(`${4*k}x + ${2*k*k}`,'sgn',`“The last ${k*k} became plus.”`,x=>4*k*x+2*k*k),t(`${2*k}x`,'mid','“Only one middle term.”',x=>2*k*x)],
 e:`x${Sq} + ${2*k}x + ${k*k} − (x${Sq} − ${2*k}x + ${k*k}). The squares cancel and −(−${2*k}x) = +${2*k}x, so ${4*k}x.`})});
add('s5',3,2,()=>{const k=RR(2,5);let v;do{v=RR(2,9)}while(Math.abs(v-k)<2);const d=v-k;return mk({q:`Find −(x − ${k})${Sq} when x = ${v}`,ok:[c(M(-d*d))],
 tr:[t(M(d*d),'sq','“The square makes it positive.” The minus is outside the square.',null,1),t(M(-(v*v-k*k)),'mid',`“${v}² minus ${k}².”`),t(M(-2*d),'sq',`“${M(d)} squared is ${M(d)} × 2.”`),t(M(v*v+k),'order','“Square x first.”')],
 e:`Bracket first: ${v} − ${k} = ${M(d)}. Square it: ${d*d}. Then apply the minus: ${M(-d*d)}.`})});
add('s6',3,2,()=>{const a=RR(2,6),b=RR(2,9),q=RR(2,9);let d;do{d=RR(2,8)}while(d==a);return mk({q:`Simplify −(${a}x + ${b}) − (${q} − ${d}x)`,f:x=>(d-a)*x-b-q,ok:[c(fp([d-a,-b-q]),x=>(d-a)*x-b-q)],
 tr:[t(fp([d-a,b-q]),'sgn',`“The first minus is only for the ${a}x.”`,x=>(d-a)*x+b-q,1),t(fp([-a-d,-b-q]),'sgn',`“The second minus is only for the ${q}.”`,x=>(-a-d)*x-b-q,1),t(fp([-a-d,b-q]),'sgn','“Each minus is for the first term only.”',x=>(-a-d)*x+b-q)],
 e:`Change every sign: −${a}x − ${b} − ${q} + ${d}x = ${fp([d-a,-b-q])}.`})});
add('s7',3,2,()=>{const p=RR(5,9),k=RR(2,4),x=RR(1,6),r=p-(x-k),b=RR(0,1);const L=[`${p} − (x − ${k}) = ${r}`];
 if(b)L.push(`${p} − x − ${k} = ${r}`,`${p-k} − x = ${r}`,`x = ${M(p-k-r)}`);else L.push(`${p} − x + ${k} = ${r}`,`${p+k} − x = ${r}`,`x = ${x}`);
 return spot(L,b,b?`Line 2 is wrong. The minus changes both signs: ${p} − x + ${k}.`:`Every line follows. Check: ${p} − (${x} − ${k}) = ${r}.`)});
add('s8',3,1,()=>{const k=RR(2,9);return mk({q:`Which of these are equal to −(x − ${k})?`,multi:1,nk:RR(2,3),nt:3,f:x=>k-x,ok:[c(`${k} − x`,x=>k-x),c(`−x + ${k}`,x=>-x+k),c(`−1 × (x − ${k})`,x=>-1*(x-k))],
 tr:[t(`−x − ${k}`,'sgn','“The minus is only for the x.”',x=>-x-k,1),t(`x + ${k}`,'sgn','“The two minuses make a plus.”',x=>x+k),t(`x − ${k}`,'sgn','“The brackets just come off.”',x=>x-k)],
 e:`The minus changes both signs: −x + ${k}, which is the same as ${k} − x.`})});

/* ---------- 5. always, sometimes, never ---------- */
const asn=(q,a,e,r)=>mk({q:`Is this <b>always</b>, <b>sometimes</b> or <b>never</b> true?<br>${q}`,keep:['Always true','Sometimes true','Never true'].map((n,i)=>i==a?c(n):t(n,'tryone',i==0?'“It worked for the numbers I tried.” Try a few more.':i==2?'“It looks wrong.” Try special numbers such as 0 and 1.':'“It probably depends on x.” Simplify both sides and compare.')),e,r});
add('t1',4,2,()=>{const k=RR(2,9);return asn(`(x − ${k})${Sq} = (${k} − x)${Sq}`,0,`${k} − x is the negative of x − ${k}, and squaring removes the minus.`,why('Why?','Opposite numbers have the same square',['The order never matters when you subtract','sgn'],['It worked for one number','tryone'],[`Both are x² − ${k*k}`,'mid'])) });
add('t2',4,2,()=>{const k=RR(2,9);return asn(`(x + ${k})${Sq} = x${Sq} + ${k*k}`,1,`The left side has a middle term, ${2*k}x. They match only when ${2*k}x = 0, so only when x = 0.`,why('When is it true?','Only when x = 0',['For every x','mid'],['For no x','tryone'],[`Only when x = ${k}`,'slip']))});
add('t3',4,1,()=>{const a=RR(2,6),k=RR(2,9);return asn(`${a}(x + ${k}) = ${a}x + ${k}`,2,`The left side is ${a}x + ${a*k}. Take away ${a}x and you get ${a*k} = ${k}, which is never true.`,why('How can you be sure?',`Subtract ${a}x from both sides and the numbers left are different`,['I tried x = 1','tryone','One example can’t prove “never”.'],['It has a bracket on one side','slip'],['x has to be 0','zero']))});
add('t4',4,1,()=>{const k=RR(2,9);return asn(`If x${Sq} = ${k*k}, then x = ${k}`,1,`x can also be −${k}, because (−${k})${Sq} = ${k*k}.`,why('Which value is easy to forget?',`x = −${k}`,['x = 0','zero'],[`x = ${k*k}`,'sq'],['There isn’t one','zero']))});
add('t5',4,3,()=>{const k=RR(2,9);return asn(`${fr(`x${Sq} − ${k*k}`,`x − ${k}`)} = x + ${k}`,1,`It works for every number except x = ${k}, where the left side is 0 ÷ 0 and has no value.`,why('Which value breaks it?',`x = ${k}`,['x = 0','zero'],[`x = −${k}`,'zero'],['None','zero']))},{ch:1});
add('t6',4,1,()=>asn('−x is a negative number',1,'If x is −3, then −x is 3. If x is 0, then −x is 0. It is negative only when x is positive.',why('What does the minus in −x mean?','The opposite of x',['The answer is below zero','sgn'],['x is negative','sgn'],['Subtract 1','slip'])));
add('t7',4,2,()=>{const a=RR(2,6),k=RR(2,8);return asn(`${a}x + ${k} = ${a+k}x`,1,`Subtract ${a}x: ${k} = ${k}x, so it is true only when x = 1. That is why testing only x = 1 can fool you.`,why('When is it true?','Only when x = 1',['For every x','like'],['For no x','tryone'],['Only when x = 0','slip']))});
add('t8',4,2,()=>asn(`x${Sq} is bigger than x`,1,'It is true for 3 and for −2, but not for 0, 1 or ½, because ½ × ½ = ¼.',why('Which number shows it can fail?','x = ½',['x = 2','tryone'],['x = −1','sgn'],['x = 10','tryone'])));
add('t9',4,2,()=>{const k=RR(2,9);return asn(`x + ${k} is bigger than x`,0,`Adding ${k} always moves right on the number line, even from a negative number.`,why('What if x is negative?','It is still true',['It becomes false','sgn'],['It depends on how big x is','tryone'],['They become equal','slip']))});
add('t10',4,3,()=>{const k=RR(2,30);return asn(`x${Sq} + ${k} = 0`,2,`x${Sq} is never negative, so x${Sq} + ${k} is at least ${k}.`,why('Why?','A square is never negative',['x would have to be 0','zero'],['You can’t solve equations with squares','solve'],[`${k} is not a square number`,'sq']))});

/* ---------- 6. profit and loss ---------- */
add('p1',5,1,()=>{const n=pick([4,5,10]),p=pick([10,20,25,50]),u=RR(1,6)*20,C=n*u,pr=C*p/100,S=C+pr;return mk({q:`A shopkeeper buys ${n} bags for ${rs(C)} in total and wants a ${p}% profit. What should <b>one bag</b> sell for?`,fix:1,ok:[c(rs(S/n))],
 tr:[t(rs(pr/n),'stop','“Profit ÷ number of bags.” That is only the profit on one bag.',null,1),t(rs(S),'stop','“That is the selling price.” It is for all the bags.'),t(rs(u+p),'base',`“${p}% means add ${p}.”`),t(rs(u-pr/n),'dir','“Take the profit away from the cost.”')],
 e:`Profit = ${p}% of ${rs(C)} = ${rs(pr)}. Selling price of all = ${rs(C)} + ${rs(pr)} = ${rs(S)}. One bag = ${rs(S)} ÷ ${n} = ${rs(S/n)}.`,
 r:why('Which sentence is true?','Selling price = cost price + profit',['Selling price = profit','stop'],['Selling price = cost price − profit','dir'],['Selling price = cost price × profit','dir'])})},{must:1});
add('p2',5,2,()=>{const p=pick([10,20,25,30,40]),m=(100+p)/100;return mk({q:`Something costs ₹x and is sold at ${p}% profit. Which show the <b>selling price</b> in ₹?`,multi:1,nk:RR(2,3),nt:4,f:x=>m*x,ok:[c(`${m}x`,x=>m*x),c(`x + ${fr(p+'x',100)}`,x=>x+p*x/100),c(`x(1 + ${fr(p,100)})`,x=>x*(1+p/100))],
 tr:[t(`${fr(p+'x',100)}`,'stop','“Find the profit.” That is only the profit.',x=>p*x/100,1),t(`x + ${p}`,'base',`“Add ${p}.” ${p}% of x is not ₹${p}.`,x=>x+p,1),t(`${p}x`,'base','“Percent means times.”',x=>p*x),t(`x − ${fr(p+'x',100)}`,'dir','“Take the profit away.”',x=>x-p*x/100)],
 e:`Profit = ${fr(p+'x',100)}. Add it to the cost: x + ${fr(p+'x',100)} = ${m}x. These are three ways to write the same thing.`})});
add('p3',5,2,()=>{const p=pick([10,20,25,50]),C=RR(2,12)*100,S=C*(100+p)/100;return mk({q:`A bag is sold for ${rs(S)} at a ${p}% profit. What did it cost?`,fix:1,ok:[c(rs(C))],
 tr:[t(rs(S*(100-p)/100),'base',`“Take ${p}% off the selling price.”`,null,1),t(rs(S-p),'base',`“Take away ${p}.”`),t(rs(S*p/100),'stop',`“${p}% of the price.”`),t(rs(S*(100+p)/100),'dir',`“Add ${p}%.”`)],
 e:`${rs(S)} is ${100+p}% of the cost. Cost = ${rs(S)} ÷ ${(100+p)/100} = ${rs(C)}. Check: ${rs(C)} + ${p}% = ${rs(S)}.`,
 r:why(`The ${p}% is ${p}% of what?`,'The cost price',['The selling price','base'],['The profit','base'],['100 rupees','base'])})});
add('p4',5,2,()=>{const p=pick([10,20,30,40]),z=p*p/100;return mk({q:`A price goes up by ${p}% and then down by ${p}%. How does it compare with the start?`,fix:1,ok:[c(`${z}% lower`)],
 tr:[t('No change','pile',`“+${p} and −${p} cancel.”`,null,1),t(`${z}% higher`,'pile','“It went up first.”'),t(`${2*p}% lower`,'pile','“Add the two.”')],
 e:`Start with 100. Up: ${100+p}. Down ${p}% of ${100+p} is ${p*(100+p)/100}, leaving ${100-z}. So it is ${z}% lower.`,
 r:why('Why don’t they cancel?','The second percentage is taken from a bigger amount',['They do cancel','pile'],['Going down is always stronger','pile'],['Prices are rounded','slip'])})});
add('p5',5,2,()=>{const a=pick([20,25,40,50]),b=pick([10,20]),P=RR(1,8)*200,F=P*(100-a)/100*(100-b)/100;return mk({q:`A jacket marked ${rs(P)} has ${a}% off, and then another ${b}% off the new price. What do you pay?`,fix:1,ok:[c(rs(F))],
 tr:[t(rs(P*(100-a-b)/100),'pile',`“${a} + ${b} = ${a+b}% off.”`,null,1),t(rs(P-F),'stop','“That is the discount.” It is the money saved, not the price.'),t(rs(P*(100-a)/100),'stop','“Take off the first discount.” The second one was missed.'),t(rs(P-a-b),'base','“Take away the numbers.”')],
 e:`After ${a}% off: ${rs(P*(100-a)/100)}. Then ${b}% off that: ${rs(F)}.`})});
add('p6',5,3,()=>{const [m,n]=pick([[10,8],[12,10],[6,5],[5,4],[15,12],[11,10],[3,2]]),r=(m-n)/n*100;return mk({q:`The cost of ${m} pens is the same as the selling price of ${n} pens. What is the profit or loss?`,fix:1,ok:[c(`${pc(r)} profit`)],
 tr:[t(`${pc((m-n)/m*100)} profit`,'base',`“${m-n} out of ${m}.”`,null,1),t(`${pc(r)} loss`,'dir',`“${n} is less than ${m}, so it is a loss.”`),t(`${m-n}% profit`,'base','“The difference is the percentage.”'),t('No profit or loss','pile','“The amounts are the same.” But they are for different numbers of pens.')],
 e:`Let each pen cost ₹1. Then ${n} pens sell for ₹${m} but cost ₹${n}. Profit = ${m-n} on ${n} = ${pc(r)}.`})});
add('p7',5,3,()=>{const [p,S,A,B]=pick([[10,990,900,1100],[20,960,800,1200],[25,750,600,1000]]),k=RR(1,3),l=(A+B-2*S)*k;return mk({q:`Two phones are sold for ${rs(S*k)} each. One makes a ${p}% profit and the other a ${p}% loss. What happens overall?`,fix:1,ok:[c(`A loss of ${rs(l)}`)],
 tr:[t('No profit or loss','pile',`“+${p}% and −${p}% cancel.”`,null,1),t(`A profit of ${rs(l)}`,'dir','“Subtract the other way round.”'),t(`A loss of ${rs(S*k*p/100)}`,'base',`“${p}% of the selling price.”`)],
 e:`Costs: ${rs(S*k)} ÷ ${(100+p)/100} = ${rs(A*k)} and ${rs(S*k)} ÷ ${(100-p)/100} = ${rs(B*k)}. Total cost ${rs((A+B)*k)}, total sales ${rs(2*S*k)}, so a loss of ${rs(l)}.`,
 r:why(`Why don’t the two ${p}%s cancel?`,'They are percentages of different cost prices',['They do cancel','pile'],['The selling prices are different','base'],['A loss always counts double','pile'])})});
add('p8',5,2,()=>{const p=pick([10,20,25,50]),R=RR(1,4)*100,C=R+RR(2,8)*100,Z=C+R,S=Z*(100+p)/100;return mk({q:`Ravi buys a cycle for ${rs(C)}, spends ${rs(R)} on repairs and sells it for ${rs(S)}. What is the profit percentage?`,fix:1,ok:[c(pc(p))],
 tr:[t(pc((S-C)/C*100),'base','“Compare with what was paid at first.” The repairs are part of the cost.',null,1),t(pc((S-Z)/S*100),'base','“Profit out of the selling price.”',null,1),t(pc((S-Z)/C*100),'base','“Right profit, but out of the first price.”')],
 e:`Total cost = ${rs(C)} + ${rs(R)} = ${rs(Z)}. Profit = ${rs(S-Z)}. Percentage = ${S-Z} ÷ ${Z} × 100 = ${p}%.`,
 r:why('What counts as the cost price here?','The buying price plus the repairs',['Only the buying price','base'],['The selling price','base'],['Only the repairs','base'])})});
add('p9',5,1,()=>{const p=pick([10,20,25,50]),C=RR(2,12)*100,pr=C*p/100;return mk({q:`A toy is sold at a ${p}% profit. The profit is ${rs(pr)}. What is the <b>selling price</b>?`,fix:1,ok:[c(rs(C+pr))],
 tr:[t(rs(C),'stop','“I found the cost.” The question asks for the selling price.',null,1),t(rs(pr+p),'base',`“Add ${p} to the profit.”`),t(rs(pr*(100+p)/100),'base',`“Add ${p}% to the profit.”`),t(rs(C-pr),'dir','“Take the profit away.”')],
 e:`${p}% of the cost is ${rs(pr)}, so the cost is ${rs(C)}. Selling price = ${rs(C)} + ${rs(pr)} = ${rs(C+pr)}.`})});
/* ---------- 7. substitution ---------- */
const KEEP='The number takes the place of the letter, so the letter must go.';
add('b1',6,1,()=>{const a=RR(2,6),b=RR(2,6),p=RR(2,6);return mk({fix:1,q:`Put x = ${p} into ${a}x + ${b}y. What do you get?`,ok:[c(`${a*p} + ${b}y`)],
 tr:[t(`${a*p}x + ${b}y`,'keep',`“${a} × ${p}x.” The number went in, but the x stayed.`,null,1),t(`${a}${p} + ${b}y`,'side',`“Swap the x for ${p}, so ${a}x becomes ${a}${p}.”`),t(`${a*p+b}y`,'like','“Then add them together.”'),t(M(a*p+b*p),'letter',`“Put ${p} in for both letters.”`),t(`${a+p} + ${b}y`,'add',`“${a} and ${p} make ${a+p}.”`)],
 e:`${a}x means ${a} × x. Put ${p} in place of x: ${a} × ${p} = ${a*p}. The y is not known yet, so it stays: ${a*p} + ${b}y.`,
 r:why('What happens to the x?',`${p} takes its place, so the x is gone`,[`It stays next to the ${p}`,'keep'],['It joins the y','like'],['It becomes 1','slip'])})},{must:1});
add('b2',6,1,()=>{const a=RR(2,6),b=RR(2,6),p=RR(2,6);let q;do{q=RR(2,7)}while(q==p);return mk({fix:1,q:`Find ${a}x + ${b}y when x = ${p} and y = ${q}`,ok:[c(M(a*p+b*q))],
 tr:[t(`${a*p}x + ${b*q}y`,'keep','“Multiply by the numbers and keep the letters.”',null,1),t(M(a*10+p+b*10+q),'side',`“${a}${p} + ${b}${q}.”`),t(M(a+p+b+q),'add','“Add all the numbers.”'),t(M(a*q+b*p),'letter','“The values got swapped.”'),t(`${a*p+b*q}xy`,'keep','“Put the letters back at the end.”')],
 e:`${a} × ${p} + ${b} × ${q} = ${a*p} + ${b*q} = ${a*p+b*q}. No letters are left.`})});
add('b3',6,2,()=>{const a=RR(2,5),p=RR(2,5);return mk({fix:1,q:`Find ${a}x${Sq} when x = −${p}`,ok:[c(M(a*p*p))],
 tr:[t(M(-a*p*p),'sgn',`“The minus stays outside the square.”`,null,1),t(M(a*a*p*p),'order',`“${a} times −${p} first, then square.”`,null,1),t(M(-2*a*p),'sq','“Squared means times 2.”'),t(`${a*p*p}x${Sq}`,'keep','“Put the number in and keep the x².”')],
 e:`Use a bracket: ${a} × (−${p})${Sq} = ${a} × ${p*p} = ${a*p*p}. Only x is squared, and a negative squared is positive.`,
 r:why('What does the square belong to?','Only the x',[`The ${a} and the x`,'order'],[`Only the ${a}`,'sq'],['The whole answer','order'])})});
add('b4',6,2,()=>{const b=RR(2,6),a=b+RR(1,6),p=RR(2,6);return mk({fix:1,q:`Find ${a} − ${b}x when x = −${p}`,ok:[c(M(a+b*p))],
 tr:[t(M(a-b*p),'sgn',`“${a} − ${b*p}.” The second minus was lost.`,null,1),t(M(-(a-b)*p),'order',`“${a} − ${b} first.”`),t(`${a} + ${b*p}x`,'keep','“The number is in, and the x stays.”',null,1),t(M(a-b-p),'side',`“−${b} and −${p} next to each other, so take both away.”`)],
 e:`Use a bracket: ${a} − ${b}(−${p}) = ${a} + ${b*p} = ${a+b*p}.`,
 r:why('Why put −'+p+' in a bracket?',`It shows that ${b} multiplies the whole of −${p}`,['It makes the number positive','sgn'],['It is only decoration','side'],[`So that ${a} − ${b} is done first`,'order'])})});
add('b5',6,2,()=>{const a=RR(2,5),p=RR(2,5),q=RR(2,6);return mk({fix:1,q:`Find ${a}xy when x = ${p} and y = ${q}`,ok:[c(M(a*p*q))],
 tr:[t(`${a*p*q}xy`,'keep','“Multiply, and keep the letters.”',null,1),t(M(a*100+p*10+q),'side',`“Swap the letters for numbers: ${a}${p}${q}.”`,null,1),t(M(a*p+q),'add',`“${a} × ${p}, then add ${q}.”`),t(M(a+p+q),'add','“Add them all.”')],
 e:`Letters written side by side are multiplied: ${a} × ${p} × ${q} = ${a*p*q}.`})});
add('b6',6,3,()=>{const a=RR(2,5),b=RR(2,6),k=RR(2,6);return mk({fix:1,q:`If x = y + ${k}, write ${a}x + ${b}y using only y`,ok:[c(`${a+b}y + ${a*k}`)],
 tr:[t(`${a+b}y + ${k}`,'one',`“${a} times y, and the ${k} stays.”`,null,1),t(`${a}x(y + ${k}) + ${b}y`,'keep',`“Put y + ${k} next to the x.”`,null,1),t(`${a}y + ${a*k+b}y`,'like',`“Join ${a*k} and ${b}y.”`),t(`${a+b+a*k}y`,'like','“Add everything together.”')],
 e:`Swap the x for the whole bracket: ${a}(y + ${k}) + ${b}y = ${a}y + ${a*k} + ${b}y = ${a+b}y + ${a*k}.`,
 r:why(`What should replace the x?`,`(y + ${k}), in a bracket`,['Only the y','one'],[`Only the ${k}`,'one'],[`x(y + ${k})`,'keep'])})});
add('b7',6,2,()=>{const a=RR(2,6),b=RR(2,6),p=RR(2,6),y=RR(1,6),r=a*p+b*y;return mk({fix:1,q:`${a}x + ${b}y = ${r} and x = ${p}<br>Which next line is correct?`,ok:[c(`${a*p} + ${b}y = ${r}`)],
 tr:[t(`${a*p}x + ${b}y = ${r}`,'keep',`“${a} × ${p}x.” The x should be gone.`,null,1),t(`${a}${p} + ${b}y = ${r}`,'side',`“${a}x becomes ${a}${p}.”`),t(`${a+p} + ${b}y = ${r}`,'add',`“${a} and ${p} make ${a+p}.”`),t(`${a*p} + ${b*p} = ${r}`,'letter',`“Put ${p} in for both letters.”`)],
 e:`${a} × ${p} = ${a*p}, so ${a*p} + ${b}y = ${r}. Then ${b}y = ${b*y} and y = ${y}.`})});
add('b8',6,2,()=>{const a=RR(2,5),b=RR(2,5),p=RR(2,6);let q;do{q=RR(2,6)}while(b==2&&q==2);const w=RR(0,2),L=[`${a}x + ${b}y, with x = ${p} and y = ${q}`];
 if(w==1)L.push(`= ${a} × ${p}x + ${b} × ${q}y`,`= ${a*p}x + ${b*q}y`);else L.push(`= ${a} × ${p} + ${b} × ${q}`,w==2?`= ${a*p} + ${b+q}`:`= ${a*p} + ${b*q}`,`= ${a*p+(w==2?b+q:b*q)}`);
 return spot(L,w,w==1?`Line 2 is wrong. ${KEEP} It should be ${a} × ${p} + ${b} × ${q} = ${a*p+b*q}.`:w==2?`Line 3 is wrong. ${b} × ${q} is ${b*q}, not ${b+q}.`:`Every line follows. ${a*p} + ${b*q} = ${a*p+b*q}.`,null,1)});
add('b9',6,3,()=>{const a=RR(2,5),m=RR(2,5);let j;do{j=RR(2,6)}while(j==m);const k=a*m,x=a*j;return mk({fix:1,q:`Find ${fr(`x + ${k}`,a)} when x = ${x}`,ok:[c(M(j+m))],
 tr:[t(M(x+m),'part',`“Divide only the ${k}.”`,null,1),t(M(j+k),'part',`“Divide only the ${x}.”`),t(M(x+k),'stop','“Add the top.” The division was left out.'),t(`${fr(`${x}x + ${k}`,a)}`,'keep','“Put the number next to the x.”',null,1)],
 e:`Work out the whole top first: ${x} + ${k} = ${x+k}. Then ${x+k} ÷ ${a} = ${j+m}.`})});
add('b10',6,1,()=>{const a=RR(3,5),p=RR(2,9);return mk({fix:1,q:`x = ${p}. Which of these are equal to ${a}x?`,multi:1,nk:RR(2,3),nt:3,ok:[c(`${a} × ${p}`),c(`${a}(${p})`),c(Array(a).fill(p).join(' + ')),c(M(a*p))],
 tr:[t(`${a} × ${p}x`,'keep',`“${a}x, with ${p} put in.” The x should be gone.`,null,1),t(`${a}${p}`,'side',`“Write ${p} where the x was.”`),t(`${a} + ${p}`,'add','“Side by side means add.”'),t(`${a*p}x`,'keep','“Multiply and keep the x.”')],
 e:`${a}x means ${a} lots of x, so it is ${a} × ${p} = ${a*p}. ${KEEP}`})});

/* ---------- more questions with several correct answers ---------- */
add('c11',0,2,()=>{const a=RR(2,5),k=RR(2,7);return mk({q:`Which of these simplify to x + ${k}?`,multi:1,nk:RR(2,3),nt:3,f:x=>x+k,ok:[c(fr(fp([a,a*k]),a),x=>(a*x+a*k)/a),c(fr(fp([1,k,0]),'x'),x=>(x*x+k*x)/x),c(fr(`x${Sq} − ${k*k}`,`x − ${k}`),x=>(x*x-k*k)/(x-k))],
 tr:[t(fr(fp([a,k]),a),'cut',`“The ${a}s cancel.” But ${k} was never multiplied by ${a}.`,x=>(a*x+k)/a),t(fr(`x${Sq} + ${k}`,'x'),'cut','“One x cancels.” But the second term has no x.',x=>(x*x+k)/x),t(fr(`x${Sq} + ${k*k}`,`x + ${k}`),'mid','“Divide each square by its root.” A sum of squares doesn’t factorise.',x=>(x*x+k*k)/(x+k))],
 e:`Factorise the top first. It works only when the bottom is a factor of the whole top. Test x = 1: the answer must be ${1+k}.`})},{ch:1});
add('m9',1,2,()=>{const r=RR(2,5);let k;do{k=RR(2,7)}while(k==r);const x0=RR(1,6),a=r*(x0+k);return mk({q:`${fr(a,X(k))} = ${r}<br>Which of these follow correctly from it?`,multi:1,nk:RR(2,3),nt:3,x0,ok:[c(`${a} = ${r}(x + ${k})`,x=>a-r*(x+k)),c(`${a} = ${r}x + ${r*k}`,x=>a-r*x-r*k),c(`x + ${k} = ${fr(a,r)}`,x=>x+k-a/r)],
 tr:[t(`${fr(a,'x')} = ${r} − ${k}`,'part',`“Send the ${k} across.” It is locked in the denominator.`,x=>a/x-r+k,1),t(`${a} = ${r}x + ${k}`,'one',`“${r} times x, and the ${k} stays.”`,x=>a-r*x-k),t(`x + ${k} = ${a} × ${r}`,'dir','“Swap sides and multiply.”',x=>x+k-a*r),t(`${a} − ${k} = ${r}x`,'part',`“Take the ${k} to the other side first.”`,x=>a-k-r*x)],
 e:`Multiply both sides by the whole of x + ${k}. Every correct line has the solution x = ${x0}.`})});
add('f11',2,3,()=>{const a=RR(2,5),k=RR(2,6),o=pick([3,5,7]);return mk({q:'Which of these are <b>fully factorised</b>?',multi:1,nk:RR(2,3),nt:3,ok:[c(`${a}x(2x + ${o})`),c(`(x + ${k})(x − ${k+1})`),c(`${a}(x + ${k})${Sq}`)],
 tr:[t(`${a}(2x + ${2*k})`,'unfin','A 2 is still common inside the bracket.'),t(`x(${a}x + ${a*k})`,'unfin',`${a} is still common inside the bracket.`),t(`(${a}x + ${a*k})(x − 1)`,'unfin',`${a} is still common in the first bracket.`),t(`${a}(x${Sq} − ${k*k})`,'unfin','The bracket is a difference of squares, so it factorises again.')],
 e:'Look inside every bracket. If a number, a letter or a difference of squares can still come out, it is not finished.'})});
add('s9',3,2,()=>{const k=RR(2,8);return mk({q:`Which of these are equal to (x − ${k})${Sq}?`,multi:1,nk:RR(2,3),nt:3,f:x=>(x-k)**2,ok:[c(`(${k} − x)${Sq}`,x=>(k-x)**2),c(`x${Sq} − ${2*k}x + ${k*k}`,x=>x*x-2*k*x+k*k),c(`(−x + ${k})${Sq}`,x=>(-x+k)**2),c(`(x − ${k})(x − ${k})`,x=>(x-k)*(x-k))],
 tr:[t(`x${Sq} − ${k*k}`,'mid','“Square each part.” The middle term is missing.',x=>x*x-k*k,1),t(`x${Sq} + ${k*k}`,'mid','“Square each part and make it positive.”',x=>x*x+k*k),t(`−(${k} − x)${Sq}`,'sgn','“Swapping the order needs a minus.” Not after squaring.',x=>-((k-x)**2)),t(`x${Sq} − ${2*k}x − ${k*k}`,'sgn',`“Minus ${k}, so the last term is minus too.”`,x=>x*x-2*k*x-k*k)],
 e:`Opposite numbers have the same square, so the order can be swapped. Expanded, it is x${Sq} − ${2*k}x + ${k*k}.`})});
add('t11',4,2,()=>{const k=RR(2,7),a=RR(2,6);return mk({q:'Which of these are true for <b>every</b> value of x?',multi:1,nk:RR(2,3),nt:3,ok:[c(`${a}(x + ${k}) = ${a}x + ${a*k}`),c(`(x + ${k})${Sq} = x${Sq} + ${2*k}x + ${k*k}`),c(`−(x − ${k}) = ${k} − x`)],
 tr:[t(`(x + ${k})${Sq} = x${Sq} + ${k*k}`,'mid','True only when x = 0.',null,1),t(`x + x = x${Sq}`,'like','True only when x is 0 or 2.'),t(`${a}x + ${k} = ${a+k}x`,'like','True only when x = 1.'),t(`x${Sq} ÷ x${Sq} = x`,'slip','The left side is always 1.')],
 e:'Simplify both sides. If they become exactly the same, it is true for every x. Testing only 0 or 1 can fool you.'})});
add('p10',5,2,()=>{const C=RR(2,12)*100,P=C/4,S=C+P;return mk({fix:1,q:`Something costs ${rs(C)} and is sold at a 25% profit. Which statements are true?`,multi:1,nk:RR(2,3),nt:3,ok:[c(`The selling price is ${rs(S)}`),c('The selling price is 125% of the cost'),c('The profit is 20% of the selling price'),c(`The profit is ${rs(P)}`)],
 tr:[t(`The selling price is ${rs(P)}`,'stop','“25% of the cost.” That is only the profit.',null,1),t('The cost is 75% of the selling price','base',`“100% − 25% = 75%.” The 25% is of the cost.`),t('The profit is 25% of the selling price','base','“Profit is 25%.” It is 25% of the cost price.'),t(`The selling price is ${rs(C+25)}`,'base','“Add 25.”')],
 e:`Profit = ${rs(P)} and selling price = ${rs(S)}. ${rs(P)} is 25% of the cost, but 20% of the selling price.`})});
add('b11',6,3,()=>{const p=RR(3,7);return mk({fix:1,q:`x = −${p}. Which of these are equal to ${p*p}?`,multi:1,nk:RR(2,3),nt:3,ok:[c(`x${Sq}`),c(`(−${p})${Sq}`),c(`−${p}x`)],
 tr:[t(`−x${Sq}`,'sgn','“Two minuses make a plus.” Here x is squared first, and then the minus is put in front.',null,1),t(`${p}x`,'sgn',`This is ${p} × −${p}, which is negative.`),t(`−${p}${Sq}`,'order',`Without a bracket, only ${p} is squared.`),t('−2x','sq','“Squared means times 2.”')],
 e:`Put −${p} in a bracket. (−${p})${Sq} = ${p*p}, and −${p} × −${p} = ${p*p}. But −x${Sq} = −${p*p}.`})});
return T})();
