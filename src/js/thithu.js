// thithu.js: thi thử bản ngắn. Hai bài nghe, hai bài đọc, rồi phần nói tự đánh giá. Nghỉ giữa chừng vẫn làm tiếp được
'use strict';
// giây cho cả phần nghe và cả phần đọc; mỗi câu nói có đồng hồ riêng của Mini
const THU_GIO = { nghe: 600, doc: 1200 };
const DANG = { dien: 'Điền từ', tfng: 'True / False / Not Given', abc: 'Chọn đáp án', noi: 'Nối ý' };

// cách làm từng dạng câu, hiện ở màn kết quả
const MEO = { dien: 'Đọc câu có chỗ trống trước, đoán đó là con số, danh từ hay tính từ, rồi mới nghe hoặc tìm trong bài.', tfng: 'False là bài nói ngược lại. Not Given là bài không hề nhắc tới. Đừng dùng hiểu biết riêng để đoán.', abc: 'Đáp án sai thường lặp lại một từ có trong bài. Hãy tìm lựa chọn nói cùng ý bằng từ khác.', noi: 'Gạch chân ý chính của từng đoạn trước, rồi mới nối.' };

const ThiThu = {
  dang: false, lan: 0, tin: '',
  // đề đang làm dở, null nếu không có hoặc bản lưu hỏng
  get T() { const t = Save.d.thu; return laO(t) && Array.isArray(t.bai) && t.bai.length === 4 && t.bai.every((id, i) => BAI.some(b => b.id === id && b.loai === (i < 2 ? 'nghe' : 'doc'))) && Array.isArray(t.tl) && t.tl.length === 4 && t.tl.every(Array.isArray) && Array.isArray(t.xao) && Array.isArray(t.kqn) && KICH.caphe.some(k => k.id === t.p1) && KICH.caphe.some(k => k.id === 'p3-' + t.the) ? t : null; },
  get lichSu() { return Array.isArray(Save.d.thuKq) ? Save.d.thuKq.filter(laO) : []; },
  bai(i) { return BAI.find(b => b.id === this.T.bai[i]); },
  // ra đề mới, tránh các bài của đề vừa làm hoặc vừa bỏ
  tao(gd = giaiDoan()) {
    const cu = new Set([...(this.lichSu.at(-1)?.bai || []), ...(this.T?.bai || [])]), noiCu = [this.lichSu.at(-1)?.the, this.T?.the];
    const chon = loai => { const [a, ...L] = tron(BAI.filter(b => b.loai === loai && b.gd <= gd && !cu.has(b.id))).sort((x, y) => y.gd - x.gd); return [a, pick(L)]; }; // một bài mới nhất, một bài bất kỳ
    const bai = [...chon('nghe'), ...chon('doc')], the = pick(KICH.caphe.filter(k => k.p === 3 && k.gd <= gd && !noiCu.includes(k.the))).the, p1 = pick(KICH.caphe.filter(k => k.p === 1)).id;
    return Save.d.thu = { id: Date.now(), gd, cau: 0, con: THU_GIO.nghe, bai: bai.map(b => b.id), tl: bai.map(b => b.hoi.map(() => null)), xao: bai.map(b => b.hoi.map(h => h.a ? (h.k === 'abc' ? tron(h.a.map((_, i) => i)) : h.a.map((_, i) => i)) : null)), phat: 0, het: false, the, p1, kqn: [] };
  },
  // ghi ngay vào máy; không đẩy lên mạng mỗi giây
  luuMay() { Save.d.t = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(Save.d)); } catch { } },
  tich() { const T = this.T; if (!T || T.cau > 3 || UI.sc?.id !== 'thithu') return this.ngung(); T.con--; if (T.con % 2 === 0) this.luuMay(); const e = $('.gio b'); if (e) e.textContent = this.gio(); if (T.con <= 0) this.hetGio(); },
  gio() { const c = Math.max(0, this.T.con); return `${c / 60 | 0}:${String(c % 60).padStart(2, '0')}`; },
  ngung() { clearInterval(this.dongHo); this.dongHo = null; },
  tatTieng() { this.lan++; this.dang = false; Voice.stop(); },
  hetGio() { const T = this.T; this.tatTieng(); this.tin = T.cau < 2 ? 'Hết giờ phần nghe, game đã nộp giúp bạn.' : 'Hết giờ phần đọc, game đã nộp giúp bạn.'; this.sang(T.cau < 2 ? 2 : 4); },
  sang(n) { const T = this.T; this.nhac = false; if (n === 2) T.con = THU_GIO.doc; T.cau = n; T.phat = 0; T.het = false; Save.put(); this.tiep(); },
  // vào đúng chỗ đang dở
  tiep() { const T = this.T; if (!T) return UI.manThu(); this.ngung(); if (T.cau > 3) { const con = this.buocNoi().length; return con ? UI.thuNoi() : this.ket(); } UI.thuBai(); this.dongHo = setInterval(() => this.tich(), 1000); },
  nghi() { this.ngung(); this.tatTieng(); this.tin = ''; Save.put(); UI.manThu(); },
  async phat() {
    const T = this.T, i = T.cau, B = this.bai(i); if (this.dang || T.het) return; this.dang = true; const lan = ++this.lan; UI.thuMay();
    while (T.phat < B.cau.length) { const c = B.cau[T.phat], doc = Voice.say(c[0], c[2] || 'brown'), id = Voice.cur; await doc; if (this.lan !== lan) return; if (Voice.cur !== id) { this.dang = false; return UI.thuMay(); } T.phat++; UI.thuMay(); }
    this.dang = false; T.het = true; this.luuMay(); UI.thuMay();
  },
  // các câu nói còn lại: ba câu Part 1, một thẻ Part 2, ba câu Part 3 cùng chủ đề
  buocNoi() {
    const T = this.T, K = KICH.caphe, a = K.find(k => k.id === T.p1), c = K.find(k => k.id === 'p3-' + T.the), t = K.find(k => k.p === 2 && k.id === T.the), q = { k: 'noidai', ai: 'brown', its: [] };
    return [...a.q.slice(0, 3).map((x, i) => ({ ...q, p: 1, en: x.en, vi: x.vi, h: `Phần 1, câu ${i + 1}/3: ${a.ten}`, de: x.en, goi: [], chuanBi: 0, noi: 30, mau: x.mau, cum: x.cum })),
      { ...q, p: 2, en: t.de, vi: t.vi, h: `Phần 2: ${t.ten}`, de: t.de, goi: t.goi, chuanBi: 60, noi: 120, mau: t.mau, cum: t.cum },
      ...c.q.slice(0, 3).map((x, i) => ({ ...q, p: 3, en: x.en, vi: x.vi, h: `Phần 3, câu ${i + 1}/3: ${c.ten}`, de: x.en, goi: [], chuanBi: 0, noi: 60, mau: x.mau, cum: x.khung }))].slice(Math.max(0, T.cau - 4));
  },
  noi() { UI.wipe(() => Mini.choi('thunoi', { xong: () => UI.manThu(), khiNoi: (P, tk) => { const T = this.T; if (!T) return; T.kqn.push({ tu: P.soTu, kiem: (tk || []).filter(Boolean).length, n: (tk || []).length }); T.cau++; Save.put(); } })); },
  // chấm phần nghe và đọc; phần nói chỉ cộng số ô tự đánh dấu
  cham() {
    const T = this.T, R = { nghe: [0, 0], doc: [0, 0], dang: {}, sai: [] };
    T.bai.forEach((_, i) => { const b = this.bai(i); b.hoi.forEach((h, j) => { const ok = chamHoi(h, T.tl[i][j]), k = b.loai + ':' + h.k; R[b.loai][1]++; (R.dang[k] = R.dang[k] || [0, 0])[1]++; if (ok) { R[b.loai][0]++; R.dang[k][0]++; } else R.sai.push({ b, h, v: T.tl[i][j] }); }); });
    // dạng yếu nhất: tỉ lệ đúng thấp nhất, bằng nhau thì lấy dạng sai nhiều câu hơn
    R.yeu = Object.entries(R.dang).filter(([, [d, n]]) => d < n).sort(([, a], [, b]) => a[0] / a[1] - b[0] / b[1] || (b[1] - b[0]) - (a[1] - a[0]))[0]?.[0] || '';
    R.noi = T.kqn.length ? [T.kqn.reduce((s, x) => s + x.kiem, 0), T.kqn.reduce((s, x) => s + x.n, 0), T.kqn.reduce((s, x) => s + x.tu, 0)] : null; return R;
  },
  ket() {
    this.ngung(); const T = this.T, R = this.cham(); Save.d.thuKq = [...this.lichSu, { d: homNay(), gd: T.gd, nghe: R.nghe, doc: R.doc, noi: R.noi, yeu: R.yeu, bai: T.bai, the: T.the }].slice(-10); Save.d.thu = null; Save.put(); Au.p('win'); UI.thuKq(R);
  }
};
addEventListener('pagehide', () => { if (ThiThu.dongHo && ThiThu.T) ThiThu.luuMay(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && ThiThu.dongHo && ThiThu.T) { Save.put(); if (ThiThu.dang) { ThiThu.tatTieng(); UI.thuMay(); } } });

