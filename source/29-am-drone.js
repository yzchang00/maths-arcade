/* ---------- Additional Maths · Drone Dive (quadratic functions) ----------
   Pilot Qubi flies an amphibious drone over Marina Bay. The water is the x-axis, so y is the height above the water (negative = under water).
   Every flight is a quadratic curve. The pupil works out where it turns, how high or low it goes, and whether it touches the water.
   A wrong answer is flown as a red "ghost" flight next to the real path (no numbers on the axes until the round is solved), so a sign slip
   visibly sends the drone to the wrong side.
   Follows Think! Additional Mathematics A, Chapter 1 (1.1 factorised form, 1.2 completing the square, 1.3 completely above or below the x-axis,
   1.4 real-world contexts). The traps are the "common mistakes" in its Teacher's Resources:
     point written as a value ("minimum value is (3, -8)"), intercepts written the wrong way round, adding -9 instead of 9,
     dropping the common factor, reading the constant as the maximum or minimum, "a square is always positive",
     deciding "completely above" from a and the y-intercept only; plus h with the wrong sign, forgetting to take the added square away,
     and forgetting to multiply it by a.
   Core: read the forms, with steps. Stretch (and every online room): complete the square, with steps.
   Challenge: exam-style, final answers only; a hint and a sketch after 2 misses, full working after 3.
   All answers are whole numbers (or friendly decimals in a story equation). Points: 10 clean, 7 after a slip, 3 if Qubi showed a step.
   Secret bonus (Solo, 80%+): the Light Show. Online room = co-op against Inky the kraken (26-coop.js). */
document.head.insertAdjacentHTML('beforeend',`<style>
.ddg{display:grid;gap:12px;grid-template-columns:minmax(0,1fr);align-items:start}
@media (min-width:940px){.ddg{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:18px}}
.ddl,.ddr{display:grid;gap:10px;min-width:0;align-content:start}
.ddscene{position:relative;border:3px solid #16233a;border-radius:18px;overflow:hidden;background:#fffdf5}
.ddscene svg.ddm{display:block;width:100%;height:auto}
.ddscene text{font-family:var(--body);font-weight:800;fill:#16233a;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round}
.ddscene .you,.ddscene .tp{fill:#c22f37}.ddscene .tk{fill:#3c506b;stroke-width:3px}
.ddscene .bgw{animation:ddspin 36s linear infinite var(--dd,0s);transform-box:fill-box;transform-origin:center}.ddscene .bgo{animation:ddgo 60s linear infinite var(--dd,0s)}.ddscene .bgv{animation:ddmv 5s ease-in-out infinite alternate var(--dd,0s)}.ddscene .bgb{animation:ddbob 2.2s ease-in-out infinite alternate var(--dd,0s)}
@keyframes ddgo{from{transform:translateX(var(--a))}to{transform:translateX(var(--b))}}@keyframes ddbob{from{transform:rotate(-2deg)}to{transform:rotate(2deg) translateY(1.5px)}}
/* the page's scroll line must not cross the graph */
body:has(.ddscene) #imBar{display:none}
.ddscene .rot{animation:ddrot .18s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes ddrot{50%{transform:scaleX(.25)}}
.ddscene.gooed:after{content:'';position:absolute;inset:0;z-index:5;pointer-events:none;background:radial-gradient(60px 46px at 14% 22%,#2b2350cc 96%,transparent),radial-gradient(40px 34px at 82% 16%,#2b2350cc 96%,transparent),radial-gradient(50px 40px at 70% 82%,#2b2350cc 96%,transparent),radial-gradient(30px 26px at 32% 78%,#2b2350cc 96%,transparent)}
.ddsay{display:flex;gap:8px;align-items:center}
.ddsay .qb{flex:none;width:46px}.ddsay .qb svg{display:block;width:100%;height:auto}
.ddsay p{margin:0;font:700 .98rem/1.4 var(--body);background:var(--soft);color:var(--ink);border-radius:12px;padding:7px 12px;flex:1}
.ddplan{background:var(--surface);color:var(--ink);border:2.5px solid var(--ink);border-radius:16px;padding:10px 14px;display:grid;gap:6px}
.ddplan small{font:900 11px var(--body);letter-spacing:.12em;text-transform:uppercase;color:var(--tomato)}
.ddplan p{margin:0;font:600 1.05rem/1.45 var(--body)}
.ddeq{font:700 clamp(1.35rem,4.6vw,1.8rem)/1.2 var(--display);font-variant-numeric:tabular-nums}
.ddlog{display:grid;gap:2px;font:600 1.08rem/1.4 var(--display);color:var(--muted);font-variant-numeric:tabular-nums}
.ddlog div:last-child{color:var(--ink)}
.ddans{display:flex;flex-wrap:wrap;gap:6px 6px;align-items:center;font:700 1.25rem var(--display)}
.ddans .bx{display:inline-flex;align-items:stretch}
.ddans input{font:700 1.2rem var(--display);width:4.1em;padding:6px;border:2.5px solid var(--ink);border-radius:10px 0 0 10px;background:var(--bg);color:var(--ink);text-align:center;min-width:0;min-height:44px;box-sizing:border-box}
.ddans .pm{font:800 1rem var(--body);width:36px;min-height:44px;border:2.5px solid var(--ink);border-left:0;border-radius:0 10px 10px 0;background:var(--soft);color:var(--ink);cursor:pointer;padding:0}
.ddans input.ok{border-color:var(--good);background:color-mix(in srgb,var(--good) 14%,var(--bg))}
.ddans.no input:not(.ok){animation:rpshake .4s;border-color:var(--bad)}
.ddans .bx:focus-within{outline:3px solid var(--violet);outline-offset:3px;border-radius:10px}.ddans .bx input:focus,.ddans .bx input:focus-visible{outline:none;box-shadow:none}
.ddans .nl{flex-basis:100%;height:0}
.ddpl{display:block;width:100%;max-width:250px;height:auto;margin:2px auto 0}.ddpl text{font-family:var(--body);font-weight:800}.ddpl text:not([fill]){fill:#16233a}.ddnote{margin:0;font:600 .88rem/1.4 var(--body);color:var(--muted)}
.ddrow{display:flex;flex-wrap:wrap;gap:8px}
.ddmc{display:grid;gap:8px}
.ddmc button{border:2.5px solid var(--ink);border-radius:12px;background:var(--surface);color:var(--ink);padding:9px 12px;min-height:46px;cursor:pointer;font:700 1.02rem/1.35 var(--body);text-align:left}
.ddmc button:hover:not(:disabled){background:var(--soft)}
.ddmc button.right{border-color:var(--good);box-shadow:0 0 0 3px var(--good)}.ddmc button.wrong{border-color:var(--bad);opacity:.55}
.ddmc.pics{grid-template-columns:repeat(2,minmax(0,1fr))}.ddmc.pics button{padding:4px;display:grid}.ddmc.pics svg{display:block;width:100%;height:auto;border-radius:8px}
.ddmc.lines{counter-reset:l}.ddmc.lines button{font:700 1.1rem/1.35 var(--display)}
.ddmc.lines button:before{counter-increment:l;content:'Line ' counter(l);font:800 11px var(--body);color:var(--muted);display:inline-block;width:46px}
.rpstep.ddtuck{padding:7px 14px;gap:2px}.rpstep.ddtuck .ddrow,.rpstep.ddtuck .rphint,.rpstep.ddtuck .rprev,.rpstep.ddtuck .ddmc button:not(.right){display:none}
.ddsh{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px}
.ddsh button{border:2.5px solid var(--ink);border-radius:12px;background:var(--surface);color:var(--ink);min-height:50px;font:700 1.1rem var(--display);cursor:pointer}
.ddsh button.sel{box-shadow:0 0 0 4px var(--sun)}.ddsh button.ok{border-color:var(--good);opacity:.7}
.ddplan .hd{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.ddplan .hd i{font:700 12px var(--body);color:var(--muted);white-space:nowrap}
@media (max-width:600px){.ddans .cap input{width:3.1em}.ddans:has(.cap){gap:4px;flex-wrap:nowrap}}.ddans .ddgp{display:inline-flex;align-items:center;gap:6px}.ddans .cap{display:grid;gap:3px;justify-items:center}.ddans .cap small{font:800 13px var(--body);color:var(--muted)}.ddans .par{font-size:2rem;line-height:44px;align-self:end}
.ddfilm{display:grid;border:3px solid #16233a;border-radius:16px;overflow:hidden;background:#fff;color:#16233a;max-width:560px;animation:ddfl .5s ease-out}.ddfilm svg{display:block;width:100%;height:auto}
.ddfr{position:relative;display:block}.ddfr:after{content:'';position:absolute;inset:0;background:#fff;opacity:0;animation:ddsn .7s ease-out}
.ddfc{display:grid;padding:7px 14px 9px}.ddfc b{font:700 1.12rem/1.3 var(--display)}.ddfc small{font:700 13px/1.35 var(--body);color:#56667b}.fbt .ddfilm{margin-top:10px}
.ddfilm .ph{animation:ddzoom 9s ease-in-out infinite alternate;transform-origin:50% 50%}
@keyframes ddzoom{to{transform:scale(1.1) translate(-4px,-2px)}}
@keyframes ddfl{from{transform:translateY(14px);opacity:0}}@keyframes ddsn{0%{opacity:.75}}@keyframes ddmv{from{transform:translate(9px,3px)}to{transform:translate(-9px,-3px)}}@keyframes ddspin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.ddfilm,.ddfilm *,.ddfr:after,.ddscene *,.ddans input{animation:none!important}}
</style>`);

/* ---------- writing quadratics ---------- */
const ddN=n=>{const r=Math.round(n*1000)/1000;return (r<0?'−':'')+Math.abs(r)};
const ddS=n=>`${n<0?'−':'+'} ${ddN(Math.abs(n))}`;                                   /* "+ 5" or "− 5" */
const ddC=(c,v)=>Math.abs(c)===1?(c<0?'−':'')+v:ddN(c)+v;                             /* leading term */
const ddCs=(c,v)=>`${c<0?'−':'+'} ${Math.abs(c)===1?'':ddN(Math.abs(c))}${v}`;        /* signed later term */
const ddB=(h,v='x')=>`(${v} ${h<0?'+':'−'} ${ddN(Math.abs(h))})`;                     /* (x − h) */
const ddQ=(a,b,c,v='x')=>ddC(a,v+'²')+(b?' '+ddCs(b,v):'')+(c?' '+ddS(c):'');
const ddV=(a,h,k,v='x')=>`${a===1?'':a===-1?'−':ddN(a)}${h?ddB(h,v):v}²${k?' '+ddS(k):''}`;
const ddF=(a,p,q)=>`${a===1?'':a===-1?'−':ddN(a)}${ddB(p)}${ddB(q)}`;
const ddPt=(x,y)=>`(${ddN(x)}, ${ddN(y)})`;
const ddBn=n=>n<0?`(${ddN(n)})`:ddN(n);
const ddMM=a=>a>0?['minimum','lowest','less']:['maximum','highest','greater'];
const ddNZ=(m,lo=1)=>R(lo,m)*pick([-1,1]);
function ddRead(s){s=String(s).replace(/[−–—]/g,'-').replace(/[\s,$]/g,'').replace(/^[a-z]=/i,'').replace(/^\+/,'');const m=s.match(/^(-?\d*\.?\d+)\/(\d*\.?\d+)$/);if(m&&+m[2])return +m[1]/+m[2];return /^-?(\d+\.?\d*|\.\d+)$/.test(s)?+s:NaN}
const ddEq=(x,y)=>Math.abs(x-y)<1e-6;

/* ---------- the bay ----------
   R: {a,h,k, dom:[x0,x1]?, board?}. o: {ghost:{a,h,k}, real:0|1 (faint)|2 (solved, labelled), t: 0..1 of the flight drawn} */
const DDSKY=`<g fill="#a9c6dc" stroke="#7fa5c2" stroke-width="1.5"><path d="M0 0V-34H16V-52H34V-28H52V-60H66V0Z"/><path d="M200 0L206 -58H222L228 0ZM240 0L246 -58H262L268 0ZM280 0L286 -58H302L308 0Z"/><path d="M190 -58Q256 -76 326 -62L318 -56H196Z"/><path d="M345 0V-24H362V-40H380V0Z"/></g><g class="bgw" fill="none" stroke="#7fa5c2" stroke-width="2.5"><circle cx="128" cy="-34" r="28"/><path d="M128 -34L112 0M128 -34L144 0M100 -34H156M128 -62V-6M108 -54L148 -14M148 -54L108 -14" stroke-width="1.3"/>${[0,45,90,135,180,225,270,315].map(a=>`<circle cx="${(128+28*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(-34+28*Math.sin(a*Math.PI/180)).toFixed(1)}" r="3.6" fill="#d9f0ff" stroke-width="1.6"/>`).join('')}</g>`;
/* the slow, pale life behind the graph: clouds and a plane above the x-axis, a bumboat on it, fish below it.
   The picture is redrawn often, so --dd (seconds since the page opened) keeps every movement going from where it was. */
function ddLife(W,Hh,wy){const go=(x,y,s,d,art)=>`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s})"><g class="bgo" style="--a:${((d>0?-70:W+70)-x)/s}px;--b:${((d>0?W+70:-70)-x)/s}px;animation-duration:${Math.abs(d)}s">${art}</g></g>`;
  const cl='<path d="M-26 8q-4 -15 12 -14q8 -13 22 -3q17 -1 12 17Z" fill="#fff" opacity=".85"/>',D=Hh-wy;let sky='',sea='';
  if(wy>50)sky+=go(W*.42,Math.min(wy*.3,40),1,70,cl)+go(W*.08,Math.min(wy*.55,76),.7,95,cl);
  if(wy>110)sky+=go(W*.7,Math.min(wy*.22,30),.8,-38,'<g fill="#fff" stroke="#7fa5c2" stroke-width="2" stroke-linejoin="round"><path d="M26 0L38 -13H30L16 -2Z"/><path d="M-30 1Q-28 -6 -14 -6H28Q36 -4 34 3H-20Q-28 4 -30 1Z"/><path d="M-4 1L16 15H9L-12 2Z"/></g>');
  if(D>12)sky+=go(W*.8,wy,.9,-55,'<g class="bgb" fill="#a9c6dc" stroke="#6f97b5" stroke-width="1.8" stroke-linejoin="round"><path d="M-32 -8H32Q28 5 18 6H-20Q-29 4 -32 -8Z"/><path d="M-18 -8V-19H22V-8Z" fill="#d9f0ff"/><path d="M-22 -19H26L22 -25H-18Z"/></g>');
  if(D>90)sea+=go(W*.25,wy+D*.62,1,48,[[0,0],[-24,12],[-28,-10],[-50,2]].map(([x,y])=>`<path d="M${x+9} ${y}q-9 -8 -18 0l-7 -5v10l7 -5q9 8 18 0Z" fill="#d9f0ff" opacity=".7"/>`).join(''));
  return [sky,sea]}
const DDRONE=(x,y,c='#5f50ec')=>`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><path d="M-17 -6H17M-17 -6V-10M17 -6V-10" stroke="#16233a" stroke-width="2.5" stroke-linecap="round"/><ellipse class="rot" cx="-17" cy="-11" rx="10" ry="2.2" fill="#16233a"/><ellipse class="rot" cx="17" cy="-11" rx="10" ry="2.2" fill="#16233a"/><rect x="-11" y="-9" width="22" height="13" rx="6" fill="${c}" stroke="#16233a" stroke-width="2.2"/><circle cx="4" cy="-3" r="3" fill="#fff" stroke="#16233a" stroke-width="1.5"/></g>`;
function ddBox(R,g){const {a,h,k}=R,xs=[0],ys=[0,k];let s;
  if(R.dom){xs.push(...R.dom);ys.push(...R.dom.map(x=>a*(x-h)**2+k));if(R.line)ys.push(R.line.y);s=(R.dom[1]-R.dom[0])/2}
  else{if(R.line)ys.push(R.line.y);const r=Math.sqrt(Math.abs(k/a));s=Math.max(a*k<0?r*1.35:r*.9,2);const w=Math.max(s*1.25,4);xs.push(h-w,h+w,-1.5,1.5);ys.push(k+a*s*s)}
  const span=Math.max(...ys)-Math.min(...ys)||4,wide=Math.max(...xs)-Math.min(...xs);
  let off=false;if(g){if(Math.abs(g.h-h)<=wide*2.2&&Math.abs(g.k-k)<=span*2.5){xs.push(g.h-s*.7,g.h+s*.7);ys.push(g.k)}else off=true}
  let x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const px=(x1-x0)*.07,py=(y1-y0)*.2;
  /* the turning point needs room: 70 px for the drone and its label */
  if(a<0)y1=Math.max(y1,k+(y1-y0)*.14);else y0=Math.min(y0,k-(y1-y0)*.04);
  return {x0:x0-px,x1:x1+px,y0:y0-py,y1:y1+py,off}}
