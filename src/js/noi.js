// noi.js: luyện nói. Nhận giọng nói (Mic) và chấm xem câu nói khớp câu mẫu tới đâu
'use strict';
const NOIRUT = { "i'm": 'i am', "it's": 'it is', "you're": 'you are', "i'll": 'i will', "that's": 'that is', "don't": 'do not', "can't": 'cannot', "let's": 'let us', "we're": 'we are', "here's": 'here is', "there's": 'there is', "what's": 'what is', "i've": 'i have', "we'll": 'we will', "isn't": 'is not', "doesn't": 'does not', "i'd": 'i would', ok: 'okay' };
// máy hay viết số bằng chữ số: 50,000 -> fifty thousand
const docSo = w => { const n = +w; return n >= 1000 && n % 1000 === 0 && n < 1e6 ? soEn(n / 1000) + ' thousand' : n < 1000 ? soEn(n) : w; };
const tachTu = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/(\d)[.,](?=\d{3}\b)/g, '$1').replace(/₫|đồng|\bvnd\b/g, ' dong ').replace(/[^a-z0-9' ]+/g, ' ').trim().split(/\s+/).filter(Boolean).flatMap(w => (/^\d+$/.test(w) ? docSo(w).replace(/-/g, ' ') : NOIRUT[w] || w.replace(/'/g, '')).split(' '));
// từ nào của câu mẫu có trong lời nói, đúng thứ tự (dãy con chung dài nhất)
function khopTu(a, b) {
  const n = a.length, m = b.length, D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0)), co = Array(n).fill(false);
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = a[i] === b[j] ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
  for (let i = 0, j = 0; i < n && j < m;) if (a[i] === b[j]) { co[i] = true; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++;
  return co;
}
// chấm một câu: ti = phần từ nói đúng, tu = từng từ hiện trên màn hình kèm đúng/thiếu
function chamNoi(mau, noi) {
  const W = mau.split(' '), T = W.map(tachTu), co = khopTu(T.flat(), tachTu(noi)); let i = 0;
  return { ti: co.filter(Boolean).length / Math.max(1, co.length), tu: W.map((w, q) => [w, T[q].map(() => co[i++]).every(Boolean)]) };
}
// người chơi vừa nói câu nào trong các lựa chọn? -1 khi chưa rõ, để không trừ điểm oan
function chonNoi(L, noi) {
  const b = tachTu(noi), d = L.map((c, i) => { const a = tachTu(c); return [2 * khopTu(a, b).filter(Boolean).length / Math.max(1, a.length + b.length), i]; }).sort((x, y) => y[0] - x[0]);
  return d[0] && d[0][0] >= .6 && (d.length < 2 || d[0][0] - d[1][0] >= .12) ? d[0][1] : -1;
}

