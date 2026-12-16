/* ================= SEC 3–4 · BEARINGS: Sunken Ships ================= */
/* Own-start game: a briefing on how to obtain a bearing, then four missions
   (sonar lock, cross bearings, back bearings, bearings by trigonometry). Coins carry over between missions until the page reloads. */
const BZ={mode:'learn',coins:0,sets:0,drag:false};let BZKIND='lab';
function bzCss(){if($('bzCss'))return;const s=document.createElement('style');s.id='bzCss';s.textContent=`
.bz{display:grid;gap:14px;min-width:0;font-family:var(--body)}
.bz *{box-sizing:border-box;min-width:0}
.bzhead{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
.bzpurse{display:flex;gap:10px;align-items:center;border:2px solid var(--ink);border-radius:14px;padding:6px 12px;background:var(--soft)}
.bzpurse b{font:700 1.6rem var(--display);line-height:1}.bzpurse small{display:block;color:var(--muted);font-size:13px}
.bztabs{display:flex;flex-wrap:wrap;gap:8px}.bztabs[hidden]{display:none}.bztabs .btn[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.bzgame{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:16px;align-items:start}
.bzmw{position:relative}
.bztoast{position:absolute;left:50%;top:14px;transform:translate(-50%,-12px);width:max-content;max-width:calc(100% - 28px);padding:10px 16px;border-radius:14px;font:700 1.05rem/1.35 var(--body);text-align:center;color:#fff;background:#16233a;box-shadow:0 6px 18px rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;z-index:2}
.bztoast.ok{background:#1f8a55}.bztoast.bad{background:#c8432f}.bztoast.on{opacity:1;transform:translate(-50%,0)}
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
.bzsk{border:2px solid var(--line,#cbd5e1);border-radius:12px;padding:8px 10px;margin:.5rem 0;background:var(--surface,#fff)}.bzsk>b{display:block;margin-bottom:2px}
.bzask{margin:.5rem 0 .2rem;font-size:1.05rem}
.bzq{font-size:1.15rem;background:var(--soft);border-radius:12px;padding:10px 14px;border-left:5px solid #ff7a5c}
.bzkey{display:grid;gap:6px;font-size:.92rem}.bzkey span{display:flex;gap:10px;align-items:center}
.bzrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.bz [data-act^=b]{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.bzread{font:700 3.2rem var(--display);line-height:1;color:#0b968b}
.bzbig{font:700 2rem var(--display);color:#e0553a}
.bzin{font:700 1.3rem var(--body);width:130px;min-height:48px;padding:0 12px;border-radius:12px;border:2px solid var(--ink);background:var(--surface);color:var(--ink)}
.bzfb{border-radius:12px;padding:10px 14px;display:none;line-height:1.5}.bzfb.ok{display:block;background:color-mix(in srgb,var(--good,#2e9e5b) 22%,var(--surface))}.bzfb.bad{display:block;background:color-mix(in srgb,var(--bad,#d9534f) 20%,var(--surface))}.bzfb.info{display:block;background:var(--soft)}
.bzp ol{margin:4px 0 0;padding-left:22px}.bzp li{margin:3px 0}
.bzdots{display:flex;gap:6px}.bzdots i{width:12px;height:12px;border-radius:50%;background:var(--line)}.bzdots i.on{background:#0b968b}
.bzrules{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:10px}.bzrules[hidden]{display:none}
.bzrem{border:2px solid var(--line);border-radius:12px;padding:8px 12px 8px 30px;margin:0;font-size:.95rem;background:var(--soft)}.bzrem li{margin:2px 0}.bzrem b{color:#e0553a}
.bzlv{display:flex;flex-wrap:wrap;gap:6px}.bzlv .btn{min-height:40px;padding:0 12px}.bzlv .btn[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.bzrules div{border:2px solid var(--line);border-radius:14px;padding:10px 12px;background:var(--soft)}.bzrules b{display:block;font:700 1.15rem var(--display);color:#e0553a}.bzrules p{margin:2px 0 0;font-size:.95rem}
`;document.head.appendChild(s)}

/* kind 'hunt' = the Sonar Hunt game (index.html); kind 'lab' = the Bearings Lab applet (secondary.html): briefing plus four missions */
/* api: Sonar Hunt runs as one wreck per arcade round, so Solo, vs Robot, Pass & play and Online room all come from the arcade kit */
/* ghost: the Solo secret level (the Ghost Galleon), opened by scoring 80% or more */
function bzMount(stage,kind='lab',api,ghost,htype){BZ.api=kind==='hunt'?api:null;BZ.htype=htype||'wreck';BZ.ghost=!!(kind==='hunt'&&ghost);BZ.ghostFinal=ghost==='final';BZKIND=kind;bzCss();if(kind==='hunt')BZ.mode='hunt';else if(BZ.mode==='hunt')BZ.mode='learn';
stage.innerHTML=`<div class="bz">
 <div class="bzhead"><p style="margin:0;max-width:60ch">${kind==="hunt"?(!BZ.ghost&&typeof ctx!=="undefined"&&ctx.level&&ctx.level!=="easy"?({rescue:"Calculate where the missing sailor is, then send the rescue boat. Our sonar only reaches 0.6 km, so it picks her up when you get close.",pirate:"Calculate the bearing of the hidden pirate ship, then fire the cannon. No tapping needed.",wreck:"Calculate where the buried wreck is, then sail there. Our sonar only reaches 0.6 km, so it picks the wreck up when you get close."})[BZ.htype]:BZ.ghost?"Find the Ghost Galleon before she vanishes, then give her bearing and distance.":BZ.htype=="rescue"?"Find the missing sailor and send the rescue boat on the correct bearing and distance.":BZ.htype=="pirate"?"Work out the bearing of the pirate ship and fire the cannon.":"Find the wreck and guide the captain to it with a correct bearing and distance."):"Learn how to obtain a bearing, then practise each skill. Recover the gold as you go."}</p>
  <div class="bzpurse" ${kind==="hunt"?"hidden":""}><svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true"><rect x="2" y="12" width="30" height="16" rx="3" fill="#a0612f"/><path d="M2 14a15 10 0 0 1 30 0z" fill="#c27a3e"/><rect x="2" y="13" width="30" height="3" fill="#f4d58d"/><rect x="14" y="14" width="6" height="7" rx="1" fill="#f4d58d"/></svg><div><b id="bzCoins">0</b><small id="bzRank">Deckhand</small></div></div></div>
 <div class="bztabs" id="bzTabs" ${kind==="hunt"?"hidden":""}>
  <button class="btn" data-m="learn">Briefing: how to get a bearing</button><button class="btn" data-m="m1">1 · Sonar lock</button><button class="btn" data-m="m2">2 · Cross bearings</button><button class="btn" data-m="m3">3 · Return voyage</button><button class="btn" data-m="m4">4 · Navigator's maths</button>
 </div>
 <div class="bzgame">
  <div class="bzmw"><div class="bztoast" id="bzToast" role="status"></div><svg class="bzmap" id="bzMap" data-zb="1" viewBox="0 0 600 600" tabindex="0" role="img" aria-label="Sea chart">
   <defs><radialGradient id="bzSea" cx="45%" cy="40%" r="75%"><stop offset="0" stop-color="#13697a"/><stop offset="1" stop-color="#062d39"/></radialGradient>
    <pattern id="bzGrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.07)"/></pattern>
    <pattern id="bzGrid2" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,.22)"/></pattern></defs>
   <rect width="600" height="600" fill="url(#bzSea)"/><rect width="600" height="600" fill="url(#bzGrid)"/>
   <g fill="none" stroke="rgba(255,255,255,.07)" stroke-width="2"><path d="M-10 120 C120 80 200 170 330 120 S520 60 610 110"/><path d="M-10 470 C110 430 230 520 360 470 S520 420 610 480"/><path d="M80 610 C120 520 40 420 90 330"/><path d="M560 -10 C500 90 590 190 530 290"/></g>
   <g transform="translate(40 560)" opacity=".6"><path d="M0 -22 L5 0 L0 22 L-5 0Z M-22 0 L0 -5 L22 0 L0 5Z" fill="#cfeeea"/><text y="-27" text-anchor="middle" fill="#cfeeea" font-size="13" font-weight="700">N</text></g>
   <g id="bzDyn"></g></svg>
  </div>
  <section class="bzp" id="bzPanel" aria-live="polite"></section>
 </div>
 <div class="bzrules" ${kind==="hunt"?"hidden":""}>
  <div><b>1 · Stand at "from"</b><p>"Bearing of T from A": you stand at A. The North line goes there.</p></div>
  <div><b>2 · Start at North</b><p>Every bearing starts from a North line drawn straight up.</p></div>
  <div><b>3 · Turn clockwise</b><p>N 000°, E 090°, S 180°, W 270°.</p></div>
  <div><b>4 · Three figures</b><p>7° is 007°. Bearing of A from B: add or subtract 180° to the bearing of B from A.</p></div>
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
function setDone(){const st=stars();if(BZKIND==='hunt'){if(typeof setBest==='function')setBest('s3-sonar',st);setTimeout(()=>typeof arcReport==='function'&&arcReport('s3-sonar',BZ.coins,{stars:st,mode:'solo',level:['easy','mixed','hard'][H.lv||0],again:BZ.sets++>0}),300)}if(st>=2&&!calm)confetti(80);try{qubi('gQ','party',`Set complete! ${BZ.coins} coins so far.`,true)}catch(e){}}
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
 <div class="bzrow"><button class="btn" data-act="prev" ${L.step==0?'disabled':''}>Back</button><button class="btn primary" data-act="${last?'go1':'next'}">${last?'Start Mission 1':'Next step'}</button><button class="btn" data-act="demo">New example</button></div>`}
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
 else{oops();let h=`The beam reads ${f3(M2.beam)}° but the log says ${f3(tg)}°.`;if(M2.beam===norm(360-tg))h+=' You turned <b>anticlockwise</b>. Bearings turn clockwise from North.';else if(M2.beam===norm(tg+180))h+=' That points the opposite way (add or subtract 180° turns it round).';else h+=' Keep turning clockwise from North.';M2.fb=h;M2.fc='bad'}render()}
function m2Dive(){M2.stage='done';addCoins(15);cheer('Treasure!');M2.fb='Treasure recovered! Two bearings from two known points fix one position. +15 coins.';M2.fc='ok';if(M2.r>=M2.n)setDone();render()}

/* ---------- Mission 3: Return voyage (back bearings) ---------- */
const M3=BZ.M3||(BZ.M3={r:0,n:5,score:0});
function m3New(){if(M3.r>=M3.n){M3.r=0;M3.score=0}const g=genPair();Object.assign(M3,g,{r:M3.r+1,back:(g.t+180)%360,stage:'ask',tries:0,fb:'',fc:''})}
function m3Map(){const{A,T,t,back}=M3,m=pt(A,t/2,72);let s=north(A,105)+north(T,105)+arcB(A,0,t,48)+`<text class="bzal" x="${m.x}" y="${m.y}">${f3(t)}°</text>`+seg(A,T);
 if(M3.stage=='done'){const k=pt(T,back/2,58);s+=south(T,100)+(t<180?arcB(T,180,back,40,'fill:rgba(127,240,214,.25);stroke:#7ff0d6'):'')+arcB(T,0,back,30,'fill:rgba(244,213,141,.18);stroke:#f4d58d')+`<text class="bzal" style="fill:#f4d58d" x="${k.x}" y="${k.y}">${f3(back)}°</text>`}
 return s+wreck(T)+ship(A)}
function m3Panel(){const b=M3.stage=='ask'?`<p>The salvage is done. To sail home you need the bearing <b>back</b>. Stand at T, the wreck.</p><div class="bzrow">${inp('e.g. 245')}<button class="btn primary" data-act="chk3">Check</button><button class="btn" data-act="hint3">Hint</button></div>`
 :`<div class="bzrow"><button class="btn primary" data-act="new3">${M3.r>=M3.n?'Start a new set':'Next voyage'}</button></div>`;
 return `<h3>Mission 3 · Return voyage</h3><p class="bzmeta">Voyage ${M3.r} of ${M3.n} · Score ${M3.score}/${M3.n} · Turning a bearing round</p>${dots(M3.r,M3.n)}<p class="bzq">The bearing of T from A is <b>${f3(M3.t)}°</b>. Find the bearing of <b>A from T</b>.</p>${b}${fbx(M3)}`}
function m3Why(){const{t,back}=M3;return t<180?`The North lines at A and T are parallel. At T, turn 180° to face South, then another ${t}° to face A (alternate angles: the green arc equals the angle at A). So ${f3(t)}° + 180° = <b>${f3(back)}°</b>.`
 :`The North lines at A and T are parallel. ${f3(t)}° is more than 180°, so subtract: ${f3(t)}° − 180° = <b>${f3(back)}°</b>. The yellow arc at T shows the turn from North to A.`}
