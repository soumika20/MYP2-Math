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
 read:['Does not turn the words into the right algebra','Say what x stands for, then translate one phrase at a time.'],
 info:['Misjudges how much information there is','Count the unknowns, and check what each clue really tells you.'],
 slip:['Small sign or number slip','Put a number in for x in both versions and compare.']};
const SECS=['What can cancel?','What can move across?','Hidden common factors','Signs and brackets','Always, sometimes or never?','Profit and loss','Substitution','Mix and match'];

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
/* ================= second set: puzzles, stories, missing numbers, arguments, mixed topics ================= */
const Bx='<b>□</b>',ln=(...l)=>l.map(x=>`<span class="ln">${x}</span>`).join(''),four=(l,k,tag,w)=>l.map((n,i)=>i==k?c(n):t(n,tag,w[i]));
/* cancelling */
add('c12',0,1,()=>{const a=RR(3,6),k=RR(2,9);return mk({q:`${fr(`${a}x + ${Bx}`,a)} = x + ${k}<br>Which number is hidden in the box?`,ok:[c(M(a*k))],
 tr:[t(M(k),'cut',`“The ${a}s cancel and the ${k} stays.” Then only the first term was divided.`,null,1),t(M(a+k),'dir',`“${a} and ${k} go together, so add.”`),t(M(a*a*k),'dir',`“Multiply by ${a} for the x and again for the bottom.”`)],
 e:`The bottom divides both terms, so the hidden number ÷ ${a} must be ${k}. It is ${a} × ${k} = ${a*k}.`})},{ch:1});
add('c13',0,2,()=>{const k=RR(2,9),sw=RR(0,1),A=`${fr(`x${Sq} + ${k}x`,'x')} = x + ${k}`,B=`${fr(`x${Sq} + ${k}`,'x')} = x + ${k}`;return mk({q:`Two students disagree.${ln('Asha: '+(sw?B:A),'Ravi: '+(sw?A:B))}Who is right?`,
 keep:four(['Only Asha','Only Ravi','Both','Neither'],sw,'cut',['“An x cancels, so it works.” One term has no x in it.','“An x cancels, so it works.” One term has no x in it.','“They look the same.” Check whether every term on top contains x.','“There is a plus, so nothing ever cancels.” One of the tops has x in both terms.']),
 e:`x divides both terms of x${Sq} + ${k}x, but only the first term of x${Sq} + ${k}. Test x = 1 in both.`})},{ch:1});
add('c14',0,2,()=>{const k=RR(2,9),n=RR(2,9);return mk({q:`For which values of x does ${fr(n,`x(x − ${k})`)} have <b>no value</b>?`,ok:[c(`x = 0 and x = ${k}`)],
 tr:[t(`Only x = ${k}`,'zero','“Only the bracket matters.” The x outside can be 0 too.',null,1),t('Only x = 0','zero','“Only x itself can’t be 0.” The bracket can be 0 too.'),t(`x = 0 and x = −${k}`,'sgn',`“There is a −${k} in it.” Put −${k} into the bracket and see.`),t('It always has a value','zero','“You can put in any number.” You can’t divide by 0.')],
 e:`A fraction has no value when its bottom is 0. x(x − ${k}) = 0 when x = 0 or when x = ${k}.`})},{ch:1});
add('c15',0,1,()=>{const k=pick([6,7,8,9,12]),[a,b]=pick([[37,13],[46,4],[28,12],[61,9],[73,7]]);return mk({fix:1,q:`Work this out the quick way: ${fr(`${k} × ${a} + ${k} × ${b}`,k)}`,ok:[c(M(a+b))],
 tr:[t(M(a+k*b),'cut',`“Cancel the first ${k}.” The second ${k} is divided too.`,null,1),t(M(k*(a+b)),'cut','“Take out the common number.” It still has to be divided by the bottom.'),t(M(a*b),'mid','“Cancel and multiply what is left.”')],
 e:`${k} is a factor of both parts: ${k}(${a} + ${b}) ÷ ${k} = ${a+b}. This is exactly how ${fr('ax + ay','a')} becomes x + y.`})},{ch:1});
add('c16',0,3,()=>{const k=RR(2,8),a=RR(2,5);return mk({q:`Simplify ${fr(`x${Sq} − ${k*k}`,`${a}x + ${a*k}`)}`,f:x=>(x-k)/a,ok:[c(fr(`x − ${k}`,a),x=>(x-k)/a)],
 tr:[t(fr(`x + ${k}`,a),'slip','“One bracket cancels.” The wrong one was crossed out.',x=>(x+k)/a,1),t(fr(`x − ${k}`,`${a}x`),'cut','“x² and x cancel first.”',x=>(x-k)/(a*x)),t(`x − ${k}`,'half',`“The bottom is x + ${k}.” The ${a} is still there.`,x=>x-k),t(fr(`x − ${k*k}`,a+k),'cut','“Cross out x and add the rest.”',x=>(x-k*k)/(a+k))],none:none(NC,0,'“The top and bottom look different.” Factorise both.'),
 e:`Factorise both: ${fr(`(x + ${k})(x − ${k})`,`${a}(x + ${k})`)}. The bracket (x + ${k}) cancels.`})},{ch:1});
add('c17',0,1,()=>{const b=RR(2,5),m=RR(2,6);return mk({fix:1,q:`Simplify ${fr(`${b*m}x${Sq}y`,`${b}xy`)}`,ok:[c(`${m}x`)],
 tr:[t(`${m}xy`,'cut','“y over y leaves y.” It leaves 1.',null,1),t(`${b*m-b}x`,'dir',`“${b*m} − ${b}.” Cancelling is dividing, not subtracting.`),t(`${m}x${Sq}`,'cut','“Only the y cancels.”'),t(M(m),'cut','“All the letters cancel.” The top has one more x.')],
 e:`Everything here is multiplied, so each piece can be divided: ${b*m} ÷ ${b} = ${m}, x² ÷ x = x and y ÷ y = 1.`})},{ch:1});
add('c18',0,2,()=>{const k=RR(2,6),d=RR(3,7),n=RR(2,5);return mk({q:`Which of these leave the value of ${fr(`x + ${k}`,d)} <b>unchanged</b>?`,multi:1,nk:RR(2,3),nt:3,ok:[c(`Multiply the top and the bottom by ${n}`),c('Multiply the top and the bottom by −1'),c('Divide the top and the bottom by 2')],
 tr:[t(`Add ${n} to the top and the bottom`,'cut','“Do the same to both.” That rule is for the two sides of an equation.',null,1),t('Square the top and the bottom','sq','“Do the same to both.” ½ squared is ¼.'),t(`Subtract ${k} from the top and the bottom`,'cut',`“The ${k} goes away.”`),t(`Multiply only the top by ${n}`,'bal','“It is only a bigger way to write it.”')],
 e:'Only multiplying or dividing the top and the bottom by the same number (not 0) keeps a fraction equal.'})},{ch:1});
/* moving across */
add('m10',1,2,()=>{const a=RR(6,9),cc=RR(2,4),b=RR(2,9),d=RR(2,9);return mk({q:`A student writes:${ln(`${a}x − ${b} = ${cc}x + ${d}`,`${a+cc}x = ${d+b}`)}What went wrong?`,ok:[c(`${cc}x moved across without changing its sign`)],
 tr:[t(`The ${b} should have been subtracted from ${d}`,'dir',`“It has a minus.” Undoing −${b} means adding ${b}, so that part is right.`,null,1),t('Nothing went wrong','chk','“x’s on one side and numbers on the other.” Check the sign of each move.'),t(`You must divide by ${a} first`,'order','“Get x alone first.” That is possible, but not required.')],
 e:`Subtract ${cc}x from both sides: ${a-cc}x − ${b} = ${d}. Then add ${b}: ${a-cc}x = ${d+b}.`})});
add('m11',1,2,()=>{const a=RR(2,5),b=RR(2,5)+4,k=RR(2,9),cc=RR(2,9),d=cc+a;return mk({q:`${fr(`${a}(x − ${k})`,b)} + ${cc} = ${d}<br>Which order of steps gets x alone?`,ok:[c(`Subtract ${cc}, multiply by ${b}, divide by ${a}, add ${k}`)],
 tr:[t(`Add ${k}, divide by ${a}, multiply by ${b}, subtract ${cc}`,'order',`“Start next to the x.” The ${k} is locked inside.`,null,1),t(`Subtract ${cc}, divide by ${b}, multiply by ${a}, add ${k}`,'dir','“Do what I see.” Each step must undo, not repeat.'),t(`Subtract ${cc}, multiply by ${b}, add ${k}, divide by ${a}`,'part',`“Add ${k} before removing the ${a}.” The ${a} multiplies the ${k} too.`)],
 e:`Think of wrapping a parcel. x had ${k} subtracted, then × ${a}, then ÷ ${b}, then + ${cc}. Unwrap in reverse, with the opposite operations.`})});
add('m12',1,2,()=>{const cc=RR(2,4),a=cc+RR(2,4),x0=RR(1,7),b=RR(2,9),d=(a-cc)*x0-b;if(d<=0)return T.find(q=>q.id=='m12').fn();return mk({q:`Solve ${a}x − ${b} = ${cc}x + ${d}`,x0,ok:[c(`x = ${x0}`,x=>x-x0)],
 tr:[t(`x = ${fr(d+b,a+cc)}`,'dir',`“Collect ${a}x and ${cc}x.” Moving ${cc}x changes its sign.`,x=>x-(d+b)/(a+cc),1),t(`x = ${fr(M(d-b),a-cc)}`,'dir',`“Take ${b} away.” Undo −${b} by adding.`,x=>x-(d-b)/(a-cc)),t(`x = ${d+b}`,'stop','“The numbers are together.” Still divide by what multiplies x.',x=>x-(d+b))],
 e:`Subtract ${cc}x and add ${b}: ${a-cc}x = ${d+b}, so x = ${x0}. Check: both sides are ${a*x0-b}.`})});
add('m13',1,2,()=>{const a=RR(2,5),k=RR(2,6),x0=RR(2,7),r=a*x0+a*k;return mk({q:`Three of these are the same equation in disguise. Which one is <b>different</b>?`,ok:[c(`${a}x + ${k} = ${r}`)],
 tr:[t(`${a}x + ${a*k} = ${r}`,'bal','This is one of the three that match.'),t(`x + ${k} = ${x0+k}`,'bal',`It looks different, but it is the first one with both sides divided by ${a}.`),t(`${2*a}x + ${2*a*k} = ${2*r}`,'bal','It looks different, but both sides were only doubled.')],
 e:`The three matching ones all have x = ${x0}. In ${a}x + ${k} = ${r}, only the ${k} was divided by ${a}, so the balance is broken.`})});
add('m14',1,1,()=>{const b=RR(2,5),m=RR(2,6),d=pick([7,11,13]);return mk({q:`${fr(b*m,'x')} = ${fr(b,d)}<br>What is x?`,ok:[c(M(m*d))],
 tr:[t(M(b*m-b+d),'dir',`“The top grew by ${b*m-b}, so the bottom grows by ${b*m-b}.” Fractions scale by multiplying.`,null,1),t(fr(d,m),'cross',`“The top is ${m} times bigger, so the bottom is ${m} times smaller.”`),t(M(b*m*d),'stop',`“Cross-multiply.” Still divide by ${b}.`),t(M(m+d),'add',`“× ${m} on top, so + ${m} below.”`)],
 e:`The top is ${m} times as big, so the bottom must be ${m} times as big too: ${d} × ${m} = ${m*d}.`})});
add('m15',1,2,()=>{const a=RR(2,6),r=RR(1,6),k=r+RR(1,6),x0=a*(k-r);return mk({q:`Solve ${k} − ${fr('x',a)} = ${r}`,x0,ok:[c(`x = ${x0}`,x=>x-x0)],
 tr:[t(`x = ${M(-x0)}`,'sgn','“Move the number, then multiply.” The minus in front of the fraction was lost.',x=>x+x0,1),t(`x = ${a*k-r}`,'one',`“Multiply by ${a}.” The ${r} was not multiplied.`,x=>x-a*k+r),t(`x = ${a*(k+r)}`,'dir','“Bring the numbers together by adding.”',x=>x-a*(k+r)),t(`x = ${k-r}`,'stop',`“${k} minus what is ${r}?” That is the whole fraction, not x.`,x=>x-k+r)],
 e:`Cover the fraction: ${k} minus something is ${r}, so the fraction is ${k-r}. Then x = ${a} × ${k-r} = ${x0}.`})});
add('m16',1,3,()=>mk({q:'Which of these can you <b>always</b> do to an equation without changing its solutions?',multi:1,nk:RR(2,3),nt:3,ok:[c(`Add ${RR(3,9)} to both sides`),c(`Multiply both sides by −${RR(2,5)}`),c(`Subtract ${RR(2,5)}x from both sides`)],
 tr:[t('Divide both sides by x','zero','“It makes the equation shorter.” If x = 0 is a solution, it is lost.',null,1),t('Multiply both sides by 0','zero','“Same thing to both sides.” Then 0 = 0, and everything is a solution.'),t('Square both sides','sq','“Same thing to both sides.” x = 3 has one solution, but x² = 9 has two.'),t('Multiply only the first term on each side','one','“Both sides changed.” Every term must be multiplied.')],
 e:'Adding or subtracting anything is safe. Multiplying or dividing is safe only when the number can’t be 0. Squaring can create extra solutions.'}));
/* factors */
add('f12',2,1,()=>{const k=RR(3,9);return mk({q:`x${Sq} + ${Bx}x + ${k*k} = (x + ${k})${Sq}<br>Which number is hidden in the box?`,ok:[c(M(2*k))],
 tr:[t(M(k),'mid','“The same number as in the bracket.” There are two middle products.',null,1),t(M(k*k),'sq','“Everything gets squared.”'),t('0','mid','“There is no middle term.”'),t(M(k+2),'add',`“${k} and the 2 from the square, added.”`)],
 e:`(x + ${k})(x + ${k}) gives ${k}x twice, so ${2*k}x.`})});
add('f13',2,2,()=>{const a=RR(2,7);let b;do{b=RR(2,7)}while(b==a);return mk({q:`A rectangle has area x${Sq} + ${a+b}x + ${a*b}. One side is x + ${a}. What is the other side?`,f:x=>x+b,ok:[c(`x + ${b}`,x=>x+b)],
 tr:[t(`x${Sq} + ${b}x + ${a*b-a}`,'dir','“Take the side away from the area.” Area is side × side, so divide.',null,1),t(`x + ${a+b}`,'cut','“Divide the first two terms by x.”',x=>x+a+b),t(`x + ${a*b}`,'cut','“x² ÷ x, and keep the last number.”',x=>x+a*b),t(`x + ${a}`,'slip','“Both sides are the same.” That is only true for a square.',x=>x+a)],
 e:`Area = side × side. ${a*b} ÷ ${a} = ${b}, and ${a} + ${b} = ${a+b} matches the middle: (x + ${a})(x + ${b}).`})});
add('f14',2,1,()=>{const n=pick([99,49,19,29,39]);return mk({fix:1,q:`Use a factor to do this in your head: ${n}${Sq} + ${n}`,ok:[c(M(n*(n+1)))],
 tr:[t(M(2*n*n),'like',`“Two ${n}s, so double ${n}².”`,null,1),t(M(n*n),'slip',`“Take out ${n} and nothing is left of the second one.” 1 is left.`),t(M(n*(n+2)),'add',`“${n} × (${n} + 2).”`)],
 e:`${n}${Sq} + ${n} = ${n}(${n} + 1) = ${n} × ${n+1} = ${n*(n+1)}. It is x² + x = x(x + 1) with a number in it.`})});
add('f15',2,3,()=>{const m=pick([20,30,50,100]),d=RR(1,3);return mk({fix:1,q:`Without squaring anything, find ${m+d}${Sq} − ${m-d}${Sq}`,ok:[c(M(4*m*d))],
 tr:[t(M(4*d*d),'sq',`“${m+d} − ${m-d} = ${2*d}, then square it.”`,null,1),t(M(2*m),'unfin',`“Add them: ${2*m}.” Still multiply by the difference.`),t(M(2*d),'unfin','“Subtract them.” Still multiply by the sum.'),t(M(2*m+2*d),'add','“Sum and difference, added together.”')],
 e:`Difference of squares: (${m+d} + ${m-d})(${m+d} − ${m-d}) = ${2*m} × ${2*d} = ${4*m*d}.`,r:why('Which pattern makes this quick?','a² − b² = (a + b)(a − b)',['a² − b² = (a − b)²','sq'],['a² − b² = 2(a − b)','sq'],['a² − b² = a − b','sq'])})});
add('f16',2,2,()=>{const k=RR(2,8),a=RR(2,6);return mk({q:`Which of these have <b>x + ${k}</b> as a factor?`,multi:1,nk:RR(2,3),nt:3,ok:[c(`${a}x + ${a*k}`),c(`x${Sq} + ${k}x`),c(`x${Sq} − ${k*k}`)],
 tr:[t(`x${Sq} + ${k*k}`,'mid','“It is made from x and the same number.” A sum of squares doesn’t factorise.',null,1),t(`${a}x + ${k}`,'half',`“Take out ${a}.” The ${k} has no ${a} in it.`),t(`x + ${a*k}`,'half',`“${a*k} contains ${k}.”`),t(`x${Sq} + ${k}`,'cut','“It has an x and the number.”')],
 e:`Quick test: put x = −${k} in. If the answer is 0, then x + ${k} is a factor.`})});
add('f17',2,3,()=>{const a=RR(2,7);let b;do{b=RR(2,7)}while(b==a);return mk({fix:1,q:`Factorise xy + ${a}x + ${b}y + ${a*b}`,ok:[c(`(x + ${b})(y + ${a})`)],
 tr:[t(`(x + ${a})(y + ${b})`,'slip',`“${a} is next to x, so it goes with x.” Expand it and look at the middle terms.`,null,1),t(`x(y + ${a}) + ${b}(y + ${a})`,'unfin','“I took out what I could.” The whole bracket is still common.'),t(`(x + y)(${a} + ${b})`,'like','“Letters together, numbers together.”'),t(`xy(${a} + ${b})`,'like','“All of it has x or y.”')],
 e:`Group in pairs: x(y + ${a}) + ${b}(y + ${a}) = (x + ${b})(y + ${a}).`})});
/* signs */
add('s10',3,2,()=>{const k=RR(2,9);return mk({q:`Simplify −(−(−(x − ${k})))`,f:x=>k-x,ok:[c(`${k} − x`,x=>k-x)],
 tr:[t(`x − ${k}`,'sgn','“The minuses all cancel.” There are three of them.',x=>x-k,1),t(`−x − ${k}`,'sgn','“One minus is left, for the x.” It is for the whole bracket.',x=>-x-k,1),t(`x + ${k}`,'sgn','“Minuses make a plus.”',x=>x+k)],
 e:`Two of the minuses undo each other, so one is left: −(x − ${k}) = ${k} − x.`})});
add('s11',3,2,()=>mk({fix:1,q:'x is a positive number and y is a <b>negative</b> number. Which of these are <b>certain</b> to be positive?',multi:1,nk:RR(2,3),nt:3,ok:[c('x − y'),c('−y'),c(`y${Sq}`),c('−xy')],
 tr:[t('x + y','tryone','“Positive comes first.” Try x = 1 and y = −5.',null,1),t('y − x','sgn','“Two minuses make a plus.” It is a negative made even smaller.'),t('xy','sgn','“A negative makes it change.” Positive × negative is negative.'),t(`−y${Sq}`,'sq','“Two minuses.” y² is already positive, and then the minus is put in front.')],
 e:'Try x = 1 and y = −5. Then try x = 5 and y = −1. Taking away a negative adds, and the opposite of a negative is positive.'}));
