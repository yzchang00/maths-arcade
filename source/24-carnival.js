/* ================= STICKER CARNIVAL =================
   Finish a game (signed in with Google) to earn tokens. Spend 5 tokens for a go at any of the four booths (Duck Pond, Claw Catcher, Ring Toss, Lucky Dip):
   every go gives a sticker for the sticker book. The Champions board ranks pupils by how many different stickers they own.
   Pages: #carnival (the map), #carnival/pond, #carnival/claw, #carnival/ring, #carnival/dip, #carnival/book, #carnival/board, #carnival/preview (staff only).
   Saving goes through window.ARCB.carn (backend.js); firestore.rules re-checks every token, go and sticker.
   Ring Toss and Lucky Dip live in 25-carnival-stalls.js and plug in through window.CARNK (exported at the end of this file).
   The sticker lists below must stay in the same order as scC/scR/scS/scL in firestore.rules: the server's clock picks by position. */
(()=>{
const CV_CSS=`
.cv{display:grid;gap:14px;max-width:640px;margin:0 auto;width:100%}
.cv h2{font:700 1.6rem var(--display);margin:0}.cv h3{font:700 1.1rem var(--display);margin:0}.cv p{margin:0}
.cv .muted{color:var(--muted)}.cv .small{font-size:.88rem}
.cv-card{background:var(--surface);border:2px solid var(--line);border-radius:18px;padding:14px;display:grid;gap:10px}
.cv a.btn,.cv-sheet a.btn,.cv-earn a.btn{text-decoration:none;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap}
.btn.cv-t{background:var(--teal);border-color:var(--teal);color:#fff}.btn.cv-v{background:var(--violet);border-color:var(--violet);color:#fff}.btn.cv-r{background:var(--tomato);border-color:var(--tomato);color:#fff}
.cv-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.cv-wallet{display:flex;gap:6px}
.cv-pill{display:inline-flex;align-items:center;gap:5px;background:var(--surface);border:2px solid var(--line);border-radius:99px;padding:3px 10px 3px 4px;font:700 1rem var(--display);font-variant-numeric:tabular-nums;color:var(--ink)}
.cv-pill svg{width:24px;height:24px}
.cv-pill.bump{animation:cvbump .5s}@keyframes cvbump{40%{transform:scale(1.18)}}
.cv-goes{font-weight:800;font-size:.92rem}
.cv-event{border-radius:18px;padding:12px 14px;background:linear-gradient(120deg,#ef5240,#ffb81f);color:#16233a;display:flex;gap:12px;align-items:center}
.cv-event b{font:700 1.1rem var(--display);display:block}.cv-event svg{flex:none;width:52px;height:52px}
.cv-note{font-size:.9rem;color:var(--muted);background:var(--soft);border-radius:12px;padding:8px 10px}.cv-note b{color:var(--ink)}
.cv-note.out{background:color-mix(in srgb,var(--sun) 18%,var(--surface));border:2px solid var(--sun);color:var(--ink);display:grid;gap:10px;padding:12px}
.cv-outbox{display:grid;grid-template-columns:56px 1fr;gap:10px;align-items:center}.cv-outbox svg{width:56px;height:56px}
.cv-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.cv-notice{background:color-mix(in srgb,var(--teal) 15%,var(--surface));border:2px solid var(--teal);border-radius:14px;padding:10px 12px;display:grid;grid-template-columns:48px 1fr;gap:10px;align-items:center}.cv-notice svg{width:48px;height:48px}
.cv-guest{background:var(--sun);color:#16233a;border-radius:14px;padding:10px 12px;font-weight:800;display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.cv-mapwrap{position:relative;width:min(calc(100vw - 32px),640px);justify-self:center}
.cv-map svg{display:block;width:100%;height:auto;border-radius:24px;border:3px solid #16233a;box-shadow:0 6px 0 var(--teal)}
.cv-bubble{margin:0 auto 12px;width:fit-content;background:#fff;color:#16233a;border:2.5px solid #16233a;border-radius:14px;padding:6px 10px;font:600 .88rem var(--display);max-width:90%;box-shadow:3px 3px 0 #16233a;text-align:center}
.cv-map .hot{cursor:pointer;transition:transform .15s,filter .15s;transform-box:fill-box;transform-origin:50% 100%}
.cv-map .hot:hover,.cv-map .hot:focus-visible{transform:scale(1.06);filter:brightness(1.07) drop-shadow(0 0 6px #fff);outline:none}
.cv-map .wheel{transform-box:view-box;transform-origin:200px 128px;animation:cvspin 30s linear infinite}
.cv-map .wheel .cab{transform-box:fill-box;transform-origin:50% 0;animation:cvspin 30s linear infinite reverse}
.cv-map .mduck{animation:cvbob 1.8s ease-in-out infinite}
.cv-map .clue{display:none}.cv-map.started .clue{display:inline}
.cv-map .clue circle{animation:cvtwinkle 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.cv-map .flag{animation:cvwave 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:0 50%}
@keyframes cvtwinkle{50%{opacity:.25;transform:scale(.6)}}@keyframes cvwave{50%{transform:skewY(8deg) scaleX(.9)}}
@keyframes cvspin{to{transform:rotate(360deg)}}@keyframes cvbob{50%{transform:translateY(-5px) rotate(-3deg)}}@keyframes cvpop{from{transform:scale(.6);opacity:0}}@keyframes cvhop{50%{transform:translateY(-10px)}}
.cv-awn{height:16px;margin:-14px -14px 4px;border-radius:16px 16px 0 0;background:repeating-linear-gradient(90deg,var(--a,var(--tomato)) 0 18px,#fff 18px 36px)}
.cv-split{display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap}
.cv-pond{position:relative;height:200px;border-radius:20px;background:radial-gradient(ellipse at 50% 40%,#9fdcd5,#7cc9c1);overflow:hidden;border:3px solid var(--teal)}
.cv-pond::before,.cv-pond::after{content:"";position:absolute;left:-10%;right:-10%;height:2px;border-radius:2px;background:rgba(255,255,255,.35)}.cv-pond::before{top:38%}.cv-pond::after{top:72%}
.cv-pond.closed{filter:grayscale(.6) brightness(.85)}.cv-pond.closed .cv-duck{animation-play-state:paused}.cv-pond.closed .cv-duck svg{animation:none}
.cv-duck{position:absolute;width:74px;height:66px;border:0;background:none;padding:0;cursor:pointer;animation:cvswim linear infinite}
.cv-duck svg{width:100%;height:100%;animation:cvbob 1.6s ease-in-out infinite}.cv-duck:disabled{cursor:not-allowed}
.cv-duck.picked{animation-play-state:paused}.cv-duck.picked svg{animation:cvflip .6s forwards}
@keyframes cvswim{from{left:-80px}to{left:100%}}@keyframes cvflip{to{transform:rotateY(180deg) scale(1.2)}}
.cv-odds{display:flex;flex-wrap:wrap;gap:6px}
.cv-odd{display:flex;align-items:center;gap:5px;font-size:.82rem;font-weight:700;background:var(--soft);border-radius:99px;padding:2px 9px 2px 4px}.cv-dot{width:12px;height:12px;border-radius:50%}
.cv-cab{background:var(--violet);border-radius:22px;padding:10px;display:grid;gap:10px;border:3px solid #16233a}
.cv-marq{font:700 1.1rem var(--display);letter-spacing:.12em;text-align:center;color:#16233a;background:#ffb81f;border-radius:12px;padding:4px;border:2px solid #16233a}
.cv-glass{position:relative;height:300px;border-radius:14px;overflow:hidden;background:linear-gradient(160deg,#dff6ff,#bfe6f5 50%,#a9d9ee);border:3px solid #16233a}
.cv-glass::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.45) 38%,transparent 46%);pointer-events:none}
.cv-rail{position:absolute;left:0;right:0;top:0;height:12px;background:#7a8aa0;border-bottom:3px solid #16233a}
.cv-claw{position:absolute;top:8px;left:50%;width:56px;margin-left:-28px;transition:left .1s linear;z-index:3}.cv-claw.slow{transition:left .9s ease-in-out}
.cv-cable{width:4px;height:24px;margin:0 auto;background:#16233a;transition:height 1s ease-in-out}
.cv-head{position:relative;width:56px;height:46px;margin-top:-2px}.cv-head svg{width:56px;height:46px;overflow:visible}
.cv-claw .prong{transition:transform .3s;transform-box:fill-box}.cv-claw .prong.l{transform-origin:100% 0}.cv-claw .prong.r{transform-origin:0 0}
.cv-claw.open .prong.l{transform:rotate(28deg)}.cv-claw.open .prong.r{transform:rotate(-28deg)}
.cv-chute{position:absolute;left:0;bottom:0;width:64px;height:70px;background:#16233a;border-top-right-radius:10px;display:grid;place-items:end center;padding-bottom:6px;z-index:2}
.cv-chute span{font:700 .65rem var(--display);color:#ffb81f;letter-spacing:.1em}
.cv-capsule{position:absolute;width:42px;height:42px;border-radius:50%;border:2.5px solid #16233a;background:linear-gradient(180deg,var(--cc) 0 50%,#fff 50%);box-shadow:inset -4px -4px 0 rgba(0,0,0,.12)}
.cv-capsule::after{content:"";position:absolute;left:7px;top:6px;width:9px;height:6px;border-radius:50%;background:rgba(255,255,255,.7)}
.cv-capsule.held{left:7px;top:30px;transition:none}.cv-capsule.fall{transition:top .5s ease-in}
.cv-ctrls{display:grid;grid-template-columns:1fr 1.3fr 1fr;gap:10px}
.cv-cbtn{border:3px solid #16233a;border-radius:16px;padding:12px 4px;font:700 1.3rem var(--display);background:#ffb81f;color:#16233a;box-shadow:0 4px 0 #16233a;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer}
.cv-cbtn:active{transform:translateY(3px);box-shadow:0 1px 0 #16233a}.cv-cbtn.drop{background:#ef5240;color:#fff;font-size:1.15rem}.cv-cbtn:disabled{opacity:.5;cursor:not-allowed}
.cv-meter{height:10px;border-radius:99px;background:var(--soft);overflow:hidden}.cv-meter i{display:block;height:100%;background:var(--violet);border-radius:99px}
.cv-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}@media (max-width:380px){.cv-grid{grid-template-columns:repeat(3,1fr)}}
.cv-slot{border:0;background:none;padding:2px;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;cursor:pointer;color:var(--ink);position:relative}
.cv-slot svg{width:100%;max-width:78px;height:auto;filter:drop-shadow(0 2px 1px rgba(0,0,0,.18))}
.cv-slot span{font-size:.72rem;font-weight:800;text-align:center;line-height:1.15;max-width:100%;overflow-wrap:anywhere}
.cv-slot.miss svg{filter:grayscale(1) brightness(1.6) opacity(.28)}.cv-slot.miss span{color:var(--muted)}
.cv-chip{font:600 .72rem var(--display);letter-spacing:.05em;text-transform:uppercase;border-radius:6px;padding:1px 7px;color:#fff;white-space:nowrap}
.cv-r-c{background:#0b968b}.cv-r-r{background:#5f50ec}.cv-r-s{background:#ffb81f;color:#16233a}.cv-r-l{background:#ef5240}.cv-r-x{background:var(--ink);color:var(--bg)}.cv-r-i{background:linear-gradient(100deg,#ffe07a,#e0a01e 45%,#fff0a8 60%,#e0a01e);color:#16233a}
.cv-sheet .big.full{width:min(270px,70vw);height:min(270px,70vw)}.cv-sheet .big.full .cv-burst{inset:-14px;width:calc(100% + 28px)!important;height:calc(100% + 28px)!important}.cv-foil{opacity:0}.cv-sheet .cv-foil{opacity:.3;animation:cvfoil 3.2s ease-in-out .5s infinite}@keyframes cvfoil{0%,35%{transform:translateX(0)}100%{transform:translateX(360px)}}
.cv-sheet>div:has(.big.rare){overflow-x:hidden}.cv-sheet .big.rare{height:min(330px,46vh);margin:14px 0 6px}.cv-3d{position:relative;display:block;height:100%;aspect-ratio:200/280;margin:0 auto;padding:0;border:0;background:none;cursor:grab;perspective:900px;touch-action:pan-y;user-select:none;-webkit-user-select:none;overflow:visible!important;border-radius:14px}.cv-3d:active{cursor:grabbing}.cv-3d:focus-visible{outline:3px solid var(--violet);outline-offset:8px;border-radius:14px}
.cv-3s{position:absolute;inset:0;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;will-change:transform}.cv-3s>div{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}.cv-3s .b{transform:rotateY(180deg)}.cv-sheet .cv-3s svg{display:block;width:100%;height:100%}
.cv-3g{position:absolute;inset:-22%;border-radius:50%;background:radial-gradient(closest-side,#ffd257cc,#8f7bff66 55%,#8f7bff00);opacity:.35;transition:opacity .4s}.cv-3d.cv-bk .cv-3g{opacity:1}.cv-halo{transform-origin:100px 140px;animation:cvhalo 2.4s ease-in-out infinite alternate}@keyframes cvhalo{from{opacity:.6;transform:scale(.88)}to{opacity:1;transform:scale(1.08)}}@media (prefers-reduced-motion:reduce){.cv-halo{animation:none}}
.cv-new{position:absolute;top:0;right:0;font-size:.6rem}
.cv-mrow{display:grid;grid-template-columns:44px 1fr auto;gap:10px;align-items:center;border-top:1px solid var(--line);padding-top:8px}.cv-mrow svg{width:44px;height:44px}
.cv-tabs{display:flex;gap:6px;flex-wrap:wrap}.cv-tabs button{flex:1;min-width:80px;border:2px solid var(--line);background:var(--surface);color:var(--ink);border-radius:12px;padding:7px 6px;font:600 .95rem var(--display);cursor:pointer}
.cv-tabs button[aria-pressed="true"]{border-color:var(--teal);background:var(--teal);color:#fff}
.cv-brow{display:grid;grid-template-columns:30px 36px 1fr auto;gap:8px;align-items:center;padding:8px 6px;border-bottom:1px solid var(--line)}.cv-brow:last-child{border-bottom:0}
.cv-brow.me{background:color-mix(in srgb,var(--sun) 22%,transparent);border-radius:12px}
.cv-rank{font:700 1.1rem var(--display);text-align:center;font-variant-numeric:tabular-nums}
.cv-rank.m{border-radius:50%;width:28px;height:28px;display:grid;place-items:center;color:#16233a}
.cv-ava{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;font:700 1rem var(--display);color:#fff}
.cv-who{min-width:0}.cv-who b{font:600 1rem var(--display);display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cv-mini{display:flex;gap:2px;margin-top:2px}.cv-mini svg{width:22px;height:22px}
.cv-count{font:700 1.3rem var(--display);text-align:right;font-variant-numeric:tabular-nums;line-height:1}.cv-count small{display:block;font:600 .7rem var(--body);color:var(--muted)}
.cv-sheet{position:fixed;inset:0;background:rgba(10,20,25,.55);display:grid;place-items:center;z-index:70;padding:16px}
.cv-sheet>div{background:var(--surface);color:var(--ink);border-radius:24px;padding:20px;max-width:360px;width:100%;max-height:calc(100vh - 32px);overflow:auto;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;animation:cvpop .35s cubic-bezier(.3,1.6,.6,1)}
.cv-sheet .big{width:160px;height:160px;position:relative}.cv-sheet .big svg{width:100%;height:100%;filter:drop-shadow(0 4px 2px rgba(0,0,0,.2))}
.cv-sheet h3{font:700 1.4rem var(--display);margin:0}
.cv-burst{position:absolute;inset:-20px;width:200px!important;height:200px!important;opacity:.35;animation:cvspin 6s linear infinite}
.cv-holo{animation:cvholo 3s linear infinite}@keyframes cvholo{to{filter:hue-rotate(360deg)}}
.cv-sheet .mys{max-width:380px;text-align:left;align-items:stretch}.cv-sheet .mys h3{text-align:center}
.cv-sheet input{font:700 1.4rem var(--display);border:3px solid var(--line);border-radius:14px;padding:8px 12px;width:100%;background:var(--bg);color:var(--ink);text-align:center}
.cv-sheet input:focus{outline:none;border-color:var(--violet)}
.cv-clues{display:flex;gap:8px;justify-content:center}
.cv-clues span{width:64px;height:40px;border-radius:10px;border:2.5px dashed var(--line);display:grid;place-items:center;font:700 1.1rem var(--display);color:var(--muted)}
.cv-clues span.ok{border:2.5px solid var(--good);color:var(--good);background:color-mix(in srgb,var(--good) 12%,transparent)}
.cv-chest{display:block;width:140px;height:120px;margin:0 auto}
.cv-chest .lid{transition:transform .6s cubic-bezier(.3,1.6,.6,1);transform-box:fill-box;transform-origin:0 100%}.cv-chest.opened .lid{transform:rotate(-35deg) translateY(-6px)}
.cv-toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:9px 16px;border-radius:12px;font-weight:800;z-index:80;max-width:calc(100% - 32px);text-align:center}
.cv-tdim{position:fixed;inset:0;z-index:62;background:rgba(10,20,25,.62)}.cv-tdim.has-spot{background:transparent}
.cv-spot{position:fixed;z-index:63;border-radius:18px;border:3px solid #ffb81f;box-shadow:0 0 0 200vmax rgba(10,20,25,.62);pointer-events:none;transition:all .35s ease;animation:cvglow 1.4s ease-in-out infinite}
@keyframes cvglow{50%{border-color:#fff;outline:6px solid rgba(255,184,31,.4)}}
.cv-tour{position:fixed;left:50%;z-index:64;width:min(calc(100vw - 32px),360px);transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:6px;transition:top .35s ease;pointer-events:none}
.cv-tour>*{pointer-events:auto}.cv-tour .tq svg{width:110px;height:110px;animation:cvhop .9s ease-in-out infinite}
.cv-tour .tb{background:var(--surface);color:var(--ink);border:3px solid var(--ink);border-radius:20px;padding:14px 16px;box-shadow:4px 4px 0 var(--ink);display:flex;flex-direction:column;gap:10px;width:100%}
.cv-tour .tb h3{font:700 1.2rem var(--display);margin:0}.cv-tour .tb p{margin:0;font-size:.98rem}
.cv-tour.mini{flex-direction:row;align-items:center;gap:4px;width:min(calc(100vw - 16px),520px)}.cv-tour.mini .tq svg{width:58px;height:58px}
.cv-tour.mini .tb{padding:9px 12px;gap:6px;box-shadow:3px 3px 0 var(--ink)}.cv-tour.mini .tb h3{font-size:1rem}.cv-tour.mini .tb p{font-size:.86rem;line-height:1.35}.cv-tour.mini .tdots{display:none}
.cv-tour .tdots{display:flex;gap:5px;justify-content:center}.cv-tour .tdots i{width:8px;height:8px;border-radius:50%;background:var(--line)}.cv-tour .tdots i.on{background:var(--violet);width:20px;border-radius:4px}
.cv-tour .tnav{display:flex;gap:8px;justify-content:space-between;align-items:center}
.cv-tour .skip{border:0;background:none;color:var(--muted);font:800 .9rem var(--body);text-decoration:underline;cursor:pointer}
.cv-mcard{border:2px solid var(--line);border-radius:16px;padding:12px;display:grid;gap:8px}.cv-mtop{display:grid;grid-template-columns:90px 1fr;gap:12px;align-items:center}.cv-mtop svg{width:90px;height:90px}
.cv-mclues{margin:0;padding-left:20px;display:grid;gap:6px;font-size:.92rem}.cv-mclues b{color:var(--good)}
.cv-earn{display:flex;align-items:center;gap:10px;background:var(--soft);border-radius:14px;padding:10px 12px;margin-top:8px;text-align:left;animation:cvpop .4s cubic-bezier(.3,1.6,.6,1)}
.cv-earn>svg{width:34px;height:34px;flex:none}.cv-earn b{font:700 1.2rem var(--display);color:var(--teal);display:block}.cv-earn.zero b{color:var(--muted)}
.cv-earn .btn{margin-left:auto}
.cv-fly{position:fixed;width:26px;height:26px;z-index:90;pointer-events:none}
.st-opt.carn{--c:var(--tomato);overflow:visible}
.st-opt.carn::before{content:"";position:absolute;left:0;right:0;top:0;height:16px;border-radius:22px 22px 0 0;background:repeating-linear-gradient(90deg,var(--tomato) 0 20px,#fff 20px 40px)}
.st-opt.carn .cv-newtag{position:absolute;top:22px;right:14px;font:700 .7rem var(--display);letter-spacing:.06em;text-transform:uppercase;background:var(--violet);color:#fff;border-radius:6px;padding:2px 8px;transform:rotate(6deg)}
@media (prefers-reduced-motion:reduce){.cv *,.cv-sheet *,.cv-tour *{animation-duration:.01ms!important;animation-iteration-count:1!important}.cv-duck{animation:none!important}}
`;
const css=()=>{if(document.getElementById('cvCss'))return;const s=document.createElement('style');s.id='cvCss';s.textContent=CV_CSS;document.head.appendChild(s)};

/* ---------- icons and sticker art ---------- */
const TOKEN=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#ffb81f" stroke="#16233a" stroke-width="1.6"/><circle cx="12" cy="12" r="7" fill="none" stroke="#16233a" stroke-width="1" stroke-dasharray="2 2" opacity=".5"/><path d="M12 6.8l1.6 3.3 3.6.5-2.6 2.5.6 3.6L12 15l-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#ef5240" stroke="#16233a" stroke-width=".8"/></svg>`;
const GLITTER=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8z" fill="#5f50ec" stroke="#16233a" stroke-width="1.2"/><path d="M19 15c.4 2 1.2 2.8 3 3.2-1.8.4-2.6 1.2-3 3-.4-1.8-1.2-2.6-3-3 1.8-.4 2.6-1.2 3-3.2z" fill="#ffb81f"/></svg>`;
const C={teal:'#0b968b',tomato:'#ef5240',sun:'#ffb81f',violet:'#5f50ec',mint:'#45d08a',sky:'#4aa8f0',pink:'#ff7aa8',orange:'#ff8a3d',ink:'#16233a',gold:'#f2b705',red:'#e23d3d'};
let gid=0;
function poly(n,r,cx=50,cy=50,rot=-90){const p=[];for(let i=0;i<n;i++){const a=(rot+i*360/n)*Math.PI/180;p.push((cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1))}return p.join(' ')}
function starPts(n,r1,r2){const p=[];for(let i=0;i<n*2;i++){const r=i%2?r2:r1,a=(-90+i*180/n)*Math.PI/180;p.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1))}return p.join(' ')}
function shapeEl(shape,fill){const s=`fill="${fill}" stroke="#fff" stroke-width="7" stroke-linejoin="round"`;
  switch(shape){case'tri':return`<polygon points="50,8 94,86 6,86" ${s}/>`;case'square':return`<rect x="10" y="10" width="80" height="80" rx="14" ${s}/>`;
    case'pent':return`<polygon points="${poly(5,44,50,53)}" ${s}/>`;case'hex':return`<polygon points="${poly(6,44,50,50,0)}" ${s}/>`;
    case'oct':return`<polygon points="${poly(8,44,50,50,-67.5)}" ${s}/>`;case'star':return`<polygon points="${starPts(5,47,22)}" ${s}/>`;
    case'rhomb':return`<polygon points="50,4 90,50 50,96 10,50" ${s}/>`;case'burst':return`<polygon points="${starPts(12,47,38)}" ${s}/>`;
    case'shield':return`<path d="M50 6l38 12v26c0 24-16 40-38 50C28 84 12 68 12 44V18z" ${s}/>`;default:return`<circle cx="50" cy="50" r="43" ${s}/>`}}