function m3Check(){const v=readNum(ans());if(!v){M3.fb='Type a number, like 245.';M3.fc='bad';return render()}
 if(Math.round(v.n)===M3.back&&!v.s.includes('.')){if(v.s.length!==3){M3.tries++;oops('Three figures!');M3.fb=`Right angle, but write it with 3 figures: ${f3(M3.back)}°.`;M3.fc='bad';return render()}
  const g=M3.tries?5:10;addCoins(g);M3.score++;M3.stage='done';cheer();M3.fb=`Correct! +${g} coins. ${m3Why()}`;M3.fc='ok';if(M3.r>=M3.n)setDone();return render()}
 M3.tries++;oops();let h='Not yet. Picture standing at T: which way is A?';
 if(Math.round(v.n)===M3.t)h='That is the bearing of T from A. Now you are standing at <b>T</b>, facing back towards A.';
 else if(Math.round(v.n)===norm(360-M3.t))h='Subtracting from 360° does not turn a bearing round. Facing the opposite way is a half turn: 180°.';
 else if(adiff(v.n,M3.back)<=10)h='Close. The bearing the other way is exactly 180° different from the original.';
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
const H=BZ.H||(BZ.H={r:0,n:5,score:0,period:4.8,lv:0}),CV={x:300,y:300},PX=50;
/* levels: the same three missions at every level; higher levels need more calculation (from Sec 4 prelim papers), not finer reading.
   Core: read the bearing off the sonar, plot a bearing you are given, aim the cannon (within 3°).
   Stretch: the target is hidden, so calculate: right-angled trigonometry (km east/north), back bearings.
   Challenge: exam-style triangles with a lighthouse: cosine rule and sine rule (SAS, and three sides with one bearing).
   Calculated answers: bearing to 1 d.p. (e.g. 082.3°) within 0.6°, distance within 0.15 km. Stretch and Challenge show a hint only after two misses. */
const HLV=[
 {n:'Core',ic:'🌱',step:5,dist:()=>ri(2,4),dec:2,period:4.8,fade:4.2,tb:3,td:.4,pay:[20,12,6],help:0},
 {n:'Stretch',ic:'⚡',step:1,dist:()=>1.5+.5*ri(0,6),dec:4,period:4.2,fade:3.2,tb:.6,td:.15,pay:[30,18,9],help:2},
 {n:'Challenge',ic:'🔥',step:1,dist:()=>1+.5*ri(0,7),dec:5,period:3.8,fade:2.8,tb:.6,td:.15,pay:[40,24,12],help:2}];
const HV=()=>HLV[H.lv||0];
if(kind==='hunt'){cancelAnimationFrame(H.raf);H.raf=0;H.lv=Math.max(0,['easy','mixed','hard'].indexOf(typeof ctx!=='undefined'&&ctx?ctx.level:'easy'));H.n=1;H.r=H.n;H.W=null}
const vw=P=>({x:CV.x+(P.x-H.cam.x)*PX,y:CV.y-(P.y-H.cam.y)*PX});
const SV=()=>vw(H.S);
const kmd=(P,Q)=>Math.hypot(P.x-Q.x,P.y-Q.y);
const wpt=(P,b,d)=>({x:P.x+d*Math.sin(b/D),y:P.y+d*Math.cos(b/D)});
function huntNew(){if(H.r>=H.n){H.r=0;H.score=0}if(BZ.ghost)H.lv=2;const V=HV();H.period=BZ.ghost?3:V.period;clearInterval(H.clock);H.t0=0;const S={x:0,y:0},q=!BZ.ghost&&H.lv>0?calcGen(BZ.htype,H.lv):null,W=q?{x:q.W.x,y:q.W.y}:wpt(S,V.step*ri(0,360/V.step-1),V.dist()),dec=[];
 const kinds=['rocks','fish','rocks','fish','rocks','fish','rocks'];
 for(let i=0;i<600&&dec.length<V.dec+(BZ.ghost?1:0);i++){const P=wpt(S,ri(0,359),rnd(1,4.8));if(kmd(P,W)>0.9&&dec.every(q=>kmd(q,P)>0.8))dec.push(Object.assign(P,{k:kinds[dec.length],rot:ri(0,179),seen:false}))}
 const noise=[];for(let i=0;i<22;i++)noise.push(wpt(S,ri(0,359),rnd(0.4,5)));
 const type=BZ.ghost?'wreck':BZ.htype;let isl=[];
 if(type=='rescue'){dec.length=0;isl=[Object.assign({x:W.x,y:W.y},{r:rnd(15,19),seed:ri(0,999)})];
  for(let i=0;i<800&&isl.length<3;i++){const P=wpt(S,ri(0,359),rnd(1.5,4.5));if(isl.every(q=>kmd(q,P)>1.6))isl.push(Object.assign(P,{r:rnd(13,19),seed:ri(0,999)}))}}
 const tb0=norm(brg({x:0,y:0},{x:W.x,y:-W.y}));
 Object.assign(H,{r:H.r+1,S,cam:{x:0,y:0},pan:null,W:Object.assign(W,{rot:ri(0,179)}),dec:q?[]:dec,noise,isl:q?[]:isl,type,given:tb0,calc:!!q,q,L:q&&q.L,B:q&&q.B,fog:false&&q&&type=='pirate'?[0,1,2,3].map(()=>({x:W.x+rnd(-.5,.5),y:W.y+rnd(-.5,.5),r:rnd(26,40)})):null,trail:[],splash:[],shot:null,stage:q?(type=='pirate'?'aim':'report'):type=='rescue'?'plot':'scan',beam:0,tries:0,taps:0,head:0,sail:null,fb:'',fc:''})}
function radarStatic(){let s=`<circle cx="300" cy="300" r="262" fill="#032b2a" stroke="#0f5a52" stroke-width="2"/>`;
 /* range rings: each label sits on its own ring, in a little tag the ring runs into, so it is clear which ring is which */
 for(let k=1;k<=5;k++)s+=`<circle cx="300" cy="300" r="${k*PX}" fill="none" stroke="rgba(127,240,214,${k==5?.45:.3})" stroke-width="1.4"/>`;
 for(let k=1;k<=5;k++){const t=pt(CV,150,k*PX);s+=`<rect x="${t.x-19}" y="${t.y-9}" width="38" height="18" rx="9" fill="#032b2a" stroke="rgba(127,240,214,.6)" stroke-width="1.2"/><text x="${t.x}" y="${t.y}" fill="#d9fff6" font-size="12.5" font-weight="700" text-anchor="middle" dominant-baseline="central">${k} km</text>`}
 /* compass scale: a tick every 1°, longer at 5° and 10°, labels every 10° (bold every 30°) */
 for(let a=0;a<360;a++){const l=a%30==0?16:a%10==0?12:a%5==0?8:4,o=pt(CV,a,262),i=pt(CV,a,262-l);s+=`<line x1="${o.x.toFixed(1)}" y1="${o.y.toFixed(1)}" x2="${i.x.toFixed(1)}" y2="${i.y.toFixed(1)}" stroke="rgba(200,255,240,${a%5?.55:.85})" stroke-width="${a%30==0?2:a%10==0?1.5:a%5==0?1.1:.7}"/>`}
 for(let a=0;a<360;a+=10){const t=pt(CV,a,a%30?279:281);s+=`<text class="bzdl" x="${t.x}" y="${t.y}" style="${a%30?'font-size:10.5px;opacity:.85':'font-weight:700'}">${f3(a)}</text>`}
 s+=`<line x1="300" y1="300" x2="300" y2="38" stroke="rgba(255,255,255,.35)" stroke-dasharray="4 6"/>`;
 let w='';for(let i=0;i<10;i++){const a1=-(i+1)*4,a2=-i*4,A=pt(CV,a1,262),E=pt(CV,a2,262);w+=`<path d="M300 300L${A.x} ${A.y}A262 262 0 0 1 ${E.x} ${E.y}Z" fill="rgba(127,240,214,${(.2*(1-i/10)).toFixed(3)})"/>`}
 H.wedge=w+`<line x1="300" y1="300" x2="300" y2="38" stroke="#9dffe6" stroke-width="2.5"/>`;
 return `<rect width="600" height="600" fill="#021a1d"/><g id="bzRS">${s}</g><clipPath id="bzClip"><circle id="bzClipC" cx="300" cy="300" r="263"/></clipPath><g id="bzHD" clip-path="url(#bzClip)"></g><g id="bzHS"></g>`}
/* echo shapes, drawn at (0,0): a wreck is long and narrow with a mast, rocks are a lumpy clump, fish are scattered specks */
const ECHO={wreck:'<path d="M-14 -3.5H9L15 0L9 3.5H-14Z"/><rect x="-3" y="-9" width="2.4" height="6"/><circle cx="6" cy="-7" r="1.6"/>',
 rocks:'<circle r="5"/><circle cx="8" cy="3" r="3.8"/><circle cx="-6" cy="5" r="3.6"/><circle cx="3" cy="-7" r="3.2"/><circle cx="-5" cy="-4" r="2.6"/>',
 fish:[[0,0],[8,2],[-7,3],[4,-7],[-4,-5],[11,-5],[-11,-2],[6,8],[-2,9]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.5"/>`).join(''),n:'<circle r="1.6"/>',
 pirate:'<path d="M-14 3H14L9 9H-9Z"/><rect x="-9" y="-13" width="8" height="13"/><rect x="2" y="-11" width="8" height="11"/><path d="M-2 -18h7l-2 3h-5z"/>',
 ghost:'<path d="M-19 -4H14L20 0L14 5H-19L-21 0Z"/><rect x="-11" y="-15" width="2.2" height="11"/><rect x="-1" y="-18" width="2.2" height="14"/><rect x="9" y="-13" width="2.2" height="9"/><path d="M-9 -14h7l-1 6h-6z M1 -17h8l-1 8H1z" opacity=".7"/>'};
function echo(P,op,k,rot){const v=vw(P);if(dist(v,CV)>258)return'';return `<g transform="translate(${v.x} ${v.y}) rotate(${k=='wreck'||k=='ghost'?rot:0})" fill="${k=='ghost'?'#ffd257':k=='pirate'?'#ff9b85':'#9dffe6'}" opacity="${op.toFixed(3)}">${ECHO[k]||ECHO.n}</g>`}
/* an island: a lumpy sandy blob with a green middle (rescue missions) */
function island(q){const v=vw(q),n=10;let d='',g='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,k=.78+.32*Math.abs(Math.sin(q.seed*.37+i*1.9)),x=v.x+Math.cos(a)*q.r*k*1.25,y=v.y+Math.sin(a)*q.r*k;d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);const x2=v.x+Math.cos(a)*q.r*k*.7,y2=v.y+Math.sin(a)*q.r*k*.5;g+=(i?'L':'M')+x2.toFixed(1)+' '+y2.toFixed(1)}
 return `<path d="${d}Z" fill="#c9b27a" stroke="#8a7a4a" stroke-width="1.5" stroke-linejoin="round"/><path d="${g}Z" fill="#5d9b5a" opacity=".85"/>`}
/* the missing sailor, waving, with a flare when rescued */
const sailor=(v,won)=>`<g transform="translate(${v.x} ${v.y-4})"><circle cy="-11" r="4" fill="#f3c9a0" stroke="#16233a" stroke-width="1"/><path d="M0 -7V5M0 5l-4 7M0 5l4 7M0 -4l-6 -7M0 -4l6 -3" stroke="#ff7a5c" stroke-width="2.5" stroke-linecap="round" fill="none"/></g>${won?`<circle cx="${v.x}" cy="${v.y}" r="22" fill="none" stroke="#4ade80" stroke-width="2.5"/><text x="${v.x+16}" y="${v.y-18}" font-size="18">🛟</text>`:''}`;
/* magnifier: a zoomed strip of the compass scale where the orange line meets it, in the corner away from the line */
function loupe(b){const corners=[[75,75,315],[525,75,45],[525,525,135],[75,525,225]],far=(b+180)%360,[cx,cy]=corners.reduce((m,c)=>adiff(c[2],far)<adiff(m[2],far)?c:m),R=62,k=7.5,B=Math.round(b);
 let s=`<g aria-hidden="true"><circle cx="${cx}" cy="${cy}" r="${R}" fill="#021a1d" stroke="#ff7a5c" stroke-width="3"/><clipPath id="bzLc"><circle cx="${cx}" cy="${cy}" r="${R-3}"/></clipPath><g clip-path="url(#bzLc)">`;
 for(let d=-9;d<=9;d++){const an=((B+d)%360+360)%360,x=cx+d*k,l=an%10==0?24:an%5==0?16:9;s+=`<line x1="${x}" y1="${cy+4}" x2="${x}" y2="${cy+4-l}" stroke="#c8fff0" stroke-width="${an%10==0?2:1.2}"/>`;if(an%10==0)s+=`<text x="${x}" y="${cy+22}" fill="#fff" font-size="14" font-weight="800" text-anchor="middle">${f3(an)}</text>`}
 return s+`<line x1="${cx}" y1="${cy-34}" x2="${cx}" y2="${cy+8}" stroke="#ff7a5c" stroke-width="3"/></g><text x="${cx}" y="${cy-R+16}" fill="#ffb3a3" font-size="11" font-weight="800" text-anchor="middle">ZOOM</text></g>`}
function huntFrame(now){const el=$('bzHD');if(!el)return;
 if(H.sail){const k=Math.min(1,(now-H.sail.t0)/H.sail.dur),e=k<.5?2*k*k:1-((-2*k+2)**2)/2;H.S={x:H.sail.a.x+(H.sail.b.x-H.sail.a.x)*e,y:H.sail.a.y+(H.sail.b.y-H.sail.a.y)*e};if(k>=1){H.S=H.sail.b;H.sail=null;huntArrive();return}}
 /* the radar screen never moves: it is centred on the starting point, and the ship sails across it */
 const C=CV,Sv=SV();
 const sw=calm?null:(now/1000*360/H.period)%360,fade=(P,base)=>{if(sw===null)return base*.6;const b=brg(C,vw(P)),since=((sw-b+360)%360)/360*H.period;return base*Math.max(0,1-since/(P===H.W&&BZ.ghost?.55:HV().fade))};
 let s='';
 for(const g of H.trail){const a=vw(g.a),b=vw(g.b);s+=`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#f4d58d" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/>`}
 if(H.sail){const b=vw(H.sail.b);s+=`<circle cx="${b.x}" cy="${b.y}" r="6" fill="none" stroke="#f4d58d" stroke-width="2"/>`}
 for(const q of H.isl||[])s+=island(q);
 if(H.B){const v=vw(H.B);s+=`<circle cx="${v.x}" cy="${v.y}" r="7" fill="#ffd257" stroke="#032b2a" stroke-width="2"/><text class="bzlbl" style="font-size:18px" x="${v.x+10}" y="${v.y+20}">B</text>`}if(H.L){const v=vw(H.L);s+=`<g transform="translate(${v.x} ${v.y}) scale(.8)"><path d="M-9 10L-5 -24H5L9 10Z" fill="#eaf7f4"/><path d="M-7.5 -2H7.5L6.6 -10H-6.6Z" fill="#ff7a5c"/><rect x="-6" y="-32" width="12" height="8" fill="#f4d58d"/></g><text class="bzlbl" style="font-size:18px" x="${v.x+10}" y="${v.y+22}">L</text>`}
 if(H.fog&&H.stage!='won')for(const f of H.fog){const v=vw(f);s+=`<circle cx="${v.x}" cy="${v.y}" r="${f.r}" fill="rgba(220,235,240,.28)"/>`}
 for(const P of H.noise)s+=echo(P,fade(P,.3),'n');
 for(const P of H.dec){s+=echo(P,P.seen?.35:fade(P,.8),P.k,P.rot);if(P.seen){const v=vw(P);s+=`<path d="M${v.x-7} ${v.y-7}l14 14m0-14l-14 14" stroke="#ff7a5c" stroke-width="3"/><text class="bzlbl" style="font-size:16px;fill:#ffb3a3" x="${v.x+14}" y="${v.y+20}">${P.k=='fish'?'Fish':'Rocks'}</text>`}}
 /* calculation levels: a short-range sonar (0.6 km) round our ship picks up the target once your course gets you close */
 if(H.calc&&H.stage!='won'&&H.stage!='lost'){const v=vw(H.W);
  if(H.type!='pirate'){s+=`<circle cx="${Sv.x}" cy="${Sv.y}" r="${SONR*PX}" fill="rgba(157,255,230,.07)" stroke="#9dffe6" stroke-width="1.5" stroke-dasharray="4 5"/><text class="bzlbl" style="fill:#9dffe6;font-size:13px;paint-order:stroke;stroke:#032b2a;stroke-width:4px" x="${Sv.x+SONR*PX+6}" y="${Sv.y-SONR*PX+4}" text-anchor="start">sonar 0.6 km</text>`;
   if(dist(Sv,v)<=SONR*PX)s+=(H.type=='rescue'?sailor(v,false):echo(H.W,.95,'wreck',H.W.rot))+`<circle cx="${v.x}" cy="${v.y}" r="16" fill="none" stroke="#f4d58d" stroke-width="2" stroke-dasharray="5 4"/><text class="bzlbl" style="fill:#f4d58d;font-size:16px" x="${v.x+18}" y="${v.y-14}">Sonar contact!</text>`}
  else if(H.splash.some(p=>kmd(p,H.W)<=SONR))s+=echo(H.W,.9,'pirate',H.W.rot)+`<text class="bzlbl" style="fill:#ff9b85;font-size:16px" x="${v.x+18}" y="${v.y-14}">Spotted!</text>`}
 if(H.stage=='won'||H.stage=='lost'){const v=vw(H.W),T=H.type;s+=(H.stage=='lost'?`<line x1="300" y1="300" x2="${v.x}" y2="${v.y}" stroke="#4ade80" stroke-width="3"/><text class="bzlbl" style="fill:#4ade80;font-size:18px" x="${(300+v.x)/2+10}" y="${(300+v.y)/2-8}">${f3(brg(CV,v))}°</text>`:'')
  +(T=='rescue'?sailor(v,H.stage=='won'):T=='pirate'?(H.stage=='won'?`<text x="${v.x}" y="${v.y+9}" font-size="30" text-anchor="middle">💥</text>`+chest({x:v.x+18,y:v.y}):echo(H.W,.9,'pirate',H.W.rot)):wreck(v,'')+(H.stage=='won'?chest(v)+(BZ.ghost?chest({x:v.x+26,y:v.y-4})+chest({x:v.x-26,y:v.y-4}):''):''))}
 else if(H.type!='rescue'&&!H.calc){const k=BZ.ghost?'ghost':H.type=='pirate'?'pirate':'wreck';s+=echo(H.W,H.stage=='scan'?fade(H.W,.95):.9,k,H.W.rot);if(H.stage!='scan'){const v=vw(H.W),c=H.type=='pirate'?'#ff9b85':'#f4d58d';s+=`<circle cx="${v.x}" cy="${v.y}" r="16" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="5 4"/><text class="bzlbl" style="fill:${c};font-size:18px" x="${v.x+18}" y="${v.y-14}">${H.type=='pirate'?'Pirates!':'Contact'}</text>`}}
 for(const q of H.splash){const v=vw(q);s+=`<g opacity=".85"><circle cx="${v.x}" cy="${v.y}" r="9" fill="none" stroke="#bfe9ff" stroke-width="2"/><circle cx="${v.x}" cy="${v.y}" r="4" fill="#bfe9ff"/></g>`}
 if(H.shot){const k=Math.min(1,(now-H.shot.t0)/H.shot.dur),P=wpt({x:0,y:0},H.shot.b,H.shot.d*k),v=vw(P);s+=`<circle cx="${v.x}" cy="${v.y}" r="5" fill="#16233a" stroke="#fff" stroke-width="1.5"/>`;if(k>=1){const sh=H.shot;H.shot=null;setTimeout(()=>pirateLand(sh),0)}}
 if(sw!==null)s+=`<g transform="rotate(${sw.toFixed(2)} 300 300)">${H.wedge}</g>`;
 if(!H.calc&&(H.stage=='report'||H.stage=='plot'||H.stage=='aim')){s+=loupe(H.beam);const e=pt(C,H.beam,262);s+=`<line x1="${C.x}" y1="${C.y}" x2="${e.x}" y2="${e.y}" stroke="#ff7a5c" stroke-width="2.5" stroke-dasharray="9 6"/><circle cx="${e.x}" cy="${e.y}" r="6" fill="#ff7a5c"/>`}
 let sh=`<g transform="translate(${Sv.x} ${Sv.y}) rotate(${H.head})"><path d="M0 -17L8 -4V12H-8V-4Z" fill="#ff7a5c" stroke="#fff" stroke-width="1.5"/><rect x="-4" y="-2" width="8" height="7" fill="#eaf7f4"/></g>`;
 if(H.tap){const k=(now-H.tap.t0)/650;if(k>=1)H.tap=null;else sh+=`<circle cx="${H.tap.x}" cy="${H.tap.y}" r="${8+20*k}" fill="none" stroke="${H.tap.c}" stroke-width="3" opacity="${1-k}"/>`}
 el.innerHTML=s;const hs=$('bzHS');if(hs)hs.innerHTML=sh}
function huntLoop(now){if(BZ.mode!=='hunt'||!svg.isConnected){H.raf=0;return}huntFrame(now);H.raf=requestAnimationFrame(huntLoop)}
const capt=t=>`<div style="display:flex;gap:10px;align-items:flex-start"><svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true" style="flex:none"><circle cx="23" cy="27" r="14" fill="#f3c9a0"/><path d="M7 18h32l-4-9H11z" fill="#1d2f4a"/><rect x="6" y="17" width="34" height="4" rx="2" fill="#1d2f4a"/><circle cx="23" cy="13" r="2.5" fill="#f4d58d"/><circle cx="18" cy="27" r="1.8" fill="#222"/><circle cx="28" cy="27" r="1.8" fill="#222"/><path d="M17 34q6 4 12 0" stroke="#7a4a2a" stroke-width="2" fill="none"/></svg><p class="bzq" style="margin:0;flex:1"><b>Captain Tan:</b> ${t}</p></div>`;
function huntPanel(){if(BZ.ghost)return ghostPanel();if(H.calc)return calcPanel();if(H.type=='rescue')return rescuePanel();if(H.type=='pirate')return piratePanel();const st=H.stage,V=HV(),help=!V.help||H.tries>=V.help;let b='';
 const first=typeof ctx!=='undefined'&&ctx&&ctx.r===0;
 if(st=='scan')b=capt('The old charts say a wreck lies within 5 km of us. Watch the sonar sweep and tap the echo you think is the wreck. Careful: rocks and fish echo too.')+`<div class="bzkey" aria-label="Echo guide"><b>Echo guide</b>${[['wreck','Wreck: long and narrow, with a mast'],['rocks','Rocks: a lumpy clump'],['fish','Fish: scattered specks']].map(([k,t])=>`<span><svg width="40" height="30" viewBox="-20 -15 40 30" aria-hidden="true"><rect x="-20" y="-15" width="40" height="30" rx="6" fill="#032b2a"/><g fill="#9dffe6" transform="rotate(${k=='wreck'?-20:0})">${ECHO[k]}</g></svg>${t}</span>`).join('')}</div>`+(first?'<p class="bzmeta">New to bearings? <a href="secondary.html#bearings">Open the Bearings Lab</a> for a step-by-step guide.</p>':'');
 if(st=='report')b=capt(H.tries?'We are back at the start. The contact is still on the screen. Give me the bearing and distance again.':'Contact! Navigator, give me the <b>bearing</b> and <b>distance</b> of that echo from our ship.')+`<p>${help&&V.help?'<b>Here are the steps.</b> ':'<b>How to report:</b> '}drag on the radar to swing the orange bearing line onto the echo, then read the outer scale. Each ring is 1 km.</p>${help?'<ol class="bzrem"><li><b>Stand at the ship.</b> You want the bearing of the wreck <i>from</i> the ship.</li><li><b>Start at North</b> (000°, straight up).</li><li><b>Turn clockwise</b> to the echo. E 090°, S 180°, W 270°.</li><li><b>Three figures:</b> 7° is 007°, 45° is 045°.</li></ol>':''}<div class="bzrow">${V.help?'':'<button class="btn" data-act="b-10">−10°</button>'}<button class="btn" data-act="b-1">−1°</button><button class="btn" data-act="b1">+1°</button>${V.help?'':'<button class="btn" data-act="b10">+10°</button>'}</div><div class="bzrow"><label>Bearing ${inp('e.g. 045')}</label><label>Distance <input class="bzin" id="bzDist" inputmode="decimal" autocomplete="off" aria-label="Distance in km" placeholder="e.g. 2.5" style="width:120px"> km</label></div><div class="bzrow"><button class="btn primary" data-act="chkH">Full ahead!</button></div>`;
 if(st=='sail')b=capt(H.ret?'Turning back to our starting point…':`Full ahead on ${f3(H.rep.b)}° for ${H.rep.d} km!`);
 if(st=='won')b=capt(H.tries?'We found it in the end. Good navigating!':'Right on top of it! Send down the divers!');
 if(st=='lost')b=capt('The divers found it. Study the bearing line, then try the next wreck.');
 return `<h3>Sonar Hunt</h3><p class="bzmeta">${V.ic} ${V.n}${H.tries&&st=='report'?` · Try ${H.tries+1} of 3`:''}</p>${b}${fbx(H)}`}
function huntPick(p){if(H.stage!='scan')return;const near=(P,r=24)=>dist(vw(P),p)<=r,d=H.dec.find(q=>near(q));
 H.tap={x:p.x,y:p.y,t0:performance.now(),c:near(H.W)?'#4ade80':d?'#ff7a5c':'#ffffff'};
 if(near(H.W)){sfx.pop();const P=H.type=='pirate';H.stage=P?'aim':'report';H.beam=0;H.fb=P?'Pirate ship spotted! Load the cannon.':'You found the wreck! Contact locked. Now work out where it is.';H.fc='ok';return render()}
 H.taps++;
 if(d){const N=H.type=='pirate'?'a pirate ship':'a wreck';oops(d.k=='fish'?'Just fish!':'Just rocks!');d.seen=true;H.fb=d.k=='fish'?`That is a school of fish, not ${N}. Fish show as scattered specks.`:`That is rocks, not ${N}. Rocks show as a lumpy clump.`;H.fc='bad'}
 else{H.fb='Nothing there. Tap right on an echo as the sweep passes.';H.fc='info'}render()}
function huntReport(){const v=readNum(ans()),dv=($('bzDist').value||'').trim(),d=parseFloat(dv);
 if(!v||v.n>=360){H.fb='Give the bearing as a number, like 045.';H.fc='bad';return render()}
 if(!/^\d{3}(\.\d+)?$/.test(v.s)){oops('Three figures!');H.fb=`Captain: "Three figures, navigator! Say ${v.s.includes('.')?f1(v.n):String(Math.round(v.n)).padStart(3,'0')}°."`;H.fc='bad';return render()}
 if(!(d>0&&d<=6)||!/^\d+(\.\d+)?$/.test(dv)){H.fb='Give the distance in km, like 2.5 (the radar reaches 5 km).';H.fc='bad';return render()}
 const tb=brg({x:0,y:0},{x:H.W.x-H.S.x,y:-(H.W.y-H.S.y)}),td=kmd(H.S,H.W),b=v.n;
 H.rep={b,d,tb,td};H.head=b;const a=H.S,to=wpt(a,b,d);H.trail.push({a,b:to});H.sail={a,b:to,t0:performance.now(),dur:calm?10:1200+d*450};H.stage='sail';H.fb='';H.fc='';render()}
function huntArrive(){const back=H.type=='rescue'&&!H.calc?'plot':'report';if(H.ret){H.ret=false;H.stage=back;render();return}const off=kmd(H.S,H.W),{b,d,tb,td}=H.rep;
 const V=HV(),okB=BZ.ghost?Math.round(b)===Math.round(tb):adiff(b,tb)<=V.tb,okD=Math.abs(d-td)<=(BZ.ghost?.3:V.td);
 if(BZ.ghost&&okB&&okD){clearInterval(H.clock);H.stage='won';H.fb='You found the Ghost Galleon!';H.fc='ok';render();if(BZ.ghostFinal){BZ.api.done(true,`You found the Ghost Galleon! <b>30 kg of gold</b> on your scale. She was on ${f3(tb)}°, ${td.toFixed(1)} km away.`,[],30,{noRetry:true});return}
  try{const c=ctx;c.szMe=(c.szMe||[]).concat(50);c.szBonus=(c.szBonus||0)+50;renderScore()}catch(e){}
  BZ.api.done(true,`You found the Ghost Galleon! Her hold is full of gold: a <b>50 kg golden chest</b>! It was on ${f3(tb)}°, ${td.toFixed(1)} km away.`,[]);return}
 if(okB&&okD){if(BZ.api){const kg=[10,6,3][Math.min(H.tries,2)],R=H.type=='rescue';H.stage='won';H.fb=R?'Sailor rescued!':'Treasure recovered!';H.fc='ok';render();BZ.api.done(true,R?`Sailor rescued! The harbour master rewards you with ${kg} kg of gold. The sailor was on ${fB(tb)}°, ${fD(td)} km from the ship.`:`Treasure recovered: ${kg} kg of gold! The wreck was on ${fB(tb)}°, ${fD(td)} km from the ship.`,H.calc?H.q.work:[],kg,{noRetry:true});return}
  const g=V.pay[Math.min(H.tries,2)];addCoins(g);H.score++;H.stage='won';cheer('Treasure!');if(!calm)try{confetti(40)}catch(e){}
  H.fb=`Treasure recovered! +${g} coins. The wreck was on ${f3(tb)}°, ${td.toFixed(1)} km away.`;H.fc='ok';if(H.r>=H.n)setDone();return render()}
 H.tries++;
 if(BZ.api&&!BZ.ghost&&H.tries>=3){const R=H.type=='rescue';H.stage='lost';H.fb=R?'The coastguard found the sailor.':'The divers found it for you.';H.fc='bad';render();BZ.api.done(false,`The ${R?'sailor':'wreck'} was on <b>${fB(tb)}°</b>, <b>${fD(td)} km</b> from the ship.`,H.calc?H.q.work:(R&&HV().twist?[`The sailor saw our ship on ${f3(H.given)}°. That is the bearing of the ship <i>from the sailor</i>.`,`Turn it round: ${f3(H.given)}° ${H.given<180?'+':'−'} 180° = ${f3(tb)}°.`]:[]).concat(['Stand at the ship and start at North (000°).',`Turn clockwise to ${f3(tb)}° on the outer scale.`,`Each ring is 1 km, so go ${td.toFixed(1)} km.`]),0,{noRetry:true});return}
 H.stage=back;H.beam=b;oops(H.type=='rescue'?'No one here!':'Nothing here!');let h=[];const R=H.type=='rescue';
 if(adiff(b,360-tb)<=6&&adiff(b,tb)>6)h.push('Your bearing looks <b>anticlockwise</b>. Bearings turn clockwise from North.');
 else if(adiff(b,tb+180)<=6)h.push(R&&HV().twist?'You sailed the <b>opposite</b> way. The sailor gave the bearing of our ship <i>from them</i>, so turn it round: add or subtract 180°.':'You sailed the <b>opposite</b> way: you turned the bearing round by 180°.');
 else if(BZ.ghost&&!okB)h.push('The Ghost Galleon needs the bearing to the exact degree.');
 else if(H.calc&&off<=SONR)h.push('The sonar picked up a faint echo nearby, so you were close! Check your rounding and working.');
 else if(H.calc&&adiff(b,tb)>V.tb)h.push(`The bearing was off: ${f1(norm1(b))}° is not right. Check your working${H.lv===1?' and follow the steps':H.tries>=2?' and use the hint':''}.`);
 else if(adiff(b,tb)>V.tb)h.push(R?'The bearing was off. Swing the orange line until it sits exactly on the bearing on the outer scale. Use the zoom to check.':'The bearing was off. Line the orange bearing line up exactly on the echo and read the outer scale. Use the zoom to check.');
 if(!okD)h.push(H.calc?'The distance was off. Check your working.':`The distance was off. ${R?'':'Count the rings from the ship: '}Each ring is 1 km.`);
 h.push(BZ.ghost?'Captain: "Back to the start. Quick, before she vanishes!"':H.tries>=3?`Captain: "Back to the start. From there it's ${f3(brg(CV,vw(H.W)))}°, about ${kmd({x:0,y:0},H.W).toFixed(1)} km. Try that."`:R?'Captain: "No one here! Back to the start, then try again."':'Captain: "Nothing here! Back to the start, then try again."');
 {const a=H.S,to={x:0,y:0};H.trail.push({a,b:to});H.head=brg(SV(),vw(to));H.sail={a,b:to,t0:performance.now(),dur:calm?10:1500};H.ret=true;H.stage='sail'}
 H.fb=h.join(' ');H.fc='bad';render()}

/* ---------- calculation missions (Stretch and Challenge): the target is hidden, so the bearing has to be worked out ---------- */
const SONR=.6,norm1=a=>((a%360)+360)%360,fB=a=>H.calc?f1(norm1(a)):f3(a),fD=d=>H.calc?String(+d.toFixed(2)):d.toFixed(1),fk=x=>String(+(+x).toFixed(2));
const TRIP=[[3,4,5],[1.5,2,2.5],[2.4,3.2,4],[1.2,1.6,2],[0.9,1.2,1.5],[2.1,2.8,3.5],[2.7,3.6,4.5],[1.8,2.4,3]];
/* ---------- calculation missions (Stretch and Challenge): a question bank that rotates ----------
   Styles from Sec 4 prelim papers (GDLSS, GMS, Canberra, Riverside, Presbyterian). Each level has several kinds;
   a pupil goes through every kind (in a shuffled order, saved on the device) before any kind comes back. */
const BANK={1:['en','back','line','hyp','legs90'],2:['sas','sss','area','legs']};
function bankNext(type,lv){const key='bzBank'+lv+type;let left=[];try{left=JSON.parse(localStorage.getItem(key)||'[]')}catch(e){}
 left=left.filter(k=>BANK[lv].includes(k));if(!left.length){left=BANK[lv].slice();for(let i=left.length-1;i>0;i--){const j=ri(0,i);[left[i],left[j]]=[left[j],left[i]]}}
 const k=left.shift();try{localStorage.setItem(key,JSON.stringify(left))}catch(e){}return k}
const NM={wreck:['the wreck','wreck'],rescue:['the sailor','sailor'],pirate:['the pirate ship','pirate ship']};
function askLine(type){const n=NM[type][0];return type==='pirate'?`Find the <b>bearing of ${n} from our ship</b>.`:`Find the <b>bearing of ${n} from our ship</b> and <b>how far ${n} is from our ship</b>.`}
const SAY={wreck:'The wreck is buried in sand. Our sonar only reaches 0.6 km, so work out where the wreck is and sail there. The sonar will find it when we get close.',rescue:'Thick fog! Our sonar only reaches 0.6 km. Work out where the missing sailor is and send the boat. The sonar will find her when we get close.',pirate:'The pirates are hiding in a fog bank, so the radar cannot see them. Work out where they are and fire!'};
const sideTxt=s=>s>0?'clockwise':'anticlockwise',C8=['north','north-east','east','south-east','south','south-west','west','north-west'],sideName=(t1,side)=>C8[Math.round(norm1(t1+side*90)/45)%8];
/* Stretch sketch: lines and angle arcs drawn on the radar, like the diagram in an exam question */
const skL=(a,b,lbl,dash,c)=>({t:'l',a,b,lbl,dash,c}),skA=(c,b1,b2,lbl,r,col)=>({t:'a',c,b1,b2,lbl,r,col}),skB=(S,tb)=>skA(S,0,tb,'bearing',84,'#7fe8ff'),skP=(a,lbl)=>({t:'p',a,lbl}),arcNS=(n,e,tb)=>n>0?(e>0?[0,tb]:[tb,360]):(e>0?[tb,180]:[180,tb]);
/* the sketch: a clean, zoomed-in diagram (like an exam figure) drawn beside the question, not on the busy radar */
function skSvg(sk,type){const W0=380,H0=340,P=sk.some(k=>k.col)?78:56,TP=34,NMX={S:'Ship S',X:{wreck:'Wreck',rescue:'Sailor',pirate:'Pirate ship'}[type]+' X'},pts=[{x:0,y:0}];
 sk.forEach(k=>{if(k.a)pts.push(k.a);if(k.b)pts.push(k.b);if(k.c&&k.t=='a')pts.push(k.c)});
 const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),
  sc=Math.min((W0-2*P)/Math.max(x1-x0,.5),(H0-2*P-TP)/Math.max(y1-y0,.5)),ox=(W0-(x1-x0)*sc)/2,oy=TP+(H0-TP-(y1-y0)*sc)/2,
  M=p=>({x:ox+(p.x-x0)*sc,y:oy+(y1-p.y)*sc}),q=pts.slice(1),cen=q.length?M({x:q.reduce((a,p)=>a+p.x,0)/q.length,y:q.reduce((a,p)=>a+p.y,0)/q.length}):M({x:0,y:0});
 let s='';const L=[],rays={},addRay=(v,ang)=>{const k=Math.round(v.x)+','+Math.round(v.y);(rays[k]=rays[k]||{v,a:[]}).a.push(ang)},bA=(a,b)=>((Math.atan2(b.x-a.x,a.y-b.y)*D)+360)%360;
 const lab=(x,y,t,c,pin)=>L.push({x,y,t,c,pin,w:t.length*8.2+8,h:18});
 const north=v=>{s+=`<line x1="${v.x}" y1="${v.y}" x2="${v.x}" y2="${v.y-46}" stroke="currentColor" stroke-width="1.5"/><path d="M${v.x} ${v.y-52}l-5 9h10z" fill="currentColor"/>`;lab(v.x,v.y-60,'N',null,1);addRay(v,0)};
 const S=M({x:0,y:0});north(S);
 sk.forEach(k=>{if(k.t=='l'){const a=M(k.a),b=M(k.b);
   if(['North','South','East','West'].includes(k.lbl)&&k.a.x==0&&k.a.y==0){const d=Math.hypot(b.x-a.x,b.y-a.y)||1,ux=(b.x-a.x)/d,uy=(b.y-a.y)/d,e={x:a.x+ux*84,y:a.y+uy*84};
    s+=`<line x1="${a.x}" y1="${a.y}" x2="${e.x}" y2="${e.y}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>`;addRay(a,bA(a,e));if(k.lbl!='North')lab(e.x+ux*(k.lbl.length*4.5+8),e.y+uy*12,k.lbl);return}
   if(k.lbl=='N'){north(a);return}
   s+=`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${k.dash?'#e8590c':'currentColor'}" stroke-width="2.5" ${k.dash?'stroke-dasharray="7 5"':''}/>`;addRay(a,bA(a,b));addRay(b,bA(b,a));
   if(k.lbl){const t=k.at||.5,mx=a.x+(b.x-a.x)*t,my=a.y+(b.y-a.y)*t,ln=Math.hypot(b.x-a.x,b.y-a.y)||1;let nx=(b.y-a.y)/ln,ny=-(b.x-a.x)/ln;if(nx*(cen.x-mx)+ny*(cen.y-my)>0){nx=-nx;ny=-ny}lab(mx+nx*(k.lbl.length*3+12),my+ny*14,k.lbl,k.dash?'#e8590c':null)}}
  if(k.t=='a'){const v=M(k.c),blue=!!k.col,r=blue?60:30,sp=(k.b2-k.b1+360)%360||360,p1=pt(v,k.b1,r),p2=pt(v,k.b2,r),big=sp>180?1:0,C=blue?'#1c7ed6':'#e8590c',m=pt(v,k.b1+sp/2,r+(blue?16:14));
   s+=`<path d="${blue?'M':`M${v.x} ${v.y}L`}${p1.x} ${p1.y}A${r} ${r} 0 ${big} 1 ${p2.x} ${p2.y}${blue?'':'Z'}" fill="${blue?'none':'rgba(232,89,12,.15)'}" stroke="${C}" stroke-width="2" ${blue?'stroke-dasharray="4 3"':''}/>`;
   if(blue){const d=pt(v,k.b2-9,r+5),d2=pt(v,k.b2-9,r-5);s+=`<path d="M${d.x} ${d.y}L${p2.x} ${p2.y}L${d2.x} ${d2.y}" fill="none" stroke="${C}" stroke-width="2"/>`}
   lab(m.x,m.y,blue?'bearing':k.lbl,C)}});
 /* point labels go in the widest gap between the lines meeting there */
 const ptLab=(v,t)=>{const k=Math.round(v.x)+','+Math.round(v.y),a=(rays[k]?rays[k].a:[]).slice().sort((p,q)=>p-q);let best=180,gap=-1;
  if(a.length){for(let i=0;i<a.length;i++){const p=a[i],n=i+1<a.length?a[i+1]:a[0]+360,g=n-p;if(g>gap){gap=g;best=p+g/2}}}
  const e=pt(v,best,28),w=t.length*8.2+8;lab(e.x+Math.sin(best/D)*w/2,e.y-Math.cos(best/D)*8+5,t)};
 sk.forEach(k=>{if(k.t=='p'){const v=M(k.a);s+=`<circle cx="${v.x}" cy="${v.y}" r="5" fill="currentColor"/>`;ptLab(v,NMX[k.lbl]||k.lbl)}});
 if(!sk.some(k=>k.t=='p'&&k.lbl=='S')){s+=`<circle cx="${S.x}" cy="${S.y}" r="5" fill="currentColor"/>`;ptLab(S,'Ship S')}
 /* push overlapping labels apart (pinned ones stay) */
 for(let it=0;it<60;it++){let moved=0;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const A=L[i],B=L[j],ox_=(A.w+B.w)/2-Math.abs(A.x-B.x),oy_=(A.h+B.h)/2-Math.abs(A.y-B.y);
   if(ox_>0&&oy_>0){moved=1;const vert=oy_<ox_,sgn=vert?(B.y>=A.y?1:-1):(B.x>=A.x?1:-1),d=(vert?oy_:ox_)/2+1;
    if(A.pin&&B.pin)continue;const fa=A.pin?0:B.pin?2:1,fb=B.pin?0:A.pin?2:1;if(vert){A.y-=sgn*d*fa;B.y+=sgn*d*fb}else{A.x-=sgn*d*fa;B.x+=sgn*d*fb}}}if(!moved)break}
 const txt=L.map(l=>`<text x="${Math.max(l.w/2+2,Math.min(W0-l.w/2-2,l.x)).toFixed(1)}" y="${Math.max(16,Math.min(H0-4,l.y+5)).toFixed(1)}" text-anchor="middle" style="font:700 15px system-ui;fill:${l.c||'currentColor'};paint-order:stroke;stroke:var(--surface,#fff);stroke-width:4px">${l.t}</text>`).join('');
 return `<svg viewBox="0 0 ${W0} ${H0}" width="100%" style="max-width:${W0}px;display:block;margin:auto" role="img" aria-label="Sketch of the triangle">${s}${txt}</svg>`}

