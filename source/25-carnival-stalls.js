/* ================= STICKER CARNIVAL: RING TOSS AND LUCKY DIP =================
   Two more booths for the Sticker Carnival (24-carnival.js). They work exactly like the Duck Pond and the Claw Catcher:
   a go costs 5 tokens and counts towards the 3 goes a day (or uses the booth's one free practice go from Qubi),
   the server's time stamp on the go picks the sticker, and a repeat turns into 1 Glitter.
   Ring Toss: drag the ring up towards a bottle and let go (or tap a bottle); it floats over and settles on the bottle. Lucky Dip: a ball machine. Start mixes the balls, Ball Drop rolls one out into the tray, and it opens to show the sticker.
   Kept calm on purpose: slow, smooth movement, no flashing, and soft, quiet sounds (sine and triangle tones only). */
(()=>{
const K=window.CARNK;if(!K)return;
const {ST,COST}=K;
const CSS=`
.st-stage{position:relative;border-radius:20px;overflow:hidden;border:3px solid #16233a}
.st-stage svg{display:block;width:100%;height:auto}
.st-stage .pick{cursor:pointer;transition:transform .35s ease,filter .35s ease;transform-box:fill-box;transform-origin:50% 100%}
.st-stage .pick:focus{outline:none}
.st-stage .pick:hover,.st-stage .pick:focus-visible{transform:translateY(-4px);filter:drop-shadow(0 0 5px #fff);outline:none}
.st-stage.closed{filter:grayscale(.6) brightness(.88)}.st-stage.closed .pick,.st-stage.busy .pick{cursor:default;pointer-events:none}
#cvRing{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}#cvRing .bot{cursor:pointer}#cvRing.closed .bot,#cvRing.busy .bot{cursor:default}
.st-stage .won{filter:drop-shadow(0 0 8px #fff6c8) drop-shadow(0 0 3px #ffd23f)}
.st-stage .spark{opacity:0}
.st-help{font-size:.85rem;text-align:center;color:var(--muted)}
.ld-panel{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:10px 14px 12px;background:#2b3550;border-top:3px solid #16233a}
.ld-btn{display:flex;align-items:center;justify-content:center;gap:8px;border:3px solid #16233a;border-radius:14px;padding:10px 6px;font:700 1.1rem var(--display);color:#16233a;background:#fff4e8;box-shadow:0 4px 0 #16233a;cursor:pointer}
.ld-btn i{width:20px;height:20px;border-radius:5px;border:2.5px solid #16233a;flex:none}.ld-btn.start i{background:#ef5240}.ld-btn.drop i{background:#45d08a}
.ld-btn:active:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 #16233a}.ld-btn:disabled{opacity:.45;cursor:not-allowed}
.ld-btn:focus-visible{outline:3px solid #ffd23f;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.st-stage .pick{transition:none}}
`;
const css=()=>{if(document.getElementById('stCss'))return;const s=document.createElement('style');s.id='stCss';s.textContent=CSS;document.head.appendChild(s)};

/* ---------- gentle sounds (they follow the site's Sound slider) ---------- */
const mid=m=>440*Math.pow(2,(m-69)/12);
function tone(c,f,t,d,type,v){const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(sfxBus(c));o.start(t);o.stop(t+d+.05)}
function air(c,t,d,f1,f2,v,type='bandpass'){const n=c.createBufferSource(),b=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;
  n.buffer=b;const f=c.createBiquadFilter();f.type=type;f.Q.value=.8;f.frequency.setValueAtTime(f1,t);f.frequency.linearRampToValueAtTime(f2,t+d);
  const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.35);g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(f).connect(g).connect(sfxBus(c));n.start(t)}
const SND={
  tap(){const c=K.sc();if(c)tone(c,523,c.currentTime,.12,'sine',.03)},
  whoosh(){const c=K.sc();if(c)air(c,c.currentTime,.7,350,900,.035)},                                    /* the ring floating through the air */
  clink(soft){const c=K.sc();if(!c)return;const t=c.currentTime,v=soft?.5:1;                               /* a soft glass "ting" */
    tone(c,1568,t,.6,'sine',.03*v);tone(c,2349,t+.01,.4,'sine',.012*v);tone(c,784,t,.3,'triangle',.015*v)},
  rustle(){const c=K.sc();if(!c)return;const t=c.currentTime;for(let i=0;i<4;i++)air(c,t+i*.16,.14,1400+i*150,900,.03,'lowpass')},  /* paper */
  clack(soft){const c=K.sc();if(c)tone(c,soft?240:320,c.currentTime,.12,'triangle',soft?.03:.04)},   /* the ball tapping the chute */
  chime(){const c=K.sc();if(!c)return;const t=c.currentTime;[79,84,88].forEach((m,i)=>tone(c,mid(m),t+i*.2,1.1,'sine',.028))}};

/* ---------- small helpers ---------- */
/* runs fn(p) from p=0 to 1 over ms milliseconds; skipped to the end for pupils who turn motion down */
const anim=(ms,fn)=>new Promise(res=>{if(K.RM){fn(1);return res()}const t0=performance.now();const f=now=>{const p=Math.min(1,(now-t0)/ms);fn(p);p<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
const out=p=>1-Math.pow(1-p,3);
const $q=id=>document.getElementById(id);
function boothShell(id,title,awn,blurb,stage,help){
  return `<div class="cv"><div class="gbar"><a class="back" href="#carnival">← Carnival map</a>${K.ready()?K.walletHTML():''}</div>${K.guestBar()}
    <div class="cv-card"><div class="cv-awn" style="--a:${awn}"></div><div class="cv-split"><h2>${title}</h2>${K.ready()?K.goesHTML():''}</div>
    <p class="small muted">${blurb}</p><div class="st-stage" id="${id}">${stage}</div><p class="st-help">${help}</p>${K.odds()}<p class="cv-note" id="${id}Note"></p></div></div>`}
function wirePicks(box,fn){box.querySelectorAll('.pick').forEach(g=>{g.addEventListener('click',()=>fn(g));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn(g)}})})}
function stageState(booth,id,extra){const box=$q(id);if(!box)return;const can=K.canGo(booth)&&!ST.busy,shut=!!K.outMsg()&&!K.isFree(booth);
  box.classList.toggle('closed',shut||!(K.ready()||adminView()));box.classList.toggle('busy',ST.busy);
  box.querySelectorAll('.pick').forEach(g=>{g.setAttribute('tabindex',can?'0':'-1');g.setAttribute('aria-disabled',String(!can))});
  const n=$q(id+'Note');n.classList.toggle('out',shut);n.innerHTML=K.boothNote(booth,extra)}
/* one go: the same steps as the Duck Pond's pick() */
async function play(booth,show){if(ST.busy||!K.canGo(booth))return;ST.busy=true;K.tourHide(true);
  const [res]=await Promise.all([K.spend(booth),show()]);
  ST.busy=false;K.refreshWallet();K.bump('cvTok');
  if(K.page()===booth)STALLS[booth].view();
  if(res)K.reveal(res.s,res.dup);else K.tourHide(false)}

/* ================= RING TOSS ================= */
const BOT=[{x:70,y:118,c:'#45d08a',n:'green'},{x:130,y:118,c:'#5aa9f0',n:'blue'},{x:190,y:118,c:'#ff7aa8',n:'pink'},{x:250,y:118,c:'#ffb81f',n:'yellow'},
  {x:100,y:176,c:'#5f50ec',n:'purple'},{x:160,y:176,c:'#ff8a3d',n:'orange'},{x:220,y:176,c:'#0b968b',n:'teal'}];
const RINGC=['#ef5240','#5f50ec','#0b968b','#ff7aa8','#ff8a3d'];
/* a bottle standing on the shelf at (x, y); its neck top is at y-58 */
const bottle=(b,i)=>`<g class="bot" data-i="${i}">
  <ellipse cx="${b.x}" cy="${b.y}" rx="15" ry="3.5" fill="#000" opacity=".12"/>
  <path d="M${b.x-13} ${b.y}v-26q0-10 9-13v-15h8v15q9 3 9 13v26z" fill="${b.c}" stroke="#16233a" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="${b.x-5}" y="${b.y-60}" width="10" height="5" rx="2" fill="#fff4e8" stroke="#16233a" stroke-width="2"/>
  <path d="M${b.x-7} ${b.y-8}v-16" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>
  <rect x="${b.x-10}" y="${b.y-22}" width="20" height="10" rx="3" fill="#fff4e8" opacity=".9"/></g>`;
const RX=160,RY=214;   /* where the ring rests, in the pupil's hand */
const ringCol=()=>RINGC[(ST.w&&ST.w.spins||0)%RINGC.length];
function ringStage(){let stripes='';for(let i=0;i<10;i++)stripes+=`<rect x="${i*32}" y="0" width="16" height="130" fill="#ffffff" opacity=".35"/>`;
  return `<svg viewBox="0 0 320 236" role="group" aria-label="Ring Toss bottles"><rect width="320" height="236" fill="#bfe8e3"/>${stripes}
    <rect x="0" y="118" width="320" height="10" fill="#c9884e" stroke="#16233a" stroke-width="2"/><rect x="0" y="176" width="320" height="60" fill="#d9965a" stroke="#16233a" stroke-width="2"/>
    <path d="M0 196h320M0 216h320" stroke="#a86a35" stroke-width="1.5"/>${BOT.map(bottle).join('')}
    <ellipse id="rtTarget" cx="0" cy="0" rx="17" ry="6" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 4" style="display:none"/>
    <path id="rtAim" d="" fill="none" stroke="#16233a" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round" opacity=".55"/>
    <rect id="rtPad" x="0" y="150" width="320" height="86" fill="transparent" style="touch-action:none;cursor:grab"/>
    <g id="rtRing" class="pick" role="button" aria-label="The ring. Drag it up towards a bottle and let go to throw. With the keyboard: left and right arrows to aim, Enter to throw." style="touch-action:none;cursor:grab">
      <circle cx="${RX}" cy="${RY}" r="30" fill="transparent"/>
      <g id="rtRingG" transform="translate(${RX} ${RY}) scale(1.35)"><ellipse id="rtRingE" cx="0" cy="0" rx="17" ry="6" fill="none" stroke="#16233a" stroke-width="7.5"/><ellipse id="rtRingC" cx="0" cy="0" rx="17" ry="6" fill="none" stroke="${ringCol()}" stroke-width="4.5"/></g></g></svg>`}
function ringView(){css();
  K.V().innerHTML=boothShell('cvRing','Ring Toss','var(--teal)','Throw the ring onto a bottle. Every ring lands, and every ring wins a sticker.',ringStage(),'Drag the ring up towards a bottle and let go. Pull further to reach the back row. You can also just tap a bottle.');
  K.wireGuest();wireThrow();stageState('ring','cvRing','Every go gives a sticker, and a repeat becomes 1 Glitter.')}
/* aiming: the pupil pulls the ring up; the direction picks the column and a longer pull reaches the back row.
   The ring always lands on the bottle nearest to where they aimed (the sticker is decided by the server, not the throw). */
let aimI=5;
const neck=b=>[b.x,b.y-58];
function nearest(x,y){let bi=0,bd=1e9;BOT.forEach((b,i)=>{const [nx,ny]=neck(b),d=Math.hypot(nx-x,(ny-y)*1.3);if(d<bd){bd=d;bi=i}});return bi}
function showAim(i){const t=$q('rtTarget'),a=$q('rtAim');if(!t)return;if(i==null){t.style.display='none';a.setAttribute('d','');return}
  const [nx,ny]=neck(BOT[i]);t.style.display='';t.setAttribute('cx',nx);t.setAttribute('cy',ny);
  a.setAttribute('d',`M${RX} ${RY-8}Q${(RX+nx)/2} ${Math.min(RY,ny)-60} ${nx} ${ny-4}`)}
function wireThrow(){const box=$q('cvRing');if(!box)return;const svg=box.querySelector('svg'),ring=$q('rtRing'),pad=$q('rtPad');
  const pt=e=>{const m=svg.getScreenCTM().inverse(),p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(m)};
  let drag=null;
  const rest=()=>{drag=null;showAim(null);$q('rtRingG').setAttribute('transform',`translate(${RX} ${RY}) scale(1.35)`)};
  /* iPhones and iPads ignore touch-action on shapes inside an SVG (WebKit bug 200610): the page scrolled and the throw was cancelled.
     Stopping the touch itself keeps the page still while the ring is held. The bottles above the counter still scroll the page. */
  [ring,pad].forEach(el=>el.addEventListener('touchstart',e=>{if(K.canGo('ring')&&!ST.busy&&e.cancelable)e.preventDefault()},{passive:false}));
  const start=e=>{if(!K.canGo('ring')||ST.busy||drag)return;e.preventDefault();const p=pt(e);drag={x:p.x,y:p.y,i:null,id:e.pointerId};try{e.target.setPointerCapture(e.pointerId)}catch(_){}SND.tap()};
  const move=e=>{if(!drag||e.pointerId!==drag.id)return;const p=pt(e),dx=p.x-drag.x,dy=p.y-drag.y,g=$q('rtRingG');
    /* the ring follows the finger a little, like it is being held */
    const ox=Math.max(-24,Math.min(24,dx*.25)),oy=Math.max(-16,Math.min(10,dy*.25));g.setAttribute('transform',`translate(${RX+ox} ${RY+oy}) scale(1.35)`);
    if(dy>-18){drag.i=null;showAim(null);return}
    drag.i=nearest(RX+dx*2.2,RY+dy*2.2);showAim(drag.i)};
  const end=e=>{if(!drag||e.pointerId!==drag.id)return;move(e);   /* a quick flick may end before any move was reported */
    const p=pt(e),tap=Math.hypot(p.x-drag.x,p.y-drag.y)<8?BOT.findIndex(b=>Math.abs(p.x-b.x)<17&&p.y>b.y-62&&p.y<b.y+4):-1,i=tap<0?drag.i:tap;rest();
    if(i==null){K.canGo('ring')&&hint();return}toss(i)};
  [ring,pad].forEach(el=>{el.addEventListener('pointerdown',start);el.addEventListener('pointermove',move);el.addEventListener('pointerup',end);el.addEventListener('pointercancel',e=>{if(drag&&e.pointerId===drag.id)rest()})});
  svg.querySelectorAll('.bot').forEach(g=>g.addEventListener('click',()=>{if(K.canGo('ring')&&!ST.busy)toss(+g.dataset.i)}));
  ring.addEventListener('focus',()=>{if(K.canGo('ring')&&!ST.busy)showAim(aimI)});ring.addEventListener('blur',()=>showAim(null));
  ring.addEventListener('keydown',e=>{if(!K.canGo('ring')||ST.busy)return;
    const order=[0,4,1,5,2,6,3];let k=order.indexOf(aimI);   /* left to right across both rows */
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();k=Math.max(0,Math.min(6,k+(e.key==='ArrowLeft'?-1:1)));aimI=order[k];showAim(aimI);SND.tap()}
    if(e.key==='Enter'||e.key===' '){e.preventDefault();showAim(null);toss(aimI)}})}
