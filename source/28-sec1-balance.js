/* ---------- Sec 1 · Balance Post Office (algebraic expressions and linear equations) ----------
   Qubi runs the town's post office. Customers bring identical mystery parcels, each weighing x kg, and put them on the
   big balance scale with some kilogram weights. The scale balances, so the two pans make an EQUATION.
   The player keeps the scale balanced by doing the SAME thing to both pans (take kilograms off, take parcels off,
   share both pans into equal groups, unpack crates), and finds x.
   A wrong value of x is put into the parcels and the scale TIPS, with both pans' weights shown ("13 kg vs 11 kg").
   8 customers per game in a fixed, gentle order (see BKPLAN): the main type ax + b = c three times, tidying a messy pan
   (collect like terms; Challenge also expands a bracket), x on both sides twice, crates (brackets), and a story to turn
   into an equation. Friendly whole numbers at every level and x is always a whole number; only the numbers get bigger.
   Core: move by move (two wrong tries in a row and Qubi shows the next move). Stretch and Challenge: just give x;
   after 3 wrong tries the scale is solved move by move (scores 3, like Sale Detective).
   Common traps (Lee Peng Yee, Teaching Secondary School Mathematics, algebra chapter):
     doing something to one side only, dividing only part of a side (2x + 3 = 11 → x + 3 = 5.5), adding unlike terms
     (3x + 7 = 10x), forgetting to multiply every term inside a bracket, and writing a story the wrong way round.
   Secret bonus (Solo, 80%+): Scale Rush, weigh four parcels before the van leaves.
   Online room = co-op (26-coop.js): the whole room against the Wobbler, who keeps knocking the scales. */
document.head.insertAdjacentHTML('beforeend',`<style>
.bkscene{position:relative;max-width:760px;width:100%;margin:0 auto;height:300px;border:3px solid #16233a;border-radius:18px;overflow:hidden;color:#16233a;box-sizing:border-box;
  background:linear-gradient(#f6ead2 0 78%,#9b7650 78% 80%,#c49a6c 80%)}
.bkwin{position:absolute;top:12px;right:3%;width:92px;height:62px;border:3px solid #16233a;border-radius:8px;background:linear-gradient(#bfe6ff,#e8f6ff);overflow:hidden}
.bkwin:before{content:'';position:absolute;left:50%;top:0;bottom:0;border-left:3px solid #16233a}.bkwin:after{content:'';position:absolute;top:50%;left:0;right:0;border-top:3px solid #16233a}
.bksign{position:absolute;left:12px;top:8px;font:700 13px var(--display);background:#de3f46;color:#fff;border:2.5px solid #16233a;border-radius:8px;padding:1px 10px;white-space:nowrap;z-index:1}
.bkshelf{position:absolute;left:3%;top:60px;width:22%;height:6px;background:#8c5a36;border-radius:3px}
.bkshelf i{position:absolute;bottom:6px;width:20px;height:16px;border:2px solid #16233a;border-radius:3px;background:#d9a066}
.bkscale{position:absolute;left:58%;bottom:4px;transform:translateX(-50%);width:min(420px,60%);z-index:2}
.bkscale svg{display:block;width:100%;height:auto;overflow:visible}
.bkscale .beam,.bkscale .pan{transition:transform 1.1s cubic-bezier(.35,1.45,.5,1)}
.bkscale .mv{transition:opacity .45s}
.bkscale .gone{opacity:0}
.bkscale .rd{font:800 15px var(--body);fill:#16233a;paint-order:stroke;stroke:#fffdf5;stroke-width:4px}
.bkscale .rd.bad{fill:#c22f37}
.bkscale .ok{fill:#0b968b}
.bkcloth{position:absolute;left:50%;bottom:60px;transform:translateX(-50%);z-index:3;font:800 13px var(--body);background:#fffdf5;border:2.5px dashed #16233a;border-radius:12px;padding:6px 12px;text-align:center;max-width:46%}
.bkqb{position:absolute;right:2%;bottom:20px;width:clamp(50px,11vw,68px);z-index:3}
.bkqb svg{width:100%;height:auto;display:block}
.bkqb em{position:absolute;left:50%;transform:translateX(-50%);bottom:-12px;font:800 10px var(--body);font-style:normal;color:#16233a;background:#ffd257;border-radius:99px;padding:0 6px;white-space:nowrap}
.bkscene .rpcust{bottom:30px;width:clamp(54px,12vw,74px)}
.bkscene .rpbub{top:96px;max-width:min(25%,190px)}
.bkscene.gooed:after{content:'';position:absolute;inset:0;z-index:5;pointer-events:none;background:repeating-linear-gradient(-35deg,#8f7bd433 0 14px,transparent 14px 34px)}
@media (max-width:560px){.bkscene{height:286px}.bkwin,.bkshelf{display:none}.bkscale{width:84%;left:54%}.bkscene .rpbub{top:36px;max-width:44%;font-size:11.5px}.bkqb{display:none}.bkscene .rpcust{width:50px;left:1%}.bkcloth{max-width:60%}}
.bkeqbox{max-width:760px;width:100%;margin:12px auto 0;box-sizing:border-box;display:grid;gap:4px;justify-items:center}
.bkeq{font:700 clamp(1.6rem,6vw,2.2rem)/1.15 var(--display);color:var(--ink);background:var(--surface);border:2.5px solid var(--ink);border-radius:14px;padding:4px 18px;font-variant-numeric:tabular-nums;text-align:center}
.bkeq.tip{border-color:var(--bad)}
.bklog{display:grid;gap:1px;justify-items:center;font:600 1rem/1.35 var(--display);color:var(--muted);font-variant-numeric:tabular-nums}
.bklog span small{font:700 12px var(--body);margin-left:8px}
.bkmoves{display:grid;gap:8px}
.bkmove{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;font:700 1rem var(--body)}
.bkmove input{font:700 1.15rem var(--display);width:3.4em;padding:5px 6px;border:2.5px solid var(--ink);border-radius:10px;background:var(--bg);color:var(--ink);text-align:center}
.bkmove .btn{min-height:40px}
.bkmove .ic{font-size:1.2rem;width:1.6em;text-align:center}
.bktidy{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font:700 1.4rem var(--display)}
.bktidy input{font:700 1.2rem var(--display);width:3em;padding:5px 6px;border:2.5px solid var(--ink);border-radius:10px;background:var(--bg);color:var(--ink);text-align:center}
.bkmc{display:grid;gap:8px}
.bkmc button{border:2.5px solid var(--ink);border-radius:12px;background:var(--surface);color:var(--ink);padding:10px 12px;cursor:pointer;font:700 1.25rem var(--display);text-align:center}
.bkmc button.right{border-color:var(--good);box-shadow:0 0 0 3px var(--good)}.bkmc button.wrong{border-color:var(--bad);opacity:.55}
.bkrush{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.bkrush .card{border:2.5px solid var(--ink);border-radius:14px;background:var(--surface);color:var(--ink);padding:10px;display:grid;gap:4px;cursor:pointer;text-align:center;font:700 1.25rem var(--display)}
.bkrush .card small{font:800 12px var(--body);color:var(--muted)}
.bkrush .card.sel{box-shadow:0 0 0 4px var(--sun)}.bkrush .card.ok{border-color:var(--good);cursor:default}
.bkvals{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.bkvals button{min-width:70px;min-height:44px;border:2.5px solid #16233a;border-radius:10px;background:#fffdf5;color:#16233a;font:700 1.1rem var(--display);cursor:pointer}
.bkvals button:disabled{opacity:.35;cursor:default}
.bkmove{font-size:15px;gap:6px}
@media (max-width:480px){.bkmove{font-size:14px;gap:4px 6px}.bkmove input{width:2.6em;font-size:1.05rem}.bkmove .ic{display:none}.bkmove .btn{padding:6px 10px}}
@media (prefers-reduced-motion:reduce){.bkscene *,.bkscale .beam,.bkscale .pan{animation:none!important;transition:none!important}}
</style>`);

