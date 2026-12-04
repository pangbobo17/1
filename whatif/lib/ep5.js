// ===== ep5.js: EP5 "What If You Could See the Bacteria Inside You?" shared art =====
// GUT CITY: a friendly cartoon city inside you (no real anatomy). Bacteria = little characters; each kind of bacteria = one lit building.
// Everything that spans shots must be timed off lines (t - at(key)), never the shot-local `lt`.

const GUT = { ink: '#1b1a2a', pink: '#ff7fb0', pink2: '#e85d97', green: '#7ed957', green2: '#5bb83a', quiet: ['#9b84cc', '#4ecdc4', '#ffd23f', '#ff9f43', '#6ec6ff', '#c9a0ff'] };
const S29_5 = 69 * PX_PER_IN / 100;                         // hero body-unit scale at full height (2.9)
const BELLY = { y: -47, r: 12.6 };                            // window centre / radius in body units (on the hoodie)

// ---------- one bacterium ----------
// kind: 'pink' (Sugar Gang, spiky), 'green' (Fiber Crew, round), 'quiet' (small capsule, any colour)
// o: s (scale), mood ('normal'|'happy'|'sad'|'cheer'|'shock'), look (-1..1), up (0..1 eyes up), wave (arm), jump (px), sq, col, hat, a, hold (svg in right hand), sign (text)
function bug(kind, x, y, t, o = {}) {
  const s = o.s || 1, a = o.a == null ? 1 : o.a; if (a <= 0) return '';
  const seed = o.seed || 0, idle = Math.sin(t * 3 + seed) * 1.5;
  const jump = o.jump || 0, mood = o.mood || 'normal';
  const [sx, sy] = o.sq || [1, 1];
  const col = o.col || (kind === 'pink' ? GUT.pink : kind === 'green' ? GUT.green : GUT.quiet[seed % GUT.quiet.length]);
  const R = kind === 'quiet' ? 15 : 22;
  let g = `<g transform="translate(${x},${y - jump + idle}) scale(${s * sx},${s * sy})" opacity="${a}">`;
  g += `<ellipse cx="0" cy="${R + 10 + jump / s}" rx="${R * .9}" ry="4" fill="#1a1030" opacity=".18"/>`;
  // legs
  g += `<path d="M-7,${R - 4} l-3,12 M7,${R - 4} l3,12" stroke="${GUT.ink}" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="-11" cy="${R + 9}" rx="5" ry="3" fill="${GUT.ink}"/><ellipse cx="11" cy="${R + 9}" rx="5" ry="3" fill="${GUT.ink}"/>`;
  // arms (behind body): left rest, right waves / holds
  const up = mood === 'cheer', w = o.wave ? Math.sin(t * 12 + seed) * 18 : 0;
  const la = up ? [-R - 10, -R - 14 + Math.sin(t * 14 + seed) * 4] : (mood === 'sad' ? [-R - 2, R + 2] : [-R - 6, 6]);
  const ra = o.hold || o.sign ? [R + 8, -R - 2] : up ? [R + 10, -R - 14 + Math.cos(t * 14 + seed) * 4] : o.wave ? [R + 12 + w * .3, -R - 6 - Math.abs(w) * .4] : (mood === 'sad' ? [R + 2, R + 2] : [R + 6, 6]);
  g += `<path d="M${-R * .7},0 Q${la[0] * .8},${la[1] * .3} ${la[0]},${la[1]} M${R * .7},0 Q${ra[0] * .8},${ra[1] * .3} ${ra[0]},${ra[1]}" stroke="${GUT.ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="${la[0]}" cy="${la[1]}" r="3.6" fill="${GUT.ink}"/><circle cx="${ra[0]}" cy="${ra[1]}" r="3.6" fill="${GUT.ink}"/>`;
  // body
  if (kind === 'pink') {
    let d = ''; for (let i = 0; i < 18; i++) { const an = i / 18 * Math.PI * 2 + t * .4 + seed, rr = i % 2 ? R * .8 : R * 1.12; d += (i ? 'L' : 'M') + (Math.cos(an) * rr).toFixed(1) + ',' + (Math.sin(an) * rr).toFixed(1); }
    g += `<path d="${d}Z" fill="${col}" stroke="${GUT.ink}" stroke-width="3" stroke-linejoin="round"/>`;
  } else if (kind === 'green') {
    g += `<circle r="${R}" fill="${col}" stroke="${GUT.ink}" stroke-width="3"/><circle cx="${-R * .35}" cy="${-R * .4}" r="${R * .22}" fill="#fff" opacity=".35"/>`;
    if (o.hat !== false) g += `<path d="M${-R * .78},${-R * .55} Q0,${-R * 1.45} ${R * .78},${-R * .55}Z" fill="#ffd23f" stroke="${GUT.ink}" stroke-width="2.6"/><rect x="${-R * .95}" y="${-R * .62}" width="${R * 1.9}" height="5" rx="2.5" fill="#f2a200" stroke="${GUT.ink}" stroke-width="2"/>`;
  } else {
    g += `<rect x="${-R * 1.25}" y="${-R * .85}" width="${R * 2.5}" height="${R * 1.7}" rx="${R * .85}" fill="${col}" stroke="${GUT.ink}" stroke-width="3"/><ellipse cx="${-R * .6}" cy="${-R * .35}" rx="${R * .3}" ry="${R * .18}" fill="#fff" opacity=".4"/>`;
  }
  // face
  const ex = R * .34, ey = kind === 'green' ? -R * .05 : -R * .15, er = R * .2, pu = o.up || 0, lk = o.look || 0;
  for (const sd of [-1, 1]) {
    if (mood === 'happy' || mood === 'cheer') g += `<path d="M${sd * ex - er},${ey + 2} Q${sd * ex},${ey - er * 1.4} ${sd * ex + er},${ey + 2}" stroke="${GUT.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    else {
      const ry = mood === 'shock' ? er * 1.35 : er * 1.15;
      g += `<ellipse cx="${sd * ex}" cy="${ey}" rx="${er}" ry="${ry}" fill="#fff" stroke="${GUT.ink}" stroke-width="1.8"/><circle cx="${sd * ex + lk * er * .45}" cy="${ey - pu * er * .5}" r="${er * .5}" fill="${GUT.ink}"/>`;
      if (mood === 'sad') g += `<path d="M${sd * ex - er},${ey - er * 1.5 + (sd > 0 ? 0 : -3)} L${sd * ex + er},${ey - er * 1.5 + (sd > 0 ? -3 : 0)}" stroke="${GUT.ink}" stroke-width="2.2" stroke-linecap="round"/>`;
    }
  }
  const my = ey + er * 1.9;
  if (mood === 'cheer' || o.open) g += `<path d="M${-R * .28},${my - 2} Q0,${my - 3} ${R * .28},${my - 2} Q${R * .22},${my + R * .38} 0,${my + R * .4} Q${-R * .22},${my + R * .38} ${-R * .28},${my - 2}Z" fill="#c7365a" stroke="${GUT.ink}" stroke-width="1.8"/>`;
  else if (mood === 'sad') g += `<path d="M${-R * .22},${my + 4} Q0,${my - 2} ${R * .22},${my + 4}" stroke="${GUT.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  else if (mood === 'shock') g += `<ellipse cx="0" cy="${my + 2}" rx="${R * .12}" ry="${R * .16}" fill="#c7365a" stroke="${GUT.ink}" stroke-width="1.6"/>`;
  else g += `<path d="M${-R * .2},${my} Q0,${my + 5} ${R * .2},${my}" stroke="${GUT.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  if (o.chew) { const c = Math.abs(Math.sin(t * 10)); g += `<ellipse cx="0" cy="${my + 1}" rx="${R * .16}" ry="${R * .06 + c * R * .1}" fill="#c7365a" stroke="${GUT.ink}" stroke-width="1.6"/>`; }
  if (o.hold) g += `<g transform="translate(${ra[0]},${ra[1]})">${o.hold}</g>`;
  if (o.sign) g += signBoard(ra[0], ra[1], o.sign, t, { col: o.signCol, s: 1 / s * (o.signS || 1) });
  return g + '</g>';
}
// a cardboard sign on a stick, held at (x,y)
function signBoard(x, y, txt, t, o = {}) {
  const s = o.s || 1, w = txt.length * 13 + 30, rot = Math.sin(t * 5 + x) * 5;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M0,10 V-48" stroke="#a0703f" stroke-width="5" stroke-linecap="round"/><rect x="${-w / 2}" y="-92" width="${w}" height="46" rx="6" fill="${o.col || '#fff6e0'}" stroke="${GUT.ink}" stroke-width="3.5"/>${label(0, -60, esc(txt), 22, 700, GUT.ink)}</g>`;
}
const LETTUCE = `<g transform="rotate(-20)"><path d="M0,0 C-14,-6 -16,-26 -2,-32 C10,-30 16,-14 6,-2Z" fill="#a8e063" stroke="${GUT.ink}" stroke-width="2.4"/><path d="M1,-2 L-3,-26 M-1,-14 l-6,-4 M-2,-20 l6,-4" stroke="#5bb83a" stroke-width="1.8" fill="none"/></g>`;

// ---------- the city ----------
// lit(i, t) -> 0..1 for building i (0 = dark). Defaults to all lit.
const GB = (() => {                                            // ~42 buildings across x -360..1640, three colour groups
  const out = []; let x = -360, i = 0;
  while (x < 1640) {
    const w = 46 + rnd(i + 300) * 50, h = 120 + rnd(i + 340) * 210, r = rnd(i + 380);
    const grp = r < .33 ? 'green' : r < .6 ? 'pink' : 'quiet';
    const col = grp === 'green' ? ['#6fcf6a', '#58b957', '#82dd7a'][i % 3] : grp === 'pink' ? ['#ff8fbd', '#f472a8', '#ffa6cb'][i % 3] : GUT.quiet[i % GUT.quiet.length];
    out.push({ i, x, w, h, grp, col, roof: Math.floor(rnd(i + 420) * 3) }); x += w + 6 + rnd(i + 460) * 8; i++;
  }
  return out;
})();
function building(b, t, k, y0) {
  // k: 0 dark .. 1 lit
  const dark = '#5a4a6e', base = k > .02 ? b.col : dark, top = y0 - b.h;
  let s = `<rect x="${b.x}" y="${top}" width="${b.w}" height="${b.h + 40}" rx="6" fill="${base}" stroke="${GUT.ink}" stroke-width="3"/>`;
  if (k < 1) s += `<rect x="${b.x}" y="${top}" width="${b.w}" height="${b.h + 40}" rx="6" fill="#2a2140" opacity="${.55 * (1 - k)}"/>`;
  if (b.roof === 0) s += `<path d="M${b.x - 2},${top + 2} L${b.x + b.w / 2},${top - 22} L${b.x + b.w + 2},${top + 2}Z" fill="${base}" stroke="${GUT.ink}" stroke-width="3" stroke-linejoin="round"/>`;
  if (b.roof === 1) s += `<circle cx="${b.x + b.w / 2}" cy="${top}" r="${b.w * .32}" fill="${base}" stroke="${GUT.ink}" stroke-width="3"/>`;
  const cols = Math.max(1, Math.floor((b.w - 10) / 16)), rows = Math.floor((b.h - 16) / 24);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const on = rnd(b.i * 31 + r * 7 + c) < .78, wx = b.x + 8 + c * ((b.w - 16) / cols) + 2, wy = top + 14 + r * 24;
    const lit = on && k > .02, fl = lit ? .75 + .25 * Math.sin(t * 2 + b.i + r + c) : 0;
    s += `<rect x="${wx}" y="${wy}" width="${(b.w - 16) / cols - 5}" height="12" rx="3" fill="${lit ? '#fff6c8' : '#3a3050'}" opacity="${lit ? Math.min(1, k * 1.4) * fl : .9}"/>`;
  }
  return s;
}
function gutCity(t, o = {}) {
  const y0 = o.ground || 560, lit = o.lit || (() => 1);
  let s = `<defs><linearGradient id="gutSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9fc0"/><stop offset=".6" stop-color="#ffc9c4"/><stop offset="1" stop-color="#ffe2cf"/></linearGradient>
  <radialGradient id="gutGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>`;
  s += `<rect x="-500" y="-400" width="2300" height="1300" fill="url(#gutSky)"/>`;
  // soft folds of the "sky" (it's inside you): big rounded arches, very pale
  for (let i = 0; i < 6; i++) { const cx = -300 + i * 380 + Math.sin(t * .3 + i) * 10; s += `<path d="M${cx - 260},${y0 - 120} Q${cx},${-260 - (i % 2) * 60} ${cx + 260},${y0 - 120}" fill="none" stroke="#ff8fb5" stroke-width="40" opacity=".22" stroke-linecap="round"/>`; }
  s += motes(t, 46, -300, -250, 1900, 760, '#fff');
  // back row (dim), then the main skyline
  for (const b of GB) s += `<g transform="translate(${b.w * .4},-60) scale(1,.9)" opacity=".45">${building(b, t, Math.min(1, lit(b.i, t) + .2), y0)}</g>`;
  for (const b of GB) s += building(b, t, lit(b.i, t), y0);
  // street
  s += `<rect x="-500" y="${y0}" width="2300" height="500" fill="#d88aa6"/><rect x="-500" y="${y0}" width="2300" height="16" fill="#c4708f"/>`;
  for (let x = -500; x < 1800; x += 140) s += `<rect x="${x + (o.roll || 0) % 140}" y="${y0 + 74}" width="70" height="8" rx="4" fill="#f4c2d2"/>`;
  return s + (o.extra || '');
}
// a crowd of bacteria on the street, deterministic layout. who(i) -> overrides per bug
function crowd(t, n, o = {}) {
  let s = ''; const list = [];
  for (let i = 0; i < n; i++) {
    const r1 = rnd(i + 700), r2 = rnd(i + 760), r3 = rnd(i + 820);
    const kind = r3 < .3 ? 'green' : r3 < .55 ? 'pink' : 'quiet';
    const x = (o.x0 == null ? -200 : o.x0) + (i + .5) / n * (o.w || 1700) + (r1 - .5) * 40, y = (o.y0 || 610) + r2 * (o.h || 90);
    list.push({ i, kind, x, y, s: (o.s || .9) * (.75 + (y - (o.y0 || 610)) / (o.h || 90) * .5), seed: i });
  }
  list.sort((a, b) => a.y - b.y);
  for (const b of list) { const ov = o.who ? o.who(b, t) : {}; s += bug(ov.kind || b.kind, b.x, b.y, t, Object.assign({ s: b.s, seed: b.seed, up: .8 }, ov)); }
  return s;
}

