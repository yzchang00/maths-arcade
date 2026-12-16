/* ---------- Sec 1 · Sale Detective (reverse percentage and percentage points) ----------
   Customers bring a receipt or a sale tag and a question. The player is the store detective who works BACKWARDS
   from the price that was paid to the price on the original tag.
   A wrong answer is printed as a price tag: the tag your answer would give (Was $X, 20% off, Now $Y), next to the
   price on the receipt, so you can see it come out wrong.
   8 cases per game in a fixed, gentle order (see SDPLAN): the sale-price case three times, a GST bill, a price rise,
   two discounts, a rise then a discount, percentage points. Friendly round numbers at every level; only the
   numbers get harder. A step opens only when the step before is right. Two misses on a step show Qubi's hint and the working.
   Common traps (Lee Peng Yee, Teaching Secondary School Mathematics, Ch 1, percentage):
     taking the % off the SALE price instead of the original, thinking a rise and a discount of the same % cancel,
     adding two discounts, and mixing up percentage points with percentage change.
   Fake News Desk (19-sec1-news.js) checks headlines TRUE or FAKE; this game is about finding the original amount.
   Secret bonus (Solo, 80%+): Tag Rush, re-tag four items before the shop opens.
   Online room = co-op (26-coop.js): the whole room against the Tag Swapper. */
document.head.insertAdjacentHTML('beforeend',`<style>
.sdshop{position:relative;max-width:760px;width:100%;margin:0 auto;height:284px;border:3px solid #16233a;border-radius:18px;overflow:hidden;color:#16233a;box-sizing:border-box;
  background:linear-gradient(#e3f1ec 0 72%,#7c8ea3 72% 75%,#b6c2cf 75%)}
.sdrail{position:absolute;left:4%;right:4%;top:14px;height:4px;background:#16233a;border-radius:2px}
.sdrack{position:absolute;top:16px;left:6%;right:6%;display:flex;justify-content:space-around;pointer-events:none}
.sdrack i{display:block;width:26px;height:38px;border:2px solid #16233a;border-radius:4px 4px 6px 6px;position:relative;margin-top:6px}
.sdrack i:before{content:'';position:absolute;left:50%;top:-9px;width:8px;height:8px;margin-left:-5px;border:2px solid #16233a;border-bottom:0;border-radius:6px 6px 0 0}
.sdbanner{position:absolute;right:12px;top:66px;font:700 12px var(--display);background:#de3f46;color:#fff;border:2px solid #16233a;border-radius:8px;padding:1px 8px;transform:rotate(-3deg)}
.sdtagw{position:absolute;left:50%;top:66px;transform:translateX(-50%);z-index:2;text-align:center}
.sdstring{width:2px;height:16px;background:#16233a;margin:0 auto}
.sdtag{position:relative;min-width:132px;max-width:200px;background:#fffdf5;border:3px solid #16233a;border-radius:8px 8px 12px 12px;padding:8px 10px 6px;box-shadow:2px 3px 0 #16233a33;transform-origin:50% -16px;animation:sdsway 5s ease-in-out infinite}
@keyframes sdsway{50%{transform:rotate(1.6deg)}}
.sdtag:before{content:'';position:absolute;left:50%;top:-8px;width:10px;height:10px;margin-left:-5px;border:2.5px solid #16233a;border-radius:50%;background:#e3f1ec}
.sdtag .it{font-size:22px;line-height:1}
.sdtag .ln{display:flex;justify-content:space-between;gap:10px;font:800 13px/1.35 var(--body)}
.sdtag .ln b{font:700 15px var(--display)}
.sdtag .was b{text-decoration:line-through;text-decoration-thickness:2px;color:#6b7686}
.sdtag .now b{color:#c22f37;font-size:18px}
.sdtag .q b{text-decoration:none;color:#5f50ec;font-size:18px}
.sdtag .mid{font:700 11.5px var(--body);color:#5b6576;text-align:center}
.sdtag.yours{border-color:#de3f46;background:#fff0f0}
.sdtag.yours:after{content:'Your tag';position:absolute;left:50%;top:-30px;transform:translateX(-50%);font:800 10px var(--body);color:#fff;background:#de3f46;border-radius:99px;padding:0 7px;white-space:nowrap}
.sdtag .note{font:800 11.5px/1.3 var(--body);color:#c22f37;margin-top:3px}
.sdtag.solved{border-color:#0b968b}
.sdstamp{position:absolute;right:-14px;bottom:-12px;font:700 12px var(--display);color:#0b968b;border:2.5px solid #0b968b;border-radius:6px;padding:0 6px;background:#fffdf5;transform:rotate(-12deg);animation:sdstamp .4s cubic-bezier(.3,1.5,.5,1) both}
@keyframes sdstamp{from{transform:rotate(-12deg) scale(2);opacity:0}}
.sdoff{position:absolute;right:-18px;top:-14px;width:44px;height:44px;border-radius:50%;background:#ffd257;border:2.5px solid #16233a;font:800 11px/1.05 var(--body);display:grid;place-items:center;text-align:center;transform:rotate(10deg)}
.sdqb{position:absolute;right:3%;bottom:22px;width:clamp(56px,13vw,74px);z-index:3}
.sdqb svg{width:100%;height:auto;display:block}
.sdqb .lens{position:absolute;left:-16px;top:38%;width:30px;height:30px;border:4px solid #16233a;border-radius:50%;background:#bfe6ff88}
.sdqb .lens:after{content:'';position:absolute;right:-12px;bottom:-11px;width:5px;height:14px;background:#8a6b4f;border:2px solid #16233a;border-radius:3px;transform:rotate(-45deg)}
.sdqb em{position:absolute;left:50%;transform:translateX(-50%);bottom:-12px;font:800 10px var(--body);font-style:normal;color:#16233a;background:#ffd257;border-radius:99px;padding:0 6px;white-space:nowrap}
.sdshop .rpcust{bottom:38px}
.sdshop .rpbub{top:50px;max-width:min(34%,230px)}
@media (max-width:520px){.sdbanner{display:none}.sdqb em{left:auto;right:0;transform:none}.sdshop{height:262px}.sdtagw{top:70px;left:58%}.sdshop .rpbub{top:58px;max-width:38%;font-size:11.5px}.sdtag{min-width:116px}.sdqb{right:2%;width:50px}.sdqb .lens{display:none}}
.sdbar{display:grid;gap:3px;margin:4px 0 2px;max-width:520px}
.sdbar .segs{display:flex;height:30px;border:2px solid #16233a;border-radius:6px;overflow:hidden;background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),#16233a33 calc(10% - 1px) 10%)}
.sdbar .segs i{display:grid;place-items:center;font:800 11.5px var(--body);font-style:normal;color:#16233a;border-right:2px solid #16233a;white-space:nowrap;overflow:hidden}
.sdbar .segs i:last-child{border-right:0}
.sdbar .segs i.st{background:repeating-linear-gradient(45deg,#ffd25788 0 6px,#fffdf5 6px 12px)}
.sdbar .br{position:relative;height:22px}
.sdbar .br span{position:absolute;top:0;border-top:3px solid currentColor;font:800 11.5px var(--body);text-align:center;padding-top:1px;white-space:nowrap}
.sdmini{display:inline-block;font:800 12px var(--body);background:#fffdf5;color:#16233a;border:2px solid #16233a;border-radius:6px;padding:0 6px;margin:2px 0}
.sdshop.gooed:after{content:'';position:absolute;inset:0;z-index:5;pointer-events:none;background:repeating-linear-gradient(-35deg,#9aa0a833 0 14px,transparent 14px 34px)}
.sdrush{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.sdrush .card{border:2.5px solid var(--ink);border-radius:14px;background:var(--surface);color:var(--ink);padding:8px 10px;display:grid;gap:2px;cursor:pointer;text-align:left;font:700 14px var(--body)}
.sdrush .card.sel{box-shadow:0 0 0 4px var(--sun)}
.sdrush .card.ok{border-color:var(--good);cursor:default}
.sdrush .card .em{font-size:24px}
.sdrush .card small{font:800 12px var(--body);color:var(--muted)}
.sdrush .card .res{font:800 13px var(--body);min-height:1.3em}
.sdprices{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.sdprices button{min-width:84px;min-height:44px;border:2.5px solid #16233a;border-radius:10px;background:#fffdf5;color:#16233a;font:700 1.05rem var(--display);cursor:pointer}
.sdprices button:disabled{opacity:.35;cursor:default}
@media (prefers-reduced-motion:reduce){.sdshop *,.sdtag,.sdstamp{animation:none!important;transition:none!important}}
</style>`);