/* ---------- the pans ----------
   A side is {x, n, k, m}: x loose parcels, n kg of loose weights, k crates that each hold one parcel and m kg.
   o (optional) is the drawing order for a messy pan: a list of ['x',count] / ['n',kg] / ['k',count] groups. */
const bkS=(x=0,n=0,k=0,m=0,o=null)=>({x,n,k,m,o});
const bkCopy=s=>({...s,o:s.o?s.o.map(g=>[...g]):null});
const bkVal=(s,X)=>s.x*X+s.n+s.k*(X+s.m);
const bkCo=(c,v)=>c===1?v:c+v;
/* algebra text for one pan: 3x + 7, 2(x + 3) + x + 4, 0 */
function bkTxt(s){const t=[];
  if(s.o)s.o.forEach(([w,c])=>{if(!c)return;t.push(w==='x'?bkCo(c,'x'):w==='k'?`${c===1?'':c}(x + ${s.m})`:String(c))});
  else{if(s.k)t.push(`${s.k===1?'':s.k}(x + ${s.m})`);if(s.x)t.push(bkCo(s.x,'x'));if(s.n)t.push(String(s.n))}
  return t.length?t.join(' + '):'0'}
const bkEqTxt=st=>`${bkTxt(st.L)} = ${bkTxt(st.R)}`;
/* the scale is solved when one pan holds a single parcel and the other holds only weights */
const bkSolved=st=>{const one=s=>s.x===1&&!s.n&&!s.k,only=s=>!s.x&&!s.k;return (one(st.L)&&only(st.R))||(one(st.R)&&only(st.L))};

/* items on a pan, for drawing: parcels, 1 kg cubes, 10 kg blocks, one big labelled weight, crates */
function bkItems(s){const it=[],W=n=>{if(n<=0)return;if(n<=10){for(let i=0;i<n;i++)it.push({t:'c'});return}
    if(n<=60){for(let i=0;i<Math.floor(n/10);i++)it.push({t:'t'});for(let i=0;i<n%10;i++)it.push({t:'c'});return}it.push({t:'b',n})},
  P=c=>{for(let i=0;i<c;i++)it.push({t:'p'})},K=c=>{for(let i=0;i<c;i++)it.push({t:'k',m:s.m})};
  if(s.o)s.o.forEach(([w,c])=>w==='x'?P(c):w==='k'?K(c):W(c));else{K(s.k);P(s.x);W(s.n)}
  return it}
const BKSZ={p:[24,21],c:[11,11],t:[14,24],b:[40,30],k:[36,30]};
function bkItemSvg(o,x,y){const [w,h]=BKSZ[o.t];
  if(o.t==='p')return `<g transform="translate(${x},${y-h})"><rect width="${w}" height="${h}" rx="3" fill="#d9a066" stroke="#16233a" stroke-width="2"/><path d="M${w/2} 0v${h}" stroke="#a8743f" stroke-width="3"/><text x="${w/2}" y="${h/2+5}" text-anchor="middle" font-size="13" font-weight="900" fill="#16233a" font-style="italic">x</text></g>`;
  if(o.t==='c')return `<rect x="${x}" y="${y-h}" width="${w}" height="${h}" rx="2" fill="#7a8696" stroke="#16233a" stroke-width="1.6"/>`;
  if(o.t==='t')return `<g transform="translate(${x},${y-h})"><rect width="${w}" height="${h}" rx="2" fill="#56657a" stroke="#16233a" stroke-width="1.8"/><text x="${w/2}" y="${h/2+3.5}" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">10</text></g>`;
  if(o.t==='b')return `<g transform="translate(${x},${y-h})"><path d="M6 ${h} L10 6 H${w-10} L${w-6} ${h}Z" fill="#56657a" stroke="#16233a" stroke-width="2"/><path d="M14 6 a6 6 0 0 1 12 0" fill="none" stroke="#16233a" stroke-width="3"/><text x="${w/2}" y="${h-7}" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${o.n}</text></g>`;
  return `<g transform="translate(${x},${y-h})"><rect width="${w}" height="${h}" rx="3" fill="#f3d9a4" stroke="#16233a" stroke-width="2" stroke-dasharray="4 2"/><rect x="3" y="${h-17}" width="15" height="14" rx="2" fill="#d9a066" stroke="#16233a" stroke-width="1.5"/><text x="10.5" y="${h-6}" text-anchor="middle" font-size="9" font-weight="900" font-style="italic" fill="#16233a">x</text><text x="${w-9}" y="${h-7}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#16233a">+${o.m}</text><text x="${w/2}" y="10" text-anchor="middle" font-size="7.5" font-weight="800" fill="#8c5a36">CRATE</text></g>`}
/* lay the items out in rows from the tray upwards, 118 wide, centred */
function bkPanSvg(s){const it=bkItems(s),rows=[[]];let w=0;const MAXW=118;
  it.forEach(o=>{const iw=BKSZ[o.t][0]+3;if(w+iw>MAXW&&rows[rows.length-1].length){rows.push([]);w=0}rows[rows.length-1].push(o);w+=iw});
  let y=88,out='';rows.forEach(r=>{const rw=r.reduce((a,o)=>a+BKSZ[o.t][0]+3,-3),rh=Math.max(...r.map(o=>BKSZ[o.t][1]),0);let x=-rw/2;r.forEach(o=>{out+=bkItemSvg(o,x,y);x+=BKSZ[o.t][0]+3});y-=rh+2});
  return out}
/* the whole scale. tilt: + = left pan down. rd: [left text, right text, cls] readouts under the pans */
function bkScaleSvg(st,tilt=0,rd=null){const a=tilt*Math.PI/180,HL=130,px=200,py=58,lx=px-HL*Math.cos(a),ly=py+HL*Math.sin(a),rx=px+HL*Math.cos(a),ry=py-HL*Math.sin(a);
  const pan=(id,x,y,s,txt)=>`<g class="pan" id="${id}" style="transform:translate(${x}px,${y}px)"><path d="M0 0 L-62 88 M0 0 L62 88" stroke="#16233a" stroke-width="1.6"/><circle r="4" fill="#16233a"/>
    <g class="mv">${bkPanSvg(s)}</g><path d="M-66 88 H66 Q60 99 0 99 Q-60 99 -66 88Z" fill="#c9cfd8" stroke="#16233a" stroke-width="2.5" stroke-linejoin="round"/>
    ${txt?`<text class="rd ${rd[2]||''}" x="0" y="118" text-anchor="middle">${txt}</text>`:''}</g>`;
  return `<svg viewBox="0 0 400 268" aria-hidden="true"><path d="M150 262 H250 L236 248 H164Z" fill="#8c5a36" stroke="#16233a" stroke-width="2.5" stroke-linejoin="round"/><rect x="194" y="${py}" width="12" height="192" fill="#a8743f" stroke="#16233a" stroke-width="2.5"/>
    <g class="beam" style="transform-origin:${px}px ${py}px;transform:rotate(${-tilt}deg)"><rect x="${px-HL-4}" y="${py-5}" width="${2*HL+8}" height="10" rx="5" fill="#ffd257" stroke="#16233a" stroke-width="2.5"/></g>
    <path d="M${px-9} ${py-14} L${px} ${py-2} L${px+9} ${py-14}Z" fill="${tilt?'#de3f46':'#0b968b'}" stroke="#16233a" stroke-width="2"/><circle cx="${px}" cy="${py}" r="6" fill="#16233a"/>
    ${pan('bkPL',lx,ly,st.L,rd&&rd[0])}${pan('bkPR',rx,ry,st.R,rd&&rd[1])}</svg>`}