add('s12',3,2,()=>{const p=RR(3,9),k=RR(2,9);return mk({q:`${p} − (${Bx}) = ${p} − x + ${k}<br>What is hidden in the bracket?`,ok:[c(`x − ${k}`)],
 tr:[t(`x + ${k}`,'sgn','“Copy what I see on the right.” The minus outside would change that plus.',null,1),t(`−x + ${k}`,'sgn','“Copy it with its signs.” Then the x would turn positive.'),t(`−x − ${k}`,'sgn','“Change only the second sign.”')],
 e:`The minus outside changes both signs. To get −x + ${k}, the bracket must be x − ${k}.`})});
add('s13',3,1,()=>{const n=RR(5,30);return mk({fix:1,q:`Find (−1)<sup>${n}</sup> + (−1)<sup>${n+1}</sup>`,ok:[c('0')],
 tr:[t('−2','sq','“A negative stays negative.” An even power makes it positive.',null,1),t('2','sq','“Powers make it positive.” An odd power stays negative.'),t(M(-2*n-1),'sq','“The power tells me how many times to add.”'),t('−1','slip','“−1 to any power is −1.”')],
 e:`One power is even and the other is odd, so one is 1 and the other is −1. They add to 0, whatever the numbers are.`})});
add('s14',3,2,()=>{const a=pick([5,7,11]),k=pick([2,3,4,6]);return mk({q:`Simplify ${fr('x',a)} − ${fr(`x − ${k}`,a)}`,f:()=>k/a,ok:[c(fr(k,a),()=>k/a)],
 tr:[t(`−${fr(k,a)}`,'sgn','“x − x is 0 and then −'+k+'.” The minus also changes that sign.',()=>-k/a,1),t('0','cut','“The same x and the same bottom, so nothing is left.”',()=>0),t(fr(`2x − ${k}`,a),'dir','“Put the tops together.” They are subtracted, not added.',x=>(2*x-k)/a),t(k,'cut','“The bottoms cancel too.”',()=>k)],
 e:`Keep the second top in a bracket: x − (x − ${k}) = ${k}. So the answer is ${fr(k,a)}, for every x.`})});
add('s15',3,1,()=>{const a=RR(5,12),b=RR(2,4),d=RR(2,5),g=RR(1,9);return mk({fix:1,q:`Find ${a} − ${b} × (−${d}) − ${g}`,ok:[c(M(a+b*d-g))],
 tr:[t(M(a-b*d-g),'sgn','“Minus, then a negative, is still minus.”',null,1),t(M(-(a-b)*d-g),'order',`“${a} − ${b} first.”`,null,1),t(M(a+b*d+g),'sgn','“All the minuses become plus.”'),t(M(a-b-d-g),'like','“Take them all away.”')],
 e:`Multiply first: ${b} × (−${d}) = −${b*d}. Then ${a} − (−${b*d}) − ${g} = ${a} + ${b*d} − ${g} = ${a+b*d-g}.`})});
/* always, sometimes, never */
add('t12',4,2,()=>asn('x is a whole number. x + (x + 1) + (x + 2) can be divided by 3 exactly',0,'It is 3x + 3 = 3(x + 1), so 3 is always a factor.',why('What proves it?','It equals 3(x + 1)',['1 + 2 + 3 = 6 works','tryone'],['There are three numbers','tryone','The numbers 1, 2 and 4 are three numbers too, but 7 can’t be divided by 3.'],['x + 3 can be divided by 3','like'])));
add('t13',4,1,()=>asn(`${fr('x',2)} is smaller than x`,1,'It is true for 6, because 3 < 6. For x = −6, half is −3, which is bigger. For 0 they are equal.',why('For which numbers is it true?','Only positive numbers',['Every number','tryone'],['Only even numbers','tryone'],['Only negative numbers','sgn'])));
add('t14',4,2,()=>{const a=pick([2,4,6]),k=pick([1,3,5,7]);return asn(`x is a whole number. ${a}x + ${k} is an even number`,2,`${a}x is always even, and even + odd is odd.`,why('Which part decides it?',`${k} is odd, and ${a}x is always even`,['It depends on whether x is even','tryone'],[`${a} is even, so the answer is even`,'one'],['Whole numbers can be odd or even','tryone']))});
add('t15',4,2,()=>asn('x is a whole number. x(x + 1) is an even number',0,'x and x + 1 are neighbours, so one of them is even. An even number times anything is even.',why('Why?','One of two neighbouring numbers is always even',['x is even','tryone'],['x + 1 is even','tryone'],['It is x² + 1','one'])));
add('t16',4,3,()=>asn(`If a is bigger than b, then a${Sq} is bigger than b${Sq}`,1,'5 > 3 gives 25 > 9. But 1 > −4, and 1 < 16.',why('Which pair shows that it can fail?','a = 1, b = −4',['a = 5, b = 3','tryone'],['a = 2, b = 1','tryone'],['a = 4, b = 0','tryone'])));
add('t17',4,2,()=>{const k=RR(2,9);return asn(`x is not 0. ${fr(`x + ${k}`,'x')} = 1 + ${fr(k,'x')}`,0,`The bottom divides both terms: x ÷ x = 1 and ${k} ÷ x. A sum on top can be split.`,why(`Can this also be written as 1 + ${k}?`,`Only when x = 1`,['Yes, the x’s cancel','cut'],['Yes, when x is positive','cut'],['Never','tryone']))},{ch:1});
add('t18',4,2,()=>{const a=RR(2,5);return mk({q:`Someone says: “${a}x is always bigger than x.” Which values of x prove that this is <b>wrong</b>?`,multi:1,nk:RR(2,3),nt:3,ok:[c('0'),c('−1'),c(M(-RR(2,9)))],
 tr:[t('1','tryone',`Here ${a}x is ${a}, which is bigger. It supports the claim.`),t('½','tryone','“Fractions are always the exception.” Not here: it is still bigger.',null,1),t(M(RR(5,20)),'tryone','A large positive number supports the claim.')],
 e:`For 0, both are 0. For a negative number, ${a}x is further below zero, so it is smaller. One such example is enough to prove “always” wrong.`})});
/* profit and loss */
add('p11',5,2,()=>{const d=pick([5,10,15,20]),n=RR(6,30),cs=RR(2,8)*5,s=cs+d,R=n*d;return mk({fix:1,q:`A stall costs ${rs(R)} to rent. Each juice costs ${rs(cs)} to make and sells for ${rs(s)}. How many must be sold to get back <b>all</b> the money spent?`,ok:[c(M(n))],
 tr:[t(M(Math.ceil(R/s)),'stop','“Rent ÷ selling price.” Making each juice costs money too.',null,1),t(M(Math.ceil(R/cs)),'base','“Rent ÷ cost of a juice.”'),t(M(Math.ceil(R/(s+cs))),'dir','“Add the two prices.” What helps is the difference.'),t(M(n+cs),'add','“Then add the cost.”')],
 e:`Each juice gives ${rs(s)} − ${rs(cs)} = ${rs(d)} towards the rent. ${R} ÷ ${d} = ${n}.`})});
add('p12',5,3,()=>{const [m,d,r]=pick([[50,20,20],[40,10,26],[50,10,35],[60,25,20],[20,10,8],[30,10,17],[100,20,60]]);return mk({fix:1,q:`A shop marks everything ${m}% above cost, then gives ${d}% off the marked price. What is the profit percentage?`,ok:[c(r+'%')],
 tr:[t(m-d+'%','pile',`“${m} − ${d}.” The discount is taken from the bigger, marked price.`,null,1),t(m+'%','stop','“That is how much was added.” The discount was missed.'),t(m+d+'%','pile','“Put the percentages together.”'),t(100-d+'%','base',`“${d}% off.” That is what is left of the marked price.`)],
 e:`Take a cost of ₹100. Marked price ₹${100+m}. ${d}% off that leaves ₹${100+r}. Profit ${r}%.`})});
add('p13',5,1,()=>{const [ca,pa,cb,pb]=pick([[200,40,500,75],[100,30,400,80],[250,50,600,90],[300,60,800,120]]),sw=RR(0,1),A=[ca,pa],B=[cb,pb],[u,v]=sw?[B,A]:[A,B],z=l=>l[1]/l[0]*100;return mk({fix:1,q:`Shop A buys a watch for ${rs(u[0])} and makes ${rs(u[1])} profit. Shop B buys one for ${rs(v[0])} and makes ${rs(v[1])} profit. Which has the better profit <b>percentage</b>?`,
 keep:four(['Shop A','Shop B','They are the same','It can’t be worked out'],sw,'base',['“More rupees, so a better percentage.” Compare each profit with its own cost.','“More rupees, so a better percentage.” Compare each profit with its own cost.','“Both make a profit.” Work out each one out of 100.','“The selling prices are missing.” Cost and profit are enough.']),
 e:`Shop A: ${u[1]} ÷ ${u[0]} = ${z(u)}%. Shop B: ${v[1]} ÷ ${v[0]} = ${z(v)}%. More rupees does not mean a bigger percentage.`})});
add('p14',5,2,()=>{const n=RR(5,20),S=n*RR(10,30);return mk({q:`Meera buys ${n} pens at ₹x each and sells them all for ${rs(S)} in total. Which is her <b>profit</b> in ₹?`,f:x=>S-n*x,ok:[c(`${S} − ${n}x`,x=>S-n*x)],
 tr:[t(`${n}x − ${S}`,'dir','“Cost first, then the selling price.” That gives the loss.',x=>n*x-S,1),t(`${S} − x`,'one','“Selling price minus cost.” x is the cost of only one pen.',x=>S-x,1),t(`${n}(${S} − x)`,'one',`“Profit on one, times ${n}.” But ${S} is already for all the pens.`,x=>n*(S-x)),t(`${S} + ${n}x`,'dir','“Put the money together.”',x=>S+n*x)],
 e:`Total cost = ${n}x. Profit = selling price − cost = ${S} − ${n}x.`})});
add('p15',5,2,()=>{const p=pick([10,20,25,40]),C=RR(2,12)*100,Z=C*(100-p)/100;return mk({fix:1,q:`A fan is sold for ${rs(Z)} at a ${p}% <b>loss</b>. What did it cost?`,ok:[c(rs(C))],
 tr:[t(rs(Z*(100+p)/100),'base',`“Add ${p}% back.” The ${p}% is of the cost, not of ${rs(Z)}.`,null,1),t(rs(Z*(100-p)/100),'dir',`“A loss means take ${p}% away.” The cost must be more than ${rs(Z)}.`),t(rs(Z+p),'base',`“Add ${p}.”`)],
 e:`${rs(Z)} is ${100-p}% of the cost. ${Z} ÷ ${(100-p)/100} = ${C}. Check: ${p}% of ${C} is ${C-Z}, and ${C} − ${C-Z} = ${Z}.`})});
add('p16',5,3,()=>{const [a,b,r]=pick([[10,20,32],[20,20,44],[20,25,50],[10,50,65],[50,20,80],[10,10,21]]);return mk({fix:1,q:`A factory sells a chair to a shop at ${a}% profit. The shop sells it at ${b}% profit. How much more than the factory’s cost does the customer pay?`,ok:[c(r+'% more')],
 tr:[t(a+b+'% more','pile',`“${a} + ${b}.” The second profit is on a bigger price.`,null,1),t(a*b/10+'% more','pile','“Multiply the percentages.”'),t(b+'% more','stop','“The last profit.” The factory added its own profit first.')],
 e:`Start with ₹100. The shop pays ₹${100+a}. ${b}% of that is ₹${(100+a)*b/100}, so the customer pays ₹${100+r}.`})});
add('p17',5,1,()=>{const C=RR(2,12)*100,p=pick([10,20,25,50]),pr=C*p/100,b=RR(0,2);const L=[`Cost ${rs(C)}, profit ${p}%. Find the selling price.`,b==1?`Profit = ${p}% of ${rs(C)} = ${rs(p)}`:`Profit = ${p}% of ${rs(C)} = ${rs(pr)}`,b==2?'Selling price = cost price − profit':'Selling price = cost price + profit',`Selling price = ${rs(b==1?C+p:b==2?C-pr:C+pr)}`];if(b==1&&pr==p)return T.find(q=>q.id=='p17').fn();
 return spot(L,b,b==1?`Line 2 is wrong. ${p}% of ${rs(C)} is ${rs(pr)}, not ${rs(p)}.`:b==2?'Line 3 is wrong. With a profit, the selling price is more than the cost: add the profit.':`Every line follows. ${rs(C)} + ${rs(pr)} = ${rs(C+pr)}.`,null,1)});
/* substitution */
add('b12',6,1,()=>{const a=RR(2,6),b=RR(2,9),p=RR(2,8),v=a*p-b;return mk({fix:1,q:`A number machine works like this:${ln(`x → × ${a} → − ${b} → answer`)}The answer is ${v}. What was x?`,ok:[c(M(p))],
 tr:[t(M(a*v-b),'dir',`“Put ${v} through the machine.” ${v} came out, so go backwards.`,null,1),t(M(v+b),'stop',`“Add ${b} back.” The × ${a} still has to be undone.`),t(M(v+b-a),'dir',`“Undo × ${a} by subtracting ${a}.”`),t(M(a*(v+b)),'dir',`“Add ${b}, then × ${a} again.” Undo × with ÷.`)],
 e:`Go backwards: ${v} + ${b} = ${v+b}, then ${v+b} ÷ ${a} = ${p}. Check: ${a} × ${p} − ${b} = ${v}.`})});
add('b13',6,2,()=>{const a=RR(2,6);let b;do{b=RR(1,7)}while(b==a);const y=x=>a*x+b;return mk({fix:1,q:`${ln('x = 1, 2, 3',`y = ${y(1)}, ${y(2)}, ${y(3)}`)}Which rule fits <b>all</b> the pairs?`,ok:[c(`y = ${fp([a,b])}`)],
 tr:[t(`y = ${fp([b,a])}`,'tryone','“It works for x = 1.” Try x = 2 as well.',null,1),t(`y = ${a+b}x`,'tryone','“It works for x = 1.” Try x = 2 as well.'),t(`y = x + ${a+b-1}`,'tryone','“It works for x = 1.” Try x = 2 as well.')],
 e:`y goes up by ${a} each time x goes up by 1, so it contains ${a}x. At x = 1, ${a} + ${b} = ${y(1)}. All the rules here fit x = 1, so one test is not enough.`})});
add('b14',6,1,()=>{const p=RR(2,9);let q;do{q=RR(2,9)}while(q==p);return mk({fix:1,q:`Find x − y when x = −${p} and y = −${q}`,ok:[c(M(q-p))],
 tr:[t(M(-p-q),'sgn','“Minus and a negative, so take both away.”',null,1),t(M(p-q),'sgn','“Forget the negatives and subtract.”'),t(M(p+q),'sgn','“Everything turns positive.”')],
 e:`Use brackets: (−${p}) − (−${q}) = −${p} + ${q} = ${M(q-p)}.`})});
add('b15',6,2,()=>{const a=RR(2,6),p=RR(3,7);return mk({fix:1,q:`Find x${Sq} + ${a}x when x = ${p}`,ok:[c(M(p*p+a*p))],
 tr:[t(M(2*p+a*p),'sq',`“${p} squared is ${p} × 2.”`,null,1),t(M(p*p+a+p),'add',`“${a}x is ${a} + ${p}.”`),t(M((1+a)*p*p),'like',`“1 + ${a} = ${a+1} of them.” x² and x are different.`),t(`${p*p+a*p}x`,'keep','“Keep the letter at the end.”')],
 e:`Both x’s become ${p}: ${p}${Sq} + ${a} × ${p} = ${p*p} + ${a*p} = ${p*p+a*p}.`})});
add('b16',6,3,()=>{const s=RR(5,12),a=RR(2,5),k=RR(1,9);return mk({fix:1,q:`x + y = ${s}. What is ${a}x + ${a}y + ${k}?`,ok:[c(M(a*s+k))],
 tr:[t('It can’t be found without x and y','info','“I need each letter.” Look for x + y hiding inside.',null,1),t(M(s+k),'one',`“x + y is ${s}, then add ${k}.” The ${a} was left out.`),t(M(2*a*s+k),'add',`“${a}x and ${a}y, so ${2*a} of them.”`),t(M(a*(s+k)),'one',`“Multiply everything by ${a}.” The ${k} is not multiplied.`)],
 e:`${a}x + ${a}y = ${a}(x + y) = ${a} × ${s} = ${a*s}. Then ${a*s} + ${k} = ${a*s+k}. A whole group can be replaced at once.`})});
add('b17',6,2,()=>{const [a,b]=pick([[2,3],[3,2],[3,4],[4,3],[2,5],[5,2]]),p=b+RR(0,2),q=a+RR(0,3),r=a*p+b*q,P=(x,y)=>`x = ${M(x)}, y = ${M(y)}`,bad=(x,y,tag,w,m)=>a*x+b*y==r?[]:[t(P(x,y),tag,w,null,m)];return mk({fix:1,q:`Which pairs make ${a}x + ${b}y = ${r} true?`,multi:1,nk:RR(2,3),nt:3,ok:[c(P(p,q)),c(P(p+b,q-a)),c(P(p-b,q+a))],
 tr:[...bad(q,p,'letter','“The right numbers.” They are in the wrong places.',1),...bad(p+1,q-1,'bal','“One up and one down.” x and y are not worth the same here.'),...bad(p+1,q,'slip','Put both numbers in and add.'),...bad(p,q+2,'slip','Put both numbers in and add.')],
 e:`Put both numbers in each time. ${a} × ${p} + ${b} × ${q} = ${r}. If x goes up by ${b}, y must go down by ${a} to keep the balance. One equation can have many pairs.`})});

/* ---------- 8. mix and match: two or more ideas in one question ---------- */
add('x1',7,2,()=>{const k=RR(2,7);return mk({q:`A square garden has sides of x + ${k} metres. A square pond with sides of x metres is dug inside it. What area is left?`,f:x=>2*k*x+k*k,ok:[c(`${2*k}x + ${k*k}`,x=>2*k*x+k*k)],
 tr:[t(M(k*k),'mid',`“(x + ${k})² − x² leaves ${k}².” The middle terms are missing.`,()=>k*k,1),t(`${k}x + ${k*k}`,'mid','“One middle term.” There are two strips.',x=>k*x+k*k),t(M(4*k),'stop','“Subtract the sides all round.” That compares the edges, not the areas.',()=>4*k),t(`2x${Sq} + ${2*k}x + ${k*k}`,'dir','“Put the areas together.” The pond is taken away.',x=>2*x*x+2*k*x+k*k)],
 e:`(x + ${k})${Sq} − x${Sq} = x${Sq} + ${2*k}x + ${k*k} − x${Sq} = ${2*k}x + ${k*k}. Picture two strips of ${k} by x and a corner of ${k} by ${k}.`})});
