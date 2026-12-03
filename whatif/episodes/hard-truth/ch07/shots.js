// ch07 — Tuesday night -> Wednesday: Small (storyboard 6.1–6.16)  counter 2'0" -> 1'11" -> 1'3" -> 1'0"
CH.cue = 'mischief';
CH.drift = 16;
const c07_P = 9;      // bedroom close scale: 2'0" ≈ 216px
const c07_M = 12.5;   // floor/table macro scale: 1'0" ≈ 150px
// ---------- props ----------
function c07_momHead(t, x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})">${person(Object.assign({}, MOM, { x: 0, y: 83 * 2.2, h: 220, mood: 'normal' }), t)}</g>`; }
function c07_sweater(h, t) {
  const s = h.h / 100;
  return `<g transform="translate(${h.x},${h.y + (h.dy || 0)}) rotate(${h.rot || 0}) scale(${s * h.sq[0]},${s * h.sq[1]})"><path d="M-17,-64 Q-21,-62 -21,-52 L-20,-28 L20,-28 L21,-52 Q21,-62 17,-64Z" fill="#e94b5a"/>`
    + [-56, -46, -36].map(y => `<rect x="-20.5" y="${y}" width="41" height="4" fill="#fff" opacity=".9"/>`).join('')
    + `<rect x="-14" y="-69" width="28" height="8" rx="4" fill="#c73745"/><path d="M-21,-50 l-6,12 M21,-50 l6,12" stroke="#e94b5a" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-42" r="5" fill="#c9c4b8"/></g>`;
}
function c07_heat(h, t, lt) {
  let s = '';
  for (let i = 0; i < 6; i++) {
    const ph = (lt * .8 + i / 6) % 1, x = h.x + (i - 2.5) * h.h * .12, y = h.y - h.h * (.4 + ph * .9);
    s += `<path d="M${x},${y} q8,-12 0,-24 q-8,-12 0,-24" stroke="#ff9a5a" stroke-width="5" fill="none" stroke-linecap="round" opacity="${(1 - ph) * .8}"/>`;
  }
  return s;
}
function c07_shoebox(x, open = true) {
  return `<g transform="translate(${x},${GROUND})"><rect x="-150" y="-120" width="300" height="120" fill="#e8b979"/><rect x="-150" y="-120" width="300" height="18" fill="#d9a15d"/><rect x="-60" y="-80" width="120" height="40" rx="6" fill="#fff" opacity=".8"/>${label(0, -52, 'SNEAKERS', 20, 700, '#ff3b5c')}${open ? `<path d="M150,-120 l70,-90 h-300 l-70,90z" fill="#f0c88d" opacity=".95"/>` : ''}</g>`;
}
function c07_floor(t) {
  let s = `<rect x="-600" y="-400" width="2600" height="1000" fill="#c9e3f5"/><rect x="-600" y="470" width="2600" height="130" fill="#f6efe2"/><rect x="-600" y="455" width="2600" height="20" fill="#e2d6c2"/>`;
  s += `<rect x="-600" y="600" width="2600" height="500" fill="#c48f62"/>`;
  for (let x = -600; x < 2000; x += 220) s += `<path d="M${x},600 v500" stroke="#a87650" stroke-width="3"/>`;
  s += `<rect x="-120" y="-400" width="110" height="1000" rx="10" fill="#8a5a3c"/>`; // giant bed leg
  for (let i = 0; i < 26; i++) { const x = ((rnd(i) * 1800 + t * (25 + rnd(i + 5) * 40)) % 1900) - 300, y = 80 + rnd(i + 9) * 450 + Math.sin(t * 1.3 + i) * 25; s += `<circle cx="${x}" cy="${y}" r="${4 + rnd(i + 2) * 6}" fill="#fff" opacity=".55"/>`; }
  return s;
}
function c07_plate(x, kind) {
  let s = `<ellipse cx="${x}" cy="${GROUND - 4}" rx="120" ry="26" fill="#fff" stroke="#e3ddd2" stroke-width="4"/><ellipse cx="${x}" cy="${GROUND - 6}" rx="80" ry="15" fill="#f4f0e8"/>`;
  if (kind === 0) s += `<ellipse cx="${x - 20}" cy="${GROUND - 14}" rx="38" ry="12" fill="#fff"/><circle cx="${x - 20}" cy="${GROUND - 16}" r="12" fill="#ffc93c"/>`;
  if (kind === 1) s += `<rect x="${x - 40}" y="${GROUND - 40}" width="70" height="30" rx="10" fill="#e9b36b"/><rect x="${x - 34}" y="${GROUND - 34}" width="58" height="20" rx="6" fill="#f6d79a"/>`;
  if (kind === 2) s += [0, 1, 2].map(i => `<ellipse cx="${x}" cy="${GROUND - 14 - i * 10}" rx="46" ry="10" fill="#e0a45e"/>`).join('') + `<rect x="${x - 10}" y="${GROUND - 46}" width="20" height="8" fill="#ffe680"/>`;
  if (kind === 3) s += `<path d="M${x - 50},${GROUND - 14} q15,-14 30,0 t30,0 t30,0" stroke="#c0392b" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  return s;
}
function c07_table(t) {
  let s = `<rect x="-600" y="-400" width="2600" height="1000" fill="#ffe7cc"/>`;
  for (let x = -600; x < 2000; x += 90) s += `<rect x="${x}" y="-400" width="40" height="1000" fill="#ffdcb8" opacity=".5"/>`;
  s += `<rect x="900" y="60" width="380" height="300" rx="10" fill="#7dc7f2"/><rect x="900" y="60" width="380" height="300" rx="10" fill="none" stroke="#fff" stroke-width="16"/><circle cx="1150" cy="150" r="50" fill="#fff2b3"/>`;
  s += `<rect x="-600" y="600" width="2600" height="500" fill="#f08a5d"/><rect x="-600" y="600" width="2600" height="14" fill="#c96b42"/>`;
  return s;
}
const c07_SOCK = `<g transform="rotate(-25)"><path d="M-8,-22 h16 v18 q0,10 10,10 q6,0 6,8 q0,8 -10,8 h-14 q-8,0 -8,-10z" fill="#e94b5a"/><rect x="-8" y="-22" width="16" height="5" fill="#fff"/><rect x="-8" y="-12" width="16" height="3" fill="#fff"/></g>`;
const c07_NEEDLES = `<path d="M-12,-14 L10,6 M12,-14 L-10,6" stroke="#c9c4b8" stroke-width="2.2" stroke-linecap="round"/><circle cx="-12" cy="-14" r="2.2" fill="#ffd23f"/><circle cx="12" cy="-14" r="2.2" fill="#ffd23f"/>`;
// scientists: giant legs + clipboards, no faces
function c07_legs(x, t, ph = 0) {
  const sh = Math.sin(t * 2 + ph) * 6;
  return `<g transform="translate(${x + sh},0)"><rect x="-80" y="-400" width="170" height="680" fill="#fff"/><rect x="-62" y="280" width="58" height="300" fill="#3a3f55"/><rect x="14" y="280" width="58" height="300" fill="#3a3f55"/><ellipse cx="-36" cy="590" rx="52" ry="18" fill="#1b1a2a"/><ellipse cx="46" cy="590" rx="52" ry="18" fill="#1b1a2a"/><path d="M-80,280 h170" stroke="#e3e8ee" stroke-width="6"/></g>`;
}
function c07_clip(x, y, t, ph = 0) {
  const dy = Math.sin(t * 1.7 + ph) * 10, click = Math.sin(t * 9 + ph) > .7 ? 4 : 0;
  return `<g transform="translate(${x},${y + dy}) rotate(${Math.sin(t + ph) * 5})" filter="url(#ds)"><rect x="-70" y="-90" width="140" height="180" rx="10" fill="#a8714d"/><rect x="-60" y="-74" width="120" height="156" fill="#fffdf6"/><rect x="-28" y="-98" width="56" height="20" rx="6" fill="#b8c4cc"/>${[0, 1, 2, 3, 4].map(i => `<rect x="-48" y="${-50 + i * 24}" width="${70 + (i % 2) * 20}" height="5" rx="2" fill="#c9c4d8"/>`).join('')}<circle cx="78" cy="-20" r="26" fill="#1b1a2a"/><rect x="68" y="${-60 + click}" width="8" height="70" rx="3" fill="#4a90e2" transform="rotate(20 72 0)"/></g>`;
}
// ---------- scenes ----------
function c07_call(t, lt) {
  const pulse = 1 + Math.sin(t * 8) * .08;
  const inner = `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#2b2f45"/>` + label(0, -170, 'incoming call…', 18, 500, '#c9c4d8')
    + `<clipPath id="c07av"><circle cx="0" cy="-60" r="62"/></clipPath><circle cx="0" cy="-60" r="${62 + Math.sin(t * 6) * 4 + 8}" fill="#5fae6e" opacity=".35"/><circle cx="0" cy="-60" r="62" fill="#ffe7cc"/><g clip-path="url(#c07av)">${person(Object.assign({}, MOM, { x: 0, y: 125, h: 240, mood: 'normal' }), t)}</g>`
    + label(0, 50, 'Mom', 40, 700, '#fff') + `<g transform="translate(-60,170) scale(${pulse})"><circle r="30" fill="#ff3b5c"/></g><g transform="translate(60,170) scale(${pulse})"><circle r="30" fill="#2ecc71"/><path d="M-10,-6 q4,-8 8,-2 l-3,4 q4,8 10,10 l4,-3 q6,4 -2,8 q-14,0 -17,-17z" fill="#fff"/></g>`;
  return { world: bedroomNight(t) + `<rect x="-400" y="-300" width="2100" height="1300" fill="#000" opacity=".35"/>` + phone(640, 360 + Math.sin(t * 30) * 2, 1.15 + lt * .04, inner, { rot: Math.sin(t * 25) * 1.5 }), noBoink: true };
}
function c07_video(t, lt) {
  let w = `<rect x="-400" y="-300" width="2100" height="1300" fill="#1b1a2a"/>`;
  w += `<clipPath id="c07L"><rect x="30" y="60" width="600" height="540" rx="18"/></clipPath><g clip-path="url(#c07L)"><g transform="translate(-270,-305) scale(1.5)">${kitchen(t)}${char('mom', t, 400, 64, { look: 1, mood: 'worried', arms: 'phone' })}</g></g>`;
  const h = hero(t, 960, { ppi: c07_P, look: -1, mood: 'worried', sweat: true, arms: 'phone' });
  w += `<clipPath id="c07R"><rect x="650" y="60" width="600" height="540" rx="18"/></clipPath><g clip-path="url(#c07R)"><g transform="translate(-200,-60) scale(1.15)">${bedroomNight(t)}</g>${person(h, t)}</g>`;
  w += label(60, 96, 'Mom', 22, 700, '#fff', 'start') + label(680, 96, 'You', 22, 700, '#fff', 'start');
  w += say(t, 'b', 330, 200);
  return { world: w, hero: h };
}
function c07_yeah(t, lt) {
  const h = hero(t, 640, { ppi: c07_P, arms: 'phone', look: -.5, mood: t < at('c') + .3 ? 'happy' : undefined });
  return { world: bedroomNight(t) + person(h, t) + say(t, 'c', 760, 300), hero: h };
}
function c07_sleep(t, lt) {
  let w = `<rect x="-600" y="-400" width="2600" height="1300" fill="#3d3a6b"/>`;
  w += `<rect x="300" y="160" width="900" height="520" rx="40" fill="#5c6bc0"/><rect x="320" y="180" width="860" height="480" rx="32" fill="#e8ecff"/><rect x="560" y="300" width="230" height="200" rx="40" fill="#fff"/>`;
  const hh = inchesSmooth(t) * c07_P, fy = 400, headX0 = 700, fx = headX0 + hh * .83;
  const o = Object.assign({}, HERO, { x: fx, y: fy, h: hh, rot: -90, mood: 'happy', sq: squash(t), talk: talking('hero', t) });
  w += person(o, t);
  const bx = headX0 + hh * .36;
  w += `<path d="M${bx},230 L1150,230 Q1175,230 1175,260 L1175,560 Q1175,590 1150,590 L${bx},590 Q${bx - 15},410 ${bx},230Z" fill="#7986cb"/><path d="M${bx},230 Q${bx - 15},410 ${bx},590" stroke="#fff" stroke-width="10" fill="none" opacity=".7"/>`;
  for (let i = 0; i < 3; i++) { const ph = (lt * .5 + i / 3) % 1; w += label(fx - hh * .83 - 30 + ph * 60, fy - 80 - ph * 120, 'z', 30 + ph * 20, 700, '#fff') .replace('<text', `<text opacity="${1 - ph}"`); }
  w += say(t, 'e', fx - hh * .83 - 60, fy - 110, { max: 22, fs: 23 });
  const headX = fx - hh * .83;
  return { world: w, hero: { x: headX, top: fy - hh * .3 }, drift: 6 };
}
function c07_wake(t, lt) {
  const h = hero(t, 760, { y: 430, mood: 'shock', arms: 'up', sweat: true });
  let w = bedroomDay(t);
  const ring = lt < 2.5 ? Math.sin(t * 50) * 4 : 0;
  w += `<rect x="1060" y="520" width="90" height="80" rx="8" fill="#8a5a3c"/><g transform="translate(${1105 + ring},490)"><circle r="30" fill="#ff3b5c"/><circle r="22" fill="#fff"/><path d="M0,0 v-14 M0,0 l10,6" stroke="#1b1a2a" stroke-width="3"/><circle cx="-22" cy="-24" r="8" fill="#ffd23f"/><circle cx="22" cy="-24" r="8" fill="#ffd23f"/></g>`;
  return { world: w + person(h, t), hero: h };
}
function c07_fine(t, lt) {
  const nod = ['g1', 'g2', 'g3'].some(k => talking('hero', t)) ? Math.max(0, Math.sin(t * 16)) * 5 : 0;
  const h = hero(t, 760, { y: 430, dy: nod, sweat: true, arms: 'hips' });
  return { world: bedroomDay(t) + person(h, t) + say(t, 'g1', 700, 335, { hold: .05, z: 2.3 }) + say(t, 'g2', 700, 335, { hold: .05, z: 2.3 }) + say(t, 'g3', 700, 335, { z: 2.3 }), hero: h };
}
function c07_box(t, lt) {
  const x = lerp(250, 700, ioc(seg(lt, .2, 2.4))), walking = lt > .2 && lt < 2.4;
  const h = hero(t, x, { ppi: c07_M, walk: walking ? lt * 9 : null, look: 1, arms: 'point', hands: [[-19, -36], [-30, -40]], mood: 'worried' });
  let w = c07_floor(t) + c07_shoebox(900);
  w += `<path d="M${x - 40},${GROUND - 60} Q${x - 160},${GROUND - 20} ${x - 260},${GROUND - 4} L${x - 40},${GROUND - 4}Z" fill="#7986cb"/>`;
  return { world: w + person(h, t), hero: h };
}
function c07_catStare(t, lt) {
  const h = hero(t, 820, { ppi: c07_M, look: -1, mood: 'shock', sweat: true });
  return { world: c07_floor(t) + c07_shoebox(1080) + cat(330 + Math.sin(t * 3) * 6, GROUND, 2.6, 'hunt') + person(h, t), hero: h };
}
function c07_chase(t, lt) {
  const hx = -200 + lt * 520, cx = hx - 420 + Math.sin(lt * 4) * 30;
  const h = hero(t, hx, { ppi: c07_M, walk: t * 18, mood: 'shock', sweat: true, look: 1, rot: 6 });
  return { world: c07_floor(t) + c07_shoebox(900) + person(h, t) + cat(cx, GROUND, 2.6, 'hunt'), hero: h, cam: C(1.0, hx + 60, 360), drift: 0 };
}
function c07_sci(t, lt) {
  const h = hero(t, 640, { ppi: c07_M, look: Math.sin(t * 1.5), mood: 'worried', rot: Math.sin(t * 40) * 1.5 });
  let w = c07_floor(t) + c07_legs(80, t, 0) + c07_legs(1200, t, 2) + c07_shoebox(900, false) + c07_legs(330, t, 1) + person(h, t);
  w += c07_clip(260, 90, t, 0) + c07_clip(1040, 70, t, 2) + c07_clip(500, 40, t, 4);
  return { world: w, hero: h };
}
function c07_cold(t, lt) {
  const h = hero(t, 640, { ppi: c07_M, mood: 'worried', arms: 'heart', rot: Math.sin(t * 45) * 2, dy: Math.sin(t * 50) * 1.5 });
  return { world: c07_floor(t) + c07_shoebox(980) + person(h, t) + c07_heat(h, t, lt) + `<rect x="-600" y="-400" width="2600" height="1500" fill="#6ab7ff" opacity=".12"/>` + [...Array(30)].map((_, i) => { const x = rnd(i + 40) * 1400 - 60 + Math.sin(t + i) * 30, y = ((rnd(i + 70) * 900 + t * 70) % 900) - 150; return `<circle cx="${x}" cy="${y}" r="${5 + rnd(i) * 5}" fill="#fff" opacity=".85"/>`; }).join(''), hero: h };
}
function c07_fact(t, lt) {
  const r = c07_cold(t, lt); r.blur = true;
  r.screen = factBig(t, at('l') - .1, { big: '¼ OF ITS WEIGHT', bigSize: 84, lines: ['a mouse eats about a quarter of its own weight', 'in food every day, mostly to stay warm'], src: 'J.B.S. Haldane, 1926', col: '#4a90e2', bigCol: '#ff7a3d' });
  const k = pop(t, at('l') + 3, .4);
  if (k) r.screen += `<g transform="translate(${1090 + Math.sin(t * 3) * 6},560) scale(${k * 1.2})">${hamster(0, 0, 1.6).replace('#e8a868', '#b9b3c9').replace('#e8a868', '#b9b3c9')}<circle cx="38" cy="-30" r="12" fill="#ffd23f"/><path d="M30,-34 l16,0" stroke="#e0a000" stroke-width="3"/></g>`;
  return r;
}
function c07_breakfast(t, lt) {
  const h = hero(t, 640, { ppi: c07_M, mood: 'worried', rot: Math.sin(t * 45) * 2, arms: 'phone', hands: [[-19, -40], [12, -70]], hold: `<rect x="-4" y="-10" width="9" height="9" rx="2" fill="#e9b36b"/>` });
  return { world: c07_table(t) + c07_plate(230, 0) + c07_plate(460, 1) + c07_plate(840, 2) + c07_plate(1070, 3) + person(h, t), hero: h };
}
function c07_knit(t, lt) {
  const k = Math.sin(t * 10) * 6;
  const w = kitchen(t) + char('mom', t, 640, 64, { look: .3, mood: 'normal', arms: 'heart', hands: [[-14 + k, -74], [14 - k, -76]], hold: c07_SOCK, holdL: c07_NEEDLES });
  return { world: w + kitchenFront() };
}
function c07_itch(t, lt) {
  const sc = Math.sin(t * 22) * 4;
  const h = hero(t, 640, { ppi: c07_M, mood: 'squint', arms: 'heart', hands: [[-14 + sc, -50], [14, -60 + sc]] });
  return { world: c07_table(t) + c07_plate(1070, 1) + person(h, t) + c07_sweater(h, t) + say(t, 'o', 790, 360), hero: h };
}
function c07_laugh(t, lt) {
  const mom = person(Object.assign({}, MOM, { x: 380, y: GROUND + 330, h: 64 * 10, mood: 'happy', talk: false, dy: Math.abs(Math.sin(t * 9)) * -8, arms: 'hips' }), t);
  const h = hero(t, 800, { ppi: c07_M, mood: 'happy' });
  return { world: c07_table(t) + mom + `<rect x="-600" y="600" width="2600" height="500" fill="#f08a5d"/><rect x="-600" y="600" width="2600" height="14" fill="#c96b42"/>` + c07_plate(1080, 2) + person(h, t) + c07_sweater(h, t), hero: h };
}
// ---------- timeline ----------
MUS('soft');
S(c07_call, { cam: [C(1.0, 640, 360), C(1.08, 640, 360)] }); X('ring', 0); X('ring', 1.2); Wt(.3); L('a', .3);
S(c07_video, { cam: [C(1.0, 640, 330), C(1.04, 640, 330)] }); L('b', .25);
S(c07_yeah, { cam: [C(1.55, 650, 380), C(1.7, 650, 370)] }); L('c', .05); E(-1); Wt(1.0);
S(c07_sleep, { cam: [C(1.15, 800, 400), C(1.45, 780, 400)] }); X('snore', .2); L('d', .2);
S(c07_sleep, { cam: [C(1.6, 760, 390), C(2.0, 740, 380)] }); { const t0 = TL.cur; L('e', 0); const e1 = TL.cur; TL.cur = t0 + .6; EB(-1, 8); TL.cur = Math.max(e1, TL.cur) + .5; }
MUS('groove');
S(c07_wake, { cam: [C(1.7, 760, 370), C(1.85, 760, 360)] }); M('wed'); X('alarm', 0); L('f', .2);
S(c07_fine, { cam: [C(2.2, 720, 350), C(3.0, 760, 380)] }); L('g1', .02); E(-1); L('g2', .02); E(-1); L('g3', .05); E(-1); Wt(.6);
S(c07_box, { cam: [C(1.25, 420, 400), C(1.15, 760, 380)] }); X('scrape', .3); X('scrape', 1.2); L('h', .3);
S(c07_catStare, { cam: [C(1.0, 640, 380), C(1.12, 560, 390)] }); X('growl', .2); L('i', .1, { dt: 0 }); TL.cur -= 1.9;
S(c07_chase, {}); X('scurry', 0); X('scurry', 1.1); Wt(2.1);
MUS('soft');
S(c07_sci, { cam: [C(1.0, 640, 360), C(1.08, 640, 370)] }); X('typing', .3); X('typing', 2.2); L('j', .3);
S(c07_cold, { cam: [C(1.0, 600, 380), C(1.2, 620, 390)] }); X('chatter', .2); X('chatter', 1.6); L('k', .2); TL.cur -= DUR.k * .5 + .2;
S(c07_cold, { cam: [C(1.7, 600, 420), C(2.7, 660, 460)] }); Wt(DUR.k * .5 + .2);
S(c07_fact, { cam: [C(1.4, 640, 420), C(1.5, 640, 420)] }); X('cardpop', -.1); L('l', .5);
MUS('groove');
S(c07_breakfast, { cam: [C(1.0, 640, 380), C(1.1, 640, 390)] }); X('chewing', .1); X('chewing', 1.5); L('m', .3); TL.cur -= 1.3;
S(c07_breakfast, { cam: [C(2.1, 640, 470), C(2.4, 640, 470)] }); Wt(1.3);
S(c07_knit, { cam: [C(1.6, 600, 360), C(2.3, 650, 320)] }); X('needles', 0); L('n', .3);
S(c07_itch, { cam: [C(1.7, 680, 470), C(1.85, 680, 470)] }); L('o', .5);
MUS('soft', 'tender');
S(c07_laugh, { cam: [C(1.0, 640, 360), C(1.35, 600, 380)] }); X('chime', .1, { amp: .2 }); L('p', 2.2);
// wider pill variant of engine pacer() so WEDNESDAY fits
function c07_pacer(t, t0, day, h0, m0, h1, m1, dur) { return pacer(t, t0, day, h0, m0, h1, m1, dur).replace('width="330"', 'width="400"').replace('x="316"', 'x="386"'); }
CH.overlay = t => c07_pacer(t, .2, 'TUESDAY', 22, 48, 22, 51, 3.0) + c07_pacer(t, TL.marks.wed + .1, 'WEDNESDAY', 7, 2, 7, 6, 3.0);
END(.3);
