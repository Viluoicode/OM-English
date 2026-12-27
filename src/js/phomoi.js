// phomoi.js: hai cung mở bằng bằng lái. Đà Lạt (đồi dốc, thông, hồ) và Hội An (tường vàng, đèn lồng, sông Hoài)
'use strict';

// ---------- Nâng mặt đất: chia nhỏ mảng lớn rồi nâng từng đỉnh theo độ cao phố đồi ----------
function nangDat(k) {
  const H = (x, z) => Road.hz(x, z);
  for (const n in k.b) {
    const b = k.b[n], P = b.p, nho = new Map(), out = [], st = [];
    // chia cạnh dài nhất khi có cạnh nào lệch xa mặt đồi
    const dai = (i, j) => Math.hypot(P[i * 3] - P[j * 3], P[i * 3 + 2] - P[j * 3 + 2]), can = (i, j, L) => { if (L < 2.5) return false; const x = P[i * 3], z = P[i * 3 + 2], X = P[j * 3], Z = P[j * 3 + 2], a = H(x, z), c = H(X, Z); for (const t of [.25, .5, .75]) if (Math.abs(H(lerp(x, X, t), lerp(z, Z, t)) - lerp(a, c, t)) > .05) return true; return false; };
    const giua = (i, j) => { const key = i < j ? i * 4194304 + j : j * 4194304 + i; let m = nho.get(key); if (m !== undefined) return m; m = P.length / 3; for (const [c, w] of [['p', 3], ['n', 3], ['c', 3], ['g', 1], ['u', 2], ['l', 2]]) for (let q = 0; q < w; q++) b[c].push((b[c][i * w + q] + b[c][j * w + q]) / 2); nho.set(key, m); return m; };
    for (let i = 0; i < b.i.length; i += 3) {
      st.push([b.i[i], b.i[i + 1], b.i[i + 2]]);
      while (st.length) { const [x, y, z] = st.pop(), a = dai(x, y), c = dai(y, z), d = dai(z, x), m = Math.max(a, c, d); if (m < 2.5 || !(can(x, y, a) || can(y, z, c) || can(z, x, d))) { out.push(x, y, z); continue; } if (m === a) { const q = giua(x, y); st.push([x, q, z], [q, y, z]); } else if (m === c) { const q = giua(y, z); st.push([x, y, q], [x, q, z]); } else { const q = giua(z, x); st.push([x, y, q], [q, y, z]); } }
    }
    b.i = out;
    for (let i = 0; i < P.length; i += 3) { const x = P[i], z = P[i + 2]; P[i + 1] += H(x, z); if (n === 'ground') { _n.set(H(x - .5, z) - H(x + .5, z), 1, H(x, z - .5) - H(x, z + .5)).normalize(); b.n[i] = _n.x; b.n[i + 1] = _n.y; b.n[i + 2] = _n.z; } }
  }
}

// ---------- Cây ----------
GEO.den = new T3.SphereGeometry(1, 8, 5);
const nut = (k, x, y, z, a, b, c, m, o = {}) => k.geo(GEO.tiny, k.mat(x, y, z, a, b, c), m, o); // khối tròn thật nhẹ cho hoa
const bong = (k, x, y, z, a, b, c, m, o = {}) => k.geo(GEO.den, k.mat(x, y, z, a, b, c), m, o);
function thong(k, r, x, z, s = 1) {
  const h = (7.2 + r() * 2.6) * s, G = ['#2c6b4a', '#387a50', '#4a8c58']; k.limb([x, 0, z], [x + .1, h * .8, z], .2 * s, .09 * s, '#7a4a34', { seg: 7, cap: 0 });
  for (let i = 0; i < 5; i++) { const t = i / 4, w = lerp(1.95, .55, t) * s; k.cyl(x + .1 * t, h * (.34 + t * .5), z, w, .08, h * lerp(.26, .22, t), G[(i + (r() * 2 | 0)) % 3], { seg: 8, g: -.25 }); }
}
function camTuCau(k, x, y, z, s = 1, c = '#7f8fe0') { nut(k, x, y + .18 * s, z, .42 * s, .26 * s, .36 * s, '#3f8a4a', { low: 1, g: -.25 }); for (let i = 0; i < 4; i++) nut(k, x + Math.cos(i * 1.6) * .22 * s, y + .4 * s + (i % 2) * .06, z + Math.sin(i * 1.6) * .18 * s, .17 * s, .15 * s, .17 * s, i % 2 ? c : shade(c, 1.2), { low: 1, g: -.25 }); }
const MHOA = ['#ff4f6d', '#ffd23b', '#ff8ac0', '#ffffff', '#b56be0', '#ff7a2e', '#7f8fe0'];
function giayHoa(k, r, x, y, z, w) { for (let i = 0; i < 9; i++) nut(k, x + (r() - .5) * w, y + (r() - .5) * .7, z + r() * .3, .34 + r() * .16, .26, .3, i % 4 ? (i % 2 ? '#e0457b' : '#ff6f9c') : '#4d9a4c', { low: 1, g: -.25 }); for (let i = 0; i < 4; i++) nut(k, x - w / 2 + r() * .3, y - .5 - i * .45, z + .1, .2, .26, .18, i % 2 ? '#e0457b' : '#4d9a4c', { low: 1, g: -.25 }); }

