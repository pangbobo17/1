// ===== ep2.js: shared helpers for EP2 (reflection) — mirror scenes, opposite-copy reflection, sync bar, captions =====
const HPX = 69 * PX_PER_IN, S29 = HPX / 100;           // hero height in px, body-unit scale
const RX = 900;                                          // reflection x
const HEADY = GROUND - 83 * S29;                         // head-centre world y for a standing hero
// FINGR: fan tilted to the right, for a hand raised beside the head (centred fan hides the left finger behind the head: 3 looked like 2)
const FINGR = n => { let s = ''; for (let i = 0; i < n; i++) s += `<path transform="rotate(${(i - (n - 1) / 2) * 22 + 24})" d="M0,0 v-16" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`; return s; };
const FING = n => { let s = ''; for (let i = 0; i < n; i++) s += `<path transform="rotate(${(i - (n - 1) / 2) * 24})" d="M0,0 v-16" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`; return s; };
const DOWN = [[-19, -35], [19, -35]];
const BEANIE_HAND = t => [20 + Math.sin(t * 18) * 1.2, -104];
const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const dark = (a = .55) => `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b1e" opacity="${a}"/>`;
const floorStrip = `<rect x="${MIR.x}" y="${GROUND - 4}" width="${MIR.w}" height="40" fill="#8fbccc"/>`;
// close-up camera: puts the face (head centre at world x, hy) at screen height `sy`, clear of the subtitle band
const CF = (x, z, sy = 290, hy = HEADY) => C(z, x, hy + (360 - sy) / z);

function bath(t, h, r, o = {}) {
  let w = bathroomSide(t) + (o.switchOn ? lightSwitch() : '') + mirrorBack() + mirrorFront(floorStrip + (r ? person(r, t) : '') + (o.inMirror || ''));
  w += sinkEdge(560, 470, 360);
  if (h) w += person(h, t);
  if (o.dark) w += dark(o.dark);
  return w + (o.extra || '');
}
function lightSwitch() { return `<rect x="370" y="388" width="46" height="70" rx="8" fill="#f4f1ea" stroke="#c9c2b4" stroke-width="3"/><rect x="386" y="406" width="14" height="22" rx="4" fill="#d8d2c4"/>`; }
const HH = (t, x, o = {}) => hero(t, x, Object.assign({ look: 1 }, o));
const R = (t, h, o = {}) => Object.assign({}, h, { x: RX, flip: false, talk: false, look: -1, lookY: 0 }, o);   // opposite copy, unflipped

// ---------- sync bar (this episode's fixed prop) ----------
function syncBar(cx, cy, s, v, a = 1) {
  const PX = 110, x = clamp(v, -1.6, 1.6) * PX, ahead = v > .05, col = ahead ? '#ff7a3d' : '#4ecdc4';
  let g = `<g transform="translate(${cx},${cy}) scale(${s})" opacity="${a}" filter="url(#ds)"><rect x="-230" y="-58" width="460" height="104" rx="26" fill="#1b1a2a"/>`;
  g += label(-206, -26, 'SYNC', 22, 700, '#ffd23f', 'start') + label(206, -26, (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1) + ' s', 22, 700, ahead ? '#ff7a3d' : '#fff', 'end');
  g += `<rect x="-180" y="-4" width="360" height="12" rx="6" fill="#3a3650"/>`;
  for (const k of [-1, 0, 1]) g += `<rect x="${k * PX - 1.5}" y="-10" width="3" height="24" rx="1.5" fill="${k ? '#6d6880' : '#fff'}"/>`;
  g += label(-180, 36, 'BEHIND', 15, 700, '#9b95b3', 'start') + label(180, 36, 'AHEAD', 15, 700, '#9b95b3', 'end');
  g += `<g transform="translate(${x},2)"><path d="M-10,-22 L10,-22 L0,-8Z" fill="${col}"/><circle cx="0" cy="0" r="10" fill="${col}" stroke="#fff" stroke-width="3"/></g></g>`;
  return g;
}

// dark pill caption (readable over any background)
function tag(txt, x, y, col = '#ffd23f', fs = 34) { const w = txt.length * fs * .62 + 48; return `<g transform="translate(${x},${y})" filter="url(#ds)"><rect x="${-w / 2}" y="${-fs * .95}" width="${w}" height="${fs * 1.5}" rx="${fs * .75}" fill="#1b1a2a" opacity=".88"/>${label(0, fs * .12, txt, fs, 700, col)}</g>`; }

