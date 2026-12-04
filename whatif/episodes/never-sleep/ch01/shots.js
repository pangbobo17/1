// EP3 ch01 — MONDAY: cold open (rooftop, the city's dreams) → six days earlier (Sunday night, can't sleep) → Monday morning
// RULE: anything that spans several shots is timed off a line (t - at(key)), never the shot-local `lt`.
CH.drift = 10;
BANK = [[0, 0]];   // set after the timeline is built (needs at())
skyline(0);                                              // fills SKY_WINS so cameras can aim at specific dreams
const pickWin = (kind, x0 = 250, x1 = 1050) => SKY_WINS.find(w => w.dream && w.kind === kind && w.x > x0 && w.x < x1) || SKY_WINS.find(w => w.dream);
const W_DOG = pickWin('dog'), W_STAR = pickWin('stars', 300, 1100);
const [DOGX, DOGY] = bubPos(W_DOG), [STARX, STARY] = bubPos(W_STAR);
const MYX = MY_WIN.x + 13, MYY = MY_WIN.y + 17;
const ROOFX = 240;
const LIE = { x: 840, y: 440 };                          // feet of the lying hero (head lands on the pillow ~x 600)
const HEAD_L = [LIE.x - 83 * 2.9, LIE.y];

// ---------- the city at 3 AM (cold open) ----------
const T_DREAMS = () => at('a') + .5;                     // dreams fade in one by one from here
const whaleX = t => 1300 - (t - at('b')) * 45;           // far-off silhouette drifting left across the sky
function city(t, o = {}) {
  let w = nightSky(t);
  if (t > at('b') + DUR.b * .4) w += whaleBus(whaleX(t), 190 + Math.sin(t * .8) * 6, .8, t, { sil: true, a: clamp(seg(t, at('b') + DUR.b * .4, at('b') + DUR.b * .6)) * .9 });
  w += skyline(t, { dreamAt: T_DREAMS() });
  w += emptyDream(t, o.empty ? clamp(seg(t, at('c') + DUR.c * .55, at('c') + DUR.c * .9)) : 0);
  if (o.feature) { const [fw, fx, fy] = o.feature; w += dreamBubble(fx, fy, bubR(fw) * 1.05, fw.kind, t, 1, { tx: fw.x + 13, ty: fw.y }); }   // the dream the VO names, on top
  if (o.roof) w += roofFront(t) + person(hero(t, ROOFX, Object.assign({ y: 600, look: 1, lookY: -.4 }, o.hero || {})), t);
  return w;
}
function sh_city(t) { return { world: city(t, { roof: true }), screen: pacer(t, .2, 'SATURDAY', 3, 0, 3, 1, 3.0) }; }
function sh_cityMid(t) { return { world: city(t, { roof: true }) }; }
function sh_dog(t) { return { world: city(t, { feature: [W_DOG, DOGX, DOGY] }) }; }
function sh_stars(t) { return { world: city(t, { feature: [W_STAR, STARX, STARY] }) }; }
function sh_whale(t) { return { world: city(t) }; }
function sh_pan(t) { return { world: city(t, { empty: true }) }; }
function sh_mine(t) { return { world: city(t, { empty: true }) }; }
function sh_youRoof(t) { return { world: city(t, { roof: true, empty: true, hero: { mood: 'worried', look: .8, lookY: .5 } }) }; }
function sh_rewind(t) { return { world: city(t, { roof: true, empty: true, hero: { mood: 'worried', look: .8, lookY: .5 } }), screen: rewindFX(t, TL.marks.rw, .95), noPush: true }; }