// ---------- Mái và mặt tiền nhà thường ----------
function nhaMoi(k, r, x, w, d, H, fl, tr, far) {
  if (ST.moi === 'hue') return nhaHue(k, r, x, w, d, H, fl, tr, far);
  if (ST.moi === 'ct') return nhaCT(k, r, x, w, d, H, fl, tr, far);
  if (ST.moi === 'dl') {
    const c = pickR(r, ['#9c3f34', '#7a3a3a', '#5f4a56', '#a8553a', '#4f6a62']), h = 2.6 + w * .28; k.prism(x, H + .3, -d / 2, w + .5, h, d + .8, .2, d + .6, c); k.prism(x, H + .3, .06, w - .3, h - .3, .3, .1, .3, '#f6ead0'); k.box(x, H + .9, .24, .9, 1.1, .08, r() < .7 ? '#ffd789' : '#38546b', { g: r() < .7 ? 1.1 : 0 }); k.box(x, H + .8, .28, 1.1, .1, .16, tr);
    for (const s of [-1, 1]) k.limb([x + s * (w / 2 + .2), H + .35, .42], [x, H + h + .3, .42], .09, .09, '#fff6e2', { cap: 0, seg: 5 });
    if (r() < .5) { const cx = x + (r() < .5 ? -1 : 1) * w * .26; k.box(cx, H + 1, -d * .4, .7, h + .6, .7, '#a8644a'); k.box(cx, H + h + 1.6, -d * .4, .9, .16, .9, '#6b4a42'); }
    if (!far) { k.box(x, 0, .05, w, .7, .12, '#8f8a88'); for (let i = 0; i < 3; i++) if (r() < .75) camTuCau(k, x + (i - 1) * w * .3, 3.95, .45, .8, pickR(r, ['#7f8fe0', '#b58ae0', '#ff9cc0'])); } return;
  }
  // mái âm dương, hiên ngói, đèn lồng, hoa giấy
  const c = pickR(r, ['#a8553a', '#94472f', '#8a5a44']), h = 1.7 + w * .1; k.prism(x, H + .2, -d / 2, w + .2, h, d + .7, w + .2, .3, c); for (let i = 0, n = w / .55 | 0; i <= n; i++) k.limb([x - w / 2 + i * w / n, H + .28, .34], [x - w / 2 + i * w / n, H + h + .24, -d / 2 + .1], .07, .07, shade(c, 1.18), { cap: 0, seg: 5 });
  k.box(x, H + h + .12, -d / 2, w + .3, .22, .4, '#d9c39a'); if (far) return;
  if (fl > 1) { k.prism(x, 3.62, .55, w, .55, 1.3, w, .2, c); for (let i = 0, n = w / .7 | 0; i <= n; i++) k.limb([x - w / 2 + i * w / n, 3.7, 1.2], [x - w / 2 + i * w / n, 4.2, .6], .055, .055, shade(c, 1.18), { cap: 0, seg: 5 }); }
  k.box(x, 0, .06, w, .5, .12, '#8a7a5a'); const n = 2 + (r() * 2 | 0); for (let i = 0; i < n; i++) denHoi(k, x + (i - (n - 1) / 2) * (w / n), 2.5 - (i % 2) * .22, 1.05, .95 + r() * .25, pickR(r, MDEN), r() * 3 | 0);
  if (r() < .55) giayHoa(k, r, x + (r() < .5 ? -1 : 1) * (w / 2 - .7), fl > 1 ? 4.6 : 4, .55, 1.7);
}
const MDEN = ['#e0301e', '#ffb02e', '#ff7a2e', '#3fae7a', '#2f8fd0', '#d8488a', '#8a5fd0', '#fff0c0'];
// đèn lồng Hội An: tròn, củ tỏi, trụ
function denHoi(k, x, y, z, s = 1, c = MDEN[0], t = 0) { const o = { low: 1, g: 1.7 }; if (t === 1) { bong(k, x, y, z, .3 * s, .22 * s, .3 * s, c, o); bong(k, x, y - .16 * s, z, .17 * s, .24 * s, .17 * s, c, o); } else if (t === 2) k.cyl(x, y - .32 * s, z, .17 * s, .17 * s, .62 * s, c, { seg: 8, g: 1.7 }); else bong(k, x, y, z, .28 * s, .3 * s, .28 * s, c, o); k.box(x, y + .27 * s, z, .16 * s, .07 * s, .16 * s, '#5a3420'); k.box(x, y - .4 * s, z, .14 * s, .06 * s, .14 * s, '#5a3420'); k.box(x, y - .72 * s, z, .05 * s, .32 * s, .05 * s, '#ffcf4d'); }

