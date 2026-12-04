// ===== ep8.js: EP8 "What If You Got $10 Every Time You Blushed?" — shared pieces =====
// Built for the three-depth-layer rule (depth.js): every room is one-point perspective, people are placed in metres.
// Load after depth.js. Uses DPC/dpProj/dpPoly/depthLayers/backHead from depth.js and person/pop/seg/ioc/lerp/rnd from base.
// RULE: anything spanning several shots is timed off a line (at(k) / DUR) — never the shot-local `lt`.

// ---------- perspective helpers ----------
const P8 = (X, Y, Z) => dpProj(X, Y, Z);
const Q8 = (pts, fill, extra = '') => dpPoly(pts, fill, extra);
const sc8 = Z => DPC.f / Z;                                     // pixels per metre at depth Z
// a box (table, counter, cabinet): x0<x1, y0 (top, smaller = higher) < y1, z0 (near) < z1. col = {top, front, side}
function box8(x0, x1, y0, y1, z0, z1, col) {
  let s = '';
  if (y0 > DPC.y) s += Q8([P8(x0, y0, z0), P8(x1, y0, z0), P8(x1, y0, z1), P8(x0, y0, z1)], col.top);
  if (y1 < DPC.y) s += Q8([P8(x0, y1, z0), P8(x1, y1, z0), P8(x1, y1, z1), P8(x0, y1, z1)], col.under || col.side);
  if (x0 > DPC.x) s += Q8([P8(x0, y0, z0), P8(x0, y0, z1), P8(x0, y1, z1), P8(x0, y1, z0)], col.side);
  if (x1 < DPC.x) s += Q8([P8(x1, y0, z0), P8(x1, y0, z1), P8(x1, y1, z1), P8(x1, y1, z0)], col.side);
  s += Q8([P8(x0, y0, z0), P8(x1, y0, z0), P8(x1, y1, z0), P8(x0, y1, z0)], col.front);
  return s;
}
// a flat rectangle on the back wall (Z = z), on a side wall (X = x), or on the floor/ceiling (Y = y)
const back8 = (x0, x1, y0, y1, z, fill, extra = '') => Q8([P8(x0, y0, z), P8(x1, y0, z), P8(x1, y1, z), P8(x0, y1, z)], fill, extra);
const side8 = (x, z0, z1, y0, y1, fill, extra = '') => Q8([P8(x, y0, z0), P8(x, y0, z1), P8(x, y1, z1), P8(x, y1, z0)], fill, extra);
const flat8 = (x0, x1, z0, z1, y, fill, extra = '') => Q8([P8(x0, y, z0), P8(x1, y, z0), P8(x1, y, z1), P8(x0, y, z1)], fill, extra);

