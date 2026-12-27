// 効果音はWeb Audioで合成、英語の読み上げは端末の音声を使う
const Snd = (() => {
  let ctx; const on = () => S_.sound !== false;
  const ac = () => { if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); } if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); return ctx; };
  const tone = (f, t, d, type = 'triangle', v = .18, to) => { const c = ac(); if (!c || !on()) return; const o = c.createOscillator(), g = c.createGain(), s = c.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + d);
    g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(v, s + .012); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(c.destination); o.start(s); o.stop(s + d + .02); };
  const noise = (t, d, v = .12, hp = 3000) => { const c = ac(); if (!c || !on()) return; const n = c.sampleRate * d, b = c.createBuffer(1, n, c.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = c.createBufferSource(), g = c.createGain(), h = c.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = hp; g.gain.value = v; s.buffer = b; s.connect(h).connect(g).connect(c.destination); s.start(c.currentTime + t); };
  const N = i => 523.25 * 2 ** (i / 12);
  return {
    unlock: ac,
    prime() { if (this.primed || !window.speechSynthesis) return; this.primed = true; try { const u = new SpeechSynthesisUtterance('a'); u.volume = 0; u.lang = 'en-US'; speechSynthesis.speak(u); } catch (e) {} }, // iPadは最初のタップ中に一度鳴らすと以後の自動再生が許される
    tap: () => tone(700, 0, .06, 'sine', .08), key: () => tone(1100 + Math.random() * 120, 0, .035, 'square', .025),
    good(combo) { const k = Math.min(combo - 1, 7); [0, 4, 7, 12].forEach((n, i) => { tone(N(n + k), i * .075, .3, 'triangle', .2); tone(N(n + k + 12), i * .075, .22, 'sine', .07); });
      tone(1976, .34, .09, 'square', .06); tone(2637, .42, .45, 'square', .06); noise(.3, .35, .08, 6000); if (combo >= 3) [16, 19, 24].forEach((n, i) => tone(N(n + k), .42 + i * .07, .35, 'triangle', .14)); },
    bad() { tone(294, 0, .16, 'triangle', .14); tone(220, .15, .32, 'triangle', .14); },
    near() { tone(660, 0, .1, 'triangle', .13); tone(620, .12, .18, 'triangle', .13); },
    drum() { [0, .22, .44, .55, .66].forEach((t, i) => { tone(130 + i * 12, t, .24, 'sine', .5, 45); noise(t, .08, .1, 800); }); tone(110, .85, .8, 'sawtooth', .12, 220); noise(.85, .7, .12, 1500); },
    revenge() { noise(0, .18, .3, 1800); tone(1400, 0, .16, 'sawtooth', .14, 180); [0, 0, 0, 5, 9, 12, 9, 12, 17].forEach((n, i) => { tone(N(n - 5), .2 + i * .1, i === 8 ? .9 : .17, 'square', .07); tone(N(n + 7), .2 + i * .1, i === 8 ? 1 : .2, 'triangle', .15); }); noise(1, .9, .13, 5000); },
    fanfare() { [0, 0, 0, 4, 7, 12, 7, 12, 16].forEach((n, i) => { tone(N(n), i * .13, i === 8 ? 1.1 : .2, 'triangle', .2); tone(N(n - 12), i * .13, i === 8 ? 1.1 : .2, 'square', .05); }); noise(1.05, 1, .12, 5000); },
    open() { [0, 4, 7, 11, 14].forEach((n, i) => tone(N(n), i * .06, .4, 'sine', .15)); }, build() { [0, .16, .32].forEach(t => { noise(t, .07, .3, 900); tone(240, t, .07, 'square', .12); }); this.later(() => this.fanfare(), 480); },
    peel: () => { noise(0, .16, .14, 2500); tone(500, .02, .14, 'sine', .1, 1000); }, later: (f, ms) => setTimeout(f, ms),
    say(text, rate = .88) { if (S_.voice === false || !window.speechSynthesis) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/___+/g, '')); u.lang = 'en-US'; u.rate = rate;
      const vs = speechSynthesis.getVoices(), v = vs.find(v => /Samantha|Ava|Allison/.test(v.name)) || vs.find(v => v.lang === 'en-US'); if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) {} }
  };
})();