add('x2',7,3,()=>{const [m,n,z]=pick([[4,3,2],[5,3,1],[3,2,1],[5,4,3],[7,4,1]]),k=pick([2,3,4,5,6]),x0=z*k;return mk({q:`Ria is x years old and her mother is ${m} times as old. In ${k} years her mother will be ${n} times as old as Ria. Which equation is right?`,x0,ok:[c(`${m}x + ${k} = ${n}(x + ${k})`,x=>m*x+k-n*(x+k))],
 tr:[t(`${m}x = ${n}(x + ${k})`,'part','“Ria gets older.” Her mother does too.',x=>m*x-n*(x+k),1),t(`${m}x + ${k} = ${n}x + ${k}`,'one',`“${n} times Ria, then add ${k}.” ${n} multiplies her whole new age.`,x=>m*x-n*x,1),t(`${m}(x + ${k}) = ${n}x + ${k}`,'read',`“${m} times the new age.” The ${m} is about today.`,x=>m*(x+k)-n*x-k),t(`${m}x + ${k} = ${n}(x − ${k})`,'sgn','“Go back in time.” The question looks forward.',x=>m*x+k-n*(x-k))],
 e:`In ${k} years: her mother is ${m}x + ${k} and Ria is x + ${k}. So ${m}x + ${k} = ${n}(x + ${k}), which gives x = ${x0}.`})});
add('x3',7,2,()=>{const a=RR(2,5),k=RR(2,9);return mk({q:`Think of a number. Multiply it by ${a}. Add ${a*k}. Divide by ${a}. Subtract the number you first thought of. What do you get?`,f:()=>k,ok:[c(`Always ${k}`,()=>k)],
 tr:[t('It depends on the number','info','“I don’t know the number.” Call it x and follow the steps.',null,1),t(`Always ${a*k}`,'cut',`“The ${a}s cancel and ${a*k} stays.” The ${a*k} is divided too.`,()=>a*k),t('Always 0','slip','“Everything is undone.”',()=>0),t(`Always ${a+k}`,'add','“Add what is left.”',()=>a+k)],
 e:`Call it x: ${a}x → ${a}x + ${a*k} → x + ${k} → ${k}. The number disappears, so the trick always works.`})});
add('x4',7,2,()=>{const a=RR(5,9)*10,b=RR(2,4)*10,N=RR(3,9)*10;return mk({q:`${N} people see a show. x of them are adults, who pay ${rs(a)}. The rest are children, who pay ${rs(b)}. How much money is collected, in ₹?`,f:x=>a*x+b*(N-x),ok:[c(`${a}x + ${b}(${N} − x)`,x=>a*x+b*(N-x))],
 tr:[t(`${a}x + ${b*N} − x`,'one',`“${b} times ${N}, then take away x.” ${b} multiplies the whole bracket.`,x=>a*x+b*N-x,1),t(`${a}x + ${b*N}`,'read','“Everyone else pays.” That charges the adults twice.',x=>a*x+b*N),t(`${a+b}x`,'like','“Add the prices.” There are not x of each.',x=>(a+b)*x),t(`${a}(${N} − x) + ${b}x`,'letter','“One price for each group.” The prices are swapped.',x=>a*(N-x)+b*x)],
 e:`There are x adults and ${N} − x children. ${a}x + ${b}(${N} − x) = ${a-b}x + ${b*N}.`})});
add('x5',7,1,()=>{const m=RR(8,40);return mk({fix:1,q:`Three whole numbers in a row add up to ${3*m}. What is the <b>largest</b>?`,ok:[c(M(m+1))],
 tr:[t(M(m),'stop',`“${3*m} ÷ 3.” That is the middle number.`,null,1),t(M(m-1),'stop','“I solved for the first number.” Read which one is asked for.'),t(M(m+2),'slip',`“${m}, ${m+1}, ${m+2}.” Add these up to check.`),t(M(3*m-3),'dir','“Take away 1 and 2.” Still divide by 3.')],
 e:`x + (x + 1) + (x + 2) = 3x + 3 = ${3*m}, so x = ${m-1}. The numbers are ${m-1}, ${m} and ${m+1}.`})});
add('x6',7,2,()=>{const [sh,s]=pick([['squares',4],['triangles',3],['hexagons',6],['pentagons',5]]),g=s-1;return mk({q:`Matchsticks make a row of ${sh} that share sides.${ln(`1 → ${s} sticks`,`2 → ${s+g} sticks`,`3 → ${s+2*g} sticks`)}How many sticks for x of them?`,f:x=>g*x+1,ok:[c(`${g}x + 1`,x=>g*x+1)],
 tr:[t(`${s}x`,'tryone',`“Each one needs ${s}.” Neighbours share a stick. Try x = 2.`,x=>s*x,1),t(`x + ${g}`,'tryone',`“It goes up by ${g}.” Try x = 2.`,x=>x+g,1),t(`${g}x + ${s}`,'slip',`“Start at ${s} and add ${g} each time.” Then x = 1 gives too many.`,x=>g*x+s)],
 e:`The first one needs ${s} sticks and each new one adds ${g}: ${s} + ${g}(x − 1) = ${g}x + 1. Check: x = 2 gives ${2*g+1}.`})});
add('x7',7,2,()=>{const n=RR(3,9),k=RR(2,9),p=pick([5,10,15]);return mk({q:`One box costs ₹(x + ${k}). A shop buys ${n} boxes and wants ${rs(p)} profit on <b>each</b>. What is the total selling price in ₹?`,f:x=>n*(x+k+p),ok:[c(`${n}(x + ${k+p})`,x=>n*(x+k+p)),c(`${n}x + ${n*(k+p)}`,x=>n*x+n*(k+p))],
 tr:[t(`${n}(x + ${k}) + ${p}`,'one','“Total cost plus the profit.” That adds the profit for only one box.',x=>n*(x+k)+p,1),t(`${n*p}`,'stop','“Profit on all of them.” The selling price includes the cost.',()=>n*p,1),t(`${n}x + ${k+p}`,'one',`“${n} times x, and the rest stays.”`,x=>n*x+k+p),t(`${n}(x + ${k})`,'stop','“Total cost.” The profit is missing.',x=>n*(x+k))],
 e:`One box sells for x + ${k} + ${p} = x + ${k+p}. For ${n} boxes: ${n}(x + ${k+p}) = ${n}x + ${n*(k+p)}.`})});
add('x8',7,2,()=>{const a=RR(2,6),k=RR(2,7),odd=pick([[`−${a}(x − ${k})`,'It is the opposite of the others.'],[`${a}x + ${a*k}`,'The last sign is wrong.'],[`${a}x − ${k}`,`Only the first term was multiplied by ${a}.`]]);return mk({q:'Three of these are equal for every x. Which is the <b>odd one out</b>?',ok:[c(odd[0])],
 tr:[t(`${a}(x − ${k})`,'sgn','This matches two of the others. Expand them all.'),t(`${a}x − ${a*k}`,'sgn','This matches two of the others. Factorise it.'),t(`−${a}(${k} − x)`,'sgn','It looks different, but the minus swaps the order. It matches two of the others.')],
 e:`${a}(x − ${k}) = ${a}x − ${a*k} = −${a}(${k} − x). The odd one is ${odd[0]}. ${odd[1]}`})});
add('x9',7,3,()=>{const a=RR(2,5),p=RR(3,8),k=RR(1,p-1),y=RR(2,9),s=RR(6,15),v=RR(0,3),
 [c1,c2,e]=[[`${a}(x − ${k}) = ${a*(p-k)}`,`x${Sq} = ${p*p}`,`Clue 1 gives x = ${p}. Clue 2 allows ${p} and −${p}.`],[`x${Sq} = ${p*p}`,`${a}(x − ${k}) = ${a*(p-k)}`,`Clue 2 gives x = ${p}. Clue 1 allows ${p} and −${p}.`],[`${a}x + y = ${a*p+y}`,`y = ${y}`,`Clue 1 has two unknowns and clue 2 says nothing about x. Together, ${a}x = ${a*p}, so x = ${p}.`],[`x + y = ${s}`,`${a}x + ${a}y = ${a*s}`,`Clue 2 is clue 1 multiplied by ${a}, so it tells you nothing new. Many pairs fit.`]][v];
 return mk({fix:1,q:`You want to find x for certain.${ln('Clue 1: '+c1,'Clue 2: '+c2)}What do you need?`,keep:four(['Clue 1 alone is enough','Clue 2 alone is enough','Both clues together','Even both clues are not enough'],v,'info',['“Clue 1 is an equation, so it gives x.” Count how many values fit.','“Clue 2 is an equation, so it gives x.” Count how many values fit.','“More clues are always needed.” Check each clue alone first, and check that they say different things.','“There is too little information.” Try to solve it.']),e})});
add('x10',7,1,()=>{const a=RR(3,9);return mk({fix:1,q:`Every side of a square becomes ${a} times as long. What happens to its <b>area</b>?`,ok:[c(`It becomes ${a*a} times as big`)],
 tr:[t(`It becomes ${a} times as big`,'sq','“The sides did, so the area does too.” Both directions grow.',null,1),t(`It becomes ${2*a} times as big`,'sq',`“Two directions, so 2 × ${a}.” The growths multiply.`),t(`It becomes ${4*a} times as big`,'add','“There are 4 sides.” Area is only side × side.')],
 e:`(${a}x)${Sq} = ${a*a}x${Sq}. The ${a} is inside the square, so it is squared too.`})});
add('x11',7,2,()=>{const a=pick([1,2,4,5]),b=3*RR(4,6)-a;return mk({q:`What is the average (mean) of x, x + ${a} and x + ${b}?`,f:x=>x+(a+b)/3,ok:[c(`x + ${(a+b)/3}`,x=>x+(a+b)/3)],
 tr:[t(`x + ${a+b}`,'cut',`“3x ÷ 3 = x, and ${a+b} stays.” The ${a+b} is divided too.`,x=>x+a+b,1),t(`3x + ${a+b}`,'stop','“Add them up.” Still divide by 3.',x=>3*x+a+b),t(`3x + ${(a+b)/3}`,'half','“Divide only the numbers.”',x=>3*x+(a+b)/3),t(`${(a+b)/3+1}x`,'like','“Join them at the end.”',x=>((a+b)/3+1)*x)],
 e:`The total is 3x + ${a+b}. Dividing both terms by 3 gives x + ${(a+b)/3}.`})});
add('x12',7,2,()=>{const b=RR(1,6),d=RR(2,6),a=b+d;return mk({fix:1,q:`x + ${a} = y + ${b}<br>Without knowing x or y, which one is bigger?`,ok:[c(`y, by ${d}`)],
 tr:[t(`x, by ${d}`,'dir',`“x has the bigger number next to it.” It needs more help to catch up.`,null,1),t('They are equal','bal','“There is an equals sign.” The two totals are equal, not x and y.'),t('It can’t be known','info','“I need the values.” Try x = 1 and work out y.'),t(`y, by ${a+b}`,'dir','“Add the numbers.”')],
 e:`Subtract ${b} from both sides: x + ${d} = y. So y is always ${d} more than x.`})});
add('x13',7,1,()=>{const m=RR(1,3),n=m+RR(2,3),x0=RR(3,9),k=RR(2,9),r=(n-m)*x0+k,bg=j=>j==1?'1 bag':j+' bags';return mk({fix:1,q:`A scale balances. On the left: ${bg(n)} and ${k} loose marbles. On the right: ${bg(m)} and ${r} loose marbles. Every bag holds the same number and the empty bags weigh nothing. How many marbles are in <b>one</b> bag?`,ok:[c(M(x0))],
 tr:[t(M(r-k),'stop',`“Take away the loose ones.” That is what ${n-m} bags hold together.`,null,1),t(M(r-k-(n-m)),'dir','“Take the bags away from the marbles.” Share them between the bags instead.'),t(M(r+k),'dir','“Put the loose ones together.”'),t(M(x0+k),'part',`“Don’t forget the ${k}.” They were already taken off both sides.`)],
 e:`Take ${bg(m)} and ${k} marbles off both sides: ${n-m} bags = ${r-k} marbles. One bag holds ${r-k} ÷ ${n-m} = ${x0}.`})});
add('x14',7,2,()=>{const p=RR(2,9);return mk({fix:1,q:`x = −${p}. Which statements are true?`,multi:1,nk:RR(2,3),nt:3,ok:[c('−x is bigger than x'),c('2x is smaller than x'),c(`x${Sq} is positive`),c(`x + ${p} = 0`)],
 tr:[t('−x is negative','sgn',`“It has a minus.” −(−${p}) is ${p}.`,null,1),t('x − 1 is bigger than x','dir','“A bigger-looking number.” Taking 1 away always makes it smaller.'),t(`x${Sq} is smaller than x`,'sq','“Negative numbers go the other way.” The square is positive.'),t('3x is bigger than 2x','tryone','“3 is more than 2.” With a negative number it is further below zero.')],
 e:`Put −${p} in each time, with a bracket. Picture a number line: further left is smaller.`})});
add('x15',7,1,()=>{const k=RR(4,20);return mk({q:`A class has x boys and ${k} girls. What fraction of the class are boys?`,f:x=>x/(x+k),ok:[c(fr('x',`x + ${k}`),x=>x/(x+k))],
 tr:[t(fr('x',k),'read','“Boys over girls.” That compares the two groups. The bottom must be the whole class.',x=>x/k,1),t(fr(1,k),'cut','“x cancels with x.” The x at the bottom is only added.',()=>1/k,1),t(fr(1,1+k),'cut','“x over x is 1, both above and below.”',()=>1/(1+k)),t(fr(`x + ${k}`,'x'),'read','“The class over the boys.” That is upside down.',x=>(x+k)/x)],
 e:`The whole class is x + ${k}. The fraction ${fr('x',`x + ${k}`)} can’t be simplified, because x is only a part of the sum below.`})},{ch:1});
add('x16',7,2,()=>{const x0=RR(3,8),a=RR(2,5),k=RR(1,2),b=RR(2,9),d=RR(2,4);return mk({q:`Which of these equations have the solution <b>x = ${x0}</b>?`,multi:1,nk:RR(2,3),nt:3,x0,ok:[c(`${a}x + ${b} = ${a*x0+b}`,x=>a*x+b-a*x0-b),c(`${a}(x − ${k}) = ${a*(x0-k)}`,x=>a*(x-k)-a*(x0-k)),c(`${x0+b} − x = ${b}`,x=>x0+b-x-b),c(`${fr(d*x0,'x')} = ${d}`,x=>d*x0/x-d)],
 tr:[t(`x + ${b} = ${x0}`,'dir',`“${x0} is the answer in it.” Put ${x0} in place of x.`,x=>x+b-x0,1),t(`${a}(x + ${k}) = ${a*x0+k}`,'one',`It would be right if ${a} multiplied only the x.`,x=>a*(x+k)-a*x0-k),t(`${b} − x = ${x0-b}`,'sgn',`“Swap the order.” ${b} − ${x0} is the opposite of ${x0} − ${b}.`,x=>b-x-x0+b),t(`${fr('x',d)} = ${d*x0}`,'dir','“Undo × with ×.”',x=>x/d-d*x0)],
 e:`You don’t have to solve them. Put ${x0} in place of x and see whether both sides are equal.`})});
add('x17',7,3,()=>{const k=RR(2,6),x=RR(2,6),b=RR(0,2),S=(x+k)**2-x*x;const L=[`(x + ${k})${Sq} − x${Sq} = ${S}`];
 if(b==1)L.push(`x${Sq} + ${k*k} − x${Sq} = ${S}`,`${k*k} = ${S}`);else L.push(`x${Sq} + ${2*k}x + ${k*k} − x${Sq} = ${S}`,`${2*k}x + ${k*k} = ${S}`,b==2?`${2*k}x = ${S+k*k}`:`${2*k}x = ${S-k*k}`,b==2?`x = ${fr(S+k*k,2*k)}`:`x = ${x}`);
 return spot(L,b==2?3:b,b==1?`Line 2 is wrong. (x + ${k})${Sq} also has the middle term ${2*k}x.`:b==2?`Line 4 is wrong. Undo + ${k*k} by subtracting it: ${2*k}x = ${S-k*k}.`:`Every line follows. Check: ${x+k}${Sq} − ${x}${Sq} = ${S}.`)});
add('x18',7,2,()=>{const a=RR(2,5),b=RR(6,9),k=RR(2,9);return mk({q:`Which story matches ${a}(x + ${k}) = ${a*(b+k)}?`,ok:[c(`${a} friends each pay ₹x for a ticket and ₹${k} for a snack. They pay ₹${a*(b+k)} in total.`)],
 tr:[t(`${a} friends each pay ₹x for a ticket and share one snack that costs ₹${k}. They pay ₹${a*(b+k)} in total.`,'one',`“${a} tickets and a snack.” That is ${a}x + ${k}.`,null,1),t(`A ticket costs ₹x and a snack costs ₹${k}. One friend pays ₹${a*(b+k)} for both.`,'read',`“x plus ${k}.” The ${a} is missing.`),t(`${a} friends each pay ₹x and get ₹${k} back. They pay ₹${a*(b+k)} in total.`,'sgn',`“There is a ${k} for each.” Getting money back is x − ${k}.`)],
 e:`The bracket is what one friend pays: x + ${k}. The ${a} outside multiplies the ticket and the snack.`})});
/* ---------- third set ---------- */
const nv=(v,tag,w,must)=>t(M(v),tag,w,()=>v,must),num=o=>mk({fix:1,...o,f:()=>o.A,ok:[c(M(o.A),()=>o.A)]});
const cop=(a,b,lo=2)=>{let p,q;do{p=RR(lo,b);q=RR(lo,b)}while(p>=q||gcd(p,q)>1||p<a);return[p,q]};
const asn3=(st,k,ws,e,fix)=>mk({fix,q:'Is this <b>always</b>, <b>sometimes</b> or <b>never</b> true?'+ln(st),keep:four(['Always true','Sometimes true','Never true'],k,'tryone',ws),e});
add('c19',0,2,()=>{const a=RR(2,9),k=RR(2,9);return mk({q:`Simplify ${fr('x',a)} × ${fr(`${a}(x + ${k})`,'x')}`,f:x=>x+k,ok:[c(`x + ${k}`,x=>x+k)],
 tr:[t(M(k),'cut','“All the x’s go.” Only one x is on the bottom, so only one goes.',()=>k,1),t(fr(`x + ${k}`,a),'blind',`“Only the x cancels.” The ${a} is on the top and the bottom too.`,x=>(x+k)/a),t(`x(x + ${k})`,'blind',`“Only the ${a} cancels.”`,x=>x*(x+k)),t(`${a}x + ${k}`,'one','“Open the bracket and cross out.”',x=>a*x+k)],
 e:`Multiply the tops and the bottoms: ${fr(`${a}x(x + ${k})`,a+'x')}. Now ${a} and x are factors of both, so x + ${k} is left.`})},{ch:1});
add('c20',0,2,()=>{const [a,b]=cop(2,9),s=RR(0,1),p=s?a:b,q=s?b:a;return mk({q:`Simplify ${fr('x',p)} ÷ ${fr('x',q)}`,f:()=>q/p,ok:[c(fr(q,p),()=>q/p)],
 tr:[t(fr(p,q),'cross','“Flip the first one.” The second fraction is the one to flip.',()=>p/q,1),t(fr('x'+Sq,p*q),'dir','“Multiply straight across.” That is × and not ÷.',x=>x*x/p/q,1),t(fr(1,p*q),'cut','“The x’s cancel, and the bottoms multiply.”',()=>1/p/q),t('0','slip','“They cancel, so nothing is left.” Something divided by itself is 1.',()=>0)],
 e:`Dividing by ${fr('x',q)} is multiplying by ${fr(q,'x')}. The x cancels and ${fr(q,p)} is left.`})});
