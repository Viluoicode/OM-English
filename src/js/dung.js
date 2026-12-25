// dung.js: nhà, địa điểm và cảnh trí riêng của từng cung đường (cao ốc, biệt thự, tập thể, hồ, đường tàu, bến sông)
'use strict';
const LEN = '#e0301e'; // đỏ lồng đèn
function longDen(k, x, y, z, s = 1, c = LEN) { k.ball(x, y, z, .26 * s, .3 * s, .26 * s, c, { low: 1, g: 1.6 }); k.box(x, y + .24 * s, z, .2 * s, .07 * s, .2 * s, '#e9b13a'); k.box(x, y - .32 * s, z, .2 * s, .07 * s, .2 * s, '#e9b13a'); k.box(x, y - .6 * s, z, .05 * s, .28 * s, .05 * s, '#e9b13a'); }
function coDo(k, x, y, z, s = 1) { k.limb([x, y, z], [x, y + 1.1 * s, z + 1.5 * s], .025, .02, '#d9c9a0', { cap: 0, seg: 5 }); k.box(x, y + .05 * s, z + 1.05 * s, .03, .72 * s, 1.0 * s, '#da251d', { g: -.25 }); for (const q of [-1, 1]) k.cyl(x + q * .025, y + .41 * s, z + 1.05 * s, .17 * s, .17 * s, .01, '#ffe14d', { rz: Math.PI / 2, seg: 5, g: -.25 }); }
// chi tiết phố Bắc và phố người Hoa thêm lên nhà ống
function nhaBac(k, r, x, w, H, fl, tr, far) {
  if (far) return; const g0 = 3.7;
  if (ST.cl) {
    k.cyl(x, H + .3, .06, w * .3, w * .3, .16, '#fff0cf', { rx: Math.PI / 2, seg: 16 }); k.box(x, H + .3, .1, w * .22, .5, .12, tr);
    for (const s of [-1, 1]) if (r() < .75) longDen(k, x + s * (w / 2 - .4), 2.35, 1.0, .9);
    if (r() < .85) { const bx = x + (r() < .5 ? -1 : 1) * (w / 2 - .2), n = 3 + (r() * 2 | 0), c = pickR(r, ['#c4211a', '#0f6b4a', '#d9a21b', '#1f3f8a']), h = n * .82 + .3; k.box(bx, g0 + .3, .75, .2, h, .95, c); k.box(bx, g0 + .38, .75, .22, h - .16, .8, '#ffe9a0', { g: 1.1 }); for (let i = 0; i < n; i++) { const y = g0 + .5 + i * .82; k.box(bx, y, .75, .25, .6, .1, c, { g: .5 }); k.box(bx, y + .42, .75, .25, .09, .56, c, { g: .5 }); k.box(bx, y + .12 + (i % 2) * .1, .75, .25, .09, .5, c, { g: .5 }); } }
    return;
  }
  k.box(x, 0, .05, w, .55, .14, '#8d8a72'); // chân tường rêu
  if (r() < .24) coDo(k, x + w / 2 - .35, g0 + .3, .15);
  if (r() < .3) { const c = pickR(r, ['#c4211a', '#1f6b52', '#1f3f8a']); k.box(x - w / 2 + .3, g0 + .5, .7, .14, 1.9, .75, c); for (let j = 0; j < 3; j++) k.box(x - w / 2 + .3, g0 + .75 + j * .52, .7, .18, .26, .42, '#ffe9a0', { g: .7 }); }
  if (r() < .35) { k.quad(x, 3.1, 1.15, w, 2.3, pickR(r, ['#3f7fae', '#5a8f5a', '#c9b48a']), { rx: -1.12, to: 'base2' }); }
  if (r() < .3) { k.limb([x + w * .2, H + .4, -1], [x + w * .2, H + 2.4, -1], .03, .02, '#5a5660', { cap: 0, seg: 5 }); for (let i = 0; i < 3; i++) k.box(x + w * .2, H + 1.6 + i * .3, -1, .9 - i * .2, .03, .03, '#5a5660'); }
}
function lieu(k, r, x, z, s = 1) { // liễu rủ
  const h = 4.6 * s, L = ['#5f9e4a', '#7fb95a', '#9fcf6a']; k.limb([x, 0, z], [x + .5, h * .6, z], .24 * s, .17 * s, '#6b4a34', { seg: 8 }); k.limb([x + .5, h * .6, z], [x + .2, h, z], .17 * s, .1, '#6b4a34', { seg: 8 });
  for (let i = 0; i < 9; i++) { const a = i * 2.4, q = Math.sqrt((i + .5) / 9) * 1.5 * s; k.ball(x + .3 + Math.cos(a) * q, h + .5 - q * .25, z + Math.sin(a) * q, .85 * s, .6 * s, .85 * s, L[i % 3], { low: 1, g: -.25, top: .75 }); }
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, q = (1.35 + (i % 3) * .5) * s, l = (2.2 + r() * 1.4) * s, X = x + .3 + Math.cos(a) * q, Z2 = z + Math.sin(a) * q; k.limb([X, h + .35, Z2], [X + Math.cos(a) * .3, h + .3 - l, Z2 + Math.sin(a) * .3], .2 * s, .05 * s, L[i % 3], { g: -.25, seg: 5, cap: 0 }); }
}

