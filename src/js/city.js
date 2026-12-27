// city.js: lưới đường, nhà ống, địa điểm, cây, dây điện, xe cộ, người đi bộ
'use strict';
let NN = 6; // số ngã theo mỗi chiều, đổi theo bản đồ
const S = 64, RW = 5, SW = 3.6, HB = S / 2 - RW, FR = HB - SW; // cạnh ô phố, nửa đường, vỉa hè, nửa khối nhà
const nx = i => (i - (NN - 1) / 2) * S, MJ = () => NN / 2 - 1, nid = (i, j) => j * NN + i, ni = n => n % NN, nj = n => n / NN | 0;
const NP = n => [nx(ni(n)), nx(nj(n))];
const sideEdge = (bx, bz, s) => s === 'N' ? [nid(bx, bz), nid(bx + 1, bz)] : s === 'S' ? [nid(bx, bz + 1), nid(bx + 1, bz + 1)] : s === 'W' ? [nid(bx, bz), nid(bx, bz + 1)] : [nid(bx + 1, bz), nid(bx + 1, bz + 1)];
const ekey = (a, b) => a < b ? a + '-' + b : b + '-' + a;

// bản đồ đang chạy: M là mục trong MAPS, ST là kiểu nhà, LM là các địa điểm đã đặt chỗ
let M = MAPS.kenh, ST = KIEU.sg, LIGHTS = new Set();
const LM = {};
function napMap(id) {
  M = MAPS[id] || MAPS.kenh; M.id = MAPS[id] ? id : 'kenh'; ST = KIEU[M.style]; for (const k in LM) delete LM[k];
  for (const k in M.lm) { const [x, z, s, o] = M.lm[k]; LM[k] = { ...LMD[k], sz: LMD[k].sz || [1, 1], b: [x, z], s, o }; }
  NN = M.n || 6; LIGHTS = new Set(M.lights.map(a => nid(...a))); Road.init();
}
const laHoai = () => M.mid?.t === 'hoai', laHuong = () => M.mid?.t === 'huong', laHau = () => M.mid?.t === 'hau', laKenh = () => M.mid?.t === 'canal' || laHoai() || laHuong() || laHau(), KW = () => M.mid?.w || 9.2, laRay = () => M.mid?.t === 'rail';

// ---------- đồ thị đường ----------
const Road = {
  E: {}, adj: [], fronts: {}, cut: new Set(), cov: new Set(),
  init() {
    this.E = {}; this.fronts = {}; this.cov = new Set(); this.adj = Array.from({ length: NN * NN }, () => []); const no = new Set();
    this.cut = new Set(M.cut.map(c => ekey(nid(c[0], c[1]), nid(c[2], c[3])))); this.cut.forEach(e => no.add(e));
    for (const k in LM) { const l = LM[k], [bx, bz] = l.b, [w, h] = l.sz; for (let q = 0; q < w; q++) for (let t = 0; t < h; t++) { if (q || t) this.cov.add(bx + q + ',' + (bz + t)); if (q) no.add(ekey(nid(bx + q, bz + t), nid(bx + q, bz + t + 1))); if (t) no.add(ekey(nid(bx + q, bz + t), nid(bx + q + 1, bz + t))); } }
    const add = (a, b) => { if (no.has(ekey(a, b))) return; this.E[ekey(a, b)] = [a, b]; this.adj[a].push(b); this.adj[b].push(a); };
    for (let j = 0; j < NN; j++) for (let i = 0; i < NN; i++) { if (i < NN - 1) add(nid(i, j), nid(i + 1, j)); if (j < NN - 1 && !(j === MJ() && M.mid && !M.mid.cross.includes(i))) add(nid(i, j), nid(i, j + 1)); }
    for (const k in LM) {
      const l = LM[k], [bx, bz] = l.b, [w, h] = l.sz; l.id = k; l.f = [];
      const put = (bx, bz, s, o, w) => { const [a, b] = sideEdge(bx, bz, s), e = ekey(a, b); if (!this.E[e]) return; const f = { lm: l, a, b, o, w, side: s }; const A = NP(a), B = NP(b); f.x = (A[0] + B[0]) / 2 + (s === 'N' || s === 'S' ? o : s === 'W' ? RW : -RW); f.z = (A[1] + B[1]) / 2 + (s === 'E' || s === 'W' ? o : s === 'N' ? RW : -RW); l.f.push(f); (this.fronts[e] = this.fronts[e] || []).push(f); };
      if (l.full) { for (let q = 0; q < w; q++) { put(bx + q, bz, 'N', 0, 46); put(bx + q, bz + h - 1, 'S', 0, 46); } for (let q = 0; q < h; q++) { put(bx, bz + q, 'W', 0, 46); put(bx + w - 1, bz + q, 'E', 0, 46); } } else put(bx, bz, l.s, l.o, l.w);
    }
  },
  dir(a, b) { return [Math.sign(ni(b) - ni(a)), Math.sign(nj(b) - nj(a))]; },
  qua(a, b) { return laKenh() && Math.min(nj(a), nj(b)) === MJ() && nj(a) !== nj(b); }, // cạnh a-b là cây cầu
  // bên trái / phải khi đi a->b->c
  turn(a, b, c) { const d = this.dir(a, b), e = this.dir(b, c), r = [-d[1], d[0]]; const s = e[0] * r[0] + e[1] * r[1]; return s > 0 ? 'right' : s < 0 ? 'left' : (e[0] === d[0] && e[1] === d[1] ? 'straight' : 'back'); },
  next(a, b, t) { return this.adj[b].find(c => this.turn(a, b, c) === t); },
  // bên t của nút n có lối nhìn như ngã rẽ nhưng cấm xe (phố đi bộ, đầu đường cụt)
  bit(a, n, t) { const d = this.dir(a, n), g = t === 'right' ? 1 : -1, i = ni(n) - d[1] * g, j = nj(n) + d[0] * g; if (i < 0 || j < 0 || i >= NN || j >= NN) return false; const e = ekey(n, nid(i, j)); return !this.E[e] && (this.cut.has(e) || (!!M.mid && nj(n) + j === NN - 1)); },
  along(f, a) { return 32 + (f.a === a ? f.o : -f.o); }, // khoảng cách từ nút a tới mặt tiền
  sideOf(f, a, b) { const d = this.dir(a, b), A = NP(a); return (f.x - A[0]) * -d[1] + (f.z - A[1]) * d[0] > 0 ? 'right' : 'left'; },
  near(x, z) { return [clamp(Math.round(x / S + (NN - 1) / 2), 0, NN - 1), clamp(Math.round(z / S + (NN - 1) / 2), 0, NN - 1)]; },
  free(x, z, w) {
    const [i, j] = this.near(x, z), dx = x - nx(i), dz = z - nx(j), W = w;
    if (Math.abs(dx) <= W && Math.abs(dz) <= W) return true;
    const n = nid(i, j);
    if (Math.abs(dx) <= W) { const m = j + Math.sign(dz); if (m >= 0 && m < NN && this.adj[n].includes(nid(i, m))) return true; return Math.abs(dz) < W; }
    if (Math.abs(dz) <= W) { const m = i + Math.sign(dx); if (m >= 0 && m < NN && this.adj[n].includes(nid(m, j))) return true; }
    return false;
  },
  // độ cao mặt đất ở phố đồi: phẳng quanh ngã tư, dốc ở giữa đoạn đường
  hz(x, z) { const C = M.cao; if (!C) return 0; const u = clamp(x / S + (NN - 1) / 2, 0, NN - 1.001), v = clamp(z / S + (NN - 1) / 2, 0, NN - 1.001), i = u | 0, j = v | 0, a = smooth(.125, .875, u - i), b = smooth(.125, .875, v - j); return lerp(lerp(C[j][i], C[j][i + 1], a), lerp(C[j + 1][i], C[j + 1][i + 1], a), b); },
  doc(a, b) { return M.cao ? M.cao[nj(b)][ni(b)] - M.cao[nj(a)][ni(a)] : 0; }, // lên (+) hay xuống (-) bao nhiêu mét từ ngã a tới ngã b
  h(x, z) { if (M.cao) return this.hz(x, z); const a = Math.abs(z); if (a > 23 || !laKenh()) return 0; for (const i of M.mid.cross) if (Math.abs(x - nx(i)) < 7.5) return .5 * (1 + Math.cos(Math.PI * a / 23)) * 1.9; return 0; }
};
const WALL = ['#f7d26a', '#eea45c', '#7fc6b4', '#f5e4bd', '#ea8472', '#8fc1dc', '#cdda84', '#f4b39c', '#fff3d4', '#5fb0a2', '#f0c0c8', '#d9d2c0'];
const TRIM = ['#2f7f6d', '#a33a2a', '#2f5d8a', '#6b3f2a', '#e8e0cc', '#1f5b5b'];
const SHOPS = [['TẠP HOÁ CÔ SÁU', '#1f7a5a', '#ffe690'], ['SỬA XE CHÚ BẢY', '#1d4e89', '#ffe07a'], ['HỚT TÓC NAM', '#c9281c', '#ffffff'], ['MAY ĐO HỒNG', '#a8296b', '#ffe3ef'], ['ĐIỆN NƯỚC TÀI', '#f2b21b', '#a3201a'], ['MẮT KÍNH SÁNG', '#17678c', '#ffffff'], ['PHOTOCOPY 24', '#ffffff', '#c9281c'], ['VẢI TƠ LỤA', '#6d2f8f', '#ffe07a'], ['SƠN NƯỚC MINH', '#e8641b', '#fff5d8'], ['SỬA KHOÁ NHANH', '#f5d33a', '#1d3f73'], ['GIẶT ỦI SẠCH', '#2e9ccc', '#ffffff'], ['ĐỒNG HỒ PHÁT', '#5a2a18', '#ffd98a'], ['CHĂN GỐI ÊM', '#d85a7a', '#fff3e0'], ['GỐM SỨ BÁT', '#1f4f7a', '#e9f6ff'], ['ĐỒ CHƠI BI BO', '#ef4d3c', '#ffef8a'], ['NHẠC CỤ LA SI', '#214a3a', '#ffd76a'], ['CHO THUÊ ÁO DÀI', '#b3202c', '#ffe9c2'], ['XE ĐẠP TÍ HON', '#2a8a4a', '#fff0a0']];

function shopSign(k, i, x, y, z, w, h = 1.05) { i %= SHOPS.length; const s = M.ten ? [M.ten[i], SHOPS[i][1], SHOPS[i][2]] : SHOPS[i]; k.box(x, y, z - .08, w, h, .16, shade(s[1], .7)); k.sign(x, y + h / 2, z + .01, w - .06, h - .06, Atlas.text(s[0], s[1], s[2], '', s[1] === '#ffffff' || s[1] === '#f5d33a' ? '#f6e6b0' : '#2a1010')); }
// hàng bày theo đúng loại tiệm, nhìn vào là đoán được bán gì
const near3 = [];
function shopFill(k, r, si, x, ow) {
  const cs = ['#e8483a', '#f2b21b', '#2e9ccc', '#3f9a4a', '#f7f1e2', '#d85a7a', '#7a3f9c'], o = { g: .5 }, L = { g: .5, low: 1 }, n = (d, a = 0) => Array.from({ length: Math.max(1, (ow - .5 - a) / d | 0) }, (_, i, N = Math.max(1, (ow - .5 - a) / d | 0)) => x + (i - (N - 1) / 2) * d), shelf = ys => ys.forEach(y => k.box(x, y, .19, ow - .3, .05, .22, '#e9c88f', o));
  const cloth = (px, y, c, long) => { k.box(px, y - .55, .24, .36, .55, .08, c, o); k.box(px, y - .16, .24, .56, .16, .07, c, o); if (long) k.prism(px, y - 1.45, .24, .5, .95, .1, .3, .08, c, o); }, rod = y => k.limb([x - ow / 2 + .2, y, .24], [x + ow / 2 - .2, y, .24], .02, .02, '#d8dde0', { cap: 0, seg: 5, g: .4 });
  switch (si) {
    case 1: case 17: for (const p of n(.72)) { k.torus(p, 2.05, .26, .27, .06, '#241e28', { ts: 16 }); k.torus(p, 2.05, .26, .16, .015, '#cfd4da', o); } shelf([.95]); for (const p of n(.5)) k.cyl(p, 1, .25, .1, .1, .26, cs[r() * 4 | 0], { seg: 8, g: .5 }); k.box(x + ow * .3, .1, .4, .7, .5, .4, '#c9281c'); for (let i = 0; i < 3; i++) k.torus(x - ow * .25, .22 + i * .13, .5, .3, .07, '#241e28', { rx: Math.PI / 2, ts: 14 }); break;
    case 2: for (const p of n(1.6)) { k.box(p, 1.05, .16, .95, 1.25, .05, '#fff3d8', o); k.box(p, 1.12, .19, .82, 1.1, .04, '#bfe4ee', { g: .9 }); k.box(p, .45, .45, .5, .14, .5, '#b3202c'); k.box(p, .55, .68, .5, .62, .1, '#c9281c'); k.cyl(p, .05, .45, .05, .05, .4, '#cfd4da', { seg: 8 }); } for (let i = 0; i < 6; i++) k.cyl(x + ow / 2 - .15, 1.0 + i * .2, .3, .1, .1, .2, i % 3 ? (i % 3 > 1 ? '#2468b5' : '#ffffff') : '#e23b2e', { seg: 10, g: .8 }); break;
    case 3: case 16: rod(2.4); for (const p of n(.62)) cloth(p, 2.36, cs[r() * 7 | 0], 1); break;
    case 10: rod(2.4); for (const p of n(.6)) cloth(p, 2.36, r() < .6 ? '#ffffff' : cs[r() * 7 | 0]); for (const p of n(1.05)) { k.box(p, .1, .3, .85, .95, .4, '#eef2f2', o); k.torus(p, .55, .52, .25, .04, '#8d99a0', o); k.ball(p, .55, .5, .22, .22, .04, '#4c86a8', L); } break;
    case 7: for (const [i, p] of n(.27).entries()) k.cyl(p, .3, .24, .11, .11, 1.5 + (i * 7 % 5) * .13, cs[(i * 3 + 1) % 7], { seg: 8, g: .5 }); break;
    case 4: for (const p of n(.75)) { k.torus(p, 2.05, .24, .22, .07, cs[r() * 3 | 0], { ts: 14, g: .5 }); } for (const [i, p] of n(.22, ow * .4).entries()) k.cyl(p - ow * .18, .25, .26, .05, .05, 1.35, i % 2 ? '#e9eef0' : '#6f97a8', { seg: 7, g: .4 }); for (let i = 0; i < 3; i++) { k.ball(x + ow * .32, .55 + i * .45, .3, .12, .15, .12, '#fff0b8', { g: 2, low: 1 }); } break;
    case 5: shelf([.75, 1.3, 1.85]); for (const y of [.95, 1.5, 2.05]) for (const p of n(.5)) { const c = cs[r() * 7 | 0]; for (const s of [-1, 1]) k.torus(p + s * .085, y, .28, .07, .017, c, { ts: 10, g: .5 }); } break;
    case 11: for (const y of [1.15, 1.95]) for (const p of n(.78)) { k.ball(p, y, .2, .28, .28, .06, cs[r() * 7 | 0], L); k.ball(p, y, .24, .23, .23, .05, '#fffdf4', { g: .9, low: 1 }); k.box(p, y, .29, .025, .15, .02, '#241e28'); k.box(p + .05, y - .01, .29, .12, .025, .02, '#241e28'); } break;
    case 6: for (const p of n(1.3)) { k.box(p, .1, .34, .95, .85, .5, '#e8ecee', o); k.box(p, .95, .34, 1, .16, .52, '#4a5660'); k.box(p + .2, 1.11, .4, .3, .05, .2, '#8fe0c0', { g: 1.6 }); } shelf([1.7]); for (const p of n(.4)) k.box(p, 1.75, .24, .28, .12 + r() * .3, .2, '#ffffff', { g: .7 }); break;
    case 8: for (let j = 0; j < 4; j++) for (const p of n(.42, j * .42)) { k.cyl(p, .2 + j * .52, .3, .17, .17, .36, '#eef0ec', { seg: 10, g: .5 }); k.cyl(p, .29 + j * .52, .3, .175, .175, .17, cs[r() * 7 | 0], { seg: 10, g: .6 }); } break;
    case 9: for (const y of [1.2, 1.65, 2.1]) for (const p of n(.3)) { k.torus(p, y + .12, .2, .055, .02, '#ffd34a', { ts: 8, g: .7 }); k.box(p, y - .12, .2, .035, .2, .02, '#ffd34a', { g: .7 }); } k.box(x, .1, .35, ow * .6, .75, .4, '#2f8a8a'); k.box(x, .85, .35, .4, .3, .3, '#c9281c'); break;
    case 12: for (let j = 0; j < 4; j++) for (const p of n(.8, (j % 2) * .5)) k.ball(p, .38 + j * .5, .32, .38, .22, .2, cs[r() * 7 | 0], L); break;
    case 13: shelf([.7, 1.4]); for (const y of [.75, 1.45]) for (const p of n(.52)) { const c = r() < .5 ? '#eef4f8' : r() < .5 ? '#2f6fa8' : '#3f8f7a'; k.ball(p, y + .2, .28, .15, .19, .13, c, L); k.cyl(p, y + .34, .28, .06, .09, .13, c, { seg: 9, g: .5 }); } for (const p of n(1)) { k.ball(p, .3, .45, .24, .3, .24, '#b5613a', { low: 1 }); } break;
    case 14: shelf([.75, 1.4]); for (const y of [.8, 1.45]) for (const p of n(.45)) { const c = cs[r() * 7 | 0]; if (r() < .5) k.ball(p, y + .17, .28, .17, .17, .15, c, L); else { k.box(p, y + .06, .28, .34, .15, .2, c, o); k.box(p - .02, y + .2, .28, .18, .1, .18, '#fff', o); } } for (const p of n(.9)) for (const s of [-1, 1]) { k.ball(p + s * .13, 2.36, .3, .15, .19, .12, cs[r() * 7 | 0], L); } break;
    case 15: for (const p of n(.72)) { const c = ['#c9742a', '#8a3a16', '#e0a24a'][r() * 3 | 0]; k.ball(p, .95, .28, .25, .27, .08, c, L); k.ball(p, 1.27, .28, .18, .2, .08, c, L); k.ball(p, 1.1, .35, .075, .075, .02, '#241e28', { low: 1 }); k.box(p, 1.35, .3, .06, .85, .05, '#4a2f1a', o); } break;
    default: shelf([.75, 1.37, 1.99]); for (let j = 0; j < 3; j++) for (const p of n(.34)) if (r() < .88) { const c = cs[r() * 7 | 0]; j === 1 ? k.cyl(p, 1.42, .26, .1, .1, .3, c, { seg: 8, g: .5 }) : k.box(p, .8 + j * .62, .24, .24, .2 + r() * .2, .16, c, o); }
  }
}
function awning(k, x, y, z, w, d, c1, c2 = '#fff6e0') { const n = Math.max(3, Math.round(w / .6)); for (let i = 0; i < n; i++) k.box(x - w / 2 + (i + .5) * w / n, y - .04, z + d / 2, w / n, .05, d + .08, i % 2 ? c1 : c2, { rx: .28 }); for (let i = 0; i < n; i++) k.box(x - w / 2 + (i + .5) * w / n, y - .36, z + d - .02, w / n, .2, .03, i % 2 ? c1 : c2); }
function plant(k, x, y, z, r = .3, c = '#3f9a4a') { k.cyl(x, y, z, r * .5, r * .65, r * .9, '#c0603a', { seg: 9 }); for (let i = 0; i < 4; i++) { const a = i * 1.7 + x; k.ball(x + Math.cos(a) * r * .4, y + r * 1.3 + (i % 2) * r * .4, z + Math.sin(a) * r * .4, r * .55, r * .6, r * .55, i % 2 ? c : shade(c, 1.25), { low: 1, g: -.25 }); } }
function win(k, r, x, y, z, w, h, tr, lit) { k.box(x, y, z + .02, w + .16, h + .16, .1, '#fff6e2'); const g = lit ? 1.15 : 0; k.box(x, y + .06, z + .06, w, h, .08, lit ? '#ffd789' : '#38546b', { g }); k.box(x, y + .06, z + .1, .05, h, .04, '#fff6e2'); k.box(x, y + h * .6, z + .1, w, .05, .04, '#fff6e2'); for (const s of [-1, 1]) { k.box(x + s * (w * .75 + .06), y + .04, z + .13, w * .5, h + .06, .05, tr, { ry: s * -.35 }); for (let i = 1; i < 5; i++) k.box(x + s * (w * .75 + .06), y + i * h / 5, z + .165, w * .4, .03, .03, shade(tr, .72), { ry: s * -.35 }); } }

