// cantho.js: cung mở bằng Bằng 4. Cần Thơ: chợ nổi, bến Ninh Kiều, vườn trái cây, nhà máy xay lúa, sông Hậu
'use strict';
const TRAI = { dua: '#e8b21e', dhau: '#3f8f3a', cam: '#ff8a2e', bi: '#d9742a', chuoi: '#ffd84a', thanhlong: '#e0358a', khoai: '#8a4a6a', buoi: '#b9cf4a' };
const TOLE = ['#7fa3ad', '#b0563f', '#6f9f8a', '#c98a4a'];

// một thứ trái cây; dùng cho cây bẹo, khoang ghe và sạp
function trai(k, x, y, z, loai, s = 1) {
  const c = TRAI[loai];
  if (loai === 'dua') { nut(k, x, y, z, .17 * s, .25 * s, .17 * s, c, { low: 1 }); nut(k, x, y + .33 * s, z, .15 * s, .16 * s, .15 * s, '#3f8f3a', { low: 1, g: -.2 }); }
  else if (loai === 'chuoi') for (let i = 0; i < 3; i++) nut(k, x + (i - 1) * .12 * s, y, z, .07 * s, .24 * s, .08 * s, i % 2 ? '#f2c22e' : c, { low: 1 });
  else nut(k, x, y, z, .23 * s, (loai === 'khoai' ? .15 : .22) * s, .23 * s, c, { low: 1 });
}
// ghe: mũi sơn đỏ có mắt, mui vòm, cây bẹo treo hàng. Mũi quay về +z, đáy ở y = 0
function ghe(k, r, loai, o = {}) {
  const L = o.l || 8, W = L * .27, c = o.c || pickR(r, ['#6b4230', '#2f7f8a', '#8a5a34', '#3f7a52']);
  k.prism(0, 0, 0, W * .62, 1, L * .74, W, L, c); k.box(0, 1, 0, W * .94, .1, L * .9, '#b07a48'); for (const s of [-1, 1]) k.limb([s * W * .48, 1.05, -L * .46], [s * W * .48, 1.05, L * .46], .07, .07, shade(c, 1.35), { cap: 0, seg: 5 });
  k.prism(0, .35, L * .5, W * .4, .95, .5, W * .75, .9, '#c9281c'); for (const s of [-1, 1]) { k.ball(s * W * .3, 1, L * .5 + .4, .17, .2, .08, '#fff', { low: 1 }); k.ball(s * W * .3, 1, L * .5 + .47, .08, .1, .05, '#1f1a22', { low: 1 }); }
  const m = '#a8834e'; k.box(0, 1.1, -L * .2, W * .84, 1.05, L * .36, o.v || '#d9b98a'); k.box(0, 1.45, -L * .2 + L * .182, W * .5, .6, .05, '#ffd78a', { g: 1 });
  k.box(0, 2.1, -L * .2, W * 1.02, .3, L * .42, m); k.box(0, 2.4, -L * .2, W * .7, .28, L * .41, shade(m, 1.12));
  if (loai) { for (let i = 0; i < 9; i++) trai(k, (i % 3 - 1) * W * .24, 1.28 + (i > 5 ? .12 : 0), L * .1 + (i / 3 | 0) * .55, loai, 1.15); k.cyl(W * .2, 1, L * .36, .06, .04, 5.4, '#c9a45a', { seg: 6 }); for (let i = 0; i < 4; i++) trai(k, W * .2 + (i % 2 ? .16 : -.16), 5.9 - i * .5, L * .36, loai, 1.05); }
}
// người ngồi trên ghe, đội nón lá
function nguoiGhe(k, x, y, z, c) { k.cyl(x, y, z, .28, .2, .75, c, { seg: 7 }); k.ball(x, y + .92, z, .19, .21, .19, '#e9b98f', { low: 1 }); non(k, x, y + 1, z, 1.05); }
function lucBinh(k, r, x, y, z) { for (let i = 0; i < 3; i++) nut(k, x + (i - 1) * .42, y + .05, z + (r() - .5) * .5, .32, .16, .3, i % 2 ? '#4d9a4c' : '#66b055', { low: 1, g: -.2 }); if (r() < .6) k.ball(x, y + .36, z, .12, .2, .12, '#b98ae0', { low: 1 }); }

