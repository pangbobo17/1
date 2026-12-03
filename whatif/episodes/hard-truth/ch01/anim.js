// "What if you shrank 1 inch every time you lied?" — 30s hook test.
// Deterministic: window.draw(t) renders frame at time t (seconds).
const W = 1280, H = 720, GROUND = 600, PX_PER_IN = 290 / 69;
const INK = '#17151f';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ioc = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const outBack = k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const pop = (t, t0, d = .28) => t < t0 ? 0 : outBack(clamp((t - t0) / d));
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

// ---------------- timeline ----------------
const DROPS = [7.45, 12.15, 16.65, 22.45, 22.7, 23.15, 23.4, 23.85, 24.1, 24.55, 24.8].map(R);
const inchesSmooth = t => 69 - DROPS.reduce((s, d) => s + ioc(seg(t, d, d + .3)), 0);
const inchesShown = t => 69 - DROPS.filter(d => t >= d).length;
const lastDrop = t => { let r = -9; for (const d of DROPS) if (t >= d) r = d; return r; };
const fmt = i => `${Math.floor(i / 12)}'${i % 12}"`;
function squash(t) {
  const d = lastDrop(t), k = (t - d) / .45;
  if (k < 0 || k > 1) return [1, 1];
  const w = Math.sin(k * Math.PI * 2.5) * (1 - k);
  return [1 + .13 * w, 1 - .2 * w];
}
function shake(t) {
  const d = lastDrop(t), k = t - d;
  if (k < 0 || k > .25) return [0, 0];
  const a = 6 * (1 - k / .25);
  return [Math.sin(k * 90) * a, Math.cos(k * 70) * a];
}
// voice-over windows (start, dur) — used for talk-bob
const VO = window.TALK || { narr: [], hero: [[6.75, .42], [11.3, .62], [15.9, .58]], mom: [[4.6, 1.6]], boss: [[9.3, 1.5]], friend: [[13.8, 1.5]] };
const talking = (who, t) => (VO[who] || []).some(([a, d]) => t >= a && t <= a + d);

// ---------------- defs ----------------
const DEFS = `<defs>
<radialGradient id="headG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#4b4763"/><stop offset=".55" stop-color="#211f2e"/><stop offset="1" stop-color="#121019"/></radialGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb8f5"/><stop offset=".7" stop-color="#bfe6ff"/><stop offset="1" stop-color="#e8f6ff"/></linearGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a1030" stop-opacity=".38"/></radialGradient>
<radialGradient id="warm" cx=".5" cy=".2" r=".7"><stop offset="0" stop-color="#ffd89a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd89a" stop-opacity="0"/></radialGradient>
<radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff1c4" stop-opacity=".85"/><stop offset="1" stop-color="#fff1c4" stop-opacity="0"/></radialGradient>
<linearGradient id="shade" x1="0" y1="0" x2="1" y2="0"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
<linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="ds" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#1a1030" flood-opacity=".28"/></filter>
<filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
</defs>`;

