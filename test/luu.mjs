// Kiểm bản lưu: mở được bản cũ, bản hỏng, và bản đầy đủ không quá lớn.
import assert from 'node:assert/strict';
import { mo } from './lib.mjs';
const homQua = new Date(Date.now() - 864e5).toDateString();
const cu = { v: 1, t: 5, money: 90, stars: 85, rides: 30, bang: 3, it: { left: { l: 4, n: 6, t: 1, miss: 0, d: 2, dd: homQua }, right: { l: 2, n: 3, t: 1, miss: 0, d: 1, dd: new Date().toDateString() } } };
const lan = async (ten, save, f) => { const g = await mo({ save }); try { await f(g.page); assert.deepEqual(g.errors, []); console.log('ok', ten); } finally { await g.dong(); } };
for (const f of [
  () => lan('bản lưu cũ', cu, async p => {
    assert.deepEqual(await p.evaluate(() => [XO.Save.d.stars, XO.Save.d.bang, XO.giaiDoan(), XO.Save.d.mini, XO.Save.d.set.tumoi, XO.thuoc('left'), XO.Ngay.chuoi(), XO.monSap().length, XO.hoiToi('jack').id]), [85, 3, 4, {}, 8, true, 0, 4, 'c1']);
    // ngày kiểu cũ vẫn hiểu: hôm nay học lại không cộng thêm ngày, hôm qua thì cộng
    assert.deepEqual(await p.evaluate(() => { XO.learn('right', true, true); XO.learn('left', true, true); const I = XO.Save.d.it; return [I.right.d, I.left.d, I.left.dd === XO.homNay()]; }), [1, 3, true]);
    // sang ngày mới thì việc trong ngày về 0
    assert.deepEqual(await p.evaluate(() => { XO.Save.d.ngay = { d: '2020-01-01', cuoc: 4, mini: 2, on: 1, tu: 8 }; XO.ngayMoi(); const n = XO.Save.d.ngay; return [n.d === XO.homNay(), n.cuoc, n.mini, n.on, n.tu]; }), [true, 0, 0, 0, 0]);
    // 1.500 mục đã học
    assert.ok(await p.evaluate(() => { for (let i = 0; i < 1500; i++) XO.Save.d.it['tu.mot-tu-rat-dai-' + i] = { l: 5, n: 120, t: Date.now(), miss: 0, d: 30, dd: XO.homNay() }; return JSON.stringify(XO.Save.d).length; }) < 200000);
  }),
  () => lan('bản lưu hỏng', '{oops', async p => assert.deepEqual(await p.evaluate(() => [XO.Save.d.stars, XO.giaiDoan(), XO.Save.d.ngay.cuoc]), [0, 1, 0])),
  () => lan('trường sai kiểu', { t: 5, stars: 7, mini: 'x', ngay: null, it: null, chuoi: 'x', sap: 'x', gap: 'x' }, async p => assert.deepEqual(await p.evaluate(() => [XO.Save.d.stars, XO.Save.d.mini, XO.Save.d.ngay.cuoc, XO.Save.d.it, XO.Ngay.chuoi(), XO.monSap().length, XO.hoiToi('emma').id]), [7, {}, 0, {}, 0, 4, 'c1'])),
]) await f();