function nightStreet(t, heavy = 0) {
  let s = street(t) + `<rect x="-700" y="-400" width="3300" height="1400" fill="#0b0d2a" opacity=".72"/>`;
  for (let i = 0; i < 110 * heavy; i++) { const x = (rnd(i + 300) * 1800 + t * 380) % 1800 - 260, y = (rnd(i + 400) * 900 + t * 1300) % 900 - 120; s += `<path d="M${x},${y} l-9,34" stroke="#bcd6ff" stroke-width="3" opacity=".55"/>`; }
  for (let i = 0; i < 40; i++) { const x = (rnd(i) * 1600 + t * 300) % 1600 - 160, y = (rnd(i + 9) * 800 + t * 900) % 800 - 80; s += `<path d="M${x},${y} l-6,22" stroke="#9fc4ff" stroke-width="2" opacity=".45"/>`; }
  for (let x = 120; x < 1200; x += 80) s += `<rect x="${x}" y="690" width="46" height="120" fill="#e8e8f0" opacity=".55"/>`;
  return s;
}
const SHEL = { x: 690, y: 300, w: 300, h: 300 };
const REST = (o = {}) => Object.assign({ hands: DOWN }, o);

// ===================== EP2 shared scenes & props (ch02–ch06) =====================
STY.lady = { shirt: '#b784d6', shirt2: '#9a68ba', hair: 'bun', hairC: '#d9d6e0', glasses: true, shoe: '#6b4a36' };
STY.barista = { shirt: '#2f5d50', shirt2: '#24493f', apron: true, hair: 'bob', hairC: '#6b3b24', shoe: '#fff' };
const LADY_O = STY.lady, BAR_O = STY.barista;
// fixed prop: sync bar in the corner on every chapter; chapters set SYNCV(t)
let SYNCV = t => 0;
function syncCorner(t) { return syncBar(W - 170, 66, .62, SYNCV(t)); }
// test title pill (top centre, pops in)
function testTag(t, t0, txt, dur = 2.4) { if (t < t0 || t > t0 + dur) return ''; const k = pop(t, t0, .35) * (t > t0 + dur - .25 ? (t0 + dur - t) / .25 : 1); return `<g transform="translate(640,${92 + Math.sin(t * 3) * 3}) scale(${k})">${tag(txt, 0, 0, '#ffd23f', 40)}</g>`; }
// hands / props (body units, drawn at a hand)
const THUMB = up => `<g transform="scale(1.3)"><rect x="-4" y="-5" width="8" height="8" rx="3" fill="${INK}"/><rect x="-1.6" y="${up ? -13 : 2}" width="3.2" height="10" rx="1.6" fill="${INK}"/></g>`;
const TPOSE = [[-36, -60], [36, -60]], UPR = [24, -112], UPL = [-24, -112];
// living room with a big mirror leaning on the wall (same MIR frame as the bathroom)
function livingRoom(t, night = false) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="${night ? '#3b3a5c' : '#f3e3c8'}"/>`;
  for (let x = -400; x < 1700; x += 70) s += `<rect x="${x}" y="-300" width="30" height="900" fill="${night ? '#35345a' : '#efdcbc'}"/>`;
  s += `<rect x="40" y="150" width="240" height="190" rx="8" fill="${night ? '#1d2147' : '#9fd5f7'}"/><path d="M160,150 v190 M40,245 h240" stroke="#fff" stroke-width="10"/><rect x="40" y="150" width="240" height="190" rx="8" fill="none" stroke="#fff" stroke-width="12"/>`;
  if (night) s += `<circle cx="230" cy="200" r="22" fill="#fff6c8"/>`;
  s += `<rect x="-400" y="600" width="2100" height="400" fill="${night ? '#4a3c50' : '#c89a6c'}"/>`;
  s += `<rect x="-120" y="470" width="300" height="130" rx="26" fill="#5b7fb5"/><rect x="-140" y="430" width="70" height="170" rx="26" fill="#4c6da0"/><rect x="-140" y="540" width="340" height="40" rx="14" fill="#4c6da0"/>`;
  s += `<rect x="1110" y="500" width="60" height="100" rx="8" fill="#e0794f"/><circle cx="1140" cy="460" r="46" fill="#5dbb63"/><circle cx="1112" cy="430" r="26" fill="#4fa956"/>`;
  return s;
}
function mirrorStand() { return `<rect x="${MIR.x - 18}" y="${MIR.y - 18}" width="${MIR.w + 36}" height="${MIR.h + 18}" rx="16" fill="#a0703f"/><rect x="${MIR.x}" y="${MIR.y}" width="${MIR.w}" height="${MIR.h}" rx="8" fill="#bfe3f0"/>`; }
function tripod(x, rec = false, t = 0) { return `<path d="M${x},470 L${x - 28},600 M${x},470 L${x + 28},600 M${x},470 L${x},600" stroke="#2b2f45" stroke-width="5"/><rect x="${x - 16}" y="440" width="32" height="34" rx="5" fill="#2b2f45"/>${rec && Math.sin(t * 6) > 0 ? `<circle cx="${x + 9}" cy="449" r="4" fill="#ff3b5c"/>` : ''}`; }
function room(t, h, r, o = {}) {
  let w = livingRoom(t, o.night) + mirrorStand() + mirrorFront(floorStrip + (r ? person(r, t) : '') + (o.inMirror || ''));
  if (o.tripod) w += tripod(o.tripod, true, t);
  if (h) w += person(h, t);
  return w + (o.extra || '');
}
// bus interior: back wall with a long dark window; seats in front hide the legs (people "sit": dy pushes them down)
function busBG(t) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#e8e3d3"/><rect x="-400" y="150" width="2100" height="250" fill="#2b2f45"/>`;
  for (let i = 0; i < 6; i++) { const x = ((i * 300 - t * 260) % 1800 + 1800) % 1800 - 300; s += `<rect x="${x}" y="190" width="120" height="170" fill="#3a3f5c" opacity=".7"/>`; }
  s += `<rect x="-400" y="140" width="2100" height="16" fill="#c9c2b4"/><rect x="-400" y="396" width="2100" height="16" fill="#c9c2b4"/>`;
  for (let x = -300; x < 1600; x += 340) s += `<rect x="${x}" y="150" width="14" height="250" fill="#c9c2b4"/>`;
  s += `<rect x="-400" y="40" width="2100" height="12" fill="#c9c2b4"/>`; for (let x = -300; x < 1600; x += 120) s += `<path d="M${x},52 v40" stroke="#c9c2b4" stroke-width="4"/><circle cx="${x}" cy="100" r="10" fill="none" stroke="#ffd23f" stroke-width="5"/>`;
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#6d6880"/>`;
  return s;
}
const busSeat = x => `<rect x="${x - 110}" y="470" width="220" height="40" rx="12" fill="#3f7fbf"/><rect x="${x - 110}" y="505" width="220" height="95" fill="#2f6aa6"/>`;
// café counter with a front window on the left
function cafe(t) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#2f5d50"/>`;
  s += `<rect x="560" y="80" width="460" height="200" rx="12" fill="#1f2a26" stroke="#c49a6c" stroke-width="10"/>` + label(790, 130, 'MENU', 34, 700, '#fff') + label(640, 180, 'Latte ........ 5', 22, 500, '#e9e3d6', 'start') + label(640, 214, 'Oat milk ... +1', 22, 500, '#e9e3d6', 'start') + label(640, 248, 'Cold brew ... 6', 22, 500, '#e9e3d6', 'start');
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#6b4a36"/>`;
  return s;
}
const CAFEWIN = { x: 40, y: 110, w: 300, h: 420 };
function cafeWindow(t, inner) { const c = CAFEWIN; return `<clipPath id="cwin"><rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}"/></clipPath><rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" fill="#9fc9d9"/><g clip-path="url(#cwin)">${street(t, -200, 900).replace(/<rect x="-200" y="-400"[^>]*>/, '')}<rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" fill="#bfe3f0" opacity=".55"/><g opacity=".8">${inner}</g></g><rect x="${c.x - 10}" y="${c.y - 10}" width="${c.w + 20}" height="${c.h + 20}" fill="none" stroke="#c49a6c" stroke-width="14"/>${label(c.x + c.w / 2, c.y + 40, 'OPEN', 30, 700, '#ff7a3d')}`; }

