// ===== base.js: shared drawing library (from approved cold open + design sheets) =====
const W = 1280, H = 720, GROUND = 600, PX_PER_IN = 290 / 69;
const INK = '#17151f';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ioc = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const outBack = k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const pop = (t, t0, d = .28) => t < t0 ? 0 : outBack(clamp((t - t0) / d));
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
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
  let out = `<g transform="translate(${o.x},${o.y + (o.dy || 0)}) rotate(${o.rot || 0}) scale(${(o.flip ? -1 : 1) * s * sx},${s * sy})">`;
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
  if (o.hands) hands = o.hands;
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
  if (o.hold) out += `<g transform="translate(${hands[1][0]},${hands[1][1]})">${o.hold}</g>`;
  if (o.holdL) out += `<g transform="translate(${hands[0][0]},${hands[0][1]})">${o.holdL}</g>`;
  if (o.arms === 'phone') out += `<rect x="6" y="-76" width="7" height="12" rx="1.6" fill="#2b2f45" stroke="#9fd3ff" stroke-width=".8"/>`;
  if (o.arms === 'thumb') out += `<rect x="22.6" y="-67" width="3" height="6" rx="1.5" fill="${INK}"/>`;
  // head
  const hy = -83;
  if (o.hair === 'bob') out += `<path d="M-21,${hy + 14} Q-25,${hy - 20} 0,${hy - 22} Q25,${hy - 20} 21,${hy + 14} Q16,${hy + 17} 15,${hy + 10} L-15,${hy + 10} Q-16,${hy + 17} -21,${hy + 14}Z" fill="${o.hairC}"/>`;
  out += `<circle cx="0" cy="${hy}" r="18.5" fill="url(#headG)"/>`;
  out += `<ellipse cx="-7" cy="${hy - 9}" rx="5.5" ry="3" fill="#fff" opacity=".13" transform="rotate(-30 -7 ${hy - 9})"/>`;
  out += eyes(o, t, hy);
  if (o.hair === 'beanie') out += `<g transform="rotate(${o.beanieTilt || 0} 0 ${hy})">` + `<path d="M-18.2,${hy - 9} Q-17,${hy - 27} 0,${hy - 27.5} Q17,${hy - 27} 18.2,${hy - 9} Z" fill="#ffc93c"/><rect x="-19.5" y="${hy - 14}" width="39" height="7" rx="3.5" fill="#f2a200"/><circle cx="0" cy="${hy - 29}" r="4.5" fill="#ffdf73"/><path d="M-11,${hy - 16} v-5 M-5.5,${hy - 16} v-7 M0,${hy - 16} v-8 M5.5,${hy - 16} v-7 M11,${hy - 16} v-5" stroke="#e8a800" stroke-width="1.1" opacity=".6"/>` + `</g>`;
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
    const ex = side * 6.8 + lk, ey = hy + 1 + (o.lookY || 0) * 3;
    if (m === 'happy') s += `<path d="M${ex - 4},${ey + 1.5} Q${ex},${ey - 5} ${ex + 4},${ey + 1.5}" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
    else if (m === 'hearts') { const sc = 1 + Math.sin(t * 12) * .08; s += `<path transform="translate(${ex},${ey}) scale(${sc})" d="M0,4 C-7,-1 -5,-7 0,-3.5 C5,-7 7,-1 0,4Z" fill="#ff6fa3" stroke="#fff" stroke-width=".8"/>`; }
    else if (m === 'squint') s += `<path d="M${ex - 4.2},${ey - 1} L${ex + 4.2},${ey - 1 - side * 1.5} Q${ex + 4},${ey + 3} ${ex},${ey + 3} Q${ex - 4},${ey + 3} ${ex - 4.2},${ey - 1}Z" fill="#fff"/>`;
    else if (m === 'worried') s += `<path d="M${ex - 4},${ey - 3 - side * 2.2} L${ex + 4},${ey - 3 + side * 2.2} Q${ex + 4.6},${ey + 5.5} ${ex},${ey + 6} Q${ex - 4.6},${ey + 5.5} ${ex - 4},${ey - 3 - side * 2.2}Z" fill="#fff"/>`;
    else if ((m === 'winkR' && side === 1) || (m === 'winkL' && side === -1)) s += `<path d="M${ex - 4.2},${ey + 1} Q${ex},${ey + 3.5} ${ex + 4.2},${ey + 1}" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    else if (m === 'closed') s += `<path d="M${ex - 4.2},${ey + 1} Q${ex},${ey + 3.5} ${ex + 4.2},${ey + 1}" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    else if (m === 'frown') s += `<path d="M${ex - 4},${ey - 3 + side * 2.4} L${ex + 4},${ey - 3 - side * 2.4} Q${ex + 4.4},${ey + 5} ${ex},${ey + 5.5} Q${ex - 4.4},${ey + 5} ${ex - 4},${ey - 3 + side * 2.4}Z" fill="#fff"/>`;
    else if (m === 'shock') s += `<ellipse cx="${ex + side * .6}" cy="${ey - 1}" rx="5" ry="${7.6 * blink}" fill="#fff"/>`;
    else s += `<ellipse cx="${ex}" cy="${ey}" rx="4.2" ry="${6.4 * blink}" fill="#fff"/>`;
  }
  return s;
}

// hero defaults
function bubble(t, t0, t1, x, y, text, tail = 'left', z = 1) {
  if (t < t0 || t > t1 + .15) return '';
  const k = pop(t, t0) * (t > t1 ? 1 - (t - t1) / .15 : 1);
  const w = text.length * 13.5 + 44, hh = 54;
  const tx = tail === 'left' ? -w / 2 + 26 : w / 2 - 26;
  return `<g transform="translate(${x},${y}) scale(${k / z})" filter="url(#ds)"><rect x="${-w / 2}" y="${-hh}" width="${w}" height="${hh}" rx="22" fill="#fff"/><path d="M${tx - 9},-2 L${tx + (tail === 'left' ? -12 : 12)},16 L${tx + 9},-2Z" fill="#fff"/><text x="0" y="${-hh / 2 + 9}" font-family="Fredoka" font-weight="600" font-size="25" text-anchor="middle" fill="#1b1a2a">${text}</text></g>`;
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
const F = 'font-family="Fredoka"';
const HERO = { shirt: '#ff7a3d', shirt2: '#e05a22', hoodie: true, hair: 'beanie', shoe: '#fff' };
const KYLE = { shirt: '#3fb68b', shirt2: '#2f9572', collar: true, hair: 'cap', hairC: '#e63946', hairC2: '#b52a35', shoe: '#2b2b2b' };
const NEIGHBOR = { shirt: '#8d99ae', shirt2: '#6c7a92', hair: 'curly', hairC: '#3b2a20', band: '#ff4d6d', sticks: true, shoe: '#ffd23f' };
const P = (style, x, y, inch, extra = {}) => person(Object.assign({ x, y, h: inch * PX_PER_IN }, style, extra), 0.4);
const label = (x, y, txt, size = 18, w = 600, fill = '#1b1a2a', anchor = 'middle') => `<text x="${x}" y="${y}" ${F} font-weight="${w}" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${txt}</text>`;
const fmt = i => `${Math.floor(i / 12)}'${i % 12}"`;
const fmtIn = i => i >= 12 ? fmt(i) : `${i}"`;

