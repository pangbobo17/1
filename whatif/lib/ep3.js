// ===== ep3.js: EP3 (never sleep) shared scenes & props — night sky, skyline with dream bubbles, whale bus, rooftop, bedroom =====
// RULE: anything that spans shots is timed off a line (t - at(key)), never shot-local `lt`.
let _cid = 0;                                            // unique clipPath ids within one frame
const cid = () => 'c3_' + (_cid++);
const EP3DEFS = `<defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0e2c"/><stop offset=".55" stop-color="#1f2258"/><stop offset="1" stop-color="#4b3a7c"/></linearGradient>
<radialGradient id="dglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c4" stop-opacity=".85"/><stop offset=".5" stop-color="#ffcf7a" stop-opacity=".3"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
<radialGradient id="moonG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d6" stop-opacity="0"/></radialGradient>
<radialGradient id="winG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd98a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>`;

// ---------------- sky ----------------
function nightSky(t, o = {}) {
  let s = EP3DEFS + `<rect x="-900" y="-700" width="3200" height="1500" fill="url(#nsky)"/>`;
  for (let i = 0; i < 110; i++) {
    const x = -500 + rnd(i + 700) * 2300, y = -400 + rnd(i + 800) * 760, r = .8 + rnd(i + 900) * 2.2;
    const tw = .25 + .75 * Math.abs(Math.sin(t * (1.2 + rnd(i) * 2.5) + i));
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${tw}"/>`;
  }
  const mx = o.moonX || 1060, my = o.moonY || 110;
  s += `<circle cx="${mx}" cy="${my}" r="130" fill="url(#moonG)"/><circle cx="${mx}" cy="${my}" r="46" fill="#fff4cf"/><circle cx="${mx - 14}" cy="${my - 8}" r="9" fill="#efe1b0"/><circle cx="${mx + 12}" cy="${my + 14}" r="6" fill="#efe1b0"/>`;
  for (let i = 0; i < 5; i++) {                            // slow wispy clouds
    const cx = ((rnd(i + 40) * 2600 + t * (10 + i * 4)) % 2800) - 900, cy = 40 + rnd(i + 41) * 220, sc = .8 + rnd(i + 42) * .9;
    s += `<g transform="translate(${cx},${cy}) scale(${sc})" opacity=".18"><ellipse cx="0" cy="0" rx="110" ry="18" fill="#c9c6ff"/><ellipse cx="40" cy="-10" rx="60" ry="16" fill="#c9c6ff"/></g>`;
  }
  return s;
}