// one-point room. o: {HW, CL, FL, ZN, ZB, wall, sideL, sideR, floor, ceil, lights, base}
function room8(o) {
  const HW = o.HW || 3, CL = o.CL == null ? -1.2 : o.CL, FL = o.FL == null ? 1.6 : o.FL, ZN = o.ZN || .3, ZB = o.ZB || 9;
  let s = `<rect x="-200" y="-200" width="1700" height="1200" fill="${o.wall}"/>`;
  s += Q8([P8(-HW, CL, ZN), P8(HW, CL, ZN), P8(HW, CL, ZB), P8(-HW, CL, ZB)], o.ceil || '#efe9dc');
  s += Q8([P8(-HW, FL, ZN), P8(HW, FL, ZN), P8(HW, FL, ZB), P8(-HW, FL, ZB)], o.floor || '#b7a58c');
  if (o.floorLines) for (let z = ZN + .6; z < ZB; z += .9) s += Q8([P8(-HW, FL, z), P8(HW, FL, z), P8(HW, FL, z + .02), P8(-HW, FL, z + .02)], o.floorLines, 'opacity=".5"');
  if (o.boards) for (let x = -HW + .5; x < HW; x += .5) s += Q8([P8(x, FL, ZN), P8(x + .015, FL, ZN), P8(x + .015, FL, ZB), P8(x, FL, ZB)], o.boards, 'opacity=".35"');
  s += Q8([P8(-HW, CL, ZN), P8(-HW, CL, ZB), P8(-HW, FL, ZB), P8(-HW, FL, ZN)], o.sideL || o.wall);
  s += Q8([P8(HW, CL, ZN), P8(HW, CL, ZB), P8(HW, FL, ZB), P8(HW, FL, ZN)], o.sideR || o.wall);
  s += back8(-HW, HW, CL, FL, ZB, o.backC || o.wall);
  if (o.base) { s += side8(-HW, ZN, ZB, FL - .1, FL, o.base) + side8(HW, ZN, ZB, FL - .1, FL, o.base) + back8(-HW, HW, FL - .1, FL, ZB, o.base); }
  if (o.lights) for (let z = ZN + 1; z < ZB; z += 1.8) for (const x of [-HW * .45, HW * .45]) s += flat8(x - .35, x + .35, z, z + .7, CL + .001, '#fffbea');
  return s;
}
// window on a side wall with sky + a scrolling skyline; sd = -1 left wall, +1 right wall
function sideWin8(t, sd, HW, z0, z1, y0, y1, id, o = {}) {
  const pts = [P8(sd * HW, y0, z0), P8(sd * HW, y0, z1), P8(sd * HW, y1, z1), P8(sd * HW, y1, z0)];
  let s = `<clipPath id="${id}">${Q8(pts, '#000')}</clipPath><g clip-path="url(#${id})">`;
  s += Q8([P8(sd * (HW + 6), -9, z0 - 1), P8(sd * (HW + 6), -9, z1 + 30), P8(sd * (HW + 6), 6, z1 + 30), P8(sd * (HW + 6), 6, z0 - 1)], o.sky || '#bfe6ff');
  const X = sd * (HW + 4);
  for (let i = 0; i < 9; i++) { const zz = z0 - .5 + i * 1.3 + ((t * (o.drift || .05)) % 1.3), hg = 1.5 + rnd(i + 70) * 4; s += Q8([P8(X, 2.5 - hg, zz), P8(X, 2.5 - hg, zz + 1.1), P8(X, 2.5, zz + 1.1), P8(X, 2.5, zz)], ['#9fb7d6', '#b8c6e0', '#8ea7c9', '#c9d3e6'][i % 4]); }
  s += `</g>` + Q8(pts, 'none', `stroke="${o.frame || '#f4f1ea'}" stroke-width="${Math.max(3, 30 / ((z0 + z1) / 2))}" stroke-linejoin="round"`);
  // mullions
  for (let z = z0 + (z1 - z0) / 3; z < z1 - .01; z += (z1 - z0) / 3) { const a = P8(sd * HW, y0, z), b = P8(sd * HW, y1, z); s += `<path d="M${a[0]},${a[1]} L${b[0]},${b[1]}" stroke="${o.frame || '#f4f1ea'}" stroke-width="${Math.max(2, 18 / z)}"/>`; }
  return s;
}
// a soft light sweep across a wall (keeps the 1 fps frame difference up in quiet shots)
function sweep8(t, x0, x1, y0, y1, sp = 260, col = '#fff6dc', a = .16) {
  const w = x1 - x0, x = x0 + ((t * sp) % (w + 400)) - 200;
  return `<path d="M${x},${y0} l140,0 l-90,${y1 - y0} l-140,0z" fill="${col}" opacity="${a}"/>`;
}

