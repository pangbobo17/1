// node tools/stills.js chNN t1 t2 ... -> chNN/still_t.png (1280x720)
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const [dir, ...ts] = process.argv.slice(2); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 / 3 });
  await p.goto('file://' + path.resolve(dir) + '/index.html'); await p.evaluate(() => document.fonts.ready);
  for (const t of ts) { await p.evaluate(t => draw(t), +t); await p.screenshot({ path: `${dir}/still_${t}.png` }); }
  await b.close();
})();
