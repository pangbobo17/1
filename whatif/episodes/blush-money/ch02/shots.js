// EP8 ch02 — TUESDAY: getting people to look at you. Kyle says "you're blushing" (works 3x, then not when he isn't looking),
// first raised hand at the 10:00 meeting, first time singing out loud at Raj's birthday. $20 -> $80. FACT 1 (215 people).
CH.overlay = t => pacer(t, .25, 'TUESDAY', 8, 50, 8, 51, 3.2) + pacer(t, AT8('k', -.4), 'TUESDAY', 10, 0, 10, 1, 3) + pacer(t, AT8('t', -.3), 'TUESDAY', 15, 0, 15, 1, 3) + pacer(t, AT8('x', -.2), 'TUESDAY', 18, 0, 18, 1, 3);
BAL0 = 20;
// head-centred camera: put a head at world Y hy on screen y sy (default 250, above the subtitles)
const faceY = (hy, Z, sy = 250) => hy + (DPC.cy - sy) * Z / DPC.f;
const HEADS = .18, HEADSIT = .28;

// ---------- home hall ----------
function sh_hall(t, lt, sh) {                        // push in on you at the front door, sticky note in hand
  cam8(sh, t, -.1, .05, 640, 820, 0);
  const bg = homeHall(t);
  const yo = stand8(t, .1, 2.6, HM, ME(t, { mood: 'normal', mouth: 'smileW', look: -.2, lookY: .5, hands: [[-12, -50], [12, -50]], hold: `<rect x="-12" y="-14" width="24" height="22" fill="#ffe66d" transform="rotate(-6)"/>` }));
  const fg = `<path d="M${fgX(60)},-40 L${fgX(230)},-40 L${fgX(250)},760 L${fgX(40)},760Z" fill="#8a6544"/>` + `<rect x="${fgX(1060)}" y="250" width="260" height="520" rx="70" fill="#e63946"/><path d="M${fgX(1110)},250 L${fgX(1190)},340 L${fgX(1270)},250Z" fill="#c62f3c"/><rect x="${fgX(1180)}" y="200" width="20" height="60" fill="#8a6544"/>`;
  return { world: depthLayers({ bg, mid: yo.svg, fg }, DOF.midFocus) + pillOn(t, yo.o) };
}
function sh_note(t, lt, sh) {                        // insert: the note. Slow push.
  const k = cam8(sh, t, 0, 0, 700, 700, 0);
  const bg = homeHall(t);
  const s = lerp(1.55, 1.8, k);
  const mid = sticky8(640, 330, s, ['HOW TO GET', 'LOOKED AT'], -3) + `<circle cx="${640 - 100 * s}" cy="${330 + 64 * s}" r="${34 * s}" fill="${INK}"/><circle cx="${640 + 108 * s}" cy="${330 + 54 * s}" r="${34 * s}" fill="${INK}"/>`;
  return { world: depthLayers({ bg, mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }) };
}
// ---------- office: sneaking past (b) ----------
function sh_sneak(t, lt, sh) {
  const k = ioc(seg(t, sh.a, sh.b)), X = lerp(1.3, -1.0, k);
  DPC.x = lerp(.9, -.6, k); DPC.f = 760; DPC.y = 0; DPC.cy = 300;
  const bg = office8(t, { workers: 1, id: 's' });
  const yo = stand8(t, X, 3.0, HM, ME(t, { mood: 'worried', lookY: .7, look: -.3, walk: t * 8, flip: true, dy: 8 }));
  let fg = '';
  for (let i = 0; i < 4; i++) { const x = fgX(260 + i * 340, .9); fg += `<rect x="${x - 50}" y="560" width="100" height="200" rx="14" fill="#e07a5f"/>`; for (let j = 0; j < 6; j++) fg += `<ellipse cx="${x + (j - 2.5) * 34}" cy="${430 - rnd(i * 6 + j) * 120}" rx="34" ry="120" fill="${j % 2 ? '#2f9572' : '#3fb68b'}" transform="rotate(${(j - 2.5) * 14} ${x} 560)"/>`; }
  return { world: depthLayers({ bg, mid: yo.svg, fg }, DOF.midFocus) + pillOn(t, yo.o) };
}
// ---------- Kyle's desk ----------
function kyleSeat(t, X, Z, extra = {}, cutY) { return seat8(t, X, Z, HM, WHO8('kyle', KYLE, t, extra), {}, { chair: '#3a4366', cutY, id: 'ky' }); }
function sh_overKyle(t, lt, sh) {                    // over Kyle's shoulder: you lean in at his desk
  cam8(sh, t, -.12, -.02, 780, 840, faceY(HEADS, 2.4) + .05);
  const bg = office8(t, { workers: 1, id: 'k1' });
  const yo = stand8(t, -.25, 2.4, HM, ME(t, Object.assign({ mood: 'worried', look: .8, lookY: .3, rot: 5, hands: [[-19, -35], [22, -40]] }, sh.me || {})));
  const mid = yo.svg + box8(-1.4, .5, .85, 1.6, 1.5, 2.0, WHT);
  const fg = backHead8(fgX(1080), 500, 165, { cap: '#e63946', cap2: '#b52a35', shirt: '#3fb68b', collar: '#2f9572' }) + `<rect x="${fgX(60)}" y="380" width="300" height="200" rx="14" fill="#2b2b38"/><rect x="${fgX(76)}" y="394" width="268" height="172" rx="8" fill="#7d9bff" opacity=".5"/>`;
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}
function sh_overYou(t, lt, sh) {                     // reverse: over your shoulder, Kyle at his desk
  const close = sh.v === 1;
  cam8(sh, t, close ? .3 : .15, close ? .38 : .28, close ? 1000 : 820, close ? 1120 : 880, faceY(HEADSIT, 2.3) + .02);
  const bg = office8(t, { id: 'k2' });
  const edge = P8(0, .85, 2.0)[1];
  const lk = sh.lk ? sh.lk(t) : {};
  const ky = kyleSeat(t, .45, 2.3, Object.assign({ look: -.7, mood: 'normal' }, lk), edge);
  const mid = ky.svg + box8(-.6, 1.6, .85, 1.6, 1.5, 2.0, WHT) + box8(1.0, 1.5, .35, .85, 1.85, 1.9, { top: '#2b2b38', front: '#3a3a4a', side: '#2b2b38' });
  const fg = backHead(fgX(260), 560, 190, 'you');
  let ui = '';
  if (sh.bub) ui += sh.bub(t, ky.o);
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + ui };
}
function sh_youClose(t, lt, sh) {                    // close on your face as it goes red
  cam8(sh, t, -.22, -.25, 980, 1100, faceY(HEADS, 2.3, 300));
  const bg = office8(t, { id: 'k3' });
  const yo = stand8(t, -.25, 2.3, HM, ME(t, { mood: blushK(t) > .3 ? 'happy' : 'shock', mouth: blushK(t) > .3 ? 'grin' : undefined, look: .6, lookY: .2 }));
  const fg = backHead8(fgX(1180), 640, 230, { cap: '#e63946', shirt: '#3fb68b', collar: '#2f9572' });
  return { world: depthLayers({ bg, mid: yo.svg, fg }, DOF.midFocus) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}
function sh_twoShot(t, lt, sh) {                     // side two-shot, slow track along the desks
  cam8(sh, t, .35, -.1, 760, 800, faceY(HEADS, 3.0));
  const bg = office8(t, { workers: 1, id: 'k4' });
  const edge = P8(0, .85, 2.7)[1];
  const tease = t > at('h') - .2 && t < END8('h', .4);
  const ky = kyleSeat(t, .9, 3.0, { look: -.9, mood: 'squint', mouth: talking('kyle', t) ? undefined : (tease ? 'grin' : 'smirk'), arms: tease ? 'point' : undefined, flip: false }, edge);
  const yo = stand8(t, -.45, 3.0, HM, ME(t, { look: .8, mood: blushK(t) > .3 ? 'happy' : 'normal', mouth: blushK(t) > .3 ? 'grin' : undefined }));
  const mid = yo.svg + ky.svg + box8(-.1, 1.9, .85, 1.6, 2.2, 2.7, WHT);
  const fg = box8(-3, 3, .92, 1.6, .55, .9, { top: '#cdd3e2', front: '#bcc4d6', side: '#c4cbdc' });
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}
function sh_kylePhone(t, lt, sh) {                   // side angle: Kyle's eyes on his phone, he says it without looking
  cam8(sh, t, .6, .5, 860, 920, faceY(HEADSIT, 2.2, 290));
  const bg = office8(t, { id: 'k5' });
  const edge = P8(0, .85, 1.9)[1];
  const ky = kyleSeat(t, .55, 2.2, { look: .3, lookY: .9, arms: 'phone', hold: `<rect x="-7" y="-12" width="14" height="22" rx="3" fill="#2b2b38"/><rect x="-5.5" y="-10" width="11" height="17" rx="2" fill="#7fc6f2"/>`, mood: 'normal', mouth: Math.floor(t * 2) % 3 ? 'smile' : 'flat' }, edge);
  const glow = `<ellipse cx="${ky.o.x + 20}" cy="${ky.o.y - ky.o.h * .78}" rx="${ky.o.h * .22}" ry="${ky.o.h * .18}" fill="#bfe6ff" opacity=".22"/>`;
  const mid = ky.svg + glow + box8(-.5, 1.6, .85, 1.6, 1.4, 1.9, WHT);
  const fg = backHead(fgX(240), 620, 210, 'you');
  const ui = quietBubble(t, AT8('i', 3.9), AT8('i', 6.6), ky.o.x + 190, Math.max(ky.o.top + 40, 120), 'blushing.', { fs: 22 });
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + ui };
}
function sh_nothing(t, lt, sh) {                      // you, face stays the same; the pill doesn't move. Slow pull-out.
  cam8(sh, t, -.15, -.12, 1200, 960, faceY(HEADS, 2.4));
  const bg = office8(t, { id: 'k6' });
  const yo = stand8(t, -.15, 2.4, HM, ME(t, { mood: 'normal', mouth: 'flat', look: .5, lookY: .1, arms: 'hips' }));
  const fg = backHead8(fgX(1150), 640, 220, { cap: '#e63946', shirt: '#3fb68b', collar: '#2f9572' });
  const k = seg(t, AT8('j', .3), AT8('j', .8));
  const sc = clamp(yo.o.h / 300, .55, 1.4), px = yo.o.x + 120 * sc, py = yo.o.top - 30 * sc;
  const x = k > 0 ? `<g transform="translate(${px},${py}) scale(${sc * pop(t, AT8('j', .3), .3)})"><circle r="20" fill="#8b86a3"/><path d="M-8,-8 L8,8 M8,-8 L-8,8" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>` : '';
  return { world: depthLayers({ bg, mid: yo.svg, fg }, DOF.midFocus) + pillOn(t, yo.o) + x };
}
// ---------- the 10:00 meeting ----------
const SIDE2 = [[-1.5, 2.6, STYLE8.dana, .9], [1.6, 2.3, STYLE8.ben, -.9]];
function sh_bossQ(t, lt, sh) {                       // boss at the whiteboard over coworkers' heads
  const near = sh.v === 1;
  if (near) cam8(sh, t, .5, .58, 1500, 1600, faceY(HEADS, 6.2, 280)); else cam8(sh, t, -.15, .1, 760, 820, SEATY);
  let bg = roomScreenEnd(t, { wb: { cross: 0 }, id: 'b' + (sh.v || 0) });
  bg += box8(-1.0, 1.0, .85, .95, 1.4, 5.6, TBL);
  for (const [X, Z, st, lk] of [[-1.5, 2.9, STYLE8.lou, .7], [1.5, 3.3, STYLE8.raj, -.7], [-1.5, 4.5, STYLE8.ben, .6], [1.5, 4.9, STYLE8.dana, -.6]].reverse()) bg += seat8(t, X, Z, HM, Object.assign({}, st, { look: lk, mood: 'normal' }), {}, { chair: '#3a4366', id: 'q' + X + Z }).svg;
  const listen = near && t > AT8('o', .5);
  const bs = stand8(t, .55, 6.2, HM * 1.02, WHO8('boss', BOSS, t, { arms: listen ? undefined : 'point', hands: listen ? [[-19, -35], [14, -60]] : undefined, look: listen ? -.3 : -.2, mood: listen ? (t > at('p') ? 'happy' : 'shock') : 'happy', hold: listen ? `<rect x="-2" y="-14" width="4" height="16" rx="1.5" fill="#2ecc71"/>` : '' }));
  const edge = P8(0, .85, 5.6)[1];
  const mid = `<clipPath id="bossCut${sh.v || 0}"><rect x="-200" y="-400" width="1700" height="${edge + 400}"/></clipPath><g clip-path="url(#bossCut${sh.v || 0})">${bs.svg}</g>`;
  const fg = backHead8(fgX(150), 590, 150, { hairC: '#2b2030', bun: true, shirt: '#b9a3e3' }) + backHead(fgX(1150), 610, 140, 'you');
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) };
}
function meetSeat(t, sh, o = {}) {                   // you at the table end; coworkers on both sides; returns {svg, o}
  const tZ1 = 3.0, edge = P8(0, .85, tZ1)[1];
  let mid = box8(-.95, .95, .85, .95, 1.0, tZ1, TBL);
  const yo = seat8(t, 0, tZ1 + .45, HM, ME(t, o.me || {}), {}, { cutY: edge, chair: '#3a4366' });
  mid = yo.svg + mid;
  for (const [X, Z, st, lk] of SIDE2) mid += seat8(t, X, Z, HM, Object.assign({}, st, { look: o.turn != null ? lerp(-lk * .3, lk, o.turn) : -lk * .3, lookY: -.2, mood: 'normal' }), {}, { chair: '#3a4366', id: 'm' + X }).svg;
  return { mid, o: yo.o };
}
function sh_youSeat(t, lt, sh) {                      // l: you at the table, push in
  cam8(sh, t, .1, 0, 780, 900, SEATY);
  const bg = roomDoorEnd(t, { id: 'y' });
  const M = meetSeat(t, sh, { me: { mood: 'worried', look: -.3, lookY: .1 } });
  const fg = backHead8(fgX(120), 600, 175, { hairC: '#3b2a20', shirt: '#ffb3c7' }) + backHead8(fgX(1180), 620, 160, { hairC: '#1d1a24', shirt: '#4ecdc4', collar: '#36b0a7' });
  return { world: depthLayers({ bg, mid: M.mid, fg }, DOF.midFocus) + pillOn(t, M.o) };
}
function sh_fists(t, lt, sh) {                        // m: close on you; your fists clenched on the table; heartbeat rings
  cam8(sh, t, 0, 0, 1050, 1250, faceY(HEADSIT, 3.45, 280));
  const bg = roomDoorEnd(t, { id: 'f' });
  const M = meetSeat(t, sh, { me: { mood: 'worried', look: 0, lookY: .3, mouth: 'wavy', hands: [[-14, -40], [14, -40]] } });
  const beat = Math.pow(Math.abs(Math.sin((t - at('m')) * Math.PI * 1.6)), 6), o = M.o, s8 = o.h / 100, cy = o.y - 48 * s8;
  let rings = '';
  for (let i = 0; i < 2; i++) { const ph = ((t - at('m')) * .8 + i / 2) % 1; rings += `<circle cx="${o.x}" cy="${cy}" r="${(30 + ph * 90) * s8}" fill="none" stroke="#ff4f8b" stroke-width="${4 * s8 * (1 - ph)}" opacity="${(1 - ph) * .6}"/>`; }
  const tz = P8(0, .85, 3.0)[1], fist = (x) => `<circle cx="${x}" cy="${tz + 4 * s8}" r="${(8 + beat * .8) * s8}" fill="${INK}"/><path d="M${x - 4 * s8},${tz + 2 * s8} h${8 * s8} M${x - 4 * s8},${tz + 6 * s8} h${8 * s8}" stroke="#3a3550" stroke-width="${1.4 * s8}" stroke-linecap="round"/>`;
  const fg = backHead8(fgX(80), 640, 230, { hairC: '#3b2a20', shirt: '#ffb3c7' });
  return { world: depthLayers({ bg, mid: M.mid + rings + fist(o.x - 22 * s8) + fist(o.x + 22 * s8), fg }, DOF.midFocus) + pillOn(t, M.o) };
}
function sh_raise(t, lt, sh) {                        // n: your hand goes up, every head turns to you
  cam8(sh, t, .04, 0, 860, 960, SEATY);
  const bg = roomDoorEnd(t, { board: 1, id: 'r' });
  const up = ioc(seg(t, AT8('n', .05), AT8('n', .7))), turn = ioc(seg(t, AT8('n', .5), AT8('n', 1.2)));
  const red = blushK(t) > .3;
  const M = meetSeat(t, sh, { turn, me: { mood: red ? 'happy' : 'worried', mouth: talking('hero', t) ? undefined : (red ? 'wavy' : undefined), look: -.1, lookY: lerp(.2, -.2, up), hands: [[-19, -35], [lerp(19, 12, up), lerp(-35, -118, up)]] } });
  const fg = backHead8(fgX(120), 600, 175, { hairC: '#3b2a20', shirt: '#ffb3c7' }) + backHead8(fgX(1180), 620, 160, { hairC: '#1d1a24', shirt: '#4ecdc4', collar: '#36b0a7' });
  const sl = sightLines(t, AT8('n', .7), [[300, 330], [980, 320]], [M.o.x, M.o.top + M.o.h * .35]);
  return { world: depthLayers({ bg, mid: M.mid, fg }, DOF.midFocus) + (t < END8('o', -.5) ? sl : '') + pillOn(t, M.o) + kcOn(t, M.o) };
}
function sh_youGlow(t, lt, sh) {                      // after the boss's praise: you, red and beaming — push in close
  cam8(sh, t, 0, 0, 1000, 1250, faceY(HEADSIT, 3.45));
  const bg = roomDoorEnd(t, { board: 1, id: 'g' });
  const M = meetSeat(t, sh, { turn: 1, me: { mood: 'happy', mouth: 'grin', look: -.1, lookY: -.1 } });
  return { world: depthLayers({ bg, mid: M.mid, fg: backHead8(fgX(1150), 640, 220, { hairC: '#1d1a24', shirt: '#4ecdc4', collar: '#36b0a7' }) }, DOF.midFocus) + pillOn(t, M.o) + kcOn(t, M.o) };
}
function sh_board(t, lt, sh) {                        // q: the whiteboard, FRIDAY crossed out, TUESDAY written. Pan right with the marker.
  const k = ioc(seg(t, sh.a, sh.b));
  DPC.x = lerp(-.9, -.3, k); DPC.f = 1500; DPC.y = -.45; DPC.cy = 300;
  const cross = ioc(seg(t, sh.a + .1, sh.a + .55)), back = ioc(seg(t, sh.a + .55, sh.a + .75)), write = ioc(seg(t, sh.a + .75, sh.a + 1.4));
  const bg = roomScreenEnd(t, { wb: { cross, write }, id: 'w' });
  const mx = write > 0 ? lerp(-1.25, .25, write) : back > 0 ? lerp(.35, -1.25, back) : lerp(-1.35, .35, cross), my = back > 0 || write > 0 ? lerp(-.38, .1, back) : -.38;
  const z = MR.ZB - .05, mp = P8(mx, my, z), s8 = sc8(z) / 260;
  const mid = `<g transform="translate(${mp[0]},${mp[1]}) rotate(30) scale(${s8 * 3})"><rect x="-8" y="0" width="16" height="70" rx="6" fill="#2ecc71"/><rect x="-8" y="50" width="16" height="20" rx="4" fill="#1b1a2a"/></g><circle cx="${mp[0] + 30 * s8 * 3}" cy="${mp[1] + 90 * s8 * 3}" r="${30 * s8 * 3}" fill="${INK}"/>`;
  return { world: depthLayers({ bg, mid, fg: backHead8(fgX(1180, .6), 700, 260, { hairC: '#9aa0ad', shirt: '#2f3e66', collar: '#fff' }) }, { bF: 9, bM: 0, bB: 0 }, { haze: 0 }) };
}
// FACT 1: the projector screen (singer on stage, a row of eyes; then kids + adults blushing)
function projShow(t, phase) {
  const z = MR.ZB - .02, a = P8(-1.9, -1.25, z), b = P8(1.1, .45, z), w = b[0] - a[0], h = b[1] - a[1];
  let s = `<rect x="${a[0]}" y="${a[1]}" width="${w}" height="${h}" fill="#1b1a2a"/>`;
  const cx = a[0] + w / 2, cy = a[1] + h / 2, u = w / 300;
  if (phase === 0) {
    s += `<path d="M${cx - 30 * u},${a[1]} L${cx + 30 * u},${a[1]} L${cx + 70 * u},${cy + 40 * u} L${cx - 70 * u},${cy + 40 * u}Z" fill="#fff3b0" opacity=".2"/>`;
    s += person(Object.assign({}, STYLE8.lou, { x: cx, y: cy + 40 * u, h: 70 * u, mood: 'closed', mouth: 'bigO', hands: MICH, blushK: ioc(seg(t, at('r') + 3.5, at('r') + 4.2)) }), t);
    for (let i = 0; i < 7; i++) { const k = pop(t, at('r') + 1 + i * .18, .25), ex = a[0] + w * (.1 + i * .13), ey = b[1] - 22 * u; s += `<g transform="translate(${ex},${ey}) scale(${k * u})"><ellipse rx="14" ry="10" fill="#fff"/><circle cx="${Math.sin(t * 2 + i) * 2}" r="5" fill="#1b1a2a"/></g>`; }
  } else {
    [[.2, 'KIDS', 55], [.5, 'KIDS', 70], [.8, 'ADULTS', 85]].forEach(([fx, lab, hh], i) => { const x = a[0] + w * fx, y = cy + 35 * u;
      s += person(Object.assign({}, [FRIEND, STYLE8.raj, STYLE8.dana][i], { x, y, h: hh * u * .9, mood: 'happy', mouth: 'grin', dy: -Math.abs(Math.sin(t * 5 + i * 1.3)) * 6 * u, arms: Math.floor(t * 2 + i) % 2 ? 'up' : undefined, blushK: ioc(seg(t, at('r') + 6.2 + i * .3, at('r') + 6.8 + i * .3)) }), t) + `<text x="${x}" y="${y + 18 * u}" ${F} font-weight="700" font-size="${11 * u}" text-anchor="middle" fill="#fff">${lab}</text>`;
      s += `<g transform="translate(${x + 18 * u},${y - hh * u * 1.2})"><ellipse rx="${9 * u}" ry="${6 * u}" fill="#fff"/><circle r="${3.5 * u}" fill="#1b1a2a"/></g>`; });
  }
  return s;
}
function sh_proj(t, lt, sh) {
  const ph = sh.v || 0;
  if (!ph) cam8(sh, t, -.2, -.35, 660, 820, SEATY); else cam8(sh, t, -1.0, .2, 1150, 1250, -.1);
  let bg = roomScreenEnd(t, { proj: '', id: 'p' + ph });
  const mid = projShow(t, ph) + (ph ? '' : box8(-1.0, 1.0, .85, .95, 2.4, 5.6, TBL));
  const fg = ph ? backHead8(fgX(1120), 650, 220, { hairC: '#1d1a24', shirt: '#4ecdc4', collar: '#36b0a7' }) : backHead(fgX(240), 600, 160, 'you') + backHead8(fgX(1100), 620, 150, { hairC: '#2b2030', bun: true, shirt: '#b9a3e3' });
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + fact8(t, AT8('r', 2.4), AT8('r', 7.2), '215', 'people blushed more when others were watching', 'Riddell & Nikolić, Developmental Science (2025)') };
}
function sh_looked(t, lt, sh) {                       // s: it's about who's looking — eyes on you
  cam8(sh, t, -.05, .05, 880, 1000, SEATY);
  const bg = roomDoorEnd(t, { board: 1, id: 'l' });
  const M = meetSeat(t, sh, { turn: 1, me: { mood: 'happy', mouth: 'smile', look: 0, lookY: -.1, blushK: .45 } });
  const fg = backHead8(fgX(120), 600, 175, { hairC: '#3b2a20', shirt: '#ffb3c7' }) + backHead8(fgX(1180), 620, 160, { hairC: '#1d1a24', shirt: '#4ecdc4', collar: '#36b0a7' });
  return { world: depthLayers({ bg, mid: M.mid, fg }, DOF.midFocus) + sightLines(t, AT8('s', 1.6), [[130, 420], [300, 330], [980, 320], [1160, 430]], [M.o.x, M.o.top + M.o.h * .35]) + pillOn(t, M.o) };
}
// ---------- Raj's birthday ----------
const PARTY = [[-1.2, 3.3, STYLE8.lou], [-.3, 3.6, STYLE8.dana], [.55, 3.5, STYLE8.ben], [1.3, 3.2, KYLE]];
function partyCrowd(t, turn, sing) {
  let s = '';
  PARTY.forEach(([X, Z, st], i) => { const ph = i * 1.3;
    s += stand8(t, X, Z, HM, Object.assign({}, st, { mood: 'happy', mouth: sing ? ['laugh', 'vA', 'bigO', 'grin'][Math.floor(t * 4 + ph) % 4] : 'smileW', look: lerp(-X * .4, i < 2 ? .9 : -.9, turn), lookY: lerp(.3, 0, turn) }), BR.FL).svg; });
  return s;
}
const rajHat = (o) => { const s = o.h / 100; return `<path d="M${o.x - 9 * s},${o.top + 10 * s} L${o.x},${o.top - 22 * s} L${o.x + 9 * s},${o.top + 10 * s}Z" fill="#ffd23f" stroke="#ff4f8b" stroke-width="${2 * s}"/><circle cx="${o.x}" cy="${o.top - 23 * s}" r="${4 * s}" fill="#ff4f8b"/>`; };
function sh_party(t, lt, sh) {                        // t: everyone gathers around the cake — pull out to reveal
  cam8(sh, t, .1, -.05, 980, 760, 0);
  const bg = breakRoom(t, { party: 1 }) + partyCrowd(t, 0, t > AT8('t', 3.2));
  const rj = stand8(t, .2, 2.6, HM, WHO8('raj', RAJ, t, { mood: 'happy', mouth: 'grin', look: 0 }));
  const yo = stand8(t, 1.35, 2.9, HM, ME(t, { mood: 'normal', look: -.6, lookY: .2 }));
  const mid = rj.svg + rajHat(rj.o) + yo.svg;
  const fg = cake8(fgX(560), 690, 2.2, t);
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + pillOn(t, yo.o) };
}
function sh_mime(t, lt, sh) {                         // u: close on you mouthing silently
  cam8(sh, t, .95, 1.0, 1150, 1280, faceY(HEADS, 2.6));
  const bg = breakRoom(t, { party: 1 }) + partyCrowd(t, 0, 1);
  const yo = stand8(t, .95, 2.6, HM, ME(t, { mood: 'worried', look: -.5, mouth: ['smile', 'flat', 'O', 'smile'][Math.floor(t * 3) % 4] }));
  const fg = backHead8(fgX(200), 650, 230, { hairC: '#1d1a24', shirt: '#4ecdc4', collar: '#36b0a7' });
  const dots = `<text x="${yo.o.x + 110}" y="${yo.o.top + 90}" ${F} font-weight="700" font-size="34" fill="#8b86a3" opacity="${.5 + .3 * Math.sin(t * 6)}">. . .</text>`;
  return { world: depthLayers({ bg, mid: yo.svg, fg }, DOF.midFocus) + dots + pillOn(t, yo.o) };
}
function sh_belt(t, lt, sh) {                         // v: you sing — loudly, badly. Camera rises a little as you open up.
  const k = ioc(seg(t, sh.a, sh.b));
  DPC.x = .9; DPC.f = lerp(1000, 1100, k); DPC.cy = 300; DPC.y = faceY(HEADS, 2.6) + lerp(.06, -.02, k);
  const bg = breakRoom(t, { party: 1 }) + partyCrowd(t, 0, 1);
  const yo = stand8(t, .95, 2.6, HM, ME(t, { mood: 'closed', mouth: ['bigO', 'laugh', 'vA'][Math.floor(t * 5) % 3], look: -.2, lookY: -.4, arms: 'up', dy: -Math.abs(Math.sin(t * 6)) * 4 }));
  const fg = backHead8(fgX(200), 650, 230, { hairC: '#1d1a24', shirt: '#4ecdc4', collar: '#36b0a7' });
  return { world: depthLayers({ bg, mid: yo.svg, fg }, DOF.midFocus) + sourNotes(t, yo.o.x + 80, yo.o.top + 60, 1.2, 6) + pillOn(t, yo.o) };
}
function sh_turnAround(t, lt, sh) {                   // reverse over your shoulder: everyone turns to look at you
  cam8(sh, t, -.05, .08, 860, 940, faceY(HEADS, 3.4) + .1);
  const turn = ioc(seg(t, sh.a + .1, sh.a + .8));
  const bg = breakRoom(t, { party: 1 });
  const mid = partyCrowd(t, turn, turn < .5) + (() => { const rj = stand8(t, .2, 2.9, HM, WHO8('raj', RAJ, t, { mood: 'happy', mouth: turn > .5 ? 'laugh' : 'grin', look: lerp(0, .7, turn) })); return rj.svg + rajHat(rj.o); })();
  const fg = backHead(fgX(1050), 580, 190, 'you') + sourNotes(t, fgX(1000), 420, 1, 4);
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + sightLines(t, sh.a + .8, [[420, 330], [560, 300], [760, 320], [900, 300]], [fgX(1050), 520]) };
}
function sh_raj(t, lt, sh) {                          // w: Raj, laughing, pats your shoulder
  cam8(sh, t, .3, .2, 980, 1060, faceY(HEADS, 2.5));
  const bg = breakRoom(t, { party: 1 }) + partyCrowd(t, 1, 0);
  const pat = Math.sin((t - sh.a) * 10) * 4;
  const rj = stand8(t, -.05, 2.5, HM, WHO8('raj', RAJ, t, { mood: 'happy', look: .7, hands: [[-19, -35], [40, -64 + pat]] }));
  const yo = stand8(t, .85, 2.7, HM, ME(t, { mood: 'happy', mouth: 'grin', look: -.7 }));
  const mid = yo.svg + rj.svg + rajHat(rj.o);
  const fg = cake8(fgX(160), 720, 2.4, t);
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}
// ---------- 6 PM ----------
function sh_exit(t, lt, sh) {                         // you walk out into the sunset; the camera tracks with you
  const k = ioc(seg(t, sh.a, sh.b)), Z = lerp(3.4, 2.6, k);
  DPC.x = .3; DPC.f = 760; DPC.y = faceY(HEADS, Z) + .25; DPC.cy = 300;
  const bg = streetSunset(t);
  const yo = stand8(t, .3, Z, HM, ME(t, { mood: 'happy', mouth: 'smileW', walk: t * 9, look: .1, blushK: Math.max(blushK(t), .35) }));
  const fg = `<rect x="${fgX(1120)}" y="-40" width="120" height="800" fill="#4a3a4a"/><rect x="${fgX(1100)}" y="-40" width="30" height="800" fill="#6b5a6b"/>`;
  return { world: depthLayers({ bg, mid: yo.svg, fg }, DOF.midFocus, { hazeC: '#ffd9b0' }) + pillOn(t, yo.o) };
}
function sh_walkPhone(t, lt, sh) {                    // closer: you look at the $80, the street slides behind
  cam8(sh, t, .3, .3, 1100, 1180, faceY(HEADS, 2.4));
  const bg = `<g transform="translate(${-(t - sh.a) * 60},0)">${streetSunset(t)}</g>`;
  const yo = stand8(t, .3, 2.4, HM, ME(t, { mood: 'happy', mouth: 'grin', arms: 'phone', lookY: .5, look: .2, walk: t * 7, blushK: Math.max(blushK(t), .35) }));
  const fg = `<g transform="translate(${-(t - sh.a) * 260},0)">${[0, 1, 2].map(i => `<rect x="${200 + i * 700}" y="-40" width="90" height="800" fill="#4a3a4a"/>`).join('')}</g>`;
  return { world: depthLayers({ bg, mid: yo.svg, fg }, DOF.midFocus, { hazeC: '#ffd9b0' }) + pillOn(t, yo.o) };
}
function sh_note2(t, lt, sh) {                        // y: a new note — TOMORROW: BIGGER — the pen writes it
  const k = cam8(sh, t, 0, 0, 700, 700, 0);
  const bg = streetSunset(t);
  const w1 = ioc(seg(t, AT8('y', .2), AT8('y', .9))), w2 = ioc(seg(t, AT8('y', 1.0), AT8('y', 2.0)));
  const s = lerp(1.5, 2.05, k);
  const l2 = 'BIGGER'.slice(0, Math.round(w2 * 6));
  let mid = sticky8(640, 330, s, ['TOMORROW:'.slice(0, Math.round(w1 * 9)) || ' ', l2 || ' '], 3) + `<circle cx="${640 - 100 * s}" cy="${330 + 60 * s}" r="${34 * s}" fill="${INK}"/>`;
  const px = 640 + (w2 > 0 ? lerp(-60, 70, w2) : lerp(-90, 80, w1)) * s, py = 330 + (w2 > 0 ? 20 : -14) * s;
  mid += `<g transform="translate(${px},${py}) rotate(35) scale(${s})"><rect x="-6" y="0" width="12" height="90" rx="4" fill="#4a6fa5"/><path d="M-6,0 L0,-14 L6,0Z" fill="#1b1a2a"/></g><circle cx="${px + 60 * s}" cy="${py + 90 * s}" r="${38 * s}" fill="${INK}"/>`;
  return { world: depthLayers({ bg, mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }, { hazeC: '#ffd9b0' }) };
}

