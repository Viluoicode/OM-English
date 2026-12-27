// Mở dist/index.html, để bot có sẵn trong game (XO.auto) chạy hết một cuốc.
// Dùng: node test/smoke.mjs [cung] [kiểu bài] [khách]   ví dụ: node test/smoke.mjs quan1 tien olu
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const [map = 'kenh', kind = 'tien', who = 'emma'] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => m.type() === 'error' && errors.push(m.text()));

let result;
try {
  await page.goto(new URL('../dist/index.html', import.meta.url).href);
  await page.waitForFunction(() => window.READY || /WebGL 2/.test(document.querySelector('#nap p').textContent), null, { timeout: 180000 });
  if (!await page.evaluate(() => !!window.READY)) throw new Error('Game did not boot: ' + errors.join('; '));
  await page.screenshot({ path: new URL('menu.png', import.meta.url).pathname });

  await page.evaluate(async ([map, kind, who]) => {
    XO.hold = true; XO.auto = true; // tự bấm từng khung hình thay cho requestAnimationFrame
    Object.assign(XO.Save.d, { seen: 1, bang: 4 });
    Object.assign(XO.Save.d.set, { q: 'nhe', kieu: kind });
    if (map !== XO.M.id) await XO.G.doi(map, () => {});
    XO.UI.hide(); XO.G.begin(who, 1);
  }, [map, kind, who]);

  // tối đa 6 phút trong game, mỗi lượt 2 giây
  for (let i = 0; i < 180; i++) {
    result = await page.evaluate(() => {
      if (XO.G.state === 'meet') XO.G.go();
      XO.step(120);
      const r = XO.G.ride;
      return { state: XO.G.state, screen: XO.UI.sc?.id, stars: r?.stars, wrong: r?.wrong, fare: r?.fare, tip: r?.tip, lines: r?.log.length };
    });
    if (result.screen === 'kq') break;
  }
  await page.screenshot({ path: new URL('result.png', import.meta.url).pathname });
} finally {
  await browser.close();
}
console.log(map, kind, who, result, errors.length ? errors : 'no page errors');
if (result?.screen !== 'kq' || errors.length) process.exit(1);
