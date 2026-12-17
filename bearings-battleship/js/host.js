(function () {
  const $ = id => document.getElementById(id), DB = window.BLDB, MAX = window.BL_CONFIG.maxPlayers;
  const { TEAMS, BASES, brg, land } = window.BLMap;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const HIT = 1;   // km
  let code, G, players = {}, nTeams = 4, qs = [], ri = 0, run = 0, cur = null, tick = null, unsub = null, done = false, pirates = [], paused = null, sunk = [];
  const compass = BL.Compass($('cv'));
  $('testBar').hidden = DB.mode !== 'test'; $('bots').hidden = DB.mode !== 'test';

  function show(id) { ['lobby', 'play', 'end', 'closed'].forEach(s => $(s).hidden = s !== id); $('pauseBtn').hidden = $('play').hidden; document.querySelector('.hdrBtns .endG').hidden = $('play').hidden; }
  function vis(which) { ['cv', 'fig', 'map'].forEach(v => $(v).style.display = v === which ? '' : 'none'); }
  const plist = () => Object.entries(players);
  const teamScores = () => { const s = Array(nTeams).fill(0); plist().forEach(([, p]) => { if (p.team < nTeams) s[p.team] += p.score || 0; }); return s; };
  const teamOrder = () => teamScores().map((s, i) => [i, s]).sort((a, b) => b[1] - a[1]);

  // ---------- room ----------
  async function create() {
    for (let i = 0; i < 20; i++) { const c = String(1000 + Math.floor(Math.random() * 9000)); if (!(await DB.get('games/' + c + '/meta'))) { code = c; break; } }
    G = 'games/' + code;
    await DB.update(G, { meta: { created: DB.now(), max: MAX, teams: nTeams }, state: 'lobby', count: 0, paused: null });
    const url = new URL(new URLSearchParams(location.search).get('join') || 'play.html', location.href); url.search = '?code=' + code;
    $('code').textContent = code; $('url').textContent = url.href.replace(/^https?:\/\//, '');
    if (window.QRCode) new QRCode($('qr'), { text: url.href, width: 190, height: 190 }); else $('qr').hidden = true;
    DB.on(G + '/players', v => { players = v || {}; renderLobby(); });
    show('lobby');
  }
  function renderLobby() {
    const n = plist().length;
    $('pc').textContent = `${n} / ${MAX}`; $('hdr').textContent = code ? `Code ${code} · ${n} players` : '';
    $('teams').innerHTML = TEAMS.slice(0, nTeams).map((t, i) => {
      const mem = plist().filter(([, p]) => p.team === i);
      return `<div class="team" style="border-color:${t.color}"><h3 style="color:${t.color}">${t.name} <span class="soft">${mem.length}</span></h3>${mem.map(([id, p]) => `<button data-id="${esc(id)}">${esc(p.name)}</button>`).join('')}</div>`;
    }).join('');
    $('start').disabled = !n;
  }
  $('teams').onclick = async e => { const b = e.target.closest('button[data-id]'); if (!b) return; await DB.remove(G + '/players/' + b.dataset.id); await DB.txn(G + '/count', c => Math.max(0, (c || 1) - 1)); };
  $('nt').onchange = async () => {
    nTeams = +$('nt').value; const up = { 'meta/teams': nTeams };
    plist().sort((a, b) => (a[1].joined || 0) - (b[1].joined || 0)).forEach(([id], i) => up[`players/${id}/team`] = i % nTeams);
    await DB.update(G, up);
  };

  // ---------- test players ----------
  $('bots').onclick = async () => {
    for (let i = 0; i < 5; i++) {
      const r = await DB.txn(G + '/count', c => (c || 0) >= MAX ? undefined : (c || 0) + 1); if (!r.committed) break;
      const cnt = Array(nTeams).fill(0); plist().forEach(([, p]) => cnt[p.team] = (cnt[p.team] || 0) + 1);
      const team = cnt.indexOf(Math.min(...cnt)), id = 'test' + Math.random().toString(36).slice(2, 8);
      await DB.set(G + '/players/' + id, { name: 'Test ' + id.slice(4, 7), team, score: 0, joined: DB.now(), bot: true });
    }
  };
  function bots(kind) {
    if (DB.mode !== 'test') return;
    const c = cur;
    plist().filter(([, p]) => p.bot).forEach(([id, p]) => {
      setTimeout(() => {
        if (done || paused || cur !== c) return;
        const good = Math.random() < .65;
        if (kind === 'ask') {
          const q = c.q; let v;
          if (q.input === 'choice') v = good ? q.answer : q.choices.find(x => x !== q.answer);
          else if (q.rel) v = String(good ? +q.answer.toPrecision(3) : q.answer * 1.3);
          else v = String(BL.norm(Math.round(q.answer) + (good ? 0 : 15 + Math.floor(Math.random() * 40))));
          DB.set(`${G}/answers/${c.key}/${id}`, { v, t: DB.now() });
        } else if (players[id] && players[id].ammo === c.ammoKey) {
          const [sx, sy] = BASES[p.team], [tx, ty] = c.target, b = brg(tx - sx, ty - sy), d = Math.hypot(tx - sx, ty - sy);
          const e = good ? 1 : 6;
          DB.set(`${G}/shots/${c.key}/${id}`, { b: String(Math.round(BL.norm(b + (Math.random() - .5) * e))), d: String(+(d + (Math.random() - .5) * e * .3).toFixed(1)), t: DB.now() });
        }
      }, Math.max(0, c.start - DB.now()) + 1500 + Math.random() * c.dur * 600);
    });
  }

  // ---------- pause ----------
  $('pauseBtn').onclick = async () => {
    if (!cur) return;
    if (!paused) { paused = DB.now(); $('pauseBtn').textContent = 'Resume'; $('pauseBtn').setAttribute('aria-pressed', 'true'); $('pausedTag').hidden = false; await DB.set(G + '/paused', paused); }
    else {
      const d = DB.now() - paused; paused = null; cur.start += d;
      $('pauseBtn').textContent = 'Pause'; $('pauseBtn').setAttribute('aria-pressed', 'false'); $('pausedTag').hidden = true;
      await DB.update(G, { 'round/start': cur.start, paused: null });
    }
  };
  function timer(onEnd) {
    clearInterval(tick);
    tick = setInterval(() => {
      if (paused || !cur) return;
      const pre = cur.start - DB.now(), left = cur.start + cur.dur * 1000 - DB.now();
      $('cool').hidden = pre <= 0; if (pre > 0) { $('coolN').textContent = Math.ceil(pre / 1000); $('secs').textContent = ''; $('tb').style.width = '100%'; return; }
      $('secs').textContent = Math.max(0, Math.ceil(left / 1000)) + 's'; $('tb').style.width = Math.max(0, left / (cur.dur * 10)) + '%';
      if (left <= 0) onEnd();
    }, 200);
  }
  function stopTimer() { $('cool').hidden = true; clearInterval(tick); unsub && unsub(); unsub = null; $('secs').textContent = ''; $('tb').style.width = '0%'; }

  // ---------- pirates ----------
  function genPirates(n) {
    const out = [];
    for (let tries = 0; out.length < n && tries < 5000; tries++) {
      const x = 3 + Math.floor(Math.random() * 25), y = 3 + Math.floor(Math.random() * 15);
      if (BASES.slice(0, nTeams).some(([bx, by]) => Math.hypot(x - bx, y - by) < 6 || x === bx || y === by)) continue;
      if (out.some(p => Math.hypot(p.x - x, p.y - y) < 3)) continue;
      out.push({ x, y, sunk: false, used: false });
    }
    return out;
  }

  // ---------- game ----------
  $('start').onclick = async () => {
    nTeams = +$('nt').value; qs = BLQ.build(+$('nr').value); pirates = genPirates(qs.length + 6); sunk = []; ri = 0; run++; done = false;
    const up = { 'meta/teams': nTeams, sunk: null, teams: null };
    for (const id in players) Object.assign(up, { [`players/${id}/score`]: 0, [`players/${id}/ammo`]: null, [`players/${id}/last`]: null, [`players/${id}/rank`]: null });
    await DB.update(G, up); ask();
  };

  async function ask() {
    const q = qs[ri], key = `r${run}k${ri}`;
    cur = { phase: 'ask', q, key, start: DB.now() + 3000, dur: q.time };
    await DB.update(G, { state: 'play', round: { i: ri, total: qs.length, key, phase: 'ask', start: cur.start, dur: cur.dur, q: BLQ.pub(q) } });
    show('play');
    $('phase').textContent = `Round ${ri + 1} of ${qs.length} · Earn your shell`;
    $('prompt').textContent = q.prompt;
    $('chs').innerHTML = q.choices ? q.choices.map(c => `<div>${esc(c)}</div>`).join('') : '';
    $('revealBox').hidden = true; $('note').textContent = ''; $('sb').innerHTML = '';
    $('endQ').hidden = false; $('endQ').textContent = 'Show answer now'; $('nextBtn').hidden = true;
    if (q.view.type === 'fig') { vis('fig'); BLFig.draw($('fig'), q.view.fig); }
    else { vis('cv'); compass.set(Object.assign({}, q.view, q.input === 'aim' ? { showB: false } : {})); }
    unsub = DB.on(`${G}/answers/${key}`, v => {
      const n = Object.keys(v || {}).length, tot = plist().length;
      $('ans').textContent = `${n} / ${tot} answered`;
      if (tot && n >= tot && DB.now() > cur.start && !paused && cur.phase === 'ask') askReveal();
    });
    bots('ask'); timer(askReveal);
  }

  async function askReveal() {
    if (!cur || cur.phase !== 'ask') return; cur.phase = 'askRes'; stopTimer(); $('ans').textContent = '';
    const { q, key, start, dur } = cur, ans = (await DB.get(`${G}/answers/${key}`)) || {};
    const up = {}, ammo = Array(nTeams).fill(0); let correct = 0;
    for (const [id, p] of plist()) {
      const a = ans[id], ok = !!(a && a.t <= start + dur * 1000 + 1500 && BLQ.check(q, a.v));
      if (ok) { correct++; ammo[p.team] = (ammo[p.team] || 0) + 1; }
      up[`players/${id}/score`] = (p.score || 0) + (ok ? 100 : 0);
      up[`players/${id}/ammo`] = ok ? key : null;
      up[`players/${id}/last`] = { kind: 'ask', ok, pts: ok ? 100 : 0, ans: a ? String(a.v) : null };
    }
    up['round/phase'] = 'askRes';
    up['round/result'] = { show: q.show, explain: q.explain, correct, total: plist().length, ammo };
    await DB.update(G, up);
    // screen
    if (q.view.type === 'compass') { const th = q.kind === 'aim' ? q.answer : q.view.th; compass.set({ th, label: BL.f3(q.kind === 'rev' ? q.view.th : th), arc: true }); }
    $('answer').textContent = q.show; $('explain').textContent = q.explain; $('revealBox').hidden = false;
    if (q.choices) [...$('chs').children].forEach(d => d.classList.toggle('right', d.textContent === q.answer));
    const tot = ammo.reduce((a, b) => a + b, 0);
    $('note').textContent = `${correct} of ${plist().length} correct. ` + (tot ? 'Shells earned: ' + ammo.map((n, i) => `${TEAMS[i].name.split(' ')[0]} ${n}`).join(' · ') : 'No shells this round.');
    $('endQ').hidden = true; $('nextBtn').hidden = false;
    $('nextBtn').textContent = tot ? 'Battle stations!' : (ri + 1 < qs.length ? 'Next round' : 'Final results');
    $('nextBtn').onclick = tot ? fire : nextRound;
  }

  async function fire() {
    let p = pirates.find(x => !x.sunk && !x.used); if (!p) { pirates = pirates.concat(genPirates(4)); p = pirates.find(x => !x.sunk && !x.used); }
    p.used = true;
    const hint = ri < Math.ceil(qs.length / 2), key = cur.key + 'f';
    cur = { phase: 'fire', q: cur.q, key, ammoKey: cur.key, pirate: p, target: [p.x, p.y], start: DB.now() + 3000, dur: 60 };
    await DB.update(G, { 'round/phase': 'fire', 'round/fkey': key, 'round/start': cur.start, 'round/dur': 60, 'round/target': cur.target, 'round/hint': hint, 'round/result': null });
    $('phase').textContent = `Round ${ri + 1} of ${qs.length} · Fire!`;
    $('prompt').textContent = `Sonar contact! Captains with a shell: work out the bearing and distance from your fleet's ship to the pirate, then fire.`;
    $('chs').innerHTML = ''; $('revealBox').hidden = true; $('nextBtn').hidden = true; $('endQ').hidden = false; $('endQ').textContent = 'Fire now';
    vis('map'); BLMap.draw($('map'), { teams: nTeams, target: cur.target, sunk });
    renderSB();
    const eligible = plist().filter(([, pl]) => pl.ammo === cur.ammoKey).length;
    unsub = DB.on(`${G}/shots/${key}`, v => {
      const n = Object.keys(v || {}).length; $('ans').textContent = `${n} / ${eligible} shells fired`; $('note').textContent = hint ? 'Phones show a hint triangle this round.' : 'No hints this round: count the squares!';
      if (n >= eligible && DB.now() > cur.start && !paused && cur.phase === 'fire') resolveFire();
    });
    bots('fire'); timer(resolveFire);
  }

  async function resolveFire() {
    if (!cur || cur.phase !== 'fire') return; cur.phase = 'fireRes'; stopTimer(); $('ans').textContent = '';
    const { key, ammoKey, target, start, dur, pirate } = cur, shots = (await DB.get(`${G}/shots/${key}`)) || {};
    const up = {}, drawn = [], hiddenHit = [];
    const list = plist().filter(([id, p]) => p.ammo === ammoKey && shots[id] && shots[id].t <= start + dur * 1000 + 1500)
      .map(([id, p]) => { const s = shots[id], b = parseFloat(s.b), d = parseFloat(s.d), from = BASES[p.team], to = (isFinite(b) && isFinite(d)) ? land(from, b, Math.max(0, Math.min(60, d))) : from; return { id, p, t: s.t, from, to, miss: Math.hypot(to[0] - target[0], to[1] - target[1]) }; })
      .sort((a, b) => a.t - b.t);
    let first = null;
    list.forEach(s => {
      const hit = s.miss <= HIT; let pts = 0, hid = null;
      if (hit) { pts += 300; if (!first) { first = s; pts += 200; } }
      else {
        const hp = pirates.find(x => !x.sunk && x !== pirate && Math.hypot(s.to[0] - x.x, s.to[1] - x.y) <= HIT);
        if (hp) { hp.sunk = true; pts += 500; hid = [hp.x, hp.y]; hiddenHit.push(hid); sunk.push(hid); }
      }
      drawn.push({ from: s.from, to: s.to, hit: hit || !!hid, color: TEAMS[s.p.team].color });
      up[`players/${s.id}/score`] = (s.p.score || 0) + pts;
      up[`players/${s.id}/last`] = { kind: 'fire', hit, pts, miss: +s.miss.toFixed(1), land: [+s.to[0].toFixed(2), +s.to[1].toFixed(2)], hidden: hid, first: first === s };
      s.p.score = (s.p.score || 0) + pts;
    });
    plist().filter(([id, p]) => p.ammo === ammoKey && !list.find(s => s.id === id)).forEach(([id]) => up[`players/${id}/last`] = { kind: 'fire', none: true, pts: 0 });
    const hits = list.filter(s => s.miss <= HIT).length;
    if (hits) { pirate.sunk = true; sunk.push(target); }
    const ts = teamScores(), order = ts.map((s, i) => [i, s]).sort((a, b) => b[1] - a[1]);
    order.forEach(([t, s], r) => up[`teams/${t}`] = { score: s, rank: r + 1 });
    plist().map(([id, p]) => [id, p.score || 0]).sort((a, b) => b[1] - a[1]).forEach(([id], r) => up[`players/${id}/rank`] = r + 1);
    up['sunk'] = sunk; up['round/phase'] = 'fireRes';
    up['round/result'] = { hits, sunk: !!hits, first: first ? first.p.name : null, firstTeam: first ? first.p.team : null, hidden: hiddenHit.length, target };
    await DB.update(G, up);
    BLMap.draw($('map'), { teams: nTeams, target, shots: drawn, hidden: hiddenHit, sunk: sunk.filter(s => !(s[0] === target[0] && s[1] === target[1])) });
    $('prompt').textContent = hits ? `Pirate sunk! ${hits} direct hit${hits > 1 ? 's' : ''}.` : 'Splash! The pirate escaped this time.';
    $('note').textContent = (first ? `First hit: ${first.p.name} (${TEAMS[first.p.team].name}) +200 bonus. ` : '') + (hiddenHit.length ? `${hiddenHit.length} hidden pirate${hiddenHit.length > 1 ? 's' : ''} found! ` : '') + `Target was at (${target[0]}, ${target[1]}).`;
    renderSB();
    $('endQ').hidden = true; $('nextBtn').hidden = false; $('nextBtn').textContent = ri + 1 < qs.length ? 'Next round' : 'Final results'; $('nextBtn').onclick = nextRound;
  }
  function renderSB() {
    const o = teamOrder(), best = Math.max(1, o[0] ? o[0][1] : 1);
    $('sb').innerHTML = o.map(([t, s]) => `<div><span style="color:${TEAMS[t].color}">${TEAMS[t].name}</span><i style="background:${TEAMS[t].color};width:${Math.max(2, s / best * 100)}%"></i><b>${s}</b></div>`).join('');
  }
  function nextRound() { ri++; if (ri < qs.length) ask(); else finish(); }

  async function finish() {
    done = true; stopTimer(); if (paused) { paused = null; $('pausedTag').hidden = true; $('pauseBtn').textContent = 'Pause'; $('pauseBtn').setAttribute('aria-pressed', 'false'); }
    const up = { state: 'end', paused: null }, o = teamOrder();
    o.forEach(([t, s], r) => up[`teams/${t}`] = { score: s, rank: r + 1 });
    const pl = plist().map(([id, p]) => [id, p]).sort((a, b) => (b[1].score || 0) - (a[1].score || 0));
    pl.forEach(([id], r) => up[`players/${id}/rank`] = r + 1);
    await DB.update(G, up); cur = null;
    const col = ['#b7791f', '#7d8a94', '#a0522d'], h = [210, 160, 130];
    $('podium').innerHTML = [1, 0, 2].map(r => o[r] ? `<div style="background:${TEAMS[o[r][0]].color};height:${h[r] + 40}px"><span>${r + 1}</span>${TEAMS[o[r][0]].name}<br>${o[r][1]}</div>` : '<div></div>').join('');
    const best = Math.max(1, o[0] ? o[0][1] : 1);
    $('endTeams').innerHTML = o.map(([t, s]) => `<div><span style="color:${TEAMS[t].color}">${TEAMS[t].name}</span><i style="background:${TEAMS[t].color};width:${Math.max(2, s / best * 100)}%"></i><b>${s}</b></div>`).join('');
    const pb = Math.max(1, pl[0] ? pl[0][1].score || 0 : 1);
    $('endPlayers').innerHTML = pl.slice(0, 10).map(([, p]) => `<div><span>${esc(p.name)}</span><i style="background:${TEAMS[p.team] ? TEAMS[p.team].color : 'var(--sea)'};width:${Math.max(2, (p.score || 0) / pb * 100)}%"></i><b>${p.score || 0}</b></div>`).join('');
    show('end');
  }
  document.querySelectorAll('.endG').forEach(b => b.onclick = () => finish());
  $('endQ').onclick = () => cur && (cur.phase === 'ask' ? askReveal() : resolveFire());
  $('again').onclick = async () => { await DB.set(G + '/state', 'lobby'); show('lobby'); renderLobby(); };
  $('close').onclick = async () => { await DB.update(G, { round: null, players: null, answers: null, shots: null, teams: null, sunk: null, count: null, paused: null, state: null, meta: null }); show('closed'); $('hdr').textContent = ''; };

  create().catch(e => { document.querySelector('main').innerHTML = `<div class="card"><h2>Could not create a game</h2><p>${esc(e.message || e)}</p><p>Check the Firebase config and database rules (see README).</p></div>`; });
})();
