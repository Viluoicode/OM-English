// Kiểm khung mini game. Mở thêm phần sau dấu "MINI" cho từng mini game thật.
import assert from 'node:assert/strict';
import { mo } from './lib.mjs';

const thu = () => { // mini game giả có đủ sáu loại bước
  XO.Mini.dk('thu', { ten: 'Thử', mo: 'thử', gd: 1, nv: 'emma', tao: () => [
    { k: 'gap', tu: 'tu.helmet' },
    { k: 'chon', ai: 'emma', en: 'How much is it?', vi: 'Bao nhiêu tiền?', h: 'Khách hỏi gì?', a: [['It is ten.', 'Mười.'], ['It is hot.', 'Trời nóng.'], ['Go left.', 'Rẽ trái.']], why: 'Hỏi giá.', its: ['tu.fare'] },
    { k: 'xep', h: 'Xếp câu', vi: 'Đi thẳng.', cau: ['Go', 'straight'], du: ['left'], its: ['straight'] },
    { k: 'go', h: 'Gõ', dung: ['Turn left.'], its: ['left'] },
    { k: 'so', h: 'Mấy nghìn?', dung: 30, its: [] },
    { k: 'noi', h: 'Nói', mau: 'Thank you very much.', vi: 'Cảm ơn nhiều.', its: [] }] });
};
const co = { pc: { width: 1280, height: 720 }, dt: { width: 390, height: 844 } };
const khungRong = p => p.evaluate(() => { const e = document.querySelector('#man'); return Math.max(document.documentElement.scrollWidth, e.scrollWidth) <= innerWidth + 1; });