/* ---------- moves: do the same to both pans ---------- */
const BKMV={w:'Take kg off both pans',x:'Take parcels off both pans',g:'Share both pans into equal groups',u:'Unpack the crates'};
/* returns {st} or {err} */
function bkMove(st,mv,v){const L=bkCopy(st.L),R=bkCopy(st.R);L.o=R.o=null;const both=[L,R],side=i=>i?'right':'left';
  if(mv==='u'){if(!L.k&&!R.k)return {err:'There are no crates to unpack.'};both.forEach(s=>{s.x+=s.k;s.n+=s.k*s.m;s.k=0;s.m=0});return {st:{L,R},log:'unpack the crates'}}
  if(!Number.isInteger(v)||v<1)return {err:'Type a whole number first.'};
  if(mv==='w'){for(let i=0;i<2;i++){const s=both[i];if(s.n<v)return {err:s.k&&s.n+s.k*s.m>=v?`The kilograms inside the crates are packed away. Unpack the crates first.`:`The ${side(i)} pan only has ${s.n} kg of loose weights. You can't take ${v} kg off it.`}}
    both.forEach(s=>s.n-=v);return {st:{L,R},log:`take ${v} kg off both pans`}}
  if(mv==='x'){for(let i=0;i<2;i++){const s=both[i];if(s.x<v)return {err:s.k&&s.x+s.k>=v?'Some parcels are packed in crates. Unpack the crates first.':s.x?`The ${side(i)} pan only has ${s.x} loose parcel${s.x>1?'s':''}.`:`There are no loose parcels on the ${side(i)} pan, so you can't take any off it.`}}
    both.forEach(s=>s.x-=v);return {st:{L,R},log:`take ${bkCo(v,'x')} off both pans`}}
  if(mv==='g'){if(v<2)return {err:'Share into 2 or more groups.'};
    for(let i=0;i<2;i++){const s=both[i];
      if(s.x%v)return {err:`${s.x} parcels on the ${side(i)} pan can't be shared equally into ${v} groups.`};
      if(s.n%v)return {err:`The ${s.n} kg on the ${side(i)} pan can't be shared equally into ${v} groups.${s.x&&s.n?' Take the loose kilograms off first?':''}`};
      if(s.k%v)return {err:`${s.k} crates can't be shared equally into ${v} groups.`}}
    both.forEach(s=>{s.x/=v;s.n/=v;s.k/=v;if(s.k===1){s.x+=1;s.n+=s.m;s.k=0}if(!s.k)s.m=0}); /* one crate left: it is just x + m */return {st:{L,R},log:`share both pans into ${v} groups`}}
  return {err:'Pick a move.'}}
/* Qubi's next move (the one shown after two wrong tries) */
function bkNext(st){const {L,R}=st;
  if(L.k||R.k){const k=L.k||R.k,all=[L.x,L.n,L.k,R.x,R.n,R.k].every(c=>c%k===0);return all&&k>1?['g',k]:['u',0]}
  if(L.x&&R.x)return ['x',Math.min(L.x,R.x)];
  const P=L.x?L:R,O=L.x?R:L;
  if(P.n&&O.n)return ['w',Math.min(P.n,O.n)];
  if(P.x>1)return ['g',P.x];return null}
function bkMoveTxt([mv,v]){return mv==='u'?'Unpack the crates on both pans.':mv==='w'?`Take ${v} kg off both pans.`:mv==='x'?`Take ${bkCo(v,'x')} off both pans.`:`Share both pans into ${v} equal groups and keep one group.`}
function bkWhy(st,[mv,v]){const P=st.L.x||st.L.k?st.L:st.R;
  return mv==='u'?`Each crate holds one parcel and ${P.m} kg. Unpack them so you can see all the parcels and all the kilograms.`
   :mv==='x'?`There are parcels on both pans. Take the same number off both, and the scale still balances.`
   :mv==='w'?`The parcels share a pan with ${P.n} kg. Take ${v} kg off <b>both</b> pans so the parcels are left on their own.`
   :`${P.x||P.k} ${P.k?'crates':'parcels'} balance the other pan. Share both pans into ${v} equal groups: one ${P.k?'crate':'parcel'} balances one group.`}
/* the full solution, for the working panel */
function bkPath(st){const out=[bkEqTxt(st)];let s=st,g=0;while(!bkSolved(s)&&g++<8){const m=bkNext(s);if(!m)break;const r=bkMove(s,m[0],m[1]);if(r.err)break;s=r.st;out.push(`${bkEqTxt(s)} <small style="color:var(--muted)">(${r.log})</small>`)}return out}

/* ---------- customers (T = 0 Core, 1 Stretch, 2 Challenge) ---------- */
const BKL=(T,c,s,ch)=>[c,s,ch][T];
const bkR=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const BKWHO=['lim','arjun','raj','tan','siti','weiling','ong','kaur'];
const BKHI=['Can you weigh these for me?','My parcels all weigh the same.','How heavy is one parcel?','Help me with the scale, please!'];
function bkTwo(T){const a=pick(BKL(T,[2,3,4],[3,4,5,6],[4,5,6,8])),X=BKL(T,bkR(2,9),bkR(4,12),bkR(6,15)),b=BKL(T,bkR(1,9),pick([5,10,15,20]),pick([10,20,30,40]));
  return {kind:'two',X,st:{L:bkS(a,b),R:bkS(0,a*X+b)},order:`I have <b>${a} identical parcels</b> and a <b>${b} kg</b> weight on one pan. They balance <b>${a*X+b} kg</b>. How heavy is one parcel?`}}
function bkBoth(T){const c=pick(BKL(T,[1,2],[1,2,3],[2,3,4])),a=c+pick(BKL(T,[2,3],[2,3,4],[3,4,5])),X=BKL(T,bkR(2,8),bkR(3,10),bkR(5,12)),b=BKL(T,bkR(1,6),pick([2,4,5,6,8]),pick([5,10,15,20]));
  const d=(a-c)*X+b;return {kind:'both',X,st:{L:bkS(a,b),R:bkS(c,d)},order:`There are parcels on <b>both</b> pans now: ${a} parcels and ${b} kg on the left, ${c} parcel${c>1?'s':''} and ${d} kg on the right. Every parcel weighs the same. How heavy is one?`}}
function bkBrk(T){const k=pick(BKL(T,[2,3],[3,4,5],[3,4])),m=BKL(T,bkR(1,5),bkR(2,6),bkR(2,6)),X=BKL(T,bkR(2,8),bkR(3,10),bkR(4,10));
  if(T<2)return {kind:'brk',X,st:{L:bkS(0,0,k,m),R:bkS(0,k*(X+m))},order:`I packed <b>${k} crates</b>. Each crate holds one parcel and <b>${m} kg</b> of books. The crates balance <b>${k*(X+m)} kg</b>. How heavy is one parcel?`};
  const c=pick([1,2].filter(v=>v<k)),d=k*(X+m)-c*X;
  return {kind:'brk',X,st:{L:bkS(0,0,k,m),R:bkS(c,d)},order:`${k} crates, each holding one parcel and ${m} kg of books, balance ${c} loose parcel${c>1?'s':''} and ${d} kg. Every parcel weighs the same. How heavy is one?`}}
