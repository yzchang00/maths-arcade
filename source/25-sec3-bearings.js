/* ================= SEC 3–4 · BEARINGS: Sunken Ships ================= */
/* Own-start game: a briefing on how to obtain a bearing, then four missions
   (sonar lock, cross bearings, back bearings, bearings by trigonometry). Coins carry over between missions until the page reloads. */
const BZ={mode:'learn',coins:0,sets:0,drag:false};
function bzCss(){if($('bzCss'))return;const s=document.createElement('style');s.id='bzCss';s.textContent=`
.bz{display:grid;gap:14px;min-width:0;font-family:var(--body)}
.bz *{box-sizing:border-box;min-width:0}
.bzhead{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
.bzpurse{display:flex;gap:10px;align-items:center;border:2px solid var(--ink);border-radius:14px;padding:6px 12px;background:var(--soft)}
.bzpurse b{font:700 1.6rem var(--display);line-height:1}.bzpurse small{display:block;color:var(--muted);font-size:13px}
.bztabs{display:flex;flex-wrap:wrap;gap:8px}.bztabs .btn[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.bzgame{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:16px;align-items:start}
.bzmap{width:100%;aspect-ratio:1;display:block;border-radius:16px;border:2px solid var(--ink);background:#062d39;user-select:none;-webkit-user-select:none}
.bzmap.bzrot{touch-action:none;cursor:crosshair}
.bzmap text{font-family:var(--display)}
.bzmap .bzlbl{font-size:24px;font-weight:700;fill:#fff;paint-order:stroke;stroke:#04222b;stroke-width:5px}
.bzmap .bznl line{stroke:#fff;stroke-width:2.5;stroke-dasharray:7 5}.bzmap .bznl path{fill:none;stroke:#fff;stroke-width:2.5}.bzmap .bznl text{fill:#fff;font-size:20px;font-weight:700;text-anchor:middle}
.bzmap .bzarc{fill:rgba(255,122,92,.28);stroke:#ff7a5c;stroke-width:2.5}
.bzmap .bzbeam{stroke:#7ff0d6;stroke-width:3.5;stroke-linecap:round}
.bzmap .bzray{stroke:#7ff0d6;stroke-width:2.5;stroke-dasharray:10 6}
.bzmap .bzjoin{stroke:#f4d58d;stroke-width:3}
.bzmap .bztk{stroke:rgba(255,255,255,.75)}.bzmap .bzdl{fill:#d9f3ef;font-size:14px;text-anchor:middle;dominant-baseline:middle}
.bzmap .bzal{fill:#ff7a5c;font-size:22px;font-weight:700;text-anchor:middle;dominant-baseline:middle;paint-order:stroke;stroke:#04222b;stroke-width:5px}
.bzmap .bzkm{fill:#f4d58d;font-size:19px;font-weight:700;text-anchor:middle;dominant-baseline:middle;paint-order:stroke;stroke:#04222b;stroke-width:5px}
.bzmap .bzhit{fill:transparent;cursor:pointer}
.bzmap .bzpl{transform-box:fill-box;transform-origin:center;animation:bzpl 1.4s ease-out infinite;fill:none;stroke:#7ff0d6;stroke-width:3}
@keyframes bzpl{from{transform:scale(.4);opacity:1}to{transform:scale(1.6);opacity:0}}
@media (prefers-reduced-motion:reduce){.bzmap .bzpl{animation:none;transform:none;opacity:.8}}
.bzp{border:2px solid var(--ink);border-radius:16px;padding:16px;display:grid;gap:12px;background:var(--surface)}
.bzp h3{font:700 1.6rem var(--display);margin:0;line-height:1.1}.bzp h4{font:700 1.25rem var(--display);margin:0;color:var(--c,#0b968b)}
.bzp p{margin:0;line-height:1.5}.bzmeta{color:var(--muted);font-size:14px}
.bzq{font-size:1.15rem;background:var(--soft);border-radius:12px;padding:10px 14px;border-left:5px solid #ff7a5c}
.bzrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.bz [data-act^=b]{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.bzread{font:700 3.2rem var(--display);line-height:1;color:#0b968b}
.bzbig{font:700 2rem var(--display);color:#e0553a}
.bzin{font:700 1.3rem var(--body);width:130px;min-height:48px;padding:0 12px;border-radius:12px;border:2px solid var(--ink);background:var(--surface);color:var(--ink)}
.bzfb{border-radius:12px;padding:10px 14px;display:none;line-height:1.5}.bzfb.ok{display:block;background:color-mix(in srgb,var(--good,#2e9e5b) 22%,var(--surface))}.bzfb.bad{display:block;background:color-mix(in srgb,var(--bad,#d9534f) 20%,var(--surface))}.bzfb.info{display:block;background:var(--soft)}
.bzp ol{margin:4px 0 0;padding-left:22px}.bzp li{margin:3px 0}
.bzdots{display:flex;gap:6px}.bzdots i{width:12px;height:12px;border-radius:50%;background:var(--line)}.bzdots i.on{background:#0b968b}
.bzrules{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px}
.bzrules div{border:2px solid var(--line);border-radius:14px;padding:10px 12px;background:var(--soft)}.bzrules b{display:block;font:700 1.15rem var(--display);color:#e0553a}.bzrules p{margin:2px 0 0;font-size:.95rem}
`;document.head.appendChild(s)}

function bzMount(stage){bzCss();if(typeof arcLog==='function')arcLog('start','s3-bearings');
stage.innerHTML=`<div class="bz">
 <div class="bzhead"><p style="margin:0;max-width:60ch">Find the wrecks and recover the gold. Every find needs a correct bearing.</p>
  <div class="bzpurse"><svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true"><rect x="2" y="12" width="30" height="16" rx="3" fill="#a0612f"/><path d="M2 14a15 10 0 0 1 30 0z" fill="#c27a3e"/><rect x="2" y="13" width="30" height="3" fill="#f4d58d"/><rect x="14" y="14" width="6" height="7" rx="1" fill="#f4d58d"/></svg><div><b id="bzCoins">0</b><small id="bzRank">Deckhand</small></div></div></div>
 <div class="bztabs" id="bzTabs">
  <button class="btn" data-m="learn">Briefing: how to get a bearing</button><button class="btn" data-m="hunt">Sonar hunt (game)</button><button class="btn" data-m="m1">1 · Sonar lock</button><button class="btn" data-m="m2">2 · Cross bearings</button><button class="btn" data-m="m3">3 · Return voyage</button><button class="btn" data-m="m4">4 · Navigator's maths</button>
 </div>
 <div class="bzgame">
  <svg class="bzmap" id="bzMap" data-zb="1" viewBox="0 0 600 600" tabindex="0" role="img" aria-label="Sea chart">
   <defs><radialGradient id="bzSea" cx="45%" cy="40%" r="75%"><stop offset="0" stop-color="#13697a"/><stop offset="1" stop-color="#062d39"/></radialGradient>
    <pattern id="bzGrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.07)"/></pattern>
    <pattern id="bzGrid2" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.22)"/></pattern></defs>
   <rect width="600" height="600" fill="url(#bzSea)"/><rect width="600" height="600" fill="url(#bzGrid)"/>
   <g fill="none" stroke="rgba(255,255,255,.07)" stroke-width="2"><path d="M-10 120 C120 80 200 170 330 120 S520 60 610 110"/><path d="M-10 470 C110 430 230 520 360 470 S520 420 610 480"/><path d="M80 610 C120 520 40 420 90 330"/><path d="M560 -10 C500 90 590 190 530 290"/></g>
   <g transform="translate(40 560)" opacity=".6"><path d="M0 -22 L5 0 L0 22 L-5 0Z M-22 0 L0 -5 L22 0 L0 5Z" fill="#cfeeea"/><text y="-27" text-anchor="middle" fill="#cfeeea" font-size="13" font-weight="700">N</text></g>
   <g id="bzDyn"></g></svg>
  <section class="bzp" id="bzPanel" aria-live="polite"></section>
 </div>
 <div class="bzrules">
  <div><b>1 · Stand at "from"</b><p>"Bearing of T from A": you stand at A. The North line goes there.</p></div>
  <div><b>2 · Start at North</b><p>Every bearing starts from a North line drawn straight up.</p></div>
  <div><b>3 · Turn clockwise</b><p>N 000°, E 090°, S 180°, W 270°.</p></div>
  <div><b>4 · Three figures</b><p>7° is 007°. Back bearing: add or subtract 180°.</p></div>
 </div></div>`;
const svg=$('bzMap'),dyn=$('bzDyn'),panel=$('bzPanel');
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),D=180/Math.PI;
const brg=(p,q)=>((Math.atan2(q.x-p.x,-(q.y-p.y))*D)+360)%360;
const pt=(p,a,r)=>({x:p.x+r*Math.sin(a/D),y:p.y-r*Math.cos(a/D)});
const norm=a=>((Math.round(a)%360)+360)%360,f3=a=>String(norm(a)).padStart(3,'0');
const adiff=(a,b)=>{const d=Math.abs(((a-b)%360+360)%360);return Math.min(d,360-d)};
const dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
const inb=p=>p.x>=130&&p.x<=470&&p.y>=140&&p.y<=470;
const cheer=t=>{try{sfx.ok();qubi('gQ','cheer',t||pick(['Spot on!','Great navigating!','Yes!']),true)}catch(e){}};
const oops=t=>{try{sfx.no();qubi('gQ','oops',t||'Check again!',true)}catch(e){}};