add('c21',0,3,()=>{const k=RR(2,9),m=RR(2,4);return mk({q:`A student crosses out the x’s:${ln(`${fr(`x + ${m*k}`,`x + ${k}`)} = ${fr(m*k,k)} = ${m}`)}For which values of x is the answer right <b>by luck</b>?`,ok:[c('Only x = 0')],
 tr:[t('Every value of x','cut','“Cancelling is always allowed.” Try x = 1.',null,1),t('No value of x','tryone','“The method is wrong, so the answer is always wrong.” Try x = 0.',null,1),t('Only x = 1','slip','“1 is a special number.” Put it in and see.'),t('Only positive values','tryone','“It works when nothing is negative.” Try x = 1.')],
 e:`If x is 0, there was nothing to cross out, so ${m} is right. For any other x it is wrong: x = 1 gives ${fr(m*k+1,k+1)}.`})});
add('c22',0,2,()=>{const [a,b]=cop(2,7);return mk({q:`Add ${fr('x',a)} + ${fr('x',b)}`,f:x=>x/a+x/b,ok:[c(fr(`${a+b}x`,a*b),x=>x/a+x/b)],
 tr:[t(fr('2x',a+b),'add','“Tops together, bottoms together.” Try it with a half and a third.',x=>2*x/(a+b),1),t(fr('2x',a*b),'one','“Common bottom, and add the tops.” The tops must grow too.',x=>2*x/a/b,1),t(fr('x',a+b),'add','“Add the bottoms and keep the x.”',x=>x/(a+b)),t(fr('x'+Sq,a*b),'like','“x and x make x squared.” Only when they are multiplied.',x=>x*x/a/b)],
 e:`Make both bottoms ${a*b}: ${fr(b+'x',a*b)} + ${fr(a+'x',a*b)} = ${fr(`${a+b}x`,a*b)}.`})},{ch:1});
add('c23',0,2,()=>{const k=RR(2,6),a=RR(2,7),b=RR(2,7);return mk({q:`Which of these are equal to ${fr(1,k)} for every x that is allowed?`,multi:1,nk:RR(2,3),nt:3,f:()=>1/k,ok:[c(fr('x',k+'x'),x=>1/k),c(fr(`x + ${a}`,`${k}x + ${k*a}`),x=>(x+a)/(k*x+k*a)),c(fr(`x − ${b}`,`${k}(x − ${b})`),x=>1/k)],
 tr:[t(fr('x',`x + ${k}`),'cut',`“The x’s cancel.” The x below is only added.`,x=>x/(x+k),1),t(fr(`x + ${a}`,`${k}x + ${a}`),'cut',`“The ${a}s cancel.” They are only added.`,x=>(x+a)/(k*x+a),1),t(fr(k+'x','x'),'cross',`“x cancels.” It does, but this leaves ${k}.`,()=>k),t(fr('x + 1',`x + ${k}`),'cut','“Cross out the x’s.”',x=>(x+1)/(x+k))],
 e:`The bottom must be exactly ${k} times the whole top. Factorise the bottom to see it.`})},{ch:1});
add('c24',0,1,()=>{const a=RR(2,5),b=RR(2,6),q=RR(2,3),p=q*RR(2,3)+(RR(0,1)),P=n=>n==1?'x':`x<sup>${n}</sup>`;return mk({q:`Simplify ${fr(a*b+P(p),a+P(q))}`,f:x=>b*x**(p-q),ok:[c(b+P(p-q),x=>b*x**(p-q))],
 tr:[t(`${a*b-a}${P(p-q)}`,'dir','“Subtract everything.” The powers are subtracted, but the numbers are divided.',x=>(a*b-a)*x**(p-q),1),t(b+P(p+q),'dir','“Add the powers.” That is for multiplying.',x=>b*x**(p+q),1),t(M(b),'cut','“All the x’s cancel.” Count them.',()=>b),t(b+P(p*q),'dir','“Multiply the powers.”',x=>b*x**(p*q))],
 e:`${a*b} ÷ ${a} = ${b}. There are ${p} x’s on top and ${q} below, so ${p-q} ${p-q==1?'is':'are'} left on top.`})});

add('m17',1,3,()=>{const a=RR(2,6),k=RR(2,6),v=RR(0,2),d=a+RR(1,3),R=v==0?`${a}x + ${a*k}`:v==1?`${a}x + ${a*k+RR(1,5)}`:`${d}x + ${a*k}`;return mk({q:`How many solutions does this equation have?${ln(`${a}(x + ${k}) = ${R}`)}`,keep:four(['Every number is a solution','There is no solution','Exactly one','Exactly two'],v,'info',['“The two sides look alike.” Open the bracket and compare them.','“The x’s disappear, so there is nothing.” Open the bracket and see what is left.','“An equation always has one answer.” Open the bracket and check.','“Two sides, so two answers.” There is no square here.']),
 e:`The left side is ${a}x + ${a*k}. `+(v==0?'Both sides are the same, so every x works.':v==1?`Take away ${a}x and two different numbers are left. That is never true.`:`Take away ${a}x and ${a*k}: only x = 0 is left. Zero is a perfectly good solution.`)})});
add('m18',1,2,()=>{const [a,b,d]=pick([['a','b','c'],['p','q','r'],['k','t','h']]);return mk({fix:1,q:`${a}x + ${b} = ${d}. Make x the subject.`,ok:[c('x = '+fr(`${d} − ${b}`,a))],
 tr:[t(`x = ${d} − ${fr(b,a)}`,'part',`“Divide by ${a}.” The whole of the other side is divided, not just ${b}.`,null,1),t('x = '+fr(`${d} + ${b}`,a),'dir',`“Move ${b} across.” It is added, so subtract it.`,null,1),t(`x = ${d} − ${b} − ${a}`,'dir',`“Take ${a} away as well.” ${a} multiplies x, so divide.`),t('x = '+fr(d,`${a} + ${b}`),'like',`“Join ${a} and ${b}.” Only ${a} multiplies x.`)],
 e:`Letters behave like numbers. Subtract ${b}: ${a}x = ${d} − ${b}. Then divide the whole side by ${a}.`})});
add('m19',1,3,()=>{const [a,b]=cop(2,5),k=RR(1,4),A=a*b*k,Q=(a+b)*k;return num({A,q:`${fr('x',a)} + ${fr('x',b)} = ${Q}<br>What is x?`,
 tr:[nv(Q*(a+b),'add',`“Add the bottoms: x over ${a+b}.” Bottoms are never added.`,1),nv(Q*a*b,'one',`“Multiply by ${a*b}.” The left side becomes ${a+b}x, not x.`,1),nv(Q,'stop',`“The bottoms go away.”`),nv(a*b,'stop','“That is the common bottom.”')],
 e:`Multiply every term by ${a*b}: ${b}x + ${a}x = ${Q*a*b}. So ${a+b}x = ${Q*a*b} and x = ${A}.`})});
add('m20',1,2,()=>{const a=RR(2,5),k=RR(2,6);return mk({q:`Which of these values make −${a}x <b>bigger than</b> ${a*k}?`,multi:1,nk:RR(2,3),nt:3,ok:[c('x = −'+(k+1)),c('x = −'+(k+3)),c('x = −'+k*10)],
 tr:[t('x = −'+k,'stop',`That gives exactly ${a*k}, not more.`,null,1),t('x = '+(k+1),'sgn',`“A bigger number gives more.” −${a} × ${k+1} is negative.`,null,1),t('x = 0','zero','That gives 0.'),t('x = −'+(k-1),'dir','“It is bigger than the others.” Put it in with a bracket.')],
 e:`At x = −${k} the value is exactly ${a*k}. Going further below zero makes −${a}x bigger, because two minuses multiply to a plus.`})});
add('m21',1,3,()=>{const a=RR(2,9);let b;do{b=RR(2,9)}while(a==b);const s=(u,v)=>`x = ${M(u)} or x = ${M(v)}`;return mk({q:`Solve (x − ${a})${Sq} = ${b*b}`,ok:[c(s(a+b,a-b))],
 tr:[t(`x = ${a+b} only`,'zero',`“The square root is ${b}.” It can also be −${b}.`,null,1),t(s(a+b,-a-b),'sgn',`“Put a minus on the answer.” The ± goes on the ${b}, before you add ${a}.`,null,1),t(s(b,-b),'stop',`“Take the root.” That is x − ${a}, not x.`),t(`x = ${b*b+a} only`,'sq',`“Add ${a}.” The square has to be undone first.`)],
 e:`x − ${a} is ${b} or −${b}. Add ${a} to each: ${a+b} or ${M(a-b)}.`})});
add('m22',1,2,()=>{const b=RR(2,3),g=RR(2,4),a=b+g,d=RR(2,5),x=RR(2,6),R=g*x+b*d,v=RR(0,2),bad=R+b*d,L=[`${a}x − ${b}(x − ${d}) = ${R}`,`${a}x − ${b}x ${v==1?'−':'+'} ${b*d} = ${R}`,`${g}x = ${v?bad:R-b*d}`,`x = ${v?(bad%g?fr(bad,g):bad/g):x}`];
 return spot(L,v,v==1?`Line 2 is wrong. −${b} × −${d} is + ${b*d}.`:v==2?`Line 3 is wrong. Undo + ${b*d} by subtracting it: ${g}x = ${R-b*d}.`:`Every line follows. Check by putting ${x} into line 1.`)});

add('f18',2,2,()=>{const [p,q]=cop(2,9),s=RR(0,1),u=s?q:p,w=s?p:q;return mk({q:`Factorise ${fp([1,u-w,-u*w])}`,f:x=>(x+u)*(x-w),ok:[c(`(x + ${u})(x − ${w})`,x=>(x+u)*(x-w))],
 tr:[t(`(x − ${u})(x + ${w})`,'sgn','“One plus and one minus.” Right idea, wrong way round. Check the middle term.',x=>(x-u)*(x+w),1),t(`(x − ${u})(x − ${w})`,'sgn',`“There is a minus.” Two minuses multiply to + ${u*w}.`,x=>(x-u)*(x-w),1),t(`(x + ${u})(x + ${w})`,'sgn','“Forget the signs.”',x=>(x+u)*(x+w)),t(`(x − ${u*w})(x + 1)`,'mid','“The last number is right.” Check the middle term too.',x=>(x-u*w)*(x+1))],
 e:`The two numbers multiply to −${u*w} and add to ${M(u-w)}: they are ${u} and −${w}.`})});
add('f19',2,1,()=>{const g=RR(2,6),[p,q]=cop(2,5);return mk({fix:1,q:`What is the <b>biggest</b> factor that ${g*p}x${Sq}y and ${g*q}xy${Sq} share?`,ok:[c(`${g}xy`)],
 tr:[t(M(g),'unfin','“The numbers share it.” The letters share something as well.',null,1),t(`${g}x${Sq}y${Sq}`,'over','“Take the biggest powers.” Does it divide both?',null,1),t(`${g*p*q}xy`,'over','“Both numbers go into it.” It has to go into both numbers.'),t('xy','unfin','“The letters are shared.” Look at the numbers too.')],
 e:`Take only what both have: the number ${g}, one x and one y. That is ${g}xy.`})});
add('f20',2,2,()=>{const a=RR(2,7),k=RR(2,7),f=x=>-a*x-a*k;return mk({q:`Which of these are equal to −${a}x − ${a*k}?`,multi:1,nk:RR(2,3),nt:3,f,ok:[c(`−${a}(x + ${k})`,f),c(`${a}(−x − ${k})`,f),c(`−(${a}x + ${a*k})`,f)],
 tr:[t(`−${a}(x − ${k})`,'sgn','“Keep the minus in the bracket.” Two minuses would make a plus.',x=>-a*(x-k),1),t(`${a}(${k} − x)`,'sgn',`“One minus is enough.” This gives + ${a*k}.`,x=>a*(k-x),1),t(`−(${a}x − ${a*k})`,'sgn','“Take the minus out of the first term.”',x=>-(a*x-a*k)),t(`−${a}(x + ${a*k})`,'half','“Take the number out of the x term.” Divide both terms.',x=>-a*(x+a*k))],
 e:'When a minus is taken out, both signs in the bracket change. Expand each option to check.'})},{ch:1});
add('f21',2,2,()=>{const [p,q]=cop(2,9),s=RR(0,1),u=s?q:p,w=s?p:q;return mk({q:`x + ${u} is a factor of x${Sq} + ${Bx}x + ${u*w}<br>Which number is hidden in the box?`,ok:[c(M(u+w))],
 tr:[t(M(w),'stop','“That is the other number.” It is in the other bracket, not in the box.',null,1),t(M(u*w),'mid','“Multiply them.” That makes the last number.'),t(M(u),'stop','“It is in the factor.” The other bracket adds something too.'),t(M(u*w-u),'dir','“Take one from the other.”')],
 e:`The other factor is x + ${w}, because ${u} × ${w} = ${u*w}. The middle number is ${u} + ${w} = ${u+w}.`})});
add('f22',2,2,()=>{const k=RR(2,9);return mk({q:`The <b>perimeter</b> of a square is 4x + ${4*k}. What is its <b>area</b>?`,f:x=>(x+k)**2,ok:[c(`(x + ${k})${Sq}`,x=>(x+k)**2)],
 tr:[t(`x${Sq} + ${k*k}`,'mid','“Square each part.” The middle terms are lost.',x=>x*x+k*k,1),t(`(4x + ${4*k})${Sq}`,'stop','“Square it.” That is the whole perimeter, not one side.',x=>(4*x+4*k)**2,1),t(`x + ${k}`,'stop','“Divide by 4.” That is one side.',x=>x+k),t(`(x + ${4*k})${Sq}`,'half','“Divide by 4.” Both terms must be divided.',x=>(x+4*k)**2)],
 e:`4x + ${4*k} = 4(x + ${k}), so one side is x + ${k}. The area is that side squared.`})});
add('f23',2,3,()=>{const b=RR(2,5),a=b+RR(2,5),k=RR(2,9);return mk({q:`Factorise ${a}(x − ${k}) + ${b}(${k} − x)`,f:x=>(a-b)*(x-k),ok:[c(`${a-b}(x − ${k})`,x=>(a-b)*(x-k))],
 tr:[t(`${a+b}(x − ${k})`,'sgn','“The brackets are the same.” They are opposites.',x=>(a+b)*(x-k),1),t(`${a-b}(${k} − x)`,'sgn','“Subtract the numbers.” Which bracket did you change?',x=>(a-b)*(k-x)),t(`${a+b}(x − ${k})(${k} − x)`,'add','“Add outside and keep both brackets.”',x=>(a+b)*(x-k)*(k-x))],
 none:none(NF,0,'“The brackets are different.” Swapping the order only changes the sign.'),e:`${k} − x = −(x − ${k}). So this is ${a}(x − ${k}) − ${b}(x − ${k}) = ${a-b}(x − ${k}).`})});

add('s16',3,1,()=>{const k=RR(3,9);return mk({fix:1,q:`Which of these are equal to −${k*k}?`,multi:1,nk:RR(2,3),nt:3,ok:[c(`−${k}${Sq}`),c(`−(−${k})${Sq}`),c(`${k} × (−${k})`)],
 tr:[t(`(−${k})${Sq}`,'sq','“There is a minus.” It is inside the bracket, so it is squared too.',null,1),t(`−(−${k}${Sq})`,'sgn','“Lots of minuses.” Two of them make a plus.',null,1),t(`(−${k}) × (−${k})`,'sgn','“Both are negative.” Minus times minus is plus.')],
 e:`Without a bracket, only the ${k} is squared and the minus stays. (−${k})${Sq} is + ${k*k}.`})});
add('s17',3,1,()=>{const a=RR(3,12);let b;do{b=RR(2,14)}while(a==b);return num({A:a+b,q:`At night it is −${a}°C. By noon it is ${b}°C. By how many degrees did it <b>rise</b>?`,
 tr:[nv(b-a,'sgn',`“${b} − ${a}.” Subtract −${a}, not ${a}.`,1),nv(-a-b,'dir','“Night minus noon.” A rise is positive.'),nv(b,'part','“It goes up to '+b+'.” It started below zero.'),nv(a,'part','“It goes up to zero.” It kept rising after that.')],
 e:`From −${a} up to 0 is ${a}, and from 0 up to ${b} is ${b}. In short: ${b} − (−${a}) = ${a+b}.`})});
add('s18',3,3,()=>{const a=RR(2,4),b=RR(2,3),k=RR(2,5),d=a*b+RR(2,4),e=RR(2,5),F=(p,q)=>x=>p*x+q;const u=d-a*b,v=a*k-d*e;return mk({q:`Simplify −${a}(${b}x − ${k}) + ${d}(x − ${e})`,f:F(u,v),ok:[c(fp([u,v]),F(u,v))],
 tr:[t(fp([u,-a*k-d*e]),'sgn',`“−${a} times ${k} is −${a*k}.” The ${k} already has a minus.`,F(u,-a*k-d*e),1),t(fp([u,-k-e]),'one','“Multiply the first terms.” The second terms are multiplied too.',F(u,-k-e),1),t(fp([a*b+d,v]),'sgn','“Forget the minus at the front.”',F(a*b+d,v)),t(fp([u,a*k+d*e]),'sgn','“Two minuses, so everything is plus.”',F(u,a*k+d*e))],
 e:`−${a*b}x + ${a*k} + ${d}x − ${d*e} = ${fp([u,v])}.`})},{ch:1});
add('s19',3,1,()=>{const a=RR(2,9),k=RR(2,9);return mk({q:`What must be <b>added</b> to ${a}x − ${k} to get 0?`,f:x=>k-a*x,ok:[c(`${k} − ${a}x`,x=>k-a*x)],
 tr:[t(`−${a}x − ${k}`,'sgn','“Put a minus in front.” Both signs must change.',x=>-a*x-k,1),t(`${a}x + ${k}`,'sgn','“Change the sign in the middle.” The x term must change too.',x=>a*x+k,1),t(M(k),'part','“Get rid of the number.” The x term is still there.',()=>k),t(`${a}x − ${k}`,'dir','“Use the same again.” That doubles it.',x=>a*x-k)],
 e:`The opposite of ${a}x − ${k} is −${a}x + ${k}, which is the same as ${k} − ${a}x.`})});
add('s20',3,2,()=>{const a=RR(2,5),b=RR(2,9),d=a+RR(2,4),e=RR(2,9),F=(p,q)=>x=>p*x+q;return mk({q:`Take ${a}x − ${b} <b>away from</b> ${d}x + ${e}`,f:F(d-a,e+b),ok:[c(fp([d-a,e+b]),F(d-a,e+b))],
 tr:[t(fp([d-a,e-b]),'sgn',`“Take away ${a}x, then ${b}.” Taking away −${b} adds ${b}.`,F(d-a,e-b),1),t(fp([a-d,-b-e]),'read','“Start with the first one.” “Away from” means the second one comes first.',F(a-d,-b-e),1),t(fp([a+d,e-b]),'dir','“Put them together.” That is adding.',F(a+d,e-b))],
 e:`${d}x + ${e} − (${a}x − ${b}) = ${d}x + ${e} − ${a}x + ${b} = ${fp([d-a,e+b])}.`})});