const face=(y=56,sc=1)=>`<g transform="translate(50 ${y}) scale(${sc})"><ellipse cx="-11" cy="-4" rx="4" ry="5.5" fill="#16233a"/><ellipse cx="11" cy="-4" rx="4" ry="5.5" fill="#16233a"/><circle cx="-9.5" cy="-6" r="1.5" fill="#fff"/><circle cx="12.5" cy="-6" r="1.5" fill="#fff"/><path d="M-7 5q7 7 14 0" stroke="#16233a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-19" cy="4" r="3.5" fill="#ff8fa3" opacity=".7"/><circle cx="19" cy="4" r="3.5" fill="#ff8fa3" opacity=".7"/></g>`;
/* a small Qubi drawn to fit a 100x100 box */
function qb(body,o={}){const hat=o.hat?`<path d="M38 30L50 2l12 28z" fill="${o.hat}" stroke="#16233a" stroke-width="2"/><circle cx="50" cy="2" r="4" fill="#ffb81f" stroke="#16233a" stroke-width="1.5"/>`:`<line x1="50" y1="30" x2="50" y2="17" stroke="#16233a" stroke-width="2.5"/><circle cx="50" cy="13" r="5.5" fill="${o.bulb||'#ffb81f'}" stroke="#16233a" stroke-width="2"/>`;
  return `<g>${hat}<rect x="22" y="30" width="56" height="52" rx="16" fill="${body}" stroke="#16233a" stroke-width="3"/><rect x="29" y="37" width="42" height="32" rx="10" fill="#fff4e8" stroke="#16233a" stroke-width="2"/><ellipse cx="42" cy="50" rx="3.6" ry="5" fill="#16233a"/><ellipse cx="58" cy="50" rx="3.6" ry="5" fill="#16233a"/><path d="M44 59q6 6 12 0" stroke="#16233a" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="34" y="82" width="9" height="10" rx="4" fill="#16233a"/><rect x="57" y="82" width="9" height="10" rx="4" fill="#16233a"/></g>`}
const QB=(o={hat:'#5f50ec'},body='#ff8a3d')=>`<svg viewBox="0 0 100 100" aria-hidden="true">${qb(body,o)}</svg>`;
function glyph(t,size=46,col='#fff',y=0){return`<text x="50" y="${52+y}" text-anchor="middle" dominant-baseline="middle" style="font:700 ${size}px Fredoka,ui-rounded,system-ui,sans-serif" fill="${col}" stroke="#16233a" stroke-width="${col==='#fff'?2.5:0}" paint-order="stroke">${t}</text>`}
/* Agent Qubi: a full-art card (200 x 280) after the "Rise and Fall" film. i = a unique id for its gradients */
function agentArt(i){const g=(k,a)=>`<linearGradient id="${i}${k}" ${a[0]}>${a.slice(1).map(([o,c,p])=>`<stop offset="${o}" stop-color="${c}"${p!==undefined?` stop-opacity="${p}"`:''}/>`).join('')}</linearGradient>`,u=k=>`url(#${i}${k})`;
  return `<defs>${g('s',['x1="0" y1="0" x2="0" y2="1"',[0,'#12060a'],[.5,'#5a1512'],[1,'#c4501a']])}${g('f',['x1="0" y1="1" x2=".3" y2="0"',[0,'#ffcf5e'],[.45,'#f07a1e'],[1,'#8e1f14']])}${g('g',['x1="0" y1="0" x2="1" y2="1"',[0,'#fff0a8'],[.3,'#e0a01e'],[.55,'#fff3bd'],[.8,'#c98412'],[1,'#ffe07a']])}
    ${g('h',['x1="0" y1="0" x2="1" y2="0"',[0,'#05060d',.97],[.47,'#05060d',.93],[.56,'#05060d',.25],[.75,'#05060d',0]])}${g('j',['x1="0" y1="0" x2="1" y2="0"',[0,'#070a16'],[.5,'#10162e'],[1,'#2b3870']])}
    <radialGradient id="${i}b" cx="50%" cy="38%" r="55%"><stop offset="0" stop-color="#ffb347" stop-opacity=".95"/><stop offset=".5" stop-color="#e8601c" stop-opacity=".5"/><stop offset="1" stop-color="#e8601c" stop-opacity="0"/></radialGradient>
    <clipPath id="${i}c"><rect width="200" height="280" rx="12"/></clipPath><clipPath id="${i}k"><path d="M100 74C62 74 50 94 50 126C50 164 72 188 100 188C128 188 150 164 150 126C150 94 138 74 100 74z"/></clipPath></defs>
  <g clip-path="${u('c')}"><rect width="200" height="280" fill="${u('s')}"/><rect width="200" height="280" fill="${u('b')}"/>
    <path d="M200 20C170 34 182 58 160 72C144 84 158 104 176 98C192 92 186 70 200 66zM0 60C22 66 18 92 34 100C48 108 40 128 24 126C10 124 12 104 0 104zM200 118C180 122 172 142 178 160C184 176 170 186 166 206L200 214zM0 140C16 146 26 160 22 178C20 192 34 198 38 214L0 220z" fill="${u('f')}" opacity=".85"/>
    <path d="M200 34C184 44 192 58 176 72C168 80 176 88 182 82C190 74 190 62 200 54zM0 76C12 82 12 96 24 106C32 112 28 118 20 114C10 108 8 96 0 92zM200 136C188 142 186 154 190 168C192 178 184 186 182 200L200 204zM0 160C8 166 12 174 10 186C8 196 18 202 22 212L0 214z" fill="#ffd56b" opacity=".75"/>
    <path d="M-10 236Q100 -152 210 236" fill="none" stroke="#ffb52e" stroke-width="12" opacity=".3"/><path d="M-10 236Q100 -152 210 236" fill="none" stroke="#ffe08a" stroke-width="3.6"/>
    <g transform="translate(6)"><g fill="#1a0a12"><path d="M4 216V176l9-2v42zM19 216V175l9-1v42zM34 216V174l9 1v41z"/><path d="M-2 172Q24 163 54 168l-3 6Q24 170 -1 178z"/><path d="M-10 214h64v80H-10zM146 214h60v80h-60z"/><path transform="translate(-10)" d="M156 216q2-24-1-34q-9-3-13-10q14 5 17 5q3 0 17-5q-4 7-13 10q-2 14 1 34zM180 216q1-16-1-24q-7-2-9-8q9 4 13 4q3 0 13-4q-3 6-10 8q-1 12 1 24z"/></g>
    <g fill="#ffd56b"><path d="M7 182h3v3H7zM7 192h3v3H7zM22 186h3v3h-3zM22 198h3v3h-3zM37 182h3v3h-3zM37 194h3v3h-3z"/></g></g>
    <path d="M10 290C10 234 40 214 78 204L122 204C160 214 190 234 190 290z" fill="${u('j')}" stroke="#ffcf6e" stroke-width="2.5"/>
    <path d="M82 180h36v28l-18 14-18-14z" fill="#b98a68"/><path d="M82 184h20v34l-20-12z" fill="#05060d" opacity=".85"/>
    <path d="M78 204L100 290L122 204L100 220z" fill="#f4f6ff"/><path d="M78 204L100 290V220z" fill="#1b2140"/>
    <path d="M78 202C64 216 62 236 92 290H60L36 226zM122 202C136 216 138 236 108 290H140L164 226z" fill="#161d3c"/><path d="M122 202C136 216 138 236 108 290" fill="none" stroke="#8fa0ff" stroke-width="2"/><path d="M78 202C64 216 62 236 92 290" fill="none" stroke="#3b4784" stroke-width="1.6"/>
    <path d="M100 222L78 210Q74 222 78 235zM100 222L122 210Q126 222 122 235z" fill="#0b0f22" stroke="#6f7fe0" stroke-width="1.6" stroke-linejoin="round"/><rect x="95" y="216" width="10" height="13" rx="3" fill="#232c5c" stroke="#8fa0ff" stroke-width="1.4"/>
    <circle cx="100" cy="246" r="2.4" fill="#ffcf5e"/><circle cx="100" cy="262" r="2.4" fill="#ffcf5e"/><path d="M142 240l16-5-3 11-10 2z" fill="#ef5240"/>
    <rect x="97" y="48" width="6" height="28" fill="#0d1020" stroke="#ffcf6e" stroke-width="1.4"/><circle cx="100" cy="42" r="15" fill="#ffcf5e" opacity=".35"/><circle cx="100" cy="42" r="8.5" fill="#ffc93d" stroke="#0d1020" stroke-width="3"/><circle cx="97.5" cy="39" r="2.4" fill="#fff"/>
    <path d="M100 68C58 68 44 92 44 126C44 168 70 194 100 194C130 194 156 168 156 126C156 92 142 68 100 68z" fill="#0b0f20" stroke="#ffcf6e" stroke-width="2.5"/>
    <g clip-path="${u('k')}"><rect x="44" y="70" width="112" height="122" fill="#f0b98c"/><path d="M150 100V190H112C136 176 144 150 142 112z" fill="#c9824f" opacity=".5"/>
      <path d="M44 70H156V128L145 122C144 108 134 102 122 104C104 107 92 104 84 96C76 108 62 112 58 128L44 132z" fill="#171d3a"/><path d="M92 82C112 78 134 86 144 102M100 90C116 87 130 92 138 102" fill="none" stroke="#4d5cae" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M112 119Q124 108 139 117L138 121Q124 114 113 123z" fill="#171d3a"/><path d="M88 119Q76 110 62 120L63 123Q76 115 87 122z" fill="#171d3a"/>
      <path d="M113 133Q125 122 138 132Q126 141 113 133z" fill="#fff"/><circle cx="126" cy="131.5" r="5.2" fill="#d98a12"/><circle cx="126" cy="131.5" r="2.5" fill="#1a0f08"/><circle cx="128" cy="129.5" r="1.4" fill="#fff"/><path d="M112 133.500Q125 121 139 131.5" fill="none" stroke="#171d3a" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M62 133Q75 123 88 133Q75 141 62 133z" fill="#fff"/><circle cx="75" cy="131.5" r="5.2" fill="#ffb52e"/>
      <path d="M103 132Q107 146 109 150Q106 154 101 153" fill="none" stroke="#a8653a" stroke-width="2.2" stroke-linecap="round"/><path d="M88 167Q108 174 126 161" fill="none" stroke="#5a2418" stroke-width="3" stroke-linecap="round"/><path d="M126 156Q130 160 128 165" fill="none" stroke="#a8653a" stroke-width="2" stroke-linecap="round"/><path d="M100 177Q108 180 115 176" fill="none" stroke="#a8653a" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="44" y="70" width="112" height="122" fill="${u('h')}"/><circle cx="75" cy="131.5" r="2.2" fill="#ffc93d" opacity=".9"/></g>
    <rect x="34" y="112" width="14" height="36" rx="6" fill="#0b0f20" stroke="#ffcf6e" stroke-width="2"/><rect x="149" y="109" width="18" height="42" rx="7" fill="#6a58f0" stroke="#0d1020" stroke-width="3"/><rect x="155" y="116" width="5" height="28" rx="2.5" fill="#c9c0ff"/><path d="M160 152C170 168 150 178 158 196" fill="none" stroke="#f4f6ff" stroke-width="3" stroke-linecap="round"/>
    <rect y="250" width="200" height="30" fill="#0b0609" opacity=".82"/><path d="M0 250H200" stroke="${u('g')}" stroke-width="2"/><text x="100" y="271" text-anchor="middle" style="font:700 17px var(--display,Fredoka),system-ui,sans-serif;letter-spacing:.09em" fill="#ffd56b">RISE AND FALL</text>
    <path class="cv-foil" d="M-60 0H-10L-90 280H-140z" fill="#fff" opacity=".28"/></g>
  <rect x="3" y="3" width="194" height="274" rx="10" fill="none" stroke="${u('g')}" stroke-width="6"/><rect x="7" y="7" width="186" height="266" rx="7" fill="none" stroke="#3a1206" stroke-width="1.2" opacity=".7"/>`.replace(/\n\s*/g,'')}
/* ---------- the full-art film stickers: cards of 200 x 280, one for each music video ----------
   filmQubi and filmGirl draw the two singers around the middle of the face, at a place, size and tilt. i = a unique id for the gradients of one card */
const FK='#16233a',fo=(w=2.4)=>`stroke="${FK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const fArm=(d,c,w=7)=>`<path d="${d}" fill="none" ${fo(w+4)}/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fPart=(x,y,s,r,h)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${h}</g>`;
/* o: L and R = arms (path, then where the hand is), mouth = sing or smile, eyes = happy, open or shades, legs, suit, front = drawn over the body */
function filmQubi(x,y,s,r,o={}){const hand=p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#ff8a3d" ${fo()}/>`,arm=a=>a?`<path d="${a[0]}" fill="none" ${fo(8)}/>${hand(a[1])}`:'';
  return fPart(x,y,s,r,`<path d="${o.legs||'M-12 40V55Q-12 62 -19 62M11 40V55Q11 62 4 62'}" fill="none" stroke="${FK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    ${o.suit?'':`<path d="M-36 2C-37 -45 37 -45 36 2" fill="none" ${fo(10)}/><path d="M-36 2C-37 -45 37 -45 36 2" fill="none" stroke="#4a549a" stroke-width="5"/>`}
    <path d="M0 -24V-38" ${fo(3)}/><circle cy="-43" r="6.500" fill="#ffc02e" ${fo()}/>
    <rect x="-33" y="-27" width="66" height="74" rx="21" fill="#ff8a3d" ${fo(3)}/><path d="M-32.500 19Q0 29 32.500 19V29C32 43 22 47 11 47H-11C-22 47 -32 43 -32.500 29Z" fill="#2b3467" ${fo(2)}/>
    ${o.suit?`<path d="M-11 22L0 45L11 22Q0 25 -11 22Z" fill="#fff" ${fo(1.6)}/><path d="M-3 25h6l-1.500 5 3.500 9 -5 6 -5 -6 3.500 -9z" fill="#ef4f5f" ${fo(1.4)}/>`:'<path d="M-25 22Q0 30 25 22" fill="none" stroke="#8576f5" stroke-width="4" stroke-linecap="round"/><path d="M-5 29v9M5 29v9" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>'}
    <rect x="-26" y="-20" width="52" height="39" rx="12" fill="#fff3ea" ${fo()}/>
    ${o.eyes==='shades'?`<path d="M-21 -9H21L19 0Q12 6 4 0L2 -5H-2L-4 0Q-12 6 -19 0Z" fill="${FK}" ${fo(1.6)}/><path d="M-15 -6l5 4M8 -6l5 4" stroke="#b7a8ff" stroke-width="2.4" stroke-linecap="round"/>`:o.eyes==='open'?`<ellipse cx="-10" cy="-5" rx="4.200" ry="5.800" fill="${FK}"/><ellipse cx="10" cy="-5" rx="4.200" ry="5.800" fill="${FK}"/><circle cx="-8.500" cy="-7" r="1.700" fill="#fff"/><circle cx="11.500" cy="-7" r="1.700" fill="#fff"/>`:`<path d="M-15 -4Q-10 -12 -5 -4M5 -4Q10 -12 15 -4" fill="none" ${fo(3.2)}/>`}
    <circle cx="-19" cy="6" r="4" fill="#ffa3b1"/><circle cx="19" cy="6" r="4" fill="#ffa3b1"/>
    ${o.mouth==='smile'?`<path d="M-7 6Q0 14 7 6" fill="none" ${fo(3)}/>`:`<path d="M-7 3Q0 0 7 3Q7 15 0 15Q-7 15 -7 3Z" fill="${FK}"/><path d="M-4 11.500Q0 7.500 4 11.500Q2 15 0 15Q-2 15 -4 11.500Z" fill="#ff7f93"/>`}
    ${o.suit?'':`<rect x="-43" y="-10" width="12" height="23" rx="5.500" fill="#8576f5" ${fo()}/><rect x="31" y="-10" width="12" height="23" rx="5.500" fill="#8576f5" ${fo()}/>`}
    ${o.front||''}${arm(o.L)}${arm(o.R)}`)}