const NHA = {
  // cao ốc kính, đế thương mại hai tầng
  cao(k, r, x, w, d) {
    const H = 34 + r() * r() * 62, g = pickR(r, [['#3f86a8', '#cfe3ea'], ['#4f7f9f', '#f1ede2'], ['#2f6f86', '#e7c98f'], ['#5a7f8a', '#dfe6e8']]), D = Math.max(d, 12), z = -D / 2 - .6;
    k.box(x, 0, -D / 2, w - .1, 7.6, D, '#ece5d6'); k.box(x, .1, .05, w - 1.2, 3.3, .1, '#ffe2a6', { g: 1.2 }); for (let i = 0; i < 5; i++) k.box(x - w / 2 + .8 + i * (w - 1.6) / 4, .1, .14, .22, 6.8, .16, g[1]); k.box(x, 3.6, .3, w - .1, .5, 1, shade(g[0], .8)); k.box(x, 4.4, .06, w - 1.4, 2.4, .1, '#8fd0e0', { g: .7 });
    shopSign(k, r() * 18 | 0, x, 3.75, .95, Math.min(6.5, w - 3), 1.2);
    k.box(x, 7.6, z, w - 1.4, H, D - 1.4, g[0]); const n = H / 3.3 | 0; for (let i = 0; i <= n; i++) k.box(x, 7.6 + i * H / n, z, w - 1.2, .22, D - 1.2, g[1]);
    const m = Math.round(w / 2.6); for (let i = 0; i <= m; i++) k.box(x - (w - 1.4) / 2 + i * (w - 1.4) / m, 7.6, -.62 - .7 + .02, .16, H, .22, g[1]);
    for (let i = 0; i < n * 1.6; i++) { const f = r() * n | 0, c = r() * m | 0; k.box(x - (w - 1.4) / 2 + (c + .5) * (w - 1.4) / m, 7.9 + f * H / n, -1.28, (w - 1.4) / m - .35, H / n - .55, .06, r() < .7 ? '#ffe2a0' : '#cfefff', { g: 1.1 }); }
    const t = r(); if (t < .4) { k.box(x, 7.6 + H, z, w * .5, 3.4, D * .5, g[1]); k.limb([x, H + 11, z], [x, H + 19, z], .2, .06, '#cfd4da'); k.ball(x, H + 19, z, .3, .3, .3, '#ff4a3a', { g: 3 }); } else if (t < .7) k.prism(x, 7.6 + H, z, w - 1.4, 5, D - 1.4, w * .3, D * .2, g[1]); else { k.cyl(x, 7.6 + H, z, w * .32, w * .32, .7, '#dfe6e8', { seg: 20 }); k.torus(x, 8.6 + H, z, w * .3, .14, '#f2b21b', { rx: Math.PI / 2, g: 1 }); }
  },
  // biệt thự Pháp vàng, cửa chớp xanh
  villa(k, r, x, w, d) {
    const c = pickR(r, ['#f2c14e', '#eebf57', '#f3d489', '#e9ad45']), tr = pickR(r, ['#2f6b52', '#2a5f4c']), fl = 2 + (r() * 1.6 | 0), H = 4 + (fl - 1) * 3.7, n = Math.max(3, Math.round(w / 2.9)), W = '#fff3d6';
    k.box(x, 0, -d / 2 - .2, w - .3, H, d - .4, c); k.box(x, 0, -.1, w - .2, .8, .5, '#b9ab8a'); for (let f = 1; f <= fl; f++) k.box(x, f === fl ? H - .3 : 4 + (f - 1) * 3.7 - .1, -.1, w - .1, .3, .7, W); for (const s of [-1, 1]) for (let i = 0; i < H / .75 - 1; i++) k.box(x + s * (w / 2 - .5), .8 + i * .75, -.12, i % 2 ? .75 : 1.05, .6, .5, W);
    const si = r() * 18 | 0;
    for (let i = 0; i < n; i++) { const px = x - w / 2 + 1.5 + i * (w - 3) / (n - 1), mid = i === (n >> 1); k.box(px, .15, .05, mid ? 2.2 : 1.7, 2.8, .12, W); k.box(px, .15, .1, mid ? 1.8 : 1.35, 2.7, .08, mid ? '#5a3a24' : '#ffdf9a', { g: mid ? 0 : 1 }); k.geo(new T3.TorusGeometry(mid ? 1 : .76, .12, 5, 10, Math.PI), k.mat(px, 2.85, .1, 1, .7, 1), W); for (let f = 1; f < fl; f++) { win(k, r, px, 4.75 + (f - 1) * 3.7, .02, 1.0, 2.05, tr, r() < .6); k.box(px, 4.35 + (f - 1) * 3.7, .45, 1.7, .12, .75, W); for (let b = 0; b < 6; b++) k.box(px - .75 + b * .3, 4.45 + (f - 1) * 3.7, .78, .04, .75, .04, '#2b3440'); k.box(px, 5.2 + (f - 1) * 3.7, .78, 1.65, .06, .06, '#2b3440'); if (r() < .5) plant(k, px, 4.45 + (f - 1) * 3.7, .55, .22, pickR(r, ['#d8488a', '#3f9a4a', '#ffb02e'])); } }
    k.prism(x, H, -d / 2 - .2, w + .2, 2.6, d, w - 2, d - 3, '#6f5a58'); k.prism(x, H + 2.6, -d / 2 - .2, w - 1.9, 1.1, d - 2.9, w * .5, .3, '#a8483a'); for (let i = 1; i < n - 1; i++) { const px = x - w / 2 + 1.5 + i * (w - 3) / (n - 1); k.box(px, H + .3, -.75, 1.3, 1.8, 1.4, W); k.box(px, H + .5, -.02, .9, 1.3, .06, '#ffdf9a', { g: 1 }); k.prism(px, H + 2.1, -.75, 1.7, .6, 1.7, .1, 1.5, '#6f5a58'); }
    shopSign(k, si, x, 3.35, .5, Math.min(5, w - 3), .9); if (r() < .5) coDo(k, x + w / 2 - .8, 3.6, .2, 1.15);
  },
  // nhà tập thể năm tầng, ban công cơi nới kiểu chuồng cọp
  tapthe(k, r, x, w, d) {
    const c = pickR(r, ['#e0b04a', '#d9c08a', '#cdb487', '#c9bfa6']), fh = 3.1, H = 3.6 + 4 * fh, n = Math.round(w / 3.1), u = w / n, bar = '#4a5560';
    k.box(x, 0, -d / 2, w - .1, H, d, c); k.box(x, H, -d / 2, w + .1, .5, d + .3, '#b9ae96'); for (let i = 0; i < 9; i++) k.box(x - w / 2 + r() * w, 3 + r() * 8, .03, .5 + r() * 1.2, 1.5 + r() * 3, .04, shade(c, .84));
    for (let i = 0; i < n; i++) {
      const px = x - w / 2 + (i + .5) * u, st = i === (n >> 1);
      if (st) { k.box(px, 0, .05, u - .5, H - .4, .1, shade(c, .72)); for (let f = 0; f < 14; f++) k.box(px, 3.8 + f * .85, .12, u - 1, .32, .12, '#efe3c4'); k.box(px, 0, .12, 1.7, 2.7, .1, '#4a3a34'); k.box(px, 2.9, .5, 2.4, .16, 1, '#b9ae96'); k.box(px, 3.2, .2, 1.5, .8, .1, '#1d4e89'); k.box(px - .3, 3.35, .27, .13, .5, .02, '#fff', { g: .5 }); k.box(px + .28, 3.35, .27, .32, .5, .02, '#fff', { g: .5 }); continue; }
      const si = r() * 18 | 0, op = r() < .7; if (op) { k.box(px, .1, .06, u - .4, 2.6, .08, '#8a5a3e', { g: .75 }); shopFill(k, r, si, px, u - .5); shopSign(k, si, px, 2.85, .3, u - .3, .7); } else { k.box(px, .1, .06, u - .4, 2.6, .08, '#8fa0a5'); for (let q = 0; q < 8; q++) k.box(px, .3 + q * .3, .11, u - .4, .05, .04, '#74878c'); } if (r() < .5) k.quad(px, 2.95, 1.2, u - .1, 2.2, pickR(r, ['#3f7fae', '#5a8f5a', '#c9582f']), { rx: -1.15, to: 'base2' });
      for (let f = 0; f < 4; f++) {
        const y = 3.6 + f * fh, kind = r(), D = .9 + r() * .7, cc = pickR(r, ['#3f7f63', '#4a5560', '#7a4a34', '#5a7f9a', '#a8b0b0']);
        if (kind < .62) { // chuồng cọp
          k.box(px, y, D / 2, u - .15, .16, D, '#a89c84'); k.box(px, y + .16, D * .3, u - .5, 2.3, .06, r() < .55 ? '#ffd28a' : '#5a4a48', { g: r() < .6 ? .9 : 0 }); k.box(px, y + .16, D - .03, u - .2, .85, .05, r() < .5 ? cc : '#d9ccb0'); for (let b = 0; b <= 7; b++) k.box(px - (u - .25) / 2 + b * (u - .25) / 7, y + 1, D - .03, .045, 1.55, .045, bar); for (const q of [1.55, 2.1]) k.box(px, y + q, D - .03, u - .2, .045, .05, bar); for (const s of [-1, 1]) { k.box(px + s * (u / 2 - .1), y + .16, D / 2, .05, .85, D, cc); for (const q of [1.5, 2.1]) k.box(px + s * (u / 2 - .1), y + q, D / 2, .05, .045, D, bar); }
          k.box(px, y + 2.6, D / 2 + .1, u - .05, .07, D + .35, pickR(r, ['#8a9aa0', '#b5532f', '#3f7f8f', '#a89c84']), { rx: .12 }); if (r() < .6) for (let q = 0; q < 3; q++) k.box(px - .8 + q * .75, y + 1.3, D - .22, .5, .85, .04, pickR(r, ['#fff', '#e8483a', '#2e9ccc', '#f2b21b', '#f0a0b8', '#3f9a4a']), { g: -.25 }); if (r() < .5) plant(k, px + (r() - .5) * u * .5, y + .95, D - .25, .22, pickR(r, ['#3f9a4a', '#d8488a']));
        } else { k.box(px, y, .4, u - .1, .14, .8, '#b9ae96'); k.box(px, y + .14, .76, u - .2, .8, .08, c); k.box(px - .4, y + .1, .05, 1, 2.3, .08, '#3f6f5a'); k.box(px + .7, y + .95, .05, .9, 1.2, .08, r() < .6 ? '#ffd28a' : '#38546b', { g: r() < .6 ? 1 : 0 }); k.limb([px - u / 2 + .2, y + 2.2, .7], [px + u / 2 - .2, y + 2.2, .7], .012, .012, '#eee', { cap: 0, seg: 4 }); for (let q = 0; q < 4; q++) if (r() < .7) k.box(px - .95 + q * .62, y + 1.4, .7, .48, .8, .03, pickR(r, ['#fff', '#e8483a', '#2e9ccc', '#f2b21b', '#8fb0d0']), { g: -.25 }); }
        if (r() < .4) { const ax = px + u * .36; k.box(ax, y + .35, D > 1.3 ? D + .1 : D, .7, .5, .3, '#eceee8'); }
      }
    }
    for (let i = 0; i < 3; i++) { const px = x - w * .35 + i * w * .33; k.cyl(px, H + 1.3, -d * .4, .5, .5, 1.3, '#cfd8dc', { rz: Math.PI / 2, seg: 12 }); k.box(px, H + .4, -d * .4, 1, .7, .7, '#7a868c'); }
  }
};