// ---------- the window on your hoodie ----------
// p: person object (after hero()); k: 0..1 how much the window has appeared; inner(cx,cy,r) -> svg drawn in world coords inside the glass
let _wid = 0;
function bellyPos(p) { const s = p.h / 100 * ((p.sq || [1, 1])[1]); return [p.x, p.y + (p.dy || 0) + BELLY.y * s, BELLY.r * p.h / 100]; }
function bellyWin(p, t, k, o = {}) {
  if (k <= 0) return '';
  const [cx, cy, r] = bellyPos(p), id = 'bw' + (_wid++ % 1000);
  let g = '';
  if (o.glow) g += `<circle cx="${cx}" cy="${cy}" r="${r * (1.9 + .1 * Math.sin(t * 3))}" fill="url(#gutGlow)" opacity="${o.glow * k}"/>`;
  g += `<g opacity="${k}"><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#${id})">`;
  g += `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="${o.bg || '#ffc0cf'}"/>`;
  g += o.inner ? o.inner(cx, cy, r) : miniCity(cx, cy, r, t, o);
  g += `<path d="M${cx - r * .7},${cy - r * .35} A${r * .8},${r * .8} 0 0 1 ${cx - r * .1},${cy - r * .8}" stroke="#fff" stroke-width="${r * .1}" fill="none" opacity=".55" stroke-linecap="round"/></g>`;
  g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ffd23f" stroke-width="${r * .2}"/><circle cx="${cx}" cy="${cy}" r="${r * 1.1}" fill="none" stroke="${GUT.ink}" stroke-width="${r * .06}"/>`;
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; g += `<circle cx="${cx + Math.cos(a) * r}" cy="${cy + Math.sin(a) * r}" r="${r * .055}" fill="#b38600"/>`; }
  return g + '</g>';
}
// the tiny city you see through the glass from outside
function miniCity(cx, cy, r, t, o = {}) {
  const lit = o.lit || (() => 1), tint = o.tint;
  let s = `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="${tint || '#ffb3c7'}"/>`;
  for (let j = 0; j < 9; j++) {
    const b = GB[(j * 4 + 3) % GB.length], w = r * .22, h = r * (.5 + rnd(j + 50) * .7), x = cx - r + j * r * .23, k = lit(b.i, t);
    s += `<rect x="${x}" y="${cy + r * .55 - h}" width="${w}" height="${h + r}" fill="${k > .02 ? b.col : '#5a4a6e'}" stroke="${GUT.ink}" stroke-width="${r * .03}"/>`;
    for (let q = 0; q < 3; q++) s += `<rect x="${x + w * .25}" y="${cy + r * .55 - h + r * .1 + q * r * .18}" width="${w * .5}" height="${r * .08}" fill="${k > .02 ? '#fff6c8' : '#3a3050'}" opacity="${k > .02 ? .9 : 1}"/>`;
  }
  s += `<rect x="${cx - r}" y="${cy + r * .55}" width="${2 * r}" height="${r}" fill="#d88aa6"/>`;
  const nb = o.crowd == null ? 6 : o.crowd;
  for (let j = 0; j < nb; j++) { const x = cx - r * .75 + j * r * 1.5 / Math.max(1, nb - 1), y = cy + r * .7 + Math.sin(t * 6 + j) * r * .03 - (o.jump ? Math.abs(Math.sin(t * 9 + j)) * r * .12 : 0); s += `<circle cx="${x}" cy="${y}" r="${r * .1}" fill="${[GUT.pink, GUT.green, GUT.quiet[j % 6]][j % 3]}" stroke="${GUT.ink}" stroke-width="${r * .025}"/>`; }
  return s;
}
// re-draw your arms + hands on top of the window (person() draws hands under anything drawn later)
function armsOver(p, hands) {
  const s = p.h / 100, sh = [[-15, -58], [15, -58]];
  const arm = (a, b, bend) => `<path d="M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2 + bend},${(a[1] + b[1]) / 2 + 4} ${b[0]},${b[1]}" stroke="${INK}" stroke-width="4.2" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${p.x},${p.y + (p.dy || 0)}) scale(${s})">${arm(sh[0], hands[0], -4) + arm(sh[1], hands[1], 4)}<circle cx="${hands[0][0]}" cy="${hands[0][1]}" r="3.8" fill="${INK}"/><circle cx="${hands[1][0]}" cy="${hands[1][1]}" r="3.8" fill="${INK}"/></g>`;
}

