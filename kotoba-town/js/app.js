// 画面と演出
const VERSION = '5';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), fx = $('#fx');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const phase = () => Math.min(3, today().r);
const gearBtn = `<button class="round" id="set" aria-label="設定">${ICON.gear}</button>`;
const coinTag = n => `<span class="coins">${ICON.coin}<b>${n.toLocaleString()}</b></span>`;
let view = 'title', R = null, Q = null, pendingCloud = null, keyFn = null;
const go = (name, html, cls = '') => { view = name; keyFn = null; app.className = name + ' ' + cls; app.innerHTML = html; app.scrollTop = 0; };
const on = (sel, f, r = app) => $$(sel, r).forEach(e => e.addEventListener('click', ev => f(e, ev)));
const jaOf = en => WORDS.find(w => w.en === en)?.ja;
const mark = (ex, w) => esc(ex).replace(rx(w), m => `<mark>${m}</mark>`);
const steps = b => `<span class="steps" aria-label="${BOX[b]}">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= b ? 'on' : ''}"></i>`).join('')}</span>`;

/* ---- 演出 ---- */
function confetti(n = 40, gold) { if (calm.matches) return; const cs = gold ? ['#ffd23f', '#fff1a8', '#ff9c2b'] : ['#e8453c', '#ffd23f', '#3aa655', '#2f7fd1', '#ff8fae', '#fff'], h = document.createElement('div'); h.className = 'conf';
  h.innerHTML = Array.from({ length: n }, () => `<i style="left:${rnd(100)}%;background:${pick(cs)};--x:${rnd(300) - 150}px;--r:${rnd(900) - 450}deg;animation-delay:${rnd(350)}ms;animation-duration:${1300 + rnd(1100)}ms;${rnd(2) ? 'border-radius:50%' : ''}"></i>`).join(''); document.body.append(h); setTimeout(() => h.remove(), 2900); }
function flyCoins(n = 9) { if (calm.matches) return; const t = $('.coins')?.getBoundingClientRect(); if (!t) return; const h = document.createElement('div'); h.className = 'fly';
  h.innerHTML = Array.from({ length: n }, (_, i) => `<i style="--sx:${innerWidth / 2 + rnd(220) - 110}px;--sy:${innerHeight * .55 + rnd(120) - 60}px;--tx:${t.left}px;--ty:${t.top}px;animation-delay:${250 + i * 45}ms">${ICON.coin}</i>`).join(''); document.body.append(h); setTimeout(() => h.remove(), 1600); }
function bump() { const c = $('.coins b'); if (c) { c.textContent = S_.coins.toLocaleString(); c.parentNode.classList.remove('bump'); void c.offsetWidth; c.parentNode.classList.add('bump'); } }
function overlay(html, cls, ms) { return new Promise(res => { fx.className = 'show ' + cls; fx.innerHTML = html; let done = false; const end = () => { if (done) return; done = true; clearTimeout(t); fx.className = ''; fx.innerHTML = ''; keyFn = old; res(); };
  const old = keyFn, t = ms ? setTimeout(end, ms) : 0; keyFn = e => { if (e.key === 'Enter' || e.key === ' ') { const b = $('.go', fx); b ? b.click() : ms && end(); } };
  if (ms) fx.onclick = end; else { fx.onclick = null; on('.go', end, fx); } fx.end = end; }); }
const PRAISE = ['Great!', 'Nice!', 'Excellent!', 'Perfect!', 'Wonderful!', 'Amazing!'];
const rays = '<div class="rays"></div>';
async function winFx(q, res) { const c = S_.combo, big = c >= 3;
  Snd.good(c); confetti(big ? 70 : 40); flyCoins(); $('.cust')?.classList.add('jump'); setCust('happy'); bump();
  await overlay(`${rays}<div class="hit"><p class="en">${c >= 5 ? 'Unstoppable!' : pick(PRAISE)}</p><h2>正解！</h2><p class="gain">${ICON.coin} +${res.coins}</p>${big ? `<p class="combo">${ICON.fire}${c}連続！${c >= 10 ? '街じゅうで話題！' : c >= 5 ? '大繁盛！' : '絶好調！'}</p>` : ''}</div>`, 'win', 1350); }
async function revengeWinFx(q, res) { Snd.revenge(); confetti(110, true); flyCoins(16); setCust('happy'); bump();
  await overlay(`${rays}<div class="slash"></div><div class="hit">${sprite(Q.c, 'happy')}<h2>リベンジ成功！！</h2><p class="gain">${ICON.coin} +${res.coins}<small>コイン3倍</small></p><p class="combo">${res.beat ? '完全制覇！ もうこの問題はこわくない！' : 'まず1勝！ 明日もう1回勝てば完全制覇！'}</p></div>`, 'win rwin', 2700); }
async function revengeIntro(q) { const r = S_.rev[q.it.id]; Snd.drum(); const label = q.it.kind === 'w' ? q.it.ja : q.it.pt;
  await overlay(`<div class="bolt"></div><div class="duel"><div class="foe">${sprite(Q.c, 'angry')}</div><div><p class="cnt">${ICON.fire}${r.n + r.w + 1}度目の対決</p><h2>${r.w ? '最終決戦だ！' : 'また来た！'}</h2><p class="taunt">「${esc(label)}」の問題<br>${r.w ? '前回は勝った。今日勝てば完全制覇！' : r.bad ? `前回は <s>${esc(r.bad)}</s> でやられた…` : '前回はやられた…'}</p><button class="btn red go">今度こそ正解してやる！</button></div></div>`, 'dark'); }

/* ---- ダイアログ ---- */
function dialog(html, cls = '') { return overlay(`<div class="dlg ${cls}">${html}</div>`, 'modal'); }

/* ---- ホーム（街） ---- */
function home() { if (pendingCloud && Store.newer(pendingCloud, S_) > 0) { S_ = pendingCloud; Store.save(); } pendingCloud = null; if (!S_.placed) return title();
  const t = today(), p = levelProgress(S_.lv), st = stamps(), next = S_.lv < 6 || !S_.clear, ch = Math.floor(Math.max(0, st - (t.r >= DAILY ? 1 : 0)) / 10), names = ['朝', '昼', '夕方', '夜'];
  const rv = Object.values(S_.rev).filter(r => r.day <= dayNum()).length;
  go('home', `${townScene(S_, phase())}
  <header class="hud"><div class="rank"><b>${LEVELS[S_.lv].name}</b><span>${LEVELS[S_.lv].sub}</span><div class="bar" role="img" aria-label="昇格まで ${p.pct}%"><i style="width:${p.pct}%"></i></div></div>
   <div class="todaybox"><span>今日の営業</span>${names.map((n, i) => `<i class="${t.r > i ? 'on' : ''}">${n}</i>`).join('')}${t.r > 4 ? `<b>+${t.r - 4}</b>` : ''}</div>${coinTag(S_.coins)}${gearBtn}</header>
  <aside class="card10"><b>第${ch + 1}章 10日間スタンプ</b><div>${Array.from({ length: 10 }, (_, i) => `<i class="${st > ch * 10 + i ? 'on' : ''}">${st > ch * 10 + i ? ICON.star : i + 1}</i>`).join('')}</div></aside>
  <nav class="dock"><button class="btn" id="zk">${ICON.book}住人図鑑<small>${S_.zukan.length}/${CRITTERS.length}</small></button>
   ${p.ready && !(S_.lv === 6 && S_.clear) ? `<button class="btn gold" id="exam">${ICON.star}昇格テスト<small>8問中6問で合格</small></button>` : ''}
   <button class="btn red big" id="open">お店を開ける<small>${rv ? `リベンジ客が${rv}人 待っている` : '約3分・7問'}</small></button><button class="btn" id="mp">${ICON.map}実力マップ<small>正解率・苦手</small></button><button class="btn" id="wm">${ICON.abc}ことばの地図<small>おぼえた ${learned()}語</small></button></nav>`, 'p' + phase());
  on('#open', () => start('round')); on('#exam', () => start('exam')); on('#zk', zukan); on('#mp', mapView); on('#wm', wordMap); on('#set', settings);
  $$('.lot').forEach(g => { const f = () => lot(+g.dataset.lot); g.addEventListener('click', f); g.addEventListener('keydown', e => e.key === 'Enter' && (e.stopPropagation(), f())); });
  keyFn = e => { if (e.key === 'Enter' && document.activeElement === document.body) $('#open').click(); };
  const inc = Object.values(S_.town).reduce((a, b) => a + b, 0) * 8;
  if (inc && S_.income !== dayNum()) { S_.income = dayNum(); S_.coins += inc; Store.save(); Snd.open(); dialog(`<div class="pic">${boss('happy')}</div><h2>おかえり、店長！</h2><p>るすの間に、街の建物が <b>${inc}コイン</b> かせいでくれたよ。建物が増えるほど、毎日の売り上げも増える！</p><button class="btn red go">受け取る</button>`).then(() => { bump(); flyCoins(); }); } }
function lot(i) { Snd.unlock(); const b = BUILDINGS[i], lv = S_.town[i] || 0, cost = lv === 0 ? b.cost : Math.round(b.cost * (lv === 1 ? 1.2 : 1.8) / 10) * 10, ok = S_.coins >= cost, max = lv >= 3; Snd.say(b.en);
  dialog(`<div class="pic">${buildingIcon(b, Math.min(3, lv + 1))}</div><h2 class="en">${b.en}</h2><p>${b.ja}${lv ? `（レベル${lv}）` : ''}<br>${max ? 'これ以上ないほどりっぱな建物！' : ok ? (lv ? 'レベルアップすると、もっと高くなる。' : 'ここに建てると、毎日8コインかせいでくれる。') : `あと ${cost - S_.coins}コイン 必要。お店を開けてかせごう。`}</p><div class="row"><button class="btn go">とじる</button>${max ? '' : `<button class="btn red" id="buy" ${ok ? '' : 'disabled'}>${ICON.coin}${cost}で${lv ? 'レベルアップ' : '建てる'}</button>`}</div>`);
  on('#buy', () => { S_.coins -= cost; S_.town[i] = lv + 1; Store.save(); fx.end(); home(); Snd.build(); confetti(60); $(`[data-lot="${i}"] .bld`)?.classList.add('rise'); }, fx); }

/* ---- はじめて ---- */
function title(wait) { const demo = { town: { 0: 2, 1: 1, 3: 3, 4: 2, 5: 1, 6: 2, 8: 1, 9: 2, 10: 2, 11: 3 }, zukan: [0, 2, 4, 5, 7] };
  go('title', `${townScene(demo, 1)}<header class="hud only">${gearBtn}</header><div class="logo"><h1>ことばタウン</h1><p>英語のお客さんがやってくる、きみの商店街</p>${wait ? '<p class="boot">記録を確認しています…</p>' : '<button class="btn red big" id="st">はじめる</button><p class="tiny">音が出ます。iPadは横向きがおすすめ</p>'}</div>`);
  on('#set', settings); on('#st', async () => { Snd.unlock(); Snd.open(); await dialog(`<div class="pic">${boss('happy')}</div><h2>ようこそ！ ぼくは店長のミケ</h2><p>きみに、この街をまかせたい。お客さんの英語に答えてコインをかせぎ、あき地を楽しい街にしよう。</p><p>まずは<b>うでだめし8問</b>。ぴったりの場所から始められるよ。わからなくても大丈夫！</p><button class="btn red go">やってみる</button>`); start('place'); }); }

/* ---- 営業（出題）の流れ ---- */
function start(mode) { Snd.unlock(); if (mode !== 'place') S_.combo = 0; const list = mode === 'round' ? buildRound() : mode === 'exam' ? buildExam() : mode === 'drill' ? buildDrill() : [];
  R = { mode, list, i: 0, res: [], coins: 0, grow: [], again: 0, plv: 2, asked: [], total: mode === 'place' ? 8 : list.length }; if (mode === 'place') placeNext(); else if (mode === 'exam') { Snd.drum(); dialog(`<div class="pic">${boss()}</div><h2>昇格テスト</h2><p>8問中6問正解で、<b>${S_.lv < 6 ? LEVELS[S_.lv + 1].name : '伝説の商店街'}</b> に昇格！ テスト中はヒントなし。落ち着いていこう。</p><button class="btn red go">挑戦する</button>`).then(ask); } else ask(); }
function placeNext() { const used = R.list.map(x => x.id), l = R.plv, p = R.list.length % 3 === 1 ? GRAMMAR.filter(g => g.lv === l && g.kind === 'g') : WORDS.filter(w => w.lv === l), x = pick(p.filter(x => !used.includes(x.id))); R.asked.push(l); R.list.push({ id: x.id, type: x.kind === 'w' ? 'cloze' : undefined, easy: 1 }); ask(); }
async function ask() { const sp = R.list[R.i]; Q = makeQ(sp); if (R.i && R.list[R.i - 1].r && sp.r) Q.c = R.lastC; else { let c; do c = pick(CRITTERS.slice(0, 20)); while (c === R.lastC); R.lastC = Q.c = c; }
  Q.given = ''; Q.tries = 0; render(); if (Q.rv && S_.rev[Q.it.id]) { await revengeIntro(Q); app.classList.add('rv'); } Q.t0 = Date.now(); }
const setCust = m => { const c = $('.cust'); if (c) c.innerHTML = sprite(Q.c, m); };
const ORDERS = { mean: 'この言葉、どういう意味？', cloze: '（　）に入る単語をください！', gram: '（　）にぴったりなのはどれ？', fill: 'ぬけた文字をうめてほしいの。', type: 'つづりをタイプしてください！', gtype: '（　）の単語をタイプして！', sent: '文をまるごとタイプして！', order: '正しい順番に並べて！', read: '読んで答えてくれる？' };
function render() { const q = Q, rv = q.rv && S_.rev[q.it.id], left = R.total - R.i, it = q.it; let body = '', side = '';
  const blank = s => esc(s).replace('( )', '<span class="blank"></span>');
  if (q.type === 'read') { side = `<article class="paper"><small>${esc(q.r.type)}</small><h3>${esc(q.r.t)}</h3>${q.r.b.map((l, i) => `<p data-l="${i}">${esc(l)}</p>`).join('')}</article>`; body = `<p class="sent">${esc(q.q)}</p>`; }
  else if (q.type === 'mean') body = `<p class="word en">${esc(it.en)}</p><p class="sent">${mark(it.ex, it.en)}</p>`;
  else if (q.type === 'cloze') body = `<p class="ja">${esc(it.exJa)}</p><p class="sent">${blank(it.ex.replace(rx(it.en), '( )'))}</p>`;
  else if (q.type === 'gram' || q.type === 'gtype') body = `<p class="ja">${esc(it.ja)}</p><p class="sent">${blank(it.q)}</p>`;
  else if (q.type === 'fill' || q.type === 'type') body = `<p class="ja"><b>${esc(it.ja)}</b>　${esc(it.exJa)}</p><p class="sent">${blank(it.ex.replace(rx(it.en), '( )'))}</p>`;
  else if (q.type === 'sent') body = `<p class="ja">${esc(it.exJa)}</p>`; else body = `<p class="ja">${esc(q.ja)}</p>`;
  if (q.choices) body += `<div class="choices ${q.type}">${q.choices.map((c, i) => `<button class="opt" data-i="${i}"><i>${i + 1}</i><span>${esc(c)}</span></button>`).join('')}</div>${R.mode === 'place' ? '<button class="link" id="dunno">わからない</button>' : ''}`;
  else if (q.type === 'order') body += `<div class="line" id="line"></div><div class="bank" id="bank"></div><div class="row"><button class="btn" id="undo">1つもどす</button><button class="btn red" id="ok" disabled>これでどうぞ！</button></div>`;
  else body += `<div class="slots ${q.type}" id="slots"></div><div class="kb" id="kb"></div>`;
  go('play', `<header class="hud"><button class="round" id="quit" aria-label="街へもどる">×</button><div class="queue" role="img" aria-label="残り${left}問">${Array.from({ length: R.total }, (_, i) => `<i class="${i < R.i ? (R.res[i] ? 'ok' : 'ng') : i === R.i ? 'now' : ''} ${R.list[i]?.rv ? 'rvq' : ''}"></i>`).join('')}</div>${S_.combo > 1 ? `<span class="cb">${ICON.fire}${S_.combo}連続</span>` : ''}<span class="mode">${R.mode === 'place' ? 'うでだめし' : R.mode === 'exam' ? `昇格テスト（合格まであと${Math.max(0, 6 - R.res.filter(Boolean).length)}問）` : R.mode === 'drill' ? '苦手特訓' : ''}</span>${coinTag(S_.coins)}${gearBtn}</header>
  <section class="counter ${side ? 'reading' : ''}"><div class="shelf"></div>${side || `<p class="say">${ORDERS[q.type]}</p>`}<div class="cust in">${sprite(q.c, rv ? 'angry' : 'normal')}</div><div class="desk"><b>${esc(q.c.name)}</b><span>${esc(q.c.title)}</span></div></section>
  <section class="panel"><div class="q">${rv ? `<p class="tag">${ICON.fire}リベンジ戦　コイン3倍</p>` : side ? `<p class="tag b">${ORDERS.read}</p>` : ''}${body}</div></section>`, (rv ? 'rv ' : '') + 'k-' + (q.mask ? 'type' : q.type) + ' p' + phase());
  on('#set', settings); on('#quit', async () => { await dialog(`<h2>今日はここまで？</h2><p>答えたところまでは記録されています。</p><div class="row"><button class="btn red go">続ける</button><button class="btn" id="lv">街へもどる</button></div>`); });
  if (q.choices) { on('.opt', b => judge(q.choices[+b.dataset.i], b)); on('#dunno', () => judge('わからない')); keyFn = e => { const b = $$('.opt')[+e.key - 1]; if (b) b.click(); }; }
  else if (q.type === 'order') orderUI(); else typeUI(); }
fx.addEventListener('click', e => { if (e.target.id === 'lv') { fx.end(); R.mode === 'place' ? title() : home(); } });

function orderUI() { const q = Q, put = [], bank = q.bank, line = $('#line'), bk = $('#bank');
  const draw = () => { line.innerHTML = `<span class="chip fix">${esc(q.list[0])}</span>${put.map(k => `<button class="chip" data-r="${k}">${esc(bank[k].t)}</button>`).join('')}<b class="end">${q.end}</b>`; bk.innerHTML = bank.map((x, k) => `<button class="chip" data-k="${k}" ${put.includes(k) ? 'disabled' : ''}>${esc(x.t)}</button>`).join('');
    on('[data-k]', b => { put.push(+b.dataset.k); Snd.key(); draw(); }, bk); on('[data-r]', b => { put.splice(put.indexOf(+b.dataset.r), 1); Snd.key(); draw(); }, line); $('#ok').disabled = put.length < bank.length; };
  draw(); on('#undo', () => { put.pop(); Snd.key(); draw(); });
  const text = () => [q.list[0], ...put.map(k => bank[k].t)].join(' ') + q.end; q.ans = q.en;
  on('#ok', () => judge(text())); keyFn = e => { if (e.key === 'Enter' && put.length === bank.length) judge(text()); else if (e.key === 'Backspace') { put.pop(); draw(); } else { const k = bank.findIndex((x, i) => !put.includes(i) && x.t[0].toLowerCase() === e.key); if (k >= 0) { put.push(k); Snd.key(); draw(); } } }; }

function typeUI() { const q = Q, ch = [...q.ans], buf = ch.map((c, i) => q.mask[i] ? c : ''), slots = $('#slots'), kb = $('#kb'); let hint = 0; q.lock = false;
  const at = () => buf.indexOf('');
  const draw = () => { const a = at(); slots.innerHTML = q.ans.split(' ').reduce((o, w) => { o.h += `<span class="wd">${[...w].map((_, k) => { const i = o.i + k; return `<i class="${q.mask[i] ? 'given' : ''} ${i === a ? 'cur' : ''} ${q.good?.[i] ? 'good' : ''}">${esc(buf[i])}</i>`; }).join('')}</span>`; o.i += w.length + 1; return o; }, { h: '', i: 0 }).h; const e = $('.enter', kb); if (e) { e.disabled = a >= 0; e.classList.toggle('ready', a < 0); } };
  kb.innerHTML = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r, i) => `<div>${i === 2 && R.mode !== 'exam' ? '<button class="k wide" data-c="hint">ヒント</button>' : ''}${[...r].map(c => `<button class="k" data-c="${c}">${c}</button>`).join('')}${i === 2 ? '<button class="k wide" data-c="del" aria-label="1文字消す">消す</button><button class="k wide enter" data-c="ok">OK</button>' : ''}</div>`).join('');
  const free = i => !q.mask[i] && !q.good?.[i];
  const press = c => { if (q.lock) return; if (c === 'ok') { if (at() < 0) submit(); return; }
    if (c === 'del') { for (let i = ch.length - 1; i >= 0; i--) if (free(i) && buf[i]) { buf[i] = ''; break; } Snd.key(); }
    else { const i = at(); if (i < 0) return; if (c === 'hint') { buf[i] = ch[i]; hint++; q.half = hint > 1 || ch.length < 5; Snd.tap(); } else { buf[i] = /[A-Z]/.test(ch[i]) ? c.toUpperCase() : c; Snd.key(); } } draw(); };
  const submit = () => { const good = ch.map((c, i) => c.toLowerCase() === buf[i].toLowerCase()), typed = buf.join(''); if (good.every(Boolean)) { q.lock = true; return judge(q.ans); }
    const need = ch.filter((_, i) => !q.mask[i]).length, hit = ch.filter((_, i) => !q.mask[i] && good[i]).length;
    if (!q.tries && hit / need >= .4 && R.mode !== 'exam') { q.tries++; q.half = true; q.near = typed; q.good = good.map((g, i) => g && !q.mask[i]); buf.forEach((_, i) => { if (!good[i]) buf[i] = ''; }); Snd.near(); $('.panel').insertAdjacentHTML('beforeend', `<p class="near">おしい！ あと${need - hit}文字。もう1回！</p>`); slots.classList.add('shake'); setTimeout(() => { slots.classList.remove('shake'); $('.near')?.remove(); }, 1500); draw(); }
    else { q.lock = true; judge(typed); } };
  kb.addEventListener('pointerdown', e => { const b = e.target.closest('.k'); if (b && !b.disabled) { e.preventDefault(); press(b.dataset.c); } });
  kb.addEventListener('click', e => { const b = e.target.closest('.k'); if (b && e.detail === 0) press(b.dataset.c); });
  keyFn = e => { if (e.key === 'Enter') press('ok'); else if (e.key === 'Backspace') press('del'); else { const c = /^[a-z]$/i.test(e.key) ? e.key.toLowerCase() : /^Key[A-Z]$/.test(e.code) ? e.code[3].toLowerCase() : ''; if (c) { press(c); const b = $(`.k[data-c="${c}"]`); b?.classList.add('dn'); setTimeout(() => b?.classList.remove('dn'), 90); } } }; draw(); }

async function judge(given, btn) { const q = Q; if (q.done) return; q.done = true; keyFn = null; q.given = given; const ok = given === q.ans, ms = Date.now() - q.t0;
  $$('.opt').forEach(b => { b.disabled = true; const t = q.choices[+b.dataset.i]; if (t === q.ans && (ok || R.mode !== 'place')) b.classList.add('yes'); else if (b === btn) b.classList.add('no'); });
  R.res[R.i] = ok;
  if (R.mode === 'place') { ok ? Snd.good(1) : Snd.tap(); if (ok) confetti(16); await new Promise(r => setTimeout(r, 750)); R.plv = Math.min(6, Math.max(1, R.plv + (ok ? 1 : -1))); R.i++; return R.i < 8 ? placeNext() : placeEnd(); }
  const isRv = q.rv && S_.rev[q.it?.id], res = record(q, ok, given === q.ans ? '' : given, ms, q.half); q.res = res; R.coins += res.coins; if (q.it && ok && res.to > res.from) R.grow.push([q.it, res.from, res.to]);
  if (ok) { Snd.later(() => q.say && Snd.say(q.say), isRv ? 2100 : 1000); isRv ? await revengeWinFx(q, res) : await winFx(q, res); return goodNote(); }
  Snd.bad(); setCust('sad'); app.classList.add('miss');
  if (R.mode === 'round' && q.it && !q.rv && R.again < 2) { R.again++; R.list.push({ id: q.it.id, rv: true }); R.total++; }
  await new Promise(r => setTimeout(r, 650)); lesson(); }
const nextBtn = t => `<button class="btn red" id="next">${t || (R.i + 1 < R.total ? '次のお客さん' : '閉店する')}</button>`;
function wireNext() { const f = () => { keyFn = null; R.i++; R.i < R.total ? ask() : finish(); }; on('#next', f); keyFn = e => { if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') f(); }; }
const sayBtn = '<button class="round" id="say" aria-label="英文を聞く">' + ICON.say + '</button>';
const plain = why => why.replace(/\[\[([^|]+)\|[^\]]+\]\]/, (_, a) => `<mark>${esc(a)}</mark>`);

/* 正解のあと: 例文ごと短くふり返る */
function goodNote() { const q = Q, w = q.it?.kind === 'w' && q.it, p = $('.panel'); p.classList.add('noted');
  p.innerHTML = q.r ? `<div class="q note"><p class="tag g">正解！</p><p class="sent">${esc(q.ans)}</p><p class="ja">根拠の文: ${esc(q.ev)}</p><p class="tip">${esc(q.why)}</p><details><summary>全文の訳を見る</summary>${esc(q.r.ja)}</details>${nextBtn()}</div>`
    : `<div class="q note"><p class="tag g">正解！${q.half ? '　次はノーヒントに挑戦' : ''}</p>${w ? `<p class="word en">${esc(w.en)} <small>${esc(w.ja)}</small></p>` : ''}<div class="saybox">${sayBtn}<div><p class="sent">${w ? mark(w.ex, w.en) : esc(q.say)}</p><p class="ja">${esc(w ? w.exJa : q.it.ja)}</p></div></div><p class="tip">${w ? esc(w.tip) : plain(q.it.why)}</p><p class="grow">${steps(q.res.to)} ${BOX[q.res.to]}</p>${nextBtn()}</div>`;
  on('#say', () => Snd.say(q.say)); wireNext(); }

/* まちがいのあと: 手を動かさないと先へ進めない「なるほどレシピ」 */
function lesson() { const q = Q, w = q.it?.kind === 'w' && q.it, p = $('.panel'); app.classList.remove('miss'); p.classList.add('noted'); $('.say')?.remove(); const cu = $('.cust'); cu.className = 'cust teach'; cu.innerHTML = boss(); $('.desk').innerHTML = '<b>店長ミケ</b><span>なるほどレシピ</span>';
  const mine = q.given; let why1 = '';
  if (q.type === 'mean') { const o = WORDS.find(x => x.ja === mine); why1 = o ? `「${esc(mine)}」は <b class="en">${esc(o.en)}</b>` : ''; }
  else if (q.type === 'cloze') why1 = jaOf(mine) ? `<b class="en">${esc(mine)}</b> は「${esc(jaOf(mine))}」という意味` : '';
  else if (q.type === 'gram') why1 = esc(q.it.bad[mine] || '');
  else if (q.mask) why1 = '赤い文字のところがちがったよ'; else if (q.type === 'order') why1 = '赤いところから順番がずれたよ';
  const diff = q.mask ? [...mine].map((c, i) => c.toLowerCase() === (q.ans[i] || '').toLowerCase() ? esc(c) : `<u>${esc(c)}</u>`).join('') : q.type === 'order' ? (() => { const a = mine.split(' '), b = q.ans.split(' '), k = a.findIndex((x, i) => x !== b[i]); return a.map((x, i) => i >= k ? `<u>${esc(x)}</u>` : esc(x)).join(' '); })() : esc(mine);
  p.innerHTML = `<div class="q note lesson"><div class="vs"><p class="x"><i>×</i><span>${diff}</span></p><p class="o"><i>○</i><span>${esc(q.ans)}</span></p></div>${why1 ? `<p class="why1">${why1}</p>` : ''}<div id="s1"></div><div id="s2"></div><div id="s3"></div></div>`;
  const s1 = $('#s1'), s2 = $('#s2'), s3 = $('#s3'), sc = () => { const e = $('.lesson'); e.scrollTo({ top: e.scrollHeight, behavior: calm.matches ? 'auto' : 'smooth' }); };
  const fin = () => { S_.coins += 5; Store.save(); bump(); Snd.open(); R.coins += 5; const last = R.list.some((x, i) => i > R.i && x.id === q.it?.id);
    s3.innerHTML = `<div class="fin"><p>${ICON.coin}<b>+5</b> なるほどボーナス！${q.it ? (last ? ' この問題は、閉店前にもう一度やってくる。' : ' この問題は、またやってくる。') : ''}</p>${nextBtn(q.it ? 'リベンジを予約して次へ' : '')}</div>`; if (q.say) Snd.say(q.say); wireNext(); sc(); };
  const example = () => `<div class="saybox">${sayBtn}<div><p class="sent">${w ? mark(w.ex, w.en) : esc(q.say)}</p><p class="ja">${esc(w ? w.exJa : q.it.ja)}</p></div></div>`;
  const hole = (t, then) => { const [a, b] = t.match(/\[\[([^\]]+)\]\]/)[1].split('|'); s1.innerHTML = `<div class="recipe"><h3>大事なところが抜けている！ どっちが入る？</h3><p>${esc(t).replace(/\[\[.+\]\]/, '<span class="hole">？</span>')}</p><div class="row">${shuffle([a, b]).map(x => `<button class="btn pk" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`;
    on('.pk', e => { if (e.dataset.v === a) { Snd.open(); $('.hole', s1).textContent = a; $('.hole', s1).classList.add('got'); $('.recipe .row', s1).remove(); $('h3', s1).textContent = 'なるほど！'; then(); } else { Snd.near(); e.disabled = true; e.classList.add('shake'); } }, s1); };
  const peel = (t, label, then) => { s1.innerHTML = `<button class="recipe peel"><h3>${label}</h3><p>${esc(t)}</p><span class="cover">シールをめくる</span></button>`; on('.peel', e => { if (e.classList.contains('open')) return; e.classList.add('open'); Snd.peel(); setTimeout(then, 450); }, s1); };
  if (q.r) { s1.innerHTML = '<div class="recipe"><h3>証拠をさがせ！ 答えがわかる文を、左の本文からタップ</h3></div>'; const k = q.r.b.indexOf(q.ev); let miss = 0; $('.paper').classList.add('hunt');
    $$('.paper p').forEach(e => e.addEventListener('click', () => { if (q.found) return; if (+e.dataset.l === k) { q.found = 1; e.classList.add('found'); Snd.open(); $('.paper').classList.remove('hunt'); s1.innerHTML = `<div class="recipe"><h3>証拠を発見！</h3><p>${esc(q.why)}</p></div><details><summary>全文の訳を見る</summary>${esc(q.r.ja)}</details>`; fin(); } else { e.classList.add('off'); Snd.near(); if (++miss > 1) $$('.paper p')[k].classList.add('glow'); } })); return; }
  if (!w) { s2.innerHTML = ''; hole(q.it.why, () => { s2.innerHTML = example(); on('#say', () => Snd.say(q.say)); fin(); }); return; }
  peel(w.tip, `「${w.en}」のひみつ`, () => { const spell = q.mask && w.en.length <= 10; 
    if (spell) { const L = shuffle([...w.en].map((c, i) => ({ c, i }))); let n = 0; s2.innerHTML = `${example()}<div class="mini"><h3>文字を順番にタップして「${esc(w.ja)}」を作ろう</h3><p class="made">${'<i></i>'.repeat(w.en.length)}</p><div class="row">${L.map((x, k) => `<button class="chip" data-k="${k}">${x.c}</button>`).join('')}</div></div>`; $('.sent', s2).innerHTML = esc(w.ex).replace(rx(w.en), '<span class="blank"></span>');
      on('.mini .chip', b => { if (L[+b.dataset.k].c === w.en[n]) { $$('.made i', s2)[n].textContent = w.en[n]; n++; b.disabled = true; Snd.key(); if (n === w.en.length) { $('.mini .row', s2).remove(); $('.sent', s2).innerHTML = mark(w.ex, w.en); fin(); } } else { Snd.near(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); } }, s2); }
    else { s2.innerHTML = `<div class="mini"><h3>例文の中の「${esc(w.ja)}」をタップ！</h3><p class="sent taps">${w.ex.split(' ').map(t => `<button data-hit="${rx(w.en).test(t) ? 1 : ''}">${esc(t)}</button>`).join(' ')}</p><p class="ja">${esc(w.exJa)}</p></div>`;
      let ok = 0; on('.taps button', b => { if (ok) return; if (b.dataset.hit) { ok = 1; b.classList.add('got'); Snd.open(); fin(); } else { Snd.near(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); } }, s2); }
    on('#say', () => Snd.say(q.say)); sc(); }); }