/* drawing */
function arcB(p,a,b,r,st=''){let s=((b-a)%360+360)%360;if(s<0.5)return'';if(s>359.5)s=359.5;const A=pt(p,a,r),E=pt(p,a+s,r);
 return `<path class="bzarc" ${st?`style="${st}"`:''} d="M${p.x} ${p.y}L${A.x} ${A.y}A${r} ${r} 0 ${s>180?1:0} 1 ${E.x} ${E.y}Z"/>`}
const north=(p,len=95)=>`<g class="bznl"><line x1="${p.x}" y1="${p.y}" x2="${p.x}" y2="${p.y-len}"/><path d="M${p.x-8} ${p.y-len+13}L${p.x} ${p.y-len}L${p.x+8} ${p.y-len+13}"/><text x="${p.x}" y="${p.y-len-9}">N</text></g>`;
const south=(p,len=80)=>`<line x1="${p.x}" y1="${p.y}" x2="${p.x}" y2="${p.y+len}" stroke="#fff" stroke-width="2" stroke-dasharray="3 6" opacity=".7"/>`;
const seg=(p,q,c='bzjoin')=>`<line class="${c}" x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}"/>`;
const ray=(p,a,c='bzray')=>seg(p,pt(p,a,900),c);
const lbl=(p,t)=>`<text class="bzlbl" x="${p.x+18}" y="${p.y+30}">${t}</text>`;
const dot=p=>`<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#fff" stroke="#04222b" stroke-width="2"/>`;
function dial(p,R=100){let s=`<circle cx="${p.x}" cy="${p.y}" r="${R}" fill="rgba(4,34,43,.35)" stroke="rgba(255,255,255,.55)" stroke-width="1.5"/>`;
 for(let a=0;a<360;a+=5){const l=a%30==0?14:a%10==0?9:5,o=pt(p,a,R),i=pt(p,a,R-l);s+=`<line class="bztk" x1="${o.x}" y1="${o.y}" x2="${i.x}" y2="${i.y}" stroke-width="${a%30==0?2:1}"/>`}
 for(let a=0;a<360;a+=30){const t=pt(p,a,R+15);s+=`<text class="bzdl" x="${t.x}" y="${t.y}">${f3(a)}</text>`}return s}
const ship=(p,t='A')=>`<g transform="translate(${p.x} ${p.y})"><path d="M-28 -3H28L19 10H-19Z" fill="#ff7a5c"/><rect x="-12" y="-14" width="17" height="11" rx="2" fill="#eaf7f4"/><path d="M13 -3V-26M13 -24L25 -11" stroke="#eaf7f4" stroke-width="2.5" fill="none"/></g>${dot(p)}${lbl(p,t)}`;
const wreck=(p,t='T')=>`<g transform="translate(${p.x} ${p.y}) rotate(-16)"><path d="M-30 0H25L16 11H-22Z" fill="#35525c" stroke="#8fb3ba" stroke-width="1.5"/><path d="M-6 0L-1 -24M-1 -24L-9 -17M10 0L14 -11" stroke="#8fb3ba" stroke-width="2.5" fill="none"/></g><circle cx="${p.x+20}" cy="${p.y-26}" r="3" fill="none" stroke="#bfe"/><circle cx="${p.x+26}" cy="${p.y-36}" r="2" fill="none" stroke="#bfe"/>${dot(p)}${t?lbl(p,t):''}`;
const house=(p,t='L')=>`<g transform="translate(${p.x} ${p.y})"><circle r="26" fill="rgba(244,213,141,.15)"/><path d="M-9 10L-5 -24H5L9 10Z" fill="#eaf7f4"/><path d="M-7.5 -2H7.5L6.6 -10H-6.6Z" fill="#ff7a5c"/><rect x="-6" y="-32" width="12" height="8" fill="#f4d58d"/></g>${dot(p)}${lbl(p,t)}`;
const buoy=(p,t='B')=>`<g transform="translate(${p.x} ${p.y})"><path d="M0 -10V-26" stroke="#eaf7f4" stroke-width="2.5"/><circle cy="-28" r="3.5" fill="#f4d58d"/><circle r="11" fill="#ff7a5c"/><rect x="-11" y="-3" width="22" height="6" fill="#eaf7f4"/></g>${dot(p)}${lbl(p,t)}`;
const chest=p=>`<g transform="translate(${p.x-16} ${p.y+14})"><rect y="8" width="32" height="18" rx="3" fill="#a0612f"/><path d="M0 10a16 11 0 0 1 32 0z" fill="#c27a3e"/><rect y="9" width="32" height="3" fill="#f4d58d"/><rect x="13" y="10" width="6" height="8" fill="#f4d58d"/></g>`;
const pulse=p=>`<circle class="bzpl" cx="${p.x}" cy="${p.y}" r="30"/>`;
const quad=t=>t<90?['between North and East','000°','090°']:t<180?['between East and South','090°','180°']:t<270?['between South and West','180°','270°']:['between West and North','270°','360°'];
const stars=()=>BZ.coins>=200?3:BZ.coins>=110?2:BZ.coins>=40?1:0;
function purse(){$('bzCoins').textContent=BZ.coins;$('bzRank').textContent=BZ.coins<60?'Deckhand':BZ.coins<150?'Navigator':BZ.coins<300?'First mate':BZ.coins<500?'Captain':'Admiral'}
function addCoins(n){BZ.coins+=n;purse()}
/* a finished set saves the voyage's coins to the leaderboard (only the best score is kept) */
function setDone(){const st=stars();setBest('s3-bearings',st);if(st>=2&&!calm)confetti(80);setTimeout(()=>typeof arcReport==='function'&&arcReport('s3-bearings',BZ.coins,{stars:st,mode:'solo',again:BZ.sets++>0}),300);try{qubi('gQ','party',`Set complete! ${BZ.coins} coins so far.`,true)}catch(e){}}
const fbx=o=>`<div class="bzfb ${o.fc||''}">${o.fb||''}</div>`;
const dots=(r,n)=>{let s='<div class="bzdots" aria-hidden="true">';for(let i=1;i<=n;i++)s+=`<i class="${i<=r?'on':''}"></i>`;return s+'</div>'};
const readNum=v=>{v=String(v).trim().replace(/°|deg/gi,'');return /^\d{1,3}(\.\d+)?$/.test(v)?{s:v,n:parseFloat(v)}:null};
const ans=()=>$('bzAns').value;
const inp=(ph,mode='numeric')=>`<input class="bzin" id="bzAns" inputmode="${mode}" autocomplete="off" aria-label="Your bearing" placeholder="${ph}"><span class="bzbig">°</span>`;