function house(k, r, x, w, d, fl, far) {
  const c = pickR(r, ST.wall), tr = pickR(r, ST.trim), fh = 3.35, g0 = 3.7, H = g0 + (fl - 1) * fh, cd = shade(c, .82);
  k.box(x, 0, -d / 2, w - .04, H, d, c); let si = r() * SHOPS.length | 0; while (near3.includes(si)) si = (si + 5) % SHOPS.length; near3.push(si); if (near3.length > 6) near3.shift(); const s = SHOPS[si];
  // tầng trệt: cửa hàng mở hoặc cửa cuốn
  const open = r() < .72, ow = w - .7;
  k.box(x, .02, .03, ow + .3, 2.75, .1, '#fff3d8');
  if (open) {
    k.box(x, .04, .06, ow, 2.6, .1, '#4a2f33'); k.box(x, .25, .1, ow - .1, 2.3, .06, '#8a5a3e', { g: .75 }); shopFill(k, r, si, x, ow);
  } else { k.box(x, .04, .06, ow, 2.6, .08, '#9fb0b5'); for (let i = 0; i < 9; i++) k.box(x, .2 + i * .28, .11, ow, .06, .04, '#7d9096'); }
  if (r() < .62) awning(k, x, 2.95, .1, w - .3, 1.25, [s[1], tr, '#e8483a', '#1f8f63'][r() * 4 | 0]); else k.box(x, 2.82, .45, w - .1, .1, .9, '#f1e6cc');
  shopSign(k, si, x, 3.0, .32, Math.min(w - .3, 5.2));
  k.box(x, g0 + .02, .08, w, .16, .3, '#fff3da');
  for (let f = 1; f < fl; f++) {
    const y = g0 + (f - 1) * fh, bal = r() < .62, n = w > 5.4 ? 2 : 1;
    for (let i = 0; i < n; i++) win(k, r, x + (n > 1 ? (i - .5) * w * .5 : 0), y + (bal ? .2 : .95), .02, n > 1 ? .95 : 1.25, bal ? 2.35 : 1.5, tr, r() < .55);
    if (bal) {
      k.box(x, y + .02, .55, w - .3, .16, 1.15, '#fff0d2'); const st = r() * 3 | 0, bw = w - .4;
      if (st === 0) { for (let i = 0, n = bw / .3 | 0; i <= n; i++) k.cyl(x - bw / 2 + i * bw / n, y + .18, 1.06, .06, .04, .72, '#fff6e2', { seg: 6 }); k.box(x, y + .9, 1.06, bw + .1, .1, .16, '#fff6e2'); }
      else { const cc = st === 1 ? '#2b3440' : tr; k.box(x, y + .92, 1.06, bw + .06, .06, .06, cc); k.box(x, y + .3, 1.06, bw, .04, .04, cc); if (!far) for (let i = 0, n = bw / .22 | 0; i <= n; i++) k.box(x - bw / 2 + i * bw / n, y + .18, 1.06, .028, .76, .028, cc); for (const q of [-1, 1]) k.box(x + q * bw / 2, y + .9, .55, .05, .06, 1.05, cc); }
      if (r() < .75) for (let i = 0; i < 3; i++) if (r() < .7) plant(k, x + (i - 1) * bw * .33, y + .18, .85, .24 + r() * .12, r() < .25 ? '#d8488a' : '#3f9a4a');
      if (r() < .3 && !far) { k.limb([x - bw / 2, y + 2.1, .95], [x + bw / 2, y + 2.1, .95], .015, .015, '#eee', { cap: 0, seg: 4 }); for (let i = 0; i < 5; i++) k.box(x - bw * .4 + i * bw * .2, y + 1.35, .95, .42, .72, .03, ['#fff', '#e8483a', '#2e9ccc', '#f2b21b', '#3f9a4a'][(i + f) % 5], { g: -.25 }); }
    }
    if (r() < .45) { const ax = x + (r() < .5 ? -1 : 1) * (w / 2 - .55); k.box(ax, y + 2.5, .3, .82, .55, .36, '#eef0ec'); k.cyl(ax - .1, y + 2.77, .49, .2, .2, .02, '#6c7880', { rx: Math.PI / 2, seg: 10 }); }
    k.box(x, y + fh - .1, .06, w, .14, .2, '#fff3da');
  }
  // mái: tum, bồn nước, mái tôn, giàn cây
  k.box(x, H, -d / 2, w, .5, d, cd); k.box(x, H + .46, .03, w + .06, .12, .22, '#fff3da');
  if (ST.hn || ST.cl) nhaBac(k, r, x, w, H, fl, tr, far); if (ST.moi) return nhaMoi(k, r, x, w, d, H, fl, tr, far); const q = r(); if (r() < ST.ngoi) { k.prism(x, H + .3, -d / 2, w + .3, 1.5 + w * .12, d + .5, w + .3, .3, pickR(r, ['#b5432f', '#9c3b2a', '#a8503a', '#8f4a38'])); return; } if (q < .35) { k.box(x, H, -d * .55, w * .8, 2.4, d * .5, shade(c, .95)); k.prism(x, H + 2.4, -d * .55, w * .95, .5, d * .6, w * .95, .1, '#b5432f'); }
  else if (q < .65) { k.cyl(x + w * .15, H + 1.35, -1.8, .55, .55, 1.3, '#c9d6de', { rz: Math.PI / 2, seg: 14 }); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(x + a * .45, H + .4, -1.8 + b * .35, .08, 1.2, .08, '#5a6670'); }
  else if (q < .85) { k.prism(x, H + .5, -d / 2, w, 1.5, d, .15, d, ['#c1512f', '#4d8a7a', '#8f3a2a'][r() * 3 | 0]); }
  if (r() < .3) for (let i = 0; i < 4; i++) plant(k, x - w * .35 + i * w * .23, H + .5, -.35, .3, i % 2 ? '#e0457b' : '#3f9a4a');
  if (r() < .3) { k.limb([x + w * .3, H + .5, -.8], [x + w * .3, H + 3.2, -.8], .03, .02, '#4a4654', { cap: 0, seg: 5 }); for (let i = 0; i < 4; i++) k.box(x + w * .3, H + 2.2 + i * .28, -.8, 1.1 - i * .2, .03, .03, '#4a4654'); }
  // biển đứng nhô ra đường
  if (fl > 2 && r() < .5) { const bx = x + w / 2 - .25, i2 = r() * SHOPS.length | 0, b = SHOPS[i2]; k.box(bx, g0 + .5, .85, .16, 2.4, .95, b[1]); k.box(bx, g0 + .62, .85, .18, 2.16, .78, b[2], { g: .8 }); for (let j = 0; j < 4; j++) k.box(bx, g0 + .8 + j * .5, .85, .2, .24, .46 - (j % 2) * .14, b[1], { g: .8 }); }
}

function tree(k, r, x, z, type, s = 1) {
  if (type === 'lieu') return lieu(k, r, x, z, s); if (type === 'thong') return thong(k, r, x, z, s); if (type === 'cau') return palm(k, r, x, z, 5.6 + r() * 1.6); if (type === 'dau') s *= 1.25;
  const leaf = { dau: ['#3a8a48', '#4f9f50', '#74b45a'], sau: ['#2a6e3e', '#38824a', '#4d9650'], phuong: ['#4d9a3c', '#e8412a', '#ff6a3a'], bang: ['#3f8f45', '#5aa94a', '#77bb52'], me: ['#2f7f4a', '#4a9c50', '#6bb552'], hoa: ['#4d9a4c', '#c66bd0', '#e59be6'], dao: ['#ff9cc0', '#ffb9d2', '#ee79a6'], giay: ['#e0457b', '#ff6f9c', '#4d9a4c'] }[type], h = (3.6 + r() * 1.1) * s;
  k.limb([x, 0, z], [x + .1, h * .55, z], .2 * s, .15 * s, '#7a5238', { seg: 8 }); k.limb([x + .1, h * .55, z], [x - .1, h, z + .1], .15 * s, .1 * s, '#7a5238', { seg: 8 });
  for (let i = 0; i < 4; i++) { const a = i * 1.57 + r(); k.limb([x, h * .72, z], [x + Math.cos(a) * 1.3 * s, h + .4, z + Math.sin(a) * 1.3 * s], .08 * s, .05 * s, '#7a5238', { seg: 6, cap: 0 }); }
  for (let i = 0; i < 15; i++) { const a = i * 2.4, q = Math.sqrt((i + .5) / 15) * 2.1 * s, c = leaf[i % 3], b = (.72 + r() * .45) * s; k.ball(x + Math.cos(a) * q, h + .75 * s + (1 - q / (2.4 * s)) * 1.25 * s + r() * .3, z + Math.sin(a) * q, b, b * .72, b, c, { low: 1, g: -.25, top: .72 }); }
}
function palm(k, r, x, z, h = 6) { let p = [x, 0, z]; for (let i = 1; i < 6; i++) { const q = [x + i * i * .025, h * i / 5, z]; k.limb(p, q, .19 - i * .012, .18 - i * .012, i % 2 ? '#9a7a55' : '#8a6a48', { seg: 7 }); p = q; } for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; let c = p; for (let j = 1; j < 5; j++) { const n = [p[0] + Math.cos(a) * j * .62, p[1] + .5 * j - .19 * j * j, p[2] + Math.sin(a) * j * .62]; k.geo(GEO.box, new T3.Matrix4().compose(new T3.Vector3((c[0] + n[0]) / 2, (c[1] + n[1]) / 2, (c[2] + n[2]) / 2), new T3.Quaternion().setFromUnitVectors(new T3.Vector3(0, 0, 1), new T3.Vector3(n[0] - c[0], n[1] - c[1], n[2] - c[2]).normalize()), new T3.Vector3(.62 - j * .11, .05, .78)), j % 2 ? '#3f9a4a' : '#57b04f', { g: -.25 }); c = n; } } for (let i = 0; i < 4; i++) k.ball(p[0] + Math.cos(i * 1.6) * .25, p[1] - .15, p[2] + Math.sin(i * 1.6) * .25, .17, .2, .17, '#7fae3f', { low: 1 }); }
function stall(k, r, x, z, ry) { // xe đẩy hàng rong
  k.at(x, 0, z, ry, () => {
    const c = pickR(r, ['#e8483a', '#2f9c8f', '#f2b21b']); k.box(0, .45, 0, 1.7, .7, .75, c); k.box(0, .5, .39, 1.5, .5, .02, '#fff3d8'); k.box(0, 1.15, 0, 1.75, .06, .82, '#dfe6e8'); k.box(0, 1.21, -.05, 1.5, .5, .5, '#cdeaf0');
    for (let i = 0; i < 6; i++) k.ball(-.6 + i * .24, 1.33, .02, .09, .08, .18, i % 2 ? '#e9a545' : '#d98a35', { low: 1, g: .4 }); for (const a of [-1, 1]) { k.limb([a * .8, 1.2, -.3], [a * .8, 2.3, -.3], .025, .025, '#e8e4da', { seg: 5, cap: 0 }); k.torus(a * .86, .3, 0, .25, .045, '#241e28', { ry: Math.PI / 2, ts: 14 }); }
    awning(k, 0, 2.35, -.5, 1.9, 1.3, c); k.ball(.5, 1.95, .1, .07, .09, .07, '#fff0b8', { g: 4 }); k.box(-1.35, 0, .3, .34, .3, .34, '#2f7fc0'); k.box(1.4, 0, .5, .34, .3, .34, '#e8483a');
  });
}
const pickR = (r, a) => a[r() * a.length | 0];
function tableSet(k, r, x, z) { const c = pickR(r, ['#e23b2e', '#2468b5', '#2f9c5f']); k.box(x, .42, z, .62, .05, .62, c); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(x + a * .25, 0, z + b * .25, .05, .42, .05, shade(c, .8)); for (let i = 0; i < 3; i++) { const a = i * 2.1 + .5, q = .62; k.prism(x + Math.cos(a) * q, 0, z + Math.sin(a) * q, .32, .28, .32, .27, .27, pickR(r, ['#e23b2e', '#2468b5'])); } k.cyl(x - .1, .47, z, .035, .045, .13, '#7a4526', { seg: 8 }); k.cyl(x + .12, .47, z + .08, .035, .045, .13, '#ffe9b8', { seg: 8 }); }

