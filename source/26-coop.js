/* ================= CO-OP ROOMS: the whole room against one paint monster =================
   A normal game (addGame) with a `coop` entry is played as a TEAM in an online room instead of a race.
   Qubi's Paint Shop uses it: the Grey Gloop is draining the colour out of the shop.
   - Shared monster: its paint points = coop.hp × number of players. Every point anyone scores splats it, so all
     devices work out the same health from everyone's room entry (score). No new database fields are needed.
   - Slime and rescue: when Qubi has to show you a step, the Gloop slimes you (your room entry gets team = 1).
     The next time any teammate mixes an order right, you are washed clean and the team gets a +5 teamwork splat.
     Playing on your own in a room, your own next good order washes you.
   - The team wins the moment the Gloop runs out of paint points. It escapes if everyone finishes (or time runs out) first.
   Hooks: 2-kit.js renderScore() and onlineEnd() hand over to coopVs() and coopEnd(); a game calls coopSlime() and coopDeco(). */
document.head.insertAdjacentHTML('beforeend',`<style>
.coop{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;background:var(--surface);border:2.5px solid var(--ink);border-radius:18px;padding:8px 14px 10px;box-shadow:0 4px 0 var(--ink)}
.coop .cpmon{width:clamp(70px,16vw,96px);position:relative}
.coop .cpmon svg{display:block;width:100%;height:auto;overflow:visible}
.coop .cpmon .bod{transform-origin:50% 90%;animation:cpwob 3.2s ease-in-out infinite}
@keyframes cpwob{50%{transform:scale(1.04,.96)}}
.coop .cpmon.hit .bod{animation:cphit .55s ease}
@keyframes cphit{20%{transform:translateX(-6px) scale(.94,1.04)}45%{transform:translateX(5px)}70%{transform:translateX(-2px)}}
.coop .cpmon .sp{animation:cpsp .45s cubic-bezier(.3,1.6,.5,1) both}@keyframes cpsp{from{transform:scale(0);transform-box:fill-box;transform-origin:center}}
.coop .cpinfo{display:grid;gap:4px;min-width:0}
.coop .cptop{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline}
.coop .cptop b{font:700 1.08rem var(--display)}.coop .cptop small{font:800 12px var(--body);color:var(--muted)}
.coop .cphp{height:16px;border:2px solid var(--ink);border-radius:99px;background:var(--soft);overflow:hidden}
.coop .cphp i{display:block;height:100%;background:repeating-linear-gradient(45deg,#7d838e 0 10px,#9097a2 10px 20px);transition:width .8s cubic-bezier(.4,1.2,.5,1)}
.coop .cpteam{display:flex;flex-wrap:wrap;gap:5px}
.coop .cpteam span{font:700 12.5px var(--body);border:2px solid var(--line);border-radius:99px;padding:1px 9px;background:var(--bg);white-space:nowrap}
.coop .cpteam span.me{border-color:var(--teal)}.coop .cpteam span.gooed{background:#c9d3b4;color:#16233a;border-color:#7d8a5a}
.coop .cpteam span.left{opacity:.55}
.coop .cpmsg{font:700 13px var(--body);color:var(--ink);margin:0}
.cpfloat{position:absolute;left:50%;top:0;font:800 13px var(--body);background:#fff;color:#16233a;border:2px solid #16233a;border-radius:12px;padding:0 7px;white-space:nowrap;pointer-events:none;animation:cpup 1.8s ease-out both;z-index:3}
@keyframes cpup{from{transform:translate(-50%,10px);opacity:0}15%{opacity:1;transform:translate(-50%,0)}to{transform:translate(-50%,-46px);opacity:0}}
.rpshop.gooed:after{content:'';position:absolute;inset:0;z-index:5;pointer-events:none;background:
  radial-gradient(18px 34px at 12% 0,#8a917c 98%,transparent) ,radial-gradient(14px 46px at 31% 0,#8a917c 98%,transparent),radial-gradient(20px 30px at 55% 0,#8a917c 98%,transparent),
  radial-gradient(12px 52px at 74% 0,#8a917c 98%,transparent),radial-gradient(18px 38px at 92% 0,#8a917c 98%,transparent),linear-gradient(#8a917c 0 14px,transparent 14px);opacity:.9}
.cpgoo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:7;background:#fff;border:2.5px solid #16233a;border-radius:14px;padding:6px 12px;font:800 13px/1.35 var(--body);color:#16233a;text-align:center;max-width:80%;box-shadow:3px 4px 0 #16233a33}
.cpend .board li span small{font-weight:700;color:var(--muted)}
.cpbanner{font:700 1.05rem/1.4 var(--body);margin:0}
.cpmvp{display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap;background:color-mix(in srgb,var(--sun) 22%,var(--surface));border:2.5px solid var(--sun);border-radius:16px;padding:10px 16px;text-align:left}
.cpmvp .cr{font-size:2.2rem;line-height:1;animation:cpcr 2.4s ease-in-out infinite}@keyframes cpcr{50%{transform:translateY(-4px) rotate(-6deg)}}
.cpmvp small{display:block;font:900 11px var(--body);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.cpmvp b{display:block;font:700 1.35rem/1.2 var(--display)}.cpmvp span{font:700 .92rem var(--body);color:var(--muted)}
.cpend .board li.topmvp{border-color:var(--sun)}
.olcoop{margin:0;padding:8px 12px;border-radius:12px;background:color-mix(in srgb,var(--teal) 13%,var(--surface));border:2px solid var(--teal);font:700 .95rem/1.45 var(--body)}
@media (max-width:480px){.coop{gap:8px;padding:8px 10px}.coop .cptop b{font-size:1rem}}
@media (prefers-reduced-motion:reduce){.coop *,.cpmvp *,.cpfloat{animation:none!important;transition:none!important}}
</style>`);

