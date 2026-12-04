// ===== engine.js: timeline scheduler, height counter, BOINK, overlays, draw loop =====
// Chapter files call S()/L()/Wt()/E()/EB()/X()/MUS()/M() in order, then END().
const DUR = window.DUR, LINES = window.LINES, WHO = window.WHO, CH = window.CH;
const TL = { shots: [], vo: [], ev: [], sfx: [], music: [], marks: {}, cur: 0, end: 0 };
const WMAP = { YOU: 'hero', MOM: 'mom', DAWSON: 'boss', MAYA: 'friend', KYLE: 'kyle', VO: 'narr', LADY: 'lady', BARISTA: 'barista', BOSS: 'boss', CLERK: 'clerk' };
function S(f, opt = {}) { TL.shots.push(Object.assign({ a: TL.cur, f }, opt)); }
function L(k, gap = .35, opt = {}) {
  if (DUR[k] == null) throw new Error('no line ' + k);
  const t = TL.cur + (opt.dt || 0);
  TL.vo.push({ k, t, d: DUR[k], who: WMAP[WHO[k]] });
  TL.cur = t + DUR[k] + gap; return t;
}
function Wt(s) { TL.cur += s; }
function M(name) { TL.marks[name] = TL.cur; return TL.cur; }
function E(d, dt = 0, opt = {}) { const t = TL.cur + dt; TL.ev.push({ t, d, mute: opt.mute }); if (!opt.mute) TL.sfx.push([d < 0 ? 'boink' : 'rboink', t]); return t; }
function EB(d, n, rate = 4, adv = true) { const t0 = TL.cur; for (let i = 0; i < n; i++) E(d, i / rate); if (adv) TL.cur = t0 + n / rate; return t0; }
function X(name, dt = 0, opt) { TL.sfx.push([name, TL.cur + dt, opt || {}]); }
function MUS(level, cue) { TL.music.push([TL.cur, level, cue || (CH.cue || 'mischief')]); }
function END(pad = .4) {
  TL.end = TL.cur + pad;
  TL.shots.forEach((s, i) => s.b = i + 1 < TL.shots.length ? TL.shots[i + 1].a : TL.end);
  TL.ev.sort((a, b) => a.t - b.t);
  window.DURATION = TL.end;
  window.CUES = { dur: TL.end, vo: TL.vo, sfx: TL.sfx, ev: TL.ev, music: TL.music, shots: TL.shots.map(s => [s.a, s.b, s.name || (s.f && s.f.name) || '']) };
}
const at = k => { const v = TL.vo.find(v => v.k === k); return v ? v.t : 0; };
const atEnd = k => { const v = TL.vo.find(v => v.k === k); return v ? v.t + v.d : 0; };
const talking = (who, t) => TL.vo.some(v => v.who === who && t >= v.t && t <= v.t + v.d);
// ---- height ----
const inchesSmooth = t => CH.start + TL.ev.reduce((s, e) => s + e.d * ioc(seg(t, e.t, e.t + .22)), 0);
const inchesShown = t => CH.start + TL.ev.reduce((s, e) => s + (t >= e.t ? e.d : 0), 0);
const lastEv = t => { let r = null; for (const e of TL.ev) if (t >= e.t) r = e; return r; };
function squash(t) {
  const e = lastEv(t); if (!e) return [1, 1]; const k = (t - e.t) / .45;
  if (k < 0 || k > 1) return [1, 1];
  const w = Math.sin(k * Math.PI * 2.5) * (1 - k) * (e.d < 0 ? 1 : -.7);
  return [1 + .13 * w, 1 - .2 * w];
}
function shake(t) {
  const e = lastEv(t); if (!e) return [0, 0]; const k = t - e.t;
  if (k < 0 || k > .25) return [0, 0];
  const a = (e.d < 0 ? 6 : 3) * (1 - k / .25);
  return [Math.sin(k * 90) * a, Math.cos(k * 70) * a];
}
function hero(t, x, extra = {}) {
  const ppi = extra.ppi || PX_PER_IN, h = inchesSmooth(t) * ppi;
  const e = lastEv(t), since = e ? t - e.t : 99;
  let mood = 'normal';
  if (e && e.d < 0) { if (since < .7) mood = 'shock'; else if (since < 2.2) mood = 'worried'; }
  if (e && e.d > 0 && since < 1.6) mood = 'happy';
  const o = Object.assign({ x, y: GROUND, h, sq: squash(t), talk: talking('hero', t), mood }, HERO, extra);
  if (extra.mood) o.mood = extra.mood;
  o.top = o.y - o.h * 1.16;
  return o;
}
function counter(t, x, headY, z = 1) {
  const shown = inchesShown(t), e = lastEv(t), since = e ? t - e.t : 99;
  const flash = since >= 0 && since < .45, up = e && e.d > 0;
  const col = flash ? (up ? '#2ecc71' : '#ff3b5c') : '#fff';
  const s = (1 + (flash ? .25 * (1 - since / .45) : 0)) / z;
  let g = `<g transform="translate(${x},${headY - 34 / z}) scale(${s})" filter="url(#ds)">`;
  g += `<rect x="-46" y="-21" width="92" height="42" rx="21" fill="${col}"/><path d="M-6,21 L0,29 L6,21Z" fill="${col}"/>`;
  g += `<text x="0" y="9" ${F} font-weight="700" font-size="26" text-anchor="middle" fill="${flash ? '#fff' : '#1b1a2a'}">${fmtIn(shown)}</text></g>`;
  if (flash) { const k = since / .45; g += `<text x="${x + 62 / z}" y="${headY - (34 + k * 30) / z}" ${F} font-weight="700" font-size="${22 / z}" fill="${up ? '#2ecc71' : '#ff3b5c'}" opacity="${1 - k}" stroke="#fff" stroke-width="${4 / z}" style="paint-order:stroke">${up ? '+1 in' : '−1 in'}</text>`; }
  return g;
}
function boinkFX(t, pos) {
  const e = lastEv(t); if (!e || e.mute) return ''; const k = t - e.t;
  if (k < 0 || k > .6) return '';
  const up = e.d > 0, s = pop(t, e.t, .2) * (k > .45 ? 1 - (k - .45) / .15 : 1);
  const [px, py] = pos || [W * .5 + 360, 130];
  let rays = '';
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; rays += `<path d="M${Math.cos(a) * 70},${Math.sin(a) * 45} L${Math.cos(a) * (95 + k * 60)},${Math.sin(a) * (60 + k * 40)}" stroke="${up ? '#7dffb0' : '#ffd23f'}" stroke-width="5" stroke-linecap="round" opacity="${1 - k / .6}"/>`; }
  const arrow = up ? `<path d="M-120,${-10 - k * 40} l18,-22 l18,22 h-10 v24 h-16 v-24z" fill="#2ecc71" stroke="#1b1a2a" stroke-width="4" stroke-linejoin="round" opacity="${1 - k / .6}"/>` : '';
  return `<g transform="translate(${px},${py}) rotate(${up ? 6 : -8}) scale(${s})">${rays}${arrow}<text x="0" y="16" ${F} font-weight="700" font-size="58" text-anchor="middle" fill="${up ? '#2ecc71' : '#ffd23f'}" stroke="#1b1a2a" stroke-width="10" stroke-linejoin="round" style="paint-order:stroke">BOINK!</text></g>`;
}
// ---- text / bubbles ----
function wrap(text, max = 26) {
  const words = text.split(' '), out = []; let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) out.push(cur); return out;
}
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function bubbleW(t, t0, t1, x, y, text, opt = {}) {
  if (t < t0 || t > t1 + .15) return '';
  const z = opt.z || 1, tail = opt.tail || 'left', fs = opt.fs || 25;
  const k = pop(t, t0) * (t > t1 ? 1 - (t - t1) / .15 : 1);
  const ls = wrap(text, opt.max || 26), lh = fs * 1.2;
  const w = Math.max(...ls.map(l => l.length)) * fs * .54 + 44, hh = ls.length * lh + 26;
  const tx = tail === 'left' ? -w / 2 + 26 : w / 2 - 26;
  const fill = opt.fill || '#fff';
  let txt = ls.map((l, i) => `<text x="0" y="${-hh + 13 + fs * .95 + i * lh}" ${F} font-weight="600" font-size="${fs}" text-anchor="middle" fill="${opt.ink || '#1b1a2a'}">${esc(l)}</text>`).join('');
  return `<g transform="translate(${x},${y}) scale(${k / z})" filter="url(#ds)"><rect x="${-w / 2}" y="${-hh}" width="${w}" height="${hh}" rx="22" fill="${fill}"/><path d="M${tx - 9},-2 L${tx + (tail === 'left' ? -12 : 12)},16 L${tx + 9},-2Z" fill="${fill}"/>${txt}</g>`;
}
// speech bubble bound to a VO line key
function say(t, k, x, y, opt = {}) { const v = TL.vo.find(v => v.k === k); if (!v) return ''; return bubbleW(t, v.t, v.t + Math.max(v.d, .8) + (opt.hold || .15), x, y, opt.text || LINES[k], opt); }
function thought(t, t0, t1, x, y, w, h, inner, opt = {}) {
  if (t < t0 || t > t1 + .2) return '';
  const k = pop(t, t0, .35) * (t > t1 ? 1 - (t - t1) / .2 : 1);
  let g = `<g transform="translate(${x},${y}) scale(${k})" filter="url(#ds)">`;
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; g += `<circle cx="${Math.cos(a) * w * .5}" cy="${Math.sin(a) * h * .5}" r="${Math.min(w, h) * .18}" fill="${opt.fill || '#fff'}"/>`; }
  g += `<ellipse cx="0" cy="0" rx="${w * .5}" ry="${h * .5}" fill="${opt.fill || '#fff'}"/>`;
  const [tx, ty] = opt.tailTo || [-w * .4, h * .7];
  g += `<circle cx="${tx * .7}" cy="${ty * .78}" r="14" fill="${opt.fill || '#fff'}"/><circle cx="${tx}" cy="${ty}" r="8" fill="${opt.fill || '#fff'}"/>`;
  g += `<g>${inner}</g></g>`; return g;
}
function bigText(t, t0, x, y, txt, opt = {}) {
  const k = pop(t, t0, .35); if (!k || (opt.t1 && t > opt.t1 + .2)) return '';
  const o = opt.t1 && t > opt.t1 ? 1 - (t - opt.t1) / .2 : 1;
  return `<g transform="translate(${x},${y}) scale(${k}) rotate(${opt.rot || 0})" opacity="${o}"><text x="0" y="0" ${F} font-weight="700" font-size="${opt.fs || 70}" text-anchor="middle" fill="${opt.fill || '#fff'}" stroke="#1b1a2a" stroke-width="${(opt.fs || 70) / 6}" stroke-linejoin="round" style="paint-order:stroke">${esc(txt)}</text></g>`;
}
// ---- day pacer (top-left pill with clock, ticks minutes) ----
function pacer(t, t0, day, h0, m0, h1, m1, dur = 3.2) {
  if (t < t0 || t > t0 + dur + .3) return '';
  const k = pop(t, t0, .35), out = t > t0 + dur ? (t - t0 - dur) / .3 : 0;
  const a = h0 * 60 + m0, b = h1 * 60 + m1, mins = Math.round(lerp(a, b, ioc(seg(t, t0 + .3, t0 + dur - .2))));
  const hh = Math.floor(mins / 60) % 24, mm = String(mins % 60).padStart(2, '0'), ap = hh >= 12 ? 'PM' : 'AM', h12 = ((hh + 11) % 12) + 1;
  const ang = mins / 60 * 360, ang2 = mins * 6, PW = 64 + day.length * 19.5 + 128;
  return `<g transform="translate(${40 - out * (PW + 80)},40) scale(${k})" filter="url(#ds)"><rect width="${PW}" height="64" rx="32" fill="#1b1a2a"/><circle cx="34" cy="32" r="17" fill="none" stroke="#ffd23f" stroke-width="4"/><path d="M34,32 L${34 + Math.sin(ang * Math.PI / 180) * 8},${32 - Math.cos(ang * Math.PI / 180) * 8} M34,32 L${34 + Math.sin(ang2 * Math.PI / 180) * 12},${32 - Math.cos(ang2 * Math.PI / 180) * 12}" stroke="#ffd23f" stroke-width="3.5" stroke-linecap="round"/><text x="64" y="43" ${F} font-weight="700" font-size="28" fill="#ffd23f">${day}</text><text x="${PW - 18}" y="43" ${F} font-weight="600" font-size="26" text-anchor="end" fill="#fff">${h12}:${mm} ${ap}</text></g>`;
}
// ---- FACT card (full screen, design from approved sheet: header bar + big orange number + source) ----
function cardParticles(t, t0) {
  let s = ''; const lt = t - t0;
  for (let i = 0; i < 52; i++) { const sp = 90 + rnd(i + 11) * 120, x = ((rnd(i) * 1500 + lt * sp * (i % 2 ? 1 : -1)) % 1500 + 1500) % 1500 - 110, y = 40 + rnd(i + 21) * 640 + Math.sin(lt * 1.3 + i) * 30, r = 10 + rnd(i + 31) * 24;
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${['#ffd23f', '#4ecdc4', '#ff7fb0', '#ffffff'][i % 4]}" opacity=".6"/>`; }
  return s;
}
function cardSparkles(t, t0) {
  let s = ''; const lt = t - t0;
  for (let i = 0; i < 16; i++) { const x = 200 + rnd(i + 50) * 880 + Math.sin(lt * 1.1 + i) * 40, y = ((rnd(i + 60) * 720 - lt * (50 + rnd(i + 70) * 60)) % 760 + 760) % 760 - 20, r = 3 + rnd(i + 80) * 5;
    s += `<path transform="translate(${x},${y}) rotate(${lt * 90 + i * 20}) scale(${r / 6})" d="M0,-6 Q1,-1 6,0 Q1,1 0,6 Q-1,1 -6,0 Q-1,-1 0,-6Z" fill="#fff6a8" opacity=".85"/>`; }
  return s;
}
function factBig(t, t0, o) {
  const k = pop(t, t0, .45); if (!k) return '';
  const lt = t - t0, bob = Math.sin(lt * 1.6) * 14, rot = Math.sin(lt * .9) * 2.2;
  const col = o.col || '#4a90e2', bc = o.bigCol || '#ff7a3d';
  let rays = '';
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + lt * .8; rays += `<path d="M0,0 L${Math.cos(a) * 900},${Math.sin(a) * 900} L${Math.cos(a + .1) * 900},${Math.sin(a + .1) * 900}Z" fill="#fff" opacity=".13"/>`; }
  const desc = o.lines.map((l, i) => label(0, 84 + i * 36, esc(l), 29, 600, '#1b1a2a')).join('');
  const hgt = 330 + o.lines.length * 36;
  return `<rect width="${W}" height="${H}" fill="#14121c" opacity="${.55 * clamp(k)}"/><g transform="translate(640,360)">${rays}</g>${cardParticles(t, t0)}
  <g transform="translate(640,${372 + bob}) rotate(${rot}) scale(${k * (1 + .05 * Math.sin(lt * 2.3))})" filter="url(#ds)"><rect x="-380" y="${-hgt / 2}" width="760" height="${hgt}" rx="34" fill="#fff"/>
  <path d="M-380,${-hgt / 2 + 74} v-40 a34,34 0 0 1 34,-34 h692 a34,34 0 0 1 34,34 v40z" fill="${col}"/>
  ${label(0, -hgt / 2 + 50, 'FACT', 30, 700, '#fff')}
  <text x="0" y="${-hgt / 2 + 190}" ${F} font-weight="700" font-size="${(o.bigSize || 128) * (1 + .06 * Math.sin(lt * 3.2))}" text-anchor="middle" fill="${bc}">${esc(o.big)}</text>
  <g transform="translate(0,${-hgt / 2 + 150})">${desc}</g>
  <rect x="-300" y="${hgt / 2 - 66}" width="600" height="2" fill="#e6e2ee"/>${label(0, hgt / 2 - 28, esc(o.src), 24, 500, '#6d6880')}</g>${cardSparkles(t, t0)}`;
}
function quoteBig(t, t0, o) {
  const k = pop(t, t0, .45); if (!k) return '';
  const lt = t - t0, bob = Math.sin(lt * 1.6) * 14;
  let qr = ''; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + lt * .8; qr += `<path d="M0,0 L${Math.cos(a) * 900},${Math.sin(a) * 900} L${Math.cos(a + .1) * 900},${Math.sin(a + .1) * 900}Z" fill="#fff" opacity=".13"/>`; }
  const shown = Math.min(o.lines.length, Math.floor(lt / (o.per || 1.1)) + 1);
  const body = o.lines.map((l, i) => i < shown ? label(-420, -40 + i * 52, esc(l), 38, 500, '#fff', 'start') : '').join('');
  return `<rect width="${W}" height="${H}" fill="#14121c" opacity="${.6 * clamp(k)}"/><g transform="translate(640,360)">${qr}</g>${cardParticles(t, t0)}<g transform="translate(640,${360 + bob}) scale(${k * (1 + .05 * Math.sin(lt * 2.3))})" filter="url(#ds)"><rect x="-470" y="-200" width="940" height="400" rx="34" fill="#1b1a2a"/>
  ${label(-420, -120, esc(o.head), 26, 700, '#ffd23f', 'start')}<text x="440" y="150" ${F} font-weight="700" font-size="160" text-anchor="end" fill="#ffd23f" opacity=".15">”</text>${body}
  ${o.big ? label(420, -112, esc(o.big), 44, 700, '#ff7a3d', 'end') : ''}${label(-420, 172, esc(o.src), 22, 500, '#9b95b3', 'start')}</g>${cardSparkles(t, t0)}`;
}
// ---- phone helpers ----
function phone(x, y, s, inner, opt = {}) {
  return `<g transform="translate(${x},${y}) scale(${s}) rotate(${opt.rot || 0})" filter="url(#ds)"><rect x="-130" y="-260" width="260" height="520" rx="36" fill="#1b1a2a"/><rect x="-118" y="-246" width="236" height="492" rx="28" fill="${opt.bg || '#fff'}"/><rect x="-30" y="-240" width="60" height="12" rx="6" fill="#1b1a2a"/><g>${inner}</g></g>`;
}
// ---- camera ----
const C = (z, x, y) => ({ z, x, y });
const camOn = (x, footY, hpx, frac = .5, dy = 0) => C(frac * H / hpx, x, footY - hpx * .55 + dy);
// ---- draw ----
const svg = document.getElementById('s');
window.draw = function (t) {
  const sh = TL.shots.find(s => t >= s.a && t < s.b) || TL.shots[TL.shots.length - 1];
  const r = sh.f(t, t - sh.a, sh) || {};
  const k = ioc(seg(t, sh.a, sh.b));
  const cs = r.cam0 || sh.cam || [C(1, 640, 360), C(1, 640, 360)];
  const cam = Object.assign({}, r.cam || (Array.isArray(cs) ? { z: lerp(cs[0].z, cs[1].z, k), x: lerp(cs[0].x, cs[1].x, k), y: lerp(cs[0].y, cs[1].y, k) } : cs));
  if (!r.noPush) cam.z *= 1 + .1 * seg(t, sh.a, sh.b);
  const dr = r.drift != null ? r.drift : (CH.drift != null ? CH.drift : 18);
  cam.x += (Math.sin(t * .83) * dr + Math.sin(t * 2.1) * dr * .25) / cam.z; cam.y += (Math.cos(t * .67) * dr * .6) / cam.z;
  const [shx, shy] = r.noShake ? [0, 0] : shake(t);
  const tr = `translate(${640 + shx},${360 + shy}) scale(${cam.z}) translate(${-cam.x},${-cam.y})`;
  let world = r.world || '';
  if (r.hero) world += counter(t, r.hero.x, r.hero.top, cam.z * (r.hero.zs || 1));
  const br = 1.02 + .018 * Math.sin(t * 1.3);
  let out = `<g transform="translate(640,360) scale(${br}) translate(-640,-360)">` + `<g transform="${tr}"${r.blur ? ' filter="url(#blur6)"' : ''}>${world}</g>`;
  if (!r.noGrade) out += `<rect width="${W}" height="${H}" fill="url(#warm)"/><rect width="${W}" height="${H}" fill="url(#vig)"/>`;
  out += (r.screen || '') + (r.noBoink ? '' : boinkFX(t, r.boinkPos)) + (CH.overlay ? CH.overlay(t) : '');
  out = DEFS + out + '</g>';
  const fin = CH.fadeIn ? 1 - t / CH.fadeIn : 0, fout = CH.fadeOut ? seg(t, TL.end - CH.fadeOut, TL.end) : 0;
  const fade = Math.max(fin, fout);
  if (fade > 0) out += `<rect width="${W}" height="${H}" fill="#000" opacity="${fade}"/>`;
  svg.innerHTML = out;
};
// ---- other characters ----
const STY = { mom: MOM, boss: BOSS, friend: FRIEND, kyle: KYLE, neighbor: NEIGHBOR };
function char(who, t, x, inch, extra = {}) {
  const ppi = extra.ppi || PX_PER_IN;
  return person(Object.assign({ x, y: GROUND, h: inch * ppi, talk: talking(who, t) }, STY[who], extra), t);
}