// ---------- 17 địa điểm: toạ độ riêng, mặt tiền ở z=0 hướng ra đường ----------
const BUILD = {
  bakery(k, r, w) {
    k.box(0, 0, -6, w, 7.6, 12, '#ffd9a0'); k.box(0, 7.4, -6, w + .5, .4, 12.5, '#a65a2a'); k.box(0, .1, .03, w - 1, 3.1, .1, '#6b3a22'); k.box(0, .3, .1, w - 1.4, 2.8, .06, '#ffce7a', { g: 1.3 });
    for (let j = 0; j < 3; j++) { k.box(0, .7 + j * .75, .3, w - 1.8, .06, .4, '#c98a4a'); for (let i = 0; i < 16; i++) k.ball(-w / 2 + 1.5 + i * (w - 3) / 15, .86 + j * .75, .34, .24, .13, .15, (i + j) % 3 ? '#e09a3f' : '#c9742a', { low: 1, g: .5 }); }
    awning(k, 0, 3.8, .1, w - .6, 1.9, '#e8732a'); Z.sign(k, 0, 4.15, .3, w - 3, 1.7, 'TIỆM BÁNH MÌ', '#8a3a16', '#ffe9b0');
    for (const x of [-4.5, 0, 4.5]) win(k, r, x, 6.0, .02, 1.3, 1.1, '#a65a2a', 1);
    // ổ bánh mì khổng lồ trên mái
    k.at(0, 9.0, -1.2, 0, () => { k.ball(0, 0, 0, 4.1, .95, 1.15, '#e0983c'); for (let i = -2; i < 3; i++) k.ball(i * 1.35, .62, .35, .5, .3, .62, '#ffe2a0', { rz: .5, ry: .4 }); k.box(-2.4, -1.4, 0, .25, 1, .25, '#6b3a22'); k.box(2.4, -1.4, 0, .25, 1, .25, '#6b3a22'); });
  },
  bank(k, r, w) {
    k.box(0, 0, -7, w, 10, 12, '#efe6d2'); k.box(0, 0, -.2, w + .6, .55, 2.6, '#cfc4ac'); k.box(0, 0, .5, w - 2, .3, 2.6, '#d9cfb9');
    for (let i = 0; i < 6; i++) { const x = -w / 2 + 1.2 + i * (w - 2.4) / 5; k.cyl(x, .55, .2, .52, .44, 7.2, '#fffaf0', { seg: 14 }); k.box(x, .55, .2, 1.25, .3, 1.25, '#fffaf0'); k.box(x, 7.6, .2, 1.25, .35, 1.25, '#fffaf0'); }
    k.box(0, 7.95, -.2, w + .5, 1.25, 2.6, '#f7efdd'); k.prism(0, 9.2, -.2, w + .8, 2.4, 2.6, .3, 2.4, '#e7dcc4'); k.cyl(0, 9.75, 1.0, .85, .85, .16, '#f2b91f', { rx: Math.PI / 2, seg: 20, g: .5 }); k.box(0, 9.55, 1.2, .5, .56, .06, '#a36a0c', { rz: .785 });
    Z.sign(k, 0, 8.0, 1.14, w - 3, 1.15, 'NGÂN HÀNG PHÁT LỘC', '#0c5a46', '#ffe07a'); k.box(0, .6, -.96, 3.2, 4.6, .1, '#4a3020'); k.box(0, .7, -.9, 2.7, 4.2, .08, '#ffdf9a', { g: 1 }); for (const x of [-5.5, 5.5]) win(k, r, x, 2, -1, 1.7, 3, '#0c5a46', 1);
  },
  gas(k, r, w) {
    k.box(0, 0, -11, w, 4.2, 4, '#fdf3dc'); k.box(0, .3, -8.96, 8, 2.6, .1, '#ffd789', { g: 1 }); k.box(0, 4.2, -11, w, .5, 4.4, '#e23b2e');
    k.box(0, 5.2, -3.2, w, 1.0, 9.5, '#e23b2e'); k.box(0, 5.35, -3.2, w + .1, .3, 9.6, '#fff6e2', { g: .9 }); for (const x of [-6, 6]) k.box(x, 0, -3.2, .7, 5.2, .7, '#fff6e2'); k.box(0, 5.14, -3.2, w - 2, .06, 7, '#fffbe6', { g: 1.8 });
    for (const x of [-5.6, 0, 5.6]) for (const z of [-1.9]) { k.box(x, 0, z, 2.2, .22, 1.2, '#d8cdb8'); k.box(x, .22, z, 1.0, 1.9, .65, '#f2b21b'); k.box(x, 1.35, z + .34, .75, .5, .03, '#22303a', { g: .4 }); k.box(x, 2.12, z, 1.1, .22, .72, '#e23b2e'); k.limb([x + .55, 1.5, z], [x + .8, .7, z + .15], .04, .04, '#2a2630'); k.limb([x + .8, .7, z + .15], [x + .56, 1.15, z + .2], .04, .06, '#2a2630'); }
    Z.sign(k, 0, 5.28, 1.6, 11, .9, 'CÂY XĂNG SỐ 9', '#e23b2e', '#fff3b0'); k.box(w / 2 - 1, 0, 1.3, .5, 4.4, .5, '#fff6e2'); k.box(w / 2 - 1, 4.4, 1.3, 2.2, 2.6, .5, '#1d4e89'); k.ball(w / 2 - 1, 5.45, 1.6, .55, .62, .12, '#ffb21f', { g: 1.5 }); k.prism(w / 2 - 1, 5.8, 1.6, .75, .85, .24, .02, .1, '#ffb21f', { g: 1.5 });
  },
  pharmacy(k, r, w) {
    k.box(0, 0, -6, w, 7.8, 12, '#eafaf0'); k.box(0, 7.7, -6, w + .4, .5, 12.4, '#1f9d57'); k.box(0, .1, .05, w - 1, 3.2, .1, '#fdfffb', { g: 1 }); for (let j = 0; j < 4; j++) { k.box(0, .7 + j * .6, .15, w - 2.5, .05, .25, '#bfe6cd'); for (let i = 0; i < 22; i++) k.box(-w / 2 + 1.8 + i * (w - 3.6) / 21, .75 + j * .6, .18, .24, .3, .15, ['#e8483a', '#fff', '#2e9ccc', '#1f9d57'][(i * 3 + j) % 4], { g: .7 }); }
    Z.sign(k, 0, 3.75, .3, w - 2, 1.6, 'NHÀ THUỐC AN KHANG', '#128046', '#ffffff'); for (const x of [-4, 4]) win(k, r, x, 5.9, .02, 1.4, 1.2, '#1f9d57', 1);
    const cross = (x, y, z, s, ry) => { k.box(x, y - s * .5, z, s * .32, s, .3, '#1fd070', { g: 2.2, ry }); k.box(x, y - s * .16, z, s, s * .32, .3, '#1fd070', { g: 2.2, ry }); }; cross(0, 9.9, -.4, 3, 0); k.box(-w / 2 + .3, 4.8, 1.2, .15, .15, 2.2, '#4a5660'); cross(-w / 2 + .3, 5.6, 2.1, 1.5, Math.PI / 2);
  },
  cafe(k, r, w) {
    k.box(0, 0, -7, w, 6.2, 10, '#5b3a2a'); k.box(0, 6.1, -6.5, w + .6, .4, 11.6, '#2f2320'); k.box(0, .1, -1.95, w - 1, 3.4, .1, '#ffca7a', { g: 1.25 }); k.box(0, .1, -1.8, w - 3, 1.1, .7, '#7a4a30'); for (let i = 0; i < 9; i++) k.cyl(-4 + i, 1.2, -1.8, .12, .16, .32, i % 2 ? '#fff3d8' : '#c98a4a', { seg: 9, g: .6 }); for (const x of [-w / 2 + .3, w / 2 - .3]) k.box(x, 0, -1, .5, 6.1, .5, '#8a5a3a'); k.box(0, 3.9, -.9, w + .2, 2.2, .7, '#8a5a3a');
    Z.sign(k, 0, 4.2, -.5, w - 2, 1.65, 'CÀ PHÊ GIỌT ĐẮNG', '#3a1f14', '#ffe3a6'); for (let i = 0; i < 6; i++) { k.limb([-5 + i * 2, 3.9, -.6], [-5 + i * 2, 3.4, -.4], .01, .01, '#222', { cap: 0, seg: 4 }); k.ball(-5 + i * 2, 3.3, -.4, .13, .16, .13, '#fff0b0', { g: 3.5 }); } for (const x of [-5, -2.4, 2.4, 5]) tableSet(k, r, x, .6);
    k.at(0, 6.5, -2.4, 0, () => { k.cyl(0, .1, 0, 1.25, 1.75, 2.9, '#fff6e6', { seg: 20 }); k.cyl(0, 1.0, 0, 1.52, 1.62, 1.0, '#c9281c', { seg: 20 }); k.cyl(0, 2.85, 0, 1.6, 1.6, .16, '#4a2414', { seg: 20 }); k.torus(1.9, 1.7, 0, .75, .19, '#fff6e6'); k.cyl(0, 0, 0, 2.4, 2.5, .2, '#fff6e6', { seg: 22 }); });
  },
  cinema(k, r, w) {
    k.box(0, 0, -8, w, 12.5, 15, '#7a1f3a'); for (const x of [-1, 1]) for (let i = 0; i < 3; i++) k.box(x * (w / 2 - .5 - i * 1.1), 0, .15, .6, 12.5 - i * 1.6, .5, i % 2 ? '#ffce54' : '#e8483a', { g: i % 2 ? 1.2 : 0 }); k.box(0, .1, .1, 9, 3.5, .1, '#ffcf80', { g: 1.2 }); for (const x of [-2.6, 0, 2.6]) k.box(x, .1, .2, 1.9, 2.9, .06, '#4a2430'); k.prism(0, 3.8, 1.3, 13, 1.6, 2.8, 13.6, 2.8, '#ffce54'); for (let i = 0; i < 18; i++) k.ball(-6.4 + i * .753, 3.95, 2.78, .12, .12, .1, '#fff4c0', { low: 1, g: 3 });
    Z.sign(k, 0, 4.15, 2.82, 12, 1.15, 'RẠP PHIM ÁNH TRĂNG', '#23153f', '#ffe07a'); for (const [x, c, a] of [[-3.6, '#1f3b73', '#ffd34a'], [0, '#d8483a', '#fff0d0'], [3.6, '#1f7a6a', '#ffb0c4']]) { k.box(x, 6.2, .3, 3.0, 4.3, .2, '#fff3d0', { g: .3 }); k.box(x, 6.35, .42, 2.7, 4, .04, c, { g: .5 }); k.ball(x, 8.7, .46, .7, .85, .06, a, { g: .5 }); k.prism(x, 6.5, .46, 2.2, 1.5, .08, .8, .08, a, { g: .5 }); }
    // cuộn phim lớn
    k.at(0, 14.4, -.4, 0, () => { k.cyl(0, -.25, 0, 1.9, 1.9, .5, '#f4e8d0', { rx: Math.PI / 2, seg: 26 }); for (let i = 0; i < 5; i++) k.cyl(Math.cos(i * TAU / 5) * 1.1, Math.sin(i * TAU / 5) * 1.1 - .03, .26, .42, .42, .06, '#3a2430', { rx: Math.PI / 2, seg: 14 }); k.cyl(0, -.03, .26, .25, .25, .06, '#3a2430', { rx: Math.PI / 2 }); });
  },
  hotel(k, r, w) {
    const H = 27; k.box(0, 0, -7, w, H, 13, '#f3d9b4'); k.box(0, H, -7, w + .8, .8, 13.6, '#c2543a'); for (let f = 1; f < 8; f++) for (let i = 0; i < 5; i++) { const x = -w / 2 + 1.8 + i * (w - 3.6) / 4, y = 1.6 + f * 3.1; k.box(x, y, .05, 1.9, 2, .1, '#fff6e2'); k.box(x, y + .12, .1, 1.6, 1.75, .06, r() < .6 ? '#ffd789' : '#36566b', { g: r() < .6 ? 1.1 : 0 }); k.box(x, y - .1, .45, 2.1, .12, .8, '#c2543a'); k.box(x, y + .7, .82, 2.1, .07, .07, '#fff6e2'); for (let j = 0; j < 7; j++) k.box(x - .95 + j * .316, y, .82, .05, .7, .05, '#fff6e2'); }
    k.box(0, .1, .06, w - 2, 3.6, .1, '#ffd590', { g: 1.2 }); k.box(0, .1, .14, 3.4, 3, .06, '#7a3f2a'); k.prism(0, 3.7, 1.5, 9, .5, 3.4, 9.4, 3.6, '#c2543a'); for (const x of [-4, 4]) k.cyl(x, 0, 2.8, .16, .16, 3.7, '#f2c14a'); k.box(0, .02, 1.6, 2.4, .05, 3.2, '#b3202c');
    Z.sign(k, 0, 4.3, 3.2, 10, 1.3, 'KHÁCH SẠN SÔNG HƯƠNG', '#7d1f2c', '#ffe6a0'); Z.sign(k, 0, H + 1.1, -.2, w - 3, 2.8, 'KHÁCH SẠN', '#2a1838', '#ffcf5a', 2.2); for (const x of [-5.6, 5.6]) palm(k, r, x, 1.9, 3.6);
    for (let i = 0; i < 5; i++) k.ball(-2.4 + i * 1.2, 3.55, 3.3, .1, .1, .1, '#fff0b0', { low: 1, g: 3 }); // xe đẩy vali
    k.box(3, .35, 2.6, 1, .1, .6, '#d9a62e'); k.box(2.8, .45, 2.6, .5, .7, .4, '#2f7fa8'); k.box(3.25, .45, 2.6, .3, .5, .4, '#c9483a');
  },
  post(k, r, w) {
    k.box(0, 0, -7, w, 8.4, 13, '#ffcb3d'); k.box(0, 8.3, -7, w + .7, .6, 13.6, '#fff6e2'); k.prism(0, 8.9, -7, w, 2.6, 13, w * .6, 2, '#b5432f'); for (let i = 0; i < 5; i++) { const x = -6.6 + i * 3.3; k.box(x, .1, .06, 2.3, 4.1, .16, '#fff6e2'); k.box(x, .1, .14, 1.8, 3.8, .1, i === 2 ? '#5a3a24' : '#f2b25c', { g: i === 2 ? 0 : .4 }); if (i !== 2) { k.box(x, .1, .2, .07, 3.8, .05, '#8a4a26'); for (const h of [1.3, 2.6]) k.box(x, h, .2, 1.8, .07, .05, '#8a4a26'); } k.geo(new T3.TorusGeometry(1.05, .16, 6, 14, Math.PI), k.mat(x, 4.1, .16, 1, .75, 1), '#fff6e2'); win(k, r, x, 5.9, .02, 1.1, 1.5, '#2f7f6d', 1); }
    Z.sign(k, 0, 7.35, .35, 11, 1.4, 'BƯU ĐIỆN', '#b3202c', '#ffe9a0'); k.cyl(0, 10.1, .4, 1.25, 1.25, .3, '#fff6e2', { rx: Math.PI / 2, seg: 22 }); k.cyl(0, 10.23, .55, 1.05, 1.05, .06, '#fffbe9', { rx: Math.PI / 2, seg: 22, g: 1 }); k.box(0, 10.2, .62, .1, .75, .04, '#2a2028'); k.box(.25, 10.2, .62, .55, .1, .04, '#2a2028');
    // hòm thư và phong bì lớn
    for (const x of [-7.6, 7.6]) { k.cyl(x, 0, 1.9, .42, .42, 1.3, '#e23b2e', { seg: 14 }); k.ball(x, 1.3, 1.9, .43, .3, .43, '#e23b2e'); k.box(x, 1.0, 2.31, .45, .08, .05, '#2a1018'); } k.at(0, 13.6, -2, 0, () => { k.box(0, -1.4, 0, 4.6, 3, .4, '#fffdf4'); k.prism(0, -.1, .22, 4.4, 1.55, .1, .1, .1, '#e6dcc4', { rz: Math.PI }); k.cyl(0, -.42, .3, .34, .34, .1, '#d8231c', { rx: Math.PI / 2 }); });
  },
  super(k, r, w) {
    k.box(0, 0, -8, w, 8.2, 15, '#f7f4ea'); k.box(0, 3.9, .1, w + .1, 4.4, .5, '#1d8a4c'); k.box(0, .1, .06, w - 1, 3.6, .1, '#e9fbff', { g: 1.3 }); for (let i = 0; i < 9; i++) k.box(-w / 2 + 1.2 + i * (w - 2.4) / 8, .1, .13, .1, 3.6, .08, '#7f97a0'); for (let i = 0; i < 26; i++) k.box(-w / 2 + 1 + i * (w - 2) / 25, .3 + (i % 3) * .7, .12, .45, .5, .05, ['#e8483a', '#f2b21b', '#3f9a4a', '#2e9ccc'][i % 4], { g: .6 });
    Z.sign(k, 0, 4.4, .4, w - 3, 2.7, 'SIÊU THỊ TƯƠI', '#1d8a4c', '#fff27a'); k.at(0, 9.5, -.5, 0, () => { const c = '#e8483a'; k.prism(0, 0, 0, 2.6, 1.6, 1.6, 3.4, 2, c); k.limb([1.7, 1.7, 0], [2.6, 2.2, 0], .12, .12, c); k.limb([-1.2, 0, 0], [-1, -.6, 0], .1, .1, '#6c7880'); k.limb([1.2, 0, 0], [1, -.6, 0], .1, .1, '#6c7880'); for (const x of [-1, 1]) k.cyl(x, -1.0, 0, .3, .3, .25, '#2a2630', { rx: Math.PI / 2 }); k.ball(-.8, 1.9, 0, .6, .6, .6, '#ff9f2a'); k.ball(.3, 2.0, .2, .65, .6, .6, '#e23b5a'); k.ball(.1, 2.5, -.3, .5, .7, .5, '#5cb84a'); k.ball(1.1, 1.8, 0, .5, .5, .5, '#ffe14d'); });
    for (let i = 0; i < 5; i++) { const x = -7 + i * .7; k.box(x, .45, 1.9, .5, .4, .8, '#c6ced2'); k.box(x, .1, 1.9, .06, .4, .6, '#8b959b'); }
  },
  resto(k, r, w) {
    k.box(0, 0, -7, w, 7.4, 11, '#c9382a'); k.prism(0, 7.3, -6.6, w + 2.4, 2.3, 13, w - 3, 3, '#3f7a63'); for (const x of [-1, 1]) k.limb([x * (w / 2 + 1.1), 7.35, .1], [x * (w / 2 + 1.8), 8.2, .6], .2, .05, '#f2c14a'); k.box(0, .1, -1.42, w - 1, 3.6, .1, '#ffc56a', { g: 1.25 }); for (let i = 0; i < 4; i++) k.cyl(-w / 2 + 1 + i * (w - 2) / 3, 0, -.4, .28, .28, 7.3, '#7d1f18', { seg: 12 });
    Z.sign(k, 0, 4.5, -.1, w - 2.4, 1.9, 'NHÀ HÀNG BA MIỀN', '#ffcf4d', '#a3201a'); for (let i = 0; i < 6; i++) { const x = -w / 2 + 1.6 + i * (w - 3.2) / 5; k.ball(x, 3.75, .15, .32, .36, .32, i % 2 ? '#e23b2e' : '#ffb02e', { g: 2 }); k.box(x, 3.3, .15, .06, .16, .06, '#f2c14a'); } for (const x of [-4.8, -1.8, 1.4, 4.6]) tableSet(k, r, x, 1.1);
    k.at(0, 10.7, -3.5, 0, () => { k.geo(new T3.SphereGeometry(1, 24, 10, 0, TAU, Math.PI / 2, Math.PI / 2), k.mat(0, 0, 0, 2.5, 1.7, 2.5), '#fdf6e6'); k.torus(0, 0, 0, 2.45, .13, '#2f6fb0', { rx: Math.PI / 2, ts: 30 }); k.cyl(0, -.1, 0, 2.3, 2.4, .12, '#e2b25a', { seg: 24 }); for (let i = 0; i < 7; i++) k.torus(Math.cos(i) * .9, .1, Math.sin(i * 1.9) * .9, .6, .08, '#fff3cc', { rx: Math.PI / 2 }); for (let i = 0; i < 6; i++) k.ball(Math.cos(i * 2.2) * 1.3, .16, Math.sin(i * 2.2) * 1.3, .3, .1, .2, i % 2 ? '#4fa24a' : '#c9563a'); for (const a of [.0, .16]) k.limb([.6 + a, .2, .4], [3.2 + a, 2.7, -.6 + a * 3], .07, .09, '#8a3a1a'); });
  },
  flower(k, r, w) {
    k.box(0, 0, -5.5, w, 6.8, 11, '#ffc9d8'); k.box(0, 6.7, -5.5, w + .4, .45, 11.4, '#fff4f0'); k.box(0, .1, .05, w - 1, 3, .1, '#fff0d8', { g: 1.1 }); awning(k, 0, 3.55, .1, w - .5, 1.6, '#e0457b'); Z.sign(k, 0, 3.95, .3, w - 2.4, 1.5, 'TIỆM HOA MÂY', '#c02f6a', '#fff2f6'); for (const x of [-3.6, 0, 3.6]) win(k, r, x, 5.6, .02, 1.1, .9, '#e0457b', 1);
    const fc = ['#ff4f6d', '#ffd23b', '#ff8ac0', '#ffffff', '#b56be0', '#ff7a2e']; for (let j = 0; j < 3; j++) for (let i = 0; i < 13; i++) { const x = -w / 2 + 1 + i * (w - 2) / 12, z = 2.0 - j * .62, y = j * .42; k.box(x, 0, z, .66, y + .02, .6, '#c98a4a'); k.cyl(x, y, z, .18, .25, .42, ['#8fc1dc', '#d9d2c0', '#5a8a6a'][i % 3], { seg: 9 }); const c = fc[(i * 5 + j * 2) % 6]; for (let q = 0; q < 6; q++) k.ball(x + Math.cos(q * 1.1) * .17, y + .58 + (q % 3) * .09, z + Math.sin(q * 1.1) * .17, .115, .1, .115, q % 5 ? c : '#4d9a3c', { low: 1, g: -.25 }); }
    k.at(0, 8.7, -1, 0, () => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; k.ball(Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0, .78, .5, .28, i % 2 ? '#ff5f94' : '#ff86b0', { rz: a }); } k.ball(0, 0, .2, .68, .68, .32, '#ffd23b'); k.limb([0, -1.2, 0], [0, -2, 0], .13, .13, '#3f8f45'); });
  },
  book(k, r, w) {
    k.box(0, 0, -6, w, 8, 12, '#3f6fa3'); k.box(0, 7.9, -6, w + .4, .45, 12.4, '#fff2d0'); k.box(0, .1, .05, w - 1, 3.3, .1, '#ffe2a6', { g: 1.15 }); for (let j = 0; j < 4; j++) { k.box(0, .35 + j * .75, .2, w - 1.5, .06, .3, '#8a5a34'); for (let i = 0; i < 44; i++) k.box(-w / 2 + 1 + i * (w - 2) / 43, .41 + j * .75, .22, .17, .38 + ((i * 7 + j) % 5) * .05, .2, ['#c9382a', '#2f7f6d', '#f2b21b', '#4a3f8f', '#e8e0cc', '#d8607a'][(i * 5 + j * 3) % 6], { g: .6 }); }
    Z.sign(k, 0, 3.8, .3, w - 2, 1.7, 'NHÀ SÁCH TRANG', '#16365f', '#ffe9a8'); for (const x of [-4, 0, 4]) win(k, r, x, 6.2, .02, 1.3, 1.2, '#fff2d0', 1); k.box(-4.5, 0, 1.6, 2.6, .8, .9, '#8a5a34'); for (let i = 0; i < 10; i++) k.box(-5.6 + i * .24, .8, 1.6, .2, .1 + (i % 3) * .07, .6, ['#c9382a', '#2f7f6d', '#f2b21b'][i % 3]);
    k.at(0, 9.1, -1.4, 0, () => { for (const x of [-1, 1]) { k.box(x * 1.55, -.05, 0, 3.1, .22, 2.5, '#c9382a', { rz: x * .24, rx: .75 }); k.box(x * 1.5, .15, .03, 2.9, .34, 2.25, '#fffaf0', { rz: x * .24, rx: .75 }); for (let i = 0; i < 4; i++) k.box(x * 1.5, .62 - i * .3, .55 + i * .28, 2, .05, .1, '#8b95a3', { rz: x * .24, rx: .75 }); } });
  },
  temple(k, r) {
    const wall = (x, z, w, d) => { k.box(x, 0, z, w, 1.5, d, '#f3c64a'); k.box(x, 1.5, z, w + .2, .22, d + .35, '#a8432c'); };
    k.box(0, .02, 0, 46, .1, 46, '#dcc9a0'); for (const s of [-1, 1]) { wall(s * 14.5, 23, 17, .5); wall(s * 14.5, -23, 17, .5); wall(s * 23, 0, .5, 46); }
    const roof = (y, w, d, h) => { k.prism(0, y, 0, w, h, d, w * .55, d * .3, '#b5442c'); k.box(0, y - .18, 0, w + .1, .2, d + .1, '#7d2a1c'); for (const a of [-1, 1]) for (const b of [-1, 1]) { k.limb([a * w * .49, y + .05, b * d * .49], [a * (w * .5 + .9), y + 1.15, b * (d * .5 + .9)], .26, .07, '#e0a63a'); k.limb([a * w * .49, y + .1, b * d * .49], [a * w * .28, y + h, b * d * .15], .16, .14, '#8f3422', { cap: 0, seg: 6 }); } };
    k.box(0, .1, 0, 24, 1, 18, '#cdbd9a'); for (const s of [0, Math.PI]) k.at(0, 0, 0, s, () => { for (let i = 0; i < 3; i++) k.box(0, .1, 9.4 + i * .5, 7, .85 - i * .28, .6, '#dfd2b4'); for (let i = 0; i < 6; i++) k.cyl(-9.5 + i * 3.8, 1.1, 7.4, .36, .36, 4.2, '#a8281e', { seg: 12 }); k.box(0, 1.1, 5.6, 5, 3.6, .1, '#5a2a18'); k.box(0, 1.2, 5.68, 4.2, 3.3, .06, '#ffbd5a', { g: 1.3 }); });
    k.box(0, 1.1, 0, 18, 4.3, 11, '#f2c34a'); roof(5.4, 25, 18.5, 2.8); k.box(0, 8.0, 0, 11, 1.7, 5.5, '#f2c34a'); roof(9.8, 14.5, 9, 2.3); k.limb([-4, 12.2, 0], [4, 12.2, 0], .28, .28, '#e0a63a'); k.ball(0, 13, 0, .6, .7, .6, '#ffcf4d', { g: .5 });
    // tháp nhiều tầng ở góc
    for (const [tx, tz] of [[-16, -14], [16, 14]]) k.at(tx, 0, tz, 0, () => { for (let i = 0; i < 6; i++) { const w = 5 - i * .6; k.cyl(0, i * 2.5, 0, w / 2, w / 2 - .1, 2.1, i % 2 ? '#f7dc8e' : '#f2c34a', { seg: 8 }); k.cyl(0, i * 2.5 + 2.05, 0, w / 2 + .75, w / 2 - .1, .5, '#a8432c', { seg: 8 }); k.box(0, i * 2.5 + .5, w / 2 - .1, .8, 1.2, .1, '#7a2f1c'); } k.limb([0, 15.2, 0], [0, 17.4, 0], .22, .04, '#ffcf4d'); });
    for (const s of [0, Math.PI]) k.at(0, 0, 0, s, () => { for (const x of [-5.6, -2.6, 2.6, 5.6]) k.box(x, 0, 23, .9, Math.abs(x) < 3 ? 5.4 : 3.8, .9, '#f7d670'); k.prism(0, 5.4, 23, 7.6, 1.3, 2.4, 5, .4, '#b5442c'); for (const x of [-1, 1]) k.prism(x * 4.4, 3.8, 23, 3.4, .9, 2, 1.8, .3, '#b5442c'); Z.sign(k, 0, 4.2, 23.5, 4.8, 1.1, 'CHÙA AN NHIÊN', '#8f1f1a', '#ffdc7a'); });
    for (const s of [-1, 1]) k.at(s * 22.8, 0, 0, s * Math.PI / 2, () => Z.sign(k, 0, .25, .62, 5, 1.1, 'CHÙA AN NHIÊN', '#8f1f1a', '#ffdc7a'));
    for (const [x, z] of [[-17, 10], [17, -10], [-8, 17], [8, -17], [18, 2], [-18, 0]]) tree(k, r, x, z, x > 0 ? 'hoa' : 'bang', 1.15); k.cyl(0, .1, 16, .9, 1.1, .8, '#b08a3a', { seg: 14 }); for (let i = 0; i < 5; i++) k.limb([-.3 + i * .15, .9, 16], [-.32 + i * .16, 1.7, 16], .02, .02, '#c9382a', { cap: 0, seg: 4 });
  },
  school(k, r) {
    k.box(0, .02, 0, 46, .1, 46, '#d9b98a'); const wing = (x, z, ry, L) => k.at(x, 0, z, ry, () => { k.box(0, 0, -3.5, L, 7.6, 7, '#ffcf4d'); k.box(0, 7.6, -3, L + .8, .3, 9, '#fff2d0'); k.prism(0, 7.9, -3, L + 1, 2.2, 9.4, L - 2, .6, '#b8432c'); k.box(0, 3.7, .9, L, .25, 2, '#fff2d0'); for (let f = 0; f < 2; f++) for (let i = 0, n = L / 3.4 | 0; i < n; i++) { const wx = -L / 2 + 1.7 + i * (L - 3.4) / (n - 1); k.box(wx, .5 + f * 3.8, .03, i % 3 === 1 ? 1.2 : 1.9, i % 3 === 1 ? 2.6 : 1.8, .1, i % 3 === 1 ? '#2f7f8f' : '#ffe2a0', { g: i % 3 === 1 ? 0 : 1.1 }); k.box(wx + 1.4, 0, 1.75, .28, 7.6, .28, '#fff2d0'); } k.box(0, 4.8, 1.75, L, .12, .12, '#2f7f8f'); k.box(0, 4.35, 1.75, L, .08, .08, '#2f7f8f'); });
    wing(0, -13, 0, 34); wing(-14.5, 1, Math.PI / 2, 22); wing(14.5, 1, -Math.PI / 2, 22);
    k.box(0, .1, 2, 2.4, .5, 2.4, '#e8dcc0'); k.cyl(0, .6, 2, .1, .06, 9.4, '#e8ecef', { seg: 8 }); k.box(1.5, 8.2, 2, 2.8, 1.8, .05, '#da251d', { g: -.25 }); k.geo(new T3.CylinderGeometry(.5, .5, .06, 5), k.mat(1.5, 9.1, 2.03, 1, 1, 1, Math.PI / 2), '#ffe14d', { g: -.25 });
    for (const [x, z] of [[-7, 9], [7, 9], [-7, -3], [7, -4]]) tree(k, r, x, z, 'phuong', 1.25); for (const x of [-8, 8]) k.box(x, .4, 13, 2.6, .12, .6, '#d9d2c0');
    for (const [z, ry] of [[23, 0], [-23, Math.PI]]) k.at(0, 0, z, ry, () => { for (const s of [-1, 1]) { k.box(s * 13.6, 0, 0, 18.5, .7, .4, '#ffcf4d'); for (let i = 0; i < 30; i++) k.box(s * 13.6 - 9 + i * .62, .7, 0, .08, 1.3, .08, '#2f7f8f'); k.box(s * 13.6, 1.95, 0, 18.5, .1, .12, '#2f7f8f'); k.box(s * 4, 0, 0, .9, 4.2, .9, '#ffcf4d'); } k.box(0, 4.0, 0, 9.4, 1.8, .7, '#fff2d0'); Z.sign(k, 0, 4.1, .38, 9, 1.6, 'TRƯỜNG HỌC ' + M.sign, '#1d5b8f', '#fff2b0'); });
    for (const s of [-1, 1]) k.at(s * 23, 0, 0, s * Math.PI / 2, () => { k.box(0, 0, 0, 46, 1.9, .4, '#ffcf4d'); k.box(0, 1.9, 0, 46.2, .15, .6, '#fff2d0'); Z.sign(k, 0, .4, .22, 8, 1.35, 'TRƯỜNG HỌC ' + M.sign, '#1d5b8f', '#fff2b0'); for (let i = 0; i < 8; i++) if (Math.abs(i - 3.5) > 1) { const x = -19 + i * 5.4; k.ball(x, 1.0, .22, .6, .6, .03, ['#e8483a', '#2e9ccc', '#3f9a4a', '#ff9f2a'][i % 4]); k.box(x - .2, 1.05, .25, .1, .1, .03, '#fff'); k.box(x + .15, 1.05, .25, .1, .1, .03, '#fff'); } });
  },
  market(k, r) {
    k.box(0, 0, 0, 43, 6, 43, '#f3dfae'); k.box(0, 6, 0, 45, .4, 45, '#fff2d0'); for (let i = -2; i < 3; i++) k.prism(i * 8.6, 6.4, 0, 8.6, 2.6, 43, .4, 42, i % 2 ? '#b8432c' : '#c9553a');
    for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => {
      k.box(0, 0, 21.8, 11, 9.5, 2.2, '#ffe6a8'); k.prism(0, 9.5, 21.8, 11.6, 1.1, 2.8, 8, 2, '#b8432c'); k.box(0, 10.4, 21.6, 4.6, 5.4, 3.4, '#ffe6a8'); k.prism(0, 15.8, 21.6, 5.8, 2.4, 4.6, .4, .4, '#b8432c'); k.cyl(0, 12.9, 23.28, 1.6, 1.6, .16, '#7d1f18', { rx: Math.PI / 2, seg: 24 }); k.cyl(0, 12.9, 23.38, 1.36, 1.36, .1, '#fffbe9', { rx: Math.PI / 2, seg: 24, g: 1.4 }); k.box(0, 13, 23.5, .13, 1, .05, '#2a2028'); k.box(.35, 13, 23.5, .75, .13, .05, '#2a2028');
      k.box(0, 0, 22.93, 5.6, 5.2, .06, '#4a2f28'); k.box(0, .1, 22.97, 5.0, 4.6, .04, '#ffbf66', { g: 1.2 }); Z.sign(k, 0, 6.3, 23.0, 8.6, 2, M.sign.startsWith('CHỢ') ? M.sign : 'CHỢ ' + M.sign, '#a8281e', '#ffe07a');
      const cs = ['#e8483a', '#f2b21b', '#3f9a4a', '#ff8a3a', '#b56be0', '#f7f1e2']; for (const x of [-18, -13.6, -9.2, 9.2, 13.6, 18]) { awning(k, x, 3.2, 21.5, 4.1, 2.0, pickR(r, ['#e8483a', '#2f7fa8', '#1f8f63', '#e8a21b'])); k.box(x, 0, 22.6, 3.8, .75, 1.4, '#a8713f'); for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { const c = cs[(i / 2 | 0) + (x > 0 ? 3 : 0)]; k.ball(x - 1.55 + i * .62, .88 + j * .14, 23.0 - j * .55, .27, .22, .24, c, { low: 1 }); k.ball(x - 1.3 + i * .62, .95 + j * .14, 22.8 - j * .55, .22, .2, .22, shade(c, .85), { low: 1 }); } k.box(x, 3.6, 21.55, 3.8, 2, .1, '#8fc1b4'); }
    });
  },
  hospital(k, r) {
    k.box(0, .02, 0, 46, .1, 46, '#c9d6cf'); k.box(0, 0, 0, 34, 15, 18, '#f4fbfd'); k.box(0, 0, 0, 14, 19.5, 26, '#e6f4f8'); k.box(0, 15, 0, 34.6, .5, 18.6, '#3f9fc4'); k.box(0, 19.5, 0, 14.6, .5, 26.6, '#3f9fc4');
    for (const s of [0, Math.PI]) k.at(0, 0, 0, s, () => { for (let f = 0; f < 4; f++) { for (let i = 0; i < 4; i++) for (const q of [-1, 1]) { const x = q * (8.6 + i * 2.3); k.box(x, 1.3 + f * 3.6, 9.05, 1.6, 1.8, .1, r() < .65 ? '#d9f6ff' : '#48708a', { g: r() < .65 ? 1 : 0 }); } if (f) for (let i = -2; i < 3; i++) k.box(i * 2.6, 1.3 + f * 3.6, 13.05, 1.8, 1.8, .1, '#d9f6ff', { g: 1 }); k.box(0, 3.5 + f * 3.6, 9.1, 34, .25, .3, '#3f9fc4'); } k.box(0, .1, 13.1, 8, 3.3, .1, '#e8fbff', { g: 1.3 }); k.box(0, 3.6, 15.2, 11, .4, 4.6, '#3f9fc4'); for (const x of [-5, 5]) k.box(x, 0, 17, .35, 3.6, .35, '#fff'); Z.sign(k, 0, 4.1, 17.4, 10.5, 1.5, 'BỆNH VIỆN ĐA KHOA', '#1d6f96', '#ffffff'); k.box(0, 15.4, 13.2, 1.3, 3.9, .3, '#2fa7d8', { g: 1.8 }); k.box(0, 16.7, 13.2, 3.9, 1.3, .3, '#2fa7d8', { g: 1.8 }); });
    for (const s of [-1, 1]) k.at(s * 17, 0, 0, s * Math.PI / 2, () => { for (let f = 0; f < 4; f++) for (let i = -2; i < 3; i++) k.box(i * 3, 1.3 + f * 3.6, .05, 1.7, 1.8, .1, '#d9f6ff', { g: 1 }); k.box(0, 11.6, .1, 1, 3, .2, '#2fa7d8', { g: 1.8 }); k.box(0, 12.6, .1, 3, 1, .2, '#2fa7d8', { g: 1.8 }); k.at(0, 0, 5.9, 0, () => Z.sign(k, 0, .5, .25, 8, 1.3, 'BỆNH VIỆN ĐA KHOA', '#1d6f96', '#ffffff')); });
    // hàng rào thấp, cây, xe cấp cứu
    for (let s = 0; s < 4; s++) k.at(0, 0, 0, s * Math.PI / 2, () => { for (const x of [-15, 15]) { k.box(x, 0, 22.8, 15, .6, .5, '#dfe9ea'); for (let i = 0; i < 6; i++) k.ball(x - 6.4 + i * 2.6, .85, 22.8, 1.2, .55, .5, i % 2 ? '#4d9a4c' : '#5fb055', { low: 1, g: -.25 }); } tree(k, r, -19, 19, 'bang', 1); });
    k.at(9, 0, 17.6, Math.PI / 2, () => { k.box(0, .4, 0, 2, 1.9, 4.6, '#fff'); k.box(0, 1.2, 1.6, 2.04, .7, 1.1, '#2c3d4f'); k.box(0, .95, 0, 2.05, .25, 4.62, '#2fa7d8'); k.box(0, 2.3, 1, 1.2, .2, .4, '#ff4a3a', { g: 2 }); for (const a of [-1, 1]) for (const b of [-1.4, 1.4]) k.cyl(a, .2, b, .38, .38, .3, '#1c1820', { rz: Math.PI / 2 }); });
  },
  park(k, r) { // hai ô phố nhập một, tâm ở giữa
    const W = 110; k.quad(0, .06, 0, W, 46, '#7fbf56', { rx: -Math.PI / 2, to: 'ground', g: 2 }); const path = (x, z, w, d) => k.quad(x, .09, z, w, d, '#e6cf9f', { rx: -Math.PI / 2, to: 'ground', g: 1 }); path(0, 0, W, 4); path(-22, 0, 4, 46); path(30, 0, 4, 46);
    k.geo(new T3.CircleGeometry(1, 34), k.mat(3, .12, 0, 15.5, 11.5, 1, -Math.PI / 2), '#e9dcc0', { to: 'ground', g: 1 }); k.geo(new T3.CircleGeometry(1, 34), k.mat(3, .15, 0, 14.2, 10.2, 1, -Math.PI / 2), '#3fa7b8', { to: 'ground', g: 3 }); for (let i = 0; i < 16; i++) { const a = i * 2.4, q = Math.sqrt(i / 16) * 8.6; k.cyl(3 + Math.cos(a) * q * 1.3, .17, Math.sin(a) * q * .9, .55, .55, .03, '#4d9a4c', { seg: 10 }); if (i % 3 === 0) k.ball(3 + Math.cos(a) * q * 1.3, .4, Math.sin(a) * q * .9, .24, .24, .24, '#ff8ac0', { low: 1 }); }
    // chòi giữa hồ
    k.at(3, 0, 0, 0, () => { k.cyl(0, .1, 0, 3, 3, .5, '#dfd2b4', { seg: 6 }); for (let i = 0; i < 6; i++) k.cyl(Math.cos(i * TAU / 6) * 2.4, .6, Math.sin(i * TAU / 6) * 2.4, .13, .13, 2.7, '#a8281e'); k.cyl(0, 3.2, 0, 3.7, .3, 1.9, '#3f7a63', { seg: 6 }); k.ball(0, 5.2, 0, .3, .4, .3, '#ffcf4d', { g: 1 }); k.ball(0, 2.8, 0, .3, .35, .3, '#ffb02e', { g: 2.5 }); });
    const r2 = Rng(8); for (let i = 0; i < 46; i++) { const x = (r2() - .5) * 104, z = (r2() < .5 ? -1 : 1) * (6 + r2() * 15); if (Math.hypot((x - 3) / 17, z / 13) < 1 || Math.abs(x + 22) < 4 || Math.abs(x - 30) < 4) continue; tree(k, r2, x, z, ['bang', 'me', 'hoa', 'phuong'][i % 4], .9 + r2() * .5); }
    for (const x of [-40, -30, -14, 22, 40, 48]) for (const z of [-3, 3]) { k.box(x, .4, z, 2, .1, .55, '#a8713f'); k.box(x, .5, z + Math.sign(z) * .25, 2, .5, .08, '#a8713f'); k.box(x - .8, 0, z, .1, .4, .5, '#3a3640'); k.box(x + .8, 0, z, .1, .4, .5, '#3a3640'); }
    for (const [x, z, ry] of [[-22, 23, 0], [-22, -23, Math.PI], [30, 23, 0], [30, -23, Math.PI], [-55, 0, -Math.PI / 2], [55, 0, Math.PI / 2]]) k.at(x, 0, z, ry, () => { for (const s of [-1, 1]) { k.box(s * 3.4, 0, 0, .8, 4, .8, '#f3dfae'); k.ball(s * 3.4, 4.35, 0, .45, .45, .45, '#fff0b0', { g: 2 }); plant(k, s * 4.6, 0, .3, .6, s > 0 ? '#e0457b' : '#ffb02e'); } k.geo(new T3.TorusGeometry(3.4, .22, 7, 18, Math.PI), k.mat(0, 3.6, 0, 1, .4, 1), '#2f7f4a'); Z.sign(k, 0, 3.0, .15, 6.2, 1.3, 'CÔNG VIÊN HỒ SEN', '#1f7a4a', '#fff2a8'); });
    for (const z of [-22.8, 22.8]) for (let i = 0; i < 40; i++) { const x = -53.5 + i * 2.75; if (Math.abs(x + 22) < 4.6 || Math.abs(x - 30) < 4.6) continue; k.ball(x, .45, z, 1.45, .55, .55, i % 3 ? '#4d9a4c' : '#66b055', { low: 1, g: -.25 }); if (i % 2) k.ball(x, .95, z + .1, .2, .16, .2, '#ff6f91', { low: 1 }); }
  }
};
const Z = { sign(k, x, y, z, w, h, t, bg, fg, g) { k.box(x, y, z - .1, w + .25, h + .2, .22, shade(bg, .55)); k.sign(x, y + .1 + h / 2, z + .03, w, h, Atlas.text(t, bg, fg, '', bg === '#ffcf4d' ? '#fff3c4' : '#1f0d10'), { g: g || .9 }); } };