const COOP={ctx:null};
/* words on screen: Paint Shop's are the defaults. Another game can give its own in coop.text (any of these keys),
   and its own monster picture in coop.svg(fracLeft, newHits) (Sale Detective: the Tag Swapper). */
const COOPTXT={pts:'paint points',hits:'splats',hitsCap:'Team splats',
  meSlimed:'🟢 You are slimed! A teammate’s next good order will wash you clean.',
  othersSlimed:(names,many)=>`🧽 ${names} ${many?'are':'is'} slimed. Mix your next order right to wash them clean!`,
  greet:name=>`Team up! Every order anyone mixes right splats ${name}.`,
  sceneSlimed:name=>`🟢 Slimed by ${name}!<br>Keep mixing. A teammate will wash you clean.`,
  gotSlimed:n=>`🟢 ${n} got slimed! Mix your next order right to wash ${n} clean.`,
  clean:n=>`🧽 ${n} is clean again. Teamwork splat +5!`,
  selfWash:'🧽 You washed the slime off yourself. +5 splat!',washedBy:n=>`🧽 ${n} washed you clean! Teamwork splat +5.`,
  doneMine:'You finished your orders!',washes:k=>`Slime washed off teammates ${k} time${k>1?'s':''}`,still:'Your teammates are still splatting it!',rematch:'Rematch and splat it for good!'};
const coopT=(k,...a)=>{const o=(ctx&&ctx.G&&ctx.G.coop&&ctx.G.coop.text)||{},v=k in o?o[k]:COOPTXT[k];return typeof v==='function'?v(...a):v};
const coopSvg=(f,n)=>ctx&&ctx.G&&ctx.G.coop&&ctx.G.coop.svg?ctx.G.coop.svg(f,n):gloopSvg(f,n);
function coopOn(){return !!(ctx&&ctx.mode==='online'&&ctx.go&&ctx.G&&ctx.G.coop&&!ctx.G.custom&&ONLINE.room)} /* only once the game has started, not in the lobby */
function coopState(){if(COOP.ctx!==ctx){Object.assign(COOP,{ctx,t0:Date.now(),slimed:false,slimeAt:null,washes:0,won:false,last:{},lastDmg:null,sig:'',gooSeen:{},greeted:false});
    if(ONLINE.room)ONLINE.room.presence({team:0}).catch(()=>{})}return COOP}