function calcGen(type,lv,kind){const S={x:0,y:0},q={},T=W=>norm1(brg(S,{x:W.x,y:-W.y})),N=NM[type][0],sb=(a,b)=>(((b-a)%360)+360)%360<180?'+':'−';kind=kind||bankNext(type,lv);q.kind=kind;q.say=SAY[type];
 const fromNS=(n,e)=>n>0&&e>0?'α':n<0&&e>0?'180° − α':n<0&&e<0?'180° + α':'360° − α';
 const fin=(tb,d)=>type==='pirate'?[]:[`Distance = ${d} km`];
 if(kind==='en'||kind==='legs90'){const[a,b,c]=pick(TRIP.filter(t=>t[2]>=3)),sw=Math.random()<.5,e=(sw?a:b)*pick([1,-1]),n=(sw?b:a)*pick([1,-1]),W={x:e,y:n},tb=T(W),al=Math.atan(Math.abs(e)/Math.abs(n))*D;
  const E=`${fk(Math.abs(e))} km ${e>0?'east':'west'}`,Nn=`${fk(Math.abs(n))} km ${n>0?'north':'south'}`;
  q.text=kind==='en'?(type==='wreck'?`From the old chart, ${N} is <b>${E}</b> and <b>${Nn}</b> of our ship.`:`${type==='pirate'?'Our lookout in the island watchtower':'The coastguard watchtower'} radios: <i>"${type==='pirate'?'Pirates! They are':'We can see the sailor! She is'} <b>${E}</b> and <b>${Nn}</b> of your ship!"</i>`)
   :type==='rescue'?`The sailor rowed away from our ship: first <b>${fk(Math.abs(n))} km due ${n>0?'north':'south'}</b>, then <b>${fk(Math.abs(e))} km due ${e>0?'east':'west'}</b>. Then she lost her oars!`
   :type==='pirate'?`The pirates sailed away from our ship: first <b>${fk(Math.abs(n))} km due ${n>0?'north':'south'}</b>, then <b>${fk(Math.abs(e))} km due ${e>0?'east':'west'}</b>.`
   :`The ship that sank had sailed from our position: first <b>${fk(Math.abs(n))} km due ${n>0?'north':'south'}</b>, then <b>${fk(Math.abs(e))} km due ${e>0?'east':'west'}</b>.`;
  q.hint=['Sketch a right-angled triangle with a north–south side and an east–west side.',`tan α = ${fk(Math.abs(e))} ÷ ${fk(Math.abs(n))}, where α is the angle at our ship from the ${n>0?'North':'South'} line.`,'The bearing is the clockwise angle from North (the blue arc in the sketch). Is it α, 180° − α, 180° + α or 360° − α?'+(type==='pirate'?'':' Pythagoras gives the distance.')];
  q.work=[`tan α = ${fk(Math.abs(e))} ÷ ${fk(Math.abs(n))}, so α = ${al.toFixed(1)}°`,`${N[0].toUpperCase()+N.slice(1)} is ${n>0?'north':'south'}-${e>0?'east':'west'} of our ship, so bearing = ${fromNS(n,e)} = ${f1(tb)}°`].concat(type==='pirate'?[]:[`Distance = √(${fk(Math.abs(e))}² + ${fk(Math.abs(n))}²) = ${fk(c)} km`]);
  q.W=W;const K={x:0,y:n},G={x:e/3,y:2*n/3};q.sk=[skL(S,K,`${fk(Math.abs(n))} km`,0,G),skL(K,W,`${fk(Math.abs(e))} km`,0,G),skL(S,W,'?',1,G),skA(S,...arcNS(n,e,tb),'α'),skP(W,'X')].concat([skB(S,tb)]);return q}
 if(kind==='back'){const tb=ri(0,359),d=1.5+.5*ri(0,5),g=(tb+180)%360;q.W=wpt(S,tb,d);q.sk=[skL(q.W,{x:q.W.x,y:q.W.y+1},'N'),skL(q.W,S,'',1),skA(q.W,0,g,f3(g)+'°'),skP(q.W,'X')];
  const who=type==='pirate'?'A fishing boat is right next to the pirate ship. Its skipper points a hand compass at our ship and radios':type==='rescue'?'The sailor has a hand compass. She points it at our ship and radios':'A diver at the wreck points a hand compass at our ship and radios';
  q.text=`${who}: <i>"From me, your ship is on a bearing of <b>${f3(g)}°</b>${type==='pirate'?'.':`, about <b>${fk(d)} km</b> away.`}"</i><br>So <b>${f3(g)}°</b> is the bearing of <b>our ship from ${type==='wreck'?'the wreck':type==='rescue'?'the sailor':'the pirates'}</b>.`;
  q.hint=[`"From ${type==='wreck'?'the wreck':type==='rescue'?'the sailor':'the pirate ship'}" means: stand at ${type==='wreck'?'the wreck':type==='rescue'?'the sailor':'the pirate ship'}, face North, and turn clockwise until you look at our ship. That turn is ${f3(g)}°.`,`Now stand at our ship instead. Face North and turn clockwise until you look at ${type==='wreck'?'the wreck':type==='rescue'?'the sailor':'the pirate ship'}. Look at the sketch: the two North lines are parallel. How big is your turn compared with ${f3(g)}°?`];
  q.work=[`Bearing of our ship from ${type==='wreck'?'the wreck':type==='rescue'?'the sailor':'the pirates'} = ${f3(g)}°`,`Turn it round (opposite direction): ${f3(g)}° ${g<180?'+':'−'} 180° = ${f3(tb)}°`].concat(type==='pirate'?[]:[`The distance is the same both ways: ${fk(d)} km.`]);return q}
 if(kind==='line'){/* the angle is measured from the North, South, East or West line; never the trivial "east of North" case */
  const OPT=[['North','west',0,-1],['South','east',180,-1],['South','west',180,1],['East','north',90,-1],['East','south',90,1],['West','north',270,1],['West','south',270,-1]],[bn,sd,b0,sg]=pick(OPT),a=ri(8,82),d=2.5+.5*ri(0,4),tb=norm1(b0+sg*a);q.W=wpt(S,tb,d);
  const arc=sg>0?[b0,tb]:[tb,b0===0?360:b0],form=sg>0?`${b0}° + ${a}°`:`${b0===0?360:b0}° − ${a}°`;
  q.sk=[skL(S,wpt(S,b0,1.3),bn,1),Object.assign(skL(S,q.W,`${fk(d)} km`),{at:.75}),skA(S,...arc,a+'°'),skB(S,tb),skP(q.W,'X')];
  q.text=`${N[0].toUpperCase()+N.slice(1)} is <b>${fk(d)} km</b> from our ship. The line from our ship to ${type==='rescue'?'her':'it'} makes an angle of <b>${a}°</b> with the line pointing <b>${bn}</b>, on the <b>${sd}</b> side.`;
  q.hint=[`Sketch our ship, the line pointing ${bn} and the line to ${N}, then mark the ${a}° angle.`,`${bn} is a bearing of ${f3(b0===0?0:b0)}°. The bearing you want is the clockwise angle from North (the blue arc in the sketch). Do you add ${a}° to ${b0===0?360:b0}° or subtract it?`];
  q.work=[`${bn} is ${f3(b0)}°. Turning from ${bn} to ${N} is ${sg>0?'clockwise, so add':'anticlockwise, so subtract'}.`,`Bearing = ${form} = ${f3(tb)}°`].concat(type==='pirate'?[]:[`Distance = ${fk(d)} km (given)`]);return q}
 if(kind==='hyp'){const[a,b,c]=pick(TRIP.filter(t=>t[2]>=3)),x=pick([a,b]),y=x===a?b:a,e=pick([1,-1]),n=pick([1,-1]),W={x:e*x,y:n*y},tb=T(W),al=Math.asin(x/c)*D;q.W=W;q.sk=[skL(S,{x:0,y:W.y},'',1),skL(S,W,`${fk(c)} km`,0,{x:W.x/3,y:2*W.y/3}),skL({x:0,y:W.y},W,`${fk(x)} km`,0,{x:W.x/3,y:2*W.y/3}),skA(S,...arcNS(n,e,tb),'α'),skP(W,'X')].concat([skB(S,tb)]);
  q.text=`${N[0].toUpperCase()+N.slice(1)} is <b>${fk(c)} km</b> from our ship, to the <b>${n>0?'north':'south'}</b>. ${type==='rescue'?'She':'It'} is <b>${fk(x)} km ${e>0?'east':'west'}</b> of our ship.`;
  q.hint=['Sketch a right-angled triangle: the distance is the hypotenuse, the east–west distance is opposite the angle at our ship.',`sin α = ${fk(x)} ÷ ${fk(c)}, where α is measured from the ${n>0?'North':'South'} line.`,'The bearing is the clockwise angle from North (the blue arc in the sketch). Is it α, 180° − α, 180° + α or 360° − α?'];
  q.work=[`sin α = ${fk(x)} ÷ ${fk(c)}, so α = ${al.toFixed(1)}°`,`${n>0?'North':'South'}-${e>0?'east':'west'} of our ship, so bearing = ${fromNS(n,e)} = ${f1(tb)}°`].concat(type==='pirate'?[]:[`Distance = ${fk(c)} km (given)`]);return q}
 for(let i=0;i<8000;i++){const t1=pick([0,90,180,270,ri(0,359),ri(0,359)]),d1=pick([2,2.5,3]),L=wpt(S,t1,d1),dir={0:'due north',90:'due east',180:'due south',270:'due west'}[t1],Ltxt=`Lighthouse <b>L</b> is <b>${fk(d1)} km</b> ${dir?`<b>${dir}</b> of`:'from'} our ship${dir?'':` on a bearing of <b>${f3(t1)}°</b>`}.`;
  if(kind==='area'){const d2=pick([2,2.5,3,3.5]),side=pick([1,-1]),A=+(.5*d1*d2*Math.sin(ri(25,75)/D)).toFixed(2),a=Math.asin(2*A/(d1*d2))*D,tb=norm1(t1+side*a);
   const Wa=wpt(S,tb,d2),Ga={x:(L.x+Wa.x)/3,y:(L.y+Wa.y)/3};q.sk=[skL(S,L,`${fk(d1)} km`,0,Ga),skL(S,Wa,`${fk(d2)} km`,0,Ga),skL(L,Wa,'',1),skP(Wa,'X'),skP(S,'S'),skP(L,'L')];
   return Object.assign(q,{W:Wa,L,text:`${Ltxt} ${N[0].toUpperCase()+N.slice(1)} (<b>X</b>) is <b>${fk(d2)} km</b> from our ship (<b>S</b>). The area of triangle SLX is <b>${fk(A)} km²</b> and angle LSX is acute. ${N[0].toUpperCase()+N.slice(1)} is on the <b>${sideName(t1,side)}</b> side of line SL.`,
    hint:['Area of a triangle = ½ab sin C. Use it to find angle LSX.',`Look at the sketch. Turning from line SL to line SX clockwise means add the angle to ${f3(t1)}°; anticlockwise means subtract it.`],
    work:[`½ × ${fk(d1)} × ${fk(d2)} × sin ∠LSX = ${fk(A)}`,`sin ∠LSX = ${fk(A)} ÷ ${fk(.5*d1*d2)}, so ∠LSX = ${a.toFixed(1)}°`,`${dir?`Due ${dir.slice(4)} is ${f3(t1)}°. `:''}Turning from SL to SX is ${sideTxt(side)}, so bearing = ${f3(t1)}° ${side>0?'+':'−'} ${a.toFixed(1)}° = ${f1(tb)}°`].concat(type==='pirate'?[]:[`Distance = ${fk(d2)} km (given)`])})}
  if(kind==='sss'){const a0=ri(25,70),bb=pick([2,2.5,3,3.5,4]),side=pick([1,-1]),c=+kmd(L,wpt(S,t1+side*a0,bb)).toFixed(1);if(c<1)continue;
   const a2=Math.acos((d1*d1+bb*bb-c*c)/(2*d1*bb))*D,tb=norm1(t1+side*a2);
   const Wb=wpt(S,tb,bb),Gb={x:(L.x+Wb.x)/3,y:(L.y+Wb.y)/3};q.sk=[skL(S,L,`${fk(d1)} km`,0,Gb),skL(S,Wb,`${fk(bb)} km`,0,Gb),skL(L,Wb,`${fk(c)} km`,0,Gb),skP(Wb,'X'),skP(S,'S'),skP(L,'L')];
   return Object.assign(q,{W:Wb,L,text:`${Ltxt} ${N[0].toUpperCase()+N.slice(1)} (<b>X</b>) is <b>${fk(bb)} km</b> from our ship (<b>S</b>) and <b>${fk(c)} km</b> from the lighthouse. ${N[0].toUpperCase()+N.slice(1)} is on the <b>${sideName(t1,side)}</b> side of line SL.`,
    hint:['You know all three sides of triangle SLX: use the cosine rule to find angle LSX.',`Look at the sketch. Turning from line SL to line SX clockwise means add the angle to ${f3(t1)}°; anticlockwise means subtract it.`],
    work:[`cos ∠LSX = (${fk(d1)}² + ${fk(bb)}² − ${fk(c)}²) ÷ (2 × ${fk(d1)} × ${fk(bb)})`,`∠LSX = ${a2.toFixed(1)}°`,`Turning from SL to SX is ${sideTxt(side)}, so bearing = ${f3(t1)}° ${side>0?'+':'−'} ${a2.toFixed(1)}° = ${f1(tb)}°`].concat(type==='pirate'?[]:[`Distance = ${fk(bb)} km (given)`])})}
  if(kind==='legs'){const t2=ri(0,359),d2=pick([1.5,2,2.5]),B=L,phi=adiff((t1+180)%360,t2);if(phi<35||phi>150)continue;const W=wpt(B,t2,d2),td=kmd(S,W);if(td>4.6)continue;const tb=T(W),al=adiff(t1,tb);if(al>80||al<5)continue;
   const who=type==='rescue'?'The sailor rowed':type==='pirate'?'The pirate ship sailed':'Before it sank, the ship sailed';
   const Gc={x:(B.x+W.x)/3,y:(B.y+W.y)/3};q.sk=[skL(S,B,`${fk(d1)} km`,0,Gc),skL(B,W,`${fk(d2)} km`,0,Gc),skL(S,W,'?',1,Gc),skP(W,'X'),skP(S,'S'),skP(B,'B')];
   return Object.assign(q,{W,B,text:`${who} from our ship (<b>S</b>) <b>${fk(d1)} km</b> on a bearing of <b>${f3(t1)}°</b> to buoy <b>B</b>, then <b>${fk(d2)} km</b> on a bearing of <b>${f3(t2)}°</b> to <b>X</b>.`,
    hint:[`To find angle SBX at the buoy, stand at B, face North, and turn clockwise until you look back at our ship. Use the parallel North lines and ${f3(t1)}° to work out that bearing, then compare it with ${f3(t2)}°.`,'Cosine rule for SX, then sine rule for angle BSX at our ship.',`Bearing = ${f3(t1)}° plus or minus that angle (clockwise is plus).`],
    work:[`Bearing of S from B = ${f3(t1)}° ${t1<180?'+':'−'} 180° = ${f3((t1+180)%360)}°, so ∠SBX = ${phi}°`,`SX² = ${fk(d1)}² + ${fk(d2)}² − 2(${fk(d1)})(${fk(d2)}) cos ${phi}°, so SX = ${td.toFixed(2)} km`,`sin ∠BSX ÷ ${fk(d2)} = sin ${phi}° ÷ ${td.toFixed(2)}, so ∠BSX = ${al.toFixed(1)}°`,`Bearing = ${f3(t1)}° ${sb(t1,tb)} ${al.toFixed(1)}° = ${f1(tb)}°`]})}
  /* sas: the lighthouse keeper gives a bearing and distance from L */
  const phi=5*ri(7,29);if(Math.abs(phi-90)<8)continue;const d2=pick([1.5,2,2.5,3]),side=pick([1,-1]),back=(t1+180)%360,t2=norm1(back+side*phi),W=wpt(L,t2,d2),td=kmd(S,W);if(td<1.2||td>4.6)continue;
  const tb=T(W),al=adiff(t1,tb);if(al>80||al<8)continue;
  {const G={x:(L.x+W.x)/3,y:(L.y+W.y)/3};q.sk=[skL(S,L,`${fk(d1)} km`,0,G),skL(L,W,`${fk(d2)} km`,0,G),skL(S,W,'?',1,G),skP(W,'X'),skP(S,'S'),skP(L,'L')]}
  return Object.assign(q,{W,L,text:`${Ltxt} The lighthouse keeper says ${N} (<b>X</b>) is <b>${fk(d2)} km</b> from L on a bearing of <b>${f3(t2)}°</b>.`,
   hint:[`To find angle SLX, you need the bearing of our ship from L: stand at L, face North, and turn clockwise until you look at our ship. Use the parallel North lines and ${f3(t1)}° to work it out.`,'Cosine rule for SX, then sine rule for angle LSX at our ship.',`Bearing = ${f3(t1)}° plus or minus that angle (clockwise is plus).`],
   work:[`Bearing of S from L = ${f3(t1)}° ${t1<180?'+':'−'} 180° = ${f3(back)}°, so ∠SLX = ${phi}°`,`SX² = ${fk(d1)}² + ${fk(d2)}² − 2(${fk(d1)})(${fk(d2)}) cos ${phi}°, so SX = ${td.toFixed(2)} km`,`sin ∠LSX ÷ ${fk(d2)} = sin ${phi}° ÷ ${td.toFixed(2)}, so ∠LSX = ${al.toFixed(1)}°`,`Bearing = ${f3(t1)}° ${sb(t1,tb)} ${al.toFixed(1)}° = ${f1(tb)}°`]})}
 return calcGen(type,1,'en')}