/* ---------- Briefing ---------- */
const L=BZ.L||(BZ.L={step:0,anim:0});
function newDemo(){let A,T,t;do{A={x:ri(190,410),y:ri(200,400)};t=ri(15,345);if(t%90<8||t%90>82){T=null;continue}T=pt(A,t,ri(170,210))}while(!T||T.x<70||T.x>530||T.y<80||T.y>530);Object.assign(L,{A,T,t,step:0,anim:0})}
const steps=[
 ()=>['Read the question',`<p class="bzq">Find the bearing of <b>T</b> (the wreck) from <b>A</b> (our ship).</p><p>Look at the word <b>from</b>. The point after it is where you stand. Here that is <b>A</b>, so everything is measured at A.</p>`],
 ()=>['Draw a North line at A','<p>From A, draw a line straight up the page. That is North. Every bearing starts from this line.</p>'],
 ()=>['Join A to the wreck','<p>Draw the line from A to T. This is the direction we need to describe.</p>'],
 ()=>['Turn clockwise from North','<p>Start on the North line and sweep <b>clockwise</b> (the way a clock\'s hands move) until you reach the line AT. The angle you sweep is the bearing.</p>'],
 t=>['Write it with three figures',`<p>The angle swept is ${t}°, so the bearing is</p><p class="bzbig">${f3(t)}°</p><p>Bearings always have 3 figures: 5° → 005°, 63° → 063°.</p>`],
 t=>{const q=quad(t);return['Check it makes sense',`<p>North 000°, East 090°, South 180°, West 270°.</p><p>The wreck lies ${q[0]} of A, so the bearing must be between ${q[1]} and ${q[2]}. ${f3(t)}° fits.</p>`]}];
function learnMap(){const{A,T,t,step}=L;let s='';
 if(step>=5)s+=`<g opacity=".6">${[0,90,180,270].map(a=>{const q=pt(A,a,138);return ray(A,a)+`<text class="bzdl" style="font-size:17px" x="${q.x}" y="${q.y}">${f3(a)}°</text>`}).join('')}</g>`;
 if(step>=3){const a=step==3?L.anim:t;s+=arcB(A,0,a,62);if(a>4){const m=pt(A,a/2,84);s+=`<text class="bzal" x="${m.x}" y="${m.y}">${Math.round(a)}°</text>`}}
 if(step>=2)s+=seg(A,T);if(step>=1)s+=north(A);
 return s+wreck(T)+ship(A)+(step==0?pulse(A):'')}
function learnPanel(){const[h,b]=steps[L.step](L.t),last=L.step==steps.length-1;
 return `<h3>Captain's briefing</h3><p class="bzmeta">How to obtain a bearing · Step ${L.step+1} of ${steps.length}</p>${dots(L.step+1,steps.length)}<h4>${h}</h4>${b}
 <div class="bzrow"><button class="btn" data-act="prev" ${L.step==0?'disabled':''}>Back</button><button class="btn primary" data-act="${last?'goH':'next'}">${last?'Play the Sonar hunt':'Next step'}</button><button class="btn" data-act="demo">New example</button></div>`}
function animArc(){cancelAnimationFrame(L.raf);if(calm){L.anim=L.t;drawMap();return}
 const t0=performance.now(),dur=900+L.t*5,f=now=>{if(!svg.isConnected)return;const k=Math.min(1,(now-t0)/dur);L.anim=L.t*k;drawMap();if(k<1)L.raf=requestAnimationFrame(f)};L.raf=requestAnimationFrame(f)}

/* ---------- Mission 1: Sonar lock ---------- */
const M1=BZ.M1||(BZ.M1={r:0,n:5,score:0});
function genPair(){for(let i=0;i<4000;i++){const A={x:ri(140,460),y:ri(150,460)},t=ri(0,359),T=pt(A,t,ri(160,250));if(inb(T))return{A,T,t}}const A={x:200,y:400};return{A,T:pt(A,50,200),t:50}}
function m1New(){if(M1.r>=M1.n){M1.r=0;M1.score=0}const g=genPair();Object.assign(M1,g,{r:M1.r+1,from:Math.random()<.35?'T':'A',stage:'pick',beam:0,tries:0,fb:'',fc:''});M1.ans=M1.from=='A'?g.t:(g.t+180)%360}
function m1Map(){const P={A:M1.A,T:M1.T},F=P[M1.from],O=P[M1.from=='A'?'T':'A'];let s='';
 if(M1.stage!='pick')s+=dial(F)+arcB(F,0,M1.beam,48)+north(F,112)+ray(F,M1.beam,'bzbeam');
 if(M1.stage=='done'){const m=pt(F,M1.ans/2,70);s+=seg(F,O)+`<text class="bzal" x="${m.x}" y="${m.y}">${f3(M1.ans)}°</text>`}
 s+=wreck(M1.T)+ship(M1.A);
 if(M1.stage=='pick')s+=`<circle class="bzhit" data-p="A" cx="${M1.A.x}" cy="${M1.A.y}" r="40"/><circle class="bzhit" data-p="T" cx="${M1.T.x}" cy="${M1.T.y}" r="40"/>`;return s}
function m1Panel(){const to=M1.from=='A'?'T':'A',st=M1.stage;let b='';
 if(st=='pick')b=`<p><b>Step 1.</b> Tap the point you measure <b>from</b>.</p>`;
 if(st=='sweep')b=`<p><b>Step 2.</b> Drag on the chart to swing the sonar beam <b>clockwise from North</b> until it passes through ${to}. Then lock on.</p><div class="bzrow"><button class="btn" data-act="b-1">−1°</button><button class="btn" data-act="b1">+1°</button><button class="btn primary" data-act="lock">Lock on target</button></div>`;
 if(st=='read')b=`<p><b>Step 3.</b> Read the angle on the dial (small ticks are 5°, labels every 30°). Write the bearing with 3 figures.</p><div class="bzrow">${inp('e.g. 045')}<button class="btn primary" data-act="chk1">Check</button></div>`;
 if(st=='done')b=`<div class="bzrow"><button class="btn primary" data-act="new1">${M1.r>=M1.n?'Start a new set':'Next wreck'}</button></div>`;
 return `<h3>Mission 1 · Sonar lock</h3><p class="bzmeta">Wreck ${M1.r} of ${M1.n} · Score ${M1.score}/${M1.n}</p>${dots(M1.r,M1.n)}<p class="bzq">Find the bearing of <b>${to}</b> from <b>${M1.from}</b>.</p>${b}${fbx(M1)}`}
