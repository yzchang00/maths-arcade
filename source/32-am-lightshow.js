/* ---------- the pupil's own light show (the reward of Cut, Touch or Miss, 31-am-laser.js) ----------
   Every question solved without Qubi adds one of 20 lights: a water jet (a parabola), a laser (a straight line), a picture on the water, or part of the finale.
   The show is drawn on a real photo of Marina Bay at night and gets longer with every light. All 20 lights take about 3 games (at most 8 lights a game) and win a sticker.
   Saved as arcLS_<pupil> (the number of lights), which backend.js copies to the account. The sticker (cm-show in 24-carnival.js) needs 3 saved games: showOk in firestore.rules. */
const LSN=20,LSBG='mv/show/marina-bay.jpg';
/* t: jet, laser, wave (a curve and a line on the water) or star (finale). Places are in the photo, 1280 by 720 */
const LSQ=[['jet','a water jet',{x:640,w:120,h:190,c:'#7fe9ff'}],['laser','a green laser',{x:452,y:196,to:[1290,30],c:'#5dff9b'}],['jet','a violet water jet',{x:860,w:120,h:190,c:'#b79bff'}],['jet','a gold water jet',{x:420,w:120,h:190,c:'#ffd257'}],['wave','a picture on the water',{x:750,k:0}],
 ['laser','a blue laser',{x:372,y:112,to:[1290,-60],c:'#62b8ff'}],['jet','a tall water jet',{x:750,w:300,h:330,c:'#7fe9ff'}],['laser','a pink laser',{x:560,y:276,to:[1290,150],c:'#ff8ad0'}],['jet','a green water jet',{x:1040,w:100,h:160,c:'#7df0b0'}],['wave','a second water picture',{x:750,k:1}],
 ['laser','a gold laser',{x:372,y:112,to:[-20,-40],c:'#ffd257'}],['jet','a rose water jet',{x:530,w:200,h:260,c:'#ff9ecb'}],['jet','a sky-blue water jet',{x:970,w:200,h:260,c:'#9fd4ff'}],['laser','a violet laser',{x:452,y:196,to:[700,-40],c:'#c3a6ff'}],['wave','a third water picture',{x:750,k:2}],
 ['jet','the widest water jet',{x:750,w:440,h:400,c:'#fff1b8'}],['laser','a white laser',{x:560,y:276,to:[960,-40],c:'#f4f8ff'}],['star','the first finale light',{x:560,y:120,c:'#ffd257'}],['star','the second finale light',{x:980,y:100,c:'#7fe9ff'}],['star','the grand finale',{x:770,y:170,c:'#ff9ecb'}]];
const lsKey=()=>{const u=window.ARCB&&window.ARCB.user;return 'arcLS_'+(u&&u.id||'guest')},lsGet=()=>{let n=0;try{n=+localStorage.getItem(lsKey())||0}catch(e){}return Math.max(0,Math.min(LSN,Math.floor(n)))},lsPut=n=>{try{localStorage.setItem(lsKey(),String(n))}catch(e){}};
/* one game: was = lights from earlier games, add = lights won in this one. Pass & play collects nothing */
const lsState=c=>c.ls||(c.ls={was:lsGet(),add:0,off:c.mode==='pass'}),lsNow=M=>Math.min(LSN,M.was+M.add);
function cmStrip(c){if(c.mode==='pass')return '';const M=lsState(c),n=lsNow(M);return `<div class="cmstrip" id="cmStrip" role="img" aria-label="My light show: ${n} of ${LSN} lights"><p><b>My light show</b><span>${n} of ${LSN} lights</span></p><div>${LSQ.map((q,i)=>`<i class="${i<n?'on':''} ${i<n&&i===n-1&&M.new?'new':''}"></i>`).join('')}</div></div>`}
function cmTake(c){const M=lsState(c);if(M.off||c.inBonus)return '';const n=lsNow(M);if(n>=LSN)return '';M.add++;M.new=true;const e=$('cmStrip');if(e)e.outerHTML=cmStrip(c);M.new=false;return `<span class="cmnew">New light for your show: ${LSQ[n][1]}. ${n+1} of ${LSN}.</span>`}
const lsLen=n=>n?n*2+7:4;