add('s21',3,1,()=>{const d=RR(2,4),b=d+RR(2,5),a=b+d+RR(2,8);return mk({fix:1,q:`Where can one pair of brackets go to make this true?${ln(`${a} − ${b} − ${d} = ${a-b+d}`)}`,ok:[c(`${a} − (${b} − ${d})`)],
 tr:[t(`(${a} − ${b}) − ${d}`,'order',`“Do the first part first.” That changes nothing: it gives ${a-b-d}.`,null,1),t(`(${a} − ${b} − ${d})`,'order','“Put it around everything.” That changes nothing.'),t('It can’t be done','blind','“Brackets don’t change a subtraction.” They can turn a minus into a plus.',null,1)],
 e:`${a} − (${b} − ${d}) = ${a} − ${b-d} = ${a-b+d}. The minus in front changes − ${d} into + ${d}.`})});

add('t19',4,1,()=>{const v=RR(0,1);return asn3(v?'An odd number times an even number is odd':'An odd number plus an odd number is even',v?2:0,['“There is an odd number in it.” Try 3 × 4.','“It depends on the numbers.” Try three pairs and see.','“Odd and odd stays odd.” Try 3 + 5.'],v?'The even number brings a factor 2 with it, so the answer is always even.':'Each odd number is a pair-up with 1 left over. The two left over make a pair, so the sum is always even.',1)});
add('t20',4,2,()=>{const a=RR(2,12);return asn3(`x is positive. When x gets bigger, ${fr(a,'x')} gets bigger`,2,['“More x, more everything.” x is at the bottom.','“It depends on x.” Try x = 1, 2 and 4.',''],`Sharing ${a} between more people gives each one less. A bigger bottom always makes this fraction smaller.`)});
add('t21',4,1,()=>{const a=RR(1,20);return asn3(`x${Sq} + ${a} is a positive number`,0,['','“A negative x would make it negative.” The square is never negative.','“x could be anything.” Try x = 0 and x = −3.'],`x${Sq} is 0 or more, so x${Sq} + ${a} is at least ${a}.`)});
add('t22',4,2,()=>{const a=RR(2,9);return asn3(`x${Sq} = ${a}x`,1,['“Both have x in them.” Try x = 1.','',`“A square is not a multiple.” Try x = ${a} and x = 0.`],`It is true for x = ${a} and for x = 0, and for nothing else.`)});
add('t23',4,2,()=>asn3('If x × y = 0, then x = 0',1,['“Something times something is 0.” The other one could be the 0.','','“Neither can be 0.” One of them has to be.'],'At least one of them must be 0, but it could be y. For example x = 5 and y = 0.',1));
add('t24',4,3,()=>{const a=RR(2,9);return asn3(`(x − ${a})(x + ${a}) is smaller than x${Sq}`,0,['','“It depends on x.” Expand it and compare.','“One bracket is smaller and one is bigger, so they balance.” Expand it.'],`It is x${Sq} − ${a*a}. That is always ${a*a} less than x${Sq}.`)});
add('t25',4,2,()=>{const [a,b,n]=pick([[2,4,4],[3,6,6],[4,6,12],[6,9,18]]);return asn3(`If a whole number can be divided exactly by ${a} and by ${b}, it can also be divided exactly by ${a*b}`,1,[`“${a} × ${b} = ${a*b}.” Try ${n}.`,'',`“That never follows.” Try ${a*b}.`],`${n} can be divided by ${a} and ${b} but not by ${a*b}. ${a*b} itself can. The two numbers share a factor, so they can’t just be multiplied.`,1)});

add('p18',5,2,()=>{const k=pick([3,4]);return mk({fix:1,q:`“Buy ${k}, get 1 free.” You take ${k+1}. What percentage discount is that on the whole lot?`,ok:[c(pc(100/(k+1)))],
 tr:[t(pc(100/k),'base',`“1 free for ${k} paid.” You take ${k+1} items home, so 1 out of ${k+1} is free.`,null,1),t('100%','part','“One is completely free.” Only one of them is.'),t(`${k}%`,'read',`“The offer says ${k}.”`),t(pc(100*k/(k+1)),'stop','“That is the part you pay.” The question asks for the part you save.')],
 e:`${k+1} items for the price of ${k}: 1 out of ${k+1} is free, and ${fr(1,k+1)} = ${pc(100/(k+1))}.`})});
add('p19',5,3,()=>{const [u,d]=pick([[25,20],[100,50],[50,100/3]]);return mk({fix:1,q:`A price goes <b>up by ${u}%</b>. By what percentage must the new price come down to get back to the old price?`,ok:[c(pc(d))],
 tr:[t(pc(u),'pile','“The same percentage back.” The second one is taken of a bigger amount.',null,1),t(pc(u/2),'pile','“About half.” Try it with ₹100.',()=>u/2),t(pc(u+10),'base','“More, because the price is bigger now.” A bigger amount needs a smaller percentage.'),t('It can’t be known','info','“I need the price.” Choose ₹100 and try.')].filter(a=>a.t!=pc(d)),
 e:`Start with ₹100. It becomes ₹${100+u}. Going back means taking off ₹${u} out of ₹${100+u}, which is ${pc(d)}.`})});
add('p20',5,1,()=>{const P=pick([400,600,800,1200]),p=pick([15,20,25]),D=P*p/100,d=pick([-30,-20,20,40]),F=D+d;return mk({fix:1,q:`A bag costs ${rs(P)}. Which offer saves more: <b>${p}% off</b> or <b>${rs(F)} off</b>?`,ok:[c(d<0?`${p}% off, by ₹${-d}`:`${rs(F)} off, by ₹${d}`)],
 tr:[t(d<0?`${rs(F)} off, by ₹${-d}`:`${p}% off, by ₹${d}`,'slip','“Right numbers.” Check which one is bigger.',null,1),t(`${rs(F)} off, by ₹${F-p}`,'base',`“${F} is more than ${p}.” One is rupees and the other is a percentage.`,null,1),t('They save the same','base','“They are about equal.” Work out the percentage in rupees.')],
 e:`${p}% of ${rs(P)} is ${rs(D)}. Compare that with ${rs(F)}.`})});
add('p21',5,2,()=>{const p=pick([10,20,30,40]),f=x=>x*(1-p/100);return mk({q:`Something costs ₹x and is sold at a ${p}% <b>loss</b>. Which show the selling price in ₹?`,multi:1,nk:RR(2,3),nt:3,f,ok:[c(`0.${10-p/10}x`,f),c(`x − 0.${p/10}x`,f),c(fr(`${100-p}x`,100),f)],
 tr:[t(`x − ${p}`,'base',`“Take ${p} away.” That is ${p} rupees, not ${p}%.`,x=>x-p,1),t(`0.${p/10}x`,'stop','“That is the loss.” Take it away from the cost.',x=>x*p/100,1),t(`1.${p/10}x`,'dir','“Add the percentage.” A loss makes the price lower.',x=>x*(1+p/100)),t(`x − 0.${p/10}`,'base','“The percentage as a decimal.” It must be a part of x.',x=>x-p/100)],
 e:`The loss is ${p}% of x, so ${100-p}% of x is left: 0.${10-p/10}x.`})});
add('p22',5,2,()=>{const n=pick([12,20,24]),b=RR(2,4),s=pick([10,15,20]),A=5*RR(4,8),C=(n-b)*s-A;return num({A,q:`A seller buys ${n} mangoes for ${rs(C)} in total. ${b} of them are rotten and are thrown away. The rest are sold for ₹${s} each. What is the profit in ₹?`,
 tr:[nv(n*s-C,'read',`“${n} × ${s} − ${C}.” The rotten ones were not sold.`,1),nv((n-b)*s,'stop','“That is the money from sales.” Take away the cost.',1),nv(A-b*s,'pile','“Take the rotten ones off again.” They are already paid for in the cost.'),nv(b*s,'read','“That is the value of the rotten ones.”')],
 e:`${n-b} mangoes × ₹${s} = ${rs((n-b)*s)}. Take away the whole cost: ${rs((n-b)*s)} − ${rs(C)} = ₹${A}.`})});
add('p23',5,2,()=>mk({fix:1,q:`You want the profit <b>percentage</b> on a ${pick(['bag','watch','lamp','chair'])}. Which of these are enough on their own?`,multi:1,nk:RR(2,3),nt:3,ok:[c('The cost price and the selling price'),c('The cost price and the profit in ₹'),c('The selling price and the profit in ₹')],
 tr:[t('Only the profit in ₹','base','“The profit is the profit.” ₹50 is a lot on ₹100 and little on ₹5,000.',null,1),t('Only the selling price','info','“That is what it earned.” What did it cost?'),t('The marked price and the discount','info','“That gives the selling price.” It does, but the cost is still missing.',null,1),t('How many were sold','info','“More sales, more profit.” The percentage on one does not depend on that.')],
 e:'You need the cost and the profit. Any two of cost, selling price and profit give you the third.'}));

add('b18',6,1,()=>{const k=RR(2,5);return num({A:-k*k*k,q:`Find x<sup>3</sup> when x = −${k}`,
 tr:[nv(k*k*k,'sgn','“Minus times minus is plus.” There is a third minus.',1),nv(-3*k,'sq',`“${k} times 3.” The 3 says how many times x is multiplied by itself.`,1),nv(-k*k,'stop','“That is only two of them, with a minus.”'),nv(3*k,'sq','“Times 3, and the minus goes.”')],
 e:`(−${k}) × (−${k}) × (−${k}) = ${k*k} × (−${k}) = −${k*k*k}.`})});
add('b19',6,2,()=>{const p=RR(2,5),u=RR(2,8);let v;do{v=RR(2,8)}while(u==v);const s=RR(0,1)?1:-1,w=s*v;return num({A:p*u-w,q:`A new sign ★ is made up: <b>a ★ b = ${p}a − b</b><br>What is ${u} ★ ${w<0?`(${M(w)})`:w}?`,
 tr:[nv(p*w-u,'letter','“Put them in.” The first number is a and the second is b.',1),nv(p*(u-w),'order',`“Subtract, then times ${p}.” Only a is multiplied.`,1),nv(p*u+w,'sgn','“Put them together.” It is minus b.'),nv(u-w,'stop',`“Just subtract.” The ${p} is missing.`)],
 e:`a = ${u} and b = ${M(w)}: ${p} × ${u} − ${w<0?`(${M(w)})`:w} = ${M(p*u-w)}.`})});
add('b20',6,2,()=>{const a=RR(2,4),b=RR(1,6),d=RR(2,4),e=RR(1,6),x=RR(2,6),y=a*x+b;return num({A:d*y-e,q:`${ln(`y = ${a}x + ${b}`,`z = ${d}y − ${e}`)}x = ${x}. What is z?`,
 tr:[nv(y,'stop','“Put x in.” That is y. One more step.',1),nv(d*x-e,'letter',`“Put ${x} into the second one.” It needs y, not x.`,1),nv(d*a*x+b-e,'one',`“${d} times the x part.” The ${b} is multiplied as well.`),nv(d*(y-e),'order','“Subtract first.” Multiply first here.')],
 e:`y = ${a} × ${x} + ${b} = ${y}. Then z = ${d} × ${y} − ${e} = ${d*y-e}.`})});
add('b21',6,2,()=>{const C=5*pick([-6,-4,-3,-2,2,3,5,6,8]),A=9*C/5+32;return num({A,q:`F = ${fr('9C',5)} + 32 turns °C into °F.<br>What is F when C = ${M(C)}?`,
 tr:[nv(9*(C+32)/5,'order','“Add 32 first.” Multiply and divide before adding.',1),nv(9*C/5,'stop','“9C over 5.” The 32 is still to be added.',1),nv(9*C+32,'part','“9 times C, plus 32.” The 5 is missing.'),nv(-9*C/5+32,'sgn','“Watch the sign.” Check it again.')].filter(a=>Number.isInteger(a.f())),
 e:`9 × ${C<0?`(${M(C)})`:C} ÷ 5 = ${M(9*C/5)}. Then add 32: ${M(A)}.`})});
add('b22',6,2,()=>{const k=RR(3,9);return mk({q:`x = ${fr(1,k)}. Which of these is the <b>biggest</b>?`,ok:[c(fr(1,'x'))],
 tr:[t('x'+Sq,'tryone','“Squaring makes things bigger.” Not for numbers between 0 and 1.',null,1),t('2x','tryone',`“Double it.” That is only ${fr(2,k)}.`,null,1),t('x','tryone','“The others are all smaller.” Work each one out.'),t('1 − x','tryone','“Nearly 1.” Close, but one of them is bigger than 1.')],
 e:`1 divided by ${fr(1,k)} is ${k}. All the others are smaller than 1. The square is the smallest: ${fr(1,k*k)}.`})});
add('b23',6,3,()=>{const a=RR(2,6),k=RR(2,9),p=RR(2,4),q=2*p,N=a*p+k;return num({A:a*q+k,q:`y = ax + ${k}<br>When x = ${p}, y is ${N}. What is y when x = ${q}?`,
 tr:[nv(2*N,'tryone',`“x doubled, so y doubles.” The ${k} does not double.`,1),nv(N+p,'one',`“x went up by ${p}, so y does too.” Each step of x adds a.`,1),nv(a*q,'stop',`“a times ${q}.” Then add ${k}.`),nv(a,'stop','“That is a.” Now use it.')],
 e:`${p}a + ${k} = ${N}, so a = ${a}. Then y = ${a} × ${q} + ${k} = ${a*q+k}.`})});

add('x19',7,3,()=>mk({q:'x people meet, and everyone shakes hands <b>once</b> with everyone else. How many handshakes are there?',f:x=>x*(x-1)/2,ok:[c(fr('x(x − 1)',2),x=>x*(x-1)/2)],
 tr:[t('x(x − 1)','read','“Each one shakes all the others’ hands.” Then every handshake is counted twice.',x=>x*(x-1),1),t('x'+Sq,'read','“x people times x people.” Nobody shakes their own hand.',x=>x*x),t(fr('x',2),'read','“Two people for each handshake.” Try 3 people.',x=>x/2),t('x − 1','stop','“One person shakes all the others’.” The others shake hands too.',x=>x-1,1)],
 e:'Each person shakes x − 1 hands, which gives x(x − 1). Every handshake has two people in it, so halve it. Check: 3 people make 3 handshakes.'}));
add('x20',7,3,()=>{const [a,b,A]=pick([[30,60,40],[40,60,48],[20,30,24],[60,90,72],[20,60,30]]);return num({A,q:`A bus goes to a town at ${a} km/h and comes back on the same road at ${b} km/h. What is its average speed for the whole trip, in km/h?`,
 tr:[nv((a+b)/2,'pile','“The middle of the two.” It spends more time at the slower speed.',1),nv(a+b,'add','“Add the speeds.”'),nv(b-a,'dir','“Subtract the speeds.”'),t('It can’t be known without the distance','info','“How far is the town?” Try two different distances and compare.',null,1)],
 e:`Choose ${a*b/gcd(a,b)} km each way. That takes ${b/gcd(a,b)} h and ${a/gcd(a,b)} h. Total ${2*a*b/gcd(a,b)} km ÷ ${(a+b)/gcd(a,b)} h = ${A} km/h.`})});
add('x21',7,1,()=>{const a=RR(2,4),m=RR(2,3),k=RR(3,6),d=m*k;return num({A:k,q:`${a} painters paint a house in ${d} days. How long would ${a*m} painters take, working at the same speed? (days)`,
 tr:[nv(d*m,'dir',`“${m} times the painters, ${m} times the days.” More painters finish sooner.`,1),nv(d-(a*m-a),'dir','“More painters, so that many fewer days.” Divide, don’t subtract.',1),nv(d,'read','“The house is the same.”'),nv(a*d,'stop','“That is the work in painter-days.” Share it out.')],
 e:`The work is ${a} × ${d} = ${a*d} painter-days. Shared between ${a*m} painters: ${k} days.`})});
add('x22',7,2,()=>{const v=RR(4,15),D=2*RR(2,6),u=v+D,S=u+v;return num({A:u,q:`Two numbers add up to ${S}. One is ${D} more than the other. What is the <b>bigger</b> one?`,
 tr:[nv(S-D,'stop',`“${S} − ${D}.” That is twice the smaller one.`,1),nv(S/2+D,'part',`“Half, and then ${D} more.” Then the two are ${2*D} apart.`,1),nv(v,'stop','“That is the smaller one.” Read the question again.'),nv(S/2,'part','“Share it equally.” They are not equal.')],
 e:`Call the smaller one x: x + x + ${D} = ${S}, so x = ${v}. The bigger one is ${u}.`})});
add('x23',7,1,()=>{const g=pick([2,3,4,5,10]),n=RR(5,12);return num({A:n+1,q:`Trees are planted in a straight line, ${g} m apart. From the first tree to the last is ${n*g} m. How many trees are there?`,
 tr:[nv(n,'stop',`“${n*g} ÷ ${g}.” That counts the gaps.`,1),nv(n-1,'dir','“One less than the gaps.” Draw 2 trees: how many gaps?'),nv(n*g,'read','“One for each metre.”'),nv(n+2,'slip','“One more at each end.” Draw it with a short line.')],
 e:`There are ${n*g} ÷ ${g} = ${n} gaps. There is one more tree than there are gaps: ${n+1}.`})});
add('x24',7,2,()=>mk({fix:1,q:'A two-digit number has tens digit <b>a</b> and units digit <b>b</b>. What is the number worth?',ok:[c('10a + b')],
 tr:[t('ab','side','“Write them next to each other.” In algebra that means a × b.',null,1),t('a + b','read','“Put them together.” For 37, that gives 10.',null,1),t('10b + a','letter','“10 times one and add the other.” That is the number turned around.'),t('10(a + b)','one','“Everything times 10.” Only the tens are.')],
 e:'37 means 3 × 10 + 7. In the same way, the number is 10a + b.'}));
add('x25',7,2,()=>mk({q:'On a calendar, draw a square around 4 dates: two next to each other and the two right below them. The smallest date is x. What do the 4 dates add up to?',f:x=>4*x+16,ok:[c('4x + 16',x=>4*x+16)],
 tr:[t('4x + 6','read','“x, x + 1, x + 2, x + 3.” The date below is one week later.',x=>4*x+6,1),t('4x + 8','stop','“The last one is 8 more.” The other dates are bigger too.',x=>4*x+8,1),t('x + 16','one','“The extra bits make 16.” There are four x’s.',x=>x+16),t('20x','like','“Join them.” 4x and 16 are unlike terms.',x=>20*x)],
 e:'The dates are x, x + 1, x + 7 and x + 8. Together: 4x + 16.'}));
add('x26',7,1,()=>{const k=RR(2,9);return mk({q:`A rectangle is x cm wide. Its length is ${k} cm more than its width. What is its <b>perimeter</b> in cm?`,f:x=>4*x+2*k,ok:[c(`4x + ${2*k}`,x=>4*x+2*k)],
 tr:[t(`2x + ${k}`,'stop','“Length plus width.” That is only halfway round.',x=>2*x+k,1),t(`4x + ${k}`,'one','“Four sides, and the extra.” There are two long sides.',x=>4*x+k,1),t(`x${Sq} + ${k}x`,'read','“Length times width.” That is the area.',x=>x*x+k*x),t(`2x + ${2*k}`,'part','“Double the length.” The widths are missing.',x=>2*x+2*k)],
 e:`The length is x + ${k}. Perimeter = 2(x + x + ${k}) = 4x + ${2*k}.`})});