Mini.dk('thunoi', { ten: 'Thi thử, phần nói', hoc: 1, gd: 4, nv: 'brown', tao: () => ({ nv: 'brown', buoc: ThiThu.buocNoi() }), xong() { ThiThu.ket(); } });

const THUUI = {
  manThu() {
    G.view = 'menu'; const T = ThiThu.T, mo = giaiDoan() >= 4, L = ThiThu.lichSu.slice(-5).reverse(), ngay = d => String(d).split('-').reverse().slice(0, 2).join('/'), o = a => a ? `${a[0]}/${a[1]}` : 'bỏ qua';
    this.show('thithu', `<div class="bang rong"><h1>Thi thử</h1><p>Bản rút gọn: 2 bài nghe (10 phút), 2 bài đọc (20 phút) và 7 câu nói. Bài thi thật dài hơn nhiều: 4 phần nghe, 3 bài đọc, có cả phần viết.</p><p class="nho">Kết quả là số câu đúng, không phải điểm IELTS.</p>${!mo ? `<p><b>Cần ${BANG[3].n} để thi thử.</b> Bài nghe và bài đọc bắt đầu từ giai đoạn 4.</p>` : T ? `<p class="moi">Bạn đang làm dở: <b>${T.cau < 2 ? `bài nghe ${T.cau + 1}/2` : T.cau < 4 ? `bài đọc ${T.cau - 1}/2` : `phần nói, còn ${7 - (T.cau - 4)} câu`}</b>${T.cau < 4 ? `, còn ${ThiThu.gio()}` : ''}.</p>` : ''}${L.length ? `<h2>Những lần gần đây</h2><table class="lsu"><thead><tr><th>Ngày</th><th>Nghe</th><th>Đọc</th><th>Nói (tự chấm)</th></tr></thead><tbody>${L.map(x => `<tr><td>${esc(ngay(x.d))}</td><td>${o(x.nghe)}</td><td>${o(x.doc)}</td><td>${o(x.noi)}</td></tr>`).join('')}</tbody></table>` : ''}<p class="dap" role="status"></p><div class="hang"><button class="nut phu" data-a="ve" ${mo ? '' : 'data-auto'}>Quay lại</button>${mo ? T ? '<button class="nut phu" data-a="moi">Làm đề khác</button><button class="nut" data-a="tiep" data-auto>Làm tiếp</button>' : '<button class="nut" data-a="moi" data-auto>Bắt đầu thi</button>' : ''}</div></div>`, { dim: 1, back: () => this.phoPhuong(), act: a => {
      if (a === 've') return this.phoPhuong(); if (a === 'tiep') return ThiThu.tiep();
      if (a === 'moi') { if (T && !this.sc.chac) { this.sc.chac = 1; $('.dap').innerHTML = '<b class="sg">Đề đang làm dở sẽ bị bỏ.</b><small>Bấm lần nữa nếu chắc chắn.</small>'; return true; } ThiThu.tao(); Save.put(); return ThiThu.tiep(); } } });
  },
  thuBai() {
    const T = ThiThu.T, i = T.cau, B = ThiThu.bai(i), nghe = i < 2, x = T.tl[i], tin = ThiThu.tin; ThiThu.tin = '';
    const nut = (j, v, t) => { const c = x[j] !== null && String(x[j]) === String(v); return `<button data-a="q:${j}:${v}" aria-pressed="${c}" class="${c ? 'on' : ''}">${esc(t)}</button>`; };
    this.show('thithu', `<div class="bang rong nhom"><p class="gio">Phần ${nghe ? 'nghe' : 'đọc'}, bài ${i % 2 + 1}/2. Còn <b>${ThiThu.gio()}</b></p>${tin ? `<p class="moi">${tin}</p>` : ''}<h2>${esc(B.ten)}</h2><div class="haicot"><div class="cotbai">${nghe ? '<div class="may"></div>' : `<div class="baidoc" lang="en" tabindex="0" role="region" aria-label="Bài đọc">${B.cau.map(c => esc(c[0])).join(' ')}</div>`}</div><ol class="hoi">${B.hoi.map((h, j) => `<li><p lang="en">${esc(h.h).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</p>${h.k === 'dien' ? `<input type="text" data-q="${j}" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Đáp án câu ${j + 1}" value="${esc(x[j] || '')}">` : `<div class="lc ${h.k === 'tfng' ? 'ba' : ''}" lang="en">${h.k === 'tfng' ? ['T', 'F', 'NG'].map(v => nut(j, v, TFNG[v])).join('') : (T.xao[i][j] || h.a.map((_, n) => n)).map(n => nut(j, n, h.a[n])).join('')}</div>`}</li>`).join('')}</ol></div><p class="dap" role="status"></p><div class="hang"><button class="nut phu" data-a="nghi">Nghỉ, làm sau</button>${i === 3 ? '<button class="nut phu" data-a="lui">Về bài trước</button>' : ''}<button class="nut" data-a="tiep" ${nghe ? '' : 'data-auto'}>${i === 1 ? 'Nộp phần nghe' : i === 3 ? 'Nộp phần đọc' : 'Bài kế tiếp'}</button></div></div>`, { back: () => ThiThu.nghi(), act: a => {
      const [k, j, v] = a.split(':'); if (a === 'nghi') return ThiThu.nghi(); if (a === 'phat') { ThiThu.phat(); return true; } if (a === 'lui') { T.cau = 2; Save.put(); return ThiThu.tiep(); }
      if (k === 'q') { x[+j] = B.hoi[+j].k === 'tfng' ? v : +v; $$(`[data-a^="q:${j}:"]`).forEach(e => { const on = e.dataset.a === a; e.classList.toggle('on', on); e.setAttribute('aria-pressed', on); }); ThiThu.luuMay(); Au.p('ui'); return true; }
      if (a === 'tiep') { const con = x.filter(t => t === null || t === '').length, chua = nghe && !T.het; if ((con || chua) && !ThiThu.nhac) { ThiThu.nhac = true; $('.dap').innerHTML = `<b class="sg">${chua ? 'Bạn chưa nghe hết bài' : `Còn ${con} câu trống`}.</b><small>Bấm lần nữa nếu muốn đi tiếp${nghe ? '. Phần nghe không quay lại được' : ''}.</small>`; return true; } ThiThu.tatTieng(); ThiThu.sang(i + 1); }
    } });
    $$('.nhom input').forEach(e => e.addEventListener('input', () => { x[+e.dataset.q] = e.value.trim().slice(0, 80); })); this.thuMay();
  },
  // đang thi nên chỉ nghe một lần; lỡ bị ngắt thì đọc lại từ câu đang dở
  thuMay() { const e = $('.thithu .may'), T = ThiThu.T; if (!e || !T) return; const B = ThiThu.bai(T.cau), n = B.cau.length, d = ThiThu.dang, chu = Voice.mode === 'text'; e.innerHTML = `<p>${d ? 'Đang phát' : T.het ? 'Đã nghe hết' : T.phat ? 'Đang dừng' : 'Đọc lướt câu hỏi trước. Bài chỉ phát một lần.'}</p><i class="tdo"><u style="width:${Math.round((T.het ? n : T.phat) / n * 100)}%"></u></i>${chu && !T.het ? `<p class="cauen" lang="en">${d ? esc(B.cau[T.phat]?.[0] || '') : 'Máy này không có giọng đọc, chữ sẽ hiện ở đây.'}</p>` : ''}${d || T.het ? '' : `<div class="hang trai"><button class="nghelon" data-a="phat">${LOA}<b>${T.phat ? 'Nghe tiếp' : 'Bắt đầu nghe'}</b></button></div>`}`; },
  thuNoi() {
    const T = ThiThu.T, tin = ThiThu.tin, con = 7 - (T.cau - 4); ThiThu.tin = ''; G.view = 'menu';
    this.show('thithu', `<div class="bang"><h1>Phần nói</h1>${tin ? `<p class="moi">${tin}</p>` : ''}<p>Còn ${con} câu. Bạn nói to lên, rồi xem bài mẫu và tự đánh dấu mình làm được gì. Không có micro vẫn làm được.</p><p class="nho">Game không chấm phần này.</p><div class="hang"><button class="nut phu" data-a="nghi">Nghỉ, làm sau</button><button class="nut phu" data-a="bo">${T.kqn.length ? 'Dừng ở đây, xem kết quả' : 'Bỏ qua phần nói'}</button><button class="nut" data-a="noi" data-auto>Bắt đầu nói</button></div></div>`, { dim: 1, back: () => ThiThu.nghi(), act: a => a === 'noi' ? ThiThu.noi() : a === 'bo' ? ThiThu.ket() : ThiThu.nghi() });
  },
  thuKq(R) {
    G.leave(); G.view = 'menu'; const [loai, k] = R.yeu.split(':'), o = (t, d, n, s) => `<div class="okq"><span>${t}</span><b>${n ? `${d}/${n}` : 'bỏ qua'}</b><small>${s}</small></div>`, vd = v => v === null || v === '' ? 'để trống' : v;
    this.show('thithu', `<div class="bang rong"><h1>Kết quả thi thử</h1><div class="bakq">${o('Nghe', ...R.nghe, 'câu đúng')}${o('Đọc', ...R.doc, 'câu đúng')}${R.noi ? o('Nói', R.noi[0], R.noi[1], `ô tự đánh dấu${R.noi[2] ? `, khoảng ${R.noi[2]} từ` : ''}`) : o('Nói', 0, 0, 'lần sau thử nhé')}</div><p class="nho">Đây là bài tự luyện bản ngắn, không phải điểm IELTS.</p>${R.yeu ? `<h2>Yếu nhất: ${DANG[k]} (${loai === 'nghe' ? 'bài nghe' : 'bài đọc'}), đúng ${R.dang[R.yeu].join('/')}</h2><p>${MEO[k]}</p>` : '<p><b>Không sai câu nào!</b> Lần sau thử làm nhanh hơn.</p>'}${R.sai.length ? `<h2>Những câu sai</h2><div class="muc">${R.sai.map(({ b, h, v }) => `<div class="dong cau sai kosao"><div><b lang="en">${esc(h.h.replace('___', '...'))}</b><span>Bạn trả lời: ${esc(h.k === 'tfng' ? TFNG[v] || vd(v) : h.a ? h.a[v] ?? 'để trống' : vd(v))}. Đáp án: <b lang="en">${esc(chuDap(h))}</b></span><span lang="en">${h.tai === null ? '' : `“${esc(b.cau[h.tai][0])}”`}</span></div><em>${esc(b.ten)}</em></div>`).join('')}</div>` : ''}<div class="hang"><button class="nut phu" data-a="ve">Quay lại</button>${R.yeu ? `<button class="nut" data-a="luyen" data-auto>${loai === 'nghe' ? 'Luyện bài nghe' : 'Luyện bài đọc'}</button>` : ''}</div></div>`, { dim: 1, back: () => this.manThu(), act: a => a === 'luyen' ? this.wipe(() => Mini.choi('radio', { loai, dang: k })) : this.manThu() });
  }
};