// ---------------- character ----------------
function person(o, t) {
  const s = o.h / 100, [sx, sy] = o.sq || [1, 1];
  const bob = o.talk ? Math.sin(t * 24) * 1.3 : Math.sin(t * 2.2 + o.x) * .5;
  const p = o.walk != null ? o.walk : null;
  let out = `<g transform="translate(${o.x},${o.y}) scale(${(o.flip ? -1 : 1) * s * sx},${s * sy})">`;
  out += `<ellipse cx="0" cy="0" rx="24" ry="4" fill="#1a1030" opacity=".2"/>`;
  // legs
  const legs = [-6, 6].map((lx, i) => {
    let fx = lx, fy = -1, kx = lx;
    if (p != null) { const ph = p + i * Math.PI; fx = lx + Math.sin(ph) * 11; fy = -1 - Math.max(0, Math.cos(ph)) * 5; kx = lx + Math.sin(ph) * 6 + 3; }
    return { fx, fy, kx };
  });
  const by = (p != null ? -Math.abs(Math.cos(p)) * 2 : 0) + bob;
  for (const L of legs) {
    const hx = L === legs[0] ? -6 : 6;
    out += `<path d="M${hx},${-32 + by} Q${L.kx},${-16} ${L.fx},${L.fy - 2}" stroke="${INK}" stroke-width="4.6" fill="none" stroke-linecap="round"/>`;
    out += `<ellipse cx="${L.fx + (o.flip ? -1.5 : 1.5)}" cy="${L.fy - 1.5}" rx="6.4" ry="3.6" fill="${o.shoe || '#f4f4f4'}" stroke="${INK}" stroke-width="1.2"/>`;
  }
  out += `<g transform="translate(0,${by})">`;
  // arms (behind torso for down)
  const sh = [[-15, -58], [15, -58]];
  let hands;
  const sw = p != null ? Math.sin(p) * 7 : Math.sin(t * 2 + o.x) * 1;
  switch (o.arms) {
    case 'up': hands = [[-27, -88 + Math.sin(t * 30) * 2], [27, -88 + Math.cos(t * 30) * 2]]; break;
    case 'hips': hands = [[-21, -40], [21, -40]]; break;
    case 'phone': hands = [[-19 - sw, -36], [9, -66]]; break;
    case 'point': hands = [[-19, -36], [34, -62]]; break;
    case 'thumb': hands = [[-19, -36], [24, -60]]; break;
    case 'heart': hands = [[-16, -76], [16, -76]]; break;
    default: hands = [[-19 - sw, -35], [19 + sw, -35]];
  }
  const arm = (a, b, bend) => `<path d="M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2 + bend},${(a[1] + b[1]) / 2 + 4} ${b[0]},${b[1]}" stroke="${INK}" stroke-width="4.2" fill="none" stroke-linecap="round"/>`;
  out += arm(sh[0], hands[0], -4) + arm(sh[1], hands[1], 4);
  // torso
  const torso = 'M-13,-65 Q-18,-64 -18,-56 L-17,-33 Q-17,-29 -13,-29 L13,-29 Q17,-29 17,-33 L18,-56 Q18,-64 13,-65 Z';
  out += `<path d="${torso}" fill="${o.shirt}"/>`;
  if (o.suit) {
    out += `<path d="M-6,-65 L0,-52 L6,-65 Z" fill="#fff"/><path d="M-2,-60 L2,-60 L3,-42 L0,-38 L-3,-42Z" fill="${o.tie}"/>`;
    out += `<path d="M-6,-65 L0,-50 L-9,-52Z M6,-65 L0,-50 L9,-52Z" fill="${o.shirt2}"/>`;
  } else {
    out += `<rect x="-17" y="-34" width="34" height="5" rx="2.5" fill="${o.shirt2}"/>`;
    if (o.hoodie) out += `<path d="M-10,-65 Q0,-58 10,-65" stroke="${o.shirt2}" stroke-width="3" fill="none"/><path d="M-4,-61 v9 M4,-61 v9" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><rect x="-9" y="-46" width="18" height="8" rx="3" fill="${o.shirt2}" opacity=".7"/>`;
    if (o.apron) out += `<path d="M-11,-58 L11,-58 L13,-29 L-13,-29Z" fill="#fff8ec"/><path d="M-11,-58 Q0,-66 11,-58" stroke="#fff8ec" stroke-width="1.6" fill="none"/>`;
  }
  out += `<path d="${torso}" fill="url(#shade)"/><path d="${torso}" fill="url(#gloss)"/>`;
  // hands
  for (const hd of hands) out += `<circle cx="${hd[0]}" cy="${hd[1]}" r="3.8" fill="${INK}"/>`;
  if (o.arms === 'phone') out += `<rect x="6" y="-76" width="7" height="12" rx="1.6" fill="#2b2f45" stroke="#9fd3ff" stroke-width=".8"/>`;
  if (o.arms === 'thumb') out += `<rect x="22.6" y="-67" width="3" height="6" rx="1.5" fill="${INK}"/>`;
  // head
  const hy = -83;
  if (o.hair === 'bob') out += `<path d="M-21,${hy + 14} Q-25,${hy - 20} 0,${hy - 22} Q25,${hy - 20} 21,${hy + 14} Q16,${hy + 17} 15,${hy + 10} L-15,${hy + 10} Q-16,${hy + 17} -21,${hy + 14}Z" fill="${o.hairC}"/>`;
  out += `<circle cx="0" cy="${hy}" r="18.5" fill="url(#headG)"/>`;
  out += `<ellipse cx="-7" cy="${hy - 9}" rx="5.5" ry="3" fill="#fff" opacity=".13" transform="rotate(-30 -7 ${hy - 9})"/>`;
  out += eyes(o, t, hy);
  if (o.hair === 'beanie') out += `<path d="M-18.2,${hy - 9} Q-17,${hy - 27} 0,${hy - 27.5} Q17,${hy - 27} 18.2,${hy - 9} Z" fill="#ffc93c"/><rect x="-19.5" y="${hy - 14}" width="39" height="7" rx="3.5" fill="#f2a200"/><circle cx="0" cy="${hy - 29}" r="4.5" fill="#ffdf73"/><path d="M-11,${hy - 16} v-5 M-5.5,${hy - 16} v-7 M0,${hy - 16} v-8 M5.5,${hy - 16} v-7 M11,${hy - 16} v-5" stroke="#e8a800" stroke-width="1.1" opacity=".6"/>`;
  if (o.hair === 'bun') out += `<path d="M-18.5,${hy - 2} Q-19,${hy - 21} 0,${hy - 21} Q19,${hy - 21} 18.5,${hy - 2} Q12,${hy - 12} 0,${hy - 13} Q-12,${hy - 12} -18.5,${hy - 2}Z" fill="${o.hairC}"/><circle cx="0" cy="${hy - 24}" r="8" fill="${o.hairC}"/>`;
  if (o.hair === 'bob') out += `<path d="M-19,${hy - 2} Q-20,${hy - 22} 0,${hy - 22} Q20,${hy - 22} 19,${hy - 2} Q10,${hy - 9} 2,${hy - 8} Q-8,${hy - 7} -19,${hy - 2}Z" fill="${o.hairC}"/><path d="M-12,${hy - 17} Q-4,${hy - 21} 6,${hy - 18}" stroke="#fff" stroke-width="1.6" opacity=".45" fill="none" stroke-linecap="round"/>`;
  if (o.hair === 'neat') out += `<path d="M-18.5,${hy - 3} Q-19,${hy - 21} 0,${hy - 21} Q19,${hy - 21} 18.5,${hy - 3} Q14,${hy - 14} -2,${hy - 14} Q-14,${hy - 13} -18.5,${hy - 3}Z" fill="${o.hairC}"/>`;
  if (o.hair === 'cap') out += `<path d="M-18.6,${hy - 5} Q-18,${hy - 24} 0,${hy - 24} Q18,${hy - 24} 18.6,${hy - 5} Q0,${hy - 9} -18.6,${hy - 5}Z" fill="${o.hairC}"/><path d="M-17,${hy - 9} Q-29,${hy - 10} -31,${hy - 4} Q-24,${hy - 2} -16,${hy - 5}Z" fill="${o.hairC2 || o.hairC}"/><circle cx="0" cy="${hy - 24}" r="2.2" fill="${o.hairC2 || o.hairC}"/><path d="M-6,${hy - 22} Q-2,${hy - 13} -4,${hy - 7}" stroke="#fff" stroke-width="1.2" opacity=".35" fill="none"/>`;
  if (o.hair === 'curly') { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * .1125); out += `<circle cx="${Math.cos(a) * 18}" cy="${hy - 2 + Math.sin(a) * 18}" r="8" fill="${o.hairC}"/>`; } out += `<rect x="-19" y="${hy - 11}" width="38" height="5" rx="2.5" fill="${o.band || '#ff4d6d'}"/>`; }
  if (o.collar) out += `<path d="M-8,-65 L-1,-58 L-5,-56Z M8,-65 L1,-58 L5,-56Z" fill="${o.shirt2}"/>`;
  if (o.sticks) out += `<path d="M-19,-35 L-30,-62 M19,-35 L32,-60" stroke="#e8c08a" stroke-width="2.4" stroke-linecap="round"/>`;
  if (o.glasses) out += `<g fill="none" stroke="#e9e3d6" stroke-width="1.5"><rect x="-13" y="${hy - 6}" width="12" height="11" rx="3"/><rect x="1" y="${hy - 6}" width="12" height="11" rx="3"/><path d="M-1,${hy - 1} h2"/></g>`;
  if (o.sweat) out += `<path d="M22,${hy - 12} Q25,${hy - 6} 22,${hy - 3} Q19,${hy - 6} 22,${hy - 12}Z" fill="#7fd0ff" stroke="#fff" stroke-width=".8"/>`;
  out += `</g></g>`;
  return out;
}
function eyes(o, t, hy) {
  const lk = (o.look || 0) * 3, m = o.mood || 'normal';
  const blink = ((t * 1000 + o.x * 37) % 3900) < 110 ? .1 : 1;
  let s = '';
  for (const side of [-1, 1]) {
    const ex = side * 6.8 + lk, ey = hy + 1;
    if (m === 'happy') s += `<path d="M${ex - 4},${ey + 1.5} Q${ex},${ey - 5} ${ex + 4},${ey + 1.5}" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
    else if (m === 'hearts') { const sc = 1 + Math.sin(t * 12) * .08; s += `<path transform="translate(${ex},${ey}) scale(${sc})" d="M0,4 C-7,-1 -5,-7 0,-3.5 C5,-7 7,-1 0,4Z" fill="#ff6fa3" stroke="#fff" stroke-width=".8"/>`; }
    else if (m === 'squint') s += `<path d="M${ex - 4.2},${ey - 1} L${ex + 4.2},${ey - 1 - side * 1.5} Q${ex + 4},${ey + 3} ${ex},${ey + 3} Q${ex - 4},${ey + 3} ${ex - 4.2},${ey - 1}Z" fill="#fff"/>`;
    else if (m === 'worried') s += `<path d="M${ex - 4},${ey - 3 - side * 2.2} L${ex + 4},${ey - 3 + side * 2.2} Q${ex + 4.6},${ey + 5.5} ${ex},${ey + 6} Q${ex - 4.6},${ey + 5.5} ${ex - 4},${ey - 3 - side * 2.2}Z" fill="#fff"/>`;
    else if (m === 'shock') s += `<ellipse cx="${ex + side * .6}" cy="${ey - 1}" rx="5" ry="${7.6 * blink}" fill="#fff"/>`;
    else s += `<ellipse cx="${ex}" cy="${ey}" rx="4.2" ry="${6.4 * blink}" fill="#fff"/>`;
  }
  return s;
}

// hero defaults
function hero(t, x, extra = {}) {
  const h = inchesSmooth(t) * PX_PER_IN;
  const d = lastDrop(t), since = t - d;
  let mood = 'normal';
  if (since >= 0 && since < .7) mood = 'shock'; else if (since >= .7 && since < 2.2) mood = 'worried';
  return Object.assign({ x, y: GROUND, h, shirt: '#ff7a3d', shirt2: '#e05a22', hoodie: true, hair: 'beanie', shoe: '#fff', sq: squash(t), talk: talking('hero', t), mood }, extra);
}
function counter(t, x, headY, z = 1) {
  const shown = inchesShown(t), since = t - lastDrop(t);
  const flash = since >= 0 && since < .45;
  const s = (1 + (flash ? .25 * (1 - since / .45) : 0)) / z;
  let g = `<g transform="translate(${x},${headY - 34 / z}) scale(${s})" filter="url(#ds)">`;
  g += `<rect x="-46" y="-21" width="92" height="42" rx="21" fill="${flash ? '#ff3b5c' : '#fff'}"/>`;
  g += `<path d="M-6,21 L0,29 L6,21Z" fill="${flash ? '#ff3b5c' : '#fff'}"/>`;
  g += `<text x="0" y="9" font-family="Fredoka" font-weight="700" font-size="26" text-anchor="middle" fill="${flash ? '#fff' : '#1b1a2a'}">${fmt(shown)}</text></g>`;
  if (flash) { const k = since / .45; g += `<text x="${x + 62 / z}" y="${headY - (34 + k * 30) / z}" font-family="Fredoka" font-weight="700" font-size="${22 / z}" fill="#ff3b5c" opacity="${1 - k}" stroke="#fff" stroke-width="${4 / z}" style="paint-order:stroke">−1 in</text>`; }
  return g;
}
function bubble(t, t0, t1, x, y, text, tail = 'left', z = 1) {
  if (t < t0 || t > t1 + .15) return '';
  const k = pop(t, t0) * (t > t1 ? 1 - (t - t1) / .15 : 1);
  const w = text.length * 13.5 + 44, hh = 54;
  const tx = tail === 'left' ? -w / 2 + 26 : w / 2 - 26;
  return `<g transform="translate(${x},${y}) scale(${k / z})" filter="url(#ds)"><rect x="${-w / 2}" y="${-hh}" width="${w}" height="${hh}" rx="22" fill="#fff"/><path d="M${tx - 9},-2 L${tx + (tail === 'left' ? -12 : 12)},16 L${tx + 9},-2Z" fill="#fff"/><text x="0" y="${-hh / 2 + 9}" font-family="Fredoka" font-weight="600" font-size="25" text-anchor="middle" fill="#1b1a2a">${text}</text></g>`;
}
function boink(t) {
  const d = lastDrop(t), k = t - d;
  if (k < 0 || k > .6) return '';
  const s = pop(t, d, .2) * (k > .45 ? 1 - (k - .45) / .15 : 1);
  const word = 'BOINK!';
  let rays = '';
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; rays += `<path d="M${Math.cos(a) * 70},${Math.sin(a) * 45} L${Math.cos(a) * (95 + k * 60)},${Math.sin(a) * (60 + k * 40)}" stroke="#ffd23f" stroke-width="5" stroke-linecap="round" opacity="${1 - k / .6}"/>`; }
  return `<g transform="translate(${W * .5 + 360},${130}) rotate(-8) scale(${s})">${rays}<text x="0" y="16" font-family="Fredoka" font-weight="700" font-size="58" text-anchor="middle" fill="#ffd23f" stroke="#1b1a2a" stroke-width="10" stroke-linejoin="round" style="paint-order:stroke">${word}</text></g>`;
}

// ---------------- backgrounds ----------------
function street(t, x0 = -700, x1 = 2600) {
  let s = `<rect x="${x0}" y="-400" width="${x1 - x0}" height="1400" fill="url(#sky)"/>`;
  s += `<circle cx="1050" cy="60" r="160" fill="#fff6d0" opacity=".55" filter="url(#blur6)"/>`;
  for (let i = 0; i < 7; i++) { const cx = ((rnd(i) * 3000 + t * (8 + i * 2)) % 3300) - 800, cy = 40 + rnd(i + 9) * 140, sc = .7 + rnd(i + 3) * .6; s += `<g transform="translate(${cx},${cy}) scale(${sc})" opacity=".95"><ellipse cx="0" cy="0" rx="60" ry="22" fill="#fff"/><circle cx="-22" cy="-12" r="24" fill="#fff"/><circle cx="14" cy="-18" r="30" fill="#fff"/></g>`; }
  // back skyline
  for (let x = x0, i = 0; x < x1; i++) { const w = 80 + rnd(i + 50) * 90, h = 220 + rnd(i + 70) * 260; s += `<rect x="${x}" y="${560 - h}" width="${w}" height="${h}" fill="#a9cdea"/>`; for (let wy = 560 - h + 18; wy < 540; wy += 28) for (let wx = x + 12; wx < x + w - 14; wx += 22) s += `<rect x="${wx}" y="${wy}" width="9" height="13" fill="#c6e1f5"/>`; x += w + 6; }
  // front buildings
  const cols = [['#f6c28b', '#e9a86a'], ['#ef8f7a', '#d9705c'], ['#8ec5e8', '#6eaad3'], ['#f3dd8a', '#e2c463'], ['#b9a3e3', '#9b84cc'], ['#9fd8b8', '#7cc29b']];
  for (let x = x0, i = 0; x < x1; i++) {
    const w = 170 + rnd(i + 5) * 120, h = 200 + rnd(i + 15) * 170, c = cols[Math.floor(rnd(i + 25) * cols.length)];
    s += `<rect x="${x}" y="${560 - h}" width="${w}" height="${h}" fill="${c[0]}"/><rect x="${x + w - 18}" y="${560 - h}" width="18" height="${h}" fill="${c[1]}"/><rect x="${x - 6}" y="${560 - h - 12}" width="${w + 12}" height="14" rx="3" fill="${c[1]}"/>`;
    for (let wy = 560 - h + 26; wy < 470; wy += 52) for (let wx = x + 22; wx < x + w - 50; wx += 46) s += `<rect x="${wx}" y="${wy}" width="26" height="32" rx="4" fill="#fff7e6"/><rect x="${wx}" y="${wy}" width="26" height="32" rx="4" fill="#7fb7e6" opacity=".55"/><rect x="${wx - 3}" y="${wy + 30}" width="32" height="5" rx="2" fill="${c[1]}"/>`;
    if (rnd(i + 99) > .4) { const ac = ['#ff6b6b', '#4ecdc4', '#ffb347'][i % 3]; s += `<rect x="${x + 16}" y="${490}" width="${w - 40}" height="70" fill="#3a3550" opacity=".85"/><rect x="${x + 20}" y="${494}" width="${w - 48}" height="62" fill="#ffe7b0" opacity=".5"/>`; for (let k = 0; k < (w - 30) / 22; k++) s += `<path d="M${x + 10 + k * 22},478 h22 v14 q-11,9 -22,0Z" fill="${k % 2 ? '#fff' : ac}"/>`; }
    x += w + 4;
  }
  // trees
  for (let i = 0; i < 12; i++) { const tx = x0 + 200 + i * 290 + rnd(i + 200) * 60; s += `<rect x="${tx - 5}" y="500" width="10" height="62" rx="4" fill="#7a5236"/><circle cx="${tx}" cy="478" r="40" fill="#5dbb63"/><circle cx="${tx - 18}" cy="490" r="26" fill="#4fa956"/><circle cx="${tx + 12}" cy="462" r="20" fill="#7fd385" opacity=".8"/>`; }
  s += `<rect x="${x0}" y="560" width="${x1 - x0}" height="100" fill="#efe5d6"/>`;
  for (let x = x0; x < x1; x += 80) s += `<path d="M${x},560 v100" stroke="#dccfbb" stroke-width="2"/>`;
  s += `<rect x="${x0}" y="660" width="${x1 - x0}" height="12" fill="#cfc2ae"/><rect x="${x0}" y="672" width="${x1 - x0}" height="400" fill="#4b4f5d"/>`;
  for (let x = x0; x < x1; x += 140) s += `<rect x="${x}" y="760" width="70" height="8" rx="4" fill="#f5e7a1"/>`;
  return s;
}
function kitchen(t) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#ffe7cc"/>`;
  for (let x = -400; x < 1700; x += 60) s += `<rect x="${x}" y="-300" width="26" height="900" fill="#ffdcb8" opacity=".5"/>`;
  s += `<rect x="760" y="140" width="300" height="230" rx="10" fill="#7dc7f2"/><circle cx="980" cy="210" r="40" fill="#fff2b3"/><rect x="760" y="140" width="300" height="230" rx="10" fill="none" stroke="#fff" stroke-width="14"/><path d="M910,140 v230 M760,255 h300" stroke="#fff" stroke-width="10"/><rect x="745" y="368" width="330" height="14" rx="5" fill="#f3d2ae"/>`;
  s += `<rect x="20" y="140" width="460" height="150" rx="8" fill="#4fb5a5"/><path d="M250,140 v150" stroke="#3f9a8b" stroke-width="5"/><circle cx="230" cy="215" r="5" fill="#2f7d70"/><circle cx="270" cy="215" r="5" fill="#2f7d70"/>`;
  s += `<rect x="20" y="430" width="460" height="170" fill="#4fb5a5"/><rect x="10" y="416" width="480" height="18" rx="5" fill="#f7f3ec"/><path d="M175,430 v170 M325,430 v170" stroke="#3f9a8b" stroke-width="5"/>`;
  s += `<rect x="120" y="386" width="110" height="32" rx="8" fill="#5a5f73"/><rect x="112" y="380" width="126" height="10" rx="5" fill="#6d7389"/>`;
  for (let i = 0; i < 3; i++) { const ph = t * 2 + i * 2; s += `<path d="M${150 + i * 25},372 q-8,-14 0,-28 q8,-14 0,-28" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity="${.35 + .25 * Math.sin(ph)}" transform="translate(0,${-((t * 20 + i * 10) % 20)})"/>`; }
  s += `<path d="M560,-300 V70" stroke="#3a3550" stroke-width="4"/><circle cx="560" cy="130" r="170" fill="url(#lamp)"/><path d="M520,110 Q560,50 600,110Z" fill="#ff8c5a"/><ellipse cx="560" cy="112" rx="14" ry="5" fill="#fff4c4"/>`;
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#d9a77a"/>`;
  for (let y = 600; y < 1000; y += 34) s += `<path d="M-400,${y} H1700" stroke="#c48f62" stroke-width="2"/>`;
  return s;
}
function kitchenFront() {
  return `<rect x="610" y="480" width="250" height="16" rx="6" fill="#f08a5d"/><rect x="630" y="496" width="10" height="104" fill="#c96b42"/><rect x="830" y="496" width="10" height="104" fill="#c96b42"/><ellipse cx="700" cy="478" rx="38" ry="8" fill="#fff"/><rect x="680" y="458" width="40" height="18" rx="6" fill="#e9b36b"/><rect x="780" y="448" width="26" height="32" rx="6" fill="#4ecdc4"/>`;
}
function office(t) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#dfe8f3"/><rect x="-400" y="520" width="2100" height="80" fill="#cad6e5"/>`;
  s += `<rect x="80" y="120" width="330" height="270" rx="8" fill="#9fd5f7"/>`;
  for (let y = 132; y < 390; y += 18) s += `<rect x="80" y="${y}" width="330" height="9" fill="#f4f7fb" opacity=".85"/>`;
  s += `<rect x="80" y="120" width="330" height="270" rx="8" fill="none" stroke="#fff" stroke-width="12"/>`;
  const ang = t * 40, ang2 = t * 3.3;
  s += `<circle cx="640" cy="170" r="44" fill="#fff" stroke="#3a3550" stroke-width="6"/><path d="M640,170 L${640 + Math.sin(ang * Math.PI / 180) * 32},${170 - Math.cos(ang * Math.PI / 180) * 32}" stroke="#3a3550" stroke-width="4" stroke-linecap="round"/><path d="M640,170 L${640 + Math.sin(ang2 * Math.PI / 180) * 22},${170 - Math.cos(ang2 * Math.PI / 180) * 22}" stroke="#ff5a5a" stroke-width="5" stroke-linecap="round"/>`;
  s += `<rect x="1120" y="470" width="60" height="70" rx="8" fill="#e0794f"/><circle cx="1150" cy="440" r="38" fill="#5dbb63"/><circle cx="1128" cy="410" r="22" fill="#4fa956"/><circle cx="1172" cy="412" r="22" fill="#7fd385"/>`;
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#8fa2bb"/>`;
  return s;
}
function officeFront(t) {
  const blink = Math.floor(t * 2) % 2;
  return `<rect x="880" y="330" width="210" height="140" rx="10" fill="#2b2f45"/><rect x="890" y="340" width="190" height="112" rx="5" fill="#f7fbff"/><rect x="890" y="340" width="190" height="20" rx="5" fill="#4a90e2"/><text x="900" y="355" font-family="Fredoka" font-weight="600" font-size="12" fill="#fff">REPORT_FINAL.docx</text><rect x="902" y="372" width="2" height="14" fill="#1b1a2a" opacity="${blink}"/><text x="1070" y="446" font-family="Fredoka" font-size="11" text-anchor="end" fill="#ff3b5c">0 words</text><rect x="970" y="470" width="30" height="14" fill="#2b2f45"/><rect x="830" y="482" width="350" height="18" rx="6" fill="#a8714d"/><rect x="850" y="500" width="14" height="100" fill="#8a5a3c"/><rect x="1150" y="500" width="14" height="100" fill="#8a5a3c"/>`;
}