function hint(){const h=$q('cvRing')&&$q('cvRing').parentNode.querySelector('.st-help');if(!h)return;h.innerHTML='<b>Pull the ring upwards</b>, towards the bottle you want, then let go. Or just tap a bottle.'}
function toss(i){const b=BOT[i];
  play('ring',async()=>{$q('cvRing').classList.add('busy');
    const ring=$q('rtRingG'),e1=$q('rtRingE'),e2=$q('rtRingC'),g=$q('cvRing').querySelector(`.bot[data-i="${i}"]`);
    const x0=RX,y0=RY,x1=b.x,y1=b.y-62,cy=Math.min(y0,y1)-70;
    const setRing=(x,y,s,ry,rot)=>{ring.setAttribute('transform',`translate(${x} ${y}) rotate(${rot}) scale(${s})`);e1.setAttribute('ry',ry);e2.setAttribute('ry',ry)};
    SND.whoosh();
    /* a slow, smooth arc; the ring turns gently in the air and gets smaller as it goes further away */
    await anim(1100,p=>{const q=ease(p),x=x0+(x1-x0)*q,y=(1-q)*(1-q)*y0+2*(1-q)*q*cy+q*q*y1;setRing(x,y,1.35-.35*q,6*Math.abs(Math.cos(q*Math.PI*1.5))+1.5,0)});
    SND.clink();
    /* it slides down the neck and settles with a little wobble */
    await anim(700,p=>{const q=out(p);setRing(x1,y1+12*q,1,6,Math.sin(p*Math.PI*3)*7*(1-p))});
    SND.clink(true);g.classList.add('won');await K.wait(450)})}