// ---------- Micro: dictation của claude.ai trước, rồi SpeechRecognition của trình duyệt ----------
const Mic = {
  mode: '', on: false, lan: 0,
  // dùng được trong cuốc: SpeechRecognition phải thử thành công một lần trước, vì lúc cấp quyền trang bị tải lại
  get san() { return !!this.mode && !!Save.d.set.noi && (this.mode === 'dic' || !!Save.d.set.mic); },
  async init() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (SR) { this.SR = SR; this.mode = 'web'; }
    try {
      const d = await window.claude?.use?.('dictation'); if (!d) return; this.d = d; if (!this.on) this.mode = 'dic';
      d.onPartial(({ text }) => { if (this.on && this.may === 'dic') { this.doan = text; this.tam(); } });
      d.onFinal(({ text }) => { if (this.on && this.may === 'dic') { this.chu += ' ' + text; this.doan = ''; this.tam(); } });
      d.onState(({ state, reason }) => { if (state === 'idle' && this.on && this.may === 'dic' && !this.dangDung) this.het(['stopped', 'viewer_stopped', undefined].includes(reason) ? '' : reason); });
    } catch { }
  },
  get loiNoi() { return (this.chu + ' ' + this.doan).trim(); },
  tam() { const t = this.loiNoi; this.cb.tam?.(t); if (t && this.cb.du?.(t)) this.stop(); },
  // phải gọi thẳng từ cú bấm. cb: tam(chữ tạm), du(chữ) => đủ rồi thì dừng, xong(chữ, lỗi)
  start(cb) {
    this.cancel(); Voice.stop(); Au.setDuck(.08); const id = ++this.lan; this.cb = cb; this.chu = this.doan = ''; this.on = true; this.dangDung = false; this.may = this.mode; this.gio = setTimeout(() => this.stop(), (cb.giay || 15) * 1000);
    if (this.may === 'dic') { let p; try { p = this.d.start(); } catch (e) { p = Promise.reject(e); } Promise.resolve(p).catch(e => { if (id !== this.lan) return; const c = e?.code || 'unknown'; if (c === 'not_granted') this.mode = ''; this.het(c); }); return; }
    const r = this.r = new this.SR(); r.lang = 'en-US'; r.interimResults = true; r.continuous = !!cb.giay; let loi = '';
    r.onresult = e => { if (id !== this.lan) return; this.chu = this.doan = ''; for (const x of e.results) if (x.isFinal) this.chu += ' ' + x[0].transcript; else this.doan += ' ' + x[0].transcript; if (!Save.d.set.mic) { Save.d.set.mic = 1; Save.put(); } this.tam(); };
    r.onerror = e => { loi = e.error; if (loi === 'not-allowed' && id === this.lan) { Save.d.set.mic = 0; Save.put(); } }; r.onend = () => { if (id === this.lan) this.het(loi === 'no-speech' ? '' : loi); };
    try { r.start(); } catch (e) { this.het(e.name); }
  },
  async stop() { if (!this.on || this.dangDung) return; const id = this.lan; this.dangDung = true; if (this.may === 'dic') { try { await this.d.stop(); } catch { } if (id === this.lan) this.het(''); } else { this.r.stop(); setTimeout(() => { if (id === this.lan) this.het(''); }, 2500); } },
  het(loi) { if (!this.on) return; this.on = false; this.lan++; clearTimeout(this.gio); Au.setDuck(1); const t = this.loiNoi; this.cb.xong?.(t, t ? '' : loi); },
  cancel() { if (!this.on) return; this.on = false; this.lan++; clearTimeout(this.gio); Au.setDuck(1); try { this.may === 'dic' ? this.d.stop()?.catch?.(() => { }) : this.r.abort(); } catch { } },
  loi(c) { return { not_granted: 'Bạn chưa cho phép dùng micro.', 'not-allowed': 'Micro chưa được phép. Nếu trang vừa tải lại, bấm nói lần nữa.', dismissed: 'Bạn đã đóng bảng hỏi quyền. Bấm nói để thử lại.', 'audio-capture': 'Không tìm thấy micro.', network: 'Mất mạng khi nhận giọng nói.' }[c] || (c ? 'Micro gặp lỗi, thử lại nhé.' : 'Chưa nghe được gì. Nói to hơn một chút nhé.'); }
};

