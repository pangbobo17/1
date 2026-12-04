// ===== ep8s.js: EP8 chapters 2-6 — shared scenes, people, phone screens (load after ep8.js; ch01 keeps its own copies) =====
// Every shot: three depth layers (blurred FG, sharp MID, soft one-point BG). One purposeful camera move per shot, no idle drift.
// RULE: anything spanning several shots is timed off a line (at(k) / DUR) — never the shot-local `lt`.
CH.drift = 0;
WMAP.RAJ = 'raj'; WMAP.REYES = 'reyes';
const AT8 = (k, d = 0) => at(k) + d;
const END8 = (k, d = 0) => at(k) + DUR[k] + d;
const HM = 1.5, SEATY = .45;
// cam8: half-linear easing, so no shot starts or ends dead-slow at 1 fps
const cam8 = (sh, t, x0, x1, f0, f1, y = 0, cy = 300) => { const u = seg(t, sh.a, sh.b), k = .55 * u + .45 * ioc(u); DPC.x = lerp(x0, x1, k); DPC.f = lerp(f0, f1, k); DPC.y = y; DPC.cy = cy; return k; };
const pillOn = (t, o, dy = 0) => { const sc = clamp(o.h / 300, .55, 1.4); return bankPill(t, o.x, o.top - 30 * sc + dy, sc); };
const kcOn = (t, o) => { const sc = clamp(o.h / 300, .55, 1.3); return kaching8(t, o.x + 150 * sc, o.top - 70 * sc, sc * .9); };
const ME = (t, extra = {}) => Object.assign({}, HERO, { talk: talking('hero', t), _who: 'hero', blushK: blushK(t) }, extra);
const WHO8 = (who, st, t, extra = {}) => Object.assign({}, st, { talk: talking(who, t), _who: who }, extra);
const TBL = { top: '#c99d6b', front: '#a97f52', side: '#b88b5c' };
const WHT = { top: '#f4f1ea', front: '#d9d3c6', side: '#e6e1d6' };
const money8 = n => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const REYES = STYLE8.client, RAJ = STYLE8.raj;
const STY_ASSIST = { shirt: '#e9edf5', shirt2: '#cfd6e2', hair: 'bun', hairC: '#3b2a20', shoe: '#2b2b2b', glasses: true };
STY.raj = RAJ; STY.reyes = REYES;
// the balance pill shows thousands with a comma
bankPill = (function (orig) { return function (t, x, y, sc = 1) { return orig(t, x, y, sc).replace(/>\$(\d{4,})</, (m, n) => '>' + money8(+n) + '<'); }; })(bankPill);
// a person drawn with "someone else is talking" mouth (crowd extras): mood only
const EXTRA8 = (st, o = {}) => Object.assign({}, st, { mood: 'normal' }, o);