/* ================= LUCKY DIP: the ball machine =================
   A clear globe full of coloured balls. Press Start and gentle puffs of air mix the balls; press Ball Drop and one ball
   rolls out down the chute into the tray, then opens to show the sticker. The go is only spent when Ball Drop is pressed. */
const BALLC=['#ef5240','#ffb81f','#45d08a','#5aa9f0','#ff7aa8','#5f50ec','#ff8a3d','#0b968b','#c3b8ff','#ffd23f'];
const GX=128,GY=104,GR=80,BR=10;            /* the globe and the size of a ball */
const EXIT=[190,52];                          /* the gate at the top right of the globe */
const CHUTE='M190 52 L236 52 Q248 52 248 64 L248 176 Q248 196 268 200 L292 206';
let balls=[],mixing=false,mixRaf=0,hum=null;
function seedBalls(){const r=mulberry(12345);balls=Array.from({length:24},(_,i)=>({x:GX+(r()-.5)*90,y:GY+10+(r()-.5)*60,vx:0,vy:0,c:BALLC[i%BALLC.length]}));for(let k=0;k<400;k++)step(false)}
/* one small step of make-believe physics: gravity, the globe's wall, balls pushing each other apart, and air puffs while mixing */
function step(mix){const g=mix?.05:.35;
  for(const b of balls){b.vy+=g;if(mix&&Math.random()<.06){b.vx+=(Math.random()-.5)*2.2;b.vy-=1.2+Math.random()*1.6}
    b.vx*=mix?.985:.85;b.vy*=mix?.985:.85;const sp=Math.hypot(b.vx,b.vy),mx=mix?2.4:3;if(sp>mx){b.vx*=mx/sp;b.vy*=mx/sp}b.x+=b.vx;b.y+=b.vy}
  for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){const A=balls[i],B=balls[j],dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy)||.01;if(d<BR*2){const o=(BR*2-d)/2,ux=dx/d,uy=dy/d;A.x-=ux*o;A.y-=uy*o;B.x+=ux*o;B.y+=uy*o}}
  for(const b of balls){const dx=b.x-GX,dy=b.y-GY,d=Math.hypot(dx,dy),lim=GR-BR-3;if(d>lim){const ux=dx/d,uy=dy/d;b.x=GX+ux*lim;b.y=GY+uy*lim;const dot=b.vx*ux+b.vy*uy;if(dot>0){b.vx-=1.6*dot*ux;b.vy-=1.6*dot*uy}}}}
