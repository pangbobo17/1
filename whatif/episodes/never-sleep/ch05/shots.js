// EP3 ch05 — FRIDAY: everyone's dreams, you have none; sheep fall asleep, you can't; the rooftop and the city's dreams
// RULE: anything that spans several shots is timed off a line (t - at(key)), never the shot-local `lt`.
CH.drift = 12;
// ---------- café ----------
const cafeTable = `<ellipse cx="640" cy="505" rx="330" ry="34" fill="#c48a5c"/><rect x="310" y="505" width="660" height="95" fill="#a8714d"/><rect x="310" y="505" width="660" height="14" fill="#8f5f3f"/>`;
const CUP = `<g transform="scale(1.25)"><path d="M-7,-10 L7,-10 L5,4 L-5,4Z" fill="#fff"/><path d="M7,-7 q5,0 5,4 q0,4 -5,4" stroke="#fff" stroke-width="2" fill="none"/></g>`;
function cafeScene(t, o = {}) {
  let w = cafe(t) + `<rect x="-400" y="-300" width="2100" height="900" fill="#ffd89a" opacity=".12"/>`;
  w += `<rect x="40" y="110" width="300" height="300" fill="#bfe3f0"/><rect x="40" y="110" width="300" height="300" fill="none" stroke="#c49a6c" stroke-width="14"/><circle cx="260" cy="190" r="34" fill="#fff3a8"/>`;
  const mt = o.mayaTurn || 0;
  w += person(Object.assign({ x: 430, y: 540, h: 268, look: lerp(.6, 1, mt), lid: .55, talk: talking('friend', t), hands: [[-4, -52], [4, -52]], hold: CUP }, FRIEND), t);
  w += person(Object.assign({ x: 850, y: 540, h: 272, look: -.6, lid: .6, talk: talking('kyle', t), hold: CUP, hands: [[-19, -35], [10, -50]] }, KYLE), t);
  w += person(hero(t, 640, Object.assign({ y: 540, look: o.look != null ? o.look : -.4, mood: 'happy', hold: o.oj ? `<g transform="scale(1.3)"><path d="M-6,-12 L6,-12 L5,6 L-5,6Z" fill="#ffb347"/><rect x="-6" y="-12" width="12" height="3" fill="#fff" opacity=".6"/></g>` : CUP, hands: [[-19, -35], [12, -54]] }, o.hero || {})), t);
  w += cafeTable;
  return w;
}
function sh_cafe(t) {
  const a0 = at('a'), oj = t > atw('a', 'You look');
  let w = cafeScene(t, { oj, hero: oj ? { look: 0, hands: [[-30, -96], [16, -62]] } : {} });
  if (oj) { for (let i = 0; i < 12; i++) { const ang = i / 12 * Math.PI * 2 + t * .5; w += `<path d="M640,350 L${640 + Math.cos(ang) * 500},${350 + Math.sin(ang) * 500} L${640 + Math.cos(ang + .12) * 500},${350 + Math.sin(ang + .12) * 500}Z" fill="#ffe27a" opacity=".16"/>`; }
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + t * 2; w += `<path transform="translate(${640 + Math.cos(a) * 140},${330 + Math.sin(a) * 120}) scale(${.8 + .3 * Math.sin(t * 5 + i)})" d="M0,-9 Q1.5,-1.5 9,0 Q1.5,1.5 0,9 Q-1.5,1.5 -9,0 Q-1.5,-1.5 0,-9Z" fill="#fff6a8"/>`; } }
  return { world: w, screen: pacer(t, a0 - .2, 'FRIDAY', 8, 15, 8, 16, 3.0) };
}
function sh_cup(t) { return { world: cafeScene(t) }; }
function dreamCloud(t, t0, t1, x, y, w, h, inner, tail) { return thought(t, t0, t1, x, y, w, h, inner, { tailTo: tail }); }
function sh_mayaDream(t) {
  const c0 = at('c'), inner = `<g transform="scale(1)"><rect x="-180" y="-90" width="360" height="180" rx="80" fill="#8fd6ff"/>${[0, 1, 2].map(i => `<ellipse cx="${-120 + i * 110 - ((t * 20) % 110)}" cy="${40 + i * 10}" rx="50" ry="12" fill="#fff"/>`).join('')}${whaleBus(40 - ((t - c0) * 30) % 160, -10 + Math.sin(t * 2) * 6, .42, t, {})}</g>`;
  return { world: cafeScene(t) + say(t, 'c', 470, 230, { tail: 'left' }) + dreamCloud(t, at('d') - .1, at('d') + DUR.d + .1, 560, 130, 420, 210, inner, [-150, 150]) };
}
function sh_kyleDream(t) {
  const inner = `<rect x="-170" y="-80" width="340" height="160" rx="70" fill="#f4e3c3"/><rect x="-120" y="-70" width="240" height="70" fill="#2f5d50"/>${label(0, -26, 'TEST', 30, 700, '#fff')}<rect x="-40" y="10" width="110" height="12" fill="#a0703f"/>${person(Object.assign({}, KYLE, { x: 0, y: 70, h: 110, mood: 'shock', look: Math.sin(t * 4), shoe: INK }), t)}<g transform="translate(-110,60)">${tag('NO SHOES', 0, 0, '#ff7fb0', 14)}</g>`;
  return { world: cafeScene(t) + dreamCloud(t, at('e') + .2, at('e') + DUR.e + .1, 700, 130, 380, 200, inner, [120, 150]) };
}
function sh_elevator(t) {
  let w = elevatorBG(t) + char('boss', t, 820, 69, { look: -1, lid: .2, mood: t > at('g') ? 'happy' : 'normal' }) + person(hero(t, 520, { look: 1, mood: 'normal' }), t);
  const inner = `<rect x="-120" y="-70" width="240" height="140" rx="60" fill="#c9f2c7"/>` + `<g transform="translate(0,10) scale(1.6)">${DREAM.dog[1](t, 40).replace(/<rect[^>]*fill="#f6d79b"\/>|<rect[^>]*fill="#3fa7e0"\/>|<circle[^>]*fill="#fff3a8"\/>/g, '')}</g>`;
  w += dreamCloud(t, at('f') + DUR.f * .55, at('g') + DUR.g + .2, 880, 150, 300, 170, inner, [-40, 120]);
  w += say(t, 'g', 700, 300, { tail: 'right' });
  return { world: w };
}
function sh_turn(t) { return { world: cafeScene(t, { mayaTurn: 1, look: -.6 }) + say(t, 'i', 470, 230, { tail: 'left' }) }; }
function sh_stop(t) {
  const j0 = at('j'), stop = t > atw('j', 'Then you stop');
  let w = cafeScene(t, { mayaTurn: 1, look: -.4, hero: { mood: stop ? 'worried' : 'normal', hands: stop ? [[-19, -35], [12, -54]] : [[-19, -35], [30, -80]] } });
  if (stop) w += `<g transform="translate(700,170)" opacity="${seg(t, atw('j', 'Then you stop'), atw('j', 'Then you stop') + .4)}"><circle r="60" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="10 8" transform="rotate(${t * 20})"/>${label(0, 14, '?', 44, 700, '#fff')}</g>`;
  return { world: w };
}
// remembering: nights back to last Saturday, every one empty
function sh_remember(t) {
  const k0 = at('k'), nights = ['THU', 'WED', 'TUE', 'MON', 'SUN', 'SAT'];
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#1b1a3a"/>`;
  s += `<rect x="-400" y="-300" width="2100" height="1300" fill="#34377a"/>`; for (let i = 0; i < 30; i++) { const bw = 60 + rnd(i + 20) * 80, bh = 80 + rnd(i + 21) * 160, bx = -400 + i * 75; s += `<rect x="${bx}" y="${720 - bh}" width="${bw}" height="${bh}" fill="#15142e"/>`; for (let j = 0; j < 3; j++) if (rnd(i * 3 + j) > .5) s += `<rect x="${bx + 10 + j * 18}" y="${730 - bh + 20}" width="10" height="14" fill="#ffd98a"/>`; }
  for (let i = 0; i < 40; i++) s += `<circle cx="${rnd(i) * 1280}" cy="${rnd(i + 4) * 720}" r="${1 + rnd(i + 8) * 2}" fill="#fff" opacity="${.3 + .3 * Math.sin(t * 2 + i)}"/>`;
  nights.forEach((n, i) => { const x = 1100 - i * 180, k = pop(t, k0 + .4 + i * .55, .3), last = i === 5;
    s += `<g transform="translate(${x},330) scale(${k})">${last ? dreamBubble(0, 0, 62, 'kite', t, 1) : `<circle r="62" fill="none" stroke="#9b95b3" stroke-width="5" stroke-dasharray="10 8" transform="rotate(${t * 15})"/>${label(0, 14, '?', 40, 700, '#9b95b3')}`}${label(0, 110, n, 26, 700, last ? '#ffd23f' : '#9b95b3')}</g>`; });
  s += `<g transform="translate(${lerp(1200, 160, seg(t, k0 + .3, k0 + DUR.k))},500)">${person(Object.assign({}, HERO, { x: 0, y: 100, h: 120, walk: t * 7, look: -1, mood: 'worried' }), t)}</g>`;
  return { world: s, noGrade: true };
}
// FACT 3 (v3): back at the café — Maya's and Kyle's dreams float over their heads, each with a little 2 h hourglass
const HOURGLASS = (s, col = '#ffd23f') => `<g transform="scale(${s})"><rect x="-14" y="-22" width="28" height="5" rx="2" fill="#8a5a3c"/><rect x="-14" y="17" width="28" height="5" rx="2" fill="#8a5a3c"/><path d="M-11,-17 L11,-17 L2,0 L11,17 L-11,17 L-2,0Z" fill="#e9f4ff" stroke="#8a5a3c" stroke-width="2"/><path d="M-6,-12 L6,-12 L1,-2 L-1,-2Z M-8,15 L8,15 L0,6Z" fill="${col}"/></g>`;
function sh_dreams2h(t) {
  const l0 = at('l');
  let w = cafeScene(t, { mayaTurn: 1, look: 0, hero: { mood: 'worried', lookY: -.4 } });
  [[430, 'whale', l0 + .1], [850, 'school', l0 + .4]].forEach(([x, kind, t0]) => { const k = pop(t, t0, .4); if (!k) return;
    w += dreamBubble(x, 150 + Math.sin(t * 1.5 + x) * 6, 62 * k, kind, t, 1) + `<g transform="translate(${x + 70},${200}) scale(${k})">${HOURGLASS(1.1)}${label(30, 8, '2 h', 22, 700, '#fff')}</g>`; });
  w += factTag(640, 70, t, l0 + .9, '2 hours', 'of dreams a night, mostly in REM', 'Sleep Foundation', '#4a90e2');
  return { world: w };
}
// ten hours gone: five empty bubbles over your head, 2 h each
function sh_tenHours(t) {
  const m0 = at('m'), gone = seg(t, atw('m', 'gone') - .2, atw('m', 'gone') + .8);
  let w = cafeScene(t, { mayaTurn: 1, look: 0, hero: { mood: 'worried', lookY: -.5 } });
  for (let i = 0; i < 5; i++) { const x = 480 + i * 80, y = 150 - Math.abs(i - 2) * -14 + Math.sin(t * 2 + i) * 5, k = pop(t, m0 + i * .18, .3);
    w += `<g transform="translate(${x},${y - gone * 40}) scale(${k})" opacity="${1 - gone * .7}"><circle r="34" fill="#fff" opacity=".15"/><circle r="34" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 6" transform="rotate(${t * 25 + i * 30})"/>${label(0, 8, '2 h', 18, 700, '#fff')}</g>`; }
  w += `<g transform="translate(640,${300}) scale(${pop(t, atw('m', 'ten hours'), .35)})">${tag('10 HOURS OF DREAMS', 0, 0, '#ff7fb0', 26)}</g>`;
  return { world: w };
}
function sh_tenHoursOld(t) {
  const m0 = at('m');
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#1b1a3a"/>`;
  for (let i = 0; i < 5; i++) { const x = 240 + i * 200, k = pop(t, m0 + i * .2, .3), gone = seg(t, atw('m', 'gone') - .2, atw('m', 'gone') + .6);
    s += `<g transform="translate(${x},${300 - gone * 60}) scale(${k})" opacity="${1 - gone * .8}">${dreamBubble(0, 0, 70, ['stars', 'fish', 'balloon', 'plane', 'flower'][i], t, 1)}${label(0, 112, '2 h', 30, 700, '#fff')}<path d="M-56,-56 L56,56 M56,-56 L-56,56" stroke="#ff3b5c" stroke-width="10" stroke-linecap="round" opacity="${gone > 0 ? 1 : 0}"/></g>`; }
  s += `<g transform="translate(640,560) scale(${pop(t, atw('m', 'ten hours'), .35)})">${tag('10 HOURS OF DREAMS', 0, 0, '#ff7fb0', 34)}</g>`;
  return { world: s, noGrade: true };
}
function sh_stoodUp(t) {   // the dreams waiting for you, drifting off one by one
  const n0 = at('n');
  let w = cafeScene(t, { mayaTurn: 1, look: 0, hero: { mood: 'worried', lookY: -.4 } });
  for (let i = 0; i < 5; i++) { const lt = seg(t, n0 + i * .3, n0 + i * .3 + 2.4); w += dreamBubble(560 + i * 50 + Math.sin(t + i) * 20, 220 - lt * 320, 30, ['stars', 'fish', 'balloon', 'plane', 'flower'][i], t, 1 - lt * .9); }
  return { world: w };
}
// ---------- Friday night: trying to sleep ----------
function bedNight(t, o = {}) {
  let w = bedroom3(t, { lamp: o.lamp != null ? o.lamp : true });
  const cl = o.curtains || 0;      // curtains closing over the window
  w += `<rect x="110" y="110" width="${150 * cl}" height="240" fill="#5c4d9a"/><rect x="${390 - 150 * cl}" y="110" width="${150 * cl}" height="240" fill="#5c4d9a"/>`;
  return w + dark(o.dark || 0);
}
function sh_want(t) {
  let w = bedNight(t) + person(hero(t, 760, { look: -1, lookY: .4, mood: 'worried' }), t);
  return { world: w, screen: pacer(t, at('o') - .2, 'FRIDAY', 23, 0, 23, 1, 2.6) };
}
function sh_trick(t) {
  const p0 = at('p'), off = atw('p', 'You turn') + .4, cur = seg(t, atw('p', 'You close'), atw('p', 'You close') + 1), lie = t > atw('p', 'You lie');
  let w = bedNight(t, { lamp: t < off, curtains: cur, dark: t > off ? .35 : 0 });
  if (lie) w += person(hero(t, 840, { y: 440, rot: -90, mood: 'normal', look: 0, lookY: -.6 }), t) + blanket(610, 1020, 414, t);
  if (t > off) { for (let b = 0; b < 2; b++) { const hx = ((t - off) * 700 + b * 950) % 1900 - 500; w += `<path d="M${hx},40 L${hx + 220},40 L${hx + 380},600 L${hx + 140},600Z" fill="#fff6c8" opacity=".5"/>`; } }
  else w += person(hero(t, 760, { look: -1, mood: 'normal', hands: t < off ? [[-19, -35], [-30, -70]] : DOWN }), t);
  return { world: w };
}
// sheep over the fence; the counter in the corner
let SHEEP_N = t => 0;
const SHEEP_STOP = () => atw('r', 'one of them');
function sheepField(t) {
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#1d2a5a"/>` + nightSky(t, { moonX: 1080, moonY: 120 }).replace(/<rect[^>]*url\(#nsky\)[^>]*\/>/, '');
  s += `<path d="M-400,520 Q300,470 900,520 T1800,510 L1800,1000 L-400,1000Z" fill="#2f6b4f"/><path d="M-400,560 Q400,530 1700,570 L1700,1000 L-400,1000Z" fill="#3a7d5c"/>`;
  return s;
}
function fence(x) { return `<rect x="${x - 90}" y="420" width="12" height="120" fill="#c49a6c"/><rect x="${x + 78}" y="420" width="12" height="120" fill="#c49a6c"/><rect x="${x - 100}" y="440" width="200" height="14" rx="5" fill="#d9b48a"/><rect x="${x - 100}" y="486" width="200" height="14" rx="5" fill="#d9b48a"/>`; }
function sheepJumps(t, rate, until) {
  let s = '';
  for (let i = 0; i < 4; i++) {
    let ph = (t * rate + i / 4) % 1; const phU = (until * rate + i / 4) % 1;
    if (t > until) {                         // the flow stops: the ones waiting freeze, the one on the fence becomes the first sleeper, the ones past it run off
      if (phU < .3) ph = phU; else if (phU < .7) continue; else if (ph < phU || t - until > (1 - phU) / rate) continue;
    }
    const x = lerp(250, 1030, ph), y = 520 - Math.sin(ph * Math.PI) * 170;
    s += sheep(x, y, 1.6, t, { jump: ph > .3 && ph < .7 }); }
  return s;
}
function pile(t) {      // sleeping sheep stacking on top of the fence
  const r0 = SHEEP_STOP(), n = Math.floor(clamp((t - r0) / .55, 0, 9));
  let s = '';
  for (let i = 0; i <= n; i++) { if (t < r0) break; const row = i < 3 ? 0 : i < 6 ? 1 : 2, col = i < 3 ? i : i < 6 ? i - 3 : i - 6, k = pop(t, r0 + i * .55, .3);
    s += `<g transform="translate(${640 - 80 + col * 80 + row * 26},${430 - row * 30}) scale(${k})">${sheep(0, 0, 1.1, t, { sleep: true })}</g>`;
    if (i === n) for (let z = 0; z < 2; z++) { const lt = (t * .7 + z * .5) % 1; s += label(660 + col * 80 + lt * 20, 380 - row * 30 - lt * 40, 'z', 18, 700, '#cfe4ff').replace('<text', `<text opacity="${1 - lt}"`); } }
  return s;
}
function sheepCounter(t) { const n = SHEEP_N(t); return `<g transform="translate(1110,${180})" filter="url(#ds)"><rect x="-120" y="-36" width="240" height="72" rx="36" fill="#1b1a2a" opacity=".9"/><g transform="translate(-78,6)">${sheep(0, 0, .8, t, {})}</g>${label(20, 14, String(n), 38, 700, '#fff')}</g>`; }
function sh_sheep(t) { return { world: sheepField(t) + fence(640) + sheepJumps(t, .9, SHEEP_STOP()) + pile(t), screen: sheepCounter(t) }; }
function sh_pile(t) { return { world: sheepField(t) + fence(640) + sheepJumps(t, .9, SHEEP_STOP()) + pile(t), screen: sheepCounter(t) }; }
function sh_wideAwake(t) {
  let w = `<rect x="-400" y="-300" width="2100" height="1300" fill="#6f7cc4"/>`;
  for (let i = 0; i < 9; i++) w += `<path d="M-400,${-200 + i * 120} Q640,${-160 + i * 120} 1700,${-200 + i * 120}" stroke="#7f8bd0" stroke-width="10" fill="none"/>`;
  w += `<ellipse cx="640" cy="380" rx="230" ry="120" fill="#f4f1ea"/><ellipse cx="640" cy="372" rx="200" ry="96" fill="#fff"/>`;
  w += person(hero(t, 640, { y: 700, mood: 'shock', look: Math.sin(t * 2.6), lookY: Math.cos(t * 1.9) * .5, hands: [[-19, -35], [19, -35]] }), t) + blanket(300, 980, 560, t);
  return { world: w + dark(.4) };
}
function sh_grey(t) {
  let w = bedNight(t, { lamp: false, curtains: 1, dark: .35 }) + person(hero(t, 840, { y: 440, rot: -90, mood: 'worried', look: 0, lookY: -.6 }), t) + blanket(610, 1020, 414, t);
  return { world: w, bankBig: 1 };
}
// ---------- the rooftop: the city's dreams ----------
skyline(0);
const pickWin = (kind, x0, x1) => SKY_WINS.find(w => w.dream && w.kind === kind && w.x > x0 && w.x < x1) || SKY_WINS.find(w => w.dream && w.x > x0 && w.x < x1);
const W_MAYA = pickWin('balloon', 380, 620), W_SCHOOL = pickWin('kite', 650, 800), W_DOG = pickWin('dog', 900, 1250) || pickWin('dog', 200, 1250), W_GRAN = pickWin('cake', 150, 380) || pickWin('flower', 150, 380);
const KINDS = { [W_MAYA.seed]: 'whale', [W_SCHOOL.seed]: 'school', [W_GRAN.seed]: 'grandma' };
const [MAYX, MAYY] = bubPos(W_MAYA), [SCHX, SCHY] = bubPos(W_SCHOOL), [DOGX, DOGY] = bubPos(W_DOG), [GRX, GRY] = bubPos(W_GRAN);
const MYX = MY_WIN.x + 13, MYY = MY_WIN.y + 17, ROOFX = 240;
const T_DREAMS = () => at('z') - .2;
function city(t, o = {}) {
  let w = nightSky(t) + skyline(t, { dreamAt: T_DREAMS(), dreamA: t < T_DREAMS() ? 0 : 1, kinds: KINDS }) + emptyDream(t, o.empty ? clamp(seg(t, at('af'), at('af') + .8)) : 0);
  if (o.feature) { const [fw, fx, fy, kind, sc] = o.feature; w += dreamBubble(fx, fy, bubR(fw) * (sc || 1.05), kind || fw.kind, t, 1, { tx: fw.x + 13, ty: fw.y }); }
  if (o.roof) w += roofFront(t) + person(hero(t, o.hx || ROOFX, Object.assign({ y: 600, look: 1, lookY: -.4 }, o.hero || {})), t);
  return w;
}
function sh_climb(t) { const w0 = at('w'); return { world: city(t, { roof: true, hx: lerp(-80, ROOFX, seg(t, w0, w0 + 1.4)), hero: { walk: t < w0 + 1.4 ? t * 7 : null, mood: 'worried' } }), screen: pacer(t, w0 - .2, 'FRIDAY', 27, 0, 27, 1, 2.6) }; }
function sh_cityWide(t) { return { world: city(t, { roof: true, hero: { mood: 'normal' } }) }; }
function sh_notice(t) { return { world: city(t, { roof: true, hero: { mood: 'shock', lookY: -.6 } }) }; }
function sh_lights(t) { return { world: city(t, { roof: true, hero: { mood: 'shock', lookY: -.6 } }) }; }
function sh_fWhale(t) { return { world: city(t, { feature: [W_MAYA, MAYX, MAYY, 'whale', 1.1] }) }; }
function sh_fSchool(t) { return { world: city(t, { feature: [W_SCHOOL, SCHX, SCHY, 'school', 1.1] }) }; }
function sh_fDog(t) { return { world: city(t, { feature: [W_DOG, DOGX, DOGY, 'dog', 1.1] }) }; }
function sh_fGran(t) { return { world: city(t, { feature: [W_GRAN, GRX, GRY, 'grandma', 1.1] }) }; }
function sh_lanterns(t) { return { world: city(t, { roof: true, hero: { mood: 'happy', lookY: -.5 } }) }; }
function sh_always(t) { return { world: city(t, { roof: true, hero: { mood: 'normal', look: .6, lookY: -.6 } }) }; }
function sh_maya(t) { return { world: city(t, { feature: [W_MAYA, MAYX, MAYY, 'whale', 1.25] }) + `<g transform="translate(${W_MAYA.x + 58},${W_MAYA.y + 20})">${tag('MAYA', 0, 0, '#ff7fb0', 12)}</g>` }; }
function sh_somewhere(t) { return { world: city(t, { roof: true, empty: false, hero: { mood: 'normal', look: .8, lookY: -.3 } }) }; }
function sh_mine(t) { return { world: city(t, { empty: true }) }; }
function sh_alone(t) { return { world: city(t, { roof: true, empty: true, hero: { mood: 'worried', look: .8, lookY: .5 } }) }; }