// ================= timeline =================
MUS('intro', 'track:beach~');
S(sh_hall, { name: 'hall' }); Wt(.4); L('a', .3);
TL.shots.push({ a: AT8('a', 3.0), f: sh_note, name: 'note' });
S(sh_sneak, { name: 'sneak' }); L('b', .35);
MUS('groove', 'track:beach~');
S(sh_overKyle, { name: 'ask kyle' }); L('c', .25);
S(sh_overYou, { name: 'kyle 1', lk: t => ({ look: -.7, mood: 'happy', mouth: talking('kyle', t) ? undefined : 'grin' }) }); L('d', .25);
S(sh_overKyle, { name: 'ask kyle 2', me: { mood: 'squint', rot: 3 } }); L('e', .25);
S(sh_overYou, { name: 'kyle squint', v: 1, lk: t => ({ look: -.8, mood: 'squint', mouth: talking('kyle', t) ? undefined : 'smirk' }) }); L('f', .2);
S(sh_youClose, { name: 'blush 1' }); Wt(.9); L('g', .3);
TL.shots.push({ a: AT8('g', 3.2), f: sh_twoShot, name: 'two shot' });
L('h', .5);
S(sh_overYou, { name: 'game', lk: t => ({ look: -.7, mood: 'happy', mouth: Math.floor(t * 6) % 2 ? 'laugh' : 'grin', arms: 'point' }) }); L('i', .3);
TL.shots.push({ a: AT8('i', 3.5), f: sh_kylePhone, name: 'kyle phone' });
S(sh_nothing, { name: 'nothing' }); L('j', .5);
MUS('soft', 'track:beach~');
S(sh_bossQ, { name: 'boss q' }); Wt(.3); L('k', .3);
S(sh_youSeat, { name: 'you seat' }); L('l', .2);
S(sh_fists, { name: 'fists' }); X('ef8', .1, { name: 'heartbeat', amp: .9, dur: 4.4 }); L('m', .3);
S(sh_raise, { name: 'raise' }); L('n', 1.0); X('ef8', -.8, { name: 'paper', amp: .3, dur: .8 }); L('o', .2);
TL.shots.push({ a: AT8('o', 2.0), f: sh_bossQ, v: 1, name: 'boss listens' });
L('p', .55);
S(sh_youGlow, { name: 'glow' }); L('q', .2);
TL.shots.push({ a: AT8('q', .95), f: sh_board, name: 'board' });
MUS('groove', 'track:beach~');
S(sh_proj, { name: 'proj' }); Wt(.2); L('r', .3);
TL.shots.push({ a: AT8('r', 5.4), f: sh_proj, v: 1, name: 'proj 2' });
S(sh_looked, { name: 'looked' }); L('s', .5);
S(sh_party, { name: 'party' }); X('cheer', .2, { gain: .4 }); L('t', .2);
S(sh_mime, { name: 'mime' }); X('ef8', 0, { name: 'bdaysong', amp: .5, dur: 3.2 }); L('u', .2);
S(sh_belt, { name: 'belt' }); X('ef8', .1, { name: 'hum2', amp: .7, dur: 5.2 }); L('v', .35);
TL.shots.push({ a: AT8('v', 2.75), f: sh_turnAround, name: 'turn around' });
S(sh_raj, { name: 'raj' }); L('w', .5);
MUS('intro', 'track:beach~');
S(sh_exit, { name: 'exit' }); L('x', .25);
TL.shots.push({ a: AT8('x', 3.6), f: sh_walkPhone, name: 'walk phone' });
S(sh_note2, { name: 'note 2' }); L('y', .9);
MUS('stop', 'track:beach~');
TL.shots.sort((p, q) => p.a - q.a);
KC8 = [END8('f', .45), AT8('h', 1.0), END8('h', .25), END8('n', .55), END8('p', .35), END8('v', .15)];
BLUSH8 = [[END8('f', .05), AT8('i', 1.6)], [END8('n', .1), AT8('r', .3)], [END8('v', -.25), END8('w', 1.2)]];
END(.3);
for (const k of KC8) { TL.sfx.push(['kaching', k, {}]); TL.sfx.push(['blushwarm', k - .4, {}]); }
window.CUES.sfx = TL.sfx;
