// mini.js: khung chung cho mini game. Mỗi mini game là một danh sách "bước"; khung lo hiện, chấm, đọc, lưu.
'use strict';
// Các loại bước (k): gap (gặp từ mới), chon (chọn câu), xep (xếp câu), go (gõ), so (điền số), noi (nói), gio (bỏ đồ vào giỏ),
// thu (chọn câu theo mức khéo, đúng một nửa vẫn có điểm), noidai (nói dài rồi tự đánh giá, luôn tính là xong),
// nhom (nhiều câu hỏi trên một bài nghe hoặc đọc, xem mg-radio.js), nut (hội thoại rẽ nhánh, xem mg-suco.js)
const tachMau = s => s.replace(/[.,!?]/g, '').split(/\s+/);

const Mini = {
  ds: {}, b: null, kq: null, i: 0, xongB: false,
  dk(id, o) { this.ds[id] = { id, ...o }; },
  mo(id) { return !!this.ds[id] && this.ds[id].gd <= giaiDoan(); },
  // o.gd: mức khó, o.nha: 'free' để quay lại dạo phố, o.xong: gọi khi rời ván
  choi(id, o = {}) {
    const g = this.ds[id]; if (!g) return; this.dung(); this.khongMic = false; this.o = o; this.g = g; const gd = o.gd || giaiDoan(), r = g.tao(gd, o), V = Array.isArray(r) ? { buoc: r } : r;
    this.V = V; this.nv = V.nv || g.nv || 'emma'; this.B = V.buoc.map(b => b.k === 'noi' && !(Mic.mode && Save.d.set.noi) ? this.thanhXep(b) : b);
    this.i = -1; this.kq = { id, dung: 0, tong: this.B.reduce((t, b) => t + (b.k === 'gap' ? 0 : b.k === 'nhom' ? b.hoi.length : 1), 0), tien: 0, sai: [] };
    if (o.nha !== 'free') G.leave(); else { UI.hud(false); G.xoaNguoi(); } G.gid = 0; G.setGuest(this.nv); this.dang = this.nv; G.state = 'mini'; G.view = 'pick'; G.cut = 1; this.tiep();
  },
  thanhXep(b) { return { ...b, k: 'xep', h: 'Xếp thành câu để nói với khách', cau: tachMau(b.mau), du: b.du || [] }; },
  dung() { this.luot = (this.luot || 0) + 1; this.b = null; clearInterval(this.dongHo); Mic.cancel(); Voice.stop(); },
  dapAn() { const b = this.b; return { gap: () => 1, chon: () => 0, xep: () => [...b.cau], go: () => b.dung[0], so: () => b.dung, noi: () => b.mau, gio: () => ({ ...b.can }), thu: () => 0, noidai: () => ({ chu: b.mau, tuKiem: TUKIEM[b.p].map(() => true) }), nhom: () => b.hoi.map(h => h.k === 'dien' ? h.dung[0] : h.dung), nut: () => b.a.findIndex(a => a[3] === 1) }[b.k](); },
  cham(b, v) {
    if (b.k === 'gap' || b.k === 'noidai') return true; if (b.k === 'thu') return { kheo: 1, cung: .5, long: 0 }[b.a[v]?.[2]] || 0; if (b.k === 'nut') return b.a[v]?.[3] || 0; if (b.k === 'nhom') return b.hoi.every((h, i) => chamHoi(h, v?.[i])); if (b.k === 'chon') return v === 0; if (b.k === 'xep') return Array.isArray(v) && v.join(' ').toLowerCase() === b.cau.join(' ').toLowerCase();
    if (b.k === 'go') return b.dung.some(d => giong(String(v), d)); if (b.k === 'so') return Number(v) === b.dung; if (b.k === 'gio') return !!v && [...new Set([...Object.keys(b.can), ...Object.keys(v)])].every(i => (b.can[i] || 0) === (v[i] || 0)); return chamNoi(b.mau, String(v)).ti >= .75;
  },
  // chấm bước đang hiện; bấm lần nữa thì bỏ qua
  tra(v) {
    const b = this.b; if (!b || this.xongB) return; this.xongB = true; Mic.cancel(); const d = this.cham(b, v), ok = d === true || d === 1, nua = d === .5, K = this.kq;
    if (b.k === 'gap') { if (!Save.d.it[b.tu]) { learn(b.tu, true, false); ngayMoi().tu++; } Au.p('ok'); this.tiep(); return ok; }
    if (b.k === 'noidai') { K.dung++; K.noi = [...(K.noi || []), phanTich(v?.chu, b.cum)]; this.o.khiNoi?.(K.noi.at(-1), v?.tuKiem); this.xemNoi = null; Au.p('good'); return ok; }
    if (b.k === 'nhom') { this.dungPhat(); b.hoi.forEach((h, i) => { const d = chamHoi(h, v?.[i]); if (d) K.dung++; else K.sai.push({ k: 'go', dung: [h.tai === null ? h.h : b.bai.cau[h.tai][0]], vi: `${h.h.replace('___', '...')} → ${chuDap(h)}` }); Hoc.cham(d); }); this.R.tl = Array.isArray(v) ? v : []; this.R.pha = 'xong'; Au.p(ok ? 'good' : 'ok'); this.khungNhom(); return ok; }
    if (b.k === 'nut' && b.a[v]?.[2]) { this.B.splice(this.i + 1, 0, nutBuoc(b.kb, b.a[v][2])); K.tong++; }
    if (ok || nua) K.dung += ok ? 1 : .5; if (!ok) K.sai.push(b); for (const i of b.its || []) learn(i, ok || nua, !nua); Hoc.cham(ok || nua); Au.p(ok ? 'good' : 'no'); if (G.guest) { if (ok) G.guest.nod = .9; } this.hien(v, ok); return ok;
  },
  tiep() {
    if (this.b && !this.xongB) return; Voice.stop(); clearInterval(this.dongHo); this.i++; this.xongB = false; this.b = this.B[this.i] || null; if (!this.b) return this.het(); this.ve();
  },
  het() {
    const K = this.kq, ti = K.tong ? K.dung / K.tong : 1; Mic.cancel(); if (this.g.xong) return this.g.xong(K);
    if (!this.g.hoc) { K.tien = Math.floor(K.dung * 2) + (K.tong && K.dung === K.tong ? 5 : 0); Save.d.money += K.tien; const m = Save.d.mini[K.id] || (Save.d.mini[K.id] = { n: 0, qua: 0, tot: 0 }); m.n++; if (ti >= .6) m.qua++; m.tot = Math.max(m.tot, Math.round(ti * 100) / 100); Ngay.ghi('mini'); }
    Save.put(); Au.p(ti >= .6 ? 'win' : 'good'); if (G.guest && ti >= .6) G.guest.wave = 2; UI.miniKq(K, this.g, ti);
  },
  thoat() { const o = this.o || {}; this.dung(); this.roi(o); },
  // rời ván: về lại chỗ đang dạo phố, hoặc về màn Đời phố
  roi(o = this.o || {}) {
    this.dung(); G.setGuest(null); if (o.nha === 'free') { UI.hide(); G.state = 'free'; G.view = 'play'; G.cut = 1; UI.hud(true, true); UI.seek(G.seek); G.datNguoi(); } else { G.leave(); if (o.xong) o.xong(); else UI.phoPhuong(); }
  },
  doc(cham) { const b = this.b; if (!b?.en || b.vn) return; const n = PX[b.ai] ? b.ai : 'emma'; if (G.guest) G.guest.talk = 1 + b.en.length * .055; Voice.say(b.en, n, cham); }
};