function m1Pick(p){if(p==M1.from){sfx.pop();M1.stage='sweep';M1.fb=`Yes. "From ${M1.from}" means you stand at ${M1.from}. A North line is drawn there.`;M1.fc='ok'}
 else{oops('Read the word after “from”.');M1.fb=`Not quite. The question says <b>from ${M1.from}</b>, so you stand at ${M1.from}, not ${p}.`;M1.fc='bad'}render()}
function m1Lock(){if(adiff(M1.beam,M1.ans)<=4){sfx.pop();M1.stage='read';M1.fb='Locked on. Now read the dial.';M1.fc='ok'}else{oops();M1.fb='The beam is not on target yet. It must pass right through the target marker.';M1.fc='bad'}render()}
function m1Check(){const v=readNum(ans());if(!v){M1.fb='Type a number, like 045.';M1.fc='bad';return render()}
 const d=adiff(v.n,M1.ans);
 if(d<=3){if(v.s.length!==3){M1.tries++;oops('Three figures!');M1.fb=`The size is right, but bearings need <b>3 figures</b>: write ${String(Math.round(v.n)).padStart(3,'0')}°.`;M1.fc='bad';return render()}
  const g=M1.tries?5:10;addCoins(g);M1.score++;M1.stage='done';cheer();M1.fb=`Correct! The exact bearing is ${f3(M1.ans)}°. +${g} coins.`;M1.fc='ok';if(M1.r>=M1.n)setDone();return render()}
 M1.tries++;oops();let h='Count the ticks again from North, going clockwise.';
 if(adiff(v.n,360-M1.ans)<=3)h='It looks like you measured <b>anticlockwise</b>. Bearings always turn clockwise from North.';
 else if(adiff(v.n,(M1.ans+180)%360)<=3)h='That is the opposite direction. Check which point you stand at.';
 if(M1.tries>=3){M1.stage='done';M1.fb=`${h} The bearing is <b>${f3(M1.ans)}°</b>. Study the arc, then try the next one.`;if(M1.r>=M1.n)setDone()}else M1.fb=h;M1.fc='bad';render()}

/* ---------- Mission 2: Cross bearings ---------- */
const M2=BZ.M2||(BZ.M2={r:0,n:3});
function cross(P,a,Q,b){const d1={x:Math.sin(a/D),y:-Math.cos(a/D)},d2={x:Math.sin(b/D),y:-Math.cos(b/D)},c=d1.x*d2.y-d1.y*d2.x;if(Math.abs(c)<1e-6)return null;
 const dx=Q.x-P.x,dy=Q.y-P.y,t=(dx*d2.y-dy*d2.x)/c,u=(dx*d1.y-dy*d1.x)/c;return t>0&&u>0?{x:P.x+t*d1.x,y:P.y+t*d1.y}:null}
function m2New(){if(M2.r>=M2.n)M2.r=0;let Lp,B,a,b,X=null;
 for(let i=0;i<8000&&!X;i++){Lp={x:ri(130,470),y:ri(140,470)};B={x:ri(130,470),y:ri(140,470)};if(dist(Lp,B)<200)continue;a=ri(0,359);b=ri(0,359);const df=Math.abs(a-b)%180;if(df<40||df>140)continue;
  const x=cross(Lp,a,B,b);if(x&&x.x>80&&x.x<520&&x.y>90&&x.y<520&&dist(x,Lp)>130&&dist(x,B)>130)X=x}
 if(!X){Lp={x:150,y:420};B={x:450,y:420};a=45;b=315;X=cross(Lp,a,B,b)}
 Object.assign(M2,{r:M2.r+1,L:Lp,B,a,b,X,stage:'L',beam:0,fb:'',fc:''})}
function m2Map(){let s='';const st=M2.stage;
 if(st!='L')s+=ray(M2.L,M2.a);if(st=='dive'||st=='done')s+=ray(M2.B,M2.b);
 if(st=='L'||st=='B'){const P=st=='L'?M2.L:M2.B,t=pt(P,M2.beam,150);s+=dial(P)+arcB(P,0,M2.beam,48)+north(P,112)+ray(P,M2.beam,'bzbeam')+`<text class="bzal" x="${t.x}" y="${t.y}">${f3(M2.beam)}°</text>`}
 else s+=north(M2.L,70)+north(M2.B,70);
 if(st=='dive')s+=`<text class="bzlbl" x="${M2.X.x+14}" y="${M2.X.y-12}" style="fill:#f4d58d">X</text>`+pulse(M2.X)+dot(M2.X);
 if(st=='done')s+=wreck(M2.X,'')+chest(M2.X);
 return s+house(M2.L)+buoy(M2.B)}
function m2Panel(){const st=M2.stage,P=st=='L'?'lighthouse L':'buoy B',tg=st=='L'?M2.a:M2.b;let b='';
 if(st=='L'||st=='B')b=`<p>Set the sonar beam at the <b>${P}</b> to <b>${f3(tg)}°</b>. Drag on the chart, or tap or hold the buttons, then draw the line.</p><div class="bzread" id="bzRd">${f3(M2.beam)}°</div><div class="bzrow"><button class="btn" data-act="b-10">−10°</button><button class="btn" data-act="b-1">−1°</button><button class="btn" data-act="b1">+1°</button><button class="btn" data-act="b10">+10°</button></div><div class="bzrow"><button class="btn primary" data-act="setline">Draw this line</button></div>`;
 if(st=='dive')b=`<p>Both lines are drawn. The wreck is on <b>both</b> bearings, so it must be where they cross, at <b>X</b>.</p><div class="bzrow"><button class="btn primary" data-act="dive">Dive at X</button></div>`;
 if(st=='done')b=`<div class="bzrow"><button class="btn primary" data-act="new2">${M2.r>=M2.n?'Start a new set':'Next wreck'}</button></div>`;
 return `<h3>Mission 2 · Cross bearings</h3><p class="bzmeta">Wreck ${M2.r} of ${M2.n} · Two bearings pin down one wreck</p>${dots(M2.r,M2.n)}<p class="bzq">Radio log: "The wreck lies on a bearing of <b>${f3(M2.a)}°</b> from lighthouse L and <b>${f3(M2.b)}°</b> from buoy B."</p>${b}${fbx(M2)}`}
function m2Set(){const tg=M2.stage=='L'?M2.a:M2.b;
 if(M2.beam===tg){sfx.pop();if(M2.stage=='L'){M2.stage='B';M2.beam=0;M2.fb=`Line drawn from L on ${f3(tg)}°. The wreck is somewhere on this line, but where? Now use the buoy.`}else{M2.stage='dive';M2.fb=`Second line drawn on ${f3(tg)}°.`}M2.fc='ok'}
 else{oops();let h=`The beam reads ${f3(M2.beam)}° but the log says ${f3(tg)}°.`;if(M2.beam===norm(360-tg))h+=' You turned <b>anticlockwise</b>. Bearings turn clockwise from North.';else if(M2.beam===norm(tg+180))h+=' That points the opposite way (it is the back bearing).';else h+=' Keep turning clockwise from North.';M2.fb=h;M2.fc='bad'}render()}
function m2Dive(){M2.stage='done';addCoins(15);cheer('Treasure!');M2.fb='Treasure recovered! Two bearings from two known points fix one position. +15 coins.';M2.fc='ok';if(M2.r>=M2.n)setDone();render()}