const ballSVG=(b,i)=>`<g class="ball" data-i="${i}" transform="translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})"><circle r="${BR}" fill="${b.c}" stroke="#16233a" stroke-width="1.8"/><ellipse cx="-3.5" cy="-4" rx="3" ry="2" fill="#fff" opacity=".7"/></g>`;
function drawBalls(){const g=$q('ldBalls');if(!g)return;g.querySelectorAll('.ball').forEach((el,i)=>{const b=balls[i];if(b)el.setAttribute('transform',`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})`)})}
function dipStage(){if(!balls.length)seedBalls();
  return `<svg viewBox="0 0 320 250" role="img" aria-label="The Lucky Dip ball machine: a clear globe full of coloured balls"><rect width="320" height="250" fill="#ffe1ec"/>
    <rect x="0" y="228" width="320" height="22" fill="#d9965a" stroke="#16233a" stroke-width="2"/>
    <path d="M30 236l14-58h196l14 58z" fill="#2b3550" stroke="#16233a" stroke-width="3" stroke-linejoin="round"/><path d="M44 178h196" stroke="#45506e" stroke-width="3"/>
    <path d="M98 180l8-14h44l8 14z" fill="#3a4564" stroke="#16233a" stroke-width="2.5"/>
    <text x="142" y="214" text-anchor="middle" style="font:700 15px Fredoka,ui-rounded,sans-serif;letter-spacing:2px" fill="#ffd23f">LUCKY DIP</text>
    <circle cx="${GX}" cy="${GY}" r="${GR}" fill="#e9f7ff" opacity=".55"/>
    <g id="ldBalls">${balls.map(ballSVG).join('')}</g>
    <circle cx="${GX}" cy="${GY}" r="${GR}" fill="none" stroke="#16233a" stroke-width="3"/><path d="M${GX-56} ${GY-40}a68 68 0 0 1 44-30" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="${CHUTE}" fill="none" stroke="#bfe6f5" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><path d="${CHUTE}" fill="none" stroke="#16233a" stroke-width="1.5" opacity=".4" stroke-dasharray="3 5"/>
    <rect x="182" y="40" width="20" height="24" rx="4" fill="#cfe9f6" stroke="#16233a" stroke-width="2" opacity=".9"/>
    <path d="M258 190h44v22a6 6 0 01-6 6h-38z" fill="#cfe9f6" stroke="#16233a" stroke-width="2.5" opacity=".9"/>
    <path id="ldPath" d="${CHUTE}" fill="none" stroke="none"/>
    <g id="ldOut" style="display:none"><g id="ldTop"><path d="M-11 0a11 11 0 0 1 22 0z" fill="#ffd23f" stroke="#16233a" stroke-width="1.8"/></g><path d="M-11 0a11 11 0 0 0 22 0z" fill="#fff4e8" stroke="#16233a" stroke-width="1.8"/></g>
    <g id="ldSpark" class="spark">${[[-20,-18],[18,-22],[0,-30],[-26,2],[26,-2]].map(([x,y])=>`<path transform="translate(${282+x} ${200+y})" d="M0 -6c1 3 3 5 6 6-3 1-5 3-6 6-1-3-3-5-6-6 3-1 5-3 6-6z" fill="#ffd23f" stroke="#16233a" stroke-width="1"/>`).join('')}</g></svg>
    <div class="ld-panel"><button class="ld-btn start" id="ldStart"><i></i>Start</button><button class="ld-btn drop" id="ldDrop"><i></i>Ball Drop</button></div>`}
