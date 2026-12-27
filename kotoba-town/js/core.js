// 学習の記録と出題ロジック（画面には触らない）
const KEY = 'kotoba-town-v1', DAILY = 4;
const BOX = ['まだ会っていない', '出会った', 'おぼえかけ', 'おぼえた', 'しっかり', 'かんぺき'];
const ALL = new Map([...WORDS, ...GRAMMAR].map(x => [x.id, x]));
const dayNum = (t = Date.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 6e4) / 864e5);
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fresh = () => ({ v: 1, epoch: 0, upd: 0, n: 0, placed: false, lv: 1, coins: 0, best: 0, combo: 0, items: {}, rev: {}, rvWins: 0, rvDone: 0, town: {}, zukan: [], rounds: 0, days: [], skill: {}, rd: {}, income: 0, clear: false, sound: true, voice: true });
function normalize(o) { // 読みこんだ記録を安全な形にそろえる
  const f = fresh(); if (!o || typeof o !== 'object' || o.v !== 1) return null;
  for (const k in f) if (typeof o[k] === typeof f[k] && Array.isArray(o[k]) === Array.isArray(f[k])) f[k] = o[k];
  f.lv = Math.min(6, Math.max(1, f.lv | 0)); f.coins = Math.max(0, f.coins | 0);
  f.zukan = [...new Set(f.zukan.map(Number))].filter(i => CRITTERS[i]);
  for (const k in f.items) if (!ALL.has(k)) delete f.items[k];
  for (const k in f.rev) if (!ALL.has(k)) delete f.rev[k];
  for (const k in f.town) f.town[k] = Math.min(3, Math.max(0, f.town[k] | 0));
  return f;
}
let S_ = fresh();
const Store = { db: null, path: '', ready: false, status: 'この端末に保存しています', timer: 0, busy: false, again: false,
  local() { try { return normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return null; } },
  save() { S_.upd++; try { localStorage.setItem(KEY, JSON.stringify(S_)); } catch (e) { this.status = 'この画面では端末に保存できません。記録コードを控えてください'; }
    clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), 2500); },
  newer: (a, b) => a.epoch - b.epoch || a.n - b.n || a.upd - b.upd,
  async push() { if (!this.ready) return; if (this.busy) { this.again = true; return; } this.busy = true;
    try { const now = await this.read(); // 別の端末のほうが進んでいたら、上書きせずにそちらを使う
      if (now && this.newer(now, S_) > 0) { this.busy = this.again = false; this.onNewer(now); return; }
      await this.db.doc(this.path).set({ json: JSON.stringify(S_) }); this.status = 'この端末とアカウントの両方に保存しています'; } catch (e) { this.status = 'この端末に保存しています（アカウントへの保存は失敗しました）'; }
    this.busy = false; if (this.again) { this.again = false; this.push(); } },
  onNewer() {},
  async read() { const s = await this.db.doc(this.path).get(); if (s.metadata?.fromCache) throw new Error('offline'); return s.exists ? normalize(JSON.parse(s.data().json)) : null; },
  async cloud() { // アカウント側の控え。読めたときだけ書きこみを許可する
    if (!window.claude?.use) return null;
    try { const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return null; const id = await user.id(); if (!id) return null;
      this.db = db; this.path = `data/users/${id}/save`; const got = await this.read(); this.ready = true; this.status = 'この端末とアカウントの両方に保存しています'; return got; } catch (e) { return null; } } };

const today = () => { const d = dayNum(); let t = S_.days.find(x => x.d === d); if (!t) S_.days.push(t = { d, r: 0, q: 0, ok: 0, ms: 0 }); return t; };
const stamps = () => S_.days.filter(d => d.r >= DAILY).length;
const box = id => S_.items[id]?.b || 0;
const learned = () => WORDS.filter(w => box(w.id) >= 3).length;
const isWeak = id => { const i = S_.items[id]; return !!S_.rev[id] || !!(i && i.ng >= 2 && i.ng >= i.ok * .7); };
const weakList = () => [...ALL.values()].filter(x => isWeak(x.id)).sort((a, b) => S_.items[b.id].ng - S_.items[a.id].ng);
function levelProgress(lv) { const w = WORDS.filter(x => x.lv === lv), g = GRAMMAR.filter(x => x.lv === lv);
  const a = w.filter(x => box(x.id) >= 3).length, c = g.filter(x => S_.items[x.id]?.ok > 0).length, A = Math.ceil(w.length * .5), C = Math.ceil(g.length * .5);
  return { a, A, c, C, pct: Math.floor((Math.min(1, a / A) * .7 + Math.min(1, c / C) * .3) * 100), ready: a >= A && c >= C }; }

