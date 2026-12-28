/* ================= QUBI'S MUSIC VIDEOS (Drone Dive) =================
   The aim of Drone Dive: 8 music videos, one maths idea each, found one at a time in this order. Every solved flight takes one random photo from the video.
   n photos open the first n eighths of the video, and all 8 photos unlock the full video. That takes about 3 games, because photos repeat.
   Each video has its own sticker (FILMV in 24-carnival.js). All 8 = one more sticker and 20 tokens (MVPAY; the same number is in backend.js and firestore.rules).
   film = the video file (it is only downloaded when a pupil presses play), still = its cover, len = seconds. */
const MVS=[
 {"id":"zero","title":"Turning Point","film":"mv/turning-point-credits.mp4","still":"mv/turning-point-cover.jpg","len":114},
 {"id":"under","title":"Look Under the Root","film":"mv/look-under-the-root-full-credits.mp4","still":"mv/look-under-the-root.jpg","len":168.21},
 {"id":"line","title":"Never Crossed the Line","film":"mv/never-crossed-the-line.mp4","still":"mv/never-crossed-the-line.jpg","len":152},
 {"id":"rise","title":"Rise and Fall","film":"mv/rise-and-fall-v2.mp4","still":"mv/rise-and-fall.jpg","len":133.21},
 {"id":"half","title":"Halfway to You","film":"mv/halfway-to-you-v2.mp4","still":"mv/halfway-to-you.jpg","len":131.58},
 {"id":"take","title":"Take Me With You","film":"mv/take-me-with-you.mp4","still":"mv/take-me-with-you.jpg","len":224.29},
 {"id":"inside","title":"Inside, It’s the Opposite","film":"mv/inside-its-the-opposite.mp4","still":"mv/inside-its-the-opposite.jpg","len":158},
 {"id":"every","title":"Every Answer Leads to You","film":"mv/every-answer-leads-to-you.mp4","still":"mv/every-answer-leads-to-you.jpg","len":134}];