// ---------- people ----------
// standing person on the floor at (X, Z). Returns the person options (so you can hang a pill / bubble on o.top) and svg.
function stand8(t, X, Z, hM, style, extra = {}, FL = 1.6) {
  const ft = P8(X, FL, Z), h = hM * sc8(Z);
  const o = Object.assign({ x: ft[0], y: ft[1], h }, style, extra);
  o.top = o.y - o.h * 1.16;
  return { o, svg: person(o, t) };
}
// seated: the body is lowered so the head sits at seated height; everything below cutY (a table edge, a seat) is hidden
// cutY in screen px. chair: colour of a chair back drawn behind the body (or '' for none)
// hM = person scale in metres (a grown-up is 1.5: the beanie top is then ~1.74 m). The virtual feet sit .1 m under the floor
// so the head lands at seated height (~1.15 m); the body is cut at the seat (.5 m up) or at o2.cutY (a table edge).
function seat8(t, X, Z, hM, style, extra = {}, o2 = {}) {
  const FL = o2.FL || 1.6, drop = o2.drop == null ? .1 : o2.drop;
  const ft = P8(X, FL + drop, Z), h = hM * sc8(Z);
  const o = Object.assign({ x: ft[0], y: ft[1], h }, style, extra);
  o.top = o.y - o.h * 1.16;
  const id = 'st' + Math.round(ft[0]) + '_' + Math.round(Z * 100) + (o2.id || '');
  const cut = o2.cutY != null ? o2.cutY : P8(X, FL - .5, Z)[1];
  let s = '';
  if (o2.chair) { const cw = .5 * sc8(Z), ch = .62 * sc8(Z); s += `<rect x="${o.x - cw / 2}" y="${o.y - h * .78}" width="${cw}" height="${ch}" rx="${cw * .18}" fill="${o2.chair}"/><rect x="${o.x - cw / 2}" y="${o.y - h * .78}" width="${cw}" height="${ch * .16}" rx="${cw * .18}" fill="#fff" opacity=".12"/>`; }
  s += `<clipPath id="${id}"><rect x="${o.x - h}" y="${o.y - h * 2}" width="${h * 2}" height="${cut - (o.y - h * 2)}"/></clipPath><g clip-path="url(#${id})">${person(o, t)}</g>`;
  return { o, svg: s };
}
// generic back of a head for the FG layer: hair colour, optional cap / bun, shirt colour
function backHead8(x, y, r, o = {}) {
  const shirt = o.shirt || '#5b6c8f';
  let s = `<path d="M${x - r * 1.9},${780} Q${x - r * 1.7},${y + r * .75} ${x},${y + r * .78} Q${x + r * 1.7},${y + r * .75} ${x + r * 1.9},${780}Z" fill="${shirt}"/>`;
  if (o.collar) s += `<path d="M${x - r * .7},${y + r * .78} L${x},${y + r * 1.15} L${x + r * .7},${y + r * .78}Z" fill="${o.collar}"/>`;
  s += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#headG)"/>`;
  if (o.cap) s += `<path d="M${x - r * 1.02},${y - r * .05} Q${x - r * 1},${y - r * 1.25} ${x},${y - r * 1.25} Q${x + r},${y - r * 1.25} ${x + r * 1.02},${y - r * .05}Z" fill="${o.cap}"/><rect x="${x - r * 1.05}" y="${y - r * .2}" width="${r * 2.1}" height="${r * .25}" rx="${r * .12}" fill="${o.cap2 || '#b52a35'}"/>`;
  else if (o.hairC) {
    s += `<path d="M${x - r * 1.08},${y + r * (o.long ? .75 : .2)} Q${x - r * 1.25},${y - r * 1.2} ${x},${y - r * 1.2} Q${x + r * 1.25},${y - r * 1.2} ${x + r * 1.08},${y + r * (o.long ? .75 : .2)} Q${x},${y + r * (o.long ? .95 : .35)} ${x - r * 1.08},${y + r * (o.long ? .75 : .2)}Z" fill="${o.hairC}"/>`;
    if (o.bun) s += `<circle cx="${x}" cy="${y - r * 1.25}" r="${r * .42}" fill="${o.hairC}"/>`;
  }
  s += `<path d="M${x - r * .5},${y - r * .85} Q${x},${y - r * 1.05} ${x + r * .45},${y - r * .8}" stroke="#fff" stroke-width="${r * .05}" opacity=".3" fill="none" stroke-linecap="round"/>`;
  return s;
}
// head turn for FG heads: a sliver of profile when they look round (k 0..1) — just offsets the hair highlight; cheap cue
const STYLE8 = {
  dana: { shirt: '#b9a3e3', shirt2: '#9c86c9', hair: 'bun', hairC: '#2b2030', shoe: '#fff' },
  raj: { shirt: '#4ecdc4', shirt2: '#36b0a7', hair: 'neat', hairC: '#1d1a24', shoe: '#2b2b2b' },
  lou: { shirt: '#ffb3c7', shirt2: '#f48fab', hair: 'curly', hairC: '#3b2a20', shoe: '#fff' },
  ben: { shirt: '#8d99ae', shirt2: '#6c7a92', hair: 'neat', hairC: '#9a6a3c', glasses: true, shoe: '#2b2b2b' },
  client: { shirt: '#3d4a6b', shirt2: '#2c3752', suit: true, tie: '#4ecdc4', hair: 'bob', hairC: '#c9c4d6', shoe: '#2b2b2b' },
};

