// EP8 ch01 — MONDAY cold open. Every shot uses the three depth layers (blurred FG, sharp MID, soft one-point-perspective BG).
// Boss praises you at the Monday meeting -> you blush -> phone: +$10 (title promise ~4 s). Kyle in the break room -> +$10 ($20).
// Bathroom mirror: you can't do it on purpose. Montage: who you are (never sing / ask / get embarrassed). Three flash-forwards.
// RULE: anything spanning several shots is timed off a line (at(k) / DUR) — never the shot-local `lt`.
CH.drift = 0;                                         // no idle camera wobble (user 12-04): every move has a purpose
const AT8 = (k, d) => at(k) + d;
CH.overlay = t => pacer(t, .25, 'MONDAY', 9, 30, 9, 31, 3.2);
const HM = 1.5;                                       // grown-up scale in metres
const SEATY = .45;                                    // camera height offset for seated scenes (eye ~1.15 m above the floor)
const cam8 = (sh, t, x0, x1, f0, f1, y = 0, cy = 300) => { const k = ioc(seg(t, sh.a, sh.b)); DPC.x = lerp(x0, x1, k); DPC.f = lerp(f0, f1, k); DPC.y = y; DPC.cy = cy; return k; };
const pillOn = (t, o, dy = 0) => { const sc = clamp(o.h / 300, .55, 1.4); return bankPill(t, o.x, o.top - 30 * sc + dy, sc); };
const kcOn = (t, o) => { const sc = clamp(o.h / 300, .55, 1.3); return kaching8(t, o.x + 150 * sc, o.top - 70 * sc, sc * .9); };
const ME = (t, extra = {}) => Object.assign({}, HERO, { talk: talking('hero', t), _who: 'hero', blushK: blushK(t) }, extra);
const WHO8 = (who, st, t, extra = {}) => Object.assign({}, st, { talk: talking(who, t), _who: who }, extra);
const TBL = { top: '#c99d6b', front: '#a97f52', side: '#b88b5c' };

// ---------- the blush + money chain (locked: $0 -> $10 -> $20) ----------
const KC1 = () => at('a') + DUR.a + .55, KC2 = () => at('d') + DUR.d + .65;
function setChain() {
  KC8 = [KC1(), KC2()];
  BLUSH8 = [[at('a') + DUR.a + .1, at('b') + DUR.b + 1.2], [at('d') + DUR.d + .15, at('e') + DUR.e + .2]];
}

