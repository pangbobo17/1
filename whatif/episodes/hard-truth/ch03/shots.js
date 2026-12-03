// ch03 — The price of honesty (storyboard 2.1–2.12). Counter holds at 4'9" (no events).
const c03_H = 57 * PX_PER_IN;
const c03_meatloaf = `<ellipse cx="735" cy="478" rx="58" ry="12" fill="#fff"/><path d="M700,476 Q698,446 712,442 L758,442 Q772,446 770,476Z" fill="#8a4a2a"/><path d="M704,452 Q735,440 766,452" stroke="#d2452f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M716,438 q4,-10 0,-18 M736,436 q4,-10 0,-18" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`;
function c03_kitchenSet(t) { return kitchen(t); }
function c03_table() { return `<rect x="610" y="480" width="250" height="16" rx="6" fill="#f08a5d"/><rect x="630" y="496" width="10" height="104" fill="#c96b42"/><rect x="830" y="496" width="10" height="104" fill="#c96b42"/>` + c03_meatloaf; }
function c03_dinner(t, lt, o = {}) {
  const momHands = o.momHands;
  const h = hero(t, 920, Object.assign({ look: -1 }, o.hero || {}));
  let w = c03_kitchenSet(t) + char('mom', t, 520, 64, Object.assign({ look: 1, mood: o.momMood || 'happy', rot: o.momRot || 0 }, momHands ? { hands: momHands, hold: FORK } : {})) + person(h, t) + c03_table();
  return { world: w, hero: h };
}
function sh03_wide(t, lt) { const r = c03_dinner(t, lt, { momMood: 'happy' }); r.screen = pacer(t, 0, 'MONDAY', 18, 30, 18, 41, 3.0); return r; }
function sh03_ask(t, lt) { const r = c03_dinner(t, lt, { momMood: 'happy', momRot: Math.min(6, lt * 6) }); r.world += say(t, 'b', 600, 300); return r; }
function sh03_salty(t, lt) {
  const chew = Math.sin(lt * 14) > 0;
  const r = c03_dinner(t, lt, { hero: { mood: lt > .5 ? 'squint' : 'normal', dy: chew ? 0 : 2, sweat: true } });
  r.world += say(t, 'c', 1115, 330, { max: 16 }); return r;
}
function sh03_fork(t, lt) {
  const k = ioc(seg(t, at('d') + .2, atEnd('d') + .2));
  return c03_dinner(t, lt, { momMood: 'normal', momHands: [[-19, -36], [22, lerp(-74, -40, k)]] });
}
function c03_office(t, o = {}) {
  const h = hero(t, 780, Object.assign({ look: -1 }, o.hero || {}));
  let w = office(t) + char('boss', t, 380, 72, Object.assign({ look: 1, mood: 'normal', arms: talking('boss', t) ? 'point' : 'hips' }, o.boss || {})) + person(h, t) + officeFront(t);
  // shark video in a corner of the monitor
  const fx = 1000 + Math.sin(t * 2.2) * 18;
  w += `<rect x="985" y="392" width="90" height="56" rx="3" fill="#2b6fa8"/><path d="M985,430 q22,-6 45,0 t45,0 V448 H985Z" fill="#1f5a8c"/><path d="M${fx},428 l10,-20 l8,20Z" fill="#5d6b7a"/>`;
  return { world: w, hero: h };
}
function sh03_report(t) { const r = c03_office(t); r.world += say(t, 'e', 470, 255); return r; }
function sh03_shark(t) { const r = c03_office(t, { hero: { mood: 'normal' } }); r.world += say(t, 'f', 1010, 318, { max: 18 }); return r; }
function sh03_stare(t, lt) {
  const r = c03_office(t, { boss: { mood: 'shock', arms: 'down' } });
  r.world += label(380, 230, `${Math.min(9, Math.floor(lt / (DUR.g / 9)) + 1)}…`, 34, 700, '#ff3b5c');
  return r;
}
function c03_street(t, o = {}) {
  const h = hero(t, 800, Object.assign({ look: -1 }, o.hero || {}));
  const w = street(t) + char('friend', t, 520, 66, Object.assign({ look: 1, mood: 'normal', hands: [[-19, -36], [12, -96 + Math.sin(t * 6) * 2]] }, o.maya || {})) + person(h, t);
  return { world: w, hero: h };
}
function sh03_maya(t) { const r = c03_street(t); r.world += say(t, 'h', 560, 260, { max: 24 }); return r; }
function sh03_helmet(t) { const r = c03_street(t, { hero: { mood: 'squint', look: -1, lookY: -.6 }, maya: { mood: 'shock' } }); r.world += say(t, 'i', 1020, 330, { max: 16 }); return r; }
function c03_chat(t, lt) {
  const t0 = at('j') - .6, typing = t > t0 && t < t0 + 1.4;
  let s = label(0, -200, 'Maya', 24, 700) + label(0, -176, 'Seen 7:52 PM', 13, 500, '#8a8aa0') + `<path d="M-118,-160 H118" stroke="#eee" stroke-width="2"/>`;
  s += `<rect x="-100" y="-130" width="150" height="40" rx="18" fill="#e5e5ea"/>` + label(-86, -104, 'new haircut!!', 16, 500, '#1b1a2a', 'start');
  s += `<rect x="-100" y="-80" width="130" height="40" rx="18" fill="#e5e5ea"/>` + label(-86, -54, 'be honest :)', 16, 500, '#1b1a2a', 'start');
  if (typing) { s += `<rect x="-100" y="-30" width="74" height="40" rx="18" fill="#e5e5ea"/>`; for (let i = 0; i < 3; i++) s += `<circle cx="${-82 + i * 18}" cy="${-10 - Math.max(0, Math.sin(t * 10 - i)) * 5}" r="5" fill="#8a8aa0"/>`; }
  return s;
}
function sh03_phone(t, lt) {
  const w = bedroomNight(t);
  return { world: w, blur: true, screen: phone(640, 380 + Math.sin(lt * 1.5) * 6, 1.18 + lt * .02, c03_chat(t, lt), { rot: Math.sin(lt) * 1.5 }) };
}
function sh03_fact(t, lt, sh) {
  return { world: bedroomNight(t), blur: true, noBoink: true, screen: factBig(t, sh.a + .1, { big: '1 IN 4', lines: ['everyday lies told to', "protect others' feelings"], src: 'DePaulo et al., 1996', col: '#ff7fb0', bigCol: '#e0457b' }) };
}
function sh03_alone(t, lt) {
  const h = hero(t, 760, { arms: 'phone', mood: 'worried', look: -.4, lookY: .6 });
  return { world: bedroomNight(t) + person(h, t), hero: h };
}
// --- timeline ---
MUS('groove');
S(sh03_wide, { cam: [C(1.0, 700, 360), C(1.1, 720, 370)] }); Wt(.2); L('a', .3);
S(sh03_ask, { cam: [C(1.45, 700, 400), C(1.6, 680, 395)] }); L('b', .25);
S(sh03_salty, { cam: [C(1.75, 950, 410), C(1.95, 960, 405)] }); X('chewing', 0, { amp: .2 }); L('c', .45);
S(sh03_fork, { cam: [C(2.0, 560, 400), C(2.3, 565, 410)] }); MUS('break'); L('d', .1); X('clink', 0); Wt(.6);
S(sh03_report, { cam: [C(1.05, 620, 380), C(1.18, 600, 385)] }); MUS('groove'); L('e', .25);
S(sh03_shark, { cam: [C(1.7, 860, 390), C(1.9, 880, 385)] }); X('underwater', 0, { amp: .1 }); L('f', .4);
S(sh03_stare, { cam: [C(1.7, 470, 360), C(3.0, 395, 325)] }); MUS('break'); X('clockticks', 0, { n: 6 }); L('g', .9);
S(sh03_maya, { cam: [C(1.25, 660, 400), C(1.4, 640, 395)] }); MUS('groove'); L('h', .25);
S(sh03_helmet, { cam: [C(1.8, 820, 400), C(2.05, 830, 400)] }); L('i', .5);
S(sh03_phone, { drift: 4 }); X('blips', 0, { n: 3, amp: .15 }); Wt(.6); L('j', .9);
S(sh03_fact, {}); X('cardpop', .1); Wt(.4); L('k', .8);
S(sh03_alone, { cam: [C(1.0, 700, 360), C(1.35, 740, 410)] }); MUS('soft'); L('l', 1.0);
END(.3);
