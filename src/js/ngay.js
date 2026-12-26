// ngay.js: mục tiêu mỗi ngày và chuỗi ngày liên tiếp. Nghỉ một ngày trong mỗi bảy ngày không mất chuỗi
'use strict';
const MUCTIEU = [['cuoc', 2, 'cuốc xe'], ['mini', 1, 'mini game'], ['on', 1, 'lượt Ôn 3 phút']], THUONGNGAY = 20;
const soNgay = d => Math.round(Date.UTC(...d.split('-').map((x, i) => i === 1 ? x - 1 : +x)) / 864e5);
const Ngay = {
  moi: 0, // vừa đạt mục tiêu: màn kết quả kế tiếp sẽ báo
  get c() { const c = Save.d.chuoi; return laO(c) && c.n > 0 && /^\d{4}-\d\d-\d\d$/.test(c.d) ? c : null; },
  // một ngày bị bỏ lỡ có được tha không: chỉ khi bảy ngày qua chưa dùng phép
  tha(c, lo) { return !c.nghi || lo - soNgay(c.nghi) >= 7; },
  chuoi(nay = homNay()) { const c = this.c; if (!c) return 0; const k = soNgay(nay) - soNgay(c.d); return k <= 1 || (k === 2 && this.tha(c, soNgay(nay) - 1)) ? c.n : 0; },
  // ghi nhận đạt mục tiêu của một ngày; trả true nếu là ngày mới. Ngày lùi về trước thì bỏ qua
  dat(nay = homNay()) {
    const c = this.c; if (c && soNgay(nay) <= soNgay(c.d)) return false; const n = this.chuoi(nay), k = c ? soNgay(nay) - soNgay(c.d) : 0;
    Save.d.chuoi = { n: n + 1, d: nay, nghi: n && k === 2 ? new Date((soNgay(nay) - 1) * 864e5).toISOString().slice(0, 10) : c?.nghi || '' }; return true;
  },
  du() { const n = ngayMoi(); return MUCTIEU.every(([k, m]) => n[k] >= m); },
  ghi(k) { ngayMoi()[k]++; if (this.du() && this.dat()) { Save.d.money += THUONGNGAY; this.moi = 1; } Save.put(); },
  tin() { if (!this.moi) return ''; this.moi = 0; return `<p class="moi">Đủ mục tiêu hôm nay! Chuỗi <b>${this.chuoi()} ngày</b>, thưởng ${tien(THUONGNGAY)}.</p>`; },
  // bảng nhỏ trên menu
  bang() { const n = ngayMoi(), c = this.chuoi(); return `<div class="hnay"><b>Hôm nay${c ? `, chuỗi ${c} ngày` : ''}</b>${MUCTIEU.map(([k, m, t]) => `<span class="${n[k] >= m ? 'xong' : ''}">${n[k] >= m ? '✓' : `${n[k]}/${m}`} ${t}</span>`).join('')}</div>`; }
};
