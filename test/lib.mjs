// Mở dist/index.html để kiểm tra. save: bản lưu có sẵn (object hoặc chuỗi thô)
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');

export async function mo({ save, viewport = { width: 960, height: 540 }, touch = false, init, web = false } = {}) {
  // web: mở qua http như lúc chơi thật. Test nào tải lại trang thì cần, vì Chromium có lúc quên localStorage của file://
  const url = new URL('../dist/index.html', import.meta.url), sv = web && createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(q.url === '/' ? readFileSync(url) : ''); }); if (sv) await new Promise(r => sv.listen(0, '127.0.0.1', r));
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport, hasTouch: touch, isMobile: touch }), errors = [];
  page.on('pageerror', e => { errors.push(e.message); page.evaluate(() => { window.LOI = 1; }).catch(() => { }); }); page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  if (save !== undefined) await page.addInitScript(s => { if (localStorage.getItem('xeom-english-1') === null) localStorage.setItem('xeom-english-1', s); /* tải lại trang thì giữ bản lưu mới */ }, typeof save === 'string' ? save : JSON.stringify(save));
  if (init) await page.addInitScript(init);
  await page.goto(sv ? `http://127.0.0.1:${sv.address().port}/` : url.href);
  // lỗi lúc khởi động thì báo ngay, không đợi hết giờ
  try { await page.waitForFunction(() => window.READY || window.LOI, null, { timeout: 45000 }); } catch (e) { await browser.close(); sv && sv.close(); throw new Error('game không mở được: ' + (errors.join(' | ') || e.message)); }
  if (!await page.evaluate(() => window.READY)) { await browser.close(); sv && sv.close(); throw new Error('game không mở được: ' + errors.join(' | ')); }
  await page.evaluate(() => { XO.hold = XO.mute = true; });
  return { page, errors, shot: n => page.screenshot({ path: new URL(n + '.png', import.meta.url).pathname }), dong: async () => { await browser.close(); sv && sv.close(); } };
}