const MVN=MVS.length,MVI=Object.fromEntries(MVS.map((s,i)=>[s.id,i]));
document.head.insertAdjacentHTML('beforeend',`<style>
.mvstrip{display:grid;gap:5px;border:2.5px solid #16233a;border-radius:14px;padding:7px 10px 8px;background:#16233a;color:#fff}
.mvstrip p{margin:0;display:flex;justify-content:space-between;gap:10px;font:700 14px/1.3 var(--body)}.mvstrip p b{font:700 15px/1.3 var(--display);color:#ffd257}
.mvstrip div{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px}
.mvstrip i{display:block;aspect-ratio:16/9;border-radius:5px;background:#33415c;overflow:hidden;position:relative;font:700 12px/1 var(--body);font-style:normal;color:#b9c5da;display:grid;place-items:center}
.mvstrip i.on{outline:2px solid #ffd257}.mvstrip i svg{width:100%;height:100%;display:block}
.mvstrip i.new{animation:mvin .6s cubic-bezier(.3,1.6,.6,1)}@keyframes mvin{0%{transform:scale(1.7)}}
.mvres{width:100%;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:20px;align-items:center;border:2px solid var(--line);border-radius:16px;padding:16px;text-align:left}.mvres.no{display:block}.mvres>.mvstrip{grid-column:1/-1}
.mvres h4{margin:2px 0 4px;font:700 1.5rem/1.2 var(--display)}.mvres p{margin:0 0 12px;color:var(--muted)}.mvres.no p{margin:0}.mvres small{font:700 14px var(--body);color:var(--muted)}.mvth{border:0;padding:0;background:none;cursor:pointer;border-radius:12px;overflow:hidden;display:block;width:100%}.mvth img,.mvth svg{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}
@media (max-width:620px){.mvres{grid-template-columns:1fr;gap:12px;padding:12px}}
.mvmore{order:9;width:100%;border-top:2px solid var(--line);padding-top:4px}.mvmore summary{cursor:pointer;font:700 1.05rem/1.3 var(--display);padding:10px 0;min-height:24px}.mvmore summary span{color:var(--muted);font:600 15px var(--body);margin-left:6px}.mvmore .mvwall h4{display:none}
/* the results page after Drone Dive stays quiet: no confetti, floating shapes or moving bars, and one strong button */
body:has(.end .mvres) :is(#imFx,#imStreak,#imBar,#imAur,#imSpot,#imVig,#gRound,#gScore,#gSet,#gQ,#qhBtn){display:none!important}
.end:has(.mvres) .stars{font-size:1.7rem;letter-spacing:3px}.end:has(.mvres) h3{font-size:1.5rem}.end:has(.mvres.ok) :is(#again,#olAgain){background:var(--surface);color:var(--ink)}
.end:has(.mvres) :is(.cv-earn,.lbnote){background:none;padding:0;margin:0;border-radius:0;animation:none;font-weight:600;color:var(--muted);order:3}.end:has(.mvres) .row .btn{min-height:44px;padding:8px 14px;box-sizing:border-box}.end:has(.mvres) .cv-earn{display:grid;grid-template-columns:auto minmax(0,1fr);justify-items:start;gap:6px 10px}.end:has(.mvres) .cv-earn a.btn{grid-column:2;margin:0}
.end:has(.mvres) .cv-earn>svg{width:22px;height:22px}.end:has(.mvres) .cv-earn b{font:700 1rem var(--body);color:var(--ink);display:inline;margin-right:8px}.end:has(.mvres) .cv-earn a.btn{background:var(--surface);color:var(--ink)}
.mvwall{width:100%;display:grid;gap:10px;text-align:left}.mvwall h4{margin:0;font:700 1.15rem/1.3 var(--display);display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
.mvposts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}@media (max-width:620px){.mvposts{gap:6px}.mvpost small{display:none!important}.mvpost span{padding:4px 5px 5px!important}.mvpost b{font-size:12px!important;overflow-wrap:anywhere}.mvpost .pl{width:22px!important;height:22px!important;right:4px!important;margin-top:calc(56.25% - 26px)!important;font-size:10px!important}}
.mvpost{border:2.5px solid #16233a;border-radius:12px;padding:0;overflow:hidden;background:#fff;color:#16233a;cursor:pointer;font:700 13px/1.25 var(--body);text-align:left;display:grid;position:relative}
.mvpost svg,.mvpost img{display:block;aspect-ratio:16/9;object-fit:cover;width:100%;height:auto}.mvpost span{padding:6px 8px 7px;display:grid}.mvpost b{font:700 14.5px/1.25 var(--display)}.mvpost small{color:#56667b;font:600 12.5px/1.3 var(--body)}
.mvpost[disabled]{cursor:default;background:#e3e8ef;border-style:dashed}.mvpost .pl{position:absolute;right:8px;top:0;margin-top:calc(56.25% - 38px);background:#fff;border:2px solid #16233a;border-radius:50%;width:30px;height:30px;display:grid;place-items:center;font-size:14px}
.mvpost:not([disabled]):hover{transform:translateY(-2px)}
.mvrw{list-style:none;margin:0;padding:0;display:grid;gap:10px}.mvrw li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:14px;align-items:center;border:2px solid var(--line);border-radius:14px;padding:10px 12px}.mvrw svg{display:block;width:64px;height:64px}.mvrw .no svg{filter:grayscale(1) opacity(.55)}
.mvrw .mvst{display:block}.mvst>b{display:flex;justify-content:space-between;gap:10px}.mvsg{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:10px 8px;margin-top:10px}.mvsg>*{border:0;background:none;padding:0;color:var(--ink);display:grid;justify-items:center;align-content:start;gap:4px;font:600 13px/1.25 var(--body);text-align:center}.mvsg button{cursor:pointer}
.mvsg svg{width:100%;max-width:78px;height:auto}.mvsg .no{color:var(--muted)}.mvsg i{font:700 12px/1 var(--body);color:#5b3d00;background:#ffd98a;border-radius:99px;padding:4px 8px}@media (max-width:620px){.mvsg{grid-template-columns:repeat(4,minmax(0,1fr))}}
.mvrw b{font:700 1.05rem/1.25 var(--display)}.mvrw p{margin:2px 0 0;color:var(--muted);font:600 15px/1.4 var(--body)}.mvrw .btn{margin:8px 8px 0 0;text-decoration:none;display:inline-flex;align-items:center}
.mvp{position:fixed;inset:0;z-index:9990;background:#080b18;color:#fff;display:grid;place-content:center;justify-items:center;gap:10px;padding:8px}
.mvfr{position:relative;width:min(calc(100vw - 16px),calc((100vh - 96px)*16/9));width:min(calc(100vw - 16px),calc((100dvh - 96px)*16/9));aspect-ratio:16/9;overflow:hidden;border-radius:12px;background:#000;container-type:inline-size;user-select:none}
.mvfr>video{display:block;width:100%;height:100%}.mvfr>video~.mvnote{left:auto;right:3%;top:auto;bottom:5%;transform:none;max-width:58%;box-sizing:border-box}@media (max-width:620px){.mvfr>video~.mvnote{padding:6px 8px;gap:5px;font-size:13px;border-width:2px}}
.mvbar{width:100%;max-width:min(96vw,1100px);display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap}
.mvbar .btn{background:#26304f;color:#fff;border-color:#53618c;min-height:44px}.mvbar .btn.primary{background:#ffd257;color:#16233a;border-color:#16233a}
.mvsk{flex:1 1 180px;min-width:120px;height:44px;margin:0;accent-color:#ffd257;cursor:pointer;touch-action:none}.mvtm{font:700 14px/1 var(--body);font-variant-numeric:tabular-nums;color:#dfe7f7;white-space:nowrap}
@media (max-width:620px){.mvsk{order:-2;flex:1 1 70%}.mvtm{order:-1}}
.mvnote{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);background:#fff;color:#16233a;border:3px solid #16233a;border-radius:16px;padding:12px 16px;font:700 16px/1.35 var(--body);text-align:center;display:grid;gap:8px;justify-items:center;width:max-content;max-width:86%}
.mvfr .ph{animation:ddzoom 9s ease-in-out infinite alternate;transform-origin:50% 50%}
@media (prefers-reduced-motion:reduce){.mvfr svg *,.mvstrip i{animation:none!important}}
</style>`);