Object.assign(BUILD, {
  church(k, r) { // nhà thờ gạch đỏ (Sài Gòn) hoặc đá xám (Hà Nội)
    const B = M.city === 'hn' ? '#a39c8c' : '#c4583c', D = M.city === 'hn' ? '#857e70' : '#9c4029', L = M.city === 'hn' ? '#c9c2b0' : '#efd9b8';
    k.box(0, .02, 0, 46, .1, 46, '#d9c6a4'); k.at(0, 0, 0, 0, () => {
      k.box(0, 0, -2, 13, 11, 30, B); k.prism(0, 11, -2, 14, 5.5, 31, .4, 30, '#8a4632'); k.box(0, 0, -2, 21, 6.5, 26, B); k.prism(0, 6.5, -2, 22, 2.6, 27, 13, 26, '#8a4632');
      for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = -12.5 + i * 4.2; k.box(s * 10.7, 0, z, .8, 7, .9, D); k.box(s * 10.52, 1.6, z + 2.1, .1, 3, 1.5, '#ffd27a', { g: 1 }); k.cyl(s * 10.5, 4.55, z + 2.1, .75, .75, .1, '#7fd0e0', { rz: Math.PI / 2, seg: 14, g: 1 }); }
      for (const e of [1, -1]) k.at(0, 0, e > 0 ? 0 : -4, e > 0 ? 0 : Math.PI, () => {
        k.box(0, 0, 13.6, 13, 13, 1.4, B); k.prism(0, 13, 13.6, 13, 4.5, 1.4, .5, 1.4, B); k.cyl(0, 9.6, 14.4, 2.1, 2.1, .2, L, { rx: Math.PI / 2, seg: 24 }); k.cyl(0, 9.6, 14.5, 1.75, 1.75, .2, '#ff9f5a', { rx: Math.PI / 2, seg: 24, g: 1.2 }); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; k.box(Math.cos(a) * .9, 9.6 + Math.sin(a) * .9, 14.63, 1.6, .1, .06, L, { rz: a }); }
        for (const px of [-3.4, 0, 3.4]) { const q = px ? 1 : 1.35; k.box(px, .1, 14.4, 2.1 * q, 3.6 * q, .2, L); k.box(px, .1, 14.5, 1.6 * q, 3.4 * q, .1, '#4a2a1c'); k.prism(px, 3.6 * q, 14.42, 2.1 * q, 1.4, .2, .1, .2, L); } k.box(0, 0, 15.6, 14, .4, 2.4, '#cfc0a0');
        for (const s of [-1, 1]) { const X = s * 8.6; k.box(X, 0, 12.8, 5, 19, 5, B); for (const y of [6, 12, 18.6]) k.box(X, y, 12.8, 5.5, .5, 5.5, L); for (const y of [7.6, 13.4]) for (const w of [0, 1]) k.at(X, 0, 12.8, w * s * Math.PI / 2, () => { for (const q of [-1, 1]) { k.box(q * 1.05, y, 2.5, 1.2, 3.4, .1, D); k.box(q * 1.05, y + .1, 2.55, .85, 3, .06, '#3a2a2a'); } }); if (M.city === 'hn') { for (const a of [-1, 1]) for (const b of [-1, 1]) k.prism(X + a * 2.1, 19, 12.8 + b * 2.1, .9, 2.2, .9, .1, .1, B); } else { k.prism(X, 19.1, 12.8, 5.2, 9, 5.2, .2, .2, '#5f6f7a'); k.box(X, 28, 12.8, .14, 2, .14, '#f2d27a'); k.box(X, 29, 12.8, 1, .14, .14, '#f2d27a'); } }
        k.box(0, 17.3, 13.6, .25, 3, .25, L); k.box(0, 19, 13.6, 1.5, .25, .25, L); Z.sign(k, 0, 5.6, 14.62, 6, 1.0, 'NHÀ THỜ', '#5a2a1c', '#ffe6b0');
      });
    }); for (const [x, z] of [[-17, 16], [17, 16], [-17, -16], [17, -16], [-18, 0], [18, 0]]) tree(k, r, x, z, x > 0 ? 'hoa' : 'me', 1.1); for (const s of [-1, 1]) { k.box(0, 0, s * 22.8, 46, .5, .5, '#efe3c8'); k.box(s * 22.8, 0, 0, .5, .5, 46, '#efe3c8'); }
    for (const s of [-1, 1]) k.at(s * 22.6, 0, 0, s * Math.PI / 2, () => { k.box(0, 0, 0, 8, 2, .5, L); Z.sign(k, 0, .4, .3, 7, 1.3, 'NHÀ THỜ', '#5a2a1c', '#ffe6b0'); });
  },
  theater(k, r) { // nhà hát kiểu Pháp, mái vòm
    const c = '#f3cf7a', W = '#fff5dc', G = '#4f7f78'; k.box(0, .02, 0, 46, .1, 46, '#dccaa6'); k.box(0, 0, 0, 30, 11, 34, c); k.box(0, 11, 0, 31, .8, 35, W); k.prism(0, 11.8, 0, 26, 5, 30, 14, 20, G);
    for (const e of [0, Math.PI]) k.at(0, 0, 0, e, () => {
      k.box(0, 0, 18, 24, .9, 6, '#d9c9a6'); for (let i = 0; i < 3; i++) k.box(0, 0, 21.2 + i * .5, 16, .75 - i * .25, .5, '#e6d8b8'); for (let i = 0; i < 6; i++) { const x = -8.5 + i * 3.4; k.cyl(x, .9, 19.4, .5, .42, 6.6, W, { seg: 14 }); k.box(x, 7.4, 19.4, 1.2, .4, 1.2, W); } k.box(0, 7.8, 18.6, 20, 1.4, 3.6, W); k.prism(0, 9.2, 18.6, 20.6, 3.4, 3.6, .4, 3.4, W); k.cyl(0, 10.3, 20.4, .8, .8, .15, '#e8b13a', { rx: Math.PI / 2, seg: 18, g: .8 });
      for (let i = 0; i < 5; i++) { const x = -6.8 + i * 3.4; k.box(x, 1, 17.06, 1.9, 4.6, .1, '#ffd98a', { g: 1.2 }); k.geo(new T3.TorusGeometry(1, .16, 5, 12, Math.PI), k.mat(x, 5.5, 17.1, 1, 1, 1), W); k.box(x, 1, 17.12, .1, 4.6, .06, '#6b4a2c'); }
      for (const s of [-1, 1]) { k.box(s * 13.2, 0, 16.2, 6, 14, 5, c); k.box(s * 13.2, 14, 16.2, 6.6, .6, 5.6, W); k.geo(new T3.SphereGeometry(1, 18, 9, 0, TAU, 0, Math.PI / 2), k.mat(s * 13.2, 14.6, 16.2, 2.9, 3.4, 2.5), G); k.cyl(s * 13.2, 17.8, 16.2, .5, .35, 1.3, W); k.ball(s * 13.2, 19.3, 16.2, .28, .4, .28, '#e8b13a', { g: .6 }); for (const y of [1.6, 7.6]) { k.box(s * 13.2, y, 18.75, 2, 4, .1, W); k.box(s * 13.2, y + .2, 18.82, 1.4, 3.5, .06, '#ffd98a', { g: 1 }); } }
      Z.sign(k, 0, 7.8, 20.5, 11, 1.25, 'NHÀ HÁT LỚN', '#7a1f28', '#ffe6a6');
    });
    for (const s of [-1, 1]) k.at(s * 15, 0, 0, s * Math.PI / 2, () => { for (let i = 0; i < 6; i++) { const x = -11 + i * 4.4; k.box(x, 1.2, .05, 2.2, 3.6, .1, W); k.box(x, 1.4, .1, 1.6, 3.2, .06, '#ffd98a', { g: 1 }); k.box(x, 6.4, .05, 2, 2.8, .1, W); k.box(x, 6.6, .1, 1.4, 2.3, .06, '#38546b'); } k.at(0, 0, 7.6, 0, () => { k.box(0, 0, 0, 9, 1.8, .4, W); Z.sign(k, 0, .3, .25, 8, 1.3, 'NHÀ HÁT LỚN', '#7a1f28', '#ffe6a6'); }); });
    for (const [x, z] of [[-19, 19], [19, 19], [-19, -19], [19, -19]]) tree(k, r, x, z, 'sau', .95); for (const x of [-19, 19]) for (const z of [-8, 8]) plant(k, x, .1, z, .9, '#d8488a');
  },
  museum(k, r) { // bảo tàng mái chồng Đông Dương
    const c = '#e9b23f', W = '#fff1cc', T = '#a8402c'; k.box(0, .02, 0, 46, .1, 46, '#c9d3a4'); k.box(0, 0, 0, 34, 7, 20, c); const mai = (y, w, d, h, tw, td) => { k.prism(0, y, 0, w, h, d, tw, td, T); k.box(0, y - .2, 0, w + .1, .22, d + .1, '#7a2f20'); }; mai(7, 39, 25, 2.4, 27, 13); k.box(0, 9.2, 0, 24, 2.6, 11, c); mai(11.8, 28, 15, 2, 18, 7); k.cyl(0, 13.6, 0, 5, 4.6, 3.4, c, { seg: 8 }); k.cyl(0, 17, 0, 7, 3.6, 1.6, T, { seg: 8 }); k.cyl(0, 18.6, 0, 3, 2.8, 1.6, c, { seg: 8 }); k.cyl(0, 20.2, 0, 4.4, .2, 3, T, { seg: 8 }); k.ball(0, 23.6, 0, .4, .6, .4, '#ffd34a', { g: 1 });
    for (const e of [0, Math.PI]) k.at(0, 0, 0, e, () => { k.box(0, 0, 11.4, 9, .8, 5, '#d9c9a0'); for (let i = 0; i < 3; i++) k.box(0, 0, 14 + i * .5, 8, .65 - i * .2, .5, '#e6d8b4'); for (const x of [-3.6, -1.5, 1.5, 3.6]) k.cyl(x, .8, 13, .3, .3, 5.4, '#a8281e', { seg: 10 }); k.prism(0, 6.2, 12.4, 11, 2, 5.6, 7, 3, T); k.box(0, .8, 10.05, 3, 4, .1, '#4a2a1c'); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const x = s * (6.4 + i * 2.9); k.box(x, 1.4, 10.05, 1.9, 3.8, .1, W); k.box(x, 1.6, 10.12, 1.4, 3.4, .06, '#ffd68a', { g: 1 }); for (let q = 0; q < 3; q++) k.box(x, 2.3 + q * .9, 10.17, 1.4, .08, .04, '#8a4a2c'); } Z.sign(k, 0, 6.0, 15.4, 8, 1.2, 'BẢO TÀNG', '#1f5b4a', '#ffe9a8'); for (const s of [-1, 1]) { k.box(s * 13.5, 0, 22.6, 18, .9, .4, c); for (let i = 0; i < 14; i++) k.box(s * 13.5 - 8.4 + i * 1.3, .9, 22.6, .09, 1.1, .09, '#2f5b52'); k.box(s * 4, 0, 22.6, 1, 3.4, 1, c); k.prism(s * 4, 3.4, 22.6, 1.6, .7, 1.6, .2, .2, T); k.cyl(s * 7, .1, 18.5, 1, 1.2, .9, '#8f8a78', { seg: 8 }); k.ball(s * 7, 1.6, 18.5, .7, .9, .7, '#5f7f6a'); } });
    for (const s of [-1, 1]) k.at(s * 22.6, 0, 0, s * Math.PI / 2, () => { k.box(0, 0, 0, 46, 1.6, .4, c); k.box(0, 1.6, 0, 46, .16, .6, T); Z.sign(k, 0, .25, .24, 8, 1.2, 'BẢO TÀNG', '#1f5b4a', '#ffe9a8'); }); for (const [x, z] of [[-18, 14], [18, 14], [-18, -14], [18, -14]]) tree(k, r, x, z, 'sau', 1);
  },
  lake(k, r) { // hồ rộng bốn ô, tháp trên gò, cầu gỗ đỏ sang đền
    const W = 110; k.quad(0, .06, 0, W, W, '#7fb656', { rx: -Math.PI / 2, to: 'ground', g: 2 }); const E = (rx, rz, y, c, g) => k.geo(new T3.CircleGeometry(1, 56), k.mat(0, y, 0, rx, rz, 1, -Math.PI / 2), c, { to: 'ground', g }); E(50, 50, .09, '#e2c99a', 1); E(45, 45, .12, '#b9a98a', 0); E(44, 44, .15, '#3f9a86', 3);
    // tháp trên gò
    k.at(6, 0, 8, .3, () => { k.ball(0, 0, 0, 6.5, .8, 5, '#6fa04a', { g: -.1 }); const c = '#c9bd9c'; for (const [y, w, h] of [[.6, 5.2, 2.6], [3.4, 4.0, 2.2], [5.8, 3.0, 1.8]]) { k.box(0, y, 0, w, h, w * .8, c); k.box(0, y + h, 0, w + .6, .3, w * .8 + .6, '#8f856c'); for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { const D = (s % 2 ? w : w * .8) / 2; for (const q of w > 3.5 ? [-1, 0, 1] : [-.5, .5]) k.box(q * w * .27, y + .3, D, w * .16, h * .62, .1, '#3f3a30', { g: 0 }); k.box(0, y + h * .3, D - .02, w * .12, h * .4, .13, '#ffcf7a', { g: 1.8 }); }); } k.box(0, 7.9, 0, 1.6, 1.4, 1.4, c); k.prism(0, 9.3, 0, 2.6, 1, 2.3, .2, .2, '#8f856c'); k.ball(0, 10.5, 0, .2, .4, .2, '#8f856c'); for (const [x, z] of [[-4.4, 1], [4.2, -1.4], [3.4, 2]]) tree(k, r, x, z, 'sau', .55); });
    // đền trên đảo và cầu cong
    k.at(-14, 0, -22, 0, () => { k.ball(0, 0, 0, 11, .9, 8, '#7fae55', { g: -.1 }); k.box(0, .6, 0, 9, .6, 7, '#cdbd9a'); k.box(0, 1.2, 0, 7, 3, 5, '#e9b84a'); for (const x of [-3.4, -1.2, 1.2, 3.4]) k.cyl(x, 1.2, 3.1, .18, .18, 3, '#a8281e'); k.box(0, 1.3, 2.55, 3, 2.4, .1, '#ffb85a', { g: 1.4 }); k.prism(0, 4.2, 0, 10, 2.2, 8, 6, .6, '#8f3f2c'); for (const a of [-1, 1]) k.limb([a * 4.9, 4.3, 3.9], [a * 5.7, 5.2, 4.6], .2, .06, '#d9a23a'); tree(k, r, -7, 1, 'bang', .9); tree(k, r, 7, -2, 'sau', .9); });
    { const N = 17, P = i => { const t = i / N; return [-14, .5 + Math.sin(t * Math.PI) * 2.2, -28 - t * 19]; }; for (let i = 0; i < N; i++) { const a = P(i), b = P(i + 1), an = Math.atan2(b[1] - a[1], 1.12); k.box(-14, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, 2.6, .14, 1.3, '#c4281c', { rx: an }); for (const s of [-1, 1]) { k.box(-14 + s * 1.25, a[1], a[2], .14, 1.1, .14, '#d8301f'); k.box(-14 + s * 1.25, (a[1] + b[1]) / 2 + 1.05, (a[2] + b[2]) / 2, .16, .14, 1.32, '#d8301f', { rx: an }); if (i % 3 === 1) k.cyl(-14 + s * 1.1, -.4, a[2], .14, .14, a[1] + .4, '#a8231a', { seg: 6 }); if (i % 4 === 2) longDen(k, -14 + s * 1.25, a[1] + 1.9, a[2], .8); } } }
    for (let i = 0; i < 40; i++) { const a = i / 40 * TAU + .08, q = 47.2, x = Math.cos(a) * q, z = Math.sin(a) * q; if (Math.abs(x + 14) < 5 && z < 0) continue; if (i % 2 === 0) lieu(k, r, x, z, .95 + r() * .2); else if (i % 4 === 1) { k.at(x * 1.03, 0, z * 1.03, -a + Math.PI / 2, () => { k.box(0, .4, 0, 1.9, .1, .5, '#8a6a4a'); for (const s of [-.8, .8]) k.box(s, 0, 0, .12, .4, .45, '#d9ccb0'); }); } else { k.cyl(x, 0, z, .1, .07, 3.6, '#2f5b52', { seg: 7 }); k.ball(x, 3.8, z, .3, .3, .3, '#ffe9a8', { low: 1, g: 4 }); } }
    for (let i = 0; i < 36; i++) { const s = i % 4, t = (r() - .5) * 96, o = 48 + r() * 4, [x, z] = [[t, o], [t, -o], [o, t], [-o, t]][s]; if (Math.hypot(x, z) < 52 || (Math.abs(t + 14) < 6 && s === 1)) continue; tree(k, r, x, z, pickR(r, ['sau', 'hoa', 'bang']), 1 + r() * .35); } for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; k.ball(Math.cos(a) * 41 + r(), .16, Math.sin(a) * 41, .9, .05, .9, '#5fae5a', { low: 1 }); if (i % 3 === 0) k.ball(Math.cos(a) * 41, .4, Math.sin(a) * 41, .28, .28, .28, '#ff8ac0', { low: 1 }); }
    for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { for (const x of [-32, 32]) { k.box(x, 0, 54.4, 7.5, 2.1, .5, '#e9d9b0'); Z.sign(k, x, .35, 54.7, 6.8, 1.4, 'HỒ GƯƠM', '#1f6b5a', '#fff2b0'); plant(k, x - 4.6, 0, 54.4, .6, '#e0457b'); plant(k, x + 4.6, 0, 54.4, .6, '#ffb02e'); } });
  },
  tower(k, r, w) {
    k.box(0, 0, -7, w, 5.6, 13, '#ece5d6'); k.box(0, .1, .06, w - 1, 4.6, .1, '#cdeef6', { g: 1.2 }); for (let i = 0; i < 8; i++) k.box(-w / 2 + .8 + i * (w - 1.6) / 7, .1, .16, .16, 4.7, .16, '#5a6b76'); k.box(0, 4.9, 1.3, w, .5, 3, '#2b4a5e'); k.box(0, .02, 1.5, 5, .05, 3, '#4a5a66'); let y = 5.6; const G = ['#2f7f9f', '#3a8fae', '#2f7f9f', '#3a8fae', '#4a9fbc']; for (let i = 0; i < 5; i++) { const q = w - 1 - i * 1.7, h = 17; k.box(0, y, -7, q, h, 11.4 - i * 1.4, G[i]); for (let f = 0; f < 6; f++) k.box(0, y + f * h / 6, -7, q + .3, .3, 11.7 - i * 1.4, '#e9f3f5'); for (let f = 0; f < 12; f++) k.box((r() - .5) * (q - 2.2), y + .6 + (r() * 6 | 0) * h / 6, -7 + (11.4 - i * 1.4) / 2 + .04, 1.8, 2, .06, '#ffe6a6', { g: 1.1 }); y += h; } k.limb([0, y, -7], [0, y + 14, -7], .4, .08, '#e9f3f5'); k.ball(0, y + 14, -7, .5, .5, .5, '#ff4a3a', { g: 4 });
    k.cyl(0, 62, -1.6, 4.6, 4.6, .8, '#dfe9ec', { seg: 26 }); k.cyl(0, 62.8, -1.6, 3.6, 3.6, .1, '#f2b21b', { seg: 26, g: .8 }); Z.sign(k, 0, 5.45, 2.85, w - 3, 1.9, 'CAO ỐC VĂN PHÒNG', '#123a52', '#ffffff', 1.3);
  },
  bus(k, r, w) {
    k.box(0, 0, -11.4, w, 5, 4, '#e8efe6'); k.box(0, .2, -9.36, w - 2, 3, .1, '#ffe2a0', { g: 1 }); k.box(0, .02, -4, w, .06, 10, '#8a8690'); k.box(0, 5, -4.2, w, .5, 10.5, '#2a8a5a'); k.box(0, 5.5, -4.2, w - 1, .2, 9.5, '#fff6e2'); for (const x of [-9, -3, 3, 9]) k.cyl(x, 0, .2, .22, .22, 5, '#fff6e2', { seg: 10 });
    for (const [x, c] of [[-6, '#2a8a5a'], [0, '#e8a21b']]) k.at(x, 0, -4, 0, () => { k.box(0, .45, 0, 2.4, 2.5, 7, c); k.box(0, 1.45, .1, 2.44, .95, 6.6, '#23303f'); k.box(0, 1.3, 3.5, 2, 1.1, .08, '#7fc0d0', { g: .5 }); k.box(0, .9, 0, 2.46, .16, 7.05, '#fff3d0'); k.box(0, 2.5, 3.52, 1.5, .3, .06, '#ffd34a', { g: 1.4 }); for (const s of [-1, 1]) { k.ball(s * .85, .75, 3.52, .17, .13, .06, '#fff6cf', { g: 2 }); for (const z of [-2.3, 2.3]) k.cyl(s * 1.15, .1, z, .42, .42, .26, '#1c1820', { rz: Math.PI / 2 }); } });
    for (let i = 0; i < 3; i++) { k.box(6 + (i % 2) * .2, .4, -1 - i * 2.2, 3.6, .1, .6, '#e8483a'); k.box(6, 0, -1 - i * 2.2, 3, .4, .1, '#6c7880'); } Z.sign(k, 0, 5.2, 1.1, 13, 1.7, 'BẾN XE BUÝT', '#17734a', '#fff27a'); k.box(w / 2 - .8, 0, 1.4, .18, 5, .18, '#2a8a5a'); k.box(w / 2 - .8, 4.2, 1.4, 1.5, 1.6, .16, '#2f6fd0', { g: .8 }); k.box(w / 2 - .8, 4.6, 1.5, .95, .75, .06, '#fff', { g: .8 });
  },
  station(k, r, w) {
    const c = '#f0c25a', W = '#fff3d4'; k.box(0, 0, -6, w, 7, 11, c); k.prism(0, 7, -6, w + 1, 3, 12, w - 3, 2, '#a8402c'); k.box(0, 0, -5, 7.5, 10.5, 11, c); k.prism(0, 10.5, -5, 8.4, 2.6, 11.6, .5, 10, '#a8402c'); k.box(0, 6.4, .55, 7.8, .3, .3, W); k.box(0, .1, .56, 4.4, 4.4, .1, '#ffd98a', { g: 1.2 }); k.geo(new T3.TorusGeometry(2.3, .2, 6, 16, Math.PI), k.mat(0, 4.4, .6, 1, .55, 1), W); for (const x of [-8, -5.6, 5.6, 8]) { k.box(x, .8, .03, 1.7, 3.4, .1, W); k.box(x, 1, .08, 1.2, 3, .06, '#ffd98a', { g: 1 }); } for (const x of [-7, 7]) k.box(x, 5.2, .06, 4.4, .9, .1, W);
    k.cyl(0, 8.8, .62, 1.15, 1.15, .16, W, { rx: Math.PI / 2, seg: 24 }); k.cyl(0, 8.8, .72, .95, .95, .08, '#fffbe9', { rx: Math.PI / 2, seg: 24, g: 1.4 }); k.box(0, 8.82, .82, .1, .7, .04, '#2a2028'); k.box(.22, 8.78, .82, .5, .1, .04, '#2a2028'); Z.sign(k, 0, 5.1, .9, 9.5, 1.5, 'GA TÀU HOẢ', '#a8231b', '#ffe9a0');
    k.at(0, 14, -3, 0, () => { k.box(0, -.3, 0, 3.4, 1.6, 1.6, '#2f6b52'); k.cyl(-1.1, 1.2, 0, .65, .65, 2.4, '#2f6b52', { rz: Math.PI / 2, seg: 16 }); k.box(1.2, .9, 0, 1.6, 2, 1.7, '#c4281c'); k.box(1.2, 2.9, 0, 2, .2, 2, '#3a2a2a'); k.cyl(-1.8, 1.4, 0, .22, .35, 1.1, '#3a2a2a'); for (const x of [-1.6, -.4, 1]) k.cyl(x, -.6, .85, .45, .45, .15, '#f2c14a', { rx: Math.PI / 2, seg: 16 }); });
  },
  noodle(k, r, w) {
    k.box(0, 0, -6.4, w, 6.8, 10.6, '#e9b84a'); k.box(0, 6.7, -6, w + .4, .4, 11.6, '#7a4a2c'); k.box(0, .1, -1.05, w - .8, 3.2, .1, '#ffcf80', { g: 1.25 }); for (const s of [-1, 1]) k.box(s * (w / 2 - .25), 0, -.5, .5, 6.6, 1.2, '#c98a3a'); k.box(0, 3.4, -.4, w, 3.3, 1, '#c98a3a'); for (const x of [-3.5, 0, 3.5]) win(k, r, x, 5.35, .12, 1, 1, '#2f6b52', 1); Z.sign(k, 0, 3.6, .3, w - 1.4, 1.55, M.city === 'hn' ? 'PHỞ BÒ GIA TRUYỀN' : 'PHỞ HỦ TIẾU', '#b3202c', '#ffef9a');
    k.box(-3.4, 0, .5, 3.6, .95, 1, '#d9dde0'); for (const x of [-4.3, -2.7]) { k.cyl(x, .95, .5, .55, .55, .85, '#c9ced4', { seg: 16 }); k.cyl(x, 1.8, .5, .5, .5, .04, '#e9a24a', { seg: 16 }); for (let i = 0; i < 4; i++) k.ball(x + Math.sin(i * 2) * .15, 2.1 + i * .32, .5, .2 + i * .05, .16, .2, '#fff8ec', { low: 1, g: .3 }); } for (const [x, z] of [[1, .9], [3.6, .7], [2.2, 2.2]]) tableSet(k, r, x, z);
    k.at(0, 8.4, -2, 0, () => { k.geo(new T3.SphereGeometry(1, 24, 10, 0, TAU, Math.PI / 2, Math.PI / 2), k.mat(0, .9, 0, 2.5, 1.7, 2.5), '#fdf6e6'); k.torus(0, .9, 0, 2.45, .14, '#c4281c', { rx: Math.PI / 2, ts: 30 }); k.cyl(0, .78, 0, 2.3, 2.4, .12, '#d98a35', { seg: 24 }); for (let i = 0; i < 9; i++) k.torus(Math.cos(i * 1.3) * 1.0, .98, Math.sin(i * 1.9) * 1.0, .62, .09, '#fffbe9', { rx: Math.PI / 2 }); for (let i = 0; i < 5; i++) k.ball(Math.cos(i * 2.2) * 1.2, 1.08, Math.sin(i * 2.2) * 1.2, .5, .07, .3, i % 2 ? '#4fa24a' : '#b5523a', { low: 1 }); for (const a of [0, .2]) k.limb([.6 + a, 1, .4], [3.3 + a, 3.6, -.6 + a * 3], .08, .1, '#7a2f1a'); });
  },
  police(k, r, w) {
    k.box(0, 0, -6, w, 8.4, 11.4, '#f0d58a'); k.box(0, 8.4, -6, w + .5, .5, 12, '#3f7a5a'); k.box(0, 4.1, .1, w + .1, .4, .4, '#3f7a5a'); k.box(0, .1, .06, 3.4, 3.4, .1, '#ffe2a0', { g: 1.1 }); k.box(0, 3.7, 1.5, 6, .35, 3.2, '#3f7a5a'); for (const x of [-2.7, 2.7]) k.cyl(x, 0, 2.8, .2, .2, 3.7, '#fff6e2'); for (const x of [-6, -3.6, 3.6, 6]) for (const y of [1.2, 5.3]) win(k, r, x, y, .02, 1.2, 1.7, '#3f7a5a', 1); Z.sign(k, 0, 4.15, 3.15, 10, 1.4, 'CÔNG AN PHƯỜNG', '#b3202c', '#ffe07a');
    k.geo(new T3.CylinderGeometry(1.3, 1.3, .3, 5), k.mat(0, 7.2, .2, 1, 1, 1, Math.PI / 2, Math.PI), '#ffe14d', { g: 1.2 }); k.box(0, 8.9, -1, .14, 4.4, .14, '#e8ecef'); k.box(1.2, 11.6, -1, 2.3, 1.5, .05, '#da251d', { g: -.25 }); k.cyl(1.2, 12.3, -.97, .42, .42, .02, '#ffe14d', { rx: Math.PI / 2, seg: 5, g: -.25 }); for (const x of [-7.1, 7.1]) { k.box(x, 0, 1.4, 1.5, 2.6, 1.5, '#3f7a5a'); k.box(x, 1.3, 2.17, 1.1, .9, .06, '#cdeaf0', { g: .8 }); k.prism(x, 2.6, 1.4, 2, .6, 2, .2, .2, '#b3202c'); } for (let i = 0; i < 7; i++) if (i !== 3) k.box(-4.8 + i * 1.6, 0, 3.6, 1.2, .8, .12, i % 2 ? '#e8483a' : '#fff');
  },
  library(k, r, w) {
    k.box(0, 0, -6.5, w, 9, 12, '#d9c7a4'); k.box(0, 8.9, -6.5, w + .6, .6, 12.6, '#7a4a34'); k.box(0, 0, .3, w, .5, 2, '#bfae8c'); for (let i = 0; i < 5; i++) { const x = -w / 2 + 1.7 + i * (w - 3.4) / 4; if (i === 2) { k.box(x, .5, .05, 2.4, 3.6, .1, '#5a3420'); continue; } k.box(x, 1.1, .05, 2.2, 6.6, .12, '#fff1d0'); k.box(x, 1.3, .1, 1.8, 6.2, .08, '#ffd98a', { g: 1.1 }); for (let q = 0; q < 5; q++) { k.box(x, 1.9 + q * 1.15, .16, 1.8, .07, .08, '#7a4a34'); for (let b = 0; b < 7; b++) k.box(x - .75 + b * .25, 1.97 + q * 1.15, .15, .17, .45 + (b * 3 + q) % 3 * .1, .06, ['#c9382a', '#2f7f6d', '#3f6fa3', '#7a3f8a', '#e8e0cc'][(b + q * 2) % 5], { g: .5 }); } }
    Z.sign(k, 0, 5.1, .4, 6.4, 1.7, 'THƯ VIỆN', '#5a2a1c', '#ffe9b8'); let y = 9.5; for (const [c, w2, a] of [['#2f7f6d', 6, .1], ['#c9382a', 5.4, -.12], ['#e8a21b', 5.8, .06], ['#3f5fa3', 4.8, -.2]]) { k.box(0, y, -2.2, w2, .9, 3.4, c, { ry: a }); k.box(.15, y + .12, -2.1, w2 - .2, .66, 3.4, '#fff8e6', { ry: a }); y += .9; } k.ball(1.4, y + .55, -2.2, .55, .55, .55, '#e8483a'); k.limb([1.4, y + 1, -2.2], [1.5, y + 1.4, -2.2], .05, .04, '#5a3a24');
  }
});