// ---------------- dream bubbles ----------------
// kind -> [background colour, icon(t, r)]  (icons drawn centred, radius r)
const DREAM = {
  dog: ['#8fd6ff', (t, r) => { const run = t * 9;
    let g = `<rect x="${-r}" y="${r * .25}" width="${2 * r}" height="${r}" fill="#f6d79b"/><rect x="${-r}" y="${r * .05}" width="${2 * r}" height="${r * .22}" fill="#3fa7e0"/><circle cx="${r * .5}" cy="${-r * .45}" r="${r * .18}" fill="#fff3a8"/>`;
    const bx = Math.sin(t * 1.3) * r * .15, by = r * .12 - Math.abs(Math.sin(run)) * r * .08;
    g += `<g transform="translate(${bx},${by}) scale(${r / 40})"><path d="M-14,-4 q-10,-8 -14,-14" stroke="#b5743e" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    for (const [lx, ph] of [[-9, 0], [-3, Math.PI], [7, Math.PI / 2], [12, 3 * Math.PI / 2]]) g += `<path d="M${lx},4 l${Math.sin(run + ph) * 5},9" stroke="#b5743e" stroke-width="3.6" stroke-linecap="round"/>`;
    g += `<ellipse cx="0" cy="0" rx="16" ry="8" fill="#d08b4e"/><circle cx="16" cy="-7" r="7.5" fill="#d08b4e"/><path d="M13,-13 q-4,-6 1,-7 q2,4 2,7z" fill="#8a5428"/><circle cx="19" cy="-8" r="1.5" fill="#17151f"/><circle cx="23" cy="-5" r="1.6" fill="#17151f"/></g>`;
    return g; }],
  stars: ['#1d2a6b', (t, r) => { let g = `<path transform="translate(${-r * .35},${-r * .2}) scale(${r / 40})" d="M0,-16 a16,16 0 1,0 12,26 a12,12 0 1,1 -12,-26z" fill="#ffe27a"/>`;
    for (let i = 0; i < 7; i++) { const x = (rnd(i + 3) - .5) * r * 1.5, y = (rnd(i + 13) - .5) * r * 1.4, k = .5 + .5 * Math.abs(Math.sin(t * 3 + i)); g += `<path transform="translate(${x},${y}) scale(${r / 60 * (.6 + k * .6)})" d="M0,-8 Q1.4,-1.4 8,0 Q1.4,1.4 0,8 Q-1.4,1.4 -8,0 Q-1.4,-1.4 0,-8Z" fill="#fff8c8" opacity="${.5 + .5 * k}"/>`; }
    return g; }],
  fish: ['#4ecdc4', (t, r) => { const sw = Math.sin(t * 4) * r * .2; let g = '';
    for (let i = 0; i < 4; i++) g += `<circle cx="${(rnd(i + 5) - .5) * r * 1.4}" cy="${r * .6 - ((t * 20 + i * 30) % (r * 1.6))}" r="${r * .06}" fill="none" stroke="#fff" stroke-width="1.5" opacity=".8"/>`;
    return g + `<g transform="translate(${sw},0) scale(${r / 40})"><ellipse cx="0" cy="0" rx="16" ry="10" fill="#ff8c42"/><path d="M14,0 l12,-9 v18z" fill="#ff8c42"/><circle cx="-8" cy="-2" r="2.2" fill="#17151f"/><path d="M0,-9 v18" stroke="#fff" stroke-width="2.5" opacity=".7"/></g>`; }],
  balloon: ['#ffd1dc', (t, r) => { const y = Math.sin(t * 1.5) * r * .12; let g = '';
    [['#ff6b6b', -.3], ['#ffd23f', .05], ['#4ecdc4', .35]].forEach(([c, dx], i) => { const bx = dx * r, by = y - r * .2 + i * 3; g += `<path d="M${bx},${by + r * .3} q${-r * .05},${r * .25} ${r * .02},${r * .6}" stroke="#6d6880" stroke-width="1.4" fill="none"/><ellipse cx="${bx}" cy="${by}" rx="${r * .22}" ry="${r * .28}" fill="${c}"/>`; });
    return g; }],
  plane: ['#bfe6ff', (t, r) => { const x = ((t * 18) % (r * 2.6)) - r * 1.3;
    return `<ellipse cx="${-r * .4}" cy="${r * .3}" rx="${r * .5}" ry="${r * .16}" fill="#fff"/><ellipse cx="${r * .4}" cy="${-r * .35}" rx="${r * .4}" ry="${r * .13}" fill="#fff"/><g transform="translate(${x},${Math.sin(t * 2) * 4}) scale(${r / 40})"><path d="M-16,0 L16,0 L22,-3 L16,-5 L-14,-5Z" fill="#ff7a3d"/><path d="M-2,-3 L-10,-16 L-4,-16 L6,-3Z M-2,-2 L-10,10 L-4,10 L6,-2Z" fill="#e05a22"/><path d="M-14,-5 L-18,-13 L-12,-13 L-9,-5Z" fill="#e05a22"/></g>`; }],
  flower: ['#c9f2c7', (t, r) => { let g = `<rect x="${-r}" y="${r * .35}" width="${2 * r}" height="${r}" fill="#6bc46d"/>`;
    for (let j = 0; j < 3; j++) { const fx = (j - 1) * r * .55, fy = r * .1 + (j % 2) * r * .15, sc = r / 60 * (1 + .1 * Math.sin(t * 2 + j));
      g += `<path d="M${fx},${fy} v${r * .3}" stroke="#3f8f45" stroke-width="2.5"/><g transform="translate(${fx},${fy}) scale(${sc}) rotate(${t * 20 + j * 30})">`; for (let p = 0; p < 5; p++) g += `<ellipse cx="0" cy="-8" rx="5" ry="8" fill="${['#ff7fb0', '#ffd23f', '#b9a3e3'][j]}" transform="rotate(${p * 72})"/>`; g += `<circle r="4.5" fill="#fff3a8"/></g>`; }
    return g; }],
  kite: ['#9fe0ff', (t, r) => { const x = Math.sin(t * 1.2) * r * .25, y = -r * .2 + Math.cos(t * 1.6) * r * .1;
    return `<path d="M${x},${y + r * .3} Q${x - r * .2},${y + r * .6} ${x + r * .1},${y + r}" stroke="#fff" stroke-width="1.6" fill="none"/><g transform="translate(${x},${y}) rotate(${Math.sin(t * 2) * 10}) scale(${r / 40})"><path d="M0,-18 L13,0 L0,14 L-13,0Z" fill="#ff4d6d"/><path d="M0,-18 L0,14 M-13,0 L13,0" stroke="#fff" stroke-width="2"/></g>`; }],
  boat: ['#5fb8f5', (t, r) => { const y = Math.sin(t * 2) * r * .06;
    let g = `<rect x="${-r}" y="${r * .25}" width="${2 * r}" height="${r}" fill="#2f86c9"/>`;
    for (let i = 0; i < 3; i++) g += `<path d="M${-r + ((t * 15 + i * 25) % (2 * r))},${r * .35 + i * 7} q5,-4 10,0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>`;
    return g + `<g transform="translate(0,${r * .2 + y}) scale(${r / 40})"><path d="M-16,0 L16,0 L11,7 L-11,7Z" fill="#f4f1ea"/><path d="M0,-2 V-26" stroke="#8a5a3c" stroke-width="2.4"/><path d="M1,-25 L15,-5 L1,-5Z" fill="#ffd23f"/></g>`; }],
  cake: ['#ffe3ec', (t, r) => { const f = 1 + .12 * Math.sin(t * 14);
    return `<g transform="scale(${r / 40})"><rect x="-16" y="-2" width="32" height="18" rx="3" fill="#ff9fb6"/><rect x="-16" y="-2" width="32" height="5" fill="#fff"/><rect x="-1.5" y="-14" width="3" height="12" fill="#4ecdc4"/><path transform="translate(0,-16) scale(${f})" d="M0,-6 Q4,0 0,3 Q-4,0 0,-6Z" fill="#ffb347"/></g>`; }],
};
const DREAM_KINDS = Object.keys(DREAM);
// a dream bubble with a little thought-trail down to (tx,ty). a = opacity/pop 0..1
function dreamBubble(x, y, r, kind, t, a = 1, o = {}) {
  if (a <= 0) return '';
  const [bg, icon] = DREAM[kind] || DREAM.stars, id = cid(), by = y + Math.sin(t * .9 + x * .013) * r * .12;
  let g = '';
  if (o.tx != null) { const tx = o.tx, ty = o.ty; g += `<circle cx="${lerp(tx, x, .3)}" cy="${lerp(ty, by + r, .3)}" r="${r * .07 + 1.5}" fill="#fff3c4" opacity="${.75 * a}"/><circle cx="${lerp(tx, x, .62)}" cy="${lerp(ty, by + r, .62)}" r="${r * .11 + 2}" fill="#fff3c4" opacity="${.75 * a}"/>`; }
  g += `<g transform="translate(${x},${by}) scale(${a})"><circle r="${r * 1.7}" fill="url(#dglow)" opacity="${.55 + .15 * Math.sin(t * 2 + x)}"/><clipPath id="${id}"><circle r="${r}"/></clipPath><circle r="${r}" fill="${bg}"/><g clip-path="url(#${id})">${icon(t, r)}</g>`;
  g += `<circle r="${r}" fill="none" stroke="#fff6d8" stroke-width="${Math.max(2, r * .07)}" opacity=".9"/><path d="M${-r * .6},${-r * .45} A${r * .78},${r * .78} 0 0 1 ${-r * .1},${-r * .78}" stroke="#fff" stroke-width="${Math.max(1.5, r * .06)}" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
  return g;
}

// ---------------- city skyline seen from a rooftop ----------------
// deterministic buildings; returns {svg, wins:[{x,y,w,h,lit,kind,dream}]}
const SKY_B = (() => {
  const B = []; let x = -420, i = 0;
  while (x < 1900) { const w = 120 + rnd(i + 500) * 110, h = 170 + rnd(i + 520) * 260; B.push({ x, w, h, i }); x += w + 10 + rnd(i + 540) * 20; i++; }
  return B;
})();
let SKY_WINS = [];
const bubR = w => 15 + rnd(w.seed + 77) * 9;
const bubPos = w => [w.x + 13 + (rnd(w.seed + 79) - .5) * 20, w.y - 22 - bubR(w)];   // centre (before bob)
const MY_WIN = { x: 846, y: 372, w: 26, h: 34 };          // your lit window (only window with no dream) — snapped to a real window below
(() => { let best = null, bd = 1e9;
  for (const b of SKY_B) { const top = 600 - b.h; for (let wy = top + 22; wy < 570; wy += 50) for (let wx = b.x + 16; wx < b.x + b.w - 36; wx += 40) { const d = Math.hypot(wx - 846, wy - 380); if (d < bd) { bd = d; best = [wx, wy]; } } }
  MY_WIN.x = best[0]; MY_WIN.y = best[1]; })();
function skyline(t, o = {}) {
  const base = o.base || 600, dreamA = o.dreamA != null ? o.dreamA : 1;
  let s = '';
  for (let i = 0; i < 26; i++) { const x = -500 + i * 95, h = 120 + rnd(i + 600) * 200; s += `<rect x="${x}" y="${base - 60 - h}" width="88" height="${h + 60}" fill="#191b46"/>`; }   // far layer
  const wins = [];
  for (const b of SKY_B) {
    const top = base - b.h, cols = ['#2b2c63', '#302a5e', '#252a5a', '#33305f'], c = cols[b.i % 4];
    s += `<rect x="${b.x}" y="${top}" width="${b.w}" height="${b.h + 80}" fill="${c}"/><rect x="${b.x + b.w - 14}" y="${top}" width="14" height="${b.h + 80}" fill="#000" opacity=".18"/><rect x="${b.x - 5}" y="${top - 9}" width="${b.w + 10}" height="11" rx="3" fill="#3d3a74"/>`;
    if (rnd(b.i + 560) > .55) s += `<path d="M${b.x + b.w * .7},${top - 9} v-38 M${b.x + b.w * .7 - 9},${top - 34} h18" stroke="#3d3a74" stroke-width="3"/><circle cx="${b.x + b.w * .7}" cy="${top - 48}" r="3.5" fill="#ff5a5a" opacity="${.4 + .6 * (Math.sin(t * 3 + b.i) > 0)}"/>`;
    let j = 0;
    for (let wy = top + 22; wy < base - 30; wy += 50) for (let wx = b.x + 16; wx < b.x + b.w - 36; wx += 40) {
      const mine = wx === MY_WIN.x && wy === MY_WIN.y;
      const lit = mine || rnd(b.i * 31 + j * 7 + 5) < .05, dream = !lit && rnd(b.i * 17 + j * 3 + 1) < .42;
      wins.push({ x: wx, y: wy, w: 26, h: 34, lit, mine, dream, kind: DREAM_KINDS[(b.i * 7 + j * 3) % DREAM_KINDS.length], seed: b.i * 31 + j });
      if (lit) s += `<rect x="${wx - 14}" y="${wy - 14}" width="54" height="62" fill="url(#winG)"/>`;
      s += `<rect x="${wx}" y="${wy}" width="26" height="34" rx="3" fill="${lit ? '#ffd98a' : '#141638'}"/>`;
      if (lit) s += `<rect x="${wx + 3}" y="${wy + 3}" width="9" height="28" fill="#fff3c4" opacity=".6"/>`;
      j++;
    }
  }
  SKY_WINS = wins;
  if (dreamA > 0) for (const w of wins) if (w.dream) {
    const r = bubR(w), ph = rnd(w.seed + 78), a = dreamA * clamp(o.dreamAt ? seg(t, o.dreamAt + ph * 1.2, o.dreamAt + ph * 1.2 + .5) : 1);
    const [bx, by] = bubPos(w);
    if (Math.hypot(bx - MY_WIN.x - 13, by - MY_WIN.y - 17) < 62 || Math.hypot(bx - MY_WIN.x - 13, by - MY_WIN.y + 46) < 58) continue;   // keep your window and its empty spot clear
    s += dreamBubble(bx, by, r, w.kind, t, a, { tx: w.x + 13, ty: w.y });
  }
  return s;
}
// empty dashed outline over your window ("no dream here")
function emptyDream(t, a = 1) {
  if (a <= 0) return '';
  const x = MY_WIN.x + 13, y = MY_WIN.y - 46 + Math.sin(t * .9) * 2;
  return `<g opacity="${a}"><circle cx="${x}" cy="${y}" r="22" fill="none" stroke="#fff6d8" stroke-width="3" stroke-dasharray="7 6" transform="rotate(${t * 20} ${x} ${y})"/>${label(x, y + 9, '?', 26, 700, '#fff6d8')}</g>`;
}

// ---------------- the whale bus (Maya's dream) ----------------
function whaleBus(x, y, s, t, o = {}) {
  const a = o.a != null ? o.a : 1, tail = Math.sin(t * 1.6) * 10, sw = Math.sin(t * 2.4) * 14, sil = o.sil;   // sil = dark silhouette for the teaser
  const body = sil ? '#262a68' : '#5b7fd6', belly = sil ? '#2c3174' : '#cfe0ff', win = sil ? '#ffd98a' : '#fff6c8';
  let g = `<g transform="translate(${x},${y}) scale(${s})" opacity="${a}">`;
  g += `<path d="M150,-10 Q205,${-20 + tail} 230,${-48 + tail} Q215,${-8 + tail * .5} 238,${18 + tail} Q200,${8 + tail * .6} 150,18Z" fill="${body}"/>`;
  g += `<path d="M-170,0 Q-170,-80 -40,-86 Q120,-90 160,-6 Q150,40 40,52 Q-160,60 -170,0Z" fill="${body}"/><path d="M-160,18 Q-60,58 120,30 Q60,58 -60,56 Q-150,48 -160,18Z" fill="${belly}"/>`;
  for (let i = 0; i < 5; i++) g += `<rect x="${-110 + i * 48}" y="-40" width="30" height="24" rx="6" fill="${win}" opacity="${sil ? .35 : .9}"/>`;
  g += `<circle cx="-136" cy="-14" r="6" fill="${sil ? '#2a2f66' : '#17151f'}"/><path d="M-40,40 q20,30 50,28" stroke="${body}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  g += `<g transform="translate(-60,52) rotate(${sw})"><path d="M0,0 v12" stroke="${sil ? '#2a2f66' : '#8a5a3c'}" stroke-width="2.5"/><path d="M-9,24 Q-9,10 0,10 Q9,10 9,24Z" fill="${sil ? '#7a6a3a' : '#ffd23f'}"/><circle cx="0" cy="25" r="2.6" fill="${sil ? '#7a6a3a' : '#e0a800'}"/></g>`;
  if (o.inner) g += o.inner;
  return g + '</g>';
}

