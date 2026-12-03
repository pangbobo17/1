// What If — reusable end screen v2 (7 s): LIKE / SUBSCRIBE / bell row, centered & raised.
// "you" hops under each button, crouches, head-bumps it (hit-stop + shake); each button lights up with a burst.
// Times below are VISUAL time; hit-stop freezes add FR per hit, so real hit i = HIT[i] + i*FR.
const BY = 230, SC = 1.0;
// three identical pills (300x84): icon + word, so the row reads as one set
const BTN = [{ x: 310, hw: 150, hh: 42 }, { x: 640, hw: 150, hh: 42 }, { x: 970, hw: 150, hh: 42 }];
const WORD = ['LIKE', 'SUBSCRIBE', 'NOTIFY'], TW = [80.0, 181.4, 124.5];   // measured Fredoka 700 @32px
const YH = 220, JUMP = GROUND - (BY + 42 - 3) - YH * 1.16, HOPH = 26;   // jump peak puts the beanie just under the button
const HIT = [1.55, 3.0, 4.4], JD = .5, CR = .15, FR = .07;          // jump length, crouch length, hit-stop length
const HR = HIT.map((h, i) => h + i * FR);                            // real hit times (for sound + shake)
const T_ALL = 4.95, T_CHEER = 5.45;
// hop segments: [x0, x1, t0, t1, hops]
const HOPS = [[-120, BTN[0].x, .35, 1.15, 3], [BTN[0].x, BTN[1].x, 2.0, 2.6, 2], [BTN[1].x, BTN[2].x, 3.45, 4.0, 2], [BTN[2].x, 640, 4.85, 5.45, 2]];
const XDEF = `<defs><filter id="glow" x="-60%" y="-120%" width="220%" height="340%"><feGaussianBlur stdDeviation="14"/></filter><linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3170"/><stop offset=".35" stop-color="#261f4d"/><stop offset="1" stop-color="#16122c"/></linearGradient><linearGradient id="floorFade" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#110e22" stop-opacity="0"/><stop offset="1" stop-color="#110e22" stop-opacity=".7"/></linearGradient><radialGradient id="pool"><stop offset="0" stop-color="#ffe3a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe3a8" stop-opacity="0"/></radialGradient></defs>`;
const LIT = ['#ff7a3d', '#ff0033', '#ffd23f'], DIM = ['#3b355f', '#4c2440', '#3b355f'], DIMT = '#8a84ad';
function mix(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, '0')).join(''); }
const vis = t => Math.round(HR.reduce((tv, h) => tv - clamp(t - h, 0, FR), t) * 1e6) / 1e6;   // rounded so the hit frame counts as lit
function bg(t) {
  let s = `<rect x="-300" y="-200" width="1880" height="1120" fill="#241f45"/><circle cx="640" cy="230" r="560" fill="url(#lamp)" opacity=".14"/>`;
  let lit = -1; HIT.forEach((h, i) => { if (t >= h) lit = i; });
  // rays: stay in the purple family, only a hint of the last-lit button colour
  const rc = ['#4a3f8a', '#5b3f8c', '#643677', '#4b4ea6'][lit + 1];   // purple family only (no grey)
  let rays = '';
  for (let i = 0; i < 18; i++) { const a0 = (i / 18) * 360 + t * 30, a1 = a0 + 10, R = 1400, p = d => [640 + Math.cos(d * Math.PI / 180) * R, BY + Math.sin(d * Math.PI / 180) * R]; const [x0, y0] = p(a0), [x1, y1] = p(a1); rays += `<path d="M640,${BY} L${x0},${y0} L${x1},${y1}Z"/>`; }
  s += `<g fill="${rc}" opacity=".8">${rays}</g>`;
  if (lit >= 0) s += `<rect x="-300" y="-200" width="1880" height="1120" fill="${LIT[lit]}" opacity="${.16 * Math.max(0, 1 - (t - HIT[lit]) / .6)}"/>`;
  const cols = ['#ffd23f', '#4ecdc4', '#ff7fb0', '#b9a3e3', '#ff7a3d'];
  for (let i = 0; i < 16; i++) {
    const sp = 50 + rnd(i) * 50, y = 760 - ((t * sp + rnd(i + 5) * 900) % 900), x = rnd(i + 11) * 1280 + Math.sin(t * .9 + i) * 14, sz = 40 + rnd(i + 2) * 60;
    s += `<text x="${x}" y="${y}" font-family="Fredoka" font-weight="700" font-size="${sz}" text-anchor="middle" fill="${cols[i % 5]}" opacity=".22" transform="rotate(${Math.sin(t + i) * 12} ${x} ${y})">?</text>`;
  }
  return s + floor(t, lit);
}
// ---- stage floor: gradient, perspective grid, spotlight under you, button reflections, glowing front edge ----
function floor(t, lit) {
  const F0 = 600, VY = 430;                                            // floor top, vanishing height
  const edge = lit < 0 ? '#8a7fd6' : LIT[lit];
  let s = `<rect x="-300" y="${F0}" width="1880" height="420" fill="url(#floorG)"/>`;
  let g = '';
  for (let xi = -900; xi <= 2180; xi += 80) { const xb = 640 + (xi - 640) * (1100 - VY) / (F0 - VY); g += `<path d="M${xi},${F0} L${xb},1100"/>`; }
  const sc = (t * .35) % 1;                                            // rows slowly slide toward the viewer
  for (let j = 0; j < 9; j++) { const u = (j + sc) / 9, y = F0 + Math.pow(u, 2.2) * 420; g += `<path d="M-300,${y} L1580,${y}"/>`; }
  s += `<g stroke="#8a7fd6" stroke-width="1.8" opacity=".32" fill="none">${g}</g>`;
  // reflections of lit buttons
  HIT.forEach((h, i) => { if (t < h) return; const b = BTN[i], d = t - h, a = .3 + .35 * Math.max(0, 1 - d / .5);
    s += `<ellipse cx="${b.x}" cy="${F0 + 34}" rx="${b.hw * 1.05}" ry="22" fill="${LIT[i]}" opacity="${a}" filter="url(#glow)"/>`; });
  // spotlight pool under you
  const yx = youState(t).x;
  s += `<ellipse cx="${yx}" cy="${F0 + 8}" rx="130" ry="26" fill="url(#pool)"/>`;
  // glowing front edge
  s += `<rect x="-300" y="${F0 - 3}" width="1880" height="7" fill="${edge}" opacity=".55" filter="url(#glow)"/><rect x="-300" y="${F0 - 1.5}" width="1880" height="3" fill="${edge}"/>`;
  // floor fades into the dark at the very bottom
  s += `<rect x="-300" y="${F0}" width="1880" height="420" fill="url(#floorFade)"/>`;
  return s;
}
// ---- you ----
function youState(t) {
  let x = HOPS[0][0], dy = 0, sq = null, air = false;
  for (const [x0, x1, t0, t1, n] of HOPS) {
    if (t >= t1) x = x1;
    else if (t >= t0) {
      const u = (t - t0) / (t1 - t0) * n, j = Math.floor(u), k = u - j;      // hop j, progress k
      x = lerp(x0, x1, (j + ioc(k)) / n); dy = -Math.sin(k * Math.PI) * HOPH; air = true;
      if (k < .12) sq = [1.08, .9]; else if (k > .9) sq = [1.1, .88];
    }
  }
  return { x, dy, sq, air };
}
function you(t) {
  const st = youState(t); let dy = st.dy;
  const o = { look: t > HIT[2] + JD / 2 ? -1 : 1, mood: t > HIT[2] ? 'happy' : 'normal' };
  if (st.sq) o.sq = st.sq;
  if (st.air) o.hands = [[-24, -44], [24, -44]];
  for (const h of HIT) {
    const c0 = h - JD / 2 - CR;
    if (t >= c0 && t < h - JD / 2) { const c = Math.sin(seg(t, c0, h - JD / 2) * Math.PI / 2); o.sq = [1 + .14 * c, 1 - .22 * c]; o.lookY = -1; o.hands = [[-22, -30], [22, -30]]; }   // crouch
    const k = seg(t, h - JD / 2, h + JD / 2);
    if (k > 0 && k < 1) {
      dy = -Math.sin(k * Math.PI) * JUMP; o.lookY = -1; o.mood = k > .5 ? 'happy' : 'normal'; o.hands = [[-30, -52], [30, -52]];
      if (k < .15) o.sq = [.9, 1.14];                                         // stretch on take-off
      if (Math.abs(t - h) < .06) { o.sq = [1.14, .84]; dy -= YH * 1.16 * .16; }   // squash on contact, head stays pressed to the button
    }
    const l = t - (h + JD / 2); if (l >= 0 && l < .3) { const w = Math.sin(l / .3 * Math.PI * 2) * (1 - l / .3); o.sq = [1 + .12 * w, 1 - .15 * w]; }
  }
  if (t >= T_CHEER) { const w = Math.sin(t * 9); o.look = 0; o.mood = 'happy'; o.hands = [[-27 - w * 5, -92], [27 + w * 5, -92]]; dy = -Math.abs(Math.sin((t - T_CHEER) * 4.5)) * 10; }
  return person(Object.assign({ x: st.x, y: GROUND + dy, h: YH }, HERO, o), t);
}
// ---- buttons ----
const THUMB = `<path d="M-14,-2 h7 v22 h-7z M-4,-2 l8,-16 q3,-6 8,-3 q3,2 1,9 l-3,8 h12 q6,0 5,7 l-3,15 q-1,5 -7,5 h-21z" fill="currentColor"/>`;
const BELLP = `<path d="M-16,12 h32 l-6,-7 v-11 a10,10 0 0 0 -20,0 v11z M-5,15 a5,5 0 0 0 10,0z" fill="currentColor"/>`;
function shapeOf(i, fill) { return `<rect x="-150" y="-42" width="300" height="84" rx="42" fill="${fill}"/>`; }
const PERSONP = `<circle cx="-8" cy="-9" r="8" fill="currentColor"/><path d="M-22,16 q0,-15 14,-15 q14,0 14,15z" fill="currentColor"/><path d="M10,-6 h12 M16,-12 v12" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>`;
function button(t, i) {
  const k = pop(t, .3 + i * .15, .4); if (!k) return '';
  const h = HIT[i], on = t >= h, d = t - h;
  const bump = on && d < .32 ? -Math.sin(d / .32 * Math.PI) * 34 : 0;
  const flash = on ? Math.max(0, 1 - d / .35) : 0;
  const allp = t >= T_ALL ? .5 + .5 * Math.sin((t - T_ALL) * 5) : 0;
  const glowA = on ? Math.min(1, .55 + flash * .45 + allp * .25) : 0;
  const fill = on ? LIT[i] : DIM[i], tc = on ? (i === 2 ? '#1b1a2a' : '#fff') : DIMT;
  const IW = [38, 44, 34][i], tot = IW + 14 + TW[i], x0 = -tot / 2, rot = i === 2 && on && d < 1.4 ? Math.sin(d * 22) * 24 * (1 - d / 1.4) : 0;
  const icon = i === 0 ? `<g transform="translate(-3,0) scale(1.05)">${THUMB}</g>` : i === 1 ? PERSONP : `<g transform="rotate(${rot} 0 -14) scale(1.15)">${BELLP}</g>`;
  const inner = `<g transform="translate(${x0 + IW / 2},0)" color="${tc}">${icon}</g>` + label(x0 + IW + 14, 11, WORD[i], 32, 700, tc, 'start');
  const sc = k * SC * (1 + flash * .12) * (1 + (t >= T_ALL && t < T_ALL + .3 ? .08 * Math.sin((t - T_ALL) / .3 * Math.PI) : 0));
  return `<g transform="translate(${BTN[i].x},${BY + bump}) scale(${sc})">`
    + (on ? `<g opacity="${glowA}" filter="url(#glow)">${shapeOf(i, LIT[i])}</g>` : '')
    + `<g filter="url(#ds)">${shapeOf(i, fill)}</g>`
    + (on && d < .35 ? `<g opacity="${.35 * (1 - d / .35)}">${shapeOf(i, '#fff')}</g>` : '')
    + inner + `</g>`;
}
function star(x, y, r, c, rot = 0) { return `<path transform="translate(${x},${y}) rotate(${rot})" d="M0,${-r} Q${r * .18},${-r * .18} ${r},0 Q${r * .18},${r * .18} 0,${r} Q${-r * .18},${r * .18} ${-r},0 Q${-r * .18},${-r * .18} 0,${-r}Z" fill="${c}"/>`; }
function fx(t, i) {
  const h = HIT[i], d = t - h, b = BTN[i]; if (d < 0) return '';
  let s = '';
  if (d < .5) { const e = ioc(d / .5), pad = 10 + e * 46; s += `<rect x="${b.x - b.hw - pad}" y="${BY - b.hh - pad}" width="${2 * (b.hw + pad)}" height="${2 * (b.hh + pad)}" rx="${b.hh + pad}" fill="none" stroke="${LIT[i]}" stroke-width="${7 * (1 - e)}" opacity="${1 - e}"/>`; }
  if (d < .8) {
    const e = ioc(clamp(d / .8));
    for (let j = 0; j < 14; j++) {
      const a = j / 14 * Math.PI * 2 + i, rx = b.hw + 20 + e * 110, ry = b.hh + 20 + e * 80;
      const x = b.x + Math.cos(a) * rx, y = BY + Math.sin(a) * ry + e * e * 30, c = ['#ffd23f', '#4ecdc4', '#ff7fb0', '#fff'][j % 4];
      s += j % 2 ? star(x, y, 11 * (1 - e) + 2, c, d * 300 + j * 20) : `<circle cx="${x}" cy="${y}" r="${6 * (1 - e)}" fill="${c}"/>`;
    }
  }
  for (let j = 0; j < 4; j++) { const ph = (t * 1.3 + j * .25 + i * .13) % 1, x = b.x + (rnd(j + i * 7) - .5) * 2 * b.hw, y = BY - b.hh - 14 + (rnd(j + i * 7 + 3) - .5) * 30; s += star(x, y, 9 * Math.sin(ph * Math.PI), '#fff', t * 90); }
  return s;
}
function confetti(t) {
  const d = t - T_ALL; if (d < 0) return ''; let s = '';
  const cols = ['#ff7a3d', '#4ecdc4', '#ffd23f', '#ff7fb0', '#b9a3e3', '#ff0033'];
  for (let i = 0; i < 80; i++) {
    const delay = rnd(i + 40) * .5, dd = d - delay; if (dd < 0) continue;
    const sp = 230 + rnd(i + 1) * 200, y = -30 + dd * sp, x = rnd(i + 9) * 1380 - 50 + Math.sin(dd * 3 + i) * 30;
    if (y > 760) continue;
    const w = 8 + rnd(i + 3) * 8, fl = Math.cos(dd * (6 + rnd(i) * 6) + i);
    s += `<rect x="${-w / 2}" y="-4" width="${w}" height="8" rx="2" fill="${cols[i % 6]}" transform="translate(${x},${y}) rotate(${dd * 200 + i * 37}) scale(1,${fl})"/>`;
  }
  return s;
}
CH.fadeIn = .35; CH.fadeOut = .4;
window.draw = function (tr) {
  const t = vis(tr);
  const z = 1.0 + .12 * ioc(seg(t, 0, 7)), cx = 640 + (youState(t).x - 640) * .1, cy = 360 + 15 * ioc(seg(t, 0, 7));
  let shx = 0, shy = 0;
  for (const h of HR) { const d = tr - h; if (d >= 0 && d < .22) { const a = 7 * (1 - d / .22); shx += Math.sin(d * 95) * a; shy += Math.cos(d * 80) * a; } }
  let out = DEFS + XDEF + `<g transform="translate(${640 + shx},${360 + shy}) scale(${z}) translate(${-cx},${-cy})">` + bg(t) + you(t);
  out += confetti(t);                                                    // behind the buttons so it never covers the text
  for (let i = 0; i < 3; i++) out += button(t, i);
  for (let i = 0; i < 3; i++) out += fx(t, i);
  out += `</g><rect width="${W}" height="${H}" fill="url(#vig)"/>`;
  const fade = Math.max(CH.fadeIn ? 1 - tr / CH.fadeIn : 0, seg(tr, TL.end - CH.fadeOut, TL.end));
  if (fade > 0) out += `<rect width="${W}" height="${H}" fill="#000" opacity="${fade}"/>`;
  svg.innerHTML = out;
};
S(() => ({}), {});
// no music (user choice): SFX only
// sounds are placed in REAL time
const R = tv => vis === null ? tv : tv + HR.filter((h, i) => HIT[i] < tv).length * FR;
X('pop', .3); X('pop', .45, { f: 1100 }); X('pop', .6, { f: 1300 });
HOPS.forEach(([a, b, t0, t1, n]) => { for (let j = 0; j < n; j++) X('tap', R(t0 + (t1 - t0) * (j + 1) / n), { amp: .12, seed: j }); });
const NOTE = [1047, 1319, 1568];                                       // do – mi – sol
HIT.forEach((h, i) => { X('whoosh', R(h - JD / 2), { amp: .2, dur: .3 }); X('thud', HR[i], { amp: .3 }); X('ding', HR[i], { amp: .4, f: NOTE[i] }); X('ding', HR[i] + .02, { amp: .15, f: NOTE[i] * 2 }); });
NOTE.forEach(f => X('ding', R(T_ALL), { amp: .22, f })); X('ding', R(T_ALL), { amp: .18, f: 2094 }); X('confetti', R(T_ALL), { amp: .25 });
Wt(7.0); END(0);
