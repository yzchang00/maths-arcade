/* ---------- Sec 1 · Prime Bouncer: prime and composite numbers ----------
   A queue outside the "PRIMES ONLY" club. Each guest steps forward and hands over a card with its name (a number).
   Let it in or turn it away. Right: a prime jumps for joy and goes in; a composite walks off sad.
   Wrong: a composite sneaks in and gets kicked out (or a real prime is turned away), the manager scolds you, and a NEW guest
   comes forward. There is no second try: the round is only complete when you get a guest right. Help (equal rows, divisibility
   tests, a nudge) is only shown when the pupil asks for a hint. Round types follow the usual mistakes:
   warm-up · 1 and 2 · odd impostors · numbers ending in 1, 3, 7, 9 · the 7 trap · big numbers · squares of primes · mixed. */
document.head.insertAdjacentHTML('beforeend',`<style>
.pbscene{position:relative;height:250px;max-width:760px;margin:0 auto;width:100%;border:3px solid #16233a;border-radius:18px;overflow:hidden;background:linear-gradient(#2b2560 0 62%,#3b3247 62%);--g:64px}
@media (max-width:600px){.pbscene{height:220px;--g:50px}}
.pbdoor{position:absolute;right:3%;bottom:38%;width:16%;min-width:64px;height:40%;background:#0e0b1f;border:4px solid #d4af37;border-bottom:0;border-radius:40px 40px 0 0;box-shadow:inset 0 0 22px #ffb81f55}
.pbneon{position:absolute;right:1%;top:4%;font:700 clamp(13px,3.2vw,19px) var(--display);letter-spacing:.1em;color:#ffd257;text-shadow:0 0 6px #ffb81f,0 0 16px #ff8a3d;border:2.5px solid #ffd257;border-radius:10px;padding:1px 10px;box-shadow:0 0 12px #ffb81f88}
.pbmgr{position:absolute;right:21%;bottom:30%;width:calc(var(--g)*1.05)}.pbmgr svg{width:100%;height:auto}
.pbsay{position:absolute;left:22%;top:5%;max-width:min(48%,300px);background:#fff;color:#16233a;border:2.5px solid #16233a;border-radius:14px;padding:5px 10px;font:800 13px/1.3 var(--body);box-shadow:3px 3px 0 #16233a;opacity:0;transform:scale(.8);transition:.2s;z-index:13}
.pbsay.on{opacity:1;transform:none}.pbsay.mad{background:#ffe1dc;border-color:#c2410c}
.pbguy{position:absolute;bottom:14%;left:2%;width:var(--g);transition:left .9s ease,bottom .5s ease,opacity .5s,transform .5s;z-index:3}
.pbguy svg{width:100%;height:auto;display:block}.pbguy.wait{opacity:.85;filter:saturate(.7)}
.pbguy .m,.pbguy .e2,.pbguy .tear{display:none}.pbguy .m0{display:inline}
.pbguy.happy .m0{display:none}.pbguy.happy .m1{display:inline}.pbguy.happy .e1{display:none}.pbguy.happy .e2.hp{display:inline}
.pbguy.sad .m0{display:none}.pbguy.sad .m2{display:inline}.pbguy.sad .tear{display:inline}
.pbguy.sly .m0{display:none}.pbguy.sly .m3{display:inline}.pbguy.sly .e1{display:none}.pbguy.sly .e2.sl{display:inline}
.pbguy.p1 .m0,.pbguy.p2 .m0,.pbguy.p3 .m0{display:none}.pbguy.p1 .m4,.pbguy.p1 .br1{display:inline}.pbguy.p2 .m2,.pbguy.p2 .br2{display:inline}
.pbguy.p3 .m5,.pbguy.p3 .br2,.pbguy.p3 .rage,.pbguy.p3 .fume{display:inline}.pbguy.p2{animation:pbtap .55s ease-in-out infinite}.pbguy.p3{animation:pbfume .16s linear infinite}
@keyframes pbtap{50%{transform:translateY(-4px)}}@keyframes pbfume{25%{transform:translateX(-2px) rotate(-3deg)}75%{transform:translateX(2px) rotate(3deg)}}
.pbguy.storm{transition:left 1.1s cubic-bezier(.5,0,.8,.6),opacity .5s}
.pbmgr.scold{animation:pbscold .5s ease 3}.pbmgr.scold:after{content:'💦';position:absolute;right:-6px;top:-4px;font-size:18px;animation:pbsweat 1.4s ease both}
@keyframes pbscold{30%{transform:scale(.88) rotate(-5deg)}70%{transform:scale(.9) rotate(5deg)}}@keyframes pbsweat{from{opacity:0;transform:translateY(-6px)}30%{opacity:1}to{opacity:0;transform:translateY(14px)}}
.pbguy.jump{animation:pbjump .45s ease 2}.pbguy.tip{animation:pbtip .3s ease-in-out infinite}
.pbguy.kick{transition:left .7s cubic-bezier(.2,.8,.3,1),bottom .7s ease,transform .7s;transform:rotate(-540deg) scale(.8)}
@keyframes pbjump{50%{transform:translateY(-34px)}}@keyframes pbtip{50%{transform:translateY(-5px) rotate(-4deg)}}
.pbcard{position:absolute;left:50%;top:6%;color:#16233a;transform:translateX(-50%) scale(.3) rotate(-12deg);opacity:0;transition:left .6s ease,top .6s ease,transform .55s cubic-bezier(.3,1.4,.5,1),opacity .2s;transform-origin:50% 50%;background:#fff;border:3px solid #16233a;border-radius:14px;padding:4px 16px 6px;text-align:center;box-shadow:4px 4px 0 #ff8a3d;z-index:12;min-width:118px}
.pbcard.on{opacity:1;transform:translateX(-50%) scale(1) rotate(-3deg)}.pbcard.hand{opacity:1;transform:translateX(-50%) scale(.2) rotate(12deg)}.pbcard.give{opacity:1;transform:translateX(-50%) scale(.26) rotate(-10deg)}.pbmgr.pbhop{animation:pbjump .4s ease}.pbcard span{display:block;font:800 11px var(--body);letter-spacing:.1em;text-transform:uppercase;color:#5b6475}.pbcard b{font:700 clamp(2rem,8vw,2.8rem)/1.05 var(--display);color:#16233a}
.pbboom{position:absolute;font-size:34px;z-index:14;left:78%;bottom:40%;animation:pbboom .6s ease both}@keyframes pbboom{0%{transform:scale(.2);opacity:0}40%{transform:scale(1.4);opacity:1}100%{transform:scale(1);opacity:0}}
.pbask{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;justify-items:center;text-align:center}.pbask .qt{margin:0}
.pbbtns{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:520px}.pbbtns .btn{font-size:1.15rem;padding:12px}
.pbwrong{background:#ffe9e4;color:#16233a;border:2.5px solid #c2410c;border-radius:14px;padding:10px 14px;max-width:620px;font:600 15px/1.5 var(--body);text-align:left;display:grid;gap:6px}.pbwrong b{color:#16233a}.pbwrong .pbwhy{background:#fff;border-radius:10px;padding:8px 10px;border:2px solid #f3c1b6}.pbwrong .pbfac{font-weight:800;color:#5f50ec}
.pbhintbox{background:var(--bg);color:var(--ink);border-left:5px solid #ffd257;border-radius:10px;padding:8px 12px;max-width:620px;font:600 14px/1.45 var(--body);text-align:left;width:100%;box-sizing:border-box}
.pbtiles{display:grid;gap:8px;justify-items:center;margin-top:6px}.pbtiles svg{width:100%;max-width:440px;height:auto;display:block;background:#eef6ff;border:2.5px solid #2c3446;border-radius:12px}
.pbctl{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}.pbctl .btn{min-height:34px;padding:4px 10px;font-size:13px}.pbctl .btn[aria-pressed="true"]{background:var(--ink);color:var(--bg)}
.pbmsg{font:800 14px var(--body);text-align:center;margin:0}
.pbev{display:grid;gap:8px;justify-items:center;width:100%;max-width:640px}.pbev .qt{margin:0}.pbst{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.pbst .btn{min-width:66px;font-size:1.05rem;padding:8px 10px}.pbst .btn.ok{background:#45d08a;color:#16233a;border-color:#16233a}.pbst .btn.tried{opacity:.55}.pbst .btn.need{box-shadow:0 0 0 3px #ffd257}
.pblog{display:grid;gap:4px;font:700 15px/1.45 var(--body);text-align:left;width:100%}.pblog .y{color:#0b968b}.pblog .n{color:#c2410c}.pblog .i{color:var(--ink)}
.pbsc{margin-top:6px}.pbsc summary{cursor:pointer;font-weight:800;color:#5f50ec}.pbsc p{margin:4px 0}
.pbgsay{position:absolute;right:88%;top:30%;width:max-content;max-width:min(165px,42vw);background:#fff;color:#16233a;border:2.5px solid #16233a;border-radius:12px;padding:4px 9px;font:800 12px/1.3 var(--body);text-align:center;z-index:20;transform-origin:100% 50%;animation:pbgpop .3s cubic-bezier(.3,1.5,.5,1) both}
.pbgsay:after{content:'';position:absolute;left:100%;top:50%;margin-top:-7px;border:7px solid transparent;border-left-color:#16233a}.pbgsay.mad{background:#ffe1dc;border-color:#c2410c}.pbgsay.mad:after{border-left-color:#c2410c}
@keyframes pbgpop{from{opacity:0;transform:scale(.5)}}
@media (max-width:600px){.pbgsay{right:auto;left:50%;top:auto;bottom:80%;max-width:150px;font-size:11px;transform:translateX(-50%);transform-origin:50% 100%;animation:none}
 .pbgsay:after{left:50%;top:100%;margin-top:0;margin-left:-7px;border-left-color:transparent;border-top-color:#16233a}.pbgsay.mad:after{border-left-color:transparent;border-top-color:#c2410c}}
.svg{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px;width:100%;max-width:440px}.svg span{display:grid;place-items:center;aspect-ratio:1;border:1.5px solid var(--line,#c9cfdb);border-radius:6px;font:800 clamp(10px,2.6vw,14px) var(--body);cursor:pointer;background:var(--surface);color:var(--ink);position:relative;transition:background .25s,opacity .25s}
#svWP{grid-template-columns:1fr!important}
.svg span.x{opacity:.35;text-decoration:line-through;cursor:default}.svg span.now{background:#ffd6d2}.svg span.pr{background:#ffd257;color:#16233a;border-color:#b07d00;opacity:1;text-decoration:none}
.pbnote{background:#fff3cc;color:#16233a;border:2px solid #ffb81f;border-radius:12px;padding:6px 10px;font:600 14px/1.4 var(--body);margin:6px 0 0}
.pbpat{display:flex;align-items:center;gap:8px;width:100%;max-width:520px;font:800 14px var(--body)}.pbpat i{flex:1;height:14px;border:2.5px solid var(--ink);border-radius:99px;overflow:hidden;background:var(--surface)}
.pbpat b{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ef5240,#ffd257 40%,#45d08a)}.pbpat b.out{background:#ef5240}.pbpat span{white-space:nowrap}
.pbcards{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:8px;width:100%;max-width:620px}
.pbgc{display:grid;justify-items:center;gap:2px;background:#fff;color:#16233a;border:3px solid #16233a;border-radius:14px;padding:8px 6px;cursor:pointer;box-shadow:3px 3px 0 #ff8a3d;font-family:var(--body)}
.pbgc span{font:800 10px var(--body);letter-spacing:.08em;text-transform:uppercase;color:#5b6475}.pbgc b{font:700 clamp(1.4rem,6vw,2rem)/1.1 var(--display)}.pbgc em{font:800 13px var(--body);font-style:normal;color:#c2410c}
.pbgc[aria-pressed="true"]{background:#e3fbef;box-shadow:3px 3px 0 #0b968b;border-color:#0b968b}.pbgc[aria-pressed="true"] em{color:#0b7a6f}.pbgc:disabled{opacity:.8;cursor:default}
@media (max-width:600px){.pbcard{min-width:96px;padding:3px 12px 5px}.pbsay{left:3%;max-width:58%}.pbneon{font-size:12px;padding:1px 6px}}
</style>`);
const PBP=n=>{const ps=[];for(let p=2;p*p<=n;p++)if(isPrime(p))ps.push(p);return ps}; /* primes you must test for n */
const pbSmall=n=>{for(let d=2;d*d<=n;d++)if(n%d===0)return d;return n};
const pbFactors=n=>{const f=[];for(let d=1;d<=n;d++)if(n%d===0)f.push(d);return f};
const pbList=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const PBCOL=['#ff8a3d','#5f50ec','#0b968b','#e0559a','#3aa0ff','#ffb81f','#45d08a'];
/* a guest: a round blob with a face. Expressions are switched with classes: happy, sad, sly */
const PBHATS=['',
 '<path d="M28 16 L40 -18 L52 16Z" fill="#ff5fa2" stroke="#16233a" stroke-width="2.5"/><circle cx="40" cy="-18" r="4" fill="#ffd257" stroke="#16233a" stroke-width="2"/><path d="M33 4 l14 0 M31 10 l18 0" stroke="#ffd257" stroke-width="2.5"/>',
 '<rect x="24" y="-12" width="32" height="26" rx="3" fill="#16233a"/><rect x="16" y="11" width="48" height="6" rx="3" fill="#16233a"/><rect x="24" y="4" width="32" height="5" fill="#ef5240"/>',
 '<path d="M24 14 L26 -6 L33 6 L40 -10 L47 6 L54 -6 L56 14Z" fill="#ffd257" stroke="#16233a" stroke-width="2.5"/><circle cx="40" cy="2" r="2.5" fill="#ef5240"/>',
 '<ellipse cx="40" cy="14" rx="30" ry="6" fill="#45d08a" stroke="#16233a" stroke-width="2.5"/><path d="M26 14 q14 -30 28 0" fill="#45d08a" stroke="#16233a" stroke-width="2.5"/><path d="M52 6 q10 -10 4 -16" stroke="#ff8a3d" stroke-width="3" fill="none"/>'];