function bkLike(T){const X=BKL(T,bkR(2,8),bkR(3,10),bkR(4,10));let L,ax,bn;
  if(T<2){const a1=bkR(1,3),a2=bkR(1,3),b1=BKL(T,bkR(1,5),pick([2,3,4,5,6])),b2=BKL(T,bkR(1,5),pick([4,5,6,8,10]));ax=a1+a2;bn=b1+b2;
    L=bkS(ax,bn,0,0,[['x',a1],['n',b1],['x',a2],['n',b2]])}
  else{const k=pick([2,3]),m=bkR(2,5),a2=bkR(1,3),b2=pick([4,5,6,8]);ax=k+a2;bn=k*m+b2;L=bkS(a2,b2,k,m,[['k',k],['x',a2],['n',b2]])}
  return {kind:'like',X,ax,bn,st:{L,R:bkS(0,ax*X+bn)},order:`Oops, I dropped everything on the left pan in a muddle! It still balances <b>${ax*X+bn} kg</b>. Tidy it up first, then find one parcel.`}}
/* a story to turn into an equation; the scale stays under a cloth until the equation is known */
function bkWord(T){const X=BKL(T,bkR(3,9),bkR(4,12),bkR(6,15)),ctxs=pick(['marbles','number','shuttle']);let a,b,c,d,story,check;
  if(ctxs==='number'){a=pick(BKL(T,[2,3,4],[3,4,5],[4,5,6]));c=T?pick([1,2].filter(v=>v<a-1)):0;b=BKL(T,bkR(1,9),pick([5,10,15]),pick([10,20,30]));d=(a-c)*X+b;
    story=c?`Wei Ling thinks of a number. She multiplies it by ${a} and adds ${b}. She gets the same answer if she multiplies her number by ${c} and adds ${d}. What is her number?`:`Wei Ling thinks of a number. She multiplies it by ${a} and adds ${b}. Her answer is ${d}. What is her number?`;
    check=v=>c?`If her number were ${v}: ${a} × ${v} + ${b} = ${a*v+b}, but ${c} × ${v} + ${d} = ${c*v+d}. Those don't match.`:`If her number were ${v}: ${a} × ${v} + ${b} = ${a*v+b}, not ${d}.`}
  else{c=pick(BKL(T,[1,2],[1,2,3],[2,3]));a=c+pick(BKL(T,[2,3],[2,3,4],[3,4,5]));b=BKL(T,bkR(1,6),pick([2,4,5,6,8]),pick([5,10,15]));d=(a-c)*X+b;
    const [thing,pk,pks,who]=ctxs==='marbles'?['marbles','bag','bags','Arjun and Wei Ling']:['shuttlecocks','tube','tubes','Coach Raj\'s two teams'];
    story=ctxs==='marbles'?`Arjun has ${a} bags of marbles and ${b} loose marbles. Wei Ling has ${c} bag${c>1?'s':''} of marbles and ${d} loose marbles. Every bag holds the same number of marbles, and they have the same number of marbles altogether. How many marbles are in one bag?`
      :`The red team has ${a} full tubes of shuttlecocks and ${b} spare shuttlecocks. The blue team has ${c} full tube${c>1?'s':''} and ${d} spare shuttlecocks. Every tube holds the same number, and both teams have the same number of shuttlecocks. How many are in one tube?`;
    check=v=>`If there were ${v} in one ${pk}: ${a} × ${v} + ${b} = ${a*v+b}, but ${c} × ${v} + ${d} = ${c*v+d}. Those aren't the same.`}
  const right=`${bkCo(a,'x')} + ${b} = ${c?bkCo(c,'x')+' + ':''}${d}`,many=`${a} lots of x is ${bkCo(a,'x')} (${a} × x), not ${a} + x.`;
  const traps=c?[[`${bkCo(a,'x')} + ${bkCo(c,'x')} = ${b} + ${d}`,'That puts both sides\' x\'s together. Each total goes on its own side of the equals sign.'],[`${a} + x + ${b} = ${c} + x + ${d}`,many],[`${bkCo(a,'x')} + ${d} = ${bkCo(c,'x')} + ${b}`,'The numbers have swapped sides. Keep each amount with the x\'s it belongs to in the story.']]
    :[[`x + ${a} + ${b} = ${d}`,`Multiplying by ${a} gives ${bkCo(a,'x')}, not x + ${a}.`],[`${bkCo(a,'x')} = ${b} + ${d}`,`She ADDS ${b} to ${bkCo(a,'x')}, so the ${b} goes on the same side as ${bkCo(a,'x')}.`],[`${a} + ${b}x = ${d}`,`The ${a} multiplies the number, so it goes with x: ${bkCo(a,'x')}.`]];
  const opts=shuffle([[right,''],...shuffle(traps).slice(0,2)]);
  return {kind:'word',X,story,check,st:{L:bkS(a,b),R:bkS(c,d)},opts:opts.map(q=>q[0]),why:opts.map(q=>q[1]),ans:opts.findIndex(q=>q[0]===right),order:story,unit:ctxs==='number'?'':ctxs==='marbles'?'marbles':'shuttlecocks'}}
const BKGEN={two:bkTwo,both:bkBoth,brk:bkBrk,like:bkLike,word:bkWord};
/* Ask Qubi hints (nudge, method, example), never the answer to the customer's own scale */
const BKH={
 two:['Whatever you do to one pan, do to the other pan too, or the scale tips.','Take the loose kilograms off both pans first. Then share both pans into equal groups.','Example: 3x + 4 = 19 → take 4 kg off both: 3x = 15 → share into 3: x = 5.'],
 like:['Parcels go with parcels, kilograms go with kilograms. You can\'t add 3x and 7 into 10x.','Count all the parcels, then all the loose kilograms. Each crate adds one parcel and its kilograms.','Example: 2x + 3 + x + 4 = 3x + 7. And 2(x + 3) + x = 2x + 6 + x = 3x + 6.'],
 both:['There are parcels on both pans. Take the same number of parcels off both.','Take the smaller number of parcels off both pans, then the kilograms, then share.','Example: 5x + 2 = 3x + 10 → take 3x off both: 2x + 2 = 10 → 2x = 8 → x = 4.'],
 brk:['A crate is one parcel plus some kilograms: 3(x + 2) means 3 crates of x + 2.','Either share both pans into as many groups as there are crates, or unpack: 3(x + 2) = 3x + 6.','Example: 3(x + 2) = 21 → share into 3: x + 2 = 7 → x = 5.'],
 word:['Write what each person has, then put an equals sign between the two amounts.','A bag or tube of unknown size is x. "4 bags and 6 loose" is 4x + 6.','Example: 3 bags and 5 loose equal 1 bag and 21 loose: 3x + 5 = x + 21, so 2x = 16 and x = 8.']};

/* ---------- one customer ----------
   o.direct (Stretch, Challenge): just type x. After 3 wrong tries, the moves panel opens (o.broke). */