/* ---- 問題づくり ---- */
const rx = w => new RegExp(`\\b${w}\\b`, 'i');
const PROPER = new Set(['Ken', 'Tom', 'Japan', 'New', 'I']);
function chips(en) { // 文をチップに分ける。最初の1枚は置いた状態で始める
  const end = en.match(/[.?!]$/)[0], t = en.slice(0, -1).split(' '), out = [...t];
  while (out.length > 8) { let k = 1; for (let i = 1; i < out.length - 1; i++) if (out[i].length + out[i + 1].length < out[k].length + out[k + 1].length) k = i; out.splice(k, 2, out[k] + ' ' + out[k + 1]); }
  return { end, list: out }; }
const oneSentence = s => (s.match(/[.?!]/g) || []).length === 1;
function mask(s, mode) { // true の文字は最初から見えている
  let first = true, k = 0;
  return [...s].map(ch => { if (!/[a-z]/i.test(ch)) { if (ch === ' ') first = true; return true; } const f = first; first = false; k++;
    return mode === 'fill' ? (f || k % 2 === 1) : mode === 'first' ? f : false; }); }
function wordType(w) { const b = box(w.id);
  if (b <= 0) return pick(['mean', 'mean', 'cloze']); if (b === 1) return 'cloze'; if (b === 2) return 'fill'; if (b === 3) return 'type'; if (b === 4) return oneSentence(w.ex) ? 'order' : 'type';
  return pick(['type', oneSentence(w.ex) ? 'order' : 'type', oneSentence(w.ex) && w.ex.length <= 34 ? 'sent' : 'type']); }
function makeQ(sp) { // sp: {id, type?, rv?, r?}
  if (sp.r) { const [q, ans, bad, ev, why] = sp.r.qs[sp.k]; return { ...sp, type: 'read', skill: 'read', q, ans, ev, why, choices: shuffle([ans, ...bad]) }; }
  const it = ALL.get(sp.id), rv = sp.rv && S_.rev[sp.id], b = box(it.id); let q = { ...sp, it };
  if (it.kind === 'w') { q.type = sp.type || wordType(it); q.say = it.ex;
    if (q.type === 'mean' || q.type === 'cloze') { const key = q.type === 'mean' ? 'ja' : 'en', trap = rv && rv.t === q.type && WORDS.find(w => w[key] === rv.bad && w !== it);
      const same = shuffle(WORDS.filter(w => w !== it && w !== trap && w.pos === it.pos && Math.abs(w.lv - it.lv) <= 1 && w.ja !== it.ja)).slice(0, trap ? 2 : 3);
      let o = [it, ...(trap ? [trap] : []), ...same]; if (rv && rv.n >= 3) o = o.slice(0, 3); q.ans = it[key]; q.choices = shuffle(o.map(w => w[key])); q.skill = 'read'; }
    else if (q.type === 'order') { q.skill = 'order'; q.en = it.ex; q.ja = it.exJa; }
    else if (q.type === 'sent') { q.skill = 'type'; q.ans = it.ex; q.mask = mask(it.ex, 'first'); }
    else { q.skill = 'type'; q.ans = it.ex.match(rx(it.en))[0]; q.mask = mask(q.ans, q.type === 'fill' ? 'fill' : b >= 5 ? '' : 'first'); } }
  else if (it.kind === 'o') Object.assign(q, { type: 'order', skill: 'order', en: it.en, ja: it.ja, say: it.en });
  else { q.say = it.q.replace('( )', it.ans); q.ans = it.ans; q.ja = it.ja;
    if (b >= 3 && /^[a-z]{3,9}$/i.test(it.ans) && !sp.easy) Object.assign(q, { type: 'gtype', skill: 'type', mask: mask(it.ans, 'first') });
    else { let bad = Object.keys(it.bad); if (rv && rv.n >= 3) bad = [...new Set([bad.includes(rv.bad) ? rv.bad : bad[0], ...bad])].slice(0, 2); Object.assign(q, { type: 'gram', skill: 'gram', choices: shuffle([it.ans, ...bad]) }); } }
  if (q.type === 'order') { const c = chips(q.en); q.list = c.list; q.end = c.end; let rest; do rest = shuffle(c.list.slice(1).map((t, i) => ({ t, i }))); while (c.list.length > 3 && rest.every((x, i) => x.i === i)); q.bank = rest; }
  return q; }

