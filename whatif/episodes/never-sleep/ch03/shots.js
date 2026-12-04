// EP3 ch03 — WEDNESDAY: the night city; everyone else is hanging on; FACT 2; sunrise
// RULE: anything that spans several shots is timed off a line (t - at(key)), never the shot-local `lt`.
CH.drift = 12;
const HUMAN_WALK = (t, x, o = {}) => hero(t, x, Object.assign({ walk: t * 7, look: 1, mood: 'happy' }, o));
// ---------- the apartment, nothing left ----------
function sh_nothing(t) {
  let w = kitchen(t).replace('fill="#7dc7f2"', 'fill="#1d2147"').replace('<circle cx="980" cy="210" r="40" fill="#fff2b3"/>', '<circle cx="980" cy="210" r="30" fill="#fff6c8"/>');
  w += `<rect x="1110" y="150" width="170" height="450" rx="18" fill="#e9eef2"/><rect x="1110" y="290" width="170" height="6" fill="#c9d2d9"/>`;
  [[1152, 222], [1240, 232], [1150, 318], [1238, 330], [1154, 418], [1240, 428]].forEach(([x, y], i) => { w += stickyFit(x, y, ['DONE'], .5, i % 2 ? 5 : -4) + `<path transform="translate(${x + 18},${y + 8})" d="M-12,0 l8,9 l15,-20" stroke="#2ecc71" stroke-width="7" fill="none" stroke-linecap="round"/>`; });
  for (let i = 0; i < 5; i++) { const a = t * 2 + i * 1.3; w += `<path transform="translate(${300 + i * 140 + Math.sin(a) * 10},${200 + Math.cos(a) * 14})" d="M0,-7 Q1,-1 7,0 Q1,1 0,7 Q-1,1 -7,0 Q-1,-1 0,-7Z" fill="#fff" opacity=".8"/>`; }   // spotless sparkles
  const tap = Math.max(0, Math.sin(t * 6)) * 6;
  w += person(hero(t, 760, { look: Math.sin(t * .9) * 1, lookY: -.3, mood: 'normal', hands: [[-21, -40], [21, -40 - tap]] }), t);
  return { world: w + `<rect x="-400" y="-300" width="2100" height="1300" fill="#120f35" opacity=".3"/>` };
}
// ---------- outside ----------
function sh_out(t) {
  const b0 = at('b');
  let w = nightCity(t, { lampX: 160, lightX: 1120 });
  w += `<rect x="460" y="320" width="170" height="280" fill="#3a3550"/><rect x="476" y="336" width="138" height="264" fill="#ffd98a" opacity=".8"/>` + label(545, 312, '12', 22, 700, '#ffd98a');
  const x = lerp(545, 820, seg(t, b0 + .3, b0 + DUR.b));
  w += person(HUMAN_WALK(t, x, { look: 1, mood: 'happy' }), t);
  return { world: w, screen: pacer(t, b0 - .2, 'WEDNESDAY', 25, 30, 25, 32, 3.2) };
}
function sweeper(x, t) {
  let s = `<g transform="translate(${x},600)"><rect x="-120" y="-150" width="200" height="110" rx="16" fill="#ffd23f"/><rect x="40" y="-200" width="80" height="160" rx="12" fill="#ffd23f"/><rect x="52" y="-188" width="56" height="60" rx="6" fill="#9fd3ff" opacity=".8"/>`;
  s += `<circle cx="-70" cy="-30" r="30" fill="#1b1a2a"/><circle cx="70" cy="-30" r="30" fill="#1b1a2a"/>`;
  for (const bx of [-130, 130]) s += `<g transform="translate(${bx},-14) rotate(${t * 400})"><circle r="22" fill="#6d6880"/>${[0, 1, 2, 3, 4, 5].map(i => `<path transform="rotate(${i * 60})" d="M0,0 L26,0" stroke="#bbb" stroke-width="3"/>`).join('')}</g>`;
  s += `<circle cx="80" cy="-210" r="9" fill="#ff9a1f" opacity="${.5 + .5 * Math.sin(t * 10)}"/><circle cx="80" cy="-210" r="26" fill="#ff9a1f" opacity="${.2 + .2 * Math.sin(t * 10)}"/></g>`;
  for (let i = 0; i < 5; i++) { const lt = (t * .8 + i * .2) % 1; s += `<circle cx="${x - 160 - lt * 120}" cy="${590 - lt * 40}" r="${16 * (1 - lt)}" fill="#cfd3dc" opacity="${.4 * (1 - lt)}"/>`; }
  return s;
}
function sh_street(t) { return { world: nightCity(t, { lampX: 160, lightX: 980 }) + person(hero(t, 640, { look: Math.sin(t * .8), mood: 'happy' }), t) }; }
function sh_light(t) { return { world: nightCity(t, { lampX: -400, lightX: 640 }) }; }
function sh_sweeper(t) { const c0 = atw('c', 'A street'); return { world: nightCity(t, { lampX: 200, lightX: 1300, blink: true }) + sweeper(lerp(1250, 700, seg(t, c0 - .4, c0 + 4.5)), t) }; }
// laundromat: every dryer spinning, nobody there
function sh_laundromat(t) {
  let w = `<rect x="-400" y="-300" width="2100" height="900" fill="#cfe7f2"/><rect x="-400" y="-300" width="2100" height="60" fill="#fff"/>`;
  for (let i = 0; i < 5; i++) { const x = 140 + i * 220, a = t * (380 + i * 40); w += `<rect x="${x}" y="230" width="190" height="200" rx="14" fill="#f4f6f8"/><circle cx="${x + 95}" cy="330" r="74" fill="#b8c4cc"/><circle cx="${x + 95}" cy="330" r="60" fill="#2b2f45"/>`;
    for (let j = 0; j < 4; j++) { const aa = (a + j * 90) * Math.PI / 180; w += `<circle cx="${x + 95 + Math.cos(aa) * 30}" cy="${330 + Math.sin(aa) * 30}" r="14" fill="${['#ff7a3d', '#ffd23f', '#4ecdc4', '#ff7fb0'][(i + j) % 4]}"/>`; }
    w += `<circle cx="${x + 95}" cy="330" r="60" fill="#fff" opacity=".18"/><circle cx="${x + 160}" cy="250" r="6" fill="${Math.sin(t * 4 + i) > 0 ? '#7dffb0' : '#2ecc71'}"/>`; }
  w += `<rect x="-400" y="430" width="2100" height="40" fill="#9fb3bf"/><rect x="-400" y="600" width="2100" height="400" fill="#b8c9d4"/>`;
  for (let i = 0; i < 4; i++) w += `<rect x="${120 + i * 280}" y="520" width="200" height="22" rx="8" fill="#ff7a3d"/><rect x="${130 + i * 280}" y="542" width="12" height="58" fill="#c96b42"/><rect x="${308 + i * 280}" y="542" width="12" height="58" fill="#c96b42"/>`;   // empty benches
  w += neonSign(640, 110, 'WASH & DRY', t, '#4ecdc4');
  return { world: w + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0b0d2a" opacity=".2"/>` };
}
function sh_neon(t) {
  let w = nightCity(t, { lamp: false, light: false }) + `<rect x="200" y="220" width="900" height="380" fill="#2a2440"/>`;
  for (let r = 0; r < 10; r++) for (let c = 0; c < 12; c++) w += `<rect x="${204 + c * 75 + (r % 2) * 37}" y="${224 + r * 38}" width="70" height="33" rx="3" fill="#3a3258"/>`;
  w += `<rect x="200" y="220" width="900" height="380" fill="#ff4fa0" opacity="${.05 + .23 * (Math.sin(t * 5) + 1) / 2}"/>` + neonSign(640, 330, 'OPEN 24H', t, '#ff4fa0');
  const bz = Math.sin(t * 60) * 2;
  for (let i = 0; i < 3; i++) w += `<path d="M${880 + i * 14},${290 + bz} q8,-8 0,-16 q-8,-8 0,-16" stroke="#ff4fa0" stroke-width="3" fill="none" opacity="${.3 + .3 * Math.sin(t * 9 + i)}"/>`;
  w += streetLamp(-40, t);
  return { world: w };
}
// ---------- the all-night store ----------
function storeFront(t) {
  let w = nightCity(t, { lampX: 1100, light: false });
  w += `<rect x="260" y="300" width="760" height="300" fill="#2b2f45"/><rect x="280" y="330" width="460" height="270" fill="#dfeee6" opacity=".9"/><rect x="760" y="330" width="200" height="270" fill="#bfe3f0" opacity=".85"/>`;
  w += neonSign(640, 262, 'OPEN 24H', t, '#ff4fa0') + `<rect x="260" y="300" width="760" height="300" fill="#fff6c8" opacity="${.05 + .03 * Math.sin(t * 7)}"/>`;
  return w;
}
function sh_storeFront(t) {
  const f0 = at('f'), x = lerp(240, 860, seg(t, f0, f0 + DUR.f + .4));
  return { world: storeFront(t) + person(HUMAN_WALK(t, x), t), screen: pacer(t, f0 - .2, 'WEDNESDAY', 27, 5, 27, 7, 3.0) };
}
const HEAD_UP = () => [atw('g', 'and she lifts'), at('g') + DUR.g + .2];
function clerkScene(t, o = {}) {
  const [u0, u1] = HEAD_UP(), down = 1 - ioc(seg(t, u0, u1));
  let w = storeInside(t) + clerkFig(t, Object.assign({ down, lid: down > .5 ? 1 : .55 }, o.clerk || {})) + storeCounter(t);
  if (down > .5) for (let z = 0; z < 3; z++) { const lt = (t * .7 + z * .33) % 1; w += label(STORE_CX + 30 + lt * 40, 300 - lt * 60, 'z', 18 + z * 4, 700, '#6d7cc4').replace('<text', `<text opacity="${1 - lt}"`); }
  if (o.chips) w += `<g transform="translate(940,402)">${CHIPS.replace('scale(1.2)', 'scale(2.6)')}</g>`;
  if (o.hero !== false) w += person(hero(t, o.hx || 760, Object.assign({ look: 1, mood: 'happy' }, o.hero || {})), t);
  return w;
}
function chime(t, t0) { const k = t - t0; return `<g transform="translate(500,140) rotate(${k > 0 && k < 1.5 ? Math.sin(k * 20) * 20 * (1 - k / 1.5) : 0})"><path d="M0,-30 v20" stroke="#8a8f9e" stroke-width="3"/><path d="M-14,10 Q-14,-12 0,-12 Q14,-12 14,10Z" fill="#ffd23f"/><circle cx="0" cy="12" r="4" fill="#e0a800"/></g>`; }
function sh_clerkDown(t) { return { world: clerkScene(t, { hero: false }) + chime(t, atw('g', 'The door')) }; }
function sh_enter(t) { const g0 = atw('g', 'The door'); return { world: clerkScene(t, { hx: lerp(520, 740, seg(t, g0, g0 + 1.2)), hero: { walk: t < g0 + 1.2 ? t * 7 : null, mood: 'happy' } }) + chime(t, g0) }; }
function sh_talk(t) {
  const w = clerkScene(t, { hero: { mood: 'happy', hands: talking('hero', t) ? [[-30, -96 + Math.sin(t * 12) * 3], [19, -35]] : DOWN } , clerk: { look: -.7 } });
  return { world: w + say(t, 'h', 700, 250, { tail: 'left' }) + say(t, 'i', 1030, 250, { tail: 'right' }) + say(t, 'j', 700, 250, { tail: 'left' }) + say(t, 'k', 1030, 250, { tail: 'right' }) };
}
function sh_chips(t) { return { world: clerkScene(t, { chips: t > at('l') + .5, hero: { mood: 'happy', hold: t > at('l') + .5 ? '' : CHIPS } }) }; }
function sh_countdown(t) {
  const m0 = at('m'), six = atw('m', 'counting');
  let w = clerkScene(t, { clerk: { look: -.4, lookY: -.3 } });
  const left = Math.max(0, 2 * 3600 + 53 * 60 - Math.floor((t - six) * 37));
  const hh = Math.floor(left / 3600), mm = String(Math.floor(left % 3600 / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
  const k = pop(t, six, .35), kb = pop(t, atw('m', 'go home'), .35);
  let sc = `<g transform="translate(1000,120) scale(${k})" filter="url(#ds)"><rect x="-150" y="-44" width="300" height="88" rx="20" fill="#1b1a2a"/>${label(0, -12, 'SHIFT ENDS IN', 16, 700, '#ffd23f')}${label(0, 28, `${hh}:${mm}:${ss}`, 36, 700, '#ff7a3d')}</g>`;
  sc += thought(t, atw('m', 'go home'), m0 + DUR.m + .3, 1060, 250, 200, 110, `<g transform="scale(1.2)">${BED(0, 20, 120)}<path d="M-30,6 Q10,-6 60,6 L60,26 L-30,26Z" fill="#7986cb"/></g>`, { tailTo: [-40, 80] });
  return { world: w, screen: sc };
}
// ---------- the other night people ----------
function sh_driver(t) {
  let w = busBG(t).replace('fill="#e8e3d3"', 'fill="#3a3a5a"').replace('fill="#2b2f45"', 'fill="#0e1030"') + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0b0d2a" opacity=".3"/>`;
  w += `<rect x="760" y="420" width="260" height="180" rx="12" fill="#2b2f45"/><g transform="translate(700,400) rotate(${Math.sin(t * .8) * 8})"><circle r="70" fill="none" stroke="#1b1a2a" stroke-width="14"/><path d="M-70,0 h140 M0,0 v70" stroke="#1b1a2a" stroke-width="10"/></g>`;
  w += person(Object.assign({ x: 820, y: 540, h: 280, lid: .75, look: -1, hands: [[-34, -56], [-14, -60]], rot: Math.sin(t * 1.4) * 3 }, DRIVER), t) + `<rect x="740" y="470" width="300" height="130" fill="#394873"/>`;
  return { world: w };
}
function paperCar(x, t) {
  return `<g transform="translate(${x},600)"><rect x="-160" y="-110" width="320" height="80" rx="20" fill="#5b7fd6"/><path d="M-110,-110 L-70,-170 L80,-170 L120,-110Z" fill="#4a6cc0"/><rect x="-60" y="-160" width="110" height="46" rx="6" fill="#9fc4ff" opacity=".25"/><circle cx="-100" cy="-30" r="30" fill="#1b1a2a"/><circle cx="100" cy="-30" r="30" fill="#1b1a2a"/><circle cx="160" cy="-80" r="10" fill="#fff6c8"/><path d="M168,-80 L420,-120 L420,-40Z" fill="#fff6c8" opacity=".18"/></g>`;
}
function sh_papers(t) {
  const o0 = atw('o', 'The kid'), x = lerp(1400, 300, seg(t, o0 - .6, o0 + 3.2));
  let w = nightCity(t, { lampX: 900, light: false });
  w += person(Object.assign({ x: x - 5, y: 560, h: 120, look: -1, lid: .4, hands: [[-19, -36], [-34, -62]] }, KID), t) + paperCar(x, t);
  for (let i = 0; i < 3; i++) { const lt = ((t - o0) * 1.3 - i * .45); if (lt < 0 || lt > 1.2) continue; const k = clamp(lt); const px = x + 60 + i * 140 - k * 160, py = 440 + Math.sin(k * Math.PI) * -120 + k * 150; w += `<g transform="translate(${px},${py}) rotate(${lt * 720})"><rect x="-18" y="-8" width="36" height="16" rx="6" fill="#e9e3d6"/><path d="M-10,-8 v16 M4,-8 v16" stroke="#ff5a5a" stroke-width="3"/></g>`; }
  return { world: w };
}
function hospital(t) {
  let s = nightCity(t, { lamp: false, light: false });
  s += `<rect x="100" y="120" width="1080" height="480" fill="#e9eef2"/><rect x="100" y="120" width="1080" height="20" fill="#cfd8de"/>`;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) s += `<rect x="${150 + c * 130}" y="${170 + r * 100}" width="70" height="60" rx="4" fill="${rnd(r * 8 + c) > .6 ? '#ffd98a' : '#3a3f5c'}"/>`;
  s += `<rect x="520" y="440" width="240" height="160" fill="#bfe3f0"/><rect x="600" y="80" width="80" height="80" rx="10" fill="#ff3b5c"/><path d="M640,96 v48 M616,120 h48" stroke="#fff" stroke-width="14"/>`;
  s += `<rect x="100" y="120" width="1080" height="480" fill="#0b0d2a" opacity=".45"/>`;
  return s;
}
function sh_nurse(t) {
  const steam = [0, 1, 2].map(i => `<path d="M${780 + i * 10},${348 - ((t * 20 + i * 8) % 24)} q-5,-8 0,-16" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`).join('');
  const fl = Math.sin(t * 10) > 0;
  const amb = `<rect x="220" y="460" width="260" height="140" rx="14" fill="#f4f6f8"/><rect x="240" y="480" width="70" height="50" rx="6" fill="#9fd3ff"/><path d="M370,500 h40 M390,480 v40" stroke="#ff3b5c" stroke-width="10"/><circle cx="270" cy="600" r="24" fill="#1b1a2a"/><circle cx="430" cy="600" r="24" fill="#1b1a2a"/><rect x="300" y="444" width="40" height="18" rx="6" fill="${fl ? '#ff3b5c' : '#4a90e2'}"/><circle cx="320" cy="452" r="260" fill="${fl ? '#ff3b5c' : '#4a90e2'}" opacity=".14"/>`;
  return { world: hospital(t) + amb + person(Object.assign({ x: 790, y: 600, h: 290, lid: .65, look: -.3, lookY: .3, hands: [[-6, -52], [6, -52]], hold: COFFEE }, NURSE), t) + steam };
}
// ---------- the night bus: to the end of the line and back ----------
function routeMap(t, p) {    // p: 0 -> 1 (end) -> 2 (back)
  const x0 = 380, x1 = 900, x = p <= 1 ? lerp(x0, x1, p) : lerp(x1, x0, p - 1);
  let s = `<g transform="translate(0,${92})" filter="url(#ds)"><rect x="${x0 - 60}" y="-34" width="${x1 - x0 + 120}" height="68" rx="34" fill="#1b1a2a" opacity=".9"/><path d="M${x0},0 H${x1}" stroke="#ffd23f" stroke-width="6" stroke-dasharray="2 14" stroke-linecap="round"/>`;
  for (let i = 0; i <= 6; i++) s += `<circle cx="${lerp(x0, x1, i / 6)}" cy="0" r="7" fill="#fff"/>`;
  s += label(x1, -12, 'END', 14, 700, '#ffd23f') + `<g transform="translate(${x},0)"><rect x="-22" y="-14" width="44" height="28" rx="8" fill="#ff7a3d"/><circle cx="-12" cy="14" r="5" fill="#fff"/><circle cx="12" cy="14" r="5" fill="#fff"/></g></g>`;
  return s;
}
function sh_bus(t) {
  const p0 = at('p'), p = 2 * seg(t, p0 + .2, atw('p', 'Same driver'));
  let w = busBG(t).replace('fill="#e8e3d3"', 'fill="#4a4a6a"').replace('fill="#2b2f45"', 'fill="#0e1030"') + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0b0d2a" opacity=".2"/>` + busSeat(640);
  w += person(hero(t, 640, { y: 520, look: Math.sin(t * .6) * .8, mood: 'happy' }), t) + `<rect x="530" y="470" width="220" height="40" rx="12" fill="#3f7fbf"/><rect x="530" y="505" width="220" height="95" fill="#2f6aa6"/>`;
  return { world: w, screen: routeMap(t, p) };
}
function sh_busDriver(t) { return { world: sh_driver(t).world + person(hero(t, 1180, { look: -1, mood: 'happy' }), t) }; }
// ---------- out here at night ----------
function sh_people(t) {
  let w = nightCity(t, { lampX: 120, lightX: 1180 });
  w += person(Object.assign({ x: 340, y: 600, h: 270, lid: .7, look: .3, hold: COFFEE, hands: [[-19, -35], [12, -60]] }, NURSE), t);
  w += person(Object.assign({ x: 560, y: 600, h: 280, lid: .75, look: .2, rot: Math.sin(t * 1.3) * 3 }, DRIVER), t);
  w += person(Object.assign({ x: 760, y: 600, h: 180, lid: .6, look: -.3 }, KID), t);
  w += person(Object.assign({ x: 950, y: 600, h: 275, lid: .7, look: -.4 }, STY.clerk), t);
  return { world: w };
}
function sh_hanging(t) {    // everyone glancing at a clock that barely moves
  const r0 = at('r');
  let w = sh_people(t).world;
  const ck = `<g transform="translate(640,170)" filter="url(#ds)"><circle r="78" fill="#fff"/><circle r="78" fill="none" stroke="#1b1a2a" stroke-width="9"/><path d="M0,0 L0,-42" stroke="#1b1a2a" stroke-width="8" stroke-linecap="round" transform="rotate(${120 + (t - r0) * 2})"/><path d="M0,0 L0,-60" stroke="#ff5a5a" stroke-width="4" stroke-linecap="round" transform="rotate(${(t - r0) * 12})"/><circle r="7" fill="#1b1a2a"/>${label(0, 40, 'SLOW', 14, 700, '#9b95b3')}</g>`;
  return { world: w, screen: `<g opacity="${clamp(pop(t, r0 + .2, .3))}">${ck}</g>` };
}
function sh_fun(t) {
  const spin = (t * 300) % 360;
  let w = nightCity(t, { lampX: 500, lightX: 1180 });
  w += person(hero(t, 560 + Math.sin(t * 2) * 30, { mood: 'happy', look: Math.sin(t * 5), hands: [[-34, -80 + Math.sin(t * 10) * 6], [34, -80 + Math.cos(t * 10) * 6]], dy: -Math.abs(Math.sin(t * 5)) * 18 }), t);
  return { world: w };
}
// ---------- FACT 2 ----------
function busNight(t) { return busBG(t).replace('fill="#e8e3d3"', 'fill="#4a4a6a"').replace('fill="#2b2f45"', 'fill="#0e1030"') + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0b0d2a" opacity=".2"/>`; }
// FACT 2 (v3): an old newspaper on the bus seat blows open: 1964, a teen silhouette, a clock that runs up to 264
function newspaper(x, y, s, t, t0) {
  const open = ioc(seg(t, t0, t0 + .8)), hrs = Math.round(264 * ioc(seg(t, t0 + .6, t0 + 2.6)));
  let g = `<g transform="translate(${x},${y}) scale(${s}) rotate(${-6 + Math.sin(t * 3) * 1.5})" filter="url(#ds)">`;
  g += `<g transform="scale(${lerp(.5, 1, open)},1)"><rect x="-200" y="-130" width="400" height="260" rx="6" fill="#efe6cf"/><path d="M0,-130 V130" stroke="#d6caa8" stroke-width="3"/>`;
  g += label(-100, -92, 'THE DAILY', 20, 700, '#3a3550') + label(-100, -60, 'JANUARY 1964', 16, 700, '#8a7a5a') + `<rect x="-180" y="-44" width="160" height="5" fill="#bfb393"/>`;
  for (let i = 0; i < 6; i++) g += `<rect x="-180" y="${-20 + i * 18}" width="${140 + rnd(i) * 20}" height="6" rx="3" fill="#cbbf9e"/>`;
  g += `<g transform="translate(100,-20)"><circle cx="0" cy="-30" r="26" fill="#3a3550"/><path d="M-36,40 Q-36,0 0,0 Q36,0 36,40Z" fill="#3a3550"/></g>`;   // generic silhouette, not a portrait
  g += `<g transform="translate(100,90)"><rect x="-80" y="-24" width="160" height="48" rx="10" fill="#1b1a2a"/>${label(0, 12, hrs + ' h', 30, 700, '#ff7a3d')}</g></g>`;
  return g + '</g>';
}
function sh_strange(t) { return { world: busNight(t) + busSeat(640) + person(hero(t, 560, { y: 520, mood: 'normal', look: .6, lookY: .3 }), t) + `<rect x="450" y="470" width="220" height="40" rx="12" fill="#3f7fbf"/><rect x="450" y="505" width="220" height="95" fill="#2f6aa6"/>` + `<g transform="translate(760,466) rotate(-8)"><rect x="-60" y="-14" width="120" height="28" rx="4" fill="#efe6cf"/></g>` }; }
function sh_paper(t) {
  const t0 = atw('t', 'In 1964') - .2;
  let w = busNight(t) + `<rect x="200" y="420" width="900" height="180" rx="20" fill="#3f7fbf"/>` + newspaper(640, 330, 1.05, t, t0);
  w += factTag(640, 120, t, t0 + 1.2, '264 hours', 'awake for 11 days straight', 'NPR (2024), "Lessons from sleeplessness"', '#7a5cc4');
  for (let i = 0; i < 8; i++) { const lt = (t * .9 + i / 8) % 1; w += `<path d="M${lerp(-100, 1380, lt)},${200 + i * 50} h60" stroke="#fff" stroke-width="3" opacity="${.25 * Math.sin(lt * Math.PI)}"/>`; }   // draft from the window
  return { world: w };
}
function calendar11(t, t0, x, y, s) {
  let g = `<g transform="translate(${x},${y}) scale(${s})" filter="url(#ds)"><rect x="-260" y="-150" width="520" height="300" rx="20" fill="#fff"/><rect x="-260" y="-150" width="520" height="60" rx="20" fill="#ff5a5a"/>${label(0, -108, '11 DAYS AWAKE', 30, 700, '#fff')}`;
  for (let i = 0; i < 12; i++) { const cx = -200 + (i % 6) * 80, cy = -40 + Math.floor(i / 6) * 100; g += `<rect x="${cx - 32}" y="${cy - 34}" width="64" height="68" rx="10" fill="#f4f1ea"/>` + label(cx, cy + 10, String(i + 1), 26, 700, '#1b1a2a');
    if (i < 11) { const k = pop(t, t0 + i * .14, .2); if (k) g += `<path transform="translate(${cx},${cy}) scale(${k})" d="M-24,-24 L24,24 M24,-24 L-24,24" stroke="#ff3b5c" stroke-width="8" stroke-linecap="round"/>`; } }
  return g + '</g>';
}
function sh_eleven(t) {
  const k = atw('t', "That's eleven");
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#2a2a4a"/>`;
  for (let i = 0; i < 30; i++) s += `<circle cx="${rnd(i) * 1280}" cy="${rnd(i + 3) * 720}" r="${2 + rnd(i + 6) * 3}" fill="#fff" opacity="${.2 + .3 * Math.sin(t * 2 + i)}"/>`;
  const tr = pop(t, atw('t', 'It was a world'), .4);
  return { world: s + calendar11(t, k, 640, 340, 1.05) + `<g transform="translate(1000,210) scale(${tr}) rotate(${Math.sin(t * 3) * 6})"><path d="M-40,-50 h80 v30 q0,40 -40,46 q-40,-6 -40,-46z" fill="#ffd23f"/><path d="M-40,-40 q-30,0 -26,24 q4,14 26,14 M40,-40 q30,0 26,24 q-4,14 -26,14" stroke="#ffd23f" stroke-width="8" fill="none"/><rect x="-8" y="26" width="16" height="22" fill="#e0a800"/><rect x="-30" y="48" width="60" height="14" rx="4" fill="#e0a800"/></g>` };
}
// "how you feel" chart: his line drops after day 3; yours stays at the top
function feelChart(t, mine) {
  const u0 = at('u'), x0 = 260, x1 = 1020, y0 = 540, y1 = 250;
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#2a2a4a"/><g filter="url(#ds)"><rect x="${x0 - 70}" y="${y1 - 70}" width="${x1 - x0 + 120}" height="${y0 - y1 + 150}" rx="24" fill="#fff"/></g>`;
  s += label(x0 - 40, y1 - 24, 'HOW YOU FEEL', 22, 700, '#6d6880', 'start') + `<path d="M${x0},${y1} V${y0} H${x1}" stroke="#1b1a2a" stroke-width="4" fill="none"/>`;
  for (let d = 1; d <= 6; d++) s += label(lerp(x0, x1, (d - .5) / 6), y0 + 34, 'DAY ' + d, 18, 700, d === 3 ? '#ff3b5c' : '#6d6880');
  const p = seg(t, u0 - .3, u0 + DUR.u), pts = [];
  for (let i = 0; i <= 60; i++) { const k = i / 60, d = k * 6, v = d < 2.5 ? 1 - d * .04 : .9 - (d - 2.5) * .24; if (k <= p) pts.push(`${lerp(x0, x1, k)},${lerp(y0, y1, clamp(v, .05, 1))}`); }
  if (pts.length > 1) s += `<polyline points="${pts.join(' ')}" fill="none" stroke="#8a86a0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (p > .45) s += `<g transform="translate(${lerp(x0, x1, 4.6 / 6)},${lerp(y0, y1, .4) - 50}) scale(${pop(t, u0 + DUR.u * .3, .3)})">${tag('SICK, FORGETFUL', 0, 0, '#ff7fb0', 18)}</g>`;
  if (mine) { const q = seg(t, at('v') - .2, at('v') + 1.2), pm = []; for (let i = 0; i <= 40; i++) { const k = i / 40 * 4 / 6; if (i / 40 <= q) pm.push(`${lerp(x0, x1, k)},${y1 + 6 + Math.sin(i * .9) * 4}`); }
    if (pm.length > 1) s += `<polyline points="${pm.join(' ')}" fill="none" stroke="#ff7a3d" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (q >= 1) s += `<g transform="translate(${lerp(x0, x1, 4 / 6)},${y1 + 6})">${person(Object.assign({}, HERO, { x: 0, y: 0, h: 90, mood: 'happy', look: 0 }), t)}</g>` + `<g transform="translate(${lerp(x0, x1, 4 / 6) + 140},${y1 - 40}) scale(${pop(t, at('v') + 1, .3)})">${tag('YOU: NIGHT 4', 0, 0, '#ffd23f', 20)}</g>`; }
  return s;
}
function sh_day3(t) { return { world: feelChart(t, false) }; }
function sh_night4(t) { return { world: feelChart(t, true) }; }
function sh_scared(t) { return { world: nightCity(t, { lampX: 520, lightX: 1180 }) + person(hero(t, 640, { mood: 'worried', look: -.3, lookY: .2, hands: [[-12, -54], [12, -54]] }), t) }; }
// ---------- sunrise ----------
function dawnSky(t, k) {    // k 0 night .. .5 grey .. 1 pink
  return nightSky(t, { moonY: 110 + k * 160 }) + `<rect x="-900" y="-700" width="3200" height="1500" fill="#8f93a8" opacity="${clamp(k * 2) * .7 * (1 - clamp(k * 2 - 1) * .6)}"/><rect x="-900" y="-700" width="3200" height="1500" fill="#ff9fb6" opacity="${clamp(k * 2 - 1) * .6}"/><circle cx="640" cy="${760 - k * 200}" r="${200}" fill="#ffd98a" opacity="${clamp(k * 2 - 1) * .7}" filter="url(#blur6)"/>`;
}
function sh_dawn(t) { const x0 = at('x'), k = seg(t, x0 - .3, x0 + DUR.x + .3); return { world: dawnSky(t, k) + skyline(t, { dreamA: 0 }) + roofFront(t) + `<rect x="-900" y="-700" width="3200" height="1500" fill="#0b0d2a" opacity="${.25 * (1 - k)}"/>`, screen: pacer(t, x0 - .2, 'WEDNESDAY', 30, 10, 30, 12, 2.6) }; }
// three windows close up: kitchen, bathroom, a dog waiting (inner drawn in world coords, clipped to the glass)
function bigWindow(x, y, on, inner) {
  const id = cid();
  let s = `<rect x="${x - 150}" y="${y - 130}" width="300" height="260" rx="10" fill="#f6efe2"/><rect x="${x - 134}" y="${y - 114}" width="268" height="228" fill="#1d2147"/>`;
  if (on > 0) s += `<g opacity="${on}"><rect x="${x - 134}" y="${y - 114}" width="268" height="228" fill="#ffe7a8"/><clipPath id="${id}"><rect x="${x - 134}" y="${y - 114}" width="268" height="228"/></clipPath><g clip-path="url(#${id})">${inner}</g></g>`;
  return s + `<path d="M${x},${y - 114} v228 M${x - 134},${y} h268" stroke="#f6efe2" stroke-width="8" opacity=".9"/><rect x="${x - 160}" y="${y + 124}" width="320" height="16" rx="5" fill="#e0d6c0"/>`;
}
function facade(t) {
  const on = [atw('y', 'kitchen') - .3, atw('y', 'bathroom') - .3, atw('y', 'A dog') - .3];
  let s = `<rect x="-600" y="-400" width="2600" height="1500" fill="#f3b8a0"/>`;
  for (let r = -400; r < 1100; r += 40) for (let c = -600 + ((r / 40) % 2) * 40; c < 2000; c += 80) s += `<rect x="${c + 2}" y="${r + 2}" width="76" height="36" rx="3" fill="#f7c6b0"/>`;
  const steam = [0, 1].map(i => `<path d="M${-190 + i * 14},${330 - ((t * 20 + i * 9) % 20)} q-6,-8 0,-16" stroke="#fff" stroke-width="4" fill="none"/>`).join('');
  const kit = `<rect x="-240" y="350" width="120" height="70" fill="#4fb5a5"/><rect x="-230" y="340" width="60" height="14" rx="5" fill="#5a5f73"/>` + steam + person(Object.assign({ x: -40, y: 470, h: 160, look: -1, lid: .5, hands: [[-19, -35], [12, -60]], hold: COFFEE }, MOM), t);
  const bath = `<rect x="330" y="200" width="80" height="100" rx="8" fill="#bfe3f0" stroke="#fff" stroke-width="6"/>` + person(Object.assign({ x: 270, y: 470, h: 160, look: 1, lid: .6, rot: Math.sin(t * 1.5) * 3 }, BOSS), t);
  const dx = 700 + Math.sin(t * 9) * 4;
  const dog = `<g transform="translate(${dx},${395}) scale(2.6)"><path d="M-14,-4 q-10,-8 -14,${-14 + Math.sin(t * 20) * 6}" stroke="#b5743e" stroke-width="4" stroke-linecap="round" fill="none"/><ellipse cx="0" cy="0" rx="16" ry="9" fill="#d08b4e"/><circle cx="16" cy="-9" r="8" fill="#d08b4e"/><path d="M13,-15 q-4,-6 1,-7 q2,4 2,7z" fill="#8a5428"/><circle cx="19" cy="-10" r="1.6" fill="#17151f"/><circle cx="24" cy="-7" r="1.7" fill="#17151f"/></g>`;
  const f = i => seg(t, on[i], on[i] + .6);
  return s + bigWindow(-100, 300, f(0), kit) + bigWindow(300, 300, f(1), bath) + bigWindow(700, 300, f(2), dog);
}
function sh_windows(t) { return { world: facade(t) }; }
function sh_waking(t) {
  const z0 = at('z');
  let w = dawnSky(t, 1) + skyline(t, { dreamA: 0 });
  for (const ww of SKY_WINS) if (!ww.lit && rnd(ww.seed + 3) < seg(t, z0 - 1, z0 + DUR.z)) w += `<rect x="${ww.x}" y="${ww.y}" width="26" height="34" rx="3" fill="#ffd98a"/>`;
  for (let i = 0; i < 6; i++) { const x = ((t * 60 + i * 210) % 1700) - 200, y = 160 + Math.sin(t * 2 + i) * 20 + i * 12, f = Math.sin(t * 12 + i) * 6; w += `<path d="M${x - 12},${y + f} Q${x - 6},${y - 4} ${x},${y} Q${x + 6},${y - 4} ${x + 12},${y + f}" stroke="#2b2f45" stroke-width="3" fill="none"/>`; }
  return { world: w + roofFront(t) };
}
function sh_never(t) {
  const a0 = at('aa'), k = seg(t, a0, a0 + DUR.aa);
  let w = dawnSky(t, 1) + skyline(t, { dreamA: 0 }) + roofFront(t) + person(hero(t, 640, { y: 600, mood: 'normal', look: -.2 }), t);
  const bar = `<g transform="translate(640,150)" filter="url(#ds)"><rect x="-420" y="-46" width="840" height="92" rx="22" fill="#1b1a2a" opacity=".9"/><rect x="-380" y="-8" width="${760 * k}" height="16" rx="8" fill="#ff7a3d"/>${label(-380, -18, 'MON 7:00 AM', 18, 700, '#fff', 'start')}${label(380, -18, 'THU 6:10 AM', 18, 700, '#ffd23f', 'end')}${label(0, 36, 'ONE LONG DAY', 18, 700, '#9b95b3')}</g>`;
  return { world: w, screen: bar };
}
function sh_bank32(t) { return { world: dawnSky(t, 1) + skyline(t, { dreamA: 0 }) + roofFront(t) + person(hero(t, 640, { y: 600, mood: 'normal', look: .4 }), t), bankBig: 1 }; }
function sh_chipsSad(t) {
  let w = dawnSky(t, 1) + skyline(t, { dreamA: 0 }) + roofFront(t);
  w += person(hero(t, 640, { y: 600, mood: 'worried', look: 0, lookY: .6, hands: [[-19, -35], [10, -50]], hold: CHIPS }), t);
  return { world: w };
}

// ---------- timeline ----------
MUS('soft', 'track:late_night_radio');
S(sh_nothing, { cam: [C(1.2, 820, 380), C(1.35, 840, 370)] }); Wt(.3); L('a', .3);
S(sh_out, { cam: [C(1.05, 640, 380), C(1.15, 700, 380)] }); X('thud', .3, { gain: .3 }); L('b', .35);
MUS('groove', 'track:late_night_radio');
S(sh_street, { cam: [C(1.0, 640, 340), C(1.1, 620, 340)] }); L('c', .35);
TL.shots.push({ a: atw('c', 'The traffic') - .1, f: sh_light, cam: [C(1.6, 520, 300), C(2.1, 760, 230)] });
TL.shots.push({ a: atw('c', 'A street') - .1, f: sh_sweeper, cam: [C(1.1, 760, 400), C(1.2, 720, 400)] });
S(sh_laundromat, { cam: [C(1.05, 640, 340), C(1.2, 600, 330)] }); L('d', .35);
S(sh_neon, { cam: [C(1.45, 400, 360), C(2.0, 800, 300)] }); X('buzz', 0, { gain: .25 }); L('e', .45);
S(sh_storeFront, { cam: [C(1.05, 620, 400), C(1.15, 640, 390)] }); L('f', .3);
S(sh_clerkDown, { cam: [C(1.9, 1000, 330), C(2.1, 1010, 335)] }); L('g', .3);
X('chime', atw('g', 'The door') - TL.cur, { gain: .5 });
TL.shots.push({ a: atw('g', 'The door') - .1, f: sh_enter, cam: [C(1.15, 820, 360), C(1.25, 840, 350)] });
S(sh_talk, { cam: [C(1.45, 890, 330), C(1.55, 890, 320)] }); L('h', .3); L('i', .3); L('j', .3); L('k', .4);
S(sh_chips, { cam: [C(1.4, 880, 360), C(1.55, 900, 350)] }); X('scrape', .5, { gain: .3 }); L('l', .3);
S(sh_countdown, { cam: [C(1.6, 960, 340), C(1.75, 980, 330)] }); L('m', .35);
S(sh_people, { cam: [C(1.05, 640, 370), C(1.15, 660, 360)] }); L('n', .3);
S(sh_driver, { cam: [C(1.5, 780, 360), C(1.65, 790, 350)] }); L('o', .3);
TL.shots.push({ a: atw('o', 'The kid') - .1, f: sh_papers, cam: [C(1.0, 640, 380), C(1.1, 620, 380)] });
TL.shots.push({ a: atw('o', 'The nurse') - .1, f: sh_nurse, cam: [C(1.25, 600, 400), C(1.75, 820, 360)] });
S(sh_bus, { cam: [C(1.3, 640, 380), C(1.45, 640, 370)] }); L('p', .3);
TL.shots.push({ a: atw('p', 'Same driver') - .1, f: sh_busDriver, cam: [C(1.15, 900, 370), C(1.3, 880, 360)] });
S(sh_people, { cam: [C(1.0, 640, 360), C(1.08, 640, 360)] }); L('q', .3);
S(sh_hanging, { cam: [C(1.25, 640, 400), C(1.35, 660, 400)] }); L('r', .3);
S(sh_fun, { cam: [C(1.3, 600, 380), C(1.45, 580, 370)] }); L('s', .45);
MUS('break', 'track:late_night_radio');
S(sh_strange, { cam: [C(1.4, 620, 380), C(1.6, 660, 370)] }); L('t', .35);
TL.shots.push({ a: atw('t', 'In 1964') - .15, f: sh_paper, cam: [C(1.05, 620, 320), C(1.3, 660, 300)] });
TL.shots.push({ a: atw('t', "That's eleven") - .1, f: sh_eleven, cam: [C(1.0, 640, 360), C(1.1, 640, 360)] });
S(sh_day3, { cam: [C(1.0, 640, 360), C(1.06, 600, 360)] }); L('u', .3);
S(sh_night4, { cam: [C(1.06, 600, 360), C(1.14, 620, 340)] }); L('v', .35);
S(sh_scared, { cam: [C(2.0, 640, 340), C(2.3, 640, 335)] }); L('w', .5);
MUS('soft', 'track:late_night_radio');
S(sh_dawn, { cam: [C(1.0, 640, 360), C(1.1, 640, 330)] }); L('x', .3);
S(sh_windows, { cam: [C(1.2, -100, 330), C(1.2, 100, 330)] }); L('y', .3);
TL.shots.push({ a: atw('y', "Somebody's bathroom") - .2, f: sh_windows, cam: [C(1.3, 280, 330), C(1.35, 420, 330)] });
TL.shots.push({ a: atw('y', 'A dog') - .1, f: sh_windows, cam: [C(1.6, 700, 320), C(1.75, 700, 320)] });
S(sh_waking, { cam: [C(1.0, 640, 340), C(1.1, 640, 330)] }); L('z', .3);
S(sh_never, { cam: [C(1.1, 640, 380), C(1.25, 640, 380)] }); L('aa', .35);
S(sh_bank32, { cam: [C(1.25, 640, 400), C(1.35, 640, 400)] }); X('coin', .2, { gain: .5 }); L('ab', .3);
S(sh_chipsSad, { cam: [C(1.9, 640, 380), C(2.1, 640, 375)] }); L('ac', .8);
MUS('stop', 'track:late_night_radio');
CH.fadeIn = .3; CH.fadeOut = .5;
END(.2);

// ---------- data that needs line times ----------
BANK = [[at('a') - .5, 26], [at('x'), 31], [at('ab') - .2, 31], [at('ab') + .4, 32]];
const F2A = atw('t', 'In 1964') - .15, F2B = atw('t', "That's eleven") - .1;
CH.overlay = t => {
  let s = '';
  const sh = TL.shots.find(x => t >= x.a && t < x.b) || {};
  if (![sh_eleven, sh_day3, sh_night4, sh_paper].includes(sh.f)) { const big = sh.f === sh_bank32 ? 1 : 0; s += bankCorner(t, { k: big ? ioc(seg(t, at('ab') + .6, at('ac'))) : 1, bx: 640, by: 130 }); }
  return s;
};
