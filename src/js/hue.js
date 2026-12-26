// hue.js: cung mở bằng Bằng 3. Huế: Đại Nội, cột cờ, tháp chùa, tiệm nón, nhà vườn, sông Hương và cầu Trường Tiền
'use strict';
const NGOI_VANG = '#e0a02c', NGOI_XAM = '#7d6f68', GACH = '#a8765a', DO_SON = '#a3281f';

// mái cong kiểu cung đình: thân mái, bờ nóc, bốn đầu đao
function maiCong(k, y, w, d, h, c = NGOI_VANG, z = 0, x = 0) {
  const tw = w * .62, td = d * .16, b = shade(c, .72);
  k.prism(x, y, z, w, h, d, tw, td, c); k.box(x, y - .14, z, w + .1, .2, d + .1, b); k.box(x, y + h - .05, z, tw + .5, .32, td + .3, b);
  for (const s of [-1, 1]) { for (const q of [-1, 1]) { k.limb([x + s * tw / 2, y + h, z + q * td / 2], [x + s * w / 2, y + .1, z + q * d / 2], .13, .13, b, { cap: 0, seg: 5 }); k.limb([x + s * w / 2, y + .05, z + q * d / 2], [x + s * (w / 2 + .75), y + .85, z + q * (d / 2 + .5)], .17, .05, b, { cap: 0, seg: 5 }); } k.limb([x + s * (tw / 2 + .1), y + h + .1, z], [x + s * (tw / 2 + .55), y + h + .95, z], .2, .06, '#f2c14a', { cap: 0, seg: 5 }); }
}
function sen(k, r, x, y, z) { k.cyl(x, y, z, .5, .5, .03, '#4d9a4c', { seg: 9 }); if (r() < .5) { nut(k, x, y + .3, z, .2, .24, .2, r() < .6 ? '#ff8ac0' : '#fff0f6', { low: 1 }); } }
function non(k, x, y, z, s = 1, c = '#f3e2b4', o = {}) { k.cyl(x, y, z, .42 * s, .02, .34 * s, c, { seg: 12, g: .4, ...o }); }

// mái và mặt tiền nhà thường ở Huế: ngói liệt, tường rêu, giàn hoa tím
function nhaHue(k, r, x, w, d, H, fl, tr, far) {
  const c = pickR(r, ['#8a5648', NGOI_XAM, '#9a5a44', '#6f6a70']), h = 1.6 + w * .1, b = shade(c, .75);
  k.prism(x, H + .3, -d / 2, w + .4, h, d + .9, w + .1, .3, c); k.box(x, H + h + .24, -d / 2, w + .4, .26, .42, b); for (const s of [-1, 1]) k.limb([x + s * (w / 2 + .1), H + h + .4, -d / 2], [x + s * (w / 2 + .5), H + h + 1.05, -d / 2], .16, .05, b, { cap: 0, seg: 5 });
  if (far) return; for (let i = 0, n = w / .7 | 0; i <= n; i++) k.limb([x - w / 2 + i * w / n, H + .36, .42], [x - w / 2 + i * w / n, H + h + .3, -d / 2 + .15], .06, .06, shade(c, 1.16), { cap: 0, seg: 4 });
  k.box(x, 0, .06, w, .55, .12, '#7f8a62');
  if (r() < .5) for (let i = 0; i < 8; i++) nut(k, x + (i / 7 - .5) * (w - .8), 3.95 + Math.sin(i * 1.9) * .2, .7, .4, .3, .34, i % 3 ? (i % 2 ? '#9a5fc8' : '#b98ae0') : '#4d9a4c', { low: 1, g: -.25 });
  if (r() < .4) for (let i = 0; i < 4; i++) non(k, x + (i - 1.5) * .8, 2.45, 1.05, .8);
}

