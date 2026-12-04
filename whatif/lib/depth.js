// ===== depth.js: three depth layers (2026-12-04, user approved the EP7 bus test) =====
// Every new shot is built from 3 layers instead of one flat strip:
//   FG  a big, cut-off shape close to the lens (back of a head + shoulder, a seat edge, a plant...) - BLURRED
//   MID the subject - SHARP
//   BG  a one-point-perspective room - slightly blurred + a thin haze, so it sits back
// Camera moves give parallax for free (FG moves ~3x faster than MID). A rack focus moves the sharp layer.
// Load after base.js / engine.js (uses person, rnd, lerp, seg, ioc). Test page: episodes/understand-babies/dof_test/.
//
// Use inside a shot function (screen-space output, return it as `screen` with noGrade false or build your own draw):
//   const f = rackFocus(t, at('k') + .5, .7, DOF.fgFocus, DOF.midFocus);   // {bB,bM,bF}
//   return depthLayers({ bg, mid, fg }, f);
// Perspective: set DPC.{x,y,f} per frame (dolly / push), then dpProj(X,Y,Z) -> screen [x,y]. Units are metres,
// eye at Y=0, Y grows downward, Z = distance from the lens.

const DPC = { x: 0, y: 0, f: 700, cx: 640, cy: 300 };
const dpProj = (X, Y, Z) => [DPC.cx + (X - DPC.x) * DPC.f / Z, DPC.cy + (Y - DPC.y) * DPC.f / Z];
const dpPoly = (pts, fill, extra = '') => `<polygon points="${pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="${fill}" ${extra}/>`;
const dpBlurDef = (id, b) => b > .05 ? `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${b.toFixed(2)}"/></filter>` : '';
const dpBlurAttr = (id, b) => b > .05 ? ` filter="url(#${id})"` : '';
// focus presets (blur in 1280x720 units)
const DOF = {
  midFocus: { bF: 10, bM: 0, bB: 2.8 },        // default: subject sharp
  fgFocus: { bF: 0, bM: 5, bB: 7 },            // the foreground object is what matters
  bgFocus: { bF: 12, bM: 4, bB: 0 },           // look past the subject
};
function rackFocus(t, t0, dur, a, b) {
  const k = ioc(seg(t, t0, t0 + dur));
  return { bF: lerp(a.bF, b.bF, k), bM: lerp(a.bM, b.bM, k), bB: lerp(a.bB, b.bB, k) };
}
function depthLayers(L, f = DOF.midFocus, o = {}) {
  const haze = o.haze == null ? .14 : o.haze;
  return `<defs>${dpBlurDef('dofB', f.bB)}${dpBlurDef('dofM', f.bM)}${dpBlurDef('dofF', f.bF)}</defs>` +
    `<g${dpBlurAttr('dofB', f.bB)}>${L.bg || ''}${haze ? `<rect width="1280" height="720" fill="${o.hazeC || '#f6f0e2'}" opacity="${haze}"/>` : ''}</g>` +
    `<g${dpBlurAttr('dofM', f.bM)}>${L.mid || ''}</g><g${dpBlurAttr('dofF', f.bF)}>${L.fg || ''}</g>`;
}
// FG parallax: screen x of something at depth z (z < 1 = in front of the subject), anchored at x0 when DPC.x = 0
const fgX = (x0, z = .75) => x0 - DPC.x * DPC.f / z;

// a full-height grab pole at (X, Z), drawn in the layer it belongs to
function dpPole(X, Z, col = '#ffd23f') {
  const a = dpProj(X, -.78, Z), w = .05 * DPC.f / Z;
  return `<rect x="${a[0] - w / 2}" y="-20" width="${w}" height="760" fill="${col}"/><rect x="${a[0] - w / 2}" y="-20" width="${w * .35}" height="760" fill="#fff" opacity=".4"/>`;
}
// a person standing on the floor at (X, Z); returns {o, svg} so you can attach props (carrier, bubbles)
function dpPerson(t, X, Z, heightM, style, extra = {}, floorY = 1.6) {
  const ft = dpProj(X, floorY, Z), h = heightM * DPC.f / Z;
  const o = Object.assign({ x: ft[0], y: ft[1], h }, style, extra);
  return { o, svg: person(o, t) };
}
// hand position (person-local units) that reaches a screen x at height hy (local), e.g. to grab a pole
const dpReach = (o, sx, hy) => [(sx - o.x) / (o.h / 100), hy];