/* o: arm = raised or other arm (path, then the hand), legs = false when they are hidden, mouth = sing or smile */
function filmGirl(x,y,s,r,o={}){const eye=x=>`<ellipse cx="${x}" cy="9" rx="6" ry="8" fill="#1d6b66" ${fo(2)}/><ellipse cx="${x}" cy="12" rx="4" ry="4.600" fill="#6fd9c6"/><ellipse cx="${x}" cy="8.500" rx="2.600" ry="3.800" fill="#0f3b3d"/><circle cx="${x+2}" cy="5.500" r="2" fill="#fff"/><circle cx="${x-2}" cy="12.500" r="1" fill="#fff"/><path d="M${x-7} 6Q${x} -3 ${x+7} 6" fill="none" ${fo(2.6)}/>`,A=o.arm||['M22 54Q42 46 41 14',[41,8]];
  return fPart(x,y,s,r,`<path d="M-35 -4C-40 -50 40 -50 35 -4L38 62Q0 74 -38 62Z" fill="#432844" ${fo()}/>
    ${o.legs===false?'':`${fArm('M-7 88L-13 108L-9 120','#54397a',8)}${fArm('M9 88L8 109L13 121','#54397a',8)}<path d="M-14 121h11q3 5 -1 6h-13q-1 -4 3 -6zM8 122h11q4 5 0 6h-13q-1 -4 2 -6z" fill="#fff" ${fo(2)}/>`}
    <path d="M-5 32h10v12H-5z" fill="#f3cdbb"/><path d="M-15 43C-28 47 -27 66 -26 94H26C27 66 28 47 15 43Z" fill="#e3a83e" ${fo()}/><path d="M-9 44H9L10 94H-10Z" fill="#fdf1e2" ${fo(1.8)}/>
    ${fArm(A[0],'#d1952f',8)}<circle cx="${A[1][0]}" cy="${A[1][1]}" r="5" fill="#fdeadf" ${fo(2)}/>
    <path d="M-14 38Q0 47 14 38L17 45Q0 58 -17 45Z" fill="#52c3b4" ${fo(2)}/><path d="M5 50L14 48L15 72L7 73Z" fill="#52c3b4" ${fo(2)}/>
    <path d="M-28 8C-28 -16 28 -16 28 8C28 29 13 39 0 39C-13 39 -28 29 -28 8Z" fill="#fff1e8" ${fo(2)}/>
    <circle cx="-19" cy="21" r="5.500" fill="#ffb3b8" opacity=".75"/><circle cx="19" cy="21" r="5.500" fill="#ffb3b8" opacity=".75"/>${eye(-12)}${eye(12)}
    <path d="M-17 -2.500Q-12 -5.500 -7 -3.500M7 -3.500Q12 -5.500 17 -2.500" fill="none" stroke="#7a4468" stroke-width="2" stroke-linecap="round"/>
    ${o.mouth==='smile'?'<path d="M-6 25Q0 31 6 25" fill="none" stroke="#b03a55" stroke-width="2.600" stroke-linecap="round"/>':`<path d="M-6 23Q0 21 6 23Q6 34 0 34Q-6 34 -6 23Z" fill="#6d1f3a" ${fo(1.6)}/><path d="M-3.500 31Q0 27 3.500 31Q2 34 0 34Q-2 34 -3.500 31Z" fill="#ff8d9d"/>`}
    <path d="M-28 0Q-38 20 -31 46Q-25 50 -24 42Q-29 22 -24 2ZM28 0Q38 20 31 46Q25 50 24 42Q29 22 24 2Z" fill="#5e3559" ${fo(2)}/>
    <path d="M-35 6C-41 -50 41 -50 35 6L28 -8L20 -7L12 -14L4 -7L-3 -14L-11 -7L-19 -14L-28 -5Z" fill="#5e3559" ${fo()}/><path d="M-15 -28Q0 -34 15 -28" fill="none" stroke="#d58fc4" stroke-width="3.600" stroke-linecap="round"/><rect x="14" y="-21" width="13" height="5.500" rx="2.700" fill="#52c3b4" ${fo(1.6)}/>
    <path d="M0 -38V-48" ${fo(3)}/><circle cy="-53" r="9" fill="#52e0cb" opacity=".35"/><circle cy="-53" r="5.500" fill="#52c3b4" ${fo()}/>`)}
const fNote=(x,y,c,r)=>`<g transform="translate(${x} ${y}) rotate(${r})" fill="${c}" stroke="#16233a" stroke-width="1.400" stroke-linejoin="round"><path d="M-1.500 3V-13L9 -16V-1H6.500V-10L1 -8.500V3Z"/><ellipse cx="-2.500" cy="3" rx="4" ry="3"/><ellipse cx="5.500" cy="-1" rx="4" ry="3"/></g>`;
const fN=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
/* a curve with a soft glow. d = path, c = colour */
const fCurve=(d,c,w=7)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w*2.2}" opacity=".3" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w*.38}" opacity=".9" stroke-linecap="round"/>`;
const fDot=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="#ffd257" opacity=".35"/><circle cx="${x}" cy="${y}" r="7" fill="#ffd257" stroke="#fff" stroke-width="2.600"/>`;
const fTx=(x,y,t,s,c,w=4)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font:700 ${s}px var(--display,Fredoka),system-ui,sans-serif" fill="${c}" stroke="#16233a" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
/* t, w = title on the band and its width; c, b = colours of the title and the band; g = gradients; d = the picture (u = a gradient by name).
   f = colours of the shiny frame, for a rare card only: a common card has a plain frame and no shine */
const FPLAIN='#f6efdf';
const FCARDS={
 turn:{t:'TURNING POINT',w:140,c:'#ffd257',b:'#0c0f33',g:{s:['#090b2a','#35246f','#7a3f9a'],w:['#2a2468','#0b0e35']},d:u=>{const H=[52,74,60,92,70,104,64,86,56],C=['#ff6fae','#52c3ff','#ffd257','#a68bff','#6ff0d0'];
  return `<rect width="200" height="190" fill="${u('s')}"/><rect y="186" width="200" height="94" fill="${u('w')}"/><g fill="#fff">${fN(12,j=>`<circle cx="${(j*47+13)%196}" cy="${10+(j*29)%62}" r="${j%3?.9:1.500}"/>`)}</g>
  ${H.map((h,j)=>`<rect x="${j*23-3}" y="${186-h}" width="20" height="${h}" rx="2" fill="#1b1a4d"/><path d="M${j*23+2} ${192-h}V184M${j*23+7} ${192-h}V184M${j*23+12} ${192-h}V184" stroke="${C[j%5]}" stroke-width="2.200" stroke-dasharray="3 4" opacity=".85"/><path d="M${j*23+7} 190V${206+h/3}" stroke="${C[j%5]}" stroke-width="7" opacity=".28" stroke-linecap="round"/>`).join('')}
  ${fCurve('M6 6Q100 454 194 6','#8f7bff')}${fDot(100,230)}${filmQubi(100,152,1.12,-3,{eyes:'open',L:['M-31 25Q-46 28 -47 44',[-47,48]],R:['M31 25Q47 14 44 -22',[44,-26]]})}${fNote(30,92,'#ffd257',-12)}${fNote(160,70,'#6ff0d0',10)}`}},
 root:{t:'LOOK UNDER THE ROOT',w:168,c:'#fff',b:'#3d1f8f',g:{s:['#4a1fa8','#7a2fc0','#a23fc9']},d:u=>`<rect width="200" height="280" fill="${u('s')}"/><g fill="#fff" opacity=".1">${fN(9,j=>{const a=j*40*Math.PI/180,b=a+.35;return `<path d="M100 128L${(100+260*Math.cos(a)).toFixed(0)} ${(128+260*Math.sin(a)).toFixed(0)}L${(100+260*Math.cos(b)).toFixed(0)} ${(128+260*Math.sin(b)).toFixed(0)}Z"/>`})}</g>
  <circle cx="100" cy="132" r="68" fill="#ff5fa8"/><g fill="#fff" opacity=".25">${fN(5,j=>`<path d="M${100-[65,61,55,45,31][j]} ${151+j*11}H${100+[65,61,55,45,31][j]}" stroke="#fff" stroke-width="${2+j}"/>`)}</g>
  <path d="M-6 196Q8 170 26 190Q44 168 62 190Q80 170 98 190Q116 168 134 190Q152 170 170 190Q188 168 208 194V280H-6Z" fill="#27b7b0" ${fo()}/><path d="M-6 212Q10 194 30 210Q50 194 70 210Q90 194 110 210Q130 194 150 210Q170 194 208 212V280H-6Z" fill="#148f9c" ${fo()}/><path d="M-6 228Q100 212 206 228V280H-6Z" fill="#ffd9a0" ${fo()}/>
  <path d="M14 104L26 98L44 146L62 40H190V56" fill="none" ${fo(17)}/><path d="M14 104L26 98L44 146L62 40H190V56" fill="none" stroke="#ffd257" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
  ${fTx(127,82,'b² − 4ac',25,'#fff',5)}<ellipse cx="112" cy="242" rx="36" ry="6" fill="#16233a" opacity=".2"/>${filmQubi(112,172,1.05,5,{L:['M-31 25Q-52 14 -50 -12',[-50,-17]],R:['M31 25Q52 14 50 -12',[50,-17]]})}<path d="M24 228l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#ff8a5c" ${fo(1.6)}/>`},
 line:{t:'NEVER CROSSED THE LINE',w:174,c:'#7cecff',b:'#0c0820',g:{s:['#0b0718','#1c0d3a','#0b0718']},d:u=>`<rect width="200" height="280" fill="${u('s')}"/><path d="M40 10L172 24L206 140L160 262L36 250L-8 128Z" fill="#3b1470" stroke="#ff4fa3" stroke-width="1.600"/><circle cx="102" cy="150" r="82" fill="#8c35c9" opacity=".45"/><circle cx="102" cy="150" r="56" fill="#b04fe6" opacity=".4"/>
  ${fCurve('M44 14Q100 172 156 14','#ff4fa3',6)}<path d="M8 104H192" stroke="#25c4e8" stroke-width="11" opacity=".3" stroke-linecap="round"/><path d="M8 104H192" stroke="#7cecff" stroke-width="4" stroke-linecap="round"/><ellipse cx="104" cy="244" rx="46" ry="6" fill="#05030d" opacity=".55"/>
  ${filmQubi(104,170,1.12,-2,{suit:1,eyes:'shades',mouth:'smile',R:['M31 26Q48 32 46 46',[46,50]],front:`<g transform="translate(-42 6)"><rect x="-23" y="-13" width="46" height="31" rx="6" fill="#eef0ff" ${fo()}/><path d="M-23 -4H23V9H-23Z" fill="#8576f5" ${fo(1.6)}/><path d="M-10 -13l3 -7h14l3 7z" fill="#eef0ff" ${fo()}/><circle cy="3" r="11.500" fill="${FK}"/><circle cy="3" r="7" fill="#7cecff"/><circle cx="-2.500" cy="0" r="2.200" fill="#fff"/></g>`,L:['M-31 28Q-40 38 -52 26',[-56,22]]})}
  <path d="M40 142l4 -12 4 12 12 4 -12 4 -4 12 -4 -12 -12 -4z" fill="#fff"/>`},
 half:{t:'HALFWAY TO YOU',w:146,c:'#ffe1a6',b:'#1c2350',g:{s:['#1d1c55','#5a3d8c']},d:u=>`<rect width="200" height="280" fill="#f3ead8"/><path d="M0 22H200" stroke="#b8b3a6" stroke-width="5"/>${[34,166].map(x=>`<path d="M${x} 22V34" stroke="#52c3b4" stroke-width="4"/><path d="M${x-9} 34h18l-3 16h-12z" fill="none" stroke="#52c3b4" stroke-width="4.500" stroke-linejoin="round"/>`).join('')}
  ${[14,108].map(x=>`<rect x="${x}" y="58" width="78" height="112" rx="13" fill="${u('s')}" stroke="${FK}" stroke-width="5"/><g fill="#2a2358">${fN(4,j=>`<rect x="${x+5+j*17}" y="${112-(j*23+x)%28}" width="15" height="${54+(j*23+x)%28}"/>`)}</g><g fill="#ffd98a">${fN(8,j=>`<rect x="${x+9+(j%4)*17}" y="${122+Math.floor(j/4)*14}" width="4" height="4"/>`)}</g>`).join('')}<circle cx="72" cy="80" r="8" fill="#fff2c9"/>
  <path d="M0 186H200V280H0Z" fill="#d94840"/><path d="M0 186H200" stroke="${FK}" stroke-width="3"/><path d="M0 192H200V198H0Z" fill="#f3ead8"/><path d="M50 198V280M150 198V280" stroke="#a9322d" stroke-width="2.400"/>
  ${filmGirl(149,132,.93,-3,{legs:false,mouth:'smile',arm:['M-20 56Q-34 72 -42 68',[-47,66]]})}${filmQubi(57,172,1,4,{eyes:'open',mouth:'smile',legs:'M-12 40V60M11 40V60',L:['M-31 25Q-41 32 -37 46',[-35,50]],R:['M31 26Q36 32 40 22',[42,18]]})}
  <path d="M100 6V248" stroke="#fff" stroke-width="7" opacity=".5"/><path d="M100 6V248" stroke="#ff8a3d" stroke-width="3.400" stroke-dasharray="9 7" stroke-linecap="round"/><path d="M100 92c-6 -11 -20 -3 -12 8l12 12 12 -12c8 -11 -6 -19 -12 -8z" fill="#ff6f8f" ${fo(2)}/>`},
 take:{t:'TAKE ME WITH YOU',w:152,c:'#ffd98a',b:'#101a3e',g:{s:['#2f7f80','#4f9a98'],w:['#1d3f73','#0d1b45']},d:u=>`<rect width="200" height="214" fill="${u('s')}"/><path d="M0 60H200V68H0Z" fill="#f5e2c0" stroke="${FK}" stroke-width="2"/>${[[12,8],[62,8],[112,8],[162,8],[12,86],[162,86]].map(([x,y],j)=>`<rect x="${x}" y="${y}" width="30" height="40" fill="${j%3===1?'#24437f':'#ffc46b'}" stroke="#f5e2c0" stroke-width="4"/><rect x="${x-2}" y="${y-2}" width="34" height="44" fill="none" ${fo(1.6)}/><path d="M${x+15} ${y}v40M${x} ${y+18}h30" stroke="${FK}" stroke-width="1.800"/>`).join('')}
  <circle cx="100" cy="112" r="70" fill="#ffd98a" opacity=".22"/><path d="M0 206H200V280H0Z" fill="${u('w')}"/><path d="M0 206H200" stroke="#bfe0ff" stroke-width="2.400"/><g stroke="#bfe0ff" stroke-width="2" stroke-linecap="round" opacity=".6"><path d="M16 226h26M60 240h22M128 228h30M172 242h18"/></g>
  <path d="M100 74V178" ${fo(6)}/><path d="M100 74V178" stroke="#a8703f" stroke-width="3"/>${filmGirl(140,140,.8,3,{mouth:'smile',arm:['M-20 56Q-34 58 -42 44',[-46,40]]})}${filmQubi(60,166,.98,-3,{eyes:'happy',L:['M-31 25Q-45 32 -44 46',[-44,50]],R:['M31 25Q42 26 41 12',[41,8]]})}
  <path d="M14 82C22 22 178 22 186 82Q172 70 157 82Q143 70 129 82Q114 70 100 82Q86 70 71 82Q57 70 43 82Q28 70 14 82Z" fill="#f59a35" ${fo(3)}/><path d="M100 37Q66 48 71 82M100 37Q134 48 129 82M100 37Q48 40 43 80M100 37Q152 40 157 80" fill="none" stroke="#b9651a" stroke-width="2"/><path d="M100 38V28" ${fo(4)}/>
  <g stroke="#dff1ff" stroke-width="1.800" stroke-linecap="round" opacity=".75">${fN(18,j=>{const x=(j*37+5)%200,y=(j*53)%196;return y>74&&x>18&&x<180?'':`<path d="M${x} ${y}l-3 12"/>`})}</g>`},
 inside:{t:'INSIDE, IT’S THE OPPOSITE',w:174,c:'#ff9fd8',b:'#130822',g:{s:['#1a0c33','#4a1650','#a02a55'],w:['#3a1450','#1a0a30']},d:u=>`<rect width="200" height="214" fill="${u('s')}"/><path d="M0 0H50V214H0ZM150 0H200V214H150Z" fill="#160a2b"/><path d="M50 60H64V214H50ZM136 60H150V214H136Z" fill="#241040"/>${[[12,96],[32,120],[12,146],[176,100],[158,128],[176,152]].map(([x,y],j)=>`<rect x="${x}" y="${y}" width="11" height="13" fill="${['#e79a55','#7c3a78','#3f8a90'][j%3]}"/>`).join('')}
  <path d="M0 214L200 214V280H0Z" fill="${u('w')}"/><g fill="#ff5fa8" opacity=".35"><path d="M20 226h34v5H20zM126 240h40v5h-40zM70 256h26v4H70z"/></g><g fill="#52e0cb" opacity=".3"><path d="M150 224h30v4h-30zM30 244h22v5H30z"/></g>
  <rect x="14" y="16" width="172" height="46" rx="9" fill="#130822" stroke="#ff5fa8" stroke-width="3"/><rect x="14" y="16" width="172" height="46" rx="9" fill="none" stroke="#ff5fa8" stroke-width="9" opacity=".25"/><text x="100" y="47" text-anchor="middle" textLength="146" lengthAdjust="spacingAndGlyphs" style="font:700 23px var(--display,Fredoka),system-ui,sans-serif" fill="#fff">y = (x <tspan fill="#ff7ac0">− 4</tspan>)² <tspan fill="#6ff0d8">+ 1</tspan></text>
  ${fCurve('M28 72Q100 176 172 72','#ffb52e',6)}${fDot(100,124)}<path d="M8 218H192" stroke="#fff" stroke-width="2.600"/><path d="M100 212V224" stroke="#fff" stroke-width="2.600"/>${fTx(100,243,'4',20,'#ff7ac0',4)}
  ${filmQubi(100,172,.8,0,{eyes:'open',L:['M-31 25Q-50 20 -48 -10',[-48,-15]],R:['M31 25Q50 20 48 -10',[48,-15]]})}<g stroke="#dff1ff" stroke-width="1.600" stroke-linecap="round" opacity=".5">${fN(14,j=>`<path d="M${(j*41+9)%196} ${70+(j*31)%130}l-3 10"/>`)}</g>`}};