add('x27',7,3,()=>{const u=RR(3,5),d=u-1,h=u+RR(4,8);return num({A:h-u+1,q:`A snail is at the bottom of a ${h} m wall. Each day it climbs ${u} m, and each night it slips back ${d} m. On which day does it reach the top?`,
 tr:[nv(h,'stop','“It gains 1 m a day.” On the last day it reaches the top before it can slip.',1),nv(h-u,'slip',`“After that it needs only ${u} m.” It still needs one more day to climb them.`,1),nv(Math.ceil(h/u),'part','“Forget the nights.”'),nv(h-1,'slip','“One less, for the last day.” Work out where it is each morning.')],
 e:`It gains 1 m each full day. After ${h-u} days it starts the morning at ${h-u} m, and climbs the last ${u} m on day ${h-u+1}.`})});
add('x28',7,2,()=>{const a=5*RR(2,6),A=5*RR(6,9),b=180-3*A-a;return num({A,q:`The angles of a triangle are x°, (x + ${a})° and (x ${sn(b)})°. What is x?`,
 tr:[nv(180-a-b,'stop','“Take the numbers away from 180.” That is 3x.',1),nv(60,'read','“Three angles share 180.” They are not equal.',1),nv((360-a-b)/3,'read','“The angles add up to 360.” That is for four sides.'),nv(180-a,'part','“180 minus the number.”')].filter(q=>Number.isInteger(q.f())),
 e:`They add up to 180: 3x ${sn(a+b)} = 180. So 3x = ${3*A} and x = ${A}.`})});
/* ---------- quadratics ---------- */
const br=k=>`(x ${sn(k)})`,qd=(p,q)=>fp([1,p+q,p*q]),two=(a,b)=>`x = ${M(a)} or x = ${M(b)}`;
add('f24',2,1,()=>{const [p,q]=cop(2,9);return mk({q:`Factorise ${qd(-p,-q)}`,f:x=>(x-p)*(x-q),ok:[c(br(-p)+br(-q),x=>(x-p)*(x-q))],
 tr:[t(br(p)+br(q),'sgn','“The last number is plus, so both are plus.” Then the middle would be plus too.',x=>(x+p)*(x+q),1),t(br(-p)+br(q),'sgn',`“One minus is enough.” That makes −${p*q} at the end.`,x=>(x-p)*(x+q),1),t(br(-p*q)+br(-1),'mid','“The last number is right.” Check the middle term too.',x=>(x-p*q)*(x-1)),t(`x(x − ${p+q})`,'stop','“Take out x.” The last number has no x in it.',x=>x*(x-p-q))],
 e:`Two numbers that multiply to + ${p*q} and add to −${p+q}: −${p} and −${q}.`})});
add('f25',2,3,()=>{const a=pick([2,3,5]);let p,q;do{p=RR(1,7);q=RR(2,6)}while(gcd(a,p)>1||p==q);const F=(b,r,s)=>x=>(b*x+r)*(x+s);return mk({q:`Factorise ${fp([a,a*q+p,p*q])}`,f:F(a,p,q),ok:[c(`(${a}x + ${p})(x + ${q})`,F(a,p,q))],
 tr:[t(`(${a}x + ${q})(x + ${p})`,'mid','“The first and last terms are right.” The middle term is not. Multiply it out.',F(a,q,p),1),t(`(x + ${p})(x + ${q})`,'part',`“Multiply to ${p*q}.” The ${a} at the front is gone.`,F(1,p,q),1),t(`(${a}x + ${p*q})(x + 1)`,'mid','“It starts and ends right.” Check the middle term.',F(a,p*q,1)),t(`${a}(x + ${p})(x + ${q})`,'half',`“Take ${a} out.” It is not in every term.`,x=>a*(x+p)*(x+q))],
 e:`Check the middle: ${a}x × ${q} + ${p} × x = ${a*q+p}x. The first and last terms fit as well.`})},{ch:1});
add('f26',2,2,()=>{const a=RR(2,5),[p,q]=cop(2,6),s=RR(0,1)?1:-1,u=p,w=s*q,b=a*(u+w),d=a*u*w;return mk({q:`Factorise fully: ${fp([a,b,d])}`,ok:[c(a+br(u)+br(w))],
 tr:[t(br(u)+br(w),'part',`“Divide everything by ${a} first.” The ${a} has to stay in front.`,null,1),t(`${a}(${qd(u,w)})`,'unfin','“The common factor is out.” The bracket can still be factorised.',null,1),t(`(${a}x ${sn(a*u)})${br(w)}`,'unfin',`“It multiplies back.” The first bracket still has a common ${a}.`),t(a+br(-u)+br(-w),'sgn','“Right numbers.” Check the sign of the middle term.')],
 e:`Take out ${a} first: ${a}(${qd(u,w)}). Then find two numbers for the bracket: ${u} and ${M(w)}.`})});
add('f27',2,1,()=>{const [p,q]=cop(2,9),s=RR(0,2),u=s==1?p:-p,w=s==2?q:-q;return mk({fix:1,q:`To factorise ${qd(u,w)}, which two numbers do you need?`,ok:[c(`${M(u)} and ${M(w)}`)],
 tr:[t(`${M(-u)} and ${M(-w)}`,'sgn','“They multiply to the right number.” Now add them.',null,1),t(`${M(-u)} and ${M(w)}`,'sgn','“The digits are right.” Multiply them and check the sign.',null,1),t(`${M(u*w)} and 1`,'mid','“They multiply to the last number.” They must also add to the middle one.'),t(`${M(u+w)} and ${M(u*w)}`,'read','“Those are the numbers I can see.” You need the pair that makes them.')],
 e:`They multiply to ${M(u*w)} and add to ${M(u+w)}.`})});
add('f28',2,1,()=>{const k=RR(3,12);return mk({q:`Factorise ${fp([1,-2*k,k*k])}`,f:x=>(x-k)**2,ok:[c(`(x − ${k})${Sq}`,x=>(x-k)**2)],
 tr:[t(`(x + ${k})${Sq}`,'sgn','“The last number is plus.” The middle term is minus.',x=>(x+k)**2,1),t(`(x − ${k})(x + ${k})`,'sgn','“Two squares.” That has no middle term.',x=>x*x-k*k,1),t(`(x − ${2*k})${Sq}`,'half',`“${2*k} is in the middle.” The middle is twice the number.`,x=>(x-2*k)**2),t(`(x − ${k*k})(x − 1)`,'mid','“The last number is right.” Check the middle.',x=>(x-k*k)*(x-1))],
 e:`−${k} and −${k} multiply to ${k*k} and add to −${2*k}, so both brackets are the same.`})});
add('f29',2,3,()=>{const a=pick([2,3]);let p,q;do{p=RR(1,7);q=RR(2,5)}while(gcd(a,p)>1||p==q||a*q==p||p==1&&q==2);const m=a*q+p,s=(u,v)=>`${a}x${Sq} + ${u==1?'':u}x + ${v==1?'':v}x + ${p*q}`;return mk({q:`To factorise ${fp([a,m,p*q])}, the middle term is split into two. Which split works?`,ok:[c(s(p,a*q))],
 tr:[t(s(p,q),'mid',`“${p} × ${q} = ${p*q}.” Do they add up to ${m}?`,null,p+q!=m?1:0),t(s(m-1,1),'mid',`“They add up to ${m}.” They must also multiply to ${a} × ${p*q}.`,null,1),t(s(p+1,m-p-1),'mid',`“They add up to ${m}.” They must also multiply to ${a} × ${p*q}.`)].filter(o=>o.t!=s(a*q,p)),
 none:none('It can’t be split',0,'“Nothing fits.” Look for two numbers that multiply to the first number × the last number.'),e:`The two numbers add to ${m} and multiply to ${a} × ${p*q} = ${a*p*q}: they are ${p} and ${a*q}. Then group in pairs.`})});
add('f30',2,2,()=>{const [p,q]=cop(2,8),v=pick([0,2,3]);return spot([qd(-p,-q),`x${Sq} − ${p}x − ${q}x + ${p*q}`,`x(x − ${p}) ${v==2?'+':'−'} ${q}(x − ${p})`,`(x − ${p})(x ${v?'+':'−'} ${q})`],v,
 v==2?`Line 3 is wrong. −${q}x + ${p*q} = −${q}(x − ${p}), with a minus in front.`:v==3?`Line 4 is wrong. The second bracket is x − ${q}, because the ${q} has a minus.`:`Every line follows. Multiply line 4 out to check.`)});
add('f31',2,3,()=>{const [n,S]=pick([[12,[7,8,13]],[18,[9,11,19]],[20,[9,12,21]],[24,[10,11,14,25]],[30,[11,13,17,31]]]);return mk({fix:1,q:`x${Sq} + ${Bx}x + ${n}<br>Which numbers in the box make it possible to factorise with whole numbers?`,multi:1,nk:RR(2,3),nt:3,ok:S.map(k=>c(M(k))),
 tr:[t(M(n),'read',`“${n} is already there.” Find two numbers that multiply to ${n} and add to ${n}.`,null,1),t(M(n-1),'mid',`“${n} × 1.” Add them, don’t subtract.`,null,1),t(M(n+2),'mid','“Close to one that works.” List all the pairs.'),t('2','info','“Any number works.” Try to find the pair.')],
 e:`List the pairs that multiply to ${n}. The box is the sum of a pair. Sums that work: ${S.join(', ')}.`})},{ch:1});
add('f32',2,2,()=>{const k=RR(2,9),[p,q]=cop(2,6),r=RR(3,9),z=RR(2,9);return mk({q:'Which of these <b>can</b> be factorised using whole numbers?',multi:1,nk:RR(2,3),nt:2,ok:[c(`x${Sq} − ${k*k}`),c(qd(p,q)),c(`x${Sq} + ${z}x`),c(qd(p,-q))],
 tr:[t(`x${Sq} + ${k*k}`,'over','“It has two squares.” They are added, not subtracted.',null,1),t(`x${Sq} + ${r}x + 1`,'over',`“There are three terms.” Only 1 × 1 makes 1, and that adds to 2.`,null,1),t(`x${Sq} + x + ${z}`,'over',`“There are three terms.” No two whole numbers multiply to ${z} and add to 1.`)],
 e:'Look for a common factor, a difference of squares, or two numbers with the right product and sum.'})});
add('f33',2,3,()=>{const k=RR(2,9);let m;do{m=RR(2,9)}while(m==k);const F=(u,v)=>x=>(x+u)*(x+v);return mk({q:`Factorise (x + ${k})${Sq} − ${m*m}`,f:F(k+m,k-m),ok:[c(br(k+m)+br(k-m),F(k+m,k-m))],
 tr:[t(`(x ${sn(k-m)})${Sq}`,'sq','“Take the root of each part.” The square of a difference is something else.',F(k-m,k-m),1),t(br(k+m)+br(-k-m),'sgn','“One plus and one minus.” Only the second square changes its sign.',F(k+m,-k-m),1),t(br(k)+br(-m),'part','“One number in each bracket.” Each bracket needs both.',F(k,-m)),t(br(k+m*m)+br(k-m*m),'sq',`“Use ${m*m}.” Use the number that was squared.`,F(k+m*m,k-m*m))],
 e:`Treat x + ${k} as one piece: (x + ${k} + ${m})(x + ${k} − ${m}).`})},{ch:1});
add('f34',2,2,()=>{let a,b;do{a=RR(2,5);b=RR(2,9)}while(gcd(a,b)>1);return mk({q:`Factorise ${a*a}x${Sq} − ${b*b}`,f:x=>a*a*x*x-b*b,ok:[c(`(${a}x + ${b})(${a}x − ${b})`,x=>a*a*x*x-b*b)],
 tr:[t(`(${a*a}x + ${b})(x − ${b})`,'sq',`“${a*a} × 1.” Check the middle terms: they don’t cancel.`,x=>(a*a*x+b)*(x-b),1),t(`(${a}x − ${b})${Sq}`,'mid','“Root of each part, then square.” That has a middle term.',x=>(a*x-b)**2,1),t(`${a}(x + ${b})(x − ${b})`,'half',`“Take ${a} out.” It is not a factor of ${b*b}.`,x=>a*(x*x-b*b)),t(`(${a*a}x + ${b*b})(${a*a}x − ${b*b})`,'sq','“Use the numbers as they are.” Take the square root of each first.',x=>(a*a*x)**2-b**4)],
 e:`${a*a}x${Sq} is (${a}x)${Sq} and ${b*b} is ${b}${Sq}. The middle terms cancel.`})});
add('f35',2,2,()=>{let a,b;do{a=RR(2,5);b=RR(2,7)}while(gcd(a,b)>1);return mk({q:`Factorise ${fp([a*a,2*a*b,b*b])}`,f:x=>(a*x+b)**2,ok:[c(`(${a}x + ${b})${Sq}`,x=>(a*x+b)**2)],
 tr:[t(`(${a*a}x + ${b*b})${Sq}`,'sq','“Put the numbers in and square.” Take their roots first.',x=>(a*a*x+b*b)**2,1),t(`${a}(x + ${b})${Sq}`,'half',`“Take ${a} out.” It is not a factor of ${b*b}.`,x=>a*(x+b)**2,1),t(`(${a}x + ${b})(${a}x − ${b})`,'sgn','“Two squares.” That has no middle term.',x=>a*a*x*x-b*b),t(`(${a*a}x + ${b})(x + ${b})`,'mid','“First and last are right.” Check the middle.',x=>(a*a*x+b)*(x+b))],
 e:`Both ends are squares: (${a}x)${Sq} and ${b}${Sq}. The middle is 2 × ${a}x × ${b} = ${2*a*b}x, so it is a perfect square.`})});
add('f36',2,3,()=>{const [q,p]=cop(2,8),d=p-q;return mk({q:`Factorise ${p*q} + ${d==1?'':d}x − x${Sq}`,f:x=>(p-x)*(q+x),ok:[c(`(${p} − x)(${q} + x)`,x=>(p-x)*(q+x))],
 tr:[t(`(x − ${p})(x + ${q})`,'sgn','“The square comes first.” This one has the opposite sign everywhere.',x=>(x-p)*(x+q),1),t(`(${p} + x)(${q} − x)`,'sgn','“One plus and one minus.” Wrong way round: check the middle.',x=>(p+x)*(q-x),1),t(`(${p} − x)(${q} − x)`,'sgn','“There is a minus.” Two minuses make + at the end.',x=>(p-x)*(q-x))],
 none:none('It can’t be factorised',0,'“The square has a minus, so it doesn’t work.” Take the minus out first.'),e:`It is −(x${Sq} − ${d==1?'':d}x − ${p*q}) = −(x − ${p})(x + ${q}). The minus turns x − ${p} into ${p} − x.`})});
add('c25',0,3,()=>{const p=RR(2,6);let q,r;do{q=RR(2,7);r=RR(2,7)}while(q==r||q==p||r==p);return mk({q:`Simplify ${fr(qd(p,q),qd(p,r))}`,f:x=>(x+q)/(x+r),ok:[c(fr(`x + ${q}`,`x + ${r}`),x=>(x+q)/(x+r))],
 tr:[t(fr(`${p+q}x + ${p*q}`,`${p+r}x + ${p*r}`),'cut','“The squares cancel.” They are only added.',x=>((p+q)*x+p*q)/((p+r)*x+p*r),1),t(fr(q,r),'cut','“Keep cancelling.” The x’s that are left are only added.',()=>q/r,1),t(fr(`x + ${p}`,`x + ${r}`),'slip','“One bracket cancels.” Cancel the one that both have.',x=>(x+p)/(x+r))],
 none:none(NC,0,'“Everything is added, so nothing cancels.” Factorise both first.'),e:`${fr(`(x + ${p})(x + ${q})`,`(x + ${p})(x + ${r})`)}: the bracket x + ${p} is a factor of both, so it cancels.`})},{ch:1});
add('m23',1,2,()=>{const [p,q]=cop(2,9),s=RR(0,1)?1:-1,w=s*q;return mk({q:`Solve ${qd(-p,-w)} = 0`,ok:[c(two(p,w))],
 tr:[t(two(-p,-w),'sgn','“Copy the numbers from the brackets.” Which x makes each bracket 0?',null,1),t(`x = ${p} only`,'zero','“One bracket is 0.” The other one can be 0 as well.',null,1),t(two(-p,w),'sgn','“Change one sign.” Put each value in and check.'),t(two(p+w,p*w),'read','“Use the numbers in the equation.” Factorise first.')],
 e:`${br(-p)}${br(-w)} = 0, so one of the brackets is 0: x = ${p} or x = ${M(w)}.`})});
add('m24',1,3,()=>{const p=RR(2,6),d=RR(2,6),N=p*(p+d);return mk({q:`Solve x(x + ${d}) = ${N}`,ok:[c(two(p,-p-d))],
 tr:[t(two(N,N-d),'zero',`“Make each part ${N}.” That only works when the product is 0.`,null,1),t(two(0,-d),'zero',`“Each part is 0.” The right side is ${N}, not 0.`,null,1),t(`x = ${p} only`,'zero','“I found one that fits.” A negative number fits too.',null,1),t(two(-p,p+d),'sgn','“Those are the numbers in the brackets.” Put them in and check.')],
 e:`Move everything to one side: x${Sq} + ${d}x − ${N} = 0, so (x − ${p})(x + ${p+d}) = 0.`})});
add('b24',6,3,()=>{const [p,q]=cop(2,8),s=p+q,m=p*q;return num({A:p*p+q*q,q:`x + y = ${s} and xy = ${m}<br>What is x${Sq} + y${Sq}?`,
 tr:[nv(s*s,'mid',`“Square ${s}.” That also contains 2xy.`,1),nv(s*s-m,'mid','“Take away xy.” There are two of them.',1),nv(s*s+2*m,'sgn','“Add 2xy.” It is already in the square.'),nv(2*s,'sq','“Squared means times 2.”')],
 e:`(x + y)${Sq} = x${Sq} + 2xy + y${Sq}. So x${Sq} + y${Sq} = ${s*s} − ${2*m} = ${p*p+q*q}.`})},{ch:1});
add('x29',7,2,()=>{const w=RR(3,9),d=RR(2,6),N=w*(w+d);return mk({q:`A rectangle is x cm wide and ${d} cm longer than it is wide. Its area is ${N} cm${Sq}. Factorising gives (x − ${w})(x + ${w+d}) = 0. How wide is it?`,ok:[c(`${w} cm`)],
 tr:[t(`${w} cm or −${w+d} cm`,'read','“Both solve the equation.” Can a width be negative?',null,1),t(`${w+d} cm`,'sgn','“The bigger number.” That is the length.',null,1),t(`−${w} cm`,'sgn','“Copy it from the bracket.” Which x makes the bracket 0?'),t(`${N/2} cm`,'read','“Half of the area.”')],
 e:`The equation has two solutions, ${w} and −${w+d}. A width can’t be negative, so it is ${w} cm. Check: ${w} × ${w+d} = ${N}.`})});
/* ---------- very hard questions with linked parts ----------
   Each gives 4 parts that share one story and one set of numbers. A later part builds on earlier answers without giving them away. */
