// node render.js <dir> <fps> <scale> <f0> <f1> <out.mp4>   (scale 1 = 1080p, 2 = 4K)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
(async () => {
  const [dir, fps, scale, f0, f1, out] = process.argv.slice(2); const F = +fps;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: +scale });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.resolve(dir) + '/index.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', fps, '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', ...(process.env.VB ? ['-b:v', process.env.VB, '-maxrate', '33M', '-bufsize', '60M', '-g', '120', '-profile:v', 'high', '-level', '5.2'] : ['-crf', '14']), '-pix_fmt', 'yuv420p', '-r', fps, out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = +f0; i < +f1; i++) {
    await p.evaluate(t => draw(t), i / F);
    const buf = await p.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  if (errs.length) console.log('errors:', errs.join(' | '));
  await b.close();
})();