// nhà vườn: hàng rào chè tàu, cổng nhỏ, nhà rường mái thấp lùi sau sân
NHA.nhaRuong = (k, r, x, w, d) => {
  const c = pickR(r, ['#94523e', NGOI_XAM, '#8a5648']), z = -6.4, n = Math.max(3, Math.round(w / 2.4));
  k.quad(x, .03, -4, w - .1, 8, '#86b85c', { rx: -Math.PI / 2, to: 'ground', g: 2 }); k.quad(x, .05, -1.6, 1.8, 3.4, '#c9a07a', { rx: -Math.PI / 2, to: 'ground', g: 1 });
  k.box(x, 0, z, w - .8, .55, 6.4, '#b9ab94'); k.box(x, .55, z - .6, w - 1.6, 3, 4.6, '#efdcae'); for (let i = 0; i <= n; i++) k.cyl(x - (w - 1.8) / 2 + i * (w - 1.8) / n, .55, z + 2.7, .15, .15, 3, '#6b3a24', { seg: 8 });
  for (let i = 0; i < n; i++) { const px = x - (w - 1.8) / 2 + (i + .5) * (w - 1.8) / n; k.box(px, .6, z + 1.75, (w - 1.8) / n - .35, 2.6, .1, '#7a4428'); k.box(px, .9, z + 1.82, (w - 1.8) / n - .75, 1.9, .06, r() < .7 ? '#ffd789' : '#38546b', { g: r() < .7 ? 1 : 0 }); }
  maiCong(k, 3.55, w + .3, 8, 2.9, c, z, x);
  for (const s of [-1, 1]) { const L = (w - 2.8) / 2; k.box(x + s * (1.4 + L / 2), 0, -.05, L, 1.25, .75, '#3f7f42', { g: -.25 }); k.box(x + s * (1.4 + L / 2), 1.25, -.05, L, .12, .8, '#5a9f50', { g: -.25 }); k.box(x + s * 1.15, 0, 0, .55, 2.7, .6, '#e6d2a2'); k.prism(x + s * 1.15, 2.7, 0, .8, .35, .85, .1, .1, GACH); }
  k.box(x, 2.45, 0, 2.9, .3, .55, '#e6d2a2'); k.prism(x, 2.75, 0, 3.5, .75, 1.3, 3.1, .1, c); k.at(x + (r() < .5 ? -1 : 1) * (w / 2 - 1.1), 0, -2, 0, () => palm(k, r, 0, 0, 5 + r() * 1.4)); for (let i = 0; i < 3; i++) plant(k, x + 1.7 + i * .8, .05, -2.4, .3, pickR(r, ['#9a5fc8', '#ffb02e', '#3f9a4a']));
};