/* what each video teaches */
const MVKNOW={
 zero:'Read the turning point',
 under:'How many real roots?',
 line:'Always positive or negative?',
 rise:'Maximum or minimum value?',
 half:'Line of symmetry',
 take:'Completing the square with a number in front of x²',
 inside:'Why the sign in the bracket is the opposite',
 every:'Which method answers which question?'};
/* ---------- the player ---------- */
/* A video has its own sound switch, remembered on the device. It does not follow the game's music slider: with that at 0 the videos used to play silently. */
let MVSND=true;try{MVSND=localStorage.getItem('arcMVSound')!=='0'}catch(e){}
const mvSound=on=>{MVSND=on;try{localStorage.setItem('arcMVSound',on?'1':'0')}catch(e){}};
let MVON=null;
/* the slider under a video: drag it, tap it or use the arrow keys to go to any part */
const mvClock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const mvSeek=V=>`<input type="range" class="mvsk" min="0" max="${Math.floor(V.len)}" step="1" value="0" aria-label="Go to a part of the video"><span class="mvtm" aria-hidden="true">0:00 / ${mvClock(V.len)}</span>`;
/* go(t) shows time t, start() holds the video while dragging, end() lets it carry on. Returns show(t), which moves the slider */
function mvSeekOn(w,V,start,go,end){const e=w.querySelector('.mvsk'),m=w.querySelector('.mvtm');let held=false;const text=t=>{m.textContent=`${mvClock(t)} / ${mvClock(V.len)}`;e.setAttribute('aria-valuetext',`${mvClock(t)} of ${mvClock(V.len)}`)};
  e.oninput=()=>{if(!held){held=true;start()}text(+e.value);go(+e.value)};e.onchange=()=>{if(held){held=false;end()}};
  return t=>{if(held)return;e.value=t;text(t)}}