/* ---------- Mission 3: Return voyage (back bearings) ---------- */
const M3=BZ.M3||(BZ.M3={r:0,n:5,score:0});
function m3New(){if(M3.r>=M3.n){M3.r=0;M3.score=0}const g=genPair();Object.assign(M3,g,{r:M3.r+1,back:(g.t+180)%360,stage:'ask',tries:0,fb:'',fc:''})}
function m3Map(){const{A,T,t,back}=M3,m=pt(A,t/2,72);let s=north(A,105)+north(T,105)+arcB(A,0,t,48)+`<text class="bzal" x="${m.x}" y="${m.y}">${f3(t)}°</text>`+seg(A,T);
 if(M3.stage=='done'){const k=pt(T,back/2,58);s+=south(T,100)+(t<180?arcB(T,180,back,40,'fill:rgba(127,240,214,.25);stroke:#7ff0d6'):'')+arcB(T,0,back,30,'fill:rgba(244,213,141,.18);stroke:#f4d58d')+`<text class="bzal" style="fill:#f4d58d" x="${k.x}" y="${k.y}">${f3(back)}°</text>`}
 return s+wreck(T)+ship(A)}
function m3Panel(){const b=M3.stage=='ask'?`<p>The salvage is done. To sail home you need the bearing <b>back</b>. Stand at T, the wreck.</p><div class="bzrow">${inp('e.g. 245')}<button class="btn primary" data-act="chk3">Check</button><button class="btn" data-act="hint3">Hint</button></div>`
 :`<div class="bzrow"><button class="btn primary" data-act="new3">${M3.r>=M3.n?'Start a new set':'Next voyage'}</button></div>`;
 return `<h3>Mission 3 · Return voyage</h3><p class="bzmeta">Voyage ${M3.r} of ${M3.n} · Score ${M3.score}/${M3.n} · Back bearings</p>${dots(M3.r,M3.n)}<p class="bzq">The bearing of T from A is <b>${f3(M3.t)}°</b>. Find the bearing of <b>A from T</b>.</p>${b}${fbx(M3)}`}
function m3Why(){const{t,back}=M3;return t<180?`The North lines at A and T are parallel. At T, turn 180° to face South, then another ${t}° to face A (alternate angles: the green arc equals the angle at A). So ${f3(t)}° + 180° = <b>${f3(back)}°</b>.`
 :`The North lines at A and T are parallel. ${f3(t)}° is more than 180°, so subtract: ${f3(t)}° − 180° = <b>${f3(back)}°</b>. The yellow arc at T shows the turn from North to A.`}
function m3Check(){const v=readNum(ans());if(!v){M3.fb='Type a number, like 245.';M3.fc='bad';return render()}
 if(Math.round(v.n)===M3.back&&!v.s.includes('.')){if(v.s.length!==3){M3.tries++;oops('Three figures!');M3.fb=`Right angle, but write it with 3 figures: ${f3(M3.back)}°.`;M3.fc='bad';return render()}
  const g=M3.tries?5:10;addCoins(g);M3.score++;M3.stage='done';cheer();M3.fb=`Correct! +${g} coins. ${m3Why()}`;M3.fc='ok';if(M3.r>=M3.n)setDone();return render()}
 M3.tries++;oops();let h='Not yet. Picture standing at T: which way is A?';
 if(Math.round(v.n)===M3.t)h='That is the bearing of T from A. Now you are standing at <b>T</b>, facing back towards A.';
 else if(Math.round(v.n)===norm(360-M3.t))h='Subtracting from 360° does not give a back bearing. Facing the opposite way is a half turn: 180°.';
 else if(adiff(v.n,M3.back)<=10)h='Close. A back bearing is exactly 180° different from the original.';
 if(M3.tries>=3){M3.stage='done';M3.fb=`The answer is <b>${f3(M3.back)}°</b>. ${m3Why()}`;if(M3.r>=M3.n)setDone()}else M3.fb=h;M3.fc='bad';render()}

/* ---------- Mission 4: Navigator's maths (trigonometry) ---------- */
const M4=BZ.M4||(BZ.M4={r:0,n:5,score:0}),O={x:320,y:280},K=40;
function m4New(){if(M4.r>=M4.n){M4.r=0;M4.score=0}let e,n;do{e=ri(-6,6);n=ri(-5,5)}while(!e||!n);
 const T={x:O.x+e*K,y:O.y-n*K},t=brg(O,T);Object.assign(M4,{r:M4.r+1,e,n,T,t,al:Math.atan(Math.abs(e)/Math.abs(n))*D,ans:Math.round(t*10)/10,stage:'ask',tries:0,hint:false,fb:'',fc:''})}
const f1=x=>x.toFixed(1).padStart(5,'0');
function m4Bits(){const{e,n}=M4;return{ns:n>0?'North':'South',q:(n>0?'north':'south')+'-'+(e>0?'east':'west'),form:n>0&&e>0?'α':n<0&&e>0?'180° − α':n<0&&e<0?'180° + α':'360° − α'}}
function m4Map(){const{T,e,n,t}=M4,A=O,C={x:A.x,y:T.y},G='fill:rgba(127,240,214,.25);stroke:#7ff0d6';
 const a1=n>0?(e>0?0:t):(e>0?t:180),a2=n>0?(e>0?t:360):(e>0?180:t),am=pt(A,a1+(((a2-a1)%360+360)%360)/2,54);
 return `<rect width="600" height="600" fill="url(#bzGrid2)"/>`+seg(A,C,'bzray')+seg(C,T,'bzray')+seg(A,T)
 +`<path d="M${C.x+(e>0?12:-12)} ${C.y}V${C.y+(n>0?12:-12)}H${C.x}" fill="none" stroke="#7ff0d6" stroke-width="2"/>`
 +`<text class="bzkm" x="${A.x+(e>0?-34:34)}" y="${(A.y+C.y)/2}">${Math.abs(n)} km</text><text class="bzkm" x="${(C.x+T.x)/2}" y="${C.y+(n>0?-16:18)}">${Math.abs(e)} km</text>`
 +arcB(A,a1,a2,34,G)+`<text class="bzal" style="fill:#7ff0d6" x="${am.x}" y="${am.y}">α</text>`+north(A,n>0?60:110)+(M4.stage=='done'?arcB(A,0,t,22):'')
 +`<text x="580" y="585" text-anchor="end" fill="#cfeeea" font-size="15">1 square = 1 km</text>`+wreck(T)+ship(A)}
function m4Sol(){const{e,n,al,t}=M4,{ns,q,form}=m4Bits();return `<ol><li>Right-angled triangle: ${Math.abs(n)} km ${n>0?'north':'south'} and ${Math.abs(e)} km ${e>0?'east':'west'} of A.</li><li>Angle α at A, measured from the ${ns} line: tan α = opposite ÷ adjacent = ${Math.abs(e)} ÷ ${Math.abs(n)}, so α = ${al.toFixed(1)}°.</li><li>T is ${q} of A, so bearing = ${form} = <b>${f1(t)}°</b>.</li></ol>`}
function m4Panel(){let b;
 if(M4.stage=='ask')b=`<p>Use trigonometry on the right-angled triangle. Give your answer to 1 decimal place.</p><div class="bzrow">${inp('e.g. 121.0','decimal')}<button class="btn primary" data-act="chk4">Check</button><button class="btn" data-act="hint4">Hint</button></div>${M4.hint?`<div class="bzfb info">Step 1: α at A is measured from the ${m4Bits().ns} line, so tan α = ${Math.abs(M4.e)} ÷ ${Math.abs(M4.n)}. Step 2: decide which quadrant T is in, then turn α into a clockwise angle from North.</div>`:''}`;
 else b=`<div class="bzrow"><button class="btn primary" data-act="new4">${M4.r>=M4.n?'Start a new set':'Next wreck'}</button></div>`;
 return `<h3>Mission 4 · Navigator's maths</h3><p class="bzmeta">Wreck ${M4.r} of ${M4.n} · Score ${M4.score}/${M4.n} · Calculator allowed</p>${dots(M4.r,M4.n)}<p class="bzq">Wreck T is <b>${Math.abs(M4.e)} km ${M4.e>0?'east':'west'}</b> and <b>${Math.abs(M4.n)} km ${M4.n>0?'north':'south'}</b> of ship A. Calculate the bearing of T from A.</p>${b}${fbx(M4)}`}
