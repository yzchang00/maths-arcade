// Question bank: basic bearings + textbook-style problems (JSMiA Book 3B §10.3: Classwork 1–3, Examples 10.10–10.13).
// Every question is generated fresh with random numbers, so the bank never runs out.
// view.type 'compass' = drawn on the compass ring; view.type 'fig' = textbook-style diagram.
(function () {
  const { norm, f3, cmp } = window.BL;
  const acute = t => t < 90 ? t : t < 180 ? 180 - t : t < 270 ? t - 180 : 360 - t;
  const fromNS = t => (t < 90 || t > 270) ? 'N' : 'S';
  const rnd = n => Math.floor(Math.random() * n);
  const pick = a => a[rnd(a.length)];
  const rnd5 = () => 5 * (1 + rnd(71));
  const nonCard = () => { let t = rnd5(); while (t % 90 === 0) t = rnd5(); return t; };
  const figAng = () => { let t = nonCard(); while (acute(t) < 20 || acute(t) > 70) t = nonCard(); return t; };
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const pol = (b, d, o = [0, 0]) => [o[0] + d * Math.sin(b * Math.PI / 180), o[1] + d * Math.cos(b * Math.PI / 180)];
  const fl = { N: 'S', S: 'N', E: 'W', W: 'E' };
  function cmpChoices(right) {
    const m = right.match(/^([NS])(\d+)°([EW])$/); const [, ns, a, ew] = m;
    return shuffle([...new Set([right, `${ns}${a}°${fl[ew]}`, `${fl[ns]}${a}°${ew}`, `${ns}${90 - a}°${ew}`, `${fl[ns]}${a}°${fl[ew]}`])].slice(0, 4));
  }

  const BASIC = {
    read() { const t = rnd5(); return { prompt: 'What is the true bearing of B from A?', input: 'num', view: { type: 'compass', th: t }, answer: t, show: f3(t), explain: `Count clockwise from north: ${f3(t)}.` }; },
    rev() { const t = rnd5(), a = norm(t + 180); return { prompt: `The true bearing of B from A is ${f3(t)}. Find the true bearing of A from B.`, input: 'num', view: { type: 'compass', th: t, label: f3(t), arc: true }, answer: a, show: f3(a), explain: t < 180 ? `${f3(t)} + 180° = ${f3(a)}` : `${f3(t)} − 180° = ${f3(a)}` }; },
    to3() { const a = 5 * (1 + rnd(17)), t = [a, 180 - a, 180 + a, 360 - a][rnd(4)]; return { prompt: `Write the compass bearing ${cmp(t)} as a true bearing.`, input: 'num', view: { type: 'compass', th: t, showB: false }, answer: t, show: f3(t), explain: `${cmp(t)} is ${f3(t)} measured clockwise from north.` }; },
    toC() { const t = nonCard(), r = cmp(t); return { prompt: `Write the true bearing ${f3(t)} as a compass bearing.`, input: 'choice', choices: cmpChoices(r), view: { type: 'compass', th: t, showB: false }, answer: r, show: r, explain: `${f3(t)} lies in the ${r[0]}…${r.slice(-1)} quarter: ${r}.` }; },
    aim() { const t = rnd5(); return { prompt: `Drag B so that the true bearing of B from A is ${f3(t)}.`, input: 'aim', tol: 3, view: { type: 'compass', th: norm(t + 90 + rnd(180)) }, answer: t, show: f3(t), explain: `Start at north and turn clockwise ${t}°.` }; }
  };

  const BOOK = {
    // Classwork 1–3: angle marked from N or S at A
    classwork() {
      const t = figAng(), a = acute(t), B = pol(t, 3), askC = rnd(2);
      const fig = { pts: { A: [0, 0], B }, axes: ['A'], segs: [['A', 'B', true]], angles: [{ at: 'A', from: fromNS(t), to: 'B', label: a + '°' }] };
      return askC ? { prompt: 'Find the compass bearing of B from A.', input: 'choice', choices: cmpChoices(cmp(t)), view: { type: 'fig', fig }, answer: cmp(t), show: cmp(t), explain: `The angle is measured from ${fromNS(t)}, turning towards ${cmp(t).slice(-1)}: ${cmp(t)}.` }
        : { prompt: 'Find the true bearing of B from A.', input: 'num', view: { type: 'fig', fig }, answer: t, show: f3(t), explain: `${cmp(t)} = ${f3(t)} measured clockwise from north.` };
    },
    // Example 10.10: true bearing of B from A given; find compass bearing, or true bearing of A from B
    ex1010() {
      const t = figAng(), B = pol(t, 4), back = norm(t + 180);
      const fig = { pts: { A: [0, 0], B }, norths: ['A', 'B'], segs: [['A', 'B', true]], angles: [{ at: 'A', from: 'N', to: 'B', label: f3(t), cw: true }] };
      return rnd(2) ? { prompt: `The true bearing of B from A is ${f3(t)}. Find the compass bearing of B from A.`, input: 'choice', choices: cmpChoices(cmp(t)), view: { type: 'fig', fig }, answer: cmp(t), show: cmp(t), explain: `${f3(t)} → ${cmp(t)}.` }
        : { prompt: `The true bearing of B from A is ${f3(t)}. Find the true bearing of A from B.`, input: 'num', view: { type: 'fig', fig }, answer: back, show: f3(back), explain: `Draw N at B. The lines are parallel, so the bearing differs by 180°: ${f3(back)}. (Not ${acute(back)}° — use three figures.)` };
    },
    // Example 10.11 (a): compass bearing of A from B given; find true bearing of B from A
    ex1011() {
      const t = figAng(), A = pol(t, 4), back = norm(t + 180);
      const fig = { pts: { B: [0, 0], A }, norths: ['B', 'A'], segs: [['B', 'A', true]], angles: [{ at: 'B', from: fromNS(t), to: 'A', label: acute(t) + '°' }] };
      return { prompt: `The compass bearing of A from B is ${cmp(t)}. Find the true bearing of B from A.`, input: 'num', view: { type: 'fig', fig }, answer: back, show: f3(back), explain: `A from B is ${f3(t)}, so B from A is ${f3(t)} ${t < 180 ? '+' : '−'} 180° = ${f3(back)}.` };
    },
    // Example 10.12: walk due N then due E (or due S then due W)
    ex1012() {
      const th = 20 + rnd(51), L = 3 + rnd(7), s = rnd(2) ? 1 : -1, ab = L * Math.cos(th * Math.PI / 180), bc = L * Math.sin(th * Math.PI / 180);
      const pts = { A: [0, 0], B: [0, s * ab], C: [s * bc, s * ab] }, tAC = s === 1 ? 180 + th : th;
      const fig = { pts, norths: ['C'], segs: [['A', 'B'], ['B', 'C'], ['A', 'C', true]], rights: [['B', 'A', 'C']], angles: [{ at: 'C', from: 'N', to: 'A', label: f3(tAC), cw: true }], lens: [['A', 'C', L + ' km']] };
      const walk = s === 1 ? 'due north from A to B, then due east to C' : 'due south from A to B, then due west to C';
      const right = s === 1 ? `N${th}°E` : `S${th}°W`;
      return rnd(2) ? { prompt: `Peter walks ${walk}. The true bearing of A from C is ${f3(tAC)}. Find the compass bearing of C from A.`, input: 'choice', choices: cmpChoices(right), view: { type: 'fig', fig }, answer: right, show: right, time: 45,
                        explain: `∠ACD = ${s === 1 ? `${tAC}° − 180°` : `${tAC}°`} = ${th}°; alt. ∠s give ∠BAC = ${th}°, so C from A is ${right}.` }
        : { prompt: `Peter walks ${walk}. The true bearing of A from C is ${f3(tAC)} and AC = ${L} km. Find AB in km (3 sig. fig.).`, input: 'num', rel: true, view: { type: 'fig', fig }, answer: ab, show: ab.toPrecision(3) + ' km', time: 60,
            explain: `∠BAC = ${th}°, cos ${th}° = AB / ${L}, so AB = ${L} cos ${th}° ≈ ${ab.toPrecision(3)} km.` };
    },
    // Example 10.13: lighthouse L, piers A and B with a right angle at A
    ex1013() {
      const [p0, q0, r0] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15], [15, 36, 39], [6, 8, 10], [12, 16, 20]]);
      const a = 25 + rnd(41), A = pol(a, p0), B = pol(90 + a, q0, A);
      const fig = { pts: { L: [0, 0], A, B }, norths: ['L', 'A'], segs: [['L', 'A', true], ['A', 'B'], ['L', 'B', true]], angles: [{ at: 'L', from: 'N', to: 'A', label: a + '°' }, { at: 'A', from: 'S', to: 'B', label: (90 - a) + '°' }], lens: [['L', 'A', p0 + ' km'], ['A', 'B', q0 + ' km']] };
      return { prompt: `The compass bearing of A from L is N${a}°E and that of B from A is S${90 - a}°E. AL = ${p0} km and AB = ${q0} km. Find the distance BL in km.`, input: 'num', rel: true, view: { type: 'fig', fig }, answer: r0, show: r0 + ' km', time: 60,
        explain: `∠LAB = ${a}° + ${90 - a}° = 90°, so BL = √(${p0}² + ${q0}²) = ${r0} km (Pyth. theorem).` };
    }
  };

  function make(kind) {
    const gen = BASIC[kind] || BOOK[kind], q = gen();
    q.kind = kind; q.time = q.time || (BASIC[kind] ? 25 : 40);
    return q;
  }
  const pub = q => ({ kind: q.kind, prompt: q.prompt, input: q.input, view: q.view, choices: q.choices || null, time: q.time });
  function check(q, v) {
    if (v === null || v === undefined || v === '') return false;
    if (q.input === 'choice') return v === q.answer;
    const n = parseFloat(String(v).replace(/[^\d.]/g, ''));
    if (!isFinite(n)) return false;
    if (q.rel) return Math.abs(n - q.answer) <= Math.max(0.006 * q.answer, 0.006);
    if (n >= 360) return false;
    return Math.abs(((n - q.answer) % 360 + 540) % 360 - 180) <= (q.tol || 0) + 1e-9;
  }
  // mix: first ~40% basic warm-ups, then textbook problems getting harder
  function build(n) {
    const nb = Math.max(1, Math.round(n * 0.4)), out = [];
    const bk = Object.keys(BASIC), tiers = [['classwork', 'ex1010', 'ex1011'], ['ex1010', 'ex1011', 'ex1012'], ['ex1012', 'ex1013']];
    const bOrder = shuffle(bk.concat(bk)).slice(0, nb);
    bOrder.forEach(k => out.push(make(k)));
    for (let i = 0; i < n - nb; i++) { const tier = tiers[Math.min(2, Math.floor(i / Math.max(1, (n - nb) / 3)))]; out.push(make(pick(tier))); }
    return out;
  }
  window.BLQ = { make, pub, check, build, BASIC: Object.keys(BASIC), BOOK: Object.keys(BOOK) };
})();