// ---------- timeline ----------
MUS('soft', 'track:dreamer');
S(sh_cafe, { cam: [C(1.05, 640, 360), C(1.15, 640, 350)] }); Wt(.3); L('a', .3);
TL.shots.push({ a: atw('a', 'You look') - .1, f: sh_cafe, cam: [C(1.9, 640, 320), C(2.1, 640, 310)] });
S(sh_cup, { cam: [C(2.0, 450, 330), C(2.2, 450, 320)] }); L('b', .2);
S(sh_mayaDream, { cam: [C(1.1, 560, 300), C(1.2, 560, 290)] }); L('c', .2); L('d', .3);
TL.shots.push({ a: at('d') + DUR.d * .45, f: sh_mayaDream, cam: [C(1.7, 560, 170), C(1.85, 520, 160)] });
S(sh_kyleDream, { cam: [C(1.15, 740, 300), C(1.3, 730, 290)] }); L('e', .3);
S(sh_elevator, { cam: [C(1.1, 700, 340), C(1.2, 720, 330)] }); L('f', .2); L('g', .3);
TL.shots.push({ a: at('g') - .1, f: sh_elevator, cam: [C(1.6, 840, 260), C(1.75, 840, 250)] });
S(sh_turn, { cam: [C(1.3, 540, 330), C(1.4, 540, 320)] }); L('h', .2); L('i', .3);
S(sh_stop, { cam: [C(2.0, 650, 320), C(2.2, 650, 310)] }); L('j', .4);
MUS('break', 'track:dreamer');
S(sh_remember, { cam: [C(1.35, 1050, 380), C(1.35, 260, 380)] }); L('k', .3);
S(sh_dreams2h, { cam: [C(1.05, 640, 300), C(1.15, 640, 280)] }); M('fact3'); L('l', .3);
S(sh_tenHours, { cam: [C(1.4, 640, 280), C(1.6, 640, 260)] }); L('m', .3);
S(sh_stoodUp, { cam: [C(1.4, 640, 300), C(1.6, 640, 260)] }); L('n', .5);
MUS('soft', 'track:dreamer');
S(sh_want, { cam: [C(1.3, 700, 400), C(1.45, 720, 390)] }); L('o', .3);
S(sh_trick, { cam: [C(1.1, 560, 380), C(1.25, 640, 370)] }); X('lightswitch', DUR.p * .2); X('scrape', DUR.p * .45, { gain: .3 }); L('p', .3);
TL.shots.push({ a: atw('p', 'You turn') + .4, f: sh_trick, cam: [C(1.3, 680, 380), C(1.9, 880, 340)] });
S(sh_sheep, { cam: [C(1.0, 640, 360), C(1.1, 640, 360)] }); L('q', .3);
for (let i = 0; i < 6; i++) X('boink', -DUR.q - .3 + .4 + i * .55, { gain: .12 });
S(sh_pile, { cam: [C(1.25, 500, 380), C(1.7, 760, 400)] }); L('r', .3);
S(sh_pile, { cam: [C(1.6, 680, 400), C(1.9, 660, 400)] }); L('s', .3);
S(sh_wideAwake, { cam: [C(2.2, 640, 470), C(2.5, 640, 465)] }); X('pop', 0, { gain: .4 }); L('t', .3);
S(sh_grey, { cam: [C(1.3, 700, 400), C(1.4, 720, 390)] }); L('u', .3); L('v', .4);
MUS('stop', 'track:dreamer'); MUS('soft', 'track:floating_cities');
S(sh_climb, { cam: [C(2.0, ROOFX + 100, 360), C(2.1, ROOFX + 110, 350)] }); L('w', .3);
S(sh_cityWide, { cam: [C(1.0, 640, 360), C(1.1, 660, 340)] }); L('x', .3);
S(sh_notice, { cam: [C(2.0, ROOFX + 120, 360), C(2.25, ROOFX + 110, 350)] }); L('y', .2);
S(sh_lights, { cam: [C(1.0, 640, 360), C(1.15, 640, 330)] }); L('z', .3);
S(sh_fWhale, { cam: [C(6.5, MAYX, MAYY), C(7.3, MAYX, MAYY)] }); L('aa', .3);
TL.shots.push({ a: atw('aa', 'A kid') - .1, f: sh_fSchool, cam: [C(6.5, SCHX, SCHY), C(7.3, SCHX, SCHY)] });
TL.shots.push({ a: atw('aa', 'A dog') - .1, f: sh_fDog, cam: [C(6.5, DOGX, DOGY), C(7.3, DOGX, DOGY)] });
TL.shots.push({ a: atw('aa', "Somebody's") - .1, f: sh_fGran, cam: [C(6.5, GRX, GRY), C(7.3, GRX, GRY)] });
MUS('groove', 'track:floating_cities');
S(sh_lanterns, { cam: [C(1.0, 640, 340), C(1.12, 620, 320)] }); L('ab', .3);
S(sh_always, { cam: [C(2.0, ROOFX + 130, 340), C(2.3, ROOFX + 120, 330)] }); L('ac', .3);
S(sh_cityWide, { cam: [C(1.4, 300, 330), C(1.9, MAYX, MAYY + 40)] }); L('ad', .3);
TL.shots.push({ a: atw('ad', 'Above it') - .1, f: sh_maya, cam: [C(4.5, MAYX, MAYY + 10), C(5.5, MAYX, MAYY)] });
MUS('soft', 'track:floating_cities');
S(sh_somewhere, { cam: [C(1.0, 640, 340), C(1.06, 640, 340)] }); L('ae', .3);
S(sh_mine, { cam: [C(2.2, 400, 330), C(3.0, MYX, MYY - 20)] }); L('af', .2);
S(sh_mine, { cam: [C(3.6, MYX, MYY - 20), C(4.1, MYX, MYY - 25)] }); L('ag', .3);
S(sh_alone, { cam: [C(2.0, ROOFX + 120, 360), C(2.2, ROOFX + 110, 350)] }); X('coin', .1, { gain: .3 }); L('ah', .3);
S(sh_alone, { cam: [C(1.6, ROOFX + 200, 360), C(1.0, 640, 360)] }); L('ai', .9);
MUS('stop', 'track:floating_cities');
CH.fadeIn = .3; CH.fadeOut = .25;
END(.2);

