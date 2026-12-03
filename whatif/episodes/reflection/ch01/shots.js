// EP2 ch01 — MONDAY: Discovery (cold open) · v2
// Reflection = "opposite" copy: drawn UNFLIPPED (hands land on the wrong side); facial moves mapped to their opposites.
// Hero at x=470 facing camera, mirror on the right (MIR), reflection at x=900.
// RULE: anything that spans several shots is timed off a line (t - at(key)), never the shot-local `lt`.
const HPX = 69 * PX_PER_IN, S29 = HPX / 100;           // hero height in px, body-unit scale
const RX = 900;                                          // reflection x
const HEADY = GROUND - 83 * S29;                         // head-centre world y for a standing hero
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
// ---------- poses ----------
// hero lifts LEFT hand (screen right, nearest the mirror) to straighten the crooked beanie; it straightens as the hand lands
function fixPose(t, t0, o = {}) {
  const k = ioc(seg(t, t0, t0 + .55)), st = ioc(seg(t, t0 + .45, t0 + 1.0));
  return Object.assign({ hands: [DOWN[0], mix(DOWN[1], BEANIE_HAND(t), k)], beanieTilt: lerp(-14, 0, st) }, o);
}
const T_FIX = () => at('c') + DUR.c * .45;              // moment the hand goes up (shared by every shot until 'k')
const handUp = (t, o = {}) => HH(t, 470, fixPose(t, T_FIX(), o));

