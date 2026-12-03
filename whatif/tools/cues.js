// node tools/cues.js chNN  -> chNN/cues.json  (also reports page errors)
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const dir = process.argv[2]; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(dir) + '/index.html'); await p.evaluate(() => document.fonts.ready);
  const c = await p.evaluate(() => window.CUES);
  if (!c || errs.length) { console.log('ERRORS', errs); process.exit(1); }
  // sanity: draw sampled frames to catch runtime errors
  for (let t = 0; t < c.dur; t += 0.25) await p.evaluate(t => draw(t), t);
  if (errs.length) { console.log('DRAW ERRORS', errs.slice(0, 5)); process.exit(1); }
  fs.writeFileSync(dir + '/cues.json', JSON.stringify(c)); console.log(dir, 'dur', c.dur.toFixed(2), 'vo', c.vo.length, 'ev', c.ev.length);
  await b.close();
})();
