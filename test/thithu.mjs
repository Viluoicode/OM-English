// Thi thử: tải lại trang vẫn làm tiếp đúng chỗ, hết giờ tự nộp, không trùng đề. Dùng: node test/thithu.mjs [pc | dt]
import assert from 'node:assert/strict';
import { mo } from './lib.mjs';
const ten = process.argv[2] || 'pc', dt = ten === 'dt', g = await mo({ viewport: dt ? { width: 390, height: 844 } : { width: 1280, height: 720 }, touch: dt, web: true, save: { v: 1, t: 5, stars: 90, bang: 3, seen: 1, rides: 60, it: {}, set: { q: 'nhe' } } }), p = g.page;
const rong = async () => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'tràn ngang');
const bam = a => p.evaluate(a => document.querySelector(`#man [data-a="${a}"]`).click(), a);
// trả lời hết bài đang mở; dung: đúng hay sai
const lam = dung => p.evaluate(dung => { const T = XO.ThiThu, i = T.T.cau, b = T.bai(i); T.T.het = true; b.hoi.forEach((h, j) => { if (h.k === 'dien') { const e = document.querySelector(`[data-q="${j}"]`); e.value = dung ? h.dung[0] : 'zzz'; e.dispatchEvent(new Event('input')); } else { const v = h.k === 'tfng' ? (dung ? h.dung : h.dung === 'T' ? 'F' : 'T') : dung ? h.dung : (h.dung + 1) % h.a.length; document.querySelector(`[data-a="q:${j}:${v}"]`).click(); } }); document.querySelector('[data-a="tiep"]').click(); }, dung);
try {
  // chưa có Bằng 3 thì chưa thi được
  await p.evaluate(() => { XO.Save.d.bang = 2; XO.UI.phoPhuong(); }); await bam('thu'); assert.equal(await p.locator('[data-a="moi"]').count(), 0); await p.evaluate(() => { XO.Save.d.bang = 3; XO.UI.phoPhuong(); }); await p.waitForTimeout(300); await g.shot('tt-pho-' + ten); await rong();
  await bam('thu'); await bam('moi'); assert.match(await p.innerText('#man'), /10:00/); assert.equal(await p.locator('.baidoc').count(), 0); await g.shot('tt-nghe-' + ten); await rong();
  // bài nghe chỉ phát một lần, bị ngắt thì nghe tiếp câu đang dở
  const doc = await p.evaluate(async () => { const V = XO.Voice, T = XO.ThiThu, D = [], cu = V.say; let ngat = 3; V.say = async function (t) { this.cur++; D.push(t); await 0; if (--ngat === 0) this.stop(); }; await T.phat(); const a = [T.T.phat, T.dang]; await T.phat(); await T.phat(); V.say = cu; return [a, D.length === T.bai(0).cau.length + 1, D[2] === D[3], T.T.het]; }); assert.deepEqual(doc, [[2, false], true, true, true]);
  // tải lại trang giữa bài: đúng câu, đúng giờ, câu đã chọn còn nguyên
  await p.evaluate(() => { const T = XO.ThiThu; for (let i = 0; i < 95; i++) T.tich(); }); await lam(true); await p.evaluate(() => { const T = XO.ThiThu, h = T.bai(1).hoi, j = h.findIndex(x => x.k !== 'dien'); document.querySelector(`[data-a^="q:${j}:"]`).click(); });
  const lay = () => p.evaluate(() => { const T = XO.ThiThu.T; return [T.cau, T.con, JSON.stringify([T.bai, T.tl, T.xao, T.the])]; }), truoc = await lay(); await p.reload(); await p.waitForFunction(() => window.READY, null, { timeout: 45000 }); await p.evaluate(() => { XO.hold = XO.mute = true; XO.UI.manThu(); });
  assert.match(await p.innerText('#man'), /bài nghe 2\/2/); const sau = await lay(); assert.equal(sau[0], 1); assert.ok(Math.abs(sau[1] - truoc[1]) <= 2, `giờ lệch ${truoc[1]} ${sau[1]}`); assert.equal(sau[2], truoc[2]); await bam('tiep'); assert.equal(await p.locator('.lc .on').count(), 1);
  // hết giờ thì tự nộp và sang phần đọc với đồng hồ mới
  await p.evaluate(() => { const T = XO.ThiThu; T.T.con = 2; T.tich(); T.tich(); }); assert.deepEqual(await p.evaluate(() => [XO.ThiThu.T.cau, XO.ThiThu.T.con]), [2, 1200]); assert.match(await p.innerText('#man'), /Hết giờ phần nghe/); await g.shot('tt-doc-' + ten); await rong();
  await lam(true); await bam('lui'); assert.equal(await p.evaluate(() => XO.ThiThu.T.cau), 2); await bam('tiep'); await lam(false); assert.match(await p.innerText('#man'), /Phần nói/);
  // phần nói: thoát sau hai câu rồi quay lại vẫn đúng chỗ
  await bam('noi'); await p.waitForFunction(() => XO.UI.sc?.id === 'mini'); const noi = n => p.evaluate(n => { const M = XO.Mini; for (let i = 0; i < n; i++) { M.tra(M.dapAn()); M.tiep(); } }, n);
  await noi(2); await p.evaluate(() => XO.Mini.thoat()); assert.match(await p.innerText('#man'), /còn 5 câu/); await bam('tiep'); await bam('noi'); await p.waitForFunction(() => XO.UI.sc?.id === 'mini'); assert.equal(await p.evaluate(() => [XO.Mini.B.length, XO.Mini.b.p].join()), '5,1'); await noi(5);
  const kq = await p.innerText('#man'); assert.match(kq, /không phải điểm IELTS/); assert.match(kq, /Yếu nhất/); assert.doesNotMatch(kq, /[Bb]and \d/); await p.waitForTimeout(900); await g.shot('tt-kq-' + ten); await rong();
  const ls = await p.evaluate(() => [XO.Save.d.thu, XO.Save.d.thuKq.length, XO.Save.d.thuKq[0]]); assert.equal(ls[0], null); assert.equal(ls[1], 1); assert.ok(ls[2].noi[0] === ls[2].noi[1] && ls[2].noi[2] > 300); assert.ok(ls[2].doc[0] > 0 && ls[2].doc[0] < ls[2].doc[1]);
  await bam('luyen'); await p.waitForFunction(() => XO.UI.sc?.id === 'mini'); assert.ok(await p.evaluate(() => { const [l, k] = XO.Save.d.thuKq[0].yeu.split(':'), b = XO.Mini.b.bai; return b.loai === l && b.hoi.some(h => h.k === k); })); await p.evaluate(() => XO.Mini.thoat());
  // hai lần liền không trùng bài nào, kể cả khi bỏ dở; lịch sử giữ mười lần; người mới chỉ gặp bài giai đoạn mình
  assert.deepEqual(await p.evaluate(() => { const L = [], T = XO.ThiThu; for (const bang of [3, 4]) { XO.Save.d.bang = bang; let cu = XO.Save.d.thuKq.at(-1).bai; for (let i = 0; i < 200; i++) { const t = T.tao(); if (new Set(t.bai).size !== 4 || t.bai.some(b => cu.includes(b))) L.push('trùng'); if (t.bai.some(b => XO.BAI.find(x => x.id === b).gd > bang + 1)) L.push('quá khó'); if (T.buocNoi().map(b => b.p).join('') !== '1112333') L.push('phần nói'); cu = t.bai; if (i % 2) T.ket(); } } return [...L, XO.Save.d.thuKq.length]; }), [10]);
  // bản lưu hỏng thì coi như chưa có đề
  assert.deepEqual(await p.evaluate(() => [[], 5, { bai: ['x'] }, { cau: 1 }].map(t => { XO.Save.d.thu = t; XO.UI.manThu(); return XO.ThiThu.T; })), [null, null, null, null]);
  // bỏ hết phần nói vẫn có kết quả
  await p.evaluate(() => { XO.ThiThu.tao(); XO.ThiThu.sang(4); }); await bam('bo'); assert.match(await p.innerText('#man'), /bỏ qua/); assert.deepEqual(g.errors, []); console.log('ok thi thử', ten);
} finally { await g.dong(); }