function m4Check(){const v=readNum(ans());if(!v){M4.fb='Type a number, like 121.0';M4.fc='bad';return render()}
 if(Math.abs(v.n-M4.ans)<=0.1){const g=M4.tries||M4.hint?8:15;addCoins(g);M4.score++;M4.stage='done';cheer();M4.fb=`Correct! +${g} coins.${m4Sol()}`;M4.fc='ok';if(M4.r>=M4.n)setDone();return render()}
 M4.tries++;oops();const{e,n,al}=M4,{form}=m4Bits(),alt=90-al,alt2=n>0&&e>0?alt:n<0&&e>0?180-alt:n<0&&e<0?180+alt:360-alt;let h='Not yet. Check your triangle and which quadrant T is in.';
 if(Math.abs(v.n-al)<=0.15)h=`${al.toFixed(1)}° is α, the angle inside the triangle. Now turn it into a bearing: here, bearing = ${form}.`;
 else if(Math.abs(v.n-alt2)<=0.15||Math.abs(v.n-alt)<=0.15)h='Check opposite and adjacent. α is at A, against the North–South line, so the opposite side is the east–west distance.';
 else if(Math.abs(v.n-norm(M4.t+180))<=0.6)h='That is the bearing of A from T. Stand at A.';
 if(M4.tries>=3){M4.stage='done';M4.fb=`Here is the working:${m4Sol()}`;if(M4.r>=M4.n)setDone()}else M4.fb=h;M4.fc='bad';render()}

/* ---------- Sonar hunt (game) ---------- */
/* World is in km (x east, y north). The radar view is centred on the ship: 50 px per km, 5 km range. */
const H=BZ.H||(BZ.H={r:0,n:5,score:0,period:4.2}),CV={x:300,y:300},PX=50;
const vw=P=>({x:CV.x+(P.x-H.S.x)*PX,y:CV.y-(P.y-H.S.y)*PX});
const kmd=(P,Q)=>Math.hypot(P.x-Q.x,P.y-Q.y);
const wpt=(P,b,d)=>({x:P.x+d*Math.sin(b/D),y:P.y+d*Math.cos(b/D)});
function huntNew(){if(H.r>=H.n){H.r=0;H.score=0}const S={x:0,y:0},W=wpt(S,ri(0,359),1.5+0.5*ri(0,6)+rnd(-.08,.08)),dec=[];
 const kinds=['rocks','fish','rocks','fish','rocks'];
 for(let i=0;i<400&&dec.length<ri(4,5);i++){const P=wpt(S,ri(0,359),rnd(1,4.8));if(kmd(P,W)>0.9&&dec.every(q=>kmd(q,P)>0.8))dec.push(Object.assign(P,{k:kinds[dec.length],rot:ri(0,179),seen:false}))}
 const noise=[];for(let i=0;i<22;i++)noise.push(wpt(S,ri(0,359),rnd(0.4,5)));
 Object.assign(H,{r:H.r+1,S,W:Object.assign(W,{rot:ri(0,179)}),dec,noise,trail:[],stage:'scan',beam:0,tries:0,taps:0,head:0,sail:null,fb:'',fc:''})}
function radarStatic(){let s=`<rect width="600" height="600" fill="#021a1d"/><circle cx="300" cy="300" r="262" fill="#032b2a" stroke="#0f5a52" stroke-width="2"/>`;
 for(let k=1;k<=5;k++){s+=`<circle cx="300" cy="300" r="${k*PX}" fill="none" stroke="rgba(127,240,214,${k==5?.35:.18})" stroke-width="1.2"/>`;const t=pt(CV,112,k*PX-8);s+=`<text x="${t.x}" y="${t.y}" fill="rgba(200,255,240,.7)" font-size="13" text-anchor="middle">${k} km</text>`}
 for(let a=0;a<360;a+=5){const l=a%30==0?14:a%10==0?9:5,o=pt(CV,a,262),i=pt(CV,a,262-l);s+=`<line x1="${o.x}" y1="${o.y}" x2="${i.x}" y2="${i.y}" stroke="rgba(200,255,240,.8)" stroke-width="${a%30==0?2:1}"/>`}
 for(let a=0;a<360;a+=30){const t=pt(CV,a,280);s+=`<text class="bzdl" x="${t.x}" y="${t.y}">${f3(a)}</text>`}
 s+=`<line x1="300" y1="300" x2="300" y2="38" stroke="rgba(255,255,255,.35)" stroke-dasharray="4 6"/>`;
 let w='';for(let i=0;i<10;i++){const a1=-(i+1)*4,a2=-i*4,A=pt(CV,a1,262),E=pt(CV,a2,262);w+=`<path d="M300 300L${A.x} ${A.y}A262 262 0 0 1 ${E.x} ${E.y}Z" fill="rgba(127,240,214,${(.2*(1-i/10)).toFixed(3)})"/>`}
 H.wedge=w+`<line x1="300" y1="300" x2="300" y2="38" stroke="#9dffe6" stroke-width="2.5"/>`;
 return s+`<clipPath id="bzClip"><circle cx="300" cy="300" r="263"/></clipPath><g id="bzHD" clip-path="url(#bzClip)"></g>`}
function echo(P,op,k,rot){const v=vw(P);if(dist(v,CV)>258)return'';const f=`fill="#9dffe6" opacity="${op.toFixed(3)}"`;
 if(k=='wreck')return `<ellipse cx="${v.x}" cy="${v.y}" rx="8" ry="3.2" transform="rotate(${rot} ${v.x} ${v.y})" ${f}/><circle cx="${v.x+6}" cy="${v.y-5}" r="1.8" ${f}/>`;
 if(k=='rocks')return [[0,0,3.4],[6,3,2.6],[-4,5,2.4],[2,-6,2]].map(([dx,dy,r])=>`<circle cx="${v.x+dx}" cy="${v.y+dy}" r="${r}" ${f}/>`).join('');
 if(k=='fish')return [[0,0],[7,2],[-6,3],[3,-6],[-3,-4],[9,-4]].map(([dx,dy])=>`<circle cx="${v.x+dx}" cy="${v.y+dy}" r="1.6" ${f}/>`).join('');
 return `<circle cx="${v.x}" cy="${v.y}" r="1.6" ${f}/>`}