// ---------- meeting room (both ends) ----------
const MR = { HW: 3.2, CL: -1.5, ZB: 7.4, wall: '#e8e3f1', sideL: '#ddd7ea', sideR: '#d5cfe4', floor: '#8e99b2', ceil: '#f4f1f8', lights: true, base: '#c4bdd6', floorLines: '#7f8aa3' };
function chart8(t, x0, x1, y0, y1, z) {
  let s = back8(x0, x1, y0, y1, z, '#fff') + back8(x0, x1, y0, y0 + .18, z - .001, '#4a6fa5');
  const k = ioc(seg(t, .3, 2.2));
  for (let i = 0; i < 5; i++) { const bx = lerp(x0 + .25, x1 - .45, i / 4), hgt = (.25 + i * .22) * k; s += back8(bx, bx + .22, y1 - .1 - hgt, y1 - .1, z - .002, ['#4ecdc4', '#7d9bff', '#ffd23f', '#ff7a3d', '#2ecc71'][i]); }
  const a = P8(x0 + .3, y1 - .4, z), b = P8(x1 - .3, y0 + .35, z), q = (b[0] - a[0]) * k;
  s += `<path d="M${a[0]},${a[1]} L${a[0] + q},${a[1] + (b[1] - a[1]) * k}" stroke="#ff4f8b" stroke-width="${sc8(z) * .05}" stroke-linecap="round"/>`;
  const lp = P8((x0 + x1) / 2, y0 + .12, z);
  s += `<text x="${lp[0]}" y="${lp[1]}" ${F} font-weight="700" font-size="${sc8(z) * .1}" text-anchor="middle" fill="#fff">Q3 PLAN</text>`;
  return s;
}
// looking toward the screen (boss end)
function roomScreenEnd(t) {
  let s = room8(MR);
  s += sideWin8(t, 1, MR.HW, 1.4, 6.6, -1.0, .7, 'mrw1');
  s += chart8(t, -1.9, 1.1, -1.25, .55, MR.ZB - .01);
  s += side8(-MR.HW + .001, 2.2, 3.6, -.7, .3, '#cfe7d6') + side8(-MR.HW + .002, 2.3, 3.5, -.6, .2, '#9fd8b2');   // a framed print
  return s;
}
// looking back toward the door (your end)
function roomDoorEnd(t, o = {}) {
  let s = room8(Object.assign({}, MR, { sideL: '#d5cfe4', sideR: '#ddd7ea' }));
  s += sideWin8(t, -1, MR.HW, 1.4, 6.6, -1.0, .7, 'mrw2');
  s += back8(1.2, 2.2, -.55, 1.6, MR.ZB - .01, '#a7b3cc') + back8(1.3, 2.1, -.45, 1.6, MR.ZB - .012, '#b9c4da');   // door
  const ck = P8(-.3, -.85, MR.ZB - .01), r = sc8(MR.ZB) * .22;
  s += `<circle cx="${ck[0]}" cy="${ck[1]}" r="${r}" fill="#fff" stroke="#4a4560" stroke-width="${r * .12}"/><path d="M${ck[0]},${ck[1]} l0,${-r * .6} M${ck[0]},${ck[1]} l${r * .45},${r * .1}" stroke="#1b1a2a" stroke-width="${r * .1}" stroke-linecap="round"/>`;
  if (o.board) {
    s += back8(-2.4, -.9, -1.0, .2, MR.ZB - .01, '#fff') + back8(-2.42, -.88, .2, .26, MR.ZB - .011, '#9aa3b5');
    const pts = [[-2.2, -.8], [-1.2, -.5], [-2, -.2], [-1.1, 0], [-1.7, -.85], [-1.3, -.15], [-2.25, -.05]], sp = pts.map(p => P8(p[0], p[1], MR.ZB - .012));
    let d = ''; sp.forEach((p, i) => d += (i ? 'L' : 'M') + p[0] + ',' + p[1]);
    s += `<path d="${d}" stroke="#ff4f8b" stroke-width="2.5" fill="none" stroke-linejoin="round"/>`;
    for (const [x, y] of [[-2.2, -.8], [-1.1, 0], [-1.7, -.85]]) s += back8(x - .1, x + .1, y - .07, y + .07, MR.ZB - .013, '#7d9bff');
  }
  const pl = P8(2.6, 1.6, MR.ZB - .6), ph = sc8(MR.ZB - .6);
  s += `<rect x="${pl[0] - ph * .18}" y="${pl[1] - ph * .38}" width="${ph * .36}" height="${ph * .38}" rx="${ph * .05}" fill="#e07a5f"/>`;
  for (let i = 0; i < 6; i++) s += `<ellipse cx="${pl[0] + (i - 2.5) * ph * .09}" cy="${pl[1] - ph * (.5 + rnd(i + 5) * .35)}" rx="${ph * .07}" ry="${ph * .22}" fill="${i % 2 ? '#2f9572' : '#3fb68b'}" transform="rotate(${(i - 2.5) * 12} ${pl[0]} ${pl[1] - ph * .38})"/>`;
  return s;
}
// ---- shot 1: boss at the screen, over coworkers' heads ----
function sh_boss(t, lt, sh) {
  cam8(sh, t, -.15, .12, 690, 740, SEATY);
  let bg = roomScreenEnd(t);
  bg += box8(-1.0, 1.0, .85, .95, 1.4, 5.6, TBL);
  const sit = [[-1.5, 2.9, STYLE8.lou, .7], [1.5, 3.3, STYLE8.raj, -.7], [-1.5, 4.5, STYLE8.ben, .6], [1.5, 4.9, STYLE8.dana, -.6]];
  for (const [X, Z, st, lk] of sit.slice().reverse()) bg += seat8(t, X, Z, HM, st, { look: lk, mood: 'normal' }, { chair: '#3a4366' }).svg;
  const bs = stand8(t, .3, 6.2, HM * 1.02, WHO8('boss', BOSS, t, { arms: 'point', look: -.2, mood: 'happy' }));
  const edge = P8(0, .85, 5.6)[1];                                          // far edge of the table: the boss stands behind it
  const mid = `<clipPath id="bossCut"><rect x="-200" y="-400" width="1700" height="${edge + 400}"/></clipPath><g clip-path="url(#bossCut)">${bs.svg}</g>`;
  let fg = backHead8(fgX(150), 590, 150, { hairC: '#2b2030', bun: true, shirt: '#b9a3e3' }) + backHead8(fgX(1150), 610, 140, { hairC: '#1d1a24', shirt: '#4ecdc4', collar: '#36b0a7' });
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) };
}
// ---- shot 2: reverse — everyone turns to you; you blush; ka-ching ----
function meetYou(t, sh, o = {}) {
  cam8(sh, t, o.x0 == null ? .08 : o.x0, o.x1 == null ? -.05 : o.x1, o.f0 || 820, o.f1 || 880, SEATY);
  let bg = roomDoorEnd(t);
  const tZ1 = 3.0, edge = P8(0, .85, tZ1)[1];
  let mid = box8(-.95, .95, .85, .95, 1.0, tZ1, TBL);
  const yo = seat8(t, 0, tZ1 + .45, HM, ME(t, Object.assign({ look: 0, mood: blushK(t) > .2 ? 'happy' : 'shock' }, o.me || {})), {}, { cutY: edge, chair: '#3a4366' });
  mid = yo.svg.replace(/^/, '') + mid;                                       // you sit behind the table end
  const clap = t > at('a') + DUR.a - .1 && t < at('a') + DUR.a + 2.4;
  const ch = (ph) => clap ? [[-6 + Math.sin(t * 22 + ph) * 5, -56], [6 - Math.sin(t * 22 + ph) * 5, -56]] : undefined;
  for (const [X, Z, st, lk, ph] of [[-1.5, 2.5, STYLE8.dana, .9, 0], [1.75, 2.1, STYLE8.ben, -.9, 1.3]]) {
    const p = seat8(t, X, Z, HM, Object.assign({}, st, { look: lk, mood: 'happy', hands: ch(ph) }), {}, { chair: '#3a4366', id: 'c' + X });
    mid += p.svg;
  }
  const ui = (o.noPill ? '' : pillOn(t, yo.o)) + (o.noKC ? '' : kcOn(t, yo.o));
  const fg = backHead8(fgX(120), 600, 175, { hairC: '#3b2a20', shirt: '#ffb3c7' }) + backHead8(fgX(1180), 620, 160, { cap: '#e63946', shirt: '#3fb68b', collar: '#2f9572' });
  return depthLayers({ bg, mid, fg }, o.f || DOF.midFocus) + ui;
}
const sh_you = (t, lt, sh) => ({ world: meetYou(t, sh) });
// ---- shot 3: phone under the table ----
function sh_phoneOTS(t, sh) {
  const k = cam8(sh, t, .12, -.02, 820, 880, -.25);
  let bg = roomDoorEnd(t) + box8(-1.4, 1.4, .85, .95, .6, 3.2, TBL) + sweep8(t, 0, 1280, 300, 720, 420, '#ffffff', .3);
  const px = 760, py = 470;
  const mid = heldPhone8(px, py, .62, bankScreen(t, KC1() - .1), -4);
  const fg = backHead(fgX(300), 250, 210, 'you');
  return { world: depthLayers({ bg, mid, fg }, { bF: 9, bM: 0, bB: 6 }) };
}
function sh_phone(t, lt, sh) {
  const v = sh.v || 0;
  if (v) return sh_phoneOTS(t, sh);
  cam8(sh, t, v ? -.22 : .2, v ? .1 : -.18, v ? 840 : 760, v ? 900 : 800, SEATY);
  const bg = roomDoorEnd(t) + sweep8(t, 0, 1280, 0, 620, 520, '#ffffff', .35);
  const mid = heldPhone8(680, 440 - ioc(seg(t, sh.a, sh.a + .6)) * 50, .95, bankScreen(t, KC1() - .1), -4);   // the phone rises into view once, then holds
  const fg = `<rect x="-100" y="610" width="1500" height="200" fill="#a97f52"/><rect x="-100" y="600" width="1500" height="22" fill="#c99d6b"/>`;
  return { world: depthLayers({ bg, mid, fg }, { bF: 8, bM: 0, bB: 9 }) };
}
// ---- shot 4: rack from the phone in your hand to your grin ----
function sh_grin(t, lt, sh) {
  cam8(sh, t, .05, -.05, 900, 960, SEATY);
  const bg = roomDoorEnd(t);
  const tZ1 = 2.4, edge = P8(0, .85, tZ1)[1];
  let mid = box8(-.95, .95, .85, .95, .9, tZ1, TBL);
  const k = seg(t, at('c') + .6, at('c') + 1.4), up = ioc(k);
  const phoneHold = `<rect x="-10" y="-20" width="18" height="28" rx="3" fill="#2b2b38"/><rect x="-8" y="-18" width="14" height="24" rx="2" fill="#3a3a4a"/>`;
  const yo = seat8(t, 0, tZ1 + .2, HM, ME(t, { lookY: lerp(.75, -.1, up), look: 0, mood: up < .5 ? 'shock' : 'happy', mouth: up < .5 ? undefined : 'grin', hands: [[-7, -46], [7, -46]], hold: phoneHold }), {}, { cutY: P8(0, .85, tZ1 + .2)[1] + 60, chair: '#3a4366' });
  const glow = `<ellipse cx="${yo.o.x}" cy="${yo.o.y - yo.o.h * .8}" rx="${yo.o.h * .22}" ry="${yo.o.h * .2}" fill="#bfe6ff" opacity="${.18 * (1 - up)}"/>`;
  mid = yo.svg + glow + mid;
  const fg = mug8(fgX(250), 640, 4.2, '#ffd23f') + steam8(fgX(250), 520, t, 3, .35);
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + pillOn(t, yo.o) };
}
// ---- shot 5: the app — every blush, ten dollars ----
function appScreen(t, t0, bal) {
  let s = `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#fff4f8"/><rect x="-118" y="-246" width="236" height="120" rx="28" fill="#ff4f8b"/><rect x="-118" y="-160" width="236" height="34" fill="#ff4f8b"/>`;
  s += coin8(-80, -200, 14) + `<text x="-58" y="-193" ${F} font-weight="700" font-size="19" fill="#fff">BLUSH BANK</text>`;
  s += `<text x="0" y="-150" ${F} font-weight="500" font-size="14" text-anchor="middle" fill="#fff" opacity=".85">Balance</text>`;
  s += `<text x="0" y="-60" ${F} font-weight="700" font-size="${64 * (1 + .04 * Math.sin(t * 3))}" text-anchor="middle" fill="#1b1a2a">$${bal}</text>`;
  const k = pop(t, t0 + .5, .35);
  s += `<g transform="translate(0,20) scale(${k})"><rect x="-100" y="-30" width="200" height="60" rx="16" fill="#2ecc71"/><text x="0" y="-4" ${F} font-weight="700" font-size="17" text-anchor="middle" fill="#fff">EVERY BLUSH</text><text x="0" y="20" ${F} font-weight="700" font-size="22" text-anchor="middle" fill="#fff">= +$10</text></g>`;
  for (let i = 0; i < 3; i++) { const kk = pop(t, t0 + 1.2 + i * .35, .3); s += `<g transform="translate(0,${92 + i * 46}) scale(${kk})"><rect x="-100" y="-18" width="200" height="38" rx="10" fill="#fff" stroke="#f3d6e2" stroke-width="2"/><circle cx="-80" cy="1" r="9" fill="#ff8db6"/><text x="-62" y="7" ${F} font-weight="600" font-size="15" fill="#1b1a2a">blush</text><text x="88" y="7" ${F} font-weight="700" font-size="16" text-anchor="end" fill="#2ecc71">+$10</text></g>`; }
  return s;
}
function sh_app(t, lt, sh) {
  cam8(sh, t, -.05, .05, 760, 800, SEATY);
  const bg = roomDoorEnd(t) + `<rect width="1280" height="720" fill="#2a2550" opacity=".25"/>`;
  const mid = heldPhone8(640, 380, 1.12, appScreen(t, sh.a, 10), -2);
  let fg = '';
  for (let i = 0; i < 7; i++) { const ph = ((t - at('c')) * .45 + i / 7) % 1; fg += coin8(fgX(160 + i * 170 + Math.sin(i * 3) * 40), -60 + ph * 860, 46); }
  return { world: depthLayers({ bg, mid, fg }, { bF: 7, bM: 0, bB: 7 }) };
}

