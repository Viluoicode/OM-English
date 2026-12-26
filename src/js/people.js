// people.js: xe máy, nhân vật (mọi hình đều dựng bằng mã)
'use strict';

// ---------- Xe số ----------
function bikeWheel(k, z, y = .29) {
  k.torus(0, y, z, .245, .05, '#1b1720', { ry: Math.PI / 2 }); k.torus(0, y, z, .205, .016, '#d9dde2', { ry: Math.PI / 2 });
  k.cyl(0, y - .06, z, .045, .045, .12, '#aab0b8', { rz: Math.PI / 2 });
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI; k.box(0, y - .005, z, .012, .01, .41, '#cfd4da', { rx: a }); }
}
function bikeFront(k, paint) { // phần xoay theo tay lái, gốc toạ độ ở cổ xe (0, .62, .5)
  k.at(0, -.62, -.5, 0, () => {
    bikeWheel(k, .72);
    for (const s of [-1, 1]) k.limb([s * .075, .29, .72], [s * .06, .74, .53], .024, .028, '#c9ced4');
    k.geo(new T3.TorusGeometry(.31, .06, 6, 12, 1.9), k.mat(0, .3, .72, 1.25, 1, 1, 0, Math.PI / 2, 0).multiply(new T3.Matrix4().makeRotationZ(.55)), paint);
    k.ball(0, .9, .52, .15, .13, .17, paint); k.ball(0, .905, .635, .095, .09, .07, '#fff3c4', { g: 2.4 }); k.torus(0, .905, .66, .092, .014, '#e8ecef');
    k.box(0, .985, .47, .16, .025, .1, '#26202c'); k.quad(0, 1.013, .47, .1, .06, '#bfe8d8', { rx: -Math.PI / 2, g: .8 });
    for (const s of [-1, 1]) {
      k.limb([0, .96, .47], [s * .22, 1.02, .42], .017, .017, '#c9ced4'); k.limb([s * .22, 1.02, .42], [s * .345, 1.0, .33], .026, .026, '#1f1a24');
      k.limb([s * .2, 1.02, .43], [s * .29, 1.24, .4], .008, .008, '#33303a', { cap: 0 }); k.ball(s * .3, 1.27, .4, .062, .045, .014, '#2a2630'); k.ball(s * .3, 1.27, .388, .052, .036, .008, '#cfe9f5');
      k.ball(s * .15, .87, .58, .035, .03, .03, '#ff9a1f', { g: 1 });
    }
  });
}
function bikeBody(k, paint, acc = '#fff6e0') {
  bikeWheel(k, -.62);
  // yếm trước cong
  for (const s of [-1, 1]) {
    const g = new T3.CylinderGeometry(.25, .15, .5, 10, 3, true, s > 0 ? .25 : Math.PI + 1.6, 1.25); const m = k.mat(s * .05, .6, .27, .95, 1, .95, -.26, 0, 0);
    k.geo(g, m, paint, { to: 'base2' });
  }
  k.limb([0, .84, .47], [0, .42, .2], .07, .085, paint); k.limb([0, .42, .2], [0, .46, -.25], .085, .1, paint);
  k.ball(0, .56, -.42, .135, .135, .42, paint); k.ball(0, .5, -.3, .12, .13, .22, paint); k.box(0, .52, -.42, .275, .03, .5, acc);
  k.ball(0, .3, -.02, .12, .12, .2, '#a9afb7'); k.cyl(0, .25, .12, .06, .06, .16, '#8d939c', { rx: Math.PI / 2 });
  // yên
  k.ball(0, .735, -.13, .135, .065, .24, '#2b2029'); k.ball(0, .75, -.5, .14, .065, .28, '#2b2029'); k.box(0, .69, -.33, .25, .05, .74, '#3a2c36');
  k.limb([.13, .27, -.05], [.15, .3, -.62], .03, .045, '#d3d7dc'); k.limb([.15, .3, -.62], [.15, .33, -.92], .052, .05, '#b9bec5');
  for (const s of [-1, 1]) { k.limb([s * .1, .56, -.52], [s * .085, .29, -.62], .022, .026, '#3a3640'); k.limb([s * .1, .2, .12], [s * .24, .2, .12], .018, .018, '#2a2630'); k.limb([s * .1, .3, -.38], [s * .23, .3, -.38], .018, .018, '#2a2630'); k.ball(s * .13, .6, -.8, .035, .03, .035, '#ff9a1f', { g: 1 }); }
  k.ball(0, .6, -.84, .09, .055, .05, '#e0261c', { g: 1.6 }); k.geo(new T3.TorusGeometry(.31, .055, 6, 12, 1.7), k.mat(0, .3, -.62, 1.25, 1, 1, 0, Math.PI / 2, 0).multiply(new T3.Matrix4().makeRotationZ(1.35)), paint);
  k.box(0, .3, -.95, .2, .14, .015, '#f6f3ea', { rx: .2 }); k.box(0, .33, -.96, .14, .02, .012, '#2b2029', { rx: .2 }); k.box(0, .38, -.945, .12, .02, .012, '#2b2029', { rx: .2 });
  for (const s of [-1, 1]) k.limb([s * .12, .72, -.55], [s * .1, .78, -.86], .014, .014, '#d3d7dc'); k.limb([-.1, .78, -.86], [.1, .78, -.86], .014, .014, '#d3d7dc');
}