function bkRound(api,R,o={}){
  const direct=!!o.direct&&!o.broke,P=RPPEOPLE[R.who],U=R.unit===undefined?'kg':R.unit;
  const S={st:R.st,miss:0,reveals:0,busy:false,tidy:R.kind==='like'&&!o.tidied,eqKnown:R.kind!=='word'||!!o.eqKnown,log:[],tries:0};
  api.q(`<div class="bkscene"><div class="bksign">POST OFFICE</div><div class="bkwin"></div>
    <div class="rpbub" id="bkBub">${o.broke?'Let\'s balance it move by move.':R.hello}</div><div class="rpcust in" id="bkCust">${rpPerson(P)}<em>${P.n}</em></div>
    <div class="bkscale" id="bkScale"></div><div class="bkqb">${QB()}<em>Postmaster Qubi</em></div><div class="rpfx" id="bkFx"></div></div>
    <div class="bkeqbox"><div class="bkeq" id="bkEq"></div><div class="bklog" id="bkLog"></div></div>
    <div class="rpticket"><small>${R.kind==='word'?'Story':'Parcel slip'} · ${P.n}</small><p>${R.order}</p></div>`);
  if(window.coopDeco)coopDeco();
  const say=t=>{const b=$('bkBub');if(!b)return;b.innerHTML=t;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};
  const cust=c=>{const e=$('bkCust');if(!e)return;e.classList.remove('in','happy','sad');void e.offsetWidth;if(c)e.classList.add(c)};
  const draw=(tilt=0,rd=null)=>{const sc=$('bkScale');if(!sc)return;
    if(!S.eqKnown){sc.innerHTML=bkScaleSvg({L:bkS(),R:bkS()},0);if(!$('bkCloth'))$('bkScale').insertAdjacentHTML('afterend',`<div class="bkcloth" id="bkCloth">🧺 What goes on each pan? ${direct?'Write your own equation.':'Pick the equation first.'}</div>`);$('bkEq').textContent='? = ?';return}
    if($('bkCloth'))$('bkCloth').remove();
    /* the pans move smoothly: draw level first, then set the tilt on the next frame */
    const prev=sc.querySelector('.beam');sc.innerHTML=bkScaleSvg(S.st,prev?S.tiltWas||0:0,rd);S.tiltWas=tilt;
    if(tilt||prev)requestAnimationFrame(()=>requestAnimationFrame(()=>{const s2=$('bkScale');if(!s2)return;const t=bkScaleSvg(S.st,tilt,rd),d=document.createElement('div');d.innerHTML=t;
      ['bkPL','bkPR'].forEach(id=>{const a=s2.querySelector('#'+id),b=d.querySelector('#'+id);if(a&&b)a.style.transform=b.style.transform});const bm=s2.querySelector('.beam');if(bm)bm.style.transform=`rotate(${-tilt}deg)`;
      const tri=s2.querySelector('svg>path:nth-of-type(2)');if(tri)tri.setAttribute('fill',tilt?'#de3f46':'#0b968b')}));
    $('bkEq').textContent=bkEqTxt(S.st);$('bkEq').classList.toggle('tip',!!tilt)};
  const logLine=t=>{S.log.push(t);$('bkLog').innerHTML=S.log.slice(-4).map(x=>`<span>${x}</span>`).join('')};
  /* --- the play panel --- */
  const showMoves=!direct&&S.eqKnown&&!S.tidy;
  const hasK=R.st.L.k||R.st.R.k;
  api.body.innerHTML=`${S.tidy?`<div class="rpstep" id="bkTd"><h3><span>Tidy the left pan</span></h3><p class="q">Write the left pan as simply as you can.</p>
      <div class="bktidy"><input id="bkTa" inputmode="numeric" autocomplete="off" aria-label="number of parcels">x +<input id="bkTb" inputmode="numeric" autocomplete="off" aria-label="kilograms"><button class="btn primary" id="bkTc">Check</button><button class="btn" id="bkTh">Hint</button></div>
      <p class="rpfb" id="bkTf" aria-live="polite"></p><div class="rphint" id="bkThi" hidden></div><div class="rprev" id="bkTrv" hidden></div></div>`:''}
    ${R.kind==='word'&&!S.eqKnown&&!direct?`<div class="rpstep" id="bkMcS"><h3><span>Step 1</span></h3><p class="q">Which equation matches the story? (x is ${U?'the number of '+U+' in one '+(U==='marbles'?'bag':'tube'):'her number'})</p>
      <div class="bkmc" id="bkMc">${R.opts.map((t,j)=>`<button data-j="${j}">${t}</button>`).join('')}</div><p class="rpfb" id="bkMf" aria-live="polite"></p><div class="rprev" id="bkMrv" hidden></div></div>`:''}
    <div class="rpstep${showMoves?'':' locked'}" id="bkMvS"${direct?' hidden':''}><h3><span>Keep it balanced</span><em style="font-style:normal">Do the same to both pans</em></h3>
      <div class="bkmoves">
        <div class="bkmove"><span class="ic">⚖️</span>Take <input id="bkVw" inputmode="numeric" autocomplete="off" aria-label="kilograms"> kg off both pans <button class="btn" data-mv="w">Do it</button></div>
        <div class="bkmove"><span class="ic">📦</span>Take <input id="bkVx" inputmode="numeric" autocomplete="off" aria-label="parcels"> parcel(s) off both pans <button class="btn" data-mv="x">Do it</button></div>
        <div class="bkmove"><span class="ic">➗</span>Share both pans into <input id="bkVg" inputmode="numeric" autocomplete="off" aria-label="groups"> equal groups <button class="btn" data-mv="g">Do it</button></div>
        ${hasK?'<div class="bkmove"><span class="ic">🧰</span>Unpack the crates on both pans <button class="btn" data-mv="u">Do it</button></div>':''}
      </div><p class="rpfb" id="bkMvf" aria-live="polite"></p></div>
    <div class="rpstep${(S.tidy||(!S.eqKnown&&!direct))?' locked':''}" id="bkAnS"><h3><span>${direct?'Weigh it':'Answer'}</span>${direct?'':'<em style="font-style:normal">Type x when you know it</em>'}</h3>
      <p class="q">${R.kind==='word'?(U?`How many ${U} are in one ${U==='marbles'?'bag':'tube'}?`:'What is her number?'):'How heavy is one parcel? '+(direct?'':'(You can type it any time.)')}</p>
      <div class="rpans" id="bkAn"><span class="unit">x =</span><input id="bkIn" inputmode="decimal" autocomplete="off" aria-label="x"><span class="unit">${U}</span><button class="btn primary" id="bkCk">Check</button><button class="btn" id="bkHb">Hint</button></div>
      <p class="rpfb" id="bkFb" aria-live="polite"></p><div class="rphint" id="bkHi" hidden></div><div class="rprev" id="bkRv" hidden></div></div>`;
  const lock=(id,on)=>{const e=$(id);if(!e)return;e.classList.toggle('locked',on);e.querySelectorAll('input,button').forEach(b=>b.disabled=on)};
  if(S.tidy||(!S.eqKnown&&!direct)){lock('bkMvS',true);lock('bkAnS',true)}
  draw(0);
  const fx=t=>{const f=$('bkFx');if(f){const s=document.createElement('span');s.textContent=t;s.style.left='40%';f.appendChild(s)}};
  const clunk=()=>{try{tone(196,0,.16,{type:'sine',vol:.05});tone(262,.08,.18,{type:'sine',vol:.04})}catch(e){}};
  const ctxSet=()=>{if(ctx)ctx.bkCur={R,S,direct}}; /* the live scale, for Ask Qubi and tests */ctxSet();
  /* --- finish --- */
  const finish=()=>{S.busy=true;const clean=S.reveals===0&&!o.broke;
    $('bkAnS').classList.add('done');document.querySelectorAll('#gb input,#gb button').forEach(e=>e.disabled=true);
    const sc=$('bkScale');if(sc&&S.eqKnown)sc.innerHTML=bkScaleSvg(S.st,0,[`${bkVal(R.st.L,R.X)} ${U||''}`.trim(),`${bkVal(R.st.R,R.X)} ${U||''}`.trim(),'ok']);
    api.later(()=>{cust('happy');say(clean?'Balanced! Thank you, postmaster!':'Ah, that makes sense now. Thanks!');fx(clean?'⚖️ Balanced!':'Balanced')},500);
    const path=bkPath(R.st);if(R.kind==='word')path[0]=`Equation: ${path[0]}`;
    const work=[...(o.tidyLine?[o.tidyLine]:[]),...path,`Check: x = ${R.X} gives ${bkVal(R.st.L,R.X)} ${U} on the left and ${bkVal(R.st.R,R.X)} ${U} on the right ✓`];
    api.later(()=>api.done(clean,clean?(R.kind==='word'?`x = ${R.X}. The story balances!`:`One parcel weighs ${R.X} kg. ${P.n}'s scale balances!`):`x = ${R.X}. Qubi helped with ${o.broke?'the moves':'a move'}, so read the working, then try the next one on your own.`,work,clean?10:3,{noRetry:1}),1300)};
  /* --- a wrong x: put it in the parcels and let the scale tip --- */
  const tipTest=v=>{if(!S.eqKnown){say(pick(['That doesn\'t fit the story.','Hmm, check that against the story.']));return R.check(v)}
    const lv=bkVal(R.st.L,v),rv=bkVal(R.st.R,v),tilt=lv>rv?8:lv<rv?-8:0;S.busy=true;
    const keep=S.st;S.st=R.st;draw(tilt,[`${lv} ${U}`,`${rv} ${U}`,'bad']);S.st=keep;
    {const sc=document.querySelector('.bkscene'),r=sc&&sc.getBoundingClientRect();if(r&&r.bottom<90)sc.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})} /* on a phone, bring the tipping scale into view */
    api.later(()=>say(lv>rv?'Too heavy on the left!':'The right pan is heavier!'),400);
    api.later(()=>{S.busy=false;draw(0)},3000);
    const sub=(sd,val)=>{const t=bkTxt(sd);return /x/.test(t)?`${t.replace(/(\d*)x/g,(m,c)=>`${c?c+' × ':''}${v}`)} = ${val} ${U}`:`${val} ${U}`};
    return `With x = ${v}, the left pan is ${sub(R.st.L,lv)} and the right pan is ${sub(R.st.R,rv)}. ${lv>rv?'Too heavy: x is smaller than that.':'Too light: x is bigger than that.'}`};
  /* --- Qubi shows the next move (Core, or after breaking) --- */
  const reveal=()=>{const m=bkNext(S.st);if(!m)return;S.reveals++;S.miss=0;if(window.coopSlime)coopSlime();
    const r=$('bkRv');r.hidden=false;r.innerHTML=`<b>Here's how</b><div>${bkWhy(S.st,m)} <b>${bkMoveTxt(m)}</b></div><div class="row"><button class="btn primary" id="bkGo">Do this move</button></div>`;
    $('bkGo').onclick=()=>{r.hidden=true;doMove(m[0],m[1],true)}};
  const doMove=(mv,v,shown)=>{if(api.answered||S.busy)return;const f=$('bkMvf'),res=bkMove(S.st,mv,v);
    if(res.err){S.miss++;sfx.no();f.className='rpfb bad';
      /* a move that would leave one pan heavier: show the tip */
      f.textContent=res.err+(S.miss>=2?'':' Try another move.');if(S.miss>=2)reveal();return}
    S.st=res.st;S.miss=0;clunk();f.className='rpfb good';f.textContent=shown?'There: both pans changed the same way.':pick(['Still balanced!','Nice move. Still level.','Both pans, same change. Balanced!']);
    logLine(`${bkEqTxt(S.st)} <small>(${res.log})</small>`);
    const sc=$('bkScale');const g=sc&&sc.querySelectorAll('.mv');if(g)g.forEach(e=>e.classList.add('gone'));
    api.later(()=>{draw(0);if(bkSolved(S.st)){const one=S.st.L.x===1?S.st.R.n:S.st.L.n;say(`One parcel balances ${one} ${U}!`);
      f.textContent='One parcel on its own! Now type x.';const i=$('bkIn');if(i)i.focus({preventScroll:true})}},450)};
  document.querySelectorAll('#bkMvS [data-mv]').forEach(b=>b.onclick=()=>{const mv=b.dataset.mv,i=$('bkV'+mv);sfx.tap();doMove(mv,i?Math.round(+i.value):0);if(i)i.value=''});
  ['w','x','g'].forEach(k=>{const i=$('bkV'+k);if(i)i.onkeydown=e=>{if(e.key==='Enter')$('bkMvS').querySelector(`[data-mv="${k}"]`).click()}});
  /* --- the answer --- */
  const check=()=>{if(api.answered||S.busy)return;const fb=$('bkFb'),raw=$('bkIn').value.replace(/\s/g,''),v=+raw;
    if(raw===''||!isFinite(v)){fb.className='rpfb bad';fb.textContent='Type a number first.';return}
    if(v===R.X){fb.className='rpfb good';fb.textContent=pick(['Spot on!','Balanced!','Exactly right.']);sfx.pop();$('bkAn').classList.add('ok');finish();return}
    S.tries++;sfx.no();const an=$('bkAn');an.classList.remove('no');void an.offsetWidth;an.classList.add('no');cust('sad');api.later(()=>cust(''),1600);
    const why=tipTest(v);
    if(direct&&S.tries>=3){fb.className='rpfb bad';fb.textContent=why+' Let\'s balance it move by move.';S.busy=true;
      api.later(()=>bkRound(api,R,{...o,broke:true,eqKnown:S.eqKnown,tidied:!S.tidy&&R.kind==='like',tidyLine:o.tidyLine}),3200);return}
    fb.className='rpfb bad';fb.textContent=why+(direct?(S.tries===2?' One more try, then Qubi will help with the moves.':' Try again.'):'');
    if(!direct){S.miss++;if(S.miss>=2)reveal()}};
  $('bkCk').onclick=check;$('bkIn').onkeydown=e=>{if(e.key==='Enter')check()};
  $('bkHb').onclick=()=>{sfx.tap();if(ctx)ctx.hint=1;const h=$('bkHi');h.hidden=false;const m=S.eqKnown?bkNext(S.st):null;
    h.innerHTML=`<b>Qubi's hint</b><div>${!S.eqKnown?BKH.word[1]:direct?BKH[R.kind][1]:m?bkWhy(S.st,m):'One parcel is on its own. What does it balance?'}</div>`};
  /* --- tidy step (messy pan) --- */
  if(S.tidy){let tm=0;const TMISS=direct?3:2;
    const tc=()=>{if(api.answered)return;const a=+$('bkTa').value,b=+$('bkTb').value,f=$('bkTf');
      if($('bkTa').value===''||$('bkTb').value===''){f.className='rpfb bad';f.textContent='Fill in both boxes.';return}
      if(a===R.ax&&b===R.bn){sfx.pop();f.className='rpfb good';f.textContent='Tidy! Like terms collected.';$('bkTd').classList.add('done');$('bkTd').querySelectorAll('input,button').forEach(e=>e.disabled=true);
        const line=`${bkTxt(R.st.L)} = ${bkCo(R.ax,'x')} + ${R.bn} <small style="color:var(--muted)">(collect like terms)</small>`;o.tidyLine=line;
        S.tidy=false;R.st={L:bkS(R.ax,R.bn),R:R.st.R};S.st=R.st;logLine(`${bkEqTxt(S.st)} <small>(tidied)</small>`);
        const sc=$('bkScale').querySelectorAll('.mv');sc.forEach(e=>e.classList.add('gone'));api.later(()=>draw(0),450);
        if(!direct)lock('bkMvS',false);lock('bkAnS',false);say('Much better! Now find one parcel.');ctxSet();return}
      tm++;sfx.no();const st=R.st.L;let msg='Not quite. Count the parcels, then the loose kilograms.';
      if(a===R.ax+R.bn||b===R.ax+R.bn||(!b&&a===R.ax+R.bn))msg=`Parcels and kilograms are different things. You can't add them together.`;
      else if(st.k&&b===st.n+st.m)msg=`Each crate holds ${st.m} kg, and there are ${st.k} crates. That's ${st.k} × ${st.m} kg, not ${st.m} kg.`;
      else if(st.k&&a===st.x)msg=`Don't forget the parcel inside each crate.`;
      else if(a===R.ax)msg='The parcels are right. Now count every loose kilogram.';
      else if(b===R.bn)msg='The kilograms are right. Now count every parcel.';
      if(tm>=TMISS){f.className='rpfb bad';f.textContent=msg;S.reveals++;if(window.coopSlime)coopSlime();const r=$('bkTrv');r.hidden=false;
        r.innerHTML=`<b>Here's how</b><div>Parcels: ${st.o.filter(g=>g[0]!=='n').map(g=>g[0]==='k'?`${g[1]} (in the crates)`:g[1]).join(' + ')} = ${R.ax}. Kilograms: ${st.o.filter(g=>g[0]!=='x').map(g=>g[0]==='k'?`${g[1]} × ${st.m}`:g[1]).join(' + ')} = ${R.bn}. So the left pan is <b>${bkCo(R.ax,'x')} + ${R.bn}</b>.</div>`;
        $('bkTa').value=R.ax;$('bkTb').value=R.bn;api.later(tc,1800);return}
      f.className='rpfb bad';f.textContent=msg+' Try again.'};
    $('bkTc').onclick=tc;$('bkTb').onkeydown=e=>{if(e.key==='Enter')tc()};
    $('bkTh').onclick=()=>{sfx.tap();if(ctx)ctx.hint=1;const h=$('bkThi');h.hidden=false;h.innerHTML=`<b>Qubi's hint</b><div>${BKH.like[R.st.L.k?1:0]}</div>`}}
  /* --- word: pick the equation (Core, or after breaking) --- */
  if(R.kind==='word'&&!S.eqKnown&&!direct){let wm=0;
    $('bkMc').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(api.answered)return;const j=+b.dataset.j,f=$('bkMf');
      const open=()=>{S.eqKnown=true;$('bkMcS').classList.add('done');$('bkMc').querySelectorAll('button').forEach(e=>e.disabled=true);$('bkMc').querySelectorAll('button')[R.ans].classList.add('right');
        draw(0);lock('bkMvS',false);lock('bkAnS',false);say('Now it\'s on the scale!');ctxSet()};
      if(j===R.ans){sfx.pop();f.className='rpfb good';f.textContent='Yes! That\'s the story as an equation.';open();return}
      wm++;sfx.no();b.classList.add('wrong');b.disabled=true;const t=R.opts[j];
      const msg=R.why[j]||'Check which numbers go with x, and which side each amount belongs to.';
      if(wm>=2){f.className='rpfb bad';f.textContent=msg;S.reveals++;if(window.coopSlime)coopSlime();const r=$('bkMrv');r.hidden=false;r.innerHTML=`<b>Here's how</b><div>${BKH.word[1]} So the equation is <b>${R.opts[R.ans]}</b>.</div>`;open();return}
      f.className='rpfb bad';f.textContent=msg+' Try again.'})}
  if(!S.tidy&&(S.eqKnown||direct))api.later(()=>{const i=direct||!showMoves?$('bkIn'):$('bkVw');if(i&&!i.disabled&&innerWidth>700)i.focus({preventScroll:true})},300)}