// ---------- Dựng cả thành phố ----------
class City {
  constructor(root, mats) {
    this.root = root; this.mats = mats; this.g = new T3.Group(); root.add(this.g); this.lamps = []; this.parked = []; this.seats = []; this.lights = [];
  }
  async build(prog) {
    LO.mid = true; near3.length = 0; const r = Rng(M.seed), sideRot = { S: 0, N: Math.PI, E: Math.PI / 2, W: -Math.PI / 2 }, axis = { S: 1, N: -1, E: -1, W: 1 };
    LO.ct = true; this.cts = []; this.kh = []; const add = k => { if (M.cao) nangDat(k); const G = k.build(this.mats); for (const m of G.children) { m.geometry.computeBoundingSphere(); if (m.name === 'ct') this.cts.push(m); else if (m.name === 'base') this.kh.push(m); } this.g.add(G); };
    let n = 0; const N1 = NN - 1, tot = N1 * N1 + N1 * 4 + 3, step = async () => { prog(++n / tot); if (n % 3 === 0) await new Promise(q => setTimeout(q, 0)); };
    const row = (k, x0, x1, side, bx, bz, d, far) => { let x = x0; while (x < x1 - 3.4) { const B = ST.big, bw = B ? B.w[0] + r() * B.w[1] : 0; if (B && !far && side !== 'ray' && r() < B.p && x1 - x > bw + 3.4) { NHA[B.n](k, r, x + bw / 2, bw, d); x += bw; continue; } let w = Math.min(ST.w[0] + r() * ST.w[1], x1 - x); if (x1 - x - w < 3.4) w = x1 - x; house(k, r, x + w / 2, w, d, side === 'ray' ? 1 + (r() * 2.4 | 0) : ST.fl[0] + (r() * ST.fl[1] | 0), far); x += w; } };
    for (let bz = 0; bz < N1; bz++) for (let bx = 0; bx < N1; bx++) {
      if (Road.cov.has(bx + ',' + bz)) { await step(); continue; }
      const k = new Kit(), cx = nx(bx) + S / 2, cz = nx(bz) + S / 2, full = Object.values(LM).find(l => l.full && l.b[0] === bx && l.b[1] === bz);
      if (bz === MJ() && M.mid) laHoai() ? this.hoai(k, r, bx, cx) : laHuong() ? this.huong(k, r, bx, cx) : laHau() ? this.songHau(k, r, bx, cx) : laKenh() ? this.canal(k, r, bx, cx, row) : this.rail(k, r, bx, cx, row);
      else if (full && (full.sz[0] > 1 || full.sz[1] > 1)) { const [w, h] = full.sz; k.at(cx + (w - 1) * S / 2, 0, cz + (h - 1) * S / 2, 0, () => { this.walk(k, (w - 1) * S / 2 + HB, (h - 1) * S / 2 + HB); k.at(0, .18, 0, 0, () => BUILD[full.id](k, r)); }); }
      else k.at(cx, 0, cz, 0, () => {
        this.walk(k, HB);
        k.at(0, .18, 0, 0, () => {
          if (full) { BUILD[full.id](k, r); return; }
          k.box(0, 0, 0, FR * 2 - 18, 5.5, FR * 2 - 18, '#a99a86');
          for (const s of ['S', 'N', 'E', 'W']) k.at(0, 0, 0, sideRot[s], () => k.at(0, 0, FR, 0, () => {
            const lim = s === 'S' || s === 'N' ? FR : FR - 10.2, l = Object.values(LM).find(l => l.s === s && l.b[0] === bx && l.b[1] === bz);
            if (l) { const o = l.o * axis[s]; k.at(o, 0, 0, 0, () => BUILD[l.id](k, r, l.w)); row(k, -lim, o - l.w / 2, s, bx, bz, 10); row(k, o + l.w / 2, lim, s, bx, bz, 10); } else row(k, -lim, lim, s, bx, bz, 10);
          }));
        });
      });
      this.furnish(k, r, bx, bz, cx, cz, full); add(k); await step();
    }
    // dãy nhà bao quanh rìa phố
    for (let i = 0; i < N1; i++) for (const s of ['S', 'N', 'E', 'W']) {
      if ((s === 'E' || s === 'W') && i === MJ() && M.mid) { await step(); continue; } if (s === 'N' && M.river) { this.river(add, r, i); await step(); continue; }
      const k = new Kit(), c = nx(i) + S / 2, o = nx(NN - 1) + S / 2, p = { N: [c, o, Math.PI], S: [c, -o, 0], W: [o, c, -Math.PI / 2], E: [-o, c, Math.PI / 2] }[s];
      k.at(p[0], 0, p[1], p[2], () => { k.quad(0, .18, HB - SW / 2, S, SW, '#d8bd96', { rx: -Math.PI / 2, to: 'ground', g: 1 }); k.box(0, 0, HB - .1, S, .18, .22, '#efe6d2'); k.at(0, .18, FR, 0, () => row(k, -32, 32, s, 0, 0, 9, false)); for (let q = 0; q < 5; q++) { k.at(-26 + q * 13, .18, HB - 1.1, 0, () => { if (q % 2) tree(k, r, 0, 0, pickR(r, M.trees), .95); else this.pole(k, 0, 0); }); } }); this.wires(k, p, r); add(k); await step();
    }
    this.roads(add); await step(); this.farCity(add, r); await step(); await step();
    this.trangTri(add, r); if (M.cao) for (const p of this.parked) p[1] += Road.hz(p[0], p[2]); if (laRay()) this.train(); LO.mid = false; this.crowds(r); this.pools(); this.kinds.pk.userData.noRefl = 1;
  }
  walk(k, hw, hd = HB) { k.quad(0, .18, 0, hw * 2, hd * 2, '#dcc19a', { rx: -Math.PI / 2, to: 'ground', g: 1 }); for (const s of [-1, 1]) { k.box(0, 0, s * (hd - .1), hw * 2, .19, .24, '#f1e8d4'); k.box(s * (hw - .1), 0, 0, .24, .19, hd * 2, '#f1e8d4'); } }
  canal(k, r, bx, cx, row) {
    for (const s of [-1, 1]) k.at(cx, 0, 0, s > 0 ? 0 : Math.PI, () => {
      k.quad(0, .18, 18, HB * 2, 18, '#dcc19a', { rx: -Math.PI / 2, to: 'ground', g: 1 }); k.box(0, 0, HB - .1, HB * 2, .19, .24, '#f1e8d4'); k.box(0, -2.4, 9.1, HB * 2, 2.6, .5, '#b9a68a'); for (const q of [-1, 1]) k.box(q * (HB - .1), 0, 18, .24, .19, 18, '#f1e8d4');
      k.at(0, .18, FR, 0, () => row(k, -FR + 1, FR - 1, 'S', 0, 0, 9.4)); // lan can kè
      for (let i = 0; i < 28; i++) k.box(-26 + i * 1.93, .18, 9.3, .14, .95, .14, '#fff2d6'); k.box(0, 1.1, 9.3, HB * 2, .12, .24, '#fff2d6'); for (let i = 0; i < 4; i++) k.at(-20 + i * 13, .18, 11.6, 0, () => i % 2 ? palm(k, r, 0, 0, 5.5) : this.lamp(k, 0, 0));
    });
    k.quad(cx, -1.3, 0, S, 18.4, '#2a86b8', { rx: -Math.PI / 2, to: 'ground', g: 3 });
    // ghe trên kênh
    for (let i = 0; i < 2; i++) k.at(cx - 14 + i * 24 + r() * 5, -1.25, -3 + i * 5, Math.PI / 2 + (r() - .5) * .3, () => { k.prism(0, 0, 0, 1.1, .75, 5.4, 1.9, 7, '#7a4a2c'); k.box(0, .75, 0, 1.5, .08, 5.6, '#a8713f'); k.geo(new T3.CylinderGeometry(1, 1, 2.8, 12, 1, true, -Math.PI / 2, Math.PI), k.mat(0, .8, -1, .85, 1, 1.05, Math.PI / 2, 0, 0), '#d9b77a', { to: 'base2' }); for (let q = 0; q < 8; q++) k.ball(-.3 + (q % 2) * .6, 1.0, .8 + (q >> 1) * .45, .28, .24, .25, ['#3f9a4a', '#ffb02e', '#e8483a', '#7fbf56'][q >> 1], { low: 1 }); for (const e of [-.18, .18]) k.ball(e * 3.4, .5, 3.0, .12, .12, .1, '#fff'); });
  }
  pole(k, x, z) { k.cyl(x, 0, z, .17, .12, 8.4, '#b9b2a6', { seg: 8 }); for (const y of [7.4, 6.8]) { k.box(x, y, z, 2, .12, .12, '#6b4a34'); for (const q of [-.8, -.4, .4, .8]) k.cyl(x + q, y + .1, z, .05, .04, .16, '#e8e4da', { seg: 6 }); } k.cyl(x + .32, 5.4, z, .26, .26, .8, '#7f8d96', { seg: 10 }); k.box(x - .02, 2.2, z + .2, .44, .62, .22, '#8b959b'); for (let i = 0; i < 3; i++) k.torus(x, 5.0 - i * .16, z, .26 + i * .04, .035, '#241e28', { rx: Math.PI / 2 + .15 * i, ts: 12 }); }
  lamp(k, x, z, ry = 0) { k.at(x, 0, z, ry, () => { k.cyl(0, 0, 0, .13, .07, 5.6, '#2f5b52', { seg: 8 }); k.cyl(0, 0, 0, .22, .16, .7, '#2f5b52', { seg: 8 }); k.limb([0, 5.5, 0], [0, 6, 1.5], .05, .045, '#2f5b52', { cap: 0, seg: 6 }); k.ball(0, 5.9, 1.6, .28, .13, .4, '#2f5b52', { low: 1 }); k.ball(0, 5.82, 1.6, .22, .1, .33, '#ffe9a8', { low: 1, g: 5 }); _v.set(0, 0, 1.9).applyMatrix4(k.m); this.lamps.push([_v.x, _v.z]); }); }
  // vũng sáng dưới chân đèn đường, chỉ hiện ban đêm
  pools() {
    const m = this.pool = new T3.InstancedMesh(new T3.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), fxMat('out vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}', 'in vec2 v;void main(){float d=length(v)*2.;float a=smoothstep(1.,.0,d)*.55+smoothstep(.62,.5,d)*.16;o0=vec4(1.,.66,.3,a);o1=vec4(0.);}', {}, { transparent: true, blending: T3.AdditiveBlending, depthWrite: false }), this.lamps.length), M = new T3.Matrix4(); this.lamps.forEach((p, i) => m.setMatrixAt(i, M.makeScale(13, 1, 13).setPosition(p[0], .24 + Road.hz(p[0], p[1]), p[1]))); m.frustumCulled = false; m.userData.noRefl = 1; m.visible = false; this.g.add(m);
  }
  wires(k, p, r) { const c = Math.cos(p[2]), s = Math.sin(p[2]), w = (x, z) => [p[0] + x * c + z * s, p[1] - x * s + z * c]; for (let q = 0; q < 2; q++) for (let j = 0; j < 4; j++) { const y = 7.65 - (j >> 1) * .6, zz = HB - 1.1; let A = null; const x0 = -26 + q * 26; for (let t = 0; t <= 6; t++) { const u = t / 6, [X, Z2] = w(x0 + u * 26, zz + (j % 2 ? .1 : -.1)), P = [X, y - Math.sin(u * Math.PI) * (.55 + j * .18), Z2]; if (A) k.limb(A, P, .018, .018, '#1f1a26', { seg: 4, cap: 0 }); A = P; } } }
  furnish(k, r, bx, bz, cx, cz, full) {
    const rot = { S: 0, N: Math.PI, E: Math.PI / 2, W: -Math.PI / 2 };
    const doSide = (s, ox, oz = 0) => k.at(cx + ox, .18, cz + oz, rot[s], () => {
      for (let q = 0; q < 5; q++) { const x = -22 + q * 11, z = HB - .95, u = r(), l = Object.values(LM).find(l => !l.full && l.s === s && l.b[0] === bx && l.b[1] === bz), lx = l ? l.o * (s === 'S' || s === 'W' ? 1 : -1) : 999; if (Math.abs(x - lx) < l?.w / 2 + .5) { if (q % 2 === 0) this.lamp(k, x < lx ? lx - l.w / 2 : lx + l.w / 2, z); continue; } if (q === 2 && u < .8) this.lamp(k, x, z); else if (u < .62) { k.box(x, .0, z, 1.3, .12, 1.3, '#c9b48e'); tree(k, r, x, z, pickR(r, M.trees), .85 + r() * .25); } else if (u < .74) stall(k, r, x, HB - 1.5, 0); else if (u < .86) { tableSet(k, r, x, HB - 1.9); tableSet(k, r, x + 1.9, HB - 2.2); this.seats.push([x, s, cx + ox, cz]); } else this.pole(k, x, z); }
      if (!full) for (let i = 0; i < 3; i++) { const x = -20 + r() * 40; const c = Math.cos(rot[s]), q = Math.sin(rot[s]); for (let j = 0; j < 1 + (r() * 3 | 0); j++) { const lx = x + j * .85, lz = HB - 2.9; this.parked.push([cx + ox + lx * c + lz * q, .18, cz + oz - lx * q + lz * c, rot[s] + (r() - .5) * .25 + (r() < .5 ? 0 : Math.PI), r() * 8 | 0]); } }
    });
    if (bz === MJ() && M.mid) { doSide('S', 0); doSide('N', 0); const c = new T3.Matrix4(); this.wires(k, [cx, cz, 0], r); return; }
    { const [w, h] = full ? full.sz : [1, 1]; for (let q = 0; q < w; q++) { doSide('S', q * S, (h - 1) * S); doSide('N', q * S); } for (let q = 0; q < h; q++) { doSide('W', 0, q * S); doSide('E', (w - 1) * S, q * S); } }
    if (!full) { this.wires(k, [cx, cz, 0], r); this.wires(k, [cx, cz, Math.PI / 2], r); }
  }
  roads(add) {
    const k = new Kit(), as = '#6b6672', W = '#f6efdc', Y = M.city === 'hn' ? '#f6efdc' : '#f2bd3a', q = (x, z, w, d, c, y = .012) => k.quad(x, y, z, w, d, c, { rx: -Math.PI / 2, to: 'ground', g: c === as ? 0 : .3 });
    for (let j = 0; j < NN; j++) for (let i = 0; i < NN; i++) {
      const x = nx(i), z = nx(j), n = nid(i, j); if (!Road.adj[n].length) continue; q(x, z, RW * 2, RW * 2, as, 0);
      if (i < NN - 1 && Road.adj[n].includes(nid(i + 1, j))) { q(x + S / 2, z, S - RW * 2, RW * 2, as, 0); for (let t = 0; t < 9; t++) q(x + 12 + t * 5, z, 2.4, .16, Y); }
      if (j < NN - 1) {
        const br = j === MJ() && laKenh(), has = Road.adj[n].includes(nid(i, j + 1));
        if (br && has) laHoai() ? this.cauHoai(k, x, as, W, Y) : laHuong() ? this.cauHuong(k, x, as, W, Y, i) : laHau() ? this.cauHau(k, x, as, W, Y) : this.bridge(k, x, as, W, Y); else if (br && (laHoai() || laHuong() || laHau())) this.bienSong(k, Rng(i * 7 + 5), x, i, as); else if (br) { for (const s of [-1, 1]) { q(x, s * 18, RW * 2, 18, as, 0); k.box(x, 0, s * 10, RW * 2, 1, .4, '#e8483a'); for (let a = 0; a < 5; a++) k.box(x - 4 + a * 2, .3, s * 10.22, .9, .5, .06, '#fff6e2', { rz: .5 }); k.quad(x, -1.3, 0, S * .16, 18.4, '#3f8f96', { rx: -Math.PI / 2, to: 'ground', g: 3 }); k.box(x, -2.4, s * 9.1, RW * 2, 2.42, .5, '#b9a68a'); } }
        else if (has) { q(x, z + S / 2, RW * 2, S - RW * 2, as, 0); for (let t = 0; t < 9; t++) q(x, z + 12 + t * 5, .16, 2.4, Y); }
      }
      // vạch qua đường và đèn giao thông
      for (const m of Road.adj[n]) {
        const [dx, dz] = Road.dir(n, m); for (let t = -4; t < 5; t++) dx ? q(x + dx * (RW + 1.8), z + t * 1.05, 2.3, .55, W) : q(x + t * 1.05, z + dz * (RW + 1.8), .55, 2.3, W);
        const rx = dz * 1, rz = -dx * 1; // làn đi vào nút, bên phải
        if (dx) q(x + dx * (RW + 3.5), z + rz * 2.5, .3, 4.6, W); else q(x + rx * 2.5, z + dz * (RW + 3.5), 4.6, .3, W);
        if (LIGHTS.has(n)) { const px = x + dx * (RW + 1.0) + rx * (RW + .8), pz = z + dz * (RW + 1.0) + rz * (RW + .8), ry = Math.atan2(dx, dz); k.at(px, .18, pz, ry, () => { k.cyl(0, 0, 0, .1, .08, 4.6, '#3a4650', { seg: 8 }); k.limb([0, 4.5, 0], [-2.4, 4.75, 0], .06, .05, '#3a4650', { seg: 6 }); for (const [a, b] of [[-2.3, 3.75], [0, 2.7]]) { k.box(a, b, .02, .46, 1.3, .3, '#2a2630'); } }); this.lights.push({ n, ax: dx ? 0 : 1, x: px, z: pz, ry }); }
      }
    }
    add(k);
  }
  bridge(k, x, as, W, Y, w0 = 9) {
    const N = 22, h = z => Road.h(x, z), V = (w, c, y, z0, z1, gg) => { const g = new T3.BufferGeometry(), P = []; const a = [-w / 2, h(z0) + y, z0], b = [w / 2, h(z0) + y, z0], c2 = [w / 2, h(z1) + y, z1], d = [-w / 2, h(z1) + y, z1]; for (const v of [a, d, c2, a, c2, b]) P.push(...v); g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); k.geo(g, k.mat(x, 0, 0, 1, 1, 1), c, { to: 'ground', g: gg }); };
    for (let i = 0; i < N; i++) { const a = -27 + i * 54 / N, b = -27 + (i + 1) * 54 / N, m = (a + b) / 2; V(RW * 2, as, 0, a, b, 0); if (i % 2) V(.16, Y, .015, a + .2, b - .2, .3); if (Math.abs(m) < 23) for (const s of [-1, 1]) { const y = h(m); k.box(x + s * (RW + .25), y - (Math.abs(m) < w0 ? .5 : y + .1), m, .6, (Math.abs(m) < w0 ? .5 : y + .1) + .25, 54 / N + .05, '#f3e6c4'); if (Math.abs(m) < w0 + 5) { k.box(x + s * (RW + .25), y + .2, m, .16, .9, .16, '#fff2d6'); k.box(x + s * (RW + .25), y + 1.1, m, .26, .14, 54 / N + .1, '#2f8f86', { rx: -Math.atan2(h(b) - h(a), b - a) }); k.box(x + s * (RW + .25), y + .62, m, .1, .08, 54 / N + .1, '#2f8f86', { rx: -Math.atan2(h(b) - h(a), b - a) }); } } }
    if (w0 < 10) k.box(x, -.2, 0, RW * 2 + 1, 1.5, 17, '#d8c69c'); else for (const z of [-10, -5, 0, 5, 10]) k.box(x, -2.4, z, RW * 2 + 1, 2.3 + Road.h(x, z), 1.3, '#b9a98a'); for (const s of [-1, 1]) { for (const z of w0 < 10 ? [0] : [-10, 0, 10]) k.geo(new T3.TorusGeometry(w0 < 10 ? 5.4 : 4.6, .55, 7, 18, Math.PI), k.mat(x + s * (RW + .35), -1.3, z, 1, w0 < 10 ? .52 : .46, 1, 0, Math.PI / 2, 0), '#f3e6c4'); for (const z of w0 < 10 ? [-13.4, 13.4] : [-19, 19]) { k.box(x + s * (RW + .25), h(z), z, .9, 2.4, .9, '#f7dc8e'); k.ball(x + s * (RW + .25), h(z) + 2.75, z, .4, .45, .4, '#ffe9a8', { g: 3 }); } }
    k.quad(x, -1.29, 0, RW * 2, w0 < 10 ? 18.4 : w0 * 2, w0 < 10 ? '#3f8f96' : '#2f7f96', { rx: -Math.PI / 2, to: 'ground', g: 3 });
  }
  farCity(add, r) { if (M.nui) return this.nuiXa(r); if (laHuong()) this.nuiNgu(Rng(9)); const k = new Kit(), DAT = M.nen || '#a8a090', w0 = KW(); for (let i = 0; i < 70; i++) { const a = i / 70 * TAU, d = nx(NN - 1) + 76 + r() * 60, h = (14 + r() * r() * 62) * M.far, w = 12 + r() * 16; if (M.river && Math.sin(a) > .35 && r() < .3) continue; k.box(Math.cos(a) * d, 0, Math.sin(a) * d, w, h, w, pickR(r, ['#c9b8c4', '#d8c2b8', '#b8c4d0', '#e0cdb8']), { ry: a }); for (let y = 4; y < h - 3; y += 3.4) k.box(Math.cos(a) * d, y, Math.sin(a) * d, w + .3, 1.2, w + .3, '#8f93ab', { ry: a, g: .8 }); } if (laKenh()) for (const s of [-1, 1]) k.quad(0, -.08, s * (w0 + 20) / 2, 760, 20.2 - w0, DAT, { rx: -Math.PI / 2 }); else k.quad(0, -.08, 0, 700, 60, '#a8a090', { rx: -Math.PI / 2 }); for (const s of [-1, 1]) { k.quad(0, -.08, s * 190, 760, 340, DAT, { rx: -Math.PI / 2, to: 'ground', g: 1 }); } if (laKenh()) for (const s of [-1, 1]) k.quad(s * (nx(NN - 1) + 95), -1.3, 0, 190, w0 * 2, '#3f8f96', { rx: -Math.PI / 2, to: 'ground', g: 3 }); const m = k.build(this.mats, false); m.traverse(o => o.castShadow = false); this.g.add(m); }
  crowds(r) {
    LO.ct = false;
    const mk = (fn, max) => { const k = new Kit(); fn(k); const g = k.build(this.mats).children[0].geometry, m = new T3.InstancedMesh(g, this.mats.crowd, max); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; const iP = new T3.InstancedBufferAttribute(new Float32Array(max * 2), 2); iP.setUsage(T3.DynamicDrawUsage); g.setAttribute('iP', iP); m.instanceMatrix.setUsage(T3.DynamicDrawUsage); m.setColorAt(0, new T3.Color('#fff')); m.iP = iP; m.count = 0; this.g.add(m); return m; };
    this.kinds = {
      w0: mk(k => crowdWalker(k), 60), w1: mk(k => crowdWalker(k, { non: 1 }), 50), w2: mk(k => crowdWalker(k, { long: 1 }), 60), w3: mk(k => crowdWalker(k, { long: 1, du: 1 }), 70),
    }; LO.on = true; Object.assign(this.kinds, {
      r0: mk(k => crowdRider(k), 60), r1: mk(k => crowdRider(k, { mask: 1, top: '#f29ab8', cargo: 0 }), 50), r2: mk(k => crowdRider(k, { cargo: 1, top: '#4a7a5a' }), 30), r3: mk(k => crowdRider(k, { pax: '#f7d27a', top: '#5a7fae' }), 60),
      r4: mk(k => crowdRider(k, { poncho: 1 }), 90), r5: mk(k => crowdRider(k, { pax: '#ff9fb4', top: '#e9f1f4', kid: 1 }), 40), r6: mk(k => crowdRider(k, { hoa: 1, top: '#7a5a9a', mask: 1 }), 24), r7: mk(k => crowdRider(k, { thung: '#f2701f', top: '#f2701f' }), 40), r8: mk(k => crowdRider(k, { bong: 1, top: '#c9a26a' }), 8), lo: mk(crowdRiderLo, 330),
      car: mk(k => crowdCar(k), 20), bus: mk(k => crowdCar(k, 1), 8), pk: mk(k => { const k2 = new Kit(); bikeBody(k2, '#ffffff'); k2.at(0, .62, .5, .35, () => bikeFront(k2, '#ffffff')); const b = k.bucket('crowd'); for (const n in k2.b) { const a = k2.b[n], base = b.p.length / 3; for (const c of ['p', 'n', 'c', 'u', 'l']) for (const v of a[c]) b[c].push(v); for (let i = 0; i < a.g.length; i++) b.g.push(a.c[i * 3] > .995 && a.c[i * 3 + 2] > .995 ? -1 : 0); for (const i of a.i) b.i.push(i + base); } }, 140)
    }); LO.on = false;
    this.cols = ['#e8483a', '#2e9ccc', '#f2b21b', '#3f9a4a', '#f7f1e2', '#8f5fb0', '#ef7a9a', '#2f4f7f'].map(c => new T3.Color(c));
    // đèn giao thông: ba bóng tròn đổi màu
    const g = new T3.SphereGeometry(.15, 10, 8); this.bulbs = new T3.InstancedMesh(g, fxMat('in vec3 instanceColor2;out vec3 c;void main(){c=instanceColor2;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}', 'in vec3 c;void main(){o0=vec4(c,1.);o1=vec4(.5,.5,0.1,0.);}', {}, {}), this.lights.length * 6); this.bCol = new T3.InstancedBufferAttribute(new Float32Array(this.lights.length * 18), 3); g.setAttribute('instanceColor2', this.bCol); this.bulbs.frustumCulled = false;
    const M = new T3.Matrix4(); this.lights.forEach((l, i) => { const c = Math.cos(l.ry), s = Math.sin(l.ry); for (let h = 0; h < 2; h++) for (let j = 0; j < 3; j++) { const lx = h ? 0 : -2.3, ly = (h ? 2.7 : 3.75) + 1.08 - j * .4 + .18, lz = .2; M.makeTranslation(l.x + lx * c + lz * s, ly + Road.hz(l.x, l.z), l.z - lx * s + lz * c); this.bulbs.setMatrixAt(i * 6 + h * 3 + j, M); } }); this.g.add(this.bulbs);
  }
  // pha đèn: 0 xanh cho hướng ngang (x), 1 xanh cho hướng dọc (z); trả về 'g','y','r' theo trục
  light(n, ax) { const t = (U.time.value + ni(n) * 5 + nj(n) * 8) % 18, a = ax ? (t + 9) % 18 : t; return a < 7 ? 'g' : a < 9 ? 'y' : 'r'; }
  update(cam, agents, walkers) {
    if (this.pool) this.pool.visible = U.glow.value > 1;
    const mu = (LO.fog || 999) + 4; for (const m of this.kh) { const b = m.geometry.boundingSphere, d = Math.hypot(b.center.x - cam.position.x, b.center.z - cam.position.z) - b.radius; m.visible = d < mu; m.castShadow = d < LO.to; }
    for (const m of this.cts) { const b = m.geometry.boundingSphere, d = Math.hypot(b.center.x - cam.position.x, b.center.z - cam.position.z) - b.radius; m.userData.xa = d; m.visible = d < LO.xa; m.castShadow = d < LO.bong; }
    for (const k in this.kinds) this.kinds[k].n = 0; const M = new T3.Matrix4(), q = new T3.Quaternion(), e = new T3.Euler(0, 0, 0, 'YXZ'), P = new T3.Vector3(), Sx = new T3.Vector3(1, 1, 1), f = new T3.Vector3(); cam.getWorldDirection(f); const c = cam.position;
    const put = (kind, x, y, z, yaw, roll, col, ph, mv, sc = 1, pitch = 0) => { const dx = x - c.x, dz = z - c.z, d = dx * dx + dz * dz; if (d > 1200 && kind[0] === 'r' && kind !== 'r8') kind = 'lo'; if (d < (kind[0] === 'r' && dx * f.x + dz * f.z > 0 ? 8.5 : 2.6) && kind !== 'pk' || d > (kind === 'pk' ? 4200 : kind[0] === 'w' ? 6400 : 14400) || (d > 900 && dx * f.x + dz * f.z < 0)) return; const m = this.kinds[kind]; if (m.n >= m.instanceMatrix.count) return; M.compose(P.set(x, y, z), q.setFromEuler(e.set(pitch, yaw, roll)), Sx.setScalar(sc)); m.setMatrixAt(m.n, M); m.setColorAt(m.n, this.cols[col]); m.iP.setXY(m.n, ph, mv); m.n++; };
    for (const a of agents) put(a.kind, a.x, a.y, a.z, a.yaw, a.roll, a.col, 0, 0, 1, a.pitch || 0); for (const w of walkers) put(w.kind, w.x, .18 + Road.hz(w.x, w.z), w.z, w.yaw, 0, w.col, w.ph, w.mv, w.sc); for (const p of this.parked) put('pk', p[0], p[1], p[2], p[3], .16, p[4], 0, 0);
    for (const k in this.kinds) { const m = this.kinds[k]; m.count = m.n; m.visible = m.n > 0; m.instanceMatrix.needsUpdate = m.iP.needsUpdate = true; m.instanceColor.needsUpdate = true; }
    const on = { r: [3.2, .25, .15], y: [3, 1.7, .15], g: [.2, 2.6, .8] }, off = { r: [.16, .03, .03], y: [.15, .1, .02], g: [.02, .12, .06] }; this.lights.forEach((l, i) => { const s = this.light(l.n, l.ax); ['r', 'y', 'g'].forEach((k, j) => { const v = k === s ? on[k] : off[k]; this.bCol.setXYZ(i * 6 + j, ...v); this.bCol.setXYZ(i * 6 + 3 + j, ...v); }); }); this.bCol.needsUpdate = true;
  }
}

