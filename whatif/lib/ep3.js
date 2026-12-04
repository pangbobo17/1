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
    s += dreamBubble(bx, by, r, (o.kinds && o.kinds[w.seed]) || w.kind, t, a, { tx: w.x + 13, ty: w.y });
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

// ===================== EP3 full episode: shared props =====================
// ---- BANKED HOURS (this episode's fixed prop): jar of sand + number, top-right, screen space ----
// chapters set BANK = [[t, hours], ...] (linear between keys) and optionally BANK_GREY = t => 0..1, BANK_STOP = t (frozen, shown with a decimal)
let BANK = [[0, 0]], BANK_GREY = t => 0, BANK_STOP = null, BANK_DEC = false;
function bankVal(t) {
  if (BANK_STOP != null && t > BANK_STOP) t = BANK_STOP;
  let v = BANK[0][1];
  for (let i = 0; i < BANK.length; i++) { const [a, va] = BANK[i]; if (t >= a) { v = va; const nx = BANK[i + 1]; if (nx && t < nx[0]) v = lerp(va, nx[1], (t - a) / (nx[0] - a)); } }
  return v;
}
const bankRising = t => (BANK_STOP == null || t < BANK_STOP) && bankVal(t + .05) > bankVal(t - .05) + 1e-4;
const sandCol = g => g <= 0 ? '#f4c430' : g >= 1 ? '#a9a6b8' : `rgb(${Math.round(lerp(244, 169, g))},${Math.round(lerp(196, 166, g))},${Math.round(lerp(48, 184, g))})`;
// the jar itself (body units: about 70 x 96), fill 0..1, falling stream when rising
function bankJar(x, y, s, fill, t, o = {}) {
  const sc = sandCol(o.grey || 0), id = cid(), h = 74 * clamp(fill);
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  g += `<path d="M-30,-34 Q-34,-34 -34,-28 L-34,36 Q-34,46 -24,46 L24,46 Q34,46 34,36 L34,-28 Q34,-34 30,-34Z" fill="#cfe7ff" opacity=".28"/>`;
  g += `<clipPath id="${id}"><path d="M-30,-34 Q-34,-34 -34,-28 L-34,36 Q-34,46 -24,46 L24,46 Q34,46 34,36 L34,-28 Q34,-34 30,-34Z"/></clipPath>`;
  const wob = o.rising ? Math.sin(t * 9) * 2 : 0;
  g += `<g clip-path="url(#${id})"><path d="M-40,${46 - h + wob} Q0,${46 - h - 6 - wob} 40,${46 - h + wob} L40,60 L-40,60Z" fill="${sc}"/>`;
  for (let i = 0; i < 9; i++) g += `<circle cx="${-26 + rnd(i + 3) * 52}" cy="${46 - rnd(i + 7) * Math.max(0, h - 4)}" r="1.6" fill="#fff" opacity=".35"/>`;
  if (o.rising) for (let i = 0; i < 6; i++) { const yy = -40 + ((t * 120 + i * 14) % (Math.max(8, 86 - h))); g += `<circle cx="${Math.sin(i * 2.1 + t * 5) * 1.5}" cy="${yy}" r="2.2" fill="${sc}"/>`; }
  g += `</g><path d="M-30,-34 Q-34,-34 -34,-28 L-34,36 Q-34,46 -24,46 L24,46 Q34,46 34,36 L34,-28 Q34,-34 30,-34Z" fill="none" stroke="#e9f4ff" stroke-width="4"/>`;
  g += `<path d="M-24,-26 L-24,30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/>`;
  g += `<rect x="-38" y="-48" width="76" height="16" rx="6" fill="#ff7a3d"/><rect x="-6" y="-56" width="12" height="10" rx="3" fill="#e05a22"/>`;   // lid with a slot
  return g + '</g>';
}
const bankTxt = (v, dec) => (dec ? (Math.floor(v * 10 + 1e-6) / 10).toFixed(1) : String(Math.floor(v + 1e-6))) + ' h';
// corner widget: pill with jar + "BANKED HOURS" + value. o.big: centre-screen version (first appearance), o.k: 0..1 move from big to corner
function bankCorner(t, o = {}) {
  const v = bankVal(t), rise = bankRising(t), stop = BANK_STOP != null && t > BANK_STOP;
  const fl = Math.floor(v + 1e-6), prev = Math.floor(bankVal(t - .3) + 1e-6), tick = fl > prev ? 1 - clamp((t % .3) / .3) : 0;
  const k = o.k != null ? o.k : 1, a = o.a != null ? o.a : 1; if (a <= 0) return '';
  const x = lerp(o.bx || 640, 1105, k), y = lerp(o.by || 330, 70, k), s = lerp(1.9, 1, k) * (1 + .08 * (rise ? Math.max(0, Math.sin(t * 10)) : 0) + .12 * tick);
  const glow = rise ? `<rect x="-150" y="-46" width="300" height="92" rx="46" fill="#ffd23f" opacity="${.25 + .15 * Math.sin(t * 8)}" filter="url(#blur6)"/>` : '';
  let g = `<g transform="translate(${x},${y}) scale(${s})" opacity="${a}">${glow}<g filter="url(#ds)"><rect x="-140" y="-40" width="280" height="80" rx="40" fill="#1b1a2a" opacity=".93"/>`;
  g += bankJar(-96, 4, .62, Math.min(1, v / 50), t, { rising: rise, grey: BANK_GREY(t) });
  g += label(-50, -10, 'BANKED HOURS', 15, 700, '#ffd23f', 'start') + label(-50, 26, bankTxt(v, typeof BANK_DEC === 'function' ? BANK_DEC(t) : BANK_DEC), 34, 700, rise ? '#7dffb0' : (stop ? '#9fd3ff' : '#fff'), 'start');
  if (stop) g += `<g transform="translate(110,-2)"><rect x="-9" y="-11" width="7" height="22" rx="2" fill="#9fd3ff"/><rect x="2" y="-11" width="7" height="22" rx="2" fill="#9fd3ff"/></g>`;   // paused sign
  return g + '</g></g>';
}