/* ---------- Scale Rush (secret level): weigh four parcels before the van leaves ---------- */
function bkRush(api){const T=TIER(),DUR=80;
  const L=[bkTwo(T),bkTwo(T),bkBoth(T),bkTwo(T)].map(r=>({...r,eq:bkEqTxt(r.st)}));
  const dec=[];L.forEach(r=>{const {L:a,R:b}=r.st;[ (b.n+a.n)/(a.x-b.x), b.n/(a.x-b.x), r.X+1, r.X-1 ].forEach(v=>{if(Number.isInteger(v)&&v>0&&!L.some(q=>q.X===v)&&!dec.includes(v))dec.push(v)})});
  const vals=shuffle([...new Set(L.map(r=>r.X)),...shuffle(dec).slice(0,3)]);
  api.q(`<div class="cpban" style="background:radial-gradient(circle at 50% 0,#d9a066,#123 75%)">⚖️ SCALE RUSH ⚖️<small>Secret level</small></div>
    <div class="rpticket"><small>Secret job · The van driver</small><p>The post van leaves soon and four parcels still need a weight on their labels! Tap a scale, then tap the weight of one parcel (x kg).</p></div>`);
  api.body.innerHTML=`<div class="rptimer"><i id="bkT" style="width:100%"></i></div>
    <div class="bkrush">${L.map((r,i)=>`<button class="card" data-i="${i}">${r.eq}<small id="bkR${i}">x = ?</small></button>`).join('')}</div>
    <p style="margin:0;text-align:center;font:800 1rem var(--body)">One parcel weighs:</p><div class="bkvals">${vals.map(v=>`<button data-v="${v}">${v} kg</button>`).join('')}</div><p class="rpfb" id="bkBf" aria-live="polite">Tap a scale first.</p>`;
  let sel=-1,got=0;const t0=Date.now();
  const end=win=>{api.body.querySelectorAll('button').forEach(e=>e.disabled=true);const left=Math.max(0,DUR-Math.round((Date.now()-t0)/1000));
    api.done(win,win?`All four parcels weighed with ${left} seconds to spare. The van leaves on time!`:`The van left! ${got} of 4 parcels were weighed.`,L.map(r=>bkPath(r.st).map(s=>s.replace(/<small[^>]*>|<\/small>/g,'')).join(' → ')),undefined,{noRetry:1})};
  api.body.querySelectorAll('.card').forEach(c=>c.onclick=()=>{if(api.answered||c.classList.contains('ok'))return;sfx.tap();api.body.querySelectorAll('.card').forEach(e=>e.classList.remove('sel'));c.classList.add('sel');sel=+c.dataset.i;$('bkBf').className='rpfb';$('bkBf').textContent='Now tap the weight of one parcel.'});
  api.body.querySelectorAll('.bkvals button').forEach(b=>b.onclick=()=>{if(api.answered)return;const f=$('bkBf');if(sel<0){f.className='rpfb bad';f.textContent='Tap a scale first.';return}
    const r=L[sel],v=+b.dataset.v,card=api.body.querySelector(`.card[data-i="${sel}"]`);
    if(v===r.X){sfx.pop();card.classList.remove('sel');card.classList.add('ok');$('bkR'+sel).textContent=`x = ${v} ✓`;sel=-1;got++;f.className='rpfb good';f.textContent='Weighed!';
      if(!L.some((q,i)=>q.X===v&&!api.body.querySelector(`.card[data-i="${i}"]`).classList.contains('ok')))b.disabled=true;if(got===4)end(true);return}
    sfx.no();f.className='rpfb bad';f.textContent=`With x = ${v}: ${bkVal(r.st.L,v)} kg on the left, ${bkVal(r.st.R,v)} kg on the right. It tips!`});
  const tick=()=>{if(api.answered)return;const left=DUR-(Date.now()-t0)/1000;$('bkT').style.width=Math.max(0,left/DUR*100)+'%';if(left<=0)return end(false);api.later(tick,250)};tick()}

