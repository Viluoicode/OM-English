// Trang thử nhờ Claude góp ý (thu/gop-y.html), với Claude giả. Dùng: node test/gopy.mjs
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'), url = new URL('../thu/gop-y.html', import.meta.url).href;
const br = await chromium.launch(), loi = [];
async function mo(kieu, vp = { width: 1280, height: 800 }) {
  const c = await br.newContext({ viewport: vp }), p = await c.newPage(); p.on('pageerror', e => loi.push(e.message)); await p.route(/fonts\.g/, r => r.abort());
  await p.addInitScript(kieu => { if (kieu === 'top') return; const s = () => { }; s.json = (nhac, o) => { window.NHAC = nhac; window.LAN = (window.LAN || 0) + 1; return new Promise((xong, hong) => { o.signal.addEventListener('abort', () => hong({ code: 'cancelled' })); if (window.CHO) return; setTimeout(() => { o.onText({ text: '{', delta: '{' }); window.LOI ? hong({ code: window.LOI, message: '' }) : xong(window.TRA); }, 20); }); }; window.claude = { use: async () => kieu === 'null' ? null : s }; }, kieu);
  await p.goto(url); return p;
}
const xong = p => p.waitForFunction(() => document.querySelector('#dung').hidden), tin = p => p.innerText('#tin');
const TRA = { chung: 'Bạn viết <b>rõ</b> ý.', y: [true, true, false], loi: [{ trich: 'can not coming', sua: 'cannot come', visao: 'Sau can là động từ nguyên mẫu.', nhom: 'np' }, { trich: 'TUAN agree', sua: 'Tuan agreed', visao: 'Thì quá khứ.', nhom: 'np' }, { trich: 'not in the text', sua: 'x', visao: 'bịa', nhom: 'tu' }, { trich: 'day off', sua: 'day off', visao: 'giống nhau' }, 5, null], tot: [{ trich: 'I am very sorry', visao: 'Lịch sự.' }], nhom: { de: 'Ổn', mach: '<img src=x onerror=window.HONG=1>', tu: 3 }, tiep: 'Luyện thì.' };
try {
  const p = await mo('co'); await p.waitForFunction(() => /Viết bài/.test(document.querySelector('#tin').textContent)); assert.ok(await p.isDisabled('#hoi'));
  // mọi lỗi cài sẵn phải nằm đúng trong bài thử, mỗi cụm một lần
  await p.click('#mau'); assert.ok(await p.isEnabled('#hoi')); await p.evaluate(t => { window.TRA = t; }, TRA); await p.click('#hoi'); await xong(p);
  assert.match(await tin(p), /Xong/); assert.equal(await p.locator('#loi>li').count(), 2); assert.equal(await p.locator('.giay mark').count(), 3); assert.equal((await p.innerText('.giay')).replace(/\d/g, ''), await p.inputValue('#bai')); assert.match(await p.innerText('#so'), /bắt được 2\/5, góp ý thêm 0/); assert.match(await p.innerText('#so'), /1 câu trích sai/); assert.match(await p.innerText('#kq'), /<b>rõ<\/b>/); assert.equal(await p.evaluate(() => window.HONG), undefined);
  assert.match(await p.evaluate(() => NHAC), /I can not coming to work today/); await p.click('[data-c="0:dung"]'); await p.click('[data-c="1:sai"]'); assert.match(await p.innerText('#so'), /1 đúng, 1 sai, 0 chưa xem/); assert.doesNotMatch(await p.innerText('#so'), /fever/);
  await p.screenshot({ path: new URL('gopy-pc.png', import.meta.url).pathname, fullPage: true });
  // dừng, lỗi tạm thời, trả lời hỏng: bài còn nguyên và bấm lại được
  await p.evaluate(() => { window.CHO = 1; }); await p.click('#hoi'); await p.click('#dung'); await xong(p); assert.match(await tin(p), /Đã dừng/); await p.evaluate(() => { window.CHO = 0; });
  for (const [m, r] of [['rate_limited', /quá nhiều lượt/], ['refused', /không góp ý được/], ['la', /Kết nối/]]) { await p.evaluate(m => { window.LOI = m; }, m); await p.click('#hoi'); await xong(p); assert.match(await tin(p), r); assert.ok(await p.isEnabled('#hoi')); }
  await p.evaluate(() => { window.LOI = ''; window.TRA = [1]; }); await p.click('#hoi'); await xong(p); assert.match(await tin(p), /không đúng mẫu/);
  // không tự gửi lại, bị từ chối quyền thì khoá nút
  const lan = await p.evaluate(() => LAN); assert.equal(lan, 6); await p.evaluate(() => { window.LOI = 'not_granted'; }); await p.click('#hoi'); await xong(p); assert.ok(await p.isDisabled('#hoi'));
  // bài riêng không mất khi điền bài thử, đổi đề, tải lại
  await p.click('#de-task2'); await p.fill('#bai', 'My own words here are safe and sound, thank you all.'); await p.click('#mau'); await p.click('#mau'); assert.match(await p.inputValue('#bai'), /^My own/); await p.click('#de-tin'); await p.reload(); await p.click('#de-task2'); assert.match(await p.inputValue('#bai'), /^My own/);
  for (const id of ['tin', 'danhgia', 'task2']) { await p.click('#de-' + id); }
  for (const [k, vp] of [['top'], ['null', { width: 360, height: 780 }]]) { const q = await mo(k, vp); await q.waitForFunction(() => /không nhờ Claude được/.test(document.querySelector('#tin').textContent)); await q.click('#mau'); assert.ok(await q.isDisabled('#hoi')); }
  const m = await mo('co', { width: 360, height: 780 }); await m.click('#mau'); await m.evaluate(t => { window.TRA = t; }, TRA); await m.click('#hoi'); await xong(m); await m.locator('#loi>li').first().waitFor(); assert.ok(await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await m.screenshot({ path: new URL('gopy-dt.png', import.meta.url).pathname, fullPage: true });
  // lỗi cài sẵn: có mặt đúng một lần
  const html = await (await import('node:fs')).promises.readFile(new URL('../thu/gop-y.html', import.meta.url), 'utf8'), i = html.indexOf('const DE = ['), DE = Function(html.slice(i, html.indexOf('];', i) + 2) + 'return DE')(); for (const d of DE) for (const l of d.loi) assert.equal(d.mau.split(l).length, 2, l);
  assert.deepEqual(loi, []); console.log('ok góp ý');
} finally { await br.close(); }