// ---------- Người ----------
const SKIN = { a: '#f0bd98', b: '#e2a273', c: '#c98a58', d: '#a56a3f' };
function headKit(k, s) {
  // gốc: tâm đầu. Mặt nhìn về +z
  const sk = s.skin, h = s.hair || '#2a1a20', f = s.face || {};
  k.ball(0, 0, 0, .155 * (f.wide || 1), .175, .16, sk); k.ball(0, -.075, .025, .118 * (f.jaw || 1), .1, .118, sk); // sọ, hàm
  for (const x of [-1, 1]) { k.ball(x * .155 * (f.wide || 1), -.01, -.005, .026, .042, .03, shade(sk, .93)); }
  // mắt to, có tròng, có mí
  for (const x of [-1, 1]) {
    const ex = x * .06, ey = .008;
    k.ball(ex, ey, .133, .033, .038 * (f.eye || 1), .02, '#fffdf6'); k.ball(ex + x * -.004, ey - .002, .149, .0185, .024 * (f.eye || 1), .009, f.iris || '#2b1722'); k.ball(ex + .006, ey + .008, .157, .006, .007, .004, '#fff');
    k.limb([ex - .034, ey + .03 * (f.eye || 1) + (x < 0 ? 0 : .004), .136], [ex + .034, ey + .03 * (f.eye || 1) + (x < 0 ? .004 : 0), .136], .0055, .0055, '#2b1722', { seg: 5, cap: 0 });
    if (f.lash) k.limb([ex + x * .03, ey + .028, .138], [ex + x * .046, ey + .042, .125], .005, .002, '#2b1722', { seg: 5, cap: 0 });
    const b = f.brow || 1; k.limb([ex - x * .03, .068 - (f.angry || 0) - (f.buc ? .026 : 0), .15], [ex + x * .034, .074 + (f.raise || 0), .13], .009 * b, .006 * b, f.browC || h, { seg: 6 });
  }
  k.ball(0, -.03, .162, .021 * (f.nose || 1), .024 * (f.nose || 1), .025 * (f.nose || 1), shade(sk, .95)); k.ball(0, -.005, .15, .012, .03, .014, sk);
  // miệng cười
  const my = -.082; if (f.buc) { for (const x of [-1, 1]) k.limb([0, my + .008, .146], [x * .036, my - .014, .134], .0075, .006, f.lip || '#7a1f28', { seg: 6 }); } else { k.ball(0, my, .127, .045, .022 * (f.smile || 1), .018, '#7a1f28'); k.ball(0, my + .009, .139, .037, .0085, .008, '#fff'); } if (f.lip && !f.buc) { k.ball(0, my - .016, .137, .032, .0085, .009, f.lip); k.ball(0, my + .021, .137, .032, .007, .009, f.lip); }
  if (f.blush) for (const x of [-1, 1]) k.ball(x * .092, -.043, .115, .024, .016, .014, f.blush);
  if (f.stache) { for (const x of [-1, 1]) k.ball(x * .032, -.056, .152, .04, .014, .016, f.stache, { rz: x * -.3 }); }
  if (f.beard) { k.ball(0, -.125, .06, .115, .085, .1, f.beard); for (const x of [-1, 1]) k.ball(x * .1, -.07, .045, .05, .075, .08, f.beard); k.ball(0, my, .148, .042, .018, .014, '#7a1f28'); k.ball(0, my + .008, .157, .034, .007, .007, '#fff'); for (const x of [-1, 1]) k.ball(x * .03, -.056, .158, .04, .015, .016, f.beard, { rz: x * -.25 }); }
  if (f.glass) for (const x of [-1, 1]) { k.torus(x * .06, .005, .158, .043, .0055, f.glass, { ts: 16 }); k.limb([x * .102, .012, .15], [x * .155, .012, 0], .004, .004, f.glass, { cap: 0, seg: 5 }); }
  if (f.glass) k.limb([-.018, .01, .164], [.018, .01, .164], .004, .004, f.glass, { cap: 0, seg: 5 });
  if (f.shade) { for (const x of [-1, 1]) k.ball(x * .058, .005, .146, .048, .034, .022, '#1a1420'); k.box(0, .014, .152, .1, .012, .02, '#1a1420'); for (const x of [-1, 1]) k.limb([x * .1, .012, .14], [x * .155, .012, 0], .006, .006, '#1a1420', { cap: 0, seg: 5 }); }
  if (s.hairFn) s.hairFn(k, h);
}
function cap(k, h, o = 1) { k.geo(new T3.SphereGeometry(1, 16, 9, 0, TAU, 0, 1.75), k.mat(0, .022, -.022, .172 * o, .182 * o, .176 * o, -.32), h); }
function helmet(k, c, c2) {
  k.geo(new T3.SphereGeometry(1, 18, 9, 0, TAU, 0, 1.5), k.mat(0, .04, -.012, .2, .19, .21, -.1), c); k.geo(new T3.TorusGeometry(.196, .012, 6, 22), k.mat(0, .055, -.01, 1, 1.05, 1, Math.PI / 2 - .1), c2);
  k.geo(new T3.SphereGeometry(1, 16, 3, 0, Math.PI, 1.4, .2), k.mat(0, .05, .03, .2, .1, .3, .1), c2); k.geo(new T3.TorusGeometry(1, .07, 5, 22, Math.PI), k.mat(0, .04, -.012, .205, .188, .5, -.1, Math.PI / 2, 0), c2);
  for (const x of [-1, 1]) k.limb([x * .165, .03, .02], [x * .07, -.155, .06], .006, .006, '#2a2028', { cap: 0, seg: 5 }); k.ball(0, -.168, .065, .045, .01, .012, '#2a2028');
}
// Các khớp theo tư thế. x đối xứng, z về trước
const POSE = {
  drive: { hip: [0, .86, -.12], chest: [0, 1.24, -.06], neck: [0, 1.4, -.03], knee: [.17, .72, .27], foot: [.2, .24, .13], sh: [.19, 1.33, -.05], el: [.31, 1.1, .12], hand: [.31, 1.02, .34] },
  ride: { hip: [0, .87, -.52], chest: [0, 1.25, -.5], neck: [0, 1.41, -.48], knee: [.25, .74, -.16], foot: [.25, .34, -.36], sh: [.18, 1.34, -.5], el: [.26, 1.1, -.4], hand: [.17, 1.04, -.2] },
  stand: { hip: [0, .88, 0], chest: [0, 1.27, 0], neck: [0, 1.44, .01], knee: [.09, .48, .02], foot: [.1, .07, 0], sh: [.19, 1.37, 0], el: [.27, 1.12, -.02], hand: [.25, .9, .1] },
  sit: { hip: [0, .46, 0], chest: [0, .84, .02], neck: [0, 1.0, .04], knee: [.12, .46, .36], foot: [.13, .07, .34], sh: [.18, .93, .02], el: [.25, .7, .12], hand: [.13, .62, .32] }
};
const mx = (p, s) => [p[0] * s, p[1], p[2]], mid = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
function bodyKit(k, s, P, skipArmR) {
  const w = s.w || 1, sk = s.skin, top = s.top, pant = s.pant;
  // thân: hông, bụng, ngực
  k.ball(P.hip[0], P.hip[1], P.hip[2], .145 * w, .12, .13 * w, s.dress || pant); k.limb(P.hip, P.chest, .155 * w, .16 * w, top, { seg: 16, cap: 0 });
  k.ball(P.chest[0], P.chest[1] + .03, P.chest[2], .175 * w, .13, .125 * (s.w || 1), top); k.limb(mid(P.chest, P.neck, .7), [P.neck[0], P.neck[1] + .05, P.neck[2]], .055, .05, sk);
  if (s.belly) k.ball(P.chest[0], lerp(P.hip[1], P.chest[1], .45), P.chest[2] + .06, .15 * w, .16, .14, top);
  for (const x of [-1, 1]) {
    const kn = mx(P.knee, x), ft = mx(P.foot, x), h = [x * .075, P.hip[1], P.hip[2]];
    k.limb(h, kn, .085 * w, .064, s.dress || pant, { seg: 11 });
    if (s.dress || s.short) k.limb(kn, [ft[0], ft[1] + .04, ft[2]], .054, .038, sk, { seg: 10 }); else k.limb(kn, [ft[0], ft[1] + .05, ft[2]], .064, .05, pant, { seg: 10 });
    k.ball(ft[0], ft[1], ft[2] + .055, .05, .042, .11, s.shoe || '#3a2630'); if (s.sandal) k.ball(ft[0], ft[1] + .02, ft[2] + .04, .042, .035, .085, sk);
  }
  const arm = (kk, x, sh, el, ha) => {
    kk.ball(...sh, .062 * w, .062, .06, top, { low: 1 }); const L = s.sleeve ?? 1;
    if (L > .5) { kk.limb(sh, el, .056 * w, .048, top); kk.limb(el, mid(el, ha, .82), .046, .037, top); kk.limb(mid(el, ha, .8), ha, .03, .03, sk); }
    else { kk.limb(sh, mid(sh, el, .1 + L), .06 * w, .06, top); kk.limb(mid(sh, el, L), el, .044, .04, sk); kk.limb(el, ha, .04, .03, sk); if (s.tattoo) for (let i = 1; i < 5; i++) kk.torus(...mid(el, ha, i * .17), .042 - i * .002, .006, '#2f5a73', { rx: Math.PI / 2, ts: 10 }); }
    kk.ball(ha[0], ha[1], ha[2], .042, .038, .046, s.glove || sk); kk.ball(ha[0] - x * .03, ha[1] + .015, ha[2] + .02, .014, .014, .028, s.glove || sk, { low: 1 });
  };
  arm(k, -1, mx(P.sh, -1), mx(P.el, -1), mx(P.hand, -1)); if (!skipArmR) arm(k, 1, P.sh, P.el, P.hand);
  if (s.extra) s.extra(k, P); return arm;
}

