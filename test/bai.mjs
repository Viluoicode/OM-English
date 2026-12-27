// Kiểm bài nghe, bài đọc và cách chấm đáp án gõ tay
import assert from 'node:assert/strict';
import { mo } from './lib.mjs';
const g = await mo({ save: { v: 1, t: 5, stars: 90, bang: 3, seen: 1, it: {} } }), p = g.page;
try {
  const c = await p.evaluate(() => ['Twenty-five|25', 'The colour|color', 'one hundred and fifty|150', 'fifteen thousand|15,000', 'two thousand five hundred|2500', 'An Alarm Clock.|alarm clock', '5:30|5.30', 'sixty four|64', 'city centre|the city center', 'a blue shirt|blue shirt'].filter(x => { const [a, b] = x.split('|'); return XO.chuanDap(a) !== XO.chuanDap(b); })); assert.deepEqual(c, []);
  assert.deepEqual(await p.evaluate(() => [XO.chuanDap(''), XO.chuanDap(null), XO.chuanDap('25') === XO.chuanDap('20 5'), XO.chuanDap('fifteen') === XO.chuanDap('fifty'), XO.chamHoi({ k: 'dien', dung: ['five'] }, ''), XO.chamHoi({ k: 'abc', dung: 0 }, null)]), ['', '', false, false, false, false]);
  const loi = await p.evaluate(() => {
    const L = [], w = s => s.split(/\s+/).filter(x => /\w/.test(x)).length, B = XO.BAI; if (new Set(B.map(b => b.id)).size !== B.length) L.push('trùng mã');
    for (const t of ['nghe', 'doc']) if (B.filter(b => b.loai === t && b.gd === 4).length < 14 || B.filter(b => b.loai === t && b.gd === 5).length < 10) L.push('thiếu bài ' + t);
    for (const b of B) {
      const n = b.cau.reduce((t, c) => t + w(c[0]), 0), [a, z] = b.loai === 'nghe' ? [120, 220] : [180, 320]; const [a5, z5] = b.loai === 'nghe' ? [150, 260] : [280, 420]; if (b.gd === 5 ? n < a5 || n > z5 : n < a || n > z) L.push(`${b.id} ${n} từ`); if (b.cau.some(c => !c[0] || !c[1] || (c[2] && !XO.PX[c[2]]))) L.push(b.id + ' thiếu nghĩa');
      if (b.hoi.length < 5 || b.hoi.length > 6 || new Set(b.hoi.map(h => h.k)).size < 2) L.push(b.id + ' câu hỏi'); const T = b.hoi.filter(h => h.k === 'tfng'); if (T.length && new Set(T.map(h => h.dung)).size !== 3) L.push(b.id + ' TFNG'); if (b.loai === 'doc' && !T.length) L.push(b.id + ' không có TFNG');
      for (const h of b.hoi) { if ((h.tai === null) !== (h.dung === 'NG') || (h.tai !== null && !b.cau[h.tai])) L.push(b.id + ' bằng chứng ' + h.h); if (h.k === 'dien' && (!h.h.includes('___') || !b.cau[h.tai][0].toLowerCase().includes(h.dung[0].toLowerCase()))) L.push(b.id + ' điền ' + h.dung[0]); if (h.a && (h.a.length !== 3 || new Set(h.a).size !== 3 || !h.a[h.dung])) L.push(b.id + ' lựa chọn'); }
    } return L; }); assert.deepEqual(loi, []);
  // nghe bị ngắt giữa chừng: lần sau đọc lại đúng câu đang dở; chế độ thi chỉ nghe một lần
  const nghe = await p.evaluate(async () => {
    const V = XO.Voice, M = XO.Mini, doc = []; let ngat = 3; V.say = async function (t) { this.cur++; doc.push(t); await 0; if (--ngat === 0) this.stop(); };
    M.choi('radio', { loai: 'nghe', bai: 'bao-duong' }); M.bamNhom('luyen'); await M.phat(); const giua = [M.R.cau, M.R.dang]; await M.phat(); const het = [M.R.het, doc.length, doc[2] === doc[3]]; await M.phat(); const lai = doc.length;
    M.choi('radio', { loai: 'nghe', bai: 'bao-duong' }); M.bamNhom('thi'); doc.length = 0; await M.phat(); await M.phat(); return [giua, het, lai, doc.length, M.R.het]; });
  assert.deepEqual(nghe, [[2, false], [true, 12, true], 23, 11, true]); assert.deepEqual(g.errors, []); console.log('ok bài nghe, bài đọc');
} finally { await g.dong(); }