const cafeCounter = `<rect x="560" y="440" width="720" height="160" fill="#a8714d"/><rect x="545" y="425" width="750" height="22" rx="6" fill="#c48a5c"/>`;
// elevator: steel walls, mirror wall on the right (same geometry as MIR)
function elevatorBG(t) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#b9c2cc"/>`;
  for (let x = -400; x < 1700; x += 120) s += `<rect x="${x}" y="-300" width="4" height="900" fill="#a6b0bb"/>`;
  s += `<rect x="120" y="180" width="70" height="150" rx="8" fill="#8f99a5"/>`; for (let i = 0; i < 5; i++) s += `<circle cx="155" cy="${205 + i * 26}" r="8" fill="${i === 0 ? '#ffd23f' : '#dfe5eb'}"/>`;
  s += `<rect x="350" y="60" width="140" height="44" rx="8" fill="#1b1a2a"/>` + label(420, 92, '▲ 9', 28, 700, '#ff7a3d');
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#7d8792"/>`;
  return s;
}
function elevatorMirror(inner) { return `<rect x="${MIR.x - 10}" y="${MIR.y - 10}" width="${MIR.w + 20}" height="${MIR.h + 10}" rx="6" fill="#dfe5eb"/>` + mirrorFront(floorStrip + inner); }
// stairs
function stairsBG(t) { let s = `<rect x="-400" y="-300" width="2100" height="1400" fill="#dfe8f3"/>`; for (let i = 0; i < 14; i++) s += `<rect x="${-200 + i * 110}" y="${900 - i * 60}" width="2000" height="60" fill="${i % 2 ? '#b9c6d6' : '#c8d3e0'}"/>`; s += `<path d="M-200,780 L1400,-60" stroke="#8f99a5" stroke-width="10"/>`; return s; }
// brick wall
function brickBG() { let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#b55a3c"/>`; for (let y = -300, r = 0; y < 600; y += 40, r++) for (let x = -400 + (r % 2) * 50; x < 1700; x += 100) s += `<rect x="${x + 3}" y="${y + 3}" width="94" height="34" rx="3" fill="#c96b4b"/>`; s += `<rect x="-400" y="600" width="2100" height="400" fill="#8d8d93"/>`; return s; }
const bench = (x, w = 360) => `<rect x="${x - w / 2}" y="500" width="${w}" height="24" rx="8" fill="#a0703f"/><rect x="${x - w / 2 + 20}" y="524" width="14" height="76" fill="#6b4a36"/><rect x="${x + w / 2 - 34}" y="524" width="14" height="76" fill="#6b4a36"/>`;
// pigeon
function pigeon(x, y, s = 1, t = 0, flap = 0) {
  const w = flap ? Math.sin(t * 30) * 18 : 0;
  return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-16" rx="22" ry="15" fill="#8b93a7"/><circle cx="16" cy="-30" r="10" fill="#7a8296"/><path d="M25,-30 l9,3 l-9,3z" fill="#ffb347"/><circle cx="19" cy="-32" r="2.4" fill="#17151f"/><path d="M-6,-20 q-14,${-14 - w} -30,${-6 - w}" stroke="#6d7488" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-4,-2 v8 M4,-2 v8" stroke="#ff8c69" stroke-width="2.5"/><path d="M10,-24 q4,4 8,0" stroke="#7fd0b0" stroke-width="3" fill="none"/></g>`;
}
const SANDWICH = `<g transform="scale(1.2)"><path d="M-10,-4 L10,-4 L8,4 L-8,4Z" fill="#f3c77a"/><rect x="-10" y="-1" width="20" height="2.5" fill="#6ec16e"/><rect x="-10" y="1.5" width="20" height="2" fill="#e85d5d"/></g>`;
// phone screen showing a tiny two-shot recording (frame counter on top)
function phoneShot(t, x, y, s, frame, heroO, reflO) {
  const inner = `<g transform="translate(0,40) scale(.42)"><rect x="-280" y="-420" width="560" height="560" fill="#f3e3c8"/><rect x="40" y="-380" width="220" height="500" rx="8" fill="#bfe3f0"/>${person(Object.assign({}, HERO, { x: -140, y: 120, h: 300, look: 1 }, heroO), t)}${person(Object.assign({}, HERO, { x: 150, y: 120, h: 300, look: -1 }, reflO), t)}</g>` +
    `<rect x="-118" y="-246" width="236" height="44" fill="#1b1a2a"/>${label(0, -216, frame, 22, 700, '#ffd23f')}<rect x="-100" y="200" width="200" height="8" rx="4" fill="#ddd"/><rect x="-100" y="200" width="${130}" height="8" rx="4" fill="#ff3b5c"/>`;
  return phone(x, y, s, inner, { bg: '#f3e3c8' });
}
// delivery scooter (side view, moving right)
function scooter(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="-60" cy="0" r="26" fill="#17151f"/><circle cx="60" cy="0" r="26" fill="#17151f"/><circle cx="-60" cy="0" r="10" fill="#6d6880"/><circle cx="60" cy="0" r="10" fill="#6d6880"/><path d="M-80,-20 L50,-20 L70,-70 L80,-70" stroke="#2b2f45" stroke-width="14" fill="none" stroke-linecap="round"/><rect x="-100" y="-90" width="70" height="60" rx="8" fill="#ff7a3d"/>${person(Object.assign({}, { shirt: '#1b1a2a', shirt2: '#111', hair: 'cap', hairC: '#1b1a2a', shoe: '#111' }, { x: -10, y: -10, h: 110, look: 1 }), 0)}</g>`;
}
// crossing stripes + traffic light for the night street
function crossing() { let s = ''; for (let x = -100; x < 1500; x += 90) s += `<rect x="${x}" y="690" width="50" height="160" fill="#e8e8f0" opacity=".5"/>`; return s; }
function trafficLight(x, green = true) { return `<rect x="${x - 6}" y="250" width="12" height="350" fill="#2b2f45"/><rect x="${x - 26}" y="170" width="52" height="96" rx="10" fill="#1b1a2a"/><circle cx="${x}" cy="196" r="14" fill="${green ? '#4a2a2a' : '#ff3b5c'}"/><circle cx="${x}" cy="240" r="14" fill="${green ? '#2ecc71' : '#1f3a2a'}"/>${green ? `<circle cx="${x}" cy="240" r="30" fill="#2ecc71" opacity=".25"/>` : ''}`; }
// ---- end screen (≈7 s): two video slots + subscribe, bright bathroom, you + reflection waving (opposite hands) ----
function endScreen(t, t0) {
  const lt = t - t0, wave = Math.sin(lt * 7);
  const h = hero(t, 470, { look: 0, mood: 'happy', hands: [DOWN[0], [26 + wave * 5, -96 + wave * 3]] });
  const r = Object.assign({}, h, { x: RX, flip: false, mood: 'happy', hands: [[-26 - wave * 5, -96 - wave * 3], DOWN[1]] });
  const slot = (x, y, i) => { const k = pop(t, t0 + .2 + i * .25, .4); return `<g transform="translate(${x},${y}) scale(${k * .85})" filter="url(#ds)"><rect x="-210" y="-118" width="420" height="236" rx="18" fill="#1b1a2a" opacity=".88"/><rect x="-200" y="-108" width="400" height="216" rx="12" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/></g>`; };
  const subk = pop(t, t0 + .7, .4);
  const sub = `<g transform="translate(1110,${170 + Math.sin(lt * 2) * 6}) scale(${subk})" filter="url(#ds)"><circle r="96" fill="#1b1a2a" opacity=".88"/><circle r="86" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="12 9"/>${label(0, 10, 'SUBSCRIBE', 26, 700, '#fff')}</g>`;
  return { world: bath(t, h, r), screen: `<rect width="${W}" height="720" fill="#14121c" opacity=".35"/>` + slot(215, 215, 0) + slot(215, 485, 1) + sub };
}
// sticky note that grows to fit its text (scenes.js stickyNote is fixed 140 px wide); pass the same w to keep a set uniform
function noteW(lines, size = 22) { return Math.max(140, Math.ceil(Math.max(...lines.map(l => l.length)) * size * .56 + 30)); }
function stickyFit(x, y, lines, k = 1, rot = -4, w = noteW(lines), size = 22) {
  if (k <= 0) return '';
  const h = 120, top = -h / 2 + 18, y0 = top + (h - 18) / 2 - (lines.length - 1) * 15 + size * .36;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})" filter="url(#ds)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#fff27a"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="18" fill="#f2e05a"/>${lines.map((l, i) => label(0, y0 + i * 30, l, size, 700, '#1b1a2a')).join('')}</g>`;
}