// ---------- scenes ----------
function sh_fix(t, lt) {
  const h = handUp(t, { mood: t < T_FIX() + .6 ? 'squint' : 'normal' });
  return { world: bath(t, h, R(t, h, { mood: 'squint' })), screen: pacer(t, 0.15, 'MONDAY', 7, 2, 7, 3, 3.2) };
}
function sh_mirror(t, lt) {
  const h = handUp(t, { mood: 'normal' });
  return { world: bath(t, h, R(t, h, { mood: 'normal' })) };
}
// markers: dashed line from your raised hand to where its hand SHOULD be (?) + red ring on where it actually is
function markers(t, t0) {
  const k = seg(t, t0, t0 + .5); if (k <= 0) return '';
  const hy = GROUND - 104 * S29, hx = 470 + 20 * S29, gx = RX - 20 * S29, ax = RX + 20 * S29;
  let ex = `<path d="M${hx + 18},${hy} L${lerp(hx + 18, gx - 22, k)},${hy}" stroke="#fff" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>`;
  ex += `<g transform="translate(${gx},${hy}) scale(${pop(t, t0, .35)})"><circle r="22" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="8 7"/>${label(0, 11, '?', 32, 700, '#fff')}</g>`;
  ex += `<g transform="translate(${ax},${hy}) scale(${pop(t, t0 + .35, .35)})"><circle r="26" fill="none" stroke="#ff3b5c" stroke-width="6"/></g>`;
  return ex;
}
function sh_wrong(t, lt) {
  const h = handUp(t, { mood: 'normal' });
  return { world: bath(t, h, R(t, h, { mood: 'normal' }), { extra: markers(t, at('f') + .1) }) };
}
function sh_freeze(t, lt) {
  const h = handUp(t, { mood: 'shock', dy: Math.sin(t * 40) * .8 });
  return { world: bath(t, h, R(t, h, { mood: 'shock' })) };
}
// ghost of a NORMAL reflection (flipped copy of you) laid over the real one: its arm goes up on the near side (green),
// the real reflection's arm is up on the far side (red). Timed off line 'h' (and faded out on 'j'), never `lt`.
function ghostLayer(t) {
  const th = t - at('h'), fade = clamp(seg(th, 0, .5)) * (1 - seg(t, at('j') + .1, at('j') + .7));
  if (fade <= 0) return '';
  const up = ioc(seg(th, .5, 1.1));
  const gh = Object.assign({}, HERO, { x: RX, y: GROUND, h: HPX, flip: true, look: 1, mood: 'normal', hands: [DOWN[0], mix(DOWN[1], [20, -104], up)] });
  const hy = GROUND - 104 * S29, gx = RX - 20 * S29, ax = RX + 20 * S29;
  let g = `<g opacity="${.42 * fade}">${person(gh, t)}</g>`;
  const ck = pop(t, at('h') + 1.2, .35) * fade, x = pop(t, at('h') + 1.6, .35) * fade;
  g += `<g transform="translate(${gx},${hy - 50}) scale(${ck})"><circle r="22" fill="#2ecc71" stroke="#fff" stroke-width="4"/><path d="M-9,0 l6,7 l12,-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  g += `<g transform="translate(${ax},${hy}) scale(${x})"><circle r="26" fill="none" stroke="#ff3b5c" stroke-width="6"/></g>`;
  g += `<g transform="translate(${ax},${hy - 50}) scale(${x})"><circle r="22" fill="#ff3b5c" stroke="#fff" stroke-width="4"/><path d="M-8,-8 l16,16 M8,-8 l-16,16" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
  return g;
}
function sh_ghost(t, lt) {
  const h = handUp(t, { mood: 'worried', look: .8 });
  return { world: bath(t, h, R(t, h, { mood: 'normal' }), { inMirror: ghostLayer(t) }) };
}
function sh_until(t, lt) {
  const h = handUp(t, { mood: 'worried' });
  return { world: bath(t, h, R(t, h, { mood: 'normal', lookY: -.3 }), { inMirror: ghostLayer(t) }) };
}
function sh_down(t, lt) {
  const k = ioc(seg(t, at('k') + .3, at('k') + .8));
  const h = HH(t, 470, { hands: [DOWN[0], mix(BEANIE_HAND(t), DOWN[1], k)], mood: 'worried' });
  return { world: bath(t, h, R(t, h, { mood: 'worried' })) };
}
const REST = (o = {}) => Object.assign({ hands: DOWN }, o);
function sh_smile(t, lt) { const h = HH(t, 470, REST({ mood: t > at('l') + .3 ? 'happy' : 'normal' })); return { world: bath(t, h, R(t, h, { mood: 'normal' })) }; }
function sh_frown(t, lt) { const h = HH(t, 470, REST({ mood: 'happy' })); const f = t > at('m') + .15; return { world: bath(t, h, R(t, h, { mood: f ? 'frown' : 'normal', dy: f && t < at('m') + .4 ? 3 : 0 })) }; }
function sh_nod(t, lt) {
  const nod = t >= at('n') ? Math.max(0, Math.sin((t - at('n')) * 7)) : 0;
  const shk = t >= at('o') ? Math.sin((t - at('o')) * 4.2) : 0;
  const h = HH(t, 470, REST({ mood: t > at('o') ? 'worried' : 'normal', lookY: nod * 1.2, dy: nod * 5 }));
  const r = R(t, h, { mood: 'frown', look: shk * 1.1, rot: shk * 4, lookY: 0, dy: 0 });
  return { world: bath(t, h, r) + say(t, 'p', 560, 220, { tail: 'left' }) };
}
function sh_eyes(t, lt) {
  const shut = t >= at('q') + .4 && t < at('r') + .25;
  const h = HH(t, 470, REST({ mood: shut ? 'closed' : 'normal', dy: shut ? Math.sin(t * 40) * 1.2 : 0, rot: shut ? Math.sin(t * 3) * 2 : 0 }));
  const r = R(t, h, { mood: shut ? 'normal' : (t >= at('r') + .25 ? 'closed' : 'normal'), look: -1, rot: 0, dy: 0 });
  let ex = '';
  [['1', 1.4], ['2', 2.0], ['3', 2.6]].forEach(([n, d], i) => { const t0 = at('q') + d; if (t >= t0 && t < t0 + .55 && t < at('r')) ex += bigText(t, t0, 470 + i * 40, 170, n, { fs: 110, fill: '#ffd23f', rot: (i - 1) * 10 }); });
  return { world: bath(t, h, r) + ex };
}
function sh_lean(t, lt) {
  const k = ioc(seg(t, at('s') + .2, at('s') + 1.1));
  const h = HH(t, lerp(470, 395, k), REST({ mood: 'shock' }));
  const r = R(t, h, { x: lerp(RX, 860, k), h: h.h * (1 + .12 * k), y: GROUND + 20 * k, mood: 'normal', look: -1 });
  return { world: bath(t, h, r) };
}
const AFTER_LEAN = t => { const h = HH(t, 395, REST({ mood: 'worried' })); return [h, R(t, h, { x: 860, h: h.h * 1.12, y: GROUND + 20 })]; };
function sh_rule(t, lt) {
  const [h, r] = AFTER_LEAN(t), t0 = at('t') + DUR.t * .45;
  const k = pop(t, t0, .4);
  let p = `<rect width="${W}" height="720" fill="#14121c" opacity="${.55 * clamp(k)}"/>`;
  p += bigText(t, t0, 640, 310, 'WHATEVER YOU DO,', { fs: 64 });
  p += bigText(t, at('t') + DUR.t * .62, 640, 405, 'IT DOES THE OPPOSITE.', { fs: 74, fill: '#ff7a3d', rot: Math.sin((t - t0) * 2) * 1.5 });
  return { world: bath(t, h, r), screen: p };
}
// ---------- flash-forward teasers (each ~2 s, white-flash cut in) ----------
const FLASH = [];                                        // times of flash cuts (filled by the timeline)
const flashFX = t => { let o = 0; for (const f of FLASH) if (t >= f && t < f + .25) o = Math.max(o, 1 - (t - f) / .25); return o > 0 ? `<rect width="${W}" height="720" fill="#fff" opacity="${.85 * o}"/>` : ''; };
// THURSDAY: you stand still; it raises its hand first
function sh_thu(t, lt) {
  const h = HH(t, 470, REST({ mood: 'worried', look: 1 }));
  const up = ioc(seg(t, at('u') + .3, at('u') + .8));
  const r = R(t, h, { hands: [DOWN[0], mix(DOWN[1], [20, -104], up)], mood: 'normal' });
  return { world: bath(t, h, r), screen: tag('THURSDAY', 200, 80) + flashFX(t) };
}
// FRIDAY: night crosswalk, glass bus shelter; its reflection lunges forward, a headlight streaks past
function nightStreet(t) {
  let s = street(t) + `<rect x="-700" y="-400" width="3300" height="1400" fill="#0b0d2a" opacity=".72"/>`;
  for (let i = 0; i < 40; i++) { const x = (rnd(i) * 1600 + t * 300) % 1600 - 160, y = (rnd(i + 9) * 800 + t * 900) % 800 - 80; s += `<path d="M${x},${y} l-6,22" stroke="#9fc4ff" stroke-width="2" opacity=".45"/>`; }
  for (let x = 120; x < 1200; x += 80) s += `<rect x="${x}" y="690" width="46" height="120" fill="#e8e8f0" opacity=".55"/>`;
  return s;
}
const SHEL = { x: 690, y: 300, w: 300, h: 300 };
function sh_fri(t, lt) {
  const lunge = ioc(seg(t, at('a') + .2, at('a') + .6));
  const h = HH(t, 520, REST({ mood: 'worried', look: 1 }));
  const r = Object.assign({}, h, { x: 840 - 30 * lunge, flip: false, look: -1, rot: -28 * lunge, dy: -10 * lunge, hands: [mix(DOWN[0], [-26, -78], lunge), mix(DOWN[1], [26, -78], lunge)], mood: lunge > .5 ? 'shock' : 'normal' });
  let w = nightStreet(t);
  w += `<clipPath id="shel"><rect x="${SHEL.x}" y="${SHEL.y}" width="${SHEL.w}" height="${SHEL.h}"/></clipPath>`;
  w += `<rect x="${SHEL.x}" y="${SHEL.y}" width="${SHEL.w}" height="${SHEL.h}" fill="#6fa8ff" opacity=".22"/>`;
  w += `<g clip-path="url(#shel)" opacity=".6">${person(r, t)}</g>`;
  w += `<rect x="${SHEL.x - 8}" y="${SHEL.y - 14}" width="${SHEL.w + 16}" height="16" rx="4" fill="#2b2f45"/><rect x="${SHEL.x - 8}" y="${SHEL.y}" width="8" height="${SHEL.h}" fill="#2b2f45"/><rect x="${SHEL.x + SHEL.w}" y="${SHEL.y}" width="8" height="${SHEL.h}" fill="#2b2f45"/>`;
  w += `<path d="M${SHEL.x + 30},${SHEL.y + 20} l60,0 l-60,60Z" fill="#fff" opacity=".18"/>`;
  w += person(h, t);
  const hx = lerp(-500, 1900, seg(t, at('a') + .7, at('a') + 1.3));   // headlight streak across the road
  w += `<g opacity="${seg(t, at('a') + .7, at('a') + .8) * (1 - seg(t, at('a') + 1.2, at('a') + 1.4))}"><ellipse cx="${hx}" cy="700" rx="360" ry="34" fill="#fff6c8" opacity=".55" filter="url(#blur6)"/><ellipse cx="${hx + 180}" cy="700" rx="60" ry="16" fill="#fff"/></g>`;
  return { world: w, screen: tag('FRIDAY', 180, 80) + flashFX(t) };
}
// SATURDAY NIGHT: lights low, it holds up three fingers
function sh_sat(t, lt) {
  const up = ioc(seg(t, at('v') + .5, at('v') + 1.0));
  const h = HH(t, 470, { hands: [[-27, -62], DOWN[1]], mood: 'worried', look: 1 });
  const r = R(t, h, { hands: [DOWN[0], mix(DOWN[1], [22, -80], up)], hold: up > .6 ? FING(3) : '', mood: 'normal', look: -1, lookY: -.2 });
  return { world: bath(t, h, r, { dark: .5, switchOn: true }), screen: tag('SATURDAY NIGHT', 270, 80, '#9fd3ff') + flashFX(t) };
}
// …while you stand perfectly still: you frozen, its three fingers fold to two
function sh_still(t, lt) {
  const h = HH(t, 470, { hands: [[-27, -62], DOWN[1]], mood: 'shock', look: 1, dy: 0 });
  const n = t >= at('w') + DUR.w * .7 ? 2 : 3;
  const r = R(t, h, { hands: [DOWN[0], [22, -80]], hold: FING(n), mood: 'normal', look: -.6 });
  return { world: bath(t, h, r, { dark: .55, switchOn: true }) };
}