// biệt thự mái nhọn trên đồi
NHA.nhaDoi = (k, r, x, w, d) => {
  const c = pickR(r, ['#f3e3c2', '#e9c79a', '#f0d2c4', '#cfdcd2', '#f7f0e2']), T = pickR(r, ['#8f3a30', '#6a3a42', '#4f5a68', '#a8553a']), go = '#6b4230', W = '#fff6e2', D = Math.max(d, 10), z = -D / 2 - 1.2, H = 6.4;
  k.box(x, 0, z, w - .8, 1.2, D - 1.8, '#8f8a86'); for (let i = 0; i < 12; i++) k.box(x - w / 2 + .9 + r() * (w - 1.8), .1 + r() * .8, -2.05, .7, .3, .08, shade('#8f8a86', .8 + r() * .35)); k.box(x, 1.2, z, w - 1, H - 1.2, D - 2, c);
  k.prism(x, H, z, w + .4, w * .55, D - .6, .3, D - 1, T); const gx = x + (r() < .5 ? -1 : 1) * w * .2, gw = w * .46; k.box(gx, 1.2, -1.7, gw, H - .6, 2, c); k.prism(gx, H + .6, -1.5, gw + .9, gw * .95, 3, .2, 2.8, T); k.prism(gx, H + .62, -.72, gw - .2, gw * .84, .14, .1, .14, W);
  for (const s of [-1, 1]) { k.limb([gx + s * (gw / 2 + .4), H + .62, .02], [gx, H + .6 + gw * .95, .02], .1, .1, W, { cap: 0, seg: 5 }); k.box(gx + s * gw * .46, 1.2, -.67, .2, H - .6, .14, go); } k.box(gx, 3.9, -.67, gw, .2, .14, go); k.box(gx, H + .5, -.67, gw, .2, .14, go);
  for (const y of [1.7, 4.5]) win(k, r, gx, y, -.7, gw * .42, 1.5, go, r() < .75); win(k, r, gx, H + 1.2, -.62, .7, 1, go, 1);
  const ox = x - (gx - x) * 1.25; k.box(ox, 1.2, -2.15, 1.3, 2.5, .1, '#5a3420'); k.box(ox, 1.35, -2.08, .9, 1.2, .06, '#ffd789', { g: 1 }); k.box(ox, 0, -1.4, 1.9, .8, 1.6, '#a39c94'); k.box(ox, 0, -.5, 1.9, .4, .6, '#b5aea4'); win(k, r, ox, 4.4, -2.15, 1.2, 1.4, go, r() < .7); k.box(ox, 4.05, -1.85, 1.9, .28, .5, go); for (let i = 0; i < 4; i++) camTuCau(k, ox - .7 + i * .47, 4.25, -1.8, .62, pickR(r, ['#7f8fe0', '#ff9cc0', '#ffd23b']));
  k.box(x + w * .3 * Math.sign(x - gx || 1), H + 1.4, z, 1, w * .5, 1, '#a8644a'); k.box(x + w * .3 * Math.sign(x - gx || 1), H + 1.4 + w * .5, z, 1.25, .2, 1.25, '#6b4a42');
  for (let i = 0, n = w / .55 | 0; i < n; i++) { const px = x - w / 2 + .3 + i * (w - .6) / (n - 1); if (Math.abs(px - ox) > 1.1) { k.box(px, 0, .06, .12, .95, .08, W); if (i % 2) camTuCau(k, px, 0, -.45, .95, MHOA[(i * 3 + (x | 0)) % 7 < 0 ? 6 : (i * 3 + Math.abs(x | 0)) % 7]); } } k.box(x, .6, .06, w - .4, .1, .06, W); if (r() < .55) thong(k, r, x - w / 2 + .9, -1, .62);
};