const PBGLASS='<g><rect x="20" y="33" width="17" height="12" rx="5" fill="#16233a"/><rect x="43" y="33" width="17" height="12" rx="5" fill="#16233a"/><path d="M37 38 h6" stroke="#16233a" stroke-width="3"/><path d="M23 36 l5 0" stroke="#fff" stroke-width="2" opacity=".6"/></g>';
const PBBOW='<path d="M32 78 l8 4 l-8 4z M48 78 l-8 4 l8 4z" fill="#ef5240" stroke="#16233a" stroke-width="2"/><circle cx="40" cy="82" r="2.5" fill="#16233a"/>';
/* a guest: a round blob with a face. Expressions are switched with classes: happy, sad, sly. outfit 1-4 adds a costume */
const pbGuySvg=(c,o)=>`<svg viewBox="0 -24 80 120" aria-hidden="true"><ellipse cx="40" cy="92" rx="22" ry="4" fill="#000" opacity=".25"/>
 <rect x="24" y="74" width="10" height="16" rx="5" fill="#16233a"/><rect x="46" y="74" width="10" height="16" rx="5" fill="#16233a"/>
 <rect x="8" y="14" width="64" height="66" rx="30" fill="${c}" stroke="#16233a" stroke-width="3"/>${o?'':'<path d="M40 14 q-4 -10 4 -12" stroke="#16233a" stroke-width="3" fill="none"/>'}
 <g class="e1"><circle cx="29" cy="40" r="5" fill="#16233a"/><circle cx="51" cy="40" r="5" fill="#16233a"/><circle cx="30.5" cy="38.5" r="1.6" fill="#fff"/><circle cx="52.5" cy="38.5" r="1.6" fill="#fff"/></g>
 <path class="e2 hp" d="M23 42 q6 -8 12 0 M45 42 q6 -8 12 0" stroke="#16233a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 <path class="e2 sl" d="M23 40 h12 M45 40 h12 M25 36 l8 3 M55 36 l-8 3" stroke="#16233a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 <path class="m m0" d="M32 56 h16" stroke="#16233a" stroke-width="3.5" stroke-linecap="round"/>
 <path class="m m1" d="M28 52 q12 16 24 0 z" fill="#16233a"/>
 <path class="m m2" d="M30 60 q10 -9 20 0" stroke="#16233a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 <path class="m m3" d="M30 56 q12 6 22 -4" stroke="#16233a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 <path class="m br1" d="M23 31 l11 2 M57 31 l-11 2" stroke="#16233a" stroke-width="3.5" stroke-linecap="round"/>
 <path class="m br2" d="M22 28 l12 6 M58 28 l-12 6" stroke="#16233a" stroke-width="4" stroke-linecap="round"/>
 <path class="m m4" d="M29 57 q3.5 -4 7 0 q3.5 4 7 0 q3.5 -4 7 0" stroke="#16233a" stroke-width="3.2" fill="none" stroke-linecap="round"/>
 <g class="m m5"><rect x="29" y="51" width="22" height="10" rx="3" fill="#fff" stroke="#16233a" stroke-width="3"/><path d="M36 51 v10 M44 51 v10" stroke="#16233a" stroke-width="2"/></g>
 <rect class="m rage" x="8" y="14" width="64" height="66" rx="30" fill="#ef5240" opacity=".38"/>
 <text class="m fume" x="54" y="20" font-size="22">💢</text>
 <path class="tear" d="M52 46 q4 7 0 9 q-4 -2 0 -9z" fill="#7cc8ff"/>${o?(PBHATS[o]||'')+(o%2?PBGLASS:'')+(o>2?PBBOW:''):''}</svg>`;