// ---- flashbacks for line h: both times, people were looking right at you ----
function memFrame(t, t0) {                           // warm memory look: soft white edges + gentle tint, fades in
  const k = ioc(seg(t, t0, t0 + .3));
  return `<rect x="-100" y="-100" width="1500" height="1000" fill="#fff1d6" opacity="${.14 * k}"/><rect width="1280" height="720" fill="none" stroke="#fffaf0" stroke-width="60" opacity="${.55 * k}" rx="40"/>`;
}
function sightLines(t, t0, from, to) {               // dashed lines that draw from each onlooker's eyes to your face
  let s = '';
  from.forEach(([x, y], i) => { const k = ioc(seg(t, t0 + i * .12, t0 + i * .12 + .45)); if (k <= 0) return;
    const ex = lerp(x, to[0], k), ey = lerp(y, to[1], k);
    s += `<path d="M${x},${y} L${ex},${ey}" stroke="#ffd23f" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round" opacity=".9"/><circle cx="${x}" cy="${y}" r="9" fill="#ffd23f"/>`; });
  return s;
}
function sh_flash1(t, lt, sh) {
  const tm = KC1() + .9 + (t - sh.a) * .5;                       // replay the meeting, slowed down, after the ka-ching
  const w = meetYou(tm, { a: tm - 1, b: tm + 1 }, { noKC: 1, x0: 0, x1: 0, f0: 880, f1: 880 });
  const face = [636, 330];
  return { world: w + sightLines(t, sh.a + .25, [[95, 320], [140, 585], [1160, 590]], face) + memFrame(t, sh.a) };
}
function sh_flash2(t, lt, sh) {
  const tm = KC2() + .9 + (t - sh.a) * .5;
  const r = sh_kyle(tm, 0, { a: tm - 1, b: tm + 1 });
  return { world: r.world + sightLines(t, sh.a + .2, [[1050, 400]], [690, 380]) + memFrame(t, sh.a) };
}

// ---------- break room ----------
const BR = { HW: 2.6, CL: -1.4, ZB: 5.6, wall: '#f1e6d3', sideL: '#e8dcc6', sideR: '#e2d5bd', floor: '#c7b08f', ceil: '#f6f0e4', lights: true, base: '#d8c6a6', boards: '#a88f6d' };
function breakRoom(t, o = {}) {
  let s = room8(BR);
  s += back8(-1.6, .2, -.9, .2, BR.ZB - .01, '#bfe6ff') + back8(-1.6, .2, -.35, -.3, BR.ZB - .011, '#f4f1ea') + back8(-.72, -.68, -.9, .2, BR.ZB - .011, '#f4f1ea');
  for (let i = 0; i < 4; i++) { const bx = -1.5 + i * .4, hg = .3 + rnd(i + 11) * .45; s += back8(bx, bx + .3, .2 - hg, .2, BR.ZB - .0105, ['#9fb7d6', '#b8c6e0', '#8ea7c9', '#c9d3e6'][i]); }
  s += back8(-1.6, .2, -.9, .2, BR.ZB - .012, 'none', `stroke="#f4f1ea" stroke-width="6"`);
  s += box8(.5, 1.3, -.6, 1.6, BR.ZB - .7, BR.ZB - .05, { top: '#dfe4ec', front: '#cfd6e2', side: '#bcc5d4' });                  // fridge
  const fh = P8(.6, .1, BR.ZB - .7); s += `<rect x="${fh[0]}" y="${fh[1] - 20}" width="6" height="40" rx="3" fill="#8b96aa"/>`;
  s += box8(-2.6, -1.4, .7, 1.6, 2.2, BR.ZB, { top: '#9a7b5a', front: '#e8dcc6', side: '#ccb894' });                        // counter on the left
  s += box8(-2.55, -1.95, .1, .7, 3.6, 4.2, { top: '#3a3a4a', front: '#2b2b38', side: '#4a4a5c' });                        // coffee machine
  const ck = P8(1.7, -.85, BR.ZB - .01), r = sc8(BR.ZB) * .2;
  s += `<circle cx="${ck[0]}" cy="${ck[1]}" r="${r}" fill="#fff" stroke="#4a4560" stroke-width="${r * .12}"/><path d="M${ck[0]},${ck[1]} l${-r * .35},${-r * .45} M${ck[0]},${ck[1]} l${r * .55},0" stroke="#1b1a2a" stroke-width="${r * .1}" stroke-linecap="round"/>`;
  s += sweep8(t, 0, 1280, 120, 520, 140, '#fff3cf', .12);
  return s;
}
function sh_kyle(t, lt, sh) {
  cam8(sh, t, .1, -.06, 700, 760, 0);
  const bg = breakRoom(t);
  const yo = stand8(t, .25, 2.7, HM, ME(t, { look: .6, mood: 'normal', hold: mug8(0, 0, .35), hands: [[-19, -35], [12, -52]] }));
  const mid = yo.svg + steam8(yo.o.x + 13 * yo.o.h / 100, yo.o.y - 60 * yo.o.h / 100, t, yo.o.h / 160);
  const fg = backHead8(fgX(1080), 470, 185, { cap: '#e63946', shirt: '#3fb68b', collar: '#2f9572' });
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}
function sh_kyleYou(t, lt, sh) {                       // reverse: Kyle walks off, you grin at your $20
  cam8(sh, t, -.08, .08, 860, 920, 0);
  const bg = breakRoom(t);
  const yo = stand8(t, .1, 2.2, HM, ME(t, { look: .2, mood: 'happy', mouth: 'grin', hold: mug8(0, 0, .35), hands: [[-19, -35], [12, -52]] }));
  const ky = stand8(t, -1.3 - seg(t, sh.a, sh.b) * .6, 3.6, HM, Object.assign({}, KYLE, { walk: t * 9, flip: true, look: -1 }));
  const mid = ky.svg + yo.svg;
  const fg = box8(1.05, 1.7, .35, 1.6, .55, 1.1, { top: '#3a3a4a', front: '#2b2b38', side: '#4a4a5c' }) + mug8(fgX(1190), 300, 1.3, '#ffd23f');
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}