// ---- eyes: o.lid 0..1 = eyelids coming down (sleepy). Everything else falls through to base eyes() ----
{ const _eyes = eyes; eyes = function (o, t, hy) {
  if (!o.lid) return _eyes(o, t, hy);
  const lk = (o.look || 0) * 3, l = clamp(o.lid); let s = '';
  for (const side of [-1, 1]) {
    const ex = side * 6.8 + lk, ey = hy + 1 + (o.lookY || 0) * 3;
    if (l > .92) { s += `<path d="M${ex - 4.2},${ey + 1} Q${ex},${ey + 3.5} ${ex + 4.2},${ey + 1}" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`; continue; }
    const ry = 6.4 * (1 - l * .8);
    s += `<ellipse cx="${ex}" cy="${ey + l * 3.2}" rx="4.2" ry="${ry}" fill="#fff"/><path d="M${ex - 5.2},${ey + l * 3.2 - ry + .4} Q${ex},${ey + l * 3.2 - ry - 1.6} ${ex + 5.2},${ey + l * 3.2 - ry + .4}" stroke="#2c2a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  }
  return s; }; }

// ---- people of this episode ----
STY.clerk = { shirt: '#3aa776', shirt2: '#2d8a60', hair: 'bun', hairC: '#1f1a2e', shoe: '#e9e3d6' };
const NURSE = { shirt: '#5aa9e6', shirt2: '#3f8fd0', hair: 'bob', hairC: '#3b2a20', shoe: '#fff' };
const DRIVER = { shirt: '#4a5a8a', shirt2: '#394873', collar: true, hair: 'cap', hairC: '#2b2f45', hairC2: '#1b1a2a', shoe: '#2b2b2b' };
const KID = { shirt: '#ff4d6d', shirt2: '#d93a58', hoodie: true, hair: 'cap', hairC: '#4ecdc4', hairC2: '#2f9e96', shoe: '#fff' };
const WORKER = { shirt: '#b9a3e3', shirt2: '#9b84cc', collar: true, hair: 'neat', hairC: '#3b2a20', shoe: '#2b2b2b' };
const sleeper = (st, x, y, s, t, o = {}) => person(Object.assign({ x, y, h: 100 * s, rot: -90, mood: 'closed' }, st, o), t);
const BED = (x, y, w, col = '#7986cb') => `<rect x="${x - w / 2}" y="${y - 10}" width="${w}" height="30" rx="8" fill="#8a5a3c"/><rect x="${x - w / 2 + 4}" y="${y - 26}" width="${w * .28}" height="18" rx="8" fill="#fff"/>`;
const COVER = (x, y, w, col = '#7986cb') => `<path d="M${x - w * .18},${y - 14} Q${x + w * .1},${y - 26} ${x + w / 2},${y - 14} L${x + w / 2},${y + 6} L${x - w * .18},${y + 6}Z" fill="${col}"/>`;

// ---- apartment building cut-away: rooms with sleepers; lights go out on a schedule; your room stays lit ----
// room grid 4 x 4, each room 170 x 120, building left at BX
const BX = 300, BY = 90, RW = 170, RH = 120, MY_ROOM = [2, 1];
const ROOM_COLS = ['#f6c28b', '#9fd8b8', '#b9a3e3', '#8ec5e8', '#ef8f7a', '#f3dd8a'];
const ROOMERS = [MOM, FRIEND, KYLE, BOSS, NEIGHBOR, STY.lady, WORKER, NURSE, DRIVER, KID, STY.clerk, STY.barista, MOM, FRIEND, KYLE, BOSS];
function roomXY(c, r) { return [BX + c * RW, BY + r * RH]; }
function building(t, o = {}) {          // o.offAt(i) -> time the light in room i goes off (Infinity = stays on); o.you = hero opts
  let s = nightSky(t, { moonX: 1130, moonY: 90 });
  s += `<rect x="${BX - 30}" y="${BY - 40}" width="${RW * 4 + 60}" height="${RH * 4 + 140}" fill="#3d3a74"/><rect x="${BX - 40}" y="${BY - 52}" width="${RW * 4 + 80}" height="18" rx="4" fill="#4d4a8a"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const i = r * 4 + c, [x, y] = roomXY(c, r), mine = c === MY_ROOM[0] && r === MY_ROOM[1];
    const off = mine ? 0 : clamp(seg(t, (o.offAt ? o.offAt(i) : 1e9), (o.offAt ? o.offAt(i) : 1e9) + .15));
    const col = ROOM_COLS[i % ROOM_COLS.length];
    s += `<rect x="${x + 8}" y="${y + 8}" width="${RW - 16}" height="${RH - 16}" fill="${col}"/>`;
    if (mine) {
      s += `<rect x="${x + 8}" y="${y + 8}" width="${RW - 16}" height="${RH - 16}" fill="#ffe7a8"/><circle cx="${x + RW / 2}" cy="${y + 40}" r="60" fill="url(#lamp)"/>`;
      s += BED(x + 50, y + RH - 26, 70) + person(Object.assign(hero(t, x + 118, Object.assign({ y: y + RH - 10, ppi: 1.05, look: Math.sin(t * 1.7) * .8, lookY: -.2 }, o.you || {}))), t);
    } else {
      const st = ROOMERS[i], bx = x + RW / 2 - 6, by = y + RH - 28;
      s += BED(bx, by + 6, 110) + sleeper(st, bx + 20, by - 4, .5, t) + COVER(bx, by + 4, 110, ['#7986cb', '#ff8fab', '#4ecdc4', '#ffd23f'][i % 4]);
      if (off > 0) for (let z = 0; z < 2; z++) { const lt = (t * .8 + i * .37 + z * .5) % 1; s += label(bx - 20 + lt * 18 + z * 10, by - 30 - lt * 26, 'z', 12 + z * 4, 700, '#cfe4ff').replace('<text', `<text opacity="${off * (1 - lt) * .9}"`); }
    }
    if (!mine) s += `<rect x="${x + 8}" y="${y + 8}" width="${RW - 16}" height="${RH - 16}" fill="#0d0b2a" opacity="${.08 + .72 * off}"/>`;
    s += `<rect x="${x + 8}" y="${y + 8}" width="${RW - 16}" height="${RH - 16}" fill="none" stroke="#2c2752" stroke-width="6"/>`;
  }
  s += `<rect x="-900" y="${BY + RH * 4 + 40}" width="3200" height="400" fill="#2c2752"/>`;
  return s;
}
const MY_ROOM_C = () => { const [x, y] = roomXY(MY_ROOM[0], MY_ROOM[1]); return [x + RW / 2, y + RH / 2]; };

// ---- flash-forward frame (screen space): dark edges, film strip, day tag ----
function flashFrame(t, t0, day, col = '#ffd23f') {
  let s = `<rect width="${W}" height="${H}" fill="none" stroke="#0b0d2a" stroke-width="70" opacity=".85"/>`;
  for (let i = 0; i < 22; i++) { const x = ((i * 64 - t * 90) % 1408 + 1408) % 1408 - 64; s += `<rect x="${x}" y="10" width="30" height="18" rx="4" fill="#fff" opacity=".22"/><rect x="${x}" y="692" width="30" height="18" rx="4" fill="#fff" opacity=".22"/>`; }
  return s + `<g transform="translate(640,${96}) scale(${pop(t, t0, .3)})">${tag(day, 0, 0, col, 34)}</g>`;
}

// ---- phone screens (screen-space helpers; inner drawn in phone() coordinates: 236 x 492 screen, centre 0,0) ----
const THUMBUP = (s = 1, col = '#ffd23f') => `<g transform="scale(${s})"><path d="M-14,2 h7 v20 h-7z" fill="${col}" stroke="#1b1a2a" stroke-width="2.5"/><path d="M-5,4 L2,-14 Q4,-22 9,-18 Q12,-14 9,-4 L18,-4 Q24,-3 22,4 L19,18 Q17,22 12,22 L-5,22Z" fill="${col}" stroke="#1b1a2a" stroke-width="2.5" stroke-linejoin="round"/></g>`;
// msgs: [{me, txt, kind:'text'|'video'|'photo'|'thumb', t0, status}]; only messages with t >= t0 show; newest at the bottom
function chatScreen(t, o) {
  let inner = `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#f2f0f7"/>`;
  const shown = o.msgs.filter(m => t >= (m.t0 || -1e9));
  let y = 214 - (o.scroll || 0), body = '';
  for (let i = shown.length - 1; i >= 0; i--) {
    const m = shown[i], k = pop(t, m.t0 || -9, .25), kind = m.kind || 'text';
    const lines = kind === 'text' ? wrap(m.txt, 17) : [];
    const bw = kind === 'text' ? Math.max(...lines.map(l => l.length)) * 9.6 + 26 : kind === 'thumb' ? 70 : 150;
    const bh = kind === 'text' ? lines.length * 20 + 16 : kind === 'thumb' ? 64 : 100;
    if (m.status) y -= 16;
    const by = y - bh, bx = m.me ? 104 - bw : -104;
    if (by < 400 && y > -190) {
      let b = `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="16" fill="${m.me ? '#4a90e2' : '#fff'}"/>`;
      if (kind === 'text') b += lines.map((l, j) => label(bx + 13, by + 25 + j * 20, esc(l), 16, 600, m.me ? '#fff' : '#1b1a2a', 'start')).join('');
      if (kind === 'video') b += `<rect x="${bx + 8}" y="${by + 8}" width="${bw - 16}" height="${bh - 16}" rx="10" fill="#2b2f45"/><circle cx="${bx + bw / 2}" cy="${by + bh / 2}" r="20" fill="#fff" opacity=".9"/><path d="M${bx + bw / 2 - 6},${by + bh / 2 - 10} l16,10 l-16,10z" fill="#2b2f45"/>` + (m.icon || '');
      if (kind === 'photo') b += `<rect x="${bx + 8}" y="${by + 8}" width="${bw - 16}" height="${bh - 16}" rx="10" fill="${m.bg || '#ffb36b'}"/>` + (m.icon || '');
      if (kind === 'thumb') b += `<g transform="translate(${bx + bw / 2},${by + bh / 2 - 4})">${THUMBUP(1.3)}</g>`;
      if (m.status) b += label(m.me ? 104 : -104, y + 13, m.status, 12, 600, m.statusCol || '#8a86a0', m.me ? 'end' : 'start');
      body += `<g transform="translate(${m.me ? 104 : -104},${y}) scale(${k}) translate(${m.me ? -104 : 104},${-y})">${b}</g>`;
    }
    y = by - 12;
  }
  inner += body + `<rect x="-118" y="-246" width="236" height="60" fill="#fff"/><circle cx="-80" cy="-212" r="15" fill="${o.avCol || '#5fae6e'}"/>` + label(-58, -206, o.title || '', 18, 700, '#1b1a2a', 'start');
  return inner;
}
// contact list scrolling A -> Z, every name with a little moon (asleep)
const NAMES = ['Aaron', 'Abby', 'Ben', 'Carla', 'Dad', 'Dawson (work)', 'Eli', 'Fatima', 'Grace', 'Hank', 'Ivy', 'Jules', 'Kyle', 'Lena', 'Marco', 'Maya', 'Mom', 'Nora', 'Omar', 'Priya', 'Quinn', 'Rosa', 'Sam', 'Tess', 'Uncle Joe', 'Vic', 'Wes', 'Xavi', 'Yara', 'Zoe'];
function contactsScreen(t, p) {   // p 0..1 scroll
  let inner = `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#fff"/>`;
  const off = p * (NAMES.length * 44 - 380);
  NAMES.forEach((n, i) => { const y = -170 + i * 44 - off; if (y < -200 || y > 240) return; inner += `<circle cx="-84" cy="${y}" r="15" fill="${['#ff7fb0', '#4ecdc4', '#ffd23f', '#b9a3e3', '#ff7a3d'][i % 5]}"/>` + label(-84, y + 6, n[0], 15, 700, '#fff') + label(-60, y + 6, esc(n), 17, 600, '#1b1a2a', 'start') + `<path transform="translate(86,${y}) scale(.7)" d="M0,-12 a12,12 0 1,0 10,18 a9,9 0 1,1 -10,-18z" fill="#6d7cc4"/><path d="M-100,${y + 22} H104" stroke="#eee" stroke-width="1.5"/>`; });
  inner += `<rect x="-118" y="-246" width="236" height="54" fill="#fff"/>` + label(0, -210, 'Contacts', 20, 700, '#1b1a2a') + `<rect x="100" y="${-180 + p * 380}" width="5" height="40" rx="2.5" fill="#c9c6d6"/>`;
  return inner;
}
// kitchen at night with a fridge on the right (notes go on the fridge door)
const FRIDGE = { x: 1110, y: 150, w: 170, h: 450 };
function kitchenNight(t, o = {}) {
  let s = kitchen(t).replace('fill="#7dc7f2"', 'fill="#1d2147"').replace('<circle cx="980" cy="210" r="40" fill="#fff2b3"/>', '<circle cx="980" cy="210" r="30" fill="#fff6c8"/>');
  const f = FRIDGE;
  s += `<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="18" fill="#e9eef2"/><rect x="${f.x}" y="${f.y + 140}" width="${f.w}" height="6" fill="#c9d2d9"/><rect x="${f.x + 14}" y="${f.y + 40}" width="8" height="70" rx="4" fill="#b8c4cc"/><rect x="${f.x + 14}" y="${f.y + 170}" width="8" height="110" rx="4" fill="#b8c4cc"/>`;
  s += `<rect x="-400" y="-300" width="2100" height="1300" fill="#120f35" opacity="${o.dark != null ? o.dark : .3}"/>`;
  return s;
}
// apartment at night: living room + bookshelf corner; o.shelf 0..1 built, o.box = flat-pack box still there
function aptNight(t, o = {}) {
  let s = livingRoom(t, true);
  if (o.shelf != null) s += bookshelf(860, 600, o.shelf, t);
  if (o.box) s += `<g transform="translate(700,600) rotate(-8)"><rect x="-120" y="-60" width="240" height="60" rx="4" fill="#c9a06a"/><path d="M-120,-60 L120,0 M120,-60 L-120,0" stroke="#a8814d" stroke-width="2" opacity=".5"/>${label(0, -22, 'FLAT-PACK', 20, 700, '#6b4a36')}</g>`;
  return s;
}
function bookshelf(x, y, k, t) {     // k 0..1: boards appear one by one
  let s = '';
  const sides = clamp(k * 3), sh = [clamp(k * 3 - 1), clamp(k * 3 - 1.4), clamp(k * 3 - 1.8), clamp(k * 3 - 2.2)];
  if (sides > 0) s += `<rect x="${x - 100}" y="${y - 300 * sides}" width="14" height="${300 * sides}" fill="#d9a77a"/><rect x="${x + 86}" y="${y - 300 * sides}" width="14" height="${300 * sides}" fill="#d9a77a"/>`;
  sh.forEach((v, i) => { if (v > 0) s += `<rect x="${x - 100}" y="${y - 12 - i * 92 - (1 - v) * 60}" width="200" height="12" fill="#c48f62" opacity="${v}"/>`; });
  if (k >= 1) [['#ff7a3d', '#4ecdc4', '#ffd23f'], ['#b9a3e3', '#ff7fb0'], ['#5dbb63', '#4a90e2', '#ff7a3d']].forEach((row, i) => row.forEach((c, j) => { s += `<rect x="${x - 80 + j * 24}" y="${y - 12 - i * 92 - 64}" width="20" height="64" rx="3" fill="${c}"/>`; }));
  return s;
}
// guitar (held, body units at right hand; drawn across the body)
const GUITAR = `<g transform="translate(-14,8) rotate(-28)"><rect x="0" y="-3" width="46" height="6" rx="2" fill="#6b4a36"/><rect x="44" y="-5" width="10" height="10" rx="2" fill="#4a3426"/><ellipse cx="-6" cy="0" rx="16" ry="13" fill="#e0794f"/><ellipse cx="-18" cy="0" rx="11" ry="10" fill="#e0794f"/><circle cx="-6" cy="0" r="4" fill="#4a3426"/></g>`;
const NOTE = (x, y, s, col = '#ffd23f') => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 v-26 l14,-5 v22" stroke="${col}" stroke-width="3.5" fill="none"/><ellipse cx="-4" cy="0" rx="6" ry="4.5" fill="${col}"/><ellipse cx="10" cy="-5" rx="6" ry="4.5" fill="${col}"/></g>`;
// hallway with doors
function hallway(t) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#e8dcc8"/><rect x="-400" y="430" width="2100" height="170" fill="#d4c3a6"/><rect x="-400" y="424" width="2100" height="10" fill="#bba889"/>`;
  for (const x of [120, 760]) s += `<rect x="${x}" y="200" width="190" height="400" fill="#f6efe2"/><rect x="${x + 14}" y="214" width="162" height="386" fill="#8a5a3c"/><circle cx="${x + 150}" cy="420" r="8" fill="#ffd23f"/><rect x="${x + 70}" y="250" width="50" height="22" rx="4" fill="#f6efe2"/>`;
  s += label(240, 267, '4B', 18, 700, '#8a5a3c') + label(880, 267, '4C', 18, 700, '#8a5a3c');
  s += `<rect x="460" y="60" width="200" height="16" rx="8" fill="#fff6c8"/><circle cx="560" cy="80" r="120" fill="#fff6c8" opacity=".25"/>`;
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#a0703f"/>`;
  for (let x = -400; x < 1700; x += 120) s += `<path d="M${x},600 v400" stroke="#8a5a3c" stroke-width="3"/>`;
  return s;
}
const COFFEE = `<g transform="scale(1.1)"><path d="M-7,-10 L7,-10 L5,6 L-5,6Z" fill="#fff"/><rect x="-8" y="-13" width="16" height="4" rx="2" fill="#6b4a36"/><rect x="-6" y="-4" width="12" height="5" fill="#c49a6c"/></g>`;
// time at which a word/phrase is spoken inside a line (by character position; good enough for cuts & pops)
const atw = (k, w, dt = 0) => { const s = LINES[k], i = s.indexOf(w); if (i < 0) throw new Error('atw ' + k + ' ' + w); return at(k) + DUR[k] * i / s.length + dt; };
// to-do card (screen space, top-left under the pacer): ticks pop at given times
function todoCard(t, items, a = 1) {
  if (a <= 0) return '';
  let g = `<g transform="translate(40,${118}) scale(.82)" opacity="${a}" filter="url(#ds)"><rect width="230" height="${56 + items.length * 40}" rx="16" fill="#fff8e6"/>${label(115, 36, 'TO DO', 22, 700, '#1b1a2a')}`;
  items.forEach(([txt, t0], i) => { const y = 72 + i * 40, on = t >= t0; g += `<rect x="18" y="${y - 14}" width="26" height="26" rx="6" fill="none" stroke="#1b1a2a" stroke-width="3"/>` + label(56, y + 7, txt, 19, 700, on ? '#9b95b3' : '#1b1a2a', 'start') + (on ? `<path d="M56,${y} h${txt.length * 11}" stroke="#9b95b3" stroke-width="2.5"/><path transform="translate(31,${y}) scale(${pop(t, t0, .25)})" d="M-10,0 l7,8 l14,-18" stroke="#2ecc71" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''); });
  return g + '</g>';
}

// ---- night street (no rain): traffic light cycling, street lamp with moths, neon sign ----
function nightCity(t, o = {}) {
  let s = street(t).replace(/<g transform="translate\([^)]*\) scale\([^)]*\)" opacity=".95">.*?<\/g>/g, '');   // no daytime clouds
  s += `<rect x="-700" y="-400" width="3300" height="1400" fill="#0b0d2a" opacity=".74"/>`;
  for (let i = 0; i < 60; i++) s += `<circle cx="${-500 + rnd(i + 300) * 2300}" cy="${-300 + rnd(i + 330) * 500}" r="${1 + rnd(i + 360) * 1.6}" fill="#fff" opacity="${.3 + .5 * Math.abs(Math.sin(t * 2 + i))}"/>`;
  // a few lit windows
  for (let i = 0; i < 9; i++) { const x = -300 + rnd(i + 90) * 1900, y = 200 + rnd(i + 91) * 220; s += `<rect x="${x}" y="${y}" width="26" height="32" rx="4" fill="#ffd98a" opacity=".85"/>`; }
  if (o.lamp !== false) s += streetLamp(o.lampX || 300, t);
  if (o.light !== false) s += trafficCycle(o.lightX || 980, t, o.blink);
  return s;
}
function streetLamp(x, t) {
  let s = `<rect x="${x - 6}" y="250" width="12" height="350" fill="#2b2f45"/><path d="M${x},252 q0,-30 40,-30 h20" stroke="#2b2f45" stroke-width="10" fill="none"/><path d="M${x + 44},214 h44 l-8,20 h-28z" fill="#2b2f45"/>`;
  s += `<path d="M${x + 50},234 L${x - 70},600 L${x + 210},600 L${x + 82},234Z" fill="#ffe7a8" opacity=".16"/><circle cx="${x + 66}" cy="236" r="60" fill="url(#lamp)"/><ellipse cx="${x + 66}" cy="600" rx="140" ry="18" fill="#ffe7a8" opacity=".18"/>`;
  for (let i = 0; i < 4; i++) { const a = t * (3 + i) + i * 2; s += `<g transform="translate(${x + 66 + Math.cos(a) * (22 + i * 6)},${244 + Math.sin(a * 1.3) * (16 + i * 4)})"><ellipse cx="-4" cy="0" rx="5" ry="${3 + Math.abs(Math.sin(t * 30 + i)) * 2}" fill="#e9e3d6"/><ellipse cx="4" cy="0" rx="5" ry="${3 + Math.abs(Math.cos(t * 30 + i)) * 2}" fill="#e9e3d6"/><circle r="2" fill="#6d6880"/></g>`; }
  return s;
}
// traffic light cycling green -> yellow -> red every 3 s (blink: flashing yellow)
function trafficCycle(x, t, blink) {
  const ph = (t % 3) / 3, c = blink ? (Math.sin(t * 6) > 0 ? 1 : -1) : ph < .45 ? 2 : ph < .6 ? 1 : 0;
  const L = (cy, on, col, dim) => `<circle cx="${x}" cy="${cy}" r="14" fill="${on ? col : dim}"/>` + (on ? `<circle cx="${x}" cy="${cy}" r="34" fill="${col}" opacity=".25"/>` : '');
  return `<rect x="${x - 6}" y="250" width="12" height="350" fill="#2b2f45"/><rect x="${x - 26}" y="150" width="52" height="132" rx="10" fill="#1b1a2a"/>` + L(176, c === 0, '#ff3b5c', '#4a2a2a') + L(216, c === 1, '#ffd23f', '#4a4020') + L(256, c === 2, '#2ecc71', '#1f3a2a');
}
function neonSign(x, y, txt, t, col = '#ff4fa0') {
  const on = !(Math.sin(t * 23) > .93 || (t % 4 > 3.7 && t % 4 < 3.8));
  return `<g transform="translate(${x},${y})"><rect x="${-txt.length * 15 - 18}" y="-34" width="${txt.length * 30 + 36}" height="60" rx="12" fill="#1b1a2a"/>${on ? `<rect x="${-txt.length * 15 - 24}" y="-40" width="${txt.length * 30 + 48}" height="72" rx="16" fill="${col}" opacity=".25" filter="url(#blur6)"/>` : ''}<text x="0" y="10" ${F} font-weight="700" font-size="34" text-anchor="middle" fill="${on ? col : '#5a3550'}" stroke="${on ? '#fff' : 'none'}" stroke-width="1">${txt}</text></g>`;
}
// all-night store: shelves, counter, chime over the door (o.clerk: {head 0..1 up}, o.coffee)
function storeInside(t, o = {}) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#dfeee6"/><rect x="-400" y="-300" width="2100" height="70" fill="#f4f8f6"/>`;
  for (let x = -300; x < 1600; x += 260) s += `<rect x="${x}" y="-260" width="180" height="16" rx="8" fill="#fff"/><rect x="${x}" y="-252" width="180" height="40" fill="#f4fff8" opacity=".5"/>`;
  for (let i = 0; i < 3; i++) { const x = -260 + i * 250; s += `<rect x="${x}" y="200" width="200" height="400" fill="#c9d7cf"/>`; for (let r = 0; r < 4; r++) { s += `<rect x="${x}" y="${250 + r * 88}" width="200" height="10" fill="#9fb3a8"/>`; for (let j = 0; j < 7; j++) s += `<rect x="${x + 8 + j * 27}" y="${250 + r * 88 - 34 - rnd(i * 40 + r * 7 + j) * 14}" width="22" height="${34 + rnd(i * 40 + r * 7 + j) * 14}" rx="3" fill="${['#ff7a3d', '#4ecdc4', '#ffd23f', '#ff7fb0', '#b9a3e3', '#5dbb63'][(i + r + j) % 6]}"/>`; } }
  s += `<rect x="560" y="130" width="250" height="300" rx="8" fill="#2b2f45"/><rect x="570" y="140" width="230" height="280" rx="4" fill="#bfe3f0" opacity=".5"/>`;   // drinks fridge
  for (let r = 0; r < 4; r++) for (let j = 0; j < 6; j++) s += `<rect x="${582 + j * 36}" y="${160 + r * 66}" width="22" height="46" rx="5" fill="${['#ff5a5a', '#4ecdc4', '#ffd23f', '#5b7fd6'][(r + j) % 4]}" opacity=".85"/>`;
  s += neonSign(330, 110, 'OPEN 24H', t, '#ff4fa0');
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#c6d3cc"/>`; for (let x = -400; x < 1700; x += 90) s += `<path d="M${x},600 l-60,400" stroke="#b5c3bb" stroke-width="2"/>`;
  return s;
}
const STORE_CX = 1020;     // clerk stands behind the counter here
function storeCounter(t, o = {}) {
  let s = `<rect x="860" y="430" width="420" height="170" fill="#5a6b8c"/><rect x="880" y="450" width="380" height="8" rx="4" fill="#6d7fa3"/><rect x="848" y="416" width="444" height="20" rx="6" fill="#f4f1ea"/><rect x="1150" y="360" width="90" height="58" rx="6" fill="#2b2f45"/><rect x="1158" y="366" width="74" height="36" rx="3" fill="#7dffb0" opacity=".7"/>`;
  s += `<rect x="900" y="380" width="70" height="38" rx="5" fill="#ffd23f"/>${label(935, 405, 'GUM', 14, 700, '#1b1a2a')}`;
  return s;
}
function clerkFig(t, o = {}) {      // o.down 0..1 = head on the counter
  const d = o.down || 0;
  return person(Object.assign({ x: STORE_CX, y: 520, h: 280, rot: d * 10, dy: d * 72, lid: o.lid != null ? o.lid : .55, look: o.look != null ? o.look : -.6, lookY: o.lookY || 0, talk: talking('clerk', t), hands: d > .5 ? [[-26, -60], [18, -64]] : (o.hands || [[-19, -40], [19, -40]]), hold: o.hold || '' }, STY.clerk, o.extra || {}), t);
}
const CHIPS = `<g transform="scale(1.2)"><path d="M-9,-14 L9,-14 L10,10 L-10,10Z" fill="#ff5a5a"/><path d="M-9,-14 l2,-3 h14 l2,3" fill="#ff5a5a"/><circle cx="0" cy="-1" r="5" fill="#ffd23f"/></g>`;
// floating dust motes in a beam / room (adds gentle motion to quiet indoor shots)
function motes(t, n = 40, x0 = 0, y0 = 0, w = 1280, h = 600, col = '#fff6d8') {
  let s = ''; for (let i = 0; i < n; i++) { const x = x0 + ((rnd(i + 900) * w + t * (8 + rnd(i) * 22)) % w), y = y0 + ((rnd(i + 950) * h - t * (6 + rnd(i + 3) * 14)) % h + h) % h; s += `<circle cx="${x}" cy="${y}" r="${1.5 + rnd(i + 7) * 2.5}" fill="${col}" opacity="${.25 + .45 * Math.abs(Math.sin(t * 1.5 + i))}"/>`; }
  return s;
}
// extra dream kinds for ch05/ch06 (added after DREAM_KINDS, so the skyline's own kinds — and the approved cold open — don't change)
DREAM.whale = ['#8fc7ff', (t, r) => { const a = t * .9, x = Math.cos(a) * r * .32, y = Math.sin(a) * r * .18, dir = Math.sin(a) > 0 ? 1 : -1;
  const g = `<ellipse cx="${-r * .5}" cy="${r * .45}" rx="${r * .5}" ry="${r * .13}" fill="#fff" opacity=".8"/><ellipse cx="${r * .45}" cy="${-r * .5}" rx="${r * .35}" ry="${r * .1}" fill="#fff" opacity=".8"/>`;
  return g + `<g transform="translate(${x},${y}) scale(${dir},1)">${whaleBus(0, 0, r / 260, t, {})}</g>`; }];
DREAM.school = ['#f4e3c3', (t, r) => { const s = r / 40;
  return `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${r * .9}" fill="#2f5d50"/><rect x="${-r * .7}" y="${-r * .8}" width="${r * 1.4}" height="${r * .6}" fill="#3f7d6a"/>` + label(0, -r * .4, 'TEST', 12 * s, 700, '#fff') +
    `<rect x="${-r}" y="${r * .45}" width="${2 * r}" height="${r}" fill="#d9a77a"/>` + person(Object.assign({}, KYLE, { x: 0, y: r * .8, h: 52 * s, look: Math.sin(t * 3) * .8, mood: 'shock', shoe: INK }), t) + `<rect x="${-r * .55}" y="${r * .2}" width="${r * 1.1}" height="${r * .12}" fill="#a0703f"/>`; }];
DREAM.grandma = ['#ffe0b5', (t, r) => { const s = r / 40, b = Math.abs(Math.sin(t * 7)) * 2 * s;
  return `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${r * 1.2}" fill="#ffd0a0"/><rect x="${-r}" y="${r * .45}" width="${2 * r}" height="${r}" fill="#c48f62"/><rect x="${r * .2}" y="${-r * .2}" width="${r * .6}" height="${r * .5}" fill="#4fb5a5"/>` +
    person(Object.assign({}, MOM, { x: -r * .1, y: r * .9, h: 50 * s, dy: -b, hair: 'bun', hairC: '#e6e3ec', glasses: true, mood: 'happy', look: .3, hands: [[-16, -76], [16, -76]] }), t) + label(r * .45, -r * .4, 'ha', 9 * s, 700, '#ff7a3d') + label(r * .62, -r * .62, 'ha', 7 * s, 700, '#ff7a3d'); }];
// sheep (side view, facing right). o.sleep: lying with eyes closed
function sheep(x, y, s, t, o = {}) {
  const lie = o.sleep, lp = o.jump ? 0 : Math.sin(t * 10) * 3;
  let g = `<g transform="translate(${x},${y}) scale(${s}) rotate(${o.rot || 0})">`;
  if (!lie) for (const [lx, ph] of [[-16, 0], [-6, 2], [10, 1], [18, 3]]) g += `<path d="M${lx},6 l${o.jump ? (lx < 0 ? -8 : 8) : Math.sin(t * 10 + ph) * 3},${o.jump ? 10 : 16}" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>`;
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; g += `<circle cx="${Math.cos(a) * 22}" cy="${Math.sin(a) * (lie ? 10 : 14) - (lie ? 2 : 4)}" r="${lie ? 11 : 12}" fill="#fff"/>`; }
  g += `<ellipse cx="0" cy="${lie ? -2 : -4}" rx="24" ry="${lie ? 12 : 15}" fill="#fff"/>`;
  g += `<g transform="translate(${lie ? 30 : 28},${lie ? 2 : -12})"><ellipse cx="0" cy="0" rx="11" ry="9" fill="#2b2b2b"/><ellipse cx="-6" cy="-6" rx="5" ry="3" fill="#2b2b2b" transform="rotate(-30)"/>`;
  g += lie ? `<path d="M1,-1 q3,2 6,0" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>` : `<circle cx="4" cy="-2" r="2.4" fill="#fff"/><circle cx="4.6" cy="-2" r="1.2" fill="#17151f"/>`;
  return g + `</g></g>`;
}
// ---- FACT TAG (2026-12-04 rule: no full-screen cards): small capsule pinned in the scene, moves with it ----
// big: the key number; line: one short line; src: tiny source line under it. Pops in at t0, stays while drawn.
function factTag(x, y, t, t0, big, line, src, col = '#ff7a3d') {
  const k = pop(t, t0, .35); if (!k) return '';
  const bw = Math.max(big.length * 26 + 70, line.length * 9.4 + 40), bob = Math.sin((t - t0) * 2.2) * 4;
  let g = `<g transform="translate(${x},${y + bob}) scale(${k})" filter="url(#ds)"><rect x="${-bw / 2}" y="-44" width="${bw}" height="88" rx="22" fill="#fff" stroke="#1b1a2a" stroke-width="4"/>`;
  g += `<rect x="${-bw / 2 + 12}" y="-34" width="52" height="22" rx="11" fill="${col}"/>` + label(-bw / 2 + 38, -18, 'FACT', 13, 700, '#fff');
  g += label(-bw / 2 + 74, -8, big, 30, 700, col, 'start') + label(0, 28, line, 16, 600, '#3a3550');
  g += label(0, 62, src, 12, 500, '#e9e3f5') + '</g>';
  return g;
}
const BRAIN = (s, t, half = true) => `<g transform="scale(${s})" opacity=".85"><path d="M0,-30 Q-34,-34 -38,-6 Q-42,22 -14,28 Q-4,32 0,26Z" fill="${half ? '#5b6bb5' : '#ffd23f'}"/><path d="M0,-30 Q34,-34 38,-6 Q42,22 14,28 Q4,32 0,26Z" fill="#ffd23f"/><path d="M-26,-10 q8,-6 14,2 M-24,10 q8,-6 14,2 M26,-10 q-8,-6 -14,2 M24,10 q-8,-6 -14,2" stroke="#1b1a2a" stroke-width="2.5" fill="none" opacity=".5"/>${half ? label(-18, -38 - ((t * 18) % 16), 'z', 16, 700, '#cfe4ff') : ''}<circle cx="20" cy="-22" r="${4 + 2 * Math.sin(t * 6)}" fill="#fff" opacity=".8"/></g>`;
