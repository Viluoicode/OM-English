// Mở dist/index.html để kiểm tra. save: bản lưu có sẵn (object hoặc chuỗi thô)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

export async function mo({ save, viewport = { width: 960, height: 540 }, touch = false, init } = {}) {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport, hasTouch: touch, isMobile: touch }), errors = [];
  page.on('pageerror', e => { errors.push(e.message); page.evaluate(() => { window.LOI = 1; }).catch(() => { }); }); page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  if (save !== undefined) await page.addInitScript(s => { if (!sessionStorage.daNap) { sessionStorage.daNap = 1; localStorage.setItem('xeom-english-1', s); } }, typeof save === 'string' ? save : JSON.stringify(save));
  if (init) await page.addInitScript(init);
  await page.goto(new URL('../dist/index.html', import.meta.url).href);
  // lỗi lúc khởi động thì báo ngay, không đợi hết giờ
  try { await page.waitForFunction(() => window.READY || window.LOI, null, { timeout: 45000 }); } catch (e) { await browser.close(); throw new Error('game không mở được: ' + (errors.join(' | ') || e.message)); }
  if (!await page.evaluate(() => window.READY)) { await browser.close(); throw new Error('game không mở được: ' + errors.join(' | ')); }
  await page.evaluate(() => { XO.hold = XO.mute = true; });
  return { page, errors, shot: n => page.screenshot({ path: new URL(n + '.png', import.meta.url).pathname }), dong: () => browser.close() };
}