T.big=[];const big=(id,fn)=>T.big.push({id,big:1,d:4,s:7,fn:()=>{let v;do v=fn();while(!v);const [st,...ps]=v;return ps.map(([s,o],i)=>({s,...o,q:`${ln(st)}<b>(${'abcd'[i]})</b> ${o.q}`}))}});
const pt=(s,o)=>[s,o.A!=null?num(o):mk({fix:1,...o})];
big('v1',()=>{const b=RR(1,4),a=b+2*RR(1,3),k=RR(1,3),x=RR(4,12),C=2*k*(a+b+2*k),R=4*k*x+C,p=pick([20,40,60]),q=pick([10,20,25]),A=R*p*(100+q)/100,F=x=>4*k*x+C;return[
 `A rectangular garden is (x + ${a}) m long and (x + ${b}) m wide. A path ${k} m wide goes all the way round the <b>outside</b> of it.`,
 pt(7,{q:'What is the area of the garden and the path <b>together</b>, in m'+Sq+'?',f:x=>(x+a+2*k)*(x+b+2*k),ok:[c(`(x + ${a+2*k})(x + ${b+2*k})`,x=>(x+a+2*k)*(x+b+2*k))],
  tr:[t(`(x + ${a+k})(x + ${b+k})`,'part',`“The path adds ${k}.” It is there at both ends.`,x=>(x+a+k)*(x+b+k),1),t(`(x + ${a})(x + ${b}) + ${4*k}`,'read',`“${k} on each of 4 sides.” That is a length, not an area.`,x=>(x+a)*(x+b)+4*k,1),t(`(x + ${a+2*k})(x + ${b})`,'part','“The path makes it longer.” It makes it wider too.',x=>(x+a+2*k)*(x+b)),t(`(x + ${a})(x + ${b}) + ${4*k*k}`,'part','“Add the corners.” The long strips are missing.',x=>(x+a)*(x+b)+4*k*k)],
  e:`The path adds ${k} m at both ends, so each side grows by ${2*k}: (x + ${a+2*k})(x + ${b+2*k}).`}),
 pt(2,{q:`Which of these give the area of the <b>path only</b>, in m${Sq}?`,multi:1,nk:2,nt:3,f:F,ok:[c(`${4*k}x + ${C}`,F),c(`${2*k}(2x + ${a+b+2*k})`,F),c(`${4*k}(x + ${(a+b)/2+k})`,F)],
  tr:[t(`${2*k}(2x + ${a+b})`,'part','“Perimeter times the width.” The four corners are missing.',x=>2*k*(2*x+a+b),1),t(`${4*k*k}`,'mid','“Subtract, and only the numbers are left.” The x terms do not cancel.',()=>4*k*k,1),t(`${4*k}x + ${(a+2*k)*(b+2*k)}`,'one','“Take away the garden.” Its last number has to go too.',x=>4*k*x+(a+2*k)*(b+2*k)),t(`${2*k}x + ${C}`,'slip','“Two long strips.” There are four strips.',x=>2*k*x+C)],
  e:`Expand both and subtract. The x${Sq} terms cancel: (${a+b+4*k}x + ${(a+2*k)*(b+2*k)}) − (${a+b}x + ${a*b}) = ${4*k}x + ${C}. Taking out ${2*k} or ${4*k} gives the other forms.`}),
 pt(1,{A:x,q:`The path has an area of ${R} m${Sq}. What is x?`,tr:[nv(R/(4*k),'stop',`“Divide by ${4*k}.” First take the number away.`,1),nv(x+k,'part','“The side with the path.” The question asks for x.',1),nv(R-C,'stop','“Take the number away.” Now divide.'),nv(2*x,'slip',`“Divide by ${2*k}.” Check how many x’s there are.`),nv(x+(a+b)/2,'part','“That is what the bracket is worth.”')].filter(o=>Number.isInteger(o.f())),
  e:`${4*k}x + ${C} = ${R}, so ${4*k}x = ${R-C} and x = ${x}.`}),
 pt(5,{A,q:`The path costs ${rs(p)} per m${Sq} to build. The builder wants a ${q}% profit. What should the builder charge for the <b>whole path</b>, in ₹?`,tr:[nv(R*p,'stop','“Area times the cost.” The profit is still missing.',1),nv(R*p*q/100,'stop','“That is the profit.” Add it to the cost.',1),nv(R*p+q,'base',`“Add ${q}.” It is a percentage, not rupees.`),nv(R*p*(100-q)/100,'dir','“Take the percentage off.” A profit makes the price higher.')],
  e:`Cost: ${R} × ${p} = ${rs(R*p)}. With ${q}% profit: ${rs(R*p)} + ${rs(R*p*q/100)} = ${rs(A)}.`})]});
big('v2',()=>{const [m,d,g]=pick([[50,20,120],[60,25,120],[40,25,105],[50,10,135],[80,25,135]]),x=pick([400,800]),[N,b]=pick([[20,4],[15,3],[10,2],[12,2],[24,4],[30,5]]),sp=x*g/100,P=sp-x,tot=(N-b)*sp-N*x,w=v=>!v?'No profit and no loss':v<0?`A loss of ${rs(-v)}`:`A profit of ${rs(v)}`,A=N*sp/(N-b),dec=v=>String(v/100);return[
 `A trader buys ${N} jackets at ₹x each. The trader marks each one ${m}% above its cost and then gives ${d}% off the marked price.`,
 pt(5,{q:'What is the selling price of one jacket, in ₹?',f:x=>g*x/100,ok:[c(`${dec(g)}x`,x=>g*x/100)],tr:[t(`${dec(100+m-d)}x`,'pile',`“Up ${m}% and down ${d}%, so up ${m-d}%.” The second percentage is taken of the marked price.`,x=>(100+m-d)*x/100,1),t(`${dec(100+m)}x`,'stop','“That is the marked price.” The discount comes next.',x=>(100+m)*x/100,1),t(`x + ${m-d}`,'base','“Add what is left.” These are percentages, not rupees.',x=>x+m-d),t(`${dec(g-100)}x`,'stop','“That is the profit.” Add the cost.',x=>(g-100)*x/100)],
  e:`Marked price: ${dec(100+m)}x. After ${d}% off, ${100-d}% of it is left: ${dec(100-d)} × ${dec(100+m)}x = ${dec(g)}x.`}),
 pt(5,{A:x,q:`The profit on each jacket sold is ${rs(P)}. What did one jacket <b>cost</b>, in ₹?`,tr:[nv(P*100/(m-d),'pile',`“${P} is ${m-d}% of the cost.” The real profit percentage is different.`,1),nv(sp,'stop','“That is the selling price.” The question asks for the cost.',1),nv(P*100/m,'base',`“${P} is ${m}% of the cost.” The discount changes that.`),nv(P,'stop','“That is the profit.” Which part of the cost is it?'),nv(x*(100+m)/100,'stop','“That is the marked price.” The question asks for the cost.')].filter(o=>Number.isInteger(o.f())),
  e:`The profit is ${dec(g)}x − x = ${dec(g-100)}x = ${P}. So x = ${P} ÷ ${dec(g-100)} = ${x}.`}),
 pt(5,{q:`${b} of the ${N} jackets are damaged and can’t be sold. The others are sold at the price in (a). What is the overall result?`,ok:[c(w(tot))],tr:[t(w((N-b)*P),'base',`“${N-b} jackets with a profit each.” The damaged ones were paid for as well.`,null,1),t(w(N*P),'read','“Every jacket makes a profit.” Some were not sold.',null,1),t(w(-tot),'sgn','“Right amount.” Compare the money in with the money out.'),t(w((N-b)*P-b*sp),'base','“Take off the selling price of the damaged ones.” They lose what they cost.')],
  e:`Money in: ${N-b} × ${rs(sp)} = ${rs((N-b)*sp)}. Money out: ${N} × ${rs(x)} = ${rs(N*x)}. ${w(tot)}.`}),
 pt(5,{A,q:`What price should each of the other ${N-b} jackets have had, so that the trader makes the <b>same total profit as if all ${N} had been sold</b> at the price in (a)? (₹)`,tr:[nv(sp+P,'part','“Add one more profit to each.” The cost of the damaged ones is missing too.',1),nv(N*x/(N-b),'stop','“Share the cost between them.” That gives no profit at all.',1),nv(sp+b*P,'part','“Add the lost profits to each one.” Share them out, and add the lost cost.'),nv(sp,'stop','“The same price.” There are fewer jackets to sell.')].filter(o=>Number.isInteger(o.f())),
  e:`All ${N} would bring in ${N} × ${rs(sp)} = ${rs(N*sp)}. The other ${N-b} must bring in the same: ${rs(N*sp)} ÷ ${N-b} = ${rs(A)}.`})]});
big('v3',()=>{let p,q;do{p=RR(4,12);q=RR(2,9)}while(p-q<2);const s=p+q,m=p*q,h=RR(2,5);return[
 `a and b are two numbers with a + b = ${s} and ab = ${m}. a is bigger than b. Use identities.`,
 pt(6,{A:p*p+q*q,q:`What is a${Sq} + b${Sq}?`,tr:[nv(s*s,'mid',`“Square ${s}.” That also contains 2ab.`,1),nv(s*s-m,'mid','“Take away ab.” There are two of them.',1),nv(s*s+2*m,'sgn','“Add 2ab.” It is already in the square.'),nv(2*s,'sq','“Squared means times 2.”')],
  e:`(a + b)${Sq} = a${Sq} + 2ab + b${Sq}, so a${Sq} + b${Sq} = ${s*s} − ${2*m} = ${p*p+q*q}.`}),
 pt(2,{A:(p-q)**2,q:`What is (a − b)${Sq}?`,tr:[nv(p*p+q*q,'mid',`“a${Sq} + b${Sq}.” The middle term is missing.`,1),nv(p*p-q*q,'sq',`“a${Sq} − b${Sq}.” That is a different identity.`,1),nv(s*s-2*m,'mid','“Take 2ab from the square.” That only removes the middle term.'),nv(p-q,'stop','“That is a − b.” It has to be squared.')],
  e:`(a − b)${Sq} = a${Sq} + b${Sq} − 2ab = ${p*p+q*q} − ${2*m} = ${(p-q)**2}. In one step: (a + b)${Sq} − 4ab.`}),
 pt(2,{A:p*p-q*q,q:`What is a${Sq} − b${Sq}?`,tr:[nv((p-q)**2,'sq',`“The same as (a − b)${Sq}.” Try it with 3 and 1.`,1),nv(s*(p-q)**2,'stop','“Multiply the two answers.” Take the square root first.',1),nv(-(p*p-q*q),'sgn','“It could be negative.” a is bigger than b.'),nv(s-(p-q),'dir','“Subtract them.” The two factors are multiplied.')],
  e:`a − b is the positive root of ${(p-q)**2}, which is ${p-q}. Then (a + b)(a − b) = ${s} × ${p-q} = ${p*p-q*q}.`}),
 pt(2,{A:m-h*s+h*h,q:`What is (a − ${h})(b − ${h})?`,tr:[nv(m+h*h,'mid','“Multiply the ends.” The middle terms are lost.',1),nv(m-h*s-h*h,'sgn',`“−${h} times −${h} is negative.” Two minuses make a plus.`,1),nv(m-h*h,'mid',`“ab, and take away ${h*h}.”`),nv(m-2*h+h*h,'one',`“Take ${h} away twice.” Each letter is multiplied by ${h}.`)],
  e:`Expand: ab − ${h}(a + b) + ${h*h} = ${m} − ${h*s} + ${h*h} = ${M(m-h*s+h*h)}.`})]});
big('v4',()=>{let a,b,p,q,r,x;do{[a,b]=cop(2,6);x=RR(4,18);q=RR(2,9);p=RR(2,9);r=RR(1,8)}while(p==q||(x+q)%a||(x-r)%b||x<=r);const u=RR(3,7),y=a*u-q,D=(x+q)/a-(x-r)/b,E=fr(fp([1,p+q,p*q]),`${a}x + ${a*p}`);return y<1||D<1?null:[
 `This question is about the fraction E = ${E}.`,
 pt(0,{q:'Simplify E.',f:x=>(x+q)/a,ok:[c(fr(`x + ${q}`,a),x=>(x+q)/a)],tr:[t(fr(`x + ${p}`,a),'slip','“One bracket cancels.” Cancel the one that is on the bottom too.',x=>(x+p)/a,1),t(fr(`x${Sq} + ${q}`,a),'cut','“Cross out the parts that look alike.” They are only added.',x=>(x*x+q)/a,1),t(`x + ${q}`,'part',`“The bracket cancels.” The ${a} is still at the bottom.`,x=>x+q),t(fr(`x + ${p+q}`,a),'cut','“Divide the first terms.”',x=>(x+p+q)/a)],
  none:none(NC,0,'“Everything is added.” Factorise the top and the bottom first.'),e:`${fr(`(x + ${p})(x + ${q})`,`${a}(x + ${p})`)}: the bracket x + ${p} cancels and ${fr(`x + ${q}`,a)} is left.`}),
 pt(0,{q:'For which value of x does the <b>original</b> fraction E have no value?',ok:[c('x = −'+p)],tr:[t('x = −'+q,'zero','“It makes the top 0.” A top of 0 is allowed.',null,1),t('x = '+p,'sgn','“Copy the number from the bracket.” Put it in and see.',null,1),t('x = 0','zero','“Zero is always the problem.” Put 0 in for x.'),t('It always has a value','stop','“After simplifying, the x at the bottom is gone.” Look at the original.')],
  e:`The bottom is ${a}(x + ${p}). It is 0 when x = −${p}, even though that bracket cancels afterwards.`}),
 pt(1,{A:y,q:`Solve E = ${u}.`,tr:[nv(u-q,'part',`“Take ${q} away first.” Deal with the ${a} at the bottom first.`,1),nv(a*u+q,'dir',`“Move ${q} across.” It is added, so subtract it.`,1),nv(a*u-p,'slip','“Use the other number.” That bracket has cancelled.'),nv(a*u,'stop',`“Multiply by ${a}.” One more step.`)],
  e:`x + ${q} = ${a} × ${u} = ${a*u}, so x = ${y}.`}),
 pt(1,{A:x,q:`Solve E − ${fr(`x − ${r}`,b)} = ${D}.`,tr:[...[[(D*a*b-b*q+a*r)/(b-a),'sgn',`“−${a} times −${r} is −${a*r}.” Two minuses make a plus.`],[(D-b*q-a*r)/(b-a),'one',`“Multiply the fractions by ${a*b}.” The ${D} is multiplied too.`],[D*a*b-b*q-a*r,'stop','“Collect the numbers.” Now divide by the number of x’s.'],[(D*a*b-q-r)/(b-a),'one','“Multiply the x’s.” The numbers in the brackets are multiplied too.']].filter(v=>Number.isInteger(v[0])).map((v,i)=>nv(v[0],v[1],v[2],i<2?1:0)),nv(x+b,'slip','“Close.” Put it in and check.'),nv(x-a,'slip','“Close.” Put it in and check.'),nv(x+2*a,'slip','“Close.” Put it in and check.')],
  e:`Multiply every term by ${a*b}: ${b}(x + ${q}) − ${a}(x − ${r}) = ${D*a*b}. So ${b}x + ${b*q} − ${a}x + ${a*r} = ${D*a*b}, ${b-a==1?'':b-a}x = ${(b-a)*x} and x = ${x}.`})]});
big('v5',()=>{const m=RR(6,14),n=RR(8,13),D=n*n-4*n-4;return[
 'Pattern n is a square of n × n white tiles with a border of black tiles around it. The border is one tile wide and includes the corners.',
 pt(7,{q:'Which of these give the number of <b>black</b> tiles in pattern n?',multi:1,nk:RR(2,3),nt:3,f:n=>4*n+4,ok:[c('4n + 4',n=>4*n+4),c('4(n + 1)',n=>4*n+4),c(`(n + 2)${Sq} − n${Sq}`,n=>4*n+4)],tr:[t('8n','tryone','“Pattern 1 has 8.” It does, but try pattern 2.',n=>8*n,1),t('4n','part','“Four sides of n.” The corners are missing.',n=>4*n,1),t(`(n + 1)${Sq} − n${Sq}`,'part','“One more tile.” There is one more at both ends.',n=>2*n+1),t('4(n + 2)','one','“Four sides of n + 2.” Each corner is counted twice.',n=>4*n+8)],
  e:'The big square has n + 2 tiles on each side: (n + 2)'+Sq+' − n'+Sq+' = 4n + 4 = 4(n + 1). Pattern 1 has 8 and pattern 2 has 12.'}),
 pt(1,{A:m*m,q:`A pattern has ${4*m+4} black tiles. How many <b>white</b> tiles does it have?`,tr:[nv(m,'stop','“That is n.” There are n × n white tiles.',1),nv((m+1)**2,'part','“Divide by 4 and square.” The corners have to go first.',1),nv((m+2)**2,'read','“The whole square.” The question asks for the white ones.'),nv(4*m,'stop','“Take the corners away.” That is still black tiles.')],
  e:`4n + 4 = ${4*m+4} gives n = ${m}. White tiles: ${m}${Sq} = ${m*m}.`}),
 pt(2,{q:'How many <b>more tiles in total</b> does pattern n + 1 have than pattern n?',f:n=>2*n+5,ok:[c('2n + 5',n=>2*n+5)],tr:[t('2n + 1','part','“Only the white ones.” The border grows too.',n=>2*n+1,1),t('4','part','“Only the black ones.” The white square grows too.',()=>4,1),t('5','mid','“The squares cancel, and the numbers leave 5.” The middle terms do not cancel.',()=>5),t('4n + 8','stop','“The next border.” That is all of its black tiles.',n=>4*n+8)],
  e:`(n + 3)${Sq} − (n + 2)${Sq} = (n${Sq} + 6n + 9) − (n${Sq} + 4n + 4) = 2n + 5.`}),
 pt(2,{A:n,q:`One pattern has ${D} <b>more white tiles than black</b> tiles. Which pattern is it? (n = ?)`,tr:[nv(n-4,'sgn','“That is the number in the other bracket.” Check it with the tiles.',1),nv(n+4,'slip','“Four more.” Count the tiles in that pattern.',1),nv(n-2,'slip','“About the root.” Count the tiles in that pattern.'),nv(n+1,'slip','“Close.” Count the tiles in that pattern.'),nv(D/4,'dir','“Divide by 4.” The white tiles are a square.')].filter(o=>Number.isInteger(o.f())),
  e:`n${Sq} − (4n + 4) = ${D}, so n${Sq} − 4n − ${D+4} = 0 and (n − ${n})(n + ${n-4}) = 0. n can’t be negative, so n = ${n}.`})]});