// ---------- meeting room (from ch01) ----------
const MR = { HW: 3.2, CL: -1.5, ZB: 7.4, wall: '#e8e3f1', sideL: '#ddd7ea', sideR: '#d5cfe4', floor: '#8e99b2', ceil: '#f4f1f8', lights: true, base: '#c4bdd6', floorLines: '#7f8aa3' };
function wb8(t, o = {}) {                         // whiteboard on the back wall: LAUNCH: FRIDAY (crossed) -> TUESDAY
  const z = MR.ZB - .01; let s = back8(-1.9, .9, -1.2, .4, z, '#fff') + back8(-1.92, .92, .4, .47, z - .001, '#9aa3b5');
  const c = P8(-.5, -.75, z), fs = sc8(MR.ZB) * .26;
  s += `<text x="${c[0]}" y="${c[1]}" ${F} font-weight="700" font-size="${fs * .7}" text-anchor="middle" fill="#4a6fa5">LAUNCH DAY</text>`;
  const p = P8(-.5, -.25, z);
  s += `<text x="${p[0]}" y="${p[1]}" ${F} font-weight="700" font-size="${fs}" text-anchor="middle" fill="#1b1a2a">FRIDAY</text>`;
  if (o.cross != null && o.cross > 0) { const a = P8(-1.35, -.38, z), b = P8(.35, -.38, z); s += `<path d="M${a[0]},${a[1]} L${lerp(a[0], b[0], o.cross)},${a[1]}" stroke="#ff3b5c" stroke-width="${fs * .14}" stroke-linecap="round"/>`; }
  if (o.write != null && o.write > 0) { const q = P8(-.5, .22, z); s += `<g opacity="${o.write}"><text x="${q[0]}" y="${q[1]}" ${F} font-weight="700" font-size="${fs}" text-anchor="middle" fill="#2ecc71">TUESDAY</text></g>`; }
  return s;
}
function roomScreenEnd(t, o = {}) {
  let s = room8(MR);
  s += sideWin8(t, 1, MR.HW, 1.4, 6.6, -1.0, .7, 'mrw1' + (o.id || ''));
  if (o.proj) s += o.proj; else s += wb8(t, o.wb || {});
  s += side8(-MR.HW + .001, 2.2, 3.6, -.7, .3, '#cfe7d6') + side8(-MR.HW + .002, 2.3, 3.5, -.6, .2, '#9fd8b2');
  s += sweep8(t, 0, 1280, 0, 620, 300, '#ffffff', .22);
  return s;
}
function roomDoorEnd(t, o = {}) {
  let s = room8(Object.assign({}, MR, { sideL: '#d5cfe4', sideR: '#ddd7ea' }));
  s += sideWin8(t, -1, MR.HW, 1.4, 6.6, -1.0, .7, 'mrw2' + (o.id || ''));
  s += back8(1.2, 2.2, -.55, 1.6, MR.ZB - .01, '#a7b3cc') + back8(1.3, 2.1, -.45, 1.6, MR.ZB - .012, '#b9c4da');
  const ck = P8(-.3, -.85, MR.ZB - .01), r = sc8(MR.ZB) * .22;
  s += `<circle cx="${ck[0]}" cy="${ck[1]}" r="${r}" fill="#fff" stroke="#4a4560" stroke-width="${r * .12}"/><path d="M${ck[0]},${ck[1]} l0,${-r * .6} M${ck[0]},${ck[1]} l${r * .45},${r * .1}" stroke="#1b1a2a" stroke-width="${r * .1}" stroke-linecap="round"/>`;
  const pl = P8(2.6, 1.6, MR.ZB - .6), ph = sc8(MR.ZB - .6);
  s += `<rect x="${pl[0] - ph * .18}" y="${pl[1] - ph * .38}" width="${ph * .36}" height="${ph * .38}" rx="${ph * .05}" fill="#e07a5f"/>`;
  for (let i = 0; i < 6; i++) s += `<ellipse cx="${pl[0] + (i - 2.5) * ph * .09}" cy="${pl[1] - ph * (.5 + rnd(i + 5) * .35)}" rx="${ph * .07}" ry="${ph * .22}" fill="${i % 2 ? '#2f9572' : '#3fb68b'}" transform="rotate(${(i - 2.5) * 12} ${pl[0]} ${pl[1] - ph * .38})"/>`;
  s += sweep8(t, 0, 1280, 0, 620, 300, '#ffffff', .22);
  return s;
}
// ---------- office floor (from ch01) ----------
const OF = { HW: 4, CL: -1.6, ZB: 10, wall: '#eef0f6', sideL: '#e2e6f0', sideR: '#dce1ec', floor: '#9aa5bd', ceil: '#f6f7fb', lights: true, base: '#cdd3e2', floorLines: '#8b96ae' };
function office8(t, o = {}) {
  let s = room8(OF);
  s += sideWin8(t, 1, OF.HW, 2, 9.5, -1.1, .6, 'ofw' + (o.id || ''), o.sunset ? { sky: '#ffb88a' } : {});
  for (const z of [4.6, 6.6, 8.4]) for (const x of [-2.6, -.8, 1.0]) {
    s += box8(x, x + 1.3, .85, .92, z, z + .7, WHT);
    s += box8(x + .4, x + .9, .4, .85, z + .45, z + .5, { top: '#2b2b38', front: '#3a3a4a', side: '#2b2b38' });
  }
  if (o.workers) for (const [x, z, st] of [[-2.0, 5.0, STYLE8.ben], [1.6, 7.0, STYLE8.lou], [-.2, 8.8, STYLE8.dana]]) s += seat8(t, x, z, HM, Object.assign({}, st, { mood: 'normal', look: .3, arms: 'phone' }), {}, { chair: '#3a4366', id: 'w' + x + (o.id || '') }).svg;
  s += sweep8(t, 0, 1280, 0, 620, 260, '#ffffff', .2);
  return s;
}
// ---------- break room (from ch01) + party ----------
const BR = { HW: 2.6, CL: -1.4, ZB: 5.6, wall: '#f1e6d3', sideL: '#e8dcc6', sideR: '#e2d5bd', floor: '#c7b08f', ceil: '#f6f0e4', lights: true, base: '#d8c6a6', boards: '#a88f6d' };
function breakRoom(t, o = {}) {
  let s = room8(BR);
  s += back8(-1.6, .2, -.9, .2, BR.ZB - .01, '#bfe6ff') + back8(-1.6, .2, -.35, -.3, BR.ZB - .011, '#f4f1ea') + back8(-.72, -.68, -.9, .2, BR.ZB - .011, '#f4f1ea');
  for (let i = 0; i < 4; i++) { const bx = -1.5 + i * .4, hg = .3 + rnd(i + 11) * .45; s += back8(bx, bx + .3, .2 - hg, .2, BR.ZB - .0105, ['#9fb7d6', '#b8c6e0', '#8ea7c9', '#c9d3e6'][i]); }
  s += box8(.5, 1.3, -.6, 1.6, BR.ZB - .7, BR.ZB - .05, { top: '#dfe4ec', front: '#cfd6e2', side: '#bcc5d4' });
  s += box8(-2.6, -1.4, .7, 1.6, 2.2, BR.ZB, { top: '#9a7b5a', front: '#e8dcc6', side: '#ccb894' });
  s += box8(-2.55, -1.95, .1, .7, 3.6, 4.2, { top: '#3a3a4a', front: '#2b2b38', side: '#4a4a5c' });
  if (o.party) {
    const bp = P8(-.7, -1.15, BR.ZB - .02), fs = sc8(BR.ZB) * .2;
    s += back8(-1.9, .5, -1.35, -.95, BR.ZB - .015, '#ff4f8b') + `<text x="${bp[0]}" y="${bp[1] + fs * .35}" ${F} font-weight="700" font-size="${fs}" text-anchor="middle" fill="#fff">HAPPY BIRTHDAY RAJ!</text>`;
    for (let i = 0; i < 7; i++) { const a = P8(-2.3 + i * .75, -1.3, BR.ZB - .3); s += balloon8(a[0], a[1] + 30 + Math.sin(i) * 14, sc8(BR.ZB) * .17, ['#ff6fa3', '#7d9bff', '#ffd23f', '#4ecdc4', '#ff7a3d'][i % 5], t, i); }
  }
  s += sweep8(t, 0, 1280, 120, 520, 200, '#fff3cf', .16);
  return s;
}
// ---------- home: front hall (Tue morning) ----------
const HALL8 = { HW: 1.6, CL: -1.3, ZB: 4.2, wall: '#f3e3cf', sideL: '#ead6be', sideR: '#e4cfb4', floor: '#a9805a', ceil: '#f8efe2', boards: '#8a6544', base: '#d9c1a2' };
function homeHall(t) {
  let s = room8(HALL8);
  s += back8(-.55, .55, -.75, 1.6, HALL8.ZB - .01, '#5b7bb5') + back8(-.45, .45, -.65, 1.6, HALL8.ZB - .012, '#6f8fca');
  const kn = P8(.32, .45, HALL8.ZB - .013); s += `<circle cx="${kn[0]}" cy="${kn[1]}" r="${sc8(HALL8.ZB) * .04}" fill="#ffd23f"/>`;
  s += back8(-.3, .3, -.6, -.3, HALL8.ZB - .014, '#bfe6ff');
  for (let i = 0; i < 3; i++) { const h = P8(-1.4 + i * .3, -.4, HALL8.ZB - .01 - i * .7 - .3); }
  s += side8(-HALL8.HW + .002, 1.2, 2.6, -.5, -.42, '#8a6544');                 // coat hooks rail
  for (let i = 0; i < 3; i++) { const z = 1.4 + i * .5; s += side8(-HALL8.HW + .004, z - .16, z + .16, -.42, .5, ['#e63946', '#4a6fa5', '#3fb68b'][i]); }
  s += box8(.9, 1.6, .9, 1.6, 2.2, 3.4, { top: '#8a6544', front: '#a9805a', side: '#9a7350' });   // shoe bench
  s += side8(HALL8.HW - .002, 1.0, 2.0, -.8, .2, '#cfe7f7') + side8(HALL8.HW - .003, 1.06, 1.94, -.74, .14, '#e8f5ff');  // mirror on right wall
  s += sweep8(t, 0, 1280, 0, 720, 240, '#fff6dc', .25);
  return s;
}
// sticky note held at screen (x, y): lines of text, slight paper wobble
function sticky8(x, y, s, lines, rot = -4, k = 1) {
  const w = 210, h = 54 + lines.length * 34;
  let g = `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s * k})" filter="url(#ds)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#ffe66d"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="16" fill="#f7d54a"/>`;
  lines.forEach((l, i) => { g += `<text x="0" y="${-h / 2 + 52 + i * 34}" ${F} font-weight="700" font-size="26" text-anchor="middle" fill="#2b2b38">${l}</text>`; });
  return g + '</g>';
}
// ---------- sunset street outside the office ----------
function streetSunset(t, o = {}) {
  let s = `<defs><linearGradient id="sunsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a76"/><stop offset=".6" stop-color="#ffc98a"/><stop offset="1" stop-color="#ffe2b0"/></linearGradient></defs><rect x="-200" y="-200" width="1700" height="1200" fill="url(#sunsk)"/>`;
  const sp = P8(.5, -1.2, 60); s += `<circle cx="${sp[0]}" cy="${sp[1]}" r="70" fill="#fff1c1" opacity=".9"/>`;
  const HW = 2.4, FL = 1.6;
  s += Q8([P8(-HW, FL, .3), P8(9, FL, .3), P8(9, FL, 50), P8(-HW, FL, 50)], '#d8c3a8');
  s += Q8([P8(1.8, FL + .15, .3), P8(9, FL + .15, .3), P8(9, FL + .15, 50), P8(1.8, FL + .15, 50)], '#7a7186');
  for (let z = 1; z < 50; z += 3) s += Q8([P8(3.6, FL + .15, z), P8(3.8, FL + .15, z), P8(3.8, FL + .15, z + 1.4), P8(3.6, FL + .15, z + 1.4)], '#f4e6d0');
  s += side8(-HW, .3, 50, -6, FL, '#c98f7a');
  for (let z = 2; z < 46; z += 3.2) for (let y = -5; y < .5; y += 1.4) s += side8(-HW + .002, z, z + 1.8, y, y + .9, (rnd(z * 3 + y) > .4 ? '#ffd9a0' : '#8f6a7c'));
  for (let i = 0; i < 6; i++) { const z = 6 + i * 7 - ((t * 1.2) % 7), a = P8(2.6 + (i % 2) * 3, FL + .15, z), hh = sc8(z) * 1.1; if (z < 1) continue; s += `<rect x="${a[0] - hh * .9}" y="${a[1] - hh * .7}" width="${hh * 1.8}" height="${hh * .6}" rx="${hh * .2}" fill="${['#4a6fa5', '#e63946', '#3fb68b'][i % 3]}"/><circle cx="${a[0] - hh * .5}" cy="${a[1] - hh * .1}" r="${hh * .16}" fill="#2b2b38"/><circle cx="${a[0] + hh * .5}" cy="${a[1] - hh * .1}" r="${hh * .16}" fill="#2b2b38"/>`; }
  for (let z = 3; z < 46; z += 5) { const a = P8(1.7, FL, z), hh = sc8(z) * 3.2; s += `<rect x="${a[0] - hh * .015}" y="${a[1] - hh}" width="${hh * .03}" height="${hh}" fill="#4a3a4a"/><circle cx="${a[0] + hh * .1}" cy="${a[1] - hh}" r="${hh * .05}" fill="#fff1a8"/>`; }
  return s;
}
// ---------- karaoke bar: stage end + room end ----------
const KB = { HW: 3.6, CL: -1.8, ZB: 8, wall: '#2a1e44', sideL: '#241a3b', sideR: '#211736', floor: '#1b142c', ceil: '#1d1530' };
function barStageEnd(t, o = {}) {
  let s = room8(KB) + back8(-2.8, 2.8, -1.6, -.5, KB.ZB - .01, '#3a2a5c');
  for (let i = 0; i < 7; i++) s += back8(-2.6 + i * .78, -2.25 + i * .78, -1.5, -.6, KB.ZB - .012, ['#ff6fa3', '#7d9bff', '#ffd23f', '#4ecdc4'][i % 4], `opacity="${.45 + .5 * Math.abs(Math.sin(t * (o.fast ? 6 : 2.5) + i))}"`);
  const sg = P8(0, -1.05, KB.ZB - .02), fs = sc8(KB.ZB) * .34;
  s += `<text x="${sg[0]}" y="${sg[1] + fs * .35}" ${F} font-weight="700" font-size="${fs}" text-anchor="middle" fill="#fff" stroke="#ff4f8b" stroke-width="${fs * .06}" style="paint-order:stroke" opacity="${.85 + .15 * Math.sin(t * 9)}">OPEN MIC</text>`;
  s += box8(-3.6, 3.6, .95, 1.6, 4.4, KB.ZB, { top: '#5a3f8a', front: '#3d2a63', side: '#4a3374' });          // the stage
  s += box8(-2.9, -2.3, -.1, .95, 6.6, 7.2, { top: '#2b2b38', front: '#1b1a2a', side: '#3a3a4a' }) + box8(2.3, 2.9, -.1, .95, 6.6, 7.2, { top: '#2b2b38', front: '#1b1a2a', side: '#3a3a4a' });  // speakers
  s += back8(-1.4, 1.4, -.45, .75, KB.ZB - .02, '#141024') + back8(-1.3, 1.3, -.38, .68, KB.ZB - .025, '#2b3a8f');   // lyric screen: bouncing ball only
  const k = (t * .4) % 1; s += back8(-1.0, -1.0 + 2 * k, .1, .2, KB.ZB - .03, '#ff6fa3') + back8(-1.0, 1.0, .32, .42, KB.ZB - .03, '#fff', 'opacity=".4"');
  const bb = P8(-1.0 + 2 * k, -.02 - Math.abs(Math.sin(t * 8)) * .14, KB.ZB - .035); s += `<circle cx="${bb[0]}" cy="${bb[1]}" r="${sc8(KB.ZB) * .06}" fill="#ffd23f"/>`;
  s += discoDots(t, 34);
  return s;
}
function barRoomEnd(t) {                             // looking from the stage back into the room
  let s = room8(Object.assign({}, KB, { ZB: 9 })) + back8(-3.6, 3.6, -1.8, -.6, 8.99, '#33254f');
  s += box8(-3.6, -1.2, .1, 1.6, 7.6, 9, { top: '#8f2d55', front: '#5a2a4a', side: '#6b2f55' });     // the bar
  for (let i = 0; i < 6; i++) { const p = P8(-3.3 + i * .38, -.2, 8.95); s += `<rect x="${p[0]}" y="${p[1]}" width="${sc8(9) * .1}" height="${sc8(9) * .3}" rx="3" fill="${['#7fc6f2', '#ffd23f', '#3fb68b'][i % 3]}" opacity=".8"/>`; }
  for (let i = 0; i < 3; i++) { const p = P8(1.2 + i * .8, -1.2, 8.98); s += `<circle cx="${p[0]}" cy="${p[1]}" r="${sc8(9) * .18}" fill="${['#ff6fa3', '#7d9bff', '#ffd23f'][i]}" opacity="${.5 + .4 * Math.sin(t * 4 + i)}"/>`; }
  s += discoDots(t, 34);
  return s;
}
// audience at round tables (bg/mid), each looking toward lookX; clap: 0..1 how many tables clap (front to back)
function barCrowd(t, o = {}) {
  let s = '';
  const tables = o.tables || [[-2.2, 6.4], [0, 6.0], [2.2, 6.4], [-1.2, 4.6], [1.3, 4.4]];
  const sts = [STYLE8.ben, STYLE8.dana, STYLE8.lou, STYLE8.raj, KYLE, STYLE8.client, FRIEND, BOSS];
  tables.forEach(([x, z], i) => {
    s += box8(x - .35, x + .35, .85, .9, z - .3, z + .3, { top: '#5a3f8a', front: '#3d2a63', side: '#4a3374' });
    for (const d of [-.55, .55]) {
      const j = i * 2 + (d > 0), clap = o.clap != null && o.clap * tables.length > (tables.length - 1 - i) - .01, ph = j * 1.7;
      const hands = clap ? [[-7 + Math.sin(t * 15 + ph) * 6, -58], [7 - Math.sin(t * 15 + ph) * 6, -58]] : (o.phones && j % 3 === 0 ? [[-19, -35], [9, -66]] : undefined);
      s += seat8(t, x + d, z, HM, Object.assign({}, sts[j % sts.length], { mood: clap ? 'happy' : (o.mood || 'normal'), mouth: clap ? 'grin' : undefined, look: clamp(-(x + d) * .5, -1, 1) * (o.lookK == null ? 1 : o.lookK), lookY: -.2, hands, arms: (!clap && o.phones && j % 3 === 0) ? 'phone' : undefined }), {}, { id: 'bc' + j + (o.id || '') }).svg;
    }
  });
  return s;
}
// held mic in the right hand at mouth height (local hand coords)
const MICH = [[-19, -35], [18, -68]];
function micIn(o) { const s = o.h / 100; return `<g transform="translate(${o.x + 18 * s},${o.y - 68 * s}) scale(${s}) rotate(-38)"><rect x="-2.6" y="0" width="5.2" height="17" rx="2" fill="#2b2b38"/><circle cx="0" cy="-2" r="5.4" fill="#8b8ba3"/><circle cx="-1.6" cy="-3.6" r="1.6" fill="#fff" opacity=".5"/></g>`; }
// wobbly off-key music notes rising from (x, y)
function sourNotes(t, x, y, sc = 1, n = 5) { let s = ''; for (let i = 0; i < n; i++) { const ph = (t * .7 + i / n) % 1; s += `<text x="${x + Math.sin(ph * 9 + i) * 40 * sc + (i - 2) * 26 * sc}" y="${y - ph * 220 * sc}" ${F} font-weight="700" font-size="${34 * sc}" fill="${['#ff4f8b', '#7d9bff', '#ffd23f'][i % 3]}" stroke="#1b1a2a" stroke-width="${4 * sc}" style="paint-order:stroke" opacity="${Math.sin(ph * Math.PI)}" transform="rotate(${Math.sin(t * 7 + i) * 25} ${x} ${y})">${i % 2 ? '♪' : '♫'}</text>`; } return s; }
// ---------- bedroom at night ----------
const BD = { HW: 2.2, CL: -1.3, ZB: 4.6, wall: '#2f3658', sideL: '#2a3050', sideR: '#262c4a', floor: '#3b3550', ceil: '#232846', boards: '#2e2a42' };
function bedroom8(t, o = {}) {
  let s = room8(BD);
  const wz = BD.ZB - .01;
  s += back8(-1.7, -.5, -.85, .25, wz, '#141a36') + back8(-1.68, -.52, -.83, .23, wz - .001, o.dawn ? '#3a3f73' : '#0f1530');
  const mk = o.moon == null ? .3 : o.moon, mp = P8(lerp(-1.55, -.65, mk), lerp(-.55, -.7, Math.sin(mk * Math.PI)), wz - .002);
  s += `<circle cx="${mp[0]}" cy="${mp[1]}" r="${sc8(BD.ZB) * .12}" fill="#fff6c8"/><circle cx="${mp[0] + sc8(BD.ZB) * .05}" cy="${mp[1] - sc8(BD.ZB) * .03}" r="${sc8(BD.ZB) * .1}" fill="#0f1530"/>`;
  for (let i = 0; i < 8; i++) { const sp = P8(-1.6 + rnd(i + 90) * 1.0, -.8 + rnd(i + 91) * .5, wz - .002); s += `<circle cx="${sp[0]}" cy="${sp[1]}" r="1.6" fill="#fff" opacity="${.4 + .5 * Math.abs(Math.sin(t * 2 + i))}"/>`; }
  s += back8(-1.1, -1.08, -.85, .25, wz - .003, '#141a36') + back8(-1.7, -.5, -.31, -.29, wz - .003, '#141a36');
  // wall clock (o.clock = 'h:mm')
  const ck = P8(1.2, -.7, wz), r = sc8(BD.ZB) * .2;
  const [hh, mm] = (o.clock || '11:30').split(':').map(Number), ah = (hh % 12 + mm / 60) * 30 * Math.PI / 180, am = mm * 6 * Math.PI / 180;
  s += `<circle cx="${ck[0]}" cy="${ck[1]}" r="${r}" fill="#e8e6f5" stroke="#141a36" stroke-width="${r * .1}"/><path d="M${ck[0]},${ck[1]} l${Math.sin(ah) * r * .5},${-Math.cos(ah) * r * .5} M${ck[0]},${ck[1]} l${Math.sin(am) * r * .75},${-Math.cos(am) * r * .75}" stroke="#1b1a2a" stroke-width="${r * .1}" stroke-linecap="round"/>`;
  s += box8(1.3, 2.2, .75, .82, 2.6, 3.6, { top: '#5a4a6b', front: '#4a3d5a', side: '#43374f' });     // desk
  const lp = P8(1.7, .75, 3.0), ls = sc8(3.0);
  s += `<path d="M${lp[0]},${lp[1]} l0,${-ls * .35} l${-ls * .15},${-ls * .1}" stroke="#1b1a2a" stroke-width="${ls * .025}" fill="none"/><path d="M${lp[0] - ls * .27},${lp[1] - ls * .5} l${ls * .2},0 l${ls * .05},${ls * .1} l${-ls * .3},0z" fill="#ffd23f"/>`;
  s += `<ellipse cx="${lp[0] - ls * .1}" cy="${lp[1] - ls * .1}" rx="${ls * .7}" ry="${ls * .5}" fill="#ffe9a8" opacity="${o.lampOff ? 0 : .05}"/>`;
  // passing headlights sweep the room (bright, high contrast: keeps dark night shots alive at 1 fps)
  for (let i = 0; i < 2; i++) { const ph = (t * .55 + i * .5) % 1, x = -500 + ph * 2300; s += `<path d="M${x},-60 l260,0 l-420,860 l-260,0z" fill="#fff3c8" opacity="${.26 * Math.sin(ph * Math.PI)}"/>`; }
  // the phone's light on the walls, changing colour with the video
  const cc = ['#ff6fa3', '#7d9bff', '#ffd23f', '#4ecdc4'], ci = Math.floor(t * 1.5) % 4, cf = (t * 1.5) % 1;
  s += `<rect x="-200" y="-200" width="1700" height="1200" fill="${cc[ci]}" opacity="${.1 * (1 - cf)}"/><rect x="-200" y="-200" width="1700" height="1200" fill="${cc[(ci + 1) % 4]}" opacity="${.1 * cf}"/>`;
  return s;
}
// bed (mid layer): mattress from z 2.6 back to the headboard; you sit on its near edge (see bedYou in ch03)
function bed8(t, o = {}) {
  let s = back8(-1.7, .7, -.1, 1.6, 4.6, '#3d4f8a') + back8(-1.62, .62, -.02, .4, 4.59, '#4a5d9a');               // headboard
  s += box8(-1.6, .6, .95, 1.6, 2.6, 4.55, { top: '#e8e6f5', front: '#34437a', side: '#2d3a6b' });               // mattress + frame
  s += box8(-1.4, -.2, .78, .95, 3.9, 4.5, { top: '#fff', front: '#f0eefa', side: '#e6e4f4' });                  // pillow
  s += box8(-1.6, .6, .9, .97, 2.9, 3.9, { top: '#5b7bb5', front: '#4a6aa0', side: '#3f5c8c' });                // duvet
  return s;
}
// ---------- glass meeting room (Thursday; from ch01 ff) ----------
const GR = { HW: 3, CL: -1.5, ZB: 6.5, wall: '#dfe9f2', sideL: '#d5e1ec', sideR: '#cddbe8', floor: '#7f8aa3', ceil: '#f2f6fa', lights: true };
function glassRoom(t, o = {}) {
  let s = room8(GR) + back8(-3, 3, -1.5, 1.6, GR.ZB - .01, '#a9cdef');
  for (let i = 0; i < 9; i++) { const bx = -3 + i * .7, hg = 1 + rnd(i + 40) * 1.6; s += back8(bx, bx + .55, 1.0 - hg, 1.6, GR.ZB - .011, ['#7f9cc4', '#93abd0', '#6f8db8'][i % 3]); }
  for (let x = -3; x <= 3; x += 1.5) s += back8(x - .03, x + .03, -1.5, 1.6, GR.ZB - .012, '#e8eef5');
  s += sweep8(t, 0, 1280, 0, 720, 300, '#ffffff', .28);
  return s;
}
function contract8(x, y, s, o = {}) {                 // a contract on the table, screen space; o.stain 0..1 coffee
  let g = `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-12 L50,-12 L64,14 L-74,14Z" fill="#fff"/>`;
  for (let i = 0; i < 4; i++) g += `<path d="M${-56 + i * 2},${-6 + i * 5} h${100 - i * 3}" stroke="#c9c4d6" stroke-width="1.6"/>`;
  if (o.sign) g += `<path d="M10,10 q6,-8 12,0 q6,8 12,-2 q4,-6 9,0" stroke="#2b3a8f" stroke-width="2" fill="none" stroke-dasharray="${o.sign * 60} 60"/>`;
  if (o.stain) g += `<ellipse cx="-6" cy="2" rx="${58 * o.stain}" ry="${12 * o.stain}" fill="#7a4a2a" opacity=".85"/><ellipse cx="-30" cy="0" rx="${18 * o.stain}" ry="${5 * o.stain}" fill="#9a6a3a" opacity=".7"/>`;
  return g + '</g>';
}
// ---------- diner (Friday night) ----------
const DN = { HW: 2.8, CL: -1.4, ZB: 7, wall: '#f6e7c9', sideL: '#efdcb8', sideR: '#e8d3ac', floor: '#e9e1d2', ceil: '#fff6e6', lights: true, base: '#c94f4f' };
function diner8(t) {
  let s = room8(DN);
  for (let z = .3; z < DN.ZB; z += .5) for (let x = -DN.HW; x < DN.HW; x += .5) if (((z * 2 | 0) + (x * 2 | 0)) % 2) s += flat8(x, x + .5, z, z + .5, 1.6 - .001, '#3b3550', 'opacity=".25"');
  s += side8(-DN.HW + .002, 1.2, 6.4, -.9, .3, '#1d2347');                                           // night windows left
  for (let z = 1.2; z < 6.4; z += 1.3) s += side8(-DN.HW + .003, z, z + .04, -.9, .3, '#f6e7c9');
  for (let i = 0; i < 5; i++) { const z = 1.6 + ((i * 1.3 + t * .6) % 5); s += side8(-DN.HW + .004, z, z + .25, .05, .12, '#ffd23f', `opacity="${.6}"`); }
  s += box8(.6, 2.8, .5, 1.6, 4.5, DN.ZB - .1, { top: '#d6d0c4', front: '#c94f4f', side: '#b84444' });   // counter
  for (let i = 0; i < 4; i++) { const p = P8(.9 + i * .5, .1, 4.4); s += `<circle cx="${p[0]}" cy="${p[1]}" r="${sc8(4.4) * .12}" fill="#c94f4f"/>`; }
  const sg = P8(-.6, -1.0, DN.ZB - .01), fs = sc8(DN.ZB) * .3;
  s += back8(-1.8, .6, -1.25, -.75, DN.ZB - .01, '#2b3a8f') + `<text x="${sg[0]}" y="${sg[1] + fs * .3}" ${F} font-weight="700" font-size="${fs}" text-anchor="middle" fill="#ff8fab" opacity="${.85 + .15 * Math.sin(t * 7)}">EAT  ·  24 HRS</text>`;
  s += sweep8(t, 0, 1280, 0, 720, 220, '#fff3cf', .16);
  return s;
}
const BOOTH = { top: '#c94f4f', front: '#b84444', side: '#a83c3c' };
// ---------- wedding hall ----------
const WH = { HW: 4, CL: -1.9, ZB: 8, wall: '#f6e7da', sideL: '#efdccb', sideR: '#ead5c2', floor: '#c9a98a', ceil: '#f8efe6', boards: '#a88a6a' };
function weddingHall(t, o = {}) {
  let s = room8(WH);
  if (o.back) {                                       // looking from the stage back toward the doors
    s += back8(-.9, .9, -.6, 1.6, WH.ZB - .01, '#b8977a') + back8(-.82, -.02, -.52, 1.6, WH.ZB - .012, '#d9b99a') + back8(.02, .82, -.52, 1.6, WH.ZB - .012, '#d9b99a');
    for (const x of [-3, 2]) s += back8(x, x + 1, -1.2, .2, WH.ZB - .01, '#2a3050') + back8(x + .48, x + .52, -1.2, .2, WH.ZB - .011, '#f6e7da');
  } else {
  const ac = P8(0, .2, WH.ZB - .3), ar = sc8(WH.ZB) * 1.6;
  s += `<path d="M${ac[0] - ar},${ac[1] + ar * .6} A${ar},${ar} 0 0 1 ${ac[0] + ar},${ac[1] + ar * .6}" stroke="#7fbf8f" stroke-width="${ar * .14}" fill="none"/>`;
  for (let i = 0; i < 14; i++) { const a = Math.PI + i / 13 * Math.PI; s += `<circle cx="${ac[0] + Math.cos(a) * ar}" cy="${ac[1] + ar * .6 + Math.sin(a) * ar}" r="${ar * .1}" fill="${['#ffb3c7', '#fff', '#ffd6a5'][i % 3]}"/>`; }
  }
  if (o.tables !== false) for (const [x, z] of [[-2.6, 6.5], [2.6, 6.8], [-2.2, 4.8], [2.4, 5.0]]) { s += box8(x - .5, x + .5, .85, .95, z - .5, z + .5, { top: '#fff', front: '#f3ece4', side: '#e8dfd4' }); }
  s += stringLights(t, 40, 120) + stringLights(t + 1, 150, 90);
  return s;
}
const GUESTS = [STYLE8.ben, STYLE8.dana, STYLE8.raj, STYLE8.lou, STYLE8.client, KYLE, BOSS, MOM];
const BRIDE = { shirt: '#ffffff', shirt2: '#f3ece4', hair: 'bun', hairC: '#ff7fb0', shoe: '#fff' };
// guests seated at the front tables of the wedding hall, looking at the stage (lookX), with optional laugh/clap
function weddingGuests(t, o = {}) {
  let s = '';
  const pos = o.pos || [[-2.6, 3.2], [-1.6, 3.4], [-.6, 3.1], [.6, 3.3], [1.6, 3.0], [2.6, 3.4], [-2.1, 4.6], [-.1, 4.8], [2.1, 4.5]];
  pos.forEach(([x, z], i) => {
    const laugh = o.laugh && o.laugh(i), clap = o.clap && o.clap(i), ph = i * 1.9, st = i === o.bride ? BRIDE : GUESTS[i % GUESTS.length];
    s += seat8(t, x, z, HM, Object.assign({}, st, { mood: laugh || clap ? 'happy' : (o.mood ? o.mood(i) : 'normal'), mouth: laugh ? (Math.floor(t * 8 + ph) % 2 ? 'laugh' : 'grin') : (clap ? 'grin' : undefined), look: clamp(-(x - (o.lookX || 0)) * .45, -1, 1), lookY: -.15, hands: clap ? [[-7 + Math.sin(t * 15 + ph) * 6, -58], [7 - Math.sin(t * 15 + ph) * 6, -58]] : (o.hands ? o.hands(i) : undefined), dy: laugh ? -Math.abs(Math.sin(t * 9 + ph)) * 3 : 0 }), {}, { chair: '#f3ece4', id: 'wg' + i + (o.id || '') }).svg;
  });
  return s;
}
// ---------- wedding bathroom (pink tiles, mirror) ----------
const WB = { HW: 1.6, CL: -1.3, ZB: 2.3, wall: '#f6dfe6', sideL: '#efd3dc', sideR: '#e9cad5', floor: '#c9a9b8', ceil: '#fbeff3' };
function tilesW(x0, x1, y0, y1, z, col = '#e8c2cf', step = .22) { let s = ''; for (let y = y0; y < y1; y += step) s += back8(x0, x1, y, y + .006, z, col); for (let x = x0; x < x1; x += step) s += back8(x, x + .006, y0, y1, z, col); return s; }
// ---------- night: steps outside the hall / street home ----------
function nightOut(t, o = {}) {
  let s = `<defs><linearGradient id="nsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a3a"/><stop offset="1" stop-color="#3a3f73"/></linearGradient></defs><rect x="-200" y="-200" width="1700" height="1200" fill="url(#nsk)"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${rnd(i + 200) * 1400 - 60}" cy="${rnd(i + 230) * 260}" r="${1 + rnd(i) * 1.6}" fill="#fff" opacity="${.3 + .6 * Math.abs(Math.sin(t * 1.5 + i))}"/>`;
  const HW = 2.6, FL = 1.6;
  s += Q8([P8(-HW, FL, .3), P8(9, FL, .3), P8(9, FL, 50), P8(-HW, FL, 50)], '#4a4566');
  s += Q8([P8(1.9, FL + .15, .3), P8(9, FL + .15, .3), P8(9, FL + .15, 50), P8(1.9, FL + .15, 50)], '#2b2840');
  s += side8(-HW, .3, 50, -6, FL, '#3a3352');
  for (let z = 2; z < 46; z += 3) for (let y = -5; y < .5; y += 1.3) s += side8(-HW + .002, z, z + 1.6, y, y + .8, rnd(z * 7 + y) > .45 ? '#ffd98a' : '#2a2540', `opacity="${rnd(z * 7 + y) > .45 ? .55 + .35 * Math.sin(t * .7 + z) : 1}"`);
  for (let z = 3; z < 46; z += 5) { const a = P8(1.8, FL, z), hh = sc8(z) * 3.2; s += `<rect x="${a[0] - hh * .015}" y="${a[1] - hh}" width="${hh * .03}" height="${hh}" fill="#1b1a2a"/><circle cx="${a[0] + hh * .1}" cy="${a[1] - hh}" r="${hh * .06}" fill="#fff1a8"/><ellipse cx="${a[0] + hh * .1}" cy="${a[1]}" rx="${hh * .3}" ry="${hh * .05}" fill="#fff1a8" opacity=".25"/>`; }
  for (let i = 0; i < 4; i++) { const z = 4 + i * 9 - ((t * 3) % 9), a = P8(4.4 + (i % 2) * 2.4, FL + .15, z), hh = sc8(z) * 1.1; if (z < 1.2) continue; s += `<rect x="${a[0] - hh * .9}" y="${a[1] - hh * .7}" width="${hh * 1.8}" height="${hh * .6}" rx="${hh * .2}" fill="#2a3050"/><circle cx="${a[0] - hh * .75}" cy="${a[1] - hh * .45}" r="${hh * .1}" fill="#fff6c8"/><circle cx="${a[0] + hh * .75}" cy="${a[1] - hh * .45}" r="${hh * .1}" fill="#ff4f4f"/>`; }
  if (o.hall) {                                      // the hall entrance: lit doors + string lights on the left wall near camera
    s += side8(-HW + .003, 1.2, 3.6, -1.2, FL, '#ffe2b0') + side8(-HW + .004, 1.5, 2.3, -.6, FL, '#fff6dc') + side8(-HW + .004, 2.5, 3.3, -.6, FL, '#fff6dc');
    for (let i = 0; i < 12; i++) { const p = P8(-HW + .01, -1.3 + Math.sin(i / 11 * Math.PI) * .2, 1.0 + i * .25); s += `<circle cx="${p[0]}" cy="${p[1]}" r="${sc8(1.0 + i * .25) * .04}" fill="#fff1a8" opacity="${.7 + .3 * Math.sin(t * 4 + i)}"/>`; }
    for (let i = 0; i < 3; i++) s += box8(-HW, 1.0, FL - .15 * (i + 1) + .15, FL - .15 * i + .15, .4 + i * .35, .75 + i * .35, { top: '#cfc6b6', front: '#b8ad9a', side: '#a89d8a' });
  }
  return s;
}
// ---------- kitchen, Sunday morning ----------
const KT = { HW: 2.4, CL: -1.3, ZB: 5, wall: '#fff2d6', sideL: '#f6e6c6', sideR: '#f1dfbc', floor: '#d9c19a', ceil: '#fff8e8', boards: '#b89c72', base: '#e8d5b0' };
function kitchen8(t, o = {}) {
  let s = room8(KT);
  s += back8(-1.4, .4, -.95, .35, KT.ZB - .01, '#bfe6ff');                                          // window
  for (let i = 0; i < 5; i++) { const bx = -1.35 + i * .36, hg = .4 + rnd(i + 21) * .6; s += back8(bx, bx + .3, .35 - hg, .35, KT.ZB - .011, ['#9fb7d6', '#f4b8a0', '#8ea7c9', '#c9d3e6', '#f7c59f'][i]); }
  s += back8(-1.4, .4, -.32, -.29, KT.ZB - .012, '#fff') + back8(-.52, -.48, -.95, .35, KT.ZB - .012, '#fff');
  const sp = P8(-1.0, -.7, KT.ZB - .011); s += `<circle cx="${sp[0]}" cy="${sp[1]}" r="${sc8(KT.ZB) * .1}" fill="#fff6c8" opacity=".9"/>`;
  s += box8(-2.4, -1.5, .7, 1.6, 1.4, KT.ZB, { top: '#9a7b5a', front: '#f6e6c6', side: '#e0cba4' });  // counter left
  s += box8(.9, 2.4, -.9, .1, KT.ZB - .5, KT.ZB - .05, { top: '#f6e6c6', front: '#efd9b3', side: '#e0cba4' }); // cabinets
  const pl = P8(.2, .35, KT.ZB - .02), ps = sc8(KT.ZB);
  for (let i = 0; i < 5; i++) s += `<ellipse cx="${pl[0] + (i - 2) * ps * .06}" cy="${pl[1] - ps * (.15 + rnd(i + 8) * .1)}" rx="${ps * .05}" ry="${ps * .14}" fill="${i % 2 ? '#2f9572' : '#3fb68b'}" transform="rotate(${(i - 2) * 15} ${pl[0]} ${pl[1]})"/>`;
  s += `<rect x="${pl[0] - ps * .08}" y="${pl[1] - ps * .1}" width="${ps * .16}" height="${ps * .1}" rx="3" fill="#e07a5f"/>`;
  // light shafts from the window
  for (let i = 0; i < 3; i++) { const a = P8(-1.3 + i * .55, -.9, KT.ZB - .01), b = P8(-.6 + i * .9, 1.6, 1.4); s += `<path d="M${a[0]},${a[1]} L${a[0] + 60},${a[1]} L${b[0] + 160},${b[1]} L${b[0]},${b[1]}Z" fill="#fff6c8" opacity="${.08 + .04 * Math.sin(t * .8 + i)}"/>`; }
  s += sweep8(t, 0, 1280, 0, 720, 180, '#fff6dc', .2);
  return s;
}