function cat(x, y, s = 1, mood = 'normal') {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="46" ry="6" fill="#1a1030" opacity=".2"/>`;
  g += `<path d="M38,-20 Q70,-30 62,-70 Q58,-84 50,-78" stroke="#f08a2c" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  g += `<ellipse cx="8" cy="-28" rx="40" ry="26" fill="#f4a03c"/><ellipse cx="8" cy="-22" rx="22" ry="14" fill="#ffe2bd"/>`;
  g += `<path d="M-6,-52 q6,10 0,18 M10,-54 q6,10 0,18 M26,-50 q6,10 0,16" stroke="#e07f22" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  for (const lx of [-18, -4, 18, 32]) g += `<rect x="${lx - 5}" y="-12" width="10" height="12" rx="5" fill="#f4a03c"/><ellipse cx="${lx}" cy="-1" rx="7" ry="4" fill="#ffe2bd"/>`;
  g += `<path d="M-50,-60 L-46,-96 L-26,-74Z M-6,-74 L6,-98 L14,-64Z" fill="#f4a03c"/><path d="M-45,-66 L-43,-86 L-32,-73Z M-2,-73 L5,-88 L9,-68Z" fill="#ffb3c7"/>`;
  g += `<circle cx="-22" cy="-58" r="30" fill="#f4a03c"/><path d="M-36,-82 q4,8 0,14 M-22,-86 q4,8 0,14" stroke="#e07f22" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  g += `<ellipse cx="-24" cy="-46" rx="13" ry="9" fill="#ffe2bd"/><path d="M-27,-50 h6 l-3,4Z" fill="#ff7aa2"/>`;
  if (mood === 'hunt') g += `<ellipse cx="-34" cy="-62" rx="7" ry="8" fill="#c8f560"/><ellipse cx="-12" cy="-62" rx="7" ry="8" fill="#c8f560"/><ellipse cx="-34" cy="-62" rx="1.8" ry="7" fill="#17151f"/><ellipse cx="-12" cy="-62" rx="1.8" ry="7" fill="#17151f"/><path d="M-44,-74 L-26,-68 M-2,-74 L-20,-68" stroke="#7a3d0c" stroke-width="3" stroke-linecap="round"/>`;
  else g += `<ellipse cx="-34" cy="-62" rx="6.5" ry="8.5" fill="#17151f"/><ellipse cx="-12" cy="-62" rx="6.5" ry="8.5" fill="#17151f"/><circle cx="-32" cy="-65" r="2.4" fill="#fff"/><circle cx="-10" cy="-65" r="2.4" fill="#fff"/>`;
  g += `<path d="M-44,-46 h-18 M-44,-42 h-16 M-4,-46 h18 M-4,-42 h16" stroke="#fff" stroke-width="1.4" opacity=".8"/></g>`;
  return g;
}
function bathroom() {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#cdeaf2"/>`;
  for (let x = -400; x < 1700; x += 46) for (let y = -300; y < 600; y += 46) s += `<rect x="${x + 2}" y="${y + 2}" width="42" height="42" rx="4" fill="#e3f4f8"/>`;
  s += `<rect x="470" y="110" width="340" height="300" rx="24" fill="#bfe3f0" stroke="#e9eef2" stroke-width="16"/><path d="M500,140 l60,0 l-60,60Z M520,190 l80,-80 h30 l-110,110Z" fill="#fff" opacity=".5"/>`;
  s += `<rect x="520" y="430" width="240" height="40" rx="14" fill="#fff"/><rect x="600" y="470" width="80" height="130" fill="#f2f6f8"/><rect x="630" y="410" width="20" height="24" rx="4" fill="#b8c4cc"/>`;
  s += `<rect x="900" y="250" width="24" height="200" rx="6" fill="#b8c4cc"/><rect x="880" y="270" width="90" height="170" rx="10" fill="#ff8fab"/><rect x="880" y="400" width="90" height="10" fill="#fff" opacity=".6"/>`;
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#9fc6d4"/>`;
  return s;
}
function bedroom() {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#b9b3e6"/><rect x="120" y="120" width="260" height="220" rx="10" fill="#2b2f6b"/><circle cx="310" cy="180" r="30" fill="#fff6c9"/>`;
  for (let i = 0; i < 14; i++) s += `<circle cx="${140 + rnd(i) * 220}" cy="${140 + rnd(i + 30) * 180}" r="${1.5 + rnd(i + 9) * 2}" fill="#fff"/>`;
  s += `<rect x="120" y="120" width="260" height="220" rx="10" fill="none" stroke="#fff" stroke-width="12"/><rect x="860" y="130" width="140" height="190" rx="6" fill="#ff7a3d"/>${label(930, 210, 'SHARK', 30, 700, '#fff')}${label(930, 245, 'WEEK', 30, 700, '#ffd23f')}`;
  s += `<rect x="460" y="420" width="560" height="120" rx="20" fill="#5c6bc0"/><rect x="440" y="360" width="40" height="240" rx="12" fill="#8a5a3c"/><rect x="1000" y="400" width="40" height="200" rx="12" fill="#8a5a3c"/><rect x="480" y="390" width="150" height="56" rx="24" fill="#fff"/><path d="M620,430 Q800,380 1000,420 L1000,540 L620,540Z" fill="#7986cb"/>`;
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#8f86c9"/><circle cx="1120" cy="380" r="110" fill="url(#lamp)"/><rect x="1100" y="420" width="40" height="180" rx="6" fill="#4a4a7a"/><path d="M1080,420 L1160,420 L1140,360 L1100,360Z" fill="#ffd23f"/>`;
  return s;
}
function coffee() {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#2f5d50"/><rect x="450" y="80" width="560" height="220" rx="12" fill="#1f2a26" stroke="#c49a6c" stroke-width="10"/>`;
  s += label(730, 135, 'MENU', 34, 700, '#fff') + label(580, 185, 'Latte ........ 5', 22, 500, '#e9e3d6', 'start') + label(580, 220, 'Honesty ... free', 22, 500, '#ffd23f', 'start') + label(580, 255, 'Cold brew ... 6', 22, 500, '#e9e3d6', 'start');
  s += `<rect x="-400" y="420" width="2100" height="180" fill="#a8714d"/><rect x="-400" y="408" width="2100" height="18" fill="#c48a5c"/><rect x="820" y="300" width="160" height="110" rx="10" fill="#c0c7cf"/><rect x="840" y="320" width="120" height="40" rx="6" fill="#2b2f45"/>`;
  s += `<path d="M600,330 L640,330 L635,405 L605,405Z" fill="#fff"/><rect x="598" y="322" width="44" height="10" rx="4" fill="#ff7a3d"/>${label(620, 372, 'Jaosn', 11, 600, '#1b1a2a')}`;
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#6b4a36"/>`;
  return s;
}
function underCouch() {
  let s = `<rect x="-400" y="-300" width="2100" height="1200" fill="#2a2238"/><rect x="-400" y="-300" width="2100" height="360" fill="#5b3f7a"/>`;
  for (let x = -400; x < 1700; x += 30) s += `<path d="M${x},60 q15,22 30,0" fill="#5b3f7a"/>`;
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#8a6a4f"/><path d="M-400,600 H1700" stroke="#6f533d" stroke-width="3"/><circle cx="640" cy="260" r="300" fill="#ffd89a" opacity=".12"/>`;
  s += `<g transform="translate(330,600)"><ellipse cx="0" cy="-70" rx="78" ry="70" fill="#f4f4f6"/><rect x="40" y="-60" width="150" height="46" rx="23" fill="#f4f4f6"/><ellipse cx="0" cy="-70" rx="36" ry="32" fill="#cfd3dc"/></g>`;
  s += `<path d="M860,600 q30,-120 120,-130 q60,-6 110,40 q40,20 70,90z" fill="#ff9a1f"/><circle cx="960" cy="540" r="10" fill="#ffc266"/><circle cx="1040" cy="560" r="8" fill="#ffc266"/>`;
  for (let i = 0; i < 4; i++) s += `<circle cx="${150 + i * 330}" cy="${560 + (i % 2) * 20}" r="${30 + i * 4}" fill="#b9aec9" opacity=".55"/>`;
  return s;
}
function party() {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#ffe3ec"/>`;
  s += `<path d="M120,120 Q640,230 1160,120" stroke="#1b1a2a" stroke-width="3" fill="none"/>`;
  'SURPRISE!'.split('').forEach((ch, i) => { const x = 220 + i * 105, y = 120 + Math.sin((i + .5) / 9 * Math.PI) * 95; s += `<path d="M${x - 40},${y} L${x + 40},${y} L${x},${y + 90}Z" fill="${['#ff7a3d', '#4ecdc4', '#ffd23f', '#b9a3e3', '#ff7fb0'][i % 5]}"/>${label(x, y + 42, ch, 34, 700, '#fff')}`; });
  [[100, 200, '#ff7fb0'], [1180, 220, '#4ecdc4'], [1080, 160, '#ffd23f'], [190, 300, '#b9a3e3']].forEach(([x, y, c]) => { s += `<path d="M${x},${y + 60} q-8,60 6,140" stroke="#1b1a2a" stroke-width="2" fill="none" opacity=".5"/><ellipse cx="${x}" cy="${y}" rx="44" ry="54" fill="${c}"/><ellipse cx="${x - 14}" cy="${y - 20}" rx="10" ry="16" fill="#fff" opacity=".4"/>`; });
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#e7a9c0"/><rect x="980" y="480" width="200" height="16" rx="6" fill="#fff"/><rect x="1000" y="420" width="160" height="60" rx="10" fill="#fff4e0"/><rect x="1000" y="420" width="160" height="16" rx="8" fill="#ff7fb0"/><rect x="1010" y="496" width="10" height="104" fill="#c9a"/><rect x="1140" y="496" width="10" height="104" fill="#c9a"/>`;
  return s;
}
function factCardX(x, y, head, big, unit, src, col = '#4a90e2', bigCol = '#ff7a3d', k = .8) {
  return `<g transform="translate(${x},${y}) scale(${k})" filter="url(#ds)"><rect x="-170" y="-115" width="340" height="230" rx="26" fill="#fff"/><path d="M-170,-63 v-26 a26,26 0 0 1 26,-26 h288 a26,26 0 0 1 26,26 v26z" fill="${col}"/>${label(0, -80, 'FACT', 14, 700, '#fff')}${label(0, -64 + 0, '', 1)}<text x="0" y="-36" ${F} font-weight="600" font-size="18" text-anchor="middle" fill="#6d6880">${head}</text>${label(0, 36, big, 74, 700, bigCol)}${label(0, 70, unit, 22, 600)}${label(0, 100, src, 13, 400, '#8a8aa0')}</g>`;
}function counterPill(x, y, txt, state, sc = 1) {
  const bg = state === 'down' ? '#ff3b5c' : state === 'up' ? '#2ecc71' : '#fff', fg = state === 'idle' ? '#1b1a2a' : '#fff';
  let g = `<g transform="translate(${x},${y}) scale(${sc})" filter="url(#ds)"><rect x="-62" y="-28" width="124" height="56" rx="28" fill="${bg}"/><path d="M-8,28 L0,39 L8,28Z" fill="${bg}"/>${label(0, 12, txt, 34, 700, fg)}</g>`;
  if (state === 'down') g += `<text x="${x + 80 * sc}" y="${y - 30 * sc}" ${F} font-weight="700" font-size="${28 * sc}" fill="#ff3b5c" stroke="#fff" stroke-width="5" style="paint-order:stroke">−1 in</text>`;
  if (state === 'up') g += `<text x="${x + 80 * sc}" y="${y - 30 * sc}" ${F} font-weight="700" font-size="${28 * sc}" fill="#2ecc71" stroke="#fff" stroke-width="5" style="paint-order:stroke">+1 in</text>`;
  return g;
}