function huntFrame(now){const el=$('bzHD');if(!el)return;
 if(H.sail){const k=Math.min(1,(now-H.sail.t0)/H.sail.dur),e=k<.5?2*k*k:1-((-2*k+2)**2)/2;H.S={x:H.sail.a.x+(H.sail.b.x-H.sail.a.x)*e,y:H.sail.a.y+(H.sail.b.y-H.sail.a.y)*e};if(k>=1){H.S=H.sail.b;H.sail=null;huntArrive();return}}
 const sw=calm?null:(now/1000*360/H.period)%360,fade=(P,base)=>{if(sw===null)return base*.6;const b=brg(CV,vw(P)),since=((sw-b+360)%360)/360*H.period;return base*Math.max(0,1-since/2.6)};
 let s='';
 for(const g of H.trail){const a=vw(g.a),b=vw(g.b);s+=`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#f4d58d" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/>`}
 if(H.sail){const b=vw(H.sail.b);s+=`<circle cx="${b.x}" cy="${b.y}" r="6" fill="none" stroke="#f4d58d" stroke-width="2"/>`}
 for(const P of H.noise)s+=echo(P,fade(P,.3),'n');
 for(const P of H.dec){s+=echo(P,fade(P,.6),P.k,P.rot);if(P.seen){const v=vw(P);s+=`<path d="M${v.x-6} ${v.y-6}l12 12m0-12l-12 12" stroke="#ff7a5c" stroke-width="2.5" opacity=".8"/>`}}
 if(H.stage=='won'){const v=vw(H.W);s+=wreck(v,'')+chest(v)}else{s+=echo(H.W,fade(H.W,.62),'wreck',H.W.rot);if(H.stage!='scan'){const v=vw(H.W);s+=`<circle cx="${v.x}" cy="${v.y}" r="16" fill="none" stroke="#f4d58d" stroke-width="2" stroke-dasharray="5 4"/><text class="bzlbl" style="fill:#f4d58d;font-size:18px" x="${v.x+18}" y="${v.y-14}">Contact</text>`}}
 if(sw!==null)s+=`<g transform="rotate(${sw.toFixed(2)} 300 300)">${H.wedge}</g>`;
 if(H.stage=='report'){const e=pt(CV,H.beam,262);s+=`<line x1="300" y1="300" x2="${e.x}" y2="${e.y}" stroke="#ff7a5c" stroke-width="2.5" stroke-dasharray="9 6"/><circle cx="${e.x}" cy="${e.y}" r="6" fill="#ff7a5c"/>`}
 s+=`<g transform="translate(300 300) rotate(${H.head})"><path d="M0 -17L8 -4V12H-8V-4Z" fill="#ff7a5c" stroke="#fff" stroke-width="1.5"/><rect x="-4" y="-2" width="8" height="7" fill="#eaf7f4"/></g>`;
 el.innerHTML=s}
function huntLoop(now){if(BZ.mode!=='hunt'||!svg.isConnected){H.raf=0;return}huntFrame(now);H.raf=requestAnimationFrame(huntLoop)}
const capt=t=>`<div style="display:flex;gap:10px;align-items:flex-start"><svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true" style="flex:none"><circle cx="23" cy="27" r="14" fill="#f3c9a0"/><path d="M7 18h32l-4-9H11z" fill="#1d2f4a"/><rect x="6" y="17" width="34" height="4" rx="2" fill="#1d2f4a"/><circle cx="23" cy="13" r="2.5" fill="#f4d58d"/><circle cx="18" cy="27" r="1.8" fill="#222"/><circle cx="28" cy="27" r="1.8" fill="#222"/><path d="M17 34q6 4 12 0" stroke="#7a4a2a" stroke-width="2" fill="none"/></svg><p class="bzq" style="margin:0;flex:1"><b>Captain Tan:</b> ${t}</p></div>`;
function huntPanel(){const st=H.stage;let b='';
 if(st=='scan')b=capt('The old charts say a wreck lies within 5 km of us. Watch the sonar sweep and tap the echo you think is the wreck. Careful: rocks and fish echo too.');
 if(st=='report')b=capt(H.tries?'Still no wreck here, navigator. The contact is on the screen. Report again from where we are now.':'Contact! Navigator, give me the <b>bearing</b> and <b>distance</b> of that echo from our ship.')+`<p>Drag on the radar to swing the orange bearing line onto the echo, then read the outer scale. Each ring is 1 km.</p><div class="bzrow"><button class="btn" data-act="b-1">−1°</button><button class="btn" data-act="b1">+1°</button></div><div class="bzrow"><label>Bearing ${inp('e.g. 045')}</label><label>Distance <input class="bzin" id="bzDist" inputmode="decimal" autocomplete="off" aria-label="Distance in km" placeholder="e.g. 2.5" style="width:100px"> km</label></div><div class="bzrow"><button class="btn primary" data-act="chkH">Full ahead!</button></div>`;
 if(st=='sail')b=capt(H.ret?'Turning back to our starting point…':`Full ahead on ${f3(H.rep.b)}° for ${H.rep.d} km!`);
 if(st=='won')b=capt(H.tries?'We found it in the end. Good navigating!':'Right on top of it! Send down the divers!')+`<div class="bzrow"><button class="btn primary" data-act="newH">${H.r>=H.n?'Start a new voyage':'Next wreck'}</button></div>`;
 return `<h3>Sonar hunt</h3><p class="bzmeta">Wreck ${H.r} of ${H.n} · Found ${H.score}</p>${dots(H.r,H.n)}${b}${fbx(H)}`}
function huntPick(p){if(H.stage!='scan')return;const near=(P,r=24)=>dist(vw(P),p)<=r;
 if(near(H.W)){sfx.pop();H.stage='report';H.beam=0;H.fb='Contact locked. Now work out where it is.';H.fc='ok';return render()}
 const d=H.dec.find(q=>near(q));H.taps++;
 if(d){oops(d.k=='fish'?'Just fish!':'Just rocks!');d.seen=true;H.fb=d.k=='fish'?'Just a school of fish. Keep watching the sweep.':'Just rocks on the seabed. A wreck gives a longer, narrower echo.';H.fc='bad'}
 else{H.fb='Nothing there. Tap right on an echo as the sweep passes.';H.fc='info'}render()}
function huntReport(){const v=readNum(ans()),dv=($('bzDist').value||'').trim(),d=parseFloat(dv);
 if(!v||v.n>=360){H.fb='Give the bearing as a number, like 045.';H.fc='bad';return render()}
 if(v.s.length!==3||v.s.includes('.')){oops('Three figures!');H.fb=`Captain: "Three figures, navigator! Say ${String(Math.round(v.n)).padStart(3,'0')}°."`;H.fc='bad';return render()}
 if(!(d>0&&d<=6)||!/^\d+(\.\d+)?$/.test(dv)){H.fb='Give the distance in km, like 2.5 (the radar reaches 5 km).';H.fc='bad';return render()}
 const tb=brg({x:0,y:0},{x:H.W.x-H.S.x,y:-(H.W.y-H.S.y)}),td=kmd(H.S,H.W),b=v.n;
 H.rep={b,d,tb,td};H.head=b;const a=H.S,to=wpt(a,b,d);H.trail.push({a,b:to});H.sail={a,b:to,t0:performance.now(),dur:calm?10:1200+d*450};H.stage='sail';H.fb='';H.fc='';render()}
