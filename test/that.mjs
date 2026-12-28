// Chơi thật từ người mới: máy tính chỉ dùng phím, điện thoại chỉ chạm. Không gọi hàm của game để trả lời, chỉ đọc đáp án.
// Dùng: node test/that.mjs pc|dt vao|<mã mini game>...
import assert from 'node:assert/strict';
import { mo } from './lib.mjs';
const [ten = 'pc', ...ds] = process.argv.slice(2), dt = ten === 'dt', vao = ds.includes('vao') || !ds.length;
const g = await mo({ viewport: dt ? { width: 390, height: 844 } : { width: 1280, height: 720 }, touch: dt, web: true, save: vao ? undefined : { v: 1, seen: 1, bang: 4, stars: 150, set: { q: 'nhe' } } }), p = g.page, toi = [];
// XO.hold giữ nguyên: cảnh 3D không chạy (máy test không có card đồ hoạ), mọi nút bấm vẫn thật
const cho = (f, a) => p.waitForFunction(f, a, { timeout: 15000 });
// tới một nút rồi bấm: chạm thật, hoặc Tab tới nơi rồi Enter
async function bam(sel) {
  await p.waitForSelector(sel + ':not([disabled])', { state: 'visible', timeout: 15000 });
  if (dt) return p.locator(sel).first().tap({ timeout: 6000 });
  for (let i = 0; i < 90; i++) { if (await p.evaluate(s => document.activeElement?.matches(s), sel)) { if (i > 25) toi.push(`${sel}: ${i} lần Tab`); return p.keyboard.press('Enter'); } await p.keyboard.press('Tab'); }
  throw new Error('phím Tab không tới được ' + sel);
}
const go = async s => { if (dt) await p.locator('#go').tap(); else assert.equal(await p.evaluate(() => document.activeElement?.id), 'go', 'ô gõ phải sẵn sàng'); await p.keyboard.type(s); };
let thuTrong = 0;
async function buoc() {
  const b = await p.evaluate(() => { const M = XO.Mini, b = M.b; return { i: M.i, k: b.k, d: M.dapAn(), hoi: b.hoi?.map(h => h.k), it: b.k === 'xep' ? b.cau : 0, chu: document.querySelector('#man').scrollWidth <= innerWidth + 1 }; }); assert.ok(b.chu, 'tràn ngang ở bước ' + b.k);
  if (['xep', 'so', 'gio'].includes(b.k) && !thuTrong++) { await bam('[data-a="tiep"]'); assert.match(await p.innerText('.dap'), /trước đã|còn trống/); }
  if (b.k === 'chon' || b.k === 'thu' || b.k === 'nut') { if (dt) await bam(`[data-a="c:${b.d}"]`); else await p.keyboard.press(String(1 + await p.evaluate(d => [...document.querySelectorAll('.chon3 button')].findIndex(e => e.dataset.a === 'c:' + d), b.d))); }
  if (b.k === 'xep') for (const w of b.it) { const j = await p.evaluate(w => [...document.querySelectorAll('.khoghep button')].findIndex(e => !e.disabled && e.textContent === w), w); await bam(`[data-a="g:${j}"]`); }
  if (b.k === 'go' || b.k === 'so') await go(String(b.d));
  if (b.k === 'gio') for (const [id, n] of Object.entries(b.d)) for (let i = 0; i < n; i++) await bam(`[data-a="+:${id}"]`);
  if (b.k === 'noi') { await bam('[data-a="doixep"]'); return; }
  if (b.k === 'noidai') { if (await p.locator('[data-a="noiluon"]').count()) await bam('[data-a="noiluon"]'); await bam(await p.locator('[data-a="khongmic"]').count() ? '[data-a="khongmic"]' : '[data-a="bat"]'); assert.match(await p.innerText('#man'), /Đồng hồ đang chạy/); if (b.i) await p.evaluate(() => { for (let i = 0; i < 10; i++) XO.Mini.tichNoi(); }); /* câu đầu đợi đủ 10 giây thật, câu sau tua đồng hồ */ await cho(() => { const e = document.querySelector('[data-a="xong"]'); return e && !e.disabled; }); await bam('[data-a="xong"]'); }
  if (b.k === 'nhom') { await bam('[data-a="luyen"]'); for (const [i, k] of b.hoi.entries()) if (k === 'dien') { const s = `[data-q="${i}"]`; await p.locator(s).first()[dt ? 'tap' : 'focus'](); await p.keyboard.type(String(b.d[i])); } else await bam(`[data-a="q:${i}:${b.d[i]}"]`); }
  if (['xep', 'go', 'so', 'gio'].includes(b.k)) assert.ok(await p.evaluate(() => !document.querySelector('[data-a="tiep"]').disabled)); const nut = ['chon', 'thu', 'nut', 'gap', 'noidai'].includes(b.k) ? 1 : 2; for (let n = 0; n < nut; n++) await bam('[data-a="tiep"]');
  await cho(i => XO.Mini.i !== i, b.i);
}
async function van(id) { await cho(() => XO.Mini.b); let n = 0; while (await p.evaluate(() => !!XO.Mini.b)) { await buoc(); assert.ok(++n < 60); } const t = await p.innerText('#man h1'); console.log('ok', ten, id, n + ' bước:', t); }
try {
  if (vao) { // người mới: qua các màn đầu, vào Đời phố, học từ mới, rồi ván Hỏi đường
    await p.waitForTimeout(500); await g.shot('that-dau-' + ten); console.log((await p.innerText('body')).replace(/\s+/g, ' ').slice(0, 300));
    for (let i = 0; i < 6 && !await p.locator('[data-a="pho"]').isVisible().catch(() => false); i++) { const s = await p.evaluate(() => document.querySelector('#man [data-auto]')?.dataset.a); console.log('bấm', s); if (!s) break; await bam(`#man [data-a="${s}"]`); await p.waitForTimeout(700); }
    await bam('[data-a="pho"]'); await bam('[data-a="tu"]'); await van('tumoi'); await bam('[data-a="ve"]'); await bam('[data-a="g:hoiduong"]'); await van('hoiduong'); await g.shot('that-xong-' + ten);
  } else { await bam('[data-a="pho"]'); for (const id of ds) { await bam(`[data-a="g:${id}"]`); await van(id); await bam('[data-a="ve"]'); await p.waitForTimeout(200); } }
  assert.deepEqual(g.errors, []); if (toi.length) console.log('xa quá:', [...new Set(toi)].join('; ')); console.log('ok chơi thật', ten, ds.join(' '));
} catch (e) { await g.shot('that-loi-' + ten + '-' + (ds[0] || 'vao')); console.log('HỎNG', ten, ds.join(), (await p.evaluate(() => [XO.Mini.g?.id, XO.Mini.i, XO.Mini.b?.k, document.activeElement?.outerHTML?.slice(0, 120)]).catch(() => 0)) + '', e.message.slice(0, 600)); process.exitCode = 1; } finally { await g.dong(); }