// back of a head + shoulders, huge, for the FG layer. kind: 'you' (beanie, orange hoodie) | 'bob' (o.hair colour, o.shirt)
function backHead(x, y, r, kind = 'you', o = {}) {
  const shirt = kind === 'you' ? '#ff7a3d' : (o.shirt || '#ffd23f');
  let s = `<path d="M${x - r * 1.9},${760} Q${x - r * 1.7},${y + r * .75} ${x},${y + r * .78} Q${x + r * 1.7},${y + r * .75} ${x + r * 1.9},${760}Z" fill="${shirt}"/>`;
  if (kind === 'you') {
    s += `<path d="M${x - r * .95},${y + r * .62} Q${x},${y + r * 1.25} ${x + r * .95},${y + r * .62}" stroke="#e05a22" stroke-width="${r * .22}" fill="none" stroke-linecap="round"/>`;
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#headG)"/>`;
    s += `<path d="M${x - r * .99},${y - r * .05} Q${x - r * .95},${y - r * 1.5} ${x},${y - r * 1.52} Q${x + r * .95},${y - r * 1.5} ${x + r * .99},${y - r * .05}Z" fill="#ffc93c"/>`;
    s += `<rect x="${x - r * 1.06}" y="${y - r * .32}" width="${r * 2.12}" height="${r * .38}" rx="${r * .19}" fill="#f2a200"/>`;
    for (let i = -4; i <= 4; i++) s += `<path d="M${x + i * r * .2},${y - r * .34} v${-r * (.55 - Math.abs(i) * .06)}" stroke="#e8a800" stroke-width="${r * .05}" opacity=".6"/>`;
    s += `<circle cx="${x}" cy="${y - r * 1.62}" r="${r * .25}" fill="#ffdf73"/>`;
    s += `<path d="M${x + r * .92},${y + r * .1} A${r},${r} 0 0 1 ${x + r * .3},${y + r * .95}" stroke="#fff3cf" stroke-width="${r * .05}" fill="none" opacity=".35"/>`;
  } else {
    if (o.strap) s += `<path d="M${x - r * .7},${y + r * .8} L${x - r * .9},760" stroke="#5a5f73" stroke-width="${r * .22}"/>`;
    s += `<path d="M${x - r * 1.12},${y + r * .7} Q${x - r * 1.3},${y - r * 1.15} ${x},${y - r * 1.18} Q${x + r * 1.3},${y - r * 1.15} ${x + r * 1.12},${y + r * .7} Q${x},${y + r * .95} ${x - r * 1.12},${y + r * .7}Z" fill="${o.hairC || '#ff7fb0'}"/>`;
    s += `<path d="M${x - r * .5},${y - r * .85} Q${x},${y - r * 1.05} ${x + r * .45},${y - r * .8}" stroke="#fff" stroke-width="${r * .06}" opacity=".4" fill="none" stroke-linecap="round"/>`;
  }
  return s;
}