// ---------- Bầu trời ----------
const TIMES = {
  sang: { vi: 'Buổi sáng', sky: ['#2f9fe0', '#a6e0f2', '#fff0cc'], sun: '#fff0cf', si: 3.5, hemi: ['#bfe3ff', '#d9b184', 1.75], dir: [.55, .72, .42], fog: ['#cfe9ee', 70, 300], glow: .04, wet: 0, bloom: .3, tint: [1.02, 1, .97] },
  trua: { vi: 'Giữa trưa', sky: ['#1f86dc', '#7fd0f2', '#d8f2f0'], sun: '#fffbe6', si: 3.8, hemi: ['#cfeaff', '#e0bd90', 1.7], dir: [.3, .93, .22], fog: ['#cfeef2', 85, 330], glow: .02, wet: 0, bloom: .28, tint: [1.02, 1.01, .97] },
  chieu: { vi: 'Chiều vàng', sky: ['#4c6fc4', '#ffb27a', '#ffd99a'], sun: '#ffbf7a', si: 3.4, hemi: ['#cfc0f8', '#e89a68', 2.15], dir: [-.78, .42, .34], fog: ['#ffcfa0', 55, 270], glow: .35, wet: 0, bloom: .5, tint: [1.06, .99, .92] },
  toi: { vi: 'Tối sau mưa', sky: ['#121238', '#3b2a66', '#a34e6e'], sun: '#a3b0ff', si: 1.25, hemi: ['#7276c8', '#7a4a5c', 1.85], dir: [.35, .8, -.4], fog: ['#4a2f5e', 40, 230], glow: 1.5, wet: 1, bloom: .75, tint: [1.02, .98, 1.08] }
};
// g: độ xám, s: nắng, h: ánh sáng nền, f: tầm nhìn, wet: mặt đường ướt, gl: đèn bật thêm
const WX = {
  nang: { g: 0, s: 1, h: 1, f: 1, wet: 0, gl: 0, rain: 0 }, sau: { g: .22, s: .9, h: 1, f: .92, wet: 1, gl: .12, rain: 0 },
  mua: { g: .86, s: .26, h: 1.02, f: .52, wet: 1, gl: .5, rain: 1 }, suong: { g: .92, s: .34, h: 1.08, f: .3, wet: .25, gl: .45, rain: 0 }
};
const XAM = { sang: ['#8fa3b0', '#b9c5c9', '#d3d9d6'], trua: ['#8b9ca8', '#b5c0c5', '#cfd6d4'], chieu: ['#7b7f98', '#b8a5a4', '#d3b8a4'], toi: ['#15182c', '#2f2f4c', '#584c68'] };
class Sky {
  constructor(scene) { this.u = { a: { value: new T3.Color() }, b: { value: new T3.Color() }, c: { value: new T3.Color() }, sd: { value: new T3.Vector3() }, sc: { value: new T3.Color() }, night: { value: 0 }, mu: { value: 0 }, uTime: U.time }; this.m = new T3.Mesh(new T3.SphereGeometry(380, 24, 16), fxMat('out vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', `in vec3 d;uniform vec3 a,b,c,sd,sc;uniform float night,uTime,mu;
void main(){vec3 n=normalize(d);float h=clamp(abs(n.y),0.,1.);vec3 k=mix(c,b,smoothstep(0.,.2,h));k=mix(k,a,smoothstep(.12,.62,h));
float s=max(dot(n,sd),0.);k+=sc*(smoothstep(.9975,.9985,s)*2.2*(1.-night*.4)+pow(s,14.)*.35);
vec2 p=n.xz/(h+.22);float q=vn(p*1.7+uTime*.008)*.6+vn(p*4.2-uTime*.01)*.3+vn(p*9.)*.12;float cl=smoothstep(.54,.57,q),c2=smoothstep(.64,.67,q);vec3 cc=mix(mix(vec3(1.),c,.25),mix(b,vec3(1.),.35),1.-c2);cc=mix(cc,a*2.+b*.35,night);k=mix(k,cc,cl*smoothstep(.03,.14,h)*mix(.92,.6,night));
if(night>.5){vec2 g=n.xz/(h+.3)*46.;vec2 i=floor(g);float r=h21(i);k+=step(.965,r)*smoothstep(.22,.0,length(fract(g)-.5))*(.6+.5*sin(uTime*2.+r*90.))*(1.-cl)*smoothstep(.1,.3,h)*1.6;}
k=mix(k,mix(c,b,smoothstep(0.,.5,h))*(.9+.16*q),mu);
o0=vec4(k,1.);o1=vec4(.5,.5,1.,1.);}`, this.u, { side: T3.BackSide, depthWrite: false })); this.m.frustumCulled = false; this.m.renderOrder = -10; scene.add(this.m); }
  set(gfx, name, wx = 'nang') {
    const w = WX[wx] || WX.nang, t0 = TIMES[name], X = XAM[name], dem = name === 'toi', u = this.u, mx = (c, g, k) => new T3.Color(c).lerp(new T3.Color(g), k), sk = t0.sky.map((c, i) => mx(c, X[i], w.g)), t = { ...t0, sky: sk, sun: mx(t0.sun, X[1], w.g * .6), si: t0.si * w.s, hemi: [mx(t0.hemi[0], dem ? '#8f93cc' : '#dfe6ea', w.g * .8), mx(t0.hemi[1], dem ? '#6a5668' : '#b9b2a8', w.g * .7), t0.hemi[2] * w.h], fog: [mx(t0.fog[0], X[2], w.g), wx === 'suong' ? 9 : t0.fog[1] * w.f, wx === 'suong' ? 105 : t0.fog[2] * w.f], glow: dem ? t0.glow : t0.glow + w.gl, wet: w.wet * (dem ? 1 : .62), bloom: t0.bloom + (w.rain ? .1 : 0), tint: t0.tint };
    U.rain.value = w.rain; u.mu.value = w.g > .5 ? w.g : 0; u.a.value.set(t.sky[0]); u.b.value.set(t.sky[1]); u.c.value.set(t.sky[2]); u.sd.value.set(...t.dir).normalize(); gfx.sunDir.copy(u.sd.value); u.sc.value.set(t.sun).multiplyScalar(1 - w.g); u.night.value = name === 'toi' ? 1 : 0; gfx.sun.color.set(t.sun); gfx.sun.intensity = t.si; gfx.hemi.color.set(t.hemi[0]); gfx.hemi.groundColor.set(t.hemi[1]); gfx.hemi.intensity = t.hemi[2]; gfx.scene.fog.color.set(t.fog[0]); gfx.scene.fog.near = t.fog[1]; gfx.scene.fog.far = LO.fog = t.fog[2]; U.glow.value = t.glow; U.wet.value = t.wet; gfx.post.bloom = t.bloom; gfx.post.tint.set(...t.tint); }
}

