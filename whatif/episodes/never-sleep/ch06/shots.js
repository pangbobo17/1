// EP3 ch06 — SATURDAY: giving the nights away; mornings touch; eyelids get heavy; Maya's dream
// RULE: anything that spans several shots is timed off a line (t - at(key)), never the shot-local `lt`.
CH.drift = 12;
// ---------- coming down ----------
function sh_stairs(t) {
  const a0 = at('a'), k = seg(t, a0, a0 + DUR.a + .5);
  let w = stairsBG(t) + dark(.45);
  const x = lerp(1100, 500, k), y = lerp(-60, 330, k) + 600 - 600;
  w += person(hero(t, x, { y: 900 - (x + 200) * .545, walk: t * 7, look: -1, mood: 'normal' }), t);
  return { world: w + motes(t, 30, 200, 0, 1000, 600), screen: pacer(t, a0 - .2, 'SATURDAY', 28, 0, 28, 1, 2.6) };
}
function sh_idea(t) {
  const b0 = at('b'), idea = t > atw('b', 'But maybe');
  let w = stairsBG(t) + dark(.4) + person(hero(t, 520, { y: 900 - 720 * .545, look: .3, lookY: -.3, mood: idea ? 'happy' : 'normal', hands: idea ? [[-19, -35], [26, -100]] : DOWN }), t);
  if (idea) { const k = pop(t, atw('b', 'But maybe'), .35); w += `<g transform="translate(600,250) scale(${k})" filter="url(#ds)"><circle r="40" fill="#ffd23f"/><circle r="70" fill="#ffd23f" opacity="${.2 + .1 * Math.sin(t * 8)}"/><rect x="-16" y="36" width="32" height="20" rx="4" fill="#9aa0ad"/>${[0, 1, 2, 3, 4].map(i => `<path transform="rotate(${-60 + i * 30})" d="M0,-56 v-20" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>`; }
  return { world: w + motes(t, 70, 250, 50, 800, 550) };
}
// ---------- the bike ----------
function lobby(t) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#cfc6b4"/><rect x="-400" y="430" width="2100" height="170" fill="#b8ad98"/>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) s += `<rect x="${700 + c * 70}" y="${180 + r * 62}" width="60" height="52" rx="4" fill="#d9b48a" stroke="#a0703f" stroke-width="3"/><circle cx="${750 + c * 70}" cy="${206 + r * 62}" r="4" fill="#6b4a36"/>`;
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#8f8574"/><rect x="60" y="80" width="200" height="16" rx="8" fill="#fff6c8"/><circle cx="160" cy="96" r="120" fill="#fff6c8" opacity=".2"/>`;
  return s;
}
function bike(x, t, o = {}) {
  const flat = o.flat || 0, wh = (cx) => `<g transform="translate(${cx},${555 + flat * 14}) scale(1,${1 - flat * .35})"><circle r="44" fill="none" stroke="#1b1a2a" stroke-width="${10 + flat * 4}"/>${[0, 1, 2, 3, 4, 5].map(i => `<path transform="rotate(${i * 30 + (o.ride ? t * 400 : 0)})" d="M0,-40 V40" stroke="#9aa0ad" stroke-width="2"/>`).join('')}<circle r="6" fill="#9aa0ad"/></g>`;
  return `<g transform="translate(${x},0)">${wh(-80)}${wh(80)}<path d="M-80,555 L-20,480 L50,480 L80,555 M-20,480 L-35,455 M50,480 L58,440 h-20" stroke="#ff4d6d" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/><rect x="-55" y="446" width="40" height="12" rx="6" fill="#1b1a2a"/><path d="M48,440 h30" stroke="#1b1a2a" stroke-width="7" stroke-linecap="round"/></g>`;
}
const PUMP = (x) => `<g transform="translate(${x},600)"><rect x="-8" y="-110" width="16" height="100" rx="5" fill="#4ecdc4"/><rect x="-30" y="-120" width="60" height="12" rx="6" fill="#2b2f45"/><rect x="-26" y="-10" width="52" height="10" rx="4" fill="#2b2f45"/></g>`;
function sh_bike(t) {
  const c0 = at('c'), fix = seg(t, atw('c', 'You fix'), atw('c', 'and you leave') - .1);
  let w = lobby(t) + bike(520, t, { flat: 1 - fix });
  if (fix <= 0) for (let i = 0; i < 3; i++) w += `<path d="M${390 + i * 40},${500 - i * 6} q20,-24 40,0" stroke="#e9e3d6" stroke-width="1.5" fill="none" opacity=".8"/>`;
  const pumping = fix > 0 && fix < 1, ph = Math.abs(Math.sin(t * 9));
  w += person(hero(t, 760, { look: -1, mood: fix >= 1 ? 'happy' : 'normal', dy: pumping ? ph * 24 : 0, hands: pumping ? [[-26, -40 + ph * 10], [-14, -40 + ph * 10]] : DOWN }), t);
  w += PUMP(fix >= 1 ? 660 : 712);
  if (fix <= 0) w += `<g transform="translate(440,420)">${tag('FLAT', 0, 0, '#ff7fb0', 16)}</g>`;
  return { world: w + dark(.25) };
}
// ---------- the letter ----------
function deskLamp(t) { return `<rect x="300" y="470" width="680" height="18" rx="6" fill="#a8714d"/><rect x="320" y="488" width="14" height="112" fill="#8a5a3c"/><rect x="946" y="488" width="14" height="112" fill="#8a5a3c"/><path d="M880,470 L860,360 L800,330" stroke="#2b2f45" stroke-width="7" fill="none"/><path d="M770,320 L830,300 L840,350Z" fill="#ffd23f"/><circle cx="790" cy="420" r="140" fill="url(#lamp)"/>`; }
function letterPaper(x, y, s, k, t) {
  let g = `<g transform="translate(${x},${y}) scale(${s}) rotate(-3)" filter="url(#ds)"><rect x="-90" y="-120" width="180" height="240" rx="6" fill="#fffdf4"/>` + label(-70, -88, 'Dear Mom,', 18, 600, '#3a3550', 'start');
  for (let i = 0; i < 9; i++) { const w = 130 + rnd(i) * 20, vis = clamp(k * 9 - i); if (vis > 0) g += `<path d="M-70,${-60 + i * 20} q${w * vis / 4},-6 ${w * vis / 2},0 t${w * vis / 2},0" stroke="#4a5a8a" stroke-width="2.2" fill="none"/>`; }
  return g + '</g>';
}
function sh_letter(t) {
  const d0 = at('d'), k = seg(t, d0, d0 + DUR.d);
  let w = livingRoom(t, true) + dark(.35) + deskLamp(t);
  w += person(hero(t, 560, { look: 1, lookY: .5, mood: 'normal', hands: [[-19, -35], [40 + Math.sin(t * 9) * 4, -46]], hold: `<rect x="-2" y="-12" width="4" height="14" rx="2" fill="#ff7a3d"/>` }), t);
  w += letterPaper(700, 440, .5, k, t);
  return { world: w };
}
function sh_notMsgs(t) {
  const n0 = atw('d', 'Not forty'), o0 = atw('d', 'One letter');
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#1b1a3a"/>`;
  for (let i = 0; i < 47; i++) { const x = 140 + (i % 8) * 120, y = 90 + Math.floor(i / 8) * 80, k = pop(t, n0 - .2 + i * .015, .2); s += `<g transform="translate(${x},${y}) scale(${k * .8})" opacity="${t > o0 ? .25 : 1}"><rect x="-50" y="-20" width="100" height="40" rx="18" fill="#4a90e2"/><rect x="-36" y="-5" width="60" height="8" rx="4" fill="#fff" opacity=".8"/></g>`; }
  const xk = seg(t, n0 + .6, n0 + 1.4); if (xk > 0) s += `<path d="M150,90 L1100,520" stroke="#ff3b5c" stroke-width="14" stroke-linecap="round" stroke-dasharray="1050" stroke-dashoffset="${1050 * (1 - clamp(xk * 2))}"/><path d="M1100,90 L150,520" stroke="#ff3b5c" stroke-width="14" stroke-linecap="round" stroke-dasharray="1050" stroke-dashoffset="${1050 * (1 - clamp(xk * 2 - 1))}"/>`;
  const k = pop(t, o0, .4);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + t * 1.2, r = 230 + Math.sin(t * 3 + i) * 20; if (k > .5) s += `<path transform="translate(${640 + Math.cos(a) * r},${330 + Math.sin(a) * r * .6}) scale(${.9 + .4 * Math.sin(t * 5 + i)})" d="M0,-12 Q2,-2 12,0 Q2,2 0,12 Q-2,2 -12,0 Q-2,-2 0,-12Z" fill="#fff6a8"/>`; }
  s += `<g transform="translate(640,${330 + Math.sin(t * 2.5) * 16}) scale(${k}) rotate(${Math.sin(t * 1.8) * 6})" filter="url(#ds)"><rect x="-160" y="-100" width="320" height="200" rx="10" fill="#fffdf4"/><path d="M-160,-100 L0,20 L160,-100" stroke="#e0d6c0" stroke-width="5" fill="none"/>${label(0, 70, 'MOM', 34, 700, '#3a3550')}<circle cx="0" cy="12" r="18" fill="#ff5a5a"/></g>`;
  return { world: s, noGrade: true };
}
// ---------- Maya's doorstep ----------
function doorstep(t, o = {}) {
  let s = hallway(t) + dark(o.dark != null ? o.dark : .45);
  s += `<rect x="740" y="590" width="220" height="24" rx="6" fill="#ff7fb0"/>` + label(850, 608, 'HELLO', 14, 700, '#fff');
  if (o.muffin) s += `<g transform="translate(850,560) scale(1.6)"><path d="M-22,0 L22,0 L16,30 L-16,30Z" fill="#c48f62"/><path d="M-26,2 Q-26,-26 0,-28 Q26,-26 26,2Z" fill="#8a5428"/><circle cx="-8" cy="-14" r="3" fill="#3b2a20"/><circle cx="8" cy="-8" r="3" fill="#3b2a20"/></g>` + [0, 1, 2].map(i => `<path d="M${838 + i * 12},${490 - ((t * 20 + i * 8) % 24)} q-6,-8 0,-16" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>`).join('');
  if (o.note) s += stickyFit(940, 480, ['TELL ME', 'ABOUT THE', 'WHALE.'], o.note, 6, noteW(['ABOUT THE'], 22), 22);
  return s;
}
function sh_door(t) {
  const e0 = at('e'), put = t > atw('e', 'a warm muffin');
  let w = doorstep(t, { muffin: put, note: pop(t, atw('e', 'sticky'), .3) * .8 });
  w += person(hero(t, 620, { look: 1, lookY: .4, mood: 'happy', hands: put ? DOWN : [[-19, -35], [30, -40]] }), t);
  return { world: w };
}
function sh_note(t) { return { world: doorstep(t, { muffin: true, note: 1, dark: .25 }) }; }
// ---------- two coffees for the clerk ----------
function sh_twoCoffees(t) {
  const f0 = at('f'), x = lerp(200, 760, seg(t, f0, f0 + DUR.f + .3));
  let w = nightCity(t, { lampX: 980, light: false });
  w += `<rect x="760" y="300" width="560" height="300" fill="#2b2f45"/><rect x="780" y="330" width="400" height="270" fill="#dfeee6" opacity=".9"/>` + neonSign(980, 262, 'OPEN 24H', t, '#ff4fa0');
  w += person(hero(t, x, { walk: t * 7, look: 1, mood: 'happy', hands: [[-14, -50], [14, -50]], hold: COFFEE, holdL: COFFEE }), t);
  return { world: w, screen: pacer(t, f0 - .2, 'SATURDAY', 29, 0, 29, 1, 2.6) };
}
function storeClock(t, a, b, k) { const m = Math.round(lerp(a, b, k)), hh = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0'); return `<g transform="translate(560,90)" filter="url(#ds)"><rect x="-70" y="-26" width="140" height="52" rx="10" fill="#1b1a2a"/>${label(0, 12, `${hh}:${mm}`, 30, 700, '#ff7a3d')}</g>`; }
function sh_company(t) {
  const g0 = at('g'), given = t > atw('g', 'You hand'), k = seg(t, atw('g', 'You just'), g0 + DUR.g + .3);
  let w = storeInside(t) + clerkFig(t, { lid: .35, look: -.6, hands: given ? [[-6, -52], [6, -52]] : [[-19, -40], [19, -40]], hold: given ? COFFEE : '' }) + storeCounter(t);
  w += person(hero(t, 790, { look: 1, mood: 'happy', hands: given ? [[-6, -52], [6, -52]] : [[-14, -50], [26, -62]], hold: COFFEE, holdL: given ? '' : '' }), t);
  if (t > atw('g', 'You just')) for (let i = 0; i < 4; i++) { const lt = (t * .3 + i * .25) % 1; w += `<path d="M${880 + i * 12},${330 - lt * 40} q-5,-8 0,-16" stroke="#fff" stroke-width="3" fill="none" opacity="${.6 * (1 - lt)}"/>`; }
  return { world: w + storeClock(t, 5 * 60, 6 * 60, k) };
}
function sh_coat(t) {
  const h0 = at('h'), k = seg(t, h0, h0 + DUR.h);
  let w = storeInside(t).replace(/<rect x="-400" y="600"/, '<rect x="-400" y="600"') + `<rect x="420" y="250" width="160" height="350" fill="#bfe3f0" opacity=".7"/><rect x="420" y="250" width="160" height="350" fill="none" stroke="#9aa0ad" stroke-width="8"/>`;
  w += person(Object.assign({ x: lerp(760, 540, k), y: 600, h: 280, walk: k < 1 ? t * 6 : null, look: k < 1 ? -1 : .9, lid: .2, mood: t > at('i') ? 'happy' : 'normal', talk: talking('clerk', t) }, STY.clerk, { shirt: '#8a5a3c', shirt2: '#6b4a36', collar: true }), t);
  w += person(hero(t, 880, { look: -1, mood: 'happy', hold: COFFEE }), t);
  w += say(t, 'i', 600, 230, { tail: 'left' });
  return { world: w + storeClock(t, 6 * 60, 6 * 60, 1) };
}
// ---------- morning ----------
function sh_bikeGone(t) {
  const j0 = at('j');
  let w = lobby(t) + PUMP(660) + `<ellipse cx="520" cy="602" rx="150" ry="10" fill="#7a7062" opacity=".5"/>` + sunRays(t);
  w += `<g transform="translate(330,300) scale(${pop(t, j0 + .3, .3)})">${tag('GONE!', 0, 0, '#2ecc71', 30)}</g>`;
  return { world: w, screen: pacer(t, j0 - .2, 'SATURDAY', 9, 30, 9, 31, 2.6) };
}
function park(t) {
  let s = street(t).replace(/<rect x="-700" y="560"[^>]*\/>/, '');
  s += `<rect x="-700" y="560" width="3300" height="500" fill="#7fd385"/><path d="M-700,620 Q640,580 2000,630" stroke="#e9d6a8" stroke-width="60" fill="none"/>`;
  return s;
}
function sh_park(t) {
  const x = ((t - atw('j', 'Your neighbor')) * 260) % 1800 - 100;
  let w = park(t) + `<g transform="translate(${x - 520},40)">${bike(520, t, { ride: true })}</g>`;
  w += person(Object.assign({ x: x + 6, y: 540, h: 250, look: 1, mood: 'happy', hands: [[22, -60], [30, -60]], dy: Math.sin(t * 12) * 3 }, NEIGHBOR, { sticks: false }), t);
  return { world: w };
}
function sh_momReads(t) {
  const L = `<g transform="translate(320,360) scale(1.3) translate(-500,-380)">${kitchen(t)}${char('mom', t, 500, 64, { look: 1, mood: 'happy', arms: 'phone', holdL: `<rect x="-10" y="-14" width="20" height="26" rx="2" fill="#fffdf4"/>`, hands: [[-20, -54], [9, -66]] })}</g>`;
  const R = `<g transform="translate(960,360) scale(1.3) translate(-760,-380)">${livingRoom(t)}${sunRays(t)}${person(hero(t, 760, { look: -1, mood: 'happy', arms: 'phone' }), t)}</g>`;
  const zl = 1 + .1 * Math.sin(t * .9), zr = 1 + .1 * Math.cos(t * .9);
  let s = `<clipPath id="spL"><rect x="0" y="0" width="636" height="720"/></clipPath><clipPath id="spR"><rect x="644" y="0" width="636" height="720"/></clipPath><g clip-path="url(#spL)"><g transform="translate(320,${360 + Math.sin(t * 1.3) * 20}) scale(${zl}) translate(-320,-360)">${L}</g></g><g clip-path="url(#spR)"><g transform="translate(960,${360 + Math.cos(t * 1.3) * 20}) scale(${zr}) translate(-960,-360)">${R}</g></g><rect x="636" y="0" width="8" height="720" fill="#1b1a2a"/>`;
  const k0 = atw('k', 'She just');
  for (let i = 0; i < 5; i++) { const k = pop(t, k0 + i * .7, .3); if (k) s += `<g transform="translate(${320},${110 + i * 44}) scale(${k})"><rect x="-150" y="-16" width="300" height="32" rx="16" fill="#fffdf4" opacity=".92"/><path d="M-120,0 q30,-6 60,0 t60,0 t60,0 t60,0" stroke="#4a5a8a" stroke-width="2.4" fill="none"/></g>`; }
  return { world: '', screen: s, noGrade: true };
}
let MAYACHAT = [];
function sh_mayaText(t) { let sp = ''; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + t * 1.4, r = 300 + Math.sin(t * 3 + i) * 30; sp += `<path transform="translate(${640 + Math.cos(a) * r},${380 + Math.sin(a) * r * .9}) scale(${.9 + .5 * Math.sin(t * 6 + i)})" d="M0,-12 Q2,-2 12,0 Q2,2 0,12 Q-2,2 -12,0 Q-2,-2 0,-12Z" fill="#ffd23f"/>`; }
  return { world: livingRoom(t) + sunRays(t) + dark(.2), screen: sp + phone(640 + Math.sin(t * 1.7) * 30, 390 + Math.sin(t * 2.3) * 16, 1.1 + .05 * Math.sin(t * 2), chatScreen(t, { title: 'Maya', avCol: '#ff7fb0', msgs: MAYACHAT }), { bg: '#f2f0f7' }) }; }