/* the theme: a slow, swaying "post office" tune at 78 bpm in D (calm audio: sine and triangle only, 4 pitched layers, a soft kick and one shaker per beat).
   Like a pendulum: the bass rocks between two notes. The secret Scale Rush plays at 96 bpm with a soft sparkle. */
const BKCH=[[0,4,7,11],[5,9,12,16],[7,11,14,17],[4,7,11,14]],BKBASS=[0,5,7,4],
  BKMEL=[[0,7],[4,9],[6,11],[8,12],[16,11],[20,9],[24,7],[32,4],[36,5],[38,7],[40,9],[48,7],[52,4],[56,2]];
function balanceStep(S,n,t){const st=60/S.bpm/4,s=n%16,bar=Math.floor(n/16)%4,ch=BKCH[bar],R=62;
  if(s===0)mtone(t,82,.22,'sine',.1);                                                 /* soft kick, once a bar */
  if(s===8)mnoise(t,.05,.022,2400);                                                   /* soft slap */
  if(s%4===2)mnoise(t,.025,.008,7000);                                               /* shaker, once a beat */
  if(s===0||s===8)mtone(t,midiF(R-24+BKBASS[bar]+(s===8?7:0)),st*6,'triangle',.09);  /* rocking bass */
  if(s===0)ch.forEach((k,i)=>mtone(t+i*.02,midiF(R-12+k+12),st*12,'sine',.02));     /* long soft chord */
  const pos=n%64;BKMEL.forEach(([p,d])=>{if(p===pos)mtone(t,midiF(R+12+d),st*(p%8===0?5:2.5),'triangle',.06)});
  if(S.secret&&s%8===4)mtone(t,midiF(R+12+ch[(n>>3)%4]),st*1.2,'sine',.01)}         /* sparkle, at most F#6 */