// ---------- Xe cộ và người đi bộ ----------
class Traffic {
  constructor(city) { this.c = city; this.a = []; this.w = []; this.d = 'vua'; }
  // d: mật độ, h: hệ số theo mức đồ hoạ
  spawn(d = 'vua', h = 1) {
    this.d = MATDO[d] ? d : 'vua'; const D = MATDO[this.d], nA = D.a * h | 0, nW = D.w * h * (U.rain.value ? .6 : 1) | 0, RD = U.rain.value ? ['r4', 'r4', 'r3', 'r4', 'r0', 'r4', 'r7', 'r4', 'r2', 'r4'] : ['r0', 'r1', 'r2', 'r3', 'r0', 'r5', 'r7', 'r3', 'r1', 'r0', 'r6', 'r3', 'r0', 'r1'], tb = d === 'dong' ? 15 : 9; Au.hd = { vang: .4, vua: 1, dong: 3.2 }[this.d];
    const E = Object.values(Road.E); this.a = []; this.w = []; for (let i = 0; i < nA; i++) { let [a, b] = pick(E); if (Math.random() < .5) [a, b] = [b, a]; const big = i % tb === 0 ? (i % (tb * 3) ? 'car' : 'bus') : null, kind = big || (i % 47 === 5 && !U.rain.value ? 'r8' : RD[i % RD.length]), la = big ? 1.75 : D.lo + Math.random() * (D.hi - D.lo); this.a.push({ a, b, c: this.nxt(a, b, big), s: 10 + Math.random() * 44, v: 5, vm: big ? 5.5 : 6 + Math.random() * 3, kind, big: !!big, L: big === 'bus' ? 4.2 : big ? 2.6 : 1.2, lane: la, tl: la, ct: Math.random(), lr: 0, col: Math.random() * 8 | 0, x: 0, y: 0, z: 0, yaw: 0, roll: 0, hop: 0, wait: 0 }); } this.a.forEach(q => this.place(q));
    for (let i = 0; i < nW; i++) { const [a, b] = pick(E); if (M.mid && nj(a) + nj(b) === NN - 1) { continue; } const s = Math.random() < .5 ? -1 : 1; this.w.push({ a, b, s: 9 + Math.random() * 46, d: Math.random() < .5 ? -1 : 1, side: s * (RW + 1.0 + Math.random() * 1.5), v: Math.random() < .25 ? 0 : .9 + Math.random() * .6, kind: U.rain.value && i % 4 ? 'w3' : ['w0', 'w1', 'w2'][i % 3], col: Math.random() * 8 | 0, ph: Math.random() * 9, sc: .9 + Math.random() * .14, x: 0, z: 0, yaw: Math.random() * 6 }); }
  }
  nxt(a, b, big) { const o = Road.adj[b].filter(c => c !== a), st = o.filter(c => Road.turn(a, b, c) === 'straight'); if (big && st.length) return st[0]; return o.length ? pick(o) : a; }
  pt(a, b, s, lane) { const A = NP(a), d = Road.dir(a, b); return [A[0] + d[0] * s - d[1] * lane, A[1] + d[1] * s + d[0] * lane, Math.atan2(d[0], d[1])]; }
  place(q) {
    const R = 7.2; let x, z, yaw; if (q.s <= S - R) [x, z, yaw] = this.pt(q.a, q.b, q.s, q.lane); else { const p0 = this.pt(q.a, q.b, S - R, q.lane), p2 = this.pt(q.b, q.c, R, q.lane), t = (q.s - S + R) / (2 * R), p1 = [Road.dir(q.a, q.b)[0] ? p2[0] : p0[0], Road.dir(q.a, q.b)[0] ? p0[1] : p2[1]]; if (Road.turn(q.a, q.b, q.c) === 'straight') { p1[0] = (p0[0] + p2[0]) / 2; p1[1] = (p0[1] + p2[1]) / 2; } const u = 1 - t; x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0]; z = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]; yaw = p0[2] + angDiff(p2[2] - p0[2]) * smooth(0, 1, t); }
    if (q.lr) yaw -= clamp(q.lr / Math.max(q.v, 3), -.3, .3); const dy = angDiff(yaw - q.yaw); q.yaw = yaw; q.roll = q.big ? 0 : damp(q.roll, clamp(-dy * 7, -.35, .35), .1, 1); q.x = x; q.z = z; q.y = Road.h(x, z) + q.hop; const e = .8; q.pitch = Math.atan2(Road.h(x - Math.sin(yaw) * e, z - Math.cos(yaw) * e) - Road.h(x + Math.sin(yaw) * e, z + Math.cos(yaw) * e), 2 * e);
  }
  // đưa xe và người ở quá xa về lại gần người chơi để phố luôn đông
  settle(pl) { for (let i = 0; i < 420; i++) this.near(pl, 14); }
  near(pl, gan) {
    // phần lớn xe dồn về đúng con đường đang chạy và các ngã nối vào nó
    const D = MATDO[this.d], E = Object.values(Road.E), [pi, pj] = Road.near(pl.x, pl.z), doc = Math.abs(pl.x - nx(pi)) < Math.abs(pl.z - nx(pj)), T = E.filter(([a, b]) => doc ? ni(a) === pi && ni(b) === pi : nj(a) === pj && nj(b) === pj), spot = (r0, r1, lane) => { for (let i = 0; i < 10; i++) { let [a, b] = pick(T.length && Math.random() < (this.d === 'dong' ? .62 : .4) ? T : E); if (Math.random() < .5) [a, b] = [b, a]; const s = 10 + Math.random() * 42, p = this.pt(a, b, s, lane), d = Math.hypot(p[0] - pl.x, p[1] - pl.z); if (d > r0 && d < r1) return [a, b, s, p]; } return null; };
    for (let i = 0; i < (this.d === 'dong' ? 7 : 3); i++) { const q = pick(this.a); if (q && Math.hypot(q.x - pl.x, q.z - pl.z) > D.r) { const r = spot(gan || D.r * .62, D.r * .97, q.lane); if (r && !this.a.some(o => o !== q && Math.hypot(o.x - r[3][0], o.z - r[3][1]) < q.L + o.L + (this.d === 'dong' && !q.big && !o.big ? .1 : 1.6))) { [q.a, q.b, q.s] = r; q.c = this.nxt(q.a, q.b, q.big); q.yaw = r[3][2]; q.roll = 0; q.v = q.vm * .7; q.wait = 0; this.place(q); } }
      const w = pick(this.w); if (w && Math.hypot(w.x - pl.x, w.z - pl.z) > 105) { const r = spot(55, 100, w.side); if (r && !(M.mid && nj(r[0]) + nj(r[1]) === NN - 1)) { [w.a, w.b, w.s] = r; } } }
  }
  update(dt, pl) {
    if (pl) this.near(pl); const D = MATDO[this.d], dong = this.d === 'dong', LT = dong ? .7 : 1.0, O = new Map(), ok = (x, z) => (Math.floor(x / 16) + 64) * 256 + Math.floor(z / 16) + 64; for (const q of this.a) { const k = ok(q.x, q.z), l = O.get(k); l ? l.push(q) : O.set(k, [q]); } this.keu = 0;
    for (const q of this.a) {
      let v = q.vm, ket = 0; const fx = Math.sin(q.yaw), fz = Math.cos(q.yaw), K0 = ok(q.x, q.z), nb = []; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const l = O.get(K0 + i * 256 + j); if (l) for (const o of l) if (o !== q) nb.push(o); }
      if (LIGHTS.has(q.b) && q.s < S - 8.6 && q.s > S - 26 && this.c.light(q.b, Road.dir(q.a, q.b)[0] ? 0 : 1) !== 'g') { v = Math.min(v, Math.max(0, (S - 9.6 - q.s) * .9)); q.red = 1; } else q.red = 0;
      if (laRay() && nj(q.a) + nj(q.b) === 5 && q.s < S / 2 - 7 && q.s > 2 && this.c.chan(ni(q.a))) { v = Math.min(v, Math.max(0, (S / 2 - 8.6 - q.L - q.s) * .9)); q.red = 1; }
      // không lấn vào ngã tư đang có xe đứng
      if (q.s > S - 20 && q.s < S - 8.8 && !(q.gh > 0)) { const N = NP(q.b); for (const o of nb) if (o.v < 1.2 && Math.abs(o.x - N[0]) < 7 && Math.abs(o.z - N[1]) < 7) { v = Math.min(v, Math.max(0, (S - 9.6 - q.s) * .9)); break; } }
      const look = (x, z, L, pv) => { const dx = x - q.x, dz = z - q.z, f = dx * fx + dz * fz, s = Math.abs(dx * fz - dz * fx); const g = f - q.L - L; if (f > 0 && f < 13 && s < (q.big ? (dong ? 1.35 : 1.7) : LT) + (L > 2 ? .6 : 0)) { const w = Math.max(0, g * 1.1 + pv * .5); if (w < v) { v = w; ket = 1; return true; } } };
      if (q.wait >= (dong ? 4 : 2.4)) { q.gh = 3; q.wait = 0; } q.gh = Math.max(0, (q.gh || 0) - dt); q.ghost = q.gh > 0; if (!q.ghost) for (const o of nb) if (!o.ghost || o.v > 1) look(o.x, o.z, o.L, Math.cos(o.yaw - q.yaw) > .3 ? o.v : 0); if (pl && !(q.ghost && pl.v < 1.5)) { if (look(pl.x, pl.z, q.big ? 5.5 : 1.6, pl.v) && pl.v < 1.5 && q.wait > .7) this.keu++; }
      // xe máy lách sang chỗ trống khi bị chắn, thỉnh thoảng tự đổi làn
      if (!q.big && (q.ct -= dt) < 0 && q.s > 9 && q.s < S - 10) {
        q.ct = (dong ? .35 : .7) + Math.random() * 1.1; if (ket || Math.random() < .2) for (const d of Math.random() < .5 ? [-1, 1] : [1, -1]) {
          const nl = clamp(q.lane + d * (.75 + Math.random() * .6), D.lo, D.hi), off = nl - q.lane; if (Math.abs(off) < .3) continue; const hit = (x, z, L, w) => { const dx = x - q.x, dz = z - q.z, f = dx * fx + dz * fz, s = dz * fx - dx * fz; return f > -L - 1.6 && f < L + 4 && Math.abs(s - off) < w; };
          if (nb.some(o => hit(o.x, o.z, o.L, o.big ? 1.6 : .72)) || (pl && hit(pl.x, pl.z, 1.4, .95))) continue; q.tl = nl; break;
        }
      }
      if (!q.big) { const m = Math.max(q.wait > .5 ? .55 : 0, Math.min(1, q.v / 2)) * 1.25, w = clamp((q.tl - q.lane) * 2.5, -m, m); q.lr = damp(q.lr, w, 7, dt); q.lane += q.lr * dt; }
      q.v = damp(q.v, v, v < q.v ? 5 : 1.4, dt); if (q.v < .3 && !q.red) q.wait = Math.min(6.5, q.wait + dt); else q.wait = Math.max(0, q.wait - dt * 1.4); if (q.s > S - 7.2) q.v = Math.min(q.v, 6.5); q.s += q.v * dt; q.hop = Math.max(0, q.hop - dt * .8); if (q.s > S + 7.2) { q.s -= S; q.a = q.b; q.b = q.c; q.c = this.nxt(q.a, q.b, q.big); } this.place(q);
    }
    for (const w of this.w) { w.s += w.v * w.d * dt; if (w.s > S - 7.5 || w.s < 7.5) { w.d *= -1; w.s = clamp(w.s, 7.5, S - 7.5); } const [x, z, y] = this.pt(w.a, w.b, w.s, w.side); w.x = x; w.z = z; if (w.v) w.yaw = w.d > 0 ? y : y + Math.PI; w.mv = w.v ? 1 : 0; }
  }
}