/* the 8th film: both sing on a curve with its turning point at (100, 232) */
const fDuet=()=>`${fCurve('M-2 8Q100 456 202 8','#ff8fc0',8)}${fDot(100,232)}${filmQubi(56,150,1,5,{L:['M-31 25Q-44 20 -45 -18',[-45,-21]]})}${filmGirl(144,112,.9,-4)}<path d="M86 176Q92 186 100 184" fill="none" ${fo(8)}/>${fArm('M121 164Q112 178 103 183','#e3a83e',7)}<circle cx="100" cy="184" r="5.600" fill="#ff8a3d" ${fo(2)}/><circle cx="105.500" cy="182" r="4.200" fill="#fdeadf" ${fo(1.8)}/>`;
const fLamp=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="13" fill="#ff9d4d" opacity=".28"/><path d="M-5 -6H5L7 6H-7Z" fill="#ffb867"/><path d="M-7 6H7" stroke="#fff0c2" stroke-width="2"/></g>`;
FCARDS.duet={t:'EVERY ANSWER LEADS TO YOU',w:172,f:['#ffd9ec','#e07bb5','#fff3bd','#9a7bf0','#ffe07a'],c:'#ffd9ec',b:'#0c0f33',g:{s:['#0b0e35','#43307c','#c2648f'],w:['#3d6fc0','#13225e']},d:u=>`<rect width="200" height="172" fill="${u('s')}"/><g fill="#fff"><circle cx="24" cy="40" r="1.200"/><circle cx="92" cy="24" r="1.400"/><circle cx="118" cy="44" r="1"/><circle cx="176" cy="26" r="1.300"/><circle cx="40" cy="84" r="1"/><circle cx="104" cy="76" r="1"/><circle cx="66" cy="18" r="1"/></g>
    <circle cx="62" cy="58" r="34" fill="#fff2c9" opacity=".16"/><circle cx="62" cy="58" r="23" fill="#fff2c9"/><circle cx="55" cy="52" r="4" fill="#e9d6a2"/><circle cx="70" cy="66" r="5" fill="#e9d6a2"/>
    <path d="M0 172V148H14V138H28V152H40V130H54V150H70V142H84V154H98V134H112V150H126V140H140V154H156V132H170V148H184V140H200V172Z" fill="#2a1f58"/><g fill="#ffd98a"><path d="M5 154h3v3H5zM18 144h3v3h-3zM44 137h3v3h-3zM47 146h3v3h-3zM88 160h3v3h-3zM102 141h3v3h-3zM102 150h3v3h-3zM160 139h3v3h-3zM189 147h3v3h-3zM188 157h3v3h-3z"/></g>
    <rect y="170" width="200" height="110" fill="${u('w')}"/><path d="M0 170H200" stroke="#fff" stroke-width="2"/><path d="M20 170L0 250V280H20L52 170ZM150 170L120 280H146L184 170Z" fill="#fff" opacity=".07"/><g fill="none" stroke="#bfe0ff" stroke-width="1.200" opacity=".8"><circle cx="26" cy="226" r="3"/><circle cx="34" cy="214" r="1.800"/><circle cx="176" cy="222" r="3.400"/><circle cx="168" cy="236" r="1.800"/></g>
    ${fLamp(22,64,.9)}${fLamp(104,40,1)}${fLamp(182,58,.8)}${fLamp(150,30,.65)}${fLamp(28,22,.6)}${fDuet()}${fNote(102,120,'#ffd257',-8)}${fNote(16,106,'#7cf0dc',-12)}${fNote(86,88,'#ff9cc8',10)}`};
function filmCard(k,i){const F=FCARDS[k],rare=!!F.f,g=(n,a,d)=>`<linearGradient id="${i}${n}" x1="0" y1="0" x2="${d}" y2="1">${a.map((c,j)=>`<stop offset="${(j/(a.length-1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>`,u=n=>`url(#${i}${n})`;
  return `<defs>${Object.entries(F.g).map(([n,a])=>g(n,a,0)).join('')}${rare?g('g',F.f,1):''}<clipPath id="${i}c"><rect width="200" height="280" rx="12"/></clipPath></defs><g clip-path="${u('c')}">${F.d(u)}
    <rect y="250" width="200" height="30" fill="${F.b}" opacity=".9"/><path d="M0 250H200" stroke="${rare?u('g'):FPLAIN}" stroke-width="2"/><text x="100" y="269.500" text-anchor="middle" textLength="${F.w}" lengthAdjust="spacingAndGlyphs" style="font:700 13px var(--display,Fredoka),system-ui,sans-serif" fill="${F.c}">${F.t}</text>
    ${rare?'<path class="cv-foil" d="M-60 0H-10L-90 280H-140z" fill="#fff" opacity=".28"/>':''}</g><rect x="3" y="3" width="194" height="274" rx="10" fill="none" stroke="${rare?u('g'):FPLAIN}" stroke-width="6"/><rect x="7" y="7" width="186" height="266" rx="7" fill="none" stroke="#1a1030" stroke-width="1.200" opacity=".7"/>`.replace(/\n\s*/g,'')}
/* the back of a rare card: the site's logo and name on a glowing sky, with a curve above and its mirror image below */
function cardBack(i){const u=n=>`url(#${i}${n})`,ray=j=>{const a=j*22.5*Math.PI/180,b=a+.16,q=t=>`${(100+210*Math.cos(t)).toFixed(1)} ${(140+210*Math.sin(t)).toFixed(1)}`;return `<path d="M100 140L${q(a)}L${q(b)}Z"/>`};
  const name=(y,t,w)=>`<text x="100" y="${y}" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs" style="font:700 34px var(--display,Fredoka),system-ui,sans-serif" fill="${u('t')}" stroke="#120a38" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${t}</text>`;
  const sign=(x,y,t,c)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font:700 20px var(--display,Fredoka),system-ui,sans-serif" fill="${c}" opacity=".85">${t}</text>`;
  return `<defs><radialGradient id="${i}s" cx=".5" cy=".5" r=".72"><stop offset="0" stop-color="#7d5cf5"/><stop offset=".45" stop-color="#3a2a9c"/><stop offset="1" stop-color="#0e0a33"/></radialGradient><radialGradient id="${i}h"><stop offset="0" stop-color="#fff6c9"/><stop offset=".35" stop-color="#ffd257" stop-opacity=".75"/><stop offset="1" stop-color="#ffb81f" stop-opacity="0"/></radialGradient>
    <linearGradient id="${i}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset="1" stop-color="#ffc83d"/></linearGradient><linearGradient id="${i}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".3" stop-color="#d9921a"/><stop offset=".5" stop-color="#fff6c9"/><stop offset=".75" stop-color="#d9921a"/><stop offset="1" stop-color="#ffe07a"/></linearGradient><clipPath id="${i}c"><rect width="200" height="280" rx="12"/></clipPath></defs>
    <g clip-path="${u('c')}"><rect width="200" height="280" fill="${u('s')}"/><g fill="#b9a6ff" opacity=".16">${fN(16,ray)}</g>${fCurve('M18 4Q100 160 182 4','#52e0cb',4)}${fCurve('M18 276Q100 120 182 276','#ff8fc0',4)}
    ${sign(28,112,'+','#7cf0dc')}${sign(172,112,'×','#ff9cc8')}${sign(28,182,'÷','#ff9cc8')}${sign(172,182,'−','#7cf0dc')}<circle class="cv-halo" cx="100" cy="140" r="78" fill="${u('h')}"/>
    <g transform="rotate(-6 100 140)"><rect x="68" y="108" width="64" height="64" rx="18" fill="#ffb81f" stroke="#16233a" stroke-width="4"/><path d="M75 124Q77 115 87 114H113" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M100 124V156M84 140H116" stroke="#16233a" stroke-width="9" stroke-linecap="round"/></g>
    ${name(78,'MATHS',112)}${name(226,'ARCADE',132)}<path class="cv-foil" d="M-60 0H-10L-90 280H-140z" fill="#fff" opacity=".28"/></g>
    <rect x="3" y="3" width="194" height="274" rx="10" fill="none" stroke="${u('g')}" stroke-width="6"/><rect x="7" y="7" width="186" height="266" rx="7" fill="none" stroke="#120a38" stroke-width="1.200" opacity=".7"/>`.replace(/\n\s*/g,'')}
/* a rare card in a pop-up is a real card with two sides. It spins in, starting from its back. After that a tap turns it over, and a drag turns it by hand */
const CARDTIP='<p class="small muted" style="margin:0">Tap or drag the card to turn it over.</p>';
function card3D(s){const k='cv3'+(gid++),side=(c,h)=>`<div class="${c}"><svg viewBox="0 0 200 280" aria-hidden="true">${h}</svg></div>`;
  return `<button class="cv-3d" aria-label="${esc(s.name)}. Turn the card over"><span class="cv-3g"></span><span class="cv-3s">${side('f',s.art==='agent'?agentArt(k):filmCard(s.art,k))}${side('b',cardBack(k+'b'))}</span></button>`}
function cardSpin(w){const b=w.querySelector('.cv-3d');if(!b)return;const e=b.querySelector('.cv-3s'),set=x=>{a=x;e.style.transform=`rotateY(${x.toFixed(1)}deg)`;b.classList.toggle('cv-bk',Math.cos(x*Math.PI/180)<0)};let a=0,run=0,d=null;
  const to=(z,ms)=>{const n=++run,a0=a,t0=performance.now();if(RM||!ms)return set(z);const f=t=>{if(n!==run||!b.isConnected)return;const p=Math.min(1,Math.max(0,(t-t0)/ms));set(a0+(z-a0)*(1-(1-p)**3));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
  const turn=()=>to((Math.round(a/180)+1)*180,650);
  b.onpointerdown=v=>{v.stopPropagation();/* no button ripple on a card */run++;b._drag=false;d={x:v.clientX,a,moved:false};try{b.setPointerCapture(v.pointerId)}catch(x){}};
  b.onpointermove=v=>{if(!d)return;const m=v.clientX-d.x;if(Math.abs(m)>6)d.moved=true;if(d.moved)set(d.a+m*.9)};
  b.onpointerup=b.onpointercancel=v=>{if(!d)return;const m=d.moved;d=null;b._drag=m;if(m)to(Math.round(a/180)*180,350)};
  b.onclick=()=>{if(b._drag){b._drag=false;return}turn()};
  if(RM)return set(0);set(-900);setTimeout(()=>{if(!run)to(0,2600)},550)}
function stickerSVG(s){if(s.art==='agent'||FCARDS[s.art])return `<svg viewBox="-4 -4 108 108" role="img" aria-label="${esc(s.name)}"><g transform="translate(12 -3.2) scale(.38)">${s.art==='agent'?agentArt('cva'+(gid++)):filmCard(s.art,'cva'+(gid++))}</g></svg>`;
  const id='cvg'+(gid++);let defs='',fill=C[s.bg]||s.bg,inner='',cls='';
  if(s.holo){defs=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7aa8"/><stop offset=".33" stop-color="#ffb81f"/><stop offset=".66" stop-color="#45d08a"/><stop offset="1" stop-color="#5f50ec"/></linearGradient></defs>`;fill=`url(#${id})`;cls='cv-holo'}
  if(s.art==='qubi')inner=qb(C[s.body]||s.body,s.q||{});
  else if(s.art==='flake'){let l='';for(let i=0;i<6;i++)l+=`<g transform="rotate(${i*60} 50 50)"><line x1="50" y1="50" x2="50" y2="16" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M42 26l8 8 8-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;inner=l+`<circle cx="50" cy="50" r="6" fill="#fff"/>`}
  else if(s.art==='gift')inner=`<rect x="24" y="36" width="52" height="44" rx="6" fill="#ef5240" stroke="#16233a" stroke-width="3"/><rect x="20" y="28" width="60" height="14" rx="4" fill="#ff7b6b" stroke="#16233a" stroke-width="3"/><rect x="45" y="28" width="10" height="52" fill="#ffb81f" stroke="#16233a" stroke-width="2"/><path d="M50 28c-8-14-22-8-14 0M50 28c8-14 22-8 14 0" stroke="#16233a" stroke-width="3" fill="#ffb81f"/>`;
  else if(s.art==='show')inner=`<g stroke-linecap="round" fill="none"><path d="M22 30Q50 118 78 30" stroke="#6fe6ff" stroke-width="6"/><path d="M16 66L86 40" stroke="#7df0b0" stroke-width="5"/></g>${[[31.5,60.2],[72.5,45]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6.5" fill="#fff" stroke="#ffb81f" stroke-width="3"/>`).join('')}<path d="M50 14l3 7 7 .6-5.400 4.700 1.700 7-6.300-3.900-6.300 3.900 1.700-7-5.400-4.700 7-.6z" fill="#ffd257" stroke="#16233a" stroke-width="2.5" stroke-linejoin="round"/>`;
  else if(s.art==='mvstar')inner=`<g transform="translate(0 4)">${qb(C.orange,{hat:'#ef5240'})}<path d="M20 52Q18 24 50 24Q82 24 80 52" fill="none" stroke="#16233a" stroke-width="6"/><rect x="14" y="44" width="11" height="18" rx="5" fill="#ff7aa8" stroke="#16233a" stroke-width="2.5"/><rect x="75" y="44" width="11" height="18" rx="5" fill="#ff7aa8" stroke="#16233a" stroke-width="2.5"/><path d="M66 78L80 90" stroke="#16233a" stroke-width="6" stroke-linecap="round"/><circle cx="64" cy="75" r="7" fill="#cfd8e6" stroke="#16233a" stroke-width="2.5"/></g>`;
  else if(s.art==='ticket')inner=`<g transform="rotate(-12 50 50)"><path d="M18 34h64v10a6 6 0 000 12v10H18V56a6 6 0 000-12z" fill="#ffd23f" stroke="#16233a" stroke-width="3"/><path d="M34 36v28" stroke="#16233a" stroke-width="2" stroke-dasharray="3 3"/><polygon points="${starPts(5,11,5).split(' ').map(q=>{const [x,y]=q.split(',');return (+x+8)+','+(+y)}).join(' ')}" fill="#ef5240" stroke="#16233a" stroke-width="1.5"/></g>`;
  else if(s.art==='key')inner=`<g transform="rotate(-35 50 50)"><circle cx="30" cy="50" r="14" fill="#ffd23f" stroke="#16233a" stroke-width="3"/><circle cx="30" cy="50" r="5" fill="#5f50ec" stroke="#16233a" stroke-width="2"/><path d="M44 46h40v8h-6v8h-6v-8h-6v6h-6v-6H44z" fill="#ffd23f" stroke="#16233a" stroke-width="3" stroke-linejoin="round"/></g>`;
  else inner=glyph(s.g,s.gs||(s.face?30:46),'#fff',s.face?-14:0)+(s.face?face(64,.9):'');
  if(s.badge)inner+=`<path d="M30 88l-6 10 9-2 4 8 6-12M70 88l6 10-9-2-4 8-6-12" fill="#ef5240" stroke="#16233a" stroke-width="2"/>`;
  return `<svg viewBox="-4 -4 108 108" role="img" aria-label="${esc(s.name)}">${defs}<g class="${cls}">${shapeEl(s.shape||'circle',fill)}</g>${inner}</svg>`}

/* ---------- the stickers ---------- */
const S=[];const add=(set,r,arr)=>arr.forEach(a=>S.push({set,r,...a}));
const cyc=['teal','tomato','sun','violet','mint','sky','pink','orange'];
add('pals','c',['Zero Hero','Wun','Tutu','Tree','Fourtune','Hi-Five','Sixer','Lucky','Ocho','Nina'].map((n,i)=>({id:'n'+i,name:n,g:String(i),face:1,bg:cyc[i%8],shape:'circle'})));
add('shapes','c',[['tri','Tri Tri','tomato'],['square','Sir Square','teal'],['pent','Penta','violet'],['hex','Hexi','sun'],['oct','Octo','mint'],['star','Starla','orange'],['rhomb','Rhombo','sky'],['circle','Circo','pink']].map(([sh,n,b])=>({id:'sh-'+sh,name:n,shape:sh,bg:b,g:'',face:1})));
add('sym','c',[['+','Plus','teal'],['−','Minus','tomato'],['×','Times','violet'],['÷','Share','sun'],['=','Equals','sky'],['%','Percent','pink']].map(([g,n,b],i)=>({id:'sy'+i,name:n,g,bg:b,shape:'square',gs:58})));
add('legends','r',[['π','Pi','violet'],['√','Root','teal'],['∞','Infinity','tomato'],['Σ','Sigma','sky'],['φ','Golden φ','gold'],['x²','Squared','mint'],['½','Half','orange'],['∠','Angle','pink'],['≈','About','teal'],['°','Degree','violet'],['7','Prime 7','tomato'],['≠','Not Equal','sky']].map(([g,n,b],i)=>({id:'lg'+i,name:n,g,bg:b,shape:'burst',gs:g.length>1?36:50})));
add('gold','s',[{id:'q-wiz',name:'Wizard Qubi',art:'qubi',body:'orange',q:{hat:'#5f50ec'},bg:'violet',shape:'circle'},{id:'q-gold',name:'Golden Qubi',art:'qubi',body:'gold',bg:'sun',shape:'star'},
  {id:'q-space',name:'Space Qubi',art:'qubi',body:'#cfd8e6',q:{bulb:'#45d08a'},bg:'ink',shape:'circle'},{id:'q-mint',name:'Mint Qubi',art:'qubi',body:'mint',bg:'teal',shape:'hex'},
  {id:'h-pi',name:'Holo Pi',g:'π',holo:1,shape:'burst',gs:52},{id:'h-inf',name:'Holo Infinity',g:'∞',holo:1,shape:'burst',gs:52}]);
/* Mastery: 3 stars on Hard (Challenge in Secondary) in every game listed. firestore.rules checks the same games in the same order. */
const MAST={'m-frac':['p4-flip','p4-share','p4-target','p5-pizza','p5-fgrid'],'m-ang':['p4-angles','p5-angles','p6-chain'],'m-pct':['p5-pshop','p6-pchange','s1-news'],'m-prime':['s1-bouncer','s1-split','s1-tables']};
add('mastery','x',[{id:'m-frac',name:'Fraction Master',g:'¾',bg:'teal',shape:'shield',badge:1,gs:40},{id:'m-ang',name:'Angle Ace',g:'∠',bg:'violet',shape:'shield',badge:1,gs:40},
  {id:'m-pct',name:'Percent Pro',g:'%',bg:'tomato',shape:'shield',badge:1,gs:40},{id:'m-prime',name:'Prime Hunter',g:'P',bg:'sun',shape:'shield',badge:1,gs:40}]);
add('mystery','x',[{id:'my-ticket',name:'Golden Ticket',art:'ticket',bg:'tomato',shape:'star',how:"solving Bobo's Lost Golden Ticket, the hidden Primary story at the carnival"},
  {id:'my-key',name:"Ringmaster's Key",art:'key',bg:'violet',shape:'shield',how:"solving The Ringmaster's Vault, the hidden Secondary story at the carnival"}]);
/* Drone Dive (A-Maths): each of Qubi's 8 music videos has its own sticker, in the order of the videos (MVS in 30-qubi-mv.js). Two are illustration rare, the others are commons
   that can only be won with their video, so they stay out of the booths and the Glitter swap. All 8 videos also give Music Video Star.
   firestore.rules (filmNo) checks the same numbers: the sticker of video n needs n saved games with at least 1 flight solved. */
const FILMV=[['mv-turn','Turning Point','turn'],['mv-root','Look Under the Root','root'],['mv-line','Never Crossed the Line','line'],['mv-agent','Agent Qubi','agent','Rise and Fall'],['mv-half','Halfway to You','half'],['mv-take','Take Me With You','take'],['mv-inside','Inside, It’s the Opposite','inside'],['mv-duet','Duet on the Curve','duet','Every Answer Leads to You']];
FILMV.forEach(([id,name,art,film],i)=>add('film',film?'i':'c',[{id,name,art,film:film||name,how:`unlocking music video ${i+1}, ${film||name}, in Drone Dive (Additional Maths)`}]));
add('film','x',[{id:'mv-star',name:'Music Video Star',art:'mvstar',bg:'violet',shape:'burst',how:"unlocking all 8 of Qubi's music videos in Drone Dive (Additional Maths)"}]);
add('holiday','l',[{id:'e-flake',name:'Six-fold Snowflake',art:'flake',bg:'sky',shape:'hex'},{id:'e-gift',name:'Gift Cube',art:'gift',bg:'mint',shape:'circle'},{id:'e-qubi',name:'Holiday Qubi',art:'qubi',body:'red',q:{hat:'#ffffff'},bg:'teal',shape:'star'}]);
/* Cut, Touch or Miss (A-Maths): one exclusive sticker for a full light show (32-am-lightshow.js). firestore.rules (showOk) wants 3 saved games. */
add('show','x',[{id:'cm-show',name:'Show Director',art:'show',bg:'violet',shape:'hex',how:'finishing the light show in Cut, Touch or Miss (Additional Maths)'}]);
const BY=Object.fromEntries(S.map(s=>[s.id,s]));
/* Holiday Fair 2026: 15 Nov to 7 Dec, Singapore time (the same window is written in firestore.rules) */
const EV={start:1794672000000,end:1796659200000};
const evOn=()=>Date.now()>=EV.start&&Date.now()<EV.end;
const SETS=()=>[['pals','Number Pals','c'],['shapes','Shape Squad','c'],['sym','Symbol Crew','c'],['legends','Maths Legends','r'],['gold','Qubi Gold','s'],
  ['mastery','Mastery (earned, never by chance)','x'],['mystery','Mystery prizes (solve the hidden carnival story)','x'],['film','Music videos (win them in Drone Dive)','x'],['show','Light show (win it in Cut, Touch or Miss)','x'],['holiday','Holiday Fair 2026 · '+(evOn()?'until 7 Dec':'ended'),'l']];
const RNAME={c:'Common',r:'Rare',s:'Super rare',l:'Limited',x:'Exclusive',i:'Illustration rare'},RCOL={c:'#0b968b',r:'#5f50ec',s:'#ffb81f',l:'#ef5240',x:'#16233a',i:'#e0a01e'},RANK={c:1,r:2,s:3,l:4,x:5,i:6};
const LIST={c:S.filter(s=>s.r==='c'&&s.set!=='film').map(s=>s.id),r:S.filter(s=>s.r==='r').map(s=>s.id),s:S.filter(s=>s.r==='s').map(s=>s.id),l:S.filter(s=>s.set==='holiday').map(s=>s.id)};
/* The draw, exactly as firestore.rules works it out from the server's time stamp on the go */
function pickSid(ms){ms=Math.floor(ms);const r=ms%100,i=Math.floor(ms/100),ev=ms>=EV.start&&ms<EV.end;
  return r<70?LIST.c[i%LIST.c.length]:r<92?LIST.r[i%LIST.r.length]:(r<99||!ev)?LIST.s[i%LIST.s.length]:LIST.l[i%LIST.l.length]}
const isLim=sid=>LIST.l.includes(sid);
const COST=5,GOES=3,DAILY=15;
/* the booths (each has one free practice go, given by Qubi) and the other pages Qubi's tour can follow a pupil into */
const BOOTHS=['pond','claw','ring','dip'],SIDE=[...BOOTHS,'book','board'];
/* Ring Toss and Lucky Dip register here from 25-carnival-stalls.js: {view, detour, solo} */
const STALLS={};

/* ---------- sounds (made in the browser; they follow the site's Sound settings) ---------- */
const sc=()=>{if(muted||VOL.s<=0)return null;const c=ac();return c?c:null};
const mid=m=>440*Math.pow(2,(m-69)/12);
function tn(c,f,t,d,type='square',v=.06){const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(sfxBus(c));o.start(t);o.stop(t+d+.05);return o}
function nz(c,t,d,f=900,v=.2){const n=c.createBufferSource(),buf=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),x=buf.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;
  n.buffer=buf;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=1.2;const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(bp).connect(g).connect(sfxBus(c));n.start(t)}
const SFX={
  quack(p=1){const c=sc();if(!c)return;const t=c.currentTime;[0,.22].forEach((dt,i)=>{const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';
    const f0=(i?440:500)*p;o.frequency.setValueAtTime(f0,t+dt);o.frequency.exponentialRampToValueAtTime(f0*.6,t+dt+.16);f.type='bandpass';f.frequency.value=900;f.Q.value=2.5;
    g.gain.setValueAtTime(.0001,t+dt);g.gain.linearRampToValueAtTime(.11,t+dt+.025);g.gain.exponentialRampToValueAtTime(.001,t+dt+.18);o.connect(f).connect(g).connect(sfxBus(c));o.start(t+dt);o.stop(t+dt+.2)})},
  splash(){const c=sc();if(c)nz(c,c.currentTime,.35,600,.08)},
  coin(){const c=sc();if(!c)return;const t=c.currentTime;tn(c,988,t,.08,'triangle',.05);tn(c,1319,t+.07,.25,'sine',.04)},
  tick(){const c=sc();if(c)tn(c,220,c.currentTime,.04,'triangle',.03)},
  clunk(){const c=sc();if(!c)return;const t=c.currentTime,o=tn(c,160,t,.18,'sine',.08);o.frequency.exponentialRampToValueAtTime(55,t+.18);nz(c,t,.08,1200,.04)},
  whirr:null,
  motor(on){if(on){const c=sc();if(!c||this.whirr)return;const o=c.createOscillator(),l=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=70;l.type='lowpass';l.frequency.value=280;g.gain.value=.03;o.connect(l).connect(g).connect(sfxBus(c));o.start();this.whirr=[o,g,c]}
    else if(this.whirr){const [o,g,c]=this.whirr;g.gain.setTargetAtTime(0,c.currentTime,.03);o.stop(c.currentTime+.2);this.whirr=null}},
  jingle(r){const c=sc();if(!c)return;const t=c.currentTime,seq={c:[72,76,79],r:[72,76,79,84],s:[72,76,79,84,88,91],l:[72,76,79,84,88,91,96],x:[67,72,76,79,84,88,91,96],i:[67,72,76,79,84,88,91,96]}[r]||[72,76,79];
    seq.forEach((m,i)=>{tn(c,mid(m),t+i*.11,.35,'triangle',.05);tn(c,mid(m+12),t+i*.11,.2,'sine',.015)});if(r!=='c')for(let i=0;i<4;i++)tn(c,1400+Math.random()*900,t+.4+i*.1,.15,'sine',.012)},
  right(){const c=sc();if(!c)return;const t=c.currentTime;[72,76,79].forEach((m,i)=>tn(c,mid(m),t+i*.09,.3,'sine',.08))},
  wrong(){const c=sc();if(!c)return;const t=c.currentTime;tn(c,330,t,.2,'sine',.06);tn(c,262,t+.15,.3,'sine',.05)},
  fanfare(){const c=sc();if(!c)return;[[72,.2],[76,.2],[79,.3],[84,1]].reduce((tt,[m,d])=>{tn(c,mid(m),tt,d+.1,'triangle',.05);tn(c,mid(m-12),tt,d+.1,'sine',.04);return tt+d},c.currentTime)}};
/* The carnival theme: an original oom-pah-pah waltz in 3/4, played gently on soft music-box sounds (calm audio: 132 beats a minute). The site's music player calls carnStep every 16th note. */
const WALTZ={mel:[[76,1],[79,1],[84,1],[84,2],[79,1],[83,1],[86,1],[89,1],[89,2],[86,1],[83,1],[81,1],[79,1],[77,1],[79,1],[83,1],[84,1],[79,1],[76,1],[72,3],
  [77,1],[81,1],[84,1],[84,2],[81,1],[79,1],[76,1],[72,1],[76,2],[79,1],[83,1],[86,1],[83,1],[79,2],[77,1],[76,1],[74,1],[72,1],[72,2],[0,1]],
  chords:['C','C','G','G','G','G','C','C','F','F','C','C','G','G','C','C'],CH:{C:[48,[60,64,67]],G:[43,[59,62,65]],F:[41,[60,65,69]]}};
WALTZ.at={};{let b=0;WALTZ.mel.forEach(([m,d])=>{if(m)WALTZ.at[b]=[m,d];b+=d});WALTZ.len=b}
window.carnStep=(S0,n,t)=>{if(n%4)return;const B=60/S0.bpm,beat=n/4,bar=Math.floor(beat/3)%16,b=beat%3,[root,ch]=WALTZ.CH[WALTZ.chords[bar]];
  if(b===0)mtone(t,midiF(bar%2?root+7:root),B*.9,'triangle',.09);else if(b===1)ch.forEach(m=>mtone(t,midiF(m),B*1.5,'triangle',.014));
  const e=WALTZ.at[beat%WALTZ.len];if(e){mtone(t,midiF(e[0]),B*e[1]*.9,'triangle',.05);mtone(t,midiF(e[0]+12),B*e[1]*.5,'sine',.008)}};

/* ---------- small helpers ---------- */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,RM?0:ms));
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function toast(t){document.querySelectorAll('.cv-toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='cv-toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2800)}
const API=()=>window.ARCB&&window.ARCB.carn;
const acc=()=>!!(API()&&window.ARCB.user);           /* signed in with Google: can earn and play */
const ready=()=>acc()&&!!myProfile();               /* ... and has a nickname for the Champions board */
const page=()=>{const h=location.hash.slice(1);return h.startsWith('carnival')?(h.split('/')[1]||'map'):null};
const go=h=>{location.hash=h};
/* Which side of the arcade the pupil used last (for the mystery story and the "play a game" button) */
const side=()=>LS.get('carnSide','pri');
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h==='secondary'||(GAMES[h]&&GAMES[h].sec))LS.set('carnSide','sec');else if(h===''||(GAMES[h]&&!GAMES[h].sec&&GAMES[h].level))LS.set('carnSide','pri')});
function toGames(){try{START_SEEN=true;sessionStorage.setItem('arcStart','1')}catch(e){}go(side()==='sec'?'#secondary':'#')}

/* ---------- the pupil's carnival data (wallet + stickers), cached for this visit ---------- */
const ST={w:null,owned:new Set(),fresh:new Set(),uid:null,loading:null,stars:null,busy:false};
async function load(force){if(!acc())return;const u=window.ARCB.user;if(ST.uid!==u){ST.uid=u;ST.w=null;ST.owned=new Set();ST.stars=null;force=true}
  if(ST.w&&!force)return;if(ST.loading)return ST.loading;
  ST.loading=(async()=>{try{const [w,s]=await Promise.all([API().wallet(),API().stickers()]);ST.w=w;ST.owned=new Set(s.map(x=>x.sid))}finally{ST.loading=null}})();return ST.loading}
async function reWallet(){try{ST.w=await API().wallet()}catch(e){}}
const W=()=>ST.w||{tokens:0,glitter:0,goesToday:0,free:{}};
const top3=extra=>[...ST.owned,...(extra?[extra]:[])].filter(x=>BY[x]).sort((a,b)=>RANK[BY[b].r]-RANK[BY[a].r]||S.indexOf(BY[a])-S.indexOf(BY[b])).slice(0,3);
/* free practice go: only during Qubi's tour, once per booth */
let freeKind=null;
const isFree=b=>!adminView()&&ready()&&freeKind===b&&!!ST.w&&!(ST.w.free||{})[b];
const canPay=()=>adminView()||ready()&&!!ST.w&&W().tokens>=COST&&W().goesToday<GOES;
const canGo=b=>isFree(b)||canPay();
/* one go: the server stamps the time, the time picks the sticker, then the prize is saved (new sticker, or 1 Glitter if it's a repeat) */
async function spend(booth){
  if(adminView())return {s:BY[pickSid(Date.now())],dup:false};  /* Admin view: a test go. Unlimited, no tokens, nothing saved */
  const free=isFree(booth);if(!free&&!canPay())return null;
  let g;try{g=await API().go(booth,free)}catch(e){console.warn(e);toast('Could not reach the carnival. Check your internet and try again.');await reWallet();return null}
  if(g.err){await reWallet();return null}
  if(free)freeKind=null;
  return claimGo(g.n,g.ms)}
async function claimGo(n,ms){const sid=pickSid(ms),dup=ST.owned.has(sid);
  for(let k=0;k<2;k++){try{await API().claim(n,sid,dup,top3(dup?null:sid),isLim(sid));break}catch(e){console.warn(e);if(k){toast('Your prize will be saved the next time you visit.');return {s:BY[sid],dup,unsaved:1}}await wait(800)}}
  if(!dup){ST.owned.add(sid);ST.fresh.add(sid)}await reWallet();return {s:BY[sid],dup}}
/* goes whose prize was never opened (the page closed during a go) */
async function pendingPrizes(){if(!ready())return;let p=[];try{p=await API().pending()}catch(e){return}
  p.sort((a,b)=>a.n-b.n);for(const x of p){const r=await claimGo(x.n,x.ms);if(r&&!r.unsaved)reveal(r.s,r.dup,'A prize from your last visit was waiting for you!')}}

/* ---------- page shell ---------- */
const V=()=>$('view');
function walletHTML(){const w=W();return `<span class="cv-wallet" title="Your tokens and Glitter"><span class="cv-pill" id="cvTok">${TOKEN}${w.tokens}</span><span class="cv-pill" id="cvGl">${GLITTER}${w.glitter}</span></span>`}
const goesHTML=()=>adminView()?'<span class="cv-goes">Admin: unlimited test goes</span>':`<span class="cv-goes">Goes today: ${Math.min(GOES,W().goesToday)} of ${GOES}</span>`;
function refreshWallet(){document.querySelectorAll('.cv-wallet').forEach(x=>x.outerHTML=walletHTML());document.querySelectorAll('.cv-goes').forEach(x=>x.outerHTML=goesHTML())}
function bump(id){const e=$(id);if(e){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}}
function guestBar(){if(!window.ARCB)return `<div class="cv-note">The carnival saves tokens and stickers on the class website only.</div>`;
  if(!acc())return `<div class="cv-guest"><span>Guests can look around, but only pupils who sign in earn tokens and win stickers.</span>${window.ARCB.canSignIn!==false?'<button class="btn sm cv-t" id="cvSign">☁️ Sign in with Google</button>':''}</div>`;
  if(!myProfile())return `<div class="cv-guest"><span>Pick a nickname first. It shows on the Sticker Champions board.</span><button class="btn sm cv-t" id="cvNick">Pick a nickname</button></div>`;return ''}
function wireGuest(){const a=$('cvSign');if(a)a.onclick=()=>playerPrompt(()=>carnivalRoute(location.hash.slice(1)));const b=$('cvNick');if(b)b.onclick=()=>playerPrompt(()=>carnivalRoute(location.hash.slice(1)))}
const odds=()=>`<div class="cv-odds">${[['c',70],['r',22],['s',7],['l',1]].map(([r,p])=>`<span class="cv-odd"><i class="cv-dot" style="background:${RCOL[r]}"></i>${r==='l'&&!evOn()?'Super rare':RNAME[r]} ${p}%</span>`).join('')}</div>`;
/* what to do when there are no goes or tokens left: never a dead end */
function outMsg(){if(adminView()||!ready()||!ST.w)return '';const noGoes=W().goesToday>=GOES,noTok=W().tokens<COST;if(!noGoes&&!noTok)return '';
  const head=noGoes?"<b>That's your 3 goes for today!</b> Your goes come back tomorrow.":`<b>You need ${COST} tokens for a go.</b> You have ${W().tokens}. Finish a game with at least 1 star to earn more.`;
  return `<span class="cv-outbox">${QB({})}<span>${head}<br>What would you like to do now?</span></span>
  <span class="cv-btns">${noGoes?'':'<button class="btn sm cv-r" data-cvgames>Play a game to earn tokens</button>'}<a class="btn sm cv-v" href="#carnival/book">See my sticker book</a><a class="btn sm cv-t" href="#carnival">Back to the carnival map</a>${noGoes?'<button class="btn sm" data-cvgames>Play more games</button>':''}</span>`}
document.addEventListener('click',e=>{if(e.target.closest('[data-cvgames]')){document.querySelectorAll('.cv-sheet').forEach(x=>x.remove());toGames()}});

/* ---------- the carnival map ---------- */
const DUCK=n=>`<svg viewBox="0 0 80 70" aria-hidden="true"><ellipse cx="40" cy="60" rx="30" ry="5" fill="#000" opacity=".12"/><path d="M10 40c0-12 14-16 26-14l10 2c2-14 22-16 24-2 1 6-3 10-6 12 6 2 8 8 4 14-6 8-20 10-34 10C18 62 10 52 10 40z" fill="#ffd23f" stroke="#16233a" stroke-width="2.5"/><path d="M70 27l9 2-9 4z" fill="#ff8a3d" stroke="#16233a" stroke-width="2"/><circle cx="62" cy="24" r="2.6" fill="#16233a"/><path d="M24 42q10 8 20 0" stroke="#16233a" stroke-width="2" fill="none"/><text x="34" y="54" text-anchor="middle" style="font:700 13px Fredoka,system-ui" fill="#16233a">${n}</text></svg>`;
function sign(x,y,t,c){const w=t.length*8.6+22;return `<g><rect x="${x-w/2}" y="${y-12}" width="${w}" height="24" rx="12" fill="${c}" stroke="#16233a" stroke-width="2.5"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="middle" style="font:700 14px Fredoka,ui-rounded,sans-serif" fill="#fff">${t}</text></g>`}
function tent(x,y,w,c1,label,lc){const h=w*.62,r=w*.42;let st='';for(let i=0;i<6;i++)st+=`<path d="M${x} ${y-h-r*.15}L${x-w/2+i*w/6} ${y-h+r*.35}L${x-w/2+(i+1)*w/6} ${y-h+r*.35}Z" fill="${i%2?'#fff':c1}" stroke="#16233a" stroke-width="2"/>`;
  return `<rect x="${x-w/2+4}" y="${y-h+r*.35}" width="${w-8}" height="${h-r*.35}" fill="#fff4e8" stroke="#16233a" stroke-width="2.5"/><rect x="${x-w*.14}" y="${y-h*.55}" width="${w*.28}" height="${h*.55}" rx="${w*.1}" fill="#16233a" opacity=".85"/>${st}<path d="M${x} ${y-h-r*.15}v-14" stroke="#16233a" stroke-width="2"/><path class="flag" d="M${x} ${y-h-r*.15-14}l14 4-14 5z" fill="${c1}" stroke="#16233a" stroke-width="1.5"/>${sign(x,y+14,label,lc||c1)}`}
function tree(x,y,r){return `<circle cx="${x}" cy="${y+r*.5}" r="${r*.9}" fill="#000" opacity=".08"/><circle cx="${x}" cy="${y}" r="${r}" fill="#3fae6a" stroke="#16233a" stroke-width="2"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.35}" fill="#6fcf8f"/>`}
const sparkle=(x,y,n)=>`<g class="clue" data-clue="${n}"><circle cx="${x}" cy="${y}" r="7" fill="#fff"/><path d="M${x} ${y-12}v24M${x-12} ${y}h24" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/></g>`;
/* little props in front of the Ring Toss and Lucky Dip tents (bottles and a small ball machine) */
const mapBottles=(x,y)=>[[-22,'#45d08a'],[-12,'#5aa9f0'],[12,'#ffb81f'],[22,'#ff7aa8']].map(([dx,c])=>`<path d="M${x+dx-3.5} ${y}v-9q0-3 2.5-4v-4h2v4q2.5 1 2.5 4v9z" fill="${c}" stroke="#16233a" stroke-width="1.3"/>`).join('')+`<ellipse cx="${x+22}" cy="${y-14}" rx="5" ry="1.8" fill="none" stroke="#ef5240" stroke-width="1.8"/>`;
const mapBarrel=(x,y)=>`<rect x="${x+13}" y="${y-9}" width="22" height="9" rx="2" fill="#2b3550" stroke="#16233a" stroke-width="1.3"/><circle cx="${x+24}" cy="${y-17}" r="9" fill="#e9f7ff" stroke="#16233a" stroke-width="1.3"/>${[[-4,-14,'#ef5240'],[3,-13,'#45d08a'],[0,-19,'#ffb81f'],[-3,-20,'#5aa9f0'],[4,-19,'#ff7aa8']].map(([dx,dy,c])=>`<circle cx="${x+24+dx}" cy="${y+dy-1}" r="2.6" fill="${c}"/>`).join('')}`;
function mapSVG(){
  let cabs='';for(let i=0;i<8;i++){const a=i*Math.PI/4,x=200+64*Math.cos(a),y=128+64*Math.sin(a);cabs+=`<line x1="200" y1="128" x2="${x}" y2="${y}" stroke="#16233a" stroke-width="2"/><g class="cab"><rect x="${x-9}" y="${y}" width="18" height="15" rx="5" fill="${['#ef5240','#ffb81f','#5f50ec','#0b968b'][i%4]}" stroke="#16233a" stroke-width="2"/></g>`}
  const ducks=[[60,300],[95,314],[118,296]].map(([x,y],i)=>`<g class="mduck" style="animation-delay:-${i*.5}s"><ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="#ffd23f" stroke="#16233a" stroke-width="1.8"/><circle cx="${x+8}" cy="${y-7}" r="5.5" fill="#ffd23f" stroke="#16233a" stroke-width="1.8"/><path d="M${x+13} ${y-7}l5 1-5 2z" fill="#ff8a3d"/></g>`).join('');
  let caps='';[[300,322,'#ef5240'],[314,326,'#0b968b'],[327,321,'#5f50ec'],[307,333,'#ffb81f'],[321,334,'#ff7aa8']].forEach(([x,y,c])=>caps+=`<circle cx="${x}" cy="${y}" r="6.5" fill="${c}" stroke="#16233a" stroke-width="1.5"/>`);
  let lights='';for(let i=0;i<=12;i++){const x=40+i*26.7,y=548+Math.sin(i/12*Math.PI)*-14;lights+=`<circle cx="${x}" cy="${y}" r="3.5" fill="${['#ffb81f','#ef5240','#45d08a','#5f50ec'][i%4]}" stroke="#16233a" stroke-width="1"/>`}
  return `<svg viewBox="0 0 400 600" role="group" aria-label="Carnival map">
  <defs><pattern id="cvgrass" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#9edcaa"/><path d="M8 12l2-5 2 5M28 30l2-5 2 5" stroke="#6cbf7f" stroke-width="1.5" fill="none"/></pattern></defs>
  <rect width="400" height="600" fill="url(#cvgrass)"/><rect x="6" y="6" width="388" height="588" rx="20" fill="none" stroke="#c9884e" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round"/>
  <g fill="none" stroke="#f3dfb4" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"><path d="M200 600V340"/><path d="M200 340L90 330"/><path d="M200 340L312 330"/><path d="M200 340V215"/><path d="M200 400L92 470"/><path d="M200 400L308 470"/><path d="M200 230L64 196"/><path d="M200 230L336 196"/></g>
  <circle cx="200" cy="345" r="50" fill="#f3dfb4"/><circle cx="200" cy="345" r="26" fill="#7cc9e8" stroke="#16233a" stroke-width="2.5"/><circle cx="200" cy="345" r="9" fill="#fff" opacity=".8"/>
  ${tree(28,40,18)}${tree(372,250,16)}${tree(26,400,15)}${tree(380,395,17)}${tree(140,262,12)}${tree(262,262,12)}${tree(30,560,14)}${tree(372,560,14)}${tree(330,40,13)}
  <g class="hot" data-act="clue1" tabindex="0" role="button" aria-label="Ferris wheel"><path d="M200 128L168 222M200 128L232 222" stroke="#16233a" stroke-width="5"/><rect x="156" y="216" width="88" height="10" rx="4" fill="#c9884e" stroke="#16233a" stroke-width="2"/>
    <g class="wheel"><circle cx="200" cy="128" r="64" fill="none" stroke="#16233a" stroke-width="4"/><circle cx="200" cy="128" r="56" fill="none" stroke="#ef5240" stroke-width="2" stroke-dasharray="6 5"/>${cabs}</g><circle cx="200" cy="128" r="8" fill="#ffb81f" stroke="#16233a" stroke-width="2.5"/>${sparkle(244,70,1)}</g>
  <g class="hot" data-act="ring" tabindex="0" role="button" aria-label="Ring Toss booth">${tent(62,182,72,'#0b968b','Ring Toss')}${mapBottles(62,182)}</g>
  <g class="hot" data-act="dip" tabindex="0" role="button" aria-label="Lucky Dip booth">${tent(338,182,72,'#ff7aa8','Lucky Dip','#d94f86')}${mapBarrel(338,182)}</g>
  <g class="hot" data-act="mystery" tabindex="0" role="button" aria-label="A small purple tent"><path d="M368 96L342 132h52z" fill="#5f50ec" stroke="#16233a" stroke-width="2.5"/><path d="M368 96v36" stroke="#ffb81f" stroke-width="2"/><path d="M362 132l6-14 6 14" fill="#16233a"/><circle cx="368" cy="92" r="4" fill="#ffb81f" stroke="#16233a" stroke-width="1.5"/><text x="380" y="114" style="font:700 12px Fredoka,sans-serif" fill="#ffd23f">?</text></g>
  ${tree(344,128,12)}
  <g class="hot" data-act="pond" tabindex="0" role="button" aria-label="Duck Pond booth"><ellipse cx="90" cy="306" rx="66" ry="36" fill="#4fb6d9" stroke="#16233a" stroke-width="3"/><ellipse cx="90" cy="304" rx="54" ry="26" fill="#7cd0ea"/><path d="M50 306q8-4 16 0M100 318q8-4 16 0" stroke="#fff" stroke-width="2" fill="none"/>${ducks}${sign(90,262,'Duck Pond','#0b968b')}</g>
  <g class="hot" data-act="claw" tabindex="0" role="button" aria-label="Claw Catcher booth"><rect x="282" y="276" width="62" height="86" rx="10" fill="#5f50ec" stroke="#16233a" stroke-width="3"/><rect x="290" y="288" width="46" height="52" rx="5" fill="#cdeefa" stroke="#16233a" stroke-width="2"/>
    <path d="M313 288v14M306 306l7-4 7 4" stroke="#16233a" stroke-width="2.5" fill="none" stroke-linecap="round"/>${caps}<circle cx="300" cy="350" r="4" fill="#ffb81f" stroke="#16233a" stroke-width="1.5"/><rect x="316" y="346" width="18" height="8" rx="3" fill="#ef5240" stroke="#16233a" stroke-width="1.5"/>${sign(313,262,'Claw Catcher','#5f50ec')}</g>
  <g class="hot" data-act="clue2" tabindex="0" role="button" aria-label="Popcorn cart"><rect x="128" y="392" width="40" height="32" rx="4" fill="#ef5240" stroke="#16233a" stroke-width="2.5"/><path d="M128 400h40" stroke="#fff" stroke-width="3" stroke-dasharray="6 4"/><path d="M124 392h48l-6-14h-36z" fill="#fff4e8" stroke="#16233a" stroke-width="2"/>
    <circle cx="140" cy="380" r="5" fill="#fff"/><circle cx="150" cy="376" r="5" fill="#fff"/><circle cx="158" cy="381" r="5" fill="#fff"/><circle cx="135" cy="428" r="5" fill="#16233a"/><circle cx="162" cy="428" r="5" fill="#16233a"/>${sparkle(172,372,3)}</g>
  <g class="hot" data-act="book" tabindex="0" role="button" aria-label="Sticker Book tent">${tent(88,486,92,'#ffb81f','Sticker Book','#d99400')}</g>
  <g class="hot" data-act="board" tabindex="0" role="button" aria-label="Champions stage"><rect x="270" y="450" width="26" height="32" fill="#c9d3d6" stroke="#16233a" stroke-width="2.5"/><rect x="296" y="434" width="26" height="48" fill="#ffb81f" stroke="#16233a" stroke-width="2.5"/><rect x="322" y="458" width="26" height="24" fill="#e0a070" stroke="#16233a" stroke-width="2.5"/>
    <text x="283" y="470" text-anchor="middle" style="font:700 14px Fredoka" fill="#16233a">2</text><text x="309" y="462" text-anchor="middle" style="font:700 16px Fredoka" fill="#16233a">1</text><text x="335" y="474" text-anchor="middle" style="font:700 13px Fredoka" fill="#16233a">3</text>
    <path d="M300 410h18v6a9 9 0 01-18 0z" fill="#ffd23f" stroke="#16233a" stroke-width="2"/><path d="M309 425v6M303 432h12" stroke="#16233a" stroke-width="2.5"/>${sign(309,496,'Champions','#ef5240')}</g>
  <g class="hot" data-act="clue0" tabindex="0" role="button" aria-label="Balloon seller"><g transform="translate(-36 0)"><path d="M262 520L250 470M262 520L266 462M262 520L280 474" stroke="#16233a" stroke-width="1.5"/>
    <ellipse cx="250" cy="462" rx="11" ry="13" fill="#ff7aa8" stroke="#16233a" stroke-width="2"/><ellipse cx="267" cy="452" rx="11" ry="13" fill="#45d08a" stroke="#16233a" stroke-width="2"/><ellipse cx="282" cy="466" rx="11" ry="13" fill="#5aa9f0" stroke="#16233a" stroke-width="2"/>
    <rect x="252" y="518" width="22" height="18" rx="4" fill="#5f50ec" stroke="#16233a" stroke-width="2"/>${sparkle(292,446,2)}</g></g>
  <path d="M30 548Q200 520 370 548" stroke="#16233a" stroke-width="1.5" fill="none"/>${lights}
  <rect x="120" y="566" width="14" height="34" fill="#ef5240" stroke="#16233a" stroke-width="2.5"/><rect x="266" y="566" width="14" height="34" fill="#ef5240" stroke="#16233a" stroke-width="2.5"/>
  <path d="M112 570Q200 528 288 570" stroke="#ef5240" stroke-width="22" fill="none"/><path d="M112 570Q200 528 288 570" stroke="#16233a" stroke-width="2" fill="none" transform="translate(0 -11)"/><path d="M112 570Q200 528 288 570" stroke="#16233a" stroke-width="2" fill="none" transform="translate(0 11)"/>
  <path id="cvarc" d="M120 572Q200 532 280 572" fill="none"/><text style="font:700 13px Fredoka,sans-serif;letter-spacing:2px" fill="#fff"><textPath href="#cvarc" startOffset="50%" text-anchor="middle">STICKER CARNIVAL</textPath></text></svg>`}
function mapView(){
  const ev=evOn()?`<div class="cv-event">${stickerSVG(BY['e-qubi'])}<div><b>Holiday Fair is on</b><span class="small">Until 7 Dec. The 1% slot gives Holiday Fair stickers.</span></div></div>`:'';
  V().innerHTML=`<div class="cv"><div class="gbar"><a class="back" href="#start">← Home</a><span class="row" style="gap:6px"><button class="btn sm" id="cvTourB">Tour</button><a class="btn sm" href="#carnival/book">Sticker book</a></span></div>
    ${guestBar()}${ev}<div id="cvNotice"></div>
    ${ready()?`<div class="cv-top">${walletHTML()}${goesHTML()}</div>`:''}
    <div class="cv-mapwrap"><div class="cv-bubble" id="cvBubble"></div><div class="cv-map" id="cvMap">${mapSVG()}</div></div>
    <p class="small muted" style="text-align:center">Tap a booth to visit it. Some things on the map might be hiding secrets…</p></div>`;
  wireGuest();$('cvTourB').onclick=()=>{SFX.tick();tourStart()};
  $('cvMap').querySelectorAll('.hot').forEach(g=>{const act=()=>mapAct(g.dataset.act);g.addEventListener('click',act);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act()}})});
  mapState();showNotice()}
