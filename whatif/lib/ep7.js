// ===== ep7.js: EP7 "What If You Could Understand Babies?" shared art =====
// Babies share the world's look (glossy dark round head, white oval eyes, white mouth) but with a bigger head,
// rosy cheeks and a footed onesie. Baby lines are never voiced: they are TRANSLATION BUBBLES with a small
// tag (CRY / BABBLE / COO / WHIMPER) and a real baby sound. Pain = a rough, spiky bubble outline.
// Everything that spans shots must be timed off lines (t - at(key)), never the shot-local `lt`.

const BB = {
  ink: '#1b1a2a',
  fill: { cry: '#ffd6df', babble: '#fff0b3', coo: '#d2f4e1', whimper: '#e3ddff' },
  tag: { cry: '#ff5a7a', babble: '#e89a00', coo: '#26a865', whimper: '#7b6cd9' },
  onesie: ['#ffb3c7', '#9fd8ff', '#ffe07a', '#b8e8a8', '#d7c4ff', '#ffc89a'],
};
// Benji (next door, ~11 months) - fixed design, chapters 3-6
const BENJI = { stage: 'infant', onesie: '#8fd0ff', onesie2: '#5fb2ea', hair: 'curl', hairC: '#c98a4b' };

// ---------- one baby ----------
// stage: 'newborn' (swaddled) | 'infant' (sitting) | 'toddler' (standing)
// state: 'calm' | 'cry' | 'babble' | 'coo' | 'giggle' | 'whimper' | 'sleep'
// o: s (scale, default 1.9 => infant ~140 px tall next to a 290 px adult), seed, look (-1..1), flip,
//    open (0..1: is the sound coming out right now; drives the mouth), arms ('down'|'up'|'point'|'ear'|'fists'),
//    onesie, onesie2, hair ('curl'|'tuft'|'bow'|'fuzz'|'none'), hairC, hat (colour; newborn striped hat), paci, a, blank (swaddle colour)
function baby(x, y, t, o = {}) {
  const s = o.s || 1.9, a = o.a == null ? 1 : o.a; if (a <= 0) return '';
  const seed = o.seed || 0, st = o.state || 'calm', stage = o.stage || 'infant';
  const col = o.onesie || BB.onesie[seed % BB.onesie.length], col2 = o.onesie2 || shadeC(col, -.14);
  const open = o.open == null ? (st === 'calm' || st === 'sleep' ? 0 : 1) : o.open;
  const shakeR = st === 'cry' ? Math.sin(t * 26 + seed) * 2.2 * open : st === 'whimper' ? Math.sin(t * 40 + seed) * .7 : 0;
  const bounce = st === 'giggle' ? -Math.abs(Math.sin(t * 9 + seed)) * 3 : st === 'babble' ? -Math.abs(Math.sin(t * 5 + seed)) * 1.6 : Math.sin(t * 2.4 + seed) * .6;
  let g = `<g transform="translate(${x},${y}) scale(${(o.flip ? -1 : 1) * s},${s})" opacity="${a}">`;
  g += `<ellipse cx="0" cy="0" rx="${stage === 'toddler' ? 20 : 24}" ry="3.6" fill="#1a1030" opacity=".2"/>`;
  let hy, hr = 21;
  const arm = (sh, hd, bend) => `<path d="M${sh[0]},${sh[1]} Q${(sh[0] + hd[0]) / 2 + bend},${(sh[1] + hd[1]) / 2 + 3} ${hd[0]},${hd[1]}" stroke="${BB.ink}" stroke-width="4.4" fill="none" stroke-linecap="round"/><circle cx="${hd[0]}" cy="${hd[1]}" r="3.9" fill="${BB.ink}"/>`;
  if (stage === 'newborn') {
    // swaddled burrito, no limbs
    hy = -50 + bounce; hr = 18.5;
    const bl = o.blank || '#fff4e8';
    g += `<g transform="translate(0,${bounce}) rotate(${shakeR * .5} 0 -20)">`;
    g += `<path d="M-18,-4 Q-24,-24 -17,-40 Q0,-48 17,-40 Q24,-24 18,-4 Q0,2 -18,-4Z" fill="${bl}" stroke="${BB.ink}" stroke-width="2"/>`;
    g += `<path d="M-17,-38 Q-2,-26 16,-16 M17,-38 Q4,-28 -10,-6" stroke="${shadeC(bl, -.12)}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    g += `<path d="M-14,-34 h28" stroke="#ff9fb6" stroke-width="2.6" opacity=".8"/><path d="M-15,-14 h30" stroke="#8fd0ff" stroke-width="2.6" opacity=".8"/>`;
    if (o.foot) {   // one little foot dangling out of the swaddle: 'bare' | 'sock' (sock colour = o.sockC)
      const kick = Math.sin(t * (st === 'cry' ? 11 : 3) + seed) * (st === 'cry' ? 3 : 1);
      g += `<path d="M5,-4 Q7,4 ${8 + kick * .4},11" stroke="${BB.ink}" stroke-width="4.4" fill="none" stroke-linecap="round"/>`;
      g += o.foot === 'sock' ? `<ellipse cx="${9 + kick * .4}" cy="13" rx="6" ry="4.4" fill="${o.sockC || '#ffd6df'}" stroke="${BB.ink}" stroke-width="1.6"/><path d="M${4 + kick * .4},10.5 h10" stroke="#ff9fb6" stroke-width="1.6"/>` : `<ellipse cx="${9 + kick * .4}" cy="13" rx="5.2" ry="3.8" fill="#2e2b3d" stroke="${BB.ink}" stroke-width="1.2"/>`;
    }
    g += `</g>`;
  } else if (stage === 'toddler') {
    hy = -84 + bounce;
    g += `<g transform="translate(0,${bounce})">`;
    for (const sd of [-1, 1]) g += `<path d="M${sd * 7},-30 L${sd * 8},-4" stroke="${BB.ink}" stroke-width="11.6" stroke-linecap="round"/><path d="M${sd * 7},-30 L${sd * 8},-4" stroke="${col2}" stroke-width="8.4" stroke-linecap="round"/><ellipse cx="${sd * 9}" cy="-2" rx="7" ry="4" fill="${o.shoe || '#fff'}" stroke="${BB.ink}" stroke-width="1.4"/>`;
    const hands = babyHands(o.arms, t, seed, -50, hy, 1);
    g += arm([-12, -52], hands[0], -3) + arm([12, -52], hands[1], 3);
    g += `<path d="M-15,-28 Q-19,-46 -12,-58 Q0,-63 12,-58 Q19,-46 15,-28 Q0,-22 -15,-28Z" fill="${col}" stroke="${BB.ink}" stroke-width="2"/>`;
    g += `<path d="M-14,-31 Q0,-26 14,-31" stroke="${col2}" stroke-width="3.4" fill="none"/><circle cx="0" cy="-49" r="1.6" fill="#fff"/><circle cx="0" cy="-42" r="1.6" fill="#fff"/>`;
    g += `</g>`;
  } else {
    // infant, sitting
    hy = -58 + bounce;
    g += `<g transform="translate(0,${bounce * .4})">`;
    for (const sd of [-1, 1]) g += `<path d="M${sd * 8},-9 Q${sd * 15},-4 ${sd * 21},-5" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="${sd * 23}" cy="-6" rx="5.6" ry="5" fill="${col2}" stroke="${BB.ink}" stroke-width="1.6"/>`;
    g += `<path d="M-17,-5 Q-21,-24 -13,-36 Q0,-41 13,-36 Q21,-24 17,-5 Q0,0 -17,-5Z" fill="${col}" stroke="${BB.ink}" stroke-width="2"/>`;
    g += `<path d="M-9,-36 Q0,-31 9,-36" stroke="${col2}" stroke-width="3" fill="none"/><circle cx="0" cy="-25" r="1.5" fill="#fff"/><circle cx="0" cy="-18" r="1.5" fill="#fff"/><ellipse cx="0" cy="-10" rx="7" ry="3" fill="${col2}" opacity=".6"/>`;
    const hands = babyHands(o.arms, t, seed, -26, hy, 0);
    g += arm([-12, -32], hands[0], -3) + arm([12, -32], hands[1], 3);
    g += `</g>`;
  }
  // head
  g += `<g transform="rotate(${shakeR} 0 ${hy + hr})">`;
  g += `<circle cx="0" cy="${hy}" r="${hr}" fill="url(#headG)"/><ellipse cx="${-hr * .4}" cy="${hy - hr * .5}" rx="${hr * .3}" ry="${hr * .16}" fill="#fff" opacity=".14" transform="rotate(-30 ${-hr * .4} ${hy - hr * .5})"/>`;
  g += babyHair(o, hy, hr, t);
  g += babyFace(st, open, t, seed, hy, hr, o.look || 0);
  if (o.paci) g += `<circle cx="0" cy="${hy + hr * .5}" r="5" fill="#8fd0ff" stroke="${BB.ink}" stroke-width="1.4"/><ellipse cx="0" cy="${hy + hr * .5}" rx="8" ry="3.4" fill="#ffd23f" stroke="${BB.ink}" stroke-width="1.4"/>`;
  if (o.arms === 'ear') { const hd = [-hr - 1, hy + 1 + Math.sin(t * 9) * 1.2]; g += `<circle cx="${hd[0]}" cy="${hd[1]}" r="4.2" fill="${BB.ink}" stroke="#fff" stroke-width=".8"/>`; }
  g += `</g>`;
  return g + `</g>`;
}
function babyHands(arms, t, seed, restY, hy, tod) {
  const w = Math.sin(t * 14 + seed);
  switch (arms) {
    case 'up': return [[-20, hy - 22 + w * 2], [20, hy - 22 - w * 2]];
    case 'point': return [[-17, restY + 6], [26, hy - 4]];
    case 'ear': return [[-17, restY + 6], [17, restY + 6]];             // left hand drawn at the ear after the head
    case 'fists': return [[-13 + w, hy + 16], [13 - w, hy + 16]];
    case 'reach': return [[-22, restY - 8], [24, restY - 12 + w * 2]];
    default: return [[-18, restY + 8 - tod * 4], [18, restY + 8 - tod * 4]];
  }
}
function babyHair(o, hy, hr, t) {
  const c = o.hairC || '#c98a4b';
  if (o.hat) return `<path d="M${-hr},${hy - 3} Q${-hr},${hy - hr * 1.15} 0,${hy - hr * 1.15} Q${hr},${hy - hr * 1.15} ${hr},${hy - 3}Z" fill="${o.hat}" stroke="${BB.ink}" stroke-width="1.6"/><path d="M${-hr + 2},${hy - 10} Q0,${hy - 15} ${hr - 2},${hy - 10}" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/><rect x="${-hr - 1}" y="${hy - 6}" width="${hr * 2 + 2}" height="5.5" rx="2.7" fill="${shadeC(o.hat, -.15)}"/>`;
  switch (o.hair) {
    case 'curl': return `<path d="M-2,${hy - hr + 2} Q-6,${hy - hr - 10} 2,${hy - hr - 11} Q9,${hy - hr - 10} 7,${hy - hr - 4} Q5,${hy - hr} 1,${hy - hr - 4}" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
    case 'tuft': return `<path d="M-4,${hy - hr + 1} q-2,-8 -6,-10 M0,${hy - hr} q0,-9 1,-11 M4,${hy - hr + 1} q2,-8 6,-9" stroke="${c}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
    case 'bow': return `<g transform="translate(${hr * .62},${hy - hr * .72}) rotate(20)"><path d="M0,0 L-9,-6 L-9,6Z M0,0 L9,-6 L9,6Z" fill="#ff6fa3" stroke="${BB.ink}" stroke-width="1.4" stroke-linejoin="round"/><circle r="2.8" fill="#ff9fc4" stroke="${BB.ink}" stroke-width="1.2"/></g>`;
    case 'fuzz': { let s = ''; for (let i = 0; i < 6; i++) { const an = Math.PI * (1.2 + i * .12); s += `<circle cx="${Math.cos(an) * hr * .92}" cy="${hy + Math.sin(an) * hr * .92}" r="4.2" fill="${c}"/>`; } return s; }
    default: return '';
  }
}
function babyFace(st, open, t, seed, hy, hr, look) {
  const lk = look * 3, ex = 8, ey = hy + 2;
  const blink = ((t * 1000 + seed * 911) % 4100) < 120 ? .1 : 1;
  let s = '';
  // cheeks
  s += `<ellipse cx="${-13.5 + lk}" cy="${hy + 9}" rx="4" ry="2.4" fill="#ff7fa8" opacity=".75"/><ellipse cx="${13.5 + lk}" cy="${hy + 9}" rx="4" ry="2.4" fill="#ff7fa8" opacity=".75"/>`;
  for (const sd of [-1, 1]) {
    const x = sd * ex + lk;
    if (st === 'cry') s += open > .3 ? `<path d="M${x - sd * 4},${ey - 3.4} L${x + sd * 3},${ey} L${x - sd * 4},${ey + 3.4}" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<path d="M${x - 4.6},${ey + 1} Q${x},${ey + 4} ${x + 4.6},${ey + 1}" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    else if (st === 'coo' || st === 'giggle') s += `<path d="M${x - 4.6},${ey + 1.6} Q${x},${ey - 5.4} ${x + 4.6},${ey + 1.6}" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
    else if (st === 'sleep') s += `<path d="M${x - 4.6},${ey + 1} Q${x},${ey + 4} ${x + 4.6},${ey + 1}" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    else if (st === 'whimper') s += `<path d="M${x - 4.8},${ey - 3 - sd * 1.8} L${x + 4.8},${ey - 3 + sd * 1.8} Q${x + 5.4},${ey + 7} ${x},${ey + 7.4} Q${x - 5.4},${ey + 7} ${x - 4.8},${ey - 3 - sd * 1.8}Z" fill="#fff"/><circle cx="${x + 1.6}" cy="${ey + 1}" r="1.5" fill="#bfe8ff"/>`;
    else s += `<ellipse cx="${x}" cy="${ey}" rx="5" ry="${6.8 * blink}" fill="#fff"/>`;
  }
  const my = hy + 10.5;
  // mouth: open only while the sound is coming out
  const flap = Math.floor(t * 9 + seed) % 4;
  let m;
  if (st === 'cry') m = open > .3 ? `<path d="M${lk - 7.4},${my - 1} Q${lk},${my - 3} ${lk + 7.4},${my - 1} Q${lk + 6},${my + 8 + open * 2} ${lk},${my + 8.6 + open * 2} Q${lk - 6},${my + 8 + open * 2} ${lk - 7.4},${my - 1}Z" fill="#c7365a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="${lk}" cy="${my + 6.4 + open * 2}" rx="3.6" ry="1.8" fill="#ff8fab"/>` : mouthSVG('frown', lk, my);
  else if (st === 'babble') m = open > .3 ? mouthSVG(['vA', 'vO', 'vE', 'vM'][flap], lk, my - 1) : mouthSVG('smile', lk, my);
  else if (st === 'coo') m = open > .3 ? mouthSVG('O', lk, my - 1) : mouthSVG('smileW', lk, my);
  else if (st === 'giggle') m = open > .3 ? mouthSVG('laugh', lk, my - 1) : mouthSVG('smileW', lk, my);
  else if (st === 'whimper') m = `<g transform="translate(${Math.sin(t * 34) * .6},0)">${mouthSVG('wavy', lk, my + 1)}</g>`;
  else m = mouthSVG('smile', lk, my);
  s += m;
  // tears
  if (st === 'cry' && open > .3) for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) {
    const k = ((t * 1.6 + i * .5 + (sd > 0 ? .25 : 0)) % 1), tx = sd * (ex + 6) + lk + sd * k * 5, ty = ey + 2 + k * 18;
    s += `<path d="M${tx},${ty - 3.4} Q${tx + 2.6},${ty + 1} ${tx},${ty + 2.4} Q${tx - 2.6},${ty + 1} ${tx},${ty - 3.4}Z" fill="#7fd0ff" stroke="#fff" stroke-width=".7" opacity="${1 - k * .6}"/>`;
  }
  if (st === 'whimper') s += `<path d="M${lk + 12},${ey + 5} Q${lk + 14.4},${ey + 9} ${lk + 12},${ey + 10.4} Q${lk + 9.6},${ey + 9} ${lk + 12},${ey + 5}Z" fill="#7fd0ff" stroke="#fff" stroke-width=".7"/>`;
  return s;
}
// colour helper: k<0 darker, k>0 lighter
function shadeC(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k);
  return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
}
// mouth / head-top position of a baby drawn with baby(x, y, t, o) (for bubble tails & camera)
function babyHead(x, y, o = {}) { const s = o.s || 1.9, st = o.stage || 'infant'; const hy = st === 'newborn' ? -50 : st === 'toddler' ? -84 : -58; return { x, y: y + hy * s, mouthY: y + (hy + 11) * s, top: y + (hy - 22) * s, r: 21 * s }; }

