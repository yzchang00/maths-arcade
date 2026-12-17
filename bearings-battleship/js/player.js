(function () {
  const $ = id => document.getElementById(id), DB = window.BLDB, MAX = window.BL_CONFIG.maxPlayers, { TEAMS } = window.BLMap;
  let code, G, pid, me = null, state = null, round = null, paused = null, teamInfo = null, shown = null, sent = false, tick = null, joined = false, gone = false, unTeam = null;
  const compass = BL.Compass($('cv'), { drag: true });
  $('testBar').hidden = DB.mode !== 'test';
  const sp = new URLSearchParams(location.search);
  if (sp.get('code')) $('code').value = sp.get('code').replace(/\D/g, '').slice(0, 4);
  try { $('name').value = sp.get('name') || localStorage.getItem('bb-name') || ''; } catch (e) {}
  const ord = n => { const t = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (t[(v - 20) % 10] || t[v] || t[0]); };
  function show(id) { ['join', 'wait', 'q', 'rev', 'fin'].forEach(s => $(s).hidden = s !== id); }
  function vis(w) { ['cv', 'fig', 'map'].forEach(v => $(v).style.display = v === w ? '' : 'none'); }
  const team = () => me && TEAMS[me.team] ? TEAMS[me.team] : null;

  // ---------- join ----------
  $('jf').onsubmit = async e => {
    e.preventDefault(); $('jerr').textContent = '';
    const c = $('code').value.replace(/\D/g, ''), name = $('name').value.trim().slice(0, 16);
    if (c.length !== 4) return $('jerr').textContent = 'Enter the 4-digit code on the screen.';
    if (!name) return $('jerr').textContent = 'Enter a nickname.';
    $('jb').disabled = true;
    try {
      if (!(await DB.get('games/' + c + '/state'))) { $('jerr').textContent = 'No game with that code. Check the screen.'; return; }
      code = c; G = 'games/' + c;
      let id = null; try { id = sessionStorage.getItem('bb-pid-' + c + '-' + name); } catch (e) {}
      if (id && await DB.get(G + '/players/' + id + '/name')) pid = id;
      else {
        const r = await DB.txn(G + '/count', n => (n || 0) >= MAX ? undefined : (n || 0) + 1);
        if (!r.committed) { $('jerr').textContent = `Sorry, this game is full (${MAX} players).`; return; }
        const nt = (await DB.get(G + '/meta/teams')) || 4, all = (await DB.get(G + '/players')) || {}, cnt = Array(nt).fill(0);
        Object.values(all).forEach(p => { if (p.team < nt) cnt[p.team]++; });
        pid = 'p' + Math.random().toString(36).slice(2, 10);
        await DB.set(G + '/players/' + pid, { name, team: cnt.indexOf(Math.min(...cnt)), score: 0, joined: DB.now() });
        try { sessionStorage.setItem('bb-pid-' + c + '-' + name, pid); localStorage.setItem('bb-name', name); } catch (e) {}
      }
      listen();
    } catch (err) { $('jerr').textContent = 'Could not join: ' + (err.message || err); }
    finally { $('jb').disabled = false; }
  };

  function listen() {
    DB.on(G + '/players/' + pid, v => {
      if (!v && joined) { gone = true; show('wait'); $('waitMsg').textContent = 'You were removed from the game.'; $('me').textContent = ''; return; }
      if (!v) return;
      const tChanged = !me || me.team !== v.team; joined = true; me = v;
      const t = team(); $('bar').style.background = t ? t.color : ''; $('me').textContent = `${v.name} · ${v.score || 0} pts`;
      if (tChanged) { unTeam && unTeam(); unTeam = DB.on(`${G}/teams/${v.team}`, x => { teamInfo = x; render(); }); }
      render();
    });
    DB.on(G + '/state', v => { state = v; render(); });
    DB.on(G + '/round', v => { round = v; render(); });
    DB.on(G + '/paused', v => { paused = v; $('pause').hidden = !v; if (v) document.activeElement && document.activeElement.blur(); });
  }

  // ---------- screens ----------
  function render() {
    if (!me || gone) return;
    const t = team();
    if (!state) { show('wait'); $('waitMsg').textContent = 'The game has ended. Thanks for playing!'; return; }
    if (state === 'lobby') { show('wait'); $('waitMsg').innerHTML = ''; const s = document.createElement('span'); s.className = 'teamtag'; s.style.background = t.color; s.textContent = t.name; $('waitMsg').append(`You're in, ${me.name}! You sail with `, s, '. Wait for your teacher to start.'); return; }
    if (state === 'end') {
      show('fin'); $('fTeam').textContent = teamInfo && teamInfo.rank ? ord(teamInfo.rank) : '–'; $('fTeam').style.color = t.color;
      $('fMsg').textContent = `${t.name}${teamInfo ? ' · ' + teamInfo.score + ' pts' : ''}. You scored ${me.score || 0} points` + (me.rank ? ` (${ord(me.rank)} captain overall).` : '.');
      return;
    }
    if (state !== 'play' || !round) return;
    const ph = round.phase, k = round.key + ph;
    if (ph === 'ask' || ph === 'fire') { if (shown !== k) setup(ph, k); else if (ph === 'fire') fireAmmoUI(); }
    else if (ph === 'askRes' && round.result) askResult();
    else if (ph === 'fireRes' && round.result) fireResult();
  }

  function setup(ph, k) {
    shown = k; sent = false; show('q');
    ['inNum', 'lock', 'inFire', 'locked'].forEach(i => $(i).hidden = true); $('chs').innerHTML = ''; $('num').value = ''; $('fb').value = ''; $('fd').value = '';
    $('qn').textContent = `Round ${round.i + 1} of ${round.total}` + (ph === 'fire' ? ' · Fire!' : ' · Earn your shell');
    if (ph === 'ask') {
      const q = round.q; $('prompt').textContent = q.prompt;
      if (q.view.type === 'fig') { vis('fig'); BLFig.draw($('fig'), q.view.fig); } else { vis('cv'); compass.set(q.view); }
      $('cv').dataset.lock = q.input === 'aim' ? '' : '1'; if (q.input === 'aim') delete $('cv').dataset.lock;
      $('inNum').hidden = q.input !== 'num'; $('num').placeholder = /in km/.test(q.prompt) ? 'Distance in km' : 'e.g. 070';
      $('lock').hidden = q.input !== 'aim';
      (q.choices || []).forEach(c => { const b = document.createElement('button'); b.textContent = c; b.onclick = () => sendAns(c, b); $('chs').appendChild(b); });
      DB.get(`${G}/answers/${round.key}/${pid}`).then(a => { if (a) done('Answer locked in ✓'); });
    } else {
      $('prompt').textContent = 'Sonar contact! Find the bearing and distance from YOUR fleet\'s ship (gold ring) to the pirate.';
      vis('map');
      drawFireMap(); fireAmmoUI();
      DB.get(`${G}/shots/${round.fkey}/${pid}`).then(a => { if (a) done('Shell away! Watch the big screen.'); });
    }
    lastCool = null; clearInterval(tick); tick = setInterval(timer, 200); timer();
  }
  async function drawFireMap() {
    const nt = (await DB.get(G + '/meta/teams')) || 4, sunk = (await DB.get(G + '/sunk')) || [];
    BLMap.draw($('map'), { teams: nt, me: me.team, target: round.target, hint: round.hint, sunk });
  }
  function fireAmmoUI() {
    if (sent || !round || round.phase !== 'fire') return;
    const has = me.ammo === round.key;
    $('inFire').hidden = !has;
    if (!has) { $('locked').hidden = false; $('locked').textContent = 'No shell this round. Help your fleet work out the bearing and distance!'; }
  }
  function timer() {
    if (!round || state !== 'play' || (round.phase !== 'ask' && round.phase !== 'fire')) { clearInterval(tick); $('cool').hidden = true; return; }
    const now = paused || DB.now(), pre = round.start - now, left = round.start + round.dur * 1000 - now;
    const cooling = pre > 0;
    $('cool').hidden = !cooling; if (cooling) $('coolN').textContent = Math.ceil(pre / 1000);
    if (cooling !== lastCool) { lastCool = cooling; lockInputs(cooling); }
    $('secs').textContent = pre > 0 ? '' : Math.max(0, Math.ceil(left / 1000)) + 's';
    $('tb').style.width = (pre > 0 ? 100 : Math.max(0, left / (round.dur * 10))) + '%';
    if (left <= 0 && !sent && !paused) done("Time's up");
  }
  let lastCool = null;
  function lockInputs(on) {
    if (sent) return;
    ['num', 'send', 'lock', 'fb', 'fd', 'fireBtn'].forEach(i => $(i).disabled = on);
    [...$('chs').children].forEach(b => b.disabled = on);
    if (round && round.phase === 'ask' && round.q.input === 'aim') { if (on) $('cv').dataset.lock = '1'; else delete $('cv').dataset.lock; }
  }
  function done(msg) {
    sent = true; $('cv').dataset.lock = '1';
    ['inNum', 'lock', 'inFire'].forEach(i => $(i).hidden = true); [...$('chs').children].forEach(b => b.disabled = true);
    $('locked').hidden = false; $('locked').textContent = msg;
  }
  const blocked = () => sent || !round || paused || round.start > DB.now();
  async function sendAns(v, btn) {
    if (blocked() || round.phase !== 'ask') return; if (btn) btn.classList.add('pick'); done('Answer locked in ✓');
    try { await DB.set(`${G}/answers/${round.key}/${pid}`, { v: String(v), t: DB.now() }); } catch (e) { $('locked').textContent = 'Could not send. Check your connection.'; }
  }
  $('send').onclick = () => { const v = $('num').value.trim(); if (v) sendAns(v); };
  $('num').addEventListener('keydown', e => { if (e.key === 'Enter') $('send').click(); });
  $('lock').onclick = () => sendAns(compass.th);
  $('fireBtn').onclick = async () => {
    if (blocked() || round.phase !== 'fire' || me.ammo !== round.key) return;
    const b = $('fb').value.trim(), d = $('fd').value.trim();
    if (!isFinite(parseFloat(b)) || !isFinite(parseFloat(d))) { $('locked').hidden = false; $('locked').textContent = 'Enter both a bearing and a distance.'; return; }
    done('Shell away! Watch the big screen.');
    try { await DB.set(`${G}/shots/${round.fkey}/${pid}`, { b: b.slice(0, 8), d: d.slice(0, 8), t: DB.now() }); } catch (e) { $('locked').textContent = 'Could not fire. Check your connection.'; }
  };

  function result(cls, title, sub) {
    $('res').className = 'res ' + cls; $('res').innerHTML = '';
    const b = document.createElement('b'); b.textContent = title; const s = document.createElement('span'); s.textContent = sub; $('res').append(b, s);
  }
  function rankLine() { const t = team(); $('rRank').textContent = `${t.name}: ${teamInfo && teamInfo.rank ? ord(teamInfo.rank) + ' place · ' + teamInfo.score + ' pts' : ''}` + ` · You: ${me.score || 0} pts`; }
  function askResult() {
    clearInterval(tick); show('rev');
    const r = round.result, l = me.last && me.last.kind === 'ask' ? me.last : { ok: false };
    if (l.ok) result('ok', 'Correct! Shell loaded', '+100 points. Get ready to fire!');
    else result('no', l.ans == null ? 'No answer' : 'Not this time', 'No shell this round. You can still help your fleet aim.');
    $('ansCard').hidden = false; $('mapCard').hidden = true; $('rAns').textContent = r.show; $('rExp').textContent = r.explain; rankLine();
  }
  async function fireResult() {
    clearInterval(tick); show('rev'); $('ansCard').hidden = true; $('mapCard').hidden = false;
    const r = round.result, l = me.last && me.last.kind === 'fire' ? me.last : null;
    if (!l) result('mid', r.sunk ? 'Pirate sunk!' : 'The pirate escaped', 'You had no shell this round.');
    else if (l.none) result('mid', 'No shell fired', 'You had a shell but did not fire in time.');
    else if (l.hit) result('ok', 'Direct hit!', `+${l.pts} points` + (l.first ? ' (first hit bonus!)' : ''));
    else if (l.hidden) result('ok', 'Hidden pirate sunk!', `Lucky shot: +${l.pts} points`);
    else result('no', 'Splash!', `Missed by ${l.miss} km`);
    const nt = (await DB.get(G + '/meta/teams')) || 4, sunk = (await DB.get(G + '/sunk')) || [];
    BLMap.draw($('rmap'), { teams: nt, me: me.team, target: r.target, hint: true, sunk, mark: l && l.land ? l.land : null });
    rankLine();
  }
})();