/* why a number is or isn't prime, aimed at the mistake a pupil probably made */
function pbWhy(n){if(n===0)return '<b>0 is not prime</b> (and not composite either). Every whole number divides 0 (0 = 0 × 5 = 0 × 7…), so 0 has endless factors. A prime must be a whole number <b>greater than 1</b> with exactly two factors.';
  if(n<0)return `<b>${n}</b> is negative. A prime must be a whole number <b>greater than 1</b>, so ${n} is <b>not prime</b>${isPrime(-n)?` (even though ${-n} is)`:''}.`;
  if(n===1)return '1 has only <b>one</b> factor (1 itself). A prime needs exactly <b>two different</b> factors, so 1 is <b>not prime</b>. It is not composite either.';
  if(n===2)return '2 is even, but its only factors are 1 and 2. That is exactly two factors, so <b>2 is prime</b>. It is the only even prime.';
  if(isPrime(n)){const t=PBP(n);return `${n} cannot be divided exactly by ${pbList(t.length?t:[2])}, so its only factors are 1 and ${n}. <b>${n} is prime.</b>${n>50?' Big numbers can be prime too!':''}`}
  const d=pbSmall(n),e=n/d,end=n%10;
  if(d===2)return `${n} is even, so 2 divides it: <b>${n} = 2 × ${e}</b>. It is composite.`;
  if(d===e)return `${n} = <b>${d} × ${d}</b>, so it has three factors: 1, ${d} and ${n}. It is composite.`;
  if(d>=7)return `${n} is odd${[1,3,7,9].includes(end)?` and ends in ${end}`:''}, and 2, 3 and 5 don't divide it${d>7?', nor does 7':''}. But <b>${n} = ${d} × ${e}</b>. Did you try ${d}?`;
  return `Being odd${[1,3,7,9].includes(end)?` or ending in ${end}`:''} is not enough. <b>${n} = ${d} × ${e}</b>, so ${n} is composite.`}
/* the factor list that settles it */
function pbFacts(n){if(n===0)return 'Every whole number is a factor of 0 → not prime';if(n<0)return `${n} is less than 2 → not prime`;const f=pbFactors(n);return `Factors of ${n}: ${pbList(f)} → ${f.length===1?'only <b>one</b> factor, so not prime':f.length===2?'exactly <b>two</b> factors, so prime':`<b>${f.length}</b> factors, so not prime`}`}
/* hint tool: can n guests stand in equal rows? (at least 2 rows, the same number in each) */
function pbRowsTool(el,n){const rmax=Math.min(10,Math.floor(n/2));
  el.innerHTML=`<div class="pbtiles"><div class="pbT"></div><p class="pbmsg" role="status">Tap a number of rows to try.</p><div class="pbctl">${Array.from({length:Math.max(0,rmax-1)},(_,i)=>i+2).map(r=>`<button class="btn" data-r="${r}">${r} rows</button>`).join('')}</div></div>`;
  const pic=r=>{const c=Math.floor(n/r),left=n%r,cols=c+(left?1:0),size=Math.max(10,Math.min(28,Math.floor(400/Math.max(cols,1)),Math.floor(200/r))),g=3,gap=left?size*.5:0,W=cols*(size+g)+g+12+gap,H=r*(size+g)+g+12;let s='';
    for(let row=0;row<r;row++)for(let col=0;col<c;col++)s+=`<rect x="${6+g+col*(size+g)}" y="${6+g+row*(size+g)}" width="${size}" height="${size}" rx="${size*.3}" fill="#0b968b" stroke="#16233a" stroke-width="1.2"/>`;
    for(let k=0;k<left;k++)s+=`<rect x="${6+g+c*(size+g)+gap}" y="${6+g+k*(size+g)}" width="${size}" height="${size}" rx="${size*.3}" fill="#ef5240" stroke="#16233a" stroke-width="1.2"/>`;
    el.querySelector('.pbT').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${n} guests in ${r} rows">${s}</svg>`;
    el.querySelector('.pbmsg').innerHTML=left?`<span style="color:#c2410c">✗ ${r} rows of ${c}, ${left} left over</span>`:`<span style="color:var(--teal)">✓ ${r} equal rows of ${c}: ${r} × ${c} = ${n}</span>`};
  el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{sfx.tap();pic(+b.dataset.r);el.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x===b))})}
/* number pools: [composites, primes] for each round type and level (Core to about 50, Stretch to 100, Challenge to about 200) */
const pbPrimesIn=(a,b)=>{const p=[];for(let n=a;n<=b;n++)if(isPrime(n))p.push(n);return p};
const PBPOOL={
  warm:[[[4,6,8,9,10,12,14,15,16,18,20],[2,3,5,7,11,13,17,19]],[[22,24,25,26,28,30,32,34,35,38,40],[23,29,31,37]],[[42,44,45,46,48,50,52,54,55,56,58,60],[41,43,47,53,59]]],
  odd:[[[9,15,21,25,27],[11,13,17,19,23]],[[33,39,45,51,57,63,69],[41,43,47,53,59,61]],[[111,117,123,129,141,159],[101,103,107,109,113,127]]],
  ends:[[[21,27,33,39,49],[23,29,31,37,41,43,47]],[[51,57,63,69,77,81,87,91,93,99],[53,59,61,67,71,73,79,83,89,97]],[[121,133,143,147,153,161,169,171,177,183,187,189],pbPrimesIn(131,199)]],
  seven:[[[49,77,91],[41,43,47,53]],[[49,77,91],[71,73,79,83,89,97]],[[119,133,161,203,217],pbPrimesIn(127,199)]],
  big:[[[39,45,42,48,50],[41,43,47]],[[85,87,93,95,99],[73,79,83,89,97]],[[171,177,183,185,195],[173,179,181,191,193,197,199]]],
  square:[[[4,9,25,49],[5,7,23,29]],[[9,25,49,81],[37,47,53,59]],[[121,169,49,289],[127,131,163,167]]]};
const PBTYPES=['warm','tiny','odd','ends','seven','big','square','mix'];
function pbNumber(type,T){const seen=ctx.pbSeen=ctx.pbSeen||new Set();
  if(type==='mix')return pbNumber(pick(['odd','ends','seven','big','square']),T);
  if(type==='tiny'){const o=[1,2].filter(x=>!seen.has(x));if(o.length){const n=pick(o);seen.add(n);return n}return pbNumber('warm',0)}
  const [C,P]=PBPOOL[type][T],comp=Math.random()<(type==='warm'||type==='big'?.5:.6);
  let list=(comp?C:P).filter(x=>!seen.has(x));if(!list.length)list=(comp?P:C).filter(x=>!seen.has(x));if(!list.length)list=comp?C:P;const n=pick(list);seen.add(n);return n}
/* the hint ladder for one guest: equal rows → quick tests → a nudge */
function pbHint(n,k){if(n<=0)return {h:['<b>Hint 1:</b> read the house rule: a prime must be a whole number <b>greater than 1</b>.',`<b>Hint 2:</b> is ${n} greater than 1?`,'<b>Hint 3:</b> numbers less than 2 (like 0, 1 and negatives) are never prime.'][Math.min(k,2)]};const ps=PBP(n),dg=String(n).split(''),sum=dg.reduce((a,b)=>a+ +b,0);
  if(k===0)return n<4?{h:`<b>Hint 1:</b> list every factor of ${n}. A prime has <b>exactly two different</b> factors: 1 and itself.`}:{h:`<b>Hint 1:</b> could <b>${n}</b> guests stand in <b>equal rows</b> (at least 2 rows, the same number in every row)? If yes, ${n} is not prime. Try it:`,tool:1};
  if(k===1){const why3=dg.length===2?`${n} = ${dg[0]} tens + ${dg[1]} = ${dg[0]} × 9 + ${dg[0]} + ${dg[1]}. ${dg[0]} × 9 is always a multiple of 3, so only ${dg[0]} + ${dg[1]} = ${sum} decides.`:dg.length===3?`${n} = ${dg[0]} × 99 + ${dg[1]} × 9 + (${dg.join(' + ')}). 99 and 9 are multiples of 3, so only ${dg.join(' + ')} = ${sum} decides.`:'';
    return {h:`<b>Hint 2:</b> divide ${n} by the small primes one at a time: <b>2, 3, 5, 7…</b> If one divides it exactly (no remainder), the guest is not prime.<details class="pbsc"><summary>Shortcuts some teachers use (and why they work)</summary>
      <p><b>÷ 2:</b> the number is even (ends in 0, 2, 4, 6 or 8). Every ten is 2 × 5, so only the last digit matters.</p><p><b>÷ 5:</b> it ends in 0 or 5. Every ten is 2 × 5, so again only the last digit matters.</p>
      ${why3?`<p><b>÷ 3:</b> the digits add up to a multiple of 3. Why? ${why3}${sum%3===0?` ${sum} is a multiple of 3, so 3 divides ${n}.`:` ${sum} is not a multiple of 3, so 3 does not divide ${n}.`}</p>`:''}</details>`}}
  if(n===1)return {h:'<b>Hint 3:</b> how many different factors does 1 have? A prime needs exactly two.'};
  if(n===2||n===3)return {h:`<b>Hint 3:</b> the factors of ${n} are 1 and ${n}. How many is that?`};
  if(!isPrime(n))return {h:`<b>Hint 3:</b> try dividing ${n} by <b>${pbSmall(n)}</b>.`};
  const nx=pbNextP(ps.length?ps[ps.length-1]:1);
  return {h:`<b>Hint 3:</b> factors come in pairs that multiply to ${n}. Because ${nx} × ${nx} = ${nx*nx} is bigger than ${n}, any pair would need a number smaller than ${nx}. So you only need to test ${pbList(ps.length?ps:[2])}. If none of them divide ${n} exactly, it is prime.`}}