/* ---------- numbers ---------- */
const sd2=x=>Math.round(x*100)/100,sd4=x=>Math.round(x*10000)/10000;
const sdM=v=>{v=sd2(v);const neg=v<0;v=Math.abs(v);const s=Math.abs(v-Math.round(v))<1e-9?Math.round(v).toLocaleString('en-SG'):v.toLocaleString('en-SG',{minimumFractionDigits:2,maximumFractionDigits:2});return (neg?'−$':'$')+s};
const sdP=v=>sd4(v)+'%';
const sdNum=v=>String(sd4(v));
/* reads 48, $48, 48.00, 1,200 or 80% */
function sdParse(raw){const t=String(raw).replace(/[\s$,%]/g,'');if(!/^-?\d*\.?\d+$|^\d+\.$/.test(t))return NaN;return +t}
const sdNear=(x,y,tol=.006)=>Math.abs(x-y)<tol;
const sdCase=s=>s[0].toUpperCase()+s.slice(1);

/* a price bar: segments [width %, label, striped?], braces [from %, width %, label]; widths are % of the whole bar's total */
function sdBar(segs,braces=[]){const tot=Math.max(segs.reduce((a,s)=>a+s[0],0),...braces.map(b=>b[0]+b[1]));
  return `<div class="sdbar"><div class="segs" style="width:${segs.reduce((a,s)=>a+s[0],0)/tot*100}%">${segs.map(s=>`<i class="${s[2]?'st':''}" style="flex:${s[0]};${s[3]?'background:'+s[3]:''}">${s[1]}</i>`).join('')}</div>
    <div class="br">${braces.map(b=>`<span style="left:${b[0]/tot*100}%;width:${b[1]/tot*100}%">${b[2]}</span>`).join('')}</div></div>`}

/* price tag: {it, rows:[[label,value,cls]], off, note, stamp} */
function sdTagInner(t){return `${t.off?`<div class="sdoff">${t.off}</div>`:''}<div class="it">${t.it||''}</div>${t.rows.map(r=>r[0]==='~'?`<div class="mid">${r[1]}</div>`:`<div class="ln ${r[2]||''}"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}${t.note?`<div class="note">${t.note}</div>`:''}${t.stamp?`<div class="sdstamp">${t.stamp}</div>`:''}`}

const SDITEM=[['👟','sneakers'],['🎧','headphones'],['🧥','jacket'],['🎒','school bag'],['⌚','watch'],['🏸','badminton racket'],['📚','box set of books'],['🧸','giant teddy bear'],['🍳','frying pan'],['🎮','game controller']];

/* ---------- case generators (T = 0 Core, 1 Stretch, 2 Challenge) ----------
   Each case: who, hello, order (the case file), tag (the tag before it is solved), solved (the tag at the end),
   steps [{q, kind:'money'|'pct'|'mc', ans, hint, reveal, traps:[[test, message]], tagOf(v) → the wrong tag}] */
const SDL=(T,c,s,ch)=>[c,s,ch][T];
/* the tag the answer "original price = X" would give, for a chain of % changes */
function sdChainTag(it,X,chain,paid,paidWord,first){let v=X;const rows=[[first||'Was',sdM(X),'']];
  chain.forEach(([p,lab])=>{v=v*(1+p/100);rows.push(['~',lab]);rows.push([chain.length>1&&lab!==chain[chain.length-1][1]?'Then':'Now',sdM(v),'now'])});
  return {it,rows,note:sd2(v)===sd2(paid)?'':`✗ ${paidWord||'The receipt says'} ${sdM(paid)}`}}

function sdOff(T){const [em,thing]=pick(SDITEM);
  const r=pick(SDL(T,[10,20,25],[10,20,25,30,40],[15,30,35,40,45])),O=pick(SDL(T,[100,200,300,400],[100,200,300,400,500],[200,300,400,600,800]));
  const S=sd2(O*(100-r)/100),ch=[[-r,`${r}% off`]],tg=X=>sdChainTag(em,X,ch,S);
  return {who:'lim',hello:'I lost the old price tag!',
   order:`I bought ${/s$/.test(thing)?'these':'this'} ${thing} in the sale for <b>${sdM(S)}</b>. The sign said <b>${r}% off</b>. My sister wants to know the price on the original tag before the sale. Can you work it out?`,
   tag:{it:em,off:`${r}%<br>OFF`,rows:[['Was','?','was q'],['Now',sdM(S),'now']]},
   solved:{it:em,off:`${r}%<br>OFF`,rows:[['Was',sdM(O),'was'],['Now',sdM(S),'now']],stamp:'SOLVED'},
   steps:[{q:`The sale price ${sdM(S)} is <b>what percentage</b> of the original price?`,kind:'pct',ans:100-r,
     hint:`The original price is 100%. ${r}% was taken off it. What percentage is left for the customer to pay?`+sdBar([[100-r,'paid'],[r,`${r}% off`,1]],[[0,100,'original price = 100%']]),
     reveal:`100% − ${r}% = <b>${100-r}%</b>, so ${sdM(S)} is ${100-r}% of the original price.`,
     traps:[[v=>sdNear(v,r,.01),`${r}% is the discount, the part she did NOT pay. She paid the rest of the price.`],[v=>sdNear(v,100+r,.01),`It's a discount, so she paid LESS than the full 100%.`]],
     tagOf:v=>v>0&&v<100?tg(S/(v/100)):null},
    {q:`So <b>1%</b> of the original price is`,kind:'money',ans:O/100,
     hint:`${sdM(S)} is ${100-r}% of the original price. Share ${sdM(S)} equally into ${100-r} parts to find 1%.`+sdBar([[100-r,`${100-r}% = ${sdM(S)}`],[r,'',1]],[[0,100,'100% = ?']]),
     reveal:`${100-r}% = ${sdM(S)}, so 1% = ${sdM(S)} ÷ ${100-r} = <b>${sdM(O/100)}</b>`,
     traps:[[v=>sdNear(v,S/100),`That treats ${sdM(S)} as 100%. ${sdM(S)} is only ${100-r}% of the original price.`]],
     tagOf:v=>v>0?tg(v*100):null},
    {q:`What was the price on the <b>original tag</b>?`,kind:'money',ans:O,
     hint:`You found 1% in step 2. The original price is 100%, so multiply that 1% by 100.`,
     hintAll:`The ${r}% was taken off the <b>original</b> price, so ${sdM(S)} is what is left: ${100-r}% of the original. Find 1% (divide ${sdM(S)} by ${100-r}), then multiply by 100 for the whole original price. Don't add ${r}% of ${sdM(S)}: that uses the wrong price.`+sdBar([[100-r,`${100-r}% = ${sdM(S)}`],[r,`${r}% off`,1]],[[0,100,'original price = 100% = ?']]),
     reveal:`100% = ${sdM(O/100)} × 100 = <b>${sdM(O)}</b>. Check: ${r}% of ${sdM(O)} is ${sdM(O*r/100)}, and ${sdM(O)} − ${sdM(O*r/100)} = ${sdM(S)} ✓`,
     traps:[[v=>sdNear(v,S*(1+r/100)),`That adds ${r}% of the <b>sale</b> price. The ${r}% was taken off the <b>original</b> price, which is bigger, so ${r}% of it is more.`],[v=>sdNear(v,S+r),`${r}% is not ${sdM(r)}. Find the percentage of the price.`]],
     tagOf:v=>v>0?tg(v):null}]}}