// ---------- sync bar overlay ----------
CH.overlay = t => {
  const tu = TL.marks.sync;
  if (tu == null || t < tu) return '';
  const uEnd = TL.marks.syncEnd;
  if (t < uEnd) { // THURSDAY: big bar at the top, pointer slides to +1.0, then shrinks into the corner
    const v = ioc(seg(t, tu + .5, tu + 1.6)), k = pop(t, tu, .4), sh = ioc(seg(t, uEnd - .35, uEnd));
    return syncBar(lerp(640, W - 170, sh), lerp(150, 66, sh), k * lerp(1.15, .62, sh), v);
  }
  const ts = TL.marks.still, v = t < ts ? 1 : lerp(1, 3, ioc(seg(t, ts + .4, ts + 1.6)));
  return syncBar(W - 170, 66, .62, v);
};

// ---------- timeline ----------
// cut to a new shot partway through the line that is playing (foreground stays continuous: all timing is line-based)
const TWO = [C(1.0, 690, 370), C(1.06, 680, 360)];
MUS('groove', 'mischief');
S(sh_fix, { cam: [C(1.35, 640, 340), CF(500, 1.9)] }); Wt(.15); L('c', .1);
S(sh_mirror, { cam: [CF(RX, 2.0), CF(RX + 20, 2.2)] }); L('e', .1);
MUS('break', 'mischief');
S(sh_wrong, { cam: [C(1.25, 690, 330), C(1.45, 700, 320)] }); X('stinger', .1); L('f', .8);
S(sh_freeze, { cam: [CF(470, 2.3), CF(470, 2.5)] }); X('pop', 0); L('g', .35);
MUS('groove', 'mischief');
S(sh_ghost, { cam: [C(1.25, 760, 340), C(1.5, 820, 320)] }); X('ding', 1.2, { gain: .6 }); X('buzz', 1.6, { gain: .5 }); L('h', .35);
S(sh_until, { cam: [CF(RX, 1.9, 330), CF(RX, 2.2, 320)] }); X('whoosh', .1, { gain: .4 }); L('j', .45);
S(sh_down, { cam: TWO }); L('k', .3);
S(sh_smile, { cam: [CF(470, 2.4), CF(470, 2.55)] }); L('l', .15);
S(sh_frown, { cam: [CF(RX, 2.4), CF(RX, 2.6)] }); X('whistlefall', .1, { gain: .6 }); L('m', .35);
S(sh_nod, { cam: [C(1.3, 690, 330), C(1.45, 690, 320)] }); L('n', .2); L('o', .3); L('p', .4);
S(sh_eyes, { cam: [C(1.2, 700, 340), C(1.8, 590, 300)] }); L('q', .2); X('tick', 1.4 - DUR.q - .2); X('tick', 2.0 - DUR.q - .2); X('tick', 2.6 - DUR.q - .2); X('pop', .3); L('r', .35);
S(sh_lean, { cam: [C(1.15, 660, 350), C(1.4, 650, 320)] }); X('whoosh', .2, { gain: .6 }); L('s', .35);
MUS('busy', 'mischief');
S(sh_rule, { cam: [C(1.4, 640, 330), C(1.25, 640, 350)] }); X('cardpop', DUR.t * .45); L('t', .4);
MUS('soft', 'tense');
M('sync'); FLASH.push(TL.cur); S(sh_thu, { cam: [C(1.15, 690, 350), C(1.35, 760, 330)] }); X('whoosh', 0, { gain: .5 }); L('u', .35); M('syncEnd');
FLASH.push(TL.cur); S(sh_fri, { cam: [C(1.2, 700, 400), C(1.45, 740, 390)] }); X('whoosh', 0, { gain: .5 }); X('whoosh', .75, { gain: .9 }); L('a', .5);
FLASH.push(TL.cur); S(sh_sat, { cam: [C(1.2, 690, 330), C(1.5, 860, 300)] }); X('lightswitch', 0); L('v', .25);
M('still'); S(sh_still, { cam: [C(1.25, 690, 330), C(2.3, 930, 340)] }); X('drone', 0, { gain: .7 }); X('tick', DUR.w * .7); L('w', 1.0);
MUS('stop', 'tense'); MUS('stop', 'mischief');
CH.fadeOut = .5;
END(.3);