function dipView(){css();mixStop();
  K.V().innerHTML=boothShell('cvDip','Lucky Dip','#d94f86','Press Start to mix the balls, then press Ball Drop. Every ball has a sticker inside.',dipStage(),'Press <b>Start</b> to mix the balls.');
  K.wireGuest();$q('ldStart').onclick=mixStart;$q('ldDrop').onclick=dropBall;dipUI()}
function dipUI(){stageState('dip','cvDip','Every go gives a sticker, and a repeat becomes 1 Glitter.');const can=K.canGo('dip')&&!ST.busy,a=$q('ldStart'),b=$q('ldDrop');if(!a)return;
  a.disabled=!can||mixing;b.disabled=!can||!mixing;
  const h=$q('cvDip').parentNode.querySelector('.st-help');if(h&&can)h.innerHTML=mixing?'The balls are mixing. Press <b>Ball Drop</b> when you are ready.':'Press <b>Start</b> to mix the balls.'}
function mixStart(){if(mixing||!K.canGo('dip')||ST.busy)return;mixing=true;SND.tap();humOn();dipUI();
  if(K.RM){balls.forEach(b=>{b.x=GX+(Math.random()-.5)*80;b.y=GY+(Math.random()-.5)*80});for(let k=0;k<60;k++)step(false);drawBalls();return}
  const loop=()=>{if(K.page()!=='dip'){mixStop();return}step(mixing);drawBalls();mixRaf=requestAnimationFrame(loop)};cancelAnimationFrame(mixRaf);mixRaf=requestAnimationFrame(loop)}