// ---------- data that needs line times ----------
SHEEP_N = t => { const q0 = at('q'); if (t < q0) return 0; if (t < atw('q', 'Then another')) return 1; if (t < atw('q', 'Fifty')) return 2; if (t < atw('q', 'Two hundred')) return Math.round(lerp(2, 50, seg(t, atw('q', 'Then another') + .4, atw('q', 'Fifty')))); if (t < at('r')) return Math.round(lerp(50, 200, seg(t, atw('q', 'Fifty'), atw('q', 'Two hundred') + .3))); return Math.min(300 + Math.floor((t - SHEEP_STOP()) / .55) * (t > SHEEP_STOP() ? 1 : 0), Math.round(lerp(200, 300, seg(t, at('r'), SHEEP_STOP())))); };
BANK = [[0, 40], [at('p'), 40], [atw('u', 'Forty-one'), 41], [atw('u', 'Forty-two'), 42], [at('w'), 42], [at('ah') + .1, 44]];
BANK_GREY = t => seg(t, at('u'), at('u') + 1.6);
const F3A = at('l') - .1, F3B = at('m');
CH.overlay = t => {
  let s = '';
  const sh = TL.shots.find(x => t >= x.a && t < x.b) || {};
  if (![sh_remember, sh_dreams2h, sh_tenHours, sh_sheep, sh_pile, sh_fWhale, sh_fSchool, sh_fDog, sh_fGran].includes(sh.f)) { const big = sh.f === sh_grey ? 1 - ioc(seg(t, at('v') + DUR.v * .3, at('v') + DUR.v + .3)) : 0; s += bankCorner(t, { k: 1 - big, bx: 420, by: 220 }); }
  return s;
};