// ---------- Địa điểm mới ----------
Object.assign(BUILD, {
  garden(k, r) { // vườn hoa: luống cầu vồng, nhà kính, cối xay gió
    k.quad(0, .06, 0, 46, 46, '#86c25c', { rx: -Math.PI / 2, to: 'ground', g: 2 }); for (const [w, h] of [[46, 3.4], [3.4, 46]]) k.quad(0, .09, 0, w, h, '#e6cf9f', { rx: -Math.PI / 2, to: 'ground', g: 1 });
    for (const a of [-1, 1]) for (const b of [-1, 1]) for (let j = 0; j < 7; j++) { const z = b * (4 + j * 2.35), c = MHOA[(j + (a > 0 ? 3 : 0) + (b > 0 ? 1 : 0)) % 7]; if (a > 0 && b < 0) continue; k.box(a * 12, .06, z, 18.5, .22, 1.7, '#8a5a3a'); for (let i = 0; i < 22; i++) { const x = a * (3.4 + i * .82); nut(k, x, .42, z, .45, .26, .72, '#4d9a4c', { low: 1, g: -.25 }); nut(k, x + .1, .68, z - .32, .27, .2, .3, c, { low: 1, g: -.25 }); nut(k, x - .1, .7, z + .34, .28, .2, .28, shade(c, 1.12), { low: 1, g: -.25 }); } }
    k.at(12, .1, -12, 0, () => { for (let i = 0; i < 3; i++) { const x = -5.8 + i * 5.8; k.box(x, 0, 0, 5.5, 2.6, 16, '#dff2ee', { g: .5 }); k.geo(new T3.CylinderGeometry(2.75, 2.75, 16, 12, 1, false, -Math.PI / 2, Math.PI), k.mat(x, 2.6, 0, 1, 1, .62, Math.PI / 2, 0, 0), '#eefaf6', { g: .6 }); for (let q = 0; q < 6; q++) { k.box(x, .1, -7.9 + q * 3.16, 5.6, 2.6, .12, '#8fb0a8'); } k.box(x, .1, 8.05, 2, 2.2, .06, '#ff8ac0', { g: .8 }); } });
    k.at(-12, .1, -20, 0, () => { k.cyl(0, 0, 0, 2.4, 1.5, 7.5, '#fff6e6', { seg: 12 }); k.cyl(0, 7.5, 0, 1.9, .2, 1.9, '#b5432f', { seg: 12 }); k.box(0, 0, 2.2, 1.2, 2.2, .3, '#6b4230'); for (let i = 0; i < 4; i++) { const a = .5 + i * TAU / 4; k.box(Math.cos(a) * 2.2, 7 + Math.sin(a) * 2.2 - .4, 1.95, 4, .8, .1, '#e8483a', { rz: a }); } nut(k, 0, 7, 2, .35, .35, .35, '#ffd34a'); });
    for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { k.at(0, 0, 22.4, 0, () => { for (const q of [-1, 1]) { k.box(q * 3.6, 0, 0, .8, 4.4, .8, '#fff6e2'); for (let i = 0; i < 16; i++) { nut(k, q * (4.8 + i * 1.12), .5, 0, .7, .5, .5, i % 3 ? '#4d9a4c' : '#66b055', { low: 1, g: -.25 }); nut(k, q * (4.8 + i * 1.12), .98, .12, .24, .2, .24, MHOA[i % 7], { low: 1, g: -.25 }); } } for (let i = 0; i < 15; i++) { const a = i / 14 * Math.PI; nut(k, Math.cos(a) * 3.6, 4.3 + Math.sin(a) * 1.7, 0, .5, .5, .5, i % 3 ? MHOA[i % 7] : '#4d9a4c', { low: 1, g: -.25 }); } Z.sign(k, 0, 3.1, .2, 6.4, 1.4, 'VƯỜN HOA THÀNH PHỐ', '#c02f6a', '#fff2f6'); }); });
    for (const [x, z] of [[-20.5, 20.5], [20.5, 20.5], [20.5, -20.5]]) tree(k, r, x, z, M.id === 'dalat' ? 'dao' : 'giay', 1.05);
  },
  tailor(k, r, w) {
    k.box(0, 0, -6, w, 6.6, 11.6, '#f0b52e'); k.prism(0, 6.6, -6, w + .8, 2.4, 12.6, w + .8, .4, '#94472f'); k.box(0, .1, .04, w - 1, 3.2, .1, '#ffe2a6', { g: 1.15 }); Z.sign(k, 0, 3.65, .3, w - 2, 1.55, 'TIỆM MAY PHỐ HỘI', '#6d2f5f', '#ffe9b0'); for (const x of [-4.4, 0, 4.4]) win(k, r, x, 5.45, .02, 1.1, .9, '#5a3420', 1);
    for (let i = 0; i < 9; i++) k.cyl(-w / 2 + 1.1 + i * .5, .3, .3, .17, .17, 2 + (i % 3) * .2, ['#e8483a', '#2e9ccc', '#ffd23b', '#3f9a4a', '#d85a9a', '#f7f1e2'][i % 6], { seg: 8, g: .5 }); for (const [x, c] of [[1.4, '#e8483a'], [3.2, '#2f8fd0'], [5, '#fff6e2']]) { k.cyl(x, 0, .9, .3, .05, .12, '#5a3420'); k.limb([x, .1, .9], [x, 1, .9], .04, .04, '#5a3420'); k.prism(x, .7, .9, .8, .75, .55, .42, .3, c); k.ball(x, 1.75, .9, .3, .36, .2, c); k.ball(x, 2.15, .9, .08, .12, .08, '#e9c88f'); }
    k.at(0, 9.6, -1.4, 0, () => { k.cyl(-1.6, 0, 0, 1, 1, 2.1, '#e8483a', { seg: 18 }); for (const y of [-.2, 2.1]) k.cyl(-1.6, y, 0, 1.4, 1.4, .24, '#e9c88f', { seg: 18 }); for (let i = 0; i < 6; i++) k.torus(-1.6, .25 + i * .34, 0, 1.01, .1, '#ff7a62', { rx: Math.PI / 2 }); k.limb([.2, -.2, .3], [3.2, 2.7, .3], .07, .02, '#dfe6e8'); k.torus(.35, -.05, .3, .22, .05, '#dfe6e8'); k.box(-1.6, -1.4, 0, .3, 1.3, .3, '#5a3420'); }); for (const s of [-1, 1]) denHoi(k, s * (w / 2 - .7), 3, 1.2, 1.5, '#ffb02e');
  },
  lantern(k, r, w) {
    k.box(0, 0, -6.5, w, 6.4, 10.6, '#f2be3e'); k.prism(0, 6.4, -6, w + .8, 2.4, 12.6, w + .8, .4, '#8a5a44'); for (const s of [-1, 1]) k.box(s * (w / 2 - .25), 0, -.4, .5, 6.4, 1.6, '#e8a62a'); k.box(0, 3.4, -.6, w, 3, 1.2, '#e8a62a'); k.box(0, .1, -1.15, w - .8, 3.2, .1, '#ffcf80', { g: 1 }); Z.sign(k, 0, 3.75, .25, w - 1.8, 1.6, 'LỒNG ĐÈN SÔNG HOÀI', '#a3201a', '#ffe07a');
    for (let j = 0; j < 3; j++) for (let i = 0; i < 10; i++) denHoi(k, -w / 2 + 1.1 + i * (w - 2.2) / 9, 3 - j * .85, -.5 + j * .45, 1.15, MDEN[(i * 3 + j) % 8], (i + j) % 3); k.limb([0, 8.2, -1.2], [0, 9.2, -1.2], .1, .1, '#5a3420'); denHoi(k, 0, 11.2, -1.2, 6.2, '#e0301e'); for (const s of [-1, 1]) denHoi(k, s * 4, 9.8, -1.2, 3.2, s > 0 ? '#ffb02e' : '#3fae7a', s > 0 ? 1 : 0);
  }
});
{ // hồ và nhà hát riêng của Đà Lạt; bản đồ khác vẫn dùng kiểu cũ
  const ho = BUILD.lake, hat = BUILD.theater;
  BUILD.lake = (k, r, w) => {
    if (M.id !== 'dalat') return ho(k, r, w); k.quad(0, .06, 0, 110, 110, '#7fb656', { rx: -Math.PI / 2, to: 'ground', g: 2 }); const E = (rx, rz, y, c, g) => k.geo(new T3.CircleGeometry(1, 56), k.mat(0, y, 0, rx, rz, 1, -Math.PI / 2), c, { to: 'ground', g }); E(51, 49, .09, '#d9c49a', 1); E(46, 44, .12, '#9fae7a', 2); E(45, 43, .15, '#3f93a8', 3);
    // nhà thuỷ tạ trắng trên mặt nước
    k.at(-10, 0, 20, 0, () => { for (const x of [-5, 0, 5]) for (const z of [-3, 3]) k.cyl(x, -.3, z, .3, .3, 1.5, '#e8e4da', { seg: 8 }); k.box(0, 1, 0, 14, .4, 9.5, '#fff8ea'); k.box(0, 1.4, 0, 9.5, 3, 6, '#ffffff'); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) k.box(-3.9 + i * 1.56, 1.9, s * 3.03, 1.1, 1.8, .08, '#ffdf9a', { g: 1.2 }); k.box(0, 4.4, 0, 11.4, .35, 7.8, '#fff8ea'); k.box(0, 4.75, 0, 5.4, 1.7, 3.8, '#ffffff'); k.box(0, 6.4, 0, 6.6, .3, 5, '#c0473a'); for (let i = 0; i < 12; i++) for (const s of [-1, 1]) k.box(-6.6 + i * 1.2, 1.4, s * 4.6, .08, .8, .08, '#fff'); for (const s of [-1, 1]) k.box(0, 2.2, s * 4.6, 13.6, .1, .12, '#fff'); k.box(0, 1, 12, 2.4, .25, 15, '#e8dcc0'); });
    // thiên nga đạp nước
    for (const [x, z, a, c] of [[8, -8, .5, '#fff'], [18, 6, 2, '#ffd9e6'], [-16, -10, 3.6, '#fff'], [2, 6, 4.6, '#ffef9a'], [22, -16, 1.2, '#fff'], [-24, 4, 5.2, '#d9ecff']]) k.at(x, .1, z, a, () => { k.ball(0, .4, 0, .95, .55, 1.5, c); k.box(0, .75, -.1, 1.1, .5, 1.3, '#4a5a78'); k.limb([0, .6, 1.1], [0, 1.6, 1.65], .24, .17, c); k.limb([0, 1.6, 1.65], [0, 2.3, 1.35], .17, .15, c); k.ball(0, 2.4, 1.5, .22, .22, .3, c); k.prism(0, 2.3, 1.86, .16, .14, .3, .06, .1, '#ff9a2e'); for (const s of [-1, 1]) { k.ball(s * .15, 2.45, 1.7, .04, .05, .04, '#2a2028', { low: 1 }); k.ball(s * .85, .75, -.3, .2, .4, .9, c); } });
    for (let i = 0; i < 46; i++) { const a = i / 46 * TAU + .07, q = 47.8; const x = Math.cos(a) * q, z = Math.sin(a) * q; if (i % 3 === 0) tree(k, r, x, z, 'dao', 1 + r() * .2); else if (i % 3 === 1) thong(k, r, x * 1.03, z * 1.03, .85 + r() * .3); else { k.cyl(x, 0, z, .1, .07, 3.4, '#4a4654', { seg: 7 }); k.ball(x, 3.6, z, .28, .28, .28, '#ffe9a8', { low: 1, g: 4 }); camTuCau(k, x * 1.03, .1, z * 1.03, 1.5); } }
    for (let i = 0; i < 34; i++) { const s = i % 4, t = (r() - .5) * 98, o = 49 + r() * 4, [x, z] = [[t, o], [t, -o], [o, t], [-o, t]][s]; if (Math.hypot(x, z) < 54) continue; thong(k, r, x, z, .9 + r() * .4); }
    for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { for (const x of [-32, 32]) { k.box(x, 0, 54.4, 8.6, 2.1, .5, '#c9b9a0'); Z.sign(k, x, .35, 54.7, 7.8, 1.4, 'HỒ XUÂN HƯƠNG', '#1f5f7a', '#fff2b0'); camTuCau(k, x - 5, 0, 54.4, 1.8); camTuCau(k, x + 5, 0, 54.4, 1.8, '#ff9cc0'); } });
  };
  BUILD.theater = (k, r, w) => { // quảng trường: nhà hát hoa quỳ và nụ atisô bằng kính
    if (M.id !== 'dalat') return hat(k, r, w); k.quad(0, .06, 0, 46, 46, '#cfc6b4', { rx: -Math.PI / 2, to: 'ground', g: 1 }); for (const q of [8, 14, 20]) k.geo(new T3.RingGeometry(q, q + .7, 40), k.mat(0, .1, 0, 1, 1, 1, -Math.PI / 2), '#e8a85a', { to: 'ground', g: 1 });
    k.at(-7, 0, -4, 0, () => { k.cyl(0, 0, 0, 9.4, 10, 1, '#8a8478', { seg: 26 }); for (let L = 0; L < 3; L++) for (let i = 0; i < 12; i++) { const a = (i + L * .5) / 12 * TAU, q = 9 - L * 2.5; k.ball(Math.cos(a) * q, 3 + L * 2.7, Math.sin(a) * q, 2.7, 2.8 - L * .3, 1.1, ['#ffb81c', '#ffc93a', '#ffda5e'][L], { ry: -a + Math.PI / 2, g: .35 }); } k.ball(0, 8.4, 0, 4, 2.4, 4, '#c9741a', { g: .4 }); for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { k.box(0, .2, 9.7, 4, 3, .5, '#5a3a24'); k.box(0, .4, 9.98, 3.4, 2.6, .06, '#ffe2a0', { g: 1.2 }); }); });
    k.at(13, 0, 11, 0, () => { k.cyl(0, 0, 0, 3.4, 3.6, .6, '#8a8478', { seg: 20 }); for (let L = 0; L < 4; L++) for (let i = 0; i < 8; i++) { const a = (i + L * .5) / 8 * TAU, q = 2.5 - L * .55; k.ball(Math.cos(a) * q, 2 + L * 1.7, Math.sin(a) * q, 1.15, 1.7, .5, ['#6fbf8a', '#86cf9a', '#a4dfae', '#c4eec4'][L], { ry: -a + Math.PI / 2, g: .35 }); } k.ball(0, 8.6, 0, .8, 1.5, .8, '#d9f5d4', { g: .5 }); });
    for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { k.box(0, 0, 22.4, 11, 2.2, .5, '#8a8478'); Z.sign(k, 0, .4, 22.7, 10, 1.5, 'NHÀ HÁT HOA QUỲ', '#8a4a12', '#ffe07a'); for (const x of [-18, -13, 13, 18]) camTuCau(k, x, 0, 21.8, 2, MHOA[(x + 18 + s) % 7]); }); for (const [x, z] of [[-20, 19], [20, -19], [20, -8], [-20, 14]]) thong(k, r, x, z, .95);
  };
}

