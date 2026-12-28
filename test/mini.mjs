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
// chỉ đường: tự đi theo câu tiếng Anh trên lưới đường, không dùng lại hàm của game
async function duong(ten, cung) {
  const g = await mo({ viewport: co[ten], touch: ten === 'dt' }), p = g.page;
  try {
    for (const m of cung) {
      const loi = await p.evaluate(m => {
        XO.napMap(m); const E = new Set(Object.keys(XO.Road.E)), N = XO.M.n || 6, co = (a, b) => E.has(a < b ? a + '-' + b : b + '-' + a), D = [[1, 0], [0, 1], [-1, 0], [0, -1]], SO = { first: 1, second: 2, third: 3, fourth: 4 };
        const qua = (n, d) => { const i = n % N + D[d][0], j = (n / N | 0) + D[d][1]; return i < 0 || j < 0 || i >= N || j >= N || !co(n, j * N + i) ? -1 : j * N + i; };
        const theo = (at, d, s) => { // trả [cạnh mới, hướng]
          const re = /left/.test(s) ? 3 : 1, k = /next corner/.test(s) ? 0 : SO[/the (\w+) (left|right)/.exec(s)[1]]; let n = at[1], c = 0;
          for (let q = 0; q < 9; q++) { const t = qua(n, (d + re) % 4); if (t >= 0) c++; if (k === 0 ? 1 : c === k && t >= 0) return t < 0 ? null : [[n, t], (d + re) % 4]; const th = qua(n, d); if (th < 0) return null; n = th; } return null; };
        const loi = [], dai = {};
        for (let q = 0; q < 200; q++) {
          const R = XO.loDiBo(); if (!R) { loi.push('không có lộ trình'); break; } const { nodes, dest, cau } = R; dai[cau.length - 1] = (dai[cau.length - 1] || 0) + 1; let at = [nodes[0], nodes[1]], d = D.findIndex(v => v[0] === Math.sign(nodes[1] % N - nodes[0] % N) && v[1] === Math.sign((nodes[1] / N | 0) - (nodes[0] / N | 0)));
          for (const c of cau.slice(0, -1)) { const r = theo(at, d, c.en); if (!r) { loi.push('cụt: ' + c.en); break; } for (const x of c.sai) { const y = theo(at, d, x.en); if (y && y[0].join() === r[0].join()) loi.push(`sai mà đúng: ${c.en} / ${x.en}`); } [at, d] = r; }
          const c = cau.at(-1), f = dest.f, ke = (a, b) => (a === f.a && b === f.b) || (a === f.b && b === f.a); let q2 = 0; if (/straight/.test(c.en)) while (!ke(...at) && q2++ < 9) { const t = qua(at[1], d); if (t < 0) break; at = [at[1], t]; }
          if (!ke(...at)) { loi.push('không tới: ' + cau.map(x => x.en).join(' ')); continue; } const A = XO.NP(at[0]), v = D[d], ben = (f.x - A[0]) * -v[1] + (f.z - A[1]) * v[0] > 0 ? 'right' : 'left'; if (!c.en.includes('your ' + ben)) loi.push('nhầm bên');
          if (new Set([c, ...c.sai].map(x => x.en)).size !== 3 || (XO.veBanDo(nodes, dest).match(/class="co"/g) || []).length !== 1 || /class="lo"/.test(XO.veBanDo(nodes, dest))) loi.push('bản đồ');
        } return [loi.length, loi.slice(0, 3), dai];
      }, m); assert.equal(loi[0], 0, m + ': ' + loi[1].join(' | ')); console.log('ok đường', m, JSON.stringify(loi[2]));
    }
    if (ten !== 'x') { await p.evaluate(() => { XO.napMap(XO.G.city.id); XO.Mini.choi('hoiduong'); XO.step(3); }); await g.shot(`duong-${ten}-0`); await p.evaluate(() => { XO.Mini.tra(0); XO.Mini.tiep(); XO.step(2); }); await g.shot(`duong-${ten}-1`); assert.ok(await khungRong(p)); await p.evaluate(() => { XO.Mini.tra(1); }); await p.waitForTimeout(100); await g.shot(`duong-${ten}-2`); await choiHet(p, 'hoiduong'); }
    assert.deepEqual(g.errors, []);
  } finally { await g.dong(); }
}
// chơi đúng hết một game nhiều ván ở mọi mức khó
const choiHet = async (p, id, n = 6, muc = [1, 2, 3]) => { for (const gd of muc) assert.deepEqual(await p.evaluate(([id, gd, n]) => { for (let q = 0; q < n; q++) { const M = XO.Mini; M.choi(id, { gd }); while (M.b) { if (!M.tra(M.dapAn())) return [id, gd, M.b]; M.tiep(); } if (M.kq.dung !== M.kq.tong) return M.kq; } return 0; }, [id, gd, n]), 0); };
async function veso(ten) {
  const g = await mo({ viewport: co[ten], touch: ten === 'dt' }), p = g.page;
  try {
    const loi = await p.evaluate(() => { const L = []; if (XO.KICH.veso.length < 10 || XO.KICH.hoiduong.length < 12) L.push('thiếu kịch bản'); for (const k of XO.KICH.hoiduong) for (const i of k.its) if (!XO.ITEMS[i]) L.push(k.id + ' ' + i);
      for (const k of XO.KICH.veso) { const c = d => k.buoc.filter(b => b.chieu === d).length, so = k.buoc.filter(b => b.k === 'so'); if (k.buoc.length !== 6 || c('kv') < 2 || c('vk') < 2 || so.length !== 1 || so[0].dung !== so[0].ve * 10) L.push(k.id); const S = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][so[0].ve]; if (!new RegExp(`\\b${S}\\b`, 'i').test(so[0].en)) L.push(k.id + ' số vé'); for (const b of k.buoc) { for (const i of b.its) if (!XO.ITEMS[i]) L.push(k.id + ' ' + i); if (b.a && (b.a.length !== 3 || new Set(b.a.map(x => x[0])).size !== 3)) L.push(k.id + ' đáp án'); if (b.k === 'xep' && b.du.some(x => b.cau.includes(x))) L.push(k.id + ' từ thừa'); } } return L; }); assert.deepEqual(loi, []);
    await p.evaluate(() => { XO.Mini.choi('veso'); let q = 0; while (!XO.Mini.b.vn && q++ < 5) { XO.Mini.tra(XO.Mini.dapAn()); XO.Mini.tiep(); } XO.step(3); }); await g.shot('veso-' + ten); assert.ok(await khungRong(p)); await choiHet(p, 'veso', 8); assert.deepEqual(g.errors, []); console.log('ok vé số', ten);
  } finally { await g.dong(); }
}
// gặp người: nút sau mỗi hai cuốc, và lời mời khi dạo phố
async function pho(ten) {
  const g = await mo({ viewport: co[ten], touch: ten === 'dt' }), p = g.page;
  try {
    for (const [n, co] of [[2, true], [3, false]]) assert.equal(await p.evaluate(n => { XO.Save.d.rides = n; XO.G.ride = { id: 'emma', stars: 3, log: [], fare: 20, tip: 0, turns: 1, wrong: 0, crash: 0, red: 0, help: 0 }; XO.UI.result(); const c = !!document.querySelector('[data-a="gap"]'); XO.UI.hide(); XO.G.ride = null; return c; }, n), co);
    await p.evaluate(() => { XO.G.home(); XO.G.free(); XO.G.tr.a = []; XO.step(3); });
    const ke = i => p.evaluate(i => { const G = XO.G, P = G.nguoi[i], b = G.bike, s = P.g.position, h = P.y0 + 2.1; b.x = s.x + Math.cos(h) * 2.4; b.z = s.z - Math.sin(h) * 2.4; b.yaw = h; b.v = 0; XO.step(3); return [!document.querySelector('#moi').hidden, G.nguoi.length, P.mini, Math.hypot(b.x - s.x, b.z - s.z)]; }, i);
    const r = await ke(0); assert.deepEqual(r.slice(0, 2), [true, 2], JSON.stringify(r)); await p.evaluate(() => XO.step(20)); await g.shot('gap-' + ten);
    await p.keyboard.press('KeyX'); assert.equal((await ke(0))[0], false); await p.evaluate(() => { XO.G.t += 58; }); assert.equal((await ke(0))[0], false); await p.evaluate(() => { XO.G.t += 3; }); assert.equal((await ke(0))[0], true);
    await (ten === 'dt' ? p.tap('#moi [data-k="Enter"]') : p.keyboard.press('Enter')); await p.waitForFunction(() => XO.G.state === 'mini' && XO.Mini.kq); assert.deepEqual(await p.evaluate(() => [XO.G.state, XO.Mini.kq.id]), ['mini', r[2]]);
    await p.evaluate(() => { XO.Mini.thoat(); XO.step(3); }); assert.deepEqual(await p.evaluate(() => [XO.G.state, !!XO.UI.sc, XO.G.nguoi.length, document.querySelector('#hud').hidden]), ['free', false, 2, false]);
    await p.keyboard.press('Escape'); assert.equal(await p.evaluate(() => XO.G.state), 'pause'); await p.evaluate(() => { XO.G.leave(); }); assert.equal(await p.evaluate(() => XO.G.nguoi), null);
    assert.deepEqual(g.errors, []); console.log('ok gặp người', ten);
  } finally { await g.dong(); }
}
// đi chợ: tiền luôn khớp; hàng rong: đơn cuối, món có ở sạp, mua sạp
async function cho(ten) {
  const g = await mo({ viewport: co[ten], touch: ten === 'dt' }), p = g.page;
  try {
    const loi = await p.evaluate(() => { const L = new Set(), T = XO.HANG; if (Object.keys(T).length < 24 || XO.KICH.dicho.length < 14) L.add('thiếu'); for (const k of XO.KICH.dicho) if (k.nhom.length < 5) L.add('nhóm ' + k.id);
      for (const gd of [2, 3, 4, 5]) for (let q = 0; q < 500; q++) { const V = XO.Mini.ds.dicho.tao(gd), m = V.meta, b = V.buoc, t = Object.entries(m.can).reduce((s, [i, n]) => s + T[i].gia * n, 0), so = b.find(x => x.k === 'so'); if (b.length !== 6 || t !== m.tong || so.dung !== m.dua - m.chot || so.dung <= 0 || m.chot < m.tong * .7 || m.chot >= m.giua || m.giua >= m.tong) L.add(JSON.stringify(m)); if (Object.keys(m.can).length !== Math.min(4, gd) || Object.keys(m.can).some(i => !b[0].hang.some(h => h.id === i))) L.add('giỏ'); if (/undefined|\{/.test(b.map(x => [x.en, x.vi, x.h, JSON.stringify(x.a?.flat().join(' '))].join()).join().replace(/undefined,/g, ''))) L.add('chữ'); } return [...L].slice(0, 5); }); assert.deepEqual(loi, []);
    await p.evaluate(() => { XO.Save.d.bang = 1; XO.Mini.choi('dicho'); XO.step(3); });
    // bấm thật: thêm bớt rồi kiểm tra
    const can = await p.evaluate(() => XO.Mini.b.can), [i0] = Object.keys(can); await p.click(`[data-a="+:${i0}"]`); await p.click(`[data-a="-:${i0}"]`); await p.click('[data-a="tiep"]'); assert.equal(await p.evaluate(() => XO.Mini.xongB), false); for (const [i, n] of Object.entries(can)) for (let q = 0; q < n; q++) await p.click(`[data-a="+:${i}"]`); await g.shot('cho-' + ten); assert.ok(await khungRong(p));
    await p.click('[data-a="tiep"]'); assert.deepEqual(await p.evaluate(() => [XO.Mini.xongB, XO.Mini.kq.dung]), [true, 1]); await p.evaluate(() => { const M = XO.Mini; M.tiep(); M.tra(M.dapAn()); M.tiep(); M.tra(1); XO.step(2); }); assert.match(await p.innerText('.dap'), /too low/); await g.shot('cho2-' + ten); await p.evaluate(() => XO.Mini.tiep()); assert.equal(await p.evaluate(() => XO.Mini.i), 3);
    for (const gd of [2, 3, 5]) await choiHet(p, 'dicho', 4, [gd]); assert.deepEqual(g.errors, []); console.log('ok đi chợ', ten);
  } finally { await g.dong(); }
}
async function rong(ten) {
  const g = await mo({ viewport: co[ten], touch: ten === 'dt' }), p = g.page;
  try {
    const loi = await p.evaluate(() => { const L = new Set(), SO = { one: 1, two: 2, three: 3 }; if (XO.KICH.hangrong.length < 14) L.add('thiếu'); let doi = 0;
      for (const sap of [0, 1, 2, 3]) { XO.Save.d.sap = sap; const co = XO.monSap(); for (let q = 0; q < 300; q++) { const b = XO.Mini.ds.hangrong.tao(2).buoc; if (b.length !== (sap > 1 ? 12 : 9)) L.add('số bước'); b.forEach((x, i) => { if (x.k !== 'gio') return; if (Object.keys(x.can).some(m => !co.includes(m)) || x.hang.length !== co.length) L.add('món lạ'); const t = Object.entries(x.can).reduce((s, [m, n]) => s + XO.MONR[m].gia * n, 0); if (b[i + 2].dung !== t) L.add('tiền'); if (x.doi) { doi++; const s = /make that (\w+)/.exec(x.en), n = Object.values(x.can); if (n.length !== 1 || (s && SO[s[1]] !== n[0])) L.add('đổi ý: ' + x.en); } }); } } if (doi < 100) L.add('ít đổi ý'); XO.Save.d.sap = 0; return [...L]; }); assert.deepEqual(loi, []);
    await p.evaluate(() => { XO.Save.d.money = 59; XO.UI.shop(); }); assert.ok(await p.isDisabled('[data-a="sap"]')); assert.match(await p.innerText('[data-a="sap"]'), /còn thiếu 1\.000đ/); assert.equal(await p.evaluate(() => XO.muaSap()), false);
    await p.evaluate(() => { XO.Save.d.money = 215; XO.UI.shop(); }); await p.click('[data-a="sap"]'); await p.click('[data-a="sap"]'); assert.deepEqual(await p.evaluate(() => [XO.Save.d.sap, XO.Save.d.money]), [2, 5]); await g.shot('sap-' + ten); assert.ok(await khungRong(p));
    await p.evaluate(() => { XO.Save.d.bang = 1; XO.Save.d.money = 0; XO.Mini.choi('hangrong'); XO.step(3); }); await g.shot('rong-' + ten); assert.ok(await khungRong(p));
    for (const gd of [2, 3]) await choiHet(p, 'hangrong', 4, [gd]); assert.deepEqual(g.errors, []); console.log('ok hàng rong', ten);
  } finally { await g.dong(); }
}
// giai đoạn 2: mã từ trong kịch bản có thật, mọi mini game chơi hết ở GĐ 1 và 2, đề Bằng 2 đúng cấu trúc
async function gd2() {
  const g = await mo({ viewport: co.pc }), p = g.page;
  try {
    const loi = await p.evaluate(() => { const L = new Set(); for (const [m, K] of Object.entries(XO.KICH)) { if (new Set(K.map(k => k.id)).size !== K.length) L.add('trùng ' + m); for (const k of K) for (const i of [...(k.its || []), ...(k.buoc || []).flatMap(b => b.its || [])]) if (!XO.ITEMS[i]) L.add(m + ' ' + k.id + ': ' + i); }
      for (const m of ['hoiduong', 'veso', 'dicho', 'hangrong', 'tuchoi']) for (const gd of [2, 3]) if (gd > 2 || m !== 'tuchoi') for (let q = 0; q < 40; q++) for (const b of [XO.Mini.ds[m].tao(gd)].flatMap(x => x.buoc || x)) for (const i of b.its || []) if (!XO.ITEMS[i]) L.add(m + ' bước: ' + i); return [...L]; }); assert.deepEqual(loi, []);
    const de = await p.evaluate(() => { const L = new Set(); let ok = 0; for (let q = 0; q < 200; q++) { const d = XO.deThi(2); if (d.length !== 20) L.add('số câu ' + d.length); if (d.filter(x => XO.ITEMS[x.its[0]]?.gd === 2).length < 10) L.add('ít GĐ2'); if (d.filter(x => !x.its.length).length !== 2) L.add('đoạn'); if (d.some(x => new Set(x.a.map(a => Array.isArray(a) ? a[0] : a)).size !== 3)) L.add('đáp án trùng'); ok++; } return [...L]; }); assert.deepEqual(de, []);
    const de3 = await p.evaluate(() => { const L = new Set(); for (let q = 0; q < 200; q++) { const d = XO.deThi(3); if (d.length !== 20) L.add('số câu ' + d.length); if (d.filter(x => XO.ITEMS[x.its[0]]?.gd === 3).length < 10) L.add('ít GĐ3'); if (d.filter(x => ['cauqua', 'cautruoc', 'across', 'then2'].includes(x.its[0])).length < 3) L.add('thiếu cầu'); if (d.some(x => new Set(x.a.map(a => Array.isArray(a) ? a[0] : a)).size !== 3)) L.add('đáp án trùng'); } return [...L]; }); assert.deepEqual(de3, []);
    for (const m of ['hoiduong', 'veso', 'dicho', 'hangrong']) assert.ok(await p.evaluate(m => XO.KICH[m].filter(k => k.gd === 3).length, m) >= 8, m); for (const m of ['hoiduong', 'veso', 'dicho', 'hangrong', 'tuchoi', 'caphe']) await choiHet(p, m, 3, [3]);
    await p.evaluate(() => { XO.Save.d.bang = 1; }); for (const m of ['hoiduong', 'veso', 'dicho', 'hangrong']) await choiHet(p, m, 2, m === 'hoiduong' || m === 'veso' ? [1, 2] : [2]);
    assert.deepEqual(g.errors, []); console.log('ok giai đoạn 2');
  } finally { await g.dong(); }
}
// từ chối khéo: đủ ba mức, ba tầng, chấm 1 / 0,5 / 0
async function tuchoi(ten) {
  const g = await mo({ viewport: co[ten], touch: ten === 'dt' }), p = g.page;
  try {
    const loi = await p.evaluate(() => { const L = new Set(), K = XO.KICH.tuchoi; if (K.length < 20) L.add('thiếu'); for (const k of K) { if (k.tang.length !== 3) L.add(k.id); for (const t of k.tang) if (t.a.map(x => x[2]).join() !== 'kheo,cung,long' || t.a.some(x => !x[0] || !x[1]) || !t.vi) L.add(k.id + ' mức'); }
      for (let q = 0; q < 300; q++) { const b = XO.Mini.ds.tuchoi.tao(3).buoc; if (b.length !== 6 || b.filter(x => x.k === 'thu').length !== 3 || new Set(b[3].a.map(x => x[0])).size !== 3) L.add('bước'); } return [...L]; }); assert.deepEqual(loi, []);
    await p.evaluate(() => { XO.Save.d.bang = 2; XO.Mini.choi('tuchoi', { gd: 3 }); XO.step(3); }); await g.shot('tc1-' + ten); assert.ok(await khungRong(p));
    const cham = async v => { await p.evaluate(() => { while (XO.Mini.b.k !== 'thu') { XO.Mini.tra(XO.Mini.dapAn()); XO.Mini.tiep(); } }); const t = await p.evaluate(() => XO.Mini.kq.dung); await p.click(`[data-a="c:${v}"]`); return [await p.evaluate(() => XO.Mini.kq.dung) - t, await p.innerText('.dap')]; };
    const c = await cham(1); assert.equal(c[0], .5); assert.match(c[1], /Hiểu được, nhưng nghe thô/); assert.doesNotMatch(c[1], /Chưa đúng/); await g.shot('tc2-' + ten); assert.ok(await khungRong(p)); await p.evaluate(() => XO.Mini.tiep());
    const l = await cham(2); assert.equal(l[0], 0); assert.match(l[1], /nhận lời/); await p.evaluate(() => XO.Mini.tiep()); assert.equal((await cham(0))[0], 1); await p.evaluate(() => { XO.Mini.tiep(); XO.Mini.tra(XO.Mini.dapAn()); XO.Mini.tiep(); });
    assert.deepEqual(await p.evaluate(() => [XO.Mini.kq.dung, XO.Mini.kq.tien, XO.Save.d.money]), [4.5, 9, 9]); await choiHet(p, 'tuchoi', 6, [3, 4]); assert.deepEqual(g.errors, []); console.log('ok từ chối', ten);
  } finally { await g.dong(); }
}
// giai đoạn 5: đủ kịch bản và chơi trọn được; người mới (chưa có bằng) không bao giờ gặp nội dung khó hơn giai đoạn 1
async function gd5() {
  const g = await mo({}), p = g.page;
  try {
    const n = await p.evaluate(() => Object.fromEntries(Object.entries(XO.KICH).map(([m, L]) => [m, L.filter(k => k.gd === 5).length]))); for (const m of ['hoiduong', 'veso', 'dicho', 'hangrong', 'tuchoi', 'suco']) assert.ok(n[m] >= 10, m + ' ' + n[m]); assert.equal(n.caphe, 24);
    const la = await p.evaluate(() => { const L = new Set(), f = (x, k) => { if (Array.isArray(x)) x.forEach(y => f(y, k)); else if (x && typeof x === 'object') for (const i in x) { if (i === 'its') { for (const t of x[i] || []) if (!XO.ITEMS[t]) L.add(k + ' ' + t); } else f(x[i], k); } }; for (const m in XO.KICH) for (const k of XO.KICH[m]) f(k, k.id); return [...L]; }); assert.deepEqual(la, []);
    const kho = await p.evaluate(() => { const d = XO.Save.d, L = new Set(), M = XO.Mini; d.bang = 0; for (let i = 0; i < 2000; i++) for (const t of tuMoi(8)) if (t.gd > 1) L.add(t.id);
      for (const m of ['hoiduong', 'veso', 'tumoi']) for (let i = 0; i < 60; i++) { M.choi(m); for (const b of M.B) for (const t of b.its || []) if ((XO.ITEMS[t]?.gd || 1) > 1) L.add(m + ' ' + t); } M.thoat(); return [...L]; }); assert.deepEqual(kho, []);
    for (const m of ['hoiduong', 'veso', 'dicho', 'hangrong', 'tuchoi', 'caphe', 'suco', 'radio']) await choiHet(p, m, 40, [5]); assert.deepEqual(g.errors, []); console.log('ok giai đoạn 5');
  } finally { await g.dong(); }
}
// cả tám mini game chạy trọn ở mọi giai đoạn đã có nội dung, kể cả giai đoạn 5 lấy lại nội dung cũ
async function gd4() {
  const g = await mo({}), p = g.page;
  try {
    for (const m of ['hoiduong', 'veso', 'dicho', 'hangrong', 'tuchoi']) assert.ok(await p.evaluate(m => XO.KICH[m].filter(k => k.gd === 4).length, m) >= 8, m);
    const D = { hoiduong: 1, veso: 1, dicho: 2, hangrong: 2, tuchoi: 3, caphe: 3, suco: 4, radio: 4 }; assert.deepEqual(await p.evaluate(() => Object.keys(XO.Mini.ds).filter(id => !['thu', 'tumoi', 'thunoi'].includes(id)).sort()), Object.keys(D).sort());
    for (const [m, tu] of Object.entries(D)) await choiHet(p, m, 12, [1, 2, 3, 4, 5].filter(x => x >= tu)); assert.deepEqual(g.errors, []); console.log('ok tám mini game mọi giai đoạn');
  } finally { await g.dong(); }
}
// sự cố: mọi nút tới được, đường nào cũng hết trong tám bước, có đường trọn điểm; trả lời vụng thì có thêm lượt gỡ lại
async function suco(ten) {
  const g = await mo({ viewport: co[ten], touch: ten === 'dt' }), p = g.page;
  try {
    const loi = await p.evaluate(() => { const L = [], K = XO.KICH.suco; if (K.length < 16) L.push('thiếu'); for (const s of K) {
      const gap = new Set(), dai = (id, d) => { if (d > 8) { L.push(s.id + ' vòng lặp'); return false; } const n = s.nut[id]; if (!n) { L.push(`${s.id} thiếu nút ${id}`); return false; } gap.add(id); return n.a.map(a => (a[2] === null ? true : dai(a[2], d + 1)) && a[3] === 1).some(Boolean); };
      if (!dai(s.dau, 1)) L.push(s.id + ' không có đường trọn điểm'); for (const [id, n] of Object.entries(s.nut)) { if (!gap.has(id)) L.push(`${s.id} nút ${id} không tới được`); if (n.a.length !== 3 || n.a.map(a => a[3]).join() !== '1,0.5,0' || new Set(n.a.map(a => a[0])).size !== 3) L.push(`${s.id} ${id} đáp án`); } } return L; }); assert.deepEqual(loi, []);
    const thu = kieu => p.evaluate(kieu => { const M = XO.Mini; XO.Save.d.bang = 3; M.choi('suco', { kb: 'xe-xep-lop' }); let n = 0; while (M.b && n++ < 20) { if (M.b.k === 'nut') M.tra(M.b.a.findIndex(a => a[3] === kieu)); else M.tra(M.dapAn()); M.tiep(); } return [n, M.kq.tong, M.kq.dung]; }, kieu);
    assert.deepEqual([await thu(1), await thu(.5), await thu(0)], [[5, 5, 5], [5, 5, 3.5], [6, 6, 2]]);
    await p.evaluate(() => { XO.Voice.mode = 'text'; XO.Mini.choi('suco', { kb: 'quen-dien-thoai' }); XO.step(3); }); assert.equal(await p.locator('.mtien i').count(), 5); await g.shot('suco1-' + ten); assert.ok(await khungRong(p));
    await p.evaluate(() => { const M = XO.Mini; M.bam('c:' + M.b.a.findIndex(a => a[3] === 0)); XO.step(2); }); assert.match(await p.innerText('#man'), /Chưa ổn/); assert.equal(await p.isDisabled('[data-a="tiep"]'), false); await g.shot('suco2-' + ten); assert.ok(await khungRong(p));
    await p.click('[data-a="tiep"]'); await p.evaluate(() => XO.step(2)); assert.match(await p.innerText('#man'), /Have you got it or not/); await choiHet(p, 'suco', 20, [4, 5]); assert.deepEqual(g.errors, []); console.log('ok sự cố', ten);
  } finally { await g.dong(); }
}
// radio: bấm và gõ như người chơi thật, nộp thiếu thì nhắc một lần, chấm từng câu
async function radio(ten) {
  const g = await mo({ viewport: co[ten], touch: ten === 'dt' }), p = g.page;
  try {
    await p.evaluate(() => { XO.Save.d.bang = 3; XO.Voice.mode = 'text'; XO.Mini.choi('radio', { loai: 'doc', bai: 'quan-sach' }); XO.step(3); }); await g.shot('radio0-' + ten); await p.click('[data-a="luyen"]'); await g.shot('radio1-' + ten); assert.ok(await khungRong(p));
    if (ten === 'dt') { const c = await p.evaluate(() => { const o = document.querySelector('.baidoc'), h = document.querySelector('.hoi li'), a = o.getBoundingClientRect(), b = h.getBoundingClientRect(); return [parseFloat(getComputedStyle(o).fontSize) >= 16, a.top < innerHeight && b.top < innerHeight, [...document.querySelectorAll('.nhom button, .nhom input')].every(e => e.getBoundingClientRect().height >= 43.5)]; }); assert.deepEqual(c, [true, true, true]); await p.evaluate(() => document.querySelector('.hoi li:last-child').scrollIntoView({ block: 'end' })); const v = await p.evaluate(() => { const a = document.querySelector('.baidoc').getBoundingClientRect(); return a.bottom > 100 && a.top < innerHeight; }); assert.ok(v, 'bài đọc phải còn trên màn khi cuộn câu hỏi'); await g.shot('radio2-' + ten); }
    await p.click('[data-a="q:0:T"]'); await p.click('[data-a="q:1:T"]'); await p.fill('[data-q="3"]', 'The Mountains.'); await p.click('[data-a="tiep"]'); assert.match(await p.innerText('.nhom .dap'), /Còn 3 câu/); assert.equal(await p.inputValue('[data-q="3"]'), 'The Mountains.');
    await p.click('[data-a="tiep"]'); assert.deepEqual(await p.evaluate(() => [XO.Mini.kq.dung, XO.Mini.kq.tong, XO.Mini.kq.sai.length]), [2, 6, 4]); assert.match(await p.innerText('#man'), /Not Given[\s\S]*Bài không nói tới/); assert.match(await p.innerText('.hoi li:nth-child(2) .gt'), /shop now has more titles/); await g.shot('radio3-' + ten); assert.ok(await khungRong(p)); await p.click('[data-a="tiep"]'); await p.evaluate(() => XO.step(2)); await g.shot('radio4-' + ten); assert.equal(await p.evaluate(() => XO.Save.d.mini.radio.n), 1);
    // nghe: chưa nộp thì không thấy lời bài; nộp rồi mới hiện
    await p.evaluate(() => { XO.Mini.choi('radio', { loai: 'nghe', bai: 'thue-xe' }); XO.step(2); }); await p.click('[data-a="thi"]'); assert.doesNotMatch(await p.innerText('#man'), /Riverside Bikes/); await p.click('[data-a="phat"]'); await g.shot('radio5-' + ten); assert.ok(await khungRong(p)); assert.equal(await p.locator('[data-a="phat"]').count(), 0); await p.evaluate(() => { const M = XO.Mini; M.tra(M.dapAn()); XO.step(2); }); assert.match(await p.innerText('#man'), /Riverside Bikes/); await g.shot('radio6-' + ten); assert.equal(await p.evaluate(() => XO.Mini.kq.dung), 5);
    await p.evaluate(() => { XO.mute = true; XO.Mini.choi('radio', { loai: 'nghe' }); }); await p.click('[data-a="doi"]'); assert.equal(await p.evaluate(() => XO.Mini.b.bai.loai), 'doc'); await choiHet(p, 'radio', 20, [4, 5]);
    await p.evaluate(() => { XO.Mini.choi('radio', { loai: 'nghe' }); XO.Mini.bamNhom('luyen'); XO.Mini.phat(); XO.Mini.thoat(); }); await p.waitForTimeout(300); assert.deepEqual(g.errors, []); console.log('ok radio', ten);
  } finally { await g.dong(); }
}
// cà phê: không micro vẫn đi hết bằng đồng hồ và danh sách tự kiểm
async function caphe(ten) {
  const g = await mo({ viewport: co[ten], touch: ten === 'dt' }), p = g.page;
  try {
    assert.deepEqual(await p.evaluate(() => [XO.phanTich('I like it because it is cheap. On the other hand, it is far.', ['on the other hand', 'by far']), XO.phanTich('', ['x']), XO.phanTich('food food food food food is is is is is').lap]), [{ soTu: 14, cumDung: ['on the other hand'], tuNoi: ['because', 'on the other hand'], lap: [] }, { soTu: 0, cumDung: [], tuNoi: [], lap: [] }, ['food']]);
    const loi = await p.evaluate(() => { const L = [], K = XO.KICH.caphe, w = s => s.split(/\s+/).length; if (K.filter(k => k.p === 3).length < 12 || K.filter(k => k.p === 1).length < 12 || K.filter(k => k.p === 2).length < 12) L.push('thiếu'); for (const k of K) if (k.p === 1) { if (k.q.length !== 4) L.push(k.id); for (const q of k.q) for (const c of q.cum) if (!XO.phanTich(q.mau, [c]).cumDung.length) L.push(k.id + ': ' + c); } else if (k.p === 3) { if (k.q.length !== 4 || !K.some(t => t.p === 2 && t.id === k.the)) L.push(k.id); for (const q of k.q) { if (w(q.mau) < 60 || w(q.mau) > 100) L.push(`${k.id} ${w(q.mau)}: ${q.en}`); if (q.khung?.length !== 4) L.push(k.id + ' khung'); for (const c of q.khung) if (!XO.phanTich(q.mau, [c]).cumDung.length) L.push(`${k.id}: ${c}`); } } else { if (w(k.mau) < 150 || w(k.mau) > 200) L.push(k.id + ' ' + w(k.mau)); if (k.goi.length !== 4) L.push(k.id + ' gợi ý'); } return L; }); assert.deepEqual(loi, []);
    await p.evaluate(() => { XO.Save.d.bang = 2; XO.Mic.mode = ''; XO.Mini.choi('caphe'); XO.step(3); }); assert.equal(await p.isDisabled('[data-a="xong"]'), true); await p.click('[data-a="bat"]');
    await p.evaluate(() => { for (let i = 0; i < 9; i++) XO.Mini.tichNoi(); }); assert.ok(await p.evaluate(() => XO.Mini.N.da >= 9)); await p.evaluate(() => XO.Mini.tichNoi()); await g.shot('cf1-' + ten); assert.ok(await khungRong(p)); await p.click('[data-a="xong"]'); await p.evaluate(() => XO.step(2)); await g.shot('cf2-' + ten); assert.ok(await khungRong(p)); assert.match(await p.innerText('#man'), /không phải điểm IELTS/); assert.doesNotMatch(await p.innerText('#man'), /band/i);
    await p.click('.tukiem label'); await p.click('[data-a="tiep"]'); assert.equal(await p.evaluate(() => XO.Mini.i), 1);
    // hết giờ nói thì tự sang phần xem lại; thẻ Part 2 có 60 giây chuẩn bị
    await p.evaluate(() => { const M = XO.Mini; while (M.i < 4) { M.bamNoi('bat'); while (M.N.pha === 'noi') M.tichNoi(); M.bamNoi('tiep'); } XO.step(2); }); assert.deepEqual(await p.evaluate(() => [XO.Mini.N.pha, XO.Mini.N.con > 57]), ['cb', true]); await g.shot('cf3-' + ten); assert.ok(await khungRong(p));
    await p.click('[data-a="noiluon"]'); assert.deepEqual(await p.evaluate(() => [XO.Mini.N.pha, XO.Mini.N.con, XO.Mini.N.chay]), ['noi', 120, false]); await p.evaluate(() => { const M = XO.Mini; M.bamNoi('bat'); while (M.N.pha === 'noi') M.tichNoi(); XO.step(2); }); await g.shot('cf4-' + ten); await p.evaluate(() => { XO.Mini.bamNoi('tiep'); XO.step(2); });
    assert.match(await p.innerText('#man'), /không phải điểm IELTS/); assert.deepEqual(await p.evaluate(() => [XO.Mini.kq.dung, XO.Save.d.mini.caphe.qua]), [5, 1]); await g.shot('cf5-' + ten); await choiHet(p, 'caphe', 3, [3]);
    // giai đoạn 4: thẻ Part 2 rồi bốn câu Part 3 cùng chủ đề, có khung trả lời
    await p.evaluate(() => { XO.Save.d.bang = 3; const M = XO.Mini; M.choi('caphe', { phan: 3 }); while (M.i < 1) M.tra(M.dapAn()), M.tiep(); XO.step(2); }); assert.deepEqual(await p.evaluate(() => [XO.Mini.B.map(b => b.p).join(''), XO.Mini.B.slice(1).every(b => b.goi.length === 4)]), ['23333', true]); assert.match(await p.innerText('#man'), /Ý kiến[\s\S]*Nhượng bộ/); await g.shot('cf6-' + ten); assert.ok(await khungRong(p)); await choiHet(p, 'caphe', 6, [4]); await p.evaluate(() => { XO.Save.d.bang = 2; });
    // thoát giữa chừng: đồng hồ dừng
    await p.evaluate(() => { XO.Mini.choi('caphe'); XO.Mini.thoat(); XO.Mini.tichNoi(); }); await p.waitForTimeout(1200); assert.deepEqual(g.errors, []); console.log('ok cà phê', ten);
  } finally { await g.dong(); }
}
// micro ngắt hai lần giữa bài: phần đã nghe còn nguyên; bị từ chối quyền thì nói không cần micro
async function cfmic() {
  const g = await mo({ init: () => { let P, F, S; const d = { onPartial: f => P = f, onFinal: f => F = f, onState: f => S = f, start: async () => { if (window.DENY) throw { code: 'not_granted' }; setTimeout(() => { F({ text: window.SAY }); S({ state: 'idle', reason: 'stopped' }); }, 30); }, stop: async () => { } }; window.claude = { use: async n => n === 'dictation' ? d : null }; } }), p = g.page;
  try {
    await p.waitForFunction(() => XO.Mic.mode === 'dic'); await p.evaluate(() => { XO.Save.d.bang = 2; XO.Mini.choi('caphe'); });
    for (const s of ['I like it because', 'it is quiet and', 'for example I read there']) { await p.evaluate(s => { window.SAY = s; }, s); await p.click('[data-a="noi"]'); await p.waitForFunction(s => !XO.Mic.on && XO.Mini.N.chu.endsWith(s), s); assert.equal(await p.evaluate(() => XO.Mini.N.chay), false); }
    assert.equal(await p.evaluate(() => XO.Mini.N.chu), 'I like it because it is quiet and for example I read there'); await p.evaluate(() => XO.Mini.xemLai()); assert.match(await p.innerText('#man'), /13 từ[\s\S]*because, for example/);
    await p.click('[data-a="tiep"]'); await p.evaluate(() => { window.DENY = 1; }); await p.click('[data-a="noi"]'); await p.waitForSelector('[data-a="bat"]'); await p.click('[data-a="bat"]'); assert.equal(await p.evaluate(() => XO.Mini.N.chay), true); assert.deepEqual(g.errors, []); console.log('ok cà phê micro');
  } finally { await g.dong(); }
}
const PHAN = { gd4, gd5, suco: () => suco('pc'), sucodt: () => suco('dt'), radio: () => radio('pc'), radiodt: () => radio('dt'), tuchoi: () => tuchoi('pc'), tuchoidt: () => tuchoi('dt'), caphe: () => caphe('pc'), caphedt: () => caphe('dt'), cfmic, gd2, cho: () => cho('pc'), chodt: () => cho('dt'), rong: () => rong('pc'), rongdt: () => rong('dt'), pho: () => pho('pc'), phodt: () => pho('dt'), duong1: () => duong('pc', ['kenh', 'quan1', 'cholon', 'phoco', 'hoguom']), duong2: () => duong('dt', ['tapthe', 'dalat', 'hoian', 'hue', 'cantho']), veso: () => veso('pc'), vesodt: () => veso('dt'), hoc: () => hoc('pc'), hocdt: () => hoc('dt'), khung: () => khung('pc'), khungdt: () => khung('dt'), noi };
// mở nhiều nhất bốn trình duyệt một lúc
const chon = process.argv.slice(2), hang = chon.length ? chon : Object.keys(PHAN);
await Promise.all([0, 1, 2, 3].map(async () => { while (hang.length) await PHAN[hang.shift()](); }));