// ---------- props ----------
const DONUT = (s = 1, bite = 0) => `<g transform="scale(${s})"><ellipse cx="0" cy="0" rx="17" ry="12" fill="#e9a86a" stroke="${GUT.ink}" stroke-width="2.6"/><path d="M-15,-3 Q-10,-12 0,-12 Q12,-12 15,-3 Q8,4 0,1 Q-8,5 -15,-3Z" fill="#ff7fb0"/><ellipse cx="0" cy="-2" rx="5" ry="3" fill="#c48a52" stroke="${GUT.ink}" stroke-width="2"/><path d="M-9,-7 l3,1 M6,-8 l2,2 M10,-4 l-2,2 M-4,-9 l2,-1" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>${bite ? `<circle cx="15" cy="-6" r="6" fill="#ffe7cc"/>` : ''}</g>`;
function donutBox(x, y) {
  let s = `<path d="M${x - 70},${y} L${x - 60},${y - 30} L${x + 60},${y - 30} L${x + 70},${y}Z" fill="#fff" stroke="${GUT.ink}" stroke-width="3"/><path d="M${x - 64},${y - 30} L${x - 50},${y - 78} L${x + 50},${y - 78} L${x + 64},${y - 30}" fill="#ffe0ea" stroke="${GUT.ink}" stroke-width="3"/>`;
  s += label(x, y - 46, 'DONUTS', 15, 700, '#e85d97');
  for (let i = 0; i < 2; i++) s += `<g transform="translate(${x - 26 + i * 52},${y - 22})">${DONUT(.85)}</g>`;
  return s;
}
// little white speech bubble for a bacterium (text on screen, no voice)
function bugSay(t, t0, t1, x, y, txt, o = {}) { return bubbleW(t, t0, t1, x, y, txt, Object.assign({ fs: 22, max: 30, tail: 'left' }, o)); }
// porthole frame (screen space) — used when the camera "goes through" the window; k 0 = closed iris, 1 = fully open
function porthole(t, k, o = {}) {
  if (k >= 1.2) return '';
  const r = lerp(60, 900, ioc(clamp(k))), cx = 640, cy = 360;
  return `<path d="M-50,-50 H1330 V770 H-50Z M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0Z" fill="${o.fill || '#ff7a3d'}" fill-rule="evenodd"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ffd23f" stroke-width="${18 + r * .04}"/><circle cx="${cx}" cy="${cy}" r="${r + 14 + r * .02}" fill="none" stroke="${GUT.ink}" stroke-width="6"/>`;
}