function calcPanel(){const st=H.stage,V=HV(),q=H.q,P=H.type=='pirate',R=H.type=='rescue';let b='';
 if(st=='report'||st=='aim'||st=='fire')b=capt(H.tries?(P?'Missed! Check your working and fire again.':'Nothing there. We are back at the start. Check your working.'):q.say)+`<p class="bzq">${q.text}</p><p class="bzask">${askLine(H.type)}</p>`
  +`<p>${P?'Then fire!':`Then ${R?'send the rescue boat':'sail there'}.`} Calculator allowed. Give the bearing to 1 decimal place if needed, like 082.3°.</p>`
  +(q.sk&&(H.lv===1||H.tries>=2)?`<div class="bzsk"><b>${H.lv===1?'Sketch':'Hint: the sketch'}</b>${skSvg(q.sk,H.type)}</div>`:'')+(H.lv===1||H.tries>=2?`<div class="bzfb info"><b>${H.lv===1?'Steps':'Hint'}</b>${stepsList(q.hint)}</div>`:'')
  +`<div class="bzrow"><label>Bearing ${inp('e.g. 082.3','decimal')}</label>${P?'':'<label>Distance <input class="bzin" id="bzDist" inputmode="decimal" autocomplete="off" aria-label="Distance in km" placeholder="e.g. 2.5" style="width:120px"> km</label>'}</div><div class="bzrow"><button class="btn primary" data-act="${P?'fireH':'chkH'}" ${st=='fire'?'disabled':''}>${P?'💣 Fire!':R?'🛟 Send the rescue boat':'Full ahead!'}</button></div>`;
 if(st=='sail')b=capt(H.ret?'Turning back to our starting point…':`Full ahead on ${f1(norm1(H.rep.b))}° for ${H.rep.d} km!`);
 if(st=='won')b=capt(P?'Direct hit! The pirates surrender!':R?'Found her! She is safe!':'Right on top of it! Send down the divers!');
 if(st=='lost')b=capt('Study the working below, then try the next mission.');
 return `<h3>${P?'🏴‍☠️ Pirate attack':R?'🛟 Rescue mission':'⚓ Buried wreck'}</h3><p class="bzmeta">${V.ic} ${V.n} · Calculator allowed${H.tries&&(st=='report'||st=='aim')?` · Try ${H.tries+1} of 3`:''}</p>${b}${fbx(H)}`}