// ---------- Núi quanh Đà Lạt, sông Hoài ở Hội An ----------
Object.assign(City.prototype, {
  nuiXa(r) {
    const k = new Kit(), G = ['#4f8a55', '#5f9a5c', '#6fa866', '#467a58'], R0 = nx(NN - 1); k.quad(0, -.08, 0, 800, 800, '#6f9a5a', { rx: -Math.PI / 2, to: 'ground', g: 2 });
    for (let i = 0; i < 30; i++) { const a = i / 30 * TAU + r() * .12, xa = i % 3 === 0, d = R0 + (xa ? 175 : 92) + r() * 26, h = xa ? 58 + r() * 44 : 17 + r() * 20, w = xa ? 74 : 45 + r() * 14, x = Math.cos(a) * d * (Math.abs(Math.cos(a) * Math.sin(a)) * .5 + 1), z = Math.sin(a) * d * (Math.abs(Math.cos(a) * Math.sin(a)) * .5 + 1); k.ball(x, -4, z, w, h, w, xa ? ['#5d8a86', '#6a969a'][i % 2] : G[i % 4]); if (xa) continue; for (let q = 0; q < 30; q++) { const b = r() * TAU, e = Math.sqrt(r()) * .86, y = -4 + h * Math.sqrt(1 - e * e), X = x + Math.cos(b) * w * e, Y = z + Math.sin(b) * w * e; if (Math.max(Math.abs(X), Math.abs(Y)) < R0 + 34) continue; const s = 1 + r() * .7; k.cyl(X, y - .5, Y, 1.9 * s, .1, 5.5 * s, G[q % 4], { seg: 5 }); k.cyl(X, y + 3 * s, Y, 1.3 * s, .05, 4.4 * s, shade(G[q % 4], .86), { seg: 5 }); } if (i % 2) for (let q = 0; q < 3; q++) { const b = Math.atan2(-z, -x) + (r() - .5) * 1.2, e = .55, y = -4 + h * Math.sqrt(1 - e * e), X = x + Math.cos(b) * w * e, Y = z + Math.sin(b) * w * e; if (Math.max(Math.abs(X), Math.abs(Y)) < R0 + 34) continue; k.box(X, y - 3, Y, 6, 7, 6, '#f6ead0'); k.prism(X, y + 4, Y, 7, 4, 7, .3, 6, '#a8453a'); k.box(X, y + .5, Y, 6.1, 1.6, 6.1, '#ffd789', { g: 1.2 }); } }
    const m = k.build(this.mats, false); m.traverse(o => { o.castShadow = false; }); this.g.add(m);
  },
  hoai(k, r, bx, cx) {
    const w = KW(); for (const s of [-1, 1]) k.at(cx, 0, 0, s > 0 ? 0 : Math.PI, () => {
      k.quad(0, .18, (HB + w) / 2, HB * 2, HB - w, '#d9b98a', { rx: -Math.PI / 2, to: 'ground', g: 1 }); k.box(0, 0, HB - .1, HB * 2, .19, .24, '#f1e8d4'); k.box(0, -2.4, w - .1, HB * 2, 2.6, .5, '#a8987a'); for (let i = 0; i < 4; i++) k.box(0, -1.4 + i * .38, w - .4 - (3 - i) * .35, 7, .38, .5, '#c9b48e');
      for (let i = 0; i < 9; i++) { const x = -24 + i * 6; if (Math.abs(x) < 4) continue; k.box(x, .18, w + .5, .3, 1.1, .3, '#6b4a2c'); k.limb([x, 1.2, w + .5], [Math.min(27, x + 6), 1.2, w + .5], .04, .04, '#8a6a44', { cap: 0, seg: 5 }); }
      // giàn đèn lồng dọc bến
      for (let i = 0; i < 6; i++) { const x = -23 + i * 9.2; k.cyl(x, .18, w + 2, .11, .09, 4.6, '#5a3420', { seg: 7 }); if (i < 5) for (let q = 0; q <= 5; q++) { const u = q / 5, y = 4.7 - Math.sin(u * Math.PI) * .75; if (q < 5) k.limb([x + u * 9.2, y, w + 2], [x + (u + .2) * 9.2, 4.7 - Math.sin((u + .2) * Math.PI) * .75, w + 2], .02, .02, '#3a2a24', { cap: 0, seg: 4 }); if (q) denHoi(k, x + u * 9.2, y - .45, w + 2, 1.2, MDEN[(q * 3 + i + (s > 0 ? 2 : 0)) % 8], (q + i) % 3); } }
      for (let i = 0; i < 5; i++) { const x = -20 + i * 10; if (i % 2) stall(k, r, x, w + 5, 0); else { tableSet(k, r, x, w + 5); tableSet(k, r, x + 2.2, w + 6); } } k.at(-25, .18, w + 4, 0, () => tree(k, r, 0, 0, 'giay', 1)); k.at(25, .18, w + 4, 0, () => tree(k, r, 0, 0, 'cau', 1)); k.at(8, .18, HB - 1.2, 0, () => this.lamp(k, 0, 0)); k.at(-9, .18, HB - 1.2, 0, () => this.lamp(k, 0, 0));
    });
    k.quad(cx, -1.3, 0, S, w * 2, '#2f7f96', { rx: -Math.PI / 2, to: 'ground', g: 3 });
    // thuyền treo đèn và hoa đăng thả sông
    for (let i = 0; i < 4; i++) k.at(cx - 22 + i * 13 + r() * 5, -1.25, (i % 2 ? 1 : -1) * (3 + r() * 6), Math.PI / 2 + (r() - .5) * .5, () => { k.prism(0, 0, 0, 1.1, .7, 5.6, 1.9, 7.4, ['#3f7f9a', '#7a4a2c', '#2f8f7a'][i % 3]); k.box(0, .7, 0, 1.5, .08, 5.8, '#a8713f'); for (const z of [-2.2, 2.2]) for (const x of [-.7, .7]) k.limb([x, .7, z], [x, 2.6, z], .04, .04, '#5a3420', { cap: 0, seg: 5 }); k.box(0, 2.6, 0, 1.9, .1, 5.2, i % 2 ? '#c9382a' : '#e8a21b'); for (let q = 0; q < 5; q++) for (const x of [-.95, .95]) denHoi(k, x, 2.25, -2.2 + q * 1.1, .72, MDEN[(q + i * 2) % 8]); });
    for (let i = 0; i < 26; i++) { const x = cx - 30 + r() * 60, z = (r() - .5) * (w * 2 - 4), c = MHOA[r() * 7 | 0]; k.cyl(x, -1.28, z, .2, .34, .16, c, { seg: 6, g: .5 }); k.ball(x, -1.02, z, .1, .15, .1, '#ffe07a', { low: 1, g: 5 }); }
  },
  // đầu bến ở chỗ không có cầu cho xe; riêng một chỗ là chùa Cầu
  bienSong(k, r, x, i, as) {
    const w = KW(); for (const s of [-1, 1]) { k.quad(x, .12, s * (32 + w) / 2, RW * 2, 32 - w - 5, '#d9b98a', { rx: -Math.PI / 2, to: 'ground', g: 1 }); k.box(x, -2.4, s * (w - .1), RW * 2, 2.6, .5, '#a8987a'); for (let q = 0; q < 6; q++) k.cyl(x - 4.2 + q * 1.68, 0, s * 26.4, .14, .14, .85, '#e8483a', { seg: 8 }); if (i !== M.mid.cau) { k.box(x, .1, s * (w + 2.4), 5, .5, 1.6, '#efe3c8'); for (let q = 0; q < 5; q++) k.ball(x - 1.9 + q * .95, .85, s * (w + 2.4), .5, .42, .55, q % 2 ? '#4d9a4c' : '#e0457b', { low: 1, g: -.25 }); stall(k, r, x + 2, s * 21.5, s * Math.PI / 2); } }
    k.quad(x, -1.3, 0, RW * 2, w * 2, '#2f7f96', { rx: -Math.PI / 2, to: 'ground', g: 3 }); if (i !== M.mid.cau) return;
    const g = '#c9563a', go = '#7a3420', T = '#8a5a44'; for (const z of [-10, -3.4, 3.4, 10]) { k.box(x, -2.4, z, 5.4, 2.7, 1.5, '#b9a98a'); k.prism(x, .3, z, 5.4, .7, 1.5, 5.4, 3, '#b9a98a'); }
    k.box(x, .9, 0, 6, .4, 31, '#a8713f'); for (const s of [-1, 1]) { k.box(x + s * 2.9, 1.3, 0, .16, .9, 30, g); for (let q = 0; q < 13; q++) { const z = -15 + q * 2.5; k.box(x + s * 2.8, 1.3, z, .3, 3.6, .3, go); if (q < 12) { k.box(x + s * 2.95, 3.9, z + 1.25, .12, .8, 2.3, g); if (q % 2) denHoi(k, x + s * 3.3, 3.4, z + 1.25, 1.2, MDEN[q % 8]); } } }
    k.prism(x, 4.9, 0, 8.4, 2.2, 32.5, .5, 31, T); k.box(x, 7, 0, .6, .3, 31.4, '#d9c39a'); for (const s of [-1, 1]) for (let q = 0; q < 22; q++) k.limb([x + s * 4.25, 4.95, -15.4 + q * 1.47], [x + s * .3, 7.05, -15.2 + q * 1.45], .08, .08, shade(T, 1.2), { cap: 0, seg: 5 });
    k.box(x, 4.4, 0, 7, 2.6, 7, g); k.prism(x, 6.9, 0, 10, 2.6, 10, 5, .5, T); for (const a of [-1, 1]) for (const b of [-1, 1]) k.limb([x + a * 4.7, 7, b * 4.7], [x + a * 5.7, 8, b * 5.7], .22, .06, '#d9a23a');
    for (const s of [-1, 1]) { k.at(x, 0, s * 15.6, s > 0 ? 0 : Math.PI, () => { k.box(0, 0, 0, 7.2, 5, .8, '#e8a090'); k.box(0, .5, .42, 3.2, 3.6, .06, '#5a3020'); k.box(0, .5, .46, 2.7, 3.2, .06, '#ffbf66', { g: 1.2 }); k.prism(0, 5, 0, 9, 1.6, 2.6, 6, .4, T); k.box(0, .1, 1.6, 4, .9, 2.4, '#c9b48e'); k.box(0, .1, 3, 4, .45, 1, '#c9b48e'); Z.sign(k, 0, 4.05, .5, 4.6, .85, 'CHÙA CẦU', '#7a1f1a', '#ffe6a6'); }); }
  },
  cauHoai(k, x, as, W, Y) {
    const w = KW(); this.bridge(k, x, as, W, Y, w); for (const s of [-1, 1]) for (let q = 0; q < 7; q++) { const z = -14.4 + q * 4.8, y = Road.h(x, z); k.cyl(x + s * (RW + .25), y + .2, z, .07, .06, 3, '#5a3420', { seg: 6 }); denHoi(k, x + s * (RW - .25), y + 2.7, z, 1.3, MDEN[(q * 3 + (s > 0 ? 1 : 0)) % 8], q % 3); k.box(x + s * (RW), y + 3.1, z, .7, .05, .05, '#5a3420'); }
  }
});
