// Kiểm Bằng 4: đủ điều kiện mới được thi, 15/20 rớt, 16/20 đậu, đề có bài nghe và bài đọc. Dùng: node test/thi.mjs [pc | dt]
import assert from 'node:assert/strict';
import { mo } from './lib.mjs';
const ten = process.argv[2] || 'pc', dt = ten === 'dt', g = await mo({ viewport: dt ? { width: 390, height: 844 } : { width: 1280, height: 720 }, touch: dt, save: { v: 1, t: 5, stars: 139, bang: 3, seen: 1, rides: 60, it: {}, set: { q: 'nhe' } } }), p = g.page;
try {
  await p.evaluate(() => { const d = XO.Save.d; Object.keys(XO.ITEMS).slice(0, 350).forEach(k => d.it[k] = { n: 3, l: 3, d: 2, t: Date.now() }); d.mini = { hoiduong: { n: 30, qua: 25 } }; XO.UI.bang(); });
  const nut = () => p.evaluate(() => document.querySelector('[data-a="thi"]')?.disabled), khoa = k => p.evaluate(k => khoaMap(k), k);
  assert.equal(await nut(), true); assert.equal(await khoa('cantho'), true); assert.equal(await khoa('hue'), false); await p.waitForTimeout(300); await g.shot('b4-lotrinh-' + ten);
  await p.evaluate(() => { XO.Save.d.stars = 140; XO.UI.bang(); }); assert.equal(await nut(), false);
  for (const [k, v] of [['mini', 24], ['cau', 349]]) { await p.evaluate(([k]) => { const d = XO.Save.d; if (k === 'mini') d.mini.hoiduong.qua = 24; else delete d.it[Object.keys(d.it)[0]]; XO.UI.bang(); }, [k]); assert.equal(await nut(), true, `còn thiếu ${k} (${v}) mà vẫn được thi`); await p.evaluate(() => { const d = XO.Save.d; d.mini.hoiduong.qua = 25; d.it[Object.keys(XO.ITEMS)[0]] = { n: 3, l: 3, d: 2, t: Date.now() }; XO.UI.bang(); }); }
  assert.deepEqual(await p.evaluate(() => { const L = []; for (let i = 0; i < 300; i++) { const Q = XO.deThi(4), n = Q.filter(q => q.bai && q.bai.loai === 'nghe'), d = Q.filter(q => q.bai && q.bai.loai === 'doc'); if (Q.length !== 20 || new Set(n.map(q => q.bai.id)).size !== 1 || new Set(d.map(q => q.bai.id)).size !== 1) L.push([Q.length, n.length, d.length]); if (Q.some(q => q.a.length !== 3 || new Set(q.a).size !== 3)) L.push('đáp án trùng: ' + JSON.stringify(Q.find(q => new Set(q.a).size !== 3)?.a)); } return L.slice(0, 5); }), []);
  const lam = async dung => { await p.click('[data-a="thi"]'); let anh = {};
    for (let i = 0; i < 20; i++) { const [ok, loai] = await p.evaluate(() => { const q = XO.UI.cauThi; return [q.a[0], q.bai?.loai]; }); if (loai && !anh[loai]) { anh[loai] = 1; await g.shot(`b4-${loai}-${ten}`); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'tràn ngang'); }
      if (loai === 'doc') assert.ok(await p.locator('.baidoc').isVisible()); if (loai === 'nghe') assert.equal(await p.locator('div.baidoc').count(), 0);
      await p.evaluate(([ok, dung]) => { [...document.querySelectorAll('.chon3 button')].find(b => (b.textContent === ok) === dung).click(); }, [ok, i < dung]); await p.evaluate(() => document.querySelector('[data-a="tiep"]').click()); }
    return p.evaluate(() => [document.querySelector('#man').innerText.includes('chưa đậu'), XO.Save.d.bang]); };
  assert.deepEqual(await lam(15), [true, 3]); assert.equal(await khoa('cantho'), true); await p.evaluate(() => { XO.Save.d.rides++; XO.UI.bang(); });
  assert.deepEqual(await lam(16), [false, 4]); assert.equal(await khoa('cantho'), false); await p.waitForTimeout(200); await g.shot('b4-dau-' + ten);
  // bài nghe trong đề: đọc đủ từng câu, câu đầu nghe được hai lượt, chọn đáp án thì ngừng đọc
  const doc = await p.evaluate(async () => { const V = XO.Voice, cu = V.say, U = XO.UI, D = []; V.say = async function (t) { this.cur++; D.push(t); await 0; }; XO.Save.d.bang = 3; U.thi(); let i = 0; const bam = x => document.querySelector(`#man [data-a="${x}"]`).click();
    while (U.cauThi.bai?.loai !== 'nghe' && i++ < 20) { bam('c:0'); bam('tiep'); } const n = U.cauThi.bai.cau.length, r = []; for (let k = 0; k < 3; k++) { D.length = 0; bam('nghe'); for (let j = 0; j < 80; j++) await 0; r.push(D.length === n ? 'du' : D.length); }
    D.length = 0; bam('c:0'); r.push(document.querySelector('.cauen').hidden); bam('tiep'); r.push(U.cauThi.bai?.loai); bam('nghe'); for (let j = 0; j < 80; j++) await 0; r.push(D.length === n ? 'du' : D.length); V.say = cu; XO.Save.d.bang = 4; return r; });
  assert.deepEqual(doc.slice(0, 3), ['du', 'du', 0]); assert.deepEqual(doc.slice(4), ['nghe', 'du']);
  await p.evaluate(() => XO.UI.bang()); assert.equal(await p.locator('[data-a="thi"]').count(), 0); assert.doesNotMatch(await p.innerText('#man'), /đang được làm/); await p.waitForTimeout(200); await g.shot('b4-het-' + ten); assert.deepEqual(g.errors, []); console.log('ok thi Bằng 4', ten);
} finally { await g.dong(); }