// ================= phone screens (local coords: 236 x 492, centred) =================
const scrBG = (c) => `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="${c}"/>`;
function notifScr(t, t0, o = {}) {                  // lock screen + one notification
  const k = ioc(seg(t, t0, t0 + .35));
  let s = scrBG(o.bg || '#2a2550') + `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="url(#gloss)" opacity=".5"/>`;
  s += `<text x="0" y="-150" ${F} font-weight="600" font-size="58" text-anchor="middle" fill="#fff" opacity=".9">${o.clock || '10:00'}</text><text x="0" y="-118" ${F} font-weight="500" font-size="16" text-anchor="middle" fill="#fff" opacity=".6">${o.day || 'Tuesday'}</text>`;
  const ny = lerp(-330, -60, k), red = o.red;
  s += `<g transform="translate(0,${ny})"><rect x="-108" y="-46" width="216" height="${o.tall ? 150 : 100}" rx="18" fill="${red ? '#ff3b5c' : '#fff'}" opacity=".97"/>`;
  s += `<circle cx="-80" cy="-18" r="15" fill="${red ? '#fff' : '#ff4f8b'}"/>` + coin8(-80, -18, 9);
  s += `<text x="-58" y="-11" ${F} font-weight="700" font-size="17" fill="${red ? '#fff' : '#1b1a2a'}">BLUSH BANK</text><text x="96" y="-11" ${F} font-weight="500" font-size="12" text-anchor="end" fill="${red ? '#ffe0e6' : '#8b86a3'}">now</text>`;
  if (o.lines) o.lines.forEach((l, i) => { s += `<text x="-92" y="${20 + i * 26}" ${F} font-weight="${i ? 600 : 700}" font-size="${i ? 17 : 21}" fill="${red ? '#fff' : '#1b1a2a'}">${l}</text>`; });
  else s += `<text x="-92" y="22" ${F} font-weight="700" font-size="28" fill="#2ecc71">+$10.00</text><text x="-92" y="44" ${F} font-weight="500" font-size="15" fill="#6d6880">Reason: ${o.reason || 'blush'}</text>`;
  return s + '</g>';
}
// a little video player: you singing on a tiny stage (k = progress 0..1); o.over = 'replay' | 'play'
function videoScr(t, o = {}) {
  let s = scrBG('#0d0b18');
  s += `<clipPath id="vclip${o.id || ''}"><rect x="-110" y="-150" width="220" height="230" rx="10"/></clipPath><g clip-path="url(#vclip${o.id || ''})"><rect x="-110" y="-150" width="220" height="230" fill="#2a1e44"/>`;
  for (let i = 0; i < 5; i++) s += `<rect x="${-100 + i * 42}" y="-140" width="30" height="40" fill="${['#ff6fa3', '#7d9bff', '#ffd23f', '#4ecdc4', '#ff6fa3'][i]}" opacity="${.4 + .4 * Math.abs(Math.sin(t * 4 + i))}"/>`;
  s += `<path d="M-30,-150 L30,-150 L80,60 L-80,60Z" fill="#fff3b0" opacity=".18"/><rect x="-110" y="40" width="220" height="40" fill="#5a3f8a"/>`;
  s += person(Object.assign({}, HERO, { x: 0, y: 50, h: 110, blushK: o.blush == null ? 1 : o.blush, mood: 'closed', mouth: ['laugh', 'bigO', 'vA'][Math.floor(t * 5) % 3], hands: MICH, dy: -Math.abs(Math.sin(t * 7)) * 3 }), t) + micIn({ x: 0, y: 50, h: 110 });
  s += sourNotes(t, 50, -40, .45, 3) + `</g>`;
  s += `<rect x="-100" y="96" width="200" height="6" rx="3" fill="#3a3550"/><rect x="-100" y="96" width="${200 * (o.k || 0)}" height="6" rx="3" fill="#ff4f8b"/><circle cx="${-100 + 200 * (o.k || 0)}" cy="99" r="7" fill="#fff"/>`;
  s += `<text x="-100" y="128" ${F} font-weight="600" font-size="14" fill="#9b95b3">karaoke_night.mp4</text>`;
  if (o.over === 'replay') { const pk = o.press || 0; s += `<g transform="translate(0,-35) scale(${1 - .15 * pk})"><circle r="44" fill="#fff" opacity=".88"/><path d="M-16,-6 A18,18 0 1 1 -4,16" stroke="#1b1a2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-26,-14 L-12,-14 L-18,2Z" fill="#1b1a2a"/></g>`; }
  if (o.count) s += `<g transform="translate(0,170)"><rect x="-74" y="-18" width="148" height="36" rx="18" fill="#2a2550"/><text x="0" y="7" ${F} font-weight="700" font-size="17" text-anchor="middle" fill="#ffd23f">watched ×${o.count}</text></g>`;
  return s;
}
function chatScr(t, t0, msgs, typed) {               // group chat: msgs [[who, text, dt]]; typed = text being typed in the box
  let s = scrBG('#f4f2fb') + `<rect x="-118" y="-246" width="236" height="62" rx="28" fill="#7d9bff"/><rect x="-118" y="-210" width="236" height="26" fill="#7d9bff"/><text x="0" y="-206" ${F} font-weight="700" font-size="18" text-anchor="middle" fill="#fff">Office crew (14)</text>`;
  msgs.forEach(([who, txt, dt], i) => { if (t < t0 + dt) return; const me = who === 'YOU', y = -150 + i * 58, kk = pop(t, t0 + dt, .25), w = Math.min(200, 30 + txt.length * 8.4);
    s += `<g transform="translate(${me ? 108 - w / 2 : -108 + w / 2},${y}) scale(${kk})"><rect x="${-w / 2}" y="-19" width="${w}" height="38" rx="15" fill="${me ? '#ff7a3d' : ({ KYLE: '#3fb68b', RAJ: '#4ecdc4', BOSS: '#2f3e66' }[who] || '#c9c4d6')}"/>${label(0, 6, esc(txt), 14, 700, me || who === 'BOSS' ? '#fff' : '#1b1a2a')}</g>${me ? '' : label(-108, y - 24, who === 'BOSS' ? 'Boss' : who[0] + who.slice(1).toLowerCase(), 10, 700, '#6d6880', 'start')}`; });
  s += `<rect x="-108" y="200" width="216" height="36" rx="18" fill="#fff" stroke="#d9d5ea" stroke-width="2"/>`;
  if (typed) s += `<text x="-96" y="224" ${F} font-weight="600" font-size="12.5" fill="#1b1a2a">${esc(typed)}${Math.floor(t * 3) % 2 ? '|' : ''}</text>`;
  return s;
}
function contactsScr(t, o = {}) {
  let s = scrBG('#fff') + `<text x="-100" y="-200" ${F} font-weight="700" font-size="26" fill="#1b1a2a">Contacts</text>`;
  ['Ben', 'Boss', 'Dad', 'Dana', 'Kyle', 'Lou', 'Maya', 'Raj'].forEach((n, i) => { const y = -150 + i * 46, hi = n === 'Dad';
    s += `<rect x="-108" y="${y - 22}" width="216" height="42" rx="12" fill="${hi ? '#ffe7d6' : '#fff'}"/><circle cx="-84" cy="${y - 1}" r="15" fill="${['#8d99ae', '#2f3e66', '#ff7a3d', '#b9a3e3', '#3fb68b', '#ffb3c7', '#ffd23f', '#4ecdc4'][i]}"/><text x="-84" y="${y + 5}" ${F} font-weight="700" font-size="15" text-anchor="middle" fill="#fff">${n[0]}</text><text x="-60" y="${y + 6}" ${F} font-weight="600" font-size="18" fill="#1b1a2a">${n}</text>`;
    if (hi) { const pk = o.press || 0; s += `<g transform="translate(82,${y - 1}) scale(${1 - .2 * pk})"><circle r="16" fill="#2ecc71"/><path d="M-6,-6 q2,10 12,12 l3,-4 l-4,-3 l-3,2 q-4,-2 -6,-6 l2,-3 l-3,-4z" fill="#fff"/></g>`; } });
  return s;
}
function callScr(t, t0) {
  const sec = Math.max(0, Math.floor(t - t0));
  let s = scrBG('#2b3a5c') + `<circle cx="0" cy="-110" r="52" fill="#ff7a3d"/><text x="0" y="-92" ${F} font-weight="700" font-size="48" text-anchor="middle" fill="#fff">D</text>`;
  s += `<text x="0" y="-20" ${F} font-weight="700" font-size="30" text-anchor="middle" fill="#fff">Dad</text><text x="0" y="10" ${F} font-weight="500" font-size="18" text-anchor="middle" fill="#cfd6e2">0:${String(sec).padStart(2, '0')}</text>`;
  s += `<circle cx="0" cy="170" r="30" fill="#ff3b5c"/><path d="M-14,172 q14,-12 28,0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  return s;
}
function statementScr(t, t0, rows, o = {}) {        // rows [[label, amount, dt]]; o.hi = index highlighted; o.scroll px
  let s = scrBG('#fff4f8') + `<rect x="-118" y="-246" width="236" height="96" rx="28" fill="#ff4f8b"/><rect x="-118" y="-190" width="236" height="40" fill="#ff4f8b"/>` + coin8(-82, -206, 13) + `<text x="-62" y="-199" ${F} font-weight="700" font-size="18" fill="#fff">BLUSH BANK</text><text x="0" y="-162" ${F} font-weight="600" font-size="15" text-anchor="middle" fill="#fff">This week</text>`;
  s += `<clipPath id="stc"><rect x="-118" y="-148" width="236" height="394"/></clipPath><g clip-path="url(#stc)"><g transform="translate(0,${-(o.scroll || 0)})">`;
  rows.forEach(([l, a, dt], i) => { const kk = pop(t, t0 + dt, .25); if (!kk) return; const y = -118 + i * 50, hi = o.hi === i;
    s += `<g transform="translate(0,${y}) scale(${kk})"><rect x="-108" y="-21" width="216" height="42" rx="11" fill="${hi ? '#fff1a8' : '#fff'}" stroke="${hi ? '#ffd23f' : '#f3d6e2'}" stroke-width="${hi ? 3 : 2}"/><text x="-96" y="6" ${F} font-weight="600" font-size="14.5" fill="#1b1a2a">${esc(l)}</text><text x="98" y="6" ${F} font-weight="700" font-size="15.5" text-anchor="end" fill="#2ecc71">${a}</text></g>`; });
  return s + '</g></g>';
}
function deleteScr(t, o = {}) {                      // video with a DELETE VIDEO? sheet; o.k sheet in, o.press, o.gone 0..1
  let s = '';
  const gn = o.gone || 0;
  s += scrBG('#0d0b18') + `<text x="0" y="-20" ${F} font-weight="600" font-size="16" text-anchor="middle" fill="#6d6880" opacity="${gn}">No videos</text>`;
  if (gn < 1) s += `<g opacity="${1 - gn}" transform="scale(${1 - .4 * gn})">${videoScr(t, { k: .35, id: 'd' })}</g>`;
  const k = ioc(o.k || 0);
  if (k > 0 && (o.gone || 0) < .2) { s += `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#000" opacity="${.45 * k}"/><g transform="translate(0,${lerp(300, 120, k)})"><rect x="-108" y="-70" width="216" height="140" rx="20" fill="#fff"/><text x="0" y="-34" ${F} font-weight="700" font-size="19" text-anchor="middle" fill="#1b1a2a">Delete video?</text>`;
    const pk = o.press || 0; s += `<g transform="scale(${1 - .08 * pk})"><rect x="-92" y="-8" width="184" height="40" rx="12" fill="${pk > .5 ? '#c4182f' : '#ff3b5c'}"/><text x="0" y="19" ${F} font-weight="700" font-size="18" text-anchor="middle" fill="#fff">DELETE</text></g><text x="0" y="56" ${F} font-weight="600" font-size="15" text-anchor="middle" fill="#7d9bff">Cancel</text></g>`; }
  return s;
}
function splitScr(t, o = {}) {                       // two cards: LAST NIGHT (video, dim) | TODAY (contract, bright); o.hi 0 left, 1 right
  let s = scrBG('#f4f2fb') + `<text x="0" y="-206" ${F} font-weight="700" font-size="18" text-anchor="middle" fill="#1b1a2a">Blush log</text>`;
  const card = (y, ttl, inner, on, amt) => `<g transform="translate(0,${y})"><rect x="-106" y="-92" width="212" height="184" rx="16" fill="${on ? '#fff' : '#e6e3f0'}" stroke="${on ? '#ff4f8b' : '#d9d5ea'}" stroke-width="${on ? 4 : 2}"/><text x="-92" y="-66" ${F} font-weight="700" font-size="14" fill="${on ? '#ff4f8b' : '#8b86a3'}">${ttl}</text><text x="92" y="-66" ${F} font-weight="700" font-size="15" text-anchor="end" fill="#2ecc71">${amt}</text>${inner}</g>`;
  const vid = `<rect x="-92" y="-52" width="184" height="130" rx="10" fill="#0d0b18"/>` + `<g transform="translate(0,26) scale(.55)">${person(Object.assign({}, HERO, { x: 0, y: 40, h: 120, blushK: 1, mood: 'closed', mouth: 'bigO', hands: MICH }), t)}</g><text x="0" y="66" ${F} font-weight="700" font-size="14" text-anchor="middle" fill="#ffd23f">×106 alone</text>`;
  const ctr = `<rect x="-92" y="-52" width="184" height="130" rx="10" fill="#dfe9f2"/>` + contract8(-10, 10, 1.1, { stain: 1, sign: 1 }) + `<text x="0" y="66" ${F} font-weight="700" font-size="14" text-anchor="middle" fill="#2f3e66">×1 in front of her</text>`;
  s += card(-80, 'LAST NIGHT', vid, (o.hi || 0) < .5, '+$1,060') + card(130, 'TODAY', ctr, (o.hi || 0) >= .5, '+$10');
  return s;
}
// phone held in two hands, as the MID of an insert shot; returns svg (rot small; it never sways)
const phoneMid = (x, y, s, inner, rot = -3) => heldPhone8(x, y, s, inner, rot);
// thumb pressing at screen point (px, py), k 0..1 how far it has come in
function thumb8(px, py, k, s = 1) { const x = px + lerp(160, 0, ioc(k)) * s, y = py + lerp(260, 18, ioc(k)) * s; return `<g transform="translate(${x},${y}) rotate(-28) scale(${s})"><rect x="-26" y="0" width="52" height="220" rx="26" fill="${INK}"/><ellipse cx="0" cy="10" rx="24" ry="20" fill="#3a3550"/></g>`; }
// FACT TAG: fixed screen position (top centre), timed off a line; pops in at t0, out at t1
function fact8(t, t0, t1, big, desc, src, x = 640, y = 128) {
  const k = pop(t, t0, .35) * (t > t1 ? Math.max(0, 1 - (t - t1) / .25) : 1);
  return factTag(x, y, big, desc, src, k);
}
// memory look (from ch01)
function memFrame(t, t0) { const k = ioc(seg(t, t0, t0 + .3)); return `<rect x="-100" y="-100" width="1500" height="1000" fill="#fff1d6" opacity="${.14 * k}"/><rect width="1280" height="720" fill="none" stroke="#fffaf0" stroke-width="60" opacity="${.55 * k}" rx="40"/>`; }
function sightLines(t, t0, from, to) { let s = ''; from.forEach(([x, y], i) => { const k = ioc(seg(t, t0 + i * .12, t0 + i * .12 + .45)); if (k <= 0) return; const ex = lerp(x, to[0], k), ey = lerp(y, to[1], k); s += `<path d="M${x},${y} L${ex},${ey}" stroke="#ffd23f" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round" opacity=".9"/><circle cx="${x}" cy="${y}" r="9" fill="#ffd23f"/>`; }); return s; }
// "..." / text bubble without voice (screen space)
const quietBubble = (t, t0, t1, x, y, txt, opt = {}) => bubbleW(t, t0, t1, x, y, txt, opt);
// heat shimmer over a face for the "cheeks heat up" fact (screen space)
function heatCheeks(t, x, y, r, k) { if (k <= 0) return ''; let s = `<defs><radialGradient id="hc8"><stop offset="0" stop-color="#ffef5a"/><stop offset=".45" stop-color="#ff7a3d"/><stop offset="1" stop-color="#ff3b5c" stop-opacity="0"/></radialGradient></defs>`; for (const sd of [-1, 1]) s += `<ellipse cx="${x + sd * r * .55}" cy="${y + r * .35}" rx="${r * .45 * k}" ry="${r * .32 * k}" fill="url(#hc8)" opacity="${.85 * k}"/>`; return s; }
// a thermometer bar (screen space) filling to k
function thermo8(x, y, h, k, col = '#ff3b5c', lab = '') { return `<g transform="translate(${x},${y})"><rect x="-12" y="${-h}" width="24" height="${h}" rx="12" fill="#fff" stroke="#1b1a2a" stroke-width="3"/><rect x="-7" y="${-h * k + 4}" width="14" height="${Math.max(0, h * k - 4)}" rx="7" fill="${col}"/><circle cx="0" cy="8" r="18" fill="${col}" stroke="#1b1a2a" stroke-width="3"/>${lab ? label(0, 48, lab, 17, 700, '#fff') : ''}</g>`; }
// a seated person seen from behind, placed in metres (for crowds facing away from the camera)
function backBody8(X, Z, o = {}) {
  const r = .13, hy = (o.FL || 1.6) - 1.33, c = P8(X, hy, Z), s = sc8(Z), R = r * s;
  let g = `<path d="M${c[0] - R * 1.9},${c[1] + R * 4.2} Q${c[0] - R * 1.8},${c[1] + R * .9} ${c[0]},${c[1] + R * .85} Q${c[0] + R * 1.8},${c[1] + R * .9} ${c[0] + R * 1.9},${c[1] + R * 4.2}Z" fill="${o.shirt || '#5b6c8f'}"/>`;
  g += `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="#2b2733"/>`;
  if (o.hairC) g += `<path d="M${c[0] - R * 1.08},${c[1] + R * .3} Q${c[0] - R * 1.2},${c[1] - R * 1.2} ${c[0]},${c[1] - R * 1.2} Q${c[0] + R * 1.2},${c[1] - R * 1.2} ${c[0] + R * 1.08},${c[1] + R * .3}Z" fill="${o.hairC}"/>` + (o.bun ? `<circle cx="${c[0]}" cy="${c[1] - R * 1.2}" r="${R * .4}" fill="${o.hairC}"/>` : '');
  if (o.cap) g += `<path d="M${c[0] - R},${c[1]} Q${c[0]},${c[1] - R * 1.4} ${c[0] + R},${c[1]}Z" fill="${o.cap}"/>`;
  return g;
}
function backCrowd8(t, rows, o = {}) {               // rows of seated backs, front rows last so they overlap
  const H = ['#2b2030', '#3b2a20', '#1d1a24', '#ff7fb0', '#9a6a3c', '#c9c4d6'], S8 = ['#7d9bff', '#2f3e66', '#b9a3e3', '#ffd23f', '#4ecdc4', '#ffb3c7', '#8d99ae'];
  let s = '';
  rows.slice().sort((a, b) => b[1] - a[1]).forEach(([x, z], i) => { const lift = o.laugh ? -Math.abs(Math.sin(t * 9 + i)) * .03 : 0; s += backBody8(x, z, { FL: 1.6 + lift, hairC: H[i % 6], bun: i % 4 === 1, shirt: S8[i % 7] }); });
  return s;
}