// ---------- Cảnh riêng của bản đồ ----------
Object.assign(City.prototype, {
  // xóm đường tàu: hai dãy nhà quay mặt vào ray
  rail(k, r, bx, cx, row) {
    const L = HB * 2; for (const s of [-1, 1]) k.at(cx, 0, 0, s > 0 ? 0 : Math.PI, () => {
      k.quad(0, .18, 17.5, L, 19, '#d3bd98', { rx: -Math.PI / 2, to: 'ground', g: 1 }); k.box(0, 0, HB - .1, L, .19, .24, '#f1e8d4'); k.box(0, 0, 8, L, .3, .2, '#a89c84'); k.at(0, .18, FR, 0, () => row(k, -FR + 1, FR - 1, 'S', 0, 0, 7.6)); k.at(0, .18, 8.3, Math.PI, () => row(k, -FR + 1, FR - 1, 'ray', 0, 0, 7.2)); k.quad(0, .1, 6, L, 4.4, '#c9b48e', { rx: -Math.PI / 2, to: 'ground', g: 1 });
      for (let i = 0; i < 7; i++) { const x = -22 + i * 7.3 + r() * 2; if (i % 2) tableSet(k, r, x, 6.6); else plant(k, x, .12, 7.4, .4, pickR(r, ['#3f9a4a', '#e0457b', '#ffb02e'])); if (i % 3 === 0) longDen(k, x + 2, 3.2, 6.9, 1); }
    }); k.quad(cx, .05, 0, S, 7.6, '#9c9284', { rx: -Math.PI / 2, to: 'ground', g: 0 }); for (let i = 0; i < 36; i++) { const x = cx - 27 + i * 1.54; k.box(x, .05, 0, .5, .12, 3, '#6b4a34'); }
    for (const s of [-.75, .75]) k.box(cx, .15, s, S, .16, .12, '#c9b0a0');
    if (bx < 4 && !M.mid.cross.includes(bx + 1)) for (const s of [-1, 1]) { k.quad(cx + S / 2, .12, s * 15.8, RW * 2, 23, '#d3bd98', { rx: -Math.PI / 2, to: 'ground', g: 1 }); for (let i = 0; i < 6; i++) { k.cyl(cx + S / 2 - 4.2 + i * 1.68, 0, s * 26.6, .14, .14, .85, '#e8483a', { seg: 8 }); } k.box(cx + S / 2, 0, s * 7, RW * 2, 1, .16, '#e8e0cc'); tree(k, r, cx + S / 2 - 2, s * 20, 'bang', .9); stall(k, r, cx + S / 2 + 2, s * 14, s * Math.PI / 2); }
  },
  // bến sông phía nam phố trung tâm
  river(add, r, i) {
    const k = new Kit(), c = nx(i) + S / 2, z0 = nx(5) + RW; k.quad(c, .18, z0 + 6, S, 12, '#dcc19a', { rx: -Math.PI / 2, to: 'ground', g: 1 }); k.box(c, 0, z0 + .1, S, .19, .24, '#f1e8d4'); k.quad(c, .2, z0 + 6.5, S, 3, '#7fb656', { rx: -Math.PI / 2, to: 'ground', g: 2 }); k.box(c, -.5, z0 + 12, S, 1.1, .5, '#efe3c8'); for (let q = 0; q < 16; q++) k.box(c - 30 + q * 4, .2, z0 + 11.8, .2, 1, .2, '#fff2d6'); for (const y of [.7, 1.15]) k.box(c, y, z0 + 11.8, S, .08, .1, '#3f7f8f');
    for (let q = 0; q < 5; q++) { const x = c - 26 + q * 13; if (q % 2) k.at(x, .18, z0 + 6.5, 0, () => palm(k, r, 0, 0, 6.5)); else k.at(x, .18, z0 + 1.2, Math.PI, () => this.lamp(k, 0, 0)); k.box(x + 5, .58, z0 + 9.4, 2, .1, .6, '#a8713f'); for (const s of [-.8, .8]) k.box(x + 5 + s, .18, z0 + 9.4, .12, .4, .5, '#3a3640'); }
    // tàu nhà hàng, ghe
    k.at(c + (r() - .5) * 24, -.1, z0 + 26 + (i % 3) * 16, Math.PI / 2 + (r() - .5) * .2, () => { if (i % 2) { k.prism(0, 0, 0, 4.4, 1.6, 20, 6, 24, '#f4ead4'); k.box(0, 1.6, -1, 5, 2.4, 17, '#ffd98a', { g: 1.1 }); k.box(0, 4, -1, 5.8, .3, 18.5, '#b3202c'); k.box(0, 4.3, -2, 4.4, 2.1, 12, '#ffd98a', { g: 1.1 }); k.prism(0, 6.4, -2, 6, 1.4, 14, 3, 12, '#b3202c'); for (let q = 0; q < 9; q++) for (const s of [-1, 1]) longDen(k, s * 2.95, 3.5, -8.5 + q * 1.9, .9); } else { k.prism(0, 0, 0, 1.6, 1, 7, 2.6, 9, '#7a4a2c'); k.box(0, 1, -1, 1.8, 1.5, 3.4, '#3f8f8f'); k.box(0, 2.5, -1, 2.2, .14, 4, '#e8e0cc'); } });
    if (i === 2) { k.quad(0, -.05, z0 + 12 + 95, 900, 190, '#3f8fa0', { rx: -Math.PI / 2, to: 'ground', g: 3 }); // bờ bên kia
      for (let q = 0; q < 46; q++) { const x = -330 + q * 14.6 + r() * 6, h = 8 + r() * r() * 46; k.box(x, 0, z0 + 150 + r() * 20, 9 + r() * 7, h, 10, pickR(r, ['#b9c4d4', '#cfc4cc', '#a9bccc'])); for (let y = 3; y < h - 2; y += 3.6) k.box(x, y, z0 + 149, 9, 1.2, 11, '#ffe2a6', { g: .7 }); }
      k.at(-70, 0, z0 + 85, .25, () => { k.box(0, 7, 0, 5, .8, 160, '#e9e2d0'); for (const z of [-34, 34]) { for (const s of [-1, 1]) k.limb([s * 3.4, 0, z], [0, 44, z], .9, .5, '#fff3d8'); for (let q = 1; q < 9; q++) for (const s of [-1, 1]) k.limb([0, 42 - q * 1.5, z], [0, 7.6, z + s * q * 3.9], .07, .07, '#ffcf6a', { cap: 0, seg: 4, g: .8 }); } }); }
    add(k);
  },
  // phố đi bộ ở đoạn cấm xe, dây lồng đèn, cổng ô
  trangTri(add, r) {
    const k = new Kit(); for (const [a, b, c, d] of M.cut) {
      const X = (nx(a) + nx(c)) / 2, Z0 = (nx(b) + nx(d)) / 2, v = a === c; k.at(X, 0, Z0, v ? 0 : Math.PI / 2, () => {
        k.quad(0, .1, 0, RW * 2, S - RW * 2, '#d98f6a', { rx: -Math.PI / 2, to: 'ground', g: 1 }); for (let i = 0; i < 11; i++) k.quad(0, .115, -25 + i * 5, RW * 2, .5, '#f3dfb8', { rx: -Math.PI / 2, to: 'ground', g: 1 }); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { k.cyl(-4.2 + i * 1.68, 0, s * 26.6, .14, .14, .85, '#e8483a', { seg: 8 }); k.ball(-4.2 + i * 1.68, .9, s * 26.6, .17, .17, .17, '#fff6e2', { low: 1 }); }
        for (let i = 0; i < 5; i++) { const z = -20 + i * 10; if (i % 2) stall(k, r, (i > 2 ? 1 : -1) * 2.4, z, (i > 2 ? -1 : 1) * Math.PI / 2); else { tableSet(k, r, -2.6, z); tableSet(k, r, 2.4, z + 2); k.box(0, .1, z - 3, 3, .5, 1.4, '#efe3c8'); for (let q = 0; q < 4; q++) k.ball(-1.1 + q * .72, .85, z - 3, .45, .4, .5, q % 2 ? '#4d9a4c' : '#ff6f91', { low: 1, g: -.25 }); } }
        for (let i = 0; i < 8; i++) this.string(k, 5.4, 4.8 + (i % 2) * .5, -23 + i * 6.6, i);
      });
    }
    for (const s of M.strings || []) { const [a, b, c, d] = s.split(',').map(Number), v = a === c; if (!Road.E[ekey(nid(a, b), nid(c, d))]) continue; k.at((nx(a) + nx(c)) / 2, 0, (nx(b) + nx(d)) / 2, v ? 0 : Math.PI / 2, () => { for (let i = 0; i < 6; i++) this.string(k, 8.4, 7 + (i % 2) * .5, -21 + i * 8.4, i, 1); }); }
    for (const [a, b, c, d] of M.gate || []) k.at((nx(a) + nx(c)) / 2, 0, (nx(b) + nx(d)) / 2, a === c ? 0 : Math.PI / 2, () => {
      const g = '#b08a5c', e = '#8f6c46'; for (const s of [-1, 1]) { k.box(s * 7.1, 0, 0, 3.6, 7.4, 4.2, g); for (let i = 0; i < 9; i++) k.box(s * 7.1, .4 + i * .78, 0, 3.66, .07, 4.26, e); k.box(s * 7.1, .1, 2.12, 1.5, 2.6, .06, '#5a4230'); } k.box(0, 5.6, 0, 10.8, 1.8, 4.2, g); k.geo(new T3.TorusGeometry(5.1, .42, 6, 22, Math.PI), k.mat(0, 3.2, 0, 1, .52, 5.4), e); k.box(0, 7.4, 0, 18.4, .5, 4.8, '#d9c08a'); for (let i = 0; i < 15; i++) for (const z of [-2.2, 2.2]) k.box(-8.6 + i * 1.23, 7.9, z, .7, .7, .3, g);
      k.box(0, 7.9, 0, 6.4, 3, 3.2, '#d9b05a'); for (const z of [1.65, -1.65]) k.box(0, 8.3, z, 2, 2, .08, '#ffbf66', { g: 1.2 }); k.prism(0, 10.9, 0, 8.4, 1.7, 5, 5, .4, '#8f3f2c'); for (const s of [-1, 1]) k.limb([s * 4.1, 11, 0], [s * 4.9, 11.9, 0], .22, .06, '#d9a23a'); for (const z of [2.2, -2.2]) k.at(0, 0, 0, z > 0 ? 0 : Math.PI, () => Z.sign(k, 0, 5.75, 2.25, 6, 1.3, 'CỔNG Ô PHỐ CỔ', '#7a1f1a', '#ffe6a6')); for (const s of [-1, 1]) for (const z of [2.6, -2.6]) longDen(k, s * 6, 5, z, 1.3);
    });
    add(k);
  },
  string(k, hw, y, z, n, den) { let A = null; const C = ['#e23b2e', '#ffb02e', '#e23b2e', '#ff7a3a', '#3fae7a']; for (let t = 0; t <= 6; t++) { const u = t / 6, P = [-hw + u * hw * 2, y - Math.sin(u * Math.PI) * .8, z]; if (A) k.limb(A, P, .018, .018, '#2a2028', { cap: 0, seg: 4 }); if (t && t < 6) longDen(k, P[0], P[1] - .5, z, den ? 1.15 : .85, M.style === 'cl' ? LEN : C[(t + n) % 5]); A = P; } },
  // đoàn tàu và gác chắn
  train() {
    const k = new Kit(), T = this.tau = new T3.Group(), n = 4; for (let i = 0; i < n; i++) k.at(0, 0, -i * 13.4, 0, () => { const d = i === 0, c = d ? '#c4281c' : '#2f5fa8'; k.box(0, .8, 0, 2.7, d ? 2.6 : 2.9, 12.6, c); k.box(0, 1.2, 0, 2.76, .5, 12.64, '#fff3d0'); k.box(0, d ? 3.4 : 3.7, 0, 2.4, .3, 12.2, '#8a9298'); k.box(0, .35, 0, 2.2, .5, 11.8, '#2a2630'); for (let q = 0; q < 7; q++) k.box(0, 2.2, -5 + q * 1.66, 2.78, .8, 1.1, '#ffe2a0', { g: .9 }); for (const z of [-4.6, -3.2, 3.2, 4.6]) for (const s of [-1, 1]) k.cyl(s * .8, .3, z, .42, .42, .16, '#1c1820', { rz: Math.PI / 2 }); if (d) { k.box(0, 2.1, 6.32, 2, 1, .08, '#23303f'); k.box(0, 1, 6.32, 2.5, .5, .08, '#ffd34a'); for (const s of [-1, 1]) k.ball(s * .85, 1.75, 6.36, .22, .22, .1, '#fff6cf', { g: 5 }); k.box(0, 3.1, 6.34, .5, .3, .08, '#fff', { g: 2 }); } });
    T.add(k.build(this.mats)); T.rotation.y = Math.PI / 2; T.visible = false; this.g.add(T); this.tx = -400; this.tcho = 26; this.arms = []; const a = new Kit(); for (let i = 0; i < 8; i++) a.box(-.3 - i * .7, -.06, 0, .7, .13, .1, i % 2 ? '#fff6e2' : '#e23b2e', { g: .4 }); a.box(.5, -.2, 0, .7, .4, .3, '#3a4650'); const p = new Kit();
    for (const i of M.mid.cross) for (const s of [-1, 1]) { const x = nx(i), z = s * 5.6, px = x + s * (RW + .6); p.box(px, 0, z, .3, 1.15, .3, '#f2b21b'); p.box(px, 1.6, z, .1, 1.6, .1, '#3a4650'); p.box(px, 2.6, z, 1.2, .16, .1, '#fff', { rz: .78 }); p.box(px, 2.6, z, 1.2, .16, .1, '#e23b2e', { rz: -.78 }); const m = a.build(this.mats); m.position.set(px, 1.1, z); m.rotation.y = s > 0 ? 0 : Math.PI; const h = new T3.Group(); h.position.copy(m.position); h.rotation.y = m.rotation.y; m.position.set(0, 0, 0); m.rotation.y = 0; h.add(m); this.g.add(h); this.arms.push([h, m, i]); }
    for (const i of M.mid.cross) { p.quad(nx(i), .02, 0, RW * 2, 7.6, '#8f8a86', { rx: -Math.PI / 2, to: 'ground' }); for (const s of [-.75, .75]) p.box(nx(i), .0, s, RW * 2 + 1, .035, .12, '#d9c0a8'); } this.g.add(p.build(this.mats));
  },
  // gác chắn ở ngã đường thứ i có đang hạ không
  chan(i) { return !!this.tau && this.tchay && this.tx > nx(i) - 74 && this.tx - 54 < nx(i) + 6; },
  tauChay(dt, pl) {
    if (!this.tau) return; if (this.tchay) { this.tx += 15 * dt; if (this.tx > 300) { this.tchay = false; this.tcho = 38 + Math.random() * 30; } } else if ((this.tcho -= dt) < 0) { this.tchay = true; this.tx = -270; }
    this.tau.visible = !!this.tchay; this.tau.position.set(this.tx, 0, 0); let ring = false; for (const a of this.arms) { const c = this.chan(a[2]); a[3] = damp(a[3] || 0, c ? 0 : 1, 3, dt); a[1].rotation.z = -a[3] * 1.35; if (c && pl && Math.hypot(pl.x - nx(a[2]), pl.z) < 45) ring = true; }
    if (ring && (this.rg = (this.rg || 0) - dt) < 0) { this.rg = .5; Au.p('chuong'); } if (this.tchay && pl && !this.hu && Math.abs(this.tx - pl.x) < 70 && Math.abs(pl.z) < 90) { this.hu = 1; Au.p('tau'); } if (!this.tchay) this.hu = 0;
  },
  // sông Hoài, bến thuyền, chùa Cầu: xem phomoi.js
  dispose() { this.g.traverse(o => { o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); }); this.g.removeFromParent(); }
});