/* ---- 出題の組み立て: 新しい単語・復習・苦手・ひさしぶり をまぜる ---- */
const isDue = i => i.due <= dayNum() && i.at <= S_.n;
function buildRound() {
  const D = dayNum(), used = new Set(), out = [], take = x => { if (x && !used.has(x.id)) { used.add(x.id); return x; } };
  const revs = Object.entries(S_.rev).filter(([, r]) => r.day <= D).sort((a, b) => a[1].day - b[1].day).slice(0, 2).map(([id]) => { used.add(id); return { id, rv: true }; });
  const seen = [...ALL.values()].filter(x => S_.items[x.id] && !S_.rev[x.id]);
  const due = seen.filter(x => isDue(S_.items[x.id]) && box(x.id) < 5).sort((a, b) => (S_.items[b.id].due < D) - (S_.items[a.id].due < D) || box(a.id) - box(b.id));
  const newW = shuffle(WORDS.filter(x => !S_.items[x.id] && x.lv === S_.lv)), newG = shuffle(GRAMMAR.filter(x => !S_.items[x.id] && x.lv === S_.lv));
  const older = shuffle([...ALL.values()].filter(x => !S_.items[x.id] && x.lv < S_.lv));
  const reading = S_.rounds % 3 === 2 && READING.filter(r => r.lv <= Math.max(1, S_.lv) && r.lv >= S_.lv - 1).sort((a, b) => (S_.rd[a.id]?.n || 0) - (S_.rd[b.id]?.n || 0) || a.lv - b.lv)[0];
  let slots = 7 - revs.length - (reading ? 2 : 0); const nNew = due.length > 14 ? 1 : due.length > 8 ? 2 : 3;
  const add = (list, n) => { for (const x of list) { if (n <= 0 || slots <= 0) break; if (take(x)) { out.push({ id: x.id }); n--; slots--; } } };
  add(newG, 1); add(newW, Math.min(nNew, slots - 1)); add(due, slots);
  const old = shuffle(seen.filter(x => box(x.id) >= 5)); if (old.length && S_.rounds % 2 && out.length > 3) { out.pop(); slots++; add(old, 1); }
  add(older, 1); add(newW, slots); add(newG, slots); add(older, slots); add(shuffle(seen).sort((a, b) => box(a.id) - box(b.id)), slots);
  const mixed = shuffle(out); if (revs[0]) mixed.splice(2, 0, revs[0]); if (revs[1]) mixed.push(revs[1]);
  if (reading) mixed.splice(Math.min(3, mixed.length), 0, { r: reading, k: 0 }, { r: reading, k: 1 });
  return mixed; }
const buildDrill = () => weakList().slice(0, 6).map(x => ({ id: x.id, rv: !!S_.rev[x.id] }));
function buildExam() { const w = shuffle(WORDS.filter(x => x.lv === S_.lv && S_.items[x.id])).sort((a, b) => box(b.id) - box(a.id)).slice(0, 20), g = shuffle(GRAMMAR.filter(x => x.lv === S_.lv && x.kind === 'g')), o = shuffle(GRAMMAR.filter(x => x.lv === S_.lv && x.kind === 'o'));
  const s = shuffle(w); return [{ id: s[0].id, type: 'cloze' }, { id: g[0].id, easy: 1 }, { id: s[1].id, type: 'fill' }, { id: s[2].id, type: 'cloze' }, { id: o[0].id }, { id: s[3].id, type: 'fill' }, { id: g[1].id, easy: 1 }, { id: s[4].id, type: 'type' }]; }

/* ---- 採点の記録 ---- */
function record(q, ok, given, ms, half) { // 戻り値: コインと成長の情報
  S_.n++; const D = dayNum(), t = today(); t.q++; t.ms += Math.min(ms, 9e4); if (ok) t.ok++;
  const sk = S_.skill[q.skill] ||= [0, 0]; sk[1]++; if (ok) sk[0]++;
  S_.combo = ok ? S_.combo + 1 : 0; S_.best = Math.max(S_.best, S_.combo);
  let coins = ok ? ({ type: 20, order: 16 }[q.skill] || 10) + Math.min(S_.combo - 1, 8) * 2 : 0, res = { coins, from: 0, to: 0 };
  if (q.r) { const r = S_.rd[q.r.id] ||= { ok: 0, n: 0 }; r.n++; if (ok) r.ok++; }
  else { const id = q.it.id, first = !S_.items[id], i = S_.items[id] ||= { b: 0, ok: 0, ng: 0, due: 0, at: 0 }, rv = S_.rev[id]; res.from = i.b;
    if (ok) { i.ok++; i.b = first ? (q.it.lv < S_.lv ? 3 : 2) : Math.min(5, i.b + (half ? 0 : 1)) || 1;
      const wait = [0, 0, 0, 1, 3, 7][i.b]; i.due = D + (q.rest || wait); i.at = S_.n + [0, 4, 8, 0, 0, 0][i.b];
      if (rv && q.rv) { S_.rvWins++; rv.w++; res.coins *= 3; if (rv.w >= 2) { delete S_.rev[id]; S_.rvDone++; res.beat = true; } else rv.day = D + 1; } }
    else { i.ng++; i.b = Math.max(1, i.b - 1); i.due = D; i.at = S_.n + 3; const n = (rv?.n || 0) + 1; S_.rev[id] = { bad: String(given || '').slice(0, 80), t: q.type, n, w: 0, day: D }; }
    res.to = i.b; }
  S_.coins += res.coins; Store.save(); return res; }