// nights vs mornings: two rows that never touch... until today
function sh_touch(t) {
  const n0 = at('n'), o0 = at('o'), days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#1b1a3a"/>`;
  for (let i = 0; i < 50; i++) { const x = ((rnd(i) * 1500 + t * (30 + rnd(i + 2) * 60)) % 1500) - 100; s += `<circle cx="${x}" cy="${rnd(i + 5) * 720}" r="${1.5 + rnd(i + 8) * 3}" fill="#fff" opacity="${.3 + .4 * Math.abs(Math.sin(t * 2 + i))}"/>`; }
  s += label(300, 230, 'YOUR NIGHTS', 22, 700, '#9fd3ff', 'end') + label(300, 450, 'THEIR MORNINGS', 22, 700, '#ffd23f', 'end');
  days.forEach((d, i) => { const x = 380 + i * 140, k = pop(t, n0 + i * .15, .3), sat = i === 5, join = sat ? ioc(seg(t, o0 - .3, o0 + .5)) : 0;
    s += `<g transform="translate(0,${Math.sin(t * 3 + i) * 14}) scale(${k})" style="transform-origin:${x}px 330px">`;
    s += `<rect x="${x - 55}" y="${180 + join * 70}" width="110" height="80" rx="14" fill="#2b3070"/>${[0, 1, 2].map(j => `<circle cx="${x - 30 + j * 30}" cy="${205 + join * 70 + (j % 2) * 20}" r="4" fill="#fff6c8"/>`).join('')}`;
    s += `<rect x="${x - 55}" y="${400 - join * 70}" width="110" height="80" rx="14" fill="#ffd98a"/><circle cx="${x}" cy="${440 - join * 70}" r="16" fill="#ff9a1f"/>`;
    s += label(x, 540, d, 22, 700, sat ? '#ffd23f' : '#9b95b3') + '</g>'; });
  const sp = seg(t, o0 + .3, o0 + 1);
  if (sp > 0) for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; s += `<path transform="translate(${1080 + Math.cos(a) * (40 + sp * 60)},${330 + Math.sin(a) * (40 + sp * 60)}) scale(${1 - sp * .5})" d="M0,-9 Q1.5,-1.5 9,0 Q1.5,1.5 0,9 Q-1.5,1.5 -9,0 Q-1.5,-1.5 0,-9Z" fill="#fff6a8"/>`; }
  return { world: s, noGrade: true };
}
function sh_color(t) { return { world: livingRoom(t) + sunRays(t) + person(hero(t, 760, { look: -.4, mood: 'happy', arms: 'hips' }), t) }; }
// ---------- that night ----------
const LIE = { x: 840, y: 440 };
function bedTonight(t, o = {}) {
  let w = bedroom3(t, { lamp: o.lamp != null ? o.lamp : false }) + dark(.3);
  for (let b = 0; b < 2; b++) { const hx = (t * 700 + b * 950) % 1900 - 500; w += `<path d="M${hx},40 L${hx + 220},40 L${hx + 380},600 L${hx + 140},600Z" fill="#fff6c8" opacity=".42"/>`; }
  w += person(hero(t, LIE.x, { y: LIE.y, rot: -90, look: 0, lookY: -.6, mood: o.mood || 'normal', lid: o.lid || 0 }), t) + blanket(LIE.x - 230, LIE.x + 180, LIE.y - 26, t);
  return w + deskClock(360, 440, o.clock || '11:58');
}
function sh_lieDown(t) { const q0 = at('q'); return { world: bedTonight(t, { lamp: t < q0 + 1 }), screen: pacer(t, q0 - .2, 'SATURDAY', 23, 58, 23, 59, 3.0) }; }
function sh_counting(t) { return { world: bedTonight(t, { clock: '11:59' }) }; }
function sh_trade(t) {
  let w = bedTonight(t, { clock: '12:01' });
  w += thought(t, atw('s', "You'd trade") - .2, at('s') + DUR.s + .2, 640, 200, 170, 120, `<circle r="40" fill="none" stroke="#9b95b3" stroke-width="5" stroke-dasharray="9 7" transform="rotate(${t * 20})"/>${label(0, 12, '?', 34, 700, '#9b95b3')}`, { tailTo: [-60, 80] });
  return { world: w };
}
function eyesTop(t, lid, mood) {
  let w = `<rect x="-400" y="-300" width="2100" height="1300" fill="#6f7cc4"/>`;
  for (let i = 0; i < 9; i++) w += `<path d="M-400,${-200 + i * 120} Q640,${-160 + i * 120} 1700,${-200 + i * 120}" stroke="#7f8bd0" stroke-width="10" fill="none"/>`;
  w += `<ellipse cx="640" cy="380" rx="230" ry="120" fill="#f4f1ea"/><ellipse cx="640" cy="372" rx="200" ry="96" fill="#fff"/>`;
  w += person(hero(t, 640, { y: 700, mood: mood || 'normal', lid, look: mood === 'shock' ? Math.sin(t * 2.3) * .9 : 0, lookY: lid > 0 ? .2 : -.2, hands: [[-19, -35], [19, -35]] }), t) + blanket(300, 980, 560, t);
  return w + dark(.45);
}
function sh_something(t) { return { world: eyesTop(t, 0, 'shock').replace('look: 0', 'look: 0') + motes(t, 40, 300, 150, 700, 500, '#cfe4ff') }; }
function sh_heavy(t) { const u0 = at('u'); return { world: eyesTop(t, lerp(.15, .9, seg(t, u0 - .2, u0 + DUR.u + .8))) + motes(t * 3, 70, 260, 120, 760, 560, '#fffbe8') }; }
function sh_dark(t) {
  const w0 = at('w'), k = seg(t, atw('w', 'everything') - .3, w0 + DUR.w);
  let sw = ''; for (let i = 0; i < 40; i++) { const a = i * 2.4 + (t - w0) * (1 + rnd(i) * 1.5), r = 60 + ((rnd(i + 3) * 400 + (t - w0) * 90) % 420); sw += `<circle cx="${640 + Math.cos(a) * r}" cy="${400 + Math.sin(a) * r * .7}" r="${2 + rnd(i + 6) * 3}" fill="#9fd3ff" opacity="${(.5 + .5 * k) * Math.abs(Math.sin(t * 3 + i))}"/>`; }
  return { world: eyesTop(t, 1) + motes(t * 3, 70, 260, 120, 760, 560, '#fffbe8') + `<rect x="-400" y="-300" width="2100" height="1300" fill="#000" opacity="${k * .7}"/>` + sw, noGrade: true };
}
// ---------- Maya's dream ----------
function brightSky(t, k = 1) {
  let s = `<rect x="-900" y="-700" width="3200" height="1600" fill="#8fd6ff"/><rect x="-900" y="300" width="3200" height="800" fill="#c9ecff"/>`;
  for (let i = 0; i < 9; i++) { const cx = ((rnd(i + 5) * 2600 + t * (20 + i * 5)) % 2800) - 900, cy = 100 + rnd(i + 6) * 500, sc = .8 + rnd(i + 7) * 1.2; s += `<g transform="translate(${cx},${cy}) scale(${sc})"><ellipse cx="0" cy="0" rx="90" ry="30" fill="#fff"/><circle cx="-30" cy="-18" r="34" fill="#fff"/><circle cx="24" cy="-26" r="42" fill="#fff"/></g>`; }
  return s;
}
function mayaInWindow(x, y, s, t) {      // just her head and a waving hand in a whale-bus window (whale units)
  const wave = Math.sin(t * 9) * 4;
  return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="0" r="9" fill="url(#headG)"/><path d="M-10,6 Q-12,-12 0,-12 Q12,-12 10,6 Q8,8 7,4 L-7,4 Q-8,8 -10,6Z" fill="#ff7fb0"/><path d="M-9,-1 Q-9,-11 0,-11 Q9,-11 9,-1 Q5,-5 1,-4 Q-4,-4 -9,-1Z" fill="#ff7fb0"/><path d="M-5,1 q2,-3 4,0 M2,1 q2,-3 4,0" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M8,6 L${16 + wave},${-8}" stroke="#17151f" stroke-width="2.2" stroke-linecap="round"/><circle cx="${16 + wave}" cy="-9" r="2" fill="#17151f"/></g>`;
}
function dreamBus(t, x, y, s) { return whaleBus(x, y, s, t, { inner: mayaInWindow(-49, -28, 1, t) }); }
function sh_bright(t) {
  const x0 = at('x'), fl = 1 - seg(t, x0, x0 + .6);
  return { world: brightSky(t) + `<rect x="-900" y="-700" width="3200" height="1600" fill="#fff" opacity="${fl}"/>`, noGrade: true };
}
function sh_overhead(t) {
  const y0 = at('y'), x = lerp(1700, -500, seg(t, y0 - .3, y0 + DUR.y + 2.4));
  let w = brightSky(t) + dreamBus(t, x, 190 + Math.sin(t * 1.2) * 12, 2.4);
  w += person(hero(t, 640, { y: 760, look: 0, lookY: -1, mood: 'shock' }), t);
  return { world: w };
}
function sh_wave(t) { return { world: brightSky(t) + dreamBus(t, 700 + Math.sin(t * .8) * 20, 330, 3.0) }; }
function sh_whaleBus(t) {
  const aa = at('aa'), x = lerp(900, 380, seg(t, aa - .2, aa + DUR.aa + 3));
  let w = brightSky(t);
  w += `<g transform="translate(640,640)"><ellipse cx="0" cy="0" rx="280" ry="50" fill="#fff"/><circle cx="-140" cy="-20" r="60" fill="#fff"/><circle cx="60" cy="-36" r="80" fill="#fff"/><circle cx="190" cy="-10" r="50" fill="#fff"/></g>`;
  w += dreamBus(t, x, 230 + Math.sin(t * 1.4) * 10, 1.25);
  w += person(hero(t, 640, { y: 610, look: -.6, lookY: -.7, mood: t > at('ab') ? 'happy' : 'shock' }), t);
  return { world: w };
}
function sh_hers(t) {
  let w = sh_whaleBus(t).world;
  return { world: w };
}
function sh_cut(t) { return { world: `<rect x="-900" y="-700" width="3200" height="1600" fill="#000"/>`, noGrade: true, noPush: true }; }

