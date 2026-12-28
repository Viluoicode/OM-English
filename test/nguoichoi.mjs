// Mô phỏng người chơi đều mỗi ngày: 2 cuốc, 1 mini game, 1 lượt ôn, 8 từ mới. Dùng đúng hàm học của game, đồng hồ giả.
// In số ngày lên từng bằng (trung vị của nhiều người). Các giả định nằm ở GIA. Dùng: node test/nguoichoi.mjs [60 | 75 | 90] [--xem]
import assert from 'node:assert/strict';
import { mo } from './lib.mjs';
const CHI = +process.argv.find(a => /^\d+$/.test(a)) || 0, GIA = { muc: CHI ? [CHI] : [60, 75, 90], nguoi: 9, on: 15, cauCuoc: 6, cauMini: 6, max: 400, sao: { 60: 3, 75: 4, 90: 4.6 } };
const g = await mo({ save: { v: 1, seen: 1, set: { q: 'nhe' } } });
try {
  const kq = await g.page.evaluate(GIA => {
    const S = XO.Save, goc = JSON.stringify(S.d), that = Date.now, R = {}; S.put = () => { };
    for (const muc of GIA.muc) { const p = muc / 100, trung = () => Math.random() < p; R[muc] = [];
      for (let ng = 0; ng < GIA.nguoi; ng++) {
        S.d = Object.assign(JSON.parse(goc), { it: {}, mini: {}, stars: 0, bang: 0, rides: 0 }); let t = new Date(2027, 0, 1, 19).getTime(); Date.now = () => t; const moc = [];
        const thi = () => { if (!XO.duThi()) return; let d = 0; const b = XO.BANG[S.d.bang + 1]; for (let i = 0; i < b.de; i++) d += trung(); if (d >= b.dau) { S.d.bang++; moc.push(ngay); } };
        let ngay = 1; for (; ngay <= GIA.max && S.d.bang < 5; ngay++, t += 864e5) {
          for (const w of XO.tuMoi(8)) { XO.learn(w.id, true, false); const ok = trung(); XO.learn(w.id, ok, true); }
          const duong = Object.values(XO.ITEMS).filter(i => i.g === 'duong');
          for (let c = 0; c < 2; c++) { for (let i = 0; i < GIA.cauCuoc; i++) XO.learn(duong[Math.random() * duong.length | 0].id, trung(), Math.random() < .7); S.d.stars += Math.floor(GIA.sao[muc] + Math.random()); thi(); }
          let m = 0; for (let i = 0; i < GIA.cauMini; i++) m += trung(); const M = S.d.mini.hoiduong ||= { n: 0, qua: 0 }; M.n++; if (m / GIA.cauMini >= .6) M.qua++;
          const nen = XO.nenOn(), ro = []; for (let i = 0; i < GIA.on; i++) { const it = XO.chonOn(nen, ro, i % 3 === 2 ? 8 : 11); ro.push(it.id); XO.learn(it.id, trung(), true); }
          thi();
        } R[muc].push([...moc, XO.soThuoc(), S.d.stars, XO.soQua(), Object.keys(S.d.it).length, ngay - 1, moc.length]);
      } } Date.now = that; return R;
  }, GIA);
  const giua = a => [...a].sort((x, y) => x - y)[a.length >> 1], B = {};
  for (const [m, L] of Object.entries(kq)) { B[m] = [0, 1, 2, 3, 4].map(i => { const v = L.map(x => i < x.at(-1) ? x[i] : Infinity); return giua(v); }); const c = i => giua(L.map(x => x.at(i))); console.log(`đúng ${m}%: ngày lên bằng ${B[m].join(', ')} | cuối: thuộc ${c(-6)}, sao ${c(-5)}, mini ${c(-4)}, đã gặp ${c(-3)}, ngày ${c(-2)}`); }
  const b = B[75]; if (b) { const dai = b.map((x, i) => x - (b[i - 1] || 0)); console.log('75%: mỗi giai đoạn', dai.join(', '), 'ngày');
  if (!process.argv.includes('--xem')) { assert.ok(b[0] >= 7 && b[0] <= 21, 'Bằng 1'); assert.ok(b[4] >= 120 && b[4] <= 240, 'Tốt nghiệp'); dai.forEach((x, i) => i && assert.ok(x <= 3 * dai[i - 1], 'giai đoạn ' + (i + 1) + ' quá dài')); } }
  assert.deepEqual(g.errors, []); console.log('ok người chơi');
} finally { await g.dong(); }