// nhà phố Cần Thơ: mái tôn hoặc ngói, lam gió, dàn cây
function nhaCT(k, r, x, w, d, H, fl, tr, far) {
  const c = pickR(r, TOLE), h = 1.1 + w * .08; k.prism(x, H + .25, -d / 2, w + .3, h, d + .8, w + .1, .3, c); k.box(x, H + h + .2, -d / 2, w + .3, .18, .36, shade(c, .8)); if (far) return;
  for (let i = 0, n = w / .9 | 0; i <= n; i++) k.limb([x - w / 2 + i * w / n, H + .3, .4], [x - w / 2 + i * w / n, H + h + .24, -d / 2 + .15], .05, .05, shade(c, 1.15), { cap: 0, seg: 4 });
  k.box(x, 0, .06, w, .5, .12, '#6f8f8a'); if (r() < .45) for (let i = 0; i < 3; i++) plant(k, x + (i - 1) * w * .3, 3.85, .5, .24, i % 2 ? '#e0457b' : '#4d9a4c');
  if (r() < .3) { k.cyl(x + w * .3, 0, 1, .42, .5, .95, '#a8553a', { seg: 10 }); k.cyl(x + w * .3, .95, 1, .46, .46, .06, '#8a4a2a', { seg: 10 }); }
}
// nhà sàn miệt vườn: sàn gỗ trên cột, hiên rộng, dừa và lu nước
NHA.nhaSan = (k, r, x, w, d) => {
  const c = pickR(r, TOLE), v = pickR(r, ['#c98a4a', '#9fcbdc', '#d7e2a8', '#f4e3b8']), z = -6.2;
  k.quad(x, .03, -4, w - .1, 8, '#7fb656', { rx: -Math.PI / 2, to: 'ground', g: 2 }); k.quad(x, .05, -1.4, 1.6, 3, '#c9a07a', { rx: -Math.PI / 2, to: 'ground', g: 1 });
  for (let i = 0; i < 4; i++) for (const q of [-2.8, 2.8]) k.cyl(x - (w - 2) / 2 + i * (w - 2) / 3, 0, z + q, .14, .14, 4.1, '#6b4a34', { seg: 6 }); k.box(x, .95, z, w - 1.2, .2, 7, '#a8713f'); k.box(x, 1.15, z - .8, w - 1.8, 2.9, 4.8, v);
  for (const s of [-1, 1]) win(k, r, x + s * w * .27, 2, z + 1.62, 1.1, 1.1, '#6b4a34', r() < .7); k.box(x, 1.15, z + 1.64, 1.2, 2.2, .06, '#6b4a34'); for (let i = 0; i < 3; i++) k.box(x, i * .32, z + 4.4 - i * .35, 1.7, .32, .4, '#8a6a48'); for (const s of [-1, 1]) k.box(x + s * (w / 4 + .3), 1.95, z + 3.4, w / 2 - 1.8, .1, .1, '#8a5a34');
  k.prism(x, 4.05, z, w + .1, 1.9, 8.4, w - 1.2, .3, c); k.box(x, 5.9, z, w - 1, .2, .45, shade(c, .8));
  k.at(x + (r() < .5 ? -1 : 1) * (w / 2 - 1), 0, -1.7, 0, () => palm(k, r, 0, 0, 6 + r() * 1.5)); k.cyl(x - w * .28, 0, -2, .5, .62, 1.05, '#a8553a', { seg: 10 }); plant(k, x + w * .22, .05, -2, .4, '#ffb02e');
};