// ---------- the blush ----------
// BLUSH8 = [[t0, t1], ...]: blush ramps in over .4 s from t0, holds, fades over .6 s after t1. Set it in shots.js.
let BLUSH8 = [];
function blushK(t) { let k = 0; for (const [a, b] of BLUSH8) k = Math.max(k, ioc(seg(t, a, a + .4)) * (1 - ioc(seg(t, b, b + .6)))); return k; }
function blushSVG(k, lk, hy, t) {
  if (k <= .01) return '';
  const br = 1 + .06 * Math.sin(t * 5);
  let s = `<defs><radialGradient id="bl8"><stop offset="0" stop-color="#ff6fa3" stop-opacity="1"/><stop offset=".55" stop-color="#ff4f8b" stop-opacity=".75"/><stop offset="1" stop-color="#ff4f8b" stop-opacity="0"/></radialGradient></defs>`;
  s += `<circle cx="${lk * .6}" cy="${hy + 2}" r="17" fill="#ff4f8b" opacity="${.16 * k}"/>`;
  for (const sd of [-1, 1]) {
    const cx = sd * 11.5 + lk, cy = hy + 7.4;
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${8.5 * br}" ry="${5.6 * br}" fill="url(#bl8)" opacity="${k}"/>`;
    s += `<ellipse cx="${cx}" cy="${cy}" rx="4.4" ry="2.6" fill="#ff8db6" opacity="${k}"/>`;
    for (let i = 0; i < 3; i++) { const sx = cx + (i - 1) * 2.2; s += `<path d="M${sx - .9},${cy - .6} l1.4,1.2" stroke="#fff" stroke-width=".7" opacity="${.7 * k}" stroke-linecap="round"/>`; }
  }
  // heat waves rising off the head
  for (let i = 0; i < 3; i++) {
    const ph = ((t * .9 + i / 3) % 1), x = (i - 1) * 13 + lk, y = hy - 22 - ph * 16;
    s += `<path d="M${x},${y + 8} q3,-2.7 0,-5.4 q-3,-2.7 0,-5.4" stroke="#ff8db6" stroke-width="1.7" fill="none" stroke-linecap="round" opacity="${k * Math.sin(ph * Math.PI) * .9}"/>`;
  }
  return s;
}
{ const _e8 = eyes; eyes = function (o, t, hy) { let s = _e8(o, t, hy); if (o.blushK) s += blushSVG(o.blushK, (o.look || 0) * 3, hy, t); return s; }; }

// ---------- money: BLUSH BANK ----------
// KC8 = [t, ...] deposit times (+$10 each). bal8(t) = balance shown.
let KC8 = [], BAL0 = 0;
const bal8 = t => BAL0 + 10 * KC8.filter(x => t >= x).length;
const lastKC = t => { let r = null; for (const x of KC8) if (t >= x) r = x; return r; };
const coin8 = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f" stroke="#e0a800" stroke-width="${r * .18}"/><text x="${x}" y="${y + r * .42}" ${F} font-weight="700" font-size="${r * 1.2}" text-anchor="middle" fill="#b57f00">$</text>`;
// the balance pill that floats over you's head (sc = 1 at a ~300 px tall person)
function bankPill(t, x, y, sc = 1) {
  const kc = lastKC(t), since = kc == null ? 99 : t - kc, fl = since >= 0 && since < .5;
  const s = sc * (1 + (fl ? .28 * Math.sin(Math.min(1, since / .5) * Math.PI) : 0));
  const txt = '$' + bal8(t), w = 40 + txt.length * 17;
  let g = `<g transform="translate(${x},${y}) scale(${s})" filter="url(#ds)"><rect x="${-w / 2 - 16}" y="-22" width="${w + 32}" height="44" rx="22" fill="${fl ? '#2ecc71' : '#1b1a2a'}"/>`;
  g += coin8(-w / 2 + 4, 0, 13) + `<text x="${14}" y="10" ${F} font-weight="700" font-size="28" text-anchor="middle" fill="${fl ? '#fff' : '#7dffb0'}">${txt}</text><path d="M-6,22 L0,30 L6,22Z" fill="${fl ? '#2ecc71' : '#1b1a2a'}"/></g>`;
  if (since >= 0 && since < 1.1) { const k = since / 1.1; g += `<text x="${x + 86 * sc}" y="${y - (10 + k * 46) * sc}" ${F} font-weight="700" font-size="${30 * sc}" fill="#2ecc71" stroke="#fff" stroke-width="${5 * sc}" style="paint-order:stroke" opacity="${1 - k * k}">+$10</text>`; }
  return g;
}
// KA-CHING! burst (screen space or world space), like boinkFX but money-green with coins
function kaching8(t, x, y, sc = 1) {
  const kc = lastKC(t); if (kc == null) return ''; const k = t - kc; if (k < 0 || k > .75) return '';
  const s = pop(t, kc, .22) * (k > .55 ? 1 - (k - .55) / .2 : 1) * sc;
  let r = '';
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; r += `<path d="M${Math.cos(a) * 80},${Math.sin(a) * 48} L${Math.cos(a) * (105 + k * 70)},${Math.sin(a) * (64 + k * 44)}" stroke="#7dffb0" stroke-width="5" stroke-linecap="round" opacity="${1 - k / .75}"/>`; }
  for (let i = 0; i < 5; i++) { const a = -2.6 + i * .5; r += coin8(Math.cos(a) * (70 + k * 120), Math.sin(a) * (40 + k * 90) + k * k * 160, 11); }
  return `<g transform="translate(${x},${y}) rotate(-6) scale(${s})">${r}<text x="0" y="17" ${F} font-weight="700" font-size="56" text-anchor="middle" fill="#2ecc71" stroke="#1b1a2a" stroke-width="10" stroke-linejoin="round" style="paint-order:stroke">KA-CHING!</text></g>`;
}
// the phone screen: BLUSH BANK notification (inner, for engine phone()) — k = how far it has slid in
function bankScreen(t, t0, o = {}) {
  const k = ioc(seg(t, t0, t0 + .35));
  let s = `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#2a2550"/>`;
  s += `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="url(#gloss)" opacity=".5"/>`;
  s += `<text x="0" y="-150" ${F} font-weight="600" font-size="58" text-anchor="middle" fill="#fff" opacity=".9">${o.clock || '9:31'}</text>`;
  s += `<text x="0" y="-118" ${F} font-weight="500" font-size="16" text-anchor="middle" fill="#fff" opacity=".6">Monday</text>`;
  const ny = lerp(-330, -70, k);
  s += `<g transform="translate(0,${ny})"><rect x="-106" y="-44" width="212" height="96" rx="18" fill="#fff" opacity=".96"/>`;
  s += `<circle cx="-78" cy="-16" r="15" fill="#ff4f8b"/><circle cx="-78" cy="-16" r="15" fill="url(#gloss)"/>` + coin8(-78, -16, 9);
  s += `<text x="-56" y="-10" ${F} font-weight="700" font-size="17" fill="#1b1a2a">BLUSH BANK</text><text x="94" y="-10" ${F} font-weight="500" font-size="12" text-anchor="end" fill="#8b86a3">now</text>`;
  s += `<text x="-90" y="22" ${F} font-weight="700" font-size="28" fill="#2ecc71">+$10.00</text>`;
  s += `<text x="-90" y="42" ${F} font-weight="500" font-size="15" fill="#6d6880">Reason: blush</text></g>`;
  return s;
}
// hand + phone held low (MID layer): phone() from engine at (x,y), tilted
const heldPhone8 = (x, y, s, inner, rot = -6) => phone(x, y, s, inner, { rot }) + `<circle cx="${x - 120 * s}" cy="${y + 120 * s}" r="${30 * s}" fill="${INK}"/><circle cx="${x + 118 * s}" cy="${y + 60 * s}" r="${26 * s}" fill="${INK}"/>`;

