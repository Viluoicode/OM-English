// totnghiep.js: màn tốt nghiệp, thống kê hành trình, ảnh bằng để tải về
'use strict';
const TNUI = {
  soLieu() { const d = Save.d; return [[d.rides, 'cuốc xe'], [d.stars, 'sao từ khách'], [soThuoc(), 'câu đã thuộc'], [soQua(), 'mini game đã qua'], [ThiThu.lichSu.length, 'lần thi thử gần đây']]; },
  totNghiep() {
    G.view = 'menu';
    this.show('totnghiep', `<div class="bang rong"><div class="capbang"><img src="${G.faces.me}" alt=""><div><small>Xe Ôm English</small><b>Tốt nghiệp</b><span>Bạn đã đi hết năm giai đoạn, từ Bờ kênh tới Cần Thơ.</span></div></div><h2>Hành trình của bạn</h2><div class="bakq">${this.soLieu().map(([n, t]) => `<div class="okq"><b>${n}</b><small>${t}</small></div>`).join('')}</div>
<h2>Học tiếp ngoài game</h2><ul><li>Làm đề IELTS thật, đủ thời gian: bài thật dài hơn game nhiều.</li><li>Mỗi tuần viết một bài Task 2 và nhờ người giỏi sửa. Game không chấm được phần này.</li><li>Nói chuyện với người thật ít nhất một lần một tuần, rồi nghe lại bản ghi âm của mình.</li><li>Nghe podcast hoặc xem tin tiếng Anh 15 phút mỗi ngày, ghi lại ba cụm từ mới.</li></ul><p class="nho">Tốt nghiệp nghĩa là bạn đã học hết nội dung của game, không phải điểm IELTS.</p><p class="dap" role="status"></p><div class="hang"><button class="nut phu" data-a="ve">Về menu</button><button class="nut phu" data-a="thu">Thi thử</button><button class="nut" data-a="tai" data-auto>Tải ảnh bằng</button></div></div>`, { dim: 1, back: () => this.menu(), act: a => {
      if (a === 'thu') return this.manThu(); if (a !== 'tai') return this.menu();
      this.veBang().then(b => this.luuAnh(b, 'bang-tot-nghiep-xe-om.png')).catch(() => false).then(ok => { const e = $('.totnghiep .dap'); if (e) e.innerHTML = ok ? '<b class="dg">Đã lưu ảnh.</b>' : '<b class="sg">Không tải được ảnh ở đây.</b><small>Bạn chụp màn hình giúp nhé.</small>'; }); return true; } });
  },
  // vẽ tấm bằng ra ảnh PNG 1200x800
  async veBang() {
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1200; c.height = 800; const o = (m, a, b, w, h) => { x.fillStyle = m; x.fillRect(a, b, w, h); }, t = (s, a, b, f, m = '#23121c', al = 'left') => { x.font = f; x.fillStyle = m; x.textAlign = al; x.fillText(s, a, b); };
    o('#0f6b60', 0, 0, 1200, 800); o('#23121c', 34, 34, 1132, 732); o('#fff4d8', 42, 42, 1116, 716); o('#cf2a1f', 42, 42, 1116, 22); o('#ffd24a', 42, 64, 1116, 10);
    const im = new Image(); await new Promise(r => { im.onload = im.onerror = r; im.src = G.faces.me; }); o('#23121c', 92, 122, 276, 276); if (im.naturalWidth) x.drawImage(im, 100, 130, 260, 260);
    t('Xe Ôm English', 410, 172, '800 34px "Be Vietnam Pro"', '#0f6b60'); t('Tốt nghiệp', 404, 288, '104px "Paytone One"', '#cf2a1f'); t('Đã đi hết năm giai đoạn, từ Bờ kênh tới Cần Thơ', 410, 346, '500 28px "Be Vietnam Pro"'); t(`Ngày ${homNay().split('-').reverse().join('/')}`, 410, 388, '500 28px "Be Vietnam Pro"');
    this.soLieu().slice(0, 4).forEach(([n, s], i) => { const X = 92 + i * 258; o('#23121c', X, 450, 242, 172); o('#fff', X + 6, 456, 230, 160); t(String(n), X + 121, 540, '64px "Paytone One"', '#0f6b60', 'center'); t(s, X + 121, 590, '500 24px "Be Vietnam Pro"', '#23121c', 'center'); });
    t('Bằng của một trò chơi học tiếng Anh, không phải chứng chỉ IELTS.', 600, 704, '500 24px "Be Vietnam Pro"', '#23121c', 'center');
    return new Promise(r => c.toBlob(r, 'image/png'));
  }
};