Object.assign(BUILD, {
  // chợ nổi: vịnh nước giữa hai ô phố, ghe đậu san sát, mỗi ghe treo hàng lên cây bẹo
  floating(k, r) {
    const Q = (x, z, w, d, c, y, g) => k.quad(x, y, z, w, d, c, { rx: -Math.PI / 2, to: 'ground', g }), H = Object.keys(TRAI); Q(0, 0, 110, 46, '#7fb656', .06, 2); Q(0, 0, 100, 36, '#c9a878', .09, 1); Q(0, 0, 97, 33, '#3f8f8a', .12, 3);
    for (const s of [-1, 1]) for (let i = 0; i < 20; i++) k.box(-47.5 + i * 5, 0, s * 16.7, .3, .95, .3, '#6b4a2c');
    for (let i = 0; i < 10; i++) { const x = -42 + i * 9.2, z = [-9.5, 0, 9][i % 3] + (r() - .5) * 2; k.at(x, .02, z, (i % 2 ? 1 : -1) * (Math.PI / 2 - .25 + r() * .5), () => { ghe(k, r, H[i % H.length], { l: 7.4 + r() * 1.6 }); nguoiGhe(k, 0, 1.08, 2.4, pickR(r, ['#8a5fc0', '#2f7fd0', '#e8483a', '#3f9a4a'])); }); }
    // xuồng nhỏ bán hủ tiếu, cà phê
    for (let i = 0; i < 5; i++) k.at(-36 + i * 18, .05, i % 2 ? 4.8 : -4.6, r() * 6, () => { k.prism(0, 0, 0, .9, .55, 3.6, 1.4, 4.8, '#8a5a34'); nguoiGhe(k, 0, .5, -1, i % 2 ? '#e8483a' : '#2f9c8f'); k.cyl(0, .5, .6, .32, .3, .45, '#c9d0d4', { seg: 9 }); k.ball(0, 1.15, .6, .16, .2, .16, '#fff', { low: 1, g: .4 }); });
    for (let i = 0; i < 22; i++) lucBinh(k, r, (r() - .5) * 92, .12, (r() < .5 ? -1 : 1) * (13.6 + r() * 2));
    // cổng chợ, bậc xuống bến và dừa quanh bờ
    for (const s of [-1, 1]) k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => { for (const x of [-32, 32]) { for (const q of [-1, 1]) { k.cyl(x + q * 4, 0, 21.4, .28, .24, 5, '#8a5a34', { seg: 8 }); trai(k, x + q * 4, 5.35, 21.4, q > 0 ? 'dua' : 'dhau', 2); } k.box(x, 4.2, 21.4, 9.4, .25, .4, '#8a5a34'); Z.sign(k, x, 2.7, 21.6, 7.4, 1.4, 'CHỢ NỔI', '#0f6b72', '#ffe07a'); Q(x, 19.5, 5, 7, '#d9b98a', .14, 1); for (let i = 0; i < 3; i++) k.box(x, 0, 17.4 - i * .5, 4.4, .55 - i * .16, .5, '#c9b48e'); }
      for (let i = 0; i < 7; i++) { const x = [-52, -44, -20, -8, 8, 20, 46][i]; k.at(x, 0, 19.6 + r() * 1.6, 0, () => palm(k, r, 0, 0, 6 + r() * 2)); } stall(k, r, -15, 20.4, 0); stall(k, r, 15, 20.4, 0); });
  },
  // bến tàu Ninh Kiều: nhà bến mái cong, cầu tàu, thuyền du lịch
  pier(k, r) {
    const Q = (x, z, w, d, c, y, g) => k.quad(x, y, z, w, d, c, { rx: -Math.PI / 2, to: 'ground', g }); Q(0, 0, 46, 46, '#e0c79a', .06, 1); Q(0, 0, 30, 26, '#c9a878', .09, 1); Q(0, 0, 28, 24, '#2f7f96', .12, 3);
    k.box(0, .1, 0, 5, .55, 26, '#a8713f'); for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { k.cyl(s * 2.3, 0, -11.4 + i * 3.25, .13, .13, 1.6, '#6b4a2c', { seg: 6 }); if (i < 7) k.box(s * 2.3, 1.35, -9.8 + i * 3.25, .1, .1, 3.25, '#c9a45a'); }
    k.box(0, .65, 0, 9, .3, 9, '#a8713f'); for (const x of [-3.8, 3.8]) for (const z of [-3.8, 3.8]) k.cyl(x, .9, z, .22, .22, 3.4, '#c9382a', { seg: 8 }); maiCong(k, 4.3, 10.6, 10.6, 2, '#b0563f'); k.box(0, 6.2, 0, 4, 1.2, 4, '#f4e3b8'); maiCong(k, 7.3, 6.4, 6.4, 1.8, '#b0563f'); k.ball(0, 3.6, 0, .4, .45, .4, '#ffe07a', { g: 2.5 });
    for (const s of [-1, 1]) k.at(s * 8.6, .05, 0, s > 0 ? 0 : Math.PI, () => { k.prism(0, 0, 0, 2.6, 1.2, 14, 3.8, 17, s > 0 ? '#1f7f8a' : '#c9382a'); k.box(0, 1.2, 0, 3.5, .12, 15.6, '#f4ead2'); k.box(0, 1.3, -1, 3, 1.9, 10, '#cdeef6', { g: .8 }); for (let i = 0; i < 6; i++) for (const q of [-1, 1]) k.box(q * 1.52, 1.3, -5.6 + i * 1.85, .12, 1.9, .16, '#fff6e2'); k.box(0, 3.2, -1, 3.8, .22, 11.4, '#f2b21b'); for (let i = 0; i < 5; i++) k.ball(0, 3.6, -5 + i * 2, .18, .2, .18, i % 2 ? '#ff8ac0' : '#ffe07a', { low: 1, g: 2.5 }); });
    for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { for (const e of [-1, 1]) { k.box(e * 7.2, 0, 21.6, 1, 4.6, 1, '#1f7f8a'); k.ball(e * 7.2, 5, 21.6, .5, .5, .5, '#ffe9a8', { g: 3 }); k.at(e * 18.5, 0, 18.5, 0, () => palm(k, r, 0, 0, 7)); plant(k, e * 10.4, 0, 21.4, .7, e > 0 ? '#e0457b' : '#ffb02e'); k.box(e * 14, .45, 19.2, 2.4, .12, .6, '#a8713f'); for (const q of [-.9, .9]) k.box(e * 14 + q, 0, 19.2, .14, .45, .5, '#3a3640'); } k.box(0, 4.1, 21.6, 15, .4, .7, '#f2b21b'); Z.sign(k, 0, 2.75, 21.8, 11, 1.35, 'BẾN NINH KIỀU', '#0f5b68', '#ffe9b0'); });
  },
  // vườn trái cây: rãnh nước giữa các liếp, cầu khỉ, chòi lá
  fruit(k, r) {
    const Q = (x, z, w, d, c, y, g) => k.quad(x, y, z, w, d, c, { rx: -Math.PI / 2, to: 'ground', g }), H = ['cam', 'buoi', 'thanhlong', 'chuoi']; Q(0, 0, 46, 46, '#7fb656', .06, 2); Q(0, 0, 4, 46, '#d9b98a', .1, 1); Q(0, 0, 46, 4, '#d9b98a', .1, 1);
    for (const a of [-1, 1]) for (const b of [-1, 1]) { const h = H[(a + 1) + (b + 1) / 2]; for (const q of [7.4, 13.6]) Q(a * q, b * 12, 1.7, 17, '#3f8f8a', .1, 3);
      for (const x of [4.6, 10.5, 17]) for (const z of [6, 11.5, 17]) k.at(a * x, 0, b * z, 0, () => { if (h === 'thanhlong') { k.cyl(0, 0, 0, .14, .14, 1.8, '#9a8a78', { seg: 6 }); for (let i = 0; i < 7; i++) { const t = i * TAU / 7; k.limb([0, 1.9, 0], [Math.cos(t) * .9, 1.1, Math.sin(t) * .9], .13, .09, '#4d9a4c', { cap: 0, seg: 5 }); if (i % 2) trai(k, Math.cos(t) * .95, 1, Math.sin(t) * .95, h, .8); } } else { k.cyl(0, 0, 0, .2, .15, 1.6, '#7a5a3a', { seg: 6 }); nut(k, 0, 2.5, 0, 1.5, 1.25, 1.5, '#3f8f3a', { g: -.25 }); nut(k, .5, 3.1, .3, .9, .7, .9, '#5aa84a', { low: 1, g: -.25 }); for (let i = 0; i < 6; i++) { const t = i * 1.05; trai(k, Math.cos(t) * 1.4, 2.1 + (i % 3) * .4, Math.sin(t) * 1.4, h, .95); } } }); }
    k.at(0, 0, 0, 0, () => { for (const x of [-2.4, 2.4]) for (const z of [-2.4, 2.4]) k.cyl(x, 0, z, .14, .14, 2.8, '#8a5a34', { seg: 6 }); k.cyl(0, 2.7, 0, 4.4, .3, 2.2, '#b9925a', { seg: 10 }); k.box(0, .7, 0, 2, .12, 1.4, '#a8713f'); for (let i = 0; i < 4; i++) trai(k, -.6 + i * .4, 1, 0, H[i], .9); });
    for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { for (const e of [-1, 1]) { k.box(e * 13.6, 0, 22.3, 18, 1.1, .5, '#3f7f42', { g: -.25 }); k.cyl(e * 3.6, 0, 22, .3, .26, 4.2, '#8a5a34', { seg: 7 }); trai(k, e * 3.6, 4.7, 22, e > 0 ? 'cam' : 'thanhlong', 2.4); } k.box(0, 3.8, 22, 8, .22, .4, '#8a5a34'); Z.sign(k, 0, 2.5, 22.15, 6.6, 1.25, 'VƯỜN TRÁI CÂY', '#2f6b32', '#fff2a8'); });
  },
  // nhà máy xay lúa: ba bồn trấu, băng tải, bao gạo chất đống
  mill(k, r) {
    k.quad(0, .06, 0, 46, 46, '#d9c49a', { rx: -Math.PI / 2, to: 'ground', g: 1 }); k.box(-5, 0, -2, 24, 8, 20, '#e6d2a2'); k.prism(-5, 8, -2, 25, 3.4, 21.4, 25, .4, '#7fa3ad'); for (let i = 0; i < 9; i++) k.box(-16 + i * 2.75, 8.1, 8.1, .12, .4, .5, '#5f7f8a');
    for (const s of [-1, 1]) k.at(-5, 0, -2, s > 0 ? 0 : Math.PI, () => { for (const x of [-7, 0, 7]) { k.box(x, 0, 10.04, 4.4, 4.4, .1, '#6b4a34'); k.box(x, .1, 10.1, 3.8, 4, .08, x ? '#8a9aa0' : '#ffd78a', { g: x ? 0 : 1 }); win(k, r, x, 5.6, 10.02, 2.2, 1.3, '#5f7f8a', 1); } });
    for (let i = 0; i < 3; i++) { const z = -11 + i * 9; k.cyl(14, 0, z, 3.4, 3.4, 11, '#c9d4d8', { seg: 14 }); for (let q = 1; q < 5; q++) k.cyl(14, q * 2.2, z, 3.5, 3.5, .16, '#9aaab0', { seg: 14 }); k.cyl(14, 11, z, 3.6, .3, 2, '#b0563f', { seg: 14 }); } k.limb([8, 7.5, 7], [14, 13.2, 7], .5, .5, '#f2b21b', { seg: 6 }); k.limb([14, 13, 7], [14, 13, -11], .32, .32, '#f2b21b', { seg: 6 });
    for (const [x, z] of [[-14, 14], [-6, 15.5], [4, 14.5], [-12, -17], [2, -17]]) for (let y = 0; y < 3; y++) for (let i = 0; i < 3 - y; i++) k.ball(x + (i - (2 - y) / 2) * 1.5, .4 + y * .65, z, .8, .38, .55, y % 2 ? '#f0e4c4' : '#e3d2a4', { low: 1 });
    for (let i = 0; i < 2; i++) k.cyl(12 - i * 6, 0, 16.5, 2.2, .2, 1.7, '#e8b84a', { seg: 12 });
    for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { for (const e of [-1, 1]) { k.box(e * 14, 0, 22.4, 17.6, 1.3, .4, '#b0563f'); k.box(e * 5, 0, 22.4, .9, 3.8, .9, '#f4e3b8'); } k.box(0, 3.8, 22.4, 11.4, .3, .8, '#b0563f'); Z.sign(k, 0, 2.3, 22.6, 8.8, 1.35, 'NHÀ MÁY XAY LÚA', '#8a4a1f', '#fff2c0'); k.at(20, 0, 20, 0, () => palm(k, r, 0, 0, 6.5)); });
  }
});