/* ---------- Rescue mission: plot a bearing and distance you are given ---------- */
const stepsList=(xs)=>`<ol class="bzrem">${xs.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const turnBtns=(big)=>`<div class="bzrow">${big?'<button class="btn" data-act="b-10">−10°</button>':''}<button class="btn" data-act="b-1">−1°</button><button class="btn" data-act="b1">+1°</button>${big?'<button class="btn" data-act="b10">+10°</button>':''}</div>`;
function rescuePanel(){const st=H.stage,V=HV(),help=!V.help||H.tries>=V.help,td=kmd({x:0,y:0},H.W);let b='';
 const msg=V.twist?`The missing sailor is on one of the islands. Her radio crackles: <i>"I can see your ship on a bearing of <b>${f3(H.given)}°</b>, about <b>${td.toFixed(1)} km</b> away!"</i>`
  :`Mayday! A sailor is missing near the islands. The coastguard says she is on a bearing of <b>${f3(H.given)}°</b>, <b>${td.toFixed(1)} km</b> from our ship.`;
 if(st=='plot')b=capt(H.tries?'We are back at the start. Plot her position again.':msg)+(H.tries?`<p class="bzq" style="font-size:1rem">${V.twist?`Radio: "I see your ship on <b>${f3(H.given)}°</b>, about <b>${td.toFixed(1)} km</b> away."`:`Coastguard: bearing <b>${f3(H.given)}°</b>, <b>${td.toFixed(1)} km</b>.`}</p>`:'')
  +`<p><b>Plot it:</b> drag on the radar to swing the orange line round to the bearing on the outer scale, type the distance, then send the rescue boat.</p>`
  +(help?stepsList(V.twist?['She gave the bearing of our ship <b>from her</b>. Turn it round: add or subtract 180°.','Start at North (000°) and turn clockwise to that bearing.','Each ring is 1 km.']:['Start at North (000°, straight up).','Turn clockwise to the bearing. Use the zoom to line it up exactly.','Each ring is 1 km.']):'')
  +turnBtns(true)+`<div class="bzrow"><label>Distance <input class="bzin" id="bzDist" inputmode="decimal" autocomplete="off" aria-label="Distance in km" placeholder="e.g. 2.5" style="width:120px"> km</label><button class="btn primary" data-act="sendR">🛟 Send the rescue boat</button></div>`;
 if(st=='sail')b=capt(H.ret?'Turning back to our starting point…':`Rescue boat away: ${f3(H.rep.b)}° for ${H.rep.d} km!`);
 if(st=='won')b=capt(H.tries?'Got her in the end. Well done!':'Right on target! She is safe!');
 if(st=='lost')b=capt('The coastguard found her. Study the bearing line, then try the next mission.');
 return `<h3>🛟 Rescue mission</h3><p class="bzmeta">${V.ic} ${V.n}${H.tries&&st=='plot'?` · Try ${H.tries+1} of 3`:''}</p>${b}${fbx(H)}`}
function rescueSend(){const dv=($('bzDist').value||'').trim(),d=parseFloat(dv);
 if(!(d>0&&d<=6)||!/^\d+(\.\d+)?$/.test(dv)){H.fb='Type the distance in km, like 2.5 (the radar reaches 5 km).';H.fc='bad';return render()}
 const tb=norm(brg({x:0,y:0},{x:H.W.x,y:-H.W.y})),td=kmd(H.S,H.W),b=H.beam;
 H.rep={b,d,tb,td};H.head=b;const a=H.S,to=wpt(a,b,d);H.trail.push({a,b:to});H.sail={a,b:to,t0:performance.now(),dur:calm?10:1200+d*450};H.stage='sail';H.fb='';H.fc='';render()}

/* ---------- Pirate mission: aim the cannon with an exact bearing ---------- */
function piratePanel(){const st=H.stage,V=HV(),help=!V.help||H.tries>=V.help;let b='';const acc=V.tb>1?`within ${V.tb}°`:'to the exact degree';
 if(st=='scan')b=capt('Pirates! The lookout spotted a pirate ship within 5 km. Watch the sonar and tap its echo: a ship with two square sails.')+`<div class="bzkey" aria-label="Echo guide"><b>Echo guide</b>${[['pirate','Pirate ship: two square sails and a flag'],['rocks','Rocks: a lumpy clump'],['fish','Fish: scattered specks']].map(([k,t])=>`<span><svg width="40" height="30" viewBox="-20 -15 40 30" aria-hidden="true"><rect x="-20" y="-15" width="40" height="30" rx="6" fill="#032b2a"/><g fill="${k=='pirate'?'#ff9b85':'#9dffe6'}">${ECHO[k]}</g></svg>${t}</span>`).join('')}</div>`;
 if(st=='aim'||st=='fire')b=capt(H.tries?'Missed! Reload and aim again, quickly!':`Load the cannon! Give me the bearing of the pirate ship <b>${acc}</b>, and we fire.`)
  +`<p><b>Aim:</b> drag the orange line onto the pirate ship, read the bearing on the outer scale (use the zoom), and type it.</p>`
  +(help?stepsList(['Stand at our ship and start at North (000°).','Turn clockwise to the pirate ship.','Three figures: 7° is 007°.']):'')
  +turnBtns(false)+`<div class="bzrow"><label>Bearing ${inp('e.g. 045')}</label><button class="btn primary" data-act="fireH" ${st=='fire'?'disabled':''}>💣 Fire!</button></div>`;
 if(st=='won')b=capt(H.tries?'Got them in the end! The pirates give up.':'Direct hit! The pirates surrender!');
 if(st=='lost')b=capt('They got away this time. Study the bearing line, then try the next mission.');
 return `<h3>🏴‍☠️ Pirate attack</h3><p class="bzmeta">${V.ic} ${V.n}${H.tries&&st=='aim'?` · Shot ${H.tries+1} of 3`:''}</p>${b}${fbx(H)}`}
function pirateFire(){if(H.stage!='aim')return;const v=readNum(ans());
 if(!v||v.n>=360){H.fb='Give the bearing as a number, like 045.';H.fc='bad';return render()}
 if(!/^\d{3}(\.\d+)?$/.test(v.s)){oops('Three figures!');H.fb=`Captain: "Three figures, gunner! Say ${v.s.includes('.')?f1(v.n):String(Math.round(v.n)).padStart(3,'0')}°."`;H.fc='bad';return render()}
 const b=v.n,td=kmd({x:0,y:0},H.W);H.head=b;H.beam=norm(b);H.stage='fire';H.shot={b,d:td,t0:performance.now(),dur:calm?10:900};H.fb='';H.fc='';try{sfx.tap()}catch(e){}render()}
function pirateLand(sh){if(!svg.isConnected||H.stage!='fire')return;const V=HV(),tb=(brg({x:0,y:0},{x:H.W.x,y:-H.W.y})+360)%360,td=kmd({x:0,y:0},H.W),b=sh.b;
 if(adiff(b,tb)<=V.tb){const kg=[10,6,3][Math.min(H.tries,2)];H.stage='won';H.fb='Direct hit!';H.fc='ok';render();if(BZ.api)BZ.api.done(true,`Direct hit! The pirates surrender ${kg} kg of gold. They were on ${fB(tb)}°.`,H.calc?H.q.work:[],kg,{noRetry:true});return}
 H.tries++;H.splash.push(wpt({x:0,y:0},b,td));
 if(BZ.api&&H.tries>=3){H.stage='lost';H.fb='The pirates escaped.';H.fc='bad';render();BZ.api.done(false,`The pirate ship was on <b>${fB(tb)}°</b>.`,H.calc?H.q.work:['Stand at our ship and start at North (000°).',`Turn clockwise to the pirate ship: ${f3(tb)}° on the outer scale.`,'Use the zoom to read the exact degree.'],0,{noRetry:true});return}
 const off=((b-tb)%360+540)%360-180;let h;
 if(adiff(b,360-tb)<=6&&adiff(b,tb)>6)h='Splash! Your bearing looks <b>anticlockwise</b>. Bearings turn clockwise from North.';
 else if(adiff(b,tb+180)<=6)h='Splash! You fired the <b>opposite</b> way.';
 else if(H.calc&&kmd(wpt({x:0,y:0},b,td),H.W)<=SONR)h='Near miss! The splash lit them up, so you were close. Check your rounding and working.';
 else h=H.calc?`Splash! Your shot landed <b>${Math.abs(off).toFixed(1)}° too far ${off>0?'clockwise':'anticlockwise'}</b>. Check your working${H.lv===1?' and follow the steps':H.tries>=2?' and use the hint':''}.`:`Splash! Your shot landed <b>${Math.abs(Math.round(off))}° too far ${off>0?'clockwise':'anticlockwise'}</b>. ${V.tb>1?`You need to be within ${V.tb}°.`:'You need the exact degree.'}`;
 oops('Missed!');H.stage='aim';H.fb=h;H.fc='bad';render()}

/* ---------- the Ghost Galleon (Solo secret level) ---------- */
const GHOSTSEC=60;
function ghostLeft(){return H.t0?Math.max(0,GHOSTSEC-Math.floor((performance.now()-H.t0)/1000)):GHOSTSEC}
function ghostStart(){H.t0=performance.now();clearInterval(H.clock);H.clock=setInterval(()=>{const t=$('bzGT');if(!svg.isConnected||!BZ.ghost){clearInterval(H.clock);return}
  const left=ghostLeft();if(t)t.textContent=left+'s';
  if(!left&&H.stage!='won'&&H.stage!='lost'){clearInterval(H.clock);H.sail=null;H.ret=false;H.stage='lost';H.fb='The Ghost Galleon vanished!';H.fc='bad';render();
   BZ.api.done(false,`The Ghost Galleon slipped away into the fog. She was on ${f3(brg({x:0,y:0},{x:H.W.x,y:-H.W.y}))}°, ${kmd({x:0,y:0},H.W).toFixed(1)} km away.${BZ.ghostFinal?'':' Score 80% or more to meet her again!'}`,[],0,{noRetry:true})}},250)}
function ghostPanel(){const st=H.stage;let b='';
 if(st=='scan')b=capt((BZ.ghostFinal?'Final wreck, everyone! The <b>Ghost Galleon</b> has appeared, with <b>30 kg of gold</b> for whoever finds her. ':'Legend says the <b>Ghost Galleon</b> sails these waters. ')+' She glows gold for a heartbeat as the sweep passes, then fades into the fog. Find her before the time runs out!')+`<div class="bzkey"><span><svg width="48" height="34" viewBox="-24 -20 48 34" aria-hidden="true"><rect x="-24" y="-20" width="48" height="34" rx="6" fill="#032b2a"/><g fill="#ffd257">${ECHO.ghost}</g></svg>The Ghost Galleon: three masts, glowing gold</span></div>`;
 if(st=='report')b=capt('There she is! Bearing and distance, navigator, <b>to the exact degree</b>.')+`<div class="bzrow"><button class="btn" data-act="b-1">−1°</button><button class="btn" data-act="b1">+1°</button></div><div class="bzrow"><label>Bearing ${inp('e.g. 045')}</label><label>Distance <input class="bzin" id="bzDist" inputmode="decimal" autocomplete="off" aria-label="Distance in km" placeholder="e.g. 2.5" style="width:120px"> km</label></div><div class="bzrow"><button class="btn primary" data-act="chkH">Full ahead!</button></div>`;
 if(st=='sail')b=capt(H.ret?'Turning back…':`Full ahead on ${f3(H.rep.b)}° for ${H.rep.d} km!`);
 if(st=='won')b=capt('The Ghost Galleon! Her hold is full of gold!');
 if(st=='lost')b=capt('She is gone… for now.');
 return `<h3>👻 The Ghost Galleon</h3><p class="bzmeta">${BZ.ghostFinal?'Final wreck':'Secret level'} · ⏱ <b id="bzGT">${ghostLeft()}s</b> left</p>${b}${fbx(H)}`}

/* ---------- core ---------- */
const aimSt=()=>BZ.mode=='hunt'&&(H.stage=='report'||H.stage=='plot'||H.stage=='aim');
const cur=()=>BZ.mode=='m1'?M1:BZ.mode=='m2'?M2:aimSt()?H:null;
function rotC(){if(aimSt()&&!H.calc)return CV;if(BZ.mode=='m1'&&M1.stage=='sweep')return M1.from=='A'?M1.A:M1.T;if(BZ.mode=='m2'&&(M2.stage=='L'||M2.stage=='B'))return M2.stage=='L'?M2.L:M2.B;return null}
const MAPS={hunt:radarStatic,learn:learnMap,m1:m1Map,m2:m2Map,m3:m3Map,m4:m4Map},PANELS={hunt:huntPanel,learn:learnPanel,m1:m1Panel,m2:m2Panel,m3:m3Panel,m4:m4Panel};
function drawMap(){dyn.innerHTML=MAPS[BZ.mode]();svg.classList.toggle('bzrot',!!rotC());svg.style.cursor=BZ.mode=='hunt'&&H.stage=='scan'?'crosshair':'';if(BZ.mode=='hunt'){huntFrame(performance.now());if(!H.raf)H.raf=requestAnimationFrame(huntLoop)}}
/* the latest feedback also pops up over the chart, so it is seen even when the panel is below the fold */
let toastT=0;function toast(){const o={m1:M1,m2:M2,m3:M3,m4:M4,hunt:H}[BZ.mode],t=$('bzToast');if(!o||!t)return;if(o.fb&&o.fb!==BZ.lastFb){const d=document.createElement('div');d.innerHTML=o.fb;const txt=d.textContent.trim(),m=txt.match(/^.*?[.!?](?=\s|$)/);t.textContent=m?m[0]:txt;t.className='bztoast on '+(o.fc||'');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),o.fc=='ok'?2600:4200)}BZ.lastFb=o.fb}
function render(){drawMap();panel.innerHTML=PANELS[BZ.mode]();toast();$('bzTabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==BZ.mode))}
function setBeam(v){const o=cur();if(!o)return;o.beam=norm(v);if(BZ.mode=='hunt')return;drawMap();const r=$('bzRd');if(r)r.textContent=f3(o.beam)+'°'}
function go(m){BZ.mode=m;if(m=='hunt'&&!H.W)huntNew();if(m=='m1'&&!M1.A)m1New();if(m=='m2'&&!M2.L)m2New();if(m=='m3'&&!M3.A)m3New();if(m=='m4'&&!M4.T)m4New();BZ.lastFb=(({m1:M1,m2:M2,m3:M3,m4:M4,hunt:H})[m]||{}).fb;render();if(m=='learn'&&L.step==3)animArc()}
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
panel.addEventListener('keydown',e=>{if(e.key=='Enter'&&(e.target.id=='bzAns'||e.target.id=='bzDist')){const b=panel.querySelector('[data-act^=chk],[data-act=sendR],[data-act=fireH]');if(b)b.click()}});
panel.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a=='next'){sfx.tap();L.step++;render();if(L.step==3)animArc()}
 else if(a=='prev'){sfx.tap();L.step--;render();if(L.step==3)animArc()}
 else if(a=='demo'){sfx.tap();newDemo();render()}
 else if(a=='go1'){sfx.pop();go('m1')}else if(a=='goH'){sfx.pop();go('hunt')}
 else if(a=='chkH')huntReport();else if(a=='sendR')rescueSend();else if(a=='fireH')pirateFire();else if(a=='newH'){sfx.tap();huntNew();render()}
 else if(/^b-?\d+$/.test(a)){if(!e.detail)setBeam(cur().beam+parseInt(a.slice(1)))}
 else if(a=='lock')m1Lock();else if(a=='chk1')m1Check();else if(a=='new1'){sfx.tap();m1New();render()}
 else if(a=='setline')m2Set();else if(a=='dive')m2Dive();else if(a=='new2'){sfx.tap();m2New();render()}
 else if(a=='chk3')m3Check();else if(a=='hint3'){M3.fb=M3.t<180?`${f3(M3.t)}° is less than 180°, so add 180°.`:`${f3(M3.t)}° is 180° or more, so subtract 180°.`;M3.fc='info';render()}else if(a=='new3'){sfx.tap();m3New();render()}
 else if(a=='chk4')m4Check();else if(a=='hint4'){M4.hint=true;render()}else if(a=='new4'){sfx.tap();m4New();render()}});
if(!L.A)newDemo();purse();go(BZ.mode);if(BZ.ghost)ghostStart();try{qubi('gQ','wave','Ahoy! Let’s find some wrecks.',true)}catch(e){}}


/* ---- GOLD SCALES (15 Dec): every wreck found drops its gold onto the finder's weighing scale. More gold (kg) wins.
   1 point = 1 kg: a wreck found first time is a 10 kg bar, second try 6 kg, third try 3 kg.
   - Class screen (online room): a laptop or projector joins as the class screen and shows everyone's scale; pupils play on their own phones.
   - Laptop or wide screen: the scales sit in a panel at the side of the game. Phone: a slim strip above the game.
   - Works in every mode: Solo (your own scale), vs Robot (you and Robo), Pass & play (each player), Online room (everyone).
   Other players' bars in a room come from the score in their room entry, so nothing new is stored. */
document.head.insertAdjacentHTML('beforeend',`<style>
.stagewrap.szwrap{display:grid;grid-template-columns:minmax(0,1fr) 250px;gap:14px;align-items:start}
.szside{position:sticky;top:12px;background:var(--surface);border:2px solid var(--ink);border-radius:18px;box-shadow:4px 4px 0 var(--c,#0b968b);padding:10px 10px 12px;display:grid;gap:8px;min-width:0}
.szside h4{margin:0;font:700 1rem var(--display)}.szside p{margin:0;font:700 12px/1.35 var(--body);color:var(--muted)}
.szrow{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:8px}
.szsc{display:grid;justify-items:center;gap:3px;min-width:0;width:var(--sw,104px)}
.szsc svg{width:100%;height:auto;display:block;overflow:visible}
.szsc .szbar.new{animation:szdrop .8s cubic-bezier(.3,1.25,.5,1) both}@keyframes szdrop{from{transform:translateY(-70px);opacity:0}}
.szsc .szneedle{transition:transform 1s cubic-bezier(.3,1.4,.5,1)}
.szsc.me .sznm{background:#0b968b;color:#fff;border-color:#0b968b}.szsc.turn .sznm{box-shadow:0 0 0 3px #ffd257}.szsc.left{opacity:.5}
.szsc.lead .sznm{border-color:#e0a800;box-shadow:0 0 0 2px #ffd257}
.sznm{font:800 12px/1.2 var(--body);border:2px solid var(--line);border-radius:99px;padding:1px 8px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:var(--bg)}
.szkg{font:800 12px var(--body);color:var(--muted);white-space:nowrap}.szkg b{color:var(--ink);font:700 1.05rem var(--display)}
.szlist{display:grid;gap:5px;max-height:min(60vh,520px);overflow:auto}
.szli{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 6px;align-items:center;font:800 12px var(--body)}.szli span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.szli.me span:first-child{color:#0b968b}
.szli i{grid-column:1/-1;height:9px;border-radius:5px;background:linear-gradient(90deg,#f4c542 var(--p),color-mix(in srgb,var(--ink) 12%,transparent) var(--p))}
.szstrip{display:flex;gap:6px;flex-wrap:nowrap;align-items:center;overflow-x:auto;padding:2px;scrollbar-width:none}
.szchip{display:inline-flex;align-items:center;gap:5px;flex:0 0 auto;background:var(--surface);border:2px solid var(--line);border-radius:99px;padding:2px 10px 2px 7px;font:700 .85rem var(--display);white-space:nowrap}.szchip b{max-width:7.5em;overflow:hidden;text-overflow:ellipsis}
.szchip.me{border-color:#0b968b;box-shadow:0 0 0 2px #0b968b inset}.szchip.turn{border-color:#ffd257;box-shadow:0 0 0 2px #ffd257 inset}.szchip small{font:800 12px var(--body);color:#a87a00}
.szscr{display:grid;gap:12px;text-align:center}.szscr h3{margin:0;font:700 clamp(1.3rem,3vw,2rem) var(--display)}.szscr .code{font-family:var(--display);letter-spacing:.12em}
.szscr .szrow{gap:clamp(8px,1.6vw,22px);padding:18px 10px 14px;background:linear-gradient(#0a3a47,#062d39);border-radius:18px}
.szscr .sznm{font-size:clamp(12px,1.5vw,16px);background:#fff;color:#16233a}.szscr .szkg{color:#cfeeea}.szscr .szkg b{color:#ffd257;font-size:clamp(1.1rem,2vw,1.6rem)}
.szscrnote{margin:0;font:700 15px/1.45 var(--body);color:var(--muted)}
@media (max-width:1099px){.stagewrap.szwrap{display:block}}
@media (prefers-reduced-motion:reduce){.szsc .szbar.new{animation:none}.szsc .szneedle{transition:none}}
</style>`);
const SZMAX=50;
/* split a gain into bars of at most 10 kg (for players whose bars we did not see land, e.g. a class screen that joined late) */
const szSplit=d=>{const o=[];while(d>0){o.push(Math.min(10,d));d-=10}return o};
/* who has how much gold: [{id,n,kg,bars,me,turn,left,done}] for the mode being played */
function szRows(c){const sum=b=>b.reduce((a,x)=>a+x,0);
  if(c.mode==='bot')return [{n:'You',bars:c.szMe||[],kg:c.score,me:1},{n:'🤖 '+BOT[c.level].name,bars:c.szBot||[],kg:c.botScore}];
  if(c.mode==='pass'){const k=c.r%c.players.length;return c.players.map((p,i)=>({id:'p'+i,n:p.name,bars:p.szB||[],kg:p.score,turn:i===k&&c.r<totalRounds(c)}))}
  if(c.mode==='online'){const B=ONLINE.szB=ONLINE.szB||{},S=ONLINE.szS=ONLINE.szS||{};
    const out=ONLINE.peers.filter(p=>p.presence&&p.presence.nick&&!olIsScr(p)&&(p.sameTab||olThisGame(p))).map(p=>{const pr=p.presence,s=p.sameTab?c.score:+pr.score||0;
      if(!p.sameTab){const was=S[p.id]||0;if(s>was)B[p.id]=(B[p.id]||[]).concat(szSplit(s-was));S[p.id]=s}
      return {id:p.id,n:safeNick(pr.nick),kg:s,bars:p.sameTab?c.szMe||[]:B[p.id]||[],me:!!p.sameTab,done:pr.status==='done'}});
    const ids=new Set(ONLINE.peers.map(x=>x.id));Object.entries(ONLINE.seen||{}).forEach(([id,pr])=>{if(!ids.has(id)&&pr&&pr.nick&&pr.nick!==OLSCREEN)out.push({id,n:safeNick(pr.nick),kg:+pr.score||0,bars:B[id]||szSplit(+pr.score||0),left:true})});
    if(!out.some(x=>x.me)&&!olMeScr())out.unshift({n:'You',kg:c.score,bars:c.szMe||[],me:1});return out}
  return [{n:'You',kg:c.score+(c.szBonus||0),bars:c.szMe||[],me:1}]}
const szLead=rows=>{const top=Math.max(0,...rows.map(r=>r.kg));return top>0&&rows.some(r=>r.kg<top)?top:-1};
/* one weighing scale: gold bars stacked on the pan, and a dial whose needle swings round as the gold gets heavier */
function szScaleHtml(r,lead,seen,key){const was=seen[key]||0;seen[key]=r.bars.length;
  let rows=[[]],w=0;const bw=kg=>14+kg*1.9;r.bars.forEach(kg=>{const b=bw(kg);if(w+b>112&&rows[rows.length-1].length){rows.push([]);w=0}rows[rows.length-1].push(kg);w+=b+2});
  let k=0,bars='';rows.forEach((row,ri)=>{const tot=row.reduce((a,kg)=>a+bw(kg)+2,-2);let x=70-tot/2;const y=78-ri*11;
    row.forEach(kg=>{const b=bw(kg),i=k++,nw=i>=was;bars+=`<g class="szbar${nw?' new':''}" style="${nw?`animation-delay:${(i-was)*.18}s`:''}"><path d="M${x+3} ${y-9}H${x+b-3}L${x+b} ${y}H${x}Z" fill="url(#szG)" stroke="#9a6b00" stroke-width="1.2"/><path d="M${x+5} ${y-7}H${x+b-5}" stroke="#fff6c8" stroke-width="1.5" opacity=".8"/></g>`;x+=b+2})});
  const a=-90+180*Math.min(r.kg,SZMAX)/SZMAX;
  const ticks=Array.from({length:11},(_,i)=>{const t=(-180+18*i)*Math.PI/180,o={x:70+30*Math.cos(t),y:140+30*Math.sin(t)},n={x:70+(i%5?26:23)*Math.cos(t),y:140+(i%5?26:23)*Math.sin(t)};return `<line x1="${o.x.toFixed(1)}" y1="${o.y.toFixed(1)}" x2="${n.x.toFixed(1)}" y2="${n.y.toFixed(1)}" stroke="#16233a" stroke-width="${i%5?1:2}"/>`}).join('');
  return `<div class="szsc${r.me?' me':''}${r.turn?' turn':''}${r.left?' left':''}${r.kg===lead?' lead':''}"><svg viewBox="0 0 140 170" aria-hidden="true">
   <defs><linearGradient id="szG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#e0a800"/></linearGradient></defs>
   ${r.kg===lead?`<text x="70" y="${(78-(r.bars.length?rows.length:0)*11-6).toFixed(0)}" text-anchor="middle" font-size="16">👑</text>`:''}${bars}
   <rect x="8" y="79" width="124" height="7" rx="3.5" fill="#9fb0bd" stroke="#16233a" stroke-width="1.5"/><rect x="63" y="86" width="14" height="18" fill="#7d8c99" stroke="#16233a" stroke-width="1.5"/>
   <rect x="18" y="102" width="104" height="64" rx="12" fill="#ff7a5c" stroke="#16233a" stroke-width="2"/><path d="M36 140a34 34 0 0 1 68 0Z" fill="#fff" stroke="#16233a" stroke-width="1.5"/>${ticks}
   <g class="szneedle" style="transform:rotate(${a.toFixed(1)}deg);transform-origin:70px 140px"><line x1="70" y1="140" x2="70" y2="114" stroke="#c8432f" stroke-width="2.5" stroke-linecap="round"/></g><circle cx="70" cy="140" r="3.5" fill="#16233a"/>
   <rect x="46" y="146" width="48" height="15" rx="4" fill="#16233a"/><text x="70" y="157.5" text-anchor="middle" font-size="11" font-weight="800" fill="#7ff0d6" font-family="monospace">${r.kg} kg</text></svg>
   <span class="sznm" title="${esc(r.n)}">${esc(r.n)}${r.me&&r.n!=='You'?' (you)':''}</span><span class="szkg"><b>${r.kg}</b> kg gold${r.left?' · left':r.done?' · ✓':''}</span></div>`}
const SZSEEN={};
/* the board in the game's top area (2-kit.js renderScore calls this first). Returns true when it drew the scoreboard itself. */
function szBoard(c){if(c.mode==='online'&&olMeScr()){$('gVs').innerHTML='';$('gScore').hidden=true;if(c.szScr)szScreenDraw();return true}
  /* Solo: no scales (nobody to compare with), just the usual score */
  if(c.mode==='solo'){const sd=$('szSide');if(sd){sd.remove();const w=document.querySelector('.stagewrap');w&&w.classList.remove('szwrap')}return false}
  const rows=szRows(c),wide=matchMedia('(min-width:1100px)').matches,wrap=document.querySelector('.stagewrap');
  if(c.szSeenFor!==c){c.szSeenFor=c;Object.keys(SZSEEN).forEach(k=>delete SZSEEN[k])}
  let side=$('szSide');const lead=rows.length>1?szLead(rows):-1,sorted=c.mode==='online'?rows.slice().sort((a,b)=>b.kg-a.kg):rows;
  if(wide&&wrap){if(!side){wrap.classList.add('szwrap');wrap.insertAdjacentHTML('beforeend','<aside class="szside" id="szSide" aria-live="polite"></aside>');side=$('szSide')}
    side.innerHTML=`<h4>⚖️ Gold scales</h4><p>${c.mode==='solo'?'Every wreck you find puts its gold on your scale. How heavy can you make it?':'Every wreck found puts its gold on that player\'s scale. The most gold wins!'}</p>`+
      (rows.length<=4?`<div class="szrow" style="--sw:${rows.length<=2?104:100}px">${sorted.map(r=>szScaleHtml(r,lead,SZSEEN,r.id||r.n)).join('')}</div>`
        :`<div class="szlist">${sorted.map(r=>`<div class="szli${r.me?' me':''}"><span>${r.kg===lead?'👑 ':''}${esc(r.n)}${r.me&&r.n!=='You'?' (you)':''}</span><span>${r.kg} kg</span><i style="--p:${Math.min(100,r.kg/SZMAX*100)}%"></i></div>`).join('')}</div>`)+
      (c.mode==='online'&&ONLINE.peers.some(olIsScr)?'<p>📺 Everyone\'s scales are on the class screen too.</p>':'');
    if(c.mode==='solo')return false;$('gScore').hidden=true;$('gVs').innerHTML='';return true}
  if(side){side.remove();wrap&&wrap.classList.remove('szwrap')}
  if(c.mode==='solo')return false;
  /* phone: a slim strip. In a big room show the top 3 and you. */
  let list=sorted;if(list.length>4){const me=list.findIndex(r=>r.me);list=list.slice(0,3).concat(me>=3?[list[me]]:[list[3]])}
  $('gScore').hidden=true;
  $('gVs').innerHTML=`<div class="szstrip" aria-live="polite">${list.map(r=>`<span class="szchip${r.me?' me':''}${r.turn?' turn':''}">⚖️ <b>${r.kg===lead?'👑 ':''}${esc(r.n)}</b> <small>${r.kg} kg</small></span>`).join('')}${rows.length>list.length?`<small style="font-weight:800;color:var(--muted)">+${rows.length-list.length} more${ONLINE.peers.some(olIsScr)?' on the class screen':''}</small>`:''}</div>`;
  return true}
/* after each round: the gold from a found wreck lands on the finder's scale (Robo's too) */
function szOnDone(ok,pts,c){if(ok&&pts>0){if(c.mode==='pass'){const p=c.players[c.r%c.players.length];p.szB=(p.szB||[]).concat(pts)}else c.szMe=(c.szMe||[]).concat(pts)}
  if(c.mode==='bot'&&c.botLast>0)c.szBot=(c.szBot||[]).concat(c.botLast)}
addEventListener('resize',()=>{if(ctx&&ctx.id==='s3-sonar'&&!ctx.dead){clearTimeout(szBoard.t);szBoard.t=setTimeout(()=>{if(ctx&&ctx.id==='s3-sonar')renderScore()},200)}});
/* the class screen itself: everyone's scale, no radar */
function szScreen(api){const c=ctx;c.szScr=true;$('gRound').textContent='📺 Class screen';
  api.q('');api.body.innerHTML=`<div class="szscr"><h3>⚖️ Gold scales · room <span class="code">${esc((ONLINE.code||'').toUpperCase())}</span></h3>
    <p class="szscrnote">Find the wrecks on your own device. Every wreck you find puts its gold on your scale. The heaviest scale wins!</p><div id="szScrB"></div></div>`;
  ONLINE.hook=szScreenDraw;szScreenDraw()}
function szScreenDraw(){const c=ctx;if(!c||!c.szScr||!$('szScrB')){if(ONLINE.hook===szScreenDraw&&!(c&&c.szScr))ONLINE.hook=null;return}
  const rows=szRows(c),n=rows.length,lead=szLead(rows),sw=n<=4?190:n<=8?150:n<=16?118:92;
  const done=rows.filter(r=>r.done||r.left).length,bars=rows.reduce((a,r)=>a+r.bars.length,0);
  $('szScrB').innerHTML=n?`<div class="szrow" style="--sw:${sw}px">${rows.map(r=>szScaleHtml(r,lead,SZSEEN,r.id||r.n)).join('')}</div>
    <p class="szscrnote">${done?`${done} of ${n} finished`:`${n} player${n>1?'s':''} hunting`}${lead>0?` · heaviest: ${lead} kg`:''}</p>`:'<p class="szscrnote">Waiting for players to start…</p>';
  if(szScreenDraw.b!=null&&szScreenDraw.b<bars)sfx.pop();szScreenDraw.b=bars;
  /* everyone has finished: show the final leaderboard */
  if(n&&rows.every(r=>r.done||r.left)&&!c.finished)setTimeout(()=>{if(ctx===c&&!c.finished)finish()},1500)}


/* Sonar Hunt: one wreck per round. The arcade kit gives the start screen (Solo or Multiplayer, Core / Stretch / Challenge, How to play),
   vs Robot, Pass & play and Online room. The Bearings Lab (briefing + missions 1-4) is an applet in the Visual Lab (secondary.html#bearings). */
addGame('s3-sonar',{level:'Sec 3',sec:'s3',strand:'geo',glyph:'📡',title:'Sonar Hunt',topic:'Bearings',rounds:5,
 how:'Three kinds of mission on the sonar: find a wreck and report its bearing and distance, plot a missing sailor\'s position from a bearing you are given, and aim the cannon at a pirate ship with an exact bearing. Each wreck you find puts its gold on your scale, and the most gold wins. Core reads bearings off the radar. Stretch and Challenge hide the target, so you calculate it: tan and Pythagoras, bearings the other way round, then the cosine and sine rule.',
 howNote:' · Three tries per wreck: the fewer tries, the more points.',
 round(api){const c=ctx;if(c.mode==='online'&&olMeScr())return szScreen(api);
  /* multiplayer: the last wreck is the Ghost Galleon for everyone (30 kg, 60 seconds, exact degree) */
  const last=c.mode==='pass'?Math.floor(c.r/c.players.length)===c.per-1:c.mode!=='solo'&&c.r===totalRounds(c)-1;
  if(last)api.q('<div class="cpban" style="background:radial-gradient(circle at 50% 0,#6b5a12,#14110a 75%)">👻 FINAL WRECK: THE GHOST GALLEON 👻</div>');
  /* missions in a fixed order that builds up, with the wreck hunt repeated: wreck, rescue, pirate, wreck, pirate */
  const k=c.mode==='pass'?Math.floor(c.r/c.players.length):c.r;
  BZ.k=k;bzMount(api.body,'hunt',api,last?'final':false,['wreck','rescue','pirate','wreck','pirate'][k%5])},
 bonus(api){api.q('<div class="cpban" style="background:radial-gradient(circle at 50% 0,#6b5a12,#14110a 75%)">👻 THE GHOST GALLEON 👻<small>Secret level</small></div>');bzMount(api.body,'hunt',api,true)},
 board:szBoard,onDone:szOnDone,
 screen:'A laptop or projector can show everyone\'s gold scale filling up, while pupils hunt on their own phones.'});