const pbNextP=p=>{let q=p+1;while(!isPrime(q))q++;return q};
/* a group for Challenge (3) or the outfit party (4): a mix of primes and look-alikes, all different */
function pbGroup(type,T,size,bonus){const seen=ctx.pbSeen=ctx.pbSeen||new Set(),out=[],add=n=>{if(!out.includes(n)){out.push(n);seen.add(n)}};
  if(bonus){const hi=T===2?199:99,ps=pbPrimesIn(11,hi),cs=[];for(let n=10;n<=hi;n++)if(!isPrime(n)&&n%2&&n%5)cs.push(n);const k=R(1,size-1);
    shuffle(ps).filter(x=>!seen.has(x)).slice(0,k).forEach(add);shuffle(cs).filter(x=>!seen.has(x)).slice(0,size-k).forEach(add);return shuffle(out)}
  if(type==='tiny'){add(pick([0,1]));add(2);add(pick([-2,-3,-5,-7]));return shuffle(out)}
  const trick=Math.random()<.45?pick([0,1,2,-3,-5,-7,-11,-13].filter(x=>!seen.has(x))):undefined;if(trick!==undefined)add(trick);
  let g=0;while(out.length<size&&g++<40){const n=pbNumber(out.length===size-1&&Math.random()<.5?'mix':type,T);add(n)}return shuffle(out)}