// ---------- Sông Hậu, cầu dây văng nhỏ ----------
Object.assign(City.prototype, {
  songHau(k, r, bx, cx) {
    const w = KW(), H = Object.keys(TRAI); for (const s of [-1, 1]) k.at(cx, 0, 0, s > 0 ? 0 : Math.PI, () => {
      k.quad(0, .18, (HB + w) / 2, HB * 2, HB - w, '#7fb656', { rx: -Math.PI / 2, to: 'ground', g: 2 }); k.quad(0, .2, HB - 2, HB * 2, 4, '#d9b98a', { rx: -Math.PI / 2, to: 'ground', g: 1 }); k.box(0, 0, HB - .1, HB * 2, .19, .24, '#f1e8d4'); k.box(0, -2.4, w - .1, HB * 2, 2.6, .5, '#8a7a5a');
      if ((bx + (s > 0 ? 0 : 1)) % 2) { // bờ kè đi dạo
        k.quad(0, .21, w + 1.3, HB * 2, 2.4, '#e6d3a4', { rx: -Math.PI / 2, to: 'ground', g: 1 }); for (let i = 0; i < 14; i++) k.box(-26 + i * 4, .18, w + .2, .24, 1, .24, '#1f7f8a'); for (const y of [.65, 1.1]) k.box(0, y, w + .2, HB * 2, .09, .12, '#f2b21b'); for (const x of [-20, -7, 7, 20]) k.at(x, .18, w + 4.4, 0, () => palm(k, r, 0, 0, 6 + r() * 2)); k.box(0, .6, w + 3, 2.4, .1, .6, '#a8713f'); stall(k, r, 13.5, w + 5, 0);
      } else { // nhà sàn trên mé nước
        for (let i = 0; i < 4; i++) { const x = -20 + i * 13.4, v = pickR(r, ['#9fcbdc', '#f2b98f', '#d7e2a8', '#c98a4a']), c = pickR(r, TOLE); for (const a of [-3, 0, 3]) k.cyl(x + a, -2.4, w - 2.6, .15, .15, 3.4, '#5a3f2c', { seg: 6 }); k.box(x, .9, w + .2, 8, .22, 6.6, '#a8713f'); k.box(x, 1.12, w + 1, 7, 2.7, 4.4, v); k.prism(x, 3.8, w + .6, 8.2, 1.5, 7, 8, .3, c); win(k, r, x - 1.8, 1.9, w + 3.22, 1.2, 1.1, '#6b4a34', r() < .7); k.box(x + 1.7, 1.12, w + 3.24, 1.2, 2.1, .06, '#6b4a34'); k.at(x, 0, w - 1.2, Math.PI, () => win(k, r, 0, 1.9, .02, 2, 1.1, '#6b4a34', 1)); } for (const x of [-13.4, 0, 13.4]) k.at(x, .18, w + 5.4, 0, () => palm(k, r, 0, 0, 5.5 + r() * 2));
      }
      k.at(-9, .18, HB - 1.2, 0, () => this.lamp(k, 0, 0)); k.at(9, .18, HB - 1.2, 0, () => this.lamp(k, 0, 0));
    });
    k.quad(cx, -1.3, 0, S, w * 2, '#2f7f96', { rx: -Math.PI / 2, to: 'ground', g: 3 });
    for (let i = 0; i < 3; i++) k.at(cx - 21 + i * 19 + r() * 5, -1.65, [-7, 6, -1][(i + bx) % 3] + r() * 2, (r() < .5 ? 1 : -1) * Math.PI / 2 + (r() - .5) * .3, () => { ghe(k, r, H[(i * 3 + bx) % H.length], { l: 8 + r() * 2.5 }); nguoiGhe(k, 0, 1.08, 2.6, i % 2 ? '#8a5fc0' : '#2f7fd0'); });
    for (let i = 0; i < 12; i++) lucBinh(k, r, cx - 29 + r() * 58, -1.28, (r() < .5 ? -1 : 1) * (w - 1.4 - r() * 4));
  },
  // cầu dây văng: hai trụ chữ H, dây toả xuống hai bên lan can
  cauHau(k, x, as, W, Y) {
    const w = KW(); this.bridge(k, x, as, W, Y, w); for (const z of [-9, 9]) { const y = Road.h(x, z); for (const s of [-1, 1]) { const X = x + s * (RW + .75); k.box(X, -2.4, z, .8, 15, 1, '#f4ead2'); k.ball(X, 13, z, .4, .45, .4, '#ffcf4d', { low: 1, g: 3 }); for (const e of [-1, 1]) for (let i = 1; i < 5; i++) { const q = z + e * i * 2.1; k.limb([X, 12.2 - i * .5, z], [X, Road.h(x, q) + 1, q], .05, .05, '#f2b21b', { cap: 0, seg: 4, g: .8 }); } } for (const h of [6.2, 10.6]) k.box(x, y + h - 1, z, RW * 2 + 1.5, .5, .7, '#f4ead2'); }
    for (const e of [-1, 1]) k.at(x + RW + 2.2, .18, e * 25.6, e > 0 ? 0 : Math.PI, () => { k.box(0, 0, 0, 3.4, 1.7, .4, '#c9b48e'); Z.sign(k, 0, .3, .3, 3.1, .95, 'CẦU SÔNG HẬU', '#0f5b68', '#ffe9b0'); });
  }
});