// ---------- bathroom mirror ----------
const BTH = { HW: 1.6, CL: -1.3, ZB: 2.3, wall: '#d6ecec', sideL: '#cbe4e4', sideR: '#c3dede', floor: '#9fb3c4', ceil: '#eef6f6' };
function tiles8(x0, x1, y0, y1, z, step = .22) { let s = ''; for (let y = y0; y < y1; y += step) s += back8(x0, x1, y, y + .006, z, '#b4d3d3'); for (let x = x0; x < x1; x += step) s += back8(x, x + .006, y0, y1, z, '#b4d3d3'); return s; }
function mirrorRefl(t, o) {                           // what's inside the mirror: you facing us, stalls behind you
  const Zm = BTH.ZB, Zv = 2 * Zm - 1.15;               // you stand 1.15 m from the lens; the image is as far behind the glass
  let s = `<rect x="-200" y="-200" width="1700" height="1200" fill="#c9e2e6"/>`;
  for (let i = 0; i < 3; i++) s += back8(-1.4 + i * .95, -.6 + i * .95, -.6, 1.6, Zv + 1.8, '#9cc4c8') + back8(-1.4 + i * .95, -1.36 + i * .95, -.6, 1.6, Zv + 1.79, '#7fb0b5');
  const me = stand8(t, .42, Zv, HM, ME(t, o));
  s += me.svg;
  return { svg: s + `<rect x="-200" y="-200" width="1700" height="1200" fill="#e8fbff" opacity=".12"/>`, o: me.o };
}
function bathOTS(t, sh, o = {}) {
  cam8(sh, t, o.x0 == null ? -.2 : o.x0, o.x1 == null ? .2 : o.x1, o.f0 || 800, o.f1 || 860, -.05);
  let bg = room8(BTH) + tiles8(-1.6, 1.6, -1.3, 1.6, BTH.ZB - .005) + sweep8(t, 0, 1280, 0, 720, 460, '#ffffff', .4);
  const mp = [P8(-.7, -.9, BTH.ZB - .01), P8(.7, .45, BTH.ZB - .01)];
  const R = mirrorRefl(t, o.me || {});
  let mid = `<clipPath id="mirC"><rect x="${mp[0][0]}" y="${mp[0][1]}" width="${mp[1][0] - mp[0][0]}" height="${mp[1][1] - mp[0][1]}" rx="18"/></clipPath><g clip-path="url(#mirC)">${R.svg}</g>`;
  mid += `<rect x="${mp[0][0]}" y="${mp[0][1]}" width="${mp[1][0] - mp[0][0]}" height="${mp[1][1] - mp[0][1]}" rx="18" fill="none" stroke="#e8e2d6" stroke-width="10"/>`;
  const gx = mp[0][0] + ((t * 380) % (mp[1][0] - mp[0][0] + 500)) - 250;
  mid += `<g clip-path="url(#mirC)"><path d="M${gx},${mp[0][1] - 20} l90,0 l-160,${mp[1][1] - mp[0][1] + 40} l-90,0z" fill="#fff" opacity=".32"/><path d="M${gx + 130},${mp[0][1] - 20} l30,0 l-160,${mp[1][1] - mp[0][1] + 40} l-30,0z" fill="#fff" opacity=".25"/></g>`;
  bg += box8(-1.0, 1.0, .65, .8, BTH.ZB - .55, BTH.ZB - .01, { top: '#f4f1ea', front: '#e6e1d6', side: '#d9d3c6' });
  const bh = (o.headDrop || 0);
  const fg = backHead(fgX(390), 630 + bh, 170, 'you');
  return { mid, bg, fg, R };
}
function sh_mirror(t, lt, sh) {
  const tr = t - at('f'), scr = tr > .3 && tr < DUR.f + .2 ? Math.abs(Math.sin(tr * 4)) : 0;
  // A: straight push-in over your shoulder (no pan)
  const L = bathOTS(t, sh, { me: { mood: scr > .5 ? 'closed' : 'squint', mouth: scr > .5 ? 'bigO' : 'flat', look: Math.sin(t * 2.3) * .6, dy: -scr * 3 }, x0: .02, x1: .06, f0: 720, f1: 1000 });
  return { world: depthLayers(L, DOF.midFocus)  + pillOn(t, L.R.o) };
}
function sh_mirrorRack(t, lt, sh) {                  // "here's the problem": focus slides from the mirror to the back of your head
  const k = seg(t, at('s') - .1, at('s') + 1.0);
  // E: focus slides to the back of your head while the camera pulls back
  const L = bathOTS(t, sh, { me: { mood: 'worried', lookY: lerp(0, .7, k), look: 0 }, headDrop: ioc(k) * 26, x0: .05, x1: -.02, f0: 1000, f1: 740 });
  const f = rackFocus(t, at('s') - .1, .8, DOF.midFocus, DOF.fgFocus);
  return { world: depthLayers(L, f) };
}
// thought bubble with the embarrassing memories (timed off line g)
function thinkOn(t, o, sc) {
  const t0 = at('g') + .2, t1 = at('g') + DUR.g - .1;
  if (t < t0 || t > t1 + .25) return '';
  const icons = [['fall', 0], ['name', 1.9], ['zip', 3.8]];
  let cur = icons[0]; for (const ic of icons) if (t >= t0 + ic[1]) cur = ic;
  const inner = `<g transform="scale(${pop(t, t0 + cur[1], .3)})">${ICON8[cur[0]](t)}</g>`;
  const s = clamp(o.h / 300, .55, 1.4) * sc;
  return thought(t, t0, t1, o.x + 210 * s, o.top - 10 * s, 230 * s, 170 * s, `<g transform="scale(${s})">${inner}</g>`, { tailTo: [-110 * s, 100 * s] });
}
// B: the face in the mirror, close, no back of the head; the camera tilts up the glass
function sh_reflCU(t, lt, sh) {
  const k = ioc(seg(t, sh.a, sh.b));
  DPC.x = .42; DPC.y = 0; DPC.f = 1380; DPC.cy = lerp(130, 230, k);
  let bg = room8(BTH) + tiles8(-1.6, 1.6, -1.3, 1.6, BTH.ZB - .005) + sweep8(t, 0, 1280, 0, 720, 520, '#ffffff', .4);
  const mp = [P8(-.7, -.9, BTH.ZB - .01), P8(.7, .45, BTH.ZB - .01)];
  const tr = t - at('g'), scr = tr > 0 && tr < 2.2 ? Math.abs(Math.sin(tr * 4)) : 0;
  const R = mirrorRefl(t, { mood: scr > .5 ? 'closed' : 'squint', mouth: scr > .5 ? 'bigO' : 'flat', look: 0, lookY: -.3, dy: -scr * 3 });
  let mid = `<clipPath id="mirC2"><rect x="${mp[0][0]}" y="${mp[0][1]}" width="${mp[1][0] - mp[0][0]}" height="${mp[1][1] - mp[0][1]}" rx="18"/></clipPath><g clip-path="url(#mirC2)">${R.svg}`;
  const gx = ((t * 520) % 1900) - 300;
  mid += `<path d="M${gx},-50 l120,0 l-260,820 l-120,0z" fill="#fff" opacity=".28"/></g>`;
  mid += `<rect x="${mp[0][0]}" y="${mp[0][1]}" width="${mp[1][0] - mp[0][0]}" height="${mp[1][1] - mp[0][1]}" rx="18" fill="none" stroke="#e8e2d6" stroke-width="22"/>`;
  const fg = `<rect x="${fgX(1120)}" y="430" width="120" height="330" rx="40" fill="#ff9ec0"/><rect x="${fgX(1150)}" y="380" width="60" height="70" rx="14" fill="#e6e1d6"/>`;
  DPC.cy = 300;
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus)  + pillOn(t, R.o) };
}
// D: low angle from the sink, looking up at you; the camera rises slowly
function sh_lowSink(t, lt, sh) {
  const k = ioc(seg(t, sh.a, sh.b));
  DPC.x = -.05; DPC.f = 760; DPC.y = lerp(.75, .5, k); DPC.cy = 330;
  let bg = room8(Object.assign({}, BTH, { ZB: 4.2 })) + tiles8(-1.6, 1.6, -1.3, 1.6, 4.195);
  for (let i = 0; i < 3; i++) bg += back8(-1.4 + i * .95, -.6 + i * .95, -.7, 1.6, 4.19, '#9cc4c8') + back8(-1.4 + i * .95, -1.36 + i * .95, -.7, 1.6, 4.185, '#7fb0b5');
  bg += sweep8(t, 0, 1280, 0, 720, 480, '#ffffff', .35);
  const kk = seg(t, at('h') + .2, at('h') + 1.0);
  const yo = stand8(t, .1, 1.7, HM, ME(t, { mood: kk > .3 ? 'shock' : 'squint', look: 0, lookY: lerp(.3, -.4, kk), hands: [[-19, -35], [19, -35]] }));   // you notice something
  const fg = `<path d="M${fgX(480)},760 L${fgX(480)},610 q0,-70 70,-70 h140" stroke="#c0c6d0" stroke-width="54" fill="none" stroke-linecap="round"/><rect x="-100" y="650" width="1500" height="120" fill="#f4f1ea"/>`;
  const out = depthLayers({ bg, mid: yo.svg, fg }, DOF.midFocus) + pillOn(t, yo.o);
  DPC.cy = 300;
  return { world: out };
}
function sh_sink(t, lt, sh) {                         // C: side angle at the sink, slow pull-out, the face stays the same colour
  cam8(sh, t, .1, .1, 960, 820, -.05);
  let bg = room8(Object.assign({}, BTH, { ZB: 4.2 })) + tiles8(-1.6, 1.6, -1.3, 1.6, 4.195);
  for (let i = 0; i < 3; i++) bg += back8(-1.4 + i * .95, -.6 + i * .95, -.7, 1.6, 4.19, '#9cc4c8') + back8(-1.4 + i * .95, -1.36 + i * .95, -.7, 1.6, 4.185, '#7fb0b5');
  bg += sweep8(t, 0, 1280, 0, 720, 420, '#ffffff', .35);
  const yo = stand8(t, -.15, 1.9, HM, ME(t, { mood: 'squint', look: .3, lookY: -.4, hands: [[-19, -35], [19, -35]] }));
  const mid = yo.svg;
  const fg = box8(-1.3, .7, .75, 1.6, .5, .95, { top: '#f4f1ea', front: '#e6e1d6', side: '#d9d3c6' }) + `<path d="M${fgX(300)},560 q0,-90 70,-90 h60" stroke="#c0c6d0" stroke-width="34" fill="none" stroke-linecap="round"/>`;
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus)  + pillOn(t, yo.o) };
}