function mapState(){const M=mys(),S2=STORY[M.lv],got=ST.owned.has(S2.prize),m=$('cvMap');if(!m)return;
  m.classList.toggle('started',!!M.started&&!got);m.querySelectorAll('[data-clue]').forEach(c=>c.style.display=M.started&&M.found[c.dataset.clue-1]?'none':'');
  const w=W();$('cvBubble').textContent=adminView()?'Admin view: every booth, sticker and story is open.':!ready()?'Tap a booth to look inside! Psst… Bobo the clown looks worried.':w.goesToday>=GOES?"You've used your 3 goes today. Visit your sticker book or the Champions stage, or play more games!":w.tokens<COST?`You need ${COST} tokens for a go. Finish a game to earn more!`:!M.started?'Tap a booth to play! Psst… Bobo the clown looks worried.':got?'Tap a booth to play!':M.found.every(Boolean)?'You found every clue! Go back to the purple tent.':`Clues found: ${M.found.filter(Boolean).length} of 3. Look for the sparkles!`}
function mapAct(a){
  if(tourEls&&tourList===TOUR&&SIDE.includes(a)&&DETOUR[a]){tourDetach();if(BOOTHS.includes(a))freeKind=a;if(a==='pond')SFX.quack();tourResume=tourI+1;tourList=DETOUR[a];go('#carnival/'+a);return}
  if(tourEls)tourEnd();
  if(SIDE.includes(a)){if(a==='pond')SFX.quack();go('#carnival/'+a);return}
  if(a==='mystery'){mysteryTent();return}
  if(a.startsWith('clue'))clueSpot(+a.slice(4))}