const PAX = {
  emma: {
    skin: SKIN.a, hair: '#f0c14e', top: '#ffd34a', dress: '#ffd34a', sleeve: .25, shoe: '#fff4e2', helmet: ['#ff6f61', '#fff1d0'], face: { lash: 1, lip: '#d6486a', blush: '#ffab94', iris: '#2a7fb8', brow: .8, eye: 1.1 },
    hairFn(k, h) { cap(k, h); for (const x of [-1, 1]) { k.ball(x * .14, -.03, .02, .035, .1, .05, h); } k.ball(.0, .1, .12, .12, .04, .045, h, { rz: .15 }); k.limb([0, .06, -.17], [.02, -.13, -.24], .06, .05, h); k.limb([.02, -.13, -.24], [.05, -.3, -.2], .05, .012, h); k.torus(0, .05, -.18, .04, .018, '#ff5f6d', { rx: .6 }); },
    extra(k, P) { const z = P.chest[2], y = P.chest[1]; k.ball(0, y - .05, z - .2, .16, .2, .1, '#2f9c8f'); k.ball(0, y - .12, z - .28, .11, .09, .05, '#ff8a5c'); for (const x of [-1, 1]) k.limb([x * .11, y + .13, z + .03], [x * .13, y - .12, z + .1], .018, .018, '#23756c'); k.box(0, y - .1, z + .13, .13, .085, .06, '#2a2630'); k.cyl(0, y - .085, z + .19, .032, .032, .05, '#4a4654', { rx: Math.PI / 2 }); k.ball(0, y - .057, z + .215, .024, .024, .01, '#8fd6f2'); }
  },
  brown: {
    skin: '#f3c3a4', hair: '#f4f1ea', top: '#8b5a3c', pant: '#5d6b52', shoe: '#5a3322', belly: 1, w: 1.08, helmet: ['#2f5d50', '#e8d9b0'], face: { glass: '#3a2a2a', stache: '#f7f4ee', browC: '#f4f1ea', brow: 1.5, nose: 1.25, wide: 1.03, iris: '#4d6a55', blush: '#f4a48c' },
    hairFn(k, h) { for (const x of [-1, 1]) { k.ball(x * .145, .02, -.04, .045, .08, .08, h); } k.ball(0, 0, -.12, .13, .1, .07, h); k.ball(0, .16, -.03, .09, .03, .09, h); },
    extra(k, P) { const z = P.chest[2], y = P.chest[1]; k.ball(0, y + .02, z + .1, .055, .14, .045, '#fff8ea'); for (const x of [-1, 1]) k.ball(x * .035, y + .13, z + .125, .035, .024, .018, '#c62f2f', { rz: x * .3 }); k.ball(0, y + .13, z + .135, .014, .014, .012, '#8f1f1f'); for (let i = 0; i < 3; i++) k.ball(.045, y - .04 - i * .07, z + .165 + (i === 1 ? .015 : 0), .011, .011, .008, '#f0d58a'); }
  },
  kenji: {
    skin: '#ecc09a', hair: '#1d1822', top: '#2f3f66', pant: '#26324f', shoe: '#1c1720', helmet: ['#f4f4f0', '#2f3f66'], w: .96, face: { browC: '#1d1822', brow: 1.1, angry: .006, raise: .01, smile: .75, jaw: .95 },
    hairFn(k, h) { cap(k, h, 1.02); k.ball(-.03, .125, .1, .13, .045, .06, h, { rz: .25 }); k.ball(.08, .1, .11, .06, .03, .04, h, { rz: -.5 }); },
    extra(k, P) { const z = P.chest[2], y = P.chest[1]; k.ball(0, y + .03, z + .092, .05, .13, .045, '#ffffff'); k.limb([0, y + .11, z + .135], [.04, y - .02, z + .16], .016, .026, '#e23b2e'); k.limb([.04, y - .02, z + .16], [.13, y + .03, z + .17], .026, .02, '#e23b2e'); for (const x of [-1, 1]) k.limb([x * .035, y + .14, z + .1], [x * .055, y - .06, z + .14], .02, .012, '#22304f'); }
  },
  sofia: {
    skin: SKIN.c, hair: '#4b2418', top: '#1f8f63', pant: '#1f8f63', sleeve: .3, shoe: '#f2b233', w: 1.02, helmet: ['#f2b233', '#7a2f8f'], face: { lash: 1, lip: '#d7263d', brow: .95, eye: 1.08, iris: '#5a3216', blush: '#e08a6a' },
    hairFn(k, h) { cap(k, h, 1.08); const r = Rng(4); for (let i = 0; i < 26; i++) { const a = r() * Math.PI + Math.PI, y = r() * .4 - .24; if (k.hat && y > -.06) continue; k.ball(Math.cos(a + .0) * (.17 + r() * .05), y, Math.sin(a) * (.14 + r() * .05) + .03, .065 + r() * .025, null, null, i % 3 ? h : '#6a3524', { low: 1 }); } if (!k.hat) k.ball(-.08, .13, .1, .08, .05, .05, h, { low: 1 }); if (!k.hat) k.ball(.07, .14, .095, .08, .05, .05, h, { low: 1 }); },
    extra(k, P) { const z = P.chest[2], y = P.chest[1]; for (const x of [-1, 1]) { k.torus(x * .165, P.neck[1] + .1, P.neck[2] + .02, .03, .007, '#ffd23b', { ts: 14 }); } k.limb([0, P.hip[1] + .06, P.hip[2] + .1], [0, P.hip[1] + .06, P.hip[2] + .14], .03, .02, '#ffd23b'); k.torus(0, P.hip[1] + .06, P.hip[2], .14, .02, '#f2b233', { rx: Math.PI / 2 }); k.torus(0, y + .1, z + .05, .085, .014, '#e8483a', { rx: 1.1 }); }
  },
  jack: {
    skin: '#e6a77c', hair: '#b5522b', top: '#e9e4d6', pant: '#7b6a4a', short: 1, sleeve: .02, tattoo: 1, shoe: '#6b4630', w: 1.14, helmet: ['#23212b', '#ff5a36'], face: { beard: '#b5522b', brow: 1.4, nose: 1.15, wide: 1.04, iris: '#3f7f5a' },
    hairFn(k, h) { cap(k, h, 1.03); k.geo(new T3.TorusGeometry(.168, .028, 7, 20), k.mat(0, .075, -.01, 1, 1.02, 1, Math.PI / 2 - .12), '#d8362b'); k.ball(.02, .04, -.2, .035, .03, .03, '#d8362b'); k.limb([.02, .04, -.2], [.06, -.08, -.23], .022, .01, '#d8362b'); },
    extra(k, P) { const z = P.chest[2], y = P.chest[1]; k.ball(0, y + .02, z - .24, .2, .3, .14, '#c65a2a'); k.limb([-.2, y + .27, z - .26], [.2, y + .27, z - .26], .07, .07, '#4b7a4d'); k.ball(0, y - .1, z - .36, .14, .12, .06, '#8d3b1c'); for (const x of [-1, 1]) k.limb([x * .12, y + .14, z + .04], [x * .15, y - .14, z + .08], .024, .024, '#8d3b1c'); k.torus(0, y + .06, z + .06, .09, .007, '#3a2a2a', { rx: 1 }); k.ball(0, y + .0, z + .145, .018, .026, .01, '#fff3d6'); }
  },
  priya: {
    skin: '#b87a4c', hair: '#1c1318', top: '#8a4fc0', dress: '#8a4fc0', sleeve: .6, shoe: '#d9a13a', w: .97, helmet: ['#ff8fb8', '#fff1d0'], face: { lash: 1, lip: '#b3304a', brow: 1.05, eye: 1.1, iris: '#3a2016', glass: '#6a2f2a' },
    hairFn(k, h) { cap(k, h, 1.05); for (const x of [-1, 1]) { k.limb([x * .145, .02, -.02], [x * .16, -.2, 0], .055, .05, h); k.limb([x * .16, -.2, 0], [x * .13, -.36, .03], .05, .02, h); } k.ball(0, -.14, -.12, .15, .2, .07, h); k.ball(0, .068, .158, .009, .009, .005, '#d7263d'); },
    extra(k, P) { const z = P.chest[2], y = P.chest[1], X = -P.hip[0] - .24, hy = P.hip[1] + .02, hz = P.hip[2] + .03; k.torus(0, y + .11, z + .045, .1, .016, '#f2c14a', { rx: 1.1 }); k.limb([.12, y + .14, z + .08], [.02, y - .03, z + .165], .016, .016, '#a81f2a'); k.limb([.02, y - .03, z + .165], [-.13, hy + .16, hz + .13], .016, .016, '#a81f2a'); k.limb([-.13, hy + .16, hz + .13], [X, hy + .12, hz + .02], .016, .016, '#a81f2a'); k.box(X, hy - .1, hz, .11, .2, .28, '#dc3340'); k.box(X, hy + .03, hz, .13, .08, .3, '#a81f2a'); k.ball(X - .066, hy + .03, hz, .012, .022, .022, '#ffd34a'); }
  },
  olu: {
    skin: '#74452c', hair: '#17110f', top: '#f07a1e', pant: '#f07a1e', shoe: '#f4f4f0', w: 1.12, helmet: ['#2f8f5a', '#ffffff'], face: { beard: '#17110f', brow: 1.35, nose: 1.2, wide: 1.03, iris: '#2b1722' },
    hairFn(k, h) { cap(k, h, .99); },
    extra(k, P) { const z = P.chest[2], y = P.chest[1]; k.limb([0, y + .13, z + .11], [0, y - .16, z + .15], .009, .009, '#ffffff', { cap: 0 }); for (const x of [-1, 1]) { k.limb([x * .15, y + .13, z + .06], [x * .16, y - .15, z + .08], .012, .012, '#ffffff', { cap: 0 }); k.limb([x * .06, y + .16, z + .06], [0, y, z + .145], .007, .007, '#2a2028', { cap: 0 }); } k.torus(0, y - .02, z + .15, .02, .008, '#ffd34a', { ts: 10 }); // còi
      const X = -P.el[0] - .06, Y = P.el[1] - .07, Q = P.el[2] + .05; k.ball(X, Y, Q, .125, .125, .125, '#fbfbf6'); for (const [a, b] of [[0, 0], [1.25, .5], [-1.25, .5], [2.5, .2], [-2.5, .2], [.6, -.8], [-.6, -.8], [0, 1.3]]) k.ball(X + Math.sin(a) * Math.cos(b) * .1, Y + Math.sin(b) * .1, Q + Math.cos(a) * Math.cos(b) * .1, .036, .036, .036, '#1c1820', { low: 1 }); }
  },
  marie: {
    skin: SKIN.a, hair: '#b9bcc4', top: '#c8202f', pant: '#2a2d3a', shoe: '#1c1720', w: .98, helmet: ['#f4f0e4', '#c8202f'], face: { lash: 1, lip: '#c01f35', brow: .9, iris: '#4f7f8a', blush: '#f2a08c', eye: 1.02, browC: '#7f828c' },
    hairFn(k, h) { cap(k, h, 1.05); for (const x of [-1, 1]) k.ball(x * .148, -.06, .01, .045, .12, .085, h); k.ball(0, -.06, -.11, .14, .13, .08, h); if (!k.hat) { k.ball(.03, .165, -.02, .19, .05, .185, '#22202a', { rz: -.16 }); k.limb([.04, .2, -.02], [.05, .24, -.02], .012, .008, '#22202a'); } },
    extra(k, P) { const z = P.chest[2], y = P.chest[1]; k.torus(0, P.neck[1] + .01, P.neck[2] + .015, .085, .03, '#f4f0e4', { rx: 1.45 }); for (const x of [-1, 1]) k.limb([x * .09, y + .15, z + .05], [x * .1, y - .04, z + .15], .014, .014, '#2a2028'); k.box(0, y - .13, z + .18, .24, .15, .1, '#23212b'); k.box(0, y + .02, z + .18, .09, .045, .08, '#23212b'); k.cyl(0, y - .125, z + .28, .062, .068, .14, '#3a3844', { rx: Math.PI / 2 }); k.torus(0, y - .055, z + .35, .058, .01, '#d9d4c4', { ts: 16 }); k.ball(0, y - .055, z + .345, .05, .05, .012, '#7fc6ee'); k.ball(.09, y + .025, z + .18, .018, .01, .018, '#dc3340', { low: 1 }); for (let i = 0; i < 2; i++) k.ball(0, y - .27 - i * .06, z + .15, .012, .012, .008, '#f0d58a'); }
  }
};
const driverSpec = (o = {}) => ({
  skin: SKIN.b, hair: '#1d1520', top: o.jacket || '#f4a51c', pant: '#39527e', shoe: '#7a4a2c', sandal: 1, helmet: [o.helmet || '#e23b2e', '#fff3d6'], face: { brow: 1.25, stache: '#1d1520', browC: '#1d1520', nose: 1.1 },
  hairFn(k, h) { cap(k, h); for (const x of [-1, 1]) k.ball(x * .148, -.02, .02, .018, .05, .03, h); },
  extra(k, P) { const z = P.chest[2], y = P.chest[1]; k.torus(0, P.neck[1] + .02, P.neck[2] + .015, .082, .036, '#f7f4ee', { rx: 1.45 }); k.torus(0, P.neck[1] - .002, P.neck[2] + .02, .098, .016, '#1f2430', { rx: 1.45 }); k.limb([-.05, y + .11, z + .1], [-.07, y - .07, z + .14], .035, .03, '#f7f4ee'); for (let i = 0; i < 3; i++) k.box(-.062, y + .06 - i * .06, z + .127 + i * .004, .075, .014, .05, '#1f2430'); k.torus(0, y - .06, z, .158, .016, '#fff3d6', { rx: Math.PI / 2 }); k.torus(0, y - .1, z, .156, .01, '#e23b2e', { rx: Math.PI / 2 }); k.box(0, y - .01, z - .13, .22, .16, .012, '#fff3d6'); k.box(0, y + .04, z - .137, .16, .03, .01, '#e23b2e'); k.box(0, y + .1, z - .137, .16, .02, .01, '#e23b2e'); }
});