const ddTick=w=>{const p=10**Math.floor(Math.log10(w/7)),m=w/7/p;return p*(m<=1?1:m<=2?2:m<=5?5:10)};
function ddScene(R,o={}){const nar=innerWidth<600,W=nar?430:640,Hh=nar?310:430,v=o.box||(!o.real&&!o.ghost&&!R.dom?{x0:-8,x1:8,y0:-8,y1:8}:ddBox(R,o.ghost)),X=x=>(x-v.x0)/(v.x1-v.x0)*W,Y=y=>Hh-(y-v.y0)/(v.y1-v.y0)*Hh,wy=Y(0),fs=nar?19:17;
  const curve=(q,dom,t=1)=>{const n=90,a0=dom?dom[0]:v.x0,a1=dom?dom[1]:v.x1,pts=[];for(let i=0;i<=n*t+1e-9;i++){const x=a0+(a1-a0)*i/n,y=q.a*(x-q.h)**2+q.k;pts.push([X(x),Math.max(-400,Math.min(Hh+400,Y(y)))])}return pts};
  const pl=(p,st)=>`<polyline points="${p.map(q=>q.map(z=>z.toFixed(1)).join()).join(' ')}" fill="none" stroke-linejoin="round" stroke-linecap="round" ${st}/>`;
  const tx=(x,y,t,cls='',an='middle')=>{const w=t.length*fs*.56,lo=an==='start'?4:an==='end'?w+4:w/2+4,hi=W-(an==='end'?4:an==='start'?w+4:w/2+4);return `<text x="${Math.max(lo,Math.min(hi,x)).toFixed(1)}" y="${Math.max(fs,Math.min(Hh-6,y)).toFixed(1)}" text-anchor="${an}" font-size="${fs}" class="${cls}">${t}</text>`};
  let s=`<rect width="${W}" height="${Hh}" fill="${R.board?'#fffdf5':'#d9f0ff'}"/>`;
  if(!R.board){const life=ddLife(W,Hh,wy);s+=`<circle cx="${W*.86}" cy="${Math.min(46,wy*.4)}" r="20" fill="#ffe08a"/><g transform="translate(${W*.12},${wy}) scale(${nar?.9:1.2})" opacity=".8">${DDSKY}</g>${life[0]}<rect x="0" y="${wy}" width="${W}" height="${Math.max(0,Hh-wy)}" fill="#4aa9d6" opacity=".55"/>${life[1]}`;
    for(let i=1;i<5;i++){const yy=wy+i*24;if(yy<Hh)s+=`<path d="M${(i*67)%90} ${yy}q8 -5 16 0t16 0M${W*.55+(i*41)%120} ${yy}q8 -5 16 0t16 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6" class="bgv" style="animation-duration:${4+i}s"/>`}}
  else for(let i=1;i<8;i++)s+=`<path d="M${W*i/8} 0V${Hh}M0 ${Hh*i/8}H${W}" stroke="#d8dfe6" stroke-width="1"/>`;
  s+=`<path d="M0 ${wy}H${W}" stroke="#16233a" stroke-width="2.5"/><path d="M${X(0)} 0V${Hh}" stroke="#16233a" stroke-width="2.5"/>${tx(W-8,R.dom&&!R.board&&o.real===2?Math.min(wy+2*fs+8,Hh-6):R.dom&&R.a<0&&wy+fs+4<Hh?wy+fs+4:wy-7,(R.ax||['x','y'])[0],'','end')}${tx(X(0)+7,fs,(R.ax||['x','y'])[1],'','start')}`;
  if(o.real===2&&!R.board){const sx=ddTick(v.x1-v.x0),sy=ddTick(v.y1-v.y0),r0=R.a*R.k<0?Math.sqrt(-R.k/R.a):null,c0=R.a*R.h*R.h+R.k,far=(z,L,m)=>L.every(q=>Math.abs(z-q)>m),yb=wy+fs+4<Hh?wy+fs+1:wy-7;
    for(let i=Math.ceil(v.x0/sx);i*sx<=v.x1;i++){const x=X(i*sx);if(i)s+=`<path d="M${x} 0V${Hh}" stroke="#fff" stroke-width="1.4" opacity=".6"/>`;if(i&&x>16&&x<W-34&&far(x,[X(R.h),...(r0===null?[]:[X(R.h-r0),X(R.h+r0)])],36))s+=`<text class="tk" x="${x}" y="${yb}" text-anchor="middle" font-size="${fs-2}">${ddN(i*sx)}</text>`}
    for(let i=Math.ceil(v.y0/sy);i*sy<=v.y1;i++){const y=Y(i*sy);if(i)s+=`<path d="M0 ${y}H${W}" stroke="#fff" stroke-width="1.4" opacity=".6"/>`;if(i&&y>fs*2.2&&y<Hh-10&&far(y,[Y(R.k),Y(c0),wy],20))s+=`<text class="tk" x="${X(0)-6}" y="${y+5}" text-anchor="end" font-size="${fs-2}">${ddN(i*sy)}</text>`}
    if((o.t??1)>=1&&R.k&&!R.dom)s+=`<path d="M${X(R.h)} ${Y(R.k)}V${wy}M${X(R.h)} ${Y(R.k)}H${X(0)}" stroke="#ef5240" stroke-width="3" stroke-dasharray="7 6" fill="none"/>`}
  if(R.line&&o.real===2)s+=`<path d="M0 ${Y(R.line.y)}H${W}" stroke="#ef5240" stroke-width="3" stroke-dasharray="12 7"/>${tx(W-8,Y(R.line.y)+(R.line.y>R.k?-8:fs+6),`${R.line.t}: ${ddN(R.line.y)} m`,'you','end')}`;
  let dr=null;
  if(o.real){const p=curve(R,R.dom,o.t??1);
    if(o.real===1)s+=pl(p,'stroke="#0b968b" stroke-width="4" opacity=".55" stroke-dasharray="2 9"');
    else{s+=pl(p,'stroke="#fff" stroke-width="9" opacity=".8"')+pl(p,'stroke="#0b7f76" stroke-width="5"');dr=[p[p.length-1],'#5f50ec'];
      if((o.t??1)>=1){const lab=(x,y,t,dy,an)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="5.5" fill="#16233a" stroke="#fff" stroke-width="2"/>${tx(X(x)+(an==='start'?9:an==='end'?-9:0),Y(y)+dy,t,'',an)}`;
        const r=R.a*R.k<0?Math.sqrt(-R.k/R.a):null,inD=x=>x>=(R.dom?R.dom[0]:v.x0)-1e-6&&x<=(R.dom?R.dom[1]:v.x1)+1e-6;
        if(r!==null)[R.h-r,R.h+r].forEach((x,i)=>{if(inD(x))s+=lab(x,0,ddEq(x*10,Math.round(x*10))?ddN(x):'≈ '+ddN(Math.round(x*10)/10),-10,(i===1)===(R.a<0)?'start':'end')});
        const c=R.a*R.h*R.h+R.k;if(inD(0)&&c>v.y0&&c<v.y1&&c)s+=lab(0,c,ddN(c),5,R.h>0?'end':'start');
        const px=X(R.h),py=Y(R.k),big=fs+4,t=ddPt(R.h,R.k),w=t.length*big*.3+8;s+=`<circle cx="${px}" cy="${py}" r="9" fill="#ef5240" stroke="#fff" stroke-width="3"/><text class="tp" x="${Math.max(w,Math.min(W-w,px))}" y="${R.a>0?py+big+13:py-(R.board?18:44)}" text-anchor="middle" font-size="${big}">${t}</text>`;dr=[[px,py-(R.board?0:20)],'#5f50ec']}}}
  if(o.ghost){if(v.off)s+=tx(W/2,Hh*.5,'Your drone flew off the chart!','you');else{const p=curve(o.ghost,null);s+=pl(p,'stroke="#de3f46" stroke-width="4.5" stroke-dasharray="11 8"');dr=[[X(o.ghost.h),Y(o.ghost.k)],'#de3f46'];
    s+=tx(X(o.ghost.h),Y(o.ghost.k)+(o.ghost.a>0?fs+9:-20),`You: ${ddPt(o.ghost.h,o.ghost.k)}`,'you')}
    if(o.real)s+=tx(8,Hh-8,'Dotted green: the real path','','start')}
  if(!o.real&&!o.ghost&&!R.board)dr=[[W*.5,Math.max(34,Math.min(Hh*.45,wy-30))],'#5f50ec'];
  if(dr&&!(R.board))s+=DDRONE(dr[0][0],dr[0][1],dr[1]);
  return `<svg class="ddm" style="--dd:-${(performance.now()/1000).toFixed(2)}s" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${o.real===2?`Flight path turning at ${ddPt(R.h,R.k)}`:'Chart of the bay'}"><defs><clipPath id="ddcp"><rect width="${W}" height="${Hh}"/></clipPath></defs><g clip-path="url(#ddcp)">${s}</g></svg>`}

/* algebra plates for x² + Bx: the x term shared between two sides, with the corner empty or full (used in the hints) */
function ddPlates(B,full){const n=ddN(B/2),u=112,w=62,x=58,y=36,r=(X,Y,W,H,f,t,d)=>`<rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="5" fill="${f}" stroke="#16233a" stroke-width="2.5" ${d?'stroke-dasharray="6 5"':''}/><text x="${X+W/2}" y="${Y+H/2+6}" text-anchor="middle" font-size="18">${t}</text>`,l=(X,Y,t)=>`<text x="${X}" y="${Y}" text-anchor="middle" font-size="17" fill="#c22f37">${t}</text>`,c=B<0?'#f7b9b4':'#ffe08a';
  return `<svg class="ddpl" viewBox="0 0 250 226" role="img" aria-label="Algebra plates: x squared, two plates of ${n}x, and ${full?ddN(B*B/4)+' in the corner':'an empty corner'}"><rect width="250" height="226" rx="12" fill="#fffdf5"/>${r(x,y,u,u,'#bfe6e2','x²')}${r(x+u+3,y,w,u,c,n+'x')}${r(x,y+u+3,u,w,c,n+'x')}${full?r(x+u+3,y+u+3,w,w,'#9fdcb4','+'+ddN(B*B/4)):r(x+u+3,y+u+3,w,w,'#fff','?',1)}${l(x+u/2,y-11,'x')}${l(x+u+3+w/2,y-11,n)}${l(x-24,y+u/2+6,'x')}${l(x-24,y+u+w/2+9,n)}</svg>`}

/* ---------- reusable steps ---------- */
const ddTP=(a,h,k,o={})=>({q:o.q||'What are the <b>coordinates</b> of the turning point?',boxes:[{pre:'(',ans:h,lab:'x-coordinate',cap:1},{pre:',',suf:')',ans:k,lab:'y-coordinate',cap:1}],ghost:v=>({a,h:v[0],k:v[1]}),
  bad:v=>ddEq(v[0],-h)&&!ddEq(h,0)?`Put x = ${ddN(v[0])} in the bracket: ${ddN(v[0])} ${ddS(-h)} = ${ddN(v[0]-h)}, not 0. The drone turns where the bracket is 0.`
    :ddEq(v[0],k)&&ddEq(v[1],h)?'Those are the wrong way round. x comes from the bracket, y is the number outside.'
    :ddEq(v[1],-k)?`The square is 0 at the turning point, so y is just what is left: ${ddN(k)}.`:ddEq(v[0],h)?'x is right. When the bracket is 0, what is left for y?':ddEq(v[1],k)?'y is right. Which x makes the bracket 0?':'Make the bracket 0 to find x. Then y is the number left outside.',
  hint:`When is ${ddB(h)}² as small as it can be? A square is never negative, so the smallest is 0.`,
  show:`${ddB(h)} = 0 when x = <b>${ddN(h)}</b>. Then the square is 0 and y = <b>${ddN(k)}</b>. The turning point is ${ddPt(h,k)}.`});
/* above / below / crosses, then the reason that proves it */
function ddWet(a,k){const w=a*k<0?2:k>0?0:1,m=ddMM(a);
  const q1={q:'Does the curve meet the x-axis (the water)?',mc:[['No. It is completely <b>above</b> the x-axis.',''],['No. It is completely <b>below</b> the x-axis.',''],['Yes. It <b>cuts</b> the x-axis at two points.','']],ans:w,
    hint:`Is the turning point the lowest or the highest point? Is it above or below the x-axis?`,show:`a is ${a>0?'positive, so the turning point is the lowest point':'negative, so the turning point is the highest point'}, and it is at height ${ddN(k)}.`};
  q1.mc[0][1]=a<0?'A ∩ curve always comes down in the end. It cannot stay above the x-axis forever.':'Look at the lowest height. It is below 0.';q1.mc[1][1]=a>0?'A ∪ curve always goes up in the end. It cannot stay below the x-axis forever.':'Look at the highest height. It is above 0.';q1.mc[2][1]=`Its ${m[1]} height is ${ddN(k)}, and it never goes ${a>0?'lower':'higher'}.`;
  const right=w===2?`The ${m[1]} point is at height ${ddN(k)}, and a ${a>0?'∪ curve goes up':'∩ curve goes down'} from there, so it must cut the x-axis.`:`a is ${a>0?'positive':'negative'}, and the ${m[1]} point is at height ${ddN(k)}, which is ${k>0?'above':'below'} 0.`;
  const o=shuffle([[right,''],[`a is ${a>0?'positive':'negative'}, and the y-intercept is ${a*1>0?'positive':'negative'}.`,`That is not enough. ${a>0?'y = x² − 6x + 5 has both, yet it crosses at 1 and 5.':'y = −x² + 6x − 5 has both, yet it crosses at 1 and 5.'} You need the turning point.`],
    ['It cannot be factorised.',`That is not proof. x² + 12x + 1 cannot be factorised with whole numbers, but it still crosses the x-axis.`]]);
  return [q1,{q:'Which reason proves your answer?',mc:o,ans:o.findIndex(x=>!x[1]),hint:'You need the direction of the curve AND the height of its turning point.',show:right}]}
/* complete the square in one go: y = a(x − h)² + k. The pupil is just asked. Hints come one at a time, then the algebra plates.
   o.minus: the bracket already shows a minus sign, so h itself is typed. */
function ddCts(a,h,k,o={}){const B=-2*h,n=h*h,c=k+a*n,C=c?' '+ddS(c):'',A=a===1?'':a===-1?'−':ddN(a),out=a===1?`x² ${ddCs(B,'x')}`:`${A}(x² ${ddCs(B,'x')})`,m=o.minus?1:-1,
    first=a===1?'':`Factorise ${ddN(a)} out of the x² and x terms first: y = ${out}${C}. `,back=a===1?`−${n}`:`${ddN(a)} × (−${n}) = ${ddN(-a*n)}`;
  return {q:'Complete the square.',boxes:[{pre:`y = ${A}(x ${o.minus?'−':'+'}`,ans:m*h,lab:'number in the bracket'},{pre:')² +',ans:k,lab:'number outside'}],note:o.minus?'':'If a number is negative, type its minus sign. For x − 5, type −5.',...(o.noGhost?{}:{ghost:v=>({a,h:m*v[0],k:v[1]})}),
    bad:v=>{const b=m*v[0];return ddEq(b,-h)&&!ddEq(h,0)?'Check the sign of the number in the bracket.':ddEq(Math.abs(b),2*Math.abs(h))?`Halve ${ddN(B)} to get the number in the bracket.`:!ddEq(b,h)?`${first}The number in the bracket is half of ${ddN(B)}.`
      :ddEq(v[1],c)?`The bracket is right. Squaring it adds an extra ${n}${a===1?'':' inside'}, so you must take it away: ${back}.`:a!==1&&ddEq(v[1],c-n)?`The bracket is right. Multiply the −${n} by ${ddN(a)} as it leaves the bracket: ${back}.`:`The bracket is right. For the number outside, work out ${ddN(-a*n)}${C}.`},
    hints:[[`${first}What is half of ${ddN(B)}?`],[`Use algebra plates. Share the ${ddN(B)}x equally between two sides. Which number fills the corner to make a square?`,()=>ddPlates(B)],[`The corner is ${ddBn(B/2)}² = ${n}. You added ${n}${a===1?'':' inside the bracket'}, so take it away again: ${back}${c?`. Then work out ${ddN(-a*n)}${C}`:''}.`,()=>ddPlates(B,1)]],
    show:`Half of ${ddN(B)} is <b>${ddN(-h)}</b>. y = ${a===1?`${ddB(h)}² − ${n}`:`${A}[${ddB(h)}² − ${n}]`}${C} = <b>${ddV(a,h,k)}</b>.`,log:`y = ${ddV(a,h,k)}`}}

/* a small unlabelled sketch for the picture choices */
function ddThumb(a,h,k){const W=200,H=140,m=7,n=11,X=x=>(x+m)/(2*m)*W,Y=y=>H/2-y/(2*n)*H;let p='';for(let x=-m;x<=m+.01;x+=.2)p+=`${X(x).toFixed(1)},${Math.max(-60,Math.min(H+60,Y(a*(x-h)**2+k))).toFixed(1)} `;
  return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><rect width="${W}" height="${H}" fill="#fffdf5"/><rect y="${H/2}" width="${W}" height="${H/2}" fill="#4aa9d6" opacity=".22"/><path d="M0 ${H/2}H${W}M${W/2} 0V${H}" stroke="#16233a" stroke-width="2"/><g font-size="15" font-weight="800" fill="#16233a" font-family="var(--body)"><text x="${W-13}" y="${H/2-6}">x</text><text x="${W/2+6}" y="14">y</text></g><polyline points="${p}" fill="none" stroke="#0b7f76" stroke-width="4"/><circle cx="${X(h)}" cy="${Y(k)}" r="5" fill="#ef5240" stroke="#16233a" stroke-width="1.5"/></svg>`}

/* ---------- Core flights ---------- */
const ddShop=[{name:'Drone rides for sale',w:'drone rides',ax:'rides sold'},{name:'Photos for sale',w:'photo prints',ax:'prints sold'},{name:'T-shirts for sale',w:'T-shirts',ax:'T-shirts sold'}];
const DD={
 gate(){const a=pick([1,2,-1,-2]),h=ddNZ(5),k=pick([-10,-8,-6,-5,-4,4,5,6,8,10]),m=ddMM(a);
  const sh=[['Upwards, <b>∪</b>. The turning point is the <b>lowest</b> point.','The number in front of the bracket is negative, so the curve opens downwards: ∩.'],['Downwards, <b>∩</b>. The turning point is the <b>highest</b> point.','The number in front of the bracket is positive, so the curve opens upwards: ∪.']];
  return {a,h,k,name:'Find the turning point',story:'Find the turning point of this curve.',eq:`y = ${ddV(a,h,k)}`,steps:[{q:'Which way does the curve open?',mc:sh,ans:a>0?0:1,hint:'Look at the number in front of the bracket. Positive or negative?',show:`a = ${ddN(a)} is ${a>0?'positive: ∪':'negative: ∩'}.`},ddTP(a,h,k)],
   work:[`y = ${ddV(a,h,k)}`,`${ddB(h)}² is 0 when x = ${ddN(h)}`,`Turning point: ${ddPt(h,k)}`,`${m[0][0].toUpperCase()+m[0].slice(1)} value of y: ${ddN(k)}`],win:`The drone turns at ${ddPt(h,k)}.`}},
 value(){const a=pick([1,2,3,-1,-2]),h=ddNZ(6,2),k=pick([-12,-10,-8,-5,5,8,10,12].filter(q=>Math.abs(q)!==Math.abs(h))),m=ddMM(a),o=ddMM(-a);
  const f=shuffle([[`The ${m[0]} value of y is <b>${ddN(k)}</b>, when x = ${ddN(h)}.`,''],[`The ${m[0]} value of y is <b>${ddPt(h,k)}</b>.`,`${ddPt(h,k)} is a point on the graph. The value of y is one number, the height: ${ddN(k)}.`],[`The ${o[0]} value of y is <b>${ddN(k)}</b>, when x = ${ddN(h)}.`,`a = ${ddN(a)} is ${a>0?'positive, so the curve is ∪ and turns at its lowest point':'negative, so the curve is ∩ and turns at its highest point'}.`],[`The ${m[0]} value of y is <b>${ddN(h)}</b>, when x = ${ddN(k)}.`,`x and y are swapped. The bracket gives x, and the number outside gives y.`]]);
  const sq=`${ddB(h)}²`,g=shuffle([[`${sq} is always positive.`,`Nearly! At x = ${ddN(h)} the square is 0, which is not positive. That is exactly when y = ${ddN(k)}.`],[`${sq} is 0 or more, and it is 0 when x = ${ddN(h)}.`,''],[`The y-intercept is ${ddN(k)}.`,`At the y-intercept x is 0, and there y = ${ddN(a*h*h+k)}.`]]);
  return {a,h,k,name:'Maximum or minimum value',story:`Find the maximum or minimum value of y.`,eq:`y = ${ddV(a,h,k)}`,steps:[{q:'Which statement is correct?',mc:f,ans:f.findIndex(x=>!x[1]),hint:'Is a positive or negative? And is the answer a point, or one number?',show:`The turning point is ${ddPt(h,k)}, so the ${m[0]} value is its height, ${ddN(k)}.`},
    {q:`Why can y never be ${m[2]} than ${ddN(k)}?`,mc:g,ans:g.findIndex(x=>!x[1]),hint:`What is the smallest a square can be?`,show:`${sq} ≥ 0. It can be 0, but never negative.`}],
   work:[`${sq} ≥ 0 for all values of x`,`So ${ddV(a,h,k)} ${a>0?'≥':'≤'} ${ddN(k)}`,`${m[0][0].toUpperCase()+m[0].slice(1)} value: ${ddN(k)}, when x = ${ddN(h)}`],win:`${m[0][0].toUpperCase()+m[0].slice(1)} value ${ddN(k)}, at x = ${ddN(h)}.`}},
 square(){const n=pick([1,2,3,4,5,6]),h=Math.random()<.5?n:-n,B=-2*h,k=-n*n;
  return {a:1,h,k,name:'Complete the square',story:'Rewrite this equation to show its turning point.',eq:`y = x² ${ddCs(B,'x')}`,steps:[ddCts(1,h,k)],
   work:[`Half of ${ddN(B)} is ${ddN(-h)}, and ${ddBn(-h)}² = ${n*n}`,`y = x² ${ddCs(B,'x')} + ${n*n} − ${n*n}`,`y = ${ddV(1,h,k)}`,`Turning point: ${ddPt(h,k)}`],win:`y = ${ddV(1,h,k)}, so it turns at ${ddPt(h,k)}.`}},
 cross(){const a=pick([1,2,-1,-2]),[p,q]=pick([[1,5],[2,4],[1,3],[2,6],[1,7],[-1,3],[-2,4],[-1,5],[-3,1],[-5,-1],[-4,-2]]),h=(p+q)/2,k=-a*(q-h)**2,b=-a*(p+q),c=a*p*q;
  return {a,h,k,name:'Find the intercepts',story:'The same curve is written in two forms.',eq:`y = ${ddF(a,p,q)}<br>y = ${ddQ(a,b,c)}`,steps:[{q:'What are the <b>coordinates</b> of the <b>y-intercept</b>? This is where the curve cuts the y-axis.',boxes:[{pre:'(',ans:0,lab:'x-coordinate',cap:1},{pre:',',suf:')',ans:c,lab:'y-coordinate',cap:1}],
     bad:v=>ddEq(v[0],c)&&ddEq(v[1],0)?`${ddPt(c,0)} is on the x-axis. Everywhere on the y-axis, x is 0, so 0 goes first.`:!ddEq(v[0],0)?'Every point on the y-axis has x = 0.':'Put x = 0 in the second form. What is left?',hint:'On the y-axis, x = 0. Put x = 0 in the second form.',show:`Put x = 0: y = ${ddN(c)}. The point is <b>${ddPt(0,c)}</b>.`},
    {q:'What are the <b>x-intercepts</b>? These are the two values of x where y = 0.',any:1,boxes:[{pre:'x =',ans:p},{pre:'or x =',ans:q}],bad:v=>(ddEq(v[0],-p)&&ddEq(v[1],-q))||(ddEq(v[0],-q)&&ddEq(v[1],-p))?`Put x = ${ddN(v[0])} in: neither bracket is 0. Which x makes ${ddB(p)} equal 0?`:'Each bracket gives one answer: make it equal 0.',hint:`${ddB(p)}${ddB(q)} = 0 when one of the brackets is 0.`,show:`${ddB(p)} = 0 gives x = <b>${ddN(p)}</b>. ${ddB(q)} = 0 gives x = <b>${ddN(q)}</b>.`}],
   work:[`x = 0: y = ${ddN(c)}, so it cuts the y-axis at ${ddPt(0,c)}`,`y = 0: ${ddB(p)} = 0 or ${ddB(q)} = 0`,`It cuts the x-axis at ${ddPt(p,0)} and ${ddPt(q,0)}`],win:`It crosses at ${ddPt(0,c)}, ${ddPt(p,0)} and ${ddPt(q,0)}.`}},
 sym(){const a=pick([1,2,-1,-2]),d=pick([1,2,3]),h=ddNZ(4),p=h-d,q=h+d,k=-a*d*d;if(p===0||q===0)return DD.sym();
  return {a,h,k,name:'Turning point by symmetry',story:`The x-intercepts of this curve are ${ddN(p)} and ${ddN(q)}. Use symmetry to find the turning point.`,eq:`y = ${ddF(a,p,q)}`,steps:[ddMid(p,q),ddMidY(a,p,q,h,k)],
   work:[`x = (${ddN(p)} + ${ddBn(q)}) ÷ 2 = ${ddN(h)}`,`y = ${a===1?'':ddN(a)+' × '}${ddBn(h-p)} × ${ddBn(h-q)} = ${ddN(k)}`,`Turning point: ${ddPt(h,k)}`],win:`The drone turns at ${ddPt(h,k)}.`}},
 wet(){const a=pick([1,2,-1,-2]),k=pick([-9,-6,-4,-2,2,4,6,9]),h=ddNZ(5);
  return {a,h,k,name:'Above, below or crossing?',story:'Decide whether this curve meets the x-axis.',eq:`y = ${ddV(a,h,k)}`,steps:ddWet(a,k),work:[`Turning point: ${ddPt(h,k)}`,`a = ${ddN(a)}, so this is the ${ddMM(a)[1]} point`,a*k<0?'It crosses the x-axis':`It stays completely ${k>0?'above':'below'} the x-axis`],win:a*k<0?'It cuts the x-axis at two points.':`It is completely ${k>0?'above':'below'} the x-axis.`}},

/* prelim style: sketch y = a(x − h)² + k, showing the turning point and the y-intercept */
 sketch(){const a=pick([1,-1]),h=ddNZ(3),k=pick([-6,-5,-4,-3,-2,2,3,4,5,6].filter(q=>q+a*h*h)),c=a*h*h+k;
  const o=shuffle([[1,1,1,''],[1,-1,1,`This one turns at x = ${ddN(-h)}. There the bracket is ${ddN(-2*h)}, not 0.`],[-1,1,1,`This one opens ${a>0?'downwards':'upwards'}. The number in front of the bracket is ${a>0?'positive':'negative'}.`],[1,1,-1,`This one turns at height ${ddN(-k)}. The number outside the bracket is ${ddN(k)}.`]]);
  return {a,h,k,name:'Choose the sketch',story:'Which sketch shows this curve? The red dot marks the turning point.',eq:`y = ${ddV(a,h,k)}`,steps:[{q:'Tap the correct sketch.',pics:1,mc:o.map(([A,H,K,w],i)=>[ddThumb(a*A,h*H,k*K),w,`Sketch ${i+1}: opens ${a*A>0?'upwards':'downwards'}, turns ${h*H>0?'right':'left'} of the y-axis and ${k*K>0?'above':'below'} the x-axis`]),ans:o.findIndex(x=>!x[3]),hint:'First check the direction: ∪ or ∩. Then find x where the bracket is 0. Then look at the number outside.',show:`It opens ${a>0?'upwards':'downwards'} and turns at ${ddPt(h,k)}.`},
    {q:'What is the <b>y-intercept</b>? This is the value of y when x = 0.',boxes:[{pre:'y =',ans:c}],bad:([v])=>ddEq(v,k)?`${ddN(k)} is the height at the turning point. On the y-axis x is 0, so work out ${a<0?'−':''}(0 ${ddS(-h)})² ${ddS(k)}.`:ddEq(v,-a*h*h+k)?`${ddBn(-h)}² is +${h*h}. ${a<0?`Then the minus in front makes it −${h*h}.`:'A square is never negative.'}`:'Put x = 0 into the equation. Square first.',hint:`Put x = 0: ${a<0?'−':''}(${ddN(-h)})² ${ddS(k)}`,show:`${a<0?'−':''}(${ddN(-h)})² ${ddS(k)} = ${ddN(a*h*h)} ${ddS(k)} = <b>${ddN(c)}</b>.`}],
   work:[`a = ${ddN(a)}, so the curve is ${a>0?'∪':'∩'}`,`Turning point: ${ddPt(h,k)}`,`x = 0: y = ${ddN(c)}, so it cuts the y-axis at ${ddPt(0,c)}`],win:`It turns at ${ddPt(h,k)} and cuts the y-axis at ${ddPt(0,c)}.`}},
/* prelim style: x² − 14x + p is a perfect square, find p */
 perf(){const h=ddNZ(9,2),B=-2*h,n=h*h;
  return {a:1,h,k:0,name:'Touches the x-axis once',story:'This curve touches the x-axis at one point only. That happens when the right side is a <b>perfect square</b>.',eq:`y = x² ${ddCs(B,'x')} + p`,steps:[{q:'Find the value of p that makes a perfect square.',boxes:[{pre:'p =',ans:n}],ghost:([v])=>({a:1,h,k:v-n}),bad:([v])=>ddEq(v,-n)?`${ddBn(-h)}² = ${ddN(-h)} × ${ddBn(-h)} = +${n}. A square is never negative.`:ddEq(v,B*B)?`That is ${ddN(B)} squared. Halve ${ddN(B)} first.`:ddEq(Math.abs(v),Math.abs(h))?`${ddN(v)} is only the half. Now square it.`:`Halve ${ddN(B)}, then square.`,hint:`p = (half of ${ddN(B)})²`,show:`Half of ${ddN(B)} is ${ddN(-h)}, and ${ddBn(-h)}² = <b>${n}</b>.`,log:`y = x² ${ddCs(B,'x')} + ${n} = ${ddB(h)}²`},
    {q:'What is the value of x where the curve touches the x-axis?',boxes:[{pre:'x =',ans:h}],ghost:([v])=>({a:1,h:v,k:0}),bad:([v])=>ddEq(v,-h)?`At x = ${ddN(v)} the bracket is ${ddN(v-h)}, not 0.`:`Solve ${ddB(h)}² = 0.`,hint:`${ddB(h)} = 0`,show:`${ddB(h)} = 0 when x = <b>${ddN(h)}</b>.`}],
   work:[`Half of ${ddN(B)} is ${ddN(-h)}`,`p = ${ddBn(-h)}² = ${n}`,`y = ${ddB(h)}², which is 0 when x = ${ddN(h)}`],win:`p = ${n}. It touches the x-axis at x = ${ddN(h)}.`}},

/* ---------- Stretch flights: complete the square, step by step ---------- */
 cts1(){const h=ddNZ(6),k=pick([-20,-15,-10,-8,-5,-4,3,4,5,6,10].filter(q=>q+h*h!==0)),B=-2*h,c=h*h+k,n=h*h;
  return {a:1,h,k,name:'Complete the square',story:'Rewrite this equation to show its turning point.',eq:`y = x² ${ddCs(B,'x')} ${ddS(c)}`,steps:[ddCts(1,h,k),ddTP(1,h,k)],
   work:[`y = x² ${ddCs(B,'x')} + ${n} − ${n} ${ddS(c)}`,`y = ${ddV(1,h,k)}`,`Turning point: ${ddPt(h,k)}`],win:`y = ${ddV(1,h,k)} turns at ${ddPt(h,k)}.`}},
 cts2(){const a=pick([2,3,-2,2,3]),h=ddNZ(4),k=pick([-10,-8,-5,-4,4,5,7,10]),b=-2*a*h,c=a*h*h+k,B=-2*h,n=h*h;if(!c)return DD.cts2();
  const A=a===-1?'−':ddN(a);
  return {a,h,k,name:'Take out the factor',story:`The number in front of x² is ${ddN(a)}. Rewrite the equation to show the turning point.`,eq:`y = ${ddQ(a,b,c)}`,steps:[
    ddCts(a,h,k),ddTP(a,h,k)],
   work:[`y = ${A}(x² ${ddCs(B,'x')}) ${ddS(c)}`,`y = ${A}[${ddB(h)}² − ${n}] ${ddS(c)}`,`y = ${ddV(a,h,k)}`,`Turning point: ${ddPt(h,k)}`],win:`y = ${ddV(a,h,k)} turns at ${ddPt(h,k)}.`}},
 maxv(){const h=ddNZ(5),c=R(1,10),k=c+h*h,b=2*h,B=-2*h,n=h*h;
  return {a:-1,h,k,name:'Maximum value',story:'The terms are in a different order. Find the maximum value of y.',eq:`y = ${c} ${ddCs(b,'x')} − x²`,steps:[
    ddCts(-1,h,k),
    {q:'What is the maximum value of y, and which value of x gives it?',boxes:[{pre:'Maximum value:',ans:k},{pre:'when x =',ans:h}],ghost:v=>({a:-1,h:v[1],k:v[0]}),bad:v=>ddEq(v[0],h)&&ddEq(v[1],k)?'Those are swapped. The maximum value is y, the number outside the bracket.':ddEq(v[0],c)?`${c} is the value of y when x = 0, not the maximum.`:ddEq(v[1],-h)?`At x = ${ddN(-h)} the bracket is ${ddN(-2*h)}, not 0.`:'Read both numbers from the completed square.',hint:`The maximum happens when the bracket is 0. Then y is the number outside.`,show:`${ddB(h)} = 0 when x = <b>${ddN(h)}</b>. Then y = <b>${k}</b>.`}],
   work:[`y = −(x² ${ddCs(B,'x')}) + ${c}`,`y = −[${ddB(h)}² − ${n}] + ${c}`,`y = ${ddV(-1,h,k)}`,`Maximum value ${k}, when x = ${ddN(h)}`],win:`The maximum value is ${k}, not ${c}.`}},
 wet2(){const a=pick([1,2,-1,-2]),h=ddNZ(4),k=pick(a>0?[2,3,5,-4,-5,-9]:[-2,-3,-5,4,5,9]),b=-2*a*h,c=a*h*h+k;if(!c||(c>0)!==(a>0))return DD.wet2();const A=a===1?'':a===-1?'−':ddN(a);
  return {a,h,k,name:'Above, below or crossing?',story:'Does this curve meet the x-axis? Complete the square to be sure.',eq:`y = ${ddQ(a,b,c)}`,steps:[ddCts(a,h,k),...ddWet(a,k)],
   work:[`y = ${ddV(a,h,k)}`,`a = ${ddN(a)}, and the ${ddMM(a)[0]} value is ${ddN(k)}`,a*k<0?'So the curve crosses the x-axis':`So the curve lies completely ${k>0?'above':'below'} the x-axis`],win:a*k<0?'It cuts the x-axis at two points.':`It lies completely ${k>0?'above':'below'} the x-axis.`}},
 sym2(){const a=pick([2,3,-2]),d=pick([1,2,3]),h=ddNZ(4),p=h-d,q=h+d,k=-a*d*d;if(!p||!q)return DD.sym2();const b=-2*a*h,c=a*p*q,A=ddN(a);
  return {a,h,k,name:'Use the symmetry',story:'This one factorises, so you can use symmetry instead of completing the square.',eq:`y = ${ddQ(a,b,c)}`,steps:[{q:`Factorise ${A} out of every term.`,boxes:[{pre:`y = ${A}(x² +`,ans:-2*h,lab:'x coefficient'},{pre:'x +',suf:')',ans:p*q,lab:'constant'}],bad:v=>ddEq(v[1],c)||ddEq(v[0],b)?`Divide every term by ${A}, including the last one.`:`${A} × each number must give back ${ddN(b)} and ${ddN(c)}.`,hint:`${ddN(b)} ÷ ${ddBn(a)} and ${ddN(c)} ÷ ${ddBn(a)}`,show:`${ddN(b)} ÷ ${ddBn(a)} = <b>${ddN(-2*h)}</b> and ${ddN(c)} ÷ ${ddBn(a)} = <b>${ddN(p*q)}</b>.`,log:`y = ${A}(x² ${ddCs(-2*h,'x')} ${ddS(p*q)})`},
    {q:'Factorise the bracket. What are the two <b>x-intercepts</b>?',any:1,boxes:[{pre:'x =',ans:p},{pre:'or x =',ans:q}],bad:v=>(ddEq(v[0],-p)&&ddEq(v[1],-q))||(ddEq(v[0],-q)&&ddEq(v[1],-p))?'Those are the numbers in the brackets. The x that makes a bracket 0 has the opposite sign.':`Find two numbers that multiply to ${ddN(p*q)} and add to ${ddN(-2*h)}. Then flip their signs.`,hint:`Two numbers that multiply to ${ddN(p*q)} and add to ${ddN(-2*h)}.`,show:`y = ${ddF(a,p,q)}, so x = <b>${ddN(p)}</b> or x = <b>${ddN(q)}</b>.`,log:`y = ${ddF(a,p,q)}`},ddMid(p,q),ddMidY(a,p,q,h,k)],
   work:[`y = ${ddF(a,p,q)}`,`x = (${ddN(p)} + ${ddBn(q)}) ÷ 2 = ${ddN(h)}`,`y = ${ddN(a)} × ${ddBn(h-p)} × ${ddBn(h-q)} = ${ddN(k)}`,`Turning point: ${ddPt(h,k)}`],win:`The drone turns at ${ddPt(h,k)}.`}},
 story(){const [h,r]=pick([[2,3],[2,4],[3,4],[3,5],[4,5],[4,6],[5,6],[3,7]]),k=r*r,c=k-h*h,L=h+r;
  return {a:-1,h,k,dom:[0,L],ax:['distance (m)','height (m)'],name:'Delivery flight',story:`A drone takes off from a balcony above the bay and lands on the water. After it has flown x metres across, its height is y metres.`,eq:`y = −x² ${ddCs(2*h,'x')} + ${c}`,steps:[
    ddCts(-1,h,k,{minus:1,noGhost:1}),
    {q:'What is the maximum height, and what is x at that point?',boxes:[{pre:'Height',suf:'m',ans:k,lab:'maximum height'},{pre:'at x =',suf:'m',ans:h,lab:'distance'}],bad:v=>ddEq(v[0],c)?`${c} m is the height of the balcony, when x = 0.`:ddEq(v[0],h)&&ddEq(v[1],k)?'Those are swapped. The height is y.':'Read them from the completed square.',hint:'The turning point is (h, k). Which one is the height?',show:`The turning point is ${ddPt(h,k)}: height <b>${k} m</b>, <b>${h} m</b> across.`},
    {q:'What is x when the drone lands on the water (y = 0)?',boxes:[{pre:'x =',suf:'m',ans:L}],bad:([v])=>ddEq(v,r)?`(x − ${h})² = ${k} gives x − ${h} = ±${r}. Now add ${h}.`:ddEq(v,h-r)?'That is behind the balcony. The drone flies forwards, so x is positive.':ddEq(v,2*h)?`At x = ${2*h} it is back at the balcony's height, not on the water.`:`On the water y = 0, so (x − ${h})² = ${k}.`,hint:`y = 0, so (x − ${h})² = ${k}. Remember ±.`,show:`(x − ${h})² = ${k}, so x = ${h} ± ${r}. That gives ${L} or ${ddN(h-r)}. Distance is positive, so <b>${L} m</b>.`}],
   work:[`y = ${ddV(-1,h,k)}`,`Greatest height ${k} m, when x = ${h} m`,`y = 0: (x − ${h})² = ${k}, so x − ${h} = ±${r}`,`x = ${L} or ${ddN(h-r)} (reject, x > 0)`],win:`It peaks at ${k} m and lands ${L} m away.`}},
/* prelim style: x² − px + c is the same as (x − h)² − q. Find p and q, then the line of symmetry. */
 pq(){const h=ddNZ(8,2),n=h*h,c=pick([-9,-8,-6,-5,-4,-3,2,3,5,6,8,10].filter(z=>n-z>0)),q=n-c,p=2*Math.abs(h),sg=h>0?'−':'+';
  return {a:1,h,k:-q,name:'Two forms, one curve',story:'These are two forms of the <b>same</b> curve. Find the missing numbers p and q, then the line of symmetry.',eq:`x² ${sg} <i>p</i>x ${ddS(c)} = ${ddB(h)}² − <i>q</i>`,steps:[
    {q:`Expand ${ddB(h)}². What is p?`,boxes:[{pre:'p =',ans:p}],bad:([v])=>ddEq(v,p/2)?`${ddB(h)}² means ${ddB(h)}${ddB(h)}. The x term appears <b>twice</b>.`:ddEq(v,-p)?`The ${sg} is already printed in front of p.`:`${ddB(h)}² = x² ${ddCs(-h,'x')} ${ddCs(-h,'x')} + ${n}.`,hint:`${ddB(h)}² = x² ${ddCs(-h,'x')} ${ddCs(-h,'x')} + ${n}`,show:`${ddB(h)}² = x² ${ddCs(-2*h,'x')} + ${n}, so p = <b>${p}</b>.`,log:`x² ${ddCs(-2*h,'x')} ${ddS(c)} = x² ${ddCs(-2*h,'x')} + ${n} − q`},
    {q:'Now compare the constant terms. What is q?',boxes:[{pre:'q =',ans:q}],ghost:([v])=>({a:1,h,k:-v}),bad:([v])=>ddEq(v,-q)?`${n} − q = ${ddN(c)}. The minus sign is already there.`:ddEq(v,-c)||ddEq(v,c)?`Do not forget the ${n} from expanding the square: ${n} − q = ${ddN(c)}.`:`Solve ${n} − q = ${ddN(c)}.`,hint:`${n} − q = ${ddN(c)}`,show:`${n} − q = ${ddN(c)}, so q = ${n} ${ddS(-c)} = <b>${q}</b>.`,log:`y = ${ddV(1,h,-q)}`},
    {q:'What is the equation of the line of symmetry?',boxes:[{pre:'x =',ans:h}],bad:([v])=>ddEq(v,-h)?`The curve turns where the bracket is 0. Is ${ddN(v)} ${ddS(-h)} equal to 0?`:ddEq(v,-q)?'That is the lowest height. The line of symmetry is an upright line, x = something.':'It goes through the turning point.',hint:'It goes through the turning point, where the bracket is 0.',show:`${ddB(h)} = 0, so the line is x = <b>${ddN(h)}</b>.`}],
   work:[`${ddB(h)}² − q = x² ${ddCs(-2*h,'x')} + ${n} − q`,`p = ${p}`,`${n} − q = ${ddN(c)}, so q = ${q}`,`Line of symmetry: x = ${ddN(h)}`],win:`p = ${p}, q = ${q}, and the line of symmetry is x = ${ddN(h)}.`}},
/* a gap question: over a mast, or under a bridge */
 mast(){const over=Math.random()<.5,h=R(2,7),g=R(1,6),n=h*h,a=over?1:-1,M=over?R(3,12):0,k=over?M+g:0;
  const K=over?k:n+R(1,6),c=over?n+K:K-n,L=over?M:K+g,b=-2*a*h,B=-2*h,wd=over?'lowest':'greatest';
  return {a,h,k:K,dom:[0,2*h],line:{y:L,t:over?'Top of mast':'Bridge'},ax:['distance (m)','height (m)'],name:over?'Over the mast':'Under the bridge',story:over?`A drone flies over a sailing boat. The top of the mast is ${M} m above the water. After x metres, the drone is y metres above the water.`:`A drone flies under a bridge. The bottom of the bridge is ${L} m above the water. After x metres, the drone is y metres above the water.`,eq:over?`y = ${ddQ(1,b,c)}`:`y = ${c} + ${ddC(b,'x')} − x²`,steps:[
    ddCts(a,h,K,{minus:1,noGhost:1}),
    {q:`What is the drone's ${wd} height?`,boxes:[{ans:K,suf:'m',lab:wd+' height'}],bad:([v])=>ddEq(v,h)?`x = ${h} m is where it happens. The height is y.`:ddEq(v,c)?`${c} m is the height at the start, when x = 0.`:'The square is 0 at the turning point. What is left?',hint:'When the square is 0, what is left?',show:`The square is 0 at x = ${h}, so y = <b>${K} m</b>.`},
    {q:over?'At its lowest height, how far is the drone above the top of the mast?':'At its greatest height, how far is the drone below the bridge?',boxes:[{ans:g,suf:'m',lab:'gap'}],bad:([v])=>ddEq(v,-g)?'A gap is a distance, so it is positive.':`Find the difference between ${K} m and ${L} m.`,hint:over?`${K} − ${L}`:`${L} − ${K}`,show:`${over?`${K} − ${L}`:`${L} − ${K}`} = <b>${g} m</b>.`}],
   work:[`y = ${ddV(a,h,K)}`,`${wd[0].toUpperCase()+wd.slice(1)} height ${K} m, when x = ${h} m`,`Gap: ${over?`${K} − ${L}`:`${L} − ${K}`} = ${g} m`],win:over?`It clears the mast by ${g} m.`:`It clears the bridge by ${g} m.`}},
 slip(T=1){return ddSlip(T)},

/* ---------- Challenge flights: exam style, final answers only ---------- */
 flight(){const [h,r]=pick([[10,20],[20,30],[30,40],[10,30],[20,40],[30,50]]),k=r*r/10,c=k-h*h/10,L=h+r;
  return {a:-.1,h,k,dom:[0,L],ax:['distance (m)','height (m)'],name:'Rooftop launch',story:`${pick(['A drone is launched from the top of a building beside the bay.','A glider is launched from an observation tower beside the bay.','A drone drops a parcel while flying forwards and upwards. The parcel falls into the bay.'])} Its height, y metres above the water, is given by the equation below, where x metres is the horizontal distance it has travelled.`,eq:`y = −0.1x² ${ddCs(h/5,'x')} + ${ddN(c)}`,
   steps:[{q:'Find the greatest height, and the distance travelled when it reaches the water.',boxes:[{pre:'Greatest height',suf:'m',ans:k},{nl:1,pre:'Distance to the water',suf:'m',ans:L}],bad:v=>ddEq(v[0],c)?`${ddN(c)} m is only the height at the launch.`:ddEq(v[0],h)?`${h} m is the distance at the greatest height, not the height.`:ddEq(v[1],r)?`x − ${h} = ±${r}. You still need to add ${h}.`:''}],
   hint:`Take out −0.1: −0.1(x² − ${2*h}x − ${ddN(c*10)}). Complete the square. For the water, put y = 0 and remember ±.`,
   work:[`y = −0.1(x² − ${2*h}x) + ${ddN(c)}`,`y = −0.1[(x − ${h})² − ${h*h}] + ${ddN(c)}`,`y = −0.1(x − ${h})² + ${k}, so the greatest height is ${k} m`,`y = 0: (x − ${h})² = ${k*10}, so x = ${h} ± ${r}`,`x = ${L} or ${ddN(h-r)} (reject). It travels ${L} m`],win:`Greatest height ${k} m. It lands ${L} m away.`}},
 build(){const h=pick([2,3,4,5]),a=-pick([1,2,3,4]),c=pick([0,0,5,10]),k=c-a*h*h;
  return {a,h,k,dom:[0,h+Math.sqrt(-k/a)],ax:['time (s)','height (m)'],name:'Find the equation',story:`${pick(['A drone starts','A toy rocket starts','A water jet from the fountain starts'])} ${c?`${c} m above the water`:'from the surface of the water'}. After ${h} seconds it reaches its greatest height of ${k} m. Its height, y metres after x seconds, can be modelled by the equation below.`,eq:'y = a(x − h)² + k',
   steps:[{q:'Find a, h and k.',boxes:[{pre:'a =',ans:a},{pre:'h =',ans:h},{pre:'k =',ans:k}],bad:v=>ddEq(v[0],-a)?'It has a greatest height, so the curve is ∩. What sign must a have?':ddEq(v[1],k)&&ddEq(v[2],h)?'h is the time at the top, and k is the height at the top.':ddEq(v[1],-h)?'The form is already (x − h)², so h is just the x at the top.':''}],
   hint:`The turning point gives h and k. Then use the start: when x = 0, y = ${c}.`,work:[`Greatest height ${k} m at x = ${h}, so h = ${h} and k = ${k}`,`When x = 0, y = ${c}: a(0 − ${h})² + ${k} = ${c}`,`${h*h}a = ${ddN(c-k)}`,`a = ${ddN(a)}`],win:`y = ${ddV(a,h,k)}.`}},
 cons(){const a=pick([2,3,4,-2,-3]),h=ddNZ(5,2),k=pick([-10,-5,-3,3,5,10]),b=-2*a*h,c=k+a*h*h,m=ddMM(a);
  return {a,h,k,name:'Missing number',story:`The ${m[0]} value of y is ${ddN(k)}. The number c is missing from the flight plan.`,eq:`y = ${ddQ(a,b,0)} + c`,steps:[{q:`Find c, and the value of x where the ${m[0]} occurs.`,boxes:[{pre:'c =',ans:c},{pre:'x =',ans:h}],ghost:v=>({a,h:v[1],k:v[0]-a*h*h}),bad:v=>ddEq(v[0],k)?`c is the height at x = 0. The ${m[0]} is at the turning point, so they are different.`:ddEq(v[0],k+h*h)?`The −${h*h} is multiplied by ${ddN(a)} when it leaves the bracket.`:ddEq(v[1],-h)?`Put x = ${ddN(v[1])} into your bracket. Is it 0?`:''}],
   hint:`Complete the square, keeping c as a letter: ${ddN(a)}${ddB(h)}² ${ddS(-a*h*h)} + c. The part after the square is the ${m[0]}.`,work:[`y = ${ddN(a)}[${ddB(h)}² − ${h*h}] + c`,`y = ${ddN(a)}${ddB(h)}² ${ddS(-a*h*h)} + c`,`${m[0][0].toUpperCase()+m[0].slice(1)} value: ${ddN(-a*h*h)} + c = ${ddN(k)}`,`c = ${ddN(c)}, and it occurs when x = ${ddN(h)}`],win:`c = ${ddN(c)}, x = ${ddN(h)}.`}},
 symf(){const h=ddNZ(4),d=pick([2,3,4,5,6]),p=h-d,q=h+d,k=pick([-10,-8,-7,-5,-3,2,4,5]),b=-2*h,c=k+h*h;
  return {a:1,h,k,name:'Same height twice',story:`A drone follows the curve below. It is at the same height when x = ${ddN(p)} and when x = ${ddN(q)}. The minimum value of y is ${ddN(k)}.`,eq:'y = x² + bx + c',steps:[{q:'Find b and c.',boxes:[{pre:'b =',ans:b},{pre:'c =',ans:c}],ghost:v=>({a:1,h:-v[0]/2,k:v[1]-v[0]*v[0]/4}),bad:v=>ddEq(v[0],-b)?`Expand ${ddB(h)}² and check the sign of the x term.`:ddEq(v[1],k)?`The minimum is at x = ${ddN(h)}, but c is the height at x = 0.`:ddEq(v[0],-h)||ddEq(v[0],h)?'Expand the square: the x term is doubled.':''}],
   hint:`The curve is symmetrical, so it turns halfway between ${ddN(p)} and ${ddN(q)}. Write it as (x − h)² + k, then expand.`,work:[`Line of symmetry: x = (${ddN(p)} + ${ddBn(q)}) ÷ 2 = ${ddN(h)}`,`y = ${ddV(1,h,k)}`,`y = x² ${ddCs(b,'x')} + ${h*h} ${ddS(k)}`,`b = ${ddN(b)}, c = ${ddN(c)}`],win:`y = ${ddQ(1,b,c)}.`}},
 profit(){const W=R(0,ddShop.length-1),w=ddShop[W].w,h=pick([20,40,60,80,100]),F=pick([100,150,200].filter(f=>f<h*h/2-20)),k=h*h/2-F;
  return {a:-.5,h,k,board:1,dom:[0,2*h],ax:[ddShop[W].ax,'profit ($)'],...ddShop[W],story:`Qubi sells ${ddShop[W].w}. The profit, $P, from selling x of them in a day can be modelled by the equation below.`,eq:`P = −0.5x² + ${h}x − ${F}`,steps:[{q:`How many ${w} give the maximum profit, and what is the maximum profit?`,boxes:[{pre:'x =',ans:h},{nl:1,pre:'Maximum profit $',ans:k}],bad:v=>ddEq(Math.abs(v[1]),F)?`−${F} is the profit when nothing is sold. It is a cost, not the maximum.`:ddEq(v[1],h*h/2)?`Do not forget the cost of $${F}.`:ddEq(v[1],h*h-F)?`The −${h*h} is multiplied by −0.5 when it leaves the bracket.`:''}],
   hint:`Take out −0.5: −0.5(x² − ${2*h}x) − ${F}. Then complete the square.`,work:[`P = −0.5(x² − ${2*h}x) − ${F}`,`P = −0.5[(x − ${h})² − ${h*h}] − ${F}`,`P = −0.5(x − ${h})² + ${h*h/2} − ${F}`,`P = −0.5(x − ${h})² + ${k}. Sell ${h} ${w} for a profit of $${k}`],win:`${h} ${w} give the greatest profit, $${k}.`}},
 twice(){const h=pick([2,3,4]),m=R(1,h-1),c=pick([10,20,30,40]),k=c+5*h*h,H=k-5*m*m;
  return {a:-5,h,k,dom:[0,h+Math.sqrt(k/5)],ax:['time (s)','height (m)'],name:'Twice at one height',story:`${pick(['A toy rocket is fired','A ball is thrown by a launcher','A signal flare is fired'])} upwards from a ${c} m high tower beside the bay. Its height is y metres after x seconds.`,eq:`y = ${c} + ${10*h}x − 5x²`,steps:[{q:`Find the two times when it is ${H} m high, and its greatest height.`,boxes:[{pre:'x =',suf:'s',ans:h-m},{pre:'or',suf:'s',ans:h+m},{nl:1,pre:'Greatest height',suf:'m',ans:k}],anyN:2,bad:v=>ddEq(v[2],c)?`${c} m is the height of the tower, when x = 0.`:ddEq(v[2],c-5*h*h)?`−5 × (−${h*h}) is positive.`:ddEq(v[0],m)||ddEq(v[1],m)?`x − ${h} = ±${m}. You still need to add ${h}.`:''}],
   hint:`Write it as −5(x − h)² + k. Then put y = ${H} and remember that a square root gives ±.`,work:[`y = −5(x² − ${2*h}x) + ${c}`,`y = −5(x − ${h})² + ${k}, so the greatest height is ${k} m`,`−5(x − ${h})² + ${k} = ${H}`,`(x − ${h})² = ${m*m}, so x = ${h} ± ${m}`,`x = ${h-m} (going up) or x = ${h+m} (coming down)`],win:`At ${H} m after ${h-m} s and ${h+m} s. It peaks at ${k} m.`}},
 touch(){const up=Math.random()<.5,a=pick([1,2,3])*(up?1:-1),h=ddNZ(5,2),b=-2*a*h,lim=a*h*h;
  return {a,h,k:up?2:-2,ghostOnly:1,name:'Always above or below',story:up?'The number c is not chosen yet. The curve must stay completely <b>above</b> the x-axis.':'The number c is not chosen yet. The curve must stay completely <b>below</b> the x-axis.',eq:`y = ${ddQ(a,b,0)} + c`,steps:[{q:up?'c must be greater than which number?':'c must be less than which number?',boxes:[{pre:up?'c >':'c <',ans:lim}],ghost:([v])=>({a,h,k:v-lim}),bad:([v])=>ddEq(v,0)?`c is only the height at x = 0. The ${up?'lowest':'highest'} point is somewhere else.`:ddEq(v,-lim)?`Check the sign: you need ${ddN(-lim)} + c to be ${up?'more':'less'} than 0.`:ddEq(v,h*h)||ddEq(v,-h*h)?`Multiply the −${h*h} by ${ddN(a)} as it leaves the bracket.`:''}],
   hint:`Complete the square with c as a letter. Then make the ${up?'minimum value more':'maximum value less'} than 0.`,work:[`y = ${ddV(a,h,0)} ${ddS(-lim)} + c`,`${up?'Minimum':'Maximum'} value: c ${ddS(-lim)}`,`Completely ${up?'above':'below'}: c ${ddS(-lim)} ${up?'>':'<'} 0`,`c ${up?'>':'<'} ${ddN(lim)}`],win:`c ${up?'>':'<'} ${ddN(lim)}.`}},
 pen(){const x=pick([5,10,15,20,25,30]),L=4*x,A=2*x*x;
  return {a:-2,h:x,k:A,board:1,dom:[0,2*x],ax:['x (m)','area (m²)'],name:'Greatest area',story:`Qubi has ${L} m of rope to mark out a rectangular ${pick(['landing zone for drones','seating area for the drone show','swimming area'])} beside a straight sea wall. The wall is one long side, so only three sides need rope. The two sides touching the wall are x metres each.`,eq:`Area = x(${L} − 2x)`,steps:[{q:'Find the greatest possible area, and the value of x that gives it.',boxes:[{pre:'x =',suf:'m',ans:x},{nl:1,pre:'Greatest area',suf:'m²',ans:A}],bad:v=>ddEq(v[1],x*x)?`Remember to multiply by the 2 outside the bracket.`:ddEq(v[0],2*x)?`At x = ${2*x} all the rope is used on two sides, so the area is 0.`:''}],
   hint:`The area is 0 when x = 0 and when x = ${2*x}. Use symmetry, or expand and complete the square.`,work:[`Area = −2x² + ${L}x`,`Area = −2(x² − ${2*x}x)`,`Area = −2[(x − ${x})² − ${x*x}]`,`Area = −2(x − ${x})² + ${A}`,`Greatest area ${A} m², when x = ${x}`],win:`Greatest area ${A} m², with x = ${x}.`}},
 dive(){const [a,h]=pick([[.1,10],[.05,20],[.2,10],[.05,10],[.3,10],[.1,20],[.05,30]]),k=-a*h*h;
  return {a,h,k,dom:[0,2*h],ax:['distance (m)','height (m)'],name:'Deep dive',story:`${pick(['A drone','A robot dolphin'])} dives from the surface at x = 0, reaches its lowest point, and comes back up to the surface. Its height above the water is y metres when it has travelled x metres across.`,eq:`y = ${ddN(a)}x² − ${ddN(2*a*h)}x`,steps:[{q:'How many metres below the surface is its lowest point, and what is x when it comes back up to the surface?',boxes:[{pre:'Depth',suf:'m',ans:-k},{nl:1,pre:'Back up at x =',suf:'m',ans:2*h}],bad:v=>ddEq(v[0],k)?`y is ${ddN(k)} there. How many metres <b>below</b> the surface is that?`:ddEq(v[1],h)?`x = ${h} is where it is deepest. It has not come back up yet.`:ddEq(v[0],h*h)?`Multiply by ${ddN(a)} as the number leaves the bracket.`:''}],
   hint:`It is on the surface when y = 0: take out x to find both places. The lowest point is halfway between them.`,work:[`y = ${ddN(a)}x(x − ${2*h})`,`y = 0 when x = 0 or x = ${2*h}`,`Lowest point at x = ${h}: y = ${ddN(a)} × ${h} × (−${h}) = ${ddN(k)}`,`It dives ${ddN(-k)} m below the surface and comes up at x = ${2*h}`],win:`${ddN(-k)} m deep, back up at x = ${2*h}.`}},
/* prelim style: solve by completing the square, answers to 2 decimal places */
 roots(){const h=ddNZ(6,2),q=pick([2,3,5,6,7,8,10,11,13,14,15,17,18,19,20,22,23]),k=-q,b=-2*h,c=h*h+k;if(!c)return DD.roots();const p2=z=>Math.round(z*100)/100,r1=p2(h-Math.sqrt(q)),r2=p2(h+Math.sqrt(q));
  return {a:1,h,k,name:'Find the two roots',story:'A drone dives into the water at one point and comes out at another. The water is the x-axis.',eq:`y = ${ddQ(1,b,c)}`,steps:[{q:'Find both values of x where the drone meets the water (y = 0). Give your answers correct to <b>2 decimal places</b>.',any:1,boxes:[{pre:'x =',ans:r1,tol:.0051},{pre:'or x =',ans:r2,tol:.0051}],bad:v=>v.some(z=>Math.abs(Math.abs(z)-Math.sqrt(q))<.02)?`That is √${q}. You still need to add ${ddN(h)}, once with + and once with −.`:v.some(z=>Math.abs(z+r1)<.02||Math.abs(z+r2)<.02)?'Check the sign of h: the bracket is 0 at the middle of the two answers.':v.some(z=>Math.abs(z-r1)<.06||Math.abs(z-r2)<.06)?'Very close. Check your rounding to 2 decimal places.':''}],
   hint:`Put y = 0 and complete the square: ${ddB(h)}² = ?. Then take the square root of both sides, with ±.`,work:[`${ddQ(1,b,c)} = 0`,`${ddB(h)}² − ${h*h} ${ddS(c)} = 0`,`${ddB(h)}² = ${q}`,`x ${ddS(-h)} = ±√${q}`,`x = ${ddN(r1)} or x = ${ddN(r2)} (2 d.p.)`],win:`It meets the water at x = ${ddN(r1)} and x = ${ddN(r2)}.`}},
/* prelim style: the crossing points are h ± √n, so use symmetry */
 surd(){const h=ddNZ(7),n=pick([2,3,5,6,7,10,11,13]),up=Math.random()<.6,a=up?1:-1,k=-a*n;
  return {a,h,k,name:'Turning point with surds',story:`The curve cuts the x-axis at x = ${ddN(h)} + √${n} and at x = ${ddN(h)} − √${n}.`,eq:`y = ${up?'':'−'}x² + bx + c`,steps:[{q:'Find the exact <b>coordinates</b> of the turning point. No calculator needed.',boxes:[{pre:'(',ans:h,lab:'x-coordinate',cap:1},{pre:',',suf:')',ans:k,lab:'y-coordinate',cap:1}],ghost:v=>({a,h:v[0],k:v[1]}),bad:v=>ddEq(v[1],-k)?`Is the turning point above or below the water? The curve opens ${up?'upwards':'downwards'}.`:ddEq(v[0],-h)||ddEq(v[0],2*h)?'Halfway means: add the two x values, then divide by 2.':ddEq(v[0],h)?`x is right. Now find y: at x = ${ddN(h)}, each bracket is √${n} or −√${n}.`:''}],
   hint:`The turning point is halfway between the two crossings, so the √${n} parts cancel. Then use y = ${up?'':'−'}(x − h)² + k with y = 0.`,work:[`x = (${ddN(h)} + √${n} ${ddS(h)} − √${n}) ÷ 2 = ${ddN(h)}`,`y = ${up?'':'−'}${ddB(h)}² + k`,`At a crossing, (√${n})² = ${n} and y = 0: ${up?'':'−'}${n} + k = 0`,`k = ${ddN(k)}, so the turning point is ${ddPt(h,k)}`],win:`It turns at ${ddPt(h,k)}.`}},
/* three facts give the whole flight */
 plan3(){const a=pick([1,2,3,-1,-2,-3]),d=pick([1,2,3,4]),h=ddNZ(4),p=h-d,q=h+d,c=a*p*q,k=-a*d*d;if(!p||!q)return DD.plan3();
  return {a,h,k,name:'Three clues',story:`The x-intercepts of this curve are ${ddN(p)} and ${ddN(q)}. The y-intercept is ${ddN(c)}.`,eq:'y = a(x − p)(x − q)',steps:[{q:`Find a, and the ${ddMM(a)[0]} value of y.`,boxes:[{pre:'a =',ans:a},{nl:1,pre:`${ddMM(a)[0][0].toUpperCase()+ddMM(a)[0].slice(1)} value`,ans:k}],bad:v=>ddEq(v[1],c)?`${ddN(c)} is the height at x = 0. The turning point is halfway between ${ddN(p)} and ${ddN(q)}.`:ddEq(v[0],-a)?`Put x = 0: a × ${ddBn(-p)} × ${ddBn(-q)} = ${ddN(c)}. Check the sign.`:ddEq(v[1],h)?`${ddN(h)} is the x-coordinate of the turning point. Find y there.`:''}],
   hint:`Put x = 0 and y = ${ddN(c)} into y = a${ddB(p)}${ddB(q)} to find a. Then use the halfway point.`,work:[`y = a${ddB(p)}${ddB(q)}`,`x = 0: ${ddN(p*q)}a = ${ddN(c)}, so a = ${ddN(a)}`,`Turn at x = (${ddN(p)} + ${ddBn(q)}) ÷ 2 = ${ddN(h)}`,`y = ${ddN(a)} × ${ddBn(h-p)} × ${ddBn(h-q)} = ${ddN(k)}`],win:`y = ${ddF(a,p,q)}, with ${ddMM(a)[0]} value ${ddN(k)}.`}},
/* how close does it get? */
 gap(){const over=Math.random()<.5,h=pick([10,20,30]),g=pick([2,3,4,5]),n=h*h/10,M=pick([5,8,10,15]),k=over?M+g:-(M),c=n+k,L=over?M:-(M+g);if(!c)return DD.gap();
  return {a:.1,h,k,dom:[0,2*h],line:{y:L,t:over?'Top of mast':'Seabed'},ax:['distance (m)','height (m)'],name:over?'How close?':'Above the seabed',story:over?`A drone swoops over a sailing boat. The top of the mast is ${M} m above the water. The height of the drone is y metres when it has travelled x metres across.`:`A diving drone goes down to look at a coral reef, then climbs again. The flat seabed is ${M+g} m below the water. The height of the drone is y metres when it has travelled x metres across, and y is negative under water.`,eq:`y = 0.1x² − ${ddN(h/5)}x ${ddS(c)}`,steps:[{q:over?'What is the smallest gap between the drone and the height of the mast top?':'What is the smallest gap between the drone and the seabed?',boxes:[{pre:'Smallest gap',suf:'m',ans:g}],bad:([v])=>ddEq(v,k)?`${ddN(k)} m is the lowest height above the water. How far is that from ${over?'the mast top':'the seabed'}?`:ddEq(v,-g)?'A gap is a distance, so it is positive.':ddEq(v,-k)?`That is the depth of the drone. The seabed is ${M+g} m deep.`:ddEq(v,M+Math.abs(k))&&!over?'Both are below the water, so subtract.':''}],
   hint:`Take out 0.1: 0.1(x² − ${2*h}x) ${ddS(c)}. Complete the square to find the lowest height. Then compare.`,work:[`y = 0.1[(x − ${h})² − ${h*h}] ${ddS(c)}`,`y = 0.1(x − ${h})² ${ddS(k)}`,`Lowest height: ${ddN(k)} m, when x = ${h}`,over?`Gap: ${k} − ${M} = ${g} m`:`Gap: ${M+g} − ${M} = ${g} m`],win:`The smallest gap is ${g} m.`}},
 recip(){const h=ddNZ(5),k=pick([2,3,4,5]),m=pick([2,3,4,5,10]),N=k*m,b=-2*h,c=h*h+k;
  return {a:1,h,k,name:'Strongest signal',story:`A drone flies along a straight line past a radio mast. At position x on the line, its signal strength is S. The denominator is a quadratic.`,eq:`S = ${N} ÷ (x² ${ddCs(b,'x')} + ${c})`,steps:[{q:'Find the greatest value of S, and the value of x that gives it.',boxes:[{pre:'Greatest S',ans:m},{pre:'when x =',ans:h}],bad:v=>ddEq(v[0],k)?`${k} is the minimum value of the denominator. Now work out ${N} ÷ ${k}.`:ddEq(v[1],-h)?`Put x = ${ddN(v[1])} into your bracket. Is it 0?`:''}],
   hint:'S is greatest when the denominator is smallest. Complete the square to find the minimum value of the denominator.',work:[`x² ${ddCs(b,'x')} + ${c} = ${ddV(1,h,k)}`,`The minimum value of the denominator is ${k}, when x = ${ddN(h)}`,`Greatest S = ${N} ÷ ${k} = ${m}`],win:`Greatest S ${m}, when x = ${ddN(h)}.`}}
};
/* symmetry steps */
function ddMid(p,q){const h=(p+q)/2;return {q:`The turning point is halfway between the x-intercepts ${ddN(p)} and ${ddN(q)}. What is its <b>x-coordinate</b>?`,boxes:[{pre:'x =',ans:h}],bad:([v])=>ddEq(v,(q-p)/2)&&!ddEq(h,(q-p)/2)?'That is half the distance between them. Halfway means the average: add them, then divide by 2.':'Add the two numbers, then divide by 2.',hint:`(${ddN(p)} + ${ddBn(q)}) ÷ 2`,show:`(${ddN(p)} + ${ddBn(q)}) ÷ 2 = <b>${ddN(h)}</b>.`,ghost:null}}
function ddMidY(a,p,q,h,k){return {q:`Put x = ${ddN(h)} into the equation. What is the <b>y-coordinate</b> of the turning point?`,boxes:[{pre:'y =',ans:k}],ghost:([v])=>({a,h,k:v}),bad:([v])=>ddEq(v,-k)?'Check the signs. One bracket is negative and one is positive.':ddEq(v,k/a)?`Don't forget to multiply by ${ddN(a)}.`:`y = ${a===1?'':ddN(a)+' × '}(${ddN(h)} ${ddS(-p)}) × (${ddN(h)} ${ddS(-q)})`,hint:`${a===1?'':ddN(a)+' × '}(${ddN(h)} ${ddS(-p)}) × (${ddN(h)} ${ddS(-q)})`,show:`${a===1?'':ddN(a)+' × '}${ddBn(h-p)} × ${ddBn(h-q)} = <b>${ddN(k)}</b>.`}}
/* spot the slip: a trainee's working with one real mistake in it (later lines follow from it) */
function ddSlip(T){const h=ddNZ(T>1?5:4,2),n=h*h,B=-2*h;let a=1,k,c,L,bad,why;const ty=pick(T>1?['mult','drop','value','sign','above']:['take','drop','mult','neg','value','sign']);
  const good=q=>q+n!==0;
  if(ty==='take'){k=pick([-10,-6,-5,-3,4,5].filter(good));c=k+n;L=[`y = x² ${ddCs(B,'x')} + ${n} ${ddS(c)}`,`y = ${ddB(h)}² ${ddS(c)}`,`Minimum value of y is ${ddN(c)}`];bad=0;why=`Line 1 adds ${n} but never takes it away, so it is a different flight. It should be + ${n} − ${n} ${ddS(c)}.`}
  else if(ty==='neg'){k=pick([-10,-6,-5,4,5].filter(good));c=k+n;L=[`Half of ${ddN(B)} is ${ddN(-h)}`,`${ddBn(-h)}² = −${n}`,`y = ${ddB(h)}² + ${n} ${ddS(c)}`,`Minimum value of y is ${ddN(c+n)}`];bad=1;why=`${ddBn(-h)} × ${ddBn(-h)} = +${n}. A square is never negative.`}
  else if(ty==='sign'){k=pick([-10,-6,-5,4,5].filter(good));c=k+n;L=[`y = x² ${ddCs(B,'x')} + ${n} − ${n} ${ddS(c)}`,`y = ${ddV(1,h,k)}`,`The turning point is ${ddPt(-h,k)}`];bad=2;why=`The bracket ${ddB(h)} is 0 when x = ${ddN(h)}, so the turning point is ${ddPt(h,k)}.`}
  else if(ty==='value'){a=T>1?pick([2,3]):1;k=pick([-10,-6,-5,4,5].filter(q=>q+a*n));c=k+a*n;L=[`y = ${a===1?'':a}[${ddB(h)}² − ${n}] ${ddS(c)}`,`y = ${ddV(a,h,k)}`,`The turning point is ${ddPt(h,k)}`,`The minimum value of y is ${ddPt(h,k)}`];bad=3;why=`${ddPt(h,k)} is a point. The minimum value is one number, the height: ${ddN(k)}.`}
  else if(ty==='drop'){a=pick([2,3]);k=a*pick([-5,-4,-3,-2,2,3]);c=k+a*n;if(!c)return ddSlip(T);L=[`y = x² ${ddCs(B,'x')} ${ddS(c/a)}`,`y = ${ddB(h)}² − ${n} ${ddS(c/a)}`,`y = ${ddV(1,h,k/a)}`,`Minimum value of y is ${ddN(k/a)}`];bad=0;why=`Line 1 divided by ${a} and lost the ${a}. That is fine when you <b>solve</b> an equation that equals 0, because 0 ÷ ${a} is still 0, so the crossing points stay the same. But here y is a <b>height</b>. Dividing by ${a} changes every height on the flight: the lowest point moves from ${ddN(k)} to ${ddN(k/a)}. So keep the ${a} in front: y = ${a}(x² ${ddCs(B,'x')} ${ddS(c/a)}).`}
  else if(ty==='mult'){a=pick([2,3]);k=pick([-10,-8,-5,4,5,10]);c=k+a*n;if(!c)return ddSlip(T);L=[`y = ${a}(x² ${ddCs(B,'x')}) ${ddS(c)}`,`y = ${a}[${ddB(h)}² − ${n}] ${ddS(c)}`,`y = ${a}${ddB(h)}² − ${n} ${ddS(c)}`,`Minimum value of y is ${ddN(c-n)}`];bad=2;why=`The −${n} is inside the big bracket, so it must be multiplied by ${a}. It should be −${a*n} ${ddS(c)}.`}
  else{a=1;const H=Math.abs(h)+1,s=Math.sign(h);return (()=>{const hh=s*H,d=R(1,H-1),kk=-d*d,cc=hh*hh+kk;return ddSlipR({a:1,h:hh,k:kk,c:cc,L:[`a = 1, which is positive, so the curve is ∪`,`When x = 0, y = ${cc}, which is positive`,`So the curve lies completely above the x-axis`],bad:2,why:`The y-intercept is only one point. The lowest point is ${ddPt(hh,kk)}, which is below the x-axis, so the curve crosses it.`})})()}
  return ddSlipR({a,h,k,c,L,bad,why})}
function ddSlipR({a,h,k,c,L,bad,why}){const b=-2*a*h;return {a,h,k,name:'Spot the slip',story:'A trainee pilot wrote this working. One line has the first mistake.',eq:`y = ${ddQ(a,b,c)}`,steps:[{q:'Tap the first line that is wrong.',mc:L.map((t,i)=>[t,i<bad?'That line is fine. It follows from the one before.':'That line is wrong too, but only because of an earlier mistake. Look higher up.']),ans:bad,lines:1,hint:'Check each line against the one before it. Do both sides still match?',show:why,okmsg:why},
   {q:'Now fix it. What is the correct minimum value of y?',boxes:[{pre:'Minimum value:',ans:k}],ghost:([v])=>({a,h,k:v}),bad:([v])=>ddEq(v,h)?`${ddN(h)} is the x-coordinate. The value is the height, y.`:'Complete the square again, carefully.',hint:`y = ${a===1?'':a}[${ddB(h)}² − ${h*h}] ${ddS(c)}`,show:`y = ${ddV(a,h,k)}, so the minimum value is <b>${ddN(k)}</b>.`}],
   hint:'Check each line against the one before it. For the minimum, complete the square again.',work:[`The slip: ${why}`,`y = ${a===1?'':a}[${ddB(h)}² − ${h*h}] ${ddS(c)}`,`y = ${ddV(a,h,k)}`,`Minimum value: ${ddN(k)}, when x = ${ddN(h)}`],win:`Slip found. The minimum value is ${ddN(k)}.`}}

/* ---------- what the drone filmed ----------
   After every correct flight the drone takes one photo from the music video that the pupil is working on (DDFILMS in 29b-sg-scenes.js).
   Which photo is random (mvTake in 30-qubi-mv.js), so a pupil can get one they already have. */
const DDBG={sea:'#1f6f96',sky:'#a9d8f2',night:'#1a2150',dusk:'#e9a37c',top:'#5fa9cc'};
function ddFilm(id,o={}){const [bg,name]=DDFILM[id];
  return `<svg viewBox="0 0 320 180" role="img" aria-label="${name}"><rect width="320" height="180" fill="${DDBG[bg]}"/><image class="ph" href="mv/shots/${id}.jpg" width="320" height="180" preserveAspectRatio="xMidYMid slice"/>
   ${o.plain?'':`<path d="M12 30V12H30M290 12H308V30M308 150V168H290M30 168H12V150" fill="none" stroke="#fff" stroke-width="3"/><circle class="rec" cx="40" cy="21" r="5" fill="#ff4b4b" stroke="#fff" stroke-width="1.5"/>`}</svg>`}
function ddShot(){const c=ctx,M=mvState(c),{id,fresh}=mvTake(c),V=M.V;
  return `<span class="ddfilm tmap-nozoom"><span class="ddfr">${ddFilm(id)}</span><span class="ddfc"><b>${DDFILM[id][1]}</b><small>${fresh?`New photo for the music video “${V.title}”!`:'You have this photo already. Each flight takes a random one.'} Photo: ${DDFILM[id][2]}</small></span></span>`}

/* ---------- one flight ---------- */
function ddRound(api,R,direct){
  const S={i:0,miss:0,slips:0,shown:false,busy:false,log:[],real:0},steps=R.steps,Rr={...R};
  api.q('');
  api.body.innerHTML=`<div class="ddg"><div class="ddl">${ctx.inBonus?'':mvStrip(ctx)}<div class="ddscene tmap-nozoom" id="ddSc"></div>
     <div class="ddsay"><div class="qb">${QB()}</div><p id="ddSay" aria-live="polite">${R.no&&ctx.r===0&&ctx.mode==='solo'&&R.done>8?`You have met ${R.done} of the ${R.of} ${R.lv} flights. Can you fly them all?`:pick(['Flight plan loaded. Your call, pilot!','Ready for take-off!','Let’s plan this flight.'])}</p></div><div id="ddFilm"></div></div>
    <div class="ddr"><div class="ddplan"><div class="hd"><small>${R.name}</small>${R.no?`<i>Question ${R.no}</i>`:''}</div><p>${R.story}</p><div class="ddeq">${R.eq}</div><div class="ddlog" id="ddLog"></div></div><div id="ddSt" style="display:grid;gap:10px"></div></div></div>`;
  const scene=o=>{const e=$('ddSc');if(!e)return;const g=e.querySelector('.cpgoo');e.innerHTML=ddScene(Rr,o);e.style.background=R.board?'#fffdf5':'#8ac9e8';if(g)e.appendChild(g);if(window.coopDeco)coopDeco()};
  const base=()=>scene({real:S.real});
  const say=t=>{const e=$('ddSay');if(e)e.innerHTML=t};
  const see=()=>{const s=$('ddSc'),r=s&&s.getBoundingClientRect();if(r&&(r.bottom<150||r.top>innerHeight-120))s.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})};
  const whirr=up=>{try{tone(up?262:392,0,.7,{type:'sine',vol:.04,to:up?392:262})}catch(e){}};
  const note=()=>{if(ctx)ctx.ddCur={R,S,direct,step:steps[S.i]}};
  base();
  const finish=()=>{S.busy=true;note();const clean=!S.shown&&!S.slips;say(S.shown?'Now watch the real flight.':pick(['Cleared for flight! Watch this.','Perfect planning. Here it goes!']));whirr(R.a<0);
    const wide=innerWidth>=940;let film='';const shoot=()=>{if(S.shown||!$('ddSc'))return;film=ddShot();try{tone(880,0,.05,{type:'sine',vol:.03});tone(660,.07,.07,{type:'sine',vol:.03})}catch(e){}if(wide){const f=$('ddFilm');if(f)f.innerHTML=film;say('Click! Look what your drone filmed.');film=''}};
    const end=()=>api.done(!S.shown,`${R.win}${S.shown?' Qubi helped with this one. Read the working, then try the next on your own.':''}${film}`,R.work,S.shown?3:clean?10:7,{noRetry:1});
    see();if(calm){scene({real:2});shoot();api.later(end,wide?1300:900);return}
    const t0=performance.now(),box=ddBox(Rr),run=()=>{if(!$('ddSc')||ctx!==c0)return;const t=Math.min(1,(performance.now()-t0)/1500);scene({real:2,t:t<1?t*(2-t):1,box});if(t<1)requestAnimationFrame(run);else{api.later(shoot,350);api.later(end,wide?1900:1300)}},c0=ctx;run()};
  const next=()=>{S.i++;S.miss=0;S.hn=0;S.busy=false;if(S.i>=steps.length)return finish();base();draw()};
  const draw=()=>{const st=steps[S.i],el=document.createElement('div');el.className='rpstep';el.id='ddS'+S.i;note();
    el.innerHTML=`<h3><span>${steps.length===1?'Your answer':`Step ${S.i+1} of ${steps.length}`}</span></h3><p class="q">${st.q}</p>
     ${st.mc?`<div class="ddmc ${st.lines?'lines':st.pics?'pics':''}">${st.mc.map((m,j)=>`<button data-j="${j}"${m[2]?` aria-label="${m[2]}"`:''}>${m[0]}</button>`).join('')}</div>`
      :`<div class="ddans">${st.boxes.map((b,j)=>`${b.nl?'<i class="nl"></i>':''}${b.pre?`<span${b.cap?' class="par"':''}>${b.pre}</span>`:''}${b.cap?`<span class="cap"><small>${b.lab}</small>`:''}<span class="ddgp"><span class="bx"><input data-j="${j}" inputmode="decimal" autocomplete="off" aria-label="${(b.lab||String(b.pre||'answer')).replace(/<[^>]*>|&nbsp;/g,'').replace(/"/g,'')}"><button class="pm" data-j="${j}" aria-label="Change the sign" title="Change the sign">±</button></span>${b.suf&&!b.cap?`<span>${b.suf}</span>`:''}</span>${b.cap?'</span>':''}${b.suf&&b.cap?`<span class="par">${b.suf}</span>`:''}`).join('')}</div>`}
     ${st.note?`<p class="ddnote">${st.note}</p>`:''}<div class="ddrow">${st.mc?'':'<button class="btn primary" data-ck>Check</button>'}${direct?'':'<button class="btn" data-hb>Hint</button>'}</div>
     <p class="rpfb" aria-live="polite">${direct&&!st.mc?'<span style="color:var(--muted)">Work it out on paper. A hint appears after 2 misses.</span>':''}</p><div class="rphint" hidden></div><div class="rprev" hidden></div>`;
    if(!$('ddSt'))return;/* a team game can end between two steps */$('ddSt').appendChild(el);const fb=el.querySelector('.rpfb'),ins=[...el.querySelectorAll('input')],an=el.querySelector('.ddans');
    if(S.i&&ins[0]&&innerWidth>=940)ins[0].focus({preventScroll:true});
    if(S.i){const r=el.getBoundingClientRect();if(r.bottom>innerHeight)el.scrollIntoView({behavior:calm?'auto':'smooth',block:'nearest'})}
    const lock=()=>el.querySelectorAll('input,button').forEach(e=>e.disabled=true);
    const good=(msg)=>{S.busy=true;sfx.pop();lock();el.classList.add('done');fb.className='rpfb good';fb.innerHTML=msg||pick(['That’s right!','Good flying.','Yes!','Spot on.']);
      if(st.log){S.log.push(st.log);$('ddLog').innerHTML=S.log.map(x=>`<div>${x}</div>`).join('')}
      api.later(()=>{if(S.i<steps.length-1)el.classList.add('ddtuck');next()},st.okmsg?2600:650)};
    const reveal=()=>{S.shown=true;S.busy=true;if(window.coopSlime)coopSlime();const r=el.querySelector('.rprev');r.hidden=false;
      const all=direct&&!st.mc&&steps.length===1;
      r.innerHTML=`<b>${all?'Full working':'Here’s how'}</b><div>${all?R.work.map(w=>`<div>${w}</div>`).join(''):st.show}</div><div><button class="btn primary" data-go>Got it</button></div>`;
      ins.forEach((x,j)=>{x.value=ddN(st.boxes[j].ans);x.classList.add('ok');x.disabled=true});el.querySelectorAll('.pm,[data-ck],[data-hb],.ddmc button').forEach(b=>b.disabled=true);
      if(st.mc)el.querySelector(`.ddmc [data-j="${st.ans}"]`).classList.add('right');
      r.querySelector('[data-go]').onclick=()=>{r.hidden=true;S.busy=false;good('Now you know the way.')};r.scrollIntoView({behavior:calm?'auto':'smooth',block:'nearest'})};
    /* st.hints = [[words, picture]]: one more hint each time the button is pressed */
    const hintTo=n=>{const h=el.querySelector('.rphint'),b=el.querySelector('[data-hb]');h.hidden=false;if(!st.hints){h.innerHTML=`<b>Qubi's hint</b><div>${st.hint}</div>`;return}
      const H=st.hints;S.hn=n=Math.max(S.hn||0,Math.min(n,H.length));h.innerHTML=`<b>Hint ${n} of ${H.length}</b><div>${H[n-1][0]}</div>${H[n-1][1]?`<div class="tmap-nozoom">${H[n-1][1]()}</div>`:''}`;if(n<H.length)b.textContent='Next hint';else{b.textContent='No more hints';b.disabled=true}
      h.scrollIntoView({behavior:calm?'auto':'smooth',block:'nearest'})};
    const wrong=(why,v)=>{S.miss++;S.slips++;sfx.no();
      const lim=direct||st.hints?3:2;fb.className='rpfb bad';
      if(st.ghost&&v){let g=st.ghost(v);if(g&&isFinite(g.h)&&isFinite(g.k)){S.real=R.ghostOnly?0:1;scene({real:S.real,ghost:g});whirr(false);say(ddEq(g.h,R.h)&&ddEq(g.k,R.k)?'Hmm, check the numbers again.':R.ghostOnly?'The red flight is what your number gives.':'Red is where <b>your</b> numbers send the drone. The dotted path is where it really goes.');see()}}
      if(direct){fb.innerHTML=S.miss===1?'Not yet. Check your working and try again.':(why||'Not yet.');
        if(S.miss===2){const h=el.querySelector('.rphint');h.hidden=false;h.innerHTML=`<b>Qubi's hint</b><div>${R.hint}</div>`;if(!R.ghostOnly){S.real=1;if(!st.ghost)scene({real:1});say('Here is a sketch of the flight to help you.')}}}
      else{fb.innerHTML=why||'Not quite. Try again.';if(st.hints&&S.miss===2)hintTo(2)}
      if(S.miss>=lim)reveal()};
    if(st.mc)el.querySelectorAll('.ddmc button').forEach(b=>b.onclick=()=>{if(S.busy||api.answered)return;const j=+b.dataset.j;if(j===st.ans){b.classList.add('right');good(st.okmsg)}else{b.classList.add('wrong');b.disabled=true;wrong(st.mc[j][1])}});
    else{
      const check=()=>{if(S.busy||api.answered)return;const v=ins.map(x=>ddRead(x.value));if(v.some(x=>!isFinite(x))){fb.className='rpfb bad';fb.textContent=ins.length>1?'Fill in every box with a number first.':'Type a number first.';return}
        const A=st.boxes.map(b=>b.ans),nAny=st.any?A.length:st.anyN||0;const eq=(x,y,j)=>Math.abs(x-y)<=(st.boxes[j].tol||1e-6);let ok=v.map((x,j)=>eq(x,A[j],j));
        if(nAny){const left=A.slice(0,nAny);for(let j=0;j<nAny;j++){const q=left.findIndex(z=>eq(z,v[j],j));ok[j]=q>=0;if(q>=0)left.splice(q,1)}}
        ins.forEach((x,j)=>x.classList.toggle('ok',ok[j]));if(ok.every(Boolean))return good();
        an.classList.remove('no');void an.offsetWidth;an.classList.add('no');wrong(st.bad?st.bad(v):'',v)};
      el.querySelector('[data-ck]').onclick=check;
      ins.forEach((x,j)=>{x.onkeydown=e=>{if(e.key==='Enter'){if(j<ins.length-1&&!ins[j+1].value)ins[j+1].focus();else check()}};x.oninput=()=>x.classList.remove('ok')});
      el.querySelectorAll('.pm').forEach(b=>b.onclick=()=>{const x=ins[+b.dataset.j],t=x.value.trim();x.value=/^[-−]/.test(t)?t.slice(1):'−'+t;x.focus()})}
    const hb=el.querySelector('[data-hb]');if(hb)hb.onclick=()=>{sfx.tap();if(ctx)ctx.hint=1;hintTo((S.hn||0)+1)}};
  draw()}
/* Ask Qubi uses the game's own hint button, so Challenge keeps its "after 2 misses" rule */
function ddAsk(){const b=document.querySelector('#ddSt .rpstep:not(.done) [data-hb]');if(b){b.click();b.closest('.rpstep').scrollIntoView({behavior:calm?'auto':'smooth',block:'nearest'});return}
  const e=$('ddSay');if(e){const h=document.querySelector('#ddSt .rpstep:not(.done) .rphint');e.textContent=h&&!h.hidden?'The hint is in the yellow box.':'On Challenge, try it on your own first. A hint appears after 2 misses.';e.scrollIntoView({behavior:calm?'auto':'smooth',block:'nearest'})}}

/* ---------- the question bank ----------
   Every flight is a numbered question, the same on every device (a seeded shuffle builds the list), so a teacher can find any question in the printed answer list. The number shows small in the corner of the flight plan.
   DDN = how many questions of each type. A pupil meets every question of a type before any of that type repeats (saved on the device).
   Several types follow Sec 4 prelim questions: pq, perf, sketch, roots, surd. Numbers and stories are our own. */
const DDN=[{gate:8,sketch:8,value:8,square:8,cross:8,sym:8,perf:8,wet:8},
  {cts1:12,pq:8,cts2:12,maxv:8,wet2:8,sym2:8,story:8,mast:8,slip:12},
  {flight:6,build:6,cons:6,symf:6,profit:6,twice:6,touch:6,pen:6,dive:6,recip:6,roots:8,surd:6,plan3:6,gap:6,slip:10}];
const DDLV=['Core','Stretch','Challenge'];
function ddMake(T,t,seed){const real=Math.random;Math.random=mulberry(seed);try{return t==='slip'?DD.slip(T):DD[t]()}finally{Math.random=real}}
const ddKey=q=>[q.name,q.eq,q.a,q.h,q.k,JSON.stringify(q.steps.map(s=>s.boxes?s.boxes.map(b=>b.ans):s.lines?s.mc.map(m=>m[0]):0))].join('|');
let DDBANK=null;
function ddBank(){if(DDBANK)return DDBANK;DDBANK=DDN.map((N,T)=>{const out=[];Object.entries(N).forEach(([t,n],ti)=>{const seen=new Set();for(let i=1;seen.size<n&&i<600;i++){const seed=(T+1)*1e6+ti*1e4+i,k=ddKey(ddMake(T,t,seed));if(!seen.has(k)){seen.add(k);out.push({t,seed,no:out.length+1})}}});return out});return DDBANK}
function ddSeen(){try{const s=JSON.parse(localStorage.getItem('arcDDSeen')||'[]');return [0,1,2].map(T=>Array.isArray(s[T])?s[T]:[])}catch(e){return [[],[],[]]}}
function ddNext(T,t){const all=ddBank()[T].filter(q=>q.t===t),S=ddSeen();let left=all.filter(q=>!S[T].includes(q.no));if(!left.length){S[T]=S[T].filter(n=>!all.some(q=>q.no===n));left=all}
  const q=pick(left);S[T].push(q.no);try{localStorage.setItem('arcDDSeen',JSON.stringify(S))}catch(e){}
  return Object.assign(ddMake(T,t,q.seed),{no:q.no,lv:DDLV[T],done:S[T].length,of:ddBank()[T].length})}

/* ---------- which types, in which order ----------
   Core builds up in a fixed order. Stretch keeps completing the square as the main type and mixes the rest.
   Challenge draws 8 of its 15 types from a shuffled bag saved on this device, so a pupil meets every type before any repeats.
   In a room everyone shares one plan of types (olShared); the numbers still differ. */
const DDCORE=['gate','sketch','value','square','cross','sym','perf','wet'],DDHARD=Object.keys(DDN[2]);
function ddPlan(T,saved){if(T===0)return DDCORE;
  if(T===1){const o=shuffle(['maxv','slip','wet2','sym2','story','mast']);return [pick(['cts1','pq']),'cts2',o[0],o[1],pick(['cts1','cts2']),o[2],o[3],o[4]]}
  if(!saved)return shuffle(DDHARD).slice(0,8);
  let bag=[];try{bag=JSON.parse(localStorage.getItem('arcDDBag')||'[]').filter(t=>DDHARD.includes(t))}catch(e){}
  const out=[];while(out.length<8){if(!bag.length)bag=shuffle(DDHARD.filter(t=>!out.includes(t)));out.push(bag.shift())}
  try{localStorage.setItem('arcDDBag',JSON.stringify(bag))}catch(e){}return out}

/* ---------- secret bonus: the Light Show. Four flights at once: match each equation to its curve before the show starts. ----------
   The rules and one worked example come first; the clock starts only when the pupil is ready.
   The four turning points are (±h, ±k), so no two drones ever share a spot, and a sign slip always lands on another drone. */
function ddSky(L,o={}){const nar=innerWidth<600,W=640,H=nar?460:400,m=8,fs=nar?25:16,r=nar?23:16,X=x=>(x+m)/(2*m)*W,Y=y=>H/2-y*H/14;let g='',n='';
  const tx=(x,y,t,an='middle',c='#dfe9ff',z=fs)=>`<text x="${x}" y="${y}" text-anchor="${an}" font-size="${z}" style="fill:${c};stroke:#10163a;stroke-width:5px">${t}</text>`;
  for(let i=-7;i<=7;i++){g+=`<path d="M${X(i)} 0V${H}M0 ${Y(i)}H${W}" stroke="#ffffff1c"/>`;if(i&&i%2===0&&Math.abs(i)<7)n+=tx(X(i),Y(0)+fs+3,ddN(i))+tx(X(0)-7,Y(i)+fs*.35,ddN(i),'end')}
  const line=([a,h,k,c])=>{let p='';for(let x=-m;x<=m+.01;x+=.1)p+=`${X(x).toFixed(1)},${Math.max(-50,Math.min(H+50,Y(a*(x-h)**2+k))).toFixed(1)} `;return `<polyline points="${p}" fill="none" stroke="${c}" stroke-width="5"/>`};
  const dot=([a,h,k,c,t],i)=>`<g data-dot="${i}" style="cursor:pointer"><circle cx="${X(h)}" cy="${Y(k)}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2.5"/><text x="${X(h)}" y="${Y(k)+fs*.36}" text-anchor="middle" font-size="${fs+1}" style="fill:#fff;stroke:none">${t}</text></g><g data-pt="${i}" ${o.pts?'':'visibility="hidden"'}>${tx(X(h)+(o.guide?10:0),a>0?Y(k)+r+fs+2:Y(k)-r-7,ddPt(h,k),o.guide?'start':'middle','#ffd257',fs+3)}</g>`;
  const gd=o.guide?L.map(q=>`<path d="M${X(q[1])} ${Y(q[2])}V${Y(0)}M${X(q[1])} ${Y(q[2])}H${X(0)}" stroke="#ffd257" stroke-width="3" stroke-dasharray="7 6"/>${tx(X(q[1]),Y(0)+fs+3,ddN(q[1]),'middle','#ffd257',fs+2)}${tx(X(0)-7,Y(q[2])+fs*.35,ddN(q[2]),'end','#ffd257',fs+2)}`).join(''):'';
  return `<div class="ddscene tmap-nozoom" style="background:#10163a;max-width:760px;width:100%;margin:0 auto"><svg class="ddm" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.al}"><rect width="${W}" height="${H}" fill="#10163a"/>${g}<path d="M0 ${Y(0)}H${W}M${X(0)} 0V${H}" stroke="#cfe0ff" stroke-width="2"/>${L.map(line).join('')}${gd}${n}${tx(W-8,Y(0)-8,'x','end')}${tx(X(0)+8,fs,'y','start')}${L.map(dot).join('')}</svg></div>`}
function ddShow(api){
  api.q('<div class="cpban" style="background:radial-gradient(circle at 50% 0,#4a3fb5,#0d1030 75%)">🎆 THE LIGHT SHOW 🎆<small>Secret level</small></div>');
  api.body.innerHTML=`<div class="howcard"><span class="tag">Before you start</span><h3>How to play the Light Show</h3>
    <ol class="howlist"><li>Four drones, <b>A, B, C and D</b>, will light up the sky. Each drone sits at the <b>turning point</b> of its curve.</li><li>You get four equations. <b>Match each equation to its drone.</b></li><li><b>Tap an equation</b>, then <b>tap its drone</b>.</li><li>You have <b>75 seconds</b>. The clock starts only when you press the button below.</li></ol>
    <p class="howeg"><b>Example:</b> Which drone is <span style="white-space:nowrap">y = (x − 1)² + 3</span>?</p>${ddSky([[1,1,3,'#0b968b','E']],{pts:1,guide:1,al:'Example: drone E at the turning point (1, 3) of a curve that opens upwards'})}
    <ol class="howlist"><li>The bracket (x − 1) is 0 when <b>x = 1</b>.</li><li>Then y is the number left outside, so <b>y = 3</b>. The turning point is <b>(1, 3)</b>.</li><li>There is no minus sign in front of the bracket, so the curve opens <b>upwards</b>. With a minus sign, as in <span style="white-space:nowrap">y = −(x − 1)² + 3</span>, it opens <b>downwards</b>.</li></ol>
    <p class="howeg">So the answer is <b>drone E</b>.</p><button class="btn primary" id="ddGo">I’m ready, start the clock ▶</button></div>`;
  $('ddGo').onclick=()=>{sfx.tap();ddShowGo(api)}}
function ddShowGo(api){const DUR=75,h=R(2,4),k=R(3,4),up=shuffle(pick([[1,1,1,-1],[1,1,-1,-1]])),COL=['#d93d2b','#5f50ec','#0b867d','#b86a00'],NM=['A','B','C','D'],eqs=shuffle([0,1,2,3]);let sel=null,got=0,over=false;
  const L=shuffle([[h,k],[-h,k],[h,-k],[-h,-k]]).map((q,i)=>[up[i],...q]),eq=i=>`y = ${ddV(...L[i])}`;
  api.body.innerHTML=`${ddSky(L.map((q,i)=>[...q,COL[i],NM[i]]),{al:'Four curves with drones A to D at their turning points'})}
    <div class="rptimer"><i id="ddTm" style="width:100%"></i></div><p class="rpfb" id="ddBf" aria-live="polite" style="text-align:center">Tap an equation first.</p>
    <div class="ddsh" id="ddEqs" ${innerWidth<600?'':'style="grid-template-columns:1fr 1fr"'}>${eqs.map(i=>`<button data-i="${i}">${eq(i)}</button>`).join('')}</div><div class="ddrow" style="justify-content:center">${NM.map((n,i)=>`<button class="btn" data-n="${i}" aria-label="Drone ${n}" style="background:${COL[i]};color:#fff;min-width:64px">${n}</button>`).join('')}</div>`;
  const fb=$('ddBf'),say=(t,c='')=>{fb.className='rpfb '+c;fb.textContent=t},end=ok=>{if(over)return;over=true;api.body.querySelectorAll('button').forEach(b=>b.disabled=true);api.body.querySelectorAll('[data-pt]').forEach(e=>e.removeAttribute('visibility'));api.done(ok,ok?'All four drones are in the show!':`Time is up! You matched ${got} of 4 drones.`,L.map((q,i)=>`Drone ${NM[i]}: turns at ${ddPt(q[1],q[2])}, so ${eq(i)}`),0,{noRetry:1})};
  $('ddEqs').querySelectorAll('button').forEach(b=>b.onclick=()=>{sfx.tap();sel=+b.dataset.i;$('ddEqs').querySelectorAll('button').forEach(z=>z.classList.toggle('sel',z===b));say(`Now tap the drone at the turning point of ${eq(sel)}.`)});
  const put=n=>{const b=api.body.querySelector(`[data-n="${n}"]`);if(over||b.disabled)return;if(sel===null)return say('Tap an equation first.');
    if(n===sel){const e=$('ddEqs').querySelector(`[data-i="${sel}"]`);e.disabled=true;e.classList.remove('sel');e.classList.add('ok');e.textContent+=` ✓ ${NM[n]}`;e.style.cssText=`opacity:1;background:${COL[n]};color:#fff;border-color:#fff`;b.disabled=true;api.body.querySelector(`[data-pt="${n}"]`).removeAttribute('visibility');sel=null;sfx.pop();
      if(++got===4){say('All four are matched!','good');return end(true)}return say(`Correct! Drone ${NM[n]} turns at ${ddPt(L[n][1],L[n][2])}. ${4-got} to go. Tap the next equation.`,'good')}
    sfx.no();say(`Not drone ${NM[n]}. It turns at ${ddPt(L[n][1],L[n][2])} and opens ${L[n][0]>0?'upwards':'downwards'}. Try another drone.`,'bad')};
  api.body.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>put(+b.dataset.n));api.body.querySelectorAll('[data-dot]').forEach(e=>e.onclick=()=>put(+e.dataset.dot));
  const bn=document.querySelector('.cpban');if(bn)bn.scrollIntoView({block:'start'});
  const t0=Date.now(),tick=()=>{if(api.answered||over)return;const left=DUR-(Date.now()-t0)/1000;$('ddTm').style.width=Math.max(0,left/DUR*100)+'%';if(left<=0)return end(false);api.later(tick,250)};tick()}

/* the theme: a slow glide at 76 bpm in G. The tune rises and falls like a flight path (calm audio: sine and triangle, 3 pitched layers, soft kick, one shaker a beat). */
const DDCH=[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]],DDBS=[0,-3,5,7],DDMEL=[[0,0],[4,4],[8,7],[12,9],[16,12],[24,9],[28,7],[32,5],[36,9],[40,12],[44,14],[48,11],[56,7]];
function droneStep(S,n,t){const st=60/S.bpm/4,s=n%16,bar=Math.floor(n/16)%4,G=55;
  if(s===0)mtone(t,78,.22,'sine',.09);
  if(s%4===2)mnoise(t,.025,.007,7000);
  if(s===0||s===10)mtone(t,midiF(G-12+DDBS[bar]),st*7,'triangle',.085);
  if(s===0)DDCH[bar].forEach((k,i)=>mtone(t+i*.03,midiF(G+k),st*14,'sine',.02));
  DDMEL.forEach(([p,d])=>{if(p===n%64)mtone(t,midiF(G+12+d),st*4.5,'triangle',.055)});
  if(S.secret&&s%8===4)mtone(t,midiF(G+24+DDCH[bar][(n>>3)%4]),st*1.4,'sine',.011)}