// ---------------- rooftop (foreground) ----------------
function roofFront(t) {
  let s = `<rect x="-600" y="600" width="2600" height="300" fill="#2c2752"/><rect x="-600" y="588" width="2600" height="16" rx="4" fill="#3e3872"/>`;
  s += `<rect x="1010" y="470" width="150" height="120" rx="10" fill="#4a4580"/><circle cx="1085" cy="530" r="42" fill="#36326a"/>`;     // AC unit with spinning fan
  for (let i = 0; i < 4; i++) { const a = t * 400 + i * 90; s += `<path transform="translate(1085,530) rotate(${a})" d="M0,0 Q14,-10 34,-4 Q16,6 0,0Z" fill="#6d68a8"/>`; }
  s += `<circle cx="1085" cy="530" r="7" fill="#8d88c8"/><path d="M-200,520 v70 M-230,540 h60" stroke="#4a4580" stroke-width="5"/>`;
  return s;
}

// ---------------- bedroom (our own poster over the old one) ----------------
const POSTER = `<rect x="860" y="130" width="140" height="190" rx="6" fill="#4ecdc4"/><path d="M885,225 Q885,195 925,193 Q965,192 975,222 Q965,246 925,247 Q888,247 885,225Z" fill="#2f6aa6"/><path d="M972,215 l20,-14 l-6,20 l8,12 z" fill="#2f6aa6"/><circle cx="898" cy="218" r="3" fill="#fff"/>` + label(930, 290, 'DREAM', 24, 700, '#fff');
function bedroom3(t, o = {}) {
  let s = (o.day ? bedroomDay(t) : bedroom()) + POSTER;
  if (!o.lamp) s = s.replace('<circle cx="1120" cy="380" r="110" fill="url(#lamp)"/>', '').replace('fill="#ffd23f"/>', 'fill="#8a7a3a"/>');
  s += `<rect x="300" y="470" width="120" height="130" rx="8" fill="#8a5a3c"/><rect x="292" y="462" width="136" height="14" rx="5" fill="#a0703f"/>`;   // nightstand
  if (!o.day) {                                           // moonlight through the window, curtains swaying
    s += `<path d="M120,120 L380,120 L560,600 L200,600Z" fill="#cfe4ff" opacity="${.07 + .02 * Math.sin(t * .7)}"/>`;
    const hx = ((t * 520) % 2600) - 700;                  // a passing car's headlights sweep across the wall
    s += `<path d="M${hx},40 L${hx + 160},40 L${hx + 260},600 L${hx - 60},600Z" fill="#fff4d0" opacity=".13" filter="url(#blur6)"/><path d="M${hx + 40},40 L${hx + 120},40 L${hx + 190},600 L${hx + 10},600Z" fill="#fff4d0" opacity=".12"/>`;
    const sw = Math.sin(t * 1.1) * 14;
    s += `<path d="M110,110 Q${150 + sw},230 ${120 + sw},350 L100,350 L100,110Z" fill="#5c4d9a"/><path d="M390,110 Q${350 - sw},230 ${380 - sw},350 L400,350 L400,110Z" fill="#5c4d9a"/>`;
  }
  return s;
}
// digital clock on the nightstand
function deskClock(x, y, txt, o = {}) {
  const sh = o.ring ? Math.sin(o.t * 70) * 7 : 0;
  return `<g transform="translate(${x + sh},${y}) rotate(${o.ring ? Math.sin(o.t * 50) * 4 : 0})" filter="url(#ds)"><rect x="-44" y="-30" width="88" height="44" rx="10" fill="#1b1a2a"/>${label(0, 2, txt, 24, 700, o.ring ? '#ff5a5a' : '#ff7a3d')}<rect x="-30" y="14" width="10" height="6" fill="#1b1a2a"/><rect x="20" y="14" width="10" height="6" fill="#1b1a2a"/></g>` +
    (o.ring ? `<path d="M${x - 58},${y - 30} l-14,-12 M${x + 58},${y - 30} l14,-12 M${x - 62},${y - 8} h-16 M${x + 62},${y - 8} h16" stroke="#ffd23f" stroke-width="5" stroke-linecap="round" opacity="${.5 + .5 * Math.sin(o.t * 30)}"/>` : '');
}
// blanket over a lying (or sitting) body
function blanket(x0, x1, y, t) { const w = Math.sin(t * 1.4) * 3; return `<path d="M${x0},${y + 6} Q${x0 + 30},${y - 12 + w} ${(x0 + x1) / 2},${y - 6 - w} Q${x1 - 40},${y - 14 + w} ${x1},${y} L${x1 + 10},${y + 90} L${x0 - 10},${y + 90}Z" fill="#7986cb"/><path d="M${x0 + 20},${y + 16} Q${(x0 + x1) / 2},${y + 2} ${x1 - 20},${y + 14}" stroke="#9aa5dd" stroke-width="5" fill="none" opacity=".7"/>`; }
const MUG = (t) => `<g transform="scale(1.15)"><rect x="-6" y="-9" width="12" height="12" rx="2" fill="#fff"/><path d="M6,-6 q5,0 5,4 q0,4 -5,4" stroke="#fff" stroke-width="2" fill="none"/>${[0, 1].map(i => `<path d="M${-2 + i * 4},${-12 - ((t * 10 + i * 5) % 8)} q-2,-3 0,-6" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/>`).join('')}</g>`;
// podcast app on a phone (screen-space overlay)
function podcastPhone(t, t0, cx = 640, cy = 360, z = 1) {
  const k = pop(t, t0, .35); if (!k) return '';
  let inner = `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#1e1b33"/>`;
  inner += `<rect x="-90" y="-210" width="180" height="180" rx="16" fill="#e9e3d6"/>${label(0, -185, 'TAX LAW TALK', 18, 700, '#1b1a2a')}`;
  const nod = Math.max(0, Math.sin((t - t0) * 1.6)) * 10;   // host's head slowly drooping
  inner += `<g transform="translate(0,${-95 + nod * .4}) rotate(${nod})"><circle r="38" fill="#c9a27e"/><path d="M-38,-6 Q-38,-44 0,-44 Q38,-44 38,-6 Q20,-26 0,-26 Q-20,-26 -38,-6Z" fill="#6b4a36"/><path d="M-20,4 q8,6 16,0 M6,4 q8,6 16,0" stroke="#17151f" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="-26" y="-6" width="22" height="16" rx="4" fill="none" stroke="#17151f" stroke-width="2"/><rect x="4" y="-6" width="22" height="16" rx="4" fill="none" stroke="#17151f" stroke-width="2"/></g>`;
  for (let i = 0; i < 3; i++) { const lt = (t - t0 + i * .7) % 2.1; inner += label(46 + lt * 14, -120 - lt * 26, 'z', 16 + i * 4, 700, '#4a90e2').replace('<text', `<text opacity="${1 - lt / 2.1}"`); }
  inner += label(0, 0, 'Ep. 214', 18, 600, '#fff') + label(0, 26, 'Depreciation, Part 9', 16, 500, '#9b95b3');
  for (let i = 0; i < 22; i++) { const h = 6 + Math.abs(Math.sin(t * 6 + i * .8)) * 20; inner += `<rect x="${-88 + i * 8}" y="${70 - h / 2}" width="5" height="${h}" rx="2" fill="#ff7a3d"/>`; }
  const p = .12 + (t - t0) * .01;
  inner += `<rect x="-90" y="120" width="180" height="6" rx="3" fill="#3a3650"/><rect x="-90" y="120" width="${180 * p}" height="6" rx="3" fill="#ffd23f"/>${label(-90, 148, '1:02:14', 13, 500, '#9b95b3', 'start')}${label(90, 148, '3:48:09', 13, 500, '#9b95b3', 'end')}`;
  inner += `<circle cx="0" cy="196" r="26" fill="#fff"/><rect x="-8" y="184" width="6" height="24" rx="2" fill="#1e1b33"/><rect x="3" y="184" width="6" height="24" rx="2" fill="#1e1b33"/>`;
  let zz = ''; for (let i = 0; i < 6; i++) { const lt = (t - t0 + i * .55) % 3.3, x = 860 + i * 40 + lt * 60, y = 520 - lt * 150; zz += `<text x="${x}" y="${y}" ${F} font-weight="700" font-size="${40 + i * 8}" fill="#9fd3ff" opacity="${.8 * (1 - lt / 3.3)}" transform="rotate(${-12 + i * 3} ${x} ${y})">z</text>`; }
  return `<rect width="${W}" height="${H}" fill="#14121c" opacity="${.55 * clamp(k)}"/>` + zz + phone(cx, cy + Math.sin((t - t0) * 1.7) * 16, .95 * k * z, inner, { bg: '#1e1b33', rot: Math.sin((t - t0) * 1.1) * 5 });
}
// check-list chip (screen space): green tick + text
function checkChip(t, t0, x, y, txt, sc = 1) {
  const k = pop(t, t0, .35) * sc; if (!k) return '';
  const w = txt.length * 17 + 90;
  return `<g transform="translate(${x},${y + Math.sin(t * 2 + x) * 3}) scale(${k})" filter="url(#ds)"><rect x="${-w / 2}" y="-28" width="${w}" height="56" rx="28" fill="#1b1a2a" opacity=".9"/><circle cx="${-w / 2 + 30}" cy="0" r="16" fill="#2ecc71"/><path d="M${-w / 2 + 22},0 l6,7 l11,-13" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${label(-w / 2 + 56, 10, txt, 28, 700, '#fff', 'start')}</g>`;
}
// rewind transition: streaks + a big clock spinning backwards
function rewindFX(t, t0, d) {
  const k = seg(t, t0, t0 + d); if (t < t0 || t > t0 + d) return '';
  let s = `<rect width="${W}" height="${H}" fill="#0b0d2a" opacity="${.55}"/>`;
  for (let i = 0; i < 26; i++) { const y = rnd(i + 3) * 720, x = ((rnd(i + 9) * 1600 + (t - t0) * 2600) % 1700) - 200, w = 80 + rnd(i + 5) * 260; s += `<rect x="${x}" y="${y}" width="${w}" height="${3 + rnd(i) * 4}" rx="2" fill="#fff" opacity="${.25 + rnd(i + 1) * .4}"/>`; }
  const a = -(t - t0) * 1400;
  s += `<g transform="translate(640,330) scale(${.8 + .2 * Math.sin(k * Math.PI)})" filter="url(#ds)"><circle r="120" fill="#fff6d8"/><circle r="120" fill="none" stroke="#1b1a2a" stroke-width="10"/>`;
  for (let i = 0; i < 12; i++) s += `<rect x="-3" y="-108" width="6" height="${i % 3 ? 10 : 18}" fill="#1b1a2a" transform="rotate(${i * 30})"/>`;
  s += `<path d="M0,0 L0,-62" stroke="#1b1a2a" stroke-width="10" stroke-linecap="round" transform="rotate(${a / 12})"/><path d="M0,0 L0,-92" stroke="#ff5a5a" stroke-width="6" stroke-linecap="round" transform="rotate(${a})"/><circle r="9" fill="#1b1a2a"/>`;
  s += `<path d="M-150,-40 a160,160 0 0 1 60,-110" stroke="#ffd23f" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-156,-70 l6,34 l28,-20z" fill="#ffd23f"/></g>`;
  return s;
}

