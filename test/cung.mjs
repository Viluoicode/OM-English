// Kiểm một cung: câu chỉ đường chỉ nhắc nơi có thật, nơi nào cũng tới được, không nặng hơn Hội An.
// Dùng: node test/cung.mjs [cung] [nang | duong]   không ghi phần nào thì chạy cả hai
import assert from 'node:assert/strict';
import { mo } from './lib.mjs';
const [map = 'cantho', phan = ''] = process.argv.slice(2), g = await mo({ save: { v: 1, t: 5, stars: 200, bang: 4, seen: 1, set: { q: 'nhe' } } }), p = g.page;
try {
  const nang = async k => { await p.evaluate(async k => { if (XO.M.id !== k) await XO.G.doi(k, () => { }); }, k); return p.evaluate(() => { let t = 0, n = 0; XO.G.city.g.traverse(o => { if (o.geometry && o.visible) { n++; t += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); } }); return { tamgiac: Math.round(t), khoi: n }; }); };
  if (phan !== 'duong') { const a = await nang('hoian'), b = await nang(map); console.log('hoian', a, map, b); assert.ok(b.tamgiac <= a.tamgiac && b.khoi <= a.khoi * 1.05, map + ' nặng hơn Hội An'); }
  if (phan === 'nang') { assert.deepEqual(g.errors, []); process.exitCode = 0; } else {
  if (phan === 'duong') await nang(map);
  const r = await p.evaluate(() => {
    const L = [], R = XO.Road, ten = Object.values(LMD).map(l => l.en), co = new Set(Object.values(XO.LM).map(l => l.en)), LM = Object.values(XO.LM); let n = 0, cau = 0, tong = 0;
    for (const l of LM) if (!l.f.length) L.push(l.id + ' không có mặt đường');
    for (const a of LM) for (const f of a.f) for (const b of LM) if (a !== b) { tong++; if (!b.f.some(q => pathTo(f.a, f.b, q) || pathTo(f.b, f.a, q))) L.push(`${a.id} không tới được ${b.id}`); }
    // cụm địa điểm dài trước, để "flower garden" không bị đếm thành nơi khác
    const re = new RegExp('\\b(?:the|a|an) (' + ten.sort((x, y) => y.length - x.length).join('|') + ')\\b', 'g');
    while (n < 30000) { const lv = 1 + n % 3, r = XO.makeRoute(lv); if (!r) { n++; continue; } for (let k = 0; k < r.nodes.length - 1 && n < 30000; k++) { const c = XO.guide(r.nodes, k, lv, r.dest); n++; if (!c?.en) { L.push('câu rỗng'); continue; } for (const m of c.en.matchAll(re)) if (!co.has(m[1])) L.push('nhắc nơi không có: ' + c.en); if (/^Cross the bridge/.test(c.en)) { cau++; if (!R.qua(r.nodes[c.m - 1], r.nodes[c.m])) L.push('sai cầu: ' + c.en + ' ' + JSON.stringify([k, c.m])); } if (L.length > 20) return { L, n }; } }
    return { L, n, cau, tong };
  }); console.log(map, { ...r, L: r.L.slice(0, 8) }); assert.deepEqual(r.L, []); if (await p.evaluate(() => XO.M.cau2)) assert.ok(r.cau > r.n * .008, 'quá ít câu qua cầu'); assert.deepEqual(g.errors, []); console.log('ok cung', map); }
} finally { await g.dong(); }
