// Kiểm tra luyện nói bằng micro giả lập: chấm câu, trả lời trong cuốc, màn luyện nói.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
const errors = []; page.on('pageerror', e => errors.push(e.message));
const shot = n => page.screenshot({ path: new URL(n + '.png', import.meta.url).pathname });
await page.addInitScript(() => { // window.SAY là câu "người chơi" sẽ nói
  let P, F, S; const d = { onPartial: f => P = f, onFinal: f => F = f, onState: f => S = f, start: async () => { S({ state: 'listening' }); if (window.DENY) throw { code: 'not_granted' }; setTimeout(() => { P({ text: window.SAY.slice(0, 5) }); F({ text: window.SAY }); }, 60); }, stop: async () => { S({ state: 'idle', reason: 'stopped' }); } };
  window.claude = { use: async n => n === 'dictation' ? d : null };
});
try {
  await page.goto(new URL('../dist/index.html', import.meta.url).href);
  await page.waitForFunction(() => window.READY && XO.Mic.mode === 'dic', null, { timeout: 180000 });
  assert.deepEqual(await page.evaluate(() => {
    const L = ["Yes, it's a beautiful day.", 'No, I am a bus.', 'The road is blue.'];
    return [XO.chamNoi("It's fifty thousand dong.", "it's 50,000 dong").ti, XO.chamNoi('Yes, where are you going?', 'yes where you going').ti, XO.chonNoi(L, 'yes it is a beautiful day'), XO.chonNoi(L, 'no i am a bus'), XO.chonNoi(L, 'hello banana'), XO.chonNoi(L, 'it is')];
  }), [1, .8, 0, 1, -1, -1]);

  const den = () => page.evaluate(async () => { // chạy tới lúc khách bắt chuyện
    XO.hold = XO.mute = true; Object.assign(XO.Save.d, { seen: 1 }); Object.assign(XO.Save.d.set, { q: 'nhe', kieu: 'hai' });
    XO.UI.hide(); XO.G.begin('emma', 1); XO.G.go(); await new Promise(r => setTimeout(r, 600)); XO.auto = true;
    const g = XO.G.gfx, ve = g.render; g.render = () => { }; // bỏ vẽ cho nhanh
    for (let i = 0; i < 1500 && XO.G.state !== 'talk' && XO.UI.sc?.id !== 'kq'; i++) { XO.step(12); }
    g.render = ve; XO.auto = false; XO.step(1); return XO.G.state;
  });
  assert.equal(await den(), 'talk');
  await shot('talk');
  // nói câu không liên quan: không bị trừ điểm, thời gian không trôi khi đang nghe
  await page.evaluate(() => { window.SAY = 'purple banana'; }); await page.keyboard.press('KeyM'); await page.waitForTimeout(150);
  const t = await page.evaluate(() => { const a = XO.G.ride.task.t; XO.step(60); return [XO.G.state, XO.Mic.on, XO.G.ride.task.t - a]; }); assert.deepEqual(t, ['talk', true, 0]);
  await page.keyboard.press('KeyM'); await page.waitForTimeout(100);
  assert.ok(!await page.evaluate(() => XO.G.ride.task.done)); await shot('retry');
  // nói đúng câu: tự dừng và chọn câu đó
  await page.evaluate(() => { window.SAY = XO.G.ride.task.o.find(o => o.ok).en; }); await page.click('#cho .mic'); await page.waitForTimeout(300);
  assert.deepEqual(await page.evaluate(() => [XO.G.ride.task.kq, XO.G.ride.noi, XO.Mic.on, !!document.querySelector('#cho .mic')]), [true, 1, false, false]);

  await page.evaluate(() => { XO.G.leave(); XO.UI.book('noi'); }); await page.waitForTimeout(100); await shot('book');
  await page.click('[data-a="ln"]');
  for (let i = 0; i < 5; i++) {
    await page.evaluate(i => { const s = document.querySelector('.cauen').textContent; window.SAY = i === 1 ? s.split(' ').slice(0, 2).join(' ') : s; }, i);
    await page.click('[data-a="noi"]'); await page.waitForTimeout(200); if (i === 1) { await page.click('[data-a="noi"]'); await page.waitForTimeout(100); await shot('speak'); }
    await page.click('[data-a="tiep"]');
  }
  assert.match(await page.innerText('#man h1'), /4\/5/); await shot('speak-end');
  // từ chối quyền: báo rõ, không treo
  await page.click('[data-a="nua"]'); await page.evaluate(() => { window.DENY = 1; }); await page.click('[data-a="noi"]'); await page.waitForTimeout(100);
  assert.match(await page.innerText('.dap'), /chưa cho phép/); assert.equal(await page.evaluate(() => XO.Mic.on), false);
  await page.evaluate(() => XO.UI.set()); await shot('settings');
  assert.deepEqual(errors, []); console.log('speaking tests passed');
} finally { await browser.close(); }