// reset per-frame clip ids
{ const _draw = window.draw; window.draw = t => { _cid = 0; _draw(t); }; }

function sunRays(t) { let s = ''; for (let i = 0; i < 7; i++) { const a = -20 + i * 9 + Math.sin(t * .8 + i) * 4; s += `<path transform="translate(250,230) rotate(${a})" d="M0,0 L900,-40 L900,60Z" fill="#fff6c8" opacity="${.06 + .05 * Math.sin(t * 2 + i)}"/>`; } return s; }

// bathroom mirror scene v3: vanity BELOW the faces (counter at waist height, short faucet between the two of you), filled-in wall
function mirrorWall(t, h, r) {
  let w = bathroomSide(t);
  w += `<rect x="${MIR.x - 30}" y="72" width="${MIR.w + 60}" height="18" rx="9" fill="#f4f1ea"/>`;                                       // light bar over the mirror
  for (let i = 0; i < 4; i++) w += `<circle cx="${MIR.x + 30 + i * (MIR.w - 60) / 3}" cy="94" r="9" fill="#fff6c8"/><circle cx="${MIR.x + 30 + i * (MIR.w - 60) / 3}" cy="94" r="${20 + 3 * Math.sin(t * 2 + i)}" fill="#fff6c8" opacity=".25"/>`;
  w += mirrorBack() + mirrorFront(floorStrip + (r ? person(r, t) : ''));
  // vanity: counter top at y 470, cabinet below, basin + short faucet at x 670 (left of the reflection, below both faces)
  w += `<rect x="600" y="492" width="560" height="108" fill="#c48f62"/><rect x="620" y="506" width="250" height="84" rx="6" fill="#d9a77a"/><rect x="890" y="506" width="250" height="84" rx="6" fill="#d9a77a"/><circle cx="850" cy="548" r="6" fill="#8a5a3c"/><circle cx="910" cy="548" r="6" fill="#8a5a3c"/>`;
  w += `<rect x="588" y="466" width="584" height="28" rx="8" fill="#f7f3ec"/><ellipse cx="700" cy="472" rx="70" ry="9" fill="#dde8ee"/>`;
  w += `<path d="M668,468 v-30 q0,-16 16,-16 h14" stroke="#b8c4cc" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="654" y="458" width="28" height="12" rx="4" fill="#b8c4cc"/>`;
  const dr = (t * 1.3) % 1; w += `<circle cx="698" cy="${430 + dr * 36}" r="3.5" fill="#7fd0ff" opacity="${1 - dr}"/>`;               // a slow drip
  w += `<rect x="1000" y="430" width="26" height="38" rx="7" fill="#ff8fab"/><rect x="1006" y="420" width="14" height="12" rx="3" fill="#fff"/>`;   // soap bottle
  w += `<rect x="1050" y="436" width="30" height="32" rx="6" fill="#4ecdc4"/><path d="M1058,436 v-22 M1068,436 v-18" stroke="#ff7a3d" stroke-width="4" stroke-linecap="round"/><path d="M1058,414 h6 M1068,418 h6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;   // toothbrush cup
  w += `<rect x="1110" y="420" width="40" height="48" rx="10" fill="#e0794f"/><circle cx="1130" cy="402" r="24" fill="#5dbb63"/><circle cx="1114" cy="388" r="14" fill="#4fa956"/>`;   // little plant
  w += `<rect x="${MIR.x + MIR.w + 70}" y="210" width="12" height="150" rx="6" fill="#b8c4cc"/><rect x="${MIR.x + MIR.w + 40}" y="224" width="72" height="120" rx="10" fill="#ffd23f"/><rect x="${MIR.x + MIR.w + 40}" y="314" width="72" height="8" fill="#fff" opacity=".6"/>`;   // second towel
  w += `<ellipse cx="520" cy="612" rx="130" ry="16" fill="#4ecdc4" opacity=".85"/>`;                                                     // bath mat
  return w + (h ? person(h, t) : '');
}
