// mg-radio.js: mini game Radio và bảng tin. Một bài nghe hoặc một bài đọc ngắn, kèm 5-6 câu hỏi kiểu IELTS
'use strict';
const BAI = [];
// thân bài: mỗi dòng "tiếng Anh | nghĩa | người nói (nếu là hội thoại)"
// câu hỏi: D|câu chứa đáp án|câu có ___|đáp án|cách viết khác    T|câu|nhận định|T, F hoặc NG    A|câu|hỏi|đúng|sai|sai    N|câu|hỏi|lựa chọn;lựa chọn|số thứ tự đúng (từ 0)
const baiMoi = (gd, loai, id, cd, ten, than, cauHoi) => BAI.push({
  id, gd, loai, cd, ten, cau: than.trim().split('\n').map(d => d.split('|').map(x => x.trim())),
  hoi: cauHoi.trim().split('\n').map(d => {
    const [k, t, h, ...r] = d.split('|').map(x => x.trim()), tai = t === '-' ? null : +t;
    return k === 'D' ? { k: 'dien', h, dung: r, tai } : k === 'T' ? { k: 'tfng', h, dung: r[0], tai } : k === 'A' ? { k: 'abc', h, a: r, dung: 0, tai } : { k: 'noi', h, a: r[0].split(';').map(x => x.trim()), dung: +r[1], tai };
  })
});

