// Connects the Maths Arcade to Firebase: leaderboards, usage log, online rooms, and optional Google sign-in to save progress.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, getDoc, setDoc, deleteDoc, doc, query, where, limit, serverTimestamp, onSnapshot, writeBatch, increment, Timestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInAnonymously, linkWithPopup, signInWithCredential, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { firebaseConfig, teacherEmails } from "./firebase-config.js";

if (firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("PASTE")) {
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const auth = getAuth(app);
  const clean = (s, n) => String(s || "").slice(0, n);
  // Scores saved before difficulty levels existed have no "diff"; they are shown as "old".
  const row = d => { const x = d.data(); return { id: d.id, game: x.game, diff: x.diff || "old", mode: x.mode, nick: x.nick, cls: x.cls, score: x.score, stars: x.stars, t: x.ts ? x.ts.toMillis() : Date.now() }; };

  // ---- Every device gets an invisible anonymous ID (no name, no email). The database rules use it so that
  // a device can only change its own scores and its own place in an online room. ----
  // Waits for the saved ID to load first, so a device keeps the same ID from visit to visit.
  let authReady = null;
  const ensureAuth = () => {
    if (auth.currentUser) return Promise.resolve(auth.currentUser);
    if (!authReady) authReady = auth.authStateReady()
      .then(() => auth.currentUser || signInAnonymously(auth).then(c => c.user))
      .catch(e => { authReady = null; throw e; });
    return authReady;
  };

  // ---- Saved progress (only for pupils who choose to sign in with Google) ----
  // Stored in players/{uid}: just the game progress below. No email or real name is saved.
  const KEEP = /^(arcMe|arcBest_|arcLvl_|arcLevel|vmBest|rqMix|arcMV_|arcLS_)/;
  const LS = window.localStorage, rawSet = Storage.prototype.setItem;
  const progKeys = () => { const a = []; try { for (let i = 0; i < LS.length; i++) { const k = LS.key(i); if (KEEP.test(k) && (!/^arc(MV|LS)_/.test(k) || (user && k.slice(6) === user.uid))) a.push(k); } } catch (e) {} return a; };
  const snapshot = () => { const o = {}; progKeys().slice(0, 400).forEach(k => o[k.slice(0, 60)] = String(LS.getItem(k)).slice(0, 300)); return o; };
  const isNum = v => v != null && v !== "" && !isNaN(+v);
  let user = null, timer = null;
  // The saved progress must be loaded and merged before anything is written, or a failed load would replace it with this device's copy.
  let loaded = null;
  const load = async (u) => { const s = await getDoc(doc(db, "players", u.uid)); if (s.exists()) mergeIn(s.data().p); loaded = u.uid; };
  const save = () => { if (!user) return; clearTimeout(timer); timer = setTimeout(async () => {
    try { const u = user; if (!u) return; if (loaded !== u.uid) await load(u); if (user === u) await setDoc(doc(db, "players", u.uid), { p: snapshot(), ts: serverTimestamp() }); }
    catch (e) { console.warn("Progress not saved", e); }
  }, 2500); };
  // Any progress the games write is copied to the pupil's account a moment later.
  Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === LS && user && KEEP.test(k)) save(); };
  const mergeIn = (cloud) => {
    for (const [k, cv] of Object.entries(cloud || {})) {
      if (!KEEP.test(k)) continue;
      const lv = LS.getItem(k);
      if (k === "arcMe") {
        let c = null; try { c = JSON.parse(cv); } catch (e) {}
        if (c && c.nick) rawSet.call(LS, k, cv);                                   // the account's nickname wins
      } else if ((k.startsWith("arcBest_") || k.startsWith("arcLS_") || k === "vmBest") && isNum(cv)) {
        if (!isNum(lv) || +cv > +lv) rawSet.call(LS, k, cv);                         // keep the higher best score, and the light show with more lights
      } else if (k.startsWith("arcMV_") && lv != null) {                              // Drone Dive's music videos: the further one wins, and photos of the same video add up
        try { const c = JSON.parse(cv), l = JSON.parse(lv); if (c.n > l.n) rawSet.call(LS, k, cv);
          else if (c.n === l.n) rawSet.call(LS, k, JSON.stringify({ n: l.n, a: [...l.a].map((z, i) => z === "1" || c.a[i] === "1" ? "1" : "0").join("") })); } catch (e) {}
      } else if (lv == null) rawSet.call(LS, k, cv);
    }
  };

  // ---- Profiles (Google sign-in only). users/{uid} holds who signed in; plays/{id} holds each finished game.
  // The rules let a pupil read only their own; the admin (and, later, teachers for their own classes) can read them.
  const ADMINS = (teacherEmails || []).map(x => String(x).toLowerCase());
  const myNick = () => { try { return JSON.parse(LS.getItem("arcMe") || "null") || {}; } catch (e) { return {}; } };
  // An account upgraded from a guest ID has its Google name only in the provider details.
  const fullName = (u) => u.displayName || ((u.providerData || []).find(x => x && x.displayName) || {}).displayName || "";
  const touchUser = async (u) => {
    const ref = doc(db, "users", u.uid), me = myNick();
    const base = { name: clean(fullName(u), 60), email: clean(u.email, 100), nick: clean(me.nick, 14), cls: clean(me.cls, 8), last: serverTimestamp() };
    const s = await getDoc(ref);
    return setDoc(ref, { ...base, first: s.exists() && s.data().first ? s.data().first : serverTimestamp() });
  };
  // Is this account staff? The admin list is in firebase-config.js. Teachers are documents in staff/{email} = { role: "teacher", classes: ["5B", ...] }.
  const isOwner = (u) => !!u.emailVerified && ADMINS.includes(String(u.email || "").toLowerCase());
  // The owner can look at the site as Admin, Teacher or Student (the switch in source/2e-board.js). The choice stays on this device and only
  // changes what the pages show. What the account may read or change is always decided by isAdmin() in firestore.rules.
  const viewOf = (v) => { v = ["admin", "teacher", "student"].includes(v) ? v : "admin"; return { owner: true, view: v, admin: v === "admin", staff: v !== "student" }; };
  const staffOf = async (u) => {
    const email = String(u.email || "").toLowerCase();
    try { const s = await getDoc(doc(db, "staff", email)); if (s.exists()) return { admin: false, staff: true, classes: s.data().classes || [] }; } catch (e) {}
    return { admin: false, staff: false };
  };

  // ---- Sticker Carnival: wallets/{uid}, spins/{uid}_{n}, stickers/{uid}_{sticker}, board/{uid}. ----
  // Days run on Singapore time, like the rules. skew keeps this device's clock in step with the server's.
  let skew = 0;
  const SGDAY = () => Math.floor((Date.now() + skew + 28800000) / 86400000);
  const payOf = (p) => p.stars < 1 ? 0 : p.diff === "easy" ? (p.stars === 3 ? 2 : 1) : p.diff === "mixed" ? (p.stars === 3 ? 3 : 2)
    : p.diff === "hard" ? (p.stars === 3 ? 5 : 3) : (p.stars === 3 ? 3 : 2);
  const CARN = {
    W: () => doc(db, "wallets", user.uid), B: () => doc(db, "board", user.uid),
    // Today's view of a wallet: yesterday's counters count as zero.
    view(w) { const same = w.day === SGDAY(); return { ...w, goesToday: same ? w.goes : 0, earnedToday: same ? w.earned : 0 }; },
    async wallet() {
      if (!user) return null;
      let s = await getDoc(CARN.W());
      if (!s.exists()) {
        const me = myNick(), b = writeBatch(db);
        b.set(CARN.W(), { tokens: 0, glitter: 0, day: SGDAY(), earned: 0, goes: 0, runs: {}, last: Timestamp.fromMillis(0), spins: 0, free: {}, notice: null });
        const bs = await getDoc(CARN.B());
        if (!bs.exists()) b.set(CARN.B(), { nick: clean(me.nick, 14), cls: clean(me.cls, 8), count: 0, ev: 0, top: [], last: "", ts: serverTimestamp() });
        await b.commit(); s = await getDoc(CARN.W());
      } else if (!s.data().spins && !CARN.hasBoard) {
        // a wallet the admin made (tokens given before the first visit) has no Champions row yet
        const bs = await getDoc(CARN.B()), me = myNick();
        if (!bs.exists()) await setDoc(CARN.B(), { nick: clean(me.nick, 14), cls: clean(me.cls, 8), count: 0, ev: 0, top: [], last: "", ts: serverTimestamp() });
        CARN.hasBoard = true;
      }
      return CARN.view(s.data());
    },
    // Finished game: the play record and the tokens are saved together, so the rules can check the payout.
    async earn(data) {
      const w = await CARN.wallet(), d = SGDAY(), same = w.day === d;
      const runs = same ? { ...(w.runs || {}) } : {}, earned = same ? w.earned : 0, key = data.game + "|" + data.diff, cnt = runs[key] || 0;
      const pay = payOf(data), add = Math.min(pay, 15 - earned);
      let why = pay < 1 ? "stars" : cnt >= 2 ? "twice" : add < 1 ? "cap" : (w.last && w.last.toMillis() + 61000 > Date.now() + skew) ? "wait" : "";
      if (why) { await addDoc(collection(db, "plays"), data); return { earned: 0, why, tokens: w.tokens, earnedToday: earned }; }
      const pr = doc(collection(db, "plays")), b = writeBatch(db);
      b.set(pr, data);
      b.update(CARN.W(), { tokens: w.tokens + add, day: d, earned: earned + add, runs: { ...runs, [key]: cnt + 1 }, last: serverTimestamp(), lastPlay: pr.id, goes: same ? w.goes : 0 });
      await b.commit();
      try { const s = await getDoc(CARN.W()); skew = s.data().last.toMillis() - Date.now(); } catch (e) {}
      return { earned: add, why: add < pay ? "capped" : "", tokens: w.tokens + add, earnedToday: earned + add, runs: cnt + 1 };
    },
    // A go at a booth. Returns { n, ms } (ms = the server's time, which picks the sticker) or { err }.
    async go(booth, wantFree) {
      const w = await CARN.wallet(), d = SGDAY(), same = w.day === d, goes = same ? w.goes : 0;
      const free = !!wantFree && !(w.free || {})[booth];
      if (!free && (goes >= 3 || w.tokens < 5)) return { err: goes >= 3 ? "goes" : "tokens" };
      const n = w.spins + 1, sr = doc(db, "spins", user.uid + "_" + n), b = writeBatch(db);
      const upd = { spins: n, day: d };
      if (!same) { upd.earned = 0; upd.runs = {}; }
      if (free) upd.free = { ...(w.free || {}), [booth]: true }; else { upd.tokens = w.tokens - 5; upd.goes = goes + 1; }
      b.update(CARN.W(), upd); b.set(sr, { uid: user.uid, n, booth, ts: serverTimestamp(), sid: null });
      await b.commit();
      const ms = (await getDoc(sr)).data().ts.toMillis(); skew = ms - Date.now();
      return { n, ms, free };
    },
    // Opens the prize of go n: a new sticker (book + Champions board) or, if already owned, 1 Glitter.
    async claim(n, sid, owned, top, isLimited) {
      const b = writeBatch(db), me = myNick();
      b.update(doc(db, "spins", user.uid + "_" + n), { sid });
      if (owned) b.update(CARN.W(), { glitter: increment(1), claim: n });
      else { b.set(doc(db, "stickers", user.uid + "_" + sid), { uid: user.uid, sid, src: "spin", go: n, ts: serverTimestamp() }); CARN.boardAdd(b, sid, top, isLimited, me); }
      await b.commit();
    },
    boardAdd(b, sid, top, isLimited, me) {
      b.update(CARN.B(), { count: increment(1), ev: increment(isLimited ? 1 : 0), last: sid, top: top.slice(0, 3), nick: clean(me.nick, 14), cls: clean(me.cls, 8), ts: serverTimestamp() });
    },
    // Goes whose prize was never opened (the page closed mid-go).
    async pending() { const s = await getDocs(query(collection(db, "spins"), where("uid", "==", user.uid), where("sid", "==", null), limit(10)));
      return s.docs.map(x => ({ n: x.data().n, ms: x.data().ts.toMillis(), booth: x.data().booth })); },
    async stickers() { const s = await getDocs(query(collection(db, "stickers"), where("uid", "==", user.uid), limit(200)));
      return s.docs.map(x => ({ sid: x.data().sid, t: x.data().ts ? x.data().ts.toMillis() : 0, src: x.data().src })); },
    async swap(sid, top) { const b = writeBatch(db), me = myNick();
      b.update(CARN.W(), { glitter: increment(-10), swap: sid });
      b.set(doc(db, "stickers", user.uid + "_" + sid), { uid: user.uid, sid, src: "swap", ts: serverTimestamp() });
      CARN.boardAdd(b, sid, top, false, me); await b.commit(); },
    async special(sid, src, extra, top) { const b = writeBatch(db), me = myNick();
      b.set(doc(db, "stickers", user.uid + "_" + sid), { uid: user.uid, sid, src, ...extra, ts: serverTimestamp() });
      CARN.boardAdd(b, sid, top, false, me); await b.commit(); },
    // All 8 music videos found: the exclusive sticker and 20 tokens, saved together, once per pupil. Returns the wallet.
    async filmStar(sid, proof, owned, top) { const w = await CARN.wallet(), b = writeBatch(db), me = myNick();
      if (owned && w.film) return w;
      if (!owned) { b.set(doc(db, "stickers", user.uid + "_" + sid), { uid: user.uid, sid, src: "film", proof, ts: serverTimestamp() }); CARN.boardAdd(b, sid, top, false, me); }
      if (!w.film) b.update(CARN.W(), { tokens: increment(20), film: true });
      await b.commit(); return CARN.wallet(); },
    // This pupil's own 3-star leaderboard entries (for mastery stickers).
    async myStars() { const s = await getDocs(query(collection(db, "scores"), where("uid", "==", user.uid), where("stars", "==", 3), limit(500)));
      return s.docs.map(x => ({ id: x.id, game: x.data().game, diff: x.data().diff })); },
    async board() { const s = await getDocs(query(collection(db, "board"), where("count", ">", 0), limit(1000)));
      return s.docs.map(x => ({ uid: x.id, ...x.data(), t: x.data().ts ? x.data().ts.toMillis() : 0 })); },
    // Keeps the board row's nickname and class in step with the pupil's profile.
    async rename() { if (!user) return; const me = myNick(), s = await getDoc(CARN.B()); if (!s.exists()) return;
      const x = s.data(); if (x.nick === clean(me.nick, 14) && x.cls === clean(me.cls, 8)) return;
      await setDoc(CARN.B(), { ...x, nick: clean(me.nick, 14), cls: clean(me.cls, 8), ts: serverTimestamp() }); },
    async clearNotice() { await setDoc(CARN.W(), { notice: null }, { merge: true }); }
  };

  window.ARCB = {
    // Feedback from Ask Qubi (guests too). Files arrive already shrunk by the page: [{name, type, data (a data: URL)}].
    feedback: async (f) => { const u = await ensureAuth(); const me = user ? myNick() : null;
      return addDoc(collection(db, "feedback"), {
        uid: u.uid, kind: clean(f.kind, 20), msg: clean(f.msg, 1000), page: clean(f.page, 60), game: clean(f.game, 60), round: clean(f.round, 40),
        level: clean(f.level, 20), mode: clean(f.mode, 12), nick: clean(me && me.nick, 14), cls: clean(me && me.cls, 8), signed: !!user,
        screen: clean(f.screen, 20), files: (f.files || []).slice(0, 2).map(x => ({ name: clean(x.name, 80), type: clean(x.type, 80), data: String(x.data) })),
        status: "new", ts: serverTimestamp() }); },
    // One finished game of a signed-in pupil (guests are never recorded here).
    // Also pays Sticker Carnival tokens when the result earns them (see CARN.earn); returns { earned, why, tokens }.
    play: async (p) => { if (!user) return; const data = {
      uid: user.uid, nick: clean(p.nick, 14), cls: clean(p.cls, 8), game: clean(p.game, 40), title: clean(p.title, 60), level: clean(p.level, 12),
      strand: clean(p.strand, 12), topic: clean(p.topic, 80), diff: clean(p.diff || "-", 8), mode: clean(p.mode, 8),
      score: Math.round(p.score) || 0, max: Math.round(p.max) || 0, stars: p.stars == null ? -1 : p.stars,
      res: clean(p.res, 40), rt: clean(p.rt, 120), ts: serverTimestamp() };
      try { return await CARN.earn(data); } catch (e) { console.warn("Tokens not added", e); await addDoc(collection(db, "plays"), data); return { earned: 0, why: "error" }; } },
    // Ids of this pupil's saved games of Drone Dive (or another game) with at least one question solved, oldest first. Stickers use them as proof.
    films: async (game = "am-drone") => { if (!user) return []; const s = await getDocs(query(collection(db, "plays"), where("uid", "==", user.uid), where("game", "==", game), limit(400)));
      return s.docs.map(x => ({ id: x.id, res: x.data().res || "", t: x.data().ts ? x.data().ts.toMillis() : 0 }))
        .filter(x => /[12]/.test(x.res)).sort((a, b) => a.t - b.t).map(x => x.id); },
    // ---- Sticker Carnival (Google sign-in only). The rules in firestore.rules re-check every number written here. ----
    carn: CARN,
    // Called after the pupil picks or changes their nickname or class.
    profile: async () => { if (user) { CARN.rename().catch(() => {}); return touchUser(user); } },
    // One document per player per game per difficulty, holding their best score only.
    // Stars are kept from the best solo result, so a higher robot/online score never wipes a 3-star solo result.
    // Returns {saved}, {kept} (an equal or better score is already there) or {taken} (that name and class belong to another device).
    post: async (r) => {
      const u = await ensureAuth();
      const diff = clean(r.diff || "-", 8);
      const id = [r.game, diff, r.cls, r.nick].map(x => clean(x, 40).replace(/[\/\s]+/g, "_")).join("__");
      const ref = doc(db, "scores", id), old = await getDoc(ref);
      const o = old.exists() ? old.data() : null;
      if (o && o.uid && o.uid !== u.uid) return { taken: true };
      const stars = Math.max(r.stars, o ? o.stars : -1);
      const base = { game: clean(r.game, 40), title: clean(r.title, 60), level: clean(r.level, 12), diff,
        nick: clean(r.nick, 14), cls: clean(r.cls, 8), uid: u.uid, ts: serverTimestamp() };
      if (o && o.score >= r.score) {
        if (stars > o.stars || !o.uid) { await setDoc(ref, { ...base, score: o.score, stars, mode: clean(o.mode, 8) }); return { saved: true }; }
        return { kept: true };
      }
      await setDoc(ref, { ...base, score: r.score, stars, mode: clean(r.mode, 8) });
      return { saved: true };
    },
    rank: async (game, diff) => (await getDocs(query(collection(db, "scores"), where("game", "==", game), where("diff", "==", diff), limit(500)))).docs.map(row),
    top: async (game) => (await getDocs(query(collection(db, "scores"), where("game", "==", game), limit(2000)))).docs.map(row),
    // Arcade Champions: every 3-star result (only solo games give stars).
    champs: async () => (await getDocs(query(collection(db, "scores"), where("stars", "==", 3), limit(5000)))).docs.map(row),
    log: async (e) => { await ensureAuth(); return addDoc(collection(db, "visits"), {
      event: clean(e.event, 10), game: clean(e.game, 40), score: e.score, nick: clean(e.nick, 14), cls: clean(e.cls, 8),
      sid: clean(e.sid, 12), device: clean(e.device, 10), ts: serverTimestamp()
    }); },
    canSignIn: true,
    user: null,
    setView: (v) => { const u = window.ARCB.user; if (!u || !u.owner) return;
      const w = viewOf(v); try { LS.setItem("arcView", w.view); } catch (e) {}
      window.ARCB.user = { ...u, ...w }; dispatchEvent(new Event("arcb-auth")); },
    // A pupil's anonymous ID is upgraded to their Google account, so the scores they already saved stay theirs.
    // If that Google account was already used on another device, it simply signs in to it.
    signIn: async () => {
      const p = new GoogleAuthProvider().setCustomParameters({ prompt: "select_account" });
      const cur = auth.currentUser;
      if (cur && cur.isAnonymous) {
        try {
          const r = await linkWithPopup(cur, p);
          // Linking keeps the same ID, so Firebase does not announce a new user. Without this, a pupil's very first sign-in looked as if it had failed.
          try { await r.user.reload(); await r.user.getIdToken(true); } catch (e) {}
          await onUser(auth.currentUser);
          return r;
        }
        catch (e) {
          const cred = GoogleAuthProvider.credentialFromError(e);
          if (e.code === "auth/credential-already-in-use" && cred) return signInWithCredential(auth, cred);
          throw e;
        }
      }
      return signInWithPopup(auth, p);
    },
    // Signing out also clears this device's progress, so the next pupil on a shared device starts fresh.
    signOut: async () => { clearTimeout(timer); LS.removeItem("arcView"); progKeys().forEach(k => LS.removeItem(k)); await signOut(auth); authReady = null; ensureAuth(); }
  };

  // ---- Online rooms: each player is one small document in rooms/arc-<code>/p/<their id>_<tab>. Everyone in the room watches the list live.
  // The rules only let a device change or remove its own document, and "joined" is stamped by the server once, so nobody can pretend to be the host. ----
  const FIELDS = ["nick", "code", "status", "score", "round", "game", "level", "startAt", "seed", "topic", "team", "teams"];
  window.ARCROOM = {
    // true if nobody is in that room right now (used to avoid giving two classes the same code)
    isFree: async (name) => { await ensureAuth(); const s = await getDocs(query(collection(db, "rooms", name, "p"), limit(20)));
      const now = Date.now(); return !s.docs.some(d => { const t = d.data().seen; return !t || now - t.toMillis() < 75000; }); },
    // reuse: the same device rejoining the same room gets its old entry back (same place in the join order, same team, same score).
    join: async (name, reuse) => {
      const u = await ensureAuth();
      const sfx = reuse && /^[a-z0-9]{4,8}$/.test(reuse) ? reuse : Math.random().toString(36).slice(2, 8);
      const pid = u.uid + "_" + sfx;
      const col = collection(db, "rooms", name, "p"), me = doc(col, pid);
      let created = false;
      if (reuse) { try { created = (await getDoc(me)).exists(); } catch (e) {} }
      // Closing the tab or refreshing only marks us "away", so we can come back as the same player. Leaving on purpose deletes the entry.
      const bye = () => { if (created) setDoc(me, { status: "away", seen: serverTimestamp() }, { merge: true }).catch(() => {}); };
      addEventListener("pagehide", bye);
      // Check in every 30 seconds so others can tell we are still here.
      const beat = setInterval(() => { if (created) setDoc(me, { seen: serverTimestamp() }, { merge: true }).catch(() => {}); }, 30000);
      return {
        sfx, rejoined: created,
        presence: async (p) => { const d = {}; FIELDS.forEach(k => { if (p && k in p) d[k] = p[k] === undefined ? null : p[k]; });
          if (!created) { await setDoc(me, { ...d, joined: serverTimestamp(), seen: serverTimestamp() }); created = true; return; }
          return setDoc(me, { ...d, seen: serverTimestamp() }, { merge: true }); },
        // Players whose device stops checking in for 75 seconds (closed tab, lost Wi-Fi) drop off the list.
        onPeers: (cb, err) => {
          let last = [];
          const emit = () => { const now = Date.now(); cb({ peers: last.filter(p => p.sameTab || now - p.t < 75000) }); };
          const un = onSnapshot(col, snap => {
            const now = Date.now();
            last = snap.docs.map(d => { const x = d.data(); return { id: d.id, t: x.seen ? x.seen.toMillis() : now, joined: x.joined ? x.joined.toMillis() : now, presence: x, sameTab: d.id === pid }; });
            emit();
          }, e => err && err(e));
          const iv = setInterval(emit, 5000);
          return () => { clearInterval(iv); un(); };
        },
        leave: async () => { clearInterval(beat); removeEventListener("pagehide", bye); try { await deleteDoc(me); } catch (e) {} }
      };
    }
  };

  const onUser = async (u) => {
    user = null; loaded = null; window.ARCB.user = null;
    if (u && !u.isAnonymous) {
      try { await load(u); } catch (e) { console.warn("Could not load progress", e); }
      // millionaire.html has no sign-in of its own: it reads arcView to know that the owner is in Admin view on this device.
      try { if (isOwner(u)) LS.setItem("arcView", viewOf(LS.getItem("arcView")).view); else LS.removeItem("arcView"); } catch (e) {}
      user = u; window.ARCB.user = { id: u.uid, first: clean(fullName(u).split(" ")[0], 20), admin: false, staff: false, ...(isOwner(u) ? viewOf(LS.getItem("arcView")) : {}) };
      save();
      touchUser(u).catch(e => console.warn("Profile not saved", e));
      if (!isOwner(u)) staffOf(u).then(r => { if (window.ARCB.user && user === u) { Object.assign(window.ARCB.user, r); if (r.staff) dispatchEvent(new Event("arcb-auth")); } });
    }
    dispatchEvent(new Event("arcb-auth"));
  };
  onAuthStateChanged(auth, onUser);

  ensureAuth();
  dispatchEvent(new Event("arcb-ready"));
} else {
  console.info("Maths Arcade: Firebase not set up yet, so the leaderboard is off. See README.md.");
}