function sdGst(T){const [em,thing]=pick([['📺','TV'],['💻','laptop'],['🛋️','sofa'],['🍽️','family dinner'],['🚲','bicycle']]);
  if(T<2){const O=pick(SDL(T,[100,200,300,400],[200,300,400,500],[0]));const P=sd2(O*1.09),ch=[[9,'+ 9% GST']],tg=X=>sdChainTag(em,X,ch,P,0,'Before GST');
    return {who:'tan',hello:'Help me check my receipt.',
     order:`I paid <b>${sdM(P)}</b> for a ${thing}. The receipt says the price <b>includes 9% GST</b>. What was the price <b>before GST</b>?`,
     tag:{it:em,rows:[['Before GST','?','q'],['Paid with GST',sdM(P),'now']]},
     solved:{it:em,rows:[['Before GST',sdM(O),''],['Paid with GST',sdM(P),'now']],stamp:'SOLVED'},
     steps:[{q:`The amount paid, ${sdM(P)}, is <b>what percentage</b> of the price before GST?`,kind:'pct',ans:109,
       hint:`The price before GST is 100%. GST adds 9% <b>of that price</b> on top.`+sdBar([[100,'price before GST'],[9,'9%',1]],[[0,109,'paid = ?%']]),
       reveal:`100% + 9% = <b>109%</b>`,
       traps:[[v=>sdNear(v,91,.01),`GST is added ON, so the bill is MORE than the price before GST.`],[v=>sdNear(v,9,.01),`9% is just the GST part. The bill is the price AND the GST.`],[v=>sdNear(v,100,.01),`100% is the price before GST. The bill also has the GST added.`]],
       tagOf:v=>v>0?tg(P/(v/100)):null},
      {q:`So <b>1%</b> of the price before GST is`,kind:'money',ans:O/100,
       hint:`${sdM(P)} is 109% of the price before GST. Divide it into 109 equal parts.`,
       reveal:`1% = ${sdM(P)} ÷ 109 = <b>${sdM(O/100)}</b>`,
       traps:[[v=>sdNear(v,P/100),`${sdM(P)} is 109%, not 100%. Divide by 109.`]],tagOf:v=>v>0?tg(v*100):null},
      {q:`The price <b>before GST</b> was`,kind:'money',ans:O,
       hint:`You found 1% in step 2. The price before GST is 100%, so multiply that 1% by 100.`,
       hintAll:`GST is 9% <b>of the price before GST</b>, so ${sdM(P)} is 100% + 9% = 109% of that price. Find 1% (divide ${sdM(P)} by 109), then multiply by 100. Don't take 9% off ${sdM(P)}: that 9% would be of the wrong price.`+sdBar([[100,'price before GST = ?'],[9,'9%',1]],[[0,109,`paid ${sdM(P)} = 109%`]]),
       reveal:`100% = ${sdM(O/100)} × 100 = <b>${sdM(O)}</b>. Check: 9% GST on ${sdM(O)} is ${sdM(O*.09)}, and ${sdM(O)} + ${sdM(O*.09)} = ${sdM(P)} ✓`,
       traps:[[v=>sdNear(v,P*.91),`That takes 9% of the <b>bill</b>, which already has GST in it. The 9% was worked out on the price <b>before</b> GST, which is smaller.`],[v=>sdNear(v,P-9),`9% GST is not ${sdM(9)}. It is 9% of the price.`]],
       tagOf:v=>v>0?tg(v):null}]}}
  /* Challenge: the restaurant "++" (10% service charge, then 9% GST on the food AND the service charge) */
  const O=pick([100,200,300,500]),P=sd2(O*1.1*1.09),ch=[[10,'+ 10% service'],[9,'+ 9% GST']],tg=X=>sdChainTag('🍽️',X,ch,P,0,'Menu price');
  return {who:'tan',hello:'This "++" confuses me!',
   order:`Our family dinner bill came to <b>${sdM(P)}</b>. The menu said prices are "<b>++</b>": a 10% service charge is added, then 9% GST is charged on the food <b>and</b> the service charge. What did the food cost on the menu?`,
   tag:{it:'🍽️',rows:[['Menu price','?','q'],['Bill',sdM(P),'now']]},
   solved:{it:'🍽️',rows:[['Menu price',sdM(O),''],['Bill',sdM(P),'now']],stamp:'SOLVED'},
   steps:[{q:`The bill is <b>what percentage</b> of the menu price? (Give the exact value.)`,kind:'pct',ans:119.9,
     hint:`Service charge first: the menu price becomes 110%. Then GST is 9% of <b>that</b>, so it becomes 109% of 110%. Multiply, don't add.`,
     reveal:`110% × 1.09 = <b>119.9%</b>`,
     traps:[[v=>sdNear(v,119,.01),`Adding 10% and 9% forgets that the GST is also charged on the service charge. Find 109% of 110%.`],[v=>sdNear(v,81,.01),`Both charges are added ON, so the bill is more than 100%.`]],
     tagOf:v=>v>0?tg(P/(v/100)):null},
    {q:`So <b>1%</b> of the menu price is`,kind:'money',ans:O/100,hint:`${sdM(P)} is 119.9% of the menu price. Divide by 119.9.`,
     reveal:`1% = ${sdM(P)} ÷ 119.9 = <b>${sdM(O/100)}</b>`,traps:[[v=>sdNear(v,P/119),`119% leaves out the GST on the service charge. Use 119.9.`],[v=>sdNear(v,P/100),`${sdM(P)} is 119.9%, not 100%.`]],tagOf:v=>v>0?tg(v*100):null},
    {q:`The food cost on the menu was`,kind:'money',ans:O,hint:`You found 1% in step 2. The menu price is 100%, so multiply that 1% by 100.`,
     hintAll:`Service charge first: the menu price becomes 110%. GST is 9% of <b>that</b>, so the bill is 110% × 1.09 = 119.9% of the menu price. Find 1% (divide ${sdM(P)} by 119.9), then multiply by 100.`,
     reveal:`100% = ${sdM(O/100)} × 100 = <b>${sdM(O)}</b>. Check: ${sdM(O)} → +10% = ${sdM(O*1.1)} → +9% = ${sdM(P)} ✓`,
     traps:[[v=>sdNear(v,P*.81),`That takes 19% off the <b>bill</b>. Each charge was worked out on a smaller amount, so go back to 100% instead.`]],tagOf:v=>v>0?tg(v):null}]}}

function sdRise(T){const [em,thing]=pick([['🚲','bicycle'],['💻','laptop'],['📺','TV'],['🛋️','sofa'],['📱','phone']]);
  const r=pick(SDL(T,[10,20,25,50],[15,30,40,60],[20,25,40,50])),O=pick(SDL(T,[100,200,300,400],[100,200,300,400,500],[100,200,300,400,600]));
  const S=sd2(O*(100+r)/100),cost=T===2,ch=[[r,cost?`+ ${r}% profit`:`up ${r}%`]],tg=X=>sdChainTag(em,X,ch,S,cost?'It sells for':'The new price is',cost?'Cost price':'Last year');
  const w=cost?{old:'cost price',oldC:'Cost price',newp:'selling price',head:`Arjun's shop makes a <b>${r}% profit</b>: he sells each ${thing} for ${r}% more than he paid for it. He sells it for <b>${sdM(S)}</b>. What is his <b>cost price</b> (what he paid)?`}
    :{old:'old price',oldC:'Old price',newp:'new price',head:`The price of a ${thing} went <b>up ${r}%</b> this year. It is now <b>${sdM(S)}</b>. What was the price <b>last year</b>?`};
  return {who:'arjun',hello:cost?'Help me check my prices!':'Prices keep going up!',order:w.head,
   tag:{it:em,rows:[[w.oldC,'?','q'],[cost?'Sells for':'Now',sdM(S),'now']]},
   solved:{it:em,rows:[[w.oldC,sdM(O),''],[cost?'Sells for':'Now',sdM(S),'now']],stamp:'SOLVED'},
   steps:[{q:`The ${w.newp} ${sdM(S)} is <b>what percentage</b> of the ${w.old}?`,kind:'pct',ans:100+r,
     hint:`The ${w.old} is 100%. ${r}% <b>of it</b> was added on top.`+sdBar([[100,w.old],[r,`+${r}%`,1]],[[0,100+r,`${w.newp} = ?%`]]),
     reveal:`100% + ${r}% = <b>${100+r}%</b>`,
     traps:[[v=>sdNear(v,100-r,.01),`The price went UP, so the ${w.newp} is more than 100%.`],[v=>sdNear(v,r,.01),`${r}% is only the increase. The ${w.newp} is the ${w.old} plus the increase.`]],
     tagOf:v=>v>0?tg(S/(v/100)):null},
    {q:`So <b>1%</b> of the ${w.old} is`,kind:'money',ans:O/100,hint:`${sdM(S)} is ${100+r}%. Share it into ${100+r} equal parts.`,
     reveal:`1% = ${sdM(S)} ÷ ${100+r} = <b>${sdM(O/100)}</b>`,traps:[[v=>sdNear(v,S/100),`${sdM(S)} is ${100+r}%, not 100%.`]],tagOf:v=>v>0?tg(v*100):null},
    {q:`The ${w.old} was`,kind:'money',ans:O,hint:`You found 1% in step 2. The ${w.old} is 100%, so multiply that 1% by 100.`,
     hintAll:`The ${r}% was added on to the <b>${w.old}</b>, so ${sdM(S)} is ${100+r}% of it. Find 1% (divide ${sdM(S)} by ${100+r}), then multiply by 100. Don't take ${r}% off ${sdM(S)}: that uses the wrong price.`+sdBar([[100,`${w.old} = ?`],[r,`+${r}%`,1]],[[0,100+r,`${sdM(S)} = ${100+r}%`]]),
     reveal:`100% = ${sdM(O/100)} × 100 = <b>${sdM(O)}</b>. Check: ${r}% of ${sdM(O)} is ${sdM(O*r/100)}, and ${sdM(O)} + ${sdM(O*r/100)} = ${sdM(S)} ✓`,
     traps:[[v=>sdNear(v,S*(1-r/100)),`That takes ${r}% of the <b>${w.newp}</b>. The ${r}% was worked out on the <b>${w.old}</b>, which is smaller.`]],tagOf:v=>v>0?tg(v):null}]}}