// ---------- Màn hình ----------
const MINIUI = {
  phoPhuong() {
    G.view = 'menu'; const d = Save.d, gd = giaiDoan(), n = ngayMoi(), moi = tuMoi(d.set.tumoi).length;
    this.show('doipho', `<div class="bang rong"><h1>Đời phố</h1><button class="tuhn" data-a="tu" data-auto><b>Từ hôm nay</b><span>${n.tu ? `Hôm nay đã học ${n.tu} từ mới. ` : ''}${moi ? `Học thêm ${moi} từ` : 'Bạn đã gặp hết từ của giai đoạn này'}</span></button><div class="haimuc"><button class="mg" data-a="thu"><b>Thi thử</b><span>nghe, đọc, nói theo dạng IELTS</span><em>${gd < 4 ? 'Cần ' + BANG[3].n : ThiThu.T ? 'Đang làm dở' : ThiThu.lichSu.length ? `Đã thi ${ThiThu.lichSu.length} lần gần đây` : 'Chưa thi'}</em></button><button class="mg" data-a="viet"><b>Góc viết</b><span>tin nhắn, đánh giá, Task 1, Task 2</span><em>${VIET.filter(v => v.gd <= gd).length}/${VIET.length} đề đã mở</em></button></div>
<div class="minis">${Object.values(Mini.ds).filter(g => !g.hoc).map(g => { const mo = Mini.mo(g.id), k = d.mini[g.id]; return `<button data-a="g:${g.id}" class="mg ${mo ? '' : 'khoa'}" ${mo ? '' : 'disabled'}><b>${g.ten}</b><span>${g.mo}</span><em>${!mo ? 'Cần ' + BANG[g.gd - 1].n : k ? `Đã qua ${k.qua}/${k.n} ván` : 'Chưa chơi'}</em></button>`; }).join('')}</div>
<div class="hang"><button class="nut phu" data-a="ve">Quay lại</button></div></div>`, { dim: 1, back: () => this.menu(), act: a => { if (a === 've') return this.menu(); if (a === 'tu') return this.tuHomNay(); if (a === 'thu') return this.manThu(); if (a === 'viet') return this.gocViet(); const x = a.slice(2); this.wipe(() => Mini.choi(x)); } });
  }
};
// Từ hôm nay: cứ bốn từ thì gặp bốn thẻ, rồi hỏi lại ngay bốn từ đó
Mini.dk('tumoi', { ten: 'Từ hôm nay', hoc: 1, gd: 1, nv: 'emma', tao() {
  const L = tuMoi(Save.d.set.tumoi), B = [], kho = Object.values(ITEMS).filter(i => i.g === 'tu');
  for (let i = 0; i < L.length; i += 4) {
    const n = L.slice(i, i + 4); B.push(...n.map(t => ({ k: 'gap', tu: t.id })));
    B.push(...tron(n).map((t, j) => j % 2 ? { k: 'go', h: `Gõ tiếng Anh: ${t.vi}`, vi: t.vi, dung: [t.en], its: [t.id], why: t.ex } : { k: 'chon', ai: 'emma', en: t.ex, vi: t.exv, h: `“${t.en}” nghĩa là gì?`, av: 1, a: [t, ...tron(kho.filter(x => x.vi !== t.vi && x.en !== t.en)).slice(0, 2)].map(x => [x.vi]), its: [t.id] }));
  } return B;
} });
MINIUI.tuHomNay = function () { if (tuMoi(1).length) this.wipe(() => Mini.choi('tumoi')); else { this.on3(); } };

