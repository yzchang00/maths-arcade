// Tiny database layer: Firebase Realtime Database when configured, otherwise a same-browser test store.
(function () {
  const cfg = window.BL_CONFIG.firebase;
  const live = cfg.apiKey && !/^PASTE/.test(cfg.apiKey) && window.firebase;

  if (live) {
    firebase.initializeApp(cfg);
    const d = firebase.database();
    let off = 0;
    d.ref('.info/serverTimeOffset').on('value', s => off = s.val() || 0);
    window.BLDB = {
      mode: 'live',
      set: (p, v) => d.ref(p).set(v),
      update: (p, v) => d.ref(p).update(v),
      remove: p => d.ref(p).remove(),
      get: p => d.ref(p).get().then(s => s.val()),
      on: (p, cb) => { const r = d.ref(p), h = s => cb(s.val()); r.on('value', h); return () => r.off('value', h); },
      txn: (p, fn) => d.ref(p).transaction(fn).then(r => ({ committed: r.committed, value: r.snapshot.val() })),
      now: () => Date.now() + off
    };
    return;
  }

  // ---- TEST MODE: shared through localStorage + BroadcastChannel (same browser, any tab) ----
  const KEY = 'bearings-live-test-db';
  const bc = 'BroadcastChannel' in window ? new BroadcastChannel('bearings-live-test') : null;
  const parts = p => p.split('/').filter(Boolean);
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  let root = load();
  const subs = [];
  function at(o, p) { for (const k of parts(p)) { if (o == null) return null; o = o[k]; } return o === undefined ? null : o; }
  function put(p, v) {
    const ks = parts(p); if (!ks.length) { root = v || {}; return; }
    let o = root;
    for (let i = 0; i < ks.length - 1; i++) { if (typeof o[ks[i]] !== 'object' || o[ks[i]] === null) o[ks[i]] = {}; o = o[ks[i]]; }
    if (v === null || v === undefined) delete o[ks[ks.length - 1]]; else o[ks[ks.length - 1]] = JSON.parse(JSON.stringify(v));
  }
  function fire() {
    subs.slice().forEach(s => { const v = at(root, s.p), j = JSON.stringify(v); if (j !== s.last) { s.last = j; s.cb(v == null ? null : JSON.parse(j)); } });
  }
  function commit() { try { localStorage.setItem(KEY, JSON.stringify(root)); } catch (e) {} bc && bc.postMessage(1); fire(); }
  bc && (bc.onmessage = () => { root = load(); fire(); });
  addEventListener('storage', e => { if (e.key === KEY) { root = load(); fire(); } });
  window.BLDB = {
    mode: 'test',
    set: async (p, v) => { root = load(); put(p, v); commit(); },
    update: async (p, obj) => { root = load(); for (const k in obj) put(p + '/' + k, obj[k]); commit(); },
    remove: async p => { root = load(); put(p, null); commit(); },
    get: async p => { root = load(); return at(root, p); },
    on: (p, cb) => {
      const s = { p, cb, last: undefined }; subs.push(s);
      setTimeout(() => { if (subs.includes(s)) { const v = at(root, p); s.last = JSON.stringify(v); cb(v); } }, 0);
      return () => { const i = subs.indexOf(s); if (i >= 0) subs.splice(i, 1); };
    },
    txn: async (p, fn) => { root = load(); const nv = fn(at(root, p)); if (nv === undefined) return { committed: false, value: at(root, p) }; put(p, nv); commit(); return { committed: true, value: nv }; },
    now: () => Date.now()
  };
})();