function mixStop(){mixing=false;cancelAnimationFrame(mixRaf);humOff()}
/* a soft, low hum of air while the balls mix */
function humOn(){const c=K.sc();if(!c||hum)return;const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='triangle';o.frequency.value=92;f.type='lowpass';f.frequency.value=400;
  g.gain.setValueAtTime(.0001,c.currentTime);g.gain.linearRampToValueAtTime(.035,c.currentTime+.6);o.connect(f).connect(g).connect(sfxBus(c));o.start();hum=[o,g,c]}
function humOff(){if(!hum)return;const [o,g,c]=hum;hum=null;try{g.gain.cancelScheduledValues(c.currentTime);g.gain.setTargetAtTime(.0001,c.currentTime,.2);o.stop(c.currentTime+1)}catch(e){}}
addEventListener('hashchange',()=>{if(K.page()!=='dip')mixStop()});
function dropBall(){if(!mixing||!K.canGo('dip')||ST.busy)return;
  play('dip',async()=>{SND.tap();$q('cvDip').classList.add('busy');{const h=$q('cvDip').parentNode.querySelector('.st-help');if(h)h.textContent='Here comes your ball!'}$q('ldStart').disabled=true;$q('ldDrop').disabled=true;
    /* the ball nearest the gate is pushed up into it */
    let bi=0,bd=1e9;balls.forEach((b,i)=>{const d=Math.hypot(b.x-EXIT[0],b.y-EXIT[1]);if(d<bd){bd=d;bi=i}});
    const el=$q('ldBalls').querySelector(`.ball[data-i="${bi}"]`),B=balls[bi],x0=B.x,y0=B.y,out=$q('ldOut'),top=$q('ldTop'),sp=$q('ldSpark');
    out.querySelector('#ldTop path').setAttribute('fill',B.c);
    await anim(700,q=>{const e=ease(q);el.setAttribute('transform',`translate(${x0+(EXIT[0]-x0)*e} ${y0+(EXIT[1]-y0)*e})`)});
    el.style.display='none';mixing=false;humOff();
    /* it rolls down the chute into the tray */
    const path=$q('ldPath'),L=path.getTotalLength();out.style.display='';SND.clack();
    await anim(1500,q=>{const pt=path.getPointAtLength(L*(q*q*(3-2*q)));out.setAttribute('transform',`translate(${pt.x} ${pt.y-6}) rotate(${q*540})`)});
    SND.clack(true);cancelAnimationFrame(mixRaf);
    /* the ball opens */
    await anim(400,q=>out.setAttribute('transform',`translate(284 ${200-6}) rotate(${540*(1-q)})`));
    SND.chime();
    await anim(650,q=>{const e=out_(q);top.setAttribute('transform',`translate(${8*e} ${-10*e}) rotate(${-40*e})`);sp.style.opacity=String(Math.sin(q*Math.PI)*.9+(q>.5?.1:0))});
    balls.splice(bi,1);balls.push({x:GX,y:GY-30,vx:0,vy:0,c:B.c});for(let k=0;k<200;k++)step(false);
    await K.wait(350)})}