// ---------- props ----------
function mug8(x, y, s, col = '#4ecdc4') { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-14" y="-20" width="28" height="30" rx="5" fill="${col}"/><path d="M14,-12 q11,0 11,9 q0,9 -11,9" stroke="${col}" stroke-width="5" fill="none"/><rect x="-14" y="-20" width="10" height="30" rx="4" fill="#fff" opacity=".2"/></g>`; }
function steam8(x, y, t, s = 1, a = .45) { let r = ''; for (let i = 0; i < 3; i++) { const ph = (t * .7 + i / 3) % 1; r += `<path d="M${x + (i - 1) * 8 * s},${y - ph * 30 * s} q${4 * s},${-6 * s} 0,${-12 * s} q${-4 * s},${-6 * s} 0,${-12 * s}" stroke="#fff" stroke-width="${2.4 * s}" fill="none" stroke-linecap="round" opacity="${a * Math.sin(ph * Math.PI)}"/>`; } return r; }
function balloon8(x, y, r, col, t, i = 0) { const sw = Math.sin(t * 1.3 + i) * 4; return `<path d="M${x},${y + r * 1.15} q${sw},${r * .8} ${-sw * .5},${r * 1.8}" stroke="#fff" stroke-width="${r * .05}" fill="none"/><ellipse cx="${x + sw * .3}" cy="${y}" rx="${r * .85}" ry="${r}" fill="${col}"/><ellipse cx="${x - r * .3 + sw * .3}" cy="${y - r * .35}" rx="${r * .18}" ry="${r * .3}" fill="#fff" opacity=".4"/>`; }
function cake8(x, y, s, t) {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="40" rx="120" ry="22" fill="#e6e1f0"/><rect x="-95" y="-40" width="190" height="80" rx="14" fill="#ffb3c7"/><path d="M-95,-30 q24,26 47,0 q24,26 47,0 q24,26 47,0 q24,26 47,0" fill="#fff" stroke="#fff" stroke-width="8"/>`;
  for (let i = 0; i < 5; i++) { const cx = -60 + i * 30, f = 1 + .15 * Math.sin(t * 13 + i * 2); g += `<rect x="${cx - 4}" y="-78" width="8" height="38" rx="3" fill="${['#4ecdc4', '#ffd23f', '#7d9bff', '#ff7a3d', '#2ecc71'][i]}"/><ellipse cx="${cx}" cy="${-88}" rx="${5 * f}" ry="${10 * f}" fill="#ffb347"/><ellipse cx="${cx}" cy="${-86}" rx="${2.5 * f}" ry="${5 * f}" fill="#fff6a8"/>`; }
  return g + `</g>`;
}
function micStand8(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 L0,420" stroke="#2b2b38" stroke-width="10"/><path d="M0,40 L-50,-20" stroke="#2b2b38" stroke-width="8"/><rect x="-82" y="-62" width="44" height="66" rx="22" transform="rotate(-38 -60 -30)" fill="#3a3a4a"/><rect x="-82" y="-62" width="44" height="30" rx="15" transform="rotate(-38 -60 -30)" fill="#8b8ba3"/></g>`; }
function heldMic8(o) { const s = o.h / 100; return `<g transform="translate(${o.x + 12 * s},${o.y - 70 * s}) scale(${s}) rotate(-20)"><rect x="-2.5" y="0" width="5" height="16" rx="2" fill="#2b2b38"/><circle cx="0" cy="-2" r="5" fill="#8b8ba3"/></g>`; }
// spotlight cone from above (screen space), sweeping
function cone8(x, y, w, h, col, a = .18, rot = 0) { return `<path transform="rotate(${rot} ${x} ${y})" d="M${x - 14},${y} L${x + 14},${y} L${x + w / 2},${y + h} L${x - w / 2},${y + h}Z" fill="${col}" opacity="${a}"/>`; }
// disco dots
function discoDots(t, n = 40, col = ['#ff6fa3', '#7d9bff', '#ffd23f', '#4ecdc4']) { let s = ''; for (let i = 0; i < n; i++) { const x = ((rnd(i + 300) * 1500 + t * (60 + rnd(i) * 80)) % 1500) - 110, y = 40 + rnd(i + 330) * 520 + Math.sin(t * 1.3 + i) * 20; s += `<circle cx="${x}" cy="${y}" r="${3 + rnd(i + 360) * 5}" fill="${col[i % 4]}" opacity="${.35 + .35 * Math.sin(t * 3 + i)}"/>`; } return s; }
// string lights across a ceiling (screen space)
function stringLights(t, y0, sag, n = 16) { let s = `<path d="M-40,${y0} Q640,${y0 + sag} 1320,${y0}" stroke="#3b3550" stroke-width="2" fill="none"/>`; for (let i = 0; i <= n; i++) { const u = i / n, x = -40 + u * 1360, y = y0 + 4 * sag * u * (1 - u) * .5 + 8; s += `<circle cx="${x}" cy="${y}" r="7" fill="#fff1a8" opacity="${.7 + .3 * Math.sin(t * 4 + i * 1.7)}"/><circle cx="${x}" cy="${y}" r="16" fill="#fff1a8" opacity=".18"/>`; } return s; }
// thought bubble content icons (local coords about 0,0, ~ 120 px)
const ICON8 = {
  fall: (t) => { const k = (t * 1.6) % 1; return `<path d="M-50,40 h100" stroke="#8b86a3" stroke-width="4"/><path d="M-20,38 q8,-12 16,0" fill="#ffd23f" stroke="#c99a00" stroke-width="2"/><g transform="translate(10,${10 + k * 6}) rotate(${-60 - k * 30})"><circle cx="0" cy="-34" r="10" fill="#211f2e"/><path d="M0,-24 v24 M0,0 l-10,16 M0,0 l10,16 M0,-16 l-14,6 M0,-16 l14,-8" stroke="#211f2e" stroke-width="4" stroke-linecap="round" fill="none"/></g>`; },
  name: () => `<rect x="-62" y="-30" width="124" height="60" rx="10" fill="#fff" stroke="#ff4f8b" stroke-width="4"/><rect x="-62" y="-30" width="124" height="18" rx="9" fill="#ff4f8b"/><text x="0" y="-16" ${F} font-weight="700" font-size="12" text-anchor="middle" fill="#fff">HELLO, MY NAME IS</text><text x="0" y="18" ${F} font-weight="700" font-size="24" text-anchor="middle" fill="#1b1a2a">Brad?</text><path d="M-40,-2 L40,24 M40,-2 L-40,24" stroke="#ff3b5c" stroke-width="5" stroke-linecap="round" opacity=".8"/>`,
  zip: () => `<path d="M-36,-40 h72 l-6,80 h-60z" fill="#4a6fa5"/><path d="M0,-40 v52" stroke="#c9d3e6" stroke-width="5" stroke-dasharray="4 3"/><rect x="-6" y="10" width="12" height="16" rx="3" fill="#ffd23f"/><text x="46" y="-24" ${F} font-weight="700" font-size="30" fill="#ff3b5c">!</text>`,
};