/* one round: a guest (or a group) walks up from the moving queue and hands its card(s) to Qubi */
function pbRound(api,o){const T=o.T,size=o.size,nar=innerWidth<600,secs=o.patience||0,bonus=!!o.bonus;
  const st=ctx.pbR={misses:0,hints:0,evid:0,log:[],k:0},base=T>=1||bonus?8:10;
  const lead=bonus?`<p class="qt">🎭 <b>Surprise outfit party!</b> Four guests in costume arrive together, and they are <b>very impatient</b>. Tap every guest who may enter, then press <b>Done</b>.</p>`
    :size>1?`<p class="qt">A group of <b>${size}</b> guests arrives. Tap <b>every</b> guest who may enter (only prime numbers), then press <b>Done</b>.</p><p class="qs">House rule: a prime is a whole number <b>greater than 1</b> with exactly two different factors. Watch out for tricky guests like 0 and negative numbers!</p>`
    :`<p class="qt">You're the bouncer at the <b>PRIMES ONLY</b> club. Check each guest's card. Only <b>prime numbers</b> may enter.</p>`;
  const banner=(api.r0&&!bonus)?(T===1?`<p class="pbnote">⏳ <b>Medium level: guests have a patience bar.</b> Decide quickly for <b>+2 bonus points</b>. Watch their faces: they get crosser as the bar runs down. If it runs out, they storm off, Qubi gets told off, and you'll need to serve another guest.</p>`:T===2?`<p class="pbnote">👥 <b>Challenge level: guests come in groups of 3.</b> Each group has a patience bar: decide quickly for <b>+2 bonus points</b>. If it runs out, the whole group storms off and you'll need to serve another group.</p>`:''):'';
  api.q(lead+banner);
  const W=[[30,20,10,0,-10],[28,18,8,-2,-12]][nar?1:0]; /* queue slots, front of the line first */
  api.body.innerHTML=`<div class="pbscene" id="pbScene"><div class="pbneon">PRIMES ONLY</div><div class="pbdoor"></div><div class="pbmgr">${QUBI.replace('class="qubi"','class="qubi idle"')}</div><div class="pbsay" id="pbSay"></div>
    <div class="pbcard" id="pbCard"><span>🪪 Guest card</span><b id="pbName"></b></div></div>
    <div class="pbask" id="pbAsk"></div>`;
  const scene=$('pbScene'),Q=[];
  const mk=(left,wait)=>{const g=document.createElement('div');g.className='pbguy'+(wait?' wait':'');g.style.left=left+'%';g.innerHTML=pbGuySvg(pick(PBCOL),bonus?R(1,4):0);scene.appendChild(g);return g};
  for(let i=0;i<4;i++){const g=mk(W[i],1);g.style.zIndex=5-i;Q.push(g)}
  const gsay=(t,mad)=>{scene.querySelectorAll('.pbgsay').forEach(x=>x.remove());const gs=st.guys||[];const g=gs[Math.floor((gs.length-1)/2)];if(!g||!t)return;
    const b=document.createElement('div');b.className='pbgsay'+(mad?' mad':'');b.innerHTML=t;g.appendChild(b)};
  const gquiet=()=>scene.querySelectorAll('.pbgsay').forEach(x=>x.remove());
  const say=(t,mad)=>{const x=$('pbSay');if(x){x.innerHTML=t;x.className='pbsay on'+(mad?' mad':'')}};
  const wait=ms=>new Promise(r=>api.later(r,calm?Math.min(ms,150):ms));
  const fronts=size===1?[nar?44:57]:size===3?(nar?[20,36,52]:[36,46,56]):(nar?[2,18,34,50]:[30,40,50,60]);
  let timer=null,t0=0,late=false,moods=[];
  /* faces get crosser as the patience bar runs down: impatient (half gone), annoyed (3/4 gone), fuming (nearly gone) */
  const mood=k=>{(st.guys||[]).forEach(g=>{g.classList.remove('p1','p2','p3');if(k)g.classList.add('p'+k)})};
  const patience=()=>{if(!secs)return;const b=$('pbBar');late=false;b.style.transition='none';b.style.width='100%';b.className='';void b.offsetWidth;b.style.transition=`width ${secs}s linear`;b.style.width='0%';t0=Date.now();
    clearTimeout(timer);moods.forEach(clearTimeout);mood(0);
    moods=[[.5,1,''],[.75,2,size>1?'Come on…':'Come on…'],[.9,3,size>1?'Hurry UP! We\'re leaving soon!':'Hurry UP!']].map(([f,k,t])=>{const id=setTimeout(()=>{if(st.busy||api.answered)return;mood(k);if(t)gsay(t,k===3);if(k===3)sfx.tick&&sfx.tick()},secs*1000*f);ctx.timers.push(id);return id});
    timer=setTimeout(()=>{if(st.busy||api.answered)return;late=true;b.className='out';decide(null)},secs*1000);ctx.timers.push(timer)};
  const stopPat=()=>{clearTimeout(timer);moods.forEach(clearTimeout);const b=$('pbBar');if(b){const w=getComputedStyle(b).width;b.style.transition='none';b.style.width=w}};
  const patUI=()=>secs?`<div class="pbpat" id="pbPat"><span>⏳ ${bonus?'Very impatient!':'Patience'}</span><i><b id="pbBar"></b></i></div>`:'';
  const next=async()=>{if(api.answered)return;gquiet();(st.guys||[]).forEach(g=>g.remove());st.k=0;st.busy=false;late=false;
    const nums=size===1?[pbNumber(o.type,T)]:pbGroup(o.type,T,size,bonus);st.nums=nums;st.pick=new Set();
    $('pbSay').className='pbsay';$('pbCard').className='pbcard';$('pbAsk').innerHTML='';{const q=scene.querySelector('.pbmgr .qubi');if(q){q.classList.remove('oops');q.classList.add('idle')}scene.querySelector('.pbmgr').classList.remove('scold')}
    /* the front of the queue steps up to the door, everyone behind shuffles forward, and new guests join the back */
    const guys=Q.splice(0,size);st.guys=guys;
    guys.forEach((g,i)=>{g.classList.remove('wait');g.style.zIndex=8+i;g.style.bottom='3%';g.style.left=fronts[i]+'%'});
    Q.forEach((g,i)=>{g.style.left=W[i]+'%';g.style.zIndex=5-i});
    while(Q.length<4){const g=mk(-16,1);Q.push(g);await wait(40);g.style.left=W[Q.length-1]+'%';g.style.zIndex=5-Q.length}
    await wait(1000);
    const cd=$('pbCard'),mg=scene.querySelector('.pbmgr');
    for(let i=0;i<size;i++){ /* each guest hands a card to Qubi */
      $('pbName').textContent=nums[i];cd.style.transition='none';cd.style.left=(fronts[i]+(nar?6:4))+'%';cd.style.top='62%';cd.className='pbcard';void cd.offsetWidth;cd.style.transition='';
      cd.className='pbcard hand';await wait(size>1?180:300);cd.style.left=nar?'70%':'76%';cd.style.top='46%';cd.className='pbcard give';await wait(size>1?420:650)}
    mg.classList.remove('pbhop');void mg.offsetWidth;mg.classList.add('pbhop');say(size>1?'Let me see these…':'Let me see…');sfx.tap();await wait(500);$('pbSay').className='pbsay';
    if(size===1&&nums[0]===1)gsay('I\'m 1! I can only be divided by myself… so I\'m prime, right? Let me in!');
    if(size===1){$('pbName').textContent=nums[0];cd.style.left=nar?'40%':'50%';cd.style.top='6%';cd.className='pbcard on';await wait(600);
      $('pbAsk').innerHTML=`${patUI()}<p class="qt">Only prime numbers are allowed. Let <b>${nums[0]}</b> in?</p><div class="pbbtns"><button class="btn" id="pbIn">✅ Let in</button><button class="btn" id="pbOut">🚫 Turn away</button></div>`+hintUI();
      $('pbIn').onclick=()=>decide(true);$('pbOut').onclick=()=>decide(false)}
    else{cd.className='pbcard';
      $('pbAsk').innerHTML=`${patUI()}<p class="qt">Tap the guests who may enter.</p><div class="pbcards" style="--n:${size}">${nums.map((n,i)=>`<button class="pbgc" data-i="${i}" aria-pressed="false"><span>🪪 Guest ${i+1}</span><b>${n}</b><em>🚫 Stays out</em></button>`).join('')}</div>
        <div class="pbbtns" style="grid-template-columns:1fr"><button class="btn primary" id="pbDone">Done ✅</button></div>`+hintUI();
      $('pbAsk').querySelectorAll('.pbgc').forEach(b=>b.onclick=()=>{if(st.busy)return;const i=+b.dataset.i,on=!st.pick.has(i);on?st.pick.add(i):st.pick.delete(i);b.setAttribute('aria-pressed',on);b.querySelector('em').textContent=on?'✅ Let in':'🚫 Stays out';sfx.tap()});
      $('pbDone').onclick=()=>decide(true)}
    $('pbHint').onclick=hint;patience()};
  const hintUI=()=>`<button class="btn" id="pbHint" style="font-size:14px">💡 Hint</button><div id="pbHints" style="display:grid;gap:8px;width:100%;justify-items:center"></div>`;
  const hint=()=>{if(st.k>=3||st.busy||!$('pbHint'))return;const k=st.k;st.k++;st.hints++;ctx.hint=(ctx.hint||0)+1;sfx.tap();const box=document.createElement('div');box.className='pbhintbox';
    if(size===1){const H=pbHint(st.nums[0],k);box.innerHTML=H.h+(H.tool?'<div class="pbrt"></div>':'');$('pbHints').appendChild(box);if(H.tool)pbRowsTool(box.querySelector('.pbrt'),st.nums[0])}
    else{box.innerHTML=k===0?'<b>Hint 1:</b> check each card on its own. A prime is a whole number <b>greater than 1</b> with exactly two different factors. Anything less than 2 stays out.'
      :k===1?'<b>Hint 2:</b> quick tests for each card:<br>'+st.nums.map(n=>n<2?`${n}: less than 2`:`${n}: ${n%2===0?'even':'odd'}, digit sum ${String(n).split('').reduce((a,b)=>a+ +b,0)}${n%10===5||n%10===0?', ends in '+n%10:''}`).join('<br>')
      :'<b>Hint 3:</b><br>'+st.nums.map(n=>n<2?`${n}: not prime (less than 2)`:isPrime(n)?`${n}: test ${pbList(PBP(n).length?PBP(n):[2])}. Do any of them divide it?`:`${n}: try dividing by ${pbSmall(n)}`).join('<br>');$('pbHints').appendChild(box)}
    $('pbHint').textContent=st.k>=3?'No more hints':`💡 Another hint (${3-st.k} left)`;if(st.k>=3)$('pbHint').disabled=true};
  pbQueue.hint=hint; /* Ask Qubi uses the same hints */
  /* EVIDENCE (20 Nov): after a right call, the bouncer proves it to Qubi, so guessing doesn't pay.
     A guest who stays out: tap the test that busts it (a divisor, or "less than 2").
     A single prime guest: run the division tests and decide when you have done enough (stop once prime × itself is bigger than the number). */
  const STAMPS=[[2,3,5,7],[2,3,5,7,11],[2,3,5,7,11,13,17]][T];
  const evPanel=(head)=>{$('pbAsk').innerHTML=`<div class="pbev"><p class="qt">🔍 <b>Prove it to Qubi.</b> ${head}</p><div class="pbst" id="pbSt"></div><div class="pblog" id="pbLog" role="status"></div><div id="pbEvB"></div></div>`};
  const logLine=(t,c)=>{$('pbLog').insertAdjacentHTML('beforeend',`<div class="${c}">${t}</div>`)};
  const bust=(n,who)=>new Promise(done=>{let miss=0;evPanel(`${who}<b>${n}</b> stays out. Which test <b>busts</b> ${n}?`);
    $('pbSt').innerHTML=STAMPS.map(d=>`<button class="btn" data-d="${d}">÷ ${d}</button>`).join('')+`<button class="btn" data-d="lt">Less than 2</button>`;
    const finish=()=>{$('pbSt').querySelectorAll('button').forEach(b=>b.disabled=true);api.later(done,1100)};
    $('pbSt').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.disabled)return;const d=b.dataset.d;
      if(d==='lt'){if(n<2){b.classList.add('ok');sfx.ok();logLine(n===1?'✓ 1 is less than 2. It has only <b>one</b> factor (itself), and a prime needs exactly two.':`✓ ${n} is less than 2. Primes must be whole numbers <b>greater than 1</b>.`,'y');finish()}
        else{b.classList.add('tried');b.disabled=true;sfx.no();miss++;logLine(`❌ ${n} is not less than 2. Try dividing it.`,'n')}return}
      const k=+d;b.disabled=true;
      if(n<2){b.classList.add('tried');logLine(n===0?`0 ÷ ${k} = 0. True for every number, so it doesn't explain much. The real reason: 0 is less than 2.`:`${n} is negative. Negative numbers are out straight away: they are less than 2.`,'i');sfx.tap();return}
      if(n%k===0&&n!==k){b.classList.add('ok');sfx.ok();logLine(`✓ ${n} ÷ ${k} = ${n/k} exactly. So ${n} = ${k} × ${n/k}: <b>busted!</b>`,'y');finish();return}
      b.classList.add('tried');sfx.no();miss++;logLine(`❌ ${n} ÷ ${k} = ${Math.floor(n/k)} remainder ${n%k}. ${k} does not divide ${n} exactly.`,'n');
      if(miss>=3){st.evid=1;const s0=pbSmall(n);logLine(`It's <b>÷ ${s0}</b>: ${n} = ${s0} × ${n/s0}.`,'i');const sb=$('pbSt').querySelector(`[data-d="${s0}"]`);if(sb)sb.classList.add('ok');finish()}})});
  const checks=n=>new Promise(done=>{const need=PBP(n);if(!need.length){done();return}const did=new Set();let early=0;
    evPanel(`Show that nothing splits <b>${n}</b>. Tap the division tests you need, then press <b>Enough checks</b>.`);
    $('pbSt').innerHTML=STAMPS.filter(d=>d<n).map(d=>`<button class="btn${T===0&&need.includes(d)?' need':''}" data-d="${d}">÷ ${d}</button>`).join('');
    if(T===0)$('pbLog').insertAdjacentHTML('beforebegin',`<p class="ptsm">💡 Core level: the tests you need are outlined in yellow.</p>`);
    $('pbEvB').innerHTML=`<button class="btn primary" id="pbEnough">✅ Enough checks: let ${n} in</button>`;
    $('pbSt').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.disabled)return;const k=+b.dataset.d;b.disabled=true;b.classList.add('tried');did.add(k);sfx.tap();logLine(`${n} ÷ ${k} = ${Math.floor(n/k)} remainder ${n%k}. ❌ ${k} is not a factor.`,'i')});
    const end=()=>{$('pbSt').querySelectorAll('button').forEach(b=>b.disabled=true);$('pbEnough').disabled=true;const nx=pbNextP(need[need.length-1]);
      const small=Array.from({length:nx-2},(_,k)=>k+2),comp=small.filter(x=>!isPrime(x));
      logLine(`✓ Enough! Factors come in <b>pairs</b> that multiply to ${n}. If both numbers in a pair were ${nx} or more, they would multiply to at least ${nx} × ${nx} = ${nx*nx}, which is already bigger than ${n}. So one number in any pair would have to be <b>smaller than ${nx}</b>: ${pbList(small)}.${comp.length?` (${pbList(comp)} ${comp.length>1?'are':'is'} made of smaller primes, so ${comp.length>1?'they are':'it is'} already covered.)`:''} You checked those, and none of them divide ${n} exactly. So ${n} has only one factor pair, 1 × ${n}: it is prime.`,'y');sfx.ok();api.later(done,3200)};
    $('pbEnough').onclick=()=>{const miss=need.filter(p=>!did.has(p));if(!miss.length)return end();
      early++;sfx.no();const m=miss[0];
      if(early>=2){st.evid=1;miss.forEach(p=>{did.add(p);const b=$('pbSt').querySelector(`[data-d="${p}"]`);if(b){b.disabled=true;b.classList.add('tried')}logLine(`${n} ÷ ${p} = ${Math.floor(n/p)} remainder ${n%p}. ❌ ${p} is not a factor.`,'i')});return end()}
      logLine(`Not yet: try <b>÷ ${m}</b>. ${n} could still have a factor pair with ${m} in it, like ${m} × something (${m} × ${m} = ${m*m} is not bigger than ${n}).`,'n')}});
  const evidence=async(nums,ins)=>{if(bonus)return;
    if(size===1){const n=nums[0];if(isPrime(n))await checks(n);else await bust(n,'');return}
    for(let i=0;i<nums.length;i++)if(!isPrime(nums[i]))await bust(nums[i],`Guest ${i+1}: `)};
  const decide=async letIn=>{if(api.answered||st.busy)return;st.busy=true;stopPat();if(letIn!==null)gquiet();const quick=secs&&!late&&Date.now()-t0<secs*1000;
    $('pbAsk').querySelectorAll('button').forEach(b=>b.disabled=true);$('pbCard').className='pbcard';
    const nums=st.nums,ins=size===1?[letIn]:nums.map((_,i)=>st.pick.has(i)),timeout=letIn===null;
    if(!timeout)mood(0);
    const wrong=timeout?nums.map((_,i)=>i):nums.map((n,i)=>ins[i]!==isPrime(n)).map((w,i)=>w?i:-1).filter(i=>i>=0);
    if(!wrong.length){ /* everyone judged right: first prove it, then the guests react */
      await evidence(nums,ins);if(api.answered)return;
      nums.forEach((n,i)=>{const g=st.guys[i];g.classList.remove('tip');g.classList.add(isPrime(n)?'happy':'sad');if(isPrime(n))g.classList.add('jump')});
      say(nums.every(n=>!isPrime(n))?'Good call! None of them get in.':pick(['Welcome in, primes!','Perfect door work!','Nice! Only the primes get in.']));await wait(900);
      nums.forEach((n,i)=>{const g=st.guys[i];if(isPrime(n)){g.style.left='84%';g.style.opacity='0'}else g.style.left='-24%'});await wait(800);
      const pts=bonus?0:Math.min(st.misses===0?base+(quick?2:0):st.misses===1?5:2,st.hints||st.evid?6:10);
      const work=nums.map(n=>`${pbWhy(n)}<br><span style="color:#5f50ec;font-weight:800">${pbFacts(n)}</span>`);
      api.done(true,`${size===1?(isPrime(nums[0])?`${nums[0]} is prime, so it's in.`:`${nums[0]} is not prime, so it's out.`):`Primes let in: ${nums.filter(isPrime).join(', ')||'none'}.`}${quick&&!st.misses&&!bonus?' ⏳ +2 speed bonus!':''}${st.misses?` Round complete after ${st.misses} mistake${st.misses>1?'s':''}.`:''}`,[...work,...(st.log.length?['Earlier in this round: '+st.log.join(' ')]:[])],pts);return}
    /* a mistake: no second try. Wrong guests are dealt with, the manager scolds, and new guests come forward */
    st.misses++;ctx.hint=(ctx.hint||0)+1;sfx.no();
    if(!timeout){for(const i of wrong){const g=st.guys[i],n=nums[i];if(ins[i]){g.classList.add('sly','tip');g.style.left='84%';g.style.opacity='.35';st.log.push(`you let in ${n} (not prime).`)}else{g.classList.add('sad');g.style.left='-24%';st.log.push(`you turned away ${n} (prime).`)}}
      say('Hmm…');await wait(1100);
      for(const i of wrong)if(ins[i]){const g=st.guys[i];g.classList.remove('tip');const b=document.createElement('div');b.className='pbboom';b.textContent='💥';scene.appendChild(b);g.style.opacity='1';g.classList.add('kick','sad');g.style.left='-25%';g.style.bottom='60%'}
      nums.forEach((n,i)=>{if(!wrong.includes(i)){const g=st.guys[i];if(ins[i]){g.classList.add('happy');g.style.left='84%';g.style.opacity='0'}else{g.classList.add('sad');g.style.left='-24%'}}});
      const wi=wrong.filter(i=>ins[i]).map(i=>nums[i]),wo=wrong.filter(i=>!ins[i]).map(i=>nums[i]);
      say(wi.length?`Hey! ${pbList(wi.map(n=>'<b>'+n+'</b>'))} ${wi.length>1?'aren\'t':'isn\'t'} prime. You let an impostor in!`:`Wait! ${pbList(wo.map(n=>'<b>'+n+'</b>'))} ${wo.length>1?'ARE':'IS'} prime. You turned away a real member!`,true)}
    else{ /* out of patience: the guests tell Qubi off, then storm off; new guests come forward */
      const mg=scene.querySelector('.pbmgr');mood(3);gsay(bonus?'We\'re leaving! This party is boring!':size>1?'We\'ve waited FOREVER! We\'re going to another club!':'Too slow! I\'m going somewhere else!',true);
      if(mg){mg.classList.remove('scold');void mg.offsetWidth;mg.classList.add('scold');const q=mg.querySelector('.qubi');if(q){q.classList.remove('idle');q.classList.add('oops')}}await wait(1500);
      st.guys.forEach((g,i)=>api.later(()=>{g.classList.add('storm');g.style.left='-26%'},i*150));st.log.push(size>1?'the group ran out of patience and left.':'a guest ran out of patience and left.');await wait(900)}
    qubi('gQ','oops','Do better!');const stg=$('gStage');if(stg){stg.classList.remove('shake');void stg.offsetWidth;stg.classList.add('shake')}await wait(500);
    const why=(timeout?nums.map((_,i)=>i):wrong).map(i=>`<div class="pbwhy"><b>${nums[i]}:</b> ${pbWhy(nums[i])}<div class="pbfac">${pbFacts(nums[i])}</div></div>`).join('');
    if(bonus){api.done(false,timeout?'The costumed guests ran out of patience and left. Here is who was who:':'Not quite! Here is who was who:',nums.map(n=>`${pbWhy(n)} <span style="color:#5f50ec;font-weight:800">${pbFacts(n)}</span>`),0,{noRetry:true});return}
    const head=timeout?(size===1?`<b>${nums[0]}</b> waited too long and stormed off.`:'The group waited too long and stormed off.'):size===1?(ins[0]?`You let <b>${nums[0]}</b> in, but it is not prime.`:`You turned <b>${nums[0]}</b> away, but it is prime.`):`You got <b>${wrong.length}</b> guest${wrong.length>1?'s':''} wrong.`;
    $('pbAsk').innerHTML=`<div class="pbwrong" role="status"><div>${timeout?'😤 <b>Qubi got told off!</b>':'😠 <b>The manager is not happy.</b>'} ${head}${timeout?' Here is who was who:':''}</div>${why}<div><b>You need to do better!</b> This round isn't complete until you get ${size===1?'a guest':'a whole group'} right${timeout?' before the patience bar runs out':''}.</div></div><button class="btn primary" id="pbNext">${size===1?'Next guest →':'Next group →'}</button>`;
    $('pbNext').onclick=()=>{sfx.tap();next()};$('pbNext').focus()};
  next()}