// Người có khớp: thân tĩnh, đầu xoay, tay phải vẫy
class Person {
  constructor(spec, pose, mats, withHelmet) {
    this.g = new T3.Group(); this.P = POSE[pose]; const P = this.P;
    const b = new Kit(), arm = bodyKit(b, spec, P, true); this.body = b.build(mats); this.g.add(this.body);
    const h = new Kit(); h.hat = withHelmet; headKit(h, { ...spec, hairFn: spec.hairFn }); if (withHelmet) helmet(h, ...spec.helmet); this.head = h.build(mats); this.head.position.set(P.neck[0], P.neck[1] + .185, P.neck[2] + .015); this.g.add(this.head);
    const a = new Kit(), S = P.sh, loc = p => [p[0] - S[0], p[1] - S[1], p[2] - S[2]]; arm(a, 1, [0, 0, 0], loc(P.el), loc(P.hand)); this.arm = a.build(mats); this.arm.position.set(...S); this.g.add(this.arm);
    this.look = 0; this.lookX = 0; this.wave = 0; this.t = Math.random() * 9; this.talk = 0; this.nod = 0;
  }
  update(dt) {
    this.t += dt; const s = Math.sin(this.t * 1.9); this.body.scale.y = 1 + s * .004;
    const tk = this.talk > 0 ? 1 : 0; this.talk = Math.max(0, this.talk - dt); this.nod = Math.max(0, this.nod - dt);
    this.head.rotation.y = damp(this.head.rotation.y, this.look + (tk ? Math.sin(this.t * 2.3) * .12 : 0), 7, dt);
    this.head.rotation.x = damp(this.head.rotation.x, this.lookX + (tk ? Math.sin(this.t * 9) * .05 : 0) + (this.nod > 0 ? Math.sin(this.t * 14) * .16 : 0), 12, dt); this.head.rotation.z = damp(this.head.rotation.z, tk ? Math.sin(this.t * 3.1) * .07 : 0, 7, dt);
    const w = this.wave > 0 ? 1 : 0; this.wave = Math.max(0, this.wave - dt); this.arm.rotation.z = damp(this.arm.rotation.z, w ? 2.35 + Math.sin(this.t * 11) * .3 : 0, 9, dt); this.arm.rotation.x = damp(this.arm.rotation.x, tk && !w ? -.35 + Math.sin(this.t * 5) * .2 : 0, 7, dt);
  }
  dispose() { this.g.traverse(o => o.geometry?.dispose()); this.g.removeFromParent(); }
}

