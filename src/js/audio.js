// audio.js: nhạc, tiếng xe, tiếng phố (tạo bằng mã) và giọng đọc tiếng Anh
'use strict';
const Au = {
  ok: false, mus: .5, sfx: .9, duck: 1,
  init() {
    if (this.ok) { if (this.c.state === 'suspended') this.c.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const c = this.c = new A(); this.ok = true; const cp = c.createDynamicsCompressor(); cp.threshold.value = -12; cp.ratio.value = 6; cp.connect(c.destination); const g = v => { const n = c.createGain(); n.gain.value = v; n.connect(cp); return n; };
    this.gS = g(this.sfx); this.gM = g(this.mus * .55); this.gA = g(this.sfx * .5);
    const L = c.sampleRate * 2, b = this.nz = c.createBuffer(1, L, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < L; i++) d[i] = Math.random() * 2 - 1;
    // máy xe: hai dao động răng cưa qua lọc
    const f = this.eF = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 300; f.Q.value = 2; const eg = this.eG = c.createGain(); eg.gain.value = 0; this.eO = [1, 1.5, .5].map((k, i) => { const o = c.createOscillator(); o.type = i === 1 ? 'square' : 'sawtooth'; o.frequency.value = 40 * k; const q = c.createGain(); q.gain.value = [.5, .18, .5][i]; o.connect(q).connect(f); o.start(); o.k = k; return o; }); f.connect(eg).connect(this.gS);
    const w = c.createBufferSource(); w.buffer = b; w.loop = true; const wf = c.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 700; wf.Q.value = .5; this.wG = c.createGain(); this.wG.gain.value = 0; w.connect(wf).connect(this.wG).connect(this.gS); w.start();
    const a = c.createBufferSource(); a.buffer = b; a.loop = true; a.playbackRate.value = .5; const af = c.createBiquadFilter(); af.type = 'lowpass'; af.frequency.value = 420; const ag = c.createGain(); ag.gain.value = .11; a.connect(af).connect(ag).connect(this.gA); a.start();
    this.nt = c.currentTime + .1; this.st = 0; this.am = 3; setInterval(() => this.seq(), 60); this.mua(this.mv || 0);
  },
  mua(v) { this.mv = v; if (!this.ok) return; const c = this.c; if (!this.rG) { const s = c.createBufferSource(), f = c.createBiquadFilter(); s.buffer = this.nz; s.loop = true; f.type = 'highpass'; f.frequency.value = 1500; this.rG = c.createGain(); this.rG.gain.value = 0; s.connect(f).connect(this.rG).connect(this.gA); s.start(); } this.rG.gain.setTargetAtTime(v * .16, c.currentTime, .4); },
  vol(k, v) { this[k] = v; if (!this.ok) return; this.gM.gain.setTargetAtTime(this.mus * .55 * this.duck, this.c.currentTime, .1); this.gS.gain.value = this.sfx; this.gA.gain.value = this.sfx * .5; },
  setDuck(v) { this.duck = v; if (this.ok) this.gM.gain.setTargetAtTime(this.mus * .55 * v, this.c.currentTime, .15); },
  tone(f, t, d, v, type = 'sine', out, f2) { const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(out || this.gS); o.start(t); o.stop(t + d + .02); },
  noise(t, d, v, fq, type = 'bandpass', q = 1, out) { const c = this.c, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nz; f.type = type; f.frequency.value = fq; f.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(f).connect(g).connect(out || this.gS); s.start(t, Math.random()); s.stop(t + d + .02); },
  pluck(f, t, v, out) { this.tone(f, t, .9, v, 'triangle', out); this.tone(f * 2, t, .35, v * .35, 'sine', out); this.noise(t, .02, v * .25, 2500, 'highpass', .5, out); },
  // hiệu ứng
  p(n, a = 1) {
    if (!this.ok || this.c.state !== 'running') return; const t = this.c.currentTime, T = this.tone.bind(this);
    if (n === 'ui') T(660, t, .07, .1, 'triangle'); else if (n === 'ok') { T(523, t, .12, .14, 'triangle'); T(784, t + .07, .18, .14, 'triangle'); } else if (n === 'no') { T(220, t, .16, .16, 'square'); T(165, t + .1, .22, .14, 'square'); }
    else if (n === 'good') [659, 784, 1047].forEach((f, i) => T(f, t + i * .075, .3, .15, 'triangle')); else if (n === 'coin') { T(988, t, .08, .16, 'square'); T(1319, t + .07, .35, .13, 'square'); }
    else if (n === 'star') { T(880 + a * 160, t, .5, .16, 'triangle'); T(1760 + a * 320, t, .4, .07); } else if (n === 'win') [523, 659, 784, 1047, 1319].forEach((f, i) => { this.pluck(f, t + i * .11, .22, this.gS); });
    else if (n === 'horn') { const h = Save.d.use.horn; if (h === 'horn.vit') { T(620, t, .1, .2, 'sawtooth', null, 300); T(560, t + .13, .16, .2, 'sawtooth', null, 240); } else if (h === 'horn.nhac') [784, 988, 1175, 988, 1175].forEach((f, i) => T(f, t + i * .1, .12, .12, 'square')); else if (h === 'horn.tau') { T(233, t, .7, .18, 'sawtooth'); T(294, t, .7, .15, 'sawtooth'); T(349, t, .7, .12, 'sawtooth'); } else { T(494, t, .16, .16, 'square'); T(622, t, .16, .12, 'square'); T(494, t + .2, .22, .16, 'square'); T(622, t + .2, .22, .12, 'square'); } }
    else if (n === 'crash') { this.noise(t, .3, .5 * a, 400, 'lowpass'); T(140, t, .25, .35 * a, 'sine', null, 50); this.noise(t + .03, .2, .2 * a, 3000); } else if (n === 'bip') { const f = 400 + Math.random() * 190; T(f, t, .1, .07 * a, 'square'); T(f * 1.26, t, .1, .05 * a, 'square'); if (Math.random() < .5) { T(f, t + .15, .13, .07 * a, 'square'); T(f * 1.26, t + .15, .13, .05 * a, 'square'); } } else if (n === 'chuong') { T(1245, t, .4, .07, 'triangle'); T(1870, t, .25, .03); } else if (n === 'tau') for (const [d, l] of [[0, .9], [1.15, 1.6]]) [277, 349, 415].forEach(f => T(f, t + d, l, .07, 'sawtooth')); else if (n === 'sam') { this.noise(t, 2.6, .42, 130, 'lowpass', .6); this.noise(t + .25, 1.7, .24, 260, 'lowpass', .5); } else if (n === 'brake') this.noise(t, .25, .1 * a, 2600, 'bandpass', 8); else if (n === 'hop') T(300, t, .12, .1, 'sine', null, 500);
    else if (n === 'cam') { this.noise(t, .04, .3, 4000, 'highpass'); this.noise(t + .09, .05, .22, 2500, 'highpass'); } else if (n === 'whoosh') this.noise(t, .4, .14, 900, 'bandpass', .7);
  },
  engine(v, th, on) { if (!this.ok) return; const t = this.c.currentTime, g = (v % 4.6) / 4.6, r = on ? 38 + v * 3.2 + g * 26 + th * 14 : 30; for (const o of this.eO) o.frequency.setTargetAtTime(r * o.k * 1.6, t, .05); this.eF.frequency.setTargetAtTime(240 + v * 55 + th * 420, t, .06); this.eG.gain.setTargetAtTime(on ? .055 + th * .05 : 0, t, .08); this.wG.gain.setTargetAtTime(on ? v * v * .0009 : 0, t, .1); },
  // nhạc nền: bossa nhẹ, tiến trình bốn hợp âm, giai điệu ngũ cung ngẫu hứng
  seq() {
    if (this.c.state !== 'running') return; const c = this.c, bpm = this.fast ? 112 : 92, s16 = 60 / bpm / 4, CH = [[50, 57, 60, 64, 69], [43, 53, 59, 64, 69], [48, 55, 59, 64, 67], [45, 55, 61, 64, 70]], F = m => 440 * 2 ** ((m - 69) / 12), P = [62, 64, 67, 69, 72, 74, 76, 79];
    while (this.nt < c.currentTime + .25) {
      const t = this.nt + (this.st % 2 ? s16 * .16 : 0), b = this.st % 16, bar = this.st / 16 | 0, h = CH[bar % 4], g = this.gM; if (b === 0 || b === 6 || b === 8 || b === 14) this.tone(F(h[0] - (b === 6 || b === 14 ? 5 : 0)), t, .42, .3, 'triangle', g); if ([0, 3, 6, 10, 13].includes(b)) h.slice(1).forEach((m, i) => this.pluck(F(m), t + i * .008, .05, g));
      if (b % 2 === 0) this.noise(t, .035, b % 4 ? .05 : .025, 7500, 'highpass', 1, g); if ([3, 6, 12].includes(b)) this.noise(t, .05, .09, 1900, 'bandpass', 6, g); if (b === 0 || b === 10) this.tone(105, t, .16, .35, 'sine', g, 46);
      if (bar % 8 > 1 && [0, 2, 3, 5, 8, 10, 11, 14].includes(b) && Math.random() < .5) { this.am = clamp(this.am + (Math.random() * 5 | 0) - 2, 0, 7); this.pluck(F(P[this.am] + (bar % 4 === 3 && P[this.am] === 60 ? 1 : 0)), t, .085, g); }
      this.nt += s16; this.st++;
    }
    if (Math.random() < .006 * (this.hd || 1)) { const t = c.currentTime, f = 380 + Math.random() * 200, v = .02 + Math.random() * .03; this.tone(f, t, .14, v, 'square', this.gA); if (Math.random() < .6) this.tone(f, t + .2, .18, v, 'square', this.gA); }
  }
};

// ---------- Giọng đọc: Claude trước, rồi giọng của trình duyệt, cuối cùng là chữ ----------
const Voice = {
  mode: 'text', cur: 0, busy: false, ms: {}, lag: 0,
  async init() {
    const ss = window.speechSynthesis; if (ss) { const f = () => { this.vs = ss.getVoices().filter(v => /^en/i.test(v.lang)); if (this.vs.length && this.mode === 'text') this.mode = 'web'; }; f(); ss.addEventListener?.('voiceschanged', f); }
    try { const t = await window.claude?.use?.('tts'); if (t) { this.t = t; this.mode = 'claude'; t.onState?.(({ state }) => { if (state === 'speaking' && this.t0) { this.lag = (performance.now() - this.t0) / 1000; this.t0 = 0; } }); } } catch { }
  },
  stop() { this.cur++; this.busy = false; try { this.t?.stop(); } catch { } try { speechSynthesis.cancel(); } catch { } Au.setDuck(1); },
  // trả về khi đọc xong. slow: đọc chậm
  async say(text, who, slow) {
    const wait = ms => new Promise(r => setTimeout(r, ms)), id = ++this.cur, p = PX[who] || { voice: 'airy', rate: .95 }, est = 700 + text.length * 62; const rate = clamp(p.rate * (Save.d.set.rate || 1) * Hoc.toc() * (slow ? .72 : 1), .65, 1.5); this.busy = true; Au.setDuck(.3); const t1 = performance.now(), end = async () => { const left = est * .8 / rate - (performance.now() - t1); if (left > 0 && id === this.cur) await wait(left); if (id === this.cur) { this.busy = false; Au.setDuck(1); } };
    if (window.XO?.mute) { this.busy = false; return; }
    if (this.mode === 'claude') { try { this.t0 = performance.now(); await Promise.race([this.t.speak(text, { voice: p.voice, rate, language: 'en' }), wait(est * 2.5 + 5000)]); await end(); return; } catch (e) { if (id !== this.cur) return; if (e?.code === 'not_granted') this.mode = this.vs?.length ? 'web' : 'text'; else if (e?.code !== 'rate_limited' && e?.code !== 'busy') { end(); return; } } }
    if (this.vs?.length) { await new Promise(res => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); const ks = Object.keys(PX), i = Math.max(0, ks.indexOf(who)), pref = this.vs.filter(v => /natural|online|google|samantha|daniel/i.test(v.name)), L = pref.length ? pref : this.vs; const gi = { emma: 'en-AU', brown: 'en-GB', sofia: 'en-US', jack: 'en-US', priya: 'en-IN', olu: 'en-GB', marie: 'en-GB' }[who], V = gi && L.filter(v => v.lang.replace('_', '-') === gi); u.voice = V?.length ? V[i % V.length] : L[i % L.length]; u.lang = u.voice.lang; u.rate = rate; u.pitch = [1.15, .8, 1, 1.2, .85, 1.1, .75, 1.05][i] || 1; u.onend = u.onerror = res; speechSynthesis.speak(u); setTimeout(res, est * 2.2 + 2500); } catch { res(); } }); await end(); return; }
    await wait(est); await end();
  }
};
