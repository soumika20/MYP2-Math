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
/* a "why" for more of the second set. No letters here, because the letter in the question changes. */
const WHY={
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