// ---------- translation bubble ----------
// kind: 'cry' | 'babble' | 'coo' | 'whimper'; text <= 6 words
// o: k (pop 0..1), rough (0..1, pain), to [x,y] (speaker's mouth: tail points there), size (font px), seed, a, tag (override label)
function babyBubble(t, x, y, text, kind, o = {}) {
  const k = o.k == null ? 1 : o.k, a = o.a == null ? 1 : o.a; if (k <= 0 || a <= 0) return '';
  const fs = o.size || 26, rough = o.rough || 0, seed = o.seed || 3;
  const w = Math.max(96, text.length * fs * .54 + 46), h = fs * 2.25, rr = h / 2;
  // per-kind motion
  let dx = 0, dy = 0, sc = 1;
  if (kind === 'cry') dx = Math.sin(t * 46 + seed) * (1.4 + rough * 1.8);
  if (kind === 'babble') dy = -Math.abs(Math.sin(t * 6 + seed)) * 4;
  if (kind === 'coo') dy = Math.sin(t * 2.2 + seed) * 3;
  if (kind === 'whimper') { dx = Math.sin(t * 38 + seed) * .9; sc = .97 + Math.sin(t * 3) * .012; }
  const fill = BB.fill[kind], ink = BB.ink;
  // tail toward the speaker
  let tail = '';
  if (o.to) {
    const vx = o.to[0] - x, vy = o.to[1] - y, L = Math.hypot(vx, vy) || 1, ux = vx / L, uy = vy / L;
    const bx = clamp(ux * w * .5, -w / 2 + rr * .8, w / 2 - rr * .8), by = uy > 0 ? h / 2 - 3 : -h / 2 + 3;
    const reach = Math.min(34, L * .45), tx = bx + ux * reach, ty = by + uy * reach;
    const nx = -uy * 11, ny = ux * 11 * 0 + 0;
    tail = `<path d="M${bx - 11},${by} L${tx},${ty} L${bx + 11},${by}Z" fill="${fill}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
    tail += `<path d="M${bx - 9.5},${by - Math.sign(uy || 1) * 1.5} L${bx + 9.5},${by - Math.sign(uy || 1) * 1.5} L${bx},${by + Math.sign(uy || 1) * 4}Z" fill="${fill}"/>`;
  }
  // outline: smooth rounded rect, or a spiky/rough one for pain
  let body;
  if (rough <= 0) body = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${rr}" fill="${fill}" stroke="${ink}" stroke-width="3"/>`;
  else {
    const pts = roundRectPts(w, h, rr, Math.round((2 * (w + h)) / 9));
    let d = '';
    pts.forEach(([px, py, nx, ny], i) => {
      const spike = (i % 2 ? 1 : -.35) * rough * 7 + (rnd(i * 7 + seed) - .5) * rough * 6 + Math.sin(t * 30 + i * 1.7) * rough * 1.2;
      d += (i ? 'L' : 'M') + (px + nx * spike).toFixed(1) + ',' + (py + ny * spike).toFixed(1);
    });
    body = `<path d="${d}Z" fill="${fill}" stroke="${ink}" stroke-width="${3 + rough * .6}" stroke-linejoin="miter"/>`;
  }
  // tag (bottom-right)
  const tg = o.tag || kind.toUpperCase(), tw = tg.length * 8.4 + 18, tx0 = w / 2 - tw - 6, ty0 = h / 2 - 9;
  const tag = `<rect x="${tx0}" y="${ty0}" width="${tw}" height="20" rx="10" fill="${BB.tag[kind]}" stroke="#fff" stroke-width="2"/><text x="${tx0 + tw / 2}" y="${ty0 + 14.4}" font-family="Fredoka" font-weight="700" font-size="12" letter-spacing="1" text-anchor="middle" fill="#fff">${tg}</text>`;
  const txt = `<text x="0" y="${fs * .36 - 2}" font-family="Fredoka" font-weight="600" font-size="${fs}" text-anchor="middle" fill="${ink}">${text}</text>`;
  return `<g transform="translate(${x + dx},${y + dy}) scale(${k * sc})" opacity="${a}" filter="url(#ds)">${tail}${body}${txt}${tag}</g>`;
}
// points around a rounded rect (centre 0,0) with outward normals: [x, y, nx, ny]
function roundRectPts(w, h, r, n) {
  const segs = [], hw = w / 2 - r, hh = h / 2 - r, per = 4 * hw * 2 / 2 + 4 * hh * 2 / 2 + 2 * Math.PI * r;
  const out = [];
  for (let i = 0; i < n; i++) {
    let d = i / n * per;
    const parts = [[2 * hw, 'top'], [Math.PI * r / 2, 'c1'], [2 * hh, 'right'], [Math.PI * r / 2, 'c2'], [2 * hw, 'bot'], [Math.PI * r / 2, 'c3'], [2 * hh, 'left'], [Math.PI * r / 2, 'c4']];
    for (const [len, name] of parts) {
      if (d > len) { d -= len; continue; }
      const f = len ? d / len : 0;
      switch (name) {
        case 'top': out.push([-hw + f * 2 * hw, -h / 2, 0, -1]); break;
        case 'right': out.push([w / 2, -hh + f * 2 * hh, 1, 0]); break;
        case 'bot': out.push([hw - f * 2 * hw, h / 2, 0, 1]); break;
        case 'left': out.push([-w / 2, hh - f * 2 * hh, -1, 0]); break;
        default: {
          const base = { c1: [-Math.PI / 2, hw, -hh], c2: [0, hw, hh], c3: [Math.PI / 2, -hw, hh], c4: [Math.PI, -hw, -hh] }[name];
          const an = base[0] + f * Math.PI / 2; out.push([base[1] + Math.cos(an) * r, base[2] + Math.sin(an) * r, Math.cos(an), Math.sin(an)]);
        }
      }
      break;
    }
  }
  return out;
}

// ---------- props ----------
// baby carrier worn on an adult's chest (draw the adult, then this, then the baby at carrierBaby())
function carrierStraps(p) { const s = p.h / 100, x = p.x, y = p.y; return `<path d="M${x - 13 * s},${y - 64 * s} L${x - 9 * s},${y - 40 * s} M${x + 13 * s},${y - 64 * s} L${x + 9 * s},${y - 40 * s}" stroke="#5a5f73" stroke-width="${3 * s}" stroke-linecap="round"/>`; }
// the pouch covers the baby's body up to the chin: draw it AFTER the baby; carrierBaby() = where to put a newborn (s ~ .42 * adult scale)
function carrierPouch(p) { const s = p.h / 100, x = p.x, y = p.y; return `<path d="M${x - 13 * s},${y - 45 * s} Q${x},${y - 41 * s} ${x + 13 * s},${y - 45 * s} Q${x + 14 * s},${y - 31 * s} ${x},${y - 28 * s} Q${x - 14 * s},${y - 31 * s} ${x - 13 * s},${y - 45 * s}Z" fill="#6c7a92" stroke="${BB.ink}" stroke-width="${.8 * s}"/><path d="M${x - 9 * s},${y - 40 * s} h${18 * s}" stroke="#8d99ae" stroke-width="${1.4 * s}" stroke-linecap="round"/>`; }
const carrierBaby = p => ({ x: p.x, y: p.y - 31 * p.h / 100, s: .474 * p.h / 100 });
// stroller seen from the side; baby sits at strollerSeat()
function stroller(x, y, t, o = {}) {
  const s = o.s || 1, c = o.col || '#4ecdc4', c2 = shadeC(c, -.18), spin = (o.roll || 0) * 60;
  let g = `<g transform="translate(${x},${y}) scale(${(o.flip ? -1 : 1) * s},${s})">`;
  g += `<ellipse cx="0" cy="0" rx="70" ry="6" fill="#1a1030" opacity=".18"/>`;
  g += `<path d="M-46,-110 L-60,-150 L-78,-152" stroke="${BB.ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  g += `<path d="M-50,-60 L44,-60 Q56,-60 52,-80 L40,-112 Q30,-120 -6,-120 Q-46,-118 -54,-92 Z" fill="${c}" stroke="${BB.ink}" stroke-width="2.6"/>`;
  if (o.hood !== false) g += `<path d="M-10,-120 Q30,-170 66,-104 Q58,-98 52,-102 Q30,-148 -4,-114Z" fill="${c2}" stroke="${BB.ink}" stroke-width="2.6"/>`;
  g += `<path d="M-40,-60 L-30,-14 M40,-60 L30,-14" stroke="${BB.ink}" stroke-width="4" stroke-linecap="round"/>`;
  for (const wx of [-32, 32]) g += `<g transform="translate(${wx},-14) rotate(${spin})"><circle r="14" fill="#2b2f45" stroke="${BB.ink}" stroke-width="2"/><circle r="5" fill="#c0c7cf"/><path d="M-10,0 h20 M0,-10 v20" stroke="#c0c7cf" stroke-width="1.6"/></g>`;
  return g + `</g>`;
}
const strollerSeat = (x, y, o = {}) => ({ x: x + (o.flip ? -1 : 1) * 4 * (o.s || 1), y: y - 70 * (o.s || 1) });

// ================= perspective sets (EP7, built on depth.js: dpProj / dpPoly / DPC) =================
// eye at Y=0, floor Y=1.6, metres. Draw back to front. Each returns the BG layer.
const qX = (X, y0, y1, z0, z1) => [dpProj(X, y0, z0), dpProj(X, y0, z1), dpProj(X, y1, z1), dpProj(X, y1, z0)];      // quad on a side wall (plane X)
const qY = (Y, x0, x1, z0, z1) => [dpProj(x0, Y, z0), dpProj(x1, Y, z0), dpProj(x1, Y, z1), dpProj(x0, Y, z1)];      // quad on floor / ceiling (plane Y)
const qZ = (Z, x0, x1, y0, y1) => [dpProj(x0, y0, Z), dpProj(x1, y0, Z), dpProj(x1, y1, Z), dpProj(x0, y1, Z)];      // quad facing us (plane Z)

// city street seen along the sidewalk: shops on the left, road + the bus pulling away on the right
function streetPersp(t, o = {}) {
  const FL = 1.6, ZB = 46, busZ = o.busZ == null ? 99 : o.busZ;
  let s = `<rect x="-200" y="-200" width="1680" height="1200" fill="url(#sky)"/>`;
  // far side of the road: a row of facades on plane X=10
  for (let z = 2, i = 0; z < ZB; i++) { const w = 3 + rnd(i + 3) * 3, h = 5 + rnd(i + 9) * 9, c = ['#f6c28b', '#8ec5e8', '#ef8f7a', '#b9a3e3', '#9fd8b8', '#f3dd8a'][i % 6];
    s += dpPoly(qX(10, FL - h, FL, z, z + w), c) + dpPoly(qX(10, FL - h - .3, FL - h, z - .1, z + w + .1), shadeC(c, -.15));
    for (let wy = FL - h + .8; wy < FL - 1.2; wy += 1.5) for (let wz = z + .5; wz < z + w - .6; wz += 1.1) s += dpPoly(qX(10, wy, wy + .8, wz, wz + .6), '#fff7e6');
    z += w + .2; }
  s += dpPoly(qY(FL, 8, 10, 1, ZB), '#efe5d6');                                                // far sidewalk
  s += dpPoly(qY(FL + .02, 1.1, 8, .6, ZB), '#4b4f5d');                                         // road
  for (let z = 1; z < ZB; z += 3) s += dpPoly(qY(FL + .01, 4.4, 4.6, z, z + 1.5), '#f5e7a1');   // centre dashes
  // the bus driving away (rear + left side)
  if (busZ < 60) { const x0 = 2.1, x1 = 4.5, top = FL - 3.1;
    s += dpPoly(qX(x0, top, FL - .3, busZ, busZ + 11), '#ffb347') + dpPoly(qX(x0, top + .5, top + 1.5, busZ + .5, busZ + 10.5), '#bfe6ff');
    s += dpPoly(qZ(busZ, x0, x1, top, FL - .3), '#ff9f43') + dpPoly(qZ(busZ, x0 + .3, x1 - .3, top + .4, top + 1.5), '#9fd3ff');
    const [w0, w1] = [dpProj(x0 + .5, FL - .3, busZ), dpProj(x1 - .5, FL - .3, busZ)], wr = .45 * DPC.f / busZ;
    s += `<circle cx="${w0[0]}" cy="${w0[1]}" r="${wr}" fill="#2b2f45"/><circle cx="${w1[0]}" cy="${w1[1]}" r="${wr}" fill="#2b2f45"/>`;
    for (const sx of [x0 + .25, x1 - .25]) { const lp = dpProj(sx, FL - 1.1, busZ); s += `<circle cx="${lp[0]}" cy="${lp[1]}" r="${.13 * DPC.f / busZ}" fill="#ff4d4d"/>`; } }
  s += dpPoly(qY(FL - .12, -2.6, 1.1, .3, ZB), '#efe5d6') + dpPoly(qX(1.1, FL - .12, FL, .3, ZB), '#cfc2ae');   // sidewalk + curb
  for (let z = 1; z < ZB; z += 1.5) s += dpPoly(qY(FL - .119, -2.6, 1.1, z, z + .03), '#dccfbb');
  // shops on the left (plane X=-2.6)
  for (let z = .3, i = 0; z < ZB; i++) { const w = 4 + rnd(i + 21) * 3, c = ['#ef8f7a', '#8ec5e8', '#f6c28b', '#b9a3e3', '#9fd8b8'][i % 5], ac = ['#ff6b6b', '#4ecdc4', '#ffb347'][i % 3];
    s += dpPoly(qX(-2.6, FL - 9, FL, z, z + w), c);
    s += dpPoly(qX(-2.6, FL - 2.7, FL - .1, z + .4, z + w - .4), '#3a3550') + dpPoly(qX(-2.6, FL - 2.6, FL - .2, z + .5, z + w - .5), '#ffe7b0', 'opacity=".55"');
    s += dpPoly(qX(-2.6 + .9, FL - 3.2, FL - 2.85, z + .2, z + w - .2), ac) + dpPoly([dpProj(-2.6, FL - 3.4, z + .2), dpProj(-2.6, FL - 3.4, z + w - .2), dpProj(-1.7, FL - 2.85, z + w - .2), dpProj(-1.7, FL - 2.85, z + .2)], ac, 'opacity=".9"');
    for (let wy = FL - 8.2; wy < FL - 4; wy += 1.6) for (let wz = z + .6; wz < z + w - .8; wz += 1.3) s += dpPoly(qX(-2.6, wy, wy + .9, wz, wz + .7), '#fff7e6');
    z += w; }
  // lamp posts + trees along the curb
  for (let z = 3; z < ZB; z += 7) { const a = dpProj(.8, FL - 4.2, z), b = dpProj(.8, FL - .12, z), w = .12 * DPC.f / z;
    s += `<rect x="${a[0] - w / 2}" y="${a[1]}" width="${w}" height="${b[1] - a[1]}" fill="#3a3550"/><circle cx="${a[0]}" cy="${a[1]}" r="${w * 1.8}" fill="#fff6c9"/>`;
    const tr = dpProj(.6, FL - 2.6, z + 3.5), r = 1.1 * DPC.f / (z + 3.5), tb = dpProj(.6, FL - .12, z + 3.5);
    s += `<rect x="${tr[0] - r * .1}" y="${tr[1]}" width="${r * .2}" height="${tb[1] - tr[1]}" fill="#7a5236"/><circle cx="${tr[0]}" cy="${tr[1]}" r="${r}" fill="#5dbb63"/><circle cx="${tr[0] - r * .4}" cy="${tr[1] + r * .2}" r="${r * .6}" fill="#4fa956"/>`; }
  return s;
}

// supermarket aisle: shelves both sides, shiny floor, light strips, an end cap far away
function aislePersp(t, o = {}) {
  const FL = 1.6, HW = 1.5, ZB = 18, CL = -1.5;
  let s = `<rect x="-200" y="-200" width="1680" height="1200" fill="#e9eef2"/>`;
  s += dpPoly(qY(CL, -HW, HW, .3, ZB), '#f4f6f8');
  for (let z = 1; z < ZB; z += 2.2) s += dpPoly(qY(CL + .01, -.35, .35, z, z + 1.5), '#fffbe8');
  s += dpPoly(qZ(ZB, -HW, HW, CL, FL), '#ffd23f') + `<text x="${dpProj(0, -.7, ZB)[0]}" y="${dpProj(0, -.4, ZB)[1]}" ${F} font-weight="700" font-size="${.55 * DPC.f / ZB}" text-anchor="middle" fill="#1b1a2a">SALE</text>`;
  s += dpPoly(qY(FL, -HW, HW, .3, ZB), '#d9dee6');
  for (let z = 1; z < ZB; z += 1.2) s += dpPoly(qY(FL - .001, -HW, HW, z, z + .03), '#c9cfd9');
  s += dpPoly(qY(FL - .002, -.6, .6, .3, ZB), '#fff', 'opacity=".25"');
  const PC = ['#ff6b6b', '#4ecdc4', '#ffd23f', '#ff9f43', '#b9a3e3', '#7ed957', '#ff7fb0', '#6ec6ff'];
  for (const sd of [-1, 1]) {
    const X = sd * HW;
    s += dpPoly(qX(X, -.7, FL, .3, ZB), '#c0c7cf');
    for (let row = 0; row < 5; row++) {
      const y1 = FL - .15 - row * .46, y0 = y1 - .38;
      for (let z = .4, i = 0; z < ZB - .2; i++) { const w = .28 + rnd(i * 5 + row * 31 + (sd > 0 ? 7 : 0)) * .22, hh = .2 + rnd(i * 3 + row * 17 + sd) * .16;
        s += dpPoly(qX(X - sd * .02, y1 - hh, y1, z, z + w), PC[(i + row * 3 + (sd > 0 ? 2 : 0)) % PC.length]); z += w + .03; }
      s += dpPoly(qX(X - sd * .03, y1, y1 + .06, .3, ZB), '#8d99ae');
    }
    s += dpPoly(qX(X, -.75, -.6, .3, ZB), '#ff6b6b');
  }
  return s;
}
// shopping cart (screen space). Baby sits at cartSeat()
function cart(x, y, s, t, o = {}) {
  const ink = BB.ink; let g = `<g transform="translate(${x},${y}) scale(${(o.flip ? -1 : 1) * s},${s})">`;
  g += `<ellipse cx="0" cy="0" rx="60" ry="5" fill="#1a1030" opacity=".15"/>`;
  g += `<path d="M-50,-90 L50,-90 L40,-40 L-38,-40Z" fill="#dfe6ee" stroke="${ink}" stroke-width="2.4"/>`;
  for (let i = -40; i <= 40; i += 10) g += `<path d="M${i},-90 L${i * .8},-40" stroke="#9aa3b5" stroke-width="1.4"/>`;
  g += `<path d="M-46,-74 L46,-74 M-42,-58 L44,-58" stroke="#9aa3b5" stroke-width="1.4"/>`;
  g += `<path d="M50,-90 L66,-112 L76,-112" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="70" y="-118" width="10" height="12" rx="3" fill="#ff6b6b"/>`;
  g += `<path d="M-38,-40 L-34,-10 M40,-40 L34,-10 M-36,-10 L36,-10" stroke="${ink}" stroke-width="3"/>`;
  for (const wx of [-32, 32]) g += `<circle cx="${wx}" cy="-6" r="6" fill="#2b2f45"/>`;
  return g + `</g>`;
}
const cartSeat = (x, y, s, o = {}) => ({ x: x + (o.flip ? -1 : 1) * 30 * s, y: y - 86 * s });

// café: back wall with counter + menu, window wall on the right, wood floor, pendant lamps
function cafePersp(t, o = {}) {
  const FL = 1.6, HW = 3.4, ZB = 8, CL = -1.4;
  let s = `<rect x="-200" y="-200" width="1680" height="1200" fill="#2f5d50"/>`;
  s += dpPoly(qY(CL, -HW, HW, .3, ZB), '#264b41');
  s += dpPoly(qZ(ZB, -HW, HW, CL, FL), '#33695a');
  const mb = qZ(ZB - .01, -2.6, -.4, -1.1, -.1); s += dpPoly(mb, '#1f2a26', `stroke="#c49a6c" stroke-width="${.08 * DPC.f / ZB}"`);
  const mt = dpProj(-1.5, -.82, ZB), fs = .2 * DPC.f / ZB; s += `<text x="${mt[0]}" y="${mt[1]}" ${F} font-weight="700" font-size="${fs}" text-anchor="middle" fill="#fff">MENU</text>`;
  for (let i = 0; i < 3; i++) { const p = dpProj(-2.4, -.55 + i * .17, ZB); s += `<rect x="${p[0]}" y="${p[1]}" width="${1.7 * DPC.f / ZB}" height="${.05 * DPC.f / ZB}" rx="2" fill="#e9e3d6" opacity=".7"/>`; }
  s += dpPoly(qZ(ZB - .9, -HW, .6, .5, FL), '#a8714d') + dpPoly(qY(.5, -HW, .6, ZB - 1.5, ZB - .9), '#c48a5c');      // counter
  s += dpPoly(qZ(ZB - 1.55, -2.2, -1.6, .1, .5), '#c0c7cf');                                                          // espresso machine
  s += dpPoly(qX(HW, CL, FL, .3, ZB), '#3a7564');
  for (let z = .6; z < ZB - .5; z += 2.2) { s += dpPoly(qX(HW - .01, -.9, .9, z, z + 1.7), '#ffe9b8'); s += dpPoly(qX(HW - .02, -.9, .9, z + .82, z + .88), '#3a7564'); }
  s += dpPoly(qX(-HW, CL, FL, .3, ZB), '#2a5448');
  s += dpPoly(qY(FL, -HW, HW, .3, ZB), '#8a5a3c');
  for (let x = -HW; x < HW; x += .45) s += `<path d="M${dpProj(x, FL, .3).join(',')} L${dpProj(x, FL, ZB).join(',')}" stroke="#6f4630" stroke-width="2"/>`;
  for (const [x, z] of [[-1.6, 3], [1.2, 4.5], [-.4, 6]]) { const a = dpProj(x, CL, z), b = dpProj(x, -.6, z), r = .22 * DPC.f / z; s += `<path d="M${a[0]},${a[1]} L${b[0]},${b[1]}" stroke="#1f2a26" stroke-width="2"/><circle cx="${b[0]}" cy="${b[1] + r}" r="${r * 2.6}" fill="url(#lamp)"/><path d="M${b[0] - r},${b[1] + r} Q${b[0]},${b[1] - r * .6} ${b[0] + r},${b[1] + r}Z" fill="#ff8c5a"/>`; }
  return s;
}
// a round café table (screen space, from a perspective point)
function cafeTable(X, Z, t) { const FL = 1.6, top = dpProj(X, .85, Z), ft = dpProj(X, FL, Z), r = .45 * DPC.f / Z; return `<rect x="${top[0] - r * .08}" y="${top[1]}" width="${r * .16}" height="${ft[1] - top[1]}" fill="#3a3550"/><ellipse cx="${ft[0]}" cy="${ft[1]}" rx="${r * .5}" ry="${r * .1}" fill="#3a3550"/><ellipse cx="${top[0]}" cy="${top[1]}" rx="${r}" ry="${r * .24}" fill="#f2e3cf" stroke="${BB.ink}" stroke-width="2"/>`; }

// apartment hallway (night by default): doors both sides, the neighbour's door on the right with light under it
function hallPersp(t, o = {}) {
  const FL = 1.6, HW = 1.15, ZB = 12, CL = -.95, night = o.night !== false;
  const wall = night ? '#4a4672' : '#efe1c8', wall2 = night ? '#403d66' : '#e5d5b9', floor = night ? '#3a3556' : '#b98e6a';
  let s = `<rect x="-200" y="-200" width="1680" height="1200" fill="${wall}"/>`;
  s += dpPoly(qY(CL, -HW, HW, .3, ZB), night ? '#35325a' : '#f6ecdb');
  for (let z = 2; z < ZB; z += 3.5) { const p = dpProj(0, CL, z), r = .2 * DPC.f / z; s += `<ellipse cx="${p[0]}" cy="${p[1] + r * .3}" rx="${r * 1.4}" ry="${r * .5}" fill="${night ? '#ffe8b0' : '#fff'}" opacity="${night ? .55 : .9}"/>`; }
  s += dpPoly(qZ(ZB, -HW, HW, CL, FL), wall2) + dpPoly(qZ(ZB - .01, -.5, .5, -.5, .4), night ? '#1d2550' : '#9fd3ff') + dpPoly(qZ(ZB - .02, -.03, .03, -.5, .4), wall2);
  if (night) { const m = dpProj(.25, -.3, ZB); s += `<circle cx="${m[0]}" cy="${m[1]}" r="${.1 * DPC.f / ZB}" fill="#fff6c9"/>`; }
  for (const sd of [-1, 1]) {
    s += dpPoly(qX(sd * HW, CL, FL, .3, ZB), sd < 0 ? wall : wall2);
    for (const z of [2.2, 5.6, 9]) { if (sd > 0 && z === 2.2 && o.neighbour !== false) continue;
      s += dpPoly(qX(sd * HW, -.6, FL, z, z + .95), night ? '#6b4f3a' : '#a8714d') + dpPoly(qX(sd * HW, -.5, -.25, z + .3, z + .65), night ? '#c9b26a' : '#ffd23f');
      const kb = dpProj(sd * HW, .55, z + .8); s += `<circle cx="${kb[0]}" cy="${kb[1]}" r="${.035 * DPC.f / z}" fill="#ffd23f"/>`; }
  }
  if (o.neighbour !== false) {                                                       // neighbour's door (right wall, z 2.2) + light under it
    const z = 2.2; s += dpPoly(qX(HW, -.6, FL, z, z + .95), night ? '#7a5a42' : '#a8714d');
    const np = dpProj(HW, -.4, z + .47); s += `<text x="${np[0]}" y="${np[1]}" ${F} font-weight="700" font-size="${.13 * DPC.f / (z + .47)}" text-anchor="middle" fill="#ffd23f">4B</text>`;
    const kb = dpProj(HW, .55, z + .12); s += `<circle cx="${kb[0]}" cy="${kb[1]}" r="${.04 * DPC.f / z}" fill="#ffd23f"/>`;
    if (night) s += dpPoly([dpProj(HW, FL - .03, z), dpProj(HW, FL - .03, z + .95), dpProj(HW - .7, FL, z + 1.2), dpProj(HW - .7, FL, z - .2)], '#ffd27a', `opacity="${.45 + .1 * Math.sin(t * 3)}" filter="url(#blur6)"`);
  }
  s += dpPoly(qY(FL, -HW, HW, .3, ZB), floor) + dpPoly(qY(FL - .001, -.5, .5, .3, ZB), night ? '#5a2f4a' : '#c0504d');
  if (night && o.neighbour !== false) s += dpPoly([dpProj(HW, FL - .002, 2.2), dpProj(HW, FL - .002, 3.15), dpProj(HW - .6, FL - .002, 3.3), dpProj(HW - .6, FL - .002, 2.05)], '#ffd27a', 'opacity=".5"');
  return s;
}

// a baby's sock (screen space) and a baby bottle (screen space, tilted toward the mouth)
function sockSVG(x, y, s = 1, rot = 0, c = '#ffd6df') { return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-6,-10 L4,-10 L4,2 Q12,2 12,8 Q12,13 4,13 L-6,13Z" fill="${c}" stroke="${BB.ink}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-6,-6 h10" stroke="#ff9fb6" stroke-width="2"/></g>`; }
function bottleSVG(x, y, s = 1, rot = 0) { return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-7" y="-4" width="14" height="30" rx="5" fill="#f4fbff" stroke="${BB.ink}" stroke-width="1.8"/><rect x="-6" y="10" width="12" height="15" rx="3" fill="#fff4e0"/><rect x="-8" y="-9" width="16" height="6" rx="2" fill="#8fd0ff" stroke="${BB.ink}" stroke-width="1.6"/><path d="M-3,-9 Q0,-18 3,-9Z" fill="#ffc89a" stroke="${BB.ink}" stroke-width="1.4"/></g>`; }