function sdCancel(T){const [em,thing]=pick([['🫖','rice cooker'],['🌀','standing fan'],['🥤','blender'],['🎤','karaoke speaker']]);
  const [a,b]=pick(SDL(T,[[20,20],[10,10],[50,50],[25,25]],[[25,20],[20,25],[30,10],[10,20]],[[40,25],[25,20],[50,20],[20,25]]));
  let O,S;for(let k=0;k<40;k++){O=pick([100,200,300,400,500]);S=O*(1+a/100)*(1-b/100);if(Math.abs(S*100-Math.round(S*100))<1e-6)break}S=sd2(S);
  const pc=sd4((100+a)*(100-b)/100),back=sdNear(pc,100,1e-6),naive=100+a-b;
  const claim=back?'so it is back to the old price':a===b?'so it is back to the old price':a>b?`so it is ${a-b}% more than the old price`:`so it is ${b-a}% less than the old price`;
  const right=back,ch=[[a,`up ${a}%`],[-b,`${b}% off`]],tg=X=>sdChainTag(em,X,ch,S,0,'Before March');
  return {who:'siti',hello:"I've worked it out... I think!",
   order:`In March the price of my ${thing} went <b>up ${a}%</b>. Now in the June sale it is <b>${b}% off</b>, and I paid <b>${sdM(S)}</b>. I say: "Up ${a}%, then ${b}% off, ${claim}!" What was the price <b>before</b> it went up?`,
   tag:{it:em,rows:[['Before March','?','q'],['~',`up ${a}%, then ${b}% off`],['Paid',sdM(S),'now']]},
   solved:{it:em,rows:[['Before March',sdM(O),''],['~',`up ${a}%, then ${b}% off`],['Paid',sdM(S),'now']],stamp:'SOLVED'},
   steps:[{q:`After both changes, the price is <b>what percentage</b> of the price before March?`,kind:'pct',ans:pc,
     hint:`Start at 100%. Going up ${a}% makes it ${100+a}%. The ${b}% off is taken from that <b>new, bigger</b> price, so find ${100-b}% of ${100+a}%.`,
     reveal:`${100+a}% × ${sdNum((100-b)/100)} = <b>${sdP(pc)}</b>`,
     traps:[[v=>!back&&sdNear(v,naive,.01),`A rise and a discount don't just cancel or subtract. The ${b}% off is taken from the bigger price, so multiply: ${100-b}% of ${100+a}%.`],[v=>sdNear(v,(100+a)*b/100,.01),`That is the amount taken off. Find what is LEFT: ${100-b}% of ${100+a}%.`]],
     tagOf:v=>v>0?tg(S/(v/100)):null},
    {q:`The price <b>before</b> March was`,kind:'money',ans:O,
     hint:`${sdM(S)} is ${sdP(pc)} of the price before March. Find 1% first, then 100%.`,
     hintAll:`Don't assume the two changes cancel out. Start at 100%: up ${a}% makes ${100+a}%, then ${b}% off leaves ${100-b}% of that. Work out that percentage, then use ${sdM(S)} = that % to find 1% and then 100%.`,
     reveal:`1% = ${sdM(S)} ÷ ${sdNum(pc)} = ${sdM(O/100)}, so 100% = <b>${sdM(O)}</b>. Check: ${sdM(O)} → up ${a}% = ${sdM(O*(1+a/100))} → ${b}% off = ${sdM(S)} ✓`,
     traps:[[v=>!back&&sdNear(v,S),`That assumes the two changes cancel out. They don't: the ${b}% off was taken from a different price.`],[v=>sdNear(v,S/(naive/100))&&!back,`That uses ${naive}%, which subtracts the percentages. Use ${sdP(pc)}.`]],
     tagOf:v=>v>0?tg(v):null},
    {q:`So, is Auntie Siti right: "${claim}"?`,kind:'mc',yn:true,opts:['Yes, she is right','No, she is wrong'],ans:right?0:1,
     hint:`Compare the price before March with the price she paid.`,
     reveal:right?`<b>Yes.</b> ${100+a}% × ${sdNum((100-b)/100)} = 100%, so this time it really is back to the old price. That only works because ${b}% off of ${100+a}% happens to take off exactly ${a}%.`
       :`<b>No.</b> The price before March was ${sdM(O)} and she paid ${sdM(S)}: she paid ${sdP(pc)} of the old price, so it is ${pc<100?sdP(sd4(100-pc))+' less':sdP(sd4(pc-100))+' more'} than before, not what she said.`,
     good:right?`Yes! This time the changes really do bring it back to ${sdM(O)}.`:`Right, she is wrong. A rise and a discount are taken from different prices, so they don't cancel.`}]}}

function sdChain(T){const [em,thing]=pick(SDITEM);
  const [a,b]=pick(SDL(T,[[20,10],[50,10],[20,20],[10,10]],[[30,10],[40,20],[25,20],[50,20]],[[40,25],[50,20],[30,30],[20,25]]));
  let O,S;for(let k=0;k<40;k++){O=pick([100,200,300,400,500]);S=O*(1-a/100)*(1-b/100);if(Math.abs(S*100-Math.round(S*100))<1e-6)break}S=sd2(S);
  const pc=sd4((100-a)*(100-b)/100),ch=[[-a,`${a}% off`],[-b,`extra ${b}% off`]],tg=X=>sdChainTag(em,X,ch,S);
  return {who:'weiling',hello:'Great Singapore Sale!',
   order:`The ${thing} had <b>${a}% off</b>, then an <b>extra ${b}% off</b> at the till. I paid <b>${sdM(S)}</b>. My friend says that's ${a+b}% off. What was the price on the tag <b>before the sale</b>?`,
   tag:{it:em,off:`${a}%<br>+${b}%`,rows:[['Was','?','was q'],['Paid',sdM(S),'now']]},
   solved:{it:em,off:`${a}%<br>+${b}%`,rows:[['Was',sdM(O),'was'],['Paid',sdM(S),'now']],stamp:'SOLVED'},
   steps:[{q:`Wei Ling paid <b>what percentage</b> of the price before the sale?`,kind:'pct',ans:pc,
     hint:`After ${a}% off, the sale price is ${100-a}% of the tag. The extra ${b}% comes off the <b>sale price</b>, so she pays ${100-b}% of ${100-a}%.`,
     reveal:`${100-a}% × ${sdNum((100-b)/100)} = <b>${sdP(pc)}</b> (that is only ${sdP(sd4(100-pc))} off, not ${a+b}%)`,
     traps:[[v=>sdNear(v,100-a-b,.01),`That adds the two discounts. The extra ${b}% comes off the SALE price, not the original, so it takes off less.`],[v=>sdNear(v,100-a,.01),`Don't forget the extra ${b}% off at the till.`]],
     tagOf:v=>v>0&&v<100?tg(S/(v/100)):null},
    {q:`The price on the tag <b>before the sale</b> was`,kind:'money',ans:O,
     hint:`${sdM(S)} is ${sdP(pc)} of the tag price. Find 1%, then 100%.`,
     hintAll:`It is NOT ${a+b}% off. After ${a}% off she pays ${100-a}% of the tag. The extra ${b}% comes off that sale price, so she pays ${100-b}% of ${100-a}%. Work out that percentage, then use ${sdM(S)} = that % to find 1% and then 100%.`,
     reveal:`1% = ${sdM(S)} ÷ ${sdNum(pc)} = ${sdM(O/100)}, so 100% = <b>${sdM(O)}</b>. Check: ${sdM(O)} → ${a}% off = ${sdM(O*(1-a/100))} → extra ${b}% off = ${sdM(S)} ✓`,
     traps:[[v=>sdNear(v,S/((100-a-b)/100)),`That uses ${100-a-b}%, which adds the discounts. Use ${sdP(pc)}.`],[v=>sdNear(v,S*(1+(a+b)/100)),`That adds ${a+b}% of what she paid. Work backwards through BOTH discounts instead.`]],
     tagOf:v=>v>0?tg(v):null}]}}