function pbQueue(api,type,T){pbRound(api,{type,T,size:T===2?3:1,patience:T===1?20:T===2?30:0})}
/* ---- Sieve Night (Challenge, last round): the Sieve of Eratosthenes on the club's 100-square guest list ---- */
function pbSieve(api){const sp=[2,3,5,7];let step=0,crossed=new Set([1]);
  api.q(`<p class="qt">🌙 <b>Sieve Night!</b> 100 guests queue at once, far too many to check one by one. Qubi has a trick: cross out the numbers that <b>can't</b> be prime, and the ones left standing are the members.</p>`);
  api.body.innerHTML=`<div class="ptlab2"><h4>🔢 The guest list, 1 to 100</h4><div class="svg" id="svG">${Array.from({length:100},(_,i)=>`<span data-n="${i+1}" class="${i===0?'x':''}">${i+1}</span>`).join('')}</div><p class="ptstat" id="svM" role="status">1 is crossed out already: it is not prime.</p><div id="svB"></div></div>`;
  const cell=n=>$('svG').querySelector(`[data-n="${n}"]`);
  const ask=()=>{if(step>=sp.length)return finale();const p=sp[step];
    $('svB').innerHTML=`<p class="asklab" style="text-align:center">${step===0?'<b>Step 1:</b> tap the first number that is not crossed out.':`<b>Step ${step+1}:</b> tap the next number that is not crossed out.`}</p>`;
    $('svG').querySelectorAll('span').forEach(c=>c.onclick=()=>{if(api.answered)return;const n=+c.dataset.n;if(crossed.has(n)||c.classList.contains('pr'))return;
      if(n!==p){sfx.no();$('svM').innerHTML=`<span class="n">Not that one: ${n<p?'':'there is a smaller number still standing. '}Look for the <b>first</b> number not crossed out.</span>`;return}
      sfx.ok();c.classList.add('pr');$('svG').querySelectorAll('span').forEach(x=>x.onclick=null);
      $('svM').innerHTML=`<span class="y">✓ ${p} is prime: nothing smaller (except 1) divides it.</span> Every other multiple of ${p} has ${p} as a factor, so none of them can be prime.`;
      $('svB').innerHTML=`<button class="btn primary" id="svX">✂️ Cross out every multiple of ${p}</button>`;
      $('svX').onclick=()=>{$('svX').disabled=true;sfx.tap();const ms=[];for(let m=p*2;m<=100;m+=p)if(!crossed.has(m))ms.push(m);
        ms.forEach((m,k)=>setTimeout(()=>{crossed.add(m);const e=cell(m);if(e){e.classList.add('x','now');setTimeout(()=>e.classList.remove('now'),400)}},k*25));
        setTimeout(()=>{$('svM').innerHTML=`${ms.length} more numbers crossed out: ${ms.slice(0,6).join(', ')}${ms.length>6?'…':''}${step>0&&ms.length?` (some multiples of ${p} were already gone)`:''}.`;step++;ask()},ms.length*25+500)}})};
  const finale=()=>{const left=[];for(let n=2;n<=100;n++)if(!crossed.has(n))left.push(n);
    $('svB').innerHTML='';
    stepPick(api,{id:'svW',keepOrder:true,label:`<b>Step 5:</b> the next number standing is 11. Do we need to cross out multiples of 11?`,options:['No: 11 × 11 = 121 is already bigger than 100','Yes: 11 is prime, so cross out its multiples too'],right:'No: 11 × 11 = 121 is already bigger than 100',pen:'svC',
      hint:()=>'Look at 22, 33, 44… 99. Are they already crossed out? Why?',reveal:()=>'22 = 2 × 11, 33 = 3 × 11, … 77 = 7 × 11: each has a smaller factor, so it was crossed out already. The first new one would be 11 × 11 = 121. Tap the right answer.',
      okMsg:`<p class="askok">Yes! Every multiple of 11 below 100 has a smaller factor (22 = 2 × 11, 77 = 7 × 11…), so it's already gone. The same idea is why you can stop checking at 7 for numbers up to 100.</p>`,
      then:()=>{left.forEach((n,k)=>setTimeout(()=>{const e=cell(n);if(e)e.classList.add('pr')},k*30));
        askOne(api,{id:'svC',label:`<b>Step 6:</b> everything still standing is prime. Count them: how many primes are there from 1 to 100?`,w:4,right:left.length,hint:'Count the yellow numbers, row by row.',
          ok:`There are ${left.length} primes below 100. The sieve found them all without checking each one!`,bad:`There are ${left.length} primes below 100.`,work:[`Cross out 1, then multiples of 2, 3, 5 and 7`,`11 × 11 = 121 > 100, so stop`,`${left.length} primes: ${left.join(', ')}`]})}})};
  ask()}
