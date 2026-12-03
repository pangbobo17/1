// 4K60 GPU render for EP2. node render.js  (run from this folder; see run_4k.bat)
// Each chapter is split into W ranges; each range = one headless Chrome + one ffmpeg (h264_nvenc, 30 Mbps).
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
let pw; try { pw = require('playwright-core'); } catch (e) { pw = require('playwright'); }
const W = +(process.env.WORKERS || 3), FPS = 60, ROOT = __dirname, OUT = path.join(ROOT, '..', 'out');
fs.mkdirSync(OUT, { recursive: true });
const LOG = path.join(ROOT, '..', 'progress.log');
const log = s => { const l = `${new Date().toLocaleTimeString('en-GB')} ${s}`; console.log(l); fs.appendFileSync(LOG, l + '\r\n'); };
const ENC = ['-c:v', 'h264_nvenc', '-preset', 'p6', '-tune', 'hq', '-rc', 'vbr', '-b:v', '30M', '-maxrate', '36M', '-bufsize', '60M',
  '-profile:v', 'high', '-level', '5.2', '-g', '120', '-bf', '3', '-spatial-aq', '1', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'];
async function launch() {
  const args = ['--enable-gpu', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--use-angle=d3d11', '--disable-background-timer-throttling'];
  try { return await pw.chromium.launch({ channel: 'chrome', args }); } catch (e) { log('chrome channel failed, using bundled chromium: ' + e.message.split('\n')[0]); return await pw.chromium.launch({ args }); }
}
async function part(ch, f0, f1, out, wi) {
  const b = await launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file:///' + path.join(ROOT, ch, 'index.html').replace(/\\/g, '/')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const cdp = await p.context().newCDPSession(p);
  // CDP capture is ~4x faster than page.screenshot on Windows Chrome; JPEG q95 (invisible after the 30 Mbps H.264 encode) halves it again
  const SHOT = { format: 'jpeg', quality: 95, optimizeForSpeed: true, clip: { x: 0, y: 0, width: 1920, height: 1080, scale: 2 } };
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '' + FPS, '-c:v', 'mjpeg', '-i', '-', ...ENC, '-r', '' + FPS, out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = f0; i < f1; i++) {
    await p.evaluate(t => draw(t), i / FPS);
    const buf = Buffer.from((await cdp.send('Page.captureScreenshot', SHOT)).data, 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if ((i - f0) % 600 === 599) log(`${ch} worker${wi} ${i - f0 + 1}/${f1 - f0} frames, ${((Date.now() - t0) / (i - f0 + 1)).toFixed(0)} ms/frame`);
  }
  ff.stdin.end(); const code = await new Promise(r => ff.on('close', r));
  if (errs.length) log(`${ch} page errors: ${errs.join(' | ')}`);
  await b.close(); if (code !== 0) throw new Error(`ffmpeg exit ${code} on ${out}`);
}
const run = (args) => new Promise((res, rej) => { const c = spawn('ffmpeg', args, { stdio: 'inherit' }); c.on('close', k => k ? rej(new Error('ffmpeg ' + k)) : res()); });
(async () => {
  const J = JSON.parse(fs.readFileSync(path.join(ROOT, 'frames.json')));
  log(`start: ${J.length} parts, ${J.reduce((a, x) => a + x[1], 0)} frames, ${W} workers`);
  for (const [ch, N] of J) {
    const v = path.join(OUT, `v_${ch}.mp4`); if (fs.existsSync(v)) { log(`${ch} already done, skip`); continue; }
    const per = Math.ceil(N / W), parts = []; const t0 = Date.now();
    await Promise.all([...Array(W)].map((_, i) => { const a = i * per, b = Math.min(N, a + per); const o = path.join(OUT, `p_${ch}_${i}.mp4`); parts.push(o); return a < b ? part(ch, a, b, o, i) : null; }));
    fs.writeFileSync(path.join(OUT, 'parts.txt'), parts.filter(fs.existsSync).map(f => `file '${f.replace(/\\/g, '/')}'`).join('\n'));
    await run(['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'parts.txt'), '-c', 'copy', v + '.tmp.mp4']);
    fs.renameSync(v + '.tmp.mp4', v); parts.forEach(f => fs.existsSync(f) && fs.unlinkSync(f));
    log(`${ch} DONE ${N} frames in ${((Date.now() - t0) / 60000).toFixed(1)} min`);
  }
  fs.writeFileSync(path.join(OUT, 'vlist.txt'), J.map(([ch]) => `file '${path.join(OUT, `v_${ch}.mp4`).replace(/\\/g, '/')}'`).join('\n'));
  const FINAL = path.join(ROOT, '..', '..', 'EP2_REFLECTION_FINAL_4K60.mp4');
  await run(['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'vlist.txt'), '-i', path.join(ROOT, 'audio_final.m4a'), '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', FINAL]);
  log('FINAL written: ' + FINAL);
  await run(['-y', '-loglevel', 'error', '-i', FINAL, '-vf', 'scale=960:540', '-c:v', 'h264_nvenc', '-b:v', '2M', '-r', '30', '-c:a', 'aac', '-b:a', '96k', path.join(OUT, 'check_540p.mp4')]);
  log('ALL DONE');
})().catch(e => { log('ERROR ' + (e.stack || e)); process.exitCode = 1; });