function sdWhich(T){const [em,thing]=pick([['⚽','football'],['🏀','basketball'],['🛹','skateboard'],['🚲','bicycle'],['🏓','table tennis set']]);
  const r=pick(SDL(T,[20,25,10],[10,25,40,20],[12.5,37.5,20,40]));
  const O=pick(SDL(T,[40,60,80,100,120],[30,50,60,90,150],[40,80,120,160,200])),S=sd2(O*(1-r/100)),save=sd2(O-S),naive=sd4(save/S*100);
  const right=Math.random()<.4,claim=right?r:Math.round(naive),tg=v=>({it:em,rows:[['Was',sdM(O),'was'],['~',`${sdP(v)} off`],['Now',sdM(O*(1-v/100)),'now']],note:sdNear(O*(1-v/100),S)?'':`✗ The real sale price is ${sdM(S)}`});
  return {who:'raj',hello:'Is this sign honest?',
   order:`This ${thing} was <b>${sdM(O)}</b> and is now <b>${sdM(S)}</b>. The sign says "<b>SAVE ${claim}%!</b>" Is that right? I need the real percentage discount for my team's budget.`,
   tag:{it:em,off:`SAVE<br>${claim}%`,rows:[['Was',sdM(O),'was'],['Now',sdM(S),'now']]},
   solved:{it:em,off:`SAVE<br>${sdP(r).replace('%','')}%`,rows:[['Was',sdM(O),'was'],['Now',sdM(S),'now']],stamp:right?'HONEST':'FIXED'},
   steps:[{q:`How much money do you save?`,kind:'money',ans:save,hint:`The saving is the difference between the two prices.`,
     reveal:`${sdM(O)} − ${sdM(S)} = <b>${sdM(save)}</b>`,traps:[[v=>sdNear(v,O+S),`Find the difference: take the smaller price from the bigger one.`]],tagOf:null},
    {q:`The saving is <b>what percentage</b> of the original price?`,kind:'pct',ans:r,
     hint:`Percentage discount = saving ÷ <b>original</b> price × 100%. The original price is the "before" price.`,
     reveal:`${sdM(save)} ÷ ${sdM(O)} × 100% = <b>${sdP(r)}</b>`,
     traps:[[v=>sdNear(v,naive,.06),`That compares the saving with the <b>sale</b> price. A discount is always a percentage of the <b>original</b> price.`],[v=>sdNear(v,100-r,.01),`That is the percentage you still pay. The question asks for the saving.`]],
     tagOf:v=>v>0&&v<100?tg(v):null},
    {q:`So, is the sign "SAVE ${claim}%" honest?`,kind:'mc',yn:true,opts:['Yes, it is honest','No, it is wrong'],ans:right?0:1,
     hint:`Compare the sign with the percentage you worked out in step 2.`,
     reveal:right?`<b>Yes.</b> ${sdM(save)} is ${sdP(r)} of ${sdM(O)}, just as the sign says.`:`<b>No.</b> ${claim}% compares the saving with the sale price. The real discount is <b>${sdP(r)}</b> of the original price.`,
     good:right?`Yes! The sign is honest: the real discount is ${sdP(r)}.`:`Right, it's wrong. The real discount is ${sdP(r)}: always compare with the original price.`}]}}

function sdPoints(T){const [a,b,ctxs]=pick(SDL(T,[[20,30,'disc'],[10,20,'disc'],[20,25,'disc'],[10,15,'disc']],[[10,15,'disc'],[40,50,'card'],[25,30,'disc'],[4,6,'draw']],[[20,15,'disc'],[40,30,'card'],[30,45,'disc'],[5,10,'draw']]));
  const up=b>a,d=Math.abs(b-a),pc=sd4(d/a*100);
  const C={disc:{em:'🏷️',what:'the members\' discount',was:`${a}% off for members`,now:`${b}% off for members`,sign:`Members' discount ${up?'UP':'DOWN'} ${d}%!`,unit:'% off'},
    draw:{em:'🎟️',what:'the chance of winning the lucky draw',was:`a ${a}% chance of winning`,now:`a ${b}% chance of winning`,sign:`Lucky draw: chance of winning ${up?'UP':'DOWN'} ${d}%!`,unit:'% chance'},
    card:{em:'💳',what:'the share of shoppers who pay by card',was:`${a}% of shoppers paid by card`,now:`${b}% of shoppers pay by card`,sign:`Card payments ${up?'UP':'DOWN'} ${d}%!`,unit:'% of shoppers'}}[ctxs];
  const good=`${up?'UP':'DOWN'} ${d} percentage points`,mo=shuffle([`${up?'UP':'DOWN'} ${d}%`,good,`${up?'UP':'DOWN'} ${b}%`]);
  const tg=v=>{const n=sd4(a*(1+(up?1:-1)*v/100));return {it:C.em,rows:[['Last month',sdP(a),''],['~',`${up?'up':'down'} ${sdP(v)}`],['Now',sdP(n),'now']],note:sdNear(n,b,.001)?'':`✗ It is really ${sdP(b)} now`}};
  return {who:'kaur',hello:'Our new sign needs checking.',
   order:`Last month it was <b>${C.was}</b>. Now it is <b>${C.now}</b>. Our new sign says "<b>${C.sign}</b>" I'm not sure that is the right way to say it.`,
   tag:{it:C.em,rows:[['Last month',sdP(a),''],['Now',sdP(b),'now'],['~',`"${C.sign}"`]]},
   solved:{it:C.em,rows:[['Last month',sdP(a),''],['Now',sdP(b),'now'],['~',`${up?'up':'down'} ${d} percentage points = ${up?'up':'down'} ${sdP(pc)}`]],stamp:'SOLVED'},
   steps:[{q:`By how many <b>percentage points</b> did ${C.what} go ${up?'up':'down'}?`,kind:'pct',unit:'points',ans:d,
     hint:`Percentage points compare two percentages by <b>subtracting</b> them. They tell you how far the rate moved.`,
     reveal:`${Math.max(a,b)}% − ${Math.min(a,b)}% = <b>${d} percentage points</b>`,
     traps:[[v=>sdNear(v,pc,.06)&&!sdNear(pc,d,.001),`That is the percentage change (compared with the old rate). Percentage points just subtract the two rates.`],[v=>sdNear(v,b,.01),`That is the new rate. How far did it move from ${a}%?`]],tagOf:null},
    {q:`By what <b>percentage</b> did ${C.what} go ${up?'up':'down'}? (the percentage change)`,kind:'pct',ans:pc,
     hint:`Percentage change = change ÷ <b>old</b> value × 100%. Here the change is in percentage points and the old value is ${a}%.`,
     hintAll:`First find how far the rate moved: ${Math.max(a,b)}% − ${Math.min(a,b)}% (that is in percentage points). Then compare that change with the OLD rate: change ÷ ${a} × 100%.`,
     reveal:`${d} ÷ ${a} × 100% = <b>${sdP(pc)}</b> ${up?'increase':'decrease'}`,
     traps:[[v=>sdNear(v,d,.01)&&!sdNear(pc,d,.001),`${d} is the change in percentage points. For the percentage change, compare that change with the OLD rate of ${a}%.`],[v=>sdNear(v,d/b*100,.06),`Compare with the OLD rate (${a}%), not the new one.`]],
     tagOf:v=>v>0?tg(v):null},
    {q:`Which sign is honest?`,kind:'mc',opts:mo,ans:mo.indexOf(good),
     hint:`"${d}%" would mean ${d}% <b>of ${a}%</b>. What do you call it when you subtract one percentage from another?`,
     reveal:`<b>${up?'UP':'DOWN'} ${d} percentage points</b> (or "${up?'up':'down'} ${sdP(pc)}"). "${up?'Up':'Down'} ${d}%" would mean ${a}% ${up?'grew':'shrank'} by ${d}% of itself, to ${sdP(sd4(a*(1+(up?1:-1)*d/100)))}.`,
     good:`Yes! The rate moved ${d} percentage points, which is a ${sdP(pc)} change.`}]}}