// ---------------- characters ----------------
const MOM = { shirt: '#5fae6e', shirt2: '#4a9259', hair: 'bun', hairC: '#6b3b24', apron: true, shoe: '#ff9fb6' };
const BOSS = { shirt: '#2f3e66', shirt2: '#24304f', suit: true, tie: '#ff4d4d', hair: 'neat', hairC: '#9aa0ad', glasses: true, shoe: '#2b2b2b' };
const FRIEND = { shirt: '#ffd23f', shirt2: '#f2b705', hair: 'bob', hairC: '#ff7fb0', shoe: '#fff' };
const ph = (who, t, x, inch, extra = {}) => person(Object.assign({ x, y: GROUND, h: inch * PX_PER_IN, talk: talking(who, t) }, who === 'mom' ? MOM : who === 'boss' ? BOSS : FRIEND, extra), t);

// ---------------- shots ----------------
const C = (z, x, y) => ({ z, x, y });
const SHOTS = [
  { a: R(0), b: R(4.2), f: street1, cam: [C(1.02, 560, 380), C(1.22, 520, 400)] },
  { a: R(4.2), b: R(6.6), f: kitch, cam: [C(1.05, 620, 400), C(1.13, 600, 410)] },
  { a: R(6.6), b: R(7.25), f: kitch, cam: [C(2.15, 900, 390), C(2.25, 900, 390)] },
  { a: R(7.25), b: R(9.0), f: kitch, cam: [C(1.35, 800, 430), C(1.42, 800, 440)] },
  { a: R(9.0), b: R(11.15), f: offc, cam: [C(1.05, 640, 400), C(1.12, 620, 410)] },
  { a: R(11.15), b: R(11.95), f: offc, cam: [C(2.1, 790, 380), C(2.2, 790, 380)] },
  { a: R(11.95), b: R(13.4), f: offc, cam: [C(1.35, 720, 430), C(1.42, 720, 440)] },
  { a: R(13.4), b: R(15.75), f: street2, cam: [C(1.25, 640, 420), C(1.35, 620, 430)] },
  { a: R(15.75), b: R(16.45), f: street2, cam: [C(2.2, 800, 390), C(2.3, 800, 390)] },
  { a: R(16.45), b: R(18.2), f: street2, cam: [C(1.45, 680, 440), C(1.52, 680, 450)] },
  { a: R(18.2), b: R(22.2), f: walk, cam: null },
  { a: R(22.2), b: R(22.9), f: (t) => mont(t, 0), cam: [C(1.5, 640, 430), C(1.6, 640, 430)] },
  { a: R(22.9), b: R(23.6), f: (t) => mont(t, 1), cam: [C(1.6, 640, 440), C(1.5, 640, 440)] },
  { a: R(23.6), b: R(24.3), f: (t) => mont(t, 2), cam: [C(1.5, 700, 430), C(1.6, 700, 430)] },
  { a: R(24.3), b: R(25.0), f: (t) => mont(t, 3), cam: [C(1.6, 640, 440), C(1.5, 640, 440)] },
  { a: R(25.0), b: R(30.5), f: ending, cam: [C(1.12, 690, 405), C(1.5, 790, 440)] },
];