async function showNotice(){const N=ST.w&&ST.w.notice;const box=$('cvNotice');if(!N||!box)return;
  box.innerHTML=`<div class="cv-notice">${QB()}<span><b>${N.n>0?`Your teacher gave you +${N.n} token${N.n>1?'s':''}!`:`Your teacher took back ${-N.n} token${N.n<-1?'s':''}.`}</b><br><span class="small">"${esc(N.why)}"</span></span></div>`;
  if(N.n>0)SFX.coin();try{await API().clearNotice();ST.w.notice=null}catch(e){}}

/* ---------- reveal a sticker ---------- */
function reveal(s,dup,extra,preview,pay=false,more=0){if(adminView()&&!extra)preview=true;const w=document.createElement('div');w.className='cv-sheet';
  const ray=s.r!=='c'?`<svg viewBox="0 0 100 100" class="cv-burst" aria-hidden="true">${Array.from({length:12},(_,i)=>`<path d="M50 50L${50+60*Math.cos(i*Math.PI/6)} ${50+60*Math.sin(i*Math.PI/6)}L${50+60*Math.cos(i*Math.PI/6+.25)} ${50+60*Math.sin(i*Math.PI/6+.25)}z" fill="${RCOL[s.r]}"/>`).join('')}</svg>`:'';
  const last=!preview&&ready()&&ST.w&&W().goesToday>=GOES&&s.r!=='x'&&!extra;
  SFX.jingle(s.r);w.innerHTML=`<div role="dialog" aria-label="Your sticker">${extra?`<p class="small"><b>${esc(extra)}</b></p>`:''}<span class="cv-chip cv-r-${s.r}">${RNAME[s.r]}</span><div class="big${s.film?' full':''}${s.r==='i'?' rare':''}">${ray}<div style="position:relative${s.r==='i'?';height:100%':''}">${s.r==='i'?card3D(s):stickerSVG(s)}</div></div>${s.r==='i'?CARDTIP:''}<h3>${esc(s.name)}</h3>
    <p class="small muted">${preview?'This is what the pupil sees when they win it.':dup?'You already have this one, so it turns into <b>+1 Glitter</b>.':s.set==='film'?`${s.id==='mv-star'?'You unlocked all 8 music videos! This exclusive sticker is now in your sticker book.':s.id==='mv-duet'&&pay?'You unlocked the 8th video, Every Answer Leads to You! This full-art sticker is in your sticker book, with the Music Video Star sticker for unlocking all 8.':`You unlocked the music video ${s.film}! This sticker can only be won with that video. It is now in your sticker book.`}${more?` So ${more>1?`are ${more} stickers`:'is 1 sticker'} from your earlier videos.`:''}${pay?`</p><p style="display:flex;gap:8px;align-items:center;justify-content:center;margin:0;font:700 1.25rem var(--display)"><span style="width:30px;height:30px;display:grid">${TOKEN}</span>+20 tokens`:''}`:s.set==='show'?'Your light show has all 20 lights! This sticker is now in your sticker book.':s.r==='x'?'Exclusive sticker! You can only win this one by solving the hidden story.':s.r==='l'?'Holiday Fair limited sticker! It can only be won until 7 Dec.':'New sticker! It is now in your sticker book.'}</p>
    ${last?'<p class="small"><b>That was your last go for today.</b></p><div class="cv-btns"><a class="btn sm cv-v" href="#carnival/book">See my sticker book</a><a class="btn sm cv-t" href="#carnival">Back to the map</a></div>':'<button class="btn cv-t" style="margin-top:6px">Nice!</button>'}</div>`;
  document.body.appendChild(w);cardSpin(w);const close=()=>{w.remove();tourAfterReveal()};w.querySelectorAll('button:not(.cv-3d),a').forEach(b=>b.addEventListener('click',close));w.onclick=e=>{if(e.target===w)close()};const f=w.querySelector('button:not(.cv-3d),a');if(f)f.focus()}

/* ---------- Duck Pond ---------- */
let quackT=null;
function boothNote(booth,extra){return adminView()?'<b>Admin test goes.</b> Play as often as you like. No tokens are used and no stickers are saved. Switch to Student view for real goes.':isFree(booth)?`<b>Practice go!</b> This one is free: no tokens, and it doesn't count toward your 3 goes.`:!ready()?'Sign in and pick a nickname to play.':outMsg()||`Each go costs <b>${COST} tokens</b>. You have ${W().tokens}. ${extra}`}
function pondView(){
  V().innerHTML=`<div class="cv"><div class="gbar"><a class="back" href="#carnival">← Carnival map</a>${ready()?walletHTML():''}</div>${guestBar()}
    <div class="cv-card"><div class="cv-awn"></div><div class="cv-split"><h2>Duck Pond</h2>${ready()?goesHTML():''}</div>
    <p class="small muted">Tap a duck. Every duck has a sticker under it.</p><div class="cv-pond" id="cvPond"></div>${odds()}<p class="cv-note" id="cvPondNote"></p></div></div>`;
  wireGuest();pondDraw();clearInterval(quackT);quackT=setInterval(()=>{if(page()!=='pond')return clearInterval(quackT);if(Math.random()<.5)SFX.quack(.9+Math.random()*.3)},4500)}
function pondDraw(){const can=canGo('pond')&&!ST.busy,nums=[3,7,12,16,21];
  $('cvPond').innerHTML=nums.map((n,i)=>`<button class="cv-duck" style="top:${i%2?118:28}px;animation-duration:${11+i*1.7}s;animation-delay:-${i*2.3}s" aria-label="Duck ${n}" ${can?'':'disabled'}>${DUCK(n)}</button>`).join('');
  $('cvPond').querySelectorAll('.cv-duck').forEach(d=>d.onclick=()=>pick(d));
  const shut=!!outMsg()&&!isFree('pond');$('cvPond').classList.toggle('closed',shut||!(ready()||adminView()));$('cvPondNote').classList.toggle('out',shut);$('cvPondNote').innerHTML=boothNote('pond','Every go gives a sticker, and a repeat becomes 1 Glitter.')}
async function pick(d){if(ST.busy||!canGo('pond'))return;ST.busy=true;tourHide(true);
  $('cvPond').querySelectorAll('.cv-duck').forEach(x=>x.disabled=true);d.classList.add('picked');SFX.quack(1.1);setTimeout(()=>SFX.splash(),250);
  const [res]=await Promise.all([spend('pond'),wait(650)]);ST.busy=false;refreshWallet();bump('cvTok');
  if(page()==='pond')pondDraw();if(res)reveal(res.s,res.dup);else tourHide(false)}