const SDGEN={off:sdOff,gst:sdGst,rise:sdRise,cancel:sdCancel,chain:sdChain,which:sdWhich,points:sdPoints};
/* Ask Qubi hints (nudge, method, worked example), never the answer to the customer's own case */
const SDH={
 off:['The % off was taken from the ORIGINAL price. So the sale price is less than 100% of it.','Sale price = (100 − discount)% of the original. Find 1%, then multiply by 100.','Example: $36 after 10% off → $36 is 90%, 1% = $0.40, original = $40. (Adding 10% of $36 gives $39.60, which is wrong.)'],
 gst:['GST is 9% of the price BEFORE GST, so the bill is 109% of it.','Bill ÷ 109 = 1%. Then × 100 for the price before GST.','Example: a $54.50 bill with GST → 1% = $54.50 ÷ 109 = $0.50, so before GST it was $50.'],
 rise:['The increase was a % of the OLD price, which is smaller than the new price.','New price = (100 + increase)% of the old price. Find 1%, then 100%.','Example: up 20% to $6 → $6 is 120%, 1% = $0.05, old price = $5. (Taking 20% off $6 gives $4.80, which is wrong.)'],
 cancel:['Up then down by the same % does NOT bring you back. Each % is of a different price.','Multiply the changes: up 20% then 20% off is 120% × 0.8 = 96%. Then work backwards from 96%.','Example: up 10% then 10% off → 110% × 0.9 = 99%. Paid $99 → 1% = $1 → old price $100.'],
 chain:['The extra discount comes off the SALE price, so it takes off less than you think.','Multiply what is LEFT each time: 80% × 0.9 = 72%. Then work backwards from 72%.','Example: 50% off then extra 10% off → 50% × 0.9 = 45%. Paid $45 → original $100 (that is 55% off, not 60%).'],
 which:['A % discount always compares the saving with the ORIGINAL price.','Saving ÷ original price × 100%.','Example: $50 down to $40 saves $10. $10 ÷ $50 = 20% off. ($10 ÷ $40 = 25% is the trap.)'],
 points:['Percentage POINTS subtract two percentages. Percentage CHANGE compares the change with the old one.','Points = new % − old %. Percentage change = points ÷ old % × 100%.','Example: GST 8% → 9% is up 1 percentage point, but the GST you pay goes up 1 ÷ 8 = 12.5%.']};

/* ---------- the case ---------- */
/* o.direct (Stretch, Challenge): only the final question is asked, because these pupils know the method.
   After 3 wrong tries it is broken into the steps (o.broke), as on Core. */
function sdRound(api,R,o={}){
  const direct=!!o.direct&&!o.broke,main=R.steps.reduce((m,s,i)=>s.kind!=='mc'?i:m,0),ST=direct?R.steps.slice(main):R.steps,MISS=direct?3:2;
  const P=RPPEOPLE[R.who],rack=Array.from({length:9},(_,i)=>`<i style="background:${['#ef5240','#5f50ec','#ffd257','#0b968b','#e0559a','#45d08a','#ff8a3d','#226ad6','#8a6b4f'][(i*4+R.steps.length)%9]}"></i>`).join('');
  api.q(`<div class="sdshop"><div class="sdrail"></div><div class="sdrack">${rack}</div><div class="sdbanner">SALE</div>
    <div class="rpbub" id="sdBub">${R.hello}</div><div class="rpcust in" id="sdCust">${rpPerson(P)}<em>${P.n}</em></div>
    <div class="sdtagw"><div class="sdstring"></div><div class="sdtag" id="sdTag">${sdTagInner(R.tag)}</div></div>
    <div class="sdqb">${QB()}<span class="lens"></span><em>Detective Qubi</em></div><div class="rpfx" id="sdFx"></div></div>
    <div class="rpticket"><small>Case file · ${P.n}</small><p>${R.order}</p></div>`);
  if(ctx)ctx.sdCur={...R,steps:ST,direct};if(window.coopDeco)coopDeco();
  const S={i:0,miss:0,reveals:0,cleanSteps:0,busy:false};
  const say=t=>{const b=$('sdBub');if(!b)return;b.innerHTML=t;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};
  const cust=c=>{const e=$('sdCust');if(!e)return;e.classList.remove('in','happy','sad');void e.offsetWidth;if(c)e.classList.add(c)};
  const setTag=(t,cls)=>{const e=$('sdTag');if(!e)return;e.className='sdtag'+(cls?' '+cls:'');e.innerHTML=sdTagInner(t)};
  const inp=(s,k)=>`<span class="askunit" style="font:800 1.2rem var(--body)">${s.kind==='money'?'$':''}</span><input id="sdIn${k}" inputmode="decimal" autocomplete="off" aria-label="answer"><span class="unit">${s.kind==='pct'?(s.unit==='points'?'percentage points':'%'):''}</span>`;
  api.body.innerHTML=ST.map((s,k)=>`<div class="rpstep${k?' locked':''}" id="sdSt${k}"><h3><span>${direct?(k?'Then':'Solve the case'):'Step '+(k+1)}</span>${k?`<em class="lk" style="font-style:normal">Opens when step ${k} is right</em>`:''}</h3>
    <p class="q">${s.q}</p>
    ${s.kind==='mc'?`<div class="rpmc" id="sdMc${k}">${s.opts.map((o,j)=>`<button data-j="${j}" style="font-size:1.02rem;padding:12px 8px">${o}</button>`).join('')}</div><div class="row"><button class="btn" id="sdHb${k}">Hint</button></div>`
     :`<div class="rpans" id="sdAn${k}">${inp(s,k)}<button class="btn primary" id="sdCk${k}">Check</button><button class="btn" id="sdHb${k}">Hint</button></div>`}
    <p class="rpfb" id="sdFb${k}" aria-live="polite"></p><div class="rphint" id="sdHi${k}" hidden></div><div class="rprev" id="sdRv${k}" hidden></div></div>`).join('');
  const lock=(k,on)=>{const st=$('sdSt'+k);st.classList.toggle('locked',on);st.querySelectorAll('input,button').forEach(e=>e.disabled=on);if(!on){const l=st.querySelector('.lk');if(l)l.remove()}};
  const freeze=k=>$('sdSt'+k).querySelectorAll('input,.rpans button,.rpmc button').forEach(e=>e.disabled=true);
  const showHint=k=>{const h=$('sdHi'+k),st=ST[k];h.hidden=false;h.innerHTML=`<b>Qubi's hint</b><div>${direct&&k===0&&st.hintAll?st.hintAll:st.hint}</div>`};
  const wrongTag=t=>{S.busy=true;setTag(t,'yours');api.later(()=>say(pick(['That tag doesn\'t match my receipt!','Hmm, that\'s not what I paid.','Look at the tag: it doesn\'t add up.'])),500);
    api.later(()=>{setTag(R.tag);S.busy=false},3200)};
  const next=k=>{if(k<ST.length-1){S.i=k+1;S.miss=0;api.later(()=>{lock(k+1,false);const f=$('sdSt'+(k+1)).querySelector('input');if(f)f.focus({preventScroll:true});$('sdSt'+(k+1)).scrollIntoView({behavior:calm?'auto':'smooth',block:'nearest'})},450);say(pick(['Good, keep going!','Yes, that\'s it.','Nice. Now the next clue.']));return}
    finish()};
  const finish=()=>{const clean=S.reveals===0&&!o.broke;S.busy=true;setTag(R.solved,'solved');
    api.later(()=>{cust('happy');say(clean?'Case solved! Thank you, detective!':'That makes sense now. Thanks for showing me!');
      const f=$('sdFx');if(f){const s=document.createElement('span');s.textContent=clean?'★ Case solved':'Solved';s.style.left='38%';f.appendChild(s)}},700);
    const work=R.steps.map((s,k)=>`Step ${k+1}: ${s.reveal}`);
    api.later(()=>api.done(clean,clean?`${P.n}'s case is solved, with no clues from Qubi!`:o.broke&&!S.reveals?`${P.n}'s case is solved, step by step. Read the working below, then try the next one in one go.`:`${P.n}'s case is solved. Qubi had to show ${S.reveals===1?'one step':'some steps'}, so read the working below.`,work,clean?10:(S.cleanSteps?3:0),{noRetry:1}),1500)};
  const check=(k,mcVal,btn)=>{if(api.answered||S.busy||k!==S.i)return;const s=ST[k],fb=$('sdFb'+k);let v,ok;
    if(s.kind==='mc')v=mcVal;else{v=sdParse($('sdIn'+k).value);if(isNaN(v)){fb.className='rpfb bad';fb.textContent='Type a number first.';return}}
    if(s.kind==='mc')ok=v===s.ans;else if(s.kind==='money')ok=sdNear(v,s.ans,.0051);else ok=sdNear(v,s.ans,.001);
    if(ok){fb.className='rpfb good';fb.textContent=s.good||pick(['Spot on!','Exactly right.','Good detective work.','Yes!']);sfx.pop();
      $('sdSt'+k).classList.add('done');if($('sdAn'+k))$('sdAn'+k).classList.add('ok');if(btn)btn.classList.add('right');
      freeze(k);if(S.miss<2)S.cleanSteps++;next(k);return}
    S.miss++;sfx.no();const an=$('sdAn'+k);if(an){an.classList.remove('no');void an.offsetWidth;an.classList.add('no')}
    if(btn){btn.classList.add('wrong');btn.disabled=true}
    const trap=(s.traps||[]).find(t=>t[0](v));cust('sad');api.later(()=>cust(''),1600);
    const t=s.tagOf&&s.kind!=='mc'?s.tagOf(v):null;if(t)wrongTag(t);else say(pick(['Hmm, are you sure?','That doesn\'t look right to me.','Can you check that again?']));
    if(direct&&k===0&&S.miss>=MISS){fb.className='rpfb bad';fb.textContent=(trap?trap[1].replace(/<[^>]+>/g,'')+' ':'')+'Let\'s break this case into steps.';freeze(k);S.busy=true;
      api.later(()=>{say('Let\'s go through it step by step.');sdRound(api,R,{broke:true})},2600);return}
    if(!direct&&S.miss>=MISS){if(window.coopSlime)coopSlime();fb.className='rpfb bad';fb.textContent=trap?trap[1].replace(/<[^>]+>/g,''):'Not quite.';showHint(k);S.reveals++;freeze(k);
      if(btn)$('sdMc'+k).querySelectorAll('button')[s.ans].classList.add('right');
      const r=$('sdRv'+k);r.hidden=false;r.innerHTML=`<b>Here's how</b><div>${s.reveal}</div><div class="row"><button class="btn primary" id="sdGo${k}">${k<ST.length-1?'Got it, open step '+(k+2):'Got it, close the case'}</button></div>`;
      $('sdGo'+k).onclick=()=>{$('sdGo'+k).disabled=true;sfx.tap();next(k)}}
    else{fb.className='rpfb bad';fb.innerHTML=(trap?trap[1]+' ':'Not quite. ')+(direct&&k===0&&S.miss===MISS-1?'One more try, then Qubi will break it into steps.':'Try once more, or tap Hint.')}};
  ST.forEach((s,k)=>{$('sdHb'+k).onclick=()=>{sfx.tap();showHint(k);if(ctx)ctx.hint=1};
    if(s.kind==='mc')$('sdMc'+k).querySelectorAll('button').forEach(b=>b.onclick=()=>check(k,+b.dataset.j,b));
    else{$('sdCk'+k).onclick=()=>check(k);$('sdIn'+k).onkeydown=e=>{if(e.key==='Enter')check(k)}}
    if(k)lock(k,true)})}