function street1(t) {
  const hx = 640, hh = hero(t, hx, { arms: t > R(1.2) && t < R(2.6) ? 'thumb' : 'down', mood: t > R(1.2) && t < R(2.6) ? 'happy' : 'normal' });
  return { world: street(t) + person(hh, t), heroX: hx, heroTop: GROUND - hh.h * 1.16, screen: titleCard(t) };
}
function titleCard(t) {
  if (t < R(1.0)) return '';
  const k = pop(t, R(1.0), .35), k2 = pop(t, R(1.45), .35);
  return `<g transform="translate(300,300)"><g transform="scale(${k})"><text x="0" y="0" font-family="Fredoka" font-weight="700" font-size="68" text-anchor="middle" fill="#fff" stroke="#1b1a2a" stroke-width="12" stroke-linejoin="round" style="paint-order:stroke">EVERY LIE =</text></g><g transform="translate(0,82) scale(${k2}) rotate(-3)"><text x="0" y="0" font-family="Fredoka" font-weight="700" font-size="84" text-anchor="middle" fill="#ffd23f" stroke="#1b1a2a" stroke-width="13" stroke-linejoin="round" style="paint-order:stroke">−1 INCH</text></g></g>`;
}
function kitch(t) {
  const hx = 900, after = t > R(7.75);
  const hh = hero(t, hx, { look: -1, mood: t >= R(6.75) && t < R(7.45) ? 'happy' : undefined, arms: t >= R(6.75) && t < R(7.45) ? 'thumb' : 'down', sweat: after });
  if (!(t >= R(6.75) && t < R(7.45)) && hh.mood === 'normal') hh.mood = 'normal';
  const w = kitchen(t) + ph('mom', t, 330, 64, { look: 1, arms: talking('mom', t) ? 'point' : 'hips', mood: after ? 'squint' : 'normal' }) + person(hh, t) + kitchenFront()
    + bubble(t, R(4.6), R(6.6), 430, 290, 'Did you eat breakfast?', 'left')
    + bubble(t, R(6.72), R(7.6), 1010, 340, 'Yep!', 'left', 1.6);
  return { world: w, heroX: hx, heroTop: GROUND - hh.h * 1.16 };
}
function offc(t) {
  const hx = 780, after = t > R(12.45), lying = t >= R(11.3) && t < R(12.15);
  const hh = hero(t, hx, { look: -1, arms: lying ? 'thumb' : 'down', mood: lying ? 'happy' : undefined, sweat: lying || after });
  const w = office(t) + ph('boss', t, 380, 72, { look: 1, arms: talking('boss', t) ? 'point' : 'hips', mood: after ? 'squint' : 'normal' }) + person(hh, t) + officeFront(t)
    + bubble(t, R(9.3), R(11.15), 470, 270, "How's the report?", 'left')
    + bubble(t, R(11.28), R(12.3), 900, 335, 'Almost done!', 'left', 1.5);
  return { world: w, heroX: hx, heroTop: GROUND - hh.h * 1.16 };
}
function street2(t) {
  const hx = 800, lying = t >= R(15.9) && t < R(16.65);
  const hh = hero(t, hx, { look: -1, arms: lying ? 'thumb' : 'down', mood: lying ? 'happy' : undefined });
  let sp = '';
  if (t < R(15.6)) for (let i = 0; i < 5; i++) { const a = t * 2 + i * 1.3, r = 14 + 4 * Math.sin(t * 6 + i); const cx = 480 + Math.cos(a) * 60, cy = 300 + Math.sin(a) * 30; sp += `<path transform="translate(${cx},${cy}) scale(${.6 + .4 * Math.sin(t * 8 + i)})" d="M0,-${r} Q2,-2 ${r},0 Q2,2 0,${r} Q-2,2 -${r},0 Q-2,-2 0,-${r}Z" fill="#fff6a8"/>`; }
  const w = street(t) + ph('friend', t, 480, 66, { look: 1, arms: talking('friend', t) ? 'heart' : 'down', mood: t > R(16.1) ? 'hearts' : 'happy' }) + person(hh, t) + sp
    + bubble(t, R(13.8), R(15.75), 570, 290, 'New haircut!', 'left')
    + bubble(t, R(15.88), R(16.9), 925, 335, 'I love it!', 'left', 1.6);
  return { world: w, heroX: hx, heroTop: GROUND - hh.h * 1.16 };
}
function walk(t) {
  const k = (t - R(18.2)) / (R(22.2) - R(18.2)), hx = 300 + k * 520;
  const hh = hero(t, hx, { walk: t * 9, mood: 'normal' });
  const cam = C(1.3, hx + 230, 420);
  const w = street(t) + person(hh, t);
  return { world: w, heroX: hx, heroTop: GROUND - hh.h * 1.16, cam, screen: factCard(t) };
}
function factCard(t) {
  const k = pop(t, R(18.5), .4);
  if (!k) return '';
  return `<g transform="translate(${880 + (1 - k) * 600},250)" filter="url(#ds)"><rect x="-190" y="-120" width="380" height="250" rx="28" fill="#fff"/><rect x="-190" y="-120" width="380" height="54" rx="28" fill="#4a90e2"/><rect x="-190" y="-90" width="380" height="24" fill="#4a90e2"/><text x="0" y="-84" font-family="Fredoka" font-weight="600" font-size="22" text-anchor="middle" fill="#fff">FACT</text><text x="0" y="22" font-family="Fredoka" font-weight="700" font-size="96" text-anchor="middle" fill="#ff7a3d">1–2</text><text x="0" y="66" font-family="Fredoka" font-weight="600" font-size="30" text-anchor="middle" fill="#1b1a2a">lies per day</text><text x="0" y="106" font-family="Fredoka" font-weight="400" font-size="15" text-anchor="middle" fill="#8a8aa0">DePaulo et al., 1996</text></g>`;
}
const MONT = [
  { bg: 'office', who: 'boss', txt: 'I LOVE Mondays!', arms: 'thumb' },
  { bg: 'street', who: null, txt: "I'm on my way!", arms: 'phone' },
  { bg: 'kitchen', who: 'mom', txt: 'Sooo delicious!', arms: 'thumb' },
  { bg: 'street', who: 'friend', txt: "I'm totally fine.", arms: 'down' },
];
function mont(t, i) {
  const m = MONT[i], a = R(22.2) + i * .7, hx = m.who ? 760 : 640;
  const hh = hero(t, hx, { look: m.who ? -1 : 0, arms: m.arms, sweat: true });
  let w = m.bg === 'office' ? office(t) : m.bg === 'kitchen' ? kitchen(t) : street(t);
  if (m.who) w += ph(m.who, t, 470, m.who === 'boss' ? 72 : m.who === 'mom' ? 64 : 66, { look: 1, mood: 'squint', arms: 'hips' });
  w += person(hh, t);
  if (m.bg === 'office') w += officeFront(t);
  w += bubble(t, a + .02, a + .68, hx + 60, GROUND - hh.h - 80, m.txt, 'left', 1.5);
  return { world: w, heroX: hx, heroTop: GROUND - hh.h * 1.16, screen: clock(t) };
}
function clock(t) {
  const mins = 9 * 60 + 40 + Math.floor(seg(t, R(22.2), R(25.0)) * 138);
  const hh = Math.floor(mins / 60), mm = String(mins % 60).padStart(2, '0');
  return `<g transform="translate(40,40)" filter="url(#ds)"><rect width="190" height="64" rx="32" fill="#1b1a2a"/><circle cx="34" cy="32" r="17" fill="none" stroke="#ffd23f" stroke-width="4"/><path d="M34,32 v-10 M34,32 l7,5" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/><text x="120" y="44" font-family="Fredoka" font-weight="700" font-size="34" text-anchor="middle" fill="#fff">${hh}:${mm} AM</text></g>`;
}
function ending(t) {
  const hx = 980;
  const hh = hero(t, hx, { look: -1, mood: 'worried', sweat: true });
  const w = street(t) + ph('friend', t, 830, 66, { look: 1, mood: 'normal' }) + person(hh, t);
  const k = pop(t, R(25.5), .35), k2 = pop(t, R(26.6), .35);
  const scr = `<g transform="translate(310,300)"><g transform="scale(${k})"><text x="0" y="0" font-family="Fredoka" font-weight="700" font-size="70" text-anchor="middle" fill="#fff" stroke="#1b1a2a" stroke-width="12" stroke-linejoin="round" style="paint-order:stroke">1 WEEK.</text></g><g transform="translate(0,86) scale(${k2}) rotate(-3)"><text x="0" y="0" font-family="Fredoka" font-weight="700" font-size="88" text-anchor="middle" fill="#ffd23f" stroke="#1b1a2a" stroke-width="13" stroke-linejoin="round" style="paint-order:stroke">ZERO LIES?</text></g></g>`;
  return { world: w, heroX: hx, heroTop: GROUND - hh.h * 1.16, screen: scr };
}

// ---------------- render ----------------
const svg = document.getElementById('s');
window.draw = function (t) {
  const shot = SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
  const r = shot.f(t);
  const k = ioc(seg(t, shot.a, shot.b));
  const cam = r.cam || { z: lerp(shot.cam[0].z, shot.cam[1].z, k), x: lerp(shot.cam[0].x, shot.cam[1].x, k), y: lerp(shot.cam[0].y, shot.cam[1].y, k) };
  const [shx, shy] = shake(t);
  const tr = `translate(${640 + shx},${360 + shy}) scale(${cam.z}) translate(${-cam.x},${-cam.y})`;
  let out = DEFS + `<g transform="${tr}">${r.world}${counter(t, r.heroX, r.heroTop, cam.z)}</g>`;
  out += `<rect width="${W}" height="${H}" fill="url(#warm)"/><rect width="${W}" height="${H}" fill="url(#vig)"/>`;
  out += (r.screen || '') + boink(t);
  // fade in / out
  const fade = Math.max(1 - t / .35, seg(t, R(29.4), R(30)));
  if (fade > 0) out += `<rect width="${W}" height="${H}" fill="#000" opacity="${fade}"/>`;
  svg.innerHTML = out;
};
window.DURATION = R(30);
draw(0);