/* ---------- Claw Catcher ---------- */
const CAPC=['#ef5240','#0b968b','#5f50ec','#ffb81f','#ff7aa8','#45d08a','#5aa9f0'];
let clawX=55,moveT=null;
const clawHead=()=>`<svg viewBox="0 0 56 46" aria-hidden="true"><rect x="16" y="0" width="24" height="12" rx="4" fill="#7a8aa0" stroke="#16233a" stroke-width="2.5"/><g class="prong l"><path d="M20 10L8 30l8 12" fill="none" stroke="#16233a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 10L8 30l8 12" fill="none" stroke="#c9d3d6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g class="prong r"><path d="M36 10l12 20-8 12" fill="none" stroke="#16233a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 10l12 20-8 12" fill="none" stroke="#c9d3d6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
function fillCaps(){const box=$('cvCaps');if(!box)return;for(let i=box.children.length;i<9;i++){const c=document.createElement('div');c.className='cv-capsule';c.style.setProperty('--cc',CAPC[Math.floor(Math.random()*CAPC.length)]);
  c.style.left=(26+((i*37)%64)+Math.random()*4)+'%';c.style.top=(i%2?250:212)+Math.random()*8+'px';box.appendChild(c)}}
function clawView(){
  V().innerHTML=`<div class="cv"><div class="gbar"><a class="back" href="#carnival">← Carnival map</a>${ready()?walletHTML():''}</div>${guestBar()}
    <div class="cv-card"><div class="cv-awn" style="--a:var(--violet)"></div><div class="cv-split"><h2>Claw Catcher</h2>${ready()?goesHTML():''}</div>
    <p class="small muted">Hold the arrows to move the claw, then press Drop. The claw always catches a capsule.</p>
    <div class="cv-cab"><div class="cv-marq">CLAW CATCHER</div><div class="cv-glass" id="cvGlass"><div class="cv-rail"></div><div class="cv-claw open" id="cvClaw"><div class="cv-cable" id="cvCable"></div><div class="cv-head" id="cvHead">${clawHead()}</div></div><div class="cv-chute"><span>PRIZE</span></div><div id="cvCaps"></div></div>
    <div class="cv-ctrls"><button class="cv-cbtn" id="cvL" aria-label="Move left">◀</button><button class="cv-cbtn drop" id="cvD">DROP</button><button class="cv-cbtn" id="cvR" aria-label="Move right">▶</button></div></div>
    ${odds()}<p class="cv-note" id="cvClawNote"></p></div></div>`;
  wireGuest();fillCaps();placeClaw();clawUI();
  [['cvL',-1],['cvR',1]].forEach(([id,d])=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();if(b.setPointerCapture)b.setPointerCapture(e.pointerId);moveStart(d)});['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,moveStop))});
  $('cvD').onclick=drop}
const placeClaw=()=>{const c=$('cvClaw');if(c)c.style.left=clawX+'%'};
function clawUI(){if(!$('cvD'))return;const can=canGo('claw')&&!ST.busy;$('cvD').disabled=!can;['cvL','cvR'].forEach(id=>$(id).disabled=ST.busy);
  const n=$('cvClawNote');n.classList.toggle('out',!!outMsg()&&!isFree('claw'));n.innerHTML=boothNote('claw','Same odds as the Duck Pond.')}
function moveStart(dir){if(ST.busy)return;SFX.motor(true);clearInterval(moveT);moveT=setInterval(()=>{clawX=Math.max(22,Math.min(90,clawX+dir*1.2));placeClaw()},30)}
function moveStop(){clearInterval(moveT);SFX.motor(false)}
document.addEventListener('keydown',e=>{if(page()!=='claw'||ST.busy||document.querySelector('.cv-sheet'))return;if(e.key==='ArrowLeft'){clawX=Math.max(22,clawX-3);placeClaw();SFX.tick()}if(e.key==='ArrowRight'){clawX=Math.min(90,clawX+3);placeClaw();SFX.tick()}});
async function drop(){if(ST.busy||!canGo('claw'))return;ST.busy=true;clawUI();tourHide(true);
  const prize=spend('claw');
  const glass=$('cvGlass'),cx=clawX/100*glass.clientWidth,caps=[...$('cvCaps').children];
  let best=caps[0],bd=1e9;caps.forEach(c=>{const d=Math.abs(c.offsetLeft+21-cx)+(c.offsetTop<230?0:12);if(d<bd){bd=d;best=c}});
  const claw=$('cvClaw'),cable=$('cvCable');
  SFX.motor(true);cable.style.height=Math.max(60,best.offsetTop-48)+'px';await wait(1000);SFX.motor(false);
  claw.classList.remove('open');SFX.clunk();await wait(350);
  best.classList.add('held');best.style.left='7px';best.style.top='30px';$('cvHead').appendChild(best);
  SFX.motor(true);cable.style.height='24px';await wait(1000);
  claw.classList.add('slow');clawX=12;placeClaw();await wait(950);SFX.motor(false);claw.classList.remove('slow');
  claw.classList.add('open');SFX.clunk();best.classList.add('fall');best.style.top='300px';await wait(500);best.remove();
  const res=await prize;ST.busy=false;refreshWallet();bump('cvTok');if(page()==='claw'){fillCaps();clawUI()}if(res)reveal(res.s,res.dup);else tourHide(false)}

/* ---------- the hidden maths stories ---------- */
const STORY={
  pri:{title:"Bobo's Lost Golden Ticket",prize:'my-ticket',intro:"Bobo the clown has lost the Golden Ticket! He remembers three places he visited today: the balloon seller, the Ferris wheel and the popcorn cart. Each one left a maths clue. Find the sparkles on the map and solve all three to open his treasure chest.",
    clues:[{where:'Balloon seller',q:'The balloon seller had 48 balloons and sold 3/4 of them. How many balloons are left?',a:12,unit:'balloons',hint:'Find 1/4 of 48 first.'},
      {where:'Ferris wheel',q:'The Ferris wheel has 8 cabins spaced equally around the circle. What is the angle between two cabins next to each other?',a:45,unit:'°',hint:'A full turn is 360°.'},
      {where:'Popcorn cart',q:'Popcorn costs $2.50 a bag. Bobo paid with a $10 note and got $2.50 change. How many bags did he buy?',a:3,unit:'bags',hint:'First work out how much he spent.'}]},
  sec:{title:"The Ringmaster's Vault",prize:'my-key',intro:"The Ringmaster has locked the prize vault and hidden the three-number code in riddles around the fair: at the balloon seller, the Ferris wheel and the popcorn cart. Find the sparkles on the map and crack all three to open the vault.",
    clues:[{where:'Balloon seller',q:'Balloon tickets are numbered. The winning ticket is the smallest prime number greater than 50. What is it?',a:53,unit:'',hint:'51 = 3 × 17. Check the next few numbers.'},
      {where:'Ferris wheel',q:'The Ferris wheel has a diameter of 14 m. How far does one cabin travel in one full turn? Use π = 22/7.',a:44,unit:'m',hint:'Circumference = π × diameter.'},
      {where:'Popcorn cart',q:'The price of a bag of popcorn went up from $4 to $5. What is the percentage increase?',a:25,unit:'%',hint:'Increase ÷ original price × 100%.'}]}};
const unitOf=c=>c.unit==='°'||c.unit==='%'?c.unit:c.unit?' '+c.unit:'';
function mys(){const M=LS.get('carnMys',null);if(M&&STORY[M.lv]&&Array.isArray(M.found))return M;return {lv:side(),started:0,found:[0,0,0]}}
const mysSave=M=>LS.set('carnMys',M);
function sheet(html){const w=document.createElement('div');w.className='cv-sheet';w.innerHTML=`<div role="dialog" class="mys">${html}</div>`;document.body.appendChild(w);
  const close=()=>{w.remove();if(page()==='map')mapState()};w.onclick=e=>{if(e.target===w)close()};w.querySelectorAll('[data-x]').forEach(b=>b.onclick=close);return [w,close]}
const clueBoxes=M=>`<div class="cv-clues">${STORY[M.lv].clues.map((c,i)=>`<span class="${M.found[i]?'ok':''}">${M.found[i]?c.a:'?'}</span>`).join('')}</div>`;
const lvPick=M=>`<p class="small muted" style="text-align:center">Want the other story? <button class="btn sm" data-lvp="${M.lv==='pri'?'sec':'pri'}">Try the ${M.lv==='pri'?'Secondary':'Primary'} story</button></p>`;
function bindLv(w){w.querySelectorAll('[data-lvp]').forEach(b=>b.onclick=()=>{mysSave({lv:b.dataset.lvp,started:1,found:[0,0,0]});w.remove();mysteryTent()})}
function mysteryTent(){const M=mys(),S2=STORY[M.lv],P=BY[S2.prize];SFX.tick();
  if(ST.owned.has(S2.prize)&&!adminView()){const [w]=sheet(`<h3>${S2.title}</h3><p>You already solved this mystery and won the <b>${esc(P.name)}</b>. A new story arrives with a later event.</p><div style="width:110px;margin:0 auto">${stickerSVG(P)}</div>${lvPick(M)}<button class="btn" data-x>Close</button>`);bindLv(w);return}
  if(M.started&&M.found.every(Boolean)){openChest();return}
  const [w]=sheet(`<span class="cv-chip cv-r-x" style="align-self:center">Hidden story</span><h3>${S2.title}</h3><p>${S2.intro}</p>
    <p class="small muted">Prize: an exclusive <b>${esc(P.name)}</b> sticker you can't win anywhere else. No tokens needed.</p>${clueBoxes(M)}${lvPick(M)}
    ${adminView()?'<button class="btn" id="cvSkip">Admin: open the chest now</button>':''}<button class="btn cv-v" data-x>${M.started?'Keep looking':"I'll find the clues!"}</button>`);
  if(adminView())w.querySelector('#cvSkip').onclick=()=>{mysSave({lv:M.lv,started:1,found:[1,1,1]});w.remove();openChest()};
  if(!M.started){M.started=1;mysSave(M)}bindLv(w)}
function clueSpot(i){const M=mys(),S2=STORY[M.lv],c=S2.clues[i],look=['The balloon seller','The Ferris wheel','The popcorn cart'][i];
  if(!M.started||ST.owned.has(S2.prize)&&!adminView()){SFX.tick();toast(ST.owned.has(S2.prize)?`${look} waves at you.`:`${look} looks busy today.`);return}
  if(M.found[i]){toast(`You already solved this clue: ${c.a}${unitOf(c)}`);return}
  SFX.right();
  const [w,close]=sheet(`<span class="cv-chip cv-r-x" style="align-self:center">Clue ${i+1} of 3 · ${c.where}</span><h3>A note!</h3><p>${c.q}</p>
    <label class="small" for="cvAns"><b>Your answer${c.unit?' ('+c.unit+')':''}</b></label><input id="cvAns" inputmode="decimal" autocomplete="off">
    <p class="small" id="cvFb" aria-live="polite"></p><button class="btn cv-v" id="cvChk">Check</button><button class="btn" data-x>Later</button>`);
  const inp=w.querySelector('#cvAns');setTimeout(()=>inp.focus(),50);let tries=0;
  const check=()=>{const v=parseFloat(inp.value.replace(/[^0-9.\-]/g,''));if(isNaN(v))return;
    if(Math.abs(v-c.a)<1e-9){SFX.right();M.found[i]=1;mysSave(M);w.querySelector('#cvFb').innerHTML=`<b style="color:var(--good)">Correct!</b> You found clue ${i+1}.`;
      const b=w.querySelector('#cvChk');b.textContent=M.found.every(Boolean)?'Go to the purple tent':'Find the next clue';b.onclick=close}
    else{tries++;SFX.wrong();w.querySelector('#cvFb').innerHTML=`<b style="color:var(--bad)">Not quite.</b> ${tries>1?'Hint: '+c.hint:'Try again!'}`}};
  w.querySelector('#cvChk').onclick=check;inp.addEventListener('keydown',e=>{if(e.key==='Enter')check()})}
const chestSVG=()=>`<svg viewBox="0 0 140 120" class="cv-chest" id="cvChest" aria-hidden="true"><rect x="16" y="56" width="108" height="56" rx="8" fill="#c9884e" stroke="#16233a" stroke-width="3"/><rect x="16" y="56" width="108" height="12" fill="#a86a35" stroke="#16233a" stroke-width="2"/><rect x="62" y="64" width="16" height="20" rx="3" fill="#ffd23f" stroke="#16233a" stroke-width="2"/><g class="lid"><path d="M16 58V40a20 20 0 0120-20h68a20 20 0 0120 20v18z" fill="#d9965a" stroke="#16233a" stroke-width="3"/><path d="M40 20v38M100 20v38" stroke="#16233a" stroke-width="2"/></g></svg>`;
function openChest(){const M=mys(),S2=STORY[M.lv],P=BY[S2.prize];
  const [w]=sheet(`<h3>${S2.title}</h3><p>You have all three numbers. Enter them on the lock!</p>${clueBoxes(M)}${chestSVG()}
    ${ready()?'':`<p class="small"><b>${acc()?'Pick a nickname':'Sign in with Google'} to keep the prize.</b> You can still open the chest.</p>`}<button class="btn cv-v" id="cvOpen">Open it</button>`);
  w.querySelector('#cvOpen').onclick=async()=>{w.querySelector('#cvOpen').disabled=true;SFX.clunk();await wait(300);w.querySelector('#cvChest').classList.add('opened');SFX.fanfare();
    let saved=false;const adm=adminView();if(!adm&&ready()&&!ST.owned.has(P.id)){try{await API().special(P.id,'mystery',{ans:S2.clues.map(c=>c.a)},top3(P.id));ST.owned.add(P.id);ST.fresh.add(P.id);saved=true}catch(e){console.warn(e)}}
    await wait(900);w.remove();reveal(P,false,!adm&&ready()&&!saved&&!ST.owned.has(P.id)?'The prize could not be saved just now. Open the chest again later.':'',!ready());if(page()==='map')mapState()}}

/* ---------- sticker book ---------- */
const mastHow=sid=>'3 stars on '+(sid==='m-prime'?'Challenge':'Hard')+' in: '+MAST[sid].map(g=>GAMES[g]?GAMES[g].title:g).join(', ');
async function bookView(){
  if(ready()&&!ST.stars)API().myStars().then(r=>{ST.stars=r;if(page()==='book')bookDraw()}).catch(()=>{});
  V().innerHTML=`<div class="cv"><div class="gbar"><a class="back" href="#carnival">← Carnival map</a><a class="btn sm" href="#carnival/board">🏆 Champions</a></div>${guestBar()}
    <div class="cv-card"><div class="cv-split"><h2>My sticker book</h2><b id="cvBookN"></b></div><div class="cv-meter"><i id="cvBookM"></i></div>
    ${ready()?`<div class="cv-split"><span class="small">Repeats turn into Glitter. 10 Glitter swaps for any common or rare sticker you don't have.</span><button class="btn sm cv-v" id="cvSwap"></button></div>`:''}</div>
    <div id="cvSets" class="cv"></div></div>`;
  wireGuest();bookDraw()}
function mastReady(sid){if(!ST.stars)return null;return MAST[sid].map(g=>{const r=ST.stars.find(x=>x.game===g&&x.diff==='hard');return r?r.id:null})}
function bookDraw(){if(!$('cvSets'))return;const adm=adminView(),won=ST.owned,own=adm?new Set(S.map(s=>s.id)):won,list0=S,have=list0.filter(s=>won.has(s.id)).length;
  $('cvBookN').textContent=adm?`Admin: all ${list0.length} shown, ${have} won`:`${have} of ${list0.length}`;$('cvBookM').style.width=(have/list0.length*100)+'%';
  const sw=$('cvSwap');if(sw){sw.disabled=W().glitter<10;sw.textContent=W().glitter>=10?'Swap 10 Glitter':`${W().glitter} of 10 Glitter`;sw.onclick=swapPick}
  $('cvSets').innerHTML=SETS().map(([k,n,r])=>{const list=S.filter(s=>s.set===k),h=list.filter(s=>own.has(s.id)).length;
    let extra='';
    if(k==='mastery'&&ready())extra=list.filter(s=>!own.has(s.id)).map(s=>{const p=mastReady(s.id),done=p?p.filter(Boolean).length:0,all=MAST[s.id].length;
      return `<div class="cv-mrow">${stickerSVG(s)}<span class="small"><b>${esc(s.name)}</b><br>${esc(mastHow(s.id))}${p?`<br>${done} of ${all} done`:''}</span>${p&&done===all?`<button class="btn sm cv-t" data-claim="${s.id}">Claim it!</button>`:'<span></span>'}</div>`}).join('');
    return `<div class="cv-card"><div class="cv-split"><h3>${n}</h3><span class="cv-chip cv-r-${r}">${k==='film'?'':RNAME[r]+' · '}${h}/${list.length}</span></div>
      ${k==='holiday'&&!evOn()?'<p class="small muted"><i>This event has ended. Its stickers stay in your book but can no longer be won.</i></p>':''}
      <div class="cv-grid">${list.map(s=>`<button class="cv-slot ${own.has(s.id)?'':'miss'}" data-id="${s.id}">${stickerSVG(s)}<span>${own.has(s.id)?esc(s.name):'?'}</span>${ST.fresh.has(s.id)?'<b class="cv-chip cv-r-l cv-new">New</b>':''}</button>`).join('')}</div>${extra}</div>`}).join('');
  $('cvSets').querySelectorAll('.cv-slot').forEach(b=>b.onclick=()=>detail(BY[b.dataset.id],own.has(b.dataset.id)));
  $('cvSets').querySelectorAll('[data-claim]').forEach(b=>b.onclick=()=>claimMastery(b.dataset.claim,b));
  ST.fresh.clear()}
async function claimMastery(sid,b){const p=mastReady(sid);if(!p||p.some(x=>!x))return;b.disabled=true;
  try{await API().special(sid,'mastery',{proof:p},top3(sid));ST.owned.add(sid);ST.fresh.add(sid);SFX.fanfare();reveal(BY[sid],false,'Mastery sticker earned!');bookDraw()}
  catch(e){console.warn(e);b.disabled=false;toast('That did not save. Try again in a moment.')}}
/* Drone Dive calls filmPrizes with the ids of this pupil's saved games, one for each unlocked video (at most 8). It saves every sticker those videos have earned and, with all 8,
   Music Video Star and 20 tokens (saved together, once). One pop-up shows the newest. FILMST.own = the film stickers in the book. Returns 'ok', 'nick' or 'error'. */
window.FILMST={own:new Set()};window.FILMV=FILMV;window.filmStickerArt=sid=>stickerSVG(BY[sid]);window.filmStickerShow=sid=>{css();detail(BY[sid],true)};let filmBusy=null;
window.filmPrizes=ids=>filmBusy=filmBusy||(async()=>{const got=[],star='mv-star',keep=sid=>{ST.owned.add(sid);ST.fresh.add(sid);got.push(sid)};let paid=false,r='ok';
  try{if(!acc())return 'error';if(!ready())return 'nick';css();await load(true);
    if(ids.length>=8&&!(ST.owned.has(star)&&ST.w&&ST.w.film)){const had=ST.owned.has(star);ST.w=await API().filmStar(star,ids.slice(0,8),had,top3(had?null:star));paid=true;if(!had)keep(star)}
    for(let i=0;i<Math.min(8,ids.length);i++){const sid=FILMV[i][0];if(!ST.owned.has(sid)){await API().special(sid,'film',{proof:ids.slice(0,i+1)},top3(sid));keep(sid)}}
  }catch(e){console.warn(e);r='error'}
  FILMST.own=new Set([...ST.owned].filter(x=>BY[x]&&BY[x].set==='film'));
  if(got.length||paid){const sid=got[got.length-1]||star,s=BY[sid];SFX.fanfare();reveal(s,false,sid===star||paid?'Achievement unlocked!':s.r==='i'?'Rare sticker unlocked!':'New sticker!',false,paid,got.filter(x=>x!==sid&&x!==star).length);
    if(paid)for(let i=0;i<4;i++)setTimeout(()=>SFX.coin(),RM?0:900+i*140);document.querySelectorAll('.cv-earn a.btn').forEach(a=>a.textContent=`🎪 Carnival (${W().tokens})`)}
  return r})().finally(()=>{filmBusy=null});
/* Cut, Touch or Miss calls showPrize with the ids of 3 saved games when all 20 lights are won */
window.SHOWST={own:false};window.showPrize=async ids=>{const sid='cm-show';try{if(!acc())return 'error';if(!ready())return 'nick';css();await load(true);
    if(!ST.owned.has(sid)){await API().special(sid,'show',{proof:ids},top3(sid));ST.owned.add(sid);ST.fresh.add(sid);SFX.fanfare();reveal(BY[sid],false,'Achievement unlocked!')}
    SHOWST.own=true;return 'ok'}catch(e){console.warn(e);return 'error'}};
function detail(s,have){const w=document.createElement('div');w.className='cv-sheet';
  const where=s.set==='mastery'?`Earned by: ${mastHow(s.id)}.`:s.how?`Earned by: ${s.how}.`:s.set==='holiday'?(evOn()?'Limited: 1% chance at any booth until 7 Dec.':'From the Holiday Fair 2026. No longer available.'):`Any booth · ${RNAME[s.r]} (${({c:70,r:22,s:7})[s.r]}% for this rarity)`;
  w.innerHTML=`<div role="dialog" aria-label="${esc(s.name)}"><span class="cv-chip cv-r-${s.r}">${RNAME[s.r]}</span><div class="big${s.film?' full':''}${s.r==='i'?' rare':''}" style="${have?'':'filter:grayscale(1) opacity(.35)'}">${have&&s.r==='i'?card3D(s):stickerSVG(s)}</div>${have&&s.r==='i'?CARDTIP:''}<h3>${have?esc(s.name):'Not collected yet'}</h3><p class="small muted">${esc(where)}</p><button class="btn">Close</button></div>`;
  document.body.appendChild(w);cardSpin(w);const close=()=>w.remove(),x=w.querySelector('.btn');x.onclick=close;w.onclick=e=>{if(e.target===w)close()};x.focus({preventScroll:true})}
function swapPick(){const miss=S.filter(s=>(s.r==='c'||s.r==='r')&&s.set!=='film'&&!ST.owned.has(s.id));if(!miss.length)return toast('You have every common and rare sticker from the booths!');
  const w=document.createElement('div');w.className='cv-sheet';
  w.innerHTML=`<div role="dialog" aria-label="Pick a sticker"><h3>Pick one to swap for</h3><p class="small muted">Costs 10 Glitter.</p><div class="cv-grid" style="width:100%;max-height:50vh;overflow:auto">${miss.map(s=>`<button class="cv-slot" data-id="${s.id}">${stickerSVG(s)}<span>${esc(s.name)}</span></button>`).join('')}</div><button class="btn" data-x>Cancel</button></div>`;
  document.body.appendChild(w);const close=()=>w.remove();w.querySelector('[data-x]').onclick=close;w.onclick=e=>{if(e.target===w)close()};
  w.querySelectorAll('.cv-slot').forEach(b=>b.onclick=async()=>{if(W().glitter<10)return;w.querySelectorAll('.cv-slot').forEach(x=>x.disabled=true);const sid=b.dataset.id;
    try{await API().swap(sid,top3(sid));ST.owned.add(sid);ST.fresh.add(sid);await reWallet();close();SFX.jingle(BY[sid].r);toast(BY[sid].name+' added to your book!');bookDraw()}
    catch(e){console.warn(e);close();toast('The swap did not save. Try again in a moment.')}})}

/* ---------- Sticker Champions ---------- */
let bf='all',boardRows=null;
function boardView(){const me=arcMe()||{};
  V().innerHTML=`<div class="cv"><div class="gbar"><a class="back" href="#carnival">← Carnival map</a><a class="btn sm" href="#carnival/book">My sticker book</a></div>
    <div class="cv-card"><h2>🏆 Sticker Champions</h2><p class="small muted">Ranked by how many different stickers you own. Ties go to whoever got there first. Tokens are never shown here.</p>
    <div class="cv-tabs" id="cvBF"></div><div id="cvBList"><p>Loading…</p></div></div>
    <p class="small" style="text-align:center"><a href="#leaderboard">See each game's leaderboard →</a></p></div>`;
  const tabs=[['all','Everyone'],...(me.cls?[['cls','My class ('+esc(me.cls)+')']]:[]),...(evOn()?[['ev','Holiday Fair']]:[])];if(!tabs.some(t=>t[0]===bf))bf='all';
  $('cvBF').innerHTML=tabs.map(([v,l])=>`<button aria-pressed="${v===bf}" data-v="${v}">${l}</button>`).join('');
  $('cvBF').querySelectorAll('button').forEach(b=>b.onclick=()=>{bf=b.dataset.v;$('cvBF').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));SFX.tick();boardDraw()});
  if(!API()){$('cvBList').innerHTML='<p>The Champions board is only available on the class website.</p>';return}
  API().board().then(r=>{boardRows=r;boardDraw()}).catch(()=>{$('cvBList').innerHTML='<p>Could not load the board. Check your internet connection.</p>'})}