/* the theme: a relaxed "shopping mall" bossa at 84 bpm (calm audio: sine and triangle only, 4 pitched layers, light rim and one shaker per beat).
   The secret Tag Rush plays at 100 bpm with a soft sparkle. */
const SDCH=[[0,4,7,11],[9,12,16,19],[2,5,9,12],[7,11,14,17]],SDBASS=[0,9,2,7],
  SDMEL=[[0,12],[6,11],[8,9],[12,7],[22,9],[24,11],[28,12],[32,14],[38,12],[40,11],[44,9],[50,7],[52,5],[56,4],[60,2]];
function saleStep(S,n,t){const st=60/S.bpm/4,s=n%16,bar=Math.floor(n/16)%4,ch=SDCH[bar],R=62;
  if(s===0||s===10)mtone(t,88,.2,'sine',.1);                                       /* soft kick */
  if(s===3||s===6||s===12)mnoise(t,.04,.02,2600);                                  /* bossa rim */
  if(s%4===2)mnoise(t,.025,.008,7000);                                             /* shaker, once a beat */
  if(s===0||s===8)mtone(t,midiF(R-24+SDBASS[bar]),st*3,'triangle',.09);           /* bass */
  if(s===6||s===14)mtone(t,midiF(R-24+SDBASS[bar]+7),st*2,'triangle',.07);
  if(s===0)ch.forEach((k,i)=>mtone(t+i*.015,midiF(R-12+k+12),st*7,'sine',.02));  /* soft chord */
  if(s===8)ch.slice(1).forEach(k=>mtone(t,midiF(R+k),st*4,'sine',.016));
  const pos=n%64;SDMEL.forEach(([p,d])=>{if(p===pos)mtone(t,midiF(R+12+d),st*(p%8===0?3.6:1.8),'triangle',.06)});
  if(S.secret&&s%8===5)mtone(t,midiF(R+12+ch[(n>>3)%4]),st*1.2,'sine',.01)}  /* sparkle, at most A6 (1.76 kHz) */

/* Tag Rush (secret level): the price gun jammed overnight. Re-tag four sale items before the doors open. */
function sdRush(api){const T=TIER(),items=shuffle(SDITEM).slice(0,4),DUR=80;
  const rs=SDL(T,[10,20,25,50],[10,20,30,40],[15,25,35,45]),Os=shuffle(SDL(T,[100,200,300,400,500,600],[100,200,300,400,500,600],[200,300,400,500,600,800])).slice(0,4);
  const L=items.map((it,i)=>{const r=shuffle(rs)[i%rs.length],O=Os[i],S=sd2(O*(100-r)/100);return {em:it[0],n:it[1],r,O,S,naive:sd2(S*(1+r/100))}});
  const prices=shuffle([...L.map(x=>x.O),...[...new Set(shuffle(L.map(x=>x.naive)))].filter(v=>!L.some(x=>sdNear(x.O,v))).slice(0,2)]);
  api.q(`<div class="cpban" style="background:radial-gradient(circle at 50% 0,#de3f46,#123 75%)">🏷️ TAG RUSH 🏷️<small>Secret level</small></div>
    <div class="rpticket"><small>Secret case · Store manager</small><p>The price gun jammed overnight and the <b>original</b> prices fell off four sale items! Tap an item, then tap its original price. The doors open soon.</p></div>`);
  api.body.innerHTML=`<div class="rptimer"><i id="sdT" style="width:100%"></i></div>
    <div class="sdrush">${L.map((x,i)=>`<button class="card" data-i="${i}"><span class="em">${x.em}</span>${sdCase(x.n)}<small>Now ${sdM(x.S)} · ${x.r}% off</small><span class="res" id="sdR${i}">Was $ ?</span></button>`).join('')}</div>
    <p style="margin:0;text-align:center;font:800 1rem var(--body)">Original prices:</p><div class="sdprices">${prices.map(p=>`<button data-p="${p}">${sdM(p)}</button>`).join('')}</div><p class="rpfb" id="sdBf" aria-live="polite">Tap an item first.</p>`;
  let sel=-1,got=0;const t0=Date.now();
  const end=win=>{api.body.querySelectorAll('button').forEach(e=>e.disabled=true);const left=Math.max(0,DUR-Math.round((Date.now()-t0)/1000));
    api.done(win,win?`Every item re-tagged with ${left} seconds to spare. The shop opens on time!`:`The doors opened! ${got} of 4 items were re-tagged.`,L.map(x=>`${x.em} ${sdM(x.S)} is ${100-x.r}%, so 1% = ${sdM(x.O/100)} and the original price = ${sdM(x.O)}`),undefined,{noRetry:1})};
  api.body.querySelectorAll('.card').forEach(c=>c.onclick=()=>{if(api.answered||c.classList.contains('ok'))return;sfx.tap();api.body.querySelectorAll('.card').forEach(e=>e.classList.remove('sel'));c.classList.add('sel');sel=+c.dataset.i;$('sdBf').className='rpfb';$('sdBf').textContent='Now tap its original price.'});
  api.body.querySelectorAll('.sdprices button').forEach(b=>b.onclick=()=>{if(api.answered)return;const f=$('sdBf');if(sel<0){f.className='rpfb bad';f.textContent='Tap an item first.';return}
    const x=L[sel],p=+b.dataset.p,card=api.body.querySelector(`.card[data-i="${sel}"]`);
    if(sdNear(p,x.O)){sfx.pop();card.classList.remove('sel');card.classList.add('ok');$('sdR'+sel).innerHTML=`Was <s>${sdM(x.O)}</s> ✓`;b.disabled=true;sel=-1;got++;f.className='rpfb good';f.textContent='Tagged!';if(got===4)end(true);return}
    sfx.no();f.className='rpfb bad';f.textContent=`Your tag: ${sdM(p)} − ${x.r}% = ${sdM(p*(100-x.r)/100)}, but the sale price is ${sdM(x.S)}.`});
  const tick=()=>{if(api.answered)return;const left=DUR-(Date.now()-t0)/1000;$('sdT').style.width=Math.max(0,left/DUR*100)+'%';if(left<=0)return end(false);api.later(tick,250)};tick()}