const MICSVG = '<svg viewBox="0 0 24 24" class="loa"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11q0 7 7 7t7-7M12 18v3" fill="none"/></svg>';
const NOIUI = {
  // trong cuốc: nói một trong các câu trả lời thay vì bấm chọn
  noi() {
    const T = G.ride?.task, b = $('#cho .mic'); if (!b || !T || T.done) return; if (Mic.on) return void Mic.stop(); const chu = t => { const s = $('#cho .mic span'); if (s) s.textContent = t; }, L = T.o.map(x => x.en);
    b.classList.add('nghe'); chu('Đang nghe, nói một câu ở trên...');
    Mic.start({ tam: t => chu(t), du: t => L.some(c => chamNoi(c, t).ti === 1), xong: (t, loi) => {
      if (G.ride?.task !== T || T.done) return; $('#cho .mic')?.classList.remove('nghe'); const i = t ? chonNoi(L, t) : -1; if (i < 0) return chu(t ? `Nghe được “${t}”. Nói lại rõ hơn nhé.` : Mic.loi(loi));
      if (T.o[i].ok) G.ride.noi = (G.ride.noi || 0) + 1; G.answer(i);
    } });
  },
  // màn luyện nói: 5 câu của tài xế, chấm từng từ
  luyenNoi(done) {
    const Q = Object.values(ITEMS).filter(i => i.g === 'noi' || (i.g === 'chuyen' && Save.d.it[i.id])).map(i => [i, weak(i.id) + Math.random() * .8]).sort((a, b) => b[1] - a[1]).slice(0, 5).map(q => q[0]), kq = []; let n = 0;
    const ask = () => {
      if (n >= Q.length) { Save.put(); const dat = kq.filter(x => x.ti >= .75).length; Au.p(dat > 3 ? 'win' : 'good'); return this.show('quiz', `<div class="bang rong on5"><h1>Khách hiểu ${dat}/${Q.length} câu</h1><p>${!kq.length ? 'Chưa nói câu nào. Lần sau thử lại nhé.' : dat === Q.length ? 'Nói rất rõ. Thử nói luôn khi khách bắt chuyện trong cuốc xe nhé.' : 'Nghe lại câu mẫu, để ý âm cuối, rồi nói chậm từng cụm.'}</p><div class="muc">${kq.map((x, i) => `<div class="dong cau ${x.ti >= .75 ? 'dung' : 'sai'}"><button class="nghe" data-a="n:${i}" aria-label="Nghe câu mẫu">${LOA}</button><div><b lang="en">${esc(x.it.ex)}</b><span>${esc(x.it.exv)}</span></div><em>${Math.round(x.ti * 100)}% từ</em></div>`).join('')}</div><div class="hang"><button class="nut phu" data-a="xong">Quay lại</button><button class="nut" data-a="nua" data-auto>Nói 5 câu nữa</button></div></div>`, { dim: 1, back: done, act: a => { if (a.startsWith('n:')) { Voice.say(kq[+a.slice(2)].it.ex, 'emma'); return true; } a === 'nua' ? this.luyenNoi(done) : done(); } }); }
      const it = Q[n], who = it.g === 'chuyen' ? it.id.split('.')[1] : 'emma'; let tot = -1, lan = 0; const nut = (t, on) => { const b = $('[data-a="noi"]'); if (!b) return; b.classList.toggle('nghe', !!on); $('b', b).textContent = t; }, dap = (b, s, c) => { const e = $('.dap'); if (e) e.innerHTML = `<b class="${c}">${esc(b)}</b><small>${esc(s)}</small>`; };
      const roi = () => { if (tot >= 0) { kq.push({ it, ti: tot }); learn(it.id, tot >= .75, lan === 1); } n++; ask(); return true; };
      const noi = () => {
        if (Mic.on) { Mic.stop(); return true; } if (!Mic.mode) { dap('Micro không dùng được ở đây', 'Mở game bằng Chrome hoặc Edge trên máy tính rồi thử lại.', 'sg'); return true; }
        nut('Đang nghe, bấm khi nói xong', 1); dap('...', '', ''); Mic.start({ tam: t => dap('...', t, ''), du: t => chamNoi(it.ex, t).ti === 1, xong: (t, loi) => {
          nut('Nói lại'); if (!t) { if (!Mic.mode) nut('Không có micro'); return dap('Chưa nghe được', Mic.loi(loi), 'sg'); }
          const k = chamNoi(it.ex, t), ok = k.ti >= .75; lan++; tot = Math.max(tot, k.ti); $('.cauen').innerHTML = k.tu.map(([w, c]) => `<span class="${c ? 'co' : 'thieu'}">${esc(w)}</span>`).join(' '); dap(k.ti === 1 ? 'Chuẩn từng từ!' : ok ? 'Khách hiểu rồi!' : 'Chưa rõ lắm', `Máy nghe được: “${t}”`, ok ? 'dg' : 'sg'); Au.p(ok ? 'good' : 'no'); const b = $('[data-a="tiep"]'); b.textContent = 'Câu tiếp'; if (ok) b.focus();
        } }); return true;
      };
      this.show('quiz', `<div class="bang rong on5 noi5"><h1>Câu ${n + 1}/${Q.length}: nói câu này</h1><p><b lang="en">${esc(it.en)}</b> ${esc(it.vi)}</p><p class="cauen" lang="en">${esc(it.ex)}</p><p class="nho">${esc(it.exv)}</p><div class="hang trai"><button class="nghelon mic" data-a="noi" data-auto>${MICSVG}<b>Bấm để nói</b></button><button class="nghelon" data-a="mau">${LOA}<b>Nghe câu mẫu</b></button></div><p class="dap" role="status"></p><div class="hang"><button class="nut phu" data-a="thoi">Thôi</button><button class="nut" data-a="tiep">Bỏ qua</button></div></div>`, { dim: 1, back: done, act: a => { if (a === 'noi') return noi(); if (a === 'mau') { if (!Mic.on) Voice.say(it.ex, 'emma', lan > 0); return true; } if (a === 'tiep') return roi(); Save.put(); done(); } });
    }; ask();
  }
};