Object.assign(BUILD, {
  // Đại Nội: hào sen, tường thành, bốn cổng, điện Thái Hoà ở giữa. Chiếm 2 x 2 ô, tâm ở giữa
  citadel(k, r) {
    const Q = (x, z, w, d, c, y, g = 1) => k.quad(x, y, z, w, d, c, { rx: -Math.PI / 2, to: 'ground', g });
    Q(0, 0, 110, 110, '#86b85c', .06, 2); for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => {
      Q(0, 48, 104, 8, '#3f8f8a', .1, 3); for (const e of [-1, 1]) { k.box(e * 29, 0, 52.2, 46, .55, .45, '#b9a98a'); k.box(e * 26, 0, 43.8, 41, .5, .4, '#b9a98a'); for (let i = 0; i < 11; i++) sen(k, r, e * (8 + i * 3.7), .13, 45.6 + r() * 4.8); }
      // cầu qua hào và tường thành
      k.box(0, 0, 48, 9, .5, 9.4, '#cbb48c'); for (const e of [-1, 1]) { k.box(e * 4.4, .5, 48, .35, .85, 9.4, '#efe0bc'); k.box(e * 24.5, 0, 41, 34, 4.6, 2.2, GACH); k.box(e * 24.5, 4.6, 41, 34.4, .35, 2.6, '#c9a07a'); for (let i = 0; i < 14; i++) k.box(e * (9 + i * 2.45), 4.95, 41.9, 1.3, .75, .5, GACH); for (let i = 0; i < 4; i++) k.box(e * 24.5, .9 + i * .95, 42.12, 34, .08, .06, shade(GACH, .78)); for (let i = 0; i < 4; i++) tree(k, r, e * (12 + i * 9), 53.8, i % 2 ? 'phuong' : 'dau', .75); }
      k.box(41, 0, 41, 5, 6, 5, shade(GACH, .92)); k.at(41, 0, 41, 0, () => maiCong(k, 6, 6.6, 6.6, 2.2));
      if (!s) { // Ngọ Môn: nền đá chữ U, năm lối, lầu Ngũ Phụng hai tầng mái
        k.box(0, 0, 40, 25, 6.6, 6.4, '#b98f6e'); for (const e of [-1, 1]) k.box(e * 10.6, 0, 43.4, 4.6, 6.6, 3, '#b98f6e'); k.box(0, 6.6, 40, 25.6, .5, 7, '#efe0bc'); for (const e of [-1, 1]) k.box(e * 10.6, 6.6, 43.4, 5.2, .5, 3.6, '#efe0bc');
        for (const px of [-5.6, 0, 5.6]) { const g = px ? 1 : 1.25; k.box(px, 0, 43.24, 3 * g, 4 * g, .1, '#efe0bc'); k.box(px, 0, 43.3, 2.3 * g, 3.6 * g, .1, '#4a2018'); for (let i = 0; i < 4; i++) for (const q of [-.5, .5]) nut(k, px + q * g, .8 + i * .7, 43.4, .09, .09, .06, '#f2c14a'); }
        for (let i = 0; i < 9; i++) for (const z of [38, 42]) k.cyl(-10 + i * 2.5, 7.1, z, .2, .2, 3.3, DO_SON, { seg: 8 }); k.box(0, 7.1, 40, 19, 3.2, 3, '#c9482e'); for (let i = 0; i < 8; i++) k.box(-8.75 + i * 2.5, 7.5, 41.54, 1.6, 2.3, .06, '#ffcf80', { g: 1.1 });
        maiCong(k, 10.4, 24, 8.4, 2, NGOI_VANG, 40); k.box(0, 12.2, 40, 11.5, 2.3, 2.8, '#c9482e'); for (let i = 0; i < 5; i++) k.box(-4.4 + i * 2.2, 12.6, 41.44, 1.4, 1.5, .06, '#ffcf80', { g: 1.1 }); maiCong(k, 14.4, 15, 6.4, 2.6, NGOI_VANG, 40);
        for (const e of [-1, 1]) { k.box(e * 10.6, 7.1, 43.4, 3, 2.4, 2.4, '#c9482e'); maiCong(k, 9.5, 5.2, 4.6, 1.8, NGOI_VANG, 43.4, e * 10.6); } Z.sign(k, 0, 5.05, 43.35, 6.2, 1.35, 'NGỌ MÔN', '#8a1f1a', '#ffe07a');
      } else { k.box(0, 0, 41, 14, 7, 4, '#c98a5a'); k.box(0, 7, 41, 14.6, .4, 4.6, '#efe0bc'); for (const px of [-4.2, 0, 4.2]) { const g = px ? .9 : 1.25; k.box(px, 0, 43.04, 2.9 * g, 4.2 * g, .1, '#efe0bc'); k.box(px, 0, 43.1, 2.2 * g, 3.7 * g, .1, '#4a2018'); } for (const px of [-4.6, 4.6]) maiCong(k, 7.4, 5.4, 5, 1.6, NGOI_VANG, 41, px); k.box(0, 7.4, 41, 4.6, 1.9, 2.8, '#c9482e'); maiCong(k, 9.3, 7.4, 5.4, 2.1, NGOI_VANG, 41); Z.sign(k, 0, 5.6, 43.15, 5.6, 1.15, 'ĐẠI NỘI', '#8a1f1a', '#ffe07a'); }
    });
    // sân chầu, điện Thái Hoà, hai nhà bên
    Q(0, 14, 34, 48, '#d9c49a', .1); Q(0, 14, 6, 48, '#e9dcc0', .13); k.box(0, 0, -8, 38, 1.4, 17, '#c9b48e'); for (let i = 0; i < 4; i++) k.box(0, 0, 1.2 + i * .6, 10, 1.2 - i * .3, .7, '#d9c8a4'); k.box(0, 1.4, -9, 31, 5, 10, '#b8382a'); for (let i = 0; i < 11; i++) { k.cyl(-16 + i * 3.2, 1.4, -2.4, .32, .32, 5, DO_SON, { seg: 9 }); if (i < 10) k.box(-14.4 + i * 3.2, 1.7, -3.94, 2.2, 3.8, .08, '#ffc56a', { g: 1 }); }
    maiCong(k, 6.4, 39, 17, 3, NGOI_VANG, -8); k.box(0, 9, -8, 25, 1.8, 5, '#c9482e'); maiCong(k, 10.6, 30, 9.5, 3.2, NGOI_VANG, -8);
    for (const e of [-1, 1]) { k.box(e * 28, 0, 6, 7, 4, 18, '#c9583a'); k.at(e * 28, 0, 6, Math.PI / 2, () => maiCong(k, 4, 20, 9, 2.4)); for (let i = 0; i < 5; i++) k.box(e * 24.45, .8, -.8 + i * 3.4, .08, 2.3, 1.7, '#ffc56a', { g: 1 }); for (const z of [-30, -22, 24, 31]) tree(k, r, e * (18 + r() * 12), z, z < 0 ? 'phuong' : 'hoa', 1.1); for (const z of [14, 22, 30]) { k.cyl(e * 8, 0, z, .75, .9, 1, '#7a6a4a', { seg: 10 }); k.cyl(e * 8, 1, z, .9, .75, .35, '#9a855a', { seg: 10 }); } }
    k.box(0, 0, -29, 20, 5, 8, '#e0b04a'); maiCong(k, 5, 23, 11, 3, NGOI_VANG, -29);
  },
  // Kỳ Đài: ba tầng thành, cột cờ cao
  flag(k, r) {
    k.quad(0, .06, 0, 46, 46, '#86b85c', { rx: -Math.PI / 2, to: 'ground', g: 2 }); for (const [w, h] of [[46, 4], [4, 46]]) k.quad(0, .09, 0, w, h, '#e0c79a', { rx: -Math.PI / 2, to: 'ground', g: 1 });
    let y = 0; for (const [w, h, c] of [[30, 4.4, GACH], [22, 4, '#b38262'], [14, 3.8, '#bd8d6c']]) { k.prism(0, y, 0, w, h, w, w - 1.4, w - 1.4, c); k.box(0, y + h, 0, w - 1.2, .35, w - 1.2, '#dcc096'); for (let s = 0; s < 4; s++) k.at(0, y + h + .35, 0, s * Math.PI / 2, () => { for (let i = 0, n = w / 2.2 | 0; i <= n; i++) k.box(-(w - 1.8) / 2 + i * (w - 1.8) / n, 0, (w - 1.8) / 2, 1, .7, .4, c); }); y += h; }
    k.cyl(0, y, 0, 1.7, 1.2, 2, '#efe0bc', { seg: 8 }); k.cyl(0, y + 2, 0, .42, .2, 25, '#f1ead8', { seg: 10 }); k.ball(0, y + 27.2, 0, .4, .4, .4, '#f2c14a'); for (const q of [9, 17]) k.cyl(0, y + q, 0, .75, .75, .3, '#d9c8a4', { seg: 8 });
    { const X = 4.2, Y = y + 23.4; for (let i = 0; i < 6; i++) k.box(.3 + i * 1.35 + .68, Y - 2.6 + Math.sin(i * 1.1) * .16, Math.sin(i * 1.1) * .35, 1.38, 5.2, .1, '#da251d', { ry: -Math.cos(i * 1.1) * .25, g: .4 }); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + i * TAU / 5; k.at(X + Math.cos(a) * .75, Y + Math.sin(a) * .75, s * .5, 0, () => k.rot(0, 0, a - Math.PI / 2, () => k.prism(0, -.55, 0, .75, 1.35, .06, .04, .06, '#ffe14d', { g: .7 }))); } }
    for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { k.box(0, 0, 15.1, 5, 3.6, .5, '#efe0bc'); k.box(0, 0, 15.4, 3.2, 2.9, .1, '#4a2018'); k.box(0, 0, 22.4, 9, 2.1, .5, '#c9a07a'); Z.sign(k, 0, .4, 22.7, 8, 1.4, 'KỲ ĐÀI', '#8a1f1a', '#ffe07a'); for (const e of [-1, 1]) { tree(k, r, e * 19.5, 19.5, 'phuong', .95); k.at(e * 9.5, 0, 19.3, 0, () => { k.cyl(-1.4, .8, 0, .32, .42, 2.8, '#4a5648', { seg: 9, rz: -Math.PI / 2 + .12 }); for (const z of [-.5, .5]) k.cyl(0, .5, z, .5, .5, .16, '#6b4230', { rx: Math.PI / 2, seg: 12 }); }); for (let i = 0; i < 4; i++) nut(k, e * (6 + i * 1.3), .4, 22, .6, .4, .45, i % 2 ? '#9a5fc8' : '#4d9a4c', { low: 1, g: -.25 }); } });
  },
  // tháp chùa bảy tầng bát giác bên sông
  pagoda(k, r) {
    k.quad(0, .06, 0, 46, 46, '#7fae58', { rx: -Math.PI / 2, to: 'ground', g: 2 }); for (const [w, h] of [[46, 5], [5, 46]]) k.quad(0, .09, 0, w, h, '#e0c79a', { rx: -Math.PI / 2, to: 'ground', g: 1 });
    for (let i = 0; i < 4; i++) k.cyl(0, i * .45, 0, 10.4 - i * .8, 10.2 - i * .8, .45, i % 2 ? '#d9c8a4' : '#c9b48e', { seg: 8 }); let y = 1.8; for (let i = 0; i < 7; i++) { const R = 6 - i * .55, h = 3.7 - i * .16; k.cyl(0, y, 0, R, R * .97, h, i % 2 ? '#e3a184' : '#dc9678', { seg: 8 }); for (let a = 0; a < 8; a++) { const t = a * TAU / 8 + TAU / 16, q = R * .925; k.at(Math.sin(t) * q, y, Math.cos(t) * q, t, () => { k.box(0, .5, .02, R * .32, h * .62, .12, '#efe0bc'); k.box(0, .6, .08, R * .22, h * .5, .1, a % 2 ? '#7a2f22' : '#ffcf80', { g: a % 2 ? 0 : 1 }); }); } k.cyl(0, y + h - .1, 0, R + 1, R + .1, .7, '#8a6a56', { seg: 8 }); k.cyl(0, y + h - .25, 0, R + 1.05, R + 1.05, .18, '#e9cfa0', { seg: 8 }); y += h + .35; }
    k.cyl(0, y, 0, 2.6, .5, 1.6, '#8a6a56', { seg: 8 }); k.cyl(0, y + 1.6, 0, .45, .1, 2.4, '#f2c14a', { seg: 8 }); k.ball(0, y + 2, 0, .6, .5, .6, '#f2c14a');
    for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { for (const e of [-1, 1]) { k.box(e * 3.6, 0, 22, 1.1, 5.4, 1.1, '#efdcae'); k.prism(e * 3.6, 5.4, 22, 1.6, .9, 1.6, .2, .2, '#8a6a56'); k.box(e * 13.4, 0, 22.4, 18.4, 1.5, .5, '#d9b88a'); k.box(e * 13.4, 1.5, 22.4, 18.6, .22, .8, '#8a6a56'); } k.box(0, 4, 22, 6.2, 1.5, .7, '#efdcae'); maiCong(k, 5.5, 8.4, 2.6, 1.2, '#8a6a56', 22); Z.sign(k, 0, 4.1, 22.45, 5.4, 1.15, 'THÁP CHÙA', '#7a1f1a', '#ffe6a6'); thong(k, r, 16, 16, .95); thong(k, r, 19.4, 10, .8); thong(k, r, 10, 19, .72); plant(k, 6, 0, 18, .7, '#9a5fc8'); plant(k, -6, 0, 18, .7, '#ffb02e'); });
  },
  // tiệm nón lá: một chiếc nón khổng lồ trên mái
  hat(k, r, w) {
    k.box(0, 0, -6, w, 6.4, 11.6, '#c7a3dc'); k.prism(0, 6.4, -6, w + .8, 2.2, 12.6, w + .8, .4, '#7a4a5a'); k.box(0, .1, .04, w - 1, 3.2, .1, '#ffe2a6', { g: 1.1 }); Z.sign(k, 0, 3.7, .3, w - 2, 1.55, 'NÓN LÁ BÀI THƠ', '#6a2f8a', '#ffe9b0'); for (const x of [-4.4, 0, 4.4]) win(k, r, x, 5.35, .02, 1.1, .85, '#6a2f8a', 1);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) k.cyl(-w / 2 + 1.3 + i * (w - 2.6) / 8, .85 + j * .85, .3, .46, .02, .4, ['#f3e2b4', '#efd79a', '#f7ecd0'][(i + j) % 3], { seg: 12, g: .55, rx: .5 }); for (const s of [-1, 1]) for (let i = 0; i < 8; i++) k.cyl(s * (w / 2 - 1), .5 + i * .13, 1.2, .55, .03, .42, i % 2 ? '#f3e2b4' : '#e9cf8e', { seg: 14 }); k.cyl(-w / 2 + 1, 0, 1.2, .4, .4, .5, '#8a5a3a', { seg: 9 }); k.cyl(w / 2 - 1, 0, 1.2, .4, .4, .5, '#8a5a3a', { seg: 9 });
    k.cyl(0, 8.3, -2, .25, .25, 1.4, '#8a5a3a', { seg: 8 }); k.cyl(0, 9.4, -2, 4.4, .08, 3.6, '#f3e2b4', { seg: 28, g: .3 }); for (let i = 0; i < 9; i++) { const t = i / 9; k.torus(0, 9.45 + t * 3.55, -2, 4.42 * (1 - t) + .06, .05, '#c9a45a', { rx: Math.PI / 2, ts: 28 }); } for (const s of [-1, 1]) k.limb([s * 3.4, 9.5, -1.4], [s * 1.2, 7.7, -.3], .16, .12, '#b56be0', { seg: 7 });
  }
});