const out_=p=>1-Math.pow(1-p,3);

/* ---------- plug the two booths into the carnival ---------- */
const STALLS=K.STALLS;
const back={el:'.cv .back',t:'Now head back',p:'Tap "← Carnival map" here to go back to the map. I still have more to show you!',wait:'back'};
/* Qubi's tour: a pupil who taps one of these booths during the tour gets the free practice go, then heads back to the map */
K.DETOUR.ring=()=>[K.canGo('ring')?{el:'#cvRing',t:'Throw a ring!',p:"This practice go is on me: it costs no tokens and doesn't use up one of your 3 goes. Drag the ring up towards a bottle and let go!",wait:'reveal',dock:'top'}
    :{el:'#cvRing',t:'This is the Ring Toss',p:K.ready()?"You don't have a go right now, but this is where you throw a ring onto a bottle.":'Once you sign in, this is where you throw a ring onto a bottle.',dock:'top'},back];
K.DETOUR.dip=()=>[K.canGo('dip')?{el:'#cvDip',t:'Mix and drop!',p:"This practice go is on me: it costs no tokens and doesn't use up one of your 3 goes. Press Start to mix the balls, then Ball Drop!",wait:'reveal',dock:'top'}
    :{el:'#cvDip',t:'This is the Lucky Dip',p:K.ready()?"You don't have a go right now, but this is where you mix the balls and drop one out.":'Once you sign in, this is where you mix the balls and drop one out.',dock:'top'},back];
/* a pupil's first visit to a new stall (their practice go there is still unused): Qubi welcomes them with that free go */
const done={el:'.cv .back',t:'Have fun!',p:'From now on, each go here costs 5 tokens like the other booths. Tap "← Carnival map" whenever you want to go back.'};
STALLS.ring={view:ringView,solo:()=>[{el:'#cvRing',t:'New stall: Ring Toss!',p:"Welcome! Your first go here is on me: no tokens, and it doesn't use one of your 3 goes. Drag the ring up towards a bottle and let go!",wait:'reveal',dock:'top'},done]};
STALLS.dip={view:dipView,solo:()=>[{el:'#cvDip',t:'New stall: Lucky Dip!',p:"Welcome! Your first go here is on me: no tokens, and it doesn't use one of your 3 goes. Press Start to mix the balls, then Ball Drop!",wait:'reveal',dock:'top'},done]};
})();