/* ---- 結果 ---- */
async function placeEnd() { const a = R.asked.slice(-4), l = Math.max(1, Math.floor(a.reduce((x, y) => x + y) / a.length)); Snd.fanfare(); confetti(60);
  await dialog(`<div class="pic">${boss('happy')}</div><h2>${LEVELS[l].name}からスタート！</h2><p>今のきみは <b>${LEVELS[l].sub}</b> あたり。<br>${LEVELS[l].goal} を中心に出題するよ。<br>開店資金 <b>80コイン</b> をプレゼント。最初の建物を建ててみよう！</p><div class="row"><button class="btn red go">街へ行く</button>${l > 1 ? '<button class="btn go" id="lower">1つやさしく始める</button>' : ''}</div>`, '').then(() => {}); 
  S_.lv = R.lower ? l - 1 : l; S_.placed = true; S_.coins += 80; Store.save(); home(); }
fx.addEventListener('click', e => { if (e.target.id === 'lower' && R) R.lower = true; }, true);
async function finish() { const ok = R.res.filter(Boolean).length, n = R.res.length, t = today(); let html = '';
  if (R.mode === 'exam') { const pass = ok >= 6; if (pass) { Snd.fanfare(); confetti(120, true); const was = S_.lv; if (S_.lv < 6) S_.lv++; else S_.clear = true; S_.coins += 200; Store.save();
      await dialog(`<div class="pic">${boss('happy')}</div><h2>昇格おめでとう！</h2><p>8問中 <b>${ok}問</b> 正解。${was < 6 ? `<b>${LEVELS[S_.lv].name}</b>（${LEVELS[S_.lv].sub}）になった！` : '全レベル制覇！ きみの街は伝説になった。'}<br>お祝いに <b>200コイン</b>！</p><button class="btn red go">やった！</button>`); }
    else await dialog(`<div class="pic">${boss()}</div><h2>あと${6 - ok}問だった！</h2><p>8問中 ${ok}問 正解。まちがえた問題がリベンジ客になって待っている。倒してからもう一度挑戦しよう！</p><button class="btn red go">燃えてきた</button>`); return home(); }
  t.r++; S_.rounds++; const stars = ok === n ? 3 : ok >= n * .7 ? 2 : 1; const gift = giftFor(); const stamped = t.r === DAILY; Store.save(); Store.push();
  Snd.fanfare(); go('result', `<div class="receipt"><h1>${ok === n ? '全員大満足！' : stars === 2 ? '大にぎわい！' : 'おつかれさま！'}</h1><p class="stars">${[1, 2, 3].map(i => `<i class="${i <= stars ? 'on' : ''}">${ICON.star}</i>`).join('')}</p><div class="nums"><p><b>${ok}<small>/${n}</small></b>正解</p><p><b>${R.coins}</b>コイン</p><p><b>${learned()}</b>おぼえた単語</p></div>
   ${R.grow.length ? `<h3>成長したことば</h3><ul>${R.grow.slice(-7).map(([x, a, b]) => `<li><b class="en">${esc(x.kind === 'w' ? x.en : x.pt)}</b>${steps(b)}<span>${BOX[b]}</span></li>`).join('')}</ul>` : ''}</div>
   <div class="gift"><h2 id="gt">お客さんからおくりもの！</h2><button id="box" aria-label="プレゼントを開ける"><svg viewBox="0 0 200 190"><path d="M24 78h152v100H24z" fill="#e8453c" ${S}/><path d="M140 78h36v100h-36z" fill="rgba(43,35,80,.15)"/><path d="M84 78h32v100H84z" fill="#ffd23f" ${S}/><g class="lid"><path d="M14 50h172v32H14z" fill="#f2645c" ${S}/><path d="M84 50h32v32H84z" fill="#ffd23f" ${S}/><path d="M100 50Q50 48 48 24 60 2 100 50 140 2 152 24 150 48 100 50z" fill="#ffd23f" ${S}/></g></svg></button><p id="gx">3回タップして開けよう</p><div id="after"></div></div>`, 'p' + phase());
  if (stars > 1) confetti(50); let taps = 0; const open = () => { if (taps >= 3) return; taps++; const b = $('#box'); b.classList.remove('wob'); void b.offsetWidth; b.classList.add('wob'); Snd.tap(); $('#gx').textContent = ['', 'もう2回！', 'もう1回！', ''][taps]; if (taps === 3) setTimeout(reveal, 260); };
  const reveal = async () => { confetti(80, true); Snd.revenge(); if (gift.c) { $('#gt').textContent = '新しい住人がやってきた！'; $('#box').outerHTML = `<div class="new">${sprite(gift.c, 'happy')}</div>`; $('#gx').innerHTML = `<b class="en">${esc(gift.c.name)}</b>　${esc(gift.c.title)}<br><span class="en">“${esc(gift.c.line)}”</span><br>${esc(gift.c.ja)}`; Snd.say(gift.c.line); }
    else { $('#gt').textContent = `${gift.coins}コインが入っていた！`; $('#box').classList.add('opened'); $('#gx').textContent = '次の営業では、新しい住人に会えるかも。'; }
    if (stamped) await new Promise(r => setTimeout(r, 1500)).then(stampFx); $('#after').innerHTML = `${t.r >= 10 ? '<p>今日はたっぷりがんばった！ 続きは明日にしよう。</p>' : ''}<div class="row">${!Store.ready && t.r >= DAILY ? '<button class="btn" id="cp">記録コードを控える</button>' : ''}<button class="btn" id="hm">街へ</button><button class="btn red" id="more">もう1回開ける</button></div>`; on('#cp', async e => { const c = saveCode(); try { await navigator.clipboard.writeText(c); e.textContent = 'コピーしました'; } catch (_) { e.textContent = '設定からコピーしてください'; } }); on('#hm', home); on('#more', () => start('round')); keyFn = e => { if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') $('#hm')?.click(); }; };
  on('#box', open); keyFn = e => { if (e.key === 'Enter' && document.activeElement?.id !== 'box') open(); }; }
function giftFor() { const rvC = CRITTERS.filter(c => c.rv && !S_.zukan.includes(c.i))[0], need = [1, 6, 15, 30][4 - CRITTERS.filter(c => c.rv && !S_.zukan.includes(c.i)).length]; let c;
  if (rvC && S_.rvWins >= need) c = rvC; else if (S_.rounds % 2 === 1) c = pick(CRITTERS.filter(c => !c.rv && !S_.zukan.includes(c.i))); if (c) { S_.zukan.push(c.i); return { c }; } const coins = 30 + rnd(5) * 10; S_.coins += coins; return { coins }; }
async function stampFx() { const st = stamps(), k = (st - 1) % 10 + 1, bonus = 100 + k * 10; S_.coins += bonus; Store.save(); Snd.build();
  await dialog(`<h2>本日の営業、達成！</h2><div class="big10">${Array.from({ length: 10 }, (_, i) => `<i class="${i < k ? 'on' : ''} ${i === k - 1 ? 'slam' : ''}">${i < k ? ICON.star : i + 1}</i>`).join('')}</div><p>スタンプ <b>${k}日目</b>！ ごほうび <b>${bonus}コイン</b></p><button class="btn red go">${k === 10 ? '最後のスタンプ！' : 'また明日も押そう'}</button>`);
  if (k === 10) { Snd.fanfare(); confetti(140, true); const q = S_.days.reduce((a, d) => a + d.q, 0); await dialog(`<div class="pic">${boss('happy')}</div><h2>第${st / 10}章 クリア！</h2><p>10日間やりとげた！<br><b>${q}問</b> に答えて、<b>${learned()}語</b> をおぼえ、リベンジに <b>${S_.rvWins}回</b> 成功した。</p><p>街はまだまだ大きくなる。次の章へ進もう！</p><button class="btn red go">次の章へ</button>`); } }

/* ---- 図鑑 ---- */
function zukan() { go('sheet', `<header class="hud plain"><button class="round" id="bk" aria-label="街へもどる">×</button><h1>住人図鑑</h1><span class="mode">${S_.zukan.length} / ${CRITTERS.length}人</span></header><div class="zk">${CRITTERS.map(c => { const h = S_.zukan.includes(c.i); return `<button class="${h ? '' : 'no'} ${c.rv ? 'rvc' : ''}" data-c="${c.i}">${sprite(c, h ? 'happy' : 'normal')}<b>${h ? esc(c.name) : '？？？'}</b><small>${h ? esc(c.title) : c.rv ? `リベンジ${[1, 6, 15, 30][c.i - 20]}勝で登場` : '営業を続けると来る'}</small></button>`; }).join('')}</div>`);
  on('#bk', home); on('[data-c]', e => { const c = CRITTERS[+e.dataset.c]; if (!S_.zukan.includes(c.i)) return Snd.near(); Snd.say(c.line); dialog(`<div class="pic">${sprite(c, 'happy')}</div><h2>${esc(c.name)}</h2><p>${esc(c.title)}</p><p class="en line">“${esc(c.line)}”</p><p>${esc(c.ja)}</p><button class="btn red go">とじる</button>`); }); }

/* ---- ことばの地図（街から直接開ける。実力マップの下にも同じものが出る） ---- */
const wordTiles = () => `<section class="wide"><h2>ことばの地図</h2><p>色が濃いほど身についている。炎は苦手。タップすると例文が見られるよ。</p>${[1, 2, 3, 4, 5, 6].map(l => { const ws = WORDS.filter(w => w.lv === l); return `<h3>${LEVELS[l].sub}<small>おぼえた ${ws.filter(w => box(w.id) >= 3).length} / ${ws.length}</small></h3><div class="tiles">${ws.map(w => `<button class="b${box(w.id)}" data-w="${w.en}">${isWeak(w.id) ? ICON.fire : ''}${w.en}</button>`).join('')}</div>`; }).join('')}</section>`;
function wireTiles() { on('[data-w]', e => { const w = WORDS.find(w => w.en === e.dataset.w), i = S_.items[w.id]; if (!i) { Snd.near(); return dialog(`<h2 class="en">${w.en}</h2><p>まだ会っていない単語。お店でお客さんが教えてくれるよ。</p><button class="btn red go">とじる</button>`); }
    Snd.say(w.ex); dialog(`<h2 class="en">${w.en}</h2><p><b>${esc(w.ja)}</b></p><p class="sent">${mark(w.ex, w.en)}</p><p>${esc(w.exJa)}</p><p class="tip">${esc(w.tip)}</p><p class="grow">${steps(i.b)} ${BOX[i.b]}　○${i.ok}　×${i.ng}</p><button class="btn red go">とじる</button>`); }); }
function wordMap() { go('sheet', `<header class="hud plain"><button class="round" id="bk" aria-label="街へもどる">×</button><h1>ことばの地図</h1><span class="mode">おぼえた ${learned()} / ${WORDS.length}語</span></header><div class="mp"><p class="keys wide">${[5, 4, 3, 2, 1, 0].map(b => `<span><i class="b${b}"></i>${BOX[b]}</span>`).join('')}</p>${wordTiles()}</div>`); on('#bk', home); wireTiles(); }

/* ---- 実力マップ ---- */
function mapView() { const W = learned(), tot = S_.days.reduce((a, d) => [a[0] + d.ok, a[1] + d.q, a[2] + d.ms], [0, 0, 0]), weak = weakList(), days = S_.days.filter(d => d.q).slice(-10), mx = Math.max(1, ...days.map(d => d.q));
  
  const sk = [['read', '意味・読解'], ['gram', '文法'], ['order', '並べ替え'], ['type', 'タイピング']];
  const pts = [...new Set(GRAMMAR.filter(g => g.lv <= S_.lv || S_.items[g.id]).map(g => g.pt))].map(p => { const a = GRAMMAR.filter(g => g.pt === p).map(g => S_.items[g.id]).filter(Boolean), ok = a.reduce((x, i) => x + i.ok, 0), n = a.reduce((x, i) => x + i.ok + i.ng, 0); return { p, ok, n, r: n ? ok / n : -1 }; }).filter(x => x.n).sort((a, b) => a.r - b.r);
  const face = r => r < 0 ? ['', ''] : r >= .8 ? ['good', '得意'] : r >= .6 ? ['mid', 'もう少し'] : ['bad', '苦手'];
  const bar = (name, ok, n) => { const r = n ? ok / n : -1, f = face(r); return `<div class="sk"><span>${name}</span><div class="bar"><i style="width:${Math.max(0, r) * 100}%"></i></div><b>${n ? Math.round(r * 100) + '%' : 'まだ'}</b><em class="${f[0]}">${f[1]}</em></div>`; };
  go('sheet', `<header class="hud plain"><button class="round" id="bk" aria-label="街へもどる">×</button><h1>実力マップ</h1></header><div class="mp">
  <section class="hero"><div class="huge"><b>${W}</b><span>/ ${WORDS.length}語<br>おぼえた！</span></div><div class="stack5" role="img" aria-label="単語の習得段階">${[5, 4, 3, 2, 1, 0].map(b => { const n = WORDS.filter(w => box(w.id) === b).length; return n ? `<i class="b${b}" style="flex:${n}" title="${BOX[b]} ${n}語"></i>` : ''; }).join('')}</div><p class="keys">${[5, 4, 3, 2, 1, 0].map(b => `<span><i class="b${b}"></i>${BOX[b]} ${WORDS.filter(w => box(w.id) === b).length}</span>`).join('')}</p>
   <div class="nums"><p><b>${tot[1] ? Math.round(tot[0] / tot[1] * 100) : 0}<small>%</small></b>正解率</p><p><b>${tot[0]}</b>正解した数</p><p><b>${S_.best}</b>最高連続正解</p><p><b>${S_.rvWins}</b>リベンジ成功</p><p><b>${Math.round(tot[2] / 6e4)}<small>分</small></b>合計時間</p></div></section>
  <section class="weak"><h2>${ICON.fire}苦手リスト</h2>${weak.length ? `<ul>${weak.slice(0, 6).map(x => `<li><b class="${x.kind === 'w' ? 'en' : ''}">${esc(x.kind === 'w' ? x.en : x.pt)}</b><span>${esc(x.ja)}</span><em>×${S_.items[x.id].ng}</em></li>`).join('')}</ul>${weak.length > 6 ? `<p>ほか${weak.length - 6}問</p>` : ''}<button class="btn red" id="drill">苦手だけ特訓する</button>` : '<p>今は苦手な問題がない。すばらしい！ まちがえた問題はここに集まるよ。</p>'}</section>
  <section><h2>わざ別の正解率</h2>${sk.map(([k, n]) => bar(n, ...(S_.skill[k] || [0, 0]))).join('')}</section>
  <section><h2>1日に答えた問題数</h2>${days.length ? `<div class="days">${days.map(d => { const t = new Date(d.d * 864e5); return `<div title="${d.q}問中${d.ok}問正解"><b>${d.q}</b><i style="height:${d.q / mx * 100}px"></i><span>${t.getUTCMonth() + 1}/${t.getUTCDate()}</span></div>`; }).join('')}</div>` : '<p>お店を開けると、ここに記録がたまっていくよ。</p>'}</section>
  ${pts.length ? `<section class="wide"><h2>文法の単元ごとの正解率</h2><div class="two">${pts.map(x => bar(esc(x.p), x.ok, x.n)).join('')}</div></section>` : ''}
  ${wordTiles()}</div>`);
  on('#bk', home); on('#drill', () => start('drill')); wireTiles(); }

/* ---- 設定 ---- */
const saveCode = () => btoa(unescape(encodeURIComponent(JSON.stringify(S_))));
function settings() { const was = S_, inPlay = view === 'play'; // 営業中に開いたときは、閉じたら同じ問題にもどる
  const lvb = l => `<option value="${l}" ${l === S_.lv ? 'selected' : ''}>${LEVELS[l].name}（${LEVELS[l].sub}）</option>`;
  dialog(`<h2>設定</h2><div class="set"><label><input type="checkbox" id="snd" ${S_.sound ? 'checked' : ''}>効果音</label><label><input type="checkbox" id="voi" ${S_.voice ? 'checked' : ''}>英語の読み上げ</label><button class="btn sm" id="tst">音のテスト</button><label>レベル <select id="lvs">${[1, 2, 3, 4, 5, 6].map(lvb).join('')}</select></label></div><p class="tiny" id="tm" role="status"></p><p class="tiny">${esc(Store.status)}　版 ${VERSION}</p>
  ${window.claude?.use ? `<details><summary>別のiPadで遊ぶ</summary><div class="other"><p><b>同じアカウントでログインする</b><br>このページを開くだけで、続きから遊べます。</p><p><b>ログインせずに遊ぶ</b><br>持ち主が共有ボタンで「リンクを知っている全員」が見られるようにして、そのリンクをSafariで開きます。記録は端末ごとに別になるので、引っこしには下の記録コードを使います。</p><claude-share></claude-share></div></details>` : '<p class="tiny">ホーム画面に追加すると、アプリのように全画面で遊べて記録も残りやすくなります。</p>'}  <details><summary>記録コード（引っこし・もしもの控え）</summary><textarea id="code" rows="3" aria-label="記録コード" placeholder="別の端末で作ったコードをここにはる"></textarea><div class="row"><button class="btn sm" id="mk">コードを作ってコピー</button><button class="btn sm" id="ld">コードから復元</button></div><p class="tiny" id="cm"></p></details><details><summary>最初からやり直す</summary><p class="tiny">コイン、街、図鑑、学習の記録がすべて消えます。</p><button class="btn sm" id="rs">記録を消してやり直す</button></details><button class="btn red go">とじる</button>`, 'wideD').then(() => { if (!inPlay || S_ !== was) home(); });
  on('#tst', () => { Snd.primed = true; if (!S_.sound && !S_.voice) { $('#tm').textContent = '効果音と読み上げが両方オフです。チェックを入れてから試してください。'; return; } Snd.good(3); setTimeout(() => Snd.say('Welcome to our town!'), 1100);
    setTimeout(() => { const m = $('#tm'); if (m) m.textContent = `効果音: ${!S_.sound ? 'オフ' : Snd.state() === 'running' ? '再生中' : '止まっています（' + Snd.state() + '）'}　読み上げ: ${!S_.voice ? 'オフ' : window.speechSynthesis ? (speechSynthesis.getVoices().some(v => /^en/.test(v.lang)) ? '英語の声あり' : '英語の声が見つかりません') : '非対応'}。聞こえないときは、iPadの消音モード（コントロールセンターのベル）とイヤホン・Bluetoothの接続を確認してください。`; }, 1600); }, fx);
  keyFn = null; $('#snd').onchange = e => { S_.sound = e.target.checked; Store.save(); }; $('#voi').onchange = e => { S_.voice = e.target.checked; Store.save(); }; $('#lvs').onchange = e => { S_.lv = +e.target.value; Store.save(); };
  on('#mk', async () => { const c = $('#code'); c.value = saveCode(); try { await navigator.clipboard.writeText(c.value); $('#cm').textContent = 'コピーしました。メモアプリなどに保存してください。'; } catch (e) { c.select(); $('#cm').textContent = '自動でコピーできませんでした。上の文字をすべて選んでコピーしてください。'; } }, fx);
  on('#ld', () => { try { const o = normalize(JSON.parse(decodeURIComponent(escape(atob($('#code').value.trim()))))); if (!o) throw 0; S_ = o; S_.epoch = Date.now(); Store.save(); fx.end(); } catch (e) { $('#cm').textContent = 'コードを読みこめませんでした。最初から最後までコピーできているか確認してください。'; } }, fx);
  on('#rs', () => { S_ = fresh(); S_.epoch = Date.now(); Store.save(); fx.end(); }, fx); }

/* ---- 起動 ---- */
document.addEventListener('keydown', e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return; if (keyFn) { if (e.key === 'Backspace' || (e.key === ' ' && view === 'play' && e.target.tagName !== 'BUTTON')) e.preventDefault(); if (view === 'play' && e.key === 'Enter' && Q?.mask && !Q.done) e.preventDefault(); keyFn(e); } });
document.addEventListener('pointerdown', () => Snd.unlock(), { passive: true });
for (const t of ['touchend', 'click', 'keydown']) document.addEventListener(t, () => Snd.gesture(), { capture: true, passive: true });
document.addEventListener('click', e => { if (S_.voice !== false && e.target.id !== 'tst') Snd.prime(); }, true);
addEventListener('pagehide', () => Store.push());
async function boot(data) { Store.onNewer = x => { pendingCloud = x; if (['title', 'home'].includes(view) && !fx.className) home(); };
  document.addEventListener('visibilitychange', async () => { if (document.hidden) return Store.push(); if (Store.ready) try { const x = await Store.read(); if (x && Store.newer(x, S_) > 0) Store.onNewer(x); } catch (e) {} });
  const l = Store.local() || normalize(data?.save); if (l) { S_ = l; home(); } else title(!!window.claude?.use);
  const c = Store.cloud(); const got = await Promise.race([c, new Promise(r => setTimeout(() => r('late'), 5000))]);
  const adopt = x => { if (x && Store.newer(x, S_) > 0) { pendingCloud = x; if (['title', 'home'].includes(view) && !fx.className) home(); } else if (Store.ready && S_.n) Store.push(); };
  if (got === 'late') c.then(adopt); else adopt(got); if (view === 'title' && !$('#st') && !S_.placed) title(); }
{ const h = window.claude?.hot; h?.snapshot?.(() => ({ save: S_ })); h?.ready ? h.ready(boot) : boot(h?.data); }