/* the Tag Swapper (co-op monster): a sneaky masked shopper with an armful of muddled tags. Each lot of evidence pins a
   gold "evidence" sticker on it; nearly caught, it looks worried; caught, it is dizzy. */
const SDEV=[[30,50],[64,46],[46,66],[24,70],[70,64],[40,36],[58,78],[36,82],[76,52],[52,48]];
function sdSwapSvg(frac,newSp){const k=Math.round((1-frac)*SDEV.length),low=frac<.34,mid=frac<.67;
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="32" ry="4" fill="#16233a22"/><g class="bod">
    <path d="M20 90 C14 66 18 34 50 28 C82 34 86 66 80 90Z" fill="#7a6f99" stroke="#16233a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M26 30 L22 14 L38 26 M74 30 L78 14 L62 26" fill="#7a6f99" stroke="#16233a" stroke-width="3" stroke-linejoin="round"/>
    <path d="M24 46 Q50 34 76 46 L74 56 Q50 48 26 56Z" fill="#16233a"/>
    ${low?'<path d="M33 47 l8 6 M41 47 l-8 6 M59 47 l8 6 M67 47 l-8 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
      :`<circle cx="38" cy="50" r="5.5" fill="#fff"/><circle cx="62" cy="50" r="5.5" fill="#fff"/><circle cx="${mid?38:40}" cy="51" r="2.6" fill="#16233a"/><circle cx="${mid?62:64}" cy="51" r="2.6" fill="#16233a"/>`}
    <path d="${low?'M42 68 q8 -6 16 0':mid?'M42 66 h16':'M40 64 q10 8 20 0'}" fill="none" stroke="#16233a" stroke-width="3" stroke-linecap="round"/>
    ${frac>0.2?`<g transform="rotate(-14 86 64)"><rect x="76" y="56" width="20" height="13" rx="2" fill="#fffdf5" stroke="#16233a" stroke-width="2"/><text x="86" y="66" font-size="8" font-weight="800" text-anchor="middle" fill="#c22f37">$?</text></g>`:''}
    ${SDEV.slice(0,k).map(([x,y],i)=>`<g class="${i>=k-newSp?'sp':''}"><circle cx="${x}" cy="${y}" r="5.4" fill="#ffd257" stroke="#16233a" stroke-width="1.5"/><path d="M${x-2.4} ${y} l1.8 2 l3.2 -3.6" fill="none" stroke="#16233a" stroke-width="1.6" stroke-linecap="round"/></g>`).join('')}
    </g></svg>`}

/* Fixed, gentle order with few kinds of case: the main sale-price case three times, the same 3-step method with GST and a price rise,
   then two-step changes and percentage points. (The 'which' case is kept in the code but not played.) */
const SDPLAN=['off','off','gst','rise','off','chain','cancel','points'];
addGame('s1-sale',{level:'Sec 1',sec:'s1',strand:'num',glyph:'🕵️',title:'Sale Detective',topic:'Reverse percentage and percentage points',
 song:secret=>({step:saleStep,secret,bpm:secret?100:84}),
 /* Online room = co-op: the whole room against the Tag Swapper (26-coop.js) */
 coop:{name:'the Tag Swapper',title:'The Tag Swapper',hp:45,scene:'.sdshop',svg:(f,n)=>sdSwapSvg(f,n),
  winLine:'Caught! Every price tag is back where it belongs. Qubi says thank you, detectives!',
  lobby:'🤝 <b>Co-op mission:</b> the Tag Swapper is sneaking round the store swapping the price tags. Every case anyone solves right adds evidence, so work as a team to fill the evidence bar and catch it. If Qubi has to show you a step, the Swapper sticks a fake tag on you. A teammate’s next solved case peels it off and adds +5 for teamwork.',
  text:{pts:'evidence points',hits:'evidence',hitsCap:'Team evidence',
   meSlimed:'🏷️ The Swapper stuck a fake tag on you! A teammate’s next solved case will peel it off.',
   othersSlimed:(names,many)=>`🏷️ ${names} ${many?'have':'has'} a fake tag. Solve your next case right to peel it off!`,
   greet:name=>`Team up! Every case anyone solves adds evidence against ${name}.`,
   sceneSlimed:name=>`🏷️ Fake tag from ${name}!<br>Keep going. A teammate will peel it off.`,
   gotSlimed:n=>`🏷️ ${n} got a fake tag! Solve your next case right to peel it off.`,
   clean:n=>`✂️ ${n}’s fake tag is off. Teamwork +5!`,
   selfWash:'✂️ You peeled the fake tag off yourself. +5 evidence!',washedBy:n=>`✂️ ${n} peeled your fake tag off! Teamwork +5.`,
   doneMine:'You closed all your cases!',washes:k=>`Fake tags peeled off teammates ${k} time${k>1?'s':''}`,still:'Your teammates are still gathering evidence!',rematch:'Rematch and catch it for good!'}},
 how:'Customers bring a receipt or a sale tag. Be the store detective and work backwards to the original price: step by step on Core, in one go on Stretch and Challenge (with the steps shown only after 3 wrong tries). A wrong answer is printed as a price tag, so you can see it doesn\'t match the receipt. Every level uses friendly round numbers. Stretch and Challenge use bigger prices and a few more percentages.',rounds:8,
 round(api,r){const T=TIER();if(r===0||!ctx.sdPlan){ctx.sdPlan=[...SDPLAN]}
  const t=ctx.sdPlan[r];try{(QHINTS['s1-sale']=QHINTS['s1-sale']||[])[r]=SDH[t]}catch(e){}
  sdRound(api,SDGEN[t](T),{direct:T>0})},
 bonus(api){sdRush(api)}});

HOWTO['s1-sale']={steps:['You are the store detective at Qubi\'s department store. Each customer brings a <b>case</b>: a receipt or a sale tag, and a question.','Most cases work <b>backwards</b>: from the price that was paid to the price on the original tag.','On <b>Core</b>, work through the steps: the next step opens only when the step before is right. On <b>Stretch</b> and <b>Challenge</b>, just give the final answer. After 3 wrong tries, Qubi breaks the case into steps.','Wrong answer? It is printed as a <b>price tag</b>, so you can see that it doesn\'t match the receipt.','Stuck? Tap <b>Hint</b>. After two misses on a step, Qubi shows the hint and the working.','Watch for traps: the % off is taken from the <b>original</b> price, a rise and a discount don\'t cancel, and percentage <b>points</b> are not the same as percentage change.','Every level uses friendly round numbers. Stretch and Challenge use bigger prices and a few more percentages. Score 80% in Solo for a secret case!'],
 eg:'Paid $48 after 20% off: $48 is 80% of the original, 1% = $48 ÷ 80 = $0.60, original = $60. (Adding 20% of $48 gives $57.60, which is wrong.)'};