big('v6',()=>{const b=RR(1,5),a=b+RR(2,9-b),D=a-b,s=a+b;return[
 'A two-digit number has tens digit a and units digit b, and a is bigger than b. Turn the digits around to make a second number.',
 pt(7,{q:'Which of these are equal to <b>first number − second number</b>?',multi:1,nk:2,nt:3,ok:[c('9(a − b)'),c('9a − 9b'),c('10a + b − (10b + a)')],tr:[t('10a + b − 10b + a','sgn','“Take away the second one.” It needs a bracket: the minus works on both terms.',null,1),t('ab − ba','side','“Write the digits side by side.” In algebra that is a × b − b × a, which is 0.',null,1),t('a − b','part','“Subtract the digits.” The tens are worth 10 each.'),t('9(a + b)','sgn','“Take 9 out.” Check the second sign.')],
  e:'The numbers are 10a + b and 10b + a. The difference is 10a + b − 10b − a = 9a − 9b = 9(a − b).'}),
 pt(4,{q:'What is certain about <b>first number + second number</b>, for all digits?',ok:[c('It can be divided exactly by 11')],tr:[t('It can be divided exactly by 9','slip','“The same as the difference.” Work the sum out.',null,1),t('It is an even number','tryone','“It worked for one.” Try 21 and 12.',null,1),t('It has two digits','tryone','“Both have two digits.” Try 83 and 38.'),t('Nothing is certain','info','“It depends on the digits.” Use letters and factorise.')],
  e:'10a + b + 10b + a = 11a + 11b = 11(a + b), so it is always 11 times a whole number.'}),
 pt(1,{A:10*a+b,q:`The difference is ${9*D} and the digits add up to ${s}. What is the <b>first</b> number?`,tr:[nv(10*b+a,'letter','“The right digits.” The first number has the bigger digit in front.',1),nv(9*D+s,'read','“Add the two clues.”'),nv(10*D+s,'stop',`“a − b = ${D} and a + b = ${s}.” Find a and b themselves.`,1),nv(10*(a-1)+b+1,'slip','“The digits add up.” Check the difference.'),nv(10*a+b-9,'slip','“Close.” Check both clues.')].filter(o=>o.f()>9&&o.f()<100),
  e:`9(a − b) = ${9*D}, so a − b = ${D}. With a + b = ${s}: 2a = ${s+D}, a = ${a} and b = ${b}.`}),
 pt(2,{q:`Factorise fully: (10a + b)${Sq} − (10b + a)${Sq}`,ok:[c('99(a + b)(a − b)')],tr:[t(`81(a − b)${Sq}`,'sq','“Square the difference.” A difference of squares is something else.',null,1),t('9(a − b)(11a + b)','one','“Add the numbers.” Collect all the a’s and all the b’s.'),t(`99(a − b)${Sq}`,'sgn','“Both brackets are the same.” One is the sum.',null,1),t(`99a${Sq} + 99b${Sq}`,'sgn','“Take 99 out of each.” Check the second sign, and factorise.')],
  e:'Difference of squares: (sum)(difference) = 11(a + b) × 9(a − b) = 99(a + b)(a − b).'})]});
big('v7',()=>{const k=RR(2,4),r=pick([10,12,15]),g=RR(3,8),d0=k+RR(3,9),f=g*d0+r*k,R=r+g,d1=k+RR(6,15),C=f+r*(d1-k),n=f-r*k;return[
 `A taxi charges ₹${f} for a trip of up to ${k} km. After that, every extra km costs ₹${r}. C is the cost in ₹ of a trip of d km, where d is more than ${k}.`,
 pt(7,{q:'Which formulas for C are right?',multi:1,nk:2,nt:3,f:d=>f+r*(d-k),ok:[c(`C = ${f} + ${r}(d − ${k})`,d=>f+r*(d-k)),c(`C = ${r}d + ${n}`,d=>r*d+n)],tr:[t(`C = ${f} + ${r}d`,'read',`“${f} plus ${r} for each km.” The first ${k} km are already paid.`,d=>f+r*d,1),t(`C = ${f+r}(d − ${k})`,'order',`“Add ${f} and ${r} first.” ${f} is paid only once.`,d=>(f+r)*(d-k),1),t(`C = ${f} + ${r}d − ${k}`,'one',`“Open the bracket.” The ${k} is multiplied by ${r} too.`,d=>f+r*d-k),t(`C = ${f} − ${r}(d − ${k})`,'sgn','“Take off the first part.” Longer trips cost more.',d=>f-r*(d-k))],
  e:`The extra distance is d − ${k}. C = ${f} + ${r}(d − ${k}) = ${f} + ${r}d − ${r*k} = ${r}d + ${n}.`}),
 pt(1,{q:'Make d the subject.',f:C=>(C-f)/r+k,ok:[c(`d = ${fr(`C − ${f}`,r)} + ${k}`,C=>(C-f)/r+k)],tr:[t(`d = ${fr(`C − ${f}`,r)} − ${k}`,'dir',`“Move ${k} across.” It is subtracted from d, so add it.`,C=>(C-f)/r-k,1),t(`d = ${fr(`C − ${f} + ${k}`,r)}`,'order',`“Add ${k} on the top.” Undo the × ${r} before the − ${k}.`,C=>(C-f+k)/r,1),t(`d = ${fr('C',r)} − ${f} + ${k}`,'part',`“Divide C by ${r}.” The ${f} is divided as well.`,C=>C/r-f+k),t(`d = ${r}(C − ${f}) + ${k}`,'dir',`“Undo with the same operation.” Undo × ${r} with ÷ ${r}.`,C=>r*(C-f)+k)],
  e:`C − ${f} = ${r}(d − ${k}). Divide by ${r}, and then add ${k}.`}),
 pt(6,{A:d1,q:`A trip costs ₹${C}. How long was it, in km?`,tr:[nv(d1-k,'stop',`“Take ${f} away and divide by ${r}.” Those are only the extra km.`,1),nv(d1-2*k,'dir',`“Take ${k} away.” It has to be added.`,1),nv(d1+k,'slip',`“Add ${k} again.” It is only added once.`),nv(d1+1,'slip','“Count one more.” Put it in the formula.')],
  e:`(${C} − ${f}) ÷ ${r} = ${d1-k} extra km. With the first ${k} km: ${d1} km.`}),
 pt(1,{A:d0,q:`Another taxi has no fixed charge. It costs ₹${R} for <b>every</b> km. For which distance do both taxis cost the same? (km)`,tr:[...[[f/g,'read',`“${f} + ${r}d = ${R}d.” The first ${k} km are not charged again.`],[(f+r*k)/g,'sgn',`“Open the bracket: + ${r*k}.” ${r} × −${k} is negative.`]].filter(v=>Number.isInteger(v[0])).map(v=>nv(v[0],v[1],v[2],1)),nv(d0-k,'stop','“Only the extra km.”',1),nv(n,'stop',`“Collect the numbers.” Now divide by ${g}.`),nv(d0+k,'slip',`“Add the first ${k} km.” d already counts them.`),nv(d0+1,'slip','“Close.” Work out both costs.')],
  e:`${r}d + ${n} = ${R}d, so ${n} = ${g}d and d = ${d0}. Check: both cost ₹${R*d0}.`})]});
big('v8',()=>{let d,e,w0,w1,a,b;do{d=10*RR(1,4);e=10*RR(2,6);w0=RR(3,8);w1=w0+RR(1,5);b=(d+2*e)*w1-(d+e)*w0;a=b-(d+e)*w0}while(a<20||a>400||e<=d);const s=a+b,T0=b-a;return[
 `Asha has ₹${a} and saves ₹${d} every week. Ravi has ₹${b} and spends ₹${e} every week. Think about the time after w weeks, while Ravi still has money.`,
 pt(7,{q:'How much do they have <b>together</b> after w weeks, in ₹?',f:w=>s+(d-e)*w,ok:[c(`${s} − ${e-d}w`,w=>s+(d-e)*w)],tr:[t(`${s} + ${e-d}w`,'sgn','“The difference is '+(e-d)+'.” Does the total grow or shrink?',w=>s+(e-d)*w,1),t(`${s} + ${d+e}w`,'sgn','“Add everything.” Ravi’s money goes down.',w=>s+(d+e)*w,1),t(`${s-(e-d)}w`,'like','“Join the terms.” A number and a w term are unlike.',w=>(s-e+d)*w),t(`${s} − ${d+e}w`,'sgn','“Take both away.” Asha’s money goes up.',w=>s-(d+e)*w)],
  e:`(${a} + ${d}w) + (${b} − ${e}w) = ${s} − ${e-d}w.`}),
 pt(3,{q:'How much <b>more</b> does Ravi have than Asha after w weeks, in ₹?',f:w=>T0-(d+e)*w,ok:[c(`${T0} − ${d+e}w`,w=>T0-(d+e)*w)],tr:[t(`${T0} − ${e-d}w`,'sgn',`“−${e}w and + ${d}w.” Asha’s whole amount is taken away, so it is − ${d}w.`,w=>T0-(e-d)*w,1),t(`${T0} + ${d+e}w`,'sgn','“The gap grows.” It gets smaller every week.',w=>T0+(d+e)*w,1),t(`${s} − ${e-d}w`,'dir','“Put them together.” That is the total.',w=>s-(e-d)*w),t(`${d+e}w − ${T0}`,'read','“Asha minus Ravi.” The question asks the other way round.',w=>(d+e)*w-T0)],
  e:`(${b} − ${e}w) − (${a} + ${d}w) = ${b} − ${e}w − ${a} − ${d}w = ${T0} − ${d+e}w.`}),
 pt(1,{A:w0,q:'After how many weeks do they have the <b>same</b> amount?',tr:[...[[T0/(e-d),'sgn',`“The gap closes by ${e-d} a week.” Both changes close it.`],[s/(d+e),'dir','“Use the total.” Use the gap.']].filter(v=>Number.isInteger(v[0])).map(v=>nv(v[0],v[1],v[2],1)),nv(w0+1,'slip','“One more week.” Work out both amounts.'),nv(w0-1,'slip','“One week less.” Work out both amounts.'),nv(2*w0,'slip','“Twice as long.” Work out both amounts.')],
  e:`The gap of ₹${T0} closes by ₹${d+e} each week: ${T0} ÷ ${d+e} = ${w0}. Both have ₹${a+d*w0}.`}),
 pt(1,{A:w1,q:'After how many weeks is the ratio <b>Asha’s money : Ravi’s money</b> equal to <b>2 : 1</b>?',tr:[nv(2*w0,'tryone','“Twice as much, so twice as long.” Work out both amounts.',1),...[[(2*b-a)/(d+e),'one',`“2 × ${b}, and the rest stays.” The ${e}w is doubled too.`],[(2*a-b)/(-2*d-e),'cross','“Double Asha’s money.” Asha already has twice as much.']].filter(v=>Number.isInteger(v[0])&&v[0]>0).map(v=>nv(v[0],v[1],v[2],1)),nv(w0,'stop','“That is when they are equal.” The ratio is 1 : 1 then.',1),nv(w1+1,'slip','“One more week.” Work out both amounts.'),nv(w1+2,'slip','“Two more weeks.” Work out both amounts.')],
  e:`Asha has twice Ravi’s money: ${a} + ${d}w = 2(${b} − ${e}w). So ${d+2*e}w = ${2*b-a} and w = ${w1}. Check: ₹${a+d*w1} and ₹${b-e*w1}.`})]});
/* a "why" for more of the second set. No letters here, because the letter in the question changes. */
const WHY={
f24:why('The last number is positive and the middle one is negative. What does that tell you?','Both numbers are negative',['One is negative and one is positive','sgn'],['Both are positive','sgn']),
f25:why('How can you be sure of your answer?','Multiply it out and check the middle term',['Check only the first and last terms','mid'],['Check that the numbers look familiar','chk']),
f26:why('What should you look for first?','A factor that all the terms share',['Two numbers for the last term','unfin'],['A square number','unfin']),
f28:why('How do you spot a perfect square?','The middle is twice the product of the two roots',['The last number is a square','sq','That alone is not enough.'],['There are three terms','over']),
f33:why('What is the pattern?','A difference of two squares',['A perfect square','sq'],['A common factor','blind']),
f34:why('Why is there no middle term?','The two middle products cancel',['It was forgotten','mid'],['The brackets are the same','sgn']),
c25:why('What can be cancelled?','A bracket that multiplies the whole top and the whole bottom',['Any term that is on the top and the bottom','cut'],['Only the squares','cut']),
m23:why('Why can each bracket be set to 0?','A product is 0 only if one of its factors is 0',['Brackets are always 0','zero'],['Both must be 0 at the same time','zero']),
c19:why('When can something on the top of one fraction cancel with the bottom of the other?','When the fractions are multiplied',['When the fractions are added','cut'],['Always','cut']),
c20:why('What is dividing by a fraction the same as?','Multiplying by that fraction upside down',['Multiplying by that fraction','dir'],['Turning the first fraction upside down','cross']),
c22:why('What do fractions need before you add them?','The same bottom',['The same top','add'],['Nothing, just add across','add']),
c24:why('How do you divide powers of the same letter?','Subtract the powers',['Divide the powers','dir'],['Add the powers','dir']),
m18:why('What is divided in the last step?','The whole of the other side',['Only the last term','part'],['Only the first term','part']),
m19:why('What is a good first step?','Multiply every term by a number both bottoms go into',['Add the two bottoms','add'],['Multiply only the first fraction','one']),
m21:why('Why can a square have two solutions?','A number and its opposite have the same square',['Every equation has two','info'],['There are two sides','bal']),
f18:why('What does a negative last number tell you?','The two numbers have different signs',['Both numbers are negative','sgn'],['The bigger one is negative','sgn']),
f19:why('Which power of a letter do they share?','The smaller one',['The bigger one','over'],['The two powers added','add']),
f22:why('What do you need first for the area?','One side',['The whole perimeter','stop'],['Half of the perimeter','stop']),
f23:why('What happens when you swap a subtraction?','The sign changes',['Nothing changes','sgn'],['The answer becomes 0','slip']),
s17:why('How is a change worked out?','End − start',['Start − end','dir'],['End + start, always','sgn']),
s19:why('What do two opposites add up to?','0',['1','slip'],['Twice the first one','slip']),
s20:why('Which one is written first?','The one you take away from',['The one that is said first','read'],['It makes no difference','bal']),
p18:why('The discount is a part of what?','The full price of everything you take',['The amount you pay','base'],['The price of one item','base']),
p19:why('Why are the two percentages different?','They are taken of different amounts',['One goes up and one goes down','pile'],['They are not different','pile']),
p20:why('How can you compare the offers?','Turn both into rupees',['Compare the two numbers as they are','base'],['Percentages are always better','base']),
p22:why('Which mangoes were paid for?','All of them, also the rotten ones',['Only the good ones','read'],['Only the rotten ones','read']),
b18:why('Three negative numbers multiplied give…','A negative number',['A positive number','sgn'],['It depends on their size','sgn']),
b19:why('How should you treat a new sign?','Follow its rule exactly, in order',['Treat it as multiplying','read'],['Swap the numbers if it is easier','letter']),
b20:why('In which order do you work?','Find the value the next formula needs',['Use the same value everywhere','letter'],['Start with the last formula','order']),
b22:why('What happens when you square a number between 0 and 1?','It gets smaller',['It gets bigger','tryone'],['It stays the same','tryone']),
x20:why('What is average speed?','Total distance ÷ total time',['The middle of the two speeds','pile'],['The two speeds added','add']),
x21:why('What stays the same?','The total amount of work',['The number of days','read'],['The days for each painter','dir']),
x23:why('How do gaps and trees compare?','There is one more tree than gaps',['There are equally many','stop'],['There is one more gap than trees','dir']),
x26:why('How many sides go into the perimeter?','All four',['One length and one width','stop'],['Only the two longer ones','part']),
x28:why('What do the angles of a triangle add up to?','180°',['360°','read'],['90°','read']),
c12:why('How can you check it?','Divide both terms on the top by the bottom',['Divide only the first term','cut'],['Add the numbers','dir']),
c13:why('What should you check first?','Whether every term on the top has the letter as a factor',['Whether the top has a square in it','cut'],['Whether there is a plus sign','blind']),
c14:why('What makes a fraction have no value?','Its bottom is 0',['Its top is 0','zero','0 ÷ 5 is 0, which is a value.'],['Its bottom is negative','sgn']),
c16:why('What should you do first?','Factorise the top and the bottom',['Cancel the first terms','cut'],['Subtract the bottom from the top','dir']),
c18:why('Why is multiplying both allowed?','It is the same as multiplying by 1',['You can do anything to both','cut'],['It makes the fraction bigger','bal']),
m10:why('What really happens when a term “moves”?','The same thing is added to or subtracted from both sides',['It jumps over and keeps its sign','dir'],['It is multiplied by the other side','dir']),
m11:why('How do you know what to undo first?','Undo the last thing that was done',['Undo whatever is closest to the letter','order'],['Undo multiplying before anything else','order']),
m13:why('What keeps an equation the same?','Doing the same to every term on both sides',['Changing one term on each side','one'],['Making the numbers smaller','bal']),
m14:why('How do two equal fractions compare?','Top and bottom are multiplied by the same number',['The same number is added to both','add'],['When one grows, the other shrinks','cross']),
f12:why('Where does the middle term come from?','From two equal products added together',['From squaring the number','sq'],['From the number in the bracket, once','mid']),
f13:why('How do you get a side from an area?','Divide the area by the other side',['Subtract the other side','dir'],['Take half of the area','dir']),
f14:why('When a whole term is taken out as a factor, what does it leave?','1',['0','slip','“Nothing is left.” A number divided by itself is 1.'],['Itself','slip']),
s10:why('What decides the final sign?','Whether the number of minuses is odd or even',['Many minuses always make a plus','sgn'],['Only the first minus counts','sgn']),
s12:why('How can you check your answer?','Open the bracket and change every sign inside',['Open the bracket and change the first sign','sgn'],['Open the bracket and keep the signs','sgn']),
s14:why('Why does the second top need a bracket?','The minus works on all of it',['Fractions always need brackets','sgn'],['So that it is done first','order']),
s15:why('What is done first?','The multiplication',['The first subtraction','order'],['Everything from left to right','order']),
p11:why('What does each sale give towards the rent?','Selling price − cost of making it',['The whole selling price','stop'],['Selling price + cost of making it','dir']),
p12:why('The discount is a percentage of what?','The marked price',['The cost price','base'],['The profit','base']),
p13:why('How do you compare two profits fairly?','Work out each one as a part of its own cost',['Compare the rupees','base'],['Compare the cost prices','base']),
p15:why('With a loss, how do the prices compare?','The cost is more than the selling price',['The selling price is more than the cost','dir'],['They are equal','stop']),
b12:why('How do you run the machine backwards?','Last step first, with the opposite operations',['First step first, with the opposite operations','order'],['Last step first, with the same operations','dir']),
b13:why('How many pairs must a rule fit?','All of them',['The first one','tryone'],['Most of them','tryone']),
b14:why('What does subtracting a negative do?','It adds',['It takes away more','sgn'],['Nothing','sgn']),
b16:why('What is the clever step?','See the known sum as one piece',['Guess the value of each letter','info'],['Join the two letters into one term','like']),
x1:why('What is the area left?','Big square − small square',['The square of the difference of the sides','sq'],['The difference of the edges','stop']),
x2:why('What happens to their ages?','Both go up by the same amount',['Only the daughter gets older','part'],['The mother stays the same number of times older','read']),
x3:why('How can you be sure for every number?','Use a letter and simplify',['Try two or three numbers','tryone','That is a good hint, but not a proof.'],['You can’t be sure','info']),
x4:why('How many children are there?','The total minus the adults',['The same as the adults','letter'],['The total','read']),
x6:why('How can you test a rule quickly?','Try it on more than one of the pictures',['Try it on the first picture only','tryone'],['See if it contains the right numbers','tryone']),
x7:why('Who gets the profit added?','Every box',['Only one box','one'],['Only the last box','one']),
x9:why('When is a clue enough on its own?','When only one value fits it',['When it has an equals sign','info'],['When it has only one letter','info','A square can have two answers.']),
x10:why('How is the area found?','Side × side',['Add the four sides','stop'],['Side × 2','sq']),
x11:why('What does the bottom of the average divide?','The whole total',['Only the letters','part'],['Only the numbers','part']),
x12:why('What does the equals sign say here?','The two totals are equal',['The two letters are equal','bal'],['The two numbers are equal','bal']),
x15:why('What goes at the bottom of the fraction?','The whole class',['Only the girls','read'],['Only the boys','read'])};
T.forEach(q=>{const w=WHY[q.id];if(w){const f=q.fn;q.fn=()=>{const o=f();if(!o.r)o.r=mk({q:'',fix:1,r:w}).r;return o}}});
return T})();