async function khung(ten) {
  const g = await mo({ viewport: co[ten], touch: ten === 'dt' }), p = g.page;
  try {
    await p.evaluate(thu);
    // không có giọng đọc: chữ tiếng Anh phải hiện ngay
    await p.evaluate(() => { XO.Voice.mode = 'text'; XO.Mini.choi('thu'); }); assert.equal(await p.evaluate(() => XO.G.state), 'mini');
    await p.evaluate(() => { XO.Mini.tra(1); XO.Mini.tiep(); }); assert.match(await p.innerText('#man'), /How much is it\?/);
    // đúng hết; bấm hai lần chỉ tính một
    for (let i = 1; i < 6; i++) {
      await p.evaluate(() => XO.step(2)); if (ten === 'pc' || i < 4) await g.shot(`mini-${ten}-${i}`); assert.ok(await khungRong(p), `bước ${i} tràn ngang`);
      const r = await p.evaluate(() => { const M = XO.Mini, n = M.kq.dung, i = M.i, a = M.tra(M.dapAn()), b = M.tra(M.dapAn()); return [a, b, M.kq.dung - n, M.i - i]; }); assert.deepEqual(r, [true, undefined, 1, 0]);
      await p.evaluate(() => XO.Mini.tiep());
    }
    assert.deepEqual(await p.evaluate(() => { const k = XO.Mini.kq; return [k.dung, k.tong, k.tien, k.sai.length, XO.Save.d.mini.thu, XO.Save.d.ngay.mini, XO.Save.d.money]; }), [5, 5, 15, 0, { n: 1, qua: 1, tot: 1 }, 1, 15]);
    assert.match(await p.innerText('#man h1'), /5\/5/); await g.shot(`mini-${ten}-kq`); assert.ok(await khungRong(p));
    // sai hết: không qua ván, từ liên quan bị trừ
    await p.click('[data-a="nua"]'); await p.evaluate(() => { XO.Save.d.it.left = { l: 3, n: 3, t: 1, miss: 0, d: 2, dd: '2026-01-01' }; const M = XO.Mini; while (M.b) { M.tra(M.b.k === 'chon' ? 2 : M.b.k === 'xep' ? ['x'] : 'zzz'); M.tiep(); } });
    assert.deepEqual(await p.evaluate(() => [XO.Mini.kq.dung, XO.Mini.kq.sai.length, XO.Save.d.mini.thu.qua, XO.Save.d.it.left.miss]), [0, 5, 1, 1]);
    // bấm bằng phím: số để chọn, giữ phím không nhảy bước
    await p.evaluate(() => { XO.Mini.choi('thu'); XO.Mini.tra(1); XO.Mini.tiep(); }); await p.keyboard.press('Digit1'); await p.keyboard.press('Digit1');
    assert.deepEqual(await p.evaluate(() => [XO.Mini.i, XO.Mini.xongB]), [1, true]);
    // thoát giữa ván khi đang đọc: im hẳn, không có màn nào tự mở lại
    await p.evaluate(() => { XO.mute = false; XO.Voice.say('This is a long sentence for the test.', 'emma'); XO.Mini.thoat(); }); await p.waitForTimeout(1500);
    assert.deepEqual(await p.evaluate(() => [XO.G.state, XO.Mic.on, XO.Voice.busy, !!XO.Mini.b, XO.UI.sc?.id]), ['menu', false, false, false, 'doipho']);
    assert.deepEqual(g.errors, []); console.log('ok khung', ten);
  } finally { await g.dong(); }
}
// micro giả: nói đúng câu mẫu, và từ chối quyền thì đổi sang xếp chữ được
async function noi() {
  const g = await mo({ init: () => { let P, F, S; const d = { onPartial: f => P = f, onFinal: f => F = f, onState: f => S = f, start: async () => { if (window.DENY) throw { code: 'not_granted' }; setTimeout(() => F({ text: window.SAY }), 30); }, stop: async () => { } }; window.claude = { use: async n => n === 'dictation' ? d : null }; } }), p = g.page;
  try {
    await p.waitForFunction(() => XO.Mic.mode === 'dic'); await p.evaluate(thu);
    const toi = () => p.evaluate(() => { XO.Mini.choi('thu'); for (let i = 0; i < 5; i++) { XO.Mini.tra(XO.Mini.dapAn()); XO.Mini.tiep(); } return XO.Mini.b.k; });
    assert.equal(await toi(), 'noi'); await p.evaluate(() => { window.SAY = 'thank you very much'; }); await p.click('[data-a="noi"]'); await p.waitForTimeout(300);
    assert.deepEqual(await p.evaluate(() => [XO.Mini.xongB, XO.Mini.kq.dung, XO.Mic.on]), [true, 5, false]);
    await p.evaluate(() => XO.Mini.thoat()); await toi(); await p.evaluate(() => { window.DENY = 1; }); await p.click('[data-a="noi"]'); await p.waitForTimeout(200); await p.click('[data-a="doixep"]');
    assert.equal(await p.evaluate(() => XO.Mini.b.k), 'xep'); assert.deepEqual(g.errors, []); console.log('ok micro');
  } finally { await g.dong(); }
}
// màn Đời phố, từ mới mỗi ngày, lộ trình và bài thi Bằng 1
async function hoc(ten) {
  const g = await mo({ viewport: co[ten], touch: ten === 'dt' }), p = g.page;
  try {
    await p.evaluate(() => XO.UI.phoPhuong()); const chu = await p.innerText('#man'); assert.match(chu, /Đi chợ[\s\S]*?Cần Bằng 1/); assert.match(chu, /Hỏi đường/); await g.shot('pho-' + ten); assert.ok(await khungRong(p));
    assert.ok(await p.evaluate(() => { for (let q = 0; q < 200; q++) { const L = XO.tuMoi(8), c = {}; if (new Set(L).size !== 8) return 0; for (const i of L) { if (i.gd > 1 || XO.Save.d.it[i.id]) return 0; c[i.cd] = (c[i.cd] || 0) + 1; if (c[i.cd] > 3) return 0; } } return 1; }));
    await p.click('[data-a="tu"]'); await p.waitForTimeout(500); await p.evaluate(() => XO.step(2)); await g.shot('tumoi-' + ten);
    await p.evaluate(() => { const M = XO.Mini; while (M.b) { M.tra(M.dapAn()); if (M.xongB) M.tiep(); } });
    assert.deepEqual(await p.evaluate(() => [XO.Save.d.ngay.tu, Object.keys(XO.Save.d.it).filter(i => i.startsWith('tu.')).length, XO.Mini.kq.tong, XO.Save.d.ngay.mini, XO.Save.d.money]), [8, 8, 8, 0, 0]);
    // lộ trình: người mới chưa thi được; đủ sao, câu và mini game thì thi 20 câu, đúng 16 là đậu
    await p.evaluate(() => { XO.Mini.roi(); XO.UI.bang(); }); assert.match(await p.innerText('#man'), /mục tiêu ~7\.0/); await g.shot('lotrinh-' + ten); assert.ok(await khungRong(p)); assert.ok(await p.isDisabled('[data-a="thi"]'));
    const du = () => p.evaluate(() => { const d = XO.Save.d; d.bang = 0; d.thiAt = -1; d.stars = 15; for (const i of Object.keys(XO.ITEMS).filter(i => i.startsWith('tu.')).slice(0, 30)) d.it[i] = { l: 4, n: 4, t: Date.now(), miss: 0, d: 3, dd: '2026-01-01' }; d.mini = { hoiduong: { n: 2, qua: 2, tot: 1 } }; XO.UI.bang(); });
    await du(); assert.ok(await p.isDisabled('[data-a="thi"]')); await p.evaluate(() => { XO.Save.d.mini.veso = { n: 1, qua: 1, tot: 1 }; XO.UI.bang(); });
    for (const [dung, bang] of [[15, 0], [16, 1]]) {
      await du(); await p.evaluate(() => { XO.Save.d.mini.hoiduong.qua = 3; XO.UI.bang(); }); await p.click('[data-a="thi"]');
      for (let i = 0; i < 20; i++) { assert.match(await p.innerText('#man h1'), new RegExp(`${i + 1}/20`)); await p.evaluate(ok => { const q = XO.UI.cauThi, L = [...document.querySelectorAll('.chon3 button')]; L.find(b => (b.textContent === q.a[0]) === ok).click(); document.querySelector('[data-a="tiep"]').click(); }, i < dung); }
      assert.equal(await p.evaluate(() => XO.Save.d.bang), bang); assert.match(await p.innerText('#man'), new RegExp(`${dung}/20`));
    }
    assert.deepEqual(g.errors, []); console.log('ok học', ten);
  } finally { await g.dong(); }
}
const PHAN = { hoc: () => hoc('pc'), hocdt: () => hoc('dt'), khung: () => khung('pc'), khungdt: () => khung('dt'), noi };
const chon = process.argv.slice(2); await Promise.all((chon.length ? chon : Object.keys(PHAN)).map(k => PHAN[k]()));