/* ---- CLUB STREET (25 Nov): every player builds their own club, one floor for each round cleared, so everyone can see who is ahead.
   - Class screen (online room): a laptop or projector joins as the class screen and shows everyone's club as a tall building. The questions
     stay on the pupils' phones (everyone has different numbers anyway).
   - Laptop or wide screen: the clubs sit in a panel at the side of the game. Phone: a slim strip of clubs above the game.
   - Works in every mode: Solo (your own club, side panel only), vs Robot (you and Robo), Pass & play (each player), Online room (everyone).
   Floors for other players in a room come from their room entry: round (rounds finished) once they have scored, so nothing new is stored. */
document.head.insertAdjacentHTML('beforeend',`<style>
.stagewrap.pbwrap{display:grid;grid-template-columns:minmax(0,1fr) 232px;gap:14px;align-items:start}
.pbside{position:sticky;top:12px;background:var(--surface);border:2px solid var(--ink);border-radius:18px;box-shadow:4px 4px 0 var(--c,#0b968b);padding:10px 10px 12px;display:grid;gap:8px;min-width:0}
.pbside h4{margin:0;font:700 1rem var(--display)}.pbside p{margin:0;font:700 12px/1.35 var(--body);color:var(--muted)}
.pbstreet{display:flex;align-items:flex-end;justify-content:center;gap:6px;padding:4px 2px 0;border-bottom:4px solid #3b3247;flex-wrap:wrap}
.pbtw{display:grid;justify-items:center;gap:3px;min-width:0;flex:1 1 0;max-width:120px}
.pbtwb{display:flex;flex-direction:column-reverse;align-items:stretch;width:100%;max-width:var(--tw,64px)}
.pbfl{height:var(--fh,18px);background:#5f50ec;border:2px solid #16233a;border-bottom-width:0;display:flex;justify-content:space-evenly;align-items:center;position:relative}
.pbfl:first-child{border-bottom-width:2px}
.pbfl i{width:24%;height:60%;background:radial-gradient(circle at 50% 108%,var(--g,#ff8a3d) 0 42%,#16233a 43% 49%,transparent 50%),#ffd257;border:1.5px solid #16233a;border-radius:3px 3px 1px 1px;display:block}.pbfl i.d{background:#0e0b1f;border-color:#d4af37;height:78%;align-self:flex-end;border-radius:40% 40% 0 0;width:22%}
.pbfl.gh{background:transparent;border:2px dashed color-mix(in srgb,var(--ink) 22%,transparent);border-bottom-width:0}.pbfl.gh i{visibility:hidden}
.pbfl.gh:first-child{border-bottom:2px dashed color-mix(in srgb,var(--ink) 22%,transparent)}
.pbfl.new{animation:pbdrop .7s cubic-bezier(.3,1.3,.5,1) both}@keyframes pbdrop{from{transform:translateY(-14px);opacity:0}}
.pbroof{height:calc(var(--fh,18px)*.9);background:#16233a;clip-path:polygon(8% 100%,50% 0,92% 100%);margin:0 -4px;display:grid;place-items:end center;color:#ffd257;font-size:calc(var(--fh,18px)*.55)}
.pbtw.me .pbtwb{filter:drop-shadow(0 0 0 #0b968b)}.pbtw.me .pbnm{background:#0b968b;color:#fff;border-color:#0b968b}
.pbtw.turn .pbnm{box-shadow:0 0 0 3px #ffd257}
.pbtw.left{opacity:.5}
.pbnm{font:800 12px/1.2 var(--body);border:2px solid var(--line);border-radius:99px;padding:1px 7px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:var(--bg)}
.pbct{font:800 11px var(--body);color:var(--muted);white-space:nowrap}.pbct b{color:var(--ink);font-size:13px}
.pbrows{display:grid;gap:5px;max-height:min(60vh,520px);overflow:auto}
.pbrow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 6px;align-items:center;font:800 12px var(--body)}
.pbrow .pbbar{grid-column:1/-1;display:grid;grid-template-columns:repeat(var(--n,8),1fr);gap:2px}.pbrow .pbbar i{height:9px;border-radius:2px;background:color-mix(in srgb,var(--ink) 12%,transparent)}.pbrow .pbbar i.on{background:#5f50ec}
.pbrow.me span:first-child{color:#0b968b}.pbrow span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pbstrip{display:flex;gap:6px;flex-wrap:nowrap;align-items:center;overflow-x:auto;padding:2px;scrollbar-width:none}
.pbchip{display:inline-flex;align-items:center;gap:5px;flex:0 0 auto;background:var(--surface);border:2px solid var(--line);border-radius:99px;padding:2px 9px 2px 6px;font:700 .85rem var(--display);white-space:nowrap}.pbchip b{max-width:7.5em;overflow:hidden;text-overflow:ellipsis}
.pbchip.me{border-color:#0b968b;box-shadow:0 0 0 2px #0b968b inset}.pbchip.turn{border-color:#ffd257;box-shadow:0 0 0 2px #ffd257 inset}
.pbmini{display:flex;flex-direction:column-reverse;gap:1px;width:12px}.pbmini i{height:2px;background:color-mix(in srgb,var(--ink) 15%,transparent);border-radius:1px}.pbmini i.on{background:#5f50ec}
.pbchip small{font:800 11px var(--body);color:var(--muted)}
.pbscrbox{display:grid;gap:12px;text-align:center}
.pbscrbox h3{margin:0;font:700 clamp(1.3rem,3vw,2rem) var(--display)}.pbscrbox .code{font-family:var(--display);letter-spacing:.12em}
.pbscrbox .pbstreet{gap:clamp(6px,1.4vw,18px);padding:16px 8px 0;background:linear-gradient(#2b2560,#463d8a);border-radius:16px 16px 0 0;border-bottom:8px solid #3b3247}
.pbscrbox .pbnm{font-size:clamp(12px,1.5vw,16px);background:#fff;color:#16233a}.pbscrbox .pbct{color:#e9e6ff}.pbscrbox .pbct b{color:#fff}
.pbscrbox .pbtw.lead .pbnm{border-color:#ffd257;box-shadow:0 0 0 2px #ffd257}
.pbscrnote{margin:0;font:700 15px/1.45 var(--body);color:var(--muted)}
.olscr{margin:0;padding:8px 12px;border-radius:12px;background:color-mix(in srgb,#5f50ec 12%,var(--surface));border:2px solid #5f50ec;font:600 .95rem/1.45 var(--body);display:grid;gap:6px;justify-items:start}
@media (max-width:1099px){.stagewrap.pbwrap{display:block}}
@media (prefers-reduced-motion:reduce){.pbfl.new{animation:none}}
</style>`);
const PBFLOORS=8;
/* who is building what: [{n,f (floors),s (score),me,turn,left,done}] for the mode being played */
function pbClubs(c){const fl=n=>Math.max(0,Math.min(PBFLOORS,n|0));
  if(c.mode==='bot')return [{n:'You',f:fl(c.pbMe),s:c.score,me:1},{n:'🤖 '+BOT[c.level].name,f:fl(c.pbBot),s:c.botScore}];
  if(c.mode==='pass'){const k=c.r%c.players.length;return c.players.map((p,i)=>({n:p.name,f:fl(p.fl),s:p.score,me:0,turn:i===k&&c.r<totalRounds(c)}))}
  if(c.mode==='online'){const out=ONLINE.peers.filter(p=>p.presence&&p.presence.nick&&!olIsScr(p)&&(p.sameTab||olThisGame(p))).map(p=>{const pr=p.presence,s=+pr.score||0;
      return {id:p.id,n:safeNick(pr.nick),s:p.sameTab?c.score:s,f:fl(p.sameTab?c.pbMe:(s>0?+pr.round||0:0)),me:!!p.sameTab,done:pr.status==='done'}});
    const ids=new Set(ONLINE.peers.map(x=>x.id));Object.entries(ONLINE.seen||{}).forEach(([id,pr])=>{if(!ids.has(id)&&pr&&pr.nick&&pr.nick!==OLSCREEN){const s=+pr.score||0;out.push({id,n:safeNick(pr.nick),s,f:fl(s>0?ONLINE.lastF&&ONLINE.lastF[id]||0:0),left:true})}});
    out.forEach(x=>{if(!x.left){ONLINE.lastF=ONLINE.lastF||{};ONLINE.lastF[x.id]=x.f}});
    if(!out.some(x=>x.me)&&!olMeScr())out.unshift({n:'You',f:fl(c.pbMe),s:c.score,me:1});return out}
  return [{n:'You',f:fl(c.pbMe),s:c.score,me:1}]}