// ---------- montage ----------
const OF = { HW: 4, CL: -1.6, ZB: 10, wall: '#eef0f6', sideL: '#e2e6f0', sideR: '#dce1ec', floor: '#9aa5bd', ceil: '#f6f7fb', lights: true, base: '#cdd3e2', floorLines: '#8b96ae' };
function office8(t, o = {}) {
  let s = room8(OF);
  s += sideWin8(t, 1, OF.HW, 2, 9.5, -1.1, .6, 'ofw' + (o.id || ''));
  for (const z of [4.6, 6.6, 8.4]) for (const x of [-2.6, -.8, 1.0]) {
    s += box8(x, x + 1.3, .85, .92, z, z + .7, { top: '#f4f1ea', front: '#d9d3c6', side: '#e6e1d6' });
    s += box8(x + .4, x + .9, .4, .85, z + .45, z + .5, { top: '#2b2b38', front: '#3a3a4a', side: '#2b2b38' });
  }
  if (o.party) {
    const bp = P8(0, -1.1, OF.ZB - .01), fs = sc8(OF.ZB) * .32;
    s += back8(-2.4, 2.4, -1.45, -.85, OF.ZB - .01, '#ff4f8b') + `<text x="${bp[0]}" y="${bp[1] + fs * .35}" ${F} font-weight="700" font-size="${fs}" text-anchor="middle" fill="#fff">HAPPY BIRTHDAY!</text>`;
    for (let i = 0; i < 9; i++) { const a = P8(-3.6 + i * .9, -1.5, OF.ZB - .4); s += balloon8(a[0], a[1] + 40 + Math.sin(i) * 20, sc8(OF.ZB) * .22, ['#ff6fa3', '#7d9bff', '#ffd23f', '#4ecdc4', '#ff7a3d'][i % 5], t, i); }
  }
  return s;
}
function sh_bday(t, lt, sh) {
  cam8(sh, t, -.12, .1, 700, 760, 0);
  const bg = office8(t, { party: 1, id: 'b' });
  const sing = (ph) => ({ mouth: ['laugh', 'vA', 'bigO', 'vE'][Math.floor(t * 4 + ph) % 4], mood: 'happy' });
  const ppl = [stand8(t, -1.25, 3.4, HM, Object.assign({}, STYLE8.raj, sing(0), { look: .4, arms: 'up' })), stand8(t, -.25, 3.0, HM, Object.assign({}, STYLE8.dana, { mood: 'hearts', mouth: 'grin', hands: [[-16, -76], [16, -76]] })), stand8(t, 1.55, 3.6, HM, Object.assign({}, STYLE8.lou, sing(1), { look: -.3, arms: 'up' }))];
  const yo = stand8(t, .75, 2.8, HM, ME(t, { mood: 'squint', look: -.4, mouth: Math.floor(t * 3) % 2 ? 'vU' : 'smile' }));
  const mid = ppl.map(p => p.svg).join('') + yo.svg + `<text x="${yo.o.x + 70}" y="${yo.o.top + 10}" ${F} font-weight="600" font-size="22" fill="#8b86a3" opacity="${.5 + .3 * Math.sin(t * 6)}">. . .</text>`;
  const fg = cake8(fgX(420), 650, 1.6, t);
  let notes = ''; for (let i = 0; i < 6; i++) { const ph = ((t - at('i')) * .5 + i / 6) % 1, x = 220 + i * 150; notes += `<text x="${x + Math.sin(ph * 6 + i) * 20}" y="${430 - ph * 300}" ${F} font-weight="700" font-size="34" fill="${['#ff4f8b', '#7d9bff', '#ffd23f'][i % 3]}" opacity="${Math.sin(ph * Math.PI)}" stroke="#fff" stroke-width="4" style="paint-order:stroke">${i % 2 ? '♪' : '♫'}</text>`; }
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + notes + pillOn(t, yo.o) };
}
function sh_nod(t, lt, sh) {                       // "You never raise your hand.": hands go up around you, yours stay down
  cam8(sh, t, 0, 0, 780, 880, SEATY);
  const bg = roomDoorEnd(t, { board: 1 }) + sweep8(t, 0, 1280, 0, 620, 480, '#ffffff', .3);
  const tZ1 = 2.7, edge = P8(0, .85, tZ1)[1];
  let mid = box8(-.95, .95, .85, .95, .9, tZ1, TBL);
  const yo = seat8(t, 0, tZ1 + .4, HM, ME(t, { mood: 'worried', lookY: .6, look: 0 }), {}, { cutY: edge, chair: '#3a4366' });
  const up = (d) => { const k = ioc(seg(t, at('j') + d, at('j') + d + .35)); return [[-19, -35], [lerp(19, 15, k), lerp(-35, -112, k)]]; };
  const side = [[-1.4, 2.1, STYLE8.dana, .6, 0], [1.4, 2.3, STYLE8.ben, -.6, .25]].map(([X, Z, st, lk, d]) => seat8(t, X, Z, HM, Object.assign({}, st, { look: lk, lookY: -.5, mood: 'happy', hands: up(d) }), {}, { chair: '#3a4366', id: 'n' + X }).svg).join('');
  mid = yo.svg + mid + side;
  const fg = `<path d="M${fgX(980)},740 L${fgX(1060)},420 L${fgX(1420)},420 L${fgX(1420)},740Z" fill="#3a3a4a"/><path d="M${fgX(1000)},740 L${fgX(1072)},450 L${fgX(1420)},450 L${fgX(1420)},740Z" fill="#7d9bff" opacity=".55"/>`;
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + pillOn(t, yo.o) };
}
// street cafe (exterior, one-point down the sidewalk)
function street8(t) {
  let s = `<rect x="-200" y="-200" width="1700" height="1200" fill="#bfe6ff"/>`;
  for (let i = 0; i < 8; i++) { const x = ((i * 260 + t * 8) % 1800) - 200; s += `<ellipse cx="${x}" cy="${70 + rnd(i) * 60}" rx="${70 + rnd(i + 3) * 40}" ry="22" fill="#fff" opacity=".7"/>`; }
  const HW = 2.2, FL = 1.6;
  s += Q8([P8(-HW, FL, .3), P8(9, FL, .3), P8(9, FL, 40), P8(-HW, FL, 40)], '#cfc6b6');
  s += Q8([P8(1.6, FL + .15, .3), P8(9, FL + .15, .3), P8(9, FL + .15, 40), P8(1.6, FL + .15, 40)], '#6b7280');
  for (let z = 1; z < 40; z += 3) s += Q8([P8(3.4, FL + .15, z), P8(3.6, FL + .15, z), P8(3.6, FL + .15, z + 1.4), P8(3.4, FL + .15, z + 1.4)], '#f4f1ea');
  s += side8(-HW, .3, 40, -4, FL, '#e9b98c');
  for (let z = 2; z < 38; z += 4) s += side8(-HW + .001, z, z + 2.6, -.9, 1.2, '#ffe9c4') + side8(-HW + .002, z, z + 2.6, -1.3, -.9, ['#ff6b6b', '#4ecdc4'][(z / 4 | 0) % 2]);
  for (let z = 3; z < 38; z += 5) { const a = P8(1.5, FL, z), hh = sc8(z) * 2.6; s += `<rect x="${a[0] - hh * .03}" y="${a[1] - hh}" width="${hh * .06}" height="${hh}" fill="#5a4a3a"/><circle cx="${a[0]}" cy="${a[1] - hh}" r="${hh * .32}" fill="#4caf7a"/><circle cx="${a[0] - hh * .15}" cy="${a[1] - hh * 1.1}" r="${hh * .2}" fill="#6cc48f"/>`; }
  return s;
}
function sh_mayaTalks(t, lt, sh) {
  cam8(sh, t, -.1, .05, 760, 810, 0);
  const bg = street8(t);
  const my = stand8(t, -.35, 2.5, HM, WHO8('friend', FRIEND, t, { mood: 'worried', look: .6 }));
  const fg = backHead(fgX(1080), 560, 170, 'you');
  return { world: depthLayers({ bg, mid: my.svg, fg }, DOF.midFocus) };
}
function sh_imFine(t, lt, sh) {
  cam8(sh, t, .1, -.04, 760, 820, 0);
  const bg = street8(t);
  const yo = stand8(t, .35, 2.5, HM, ME(t, { mood: 'normal', mouth: talking('hero', t) ? undefined : 'smileW', look: -.6, arms: 'thumb' }));
  const fg = backHead8(fgX(200), 560, 170, { hairC: '#ff7fb0', long: true, shirt: '#ffd23f' });
  return { world: depthLayers({ bg, mid: yo.svg, fg }, DOF.midFocus) + pillOn(t, yo.o) };
}
// karaoke box
function karaokeBox(t) {
  const KB = { HW: 2.6, CL: -1.3, ZB: 5.5, wall: '#3a2a5c', sideL: '#33254f', sideR: '#2e2148', floor: '#24193a', ceil: '#2a1e44' };
  let s = room8(KB);
  s += back8(-1.3, 1.3, -.95, .45, KB.ZB - .01, '#141024') + back8(-1.2, 1.2, -.88, .38, KB.ZB - .012, '#2b3a8f');
  const k = ((t - at('m')) * .35) % 1;
  for (let i = 0; i < 2; i++) { const y = -.2 + i * .28; s += back8(-.9, .9, y, y + .09, KB.ZB - .013, '#fff', 'opacity=".55"') + back8(-.9, -.9 + 1.8 * (i ? Math.max(0, k * 2 - 1) : Math.min(1, k * 2)), y, y + .09, KB.ZB - .014, '#ff6fa3'); }
  const bb = P8(-.9 + 1.8 * ((k * 2) % 1), -.33 - Math.abs(Math.sin(t * 9)) * .12, KB.ZB - .015); s += `<circle cx="${bb[0]}" cy="${bb[1]}" r="${sc8(KB.ZB) * .06}" fill="#ffd23f"/>`;
  s += discoDots(t, 46);
  for (let i = 0; i < 3; i++) s += cone8(300 + i * 340, -40, 380, 760, ['#ff6fa3', '#7d9bff', '#ffd23f'][i], .14, Math.sin(t * 1.4 + i * 2) * 22);
  return s;
}
function sh_karaokeBox(t, lt, sh) {
  cam8(sh, t, -.12, .1, 720, 780, SEATY);
  let bg = karaokeBox(t);
  const singers = [stand8(t, -1.0, 3.9, HM, Object.assign({}, STYLE8.raj, { mouth: ['laugh', 'vA', 'bigO'][Math.floor(t * 4) % 3], mood: 'happy', arms: 'phone', dy: -Math.abs(Math.sin(t * 6)) * 8 })), stand8(t, .9, 4.2, HM, Object.assign({}, STYLE8.lou, { mouth: ['vA', 'laugh', 'vE'][Math.floor(t * 4 + 1) % 3], mood: 'happy', arms: 'up', dy: -Math.abs(Math.sin(t * 6 + 1)) * 8 }))];
  bg += singers.map(p => p.svg + heldMic8(p.o)).join('');
  let mid = box8(-1.3, 1.3, .9, 1.6, 2.4, 3.0, { top: '#b33a6b', front: '#8f2d55', side: '#a3335f' });
  const off = ioc(seg(t, at('m') - .1, at('m') + .35)), shake = t > at('m') + .3 && t < at('m') + DUR.m + .4;
  const yo = seat8(t, -.1, 2.75, HM, ME(t, { mood: 'worried', look: shake ? Math.sin((t - at('m')) * 16) * .9 : .5, rot: -6 * off, hands: [[-22, -50], [-10, -52]] }), {}, { cutY: P8(0, .9, 2.4)[1] });
  const fr = stand8(t, 1.05, 2.5, HM, Object.assign({}, STYLE8.lou, { mood: 'happy', look: -.8, hands: [[lerp(-19, -40, off), lerp(-35, -64, off)], [19, -35]] }));
  const hs = fr.o.h / 100, hx = fr.o.x + lerp(-19, -40, off) * hs, hy = fr.o.y + lerp(-35, -64, off) * hs;
  const mic = `<g transform="translate(${hx},${hy}) scale(${hs}) rotate(-70)"><rect x="-2.5" y="0" width="5" height="16" rx="2" fill="#2b2b38"/><circle cx="0" cy="-2" r="5" fill="#8b8ba3"/></g>`;
  mid = yo.svg + mid + fr.svg + mic;
  const fg = micStand8(fgX(170), 300, 1.6);
  return { world: depthLayers({ bg, mid, fg }, { bF: 10, bM: 0, bB: 3.4 }, { haze: .06, hazeC: '#3a2a5c' }) + pillOn(t, yo.o) };
}
function sh_desk(t, lt, sh) {
  cam8(sh, t, -.1, .06, 820, 880, SEATY);
  const bg = office8(t, { id: 'd' });
  const tZ1 = 2.5, edge = P8(0, .85, tZ1)[1];
  let mid = box8(-1.1, 1.1, .85, .93, 1.9, tZ1, { top: '#f4f1ea', front: '#d9d3c6', side: '#e6e1d6' });
  const lit = t > at('n') + .4;
  const yo = seat8(t, 0, tZ1 + .35, HM, ME(t, { arms: 'phone', mood: lit ? 'happy' : 'normal', lookY: .3, look: .2 }), {}, { cutY: edge, chair: '#3a4366' });
  mid = yo.svg + mid;
  const fg = `<rect x="${fgX(1000)}" y="330" width="420" height="300" rx="18" fill="#2b2b38"/><rect x="${fgX(1180)}" y="620" width="60" height="140" fill="#3a3a4a"/>`;
  let ui = '';
  const sc = yo.o.h / 100, px = yo.o.x + 26 * sc, py = yo.o.y - 62 * sc;
  for (let i = 0; i < 6; i++) { const t0 = at('n') + .3 + i * .28, k = seg(t, t0, t0 + 1.4); if (k > 0 && k < 1) ui += coin8(px + (10 + i * 9) * k * sc, py - k * 160, 18 * (1 - k * .3)); }
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + pillOn(t, yo.o) + ui };
}
function sh_problem(t, lt, sh) {                     // rack from the $20 on your phone to your face as it sinks
  cam8(sh, t, .05, -.05, 900, 960, SEATY);
  const bg = office8(t, { id: 'p' });
  const tZ1 = 2.2, edge = P8(0, .85, tZ1)[1];
  let mid = box8(-1.1, 1.1, .85, .93, 1.4, tZ1, { top: '#f4f1ea', front: '#d9d3c6', side: '#e6e1d6' });
  const k = seg(t, at('o') + 1.4, at('o') + 2.2);
  const yo = seat8(t, .1, tZ1 + .35, HM, ME(t, { mood: k > .5 ? 'squint' : 'worried', mouth: k > .5 ? 'smileW' : undefined, lookY: lerp(.5, -.1, ioc(k)), look: lerp(.4, 0, ioc(k)) }), {}, { cutY: edge, chair: '#3a4366' });
  mid = yo.svg + mid;
  const fg = heldPhone8(fgX(1020), 600, .85, appScreen(t, -9, 20), 10);
  const f = rackFocus(t, at('o') + .9, .7, { bF: 0, bM: 6, bB: 8 }, { bF: 11, bM: 0, bB: 3 });
  return { world: depthLayers({ bg, mid, fg }, f) };
}