// ---------- Sunday night: in bed, wide awake ----------
const clockTxt = t => { const m0 = 23 * 60 + 2 + Math.floor(Math.max(0, t - at('e')) * 9); const h = Math.floor(m0 / 60) % 24, m = m0 % 60; return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}`; };
const LAMP_OFF = () => at('e') + DUR.e * .5;
const EYES_SHUT = t => t >= at('e') + DUR.e * .7 && t < at('f') + .05;
function lying(t) {
  const shut = EYES_SHUT(t), open = t >= at('f');
  const mood = shut ? 'closed' : (open && t < at('f') + DUR.f * .45 ? 'shock' : 'normal');
  const h = hero(t, LIE.x, { y: LIE.y, rot: -90, mood, look: open ? Math.sin(t * 2.2) * .9 : 0, lookY: -.6 });
  return person(h, t) + blanket(LIE.x - 230, LIE.x + 180, LIE.y - 26, t);
}
function bed(t) {
  const lamp = t < LAMP_OFF();
  let w = bedroom3(t, { lamp }) + lying(t) + deskClock(360, 440, clockTxt(t));
  w += `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b2a" opacity="${.12 + .36 * ioc(seg(t, LAMP_OFF(), LAMP_OFF() + .3))}"/>`;
  return w;
}
function sh_bed(t) {
  return { world: bed(t), screen: pacer(t, at('e') - .1, 'SUNDAY', 23, 2, 23, 4, 3.4) + (t < at('e') + 2.2 ? `<g transform="translate(640,${150}) scale(${pop(t, at('e') - .3, .35) * (t > at('e') + 1.9 ? 1 - (t - at('e') - 1.9) / .3 : 1)})">${tag('SIX DAYS EARLIER', 0, 0, '#9fd3ff', 40)}</g>` : '') };
}
function sh_eyes(t) {
  const open = t >= at('f'), mood = open && t < at('f') + DUR.f * .45 ? 'shock' : (open ? 'normal' : 'closed');
  let w = `<rect x="-400" y="-300" width="2100" height="1300" fill="#6f7cc4"/>`;
  for (let i = 0; i < 9; i++) w += `<path d="M-400,${-200 + i * 120} Q640,${-160 + i * 120} 1700,${-200 + i * 120}" stroke="#7f8bd0" stroke-width="10" fill="none"/>`;   // sheet folds
  w += `<ellipse cx="640" cy="380" rx="230" ry="120" fill="#f4f1ea"/><ellipse cx="640" cy="372" rx="200" ry="96" fill="#fff"/>`;    // pillow (seen from above)
  w += person(hero(t, 640, { y: 700, mood, look: open ? Math.sin(t * 2.6) * 1 : 0, lookY: open ? Math.cos(t * 1.9) * .5 : 0, hands: [[-19, -35], [19, -35]] }), t);
  w += blanket(300, 980, 560, t);
  const hx = ((t * 520) % 2600) - 700;
  w += `<path d="M${hx},-200 L${hx + 160},-200 L${hx + 260},1000 L${hx - 60},1000Z" fill="#fff4d0" opacity=".13"/>`;       // the passing headlights, same as the wide shot
  return { world: w + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b2a" opacity=".42"/>` };
}
// sitting up: warm milk, then the podcast
function sitting(t, o = {}) {
  const h = hero(t, 600, Object.assign({ y: 520, look: .6, mood: 'normal', hands: [[-12, -50], [8, -54]], hold: o.mug ? MUG(t) : '' }, o));
  return bedroom3(t, { lamp: true }) + person(h, t) + blanket(470, 1010, 430, t) + deskClock(360, 440, o.clock || '12:31') + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b2a" opacity=".18"/>`;
}
function sh_milk(t) { return { world: sitting(t, { mug: true, clock: '12:31' }) }; }
function sh_pod(t) { return { world: sitting(t, { mug: false, clock: '1:47', hold: PHONE_H }), screen: podcastPhone(t, at('g') + DUR.g * .2) }; }
function sh_pod2(t) { return { world: sitting(t, { mug: false, clock: '1:52', hold: PHONE_H }), screen: podcastPhone(t, at('g') + DUR.g * .2, 640, 470, 1.7) }; }
function sh_dont(t) { return { world: sitting(t, { mug: false, clock: '2:14', mood: 'shock', look: 0, hold: PHONE_H }) }; }

// ---------- Monday 7:00 AM ----------
function sh_alarm(t) {
  const ring = t < at('h') + DUR.h * .55;
  const th = t - at('h'), hop = th > 0 && th < .5 ? Math.sin(th / .5 * Math.PI) * 26 : 0, wave = Math.sin(t * 8);
  const h = hero(t, 700, { y: 545, dy: -hop, look: -1, mood: ring ? 'normal' : 'happy', hands: ring ? [[-19, -35], [19, -35]] : [[-30 + wave * 4, -92], [19, -35]] });
  let w = bedroom3(t, { day: true }) + sunRays(t) + person(h, t);
  w += `<rect x="455" y="470" width="570" height="130" rx="18" fill="#5c6bc0"/><path d="M455,470 Q740,450 1025,472 L1025,500 L455,500Z" fill="#7986cb"/>`;   // mattress front hides the legs = sitting on the edge
  w += deskClock(360, 440, '7:00', { ring, t });
  return { world: w, screen: pacer(t, at('h') - .1, 'MONDAY', 7, 0, 7, 1, 3.0) };
}
// mirror check (normal mirror: reflection is a flipped copy)
function mirrorPair(t) {
  const k = ioc(seg(t, at('i') + .2, at('i') + 1.2));
  const h = HH(t, lerp(470, 540, k), REST({ mood: t > at('i') + DUR.i * .8 ? 'happy' : 'normal', look: 1, lookY: Math.sin(t * 3) * .3 }));
  const r = Object.assign({}, h, { x: 1370 - h.x, flip: true, look: 1, talk: false });
  return [h, r];
}
// the three ticks sit in screen space, top centre, in the same place in both shots (no jump on the cut, never over a face)
const mirrorChips = t => { const i0 = at('i'); return checkChip(t, i0 + DUR.i * .3, 640, 92, 'NO DARK CIRCLES', .82) + checkChip(t, i0 + DUR.i * .5, 640, 150, 'NO HEAVY EYES', .82) + checkChip(t, i0 + DUR.i * .78, 640, 208, 'BETTER THAN FRIDAY', .82); };
function sh_mirror(t) { const [h, r] = mirrorPair(t); return { world: mirrorWall(t, h, r), screen: mirrorChips(t) }; }


// ---------- "Okay. That was weird." ----------
function sh_weird(t) { const [h, r] = mirrorPair(t); h.mood = 'worried'; h.hands = [[-24, -44], [24, -44]]; r.mood = 'worried'; r.hands = h.hands; return { world: mirrorWall(t, h, r) + say(t, 'j', h.x + 10, h.y - 300, { tail: 'left' }) }; }

// ---------- Monday at work: waiting to crash (time-lapse) ----------
const deskAt = (x) => `<rect x="${x - 130}" y="470" width="260" height="16" rx="6" fill="#a8714d"/><rect x="${x - 115}" y="486" width="12" height="114" fill="#8a5a3c"/><rect x="${x + 103}" y="486" width="12" height="114" fill="#8a5a3c"/><rect x="${x - 50}" y="392" width="100" height="70" rx="8" fill="#2b2f45"/><rect x="${x - 42}" y="400" width="84" height="52" rx="4" fill="#9fd3ff"/><rect x="${x - 8}" y="462" width="16" height="10" fill="#2b2f45"/>`;
function battery(x, y, s, lvl, t) { return `<g transform="translate(${x},${y + Math.sin(t * 3) * 3}) scale(${s})" filter="url(#ds)"><rect x="-34" y="-17" width="64" height="34" rx="7" fill="#1b1a2a"/><rect x="30" y="-7" width="6" height="14" rx="2" fill="#1b1a2a"/><rect x="-29" y="-12" width="${54 * lvl}" height="24" rx="4" fill="#2ecc71"/>${label(0, 6, Math.round(lvl * 100) + '%', 15, 700, '#fff')}</g>`; }
function sh_work(t) {
  const k0 = at('k'), ph = seg(t, k0 - .3, k0 + DUR.k + .4);
  let w = office(t);
  const sun = lerp(-30, 1, ph);                                       // daylight sliding across the window
  w += `<circle cx="${lerp(120, 380, ph)}" cy="${lerp(150, 260, ph)}" r="34" fill="#fff3a8" opacity=".9"/><rect x="80" y="120" width="330" height="270" fill="#ff9a5a" opacity="${.35 * ph}"/>`;
  const ang = t * 1400, ang2 = t * 120;                               // fast-spinning wall clock on top of the old one
  w += `<circle cx="640" cy="170" r="44" fill="#fff" stroke="#3a3550" stroke-width="6"/><path d="M640,170 L${640 + Math.sin(ang * Math.PI / 180) * 32},${170 - Math.cos(ang * Math.PI / 180) * 32}" stroke="#3a3550" stroke-width="4" stroke-linecap="round"/><path d="M640,170 L${640 + Math.sin(ang2 * Math.PI / 180) * 22},${170 - Math.cos(ang2 * Math.PI / 180) * 22}" stroke="#ff5a5a" stroke-width="5" stroke-linecap="round"/>`;
  const nod = Math.max(0, Math.sin(t * 2.2)) * 22;                    // the coworker keeps nodding off
  w += person(Object.assign({ x: 330, y: 600, h: 290, rot: nod * .5, lid: .7 + .3 * Math.max(0, Math.sin(t * 2.2)), mood: 'normal', look: 0, lookY: .6 }, WORKER), t) + deskAt(330);
  w += person(hero(t, 900, { look: Math.sin(t * 1.3) * .9, lookY: -.2, mood: t > k0 + DUR.k * .6 ? 'happy' : 'normal', hands: [[-24, -48], [24, -48]] }), t) + deskAt(900);
  w += battery(900, 230, 1.4, 1, t);
  return { world: w, screen: pacer(t, k0 - .25, 'MONDAY', 9, 0, 18, 0, DUR.k + .2) };
}

// ---------- the rule ----------
function ruleRoom(t) {
  let w = bedroom3(t, { lamp: true });
  w += `<path d="M480,390 L1000,400" stroke="#fff" stroke-width="0"/>`;
  return w;
}
function sh_rule(t) {
  const l0 = at('l'), D = DUR.l;
  const happy = t > l0 + D * .82;
  const h = hero(t, 500, { look: .6, mood: happy ? 'happy' : 'normal', hands: happy ? [[-30, -96 + Math.sin(t * 14) * 3], [30, -96 + Math.cos(t * 14) * 3]] : [[-21, -40], [21, -40]] });
  const chips = checkChip(t, l0 + D * .2, 900, 190, 'NO SLEEP NEEDED', .85) + checkChip(t, l0 + D * .5, 900, 270, 'NOT SICK', .85) + checkChip(t, l0 + D * .63, 900, 350, 'NOT FALLING APART', .85);
  return { world: ruleRoom(t) + person(h, t) + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b2a" opacity=".2"/>`, screen: chips };
}

// ---------- everyone else still sleeps (building cut-away) ----------
const OFF_ORDER = [5, 0, 10, 15, 3, 12, 7, 1, 14, 4, 11, 8, 2, 13, 6];   // room index order the lights go out
const offAtM = i => at('m') + DUR.m * .25 + OFF_ORDER.indexOf(i) * .19;
const offAtO = i => at('o') + .1 + OFF_ORDER.indexOf(i) * .1;
function sh_build(t) { return { world: building(t, { offAt: offAtM }) }; }
const [MRX, MRY] = MY_ROOM_C();

// ---------- banked hours appear ----------
function sh_bankIn(t) {
  const n0 = at('n'), k = ioc(seg(t, n0 + DUR.n * .72, n0 + DUR.n + .3));
  return { world: building(t, { offAt: () => -1 }), screen: `<rect width="${W}" height="${H}" fill="#0b0d2a" opacity="${.45 * (1 - k)}"/>` + bankCorner(t, { k }) };
}
function sh_monNight(t) { return { world: building(t, { offAt: i => offAtO(i) }), screen: pacer(t, at('o') - .15, 'MONDAY', 23, 0, 7, 0, DUR.o + .5) + bankCorner(t) }; }
// a turnover: 7:00 AM is shown as 7:00 even though h1 < h0 (pacer lerps minutes) -> use 23:00 -> 31:00
function sh_monNight2(t) { return { world: building(t, { offAt: i => offAtO(i) }), screen: pacer(t, at('o') - .15, 'MONDAY', 23, 0, 31, 0, DUR.o + .5) + bankCorner(t) }; }

// ---------- 8 h x 3 = one extra day ----------
function sh_days(t) {
  const p0 = at('p'), D = DUR.p;
  let s = `<rect width="${W}" height="${H}" fill="#1b1a3a"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${rnd(i) * 1280}" cy="${rnd(i + 5) * 720}" r="${1 + rnd(i + 9) * 2}" fill="#fff" opacity="${.3 + .3 * Math.sin(t * 2 + i)}"/>`;
  const days = ['MON', 'TUE', 'WED'], BW = 600, x0 = 300;
  const join = ioc(seg(t, p0 + D * .45, p0 + D * .8));
  days.forEach((d, i) => {
    const y = 170 + i * 110, k = pop(t, p0 - .1 + i * .18, .35);
    s += `<g transform="translate(0,${y}) scale(1,${k})" style="transform-origin:0 0">${label(x0 - 20, 14, d, 28, 700, '#fff', 'end')}<rect x="${x0}" y="-22" width="${BW}" height="44" rx="12" fill="#3a3a6a"/><rect x="${x0}" y="-22" width="${BW * 16 / 24}" height="44" rx="12" fill="#5b7fd6"/>${label(x0 + BW * 8 / 24, 9, 'AWAKE', 18, 700, '#fff')}</g>`;
    // the night chunk (orange) slides out of each bar into one bar below
    const cx = lerp(x0 + BW * 16 / 24, x0 + i * BW / 3, join), cy = lerp(y - 22, 520 - 22, join);
    s += `<rect x="${cx}" y="${cy}" width="${BW / 3}" height="44" rx="12" fill="#ff7a3d" opacity="${k}"/>` + (join < .2 ? label(cx + BW / 6, cy + 31, '+8 h', 20, 700, '#fff').replace('<text', `<text opacity="${k}"`) : '');
  });
  const fin = pop(t, p0 + D * .8, .4);
  s += `<g transform="translate(${x0 + BW / 2},${520}) scale(${fin})">${label(0, 9, '+ 1 WHOLE DAY', 30, 700, '#fff')}</g>`;
  s += `<rect x="${x0 - 6}" y="${492}" width="${BW + 12}" height="56" rx="16" fill="none" stroke="#ffd23f" stroke-width="5" stroke-dasharray="14 10" opacity="${join}"/>`;
  return { world: '', screen: s + bankCorner(t), noGrade: true };
}

// ---------- three flash-forwards ----------
function sh_fwdTue(t) {      // whole apartment glowing at night, every line ticked
  let w = livingRoom(t, true) + `<rect x="-400" y="-300" width="2100" height="1300" fill="#ffe7a8" opacity="${.18 + .06 * Math.sin(t * 5)}"/>`;
  const q0 = at('q');
  w += person(hero(t, 760, { mood: 'happy', look: -.6, hands: [[-28, -98 + Math.sin(t * 12) * 4], [28, -98 + Math.cos(t * 12) * 4]] }), t);
  const list = ['EMAILS', 'LAUNDRY', 'BOOKSHELF', 'GUITAR', 'BOOKS', 'DINNERS'];
  let c = `<g transform="translate(330,330) rotate(-3)" filter="url(#ds)"><rect x="-150" y="-200" width="300" height="400" rx="14" fill="#fff8e6"/>${label(0, -158, 'TO DO', 30, 700, '#1b1a2a')}`;
  list.forEach((l, i) => { const y = -110 + i * 52, on = t > q0 + i * .22; c += label(-80, y + 10, l, 24, 700, '#1b1a2a', 'start') + `<rect x="-124" y="${y - 14}" width="30" height="30" rx="6" fill="none" stroke="#1b1a2a" stroke-width="3"/>` + (on ? `<path transform="translate(-109,${y + 1}) scale(${pop(t, q0 + i * .22, .25)})" d="M-12,0 l8,9 l16,-20" stroke="#2ecc71" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''); });
  return { world: w + c + '</g>', screen: flashFrame(t, q0 - .2, 'TUESDAY') };
}
function sh_fwdThu(t) {      // a long column of messages, each one only "Delivered"
  const r0 = at('r');
  let inner = `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#f2f0f7"/><clipPath id="thuClip"><rect x="-118" y="-194" width="236" height="440" rx="10"/></clipPath><g clip-path="url(#thuClip)">`;
  const scroll = (t - r0) * 70;
  for (let i = 0; i < 12; i++) { const y = 200 - i * 74 + scroll, w = 120 + rnd(i + 2) * 70; if (y < -250 || y > 260) continue; inner += `<rect x="${100 - w}" y="${y - 40}" width="${w}" height="40" rx="18" fill="#4a90e2"/>` + `<rect x="${110 - w}" y="${y - 28}" width="${w * .6}" height="7" rx="3" fill="#fff" opacity=".8"/><rect x="${110 - w}" y="${y - 16}" width="${w * .4}" height="7" rx="3" fill="#fff" opacity=".8"/>` + label(100, y + 12, 'Delivered', 13, 600, '#8a86a0', 'end'); }
  inner += `</g><rect x="-118" y="-246" width="236" height="52" fill="#fff"/>` + label(0, -212, 'Group chat', 18, 700, '#1b1a2a');
  const w = nightSky(t) + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0b0d2a" opacity=".4"/>`;
  return { world: w, screen: phone(640, 365 + Math.sin(t * 1.4) * 8, .84, inner, { bg: '#f2f0f7', rot: Math.sin(t) * 3 }) + flashFrame(t, r0 - .2, 'THURSDAY', '#9fd3ff') };
}
function sh_fwdSat(t) {      // you lying down, eyes closing; a dream that isn't yours lights up above; a huge shadow swims through it
  const s0 = at('s'), lid = seg(t, s0 + DUR.s * .3, s0 + DUR.s * .9);
  let w = bedroom3(t, { lamp: false }) + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b2a" opacity=".45"/>`;
  w += person(hero(t, LIE.x, { y: LIE.y, rot: -90, lid, look: 0, lookY: -.6 }), t) + blanket(LIE.x - 230, LIE.x + 180, LIE.y - 26, t);
  const a = seg(t, s0 + DUR.s * .45, s0 + DUR.s * .8);
  if (a > 0) { const bx = 600, by = 200, r = 120;
    w += `<g opacity="${a}"><circle cx="${bx}" cy="${by}" r="${r * 1.6}" fill="url(#dglow)"/><circle cx="${bx}" cy="${by}" r="${r}" fill="#8fc7ff"/><clipPath id="sdr"><circle cx="${bx}" cy="${by}" r="${r}"/></clipPath><g clip-path="url(#sdr)">${whaleBus(bx + 160 - (t - s0) * 110, by + 10, .55, t, { sil: true })}</g><circle cx="${bx}" cy="${by}" r="${r}" fill="none" stroke="#fff6d8" stroke-width="6"/>`;
    w += `<circle cx="${lerp(HEAD_L[0], bx, .35)}" cy="${lerp(HEAD_L[1] - 40, by + r, .35)}" r="10" fill="#fff3c4"/><circle cx="${lerp(HEAD_L[0], bx, .65)}" cy="${lerp(HEAD_L[1] - 40, by + r, .65)}" r="15" fill="#fff3c4"/></g>`; }
  return { world: w, screen: flashFrame(t, s0 - .2, 'SATURDAY NIGHT', '#ffb3c7') };
}
function sh_black(t) {       // ...and wake up somewhere that isn't yours: darkness, the shadow and its bell drifting past
  const t0 = at('t');
  let w = `<rect x="-600" y="-400" width="2500" height="1600" fill="#07061a"/>`;
  w += whaleBus(1100 - (t - t0) * 330, 330 + Math.sin(t * 2) * 14, 1.15, t, { sil: true, a: .75 });
  for (let i = 0; i < 30; i++) { const x = (rnd(i) * 1500 - (t - t0) * (60 + rnd(i + 4) * 120)) % 1500; w += `<circle cx="${(x + 1500) % 1500 - 100}" cy="${rnd(i + 8) * 720}" r="${1.5 + rnd(i + 2) * 2.5}" fill="#fff6d8" opacity="${.3 + .5 * Math.abs(Math.sin(t * 3 + i))}"/>`; }
  return { world: w, noGrade: true };
}

// ---------- timeline ----------
MUS('soft', 'track:brittle_rille');
S(sh_city, { cam: [C(1.0, 640, 360), C(1.1, 660, 340)] }); X('chime', 1.2, { gain: .35 }); Wt(.6); L('a', .1);
TL.shots.push({ a: at('a') + DUR.a * .55, f: sh_cityMid, cam: [C(1.9, 560, 300), C(2.1, 600, 290)] });
S(sh_dog, { cam: [C(7.5, DOGX, DOGY), C(8.3, DOGX, DOGY)] }); L('b', .25);
TL.shots.push({ a: at('b') + DUR.b * .32, f: sh_stars, cam: [C(7.5, STARX, STARY), C(8.2, STARX, STARY)] });
TL.shots.push({ a: at('b') + DUR.b * .52, f: sh_whale, cam: [C(1.35, 900, 300), C(1.5, 820, 290)] });
X('ding', DUR.b * .75 - (TL.cur - at('b')), { gain: .25 }); X('ding', DUR.b * .9 - (TL.cur - at('b')), { gain: .2 });
S(sh_pan, { cam: [C(2.2, 330, 330), C(2.4, MYX - 40, MYY - 20)] }); L('c', .3);
S(sh_mine, { cam: [C(3.4, MYX, MYY - 20), C(3.9, MYX, MYY - 25)] }); L('d', .3);
TL.shots.push({ a: at('d') + DUR.d * .38, f: sh_youRoof, cam: [C(2.0, ROOFX + 120, 360), C(2.25, ROOFX + 110, 350)] });
M('rw'); S(sh_rewind, { cam: [C(2.25, ROOFX + 110, 350), C(2.25, ROOFX + 110, 350)] }); X('whoosh', 0, { gain: .7 }); X('whoosh', .45, { gain: .5 }); Wt(.95);
MUS('soft', 'track:brittle_rille');
S(sh_bed, { cam: [C(1.25, 640, 400), C(1.45, 620, 410)] }); Wt(.25); X('lightswitch', DUR.e * .5); L('e', .2);
S(sh_eyes, { cam: [C(2.2, 640, 470), C(2.5, 640, 465)] }); X('pop', 0, { gain: .5 }); L('f', .35);
S(sh_milk, { cam: [C(1.6, 640, 380), C(1.8, 620, 370)] }); L('g', .3);
TL.shots.push({ a: at('g') + DUR.g * .2, f: sh_pod, cam: [C(1.6, 640, 380), C(1.7, 640, 375)] });
TL.shots.push({ a: at('g') + DUR.g * .6, f: sh_pod2, cam: [C(1.7, 640, 380), C(1.8, 640, 375)] });
TL.shots.push({ a: at('g') + DUR.g * .87, f: sh_dont, cam: [C(2.5, 600, 300), C(2.75, 600, 295)] });
MUS('groove', 'track:brittle_rille');
S(sh_alarm, { cam: [C(1.3, 620, 400), C(1.45, 620, 390)] }); X('alarm', 0, { gain: .8 }); L('h', .3);
S(sh_mirror, { cam: [CF(685, 1.2, 330), CF(685, 1.32, 330)] }); L('i', .8);
TL.shots.push({ a: at('i') + DUR.i * .45, f: sh_mirror, cam: [CF(685, 1.9, 300), CF(685, 2.05, 300)] });   // both faces whole, upper-middle, clear of subtitles
S(sh_weird, { cam: [CF(685, 1.5, 320), CF(685, 1.6, 320)] }); L('j', .35);
MUS('groove', 'track:brittle_rille');
S(sh_work, { cam: [C(1.15, 640, 360), C(1.3, 700, 350)] }); X('whoosh', .1, { gain: .4 }); L('k', .3);
TL.shots.push({ a: at('k') + DUR.k * .5, f: sh_work, cam: [C(1.75, 880, 330), C(1.9, 890, 320)] });
MUS('soft', 'track:brittle_rille');
S(sh_rule, { cam: [C(1.25, 680, 380), C(1.35, 690, 370)] }); L('l', .35);
TL.shots.push({ a: at('l') + DUR.l * .45, f: sh_rule, cam: [C(1.6, 720, 340), C(1.75, 740, 330)] });
S(sh_build, { cam: [C(1.0, 640, 360), C(1.12, 640, 350)] }); L('m', .25);
TL.shots.push({ a: at('m') + DUR.m * .55, f: sh_build, cam: [C(1.6, 560, 300), C(1.75, MRX - 60, MRY)] });
for (let i = 0; i < 15; i++) X('lightswitch', DUR.m * .25 + OFF_ORDER.indexOf(i) * .19 - (TL.cur - at('m')), { gain: .18 });
S(sh_bankIn, { cam: [C(1.9, MRX - 90, MRY + 30), C(2.6, MRX + 30, MRY - 10)] }); X('ding', .3, { gain: .5 }); L('n', .3);
S(sh_monNight2, { cam: [C(1.05, 640, 360), C(1.15, 640, 360)] }); L('o', .3);
S(sh_days, {}); X('cardpop', 0, { gain: .5 }); L('p', .45);
MUS('break', 'track:brittle_rille');
S(sh_fwdTue, { cam: [C(1.2, 600, 360), C(1.35, 600, 350)] }); X('whoosh', 0, { gain: .5 }); L('q', .25);
S(sh_fwdThu, {}); X('whoosh', 0, { gain: .5 }); L('r', .25);
S(sh_fwdSat, { cam: [C(1.25, 640, 330), C(1.45, 620, 300)] }); X('whoosh', 0, { gain: .5 }); L('s', .45);
S(sh_black, { noPush: true }); X('ding', .4, { gain: .3 }); X('ding', 1.0, { gain: .22 }); L('t', .5);
MUS('stop', 'track:brittle_rille');
BANK = [[at('n') + .2, 0], [at('n') + DUR.n * .7, 8], [at('o') + .1, 8], [at('o') + DUR.o + .2, 16]];
CH.fadeIn = .4; CH.fadeOut = .5;
END(.2);