const pbLead=rows=>{const top=Math.max(0,...rows.map(r=>r.f));return top>0&&rows.some(r=>r.f<top)?top:-1};
/* one club building: built floors (lit windows) on ghost floors still to build */
function pbTowerHtml(r,lead,seen,key){const was=seen[key]||0;seen[key]=r.f;
  const h=[...String(key)].reduce((a,ch)=>a+ch.charCodeAt(0),0),gc=k=>`--g:${PBCOL[(h+k)%PBCOL.length]}`; /* a guest waves from each lit window */
  const fls=Array.from({length:PBFLOORS},(_,i)=>i<r.f?`<div class="pbfl${i>=was?' new':''}" style="${i>=was?`animation-delay:${(i-was)*.12}s`:''}">${i===0?`<i style="${gc(i*2)}"></i><i class="d"></i>`:`<i style="${gc(i*2)}"></i><i style="${gc(i*2+1)}"></i>`}</div>`:'<div class="pbfl gh"><i></i><i></i></div>').join('');
  return `<div class="pbtw${r.me?' me':''}${r.turn?' turn':''}${r.left?' left':''}${r.f===lead?' lead':''}"><div class="pbtwb">${fls}<div class="pbroof">${r.f===lead?'👑':r.done?'✓':''}</div></div>
    <span class="pbnm" title="${esc(r.n)}">${esc(r.n)}${r.me&&r.n!=='You'?' (you)':''}</span><span class="pbct"><b>${r.f}</b> floor${r.f===1?'':'s'} · ${r.s} pts${r.left?' · left':''}</span></div>`}
const PBSEEN={};
/* the board in the game's top area (2-kit.js renderScore calls this first). Returns true when it drew the scoreboard itself. */
function pbBoard(c){if(c.mode==='online'&&olMeScr()){$('gVs').innerHTML='';$('gScore').hidden=true;if(c.pbScr)pbScreenDraw();return true}
  const rows=pbClubs(c),wide=matchMedia('(min-width:1100px)').matches,wrap=document.querySelector('.stagewrap');
  if(c.pbSeenFor!==c){c.pbSeenFor=c;Object.keys(PBSEEN).forEach(k=>delete PBSEEN[k])}
  let side=$('pbSide');
  if(wide&&wrap){if(!side){wrap.classList.add('pbwrap');wrap.insertAdjacentHTML('beforeend','<aside class="pbside" id="pbSide" aria-live="polite"></aside>');side=$('pbSide')}
    const lead=rows.length>1?pbLead(rows):-1,sorted=c.mode==='online'?rows.slice().sort((a,b)=>b.f-a.f||b.s-a.s):rows;
    side.innerHTML=`<h4>🏙️ Club Street</h4><p>${c.mode==='solo'?'Every round you clear builds your club one floor higher.':'Every round cleared adds a floor. Whose club is tallest?'}</p>`+
      (rows.length<=4?`<div class="pbstreet" style="--fh:${rows.length<=2?20:16}px;--tw:${rows.length<=2?70:52}px">${sorted.map(r=>pbTowerHtml(r,lead,PBSEEN,r.id||r.n)).join('')}</div>`
        :`<div class="pbrows">${sorted.map(r=>`<div class="pbrow${r.me?' me':''}"><span>${r.f===lead?'👑 ':''}${esc(r.n)}${r.me&&r.n!=='You'?' (you)':''}</span><span>${r.f} 🏢 · ${r.s}</span><div class="pbbar" style="--n:${PBFLOORS}">${Array.from({length:PBFLOORS},(_,i)=>`<i class="${i<r.f?'on':''}"></i>`).join('')}</div></div>`).join('')}</div>`)+
      (c.mode==='online'&&ONLINE.peers.some(olIsScr)?'<p>📺 Everyone\'s clubs are on the class screen too.</p>':'');
    if(c.mode==='solo')return false;$('gScore').hidden=true;$('gVs').innerHTML='';return true}
  if(side){side.remove();wrap&&wrap.classList.remove('pbwrap')}
  if(c.mode==='solo')return false;
  /* phone: a slim strip. In a big room show the top 3 and you. */
  let list=c.mode==='online'?rows.slice().sort((a,b)=>b.f-a.f||b.s-a.s):rows;const lead=pbLead(rows);
  if(list.length>4){const me=list.findIndex(r=>r.me);list=list.slice(0,3).concat(me>=3?[list[me]]:[list[3]])}
  $('gScore').hidden=true;
  $('gVs').innerHTML=`<div class="pbstrip" aria-live="polite">${list.map(r=>`<span class="pbchip${r.me?' me':''}${r.turn?' turn':''}"><span class="pbmini" aria-hidden="true">${Array.from({length:PBFLOORS},(_,i)=>`<i class="${i<r.f?'on':''}"></i>`).join('')}</span><b>${r.f===lead?'👑 ':''}${esc(r.n)}</b> 🏢${r.f} <small>${r.s}</small></span>`).join('')}${rows.length>list.length?`<small style="font-weight:800;color:var(--muted)">+${rows.length-list.length} more${ONLINE.peers.some(olIsScr)?' on the class screen':''}</small>`:''}</div>`;
  return true}
/* after each round: the player (and Robo) who cleared it gets a new floor */
function pbOnDone(ok,pts,c){if(ok){if(c.mode==='pass'){const p=c.players[c.r%c.players.length];p.fl=(p.fl||0)+1}else c.pbMe=(c.pbMe||0)+1}
  if(c.mode==='bot'&&c.botLast>0)c.pbBot=(c.pbBot||0)+1}
addEventListener('resize',()=>{if(ctx&&ctx.id==='s1-bouncer'&&!ctx.dead){clearTimeout(pbBoard.t);pbBoard.t=setTimeout(()=>{if(ctx&&ctx.id==='s1-bouncer')renderScore()},200)}});
/* the class screen itself: Club Street for the whole room, no questions */
function pbScreen(api){const c=ctx;c.pbScr=true;$('gRound').textContent='📺 Class screen';
  api.q('');api.body.innerHTML=`<div class="pbscrbox"><h3>🏙️ Club Street · room <span class="code">${esc((ONLINE.code||'').toUpperCase())}</span></h3>
    <p class="pbscrnote">The questions are on your own devices. Every round you clear builds your club one floor higher. Whose club will be the tallest?</p><div id="pbScrB"></div></div>`;
  ONLINE.hook=pbScreenDraw;pbScreenDraw()}
function pbScreenDraw(){const c=ctx;if(!c||!c.pbScr||!$('pbScrB')){if(ONLINE.hook===pbScreenDraw&&!(c&&c.pbScr))ONLINE.hook=null;return}
  const rows=pbClubs(c),n=rows.length,lead=pbLead(rows),fh=n<=6?30:n<=12?22:n<=20?16:12,tw=n<=6?110:n<=12?80:n<=20?62:48;
  const done=rows.filter(r=>r.done||r.left).length,before=rows.reduce((a,r)=>a+r.f,0);
  $('pbScrB').innerHTML=n?`<div class="pbstreet" style="--fh:${fh}px;--tw:${tw}px">${rows.map(r=>pbTowerHtml(r,lead,PBSEEN,r.id||r.n)).join('')}</div>
    <p class="pbscrnote">${done?`${done} of ${n} finished`:`${n} player${n>1?'s':''} building`}${lead>0?` · tallest club: ${lead} floor${lead>1?'s':''}`:''}</p>`:'<p class="pbscrnote">Waiting for players to start…</p>';
  if((pbScreenDraw.f||0)<before&&pbScreenDraw.f!=null)sfx.pop();pbScreenDraw.f=before;
  /* everyone has finished: show the final leaderboard */
  if(n&&rows.every(r=>r.done||r.left)&&!c.finished)setTimeout(()=>{if(ctx===c&&!c.finished)finish()},1500)}
addGame('s1-bouncer',{level:'Sec 1',sec:'s1',strand:'num',glyph:'🚪',title:'Prime Bouncer',topic:'Prime and composite numbers',
 how:'Guard the door of the Primes Only club. Let prime numbers in and turn the rest away, then prove each call with a division test. Medium adds a patience bar: guests get crosser and storm off if you take too long. Challenge brings groups of 3, tricky guests and Sieve Night.',rounds:8,
 round(api,r){if(ctx.mode==='online'&&olMeScr())return pbScreen(api);api.r0=r===0;if(TIER()===2&&r===7)return pbSieve(api);pbQueue(api,PBTYPES[r],TIER())},
 bonus(api){api.r0=false;pbRound(api,{type:'mix',T:TIER(),size:4,patience:20,bonus:1})},
 ownHint:()=>pbQueue.hint&&pbQueue.hint(),
 board:pbBoard,onDone:pbOnDone,
 screen:'A laptop or projector can show everyone\'s club as it grows, while pupils answer on their own phones.'});
/* show it first in the Secondary 1 list */
ORDER.splice(ORDER.indexOf('s1-bouncer'),1);ORDER.splice(Math.max(0,ORDER.indexOf('s1-integers')),0,'s1-bouncer');