/* the Wobbler (co-op monster): a jelly gremlin who knocks every scale in town. Each balance the team makes pins a
   gold "=" badge on it; nearly beaten, it looks worried; beaten, it is dizzy. */
const BKEV=[[30,52],[66,48],[46,70],[24,72],[72,66],[40,38],[58,80],[34,84],[78,54],[52,50]];
function bkWobSvg(frac,newSp){const k=Math.round((1-frac)*BKEV.length),low=frac<.34,mid=frac<.67;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="32" ry="4" fill="#16233a22"/><g class="bod">
    <path d="M18 90 C10 64 22 30 50 30 C78 30 90 64 82 90 C72 86 64 92 50 88 C36 92 28 86 18 90Z" fill="#8f7bd4" stroke="#16233a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M40 30 Q38 16 30 12 M60 30 Q62 16 70 12" fill="none" stroke="#16233a" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="12" r="4" fill="#ffd257" stroke="#16233a" stroke-width="2"/><circle cx="70" cy="12" r="4" fill="#ffd257" stroke="#16233a" stroke-width="2"/>
    ${low?'<path d="M33 49 l8 6 M41 49 l-8 6 M59 49 l8 6 M67 49 l-8 6" stroke="#16233a" stroke-width="3" stroke-linecap="round"/>'
      :`<circle cx="38" cy="52" r="7" fill="#fff" stroke="#16233a" stroke-width="2.5"/><circle cx="62" cy="52" r="7" fill="#fff" stroke="#16233a" stroke-width="2.5"/><circle cx="${mid?38:40}" cy="53" r="3" fill="#16233a"/><circle cx="${mid?62:64}" cy="53" r="3" fill="#16233a"/>`}
    <path d="${low?'M42 70 q8 -6 16 0':mid?'M42 68 h16':'M40 66 q10 8 20 0'}" fill="none" stroke="#16233a" stroke-width="3" stroke-linecap="round"/>
    ${frac>0.2?`<g transform="rotate(${mid?-8:-16} 86 60)"><path d="M74 60 H98" stroke="#16233a" stroke-width="2.5"/><path d="M86 60 v-8" stroke="#16233a" stroke-width="2"/><path d="M72 60 l-3 7 h8z M96 60 l-3 7 h8z" fill="#ffd257" stroke="#16233a" stroke-width="1.5"/></g>`:''}
    ${BKEV.slice(0,k).map(([x,y],i)=>`<g class="${i>=k-newSp?'sp':''}"><circle cx="${x}" cy="${y}" r="5.4" fill="#ffd257" stroke="#16233a" stroke-width="1.5"/><path d="M${x-2.6} ${y-1.2} h5.2 M${x-2.6} ${y+1.4} h5.2" stroke="#16233a" stroke-width="1.5"/></g>`).join('')}
    </g></svg>`}

/* Fixed, gentle order with few kinds of scale: the main ax + b = c three times, then tidying, x on both sides (twice),
   crates (brackets) and one story. */
const BKPLAN=['two','two','like','both','two','brk','both','word'];
addGame('s1-algebra',{level:'Sec 1',sec:'s1',strand:'num',glyph:'⚖️',title:'Balance Post Office',topic:'Algebraic expressions and linear equations',
 song:secret=>({step:balanceStep,secret,bpm:secret?96:78}),
 /* Online room = co-op: the whole room against the Wobbler (26-coop.js) */
 coop:{name:'the Wobbler',title:'The Wobbler',hp:45,scene:'.bkscene',svg:(f,n)=>bkWobSvg(f,n),
  winLine:'Steady! Every scale in town is level again. Qubi says thank you, team!',
  lobby:'🤝 <b>Co-op mission:</b> the Wobbler is wobbling every scale in the post office. Every parcel anyone weighs right pins a balance badge on it, so work as a team to fill the bar and steady it. If Qubi has to show you a move, the Wobbler knocks your scale. A teammate’s next balanced scale steadies it and adds +5 for teamwork.',
  text:{pts:'wobble points',hits:'balance badges',hitsCap:'Team badges',
   meSlimed:'〰️ The Wobbler knocked your scale! A teammate’s next balanced scale will steady it.',
   othersSlimed:(names,many)=>`〰️ ${names} ${many?'have':'has'} a wobbly scale. Balance your next one right to steady it!`,
   greet:name=>`Team up! Every scale anyone balances pins a badge on ${name}.`,
   sceneSlimed:name=>`〰️ Wobbled by ${name}!<br>Keep going. A teammate will steady it.`,
   gotSlimed:n=>`〰️ ${n}’s scale got wobbled! Balance your next one right to steady it.`,
   clean:n=>`⚖️ ${n}’s scale is steady again. Teamwork +5!`,
   selfWash:'⚖️ You steadied your own scale. +5 badges!',washedBy:n=>`⚖️ ${n} steadied your scale! Teamwork +5.`,
   doneMine:'You weighed all your parcels!',washes:k=>`Scales steadied for teammates ${k} time${k>1?'s':''}`,still:'Your teammates are still weighing!',rematch:'Rematch and steady it for good!'}},
 how:'Customers put identical mystery parcels (x kg each) and weights on Qubi\'s balance scale. Keep it balanced by doing the same to both pans, and find x: move by move on Core, in one go on Stretch and Challenge (Qubi helps with the moves only after 3 wrong tries). A wrong x tips the scale, so you can see why. Friendly whole numbers at every level.',rounds:8,
 round(api,r){const T=TIER(),t=BKPLAN[r%BKPLAN.length];try{(QHINTS['s1-algebra']=QHINTS['s1-algebra']||[])[r]=BKH[t]}catch(e){}
  const R=BKGEN[t](T);R.who=BKWHO[(r+bkR(0,7))%BKWHO.length];R.hello=t==='word'?'Can you turn my story into a scale?':pick(BKHI);
  bkRound(api,R,{direct:T>0})},
 bonus(api){bkRush(api)}});

HOWTO['s1-algebra']={steps:['You work at Qubi\'s <b>post office</b>. Customers put identical mystery parcels on the balance scale. Every parcel weighs <b>x kg</b>.','The scale balances, so the two pans make an <b>equation</b>, like 2x + 3 = 11.','Keep it balanced: whatever you do to one pan, do to the <b>other pan too</b>. Take kilograms off, take parcels off, or share both pans into equal groups.','On <b>Core</b>, solve it move by move. On <b>Stretch</b> and <b>Challenge</b>, just type x. After 3 wrong tries, Qubi helps you balance it move by move.','Wrong answer? Your x goes into the parcels and the scale <b>tips</b>, so you can see how far out it is.','Some customers drop a muddle on the pan (tidy it: collect like terms), pack parcels in <b>crates</b> (brackets), or tell a story to turn into an equation.','Every level uses friendly whole numbers; Stretch and Challenge just use bigger ones. Score 80% in Solo for a secret job!'],
 eg:'2x + 3 = 11 → take 3 kg off both pans: 2x = 8 → share both pans into 2 groups: x = 4. (Taking 3 off the left only would tip the scale.)'};