// ---------- flash-forwards ----------
const ffTint = (col, a = .16) => `<rect x="-100" y="-100" width="1500" height="1000" fill="${col}" opacity="${a}"/>`;
function sh_ffStage(t, lt, sh) {                     // WEDNESDAY: karaoke stage, balance spinning
  cam8(sh, t, -.15, .15, 700, 770, 0);
  const SG = { HW: 3.4, CL: -1.6, ZB: 6, wall: '#2a1e44', sideL: '#241a3b', sideR: '#211736', floor: '#1b142c', ceil: '#1d1530' };
  let bg = room8(SG) + back8(-2.6, 2.6, -1.4, -.4, SG.ZB - .01, '#3a2a5c');
  for (let i = 0; i < 7; i++) bg += back8(-2.4 + i * .72, -2.1 + i * .72, -1.3, -.5, SG.ZB - .012, ['#ff6fa3', '#7d9bff', '#ffd23f', '#4ecdc4'][i % 4], `opacity="${.5 + .5 * Math.abs(Math.sin(t * 5 + i))}"`);
  bg += box8(-3.4, 3.4, .9, 1.6, 2.6, SG.ZB, { top: '#5a3f8a', front: '#3d2a63', side: '#4a3374' });
  bg += discoDots(t, 30);
  const yo = stand8(t, 0, 3.6, HM, ME(t, { blushK: 1, mood: 'closed', mouth: ['laugh', 'bigO', 'vA'][Math.floor(t * 5) % 3], arms: 'up', dy: -Math.abs(Math.sin(t * 7)) * 6 }), .9);
  let mid = cone8(yo.o.x, -60, 520, 900, '#fff3b0', .2, Math.sin(t * .8) * 6) + yo.svg + heldMic8(yo.o);
  let fg = '';
  for (let i = 0; i < 6; i++) { const x = fgX(80 + i * 230), y = 640 + (i % 2) * 30; fg += backHead8(x, y, 110 + (i % 3) * 14, { hairC: ['#1d1a24', '#3b2a20', '#2b2030'][i % 3], shirt: '#2a2540' }); if (i % 2) fg += `<rect x="${x + 40}" y="${y - 200 - Math.sin(t * 2 + i) * 8}" width="44" height="78" rx="8" fill="#1b1a2a"/><rect x="${x + 44}" y="${y - 196 - Math.sin(t * 2 + i) * 8}" width="36" height="66" rx="5" fill="#bfe6ff" opacity=".9"/>`; }
  const v = 200 + 10 * Math.floor((t - at('p')) * 7), sc = clamp(yo.o.h / 300, .55, 1.4);
  const ui = `<g transform="translate(${yo.o.x},${yo.o.top - 40 * sc}) scale(${sc * (1 + .12 * Math.abs(Math.sin(t * 14)))})" filter="url(#ds)"><rect x="-90" y="-24" width="180" height="48" rx="24" fill="#2ecc71"/>${coin8(-62, 0, 14)}<text x="16" y="11" ${F} font-weight="700" font-size="30" text-anchor="middle" fill="#fff">$${v}</text></g>`;
  return { world: depthLayers({ bg, mid, fg }, { bF: 9, bM: 0, bB: 3 }, { haze: .05, hazeC: '#2a1e44' }) + ui + ffTint('#7d4dff', .1), screen: flashFrame(t, sh.a + .05, 'WEDNESDAY', '#ff6fa3') };
}
function sh_ffCoffee(t, lt, sh) {                    // THURSDAY: coffee over the contract, the client stares
  cam8(sh, t, .12, -.1, 760, 830, SEATY);
  const GR = { HW: 3, CL: -1.5, ZB: 6.5, wall: '#dfe9f2', sideL: '#d5e1ec', sideR: '#cddbe8', floor: '#7f8aa3', ceil: '#f2f6fa', lights: true };
  let bg = room8(GR) + back8(-3, 3, -1.5, 1.6, GR.ZB - .01, '#a9cdef');
  for (let i = 0; i < 9; i++) { const bx = -3 + i * .7, hg = 1 + rnd(i + 40) * 1.6; bg += back8(bx, bx + .55, 1.0 - hg, 1.6, GR.ZB - .011, ['#7f9cc4', '#93abd0', '#6f8db8'][i % 3]); }
  for (let x = -3; x <= 3; x += 1.5) bg += back8(x - .03, x + .03, -1.5, 1.6, GR.ZB - .012, '#e8eef5');
  const tZ1 = 3.2, edge = P8(0, .85, tZ1)[1];
  let mid = box8(-1.2, 1.2, .85, .95, 1.4, tZ1, { top: '#f4f1ea', front: '#cfd6e2', side: '#dfe4ec' });
  const yo = seat8(t, 0, tZ1 + .35, HM, ME(t, { blushK: ioc(seg(t, at('q') + .5, at('q') + 1)), mood: 'shock', look: 0, lookY: .4, hands: [[-24, -48], [24, -48]] }), {}, { cutY: edge, chair: '#2f3e66' });
  mid = yo.svg + mid;
  const pp = P8(-.1, .85, 2.0), ps = sc8(2.0);
  mid += `<g transform="translate(${pp[0]},${pp[1]})"><path d="M${-ps * .25},0 L${ps * .2},0 L${ps * .26},${ps * .08} L${-ps * .3},${ps * .08}Z" fill="#fff"/>`;
  for (let i = 0; i < 4; i++) mid += `<path d="M${-ps * .2},${ps * (.015 + i * .016)} h${ps * .38}" stroke="#c9c4d6" stroke-width="2"/>`;
  const sp = ioc(seg(t, at('q') + .1, at('q') + .7));
  mid += `<ellipse cx="${-ps * .02}" cy="${ps * .04}" rx="${ps * .2 * sp}" ry="${ps * .05 * sp}" fill="#7a4a2a" opacity=".85"/>`;
  mid += `<g transform="translate(${ps * .32},${-ps * .02}) rotate(${-95 * sp})">${mug8(0, 0, ps / 200, '#fff')}</g></g>`;
  const fg = backHead8(fgX(1120), 560, 185, { hairC: '#c9c4d6', shirt: '#3d4a6b', collar: '#fff' });
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + ffTint('#2f6fff', .08), screen: flashFrame(t, sh.a + .05, 'THURSDAY', '#7d9bff') };
}
function sh_ffWedding(t, lt, sh) {                   // SATURDAY: Maya frozen at the mic
  cam8(sh, t, -.1, .08, 720, 790, 0);
  const WH = { HW: 4, CL: -1.9, ZB: 8, wall: '#f6e7da', sideL: '#efdccb', sideR: '#ead5c2', floor: '#c9a98a', ceil: '#f8efe6', boards: '#a88a6a' };
  let bg = room8(WH);
  const ac = P8(0, .2, WH.ZB - .3), ar = sc8(WH.ZB) * 1.6;
  bg += `<path d="M${ac[0] - ar},${ac[1] + ar * .6} A${ar},${ar} 0 0 1 ${ac[0] + ar},${ac[1] + ar * .6}" stroke="#7fbf8f" stroke-width="${ar * .14}" fill="none"/>`;
  for (let i = 0; i < 14; i++) { const a = Math.PI + i / 13 * Math.PI; bg += `<circle cx="${ac[0] + Math.cos(a) * ar}" cy="${ac[1] + ar * .6 + Math.sin(a) * ar}" r="${ar * .1}" fill="${['#ffb3c7', '#fff', '#ffd6a5'][i % 3]}"/>`; }
  for (const [x, z] of [[-2.6, 5.5], [2.6, 5.8], [-2.2, 3.8], [2.4, 4.0]]) { bg += box8(x - .5, x + .5, .85, .95, z - .5, z + .5, { top: '#fff', front: '#f3ece4', side: '#e8dfd4' }); bg += seat8(t, x - .7, z, HM, Object.assign({}, [STYLE8.ben, STYLE8.dana, STYLE8.raj, STYLE8.lou][(x > 0) + (z < 5) * 2], { look: x > 0 ? -.8 : .8, mood: 'normal' })).svg; }
  bg += stringLights(t, 40, 120) + stringLights(t + 1, 150, 90);
  const my = stand8(t, .2, 3.4, HM, WHO8('friend', FRIEND, t, { blushK: 1, mood: 'shock', look: 0, hands: [[-19, -35], [8, -64]] }));
  const mid = box8(-1.6, 1.6, 1.35, 1.6, 2.9, 4.2, { top: '#d9b99a', front: '#b8977a', side: '#c9a98a' }) + my.svg + heldMic8(my.o);
  let fg = backHead8(fgX(180), 620, 150, { hairC: '#2b2030', bun: true, shirt: '#7d9bff' }) + backHead8(fgX(1110), 650, 140, { hairC: '#3b2a20', shirt: '#2f3e66', collar: '#fff' });
  for (let i = 0; i < 5; i++) fg += `<circle cx="${fgX(560 + i * 50)}" cy="${700 - (i % 2) * 40}" r="56" fill="${['#ffb3c7', '#fff', '#ff8fab', '#ffd6a5', '#fff'][i]}"/>`;
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + ffTint('#ff8f6b', .08), screen: flashFrame(t, sh.a + .05, 'SATURDAY', '#ffd23f') };
}