// ---------- one-point-perspective bus interior (EP7 cold open; EP6 busInside is the flat version) ----------
// dir: +1 city comes toward us, -1 goes away (reverse shot). pas = { id, list: [{ z: row, x, st: personStyle }] }, rows 3.7/5.4/7.1/8.8
function busPersp(t, dir, pas = { id: '', list: [] }) {
  const HW = 1.25, CL = -0.78, FL = 1.6, ZN = 0.35, ZB = 10.5, WT = -0.5, WB = 0.32, P = dpProj, Q = dpPoly;
  let s = '';
  s += Q([P(-HW, CL, ZN), P(HW, CL, ZN), P(HW, CL, ZB), P(-HW, CL, ZB)], '#d8d1bd');
  s += Q([P(-HW, FL, ZN), P(HW, FL, ZN), P(HW, FL, ZB), P(-HW, FL, ZB)], '#7d8597');
  s += Q([P(-.38, FL, ZN), P(.38, FL, ZN), P(.38, FL, ZB), P(-.38, FL, ZB)], '#6f7789');
  for (let z = 1; z < ZB; z += .8) s += Q([P(-.38, FL, z), P(.38, FL, z), P(.38, FL, z + .05), P(-.38, FL, z + .05)], '#646b7c');
  for (const sd of [-1, 1]) {
    s += Q([P(sd * HW, CL, ZN), P(sd * HW, CL, ZB), P(sd * HW, FL, ZB), P(sd * HW, FL, ZN)], sd < 0 ? '#e6e0cf' : '#ddd6c3');
    s += Q([P(sd * HW, WB, ZN), P(sd * HW, WB, ZB), P(sd * HW, FL, ZB), P(sd * HW, FL, ZN)], sd < 0 ? '#cfc7b2' : '#c6bea8');
  }
  s += Q([P(-HW, CL, ZB), P(HW, CL, ZB), P(HW, FL, ZB), P(-HW, FL, ZB)], '#e2dccb');
  const r0 = P(-.85, WT, ZB), r1 = P(.85, WB, ZB);
  s += `<rect x="${r0[0]}" y="${r0[1]}" width="${r1[0] - r0[0]}" height="${r1[1] - r0[1]}" fill="#bfe6ff" stroke="#b9b1a0" stroke-width="3"/>`;
  s += `<rect x="${r0[0]}" y="${(r0[1] + r1[1]) / 2 + 6}" width="${r1[0] - r0[0]}" height="${(r1[1] - r0[1]) / 2 - 6}" fill="#9aa3b5"/>`;
  for (const sd of [-1, 1]) {
    const id = 'bpw' + (sd < 0 ? 'L' : 'R') + (pas.id || '');
    let cp = '', frames = '';
    for (let z = ZN + .2; z < ZB - .2; z += 1.75) {
      const q = [P(sd * HW, WT, z + .14), P(sd * HW, WT, z + 1.6), P(sd * HW, WB, z + 1.6), P(sd * HW, WB, z + .14)];
      cp += Q(q, '#000'); frames += Q(q, 'none', `stroke="#b9b1a0" stroke-width="${Math.max(2, 12 / z)}" stroke-linejoin="round"`);
    }
    s += `<clipPath id="${id}">${cp}</clipPath><g clip-path="url(#${id})">`;
    s += Q([P(sd * 6, -6, ZN), P(sd * 6, -6, ZB + 30), P(sd * 6, 3, ZB + 30), P(sd * 6, 3, ZN)], '#bfe6ff');
    const Xo = sd * 4.3, per = 26, sp = 3.2 * dir, bl = [];
    for (let i = 0; i < 12; i++) bl.push([((i * 2.2 - t * sp) % per + per) % per + .4, 4 + rnd(i * 3 + (sd > 0 ? 50 : 0)) * 9, ['#f6c28b', '#8ec5e8', '#ef8f7a', '#b9a3e3'][i % 4]]);
    bl.sort((a, b) => b[0] - a[0]);
    for (const [z0, hg, c] of bl) {
      s += Q([P(Xo, 2.4 - hg, z0), P(Xo, 2.4 - hg, z0 + 1.9), P(Xo, 2.4, z0 + 1.9), P(Xo, 2.4, z0)], c);
      for (let wy = 2.4 - hg + .6; wy < 1.9; wy += 1.1) s += Q([P(Xo, wy, z0 + .3), P(Xo, wy, z0 + .8), P(Xo, wy + .45, z0 + .8), P(Xo, wy + .45, z0 + .3)], '#fff7e6');
    }
    s += `</g>` + frames;
    if (sd > 0) for (let z = 1.2; z < 7; z += 1.75) s += Q([P(HW, WT, z + .2), P(HW, WT, z + 1.5), P(-.2, FL, z + 2.2), P(-.2, FL, z + .7)], '#fff6d6', 'opacity=".13" filter="url(#blur6)"');
  }
  for (const sd of [-1, 1]) for (let z = .9; z < ZB; z += 1.6) s += Q([P(sd * .3, CL, z), P(sd * .48, CL, z), P(sd * .48, CL, z + 1.1), P(sd * .3, CL, z + 1.1)], '#fffbe8');
  for (const sd of [-1, 1]) {
    s += Q([P(sd * .78, -.6, ZN), P(sd * .78, -.6, ZB), P(sd * .78, -.57, ZB), P(sd * .78, -.57, ZN)], '#9aa3b5');
    for (let z = .8; z < ZB; z += .55) { const a = P(sd * .78, -.58, z), b = P(sd * .78, -.42, z), r = .05 * DPC.f / z; s += `<path d="M${a[0]},${a[1]} L${b[0]},${b[1]}" stroke="#9aa3b5" stroke-width="${Math.max(1, 8 / z)}"/><ellipse cx="${b[0]}" cy="${b[1] + r}" rx="${r * .8}" ry="${r}" fill="none" stroke="#9aa3b5" stroke-width="${Math.max(1, 8 / z)}"/>`; }
  }
  for (const zr of [8.8, 7.1, 5.4, 3.7]) {
    for (const p of pas.list.filter(p => p.z === zr)) { const zp = zr + .35, hp = 1.6 * DPC.f / zp, hd = P(p.x, .2, zp); s += person(Object.assign({ x: hd[0], y: hd[1] + .83 * hp, h: hp }, p.st), t); }
    for (const sd of [-1, 1]) {
      const a = P(sd < 0 ? -HW + .06 : .42, .5, zr), b = P(sd < 0 ? -.42 : HW - .06, FL, zr), rr = .08 * DPC.f / zr;
      s += `<rect x="${a[0]}" y="${a[1]}" width="${b[0] - a[0]}" height="${b[1] - a[1]}" rx="${rr}" fill="#4f6db8"/><rect x="${a[0]}" y="${a[1]}" width="${b[0] - a[0]}" height="${.12 * DPC.f / zr}" rx="${rr}" fill="#6d8ad0"/>`;
    }
    for (const sd of [-1, 1]) { const zp = zr - .5, a = P(sd * .55, CL, zp), b = P(sd * .55, FL, zp), w = .045 * DPC.f / zp; s += `<rect x="${a[0] - w / 2}" y="${a[1]}" width="${w}" height="${b[1] - a[1]}" fill="#ffd23f"/><rect x="${a[0] - w / 2}" y="${a[1]}" width="${w * .35}" height="${b[1] - a[1]}" fill="#fff" opacity=".35"/>`; }
  }
  return s;
}