/* Inky the kraken (co-op): squirts ink over the bay. Each good flight switches on a harbour lamp; Inky hates the light. */
const DDLP=[[16,16],[84,16],[28,8],[72,8],[50,6],[8,30],[92,30],[40,14],[60,14],[50,20]];
function ddInkySvg(f,nw){const k=Math.round((1-f)*DDLP.length),low=f<.34,mid=f<.67;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="36" ry="4" fill="#16233a22"/><g class="bod"><path d="M24 62Q8 70 12 88M34 68Q26 82 30 92M50 70V93M66 68Q74 82 70 92M76 62Q92 70 88 88" fill="none" stroke="#16233a" stroke-width="11" stroke-linecap="round"/><path d="M24 62Q8 70 12 88M34 68Q26 82 30 92M50 70V93M66 68Q74 82 70 92M76 62Q92 70 88 88" fill="none" stroke="#6a59c9" stroke-width="6.5" stroke-linecap="round"/>
   <path d="M20 58Q18 26 50 24Q82 26 80 58Q78 74 50 74Q22 74 20 58Z" fill="#7d6cdc" stroke="#16233a" stroke-width="3"/>
   ${low?'<path d="M32 46l9 7M41 46l-9 7M59 46l9 7M68 46l-9 7" stroke="#16233a" stroke-width="3" stroke-linecap="round"/>':`<circle cx="37" cy="49" r="8" fill="#fff" stroke="#16233a" stroke-width="2.5"/><circle cx="63" cy="49" r="8" fill="#fff" stroke="#16233a" stroke-width="2.5"/><circle cx="${mid?35:39}" cy="50" r="3.4" fill="#16233a"/><circle cx="${mid?65:61}" cy="50" r="3.4" fill="#16233a"/>`}
   <path d="${low?'M43 65q7 -5 14 0':mid?'M43 64h14':'M41 62q9 8 18 0'}" fill="none" stroke="#16233a" stroke-width="3" stroke-linecap="round"/></g>
   ${DDLP.slice(0,k).map(([x,y],i)=>`<g class="${i>=k-nw?'sp':''}"><circle cx="${x}" cy="${y}" r="7" fill="#ffd25755"/><circle cx="${x}" cy="${y}" r="3.8" fill="#ffd257" stroke="#16233a" stroke-width="1.4"/></g>`).join('')}</svg>`}

addGame('am-drone',{level:'A-Maths',sec:'am',strand:'num',glyph:'🛸',title:'Drone Dive',topic:'Quadratic functions',
 song:secret=>({step:droneStep,secret,bpm:secret?92:76}),
 coop:{name:'Inky the kraken',title:'Inky the kraken',hp:45,scene:'.ddscene',svg:(f,n)=>ddInkySvg(f,n),winLine:'The bay is bright again, and Inky has gone home to sleep. Great flying, team!',
  lobby:'🤝 <b>Co-op mission:</b> Inky the kraken is squirting ink over the bay. Every good flight switches on harbour lamps, and Inky hates the light, so fill the bar as a team. If Qubi has to show you a step, your chart gets inked. A teammate’s next good flight cleans it and adds +5 for teamwork.',
  text:{pts:'lamps',hits:'lamps lit',hitsCap:'Team lamps',meSlimed:'🐙 Your chart got inked! A teammate’s next good flight will clean it.',
   othersSlimed:(names,many)=>`🐙 ${names} ${many?'have':'has'} ink on the chart. Get your next flight right to clean it!`,greet:name=>`Team up! Every good flight switches on lamps and drives ${name} away.`,
   sceneSlimed:name=>`🐙 Inked by ${name}!<br>Keep flying. A teammate will clean it.`,gotSlimed:n=>`🐙 ${n}’s chart got inked! Get your next flight right to clean it.`,clean:n=>`🧽 ${n}’s chart is clean again. Teamwork +5!`,
   selfWash:'🧽 You cleaned your own chart. +5 lamps!',washedBy:n=>`🧽 ${n} cleaned your chart! Teamwork +5.`,doneMine:'You finished all your flights!',washes:k=>`Charts cleaned for teammates ${k} time${k>1?'s':''}`,still:'Your teammates are still flying!',rematch:'Rematch and light up the whole bay!'}},
 how:'Fly Qubi\'s drone over Marina Bay. Every flight is a quadratic curve and the water is the x-axis. Find its turning point, its maximum or minimum value, and its intercepts. A wrong answer flies as a red ghost, so you can see what went wrong. Every flight you solve takes a photo for Qubi\'s music video. Film at least 5 of the 8 shots, then watch the video and spot your photos.',
 howNote:' · 10 points for a clean flight, 7 after a slip, 3 if Qubi has to show you.',rounds:8,ownHint:ddAsk,
 round(api,r){const c=ctx,T=TIER();if(!c.ddPlan)c.ddPlan=olShared(()=>ddPlan(T,c.mode==='solo'||c.mode==='bot'));ddRound(api,ddNext(T,c.ddPlan[r%8]),T===2)},
 bonus(api){ddShow(api)},endExtra:mvEnd,calmEnd:true,
 howExtra:()=>`<button class="btn" data-mvwall>🎬 My music videos</button><div id="mvHow" style="width:100%"></div>`});

HOWTO['am-drone']={steps:lv=>{const mv='Help Qubi finish <b>8 music videos</b>, one at a time. Every flight you solve takes a <b>random photo</b> from the video. The more photos you find, the more of the video you can watch. Find <b>all 8 photos</b> to unlock the full video and its sticker. This usually takes a few games. All 8 videos also win the Music Video Star sticker and 20 carnival tokens.',pts='10 points for a clean flight, 7 after a slip, and 3 if Qubi has to show you a step.',red='A wrong answer flies as a <b>red ghost</b>, so you can compare it with the real path.';
  if(lv==='hard')return[mv,'Exam-style questions on maximum and minimum values. Work on <b>paper</b>, then type only the final answers.','You may need to complete the square, use symmetry, or find a missing constant.','A <b>hint and a sketch</b> appear after 2 misses. The full working appears after 3.','For a negative number, type the minus sign or tap <b>±</b>.',pts];
  if(lv==='mixed')return[mv,'Flights now come as <b>y = ax² + bx + c</b>. <b>Complete the square</b> to find the turning point.','Stuck? Tap <b>Hint</b>. You get one hint at a time, then a picture with <b>algebra plates</b>.','Sometimes a trainee has made a mistake, and you <b>spot the slip</b>.',red,'For a negative number, type the minus sign or tap <b>±</b>.',pts];
  return[mv,'You fly a drone over the bay. The <b>water is the x-axis</b>, and y is the height above the water.','Read the flight plan. In <b>y = (x − 3)² + 2</b>, the drone turns where the bracket is 0.',red,'For a negative number, type the minus sign or tap <b>±</b>. Tap <b>Hint</b> any time.',pts,'New to this? Try the <a href="secondary.html#quadratics">Quadratics Lab</a> first.']},
 eg:lv=>lv==='hard'?'The minimum value of x² − 6x + c is 2. (x − 3)² − 9 + c has minimum c − 9, so c = 11.':lv==='mixed'?'x² − 6x + 11 = (x² − 6x + 9) − 9 + 11 = (x − 3)² + 2, so it turns at (3, 2).':'y = (x − 3)² + 2: the bracket is 0 when x = 3, and then y = 2. The drone turns at (3, 2), and its minimum value is 2.'};