// mini game có thể gặp ngoài phố
const MINIPHO = ['hoiduong', 'veso', 'dicho', 'tuchoi', 'suco'];

Object.assign(MINIUI, {
  miniKq(K, g, ti) {
    const S = K.sai;
    this.show('mini', `<div class="bang"><h1>${g.hoc ? 'Xong bài từ mới' : ti >= .6 ? 'Qua ván!' : 'Chưa qua ván này'} ${K.dung}/${K.tong}</h1><p>${g.hoc ? 'Mai ôn lại để nhớ lâu. Từ sai sẽ gặp lại sớm hơn.' : `Nhận <b>${tien(K.tien)}</b>.${ti >= .6 ? '' : ' Cần đúng từ 60% để qua.'}`}</p>${Ngay.tin()}${K.noi ? `${K.noi.some(x => x.soTu) ? `<p>Bạn nói khoảng <b>${K.noi.reduce((t, x) => t + x.soTu, 0)} từ</b>, dùng ${new Set(K.noi.flatMap(x => x.tuNoi)).size} loại từ nối và ${K.noi.reduce((t, x) => t + x.cumDung.length, 0)} cụm gợi ý.</p>` : ''}<p class="nho">Đây là số liệu tự luyện, không phải điểm IELTS.</p>` : ''}${S.length ? `<div class="muc">${S.map((b, i) => `<div class="dong cau sai"><button class="nghe" data-a="n:${i}" aria-label="Nghe lại">${LOA}</button><div><b lang="en">${esc(this.miniDap(b)[0])}</b><span>${esc(this.miniDap(b)[1])}</span>${b.why ? `<span>${esc(b.why)}</span>` : ''}</div><em>cần ôn</em></div>`).join('')}</div>` : ''}<div class="hang"><button class="nut phu" data-a="ve">${Mini.o?.nha === 'free' ? 'Dạo tiếp' : 'Về'}</button><button class="nut" data-a="nua" data-auto>${g.hoc ? 'Học thêm' : 'Chơi lại'}</button></div></div>`, { back: () => Mini.roi(), act: a => { if (a.startsWith('n:')) { Voice.say(this.miniDap(S[+a.slice(2)])[0], 'emma'); return true; } if (a === 'nua') return g.hoc && !tuMoi(1).length ? Mini.roi() : Mini.choi(g.id, Mini.o); Mini.roi(); } });
  },
  // đáp án đúng dạng [tiếng Anh, nghĩa]
  miniDap(b) { return b.k === 'thu' ? [b.a[0][0], b.a[0][1]] : b.k === 'nut' ? b.a.find(a => a[3] === 1).slice(0, 2) : b.k === 'chon' ? (b.av ? [b.en, b.a[0][0]] : [b.a[0][0], b.a[0][1] || '']) : b.k === 'xep' ? [b.mau || b.cau.join(' '), b.nghia || b.vi || ''] : b.k === 'go' ? [b.dung[0], b.vi || ''] : b.k === 'noi' ? [b.mau, b.dap || b.vi || ''] : b.k === 'gio' ? [b.en, b.vi] : [b.en || b.h, b.k === 'so' ? `Đáp án: ${b.dung}${b.dv ? ' ' + b.dv : ''}` : b.vi || '']; }
});

