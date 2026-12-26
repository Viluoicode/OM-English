// Mở dist/index.html để kiểm tra. save: bản lưu có sẵn (object hoặc chuỗi thô)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

export async function mo({ save, viewport = { width: 960, height: 540 }, touch = false, init } = {}) {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport, hasTouch: touch, isMobile: touch }), errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  if (save !== undefined) await page.addInitScript(s => { if (!sessionStorage.daNap) { sessionStorage.daNap = 1; localStorage.setItem('xeom-english-1', s); } }, typeof save === 'string' ? save : JSON.stringify(save));
  if (init) await page.addInitScript(init);
  await page.goto(new URL('../dist/index.html', import.meta.url).href);
  await page.waitForFunction(() => window.READY, null, { timeout: 100000 });
  await page.evaluate(() => { XO.hold = XO.mute = true; });
  return { page, errors, shot: n => page.screenshot({ path: new URL(n + '.png', import.meta.url).pathname }), dong: () => browser.close() };
}