// ---------- Sông Hương, cầu Trường Tiền, núi Ngự ----------
Object.assign(City.prototype, {
  huong(k, r, bx, cx) {
    const w = KW(); for (const s of [-1, 1]) k.at(cx, 0, 0, s > 0 ? 0 : Math.PI, () => {
      k.quad(0, .18, (HB + w) / 2, HB * 2, HB - w, '#86b85c', { rx: -Math.PI / 2, to: 'ground', g: 2 }); k.quad(0, .2, HB - 2, HB * 2, 4, '#dcc19a', { rx: -Math.PI / 2, to: 'ground', g: 1 }); k.quad(0, .2, w + 1.3, HB * 2, 2.4, '#e0c79a', { rx: -Math.PI / 2, to: 'ground', g: 1 }); k.box(0, 0, HB - .1, HB * 2, .19, .24, '#f1e8d4'); k.box(0, -2.4, w - .1, HB * 2, 2.6, .5, '#a8987a');
      for (let i = 0; i < 19; i++) k.box(-27 + i * 3, .18, w + .2, .22, .95, .22, '#efe0bc'); for (const y of [.65, 1.08]) k.box(0, y, w + .2, HB * 2, .1, .14, '#9a7ab8');
      for (let i = 0; i < 6; i++) { const x = -23.5 + i * 9.4; k.at(x, .18, w + 4, 0, () => tree(k, r, 0, 0, ['phuong', 'lieu', 'hoa'][i % 3], .95)); k.box(x + 4.6, .62, w + 3, 2, .1, .6, '#a8713f'); for (const q of [-.75, .75]) k.box(x + 4.6 + q, .18, w + 3, .12, .44, .5, '#3a3640'); for (let q = 0; q < 4; q++) nut(k, x + 2 + q * .8, .42, w + 5.6, .5, .3, .42, q % 2 ? '#9a5fc8' : '#4d9a4c', { low: 1, g: -.25 }); }
      k.at(-9, .18, HB - 1.2, 0, () => this.lamp(k, 0, 0)); k.at(9, .18, HB - 1.2, 0, () => this.lamp(k, 0, 0)); if (bx % 2) stall(k, r, 18, w + 6.4, 0);
    });
    k.quad(cx, -1.3, 0, S, w * 2, '#3f8a92', { rx: -Math.PI / 2, to: 'ground', g: 3 });
    // thuyền rồng
    k.at(cx - 9 + r() * 14, -1.3, (bx % 2 ? 1 : -1) * 5.5, Math.PI / 2 + (r() - .5) * .16, () => {
      k.prism(0, 0, 0, 2.6, 1.1, 11, 3.6, 13.5, bx % 2 ? '#2f7f6a' : '#c23a2a'); k.box(0, 1.1, 0, 3.4, .12, 12.4, '#e0a02c'); k.box(0, 1.2, -.6, 2.6, 2, 8, '#ffd98a', { g: 1 }); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) k.cyl(s * 1.5, 1.2, -4.6 + i * 1.6, .1, .1, 2.1, DO_SON, { seg: 6 }); k.at(0, 0, -.6, Math.PI / 2, () => maiCong(k, 3.3, 9.6, 3.9, 1.2)); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) denHoi(k, s * 1.7, 2.9, -3.8 + i * 1.6, .7, i % 2 ? '#ffb02e' : '#e0301e');
      let A = [0, 1.2, 6]; for (const p of [[0, 2.3, 7], [0, 3.4, 6.9], [0, 4.1, 7.6]]) { k.limb(A, p, .42, .36, '#e0a02c', { seg: 8 }); A = p; } k.ball(0, 4.3, 8, .5, .45, .8, '#e0a02c'); for (const s of [-1, 1]) { k.ball(s * .33, 4.6, 8.1, .13, .15, .13, '#fff', { low: 1 }); k.limb([s * .25, 4.7, 7.6], [s * .55, 5.5, 7], .1, .03, '#c23a2a', { cap: 0, seg: 5 }); } for (let i = 0; i < 4; i++) k.ball(0, 2 + i * .75, 6.45 - i * .02, .12, .34, .3, '#c23a2a', { low: 1 }); k.limb([0, 1.2, -6.4], [0, 3.4, -7.6], .34, .06, '#e0a02c', { seg: 7 });
    });
    for (let i = 0; i < 2; i++) k.at(cx - 20 + i * 34 + r() * 6, -1.25, (bx % 2 ? -1 : 1) * (6 + r() * 5), Math.PI / 2 + (r() - .5) * .4, () => { k.prism(0, 0, 0, .9, .6, 4.8, 1.6, 6.2, '#6b4230'); k.box(0, .6, 0, 1.2, .06, 4.8, '#a8713f'); k.box(0, .65, -1.4, .5, .9, .4, '#8a5fc0'); k.ball(0, 1.75, -1.4, .2, .22, .2, '#f0c79a', { low: 1 }); non(k, 0, 1.82, -1.4, 1.05); k.limb([.4, 1.3, -1.3], [1.5, -.1, -2.4], .04, .04, '#8a6a44', { cap: 0, seg: 5 }); });
    for (let i = 0; i < 20; i++) { const x = cx - 30 + r() * 60, z = (r() - .5) * (w * 2 - 4), c = MHOA[r() * 7 | 0]; k.cyl(x, -1.28, z, .2, .34, .16, c, { seg: 6, g: .5 }); k.ball(x, -1.02, z, .1, .15, .1, '#ffe07a', { low: 1, g: 5 }); } for (let i = 0; i < 12; i++) sen(k, r, cx - 26 + r() * 52, -1.26, (r() < .5 ? -1 : 1) * (w - 1.2 - r() * 1.6));
  },
  // cầu Trường Tiền: ba nhịp vòm thép, tối lên đèn đổi màu; hai cầu còn lại chỉ có đèn trụ
  cauHuong(k, x, as, W, Y, i) {
    const w = KW(); this.bridge(k, x, as, W, Y, w); if (i !== M.mid.tt) { for (const s of [-1, 1]) for (const z of [-11, 0, 11]) { const y = Road.h(x, z); k.cyl(x + s * (RW + .25), y + .2, z, .08, .07, 4, '#4a5a68', { seg: 6 }); k.ball(x + s * (RW + .25), y + 4.4, z, .32, .32, .32, '#ffe9a8', { low: 1, g: 4 }); } return; }
    const T = '#e4e9ec', DEN = ['#ff8ac0', '#b98ae0', '#7fc6ff']; [-15.6, 0, 15.6].forEach((z, n) => {
      const R = 7.7, H = 5.4, y0 = n === 1 ? 1.45 : .35; for (const s of [-1, 1]) {
        const X = x + s * (RW + .55), P = t => [X, y0 + Math.sin(t) * H, z - Math.cos(t) * R]; for (let q = 0; q < 12; q++) { const a = P(q * Math.PI / 12), b = P((q + 1) * Math.PI / 12); k.limb(a, b, .24, .24, T, { cap: 0, seg: 6 }); k.limb([a[0] + s * .22, a[1] + .2, a[2]], [b[0] + s * .22, b[1] + .2, b[2]], .07, .07, DEN[n], { cap: 0, seg: 4, g: 2.6 }); if (q) { k.limb([X, y0, a[2]], a, .08, .08, T, { cap: 0, seg: 5 }); if (q > 1) { const c = P((q - 1) * Math.PI / 12); k.limb([X, y0, c[2]], a, .05, .05, T, { cap: 0, seg: 4 }); } } }
        k.box(X, y0 - .15, z, .4, .4, R * 2, T);
      } for (const t of [Math.PI / 2 - .3, Math.PI / 2 + .3]) k.limb([x - RW - .55, y0 + Math.sin(t) * H, z - Math.cos(t) * R], [x + RW + .55, y0 + Math.sin(t) * H, z - Math.cos(t) * R], .12, .12, T, { cap: 0, seg: 5 });
    });
    for (const e of [-1, 1]) k.at(x + RW + 2.2, .18, e * 25.6, e > 0 ? 0 : Math.PI, () => { k.box(0, 0, 0, 3.4, 1.7, .4, '#c9b48e'); Z.sign(k, 0, .3, .3, 3.1, .95, 'CẦU TRƯỜNG TIỀN', '#4a2f6a', '#ffe9b0'); });
  },
  // đồi thông ở chân trời, thêm vào nền thành phố chung
  nuiNgu(r) {
    const k = new Kit(), R0 = nx(NN - 1), G = ['#5f8f6a', '#6f9f72', '#7aa58a']; for (let i = 0; i < 17; i++) { const a = Math.PI * (.08 + .84 * i / 16), d = R0 + 150 + r() * 70, h = 20 + r() * 34, w = 40 + r() * 30; k.ball(Math.cos(a) * d * 1.1, -6, Math.sin(a) * d, w, h, w, G[i % 3]); }
    k.prism(R0 * .15, -2, R0 + 190, 150, 74, 80, 46, 14, '#5a8a70'); const m = k.build(this.mats, false); m.traverse(o => { o.castShadow = false; }); this.g.add(m);
  }
});