const AVC=['var(--teal)','var(--tomato)','var(--violet)','#d99400'];
function boardDraw(){if(!boardRows||!$('cvBList'))return;const me=arcMe()||{};
  let rows=boardRows.filter(r=>r.nick&&!isBadNick(r.nick));
  if(bf==='cls')rows=rows.filter(r=>r.cls===me.cls);if(bf==='ev')rows=rows.filter(r=>r.ev>0);
  rows.sort((a,b)=>bf==='ev'?(b.ev-a.ev||a.t-b.t):(b.count-a.count||a.t-b.t));rows=rows.slice(0,50);
  const isMe=r=>myProfile()&&r.nick===me.nick&&(r.cls||'')===(me.cls||'');
  $('cvBList').innerHTML=rows.length?rows.map((r,i)=>`<div class="cv-brow ${isMe(r)?'me':''}"><span class="cv-rank ${i<3?'m':''}" style="${i<3?'background:'+['#ffb81f','#c9d3d6','#e0a070'][i]:''}">${i+1}</span><span class="cv-ava" style="background:${AVC[i%4]}">${esc(safeNick(r.nick)[0]||'?')}</span>
    <div class="cv-who"><b>${esc(safeNick(r.nick))}${isMe(r)?' (you)':''}</b><span class="small muted">${esc(isBadNick(r.cls)?'':r.cls||'')}</span><div class="cv-mini">${(r.top||[]).filter(x=>BY[x]).map(x=>stickerSVG(BY[x])).join('')}</div></div>
    <span class="cv-count">${bf==='ev'?r.ev:r.count}<small>${bf==='ev'?'limited':'stickers'}</small></span></div>`).join('')+(bf==='ev'?'<p class="small muted" style="padding-top:8px">During an event, this tab is a fresh race for the limited stickers.</p>':'')
    :'<p>No stickers collected yet. Be the first! Finish a game, then visit any booth at the carnival.</p>'}

/* ---------- staff only: what pupils see in the hidden stories, with the answers ---------- */
function previewView(){const u=window.ARCB&&window.ARCB.user;
  if(!(u&&u.staff)){V().innerHTML=`<div class="cv"><div class="gbar"><a class="back" href="#carnival">← Carnival map</a></div><div class="cv-card"><p>This page is for teachers. Sign in with your teacher account to see it.</p></div></div>`;return}
  V().innerHTML=`<div class="cv"><div class="gbar"><a class="back" href="#carnival">← Carnival map</a><a class="btn sm" href="dashboard.html">🛠 Tracker</a></div><h2>Mystery prize preview</h2>
    <p class="small muted">What pupils see in the hidden carnival story, with the answers. Pupils get the story for the side of the arcade they used last (Primary or Secondary), and can switch to the other one.</p>
    ${['pri','sec'].map(lv=>{const S2=STORY[lv],P=BY[S2.prize];return `<div class="cv-mcard cv-card"><div class="cv-mtop">${stickerSVG(P)}<div><span class="cv-chip cv-r-x">${lv==='pri'?'Primary':'Secondary'} story</span><h3 style="margin-top:4px">${S2.title}</h3><p class="small muted">Prize: <b>${esc(P.name)}</b> (exclusive, can't be won at any booth)</p></div></div>
      <p class="small">${S2.intro}</p><ol class="cv-mclues">${S2.clues.map(c=>`<li><span class="muted">${c.where}:</span> ${c.q} <b>Answer: ${c.a}${unitOf(c)}</b></li>`).join('')}</ol>
      <div class="cv-btns" style="justify-content:flex-start"><button class="btn sm cv-v" data-mprev="${lv}">See the prize reveal</button><button class="btn sm cv-t" data-mplay="${lv}">Play it from the start</button><button class="btn sm" data-mjump="${lv}">Jump to the chest</button></div></div>`}).join('')}</div>`;
  V().querySelectorAll('[data-mprev]').forEach(b=>b.onclick=()=>{SFX.fanfare();setTimeout(()=>reveal(BY[STORY[b.dataset.mprev].prize],false,'',true),300)});
  V().querySelectorAll('[data-mplay]').forEach(b=>b.onclick=()=>{mysSave({lv:b.dataset.mplay,started:1,found:[0,0,0]});LS.set('carnTour',1);go('#carnival');setTimeout(mysteryTent,500)});
  V().querySelectorAll('[data-mjump]').forEach(b=>b.onclick=()=>{mysSave({lv:b.dataset.mjump,started:1,found:[1,1,1]});LS.set('carnTour',1);go('#carnival');setTimeout(openChest,500)})}

/* ---------- Qubi's guided tour (first visit; the Tour button shows it again) ---------- */
const TOUR0=[
  {t:'Welcome to the Sticker Carnival!',p:"Hi, I'm Qubi! Let me show you around before you play. It only takes a minute."},
  {el:'.cv-wallet',t:'Your tokens and Glitter',p:'The gold coin shows your tokens. You earn them by finishing a game with at least 1 star, and harder levels pay more. The purple sparkle is Glitter.'},
  {el:'.cv-goes',t:'3 goes a day',p:'Each go at a booth costs 5 tokens and always gives you a sticker. You get 3 goes a day, so choose your booths wisely!'},
  {el:'#cvMap [data-act=pond]',t:'Duck Pond',p:'Tap the Duck Pond to go in, then tap any duck to find the sticker underneath. Quack! Try tapping it now, or press Next to see more.'},
  {el:'#cvMap [data-act=claw]',t:'Claw Catcher',p:'Tap the Claw Catcher to go in. Move the claw, press Drop and grab a prize capsule. The claw always catches something.'},
  {el:'#cvMap [data-act=ring]',t:'Ring Toss',p:'At the Ring Toss you throw a ring onto a bottle: drag it up and let go. Every ring lands, and every ring wins a sticker.'},
  {el:'#cvMap [data-act=dip]',t:'Lucky Dip',p:'At the Lucky Dip you press Start to mix the balls in the machine, then Ball Drop. Every ball has a sticker inside.'},
  {el:'#cvMap [data-act=book]',t:'Your sticker book',p:'Every sticker you win goes in here. If you win one you already have, it turns into Glitter. Save 10 Glitter to swap for a sticker you are missing.'},
  {el:'#cvMap [data-act=board]',t:'Sticker Champions',p:'The more different stickers you collect, the higher you climb on the Champions board.'},
  {el:'.cv-event',t:'Special events',p:'During events like the Holiday Fair you can win limited stickers. Once the event ends, they are gone for good!'},
  {el:'#cvMap svg',t:'Keep your eyes open…',p:'Some things on this map are hiding a maths mystery. Solve it and you win a prize you cannot get anywhere else. I will not tell you where it starts!'},
  {el:'#setBtn',t:'Music and sounds',p:'Open Settings at the top right to make the carnival music and sounds louder, softer or off. Tap Tour any time to see this again. Have fun!'}];
let TOUR=TOUR0;
/* side trips: if a pupil taps a booth during the tour, Qubi follows them in, then points back to the map, where the tour carries on */
const DETOUR={
  pond:()=>[canGo('pond')?{el:'#cvPond',t:'Pick a duck!',p:"This practice go is on me: it costs no tokens and doesn't use up one of your 3 goes. Tap any duck to win the sticker underneath!",wait:'reveal'}
      :{el:'#cvPond',t:'This is the Duck Pond',p:ready()?"You don't have a go right now, but this is where you tap a duck to win a sticker.":'Once you sign in, this is where you tap a duck to win a sticker.'},
    {el:'.cv .back',t:'Now head back',p:'Tap "← Carnival map" here to go back to the map. I still have more to show you!',wait:'back'}],
  claw:()=>[canGo('claw')?{el:'.cv-cab',t:'Grab a prize!',p:'This practice go is on me: no tokens needed. Hold ◀ or ▶ to move the claw, then press DROP.',wait:'reveal',dock:'top'}
      :{el:'.cv-cab',t:'This is the Claw Catcher',p:ready()?"You don't have a go right now, but this is where you move the claw and press DROP.":'Once you sign in, this is where you move the claw and press DROP.',dock:'top'},
    {el:'.cv .back',t:'Now head back',p:'Tap "← Carnival map" here to go back to the map. I still have more to show you!',wait:'back'}],
  book:()=>[{el:'.cv .back',t:'Your sticker book',p:'All your stickers live here. Scroll down to look around, then tap "← Carnival map" to return and finish the tour.',wait:'back'}],
  board:()=>[{el:'.cv .back',t:'Sticker Champions',p:'This is the Champions board. Have a look, then tap "← Carnival map" to return and finish the tour.',wait:'back'}]};
let tourI=0,tourEls=null,tourList=null,tourResume=null,tourWait=null;
/* A new stall's welcome: a pupil who hasn't used a stall's free practice go yet gets it from Qubi when they walk in (once per visit to the site).
   This is how pupils who did the tour before Ring Toss and Lucky Dip opened still get their practice go there. */
let soloKind=null;const soloShown=new Set();
const soloDue=p=>!!STALLS[p]&&ready()&&!!ST.w&&!(ST.w.free||{})[p]&&!soloShown.has(p)&&!tourEls&&!tourList;
function tourStart(){TOUR=TOUR0.filter(T=>!T.el||T.el==='#setBtn'||document.querySelector(T.el));tourList=TOUR;tourResume=null;tourOpen(0)}
function tourOpen(i){tourI=i;tourDetach();
  const dim=document.createElement('div');dim.className='cv-tdim';const spot=document.createElement('div');spot.className='cv-spot';const box=document.createElement('div');box.className='cv-tour';box.setAttribute('role','dialog');box.setAttribute('aria-label','Carnival tour');
  document.body.append(dim,spot,box);tourEls=[dim,spot,box];tourStep()}
function tourDetach(){if(tourEls)tourEls.forEach(e=>e.remove());tourEls=null}
function tourEnd(){tourDetach();tourResume=null;tourWait=null;tourList=null;freeKind=null;LS.set('carnTour',1)}
function tourHide(h){if(tourEls)tourEls.forEach(e=>e.style.visibility=h?'hidden':'')}
function tourAfterReveal(){if(tourEls&&tourWait==='reveal'){tourHide(false);tourI++;tourStep()}}
/* called after each carnival page is drawn */
function tourOnShow(p){
  if(p==='map'&&tourResume==null&&tourEls&&tourList&&tourList!==TOUR)tourEnd();   /* a pupil left a stall's welcome early */
  if(STALLS[p]&&soloKind===p){soloKind=null;tourList=STALLS[p].solo();tourResume=null;setTimeout(()=>{if(page()===p&&!tourEls)tourOpen(0)},350);return}
  if(p==='map'&&tourResume!=null){const r=tourResume;tourResume=null;tourList=TOUR;tourDetach();if(r>=TOUR.length){tourEnd();return}setTimeout(()=>tourOpen(r),400);return}
  if(tourList&&tourList!==TOUR&&typeof tourList==='function'){const f=tourList;tourList=f();setTimeout(()=>{if(tourList&&page()===p)tourOpen(0)},350);return}
  if(tourEls&&tourList===TOUR&&p!=='map'){tourEnd();return}
  if(p==='map'&&!tourEls&&!LS.get('carnTour',0))setTimeout(()=>{if(page()==='map'&&!tourEls&&!document.querySelector('.cv-sheet,.lbmodal'))tourStart()},450)}
function tourStep(){const [dim,spot,box]=tourEls,T=tourList[tourI],main=tourList===TOUR,last=main&&tourI===TOUR.length-1;tourWait=T.wait||null;
  const dots=main?TOUR.map((_,i)=>`<i class="${i===tourI?'on':''}"></i>`).join(''):'';
  const next=T.wait?'':`<button class="btn sm cv-v" id="cvTNext">${last?"Let's play!":main&&!tourI?'Show me around':!main&&tourI>=tourList.length-1?'Got it':'Next'}</button>`;
  box.innerHTML=`<div class="tq">${QB()}</div><div class="tb"><h3>${T.t}</h3><p>${T.p}</p>${dots?`<div class="tdots">${dots}</div>`:''}
    <div class="tnav">${last?'<span></span>':'<button class="skip" id="cvTSkip">Skip tour</button>'}<span style="display:flex;gap:6px">${main&&tourI?'<button class="btn sm" id="cvTBack">Back</button>':''}${next}</span></div></div>`;
  const nx=box.querySelector('#cvTNext');if(nx){nx.onclick=()=>{SFX.tick();if(last||!main&&tourI>=tourList.length-1)tourEnd();else{tourI++;tourStep()}};nx.focus()}
  const bk=box.querySelector('#cvTBack');if(bk)bk.onclick=()=>{SFX.tick();tourI--;tourStep()};
  const sk=box.querySelector('#cvTSkip');if(sk)sk.onclick=tourEnd;
  const el=T.el&&document.querySelector(T.el);
  if(!el){spot.style.display='none';dim.classList.remove('has-spot');dim.style.clipPath='none';box.classList.remove('mini');box.style.left='50%';box.style.transform='translate(-50%,-50%)';box.style.top='50%';return}
  dim.classList.add('has-spot');spot.style.display='';
  el.scrollIntoView({block:T.dock==='top'?'end':'center',behavior:'instant'});requestAnimationFrame(tourPlace)}
function tourPlace(){if(!tourEls)return;const [dim,spot,box]=tourEls,T=tourList[tourI],el=T&&T.el&&document.querySelector(T.el);if(!el)return;
  const r=el.getBoundingClientRect(),pad=8,vh=innerHeight,W0=innerWidth,x=r.left-pad,y=r.top-pad,w=r.width+pad*2,h=r.height+pad*2;
  Object.assign(spot.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
  /* a hole in the dark layer, so the lit-up part can really be tapped */
  dim.style.clipPath=`path(evenodd,"M0 0H${W0}V${vh}H0Z M${x} ${y}h${w}v${h}h${-w}Z")`;
  /* Qubi stands in the middle unless that covers the lit-up part; then above or below it, beside it on wide screens, or a small bar at the top or bottom */
  box.classList.remove('mini');box.style.left='50%';box.style.transform='translate(-50%,-50%)';
  let bh=box.offsetHeight;const bw=box.offsetWidth,mid0=vh/2,R={t:y,b:y+h,l:x,r:x+w};
  if(!T.dock&&(mid0+bh/2<R.t-6||mid0-bh/2>R.b+6)){box.style.top=mid0+'px';return}
  const below=vh-R.b,above=R.t;
  if(!T.dock&&Math.max(below,above)>=bh+24){box.style.top=(below>=above?R.b+12+bh/2:R.t-12-bh/2)+'px';return}
  const right=W0-R.r,left=R.l;
  if(Math.max(right,left)>=bw+24){box.style.left=(right>=left?R.r+12:R.l-12-bw)+'px';box.style.transform='translate(0,-50%)';box.style.top=Math.min(vh-bh/2-8,Math.max(bh/2+8,(R.t+R.b)/2))+'px';return}
  box.classList.add('mini');bh=box.offsetHeight;const atTop=T.dock?T.dock==='top':above>=below;box.style.top=(atTop?bh/2+8:vh-bh/2-8)+'px'}
addEventListener('resize',()=>{if(tourEls)tourPlace()});addEventListener('scroll',()=>{if(tourEls)tourPlace()},{passive:true});
addEventListener('hashchange',()=>{if(!page()){tourDetach();tourResume=null;tourList=null;freeKind=null;moveStop();document.querySelectorAll('.cv-sheet').forEach(x=>x.remove())}});

/* ---------- routing: called by route() in 5-hub.js for every #carnival... address ---------- */
let drawN=0;
async function carnivalRoute(h){css();const p=(h.split('/')[1]||'map'),n=++drawN;
  if(freeKind&&freeKind!==p)freeKind=null;
  document.querySelectorAll('.cv-sheet').forEach(x=>x.remove());moveStop();
  if(acc()&&(!ST.w||ST.uid!==window.ARCB.user)){V().innerHTML='<div class="cv"><p style="text-align:center;padding:40px 0">Opening the carnival…</p></div>';
    try{await load()}catch(e){console.warn(e)}if(n!==drawN)return}
  if(soloDue(p)){soloShown.add(p);soloKind=p;freeKind=p}
  (STALLS[p]?STALLS[p].view:{pond:pondView,claw:clawView,book:bookView,board:boardView,preview:previewView}[p]||mapView)();
  tourOnShow(SIDE.includes(p)?p:'map');
  if(p==='map'&&ready()&&!ST.checked){ST.checked=1;pendingPrizes()}}
window.carnivalRoute=carnivalRoute;
/* sign-in finished, or the backend became ready: draw the page again with the pupil's data */
let lastUser;
const reauth=()=>{const u=window.ARCB&&window.ARCB.user;if(u===lastUser)return;lastUser=u;ST.checked=0;if(page()&&!ST.busy&&!tourEls)carnivalRoute(location.hash.slice(1))};
addEventListener('arcb-auth',reauth);addEventListener('arcb-ready',reauth);

/* ---------- the results screen: tokens earned for the game just finished ---------- */
const WHY={stars:'Get at least 1 star to earn tokens.',twice:'This game and level has already paid twice today. Try another game or a harder level!',cap:"You've earned all 15 tokens for today. More tomorrow!",
  wait:'Tokens are paid at most once a minute. Take your time and try another game!',capped:"That fills up today's 15 tokens.",error:'Tokens could not be saved just now.'};
window.carnivalEarned=r=>{css();if(!r||r.earned==null)return;const end=document.querySelector('#gStage .end, #vmOver .end, .ptover .end, .rqrep');if(!end)return;
  let e=end.querySelector('.cv-earn');if(!e){e=document.createElement('div');e.className='cv-earn';end.appendChild(e)}
  const n=r.earned,tot=r.tokens==null?'':r.tokens;e.classList.toggle('zero',!n);
  e.innerHTML=`${TOKEN}<div><b>${n?'+'+n+' token'+(n>1?'s':''):'No tokens this time'}</b><span class="small">${n?(WHY[r.why]||`Tokens earned today: ${r.earnedToday} of ${DAILY}`):WHY[r.why]||''}</span></div><a class="btn sm cv-r" href="#carnival">🎪 Carnival${tot!==''?` (${tot})`:''}</a>`;
  if(ST.w&&r.tokens!=null){ST.w.tokens=r.tokens;ST.w.earnedToday=r.earnedToday}
  if(!n)return;for(let i=0;i<Math.min(n,5);i++)setTimeout(()=>SFX.coin(),RM?0:i*120+500);if(RM||end.querySelector('.mvres'))return;
  const a=e.querySelector('svg').getBoundingClientRect(),b=e.querySelector('.btn').getBoundingClientRect();
  for(let i=0;i<Math.min(n,5);i++){const c=document.createElement('div');c.className='cv-fly';c.innerHTML=TOKEN;c.style.left=(a.left+(Math.random()*40-20))+'px';c.style.top=(a.top+40)+'px';document.body.appendChild(c);
    c.animate([{transform:'translate(0,0) scale(.6)',opacity:0},{transform:`translate(${(b.left-a.left)/2}px,-50px) scale(1.3)`,opacity:1},{transform:`translate(${b.left-a.left+20}px,${b.top-a.top-30}px) scale(.7)`,opacity:1}],{duration:850,delay:i*120,easing:'ease-in-out',fill:'forwards'}).finished.then(()=>c.remove())}};
/* the start screen's carnival card: a few Qubis in carnival colours pop up like on the other two cards */
window.carnPop=()=>qmini(QUBI,'k1','#ef5240')+qmini(QUBI,'k2','#ffb81f')+qmini(QUBI,'k3','#5f50ec');
/* what 25-carnival-stalls.js (Ring Toss and Lucky Dip) needs from this file */
window.CARNK={STALLS,DETOUR,ST,W,V,QB,TOKEN,RM,COST,SFX,ready,canGo,isFree,outMsg,spend,reveal,refreshWallet,bump,walletHTML,goesHTML,guestBar,wireGuest,odds,boothNote,page,wait,tourHide,sc};
css();
})();