// ---------- Mưa ----------
class Rain {
  constructor(root, n = 2600) {
    const g = new T3.InstancedBufferGeometry(); g.setAttribute('position', GEO.quad.attributes.position); g.setIndex(GEO.quad.index); const s = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) s[i] = Math.random(); g.setAttribute('sd', new T3.InstancedBufferAttribute(s, 3)); g.instanceCount = n;
    this.u = { uTime: U.time, k: { value: 1 }, col: { value: new T3.Color('#dfeaf5') } }; this.m = new T3.Mesh(g, fxMat(`in vec3 sd;uniform float uTime;out float a;void main(){vec3 B=vec3(34.,15.,34.);float sp=17.+sd.x*6.;vec3 p=sd*B+vec3(uTime*2.2,-uTime*sp,uTime*.7);p=mod(p-cameraPosition,B)-B*.5;vec4 v=viewMatrix*vec4(p+cameraPosition,1.);vec3 d=normalize((viewMatrix*vec4(-.11,1.,-.04,0.)).xyz);float dist=length(v.xyz);v.xyz+=d*position.y*(.75+sd.z*.5);v.x+=position.x*(.007+dist*.0011);a=smoothstep(.8,3.,dist)*(1.-smoothstep(12.,17.,dist));gl_Position=projectionMatrix*v;}`,
      'in float a;uniform float k;uniform vec3 col;void main(){o0=vec4(col*k,a*.42);o1=vec4(0.);}', this.u, { transparent: true, depthWrite: false })); this.m.frustumCulled = false; this.m.renderOrder = 6; this.m.userData.noRefl = 1; this.m.visible = false; root.add(this.m);
  }
}