/* the player. have = how many of the 8 photos the pupil has: with fewer than 8, only that part of the video plays */
function mvOpen(id,have=8){if(MVON)MVON.close();const V=MVS[MVI[id]],lim=have<8?Math.floor(V.len*have/8):0,w=document.createElement('div'),back=document.activeElement;
  w.className='mvp tmap-nozoom';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label',`Music video: ${V.title}`);
  w.innerHTML=`<div class="mvfr"><video src="${V.film}" poster="${V.still}" playsinline preload="auto" disablepictureinpicture aria-label="Qubi sings ${V.title}. The words and working are on screen."></video></div>
    <div class="mvbar"><button class="btn primary" data-p>Pause</button><button class="btn" data-r>Start again</button>${mvSeek(V)}<button class="btn" data-s></button><button class="btn" data-c>Close</button></div>`;
  document.body.appendChild(w);const q=k=>w.querySelector(k),fr=q('.mvfr'),v=q('video'),bp=q('[data-p]'),bs=q('[data-s]');let dead=false,bad=false;stopMusic();
  v.muted=!MVSND;v.volume=.7;
  let was=false,blob='',want=null,stop=false;  /* stop = the end of the open part was reached */
  /* some servers cannot send part of a file. Then the whole film is fetched first, so that the slider still works */
  const jump=async t=>{if(lim&&t>=lim)t=lim-.2;want=t;if(v.readyState<1&&!blob){v.onloadedmetadata=()=>{v.onloadedmetadata=null;jump(want)};return}if(v.seekable.length&&v.seekable.end(v.seekable.length-1)>1){v.currentTime=t;return}if(blob)return;blob='…';
    try{const b=await(await fetch(V.film)).blob();if(dead)return;blob=URL.createObjectURL(b);v.onloadedmetadata=()=>{v.onloadedmetadata=null;v.currentTime=want};v.src=blob;if(!held&&was)play()}catch(e){blob=''}};let held=false;
  const seek=mvSeekOn(w,V,()=>{held=true;was=!v.paused||v.ended;v.pause();note('')},jump,()=>{held=false;if(was)play()});
  const lab=()=>{bs.textContent=v.muted?'🔇 Turn the sound on':'🔊 Sound: on';bp.textContent=bad?'Try again':!v.paused&&!v.ended?'Pause':v.ended||stop?'Play again':'Play'};
  const note=h=>{fr.querySelectorAll('.mvnote').forEach(e=>e.remove());if(h){const d=document.createElement('div');d.className='mvnote';d.setAttribute('role','status');d.innerHTML=h;fr.appendChild(d)}};
  const play=()=>{note('');if(stop){stop=false;if(v.currentTime>=lim-.3)v.currentTime=0}if(bad){bad=false;v.load()}const p=v.play();if(p)p.catch(()=>{if(!dead)lab()})};
  const close=()=>{if(dead)return;dead=true;MVON=null;v.pause();v.removeAttribute('src');v.load();if(blob.length>1)URL.revokeObjectURL(blob);document.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',vis);w.remove();if(back&&back.focus)back.focus({preventScroll:true});if(MUSIC.on)playMusic(musicKey())};
  const key=e=>{if(e.key==='Escape')close();else if(e.key===' '&&!(e.target&&e.target.tagName==='BUTTON')){e.preventDefault();bp.click()}else if(e.key==='Tab'){const B=[...w.querySelectorAll('button,input')],i=B.indexOf(document.activeElement);e.preventDefault();B[(i+(e.shiftKey?-1:1)+B.length)%B.length].focus()}};
  const vis=()=>{if(document.hidden)v.pause()};
  document.addEventListener('keydown',key);document.addEventListener('visibilitychange',vis);
  v.onplay=v.onpause=lab;v.ontimeupdate=()=>{if(v.seeking)return;if(lim&&v.currentTime>=lim){v.pause();stop=true;lab();note(`<span>Your ${have} photo${have>1?'s open':' opens'} the video up to here. Find the ${have===7?'last one':`other ${8-have}`} to unlock the full video.</span>`)}seek(Math.min(v.currentTime,lim||V.len))};
  v.onended=()=>{lab();note(`<span>That’s a wrap! <b>${V.title}</b></span>`)};
  v.onerror=()=>{if(dead)return;bad=true;lab();note('<span>The video did not load. Check the internet, then press Try again.</span>')};
  bp.onclick=()=>{if(!bad&&!v.paused&&!v.ended)v.pause();else play()};q('[data-r]').onclick=()=>{stop=false;v.currentTime=0;play()};q('[data-c]').onclick=close;
  bs.onclick=()=>{v.muted=!v.muted;mvSound(!v.muted);lab()};
  MVON={close,V,v};lab();bp.focus({preventScroll:true});play();return MVON}
/* ---------- the aim: 8 photos for each video, 8 videos to find ----------
   Saved under one key for each pupil (backend.js copies it to the account): n = videos finished, a = the 8 photos of the next video, 1 = found. */
const mvUser=()=>window.ARCB&&window.ARCB.user||null,mvKey=()=>{const u=mvUser();return 'arcMV_'+(u&&u.id||'guest')};
function mvGet(){let d={};try{d=JSON.parse(localStorage.getItem(mvKey())||'{}')||{}}catch(e){}const n=Math.max(0,Math.min(MVN,+d.n||0));return {n,a:n<MVN&&/^[01]{8}$/.test(d.a)?d.a:'00000000'}}
const mvPut=d=>{try{localStorage.setItem(mvKey(),JSON.stringify({n:d.n,a:d.a}))}catch(e){}},mvOnes=a=>a.split('1').length-1;
const mvStaff=()=>!!(window.MVALL||mvUser()&&mvUser().staff);  /* teachers can watch all 8 from the start */
/* one game: V = the video it films, a = the photos found so far, was = the ones from earlier games. With all 8 videos found (free), or in Pass & play, nothing is collected */
function mvState(c){if(!c.mv){const d=mvGet(),free=d.n>=MVN||c.mode==='pass',a=free?'00000000':d.a;c.mv={V:MVS[d.n<MVN?d.n:Math.floor(Math.random()*MVN)],a,was:a,free,last:-1,shots:0,key:mvKey()}}return c.mv}
/* a solved flight takes a random photo. The first one in each game is always new, so every game helps */
function mvTake(c){const M=mvState(c),set=ddSet(M.V.id),left=[...M.a].map((z,i)=>z==='1'?-1:i).filter(i=>i>=0),i=!M.shots&&left.length?pick(left):Math.floor(Math.random()*8),fresh=M.a[i]!=='1';
  M.shots++;M.last=i;M.a=M.a.slice(0,i)+'1'+M.a.slice(i+1);const e=$('mvStrip');if(e)e.outerHTML=mvStrip(c,fresh);M.last=-1;return {id:set[i],fresh}}
const mvSlots=(M,nw)=>{const set=ddSet(M.V.id);return `<div aria-hidden="true">${set.map((z,i)=>`<i class="${i===M.last?'on':''} ${i===M.last&&nw?'new':''}">${M.a[i]==='1'?ddFilm(z,{plain:1}):'?'}</i>`).join('')}</div>`};
function mvStrip(c,nw){const M=mvState(c);return `<div class="mvstrip tmap-nozoom" id="mvStrip"><p><b>🎬 ${M.V.title}</b><span>${mvOnes(M.a)} of 8 photos</span></p>${mvSlots(M,nw)}</div>`}
/* the game has ended: keep its photos. If the pupil signed in halfway, they count only when that account is on the same video */
function mvSave(c){const M=c.mv,d=mvGet();if(M.done)return d;M.done=true;if(M.free||!M.shots)return d;
  if(M.key!==mvKey()){if(MVS[d.n]!==M.V){M.lost=true;return d}M.a=[...M.a].map((z,i)=>z==='1'||d.a[i]==='1'?'1':'0').join('')}
  if(mvOnes(M.a)===8){d.n++;d.a='00000000';M.full=true}else d.a=M.a;mvPut(d);return d}
const mvPoster=V=>`<img src="${V.still}" alt="" width="640" height="360" loading="lazy">`;
function mvWall(){const d=mvGet(),st=mvStaff(),left=MVN-d.n,h=mvOnes(d.a);return `<div class="mvwall tmap-nozoom" id="mvWall"><h4><span>My music videos</span><span>${d.n} of ${MVN}</span></h4>${st&&left?`<p style="margin:0">${window.MVALL?'Preview':mvUser().admin?'Admin view':'Teacher view'}: all ${MVN} videos${adminView()?' and their stickers':''} are open for you. Pupils unlock them one at a time.</p>`:''}
  <div class="mvposts">${MVS.map((V,i)=>{const full=i<d.n||st;return full||i===d.n&&h?`<button class="mvpost" data-mv="${V.id}" aria-label="Play ${full?'':'the first part of '}${V.title}">${mvPoster(V)}<i class="pl" aria-hidden="true" style="font-style:normal">▶</i><span><b>${V.title}</b><small>${full?MVKNOW[V.id]:`${h} of 8 photos found`}</small></span></button>`:''}).join('')}</div>
  ${left&&!adminView()?`<p style="margin:0">${left} more to unlock. Each one needs all 8 of its photos.</p>`:''}<ul class="mvrw">${mvStk(d)}${mvStar(d)}</ul></div>`}
/* one box with the sticker of every video, in the order of the videos. Rise and Fall (Agent Qubi) and Every Answer Leads to You (Duet on the Curve) are rare, the others are commons */
const mvSign='Prizes are kept in a Google account. Games played as a guest do not count, so sign in before you play.';
let MVST='';const mvOwn=sid=>!!window.FILMST&&FILMST.own.has(sid);
function mvStk(d){if(!window.FILMV)return '';const n=FILMV.filter(f=>mvOwn(f[0])).length,due=d.n>n;
  return `<li class="mvst" id="mvSt"><b>My video stickers <span>${n} of ${MVN}</span></b><p>${due&&!mvUser()?mvSign:due&&MVST||(n?'Tap a sticker to see it bigger.':'Each music video you unlock wins its own sticker.')}</p>
   <div class="mvsg">${FILMV.map(([id,name,,film],i)=>{const h=adminView()||mvOwn(id),art=window.filmStickerArt(id).replace('viewBox="-4 -4 108 108"','viewBox="11 -4.200 78 108.400"'),in_=`${art}<span>${h||i<d.n?name:`Video ${i+1}`}</span>${film?'<i>Rare</i>':''}`;
     return h?`<button data-mvag="${id}" aria-label="See ${name} bigger">${in_}</button>`:`<div class="no">${in_}</div>`}).join('')}</div></li>`}
/* all 8 videos: the sticker and the tokens */
const MVPAY=20;
function mvStar(d){const art=window.filmStickerArt?window.filmStickerArt('mv-star'):'',u=mvUser(),won=d.n>=MVN,h=mvOwn('mv-star');
  return `<li class="${won||adminView()?'':'no'}" id="mvStk"><span>${art}</span><div><b>Music Video Star sticker and ${MVPAY} tokens</b><p>${!won?`Unlock all ${MVN} videos to win both.`:h?'You have both. You can spend tokens at the Sticker Carnival.':!u?mvSign:MVST||'Your prizes are on their way.'}</p>
   ${!won?'':h?'<a class="btn sm" href="#carnival">Go to the Sticker Carnival</a><a class="btn sm" href="#carnival/book">See my sticker book</a>':u?'<button class="btn sm" data-mvclaim>Get my prizes</button>':''}</div></li>`}
function mvRedraw(){const e=$('mvWall'),n=$('mvCnt');if(e)e.outerHTML=mvWall();if(n)n.textContent=`${mvGet().n} of ${MVN}`}
/* the end screen */
function mvEnd(c){const M=mvState(c),pass=c.mode==='pass',d=c.adm?mvGet():mvSave(c),V=M.V,h=mvOnes(M.a),nw=h-mvOnes(M.was),all=M.full&&d.n>=MVN,left=8-h;
  const more=pass?'':`<details class="mvmore" ${all?'open':''}><summary>My music videos and prizes <span id="mvCnt">${d.n} of ${MVN}</span></summary>${mvWall()}</details>`;
  const box=(small,p,btn)=>`<div class="mvres ok tmap-nozoom" id="mvEnd"><button class="mvth" data-mvgo aria-label="${btn}: ${V.title}">${mvPoster(V)}</button><div><small>${small}</small><h4>${V.title}</h4><p>${p}</p><button class="btn primary" data-mvgo>▶ ${btn}</button></div>${M.full||M.free?'':`<div class="mvstrip">${mvSlots(M)}</div>`}</div>`;
  if(pass)return '<p>To collect photos for Qubi’s music videos, play Solo, vs Robot or in an online room.</p>';
  if(adminView()&&!M.full&&!M.free)return box('Admin view: the full video is open',`${MVKNOW[V.id]}. A pupil with this result has ${h} of 8 photos.`,'Play the full music video')+more;
  if(M.free)return box('You have unlocked every music video',MVKNOW[V.id],'Play the music video')+more;
  if(M.full)return box(all?`You unlocked all ${MVN} music videos!`:'All 8 photos found. You unlocked the full video!',MVKNOW[V.id],'Play the full music video')+more;
  if(!M.shots||M.lost)return `<div class="mvres no" id="mvEnd"><h4>No new photos this time</h4><p>${M.lost?'You signed in during the game, and your account is on another video. Your next game will count.':`Every flight you solve takes a photo for “${V.title}”.`}</p></div>${more}`;
  return box(`${h} of 8 photos found`,`This game found ${nw} new photo${nw===1?'':'s'}. Find the ${left===1?'last one':`other ${left}`} to unlock the full video and its sticker.`,`Play the first ${mvClock(Math.floor(V.len*h/8))}`)+more}
/* signed-in pupils: gives the sticker of every unlocked video, and Music Video Star with the tokens for all 8. The rules want one saved game for each video, so games that did not save hold a sticker back */
async function mvCheck(){const B=window.ARCB;if(!mvUser()||!B.films||!window.filmPrizes)return;
  if(FILMST.u!==B.user.id){FILMST.u=B.user.id;FILMST.own=new Set();MVST=''}
  try{const ids=await B.films(),d=mvGet(),r=await window.filmPrizes(ids.slice(0,d.n)),k=FILMV.reduce((m,f,i)=>mvOwn(f[0])?i+1:m,0);
    if(k>d.n)mvPut({n:k,a:'00000000'});  /* the stickers in the book show how far this account is */
    MVST=r==='nick'?'Pick a nickname to get your stickers.':r==='error'?'Your prizes did not save. Try again in a moment.':ids.length<d.n?`Only ${ids.length} of your games ${ids.length===1?'was':'were'} saved to this account. Finish ${d.n-ids.length} more while signed in to get your other stickers.`:'';
  }catch(e){console.warn(e);MVST='We could not reach your account. Try again in a moment.'}mvRedraw()}
/* a finished game has just been saved to the account (2e-board.js) */
window.mvSaved=id=>{if(id==='am-drone')mvCheck()};
document.addEventListener('click',e=>{const q=s=>e.target.closest&&e.target.closest(s);let b;
  if(b=q('[data-mvgo]')){const M=ctx&&ctx.mv;if(M)mvOpen(M.V.id,M.full||M.free||mvStaff()?8:mvOnes(M.a))}
  else if(b=q('[data-mv]')){const V=b.dataset.mv,d=mvGet();mvOpen(V,MVI[V]<d.n||mvStaff()?8:mvOnes(d.a))}
  else if(b=q('[data-mvag]'))window.filmStickerShow(b.dataset.mvag);
  else if(q('[data-mvclaim]'))mvCheck();
  else if(q('[data-mvwall]')){const d=$('mvHow');if(d){d.innerHTML=d.innerHTML?'':mvWall();if(d.innerHTML){d.scrollIntoView({behavior:calm?'auto':'smooth',block:'nearest'});mvCheck()}}}});