function huntArrive(){if(H.ret){H.ret=false;H.stage='report';render();return}const off=kmd(H.S,H.W),{b,d,tb,td}=H.rep;
 if(off<=0.45){const g=H.tries==0?20:H.tries==1?12:6;addCoins(g);H.score++;H.stage='won';cheer('Treasure!');if(!calm)try{confetti(40)}catch(e){}
  H.fb=`Treasure recovered! +${g} coins. The wreck was on ${f3(tb)}°, ${td.toFixed(1)} km away.`;H.fc='ok';if(H.r>=H.n)setDone();return render()}
 H.tries++;H.stage='report';H.beam=b;oops('Nothing here!');let h=[];
 if(adiff(b,360-tb)<=6&&adiff(b,tb)>6)h.push('Your bearing looks <b>anticlockwise</b>. Bearings turn clockwise from North.');
 else if(adiff(b,tb+180)<=6)h.push('You sailed the <b>opposite</b> way: that was the back bearing.');
 else if(adiff(b,tb)>4)h.push('The bearing was off. Line the orange bearing line up exactly on the echo and read the outer scale.');
 if(Math.abs(d-td)>0.4)h.push(`The distance was off. Count the rings from the ship: each one is 1 km.`);
 if(H.tries>=3)h.push(`Captain: "From here it's ${f3(brg(CV,vw(H.W)))}°, about ${kmd(H.S,H.W).toFixed(1)} km. Try that."`);
 else if(kmd(H.S,H.W)<=4.6)h.push('The ship has moved, so measure again from where it is now.');
 if(kmd(H.S,H.W)>4.6){h.push('Captain: "The contact is nearly off our radar. Back to where we started!"');const a=H.S,to={x:0,y:0};H.trail.push({a,b:to});H.head=brg(CV,vw(to));H.sail={a,b:to,t0:performance.now(),dur:calm?10:1500};H.ret=true;H.stage='sail'}
 H.fb=h.join(' ');H.fc='bad';render()}

/* ---------- core ---------- */
const cur=()=>BZ.mode=='m1'?M1:BZ.mode=='m2'?M2:BZ.mode=='hunt'&&H.stage=='report'?H:null;
function rotC(){if(BZ.mode=='hunt'&&H.stage=='report')return CV;if(BZ.mode=='m1'&&M1.stage=='sweep')return M1.from=='A'?M1.A:M1.T;if(BZ.mode=='m2'&&(M2.stage=='L'||M2.stage=='B'))return M2.stage=='L'?M2.L:M2.B;return null}
const MAPS={hunt:radarStatic,learn:learnMap,m1:m1Map,m2:m2Map,m3:m3Map,m4:m4Map},PANELS={hunt:huntPanel,learn:learnPanel,m1:m1Panel,m2:m2Panel,m3:m3Panel,m4:m4Panel};
function drawMap(){dyn.innerHTML=MAPS[BZ.mode]();svg.classList.toggle('bzrot',!!rotC());if(BZ.mode=='hunt'){huntFrame(performance.now());if(!H.raf)H.raf=requestAnimationFrame(huntLoop)}}
function render(){drawMap();panel.innerHTML=PANELS[BZ.mode]();$('bzTabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==BZ.mode))}
function setBeam(v){const o=cur();if(!o)return;o.beam=norm(v);if(BZ.mode=='hunt')return;drawMap();const r=$('bzRd');if(r)r.textContent=f3(o.beam)+'°'}
function go(m){BZ.mode=m;if(m=='hunt'&&!H.W)huntNew();if(m=='m1'&&!M1.A)m1New();if(m=='m2'&&!M2.L)m2New();if(m=='m3'&&!M3.A)m3New();if(m=='m4'&&!M4.T)m4New();render();if(m=='learn'&&L.step==3)animArc()}
const svgPt=ev=>{const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse());return{x:p.x,y:p.y}};
$('bzTabs').onclick=e=>{const b=e.target.closest('button');if(b){sfx.tap();go(b.dataset.m)}};
svg.addEventListener('pointerdown',e=>{if(BZ.mode=='hunt'&&H.stage=='scan'){huntPick(svgPt(e));return}const h=e.target.closest('.bzhit');if(h&&BZ.mode=='m1'&&M1.stage=='pick'){m1Pick(h.dataset.p);return}
 const c=rotC();if(!c)return;BZ.drag=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}setBeam(brg(c,svgPt(e)));e.preventDefault()});
svg.addEventListener('pointermove',e=>{if(!BZ.drag)return;const c=rotC();if(c)setBeam(brg(c,svgPt(e)))});
const end=()=>{BZ.drag=false};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
svg.addEventListener('keydown',e=>{if(!rotC())return;const s=e.shiftKey?10:1;if(e.key=='ArrowRight'||e.key=='ArrowUp'){setBeam(cur().beam+s);e.preventDefault()}if(e.key=='ArrowLeft'||e.key=='ArrowDown'){setBeam(cur().beam-s);e.preventDefault()}});
/* press and hold a turn button: one step at once, then repeats, speeding up the longer it is held */
let holdT=0;const stopHold=()=>{clearTimeout(holdT);holdT=0};
panel.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-act]');if(!b||!/^b-?\d+$/.test(b.dataset.act)||!cur())return;e.preventDefault();stopHold();
 const st=parseInt(b.dataset.act.slice(1));let n=0;setBeam(cur().beam+st);
 const rep=()=>{if(!cur()||!b.isConnected)return stopHold();setBeam(cur().beam+st);n++;holdT=setTimeout(rep,n<6?80:n<20?40:20)};holdT=setTimeout(rep,350)});
['pointerup','pointercancel','blur'].forEach(t=>addEventListener(t,stopHold));panel.addEventListener('pointerleave',stopHold);panel.addEventListener('contextmenu',e=>{if(e.target.closest('[data-act^=b]'))e.preventDefault()});
panel.addEventListener('keydown',e=>{if(e.key=='Enter'&&(e.target.id=='bzAns'||e.target.id=='bzDist')){const b=panel.querySelector('[data-act^=chk]');if(b)b.click()}});
panel.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a=='next'){sfx.tap();L.step++;render();if(L.step==3)animArc()}
 else if(a=='prev'){sfx.tap();L.step--;render();if(L.step==3)animArc()}
 else if(a=='demo'){sfx.tap();newDemo();render()}
 else if(a=='go1'){sfx.pop();go('m1')}else if(a=='goH'){sfx.pop();go('hunt')}
 else if(a=='chkH')huntReport();else if(a=='newH'){sfx.tap();huntNew();render()}
 else if(/^b-?\d+$/.test(a)){if(!e.detail)setBeam(cur().beam+parseInt(a.slice(1)))}
 else if(a=='lock')m1Lock();else if(a=='chk1')m1Check();else if(a=='new1'){sfx.tap();m1New();render()}
 else if(a=='setline')m2Set();else if(a=='dive')m2Dive();else if(a=='new2'){sfx.tap();m2New();render()}
 else if(a=='chk3')m3Check();else if(a=='hint3'){M3.fb=M3.t<180?`${f3(M3.t)}° is less than 180°, so add 180°.`:`${f3(M3.t)}° is 180° or more, so subtract 180°.`;M3.fc='info';render()}else if(a=='new3'){sfx.tap();m3New();render()}
 else if(a=='chk4')m4Check();else if(a=='hint4'){M4.hint=true;render()}else if(a=='new4'){sfx.tap();m4New();render()}});
if(!L.A)newDemo();purse();go(BZ.mode);try{qubi('gQ','wave','Ahoy! Let’s find some wrecks.',true)}catch(e){}}

addGame('s3-bearings',{level:'Sec 3',sec:'s3',strand:'geo',glyph:'⚓',title:'Sunken Ships',topic:'Bearings',ownStart:true,modes:[['solo','Solo']],
 how:'Salvage sunken ships with bearings. Start with the briefing on how to obtain a bearing, hunt wrecks on the sonar and guide the captain to them, then measure with sonar, fix a wreck with two bearings, find back bearings and calculate bearings with trigonometry.',
 custom(stage){bzMount(stage)}});
