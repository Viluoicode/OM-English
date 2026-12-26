// Chuyện nối tiếp: chở một khách lần 1-4 nghe hồi 1-4, lần 5 về chuyện thường. Hồi chỉ tính khi đã nghe.
import assert from 'node:assert/strict';
import { mo } from './lib.mjs';
const g = await mo({ save: { v: 1, t: 5, stars: 90, rides: 30, bang: 3, seen: 1, it: {}, set: { kieu: 'thuong', q: 'nhe' } }, viewport: { width: 960, height: 540 } }), p = g.page;
try {
  assert.deepEqual(await p.evaluate(() => { const L = []; for (const [k, x] of Object.entries(XO.PX)) { if (x.chuyen?.length !== 4) L.push(k); for (const c of x.chuyen || []) if (c.a.length !== 3 || c.q.length !== 2 || c.r.length !== 2 || !c.why || !XO.ITEMS[`talk.${k}.${c.id}`]) L.push(k + c.id); } return L; }), []);
  const nghe = await p.evaluate(() => { const G = XO.G, ra = []; for (let lan = 0; lan < 5; lan++) { XO.UI.hide(); G.begin('emma', 1, 'thuong'); if (lan === 0) { G.leave(); XO.UI.hide(); G.begin('emma', 1, 'thuong'); } const t = G.ride.plan.find(x => x.type === 'talk').q; ra.push(t.hoi || 0); G.talk(t); G.answer(G.ride.task.o.findIndex(o => o.ok)); G.leave(); } return [ra, XO.Save.d.gap.emma, XO.hoiToi('jack').hoi]; });
  assert.deepEqual(nghe, [[1, 2, 3, 4, 0], 4, 1]);
  await p.evaluate(() => { XO.UI.pick('jack'); }); assert.match(await p.innerText('#man'), /đã nghe 0\/4 hồi/); await p.evaluate(() => XO.UI.pick('emma')); assert.match(await p.innerText('#man'), /nghe hết chuyện riêng/);
  await p.evaluate(() => { XO.UI.hide(); const G = XO.G; G.begin('jack', 1, 'thuong'); G.go?.(); G.talk(XO.hoiToi('jack')); XO.step(5); }); await g.shot('chuyen');
  assert.deepEqual(g.errors, []); console.log('ok chuyện khách');
} finally { await g.dong(); }