// ---------- Chuẩn hoá đáp án gõ tay: "Twenty-five" = "25", "the colour" = "color" ----------
const ANHMY = Object.fromEntries('colour color|colours colors|favourite favorite|flavour flavor|harbour harbor|neighbour neighbor|neighbours neighbors|neighbourhood neighborhood|behaviour behavior|labour labor|honour honor|humour humor|centre center|centres centers|theatre theater|metre meter|metres meters|litre liter|litres liters|kilometre kilometer|kilometres kilometers|programme program|programmes programs|grey gray|travelling traveling|traveller traveler|travellers travelers|cancelled canceled|organise organize|organised organized|recognise recognize|realise realize|licence license|jewellery jewelry|tyre tire|tyres tires|cheque check|storey story'.split('|').map(x => x.split(' ')));
const SOCHU = Object.fromEntries([...S1.map((w, i) => [w, i]), ...S10.map((w, i) => [w, i * 10]).slice(2)]);
function chuanDap(s) {
  const W = String(s ?? '').toLowerCase().replace(/[’']/g, '').replace(/(\d)[.,:](?=\d)/g, '$1').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(w => w && !['a', 'an', 'the'].includes(w)), ra = []; let n = null, tong = 0;
  const chot = () => { if (n !== null) ra.push(String(tong + n)); n = null; tong = 0; };
  W.forEach((w, i) => {
    if (w in SOCHU) { const v = SOCHU[w]; if (n !== null && (v >= 10 ? n % 100 : n % 10 || (n % 100 && n % 100 < 20))) chot(); n = (n || 0) + v; }
    else if (/^\d+$/.test(w)) { chot(); n = +w; } else if (w === 'hundred' && n !== null) n *= 100; else if (w === 'thousand' && n !== null) { tong += n * 1000; n = 0; }
    else if (w === 'and' && n !== null && W[i - 1] === 'hundred' && W[i + 1] in SOCHU) return; else { chot(); ra.push(ANHMY[w] || w); }
  }); chot(); return ra.join(' ');
}
const chamHoi = (h, v) => h.k === 'dien' ? h.dung.some(d => chuanDap(d) === chuanDap(v)) : v !== null && v !== undefined && v !== '' && String(v) === String(h.dung);
const TFNG = { T: 'True', F: 'False', NG: 'Not Given' };
const chuDap = h => h.k === 'dien' ? h.dung[0] : h.k === 'tfng' ? TFNG[h.dung] : h.a[h.dung];

Mini.dk('radio', { ten: 'Radio và bảng tin', mo: 'nghe tin, đọc tin ngắn', gd: 4, nv: 'brown', tao(gd, o = {}) {
  const loai = o.loai || ((Save.d.mini.radio?.n || 0) % 2 ? 'doc' : 'nghe'), L = BAI.filter(b => b.gd <= gd && b.loai === loai && (!o.bai || b.id === o.bai) && (!o.dang || b.hoi.some(h => h.k === o.dang))), moi = L.filter(b => b.id !== this.cu), bai = pick(moi.length ? moi : L); this.cu = bai.id;
  return { nv: bai.cau.find(c => c[2])?.[2] || (loai === 'nghe' ? 'brown' : 'marie'), meta: bai.id, buoc: [{ k: 'nhom', bai, hoi: bai.hoi, its: [] }] };
} });

// ---------- Màn làm bài: mở đầu → làm → xem đáp án ----------
Object.assign(Mini, {
  veNhom() { const b = this.b; this.R = { pha: 'mo', thi: false, cau: 0, dang: false, het: false, tl: b.hoi.map(() => null), xao: b.hoi.map(h => h.a ? (h.k === 'abc' ? tron(h.a.map((_, i) => i)) : h.a.map((_, i) => i)) : null), nhac: false }; this.khungNhom(); },
  khungNhom() {
    const b = this.b, R = this.R, B = b.bai, nghe = B.loai === 'nghe', xong = R.pha === 'xong', mo = R.pha === 'mo', dung = xong ? b.hoi.map((h, i) => chamHoi(h, R.tl[i])) : [];
    const bai = B.cau.map((c, i) => `<span data-c="${i}" ${xong && b.hoi.some(h => h.tai === i) ? 'class="bc"' : ''}>${c[2] ? `<b>${esc(PX[c[2]].name)}:</b> ` : ''}${esc(c[0])}</span>`).join(' ');
    const cot = nghe && !xong ? '<div class="may"></div>' : `<div class="baidoc" lang="en" tabindex="0" role="region" aria-label="${nghe ? 'Lời bài nghe' : 'Bài đọc'}">${B.cau.some(c => c[2]) ? bai.replace(/<\/span> /g, '</span><br>') : bai}</div>${xong ? `<details><summary>Xem nghĩa tiếng Việt</summary><p>${B.cau.map(c => esc(c[1])).join(' ')}</p></details>` : ''}`;
    const nut = (i, v, t, h) => { const c = String(R.tl[i]) === String(v), d = xong && String(h.dung) === String(v); return `<button data-a="q:${i}:${v}" aria-pressed="${c}" class="${c ? 'on' : ''} ${d ? 'dung' : xong && c ? 'sai' : ''}" ${xong ? 'disabled' : ''}>${esc(t)}</button>`; };
    const hoi = b.hoi.map((h, i) => `<li><p lang="en">${h.k === 'dien' ? esc(h.h).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>') : esc(h.h)}</p>${h.k === 'dien' ? `<input type="text" data-q="${i}" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Đáp án câu ${i + 1}" value="${esc(R.tl[i] || '')}" ${xong ? 'disabled' : ''} class="${xong ? (dung[i] ? 'dung' : 'sai') : ''}">` : `<div class="lc ${h.k === 'tfng' ? 'ba' : ''}" lang="en">${h.k === 'tfng' ? ['T', 'F', 'NG'].map(v => nut(i, v, TFNG[v], h)).join('') : R.xao[i].map(j => nut(i, j, h.a[j], h)).join('')}</div>`}${xong ? `<div class="gt"><b class="${dung[i] ? 'dg' : 'sg'}">${dung[i] ? 'Đúng' : `Đáp án: ${esc(chuDap(h))}`}</b> ${h.tai === null ? 'Bài không nói tới điều này, nên không kết luận đúng hay sai được.' : `<span lang="en">“${esc(B.cau[h.tai][0])}”</span>`}</div>` : ''}</li>`).join('');
    UI.show('mini', `<div class="bang rong nhom"><h2>${nghe ? 'Bài nghe' : 'Bài đọc'}: ${esc(B.ten)}</h2>${mo ? `<p>${b.hoi.length} câu hỏi. ${nghe ? 'Chế độ luyện: dừng và nghe lại thoải mái. Chế độ thi: chỉ nghe một lần.' : 'Câu nào bài không nhắc tới thì chọn Not Given.'}</p><p class="nho">Nội dung do game tự viết, địa điểm và nhân vật là hư cấu.</p>` : `<div class="haicot"><div class="cotbai">${cot}</div><ol class="hoi">${hoi}</ol></div>`}${xong ? `<p><b>Đúng ${dung.filter(Boolean).length}/${b.hoi.length} câu.</b></p>` : ''}<p class="dap" role="status"></p><div class="hang"><button class="nut phu" data-a="thoat">Thoát</button>${mo ? `<button class="nut phu" data-a="doi">${nghe ? 'Đổi sang bài đọc' : 'Đổi sang bài nghe'}</button>${nghe ? '<button class="nut phu" data-a="thi">Thi thử</button><button class="nut" data-a="luyen" data-auto>Luyện nghe</button>' : '<button class="nut" data-a="luyen" data-auto>Bắt đầu đọc</button>'}` : `<button class="nut" data-a="tiep" ${xong ? 'data-auto' : ''}>${xong ? 'Tiếp' : 'Nộp bài'}</button>`}</div></div>`, { back: () => this.thoat(), act: a => this.bam(a) });
    this.veMay();
  },
  // máy phát bài nghe; không có giọng đọc thì hiện chữ của câu đang phát
  veMay() {
    const e = $('.may'), R = this.R; if (!e) return; const n = this.b.bai.cau.length, c = this.b.bai.cau[R.cau], chu = Voice.mode === 'text';
    e.innerHTML = `<p>${R.dang ? 'Đang phát' : R.het ? 'Đã nghe hết' : R.cau ? 'Đang dừng' : 'Đọc lướt câu hỏi trước, rồi bấm nghe'}</p><i class="tdo"><u style="width:${Math.round((R.het ? n : R.cau) / n * 100)}%"></u></i>${chu && !R.het ? `<p class="cauen" lang="en">${R.dang ? esc(c[0]) : 'Máy này không có giọng đọc, chữ sẽ hiện ở đây.'}</p>` : ''}<div class="hang trai">${R.thi ? (R.het ? '' : R.dang ? '' : `<button class="nghelon" data-a="phat">${LOA}<b>${R.cau ? 'Nghe tiếp' : 'Bắt đầu nghe'}</b></button>`) : `<button class="nghelon" data-a="phat">${LOA}<b>${R.dang ? 'Dừng' : R.het ? 'Nghe lại' : R.cau ? 'Nghe tiếp' : 'Bắt đầu nghe'}</b></button>${R.cau && !R.het ? `<button class="nghelon" data-a="lui"><b>Lùi một câu</b></button>` : ''}`}</div>`;
  },
  // đọc từng câu; bị ngắt thì lần sau đọc lại từ câu đang dở
  async phat() {
    const R = this.R, b = this.b, B = b.bai; if (R.het) { if (R.thi) return; R.het = false; R.cau = 0; } R.dang = true; const lan = R.lan = (R.lan || 0) + 1; this.veMay();
    while (R.cau < B.cau.length) {
      const c = B.cau[R.cau], nv = c[2] || this.nv; if (G.guest && nv === this.dang) G.guest.talk = 1 + c[0].length * .055;
      const doc = Voice.say(c[0], nv), id = Voice.cur; await doc; if (this.b !== b || R.lan !== lan) return; if (Voice.cur !== id) { R.dang = false; return this.veMay(); }
      R.cau++; if (R.cau < B.cau.length) this.veMay();
    } R.dang = false; R.het = true; R.cau = 0; this.veMay();
  },
  dungPhat() { const R = this.R; R.lan = (R.lan || 0) + 1; R.dang = false; Voice.stop(); },
  bamNhom(a) {
    const R = this.R, b = this.b, [x, i, v] = a.split(':');
    if (a === 'doi') { this.choi('radio', { ...this.o, bai: null, dang: null, loai: b.bai.loai === 'nghe' ? 'doc' : 'nghe' }); return true; } if (R.pha === 'mo') { if (a === 'thi' || a === 'luyen') { R.thi = a === 'thi'; R.pha = 'lam'; this.khungNhom(); } return true; }
    if (R.pha === 'xong') { if (a === 'tiep') this.tiep(); return true; }
    if (a === 'phat') { if (!R.dang) this.phat(); else if (!R.thi) { this.dungPhat(); this.veMay(); } } else if (a === 'lui') { if (!R.thi) { this.dungPhat(); R.cau = Math.max(0, R.cau - 1); this.phat(); } }
    else if (x === 'q') { R.tl[+i] = b.hoi[+i].k === 'tfng' ? v : +v; $$(`[data-a^="q:${i}:"]`).forEach(e => { const on = e.dataset.a === a; e.classList.toggle('on', on); e.setAttribute('aria-pressed', on); }); Au.p('ui'); }
    else if (a === 'tiep') { $$('.nhom input').forEach(e => { R.tl[+e.dataset.q] = e.value.trim(); }); const con = R.tl.filter(t => t === null || t === '').length; if (con && !R.nhac) { R.nhac = true; $('.dap').innerHTML = `<b class="sg">Còn ${con} câu trống.</b><small>Bấm Nộp bài lần nữa nếu muốn nộp luôn.</small>`; } else this.tra([...R.tl]); } return true;
  }
});