/* ---------- drawing. t = seconds, n = lights owned ---------- */
let LSIMG=null;const lsImg=()=>{if(!LSIMG){LSIMG=new Image();LSIMG.src=LSBG}return LSIMG};
function lsDraw(cv,t,n){const g=cv.getContext('2d'),W=1280,H=720,im=lsImg(),end=lsLen(n),fin=n*2+1.5,out=Math.max(0,Math.min(1,(end-t)/1.5));g.setTransform(cv.width/W,0,0,cv.height/H,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#0b1030';g.fillRect(0,0,W,H);
  if(im.complete&&im.naturalWidth)g.drawImage(im,0,0,W,H);g.fillStyle=`rgba(6,9,34,${.5*Math.min(1,t/1.2)*out})`;g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';
  const line=(path,c,w,a)=>{g.strokeStyle=c;[[5,.08],[2.6,.16],[1,.85]].forEach(([k,o])=>{g.globalAlpha=a*o;g.lineWidth=w*k;g.beginPath();path();g.stroke()})};
  for(let i=0;i<n;i++){const [ty,,o]=LSQ[i],s=1+i*2,late=t>=fin,u=late?t-fin+1:t-s;if(!late&&(u<0||u>7))continue;
    const a=(late?Math.min(1,u):Math.min(1,u/.6)*Math.min(1,(7-u)/1.2))*out*(ty==='star'?1:late?.8:1);if(a<=0)continue;
    if(ty==='jet'){const by=640,k=late?1:Math.min(1,u/1.1),q=k*(2-k),h=o.h*(late?.92+.08*Math.sin(t*1.2+i):q),P=z=>[o.x-o.w/2+o.w*z,by-h*(1-(2*z-1)**2)];
      for(const m of [1,.62]){const PP=z=>[o.x-o.w*m/2+o.w*m*z,by-h*m*(1-(2*z-1)**2)];line(()=>{for(let z=0;z<=30;z++){const [x,y]=PP(z/30);z?g.lineTo(x,y):g.moveTo(x,y)}},o.c,m===1?4:2.5,a*(m===1?1:.6))}
      g.fillStyle='#fff';for(let d=0;d<14;d++){const z=(d/14+t*.22)%1,[x,y]=P(z);g.globalAlpha=a*.5;g.beginPath();g.arc(x,y,2.4,0,7);g.fill()}
      g.globalAlpha=a*.12;g.fillStyle=o.c;g.beginPath();g.ellipse(o.x,by+18,o.w*.6,12,0,0,7);g.fill()}
    else if(ty==='laser'){const sw=Math.sin(t*.45+i)*50,k=Math.min(1,u/.8),tx=o.x+(o.to[0]-o.x)*k,tyy=o.y+(o.to[1]+sw-o.y)*k;line(()=>{g.moveTo(o.x,o.y);g.lineTo(tx,tyy)},o.c,3.2,a*.9);g.globalAlpha=a*.7;g.fillStyle='#fff';g.beginPath();g.arc(o.x,o.y,5,0,7);g.fill()}
    else if(ty==='wave'){if(late&&i!==Math.max(...LSQ.map((z,j)=>z[0]==='wave'&&j<n?j:-1)))continue;const k=Math.min(1,u/1.6),cx=o.x,cy=330,S=150,dn=o.k===1?-1:1,f=x=>dn*(x*x*1.5-.75);g.globalCompositeOperation='source-over';g.globalAlpha=a*.55;g.fillStyle='#17307c';g.beginPath();g.moveTo(cx-230,610);g.quadraticCurveTo(cx-260,330,cx-250,150);g.quadraticCurveTo(cx,110,cx+250,150);g.quadraticCurveTo(cx+260,330,cx+230,610);g.fill();g.globalCompositeOperation='lighter';
      line(()=>{for(let z=0;z<=40*k;z++){const x=-1.25+z/16;z?g.lineTo(cx+x*S,cy-f(x)*S*.62+40):g.moveTo(cx+x*S,cy-f(x)*S*.62+40)}},'#7fe9ff',5,a);
      const L=[x=>x*.35+.15,x=>.75,x=>-1.05+x*.2][o.k],Y=v=>cy-v*S*.62+40;if(u>1.4||late)line(()=>{g.moveTo(cx-215,Y(L(-1.43)));g.lineTo(cx+215,Y(L(1.43)))},'#5dff9b',4,a);
      if(u>2||late){const hit=o.k===0?[(.35-Math.sqrt(.1225+5.4))/3,(.35+Math.sqrt(.1225+5.4))/3]:o.k===1?[0]:[];g.fillStyle='#fff';hit.forEach(x=>{g.globalAlpha=a*.35;g.beginPath();g.arc(cx+x*S,Y(L(x)),18,0,7);g.fill();g.globalAlpha=a;g.beginPath();g.arc(cx+x*S,Y(L(x)),7,0,7);g.fill()})}}
    else{const v=late?(u-1+((i*.7)%2))%3.4:u,r=150*(1-Math.exp(-v*1.6)),al=Math.max(0,1-v/3)*out;if(v<0)continue;for(let d=0;d<28;d++){const an=d*Math.PI/14,x=o.x+Math.cos(an)*r,y=o.y+Math.sin(an)*r*.92+v*v*9;g.strokeStyle=o.c;g.globalAlpha=al*.7;g.lineWidth=3;g.beginPath();g.moveTo(o.x+Math.cos(an)*r*.72,o.y+Math.sin(an)*r*.66+v*v*7);g.lineTo(x,y);g.stroke();g.fillStyle='#fff';g.globalAlpha=al;g.beginPath();g.arc(x,y,2.6,0,7);g.fill()}}}
  g.globalAlpha=1;g.globalCompositeOperation='source-over'}
/* the still on the end page: the moment when every light is on */
function lsStill(id,n){const c=$(id);if(!c)return;const go=()=>{if(document.body.contains(c))lsDraw(c,n?n*2+3:0,n)},im=lsImg();go();if(!im.complete)im.addEventListener('load',go,{once:true})}

/* the player: Play, Pause, Start again, sound and Close, like the music videos. Each new light plays a soft chord */
const LSCH=[[262,392,523],[220,330,440],[175,262,349],[196,294,392]];
function lsOpen(n){if(window.LSON)LSON();const w=document.createElement('div'),back=document.activeElement,len=lsLen(n);w.className='mvp tmap-nozoom';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label','My light show');
  w.innerHTML=`<div class="mvfr"><canvas width="1280" height="720" role="img" aria-label="Lasers and water jets over Marina Bay at night. ${n} of ${LSN} lights." style="width:100%;height:100%;display:block"></canvas></div><div class="mvbar"><button class="btn primary" data-p>Pause</button><button class="btn" data-r>Start again</button><input type="range" class="mvsk" min="0" max="${len}" step="0.1" value="0" aria-label="Go to a part of the show"><span class="mvtm" aria-hidden="true"></span><button class="btn" data-s></button><button class="btn" data-c>Close</button></div>`;
  document.body.appendChild(w);const q=k=>w.querySelector(k),cv=q('canvas'),bp=q('[data-p]'),sk=q('.mvsk'),bs=q('[data-s]');let t=0,on=!calm,last=performance.now(),cue=-1,dead=false,snd=!muted;try{stopMusic()}catch(e){}
  const lab=()=>{bp.textContent=on?'Pause':t>=len?'Play again':'Play';bs.textContent=snd?'🔊 Sound: on':'🔇 Turn the sound on';sk.value=t;q('.mvtm').textContent=`${mvClock(t)} / ${mvClock(len)}`};
  const step=now=>{if(dead)return;const d=Math.min(.1,(now-last)/1000);last=now;if(on){t+=d;if(t>=len){t=len;on=false}const k=Math.floor((t-1)/2);if(k!==cue&&t>=1&&k<n+2){cue=k;if(snd){const ch=LSCH[Math.floor(k/2)%4];ch.forEach((f,i)=>tone(f,i*.14,1.6,{type:'sine',vol:.035}));if(k%2)tone(ch[k%3]*2,.55,.9,{type:'triangle',vol:.03})}}lab();lsDraw(cv,t,n)}requestAnimationFrame(step)};
  const play=()=>{if(on){on=false}else{if(t>=len){t=0;cue=-1}on=true;last=performance.now()}lab()},close=()=>{if(dead)return;dead=true;window.LSON=null;document.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',vis);w.remove();if(back&&back.focus)back.focus({preventScroll:true});if(MUSIC.on)playMusic(musicKey())};
  const key=e=>{if(e.key==='Escape')close();else if(e.key==='Tab'){const B=[...w.querySelectorAll('button,input')],i=B.indexOf(document.activeElement);e.preventDefault();B[(i+(e.shiftKey?-1:1)+B.length)%B.length].focus()}},vis=()=>{if(document.hidden&&on){on=false;lab()}};
  document.addEventListener('keydown',key);document.addEventListener('visibilitychange',vis);window.LSON=close;bp.onclick=play;q('[data-r]').onclick=()=>{t=0;cue=-1;on=true;last=performance.now();lab()};q('[data-c]').onclick=close;bs.onclick=()=>{snd=!snd;lab()};
  sk.oninput=()=>{t=+sk.value;cue=Math.floor((t-1)/2);on=false;lab();lsDraw(cv,t,n)};if(calm)t=n?n*2+3:0;const im=lsImg();if(!im.complete)im.addEventListener('load',()=>{if(!dead)lsDraw(cv,t,n)},{once:true});lab();lsDraw(cv,t,n);bp.focus({preventScroll:true});requestAnimationFrame(step)}

/* ---------- the end page ---------- */
let LSMSG='';const lsOwn=()=>!!window.SHOWST&&SHOWST.own;
const lsPrize=n=>{const u=window.ARCB&&window.ARCB.user;return n<LSN?'':`<p id="cmPrize">${lsOwn()?'You have the Show Director sticker. <a href="#carnival/book">See my sticker book</a>':!u?'The Show Director sticker is kept in a Google account. Sign in, then finish a game to get it.':LSMSG||'Your Show Director sticker is on its way.'}</p>`};
function cmEnd(c){const M=lsState(c);if(M.off)return '<p>To add lights to your own show, play Solo, vs Robot or in an online room.</p>';
  /* a pupil who signed in halfway keeps the lights of the account and adds the new ones */
  /* an Admin test run (rounds were jumped) saves no lights */if(c.adm)M.add=0;else if(!M.done){M.done=true;if(M.add){const n=Math.min(LSN,lsGet()+M.add);M.was=n-M.add;lsPut(n)}else M.was=lsGet()}
  const n=lsNow(M),left=LSN-n,u=window.ARCB&&window.ARCB.user,full=left&&u&&u.staff?` <button class="btn" data-lsgo="${LSN}">${adminView()?'Admin':'Teacher'} view: the full show</button>`:'';if(!n)return `<div class="mvres no" id="cmEnd"><h4>No lights yet</h4><p>Every question you solve on your own adds a light to your show.</p>${full}</div>`;
  setTimeout(()=>{lsStill('cmStill',n);if(n>=LSN)cmCheck()},0);
  return `<div class="mvres ok tmap-nozoom" id="cmEnd"><button class="mvth" data-lsgo="${n}" aria-label="Watch my light show"><canvas id="cmStill" width="640" height="360" style="display:block;width:100%;height:auto"></canvas></button><div><small>${n} of ${LSN} lights</small><h4>${left?'Your light show is growing':'Your light show is complete!'}</h4><p>${M.add?`This game added ${M.add} light${M.add===1?'':'s'}. `:''}${left?`Add ${left} more to finish the show and win its sticker.`:'All 20 lights are on.'}</p>${lsPrize(n)}<button class="btn primary" data-lsgo="${n}">▶ Watch my light show</button>${full}</div></div>`}
/* signed-in pupils with all 20 lights: saves the sticker once. The rules want 3 saved games */
let lsBusy=false;async function cmCheck(){const B=window.ARCB;if(lsBusy||lsGet()<LSN||!B||!B.user||!B.films||!window.showPrize)return;lsBusy=true;
  try{const ids=await B.films('am-laser'),r=ids.length<3?'few':await window.showPrize(ids.slice(0,3));LSMSG=r==='few'?`Only ${ids.length} of your games ${ids.length===1?'was':'were'} saved to this account. Finish ${3-ids.length} more while signed in to get your sticker.`:r==='nick'?'Pick a nickname to get your sticker.':r==='error'?'Your sticker did not save. Finish another game to try again.':''}
  catch(e){console.warn(e);LSMSG='We could not reach your account. Try again in a moment.'}
  lsBusy=false;const e=$('cmPrize');if(e)e.outerHTML=lsPrize(LSN)}
{const old=window.mvSaved;window.mvSaved=id=>{if(old)old(id);if(id==='am-laser')cmCheck()}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lsgo]');if(b)lsOpen(+b.dataset.lsgo)});
