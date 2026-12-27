// mg-suco.js: mini game Xử lý sự cố. Hội thoại rẽ nhánh: trả lời vụng thì khách phản ứng, bạn có lượt gỡ lại
'use strict';
const SUCO = { 1: 'Xử lý tốt', .5: 'Tạm được', 0: 'Chưa ổn' };
// kịch bản: nút "tên: khách nói | nghĩa", rồi ba câu đáp "điểm > nút kế: câu | nghĩa" (nút kế "." là hết chuyện)
const sc = (id, nv, ten, chu, gd = 4) => {
  const nut = {}; let n = null, dau = null;
  for (const d of chu.trim().split('\n').map(x => x.trim()).filter(Boolean)) {
    const m = /^(1|\.5|0) > (\S+): (.+?) \| (.+)$/.exec(d); if (m) { n.a.push([m[3], m[4], m[2] === '.' ? null : m[2], +m[1]]); continue; }
    const q = /^(\w+): (.+?) \| (.+)$/.exec(d); if (!q) throw new Error('suco ' + id + ': ' + d); dau = dau || q[1]; n = nut[q[1]] = { ai: nv, en: q[2], vi: q[3], a: [] };
  } kich('suco', gd, id, { nv, ten, dau, nut });
};
const nutBuoc = (s, id) => { const n = s.nut[id], dai = x => { const k = s.nut[x].a.find(a => a[3] === 1)[2]; return 1 + (k ? dai(k) : 0); }; return { k: 'nut', kb: s, id, ai: n.ai, dien: s.nv, en: n.en, vi: n.vi, a: n.a, h: id === s.dau ? s.ten : 'Bạn nói gì tiếp?', con: dai(id) - 1, its: ['tu.sort-out'] }; };
Mini.dk('suco', { ten: 'Xử lý sự cố', mo: 'xe hỏng, khách quên đồ', gd: 4, nguoi: () => pick(KICH.suco).nv, moi: n => `${n} đang gặp chuyện, cần bạn gỡ`, tao(gd, o = {}) {
  const s = kichHop('suco', gd, k => (!o.nv || k.nv === o.nv) && (!o.kb || k.id === o.kb)), hay = id => s.nut[id].a.find(a => a[3] === 1), cuoi = Object.keys(s.nut).at(-1), noi = id => ({ k: 'noi', ai: s.nv, dien: s.nv, h: 'Nói lại câu hay nhất', mau: hay(id)[0], vi: hay(id)[1], its: ['tu.sort-out'] });
  return { nv: s.nv, meta: s.id, buoc: [nutBuoc(s, s.dau), noi(s.dau), noi(cuoi)] };
} });