// ================= timeline =================
MUS('intro', 'track:mall');
S(sh_boss, { name: 'boss' }); Wt(.6);
L('a', .05);
S(sh_you, { name: 'you blush' }); X('applause', -.05); X('blushwarm', .1); X('phonebuzz', .4); X('kaching', .5);
MUS('groove', 'track:mall');
Wt(1.5);
S(sh_phone, { name: 'phone' }); L('b', .25);
TL.shots.push({ a: AT8('b', 1.55), f: sh_phone, v: 1, name: 'phone 2' });
S(sh_grin, { name: 'grin' }); L('c', .4);
TL.shots.push({ a: AT8('c', 3.3), f: sh_app, name: 'app' });
S(sh_kyle, { name: 'kyle' }); Wt(.2); L('d', .05);
Wt(.35); X('blushwarm', .1); X('kaching', .25);
Wt(.5);
S(sh_kyleYou, { name: 'kyle rev' }); Wt(.2); L('e', .5);
MUS('soft', 'track:mall');
S(sh_mirror, { name: 'mirror' }); L('f', .3);
S(sh_reflCU, { name: 'mirror face' }); L('g', .35);
TL.shots.push({ a: AT8('g', 2.3), f: sh_sink, name: 'sink' });
S(sh_lowSink, { name: 'low sink' }); L('h', .35);
TL.shots.push({ a: AT8('h', 1.45), f: sh_flash1, name: 'flash meeting' });
TL.shots.push({ a: AT8('h', 3.0), f: sh_flash2, name: 'flash kyle' });
X('chime', -DUR.h - .35 + 1.45, { gain: .35 });
S(sh_mirrorRack, { name: 'mirror rack' }); L('s', .45);
MUS('groove', 'track:mall');
S(sh_bday, { name: 'bday' }); X('cheer', .1, { gain: .5 }); L('i', .5);
S(sh_nod, { name: 'nod' }); L('j', .5);
S(sh_karaokeBox, { name: 'karaoke box' }); L('m', .5);
S(sh_desk, { name: 'desk' }); X('coin', .4, { gain: .5 }); L('n', .3);
S(sh_problem, { name: 'decision' }); L('o', .5);
MUS('busy', 'track:balance@18');
S(sh_ffStage, { name: 'ff wed' }); X('whoosh'); Wt(.25); L('p', .35);
S(sh_ffCoffee, { name: 'ff thu' }); X('whoosh'); X('splash', .35, { gain: .6 }); Wt(.1); L('q', .35);
S(sh_ffWedding, { name: 'ff sat' }); X('whoosh'); Wt(.1); L('r', 1.1);
MUS('stop', 'track:balance@18');
TL.shots.sort((p, q) => p.a - q.a);
setChain();
END(.3);
// karaoke stage: rapid ka-chings under the spinning balance (sound only; the chain stays $20 — this is the future)
for (let i = 0; i < 7; i++) TL.sfx.push(['coin', at('p') + .3 + i * .5, { gain: .6 }]);
window.CUES.sfx = TL.sfx;