/* everyone in this game, including players who have left (their splats still count) */
function coopTeam(){const here=olPlayers().map(p=>({id:p.id,n:safeNick(p.presence.nick),s:+p.presence.score||0,me:!!p.sameTab,goo:p.presence.team===1&&p.presence.status==='playing'&&Date.now()-COOP.t0>4000,done:p.presence.status==='done'}));
  const ids=new Set(here.map(p=>p.id));
  Object.entries(ONLINE.seen||{}).forEach(([id,pr])=>{if(!ids.has(id)&&pr&&pr.nick)here.push({id,n:safeNick(pr.nick),s:+pr.score||0,left:true})});
  const me=here.find(p=>p.me);if(me&&ctx)me.s=Math.max(me.s,ctx.score); /* my own score is always up to date on my device */
  return here}
function coopNums(team){const G=ctx.G.coop,n=Math.max(1,team.length),max=G.hp*n,dmg=team.reduce((a,p)=>a+p.s,0);return {max,dmg:Math.min(dmg,max),left:Math.max(0,max-dmg)}}

/* the Grey Gloop: a grey paint blob that gets more colourful as it is splatted */
const COOPSP=[[30,46,'#226ad6'],[66,40,'#ffce28'],[48,62,'#e2303e'],[24,66,'#45d08a'],[72,62,'#e0559a'],[40,32,'#ff8a3d'],[58,74,'#5f50ec'],[36,80,'#0b968b'],[78,50,'#226ad6'],[52,44,'#ffce28'],[20,54,'#e2303e'],[64,82,'#45d08a']];
function gloopSvg(frac,newSp){const k=Math.round((1-frac)*COOPSP.length),low=frac<.34,mid=frac<.67;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="34" ry="4" fill="#16233a22"/><g class="bod">
    <path d="M14 90 C6 70 14 40 30 28 C38 12 62 12 70 28 C88 38 94 68 86 90 C80 86 76 92 70 88 C64 93 58 87 50 91 C42 86 36 93 30 88 C24 92 20 86 14 90Z" fill="#8f96a1" stroke="#16233a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M34 26 C40 18 56 17 62 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    ${COOPSP.slice(0,k).map(([x,y,c],i)=>`<circle class="${i>=k-newSp?'sp':''}" cx="${x}" cy="${y}" r="${5+(i%3)*1.6}" fill="${c}" stroke="#16233a" stroke-width="1.5"/>`).join('')}
    ${low?`<path d="M33 44 l8 6 M41 44 l-8 6 M59 44 l8 6 M67 44 l-8 6" stroke="#16233a" stroke-width="3" stroke-linecap="round"/>`
      :`<circle cx="38" cy="46" r="8" fill="#fff" stroke="#16233a" stroke-width="2.5"/><circle cx="62" cy="46" r="8" fill="#fff" stroke="#16233a" stroke-width="2.5"/><circle cx="${mid?38:40}" cy="47" r="3.4" fill="#16233a"/><circle cx="${mid?62:60}" cy="47" r="3.4" fill="#16233a"/>
       ${mid?'':'<path d="M29 35 l14 5 M71 35 l-14 5" stroke="#16233a" stroke-width="3" stroke-linecap="round"/>'}`}
    <path d="${low?'M40 66 q10 -7 20 0':mid?'M40 64 h20':'M38 62 q12 10 24 0'}" fill="none" stroke="#16233a" stroke-width="3" stroke-linecap="round"/></g></svg>`}

/* the panel above the game (in place of the race scoreboard) */
function coopVs(){const S=coopState(),team=coopTeam(),N=coopNums(team),G=ctx.G.coop,frac=N.left/N.max,meNow=team.find(p=>p.me);
  coopWatch(team);
  /* splats since the last draw: who hit the monster */
  const hits=[];team.forEach(p=>{const was=S.last[p.id];if(was!=null&&p.s>was)hits.push([p,p.s-was]);S.last[p.id]=p.s});
  const kOf=d=>Math.round(Math.min(1,d/N.max)*COOPSP.length),newSp=S.lastDmg==null?0:Math.max(0,kOf(N.dmg)-kOf(S.lastDmg));
  const sig=[N.dmg,N.max,team.map(p=>p.id+':'+p.s+':'+(p.goo?1:0)+(p.left?'L':'')).join(',')].join('|');
  if(sig!==S.sig||!$('coopBox')){S.sig=sig;
    const gs=team.filter(p=>p.goo&&!p.me),msg=S.slimed?coopT('meSlimed'):gs.length?coopT('othersSlimed',gs.map(p=>esc(p.n)).join(', '),gs.length>1):'';
    $('gVs').innerHTML=`<div class="coop" id="coopBox" role="status" aria-live="polite"><div class="cpmon" id="coopMon">${coopSvg(frac,newSp)}</div>
      <div class="cpinfo"><div class="cptop"><b>${G.title}</b><small>${N.left} ${coopT('pts')} left · ${coopT('hitsCap').toLowerCase()} ${N.dmg} of ${N.max}</small></div>
      <div class="cphp" aria-label="${G.title} has ${Math.round(frac*100)}% left"><i style="width:${(frac*100).toFixed(1)}%"></i></div>
      <div class="cpteam">${team.slice().sort((a,b)=>b.s-a.s).map(p=>`<span class="${p.me?'me':''}${p.goo?' gooed':''}${p.left?' left':''}"${coopMvps(team).includes(p)?' title="MVP so far"':''}>${p.goo?'🟢 ':''}${coopMvps(team).includes(p)?'👑 ':''}${esc(p.n)}${p.me?' (you)':''} · ${p.s}</span>`).join('')}</div>
      ${msg?`<p class="cpmsg">${msg}</p>`:''}</div></div>`}
  if(hits.length&&$('coopMon')){const m=$('coopMon');m.classList.remove('hit');void m.offsetWidth;m.classList.add('hit');
    hits.forEach(([p,d],i)=>setTimeout(()=>{if(!$('coopMon'))return;const f=document.createElement('span');f.className='cpfloat';f.textContent=`💥 ${p.me?'You':p.n} −${d}`;$('coopMon').appendChild(f);setTimeout(()=>f.remove(),1900)},i*350));if(!hits.every(([p])=>p.me))sfx.pop()}
  S.lastDmg=N.dmg;
  if(!S.greeted){S.greeted=true;setTimeout(()=>olToast(coopT('greet',G.name)),400)}
  /* the team wins the moment the monster runs out of paint points */
  if(N.left<=0&&!S.won){S.won=true;if(ctx&&!ctx.finished){ctx.timers.forEach(clearTimeout);setTimeout(()=>{if(ctx&&ctx.mode==='online'&&!ctx.finished)finish()},900)}}}

/* slime: a game calls this when Qubi had to show a step */
function coopSlime(){if(!coopOn())return;const S=coopState();if(S.slimed||S.won)return;S.slimed=true;
  S.slimeAt={};coopTeam().forEach(p=>S.slimeAt[p.id]=p.s);
  if(ONLINE.room)ONLINE.room.presence({team:1}).catch(()=>{});
  sfx.no&&sfx.no();coopDeco();renderScore()}
/* slime overlay on the game's scene (a game calls this after drawing each round) */
function coopDeco(){if(!coopOn())return;const S=coopState(),sel=ctx.G.coop.scene,s=sel&&document.querySelector(sel);if(!s)return;
  s.classList.toggle('gooed',!!S.slimed);let b=s.querySelector('.cpgoo');
  if(S.slimed&&!b){s.insertAdjacentHTML('beforeend',`<div class="cpgoo">${coopT('sceneSlimed',ctx.G.coop.name)}</div>`);api.later(()=>{const x=s.querySelector('.cpgoo');if(x)x.remove()},3200)}
  if(!S.slimed&&b)b.remove()}
/* washing: someone else's score went up after I was slimed (or my own, if I am the only one here) */
function coopWatch(team){const S=COOP;
  team.forEach(p=>{if(p.me||p.left)return;if(p.goo&&!S.gooSeen[p.id]){S.gooSeen[p.id]=1;olToast(coopT('gotSlimed',p.n))}
    if(!p.goo&&S.gooSeen[p.id]){delete S.gooSeen[p.id];S.washes++;olToast(coopT('clean',p.n))}});
  if(!S.slimed||!S.slimeAt)return;
  const others=team.filter(p=>!p.me&&!p.left&&!p.done),alone=!others.length;
  const by=team.find(p=>(alone?p.me:!p.me&&!p.left)&&S.slimeAt[p.id]!=null&&p.s>S.slimeAt[p.id]);
  if(!by)return;
  S.slimed=false;S.slimeAt=null;ctx.score+=5;
  if(ONLINE.room)ONLINE.room.presence({team:0,score:ctx.score}).catch(()=>{});
  sfx.ok&&sfx.ok();olToast(by.me?coopT('selfWash'):coopT('washedBy',by.n));
  setTimeout(()=>{coopDeco();renderScore()},0)}

/* MVP: the player (or players, on a tie) with the most splats. Every device works it out from the same scores. */
function coopMvps(team){const top=Math.max(0,...team.map(p=>p.s));return top>0?team.filter(p=>p.s===top):[]}
function coopMvpCard(team,N,all){const m=coopMvps(team);if(!m.length)return '';const s=m[0].s,pc=N.dmg?Math.round(s/N.dmg*100):0;
  const names=m.map(p=>esc(p.n)+(p.me?' (you)':'')),who=names.length>1?names.slice(0,-1).join(', ')+' and '+names[names.length-1]:names[0];
  return `<div class="cpmvp" role="status"><span class="cr" aria-hidden="true">👑</span><div><small>${all?(m.length>1?'Joint MVPs':'MVP'):(m.length>1?'Joint MVPs so far':'MVP so far')}</small><b>${who}</b><span>${s} ${coopT('hits')}${m.length>1?' each':''} · ${pc}% of the team’s total${m.some(p=>p.me)?' · Great playing!':''}</span></div></div>`}
/* the end screen: a team result instead of a race leaderboard */
function coopEnd(){const S=coopState(),team=coopTeam(),N=coopNums(team),G=ctx.G.coop,list=onlineRows();
  const all=S.won||N.left<=0||ONLINE.timeUp||list.every(x=>x.done||x.left);
  if(!$('olEnd')){$('gStage').innerHTML=`<div class="end cpend" id="olEnd"></div>`;if(N.left<=0){sfx.win();confetti(140,true)}}
  const won=N.left<=0,tiny=coopSvg(N.left/N.max,0);
  $('olEnd').innerHTML=`<span class="tag">${all?'Co-op result':'Waiting for your team…'}</span>
    <div style="width:110px;margin:0 auto">${tiny}</div>
    <h3>${won?`You beat ${G.name} together!`:all?`${G.title} got away… just!`:coopT('doneMine')}</h3>
    <p class="cpbanner">${won?G.winLine:all?`It still had ${N.left} ${coopT('pts')} left. ${coopT('rematch')}`:`${G.title} has ${N.left} ${coopT('pts')} left. ${coopT('still')}`}</p>
    ${all?'':'<p id="olWait" class="olwait"></p>'}
    ${coopMvpCard(team,N,all)}
    <ol class="board">${team.slice().sort((a,b)=>b.s-a.s).map(p=>`<li class="${p.me?'me':''}${p.left?' olleft':''}${coopMvps(team).includes(p)?' topmvp':''}"><b>${coopMvps(team).includes(p)?'👑 ':''}${esc(p.n)}${p.me?' (you)':''}</b><span>${p.s} <small>${coopT('hits')}</small></span></li>`).join('')}</ol>
    <p style="margin:0;color:var(--muted)">${coopT('hitsCap')}: <b>${N.dmg}</b> of ${N.max}${S.washes?` · ${coopT('washes',S.washes)}`:''}</p>
    <div class="row">${ONLINE.host?'<button class="btn primary" id="olAgain">Rematch for everyone</button>':'<span style="color:var(--muted)">The host can start a rematch.</span>'}<a class="btn" href="${homeHref()}" style="text-decoration:none;display:inline-flex;align-items:center">Choose another game</a></div>`;
  if($('olAgain'))$('olAgain').onclick=()=>{ctx.finished=false;olHostStart()};
  olEndExtras()}