// ---------- timeline ----------
MUS('soft', 'track:heartwarming');
S(sh_stairs, { cam: [C(1.1, 1000, 90), C(1.25, 560, 380)] }); Wt(.3); L('a', .3);
S(sh_idea, { cam: [C(1.35, 460, 340), C(2.0, 620, 270)] }); L('b', .35);
S(sh_bike, { cam: [C(1.2, 620, 400), C(1.35, 640, 400)] }); L('c', .35);
TL.shots.push({ a: atw('c', 'You fix') - .1, f: sh_bike, cam: [C(1.7, 640, 430), C(1.85, 660, 430)] });
S(sh_letter, { cam: [C(1.4, 640, 380), C(1.6, 660, 380)] }); L('d', .35);
TL.shots.push({ a: atw('d', 'Not forty') - .2, f: sh_notMsgs, cam: [C(1, 640, 360), C(1.06, 640, 360)] });
S(sh_door, { cam: [C(1.4, 760, 400), C(1.55, 780, 410)] }); L('e', .2);
S(sh_note, { cam: [C(3.2, 920, 470), C(3.5, 930, 475)] }); Wt(1.6);
MUS('groove', 'track:heartwarming');
S(sh_twoCoffees, { cam: [C(1.05, 600, 380), C(1.15, 640, 380)] }); L('f', .3);
S(sh_company, { cam: [C(1.35, 900, 360), C(1.5, 900, 350)] }); X('chime', 0, { gain: .4 }); L('g', .3);
TL.shots.push({ a: atw('g', 'You just') - .1, f: sh_company, cam: [C(1.9, 900, 330), C(2.1, 900, 320)] });
S(sh_coat, { cam: [C(1.15, 700, 370), C(1.25, 680, 360)] }); L('h', .2); L('i', .5); X('chime', -.3, { gain: .4 });
S(sh_bikeGone, { cam: [C(1.2, 520, 400), C(1.35, 520, 400)] }); L('j', .3);
TL.shots.push({ a: atw('j', 'Your neighbor') - .1, f: sh_park, cam: [C(1.0, 640, 380), C(1.1, 640, 380)] });
S(sh_momReads, {}); X('ring', 0, { gain: .35 }); L('k', .3);
S(sh_mayaText, {}); X('notif', .2, { gain: .5 }); L('l', .2); L('m', .4);
MUS('soft', 'track:heartwarming');
S(sh_touch, {}); L('n', .2); L('o', .4);
S(sh_color, { cam: [C(1.3, 600, 380), C(1.45, 610, 370)] }); L('p', .5);
MUS('stop', 'track:heartwarming'); MUS('soft', 'track:floating_cities@60');
S(sh_lieDown, { cam: [C(1.25, 640, 380), C(1.45, 640, 360)] }); L('q', .35);
S(sh_counting, { cam: [C(1.6, 680, 360), C(1.8, 680, 350)] }); L('r', .3);
S(sh_trade, { cam: [C(1.3, 660, 330), C(1.45, 660, 320)] }); L('s', .4);
S(sh_something, { cam: [C(1.9, 560, 480), C(2.6, 700, 460)] }); L('t', .3);
S(sh_heavy, { cam: [C(2.1, 560, 490), C(3.0, 700, 455)] }); L('u', .3);
S(sh_heavy, { cam: [C(3.0, 700, 455), C(2.2, 580, 480)] }); M('stop'); L('v', .3);
S(sh_dark, { cam: [C(2.2, 580, 480), C(1.3, 700, 390)] }); L('w', .5);
MUS('break', 'track:floating_cities@60');
S(sh_bright, {}); X('ding', .1, { gain: .35 }); L('x', .2);
MUS('groove', 'track:floating_cities@60');
S(sh_overhead, { cam: [C(1.0, 640, 360), C(1.1, 640, 360)] }); X('ding', .8, { gain: .3 }); X('ding', 1.6, { gain: .25 }); L('y', .3);
S(sh_wave, { cam: [C(2.4, 600, 260), C(2.7, 610, 255)] }); L('z', .3);
S(sh_whaleBus, { cam: [C(1.0, 640, 380), C(1.1, 640, 370)] }); L('aa', .3); L('ab', .3);
S(sh_hers, { cam: [C(1.4, 640, 420), C(1.55, 640, 410)] }); L('ac', .25); L('ad', .35);
MUS('stop', 'track:floating_cities@60');
S(sh_cut, { noPush: true }); Wt(.8);
CH.fadeIn = .2;
END(0);

// ---------- data that needs line times ----------
MAYACHAT = [{ me: 0, kind: 'photo', bg: '#ffd8a8', t0: at('l') + .3, icon: `<g transform="translate(-30,0)"></g>` }, { me: 0, txt: 'Did you do this at night? You\'re the best.', t0: at('m') - .1 }];
BANK = [[0, 45], [at('j'), 48], [at('r') + .2, 48], [at('r') + DUR.r, 48.5]];
BANK_STOP = at('v') + .2;
BANK_DEC = t => t > at('r');
BANK_GREY = t => 1 - .55 * seg(t, at('p'), at('p') + 1.2);
CH.overlay = t => {
  const sh = TL.shots.find(x => t >= x.a && t < x.b) || {};
  if ([sh_notMsgs, sh_momReads, sh_touch, sh_dark, sh_bright, sh_overhead, sh_wave, sh_whaleBus, sh_hers, sh_cut].includes(sh.f)) return '';
  const big = sh.f === sh_color ? 1 : 0;
  return bankCorner(t, { k: big ? 1 - pop(t, at('p') - .1, .4) * (1 - ioc(seg(t, at('p') + DUR.p - .2, at('p') + DUR.p + .4))) : 1, bx: 420, by: 220 });
};