Object.assign(Mini, {
  ve() {
    const b = this.b; if (b.k === 'nhom') return this.veNhom(); const nv = b.dien || this.nv; if (nv !== this.dang) { this.dang = nv; G.setGuest(nv); } if (b.vn && G.guest) G.guest.talk = 1.6; const chuHien = !b.vn && (Voice.mode === 'text' || Save.d.set.sub > 0), n = this.B.length, ten = b.ten || PX[b.ai]?.name || '', noi = b.en ? `<div class="mnoi ${b.vn ? 'vn' : ''}"><small>${esc(ten)}</small>${b.vn ? `<p>${esc(b.en)}</p>` : `<button class="nghelon" data-a="nghe">${LOA}<b>${TAY ? '' : 'R '}Nghe lại</b></button><p class="cauen" lang="en" ${chuHien ? '' : 'hidden'}>${esc(b.en)}</p><p class="mvi" hidden>${esc(b.vi || '')}</p>`}</div>` : '';
    let than = ''; this.xep = null; this.thu = null;
    if (b.k === 'gap') { const t = ITEMS[b.tu]; than = `<div class="tumoi"><b lang="en">${esc(t.en)}</b><span>${esc(t.vi)}</span><p lang="en">${esc(t.ex)}</p><p>${esc(t.exv)}</p></div>`; }
    if (b.k === 'noidai') return this.veNoi();
    if (['chon', 'thu', 'nut'].includes(b.k)) { this.thu = tron(b.a.map((x, i) => i)); than = `<div class="chon3">${this.thu.map((i, j) => `<button data-a="c:${i}" ${j ? '' : 'data-auto'} ${b.av ? '' : 'lang="en"'}>${TAY ? '' : `<kbd>${j + 1}</kbd> `}${esc(b.a[i][0])}</button>`).join('')}</div>`; }
    if (b.k === 'xep') { this.xep = { cau: [], xao: tron([...b.cau, ...(b.du || [])].map((w, i) => ({ w, i }))) }; than = '<div class="ghep"></div>'; }
    if (b.k === 'go' || b.k === 'so') than = `<div class="modien"><input id="go" type="text" ${b.k === 'so' ? 'inputmode="numeric"' : 'lang="en"'} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(b.h)}" placeholder="${b.k === 'so' ? 'Gõ số' : 'Gõ tiếng Anh'}" data-auto>${b.dv ? `<b>${esc(b.dv)}</b>` : ''}</div>`;
    if (b.k === 'gio') { this.gio = {}; than = '<div class="giohang"></div>'; }
    if (b.k === 'noi') than = `<p class="cauen" lang="en">${esc(b.mau)}</p><p>${esc(b.dap || (b.en ? '' : b.vi) || '')}</p><div class="hang trai"><button class="nghelon mic" data-a="noi" data-auto>${MICSVG}<b>Bấm để nói</b></button><button class="nghelon" data-a="mau">${LOA}<b>Nghe câu mẫu</b></button></div><button class="lk" data-a="doixep">Không nói được? Xếp chữ</button>`;
    UI.show('mini', `<div class="bang"><div class="mtien" aria-label="Bước ${this.i + 1} trên ${n}">${this.B.map((_, i) => `<i class="${i < this.i ? 'qua' : i === this.i ? 'nay' : ''}"></i>`).join('')}${'<i></i>'.repeat(b.con || 0)}</div>${noi}<h2>${esc(b.h || 'Từ mới')}</h2>${b.hinh || ''}${b.k === 'xep' && b.vi && !b.vn ? `<p>${esc(b.vi)}</p>` : ''}${than}<p class="dap" role="status"></p><div class="hang"><button class="nut phu" data-a="thoat">Thoát</button><button class="nut" data-a="tiep" ${['chon', 'thu', 'nut', 'noi'].includes(b.k) ? 'disabled' : ''} ${b.k === 'gap' ? 'data-auto' : ''}>${b.k === 'gap' ? 'Nhớ rồi' : ['chon', 'thu', 'nut', 'noi'].includes(b.k) ? 'Tiếp' : 'Kiểm tra'}</button></div></div>`, { back: () => this.thoat(), act: a => this.bam(a) });
    if (b.k === 'xep') this.veXep(); if (b.k === 'gio') { this.veGio(); $('.giohang button:not([disabled])')?.focus({ preventScroll: true }); } if (b.k === 'gap') Voice.say(ITEMS[b.tu].en + '. ' + ITEMS[b.tu].ex, 'emma'); else this.doc();
  },
  veXep() { const X = this.xep, e = $('.ghep'); if (!e) return; e.innerHTML = `<div class="oghep" lang="en">${X.cau.map((c, j) => `<button data-a="b:${j}">${esc(c.w)}</button>`).join('') || '<span>Bấm từng phần theo đúng thứ tự</span>'}</div><div class="khoghep" lang="en">${X.xao.map((c, j) => `<button data-a="g:${j}" ${X.cau.includes(c) ? 'disabled' : ''}>${esc(c.w)}</button>`).join('')}</div>`; },
  veGio() { const e = $('.giohang'), b = this.b; if (e) e.innerHTML = b.hang.map(o => { const n = this.gio[o.id] || 0; return `<div class="mon ${n ? 'co' : ''} ${this.xongB ? ((b.can[o.id] || 0) === n ? (n ? 'dung' : '') : 'sai') : ''}"><b>${esc(HOA(o.vi))}</b><span>${this.xongB && b.can[o.id] ? `cần ${b.can[o.id]}` : tien(o.gia)}</span><div><button data-a="-:${o.id}" aria-label="Bớt ${esc(o.vi)}" ${!n || this.xongB ? 'disabled' : ''}>−</button><u>${n}</u><button data-a="+:${o.id}" aria-label="Thêm ${esc(o.vi)}" ${n > 8 || this.xongB ? 'disabled' : ''}>+</button></div></div>`; }).join(''); },
  bam(a) {
    const b = this.b, [x, v] = a.split(':'), nhac = t => { $('.dap').innerHTML = `<small class="sg">${t}</small>`; }; if (a === 'thoat') return this.thoat(); if (!b) return true; if (b.k === 'nhom') return this.bamNhom(a); if (a === 'nghe') { this.doc(); return true; } if (a === 'cham') { this.doc(true); return true; } if (a === 'mau') { Voice.say(b.mau, 'emma'); return true; }
    if (b.k === 'noidai') return this.bamNoi(a);
    if (a === 'doixep') { Mic.cancel(); this.B[this.i] = this.b = this.thanhXep(b); this.ve(); return true; }
    if (a === 'tiep') { if (this.xongB) { this.tiep(); return true; } if (b.k === 'gap') this.tra(1); else if (b.k === 'xep') { if (this.xep.cau.length) this.tra(this.xep.cau.map(c => c.w)); else nhac('Bấm các từ phía trên để ghép thành câu trước đã.'); } else if (b.k === 'gio') { if (Object.values(this.gio).some(Boolean)) this.tra({ ...this.gio }); else nhac('Giỏ còn trống. Bấm dấu + ở món cần lấy.'); } else if (b.k === 'go' || b.k === 'so') { const e = $('#go'), t = e.value.trim(); if (!t) { nhac(b.k === 'so' ? 'Gõ số vào ô trước đã.' : 'Gõ câu trả lời vào ô trước đã.'); e.focus(); } else this.tra(b.k === 'so' ? docGo(t) : t); } return true; }
    if (this.xongB) return true; if (x === '+' || x === '-') { this.gio[v] = clamp((this.gio[v] || 0) + (x === '+' ? 1 : -1), 0, 9); Au.p('ui'); this.veGio(); ($(`[data-a="${a}"]:not([disabled])`) || $(`[data-a="+:${v}"]`))?.focus({ preventScroll: true }); return true; } if (x === 'c') this.tra(+v); else if (x === 'g') { this.xep.cau.push(this.xep.xao[+v]); this.veXep(); ($('.khoghep button:not([disabled])') || $('[data-a="tiep"]')).focus(); } else if (x === 'b') { this.xep.cau.splice(+v, 1); this.veXep(); } else if (a === 'noi') this.noi(); return true;
  },
  noi() {
    const b = this.b, luot = this.luot, nut = (t, on) => { const e = $('[data-a="noi"]'); if (!e) return; e.classList.toggle('nghe', !!on); $('b', e).textContent = t; }, bao = (s, c = '') => { const e = $('.dap'); if (e) e.innerHTML = `<small class="${c}">${esc(s)}</small>`; };
    if (Mic.on) return void Mic.stop(); if (!Mic.mode) return bao('Micro không dùng được ở đây. Bấm “Xếp chữ” để làm tiếp.', 'sg'); nut('Đang nghe, bấm khi nói xong', 1);
    Mic.start({ tam: t => bao(t), du: t => chamNoi(b.mau, t).ti === 1, xong: (t, loi) => { if (luot !== this.luot || this.b !== b || this.xongB) return; nut('Nói lại'); if (!t) return bao(Mic.loi(loi) + ' Có thể bấm “Xếp chữ” để làm tiếp.', 'sg'); this.lanNoi = this.lanB === b ? this.lanNoi + 1 : 1; this.lanB = b; if (chamNoi(b.mau, t).ti < .75 && this.lanNoi < 3) return bao(`Máy nghe được: “${t}”. Thử nói lại nhé.`, 'sg'); this.tra(t); } });
  },
  hien(v, ok) {
    const b = this.b, D = UI.miniDap(b); if (UI.sc?.id !== 'mini') return; if (['chon', 'thu', 'nut'].includes(b.k)) $$('.chon3 button').forEach((e, j) => { const i = this.thu[j]; if (b.k === 'nut') { e.classList.add({ 1: 'dung', .5: 'tam', 0: 'sai' }[b.a[i][3]]); if (i !== v) e.classList.add('nhat'); e.insertAdjacentHTML('beforeend', `<small><b>${SUCO[b.a[i][3]]}.</b> ${esc(b.a[i][1])}</small>`); return; } if (b.k === 'thu') { e.classList.add({ kheo: 'dung', cung: 'tam', long: 'sai' }[b.a[i][2]]); if (i !== v) e.classList.add('nhat'); e.insertAdjacentHTML('beforeend', `<small><b>${MUC[b.a[i][2]]}.</b> ${esc(b.a[i][1])}</small>`); return; } e.classList.add(i === 0 ? 'dung' : i === v ? 'sai' : 'mo'); if (i === 0 && !b.av && b.a[0][1]) e.insertAdjacentHTML('beforeend', `<small>${esc(b.a[0][1])}</small>`); });
    if (b.k === 'gio') this.veGio();
    const c = $('.mnoi .cauen'), m = $('.mnoi .mvi'); if (c) c.hidden = false; if (m) m.hidden = !m.textContent; $$('#go,.ghep button,.mic,[data-a="doixep"]').forEach(e => { e.disabled = true; });
    $('.dap').innerHTML = `<b class="${ok ? 'dg' : 'sg'}">${b.k === 'nut' ? SUCO[b.a[v]?.[3] || 0] : b.k === 'thu' ? { kheo: 'Khéo lắm', cung: 'Hiểu được, nhưng nghe thô', long: 'Nói vậy là nhận lời rồi' }[b.a[v]?.[2]] || 'Chưa đúng' : ok ? 'Đúng rồi' : 'Chưa đúng'}</b>${!ok && b.k === 'chon' && b.a[v]?.[2] ? `<span lang="en">${esc(b.a[v][2])}</span>` : ''}${!ok && !['chon', 'gio', 'thu', 'nut'].includes(b.k) ? `<span lang="${b.k === 'so' ? 'vi' : 'en'}">${esc(b.k === 'so' ? D[1] : D[0])}</span>` : ''}${b.why && !ok && b.why !== b.vi ? `<small>${esc(b.why)}</small>` : ''}`;
    const t = $('[data-a="tiep"]'); t.disabled = false; t.textContent = 'Tiếp'; t.focus(); t.scrollIntoView({ block: 'nearest' });
  }
});
// ---------- Nói dài: chuẩn bị, nói, rồi xem bài mẫu và tự đánh giá ----------
Object.assign(Mini, {
  veNoi() { const b = this.b; this.N = { pha: b.chuanBi ? 'cb' : 'noi', con: b.chuanBi || b.noi, da: 0, chay: !!b.chuanBi, chu: '', tam: '' }; this.khungNoi(); this.doc(); this.dongHo = setInterval(() => this.tichNoi(), 1000); },
  // mỗi giây: đếm lùi lúc chuẩn bị, đếm lúc nói; hết giờ thì tự sang bước sau
  tichNoi() { const N = this.N; if (!this.b || this.b.k !== 'noidai' || this.xongB || !N.chay) return; N.con--; if (N.pha === 'noi') N.da++; if (N.con <= 0) { if (N.pha === 'cb') this.phaNoi(); else this.xemLai(); return; } const e = $('.gio b'); if (e) e.textContent = this.gioNoi(); const t = $('[data-a="xong"]'); if (t && N.da >= 10) t.disabled = false; },
  gioNoi() { const c = this.N.con; return `${c / 60 | 0}:${String(c % 60).padStart(2, '0')}`; },
  phaNoi() { const N = this.N; N.pha = 'noi'; N.con = this.b.noi; N.chay = false; this.khungNoi(); },
  xemLai() { const N = this.N; if (N.pha === 'xem') return; Mic.cancel(); N.chu = this.gopNoi(); N.tam = ''; N.pha = 'xem'; N.chay = false; Voice.stop(); this.khungNoi(); },
  gopNoi() { return (this.N.chu + ' ' + this.N.tam).trim(); },
  khungNoi() {
    const b = this.b, N = this.N, n = this.B.length, mic = !!(Mic.mode && Save.d.set.noi) && !this.khongMic, xem = N.pha === 'xem', P = xem && N.chu ? phanTich(N.chu, b.cum) : null;
    const the = b.goi.length ? `<ul class="goi" lang="en">${b.goi.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    const than = N.pha === 'cb' ? `${the}<p class="nho">Nghĩ nhanh vài ý, chưa cần nói. Thử dùng: <span lang="en">${b.cum.map(esc).join(', ')}</span></p>`
      : !xem ? `${the}<p class="nho">Thử dùng: <span lang="en">${b.cum.map(esc).join(', ')}</span></p>${mic ? `<div class="hang trai"><button class="nghelon mic" data-a="noi" data-auto>${MICSVG}<b>${N.da ? 'Nói tiếp' : 'Bấm để nói'}</b></button></div><button class="lk" data-a="khongmic">Micro không chạy? Nói không cần micro</button>` : N.chay ? '<p>Đồng hồ đang chạy, bạn cứ nói to lên.</p>' : `<div class="hang trai"><button class="nghelon" data-a="bat" data-auto><b>Bắt đầu nói</b></button></div>`}${N.da < 10 ? '<p class="nho">Nói từ 10 giây trở lên thì bấm được Nói xong.</p>' : ''}<p class="chunoi" lang="en">${esc(this.gopNoi())}</p>`
      : `${P ? `<p>Máy nghe được <b>${P.soTu} từ</b>.${P.cumDung.length ? ` Cụm hay: <span lang="en">${P.cumDung.map(esc).join(', ')}</span>.` : ''}${P.tuNoi.length ? ` Từ nối: <span lang="en">${P.tuNoi.map(esc).join(', ')}</span>.` : ' Chưa thấy từ nối, thử thêm because, for example.'}${P.lap.length ? ` Lặp nhiều: <span lang="en">${P.lap.map(esc).join(', ')}</span>.` : ''}</p><p class="chunoi" lang="en">${esc(N.chu)}</p>` : ''}<h3>Bài mẫu</h3><button class="nghelon" data-a="mau">${LOA}<b>Nghe bài mẫu</b></button><p class="baimau" lang="en">${esc(b.mau)}</p><h3>Bạn tự thấy</h3><div class="tukiem">${TUKIEM[b.p].map((x, i) => `<label><input type="checkbox" data-i="${i}"> ${esc(x)}</label>`).join('')}</div><p class="nho">Đây là số liệu tự luyện, không phải điểm IELTS.</p>`;
    UI.show('mini', `<div class="bang noidai"><div class="mtien" aria-label="Bước ${this.i + 1} trên ${n}">${this.B.map((_, i) => `<i class="${i < this.i ? 'qua' : i === this.i ? 'nay' : ''}"></i>`).join('')}</div><h2>${esc(b.h)}</h2><div class="mnoi"><button class="nghelon" data-a="nghe">${LOA}<b>Nghe lại</b></button><p class="cauen" lang="en">${esc(b.de)}</p><p class="mvi">${esc(b.vi)}</p></div>${xem ? '' : `<p class="gio">${N.pha === 'cb' ? 'Chuẩn bị' : 'Còn'} <b>${this.gioNoi()}</b></p>`}${than}<p class="dap" role="status"></p><div class="hang"><button class="nut phu" data-a="thoat">Thoát</button>${N.pha === 'cb' ? '<button class="nut" data-a="noiluon" data-auto>Nói luôn</button>' : xem ? '<button class="nut" data-a="tiep" data-auto>Tiếp</button>' : `<button class="nut" data-a="xong" ${N.da >= 10 ? '' : 'disabled'}>Nói xong</button>`}</div></div>`, { back: () => this.thoat(), act: a => this.bam(a) });
  },
  bamNoi(a) {
    const N = this.N; if (a === 'noiluon') { Voice.stop(); this.phaNoi(); } else if (a === 'bat' || a === 'khongmic') { Mic.cancel(); if (N.tam) { N.chu = this.gopNoi(); N.tam = ''; } this.khongMic = true; Voice.stop(); N.chay = true; this.khungNoi(); } else if (a === 'xong') { if (N.da >= 10) this.xemLai(); }
    else if (a === 'noi') this.micDai(); else if (a === 'tiep' && N.pha === 'xem') { this.tra({ chu: N.chu, tuKiem: $$('.tukiem input').map(e => e.checked) }); this.tiep(); } return true;
  },
  // micro tự ngắt thì giữ lại phần đã nghe, đồng hồ dừng, bấm để nói tiếp
  micDai() {
    const b = this.b, N = this.N, luot = this.luot, nut = (t, on) => { const e = $('[data-a="noi"]'); if (e) { e.classList.toggle('nghe', !!on); $('b', e).textContent = t; } }, chu = () => { const e = $('.chunoi'); if (e) e.textContent = this.gopNoi(); };
    if (Mic.on) return void Mic.stop(); N.chay = true; nut('Đang nghe, bấm để nghỉ', 1); $('.dap').textContent = '';
    Mic.start({ giay: N.con + 5, tam: t => { N.tam = t; chu(); }, xong: (t, loi) => { if (luot !== this.luot || this.b !== b || N.pha !== 'noi') return; N.chu = (N.chu + ' ' + t).trim(); N.tam = ''; N.chay = false; nut('Nói tiếp'); chu();
      if (loi) { if (!Mic.mode || ['not-allowed', 'audio-capture', 'not_granted'].includes(loi)) { const e = $('[data-a="noi"]'); if (e) { e.dataset.a = 'bat'; e.classList.remove('mic'); $('b', e).textContent = 'Nói không cần micro'; } } $('.dap').innerHTML = `<small class="sg">${esc(Mic.loi(loi))}</small>`; } } });
  }
});
// "30.000", "30 nghìn", "30k" đều hiểu là 30 (nghìn)
const docGo = t => { const n = Number(t.toLowerCase().replace(/[.,\s]|đ|k|nghìn|ngàn|dong|đồng/g, '')); return n >= 1000 && n % 1000 === 0 ? n / 1000 : n; };