// ---------- Khuôn cho đám đông (nhân bản hàng loạt) ----------
function crowdWalker(k, o = {}) {
  const T = -1; // -1: nhuộm màu áo riêng
  const L = (l, fn) => { k.limb0 = l; fn(); k.limb0 = null; }, to = 'crowd', q = { to, seg: 7 };
  for (const x of [-1, 1]) {
    L([.86, x * .5], () => { k.limb([x * .08, .86, 0], [x * .085, .08, 0], .075, .05, '#3d4763', q); k.ball(x * .085, .05, .05, .05, .04, .1, '#40282c', { to, low: 1 }); });
    L([1.34, -x * .42], () => { k.limb([x * .2, 1.34, 0], [x * .27, 1.1, 0], .055, .045, '#fff', { ...q, g: T }); k.limb([x * .27, 1.1, 0], [x * .26, .88, .08], .036, .034, '#dba277', q); });
  }
  k.limb([0, .88, 0], [0, 1.3, 0], .13, .155, '#fff', { ...q, seg: 10, g: T }); k.ball(0, 1.6, .01, .145, .165, .15, '#dba277', { to, low: 1 }); k.limb([0, 1.38, 0], [0, 1.48, 0], .05, .05, '#dba277', q);
  if (o.non) { k.geo(new T3.ConeGeometry(.32, .2, 18), k.mat(0, 1.76, 0, 1, 1, 1), '#ecd9a0', { to }); }
  else { k.geo(new T3.SphereGeometry(1, 10, 7, 0, TAU, 0, 1.8), k.mat(0, 1.625, -.025, .16, .17, .16, -.35), '#241a20', { to }); if (o.long) k.ball(0, 1.47, -.1, .12, .2, .06, '#241a20', { to, low: 1 }); }
  for (const x of [-1, 1]) k.ball(x * .05, 1.61, .145, .016, .022, .01, '#241a20', { to, low: 1 });
  if (o.du) { k.limb([.2, 1, .12], [.12, 2.12, .06], .012, .012, '#4a4654', { to, cap: 0 }); k.geo(new T3.ConeGeometry(.72, .3, 10), k.mat(.12, 2.1, .06, 1, 1, 1), '#fff', { to, g: T }); }
}
function crowdRider(k, o = {}) {
  const to = 'crowd', T = -1, k2 = new Kit(); k2.m = k.m.clone();
  bikeBody(k2, '#ffffff'); k2.at(0, .62, .5, 0, () => bikeFront(k2, '#ffffff'));
  const s = { skin: SKIN.b, top: o.top || '#f4efe2', pant: o.pant || '#39415c', shoe: '#3a2630', sleeve: o.sleeve ?? 1 };
  bodyKit(k2, s, POSE.drive); k2.at(0, 1.585, -.015, 0, () => { headKit(k2, { ...s, hairFn: cap, hair: '#241a20', face: o.mask ? { shade: 1 } : {} }); helmet(k2, '#ffffff', '#3a3440'); if (o.mask) k2.ball(0, -.07, .09, .105, .07, .085, '#9fd0e8'); });
  if (o.cargo) { k2.box(0, .8, -.72, .62, .55, .5, '#caa26a'); k2.box(0, 1.35, -.72, .5, .3, .42, '#e0c088'); k2.box(0, .98, -.72, .64, .05, .52, '#a33a2a'); }
  if (o.poncho) aoMua(k2, '#ffffff');
  if (o.kid) { k2.limb([0, .8, .12], [0, 1.08, .14], .1, .11, '#ffcf4d'); k2.ball(0, 1.24, .15, .115, .125, .12, SKIN.b); k2.ball(0, 1.28, .13, .13, .12, .135, '#e23b5a'); for (const x of [-1, 1]) { k2.limb([x * .1, 1.03, .16], [x * .15, .98, .36], .035, .03, '#ffcf4d'); k2.limb([x * .06, .8, .16], [x * .13, .58, .28], .045, .04, '#3f6fa3'); } }
  if (o.hoa) { for (const x of [-1, 1]) { k2.cyl(x * .42, .5, -.6, .2, .3, .5, '#c98a4a', { seg: 9 }); } k2.box(0, .78, -.68, 1, .06, .5, '#8a5a34'); const c = ['#ff4f6d', '#ffd23b', '#ff8ac0', '#fff0f4', '#ff7a2e', '#b56be0']; for (let i = 0; i < 26; i++) { const a = i * 2.4, q = Math.sqrt(i / 26); k2.ball(Math.cos(a) * q * .62, 1.12 + (1 - q) * .5, -.72 + Math.sin(a) * q * .34, .14, .13, .14, i % 4 ? c[i % 6] : '#4d9a3c', { low: 1 }); } }
  if (o.thung) { k2.box(0, .8, -.68, .62, .62, .6, o.thung); k2.box(0, 1.42, -.68, .66, .06, .64, '#2a2630'); k2.box(0, 1.0, -.985, .44, .22, .02, '#fff6e2'); }
  if (o.bong) { const c = ['#e8483a', '#2e9ccc', '#ffd23b', '#ff8ac0', '#3fae6a', '#b56be0']; k2.limb([0, .8, -.75], [0, 1.9, -.8], .02, .02, '#8a5a34'); for (let i = 0; i < 22; i++) { const a = i * 2.4, q = Math.sqrt((i + .5) / 22); k2.ball(Math.cos(a) * q * .85, 2.55 + Math.sin(i * 1.7) * .5, -.85 + Math.sin(a) * q * .7, .25, .3, .25, c[i % 6]); } }
  if (o.pax) { bodyKit(k2, { ...s, top: o.pax, sleeve: .3 }, POSE.ride); k2.at(0, 1.6, -.465, 0, () => { headKit(k2, { ...s, hairFn: cap, hair: '#2d1b1b', face: {} }); helmet(k2, '#ffe9a8', '#7a4a4a'); }); }
  // chuyển sang nhóm đám đông; khối màu trắng tinh thành màu sơn riêng
  const b = k.bucket('crowd');
  for (const n in k2.b) { const a = k2.b[n], base = b.p.length / 3; for (const c of ['p', 'n', 'c', 'u', 'l']) for (const v of a[c]) b[c].push(v); for (let i = 0; i < a.g.length; i++) b.g.push(a.c[i * 3] > .995 && a.c[i * 3 + 1] > .995 && a.c[i * 3 + 2] > .995 ? -1 : a.g[i]); for (const i of a.i) b.i.push(i + base); }
}
function aoMua(k, c, o = {}) { k.prism(0, .8, .07, .84, .62, 1.16, .38, .28, c, o); k.box(0, .92, -.62, .62, .05, .5, c, { ...o, rx: -.45 }); k.torus(0, 1.42, -.03, .13, .05, c, { ...o, rx: Math.PI / 2 }); }
// xe máy ở xa: ít tam giác, đủ dáng
function crowdRiderLo(k) {
  const o = { to: 'crowd' }, T = { to: 'crowd', g: -1 }; for (const z of [.72, -.62]) k.cyl(0, .23, z, .29, .29, .12, '#1b1720', { ...o, rz: Math.PI / 2, seg: 8 }); k.box(0, .4, -.42, .26, .32, .9, '#fff', T); k.box(0, .4, .42, .2, .5, .2, '#fff', { ...T, rx: -.3 }); k.box(0, .7, -.32, .26, .08, .76, '#2b2029', o); k.box(0, .82, .52, .26, .2, .24, '#fff', T); k.box(0, .85, .65, .14, .12, .06, '#fff3c4', { ...o, g: 2 });
  k.prism(0, .78, -.1, .36, .58, .28, .4, .24, '#e8dfcc', o); for (const x of [-1, 1]) { k.box(x * .18, .5, .1, .15, .32, .5, '#39415c', o); k.box(x * .3, 1.06, .14, .1, .1, .5, '#e8dfcc', o); } k.ball(0, 1.6, -.02, .2, .22, .21, '#fff', T); k.box(0, 1.46, .14, .2, .16, .06, '#dba277', o); k.box(0, .55, -.9, .16, .08, .04, '#e0261c', { ...o, g: 1.6 });
}
function crowdCar(k, bus) {
  const to = 'crowd', T = { to, g: -1 };
  if (bus) { k.box(0, .45, 0, 2.3, 2.3, 7.4, '#fff', T); k.box(0, 1.35, .1, 2.34, .85, 6.9, '#23303f', { to }); k.box(0, 1.3, 3.66, 2.0, 1.0, .1, '#2c3d4f', { to }); k.box(0, .95, 0, 2.36, .16, 7.44, '#fff3d0', { to }); k.box(0, 2.35, 3.68, 1.5, .28, .08, '#ffd34a', { to, g: 1.4 }); for (let i = -3; i < 4; i++) k.box(0, 1.35, i * 1, 2.37, .85, .09, '#fff', T); k.box(0, 2.75, -.6, 1.5, .22, 2.4, '#e8e4da', { to }); k.box(0, 1.45, -3.7, 1.8, .85, .08, '#2c3d4f', { to }); k.box(0, .62, -3.71, 1.9, .5, .06, '#fff3d0', { to }); k.box(.75, .5, -3.73, .5, .16, .05, '#4a4654', { to }); }
  else { k.prism(0, .35, 0, 1.75, .5, 4.1, 1.68, 3.95, '#fff', T); k.prism(0, .85, -.2, 1.62, .62, 2.5, 1.25, 1.5, '#22303f', { to }); k.box(0, 1.45, -.2, 1.27, .05, 1.52, '#fff', T); for (const x of [-1, 1]) for (const z of [-.2]) k.limb([x * .72, .9, z], [x * .62, 1.45, z], .035, .035, '#fff', { ...T, cap: 0 }); k.box(0, 1.5, -.2, .5, .16, .22, '#ffd34a', { to, g: 1.8 }); }
  const L = bus ? 3.72 : 2.05, W = bus ? 1.0 : .7; for (const x of [-1, 1]) { k.ball(x * W * .85, bus ? .75 : .62, L, .16, .11, .06, '#fff6cf', { to, g: 3 }); k.box(x * W * .85, bus ? .7 : .55, -L, .28, .14, .06, '#d8231c', { to, g: 1.8 }); for (const z of [-1, 1]) { k.cyl(x * W * 1.13, .33 - .11, z * L * .63, .33, .33, .22, '#1c1820', { to, rz: Math.PI / 2, seg: 14 }); k.cyl(x * W * 1.24, .33 - .02, z * L * .63, .17, .17, .06, '#cfd4da', { to, rz: Math.PI / 2, seg: 10 }); } } k.box(0, .3, L, bus ? 2.2 : 1.6, .2, .12, '#4a4654', { to }); k.box(0, .3, -L, bus ? 2.2 : 1.6, .2, .12, '#4a4654', { to }); k.box(0, .5, L + .07, .5, .13, .02, '#f6f3ea', { to });
}
