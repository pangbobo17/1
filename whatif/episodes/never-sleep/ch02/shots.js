// EP3 ch02 — TUESDAY: the list, the perfect night, nobody to tell
// RULE: anything that spans several shots is timed off a line (t - at(key)), never the shot-local `lt`.
CH.drift = 12;
const HX = 960;                                           // you at the fridge
const NOTES = [['212', 'EMAILS'], ['ALL THE', 'LAUNDRY'], ['BUILD', 'SHELF'], ['LEARN', 'GUITAR'], ['READ', '3 BOOKS'], ['COOK 7', 'DINNERS']];
const NOTE_XY = [[1152, 222], [1240, 232], [1150, 318], [1238, 330], [1154, 418], [1240, 428]];
const NOTE_W = noteW(['DINNERS'], 22);
let NOTE_T = [];                                          // filled after the timeline
let TICKS = [];                                           // [label, time] for the to-do card
function fridgeNotes(t, ticked = 0) {
  let s = '';
  NOTES.forEach((l, i) => { const k = pop(t, NOTE_T[i], .25); if (!k) return; const [x, y] = NOTE_XY[i]; s += stickyFit(x, y, l, k * .58, (i % 2 ? 5 : -4) + Math.sin(t * 2 + i) * 1.2, NOTE_W, 22);
    if (ticked > i) s += `<path transform="translate(${x + 22},${y + 8}) scale(${pop(t, at('t') + i * .12, .2)})" d="M-14,0 l9,10 l18,-24" stroke="#2ecc71" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; });
  return s;
}
function slapHand(t, i) { return t >= NOTE_T[i] - .15 && t < NOTE_T[i] + .25; }
function atFridge(t, o = {}) {
  const writing = NOTE_T.some((n, i) => slapHand(t, i));
  const h = hero(t, HX, Object.assign({ look: 1, mood: 'happy', hands: writing ? [[-19, -36], [34, -70]] : [[-19, -36], [22, -50]], hold: writing ? '' : `<rect x="-3" y="-14" width="6" height="16" rx="2" fill="#ff7a3d"/>` }, o));
  return kitchenNight(t) + fridgeNotes(t, o.ticked || 0) + person(h, t);
}
function sh_ready(t) { return { world: atFridge(t, { mood: 'normal', hands: [[-21, -40], [21, -40]] }), screen: pacer(t, at('a') - .2, 'TUESDAY', 23, 0, 23, 2, 3.4) }; }
function sh_list(t) { return { world: atFridge(t) }; }
// scroll of paper unrolling down to the floor ("a long one")
function sh_scroll(t) {
  const b0 = atw('b', 'A long'), k = ioc(seg(t, b0 - .3, b0 + .9));
  let w = atFridge(t, { hands: [[-19, -36], [30, -60]] });
  w += `<rect x="${HX + 70}" y="${300}" width="70" height="${10 + k * 290}" fill="#fff8e6" stroke="#e0d6c0" stroke-width="2"/>`;
  for (let i = 0; i < 14; i++) if (300 + 20 + i * 20 < 300 + k * 290) w += `<rect x="${HX + 80}" y="${316 + i * 20}" width="${30 + rnd(i) * 20}" height="5" rx="2" fill="#9b95b3"/>`;
  w += `<ellipse cx="${HX + 105}" cy="${300 + 10 + k * 290}" rx="40" ry="12" fill="#fff8e6" stroke="#e0d6c0" stroke-width="2"/>`;
  return { world: w };
}
// cut-aways while the list is read: the box since spring, the guitar and the books
function flatBox(x, y, s, t) {      // upright flat-pack box, front face: bookshelf picture, BOOKSHELF, SOME ASSEMBLY REQUIRED; dust + cobweb
  let g = `<g transform="translate(${x},${y}) scale(${s})"><path d="M-150,-210 L-120,-240 L170,-240 L140,-210Z" fill="#d9b07a"/><path d="M140,-210 L170,-240 L170,10 L140,40Z" fill="#b88d58"/>`;
  g += `<rect x="-150" y="-210" width="290" height="250" fill="#c9a06a" stroke="#a8814d" stroke-width="4"/>`;
  g += `<g transform="translate(-60,-80)"><rect x="-40" y="-90" width="10" height="150" fill="#fff"/><rect x="30" y="-90" width="10" height="150" fill="#fff"/>${[0, 1, 2, 3].map(k => `<rect x="-40" y="${-90 + k * 48}" width="80" height="8" fill="#fff"/>`).join('')}<rect x="-26" y="-74" width="10" height="30" fill="#ff7a3d"/><rect x="-12" y="-70" width="10" height="26" fill="#4ecdc4"/><rect x="-24" y="-24" width="12" height="28" fill="#ffd23f"/></g>`;
  g += label(55, -150, 'BOOKSHELF', 28, 700, '#6b4a36') + label(55, -118, 'SOME ASSEMBLY', 15, 700, '#8a6440') + label(55, -100, 'REQUIRED', 15, 700, '#8a6440');
  g += '' ;
  for (let i = 0; i < 26; i++) g += `<circle cx="${-140 + rnd(i + 40) * 300}" cy="${-236 + rnd(i + 60) * 22}" r="${1.5 + rnd(i) * 2}" fill="#f3e6cf" opacity=".8"/>`;   // dust on the top
  g += `<path d="M140,-210 L110,-210 M140,-210 L140,-180 M140,-210 L118,-188 M114,-210 Q122,-198 140,-196 M140,-186 Q128,-190 124,-208" stroke="#f4f1ea" stroke-width="1.6" fill="none" opacity=".9"/>`;   // cobweb in the corner
  return g + '</g>';
}
function sh_box(t) {
  let w = aptNight(t) + `<rect x="-400" y="-300" width="2100" height="1300" fill="#120f35" opacity=".15"/>` + flatBox(560, 560, 1.15, t);
  w += stickyFit(720, 400, ['SINCE', 'SPRING'], pop(t, atw('c', 'since spring'), .3) * .75, -8);
  w += person(hero(t, 880, { look: -1, lookY: .2, mood: 'normal', hands: [[-19, -35], [-30, -60]] }), t);
  const lf = (t * 40) % 260; w += `<g transform="translate(${720 - lf * .3},${180 + lf}) rotate(${t * 80})"><path d="M0,-8 Q8,0 0,8 Q-8,0 0,-8Z" fill="#7fd385"/></g>`;
  return { world: w + motes(t, 50, 380, 150, 600, 450) };
}
function sh_guitarBooks(t) {
  let w = aptNight(t);
  w += `<g transform="translate(560,600)"><path d="M-18,0 L0,-40 L18,0" stroke="#2b2f45" stroke-width="5" fill="none"/><g transform="translate(0,-120) rotate(-6) scale(4)">${GUITAR.replace('rotate(-28)', 'rotate(-90)')}</g></g>`;
  w += `<rect x="760" y="470" width="150" height="130" rx="8" fill="#8a5a3c"/><rect x="752" y="462" width="166" height="14" rx="5" fill="#a0703f"/>`;
  ['#ff7a3d', '#4ecdc4', '#b9a3e3'].forEach((c, i) => { w += `<rect x="${785 - i * 4}" y="${440 - i * 22}" width="110" height="20" rx="4" fill="${c}"/>`; });
  w += stickyFit(560, 330, ['LEARN', 'ME'], pop(t, atw('c', 'Learn'), .3) * .7, 6) + stickyFit(840, 360, ['READ', 'US'], pop(t, atw('c', 'Read'), .3) * .7, -5);
  return { world: w + dark(.12) + motes(t, 40, 300, 150, 900, 450) };
}
function sh_listAll(t) { return { world: atFridge(t) }; }
// "Normal people do this in a month. You have until seven."
function sh_month(t) {
  const d0 = at('d');
  let w = kitchenNight(t) + fridgeNotes(t) + person(hero(t, HX, { look: -.6, lookY: -.4, arms: 'point', mood: 'normal' }), t);
  const flip = Math.floor((t - d0) * 8);
  const cal = `<g transform="translate(420,250) rotate(-4)" filter="url(#ds)"><rect x="-90" y="-80" width="180" height="170" rx="12" fill="#fff"/><rect x="-90" y="-80" width="180" height="46" rx="12" fill="#ff5a5a"/>${label(0, -48, ['JUN', 'JUL', 'AUG', 'SEP'][flip % 4], 26, 700, '#fff')}${label(0, 40, String(1 + (flip * 7) % 30), 60, 700, '#1b1a2a')}</g>`;
  const ck = `<g transform="translate(820,230)" filter="url(#ds)"><circle r="70" fill="#fff"/><circle r="70" fill="none" stroke="#1b1a2a" stroke-width="8"/><path d="M0,0 L0,-40" stroke="#1b1a2a" stroke-width="7" stroke-linecap="round" transform="rotate(${-150 + (t - d0) * 3})"/><path d="M0,0 L0,-56" stroke="#ff5a5a" stroke-width="4" stroke-linecap="round" transform="rotate(${(t - d0) * 90})"/><circle r="6" fill="#1b1a2a"/></g>`;
  const k1 = pop(t, d0 + .1, .35), k2 = pop(t, atw('d', 'You have'), .35);
  return { world: w, screen: `<g opacity="${clamp(k1)}">${cal}</g><g transform="translate(420,360) scale(${k1})">${tag('NORMAL PEOPLE: 1 MONTH', 0, 0, '#fff', 22)}</g><g opacity="${clamp(k2)}">${ck}</g><g transform="translate(820,348) scale(${k2})">${tag('YOU: UNTIL 7 AM', 0, 0, '#ffd23f', 22)}</g>` };
}
// emails
function laptopTable(x, y) { return `<rect x="${x - 170}" y="${y}" width="340" height="16" rx="6" fill="#a8714d"/><rect x="${x - 150}" y="${y + 16}" width="12" height="${600 - y - 16}" fill="#8a5a3c"/><rect x="${x + 138}" y="${y + 16}" width="12" height="${600 - y - 16}" fill="#8a5a3c"/>`; }
function laptop(x, y, inner, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-80,0 L80,0 L92,10 L-92,10Z" fill="#9aa0ad"/><rect x="-70" y="-100" width="140" height="100" rx="8" fill="#2b2f45"/><rect x="-62" y="-92" width="124" height="84" rx="4" fill="#f7fbff"/>${inner}</g>`; }
function sh_emails(t) {
  const e0 = at('e'), n = Math.max(0, Math.round(212 * (1 - seg(t, e0 + .2, atw('e', 'answered') + .3))));
  let inner = `<rect x="-62" y="-92" width="124" height="18" fill="#4a90e2"/>` + label(-56, -79, 'INBOX', 11, 700, '#fff', 'start') + label(56, -79, String(n), 12, 700, n ? '#ffd23f' : '#7dffb0', 'end');
  for (let i = 0; i < 4; i++) { const y = -66 + i * 15 - ((t * 60) % 15); inner += `<rect x="-56" y="${y}" width="${n ? 100 : 0}" height="10" rx="2" fill="#dfe8f3"/>`; }
  if (!n) inner += label(0, -30, 'ALL DONE', 16, 700, '#2ecc71');
  let w = kitchenNight(t, { dark: .22 }) + laptopTable(640, 470) + laptop(640, 470, inner, 1.2);
  const typing = Math.sin(t * 30) * 3;
  w += person(hero(t, 820, { look: -1, lookY: .4, mood: 'normal', hands: [[-34 + typing, -48], [-20 - typing, -46]] }), t);
  return { world: w, screen: pacer(t, e0 - .2, 'TUESDAY', 24, 55, 24, 58, 3.2) };
}
// laundry: washer drum spinning, folded stack growing, socks finding partners
function sh_laundry(t) {
  const l0 = atw('e', 'Then laundry'), k = seg(t, l0, at('e') + DUR.e);
  let w = `<rect x="-400" y="-300" width="2100" height="900" fill="#cfe0e8"/>`; for (let x = -400; x < 1700; x += 60) w += `<rect x="${x}" y="-300" width="2" height="900" fill="#b8ccd6"/>`;
  w += `<rect x="-400" y="600" width="2100" height="400" fill="#9fb3bf"/>`;
  w += `<rect x="240" y="330" width="240" height="270" rx="16" fill="#f4f6f8"/><rect x="240" y="330" width="240" height="50" rx="16" fill="#dfe5eb"/><circle cx="360" cy="480" r="80" fill="#b8c4cc"/><circle cx="360" cy="480" r="64" fill="#5b7fd6"/>`;
  for (let i = 0; i < 5; i++) { const a = t * 520 + i * 72; w += `<circle cx="${360 + Math.cos(a * Math.PI / 180) * 36}" cy="${480 + Math.sin(a * Math.PI / 180) * 36}" r="16" fill="${['#ff7a3d', '#ffd23f', '#4ecdc4', '#ff7fb0', '#fff'][i]}"/>`; }
  w += `<circle cx="360" cy="480" r="64" fill="#fff" opacity=".2"/>`;
  const n = Math.floor(k * 12);
  for (let i = 0; i < n; i++) w += `<rect x="${700 - (i % 2) * 6}" y="${582 - i * 16}" width="150" height="16" rx="5" fill="${['#ff7a3d', '#4ecdc4', '#ffd23f', '#b9a3e3', '#ff7fb0', '#5dbb63'][i % 6]}"/>`;
  // two socks flying together
  const sk = ioc(seg(t, atw('e', 'Every sock'), atw('e', 'Every sock') + .7)), sock = (x, y, r, c) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M-8,-30 h16 v30 q0,10 -10,10 h-16 q-6,0 -6,-6 q0,-6 6,-6 h10z" fill="${c}"/><rect x="-8" y="-30" width="16" height="6" fill="#fff"/></g>`;
  w += sock(lerp(560, 960, sk), 300, lerp(-40, 0, sk), '#ff7fb0') + sock(lerp(1180, 990, sk), 300, lerp(40, 0, sk), '#ff7fb0');
  if (sk >= 1) w += `<path d="M975,260 l0,-20 M955,268 l-14,-14 M995,268 l14,-14" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>`;
  w += person(hero(t, 1060, { look: -1, mood: sk >= 1 ? 'happy' : 'normal', hands: [[-30, -50], [-12, -48]] }), t);
  return { world: w };
}
// bookshelf: the instructions (one picture is wrong), the build, the bonus screw
function sh_instr(t) {
  const f0 = at('f');
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#2a2a4a"/>`;
  let p = `<g transform="translate(640,340) rotate(${-2 + Math.sin(t) * 1.5})" filter="url(#ds)"><rect x="-330" y="-230" width="660" height="460" rx="10" fill="#fff"/>`;
  const panel = (x, y, i, wrong) => { let g = `<rect x="${x - 140}" y="${y - 95}" width="280" height="190" rx="8" fill="#f4f1ea" stroke="#c9c2b4" stroke-width="3"/>${label(x - 120, y - 66, String(i), 24, 700, '#1b1a2a', 'start')}`;
    g += `<g transform="translate(${x},${y + 10}) ${wrong ? 'rotate(180)' : ''}"><rect x="-60" y="-60" width="10" height="110" fill="#c48f62"/><rect x="50" y="-60" width="10" height="110" fill="#c48f62"/>${[0, 1, 2].slice(0, i).map(j => `<rect x="-60" y="${40 - j * 45}" width="120" height="9" fill="#a0703f"/>`).join('')}<path d="M-30,-70 l20,0 l-6,-8 m6,8 l-6,8" stroke="#1b1a2a" stroke-width="3" fill="none"/></g>`;
    return g; };
  p += panel(-160, -110, 1) + panel(160, -110, 2) + panel(-160, 110, 3, true) + panel(160, 110, 4);
  const wk = pop(t, atw('f', 'one of the pictures'), .3);
  p += `<g transform="translate(-160,110) scale(${wk})"><circle r="100" fill="none" stroke="#ff3b5c" stroke-width="8"/>${label(110, -70, '?!', 60, 700, '#ff3b5c')}</g></g>`;
  return { world: s + p, noGrade: false };
}
function sh_build(t) {
  const k = seg(t, atw('f', 'You build'), atw('f', 'There'));
  let w = aptNight(t, { shelf: k, box: k < .2 });
  const hit = Math.sin(t * 16);
  w += person(hero(t, 640, { look: 1, mood: 'normal', hands: [[-19, -36], [30, -70 + hit * 8]], hold: `<rect x="-2" y="-14" width="4" height="18" rx="2" fill="#9aa0ad"/><rect x="-6" y="2" width="12" height="10" rx="3" fill="#ff7a3d"/>` }), t);
  for (let i = 0; i < 6; i++) { const lt = (t * 1.6 + i * .17) % 1; w += `<circle cx="${800 + Math.cos(i * 1.7) * lt * 60}" cy="${400 - lt * 50 + i * 20}" r="${5 * (1 - lt)}" fill="#ffd23f"/>`; }
  return { world: w + dark(.1) };
}
function sh_screw(t) {
  const s0 = atw('f', 'one screw'), b0 = atw('f', 'You decide');
  let w = aptNight(t, { shelf: 1 }) + dark(.12);
  w += person(hero(t, 640, { look: .2, lookY: .2, mood: t > b0 ? 'happy' : 'normal', hands: [[-19, -36], [22, -74]], hold: `<g transform="rotate(${Math.sin(t * 3) * 10})"><rect x="-2" y="-10" width="4" height="14" fill="#c9ced8"/><rect x="-6" y="-14" width="12" height="5" rx="2" fill="#c9ced8"/></g>` }), t);
  const sp = pop(t, s0, .3);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + t * 2; w += `<path transform="translate(${704 + Math.cos(a) * 34},${384 + Math.sin(a) * 34}) scale(${sp * .7})" d="M0,-6 Q1,-1 6,0 Q1,1 0,6 Q-1,1 -6,0 Q-1,-1 0,-6Z" fill="#fff6a8"/>`; }
  return { world: w, screen: `<g transform="translate(640,150) scale(${pop(t, b0, .35)}) rotate(-4)">${tag('BONUS SCREW', 0, 0, '#ffd23f', 34)}</g>` };
}
// FACT 1: dolphin & whale, one eye closed each
function dolphin(x, y, s, t, o = {}) {
  const sw = Math.sin(t * 3 + x) * 6;
  return `<g transform="translate(${x},${y}) scale(${s}) rotate(${o.rot || 0})"><path d="M-70,0 Q-60,-34 10,-30 Q60,-26 78,-6 Q90,0 100,2 Q86,8 72,8 Q40,26 -20,20 Q-60,16 -70,0Z" fill="#7fa8d8"/><path d="M-60,8 Q0,22 70,8 Q30,22 -20,20Z" fill="#cfe0ff"/><path d="M0,-28 Q10,-58 26,-30Z" fill="#6d95c6"/><path d="M-68,0 Q-92,${-18 + sw} -100,${-30 + sw} Q-92,${-2 + sw} -104,${18 + sw} Q-86,${8 + sw} -68,4Z" fill="#6d95c6"/><path d="M66,-10 q6,4 12,0" stroke="#17151f" stroke-width="3" fill="none" stroke-linecap="round"/>${o.zz ? label(90, -40 - ((t * 20) % 20), 'z', 22, 700, '#fff').replace('<text', `<text opacity="${1 - ((t * 20) % 20) / 20}"`) : ''}</g>`;
}
function whaleBig(x, y, s, t) {
  const tl = Math.sin(t * 1.4) * 8;
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M150,-10 Q205,${-20 + tl} 230,${-48 + tl} Q215,${-8 + tl * .5} 238,${18 + tl} Q200,${8 + tl * .6} 150,18Z" fill="#3e5f9e"/><path d="M-170,0 Q-170,-80 -40,-86 Q120,-90 160,-6 Q150,40 40,52 Q-160,60 -170,0Z" fill="#3e5f9e"/><path d="M-160,18 Q-60,58 120,30 Q60,58 -60,56 Q-150,48 -160,18Z" fill="#a9c4f0"/><path d="M-144,-18 q8,6 16,0" stroke="#17151f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-60,30 q20,30 50,28" stroke="#3e5f9e" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;
}
function sea(t, surf = 0) {
  let s = `<rect x="-600" y="-400" width="2500" height="1600" fill="#1f5f9a"/><rect x="-600" y="-400" width="2500" height="${400 + 60 - surf}" fill="#9fd3ff" opacity="${surf > 0 ? 1 : 0}"/>`;
  s += `<rect x="-600" y="${60 - surf}" width="2500" height="1400" fill="#2a72b0"/>`;
  for (let i = 0; i < 9; i++) { const x = (rnd(i) * 1700 + t * 140) % 1700 - 200; s += `<path d="M${x},-200 L${x + 70},-200 L${x + 270},900 L${x + 160},900Z" fill="#fff" opacity=".13"/>`; }
  for (let i = 0; i < 50; i++) { const x = rnd(i + 3) * 1400 - 60, y = (700 - ((t * (30 + rnd(i) * 40) + rnd(i + 9) * 800) % 800)); s += `<circle cx="${x}" cy="${y}" r="${3 + rnd(i + 5) * 5}" fill="none" stroke="#cfe4ff" stroke-width="2" opacity=".6"/>`; }
  s += `<path d="M-600,560 Q0,520 600,570 T1900,560 L1900,1200 L-600,1200Z" fill="#e9d6a8"/>`;
  return s;
}
function sh_sea(t, lt, sh) {
  const wx = 820 + Math.sin(t * .5) * 30, dx = 380 + Math.sin(t * .7) * 40, b0 = atw('g', 'Dolphins') - .1;
  let w = sea(t) + whaleBig(wx, 250, 1.1, t) + dolphin(dx, 420, 1.3, t, { zz: true });
  const bk = pop(t, b0, .4);
  if (bk) w += `<g transform="translate(${wx - 20},${120}) scale(${bk})">${BRAIN(1.5, t)}</g><g transform="translate(${dx + 60},${300}) scale(${bk})">${BRAIN(1.2, t)}</g>`;
  w += factTag(330, 130, t, b0 + .3, 'HALF', 'rest one half of the brain at a time', 'Smithsonian Magazine; UT Marine Science Institute', '#4a90e2');
  return { world: w };
}
function sh_breathe(t) {
  const g0 = atw('g', 'The other half'), k = ioc(seg(t, g0, g0 + 2.2));
  let w = sea(t, 0) + `<rect x="-600" y="-400" width="2500" height="${400 + 60}" fill="#9fd3ff"/><circle cx="1050" cy="-20" r="60" fill="#fff3a8"/>`;
  w += `<path d="M-600,60 Q-300,${48 + Math.sin(t * 2) * 6} 0,60 T600,60 T1200,60 T1800,60 L1800,80 L-600,80Z" fill="#2a72b0"/>`;
  const hop = t > g0 + 2.2 ? Math.abs(Math.sin((t - g0 - 2.2) * 1.6)) * 110 : 0;
  const y = lerp(380, 70, k) - hop;
  w += dolphin(560 + hop * .8, y, 1.4, t, { rot: lerp(-30, -5, k) - hop * .15 });
  if (k > .95) for (let i = 0; i < 7; i++) { const lt = (t * 1.5 + i * .14) % 1; w += `<circle cx="${640 + Math.cos(i) * lt * 40}" cy="${10 - lt * 90}" r="${7 * (1 - lt)}" fill="#cfe4ff"/>`; }
  // half-brain badge
  const bk = pop(t, at('h') - .2, .35);
  if (bk) w += `<g transform="translate(560,${y - 120}) scale(${bk})" filter="url(#ds)"><circle r="44" fill="#1b1a2a"/><path d="M0,-28 Q-30,-28 -30,0 Q-30,28 0,28Z" fill="#6d7cc4"/><path d="M0,-28 Q30,-28 30,0 Q30,28 0,28Z" fill="#ffd23f"/>${label(-15, 8, 'z', 20, 700, '#fff')}${label(15, 8, '!', 22, 700, '#1b1a2a')}</g>`;
  return { world: w };
}
// you, wide awake at 3:30 with the guitar
function couch(x) { return `<rect x="${x - 200}" y="470" width="400" height="130" rx="26" fill="#5b7fb5"/><rect x="${x - 220}" y="430" width="60" height="170" rx="26" fill="#4c6da0"/><rect x="${x + 160}" y="430" width="60" height="170" rx="26" fill="#4c6da0"/><rect x="${x - 200}" y="400" width="400" height="80" rx="26" fill="#4c6da0"/>`; }
function playing(t, o = {}) {
  const strum = Math.sin(t * (o.fast ? 14 : 8)) * 5;
  let w = aptNight(t, { shelf: 1 }) + laptopTable(330, 470) + laptop(330, 470, o.screen || '', 1.1) + couch(760);
  w += person(hero(t, 760, Object.assign({ y: 540, look: -.4, lookY: .2, hands: [[-6, -48], [12 + strum, -44]], hold: o.noGuitar ? '' : GUITAR }, o.hero || {})), t);
  w += `<rect x="560" y="468" width="400" height="132" rx="22" fill="#5b7fb5"/><rect x="560" y="468" width="400" height="14" rx="7" fill="#6d8fc4"/>`;   // seat front hides the legs: sitting
  return w + dark(.12);
}
function chordScreen(t) { let s = `<rect x="-62" y="-92" width="124" height="84" fill="#1b1a2a"/>`; for (let i = 0; i < 6; i++) s += `<path d="M${-40 + i * 16},-80 v60" stroke="#fff" stroke-width="1.5"/>`; for (let j = 0; j < 4; j++) s += `<path d="M-40,${-80 + j * 15} h80" stroke="#fff" stroke-width="1"/>`; s += `<circle cx="${-24 + (Math.floor(t * 1.2) % 3) * 16}" cy="-58" r="5" fill="#ff7a3d"/><circle cx="8" cy="-44" r="5" fill="#ff7a3d"/>`; return s; }
function sh_half(t) { return { world: playing(t, { screen: chordScreen(t), hero: { mood: 'shock', look: 0, lookY: -.2 } }) }; }
function sh_guitar(t) {
  const i0 = at('i'), hurt = t > atw('i', 'your fingers') && t < atw('i', 'By four');
  let w = playing(t, { screen: chordScreen(t), hero: { mood: hurt ? 'squint' : 'normal', sweat: hurt } });
  if (hurt) for (let i = 0; i < 4; i++) { const a = i * 1.4 + t * 6; w += `<path d="M${800 + Math.cos(a) * 30},${420 + Math.sin(a) * 20} l${Math.cos(a) * 14},${Math.sin(a) * 14}" stroke="#ff3b5c" stroke-width="4" stroke-linecap="round"/>`; }
  return { world: w, screen: pacer(t, i0 - .2, 'TUESDAY', 27, 30, 27, 33, 3.0) };
}
function sh_song(t) {
  let w = playing(t, { fast: true, screen: chordScreen(t), hero: { mood: 'happy' } });
  for (let i = 0; i < 8; i++) { const lt = (t * .7 + i * .125) % 1; w += NOTE(820 + i * 18 + lt * 120 + Math.sin(t * 5 + i) * 14 * (i % 3 === 0 ? 2 : 1), 420 - lt * 280, 1.1 * (1 - lt * .3), i % 3 === 0 ? '#ff7fb0' : '#ffd23f').replace('<g ', `<g opacity="${1 - lt}" `); }
  return { world: w, screen: pacer(t, atw('i', 'By four') - .1, 'TUESDAY', 28, 0, 28, 1, 2.6) };
}
// the moment you want to tell somebody
function sh_tell(t) {
  const j0 = at('j');
  let w = aptNight(t, { shelf: 1 }) + couch(760) + person(hero(t, 600, { look: Math.sin(t * 3) * 1, mood: 'shock', hands: [[-28, -90], [28, -90]] }), t) + dark(.1);
  return { world: w, screen: `<g transform="translate(600,150) scale(${pop(t, j0 + .2, .3)})">${label(0, 0, '!', 90, 700, '#ffd23f')}</g>` };
}
function sh_contacts(t) {
  const k0 = at('k'), p = ioc(seg(t, atw('k', 'scroll') - .2, k0 + DUR.k));
  return { world: aptNight(t, { shelf: 1 }) + dark(.45), screen: phone(640, 380 + Math.sin(t * 1.3) * 6, 1.1, contactsScreen(t, p), { rot: Math.sin(t * .9) * 2 }) };
}
function sh_asleep(t) { return { world: building(t, { offAt: () => -1 }) }; }
let MOMCHAT = [];
function sh_send(t) { return { world: aptNight(t, { shelf: 1 }) + dark(.45), screen: phone(640, 390 + Math.sin(t * 1.3) * 6, 1.1, chatScreen(t, { title: 'Mom', msgs: MOMCHAT }), { bg: '#f2f0f7' }) }; }
function sh_delivered(t) { return { world: aptNight(t, { shelf: 1 }) + dark(.45), screen: phone(640, -200, 2.3, chatScreen(t, { title: 'Mom', msgs: MOMCHAT }), { bg: '#f2f0f7' }) }; }
function sh_fine(t) { return { world: aptNight(t, { shelf: 1 }) + couch(760) + person(hero(t, 600, { look: .6, mood: 'normal', arms: 'phone' }), t) + dark(.1) }; }
function sh_lessFun(t) {
  let w = playing(t, { screen: '', hero: { mood: 'normal', look: -.8, lookY: .5 } });
  w += `<rect x="300" y="458" width="40" height="10" rx="3" fill="#2b2f45"/>`;   // phone face down on the table
  for (let i = 0; i < 3; i++) { const lt = (t * .45 + i * .33) % 1; w += NOTE(830 + lt * 50, 430 + lt * 120, .9, '#8f8aa8').replace('<g ', `<g opacity="${.8 * (1 - lt)}" `); }
  return { world: w + motes(t, 40, 400, 150, 800, 450) };
}
// 6:30 AM: books read, dinners cooked
function sh_done(t) {
  const q0 = at('q');
  let w = kitchenNight(t, { dark: .05 }) + `<rect x="760" y="140" width="300" height="230" fill="#ffb37a" opacity=".55"/>`;
  w += `<rect x="1110" y="150" width="170" height="450" rx="18" fill="#fff8e6"/><rect x="1122" y="160" width="146" height="430" rx="10" fill="#f4f1ea"/>`;   // fridge open
  for (let i = 0; i < 7; i++) { const k = pop(t, atw('q', 'cooked') + i * .1, .25); w += `<g transform="translate(${1160 + (i % 2) * 70},${560 - Math.floor(i / 2) * 46}) scale(${k})"><rect x="-30" y="-18" width="60" height="36" rx="6" fill="#cfe7ff" opacity=".9"/><rect x="-30" y="-18" width="60" height="9" rx="4" fill="#4ecdc4"/><circle cx="0" cy="6" r="8" fill="${['#ff7a3d', '#5dbb63', '#ffd23f'][i % 3]}"/></g>`; }
  w += `<rect x="880" y="500" width="120" height="100" rx="8" fill="#8a5a3c"/><rect x="872" y="492" width="136" height="14" rx="5" fill="#a0703f"/>`;
  ['#ff7a3d', '#4ecdc4', '#b9a3e3'].forEach((c, i) => { const k = pop(t, atw('q', 'read') + i * .12, .25); w += `<rect x="${885 + i * 3}" y="${468 - i * 24}" width="${110 * k}" height="22" rx="4" fill="${c}"/>`; });
  w += person(hero(t, 700, { look: 1, mood: 'happy', arms: 'hips' }), t);
  return { world: w, screen: pacer(t, q0 - .2, 'TUESDAY', 30, 30, 30, 33, 3.0) };
}
function sh_alone(t) {
  let w = aptNight(t, { shelf: 1 }).replace('fill="#1d2147"', 'fill="#ffb37a"') + sunRays(t);
  w += couch(760) + person(hero(t, 420, { look: 0, mood: 'normal', hands: DOWN }), t);
  return { world: w };
}
// 7:00 alarm, off before the second ring
function sh_alarm7(t) {
  const s0 = at('s'), ring = t < atw('s', 'You turn') + .25;
  const h = hero(t, 560, { look: -1, mood: 'happy', hands: ring && t < atw('s', 'You turn') ? [[-19, -35], [19, -35]] : [[-46, -30], [19, -35]] });
  let w = bedroom3(t, { day: true }) + sunRays(t) + person(h, t);
  w += deskClock(360, 440, '7:00', { ring, t });
  return { world: w, screen: pacer(t, s0 - .1, 'WEDNESDAY', 7, 0, 7, 1, 3.0) };
}
function sh_ticked(t) { return { world: kitchen(t) + `<rect x="1110" y="150" width="170" height="450" rx="18" fill="#e9eef2"/><rect x="1110" y="290" width="170" height="6" fill="#c9d2d9"/>` + fridgeNotes(t, 6) }; }
// hallway: the neighbor shuffles out
function sh_hall(t) {
  const u0 = at('u'), nx = lerp(250, 470, seg(t, u0, u0 + DUR.u + 1));
  let w = hallway(t);
  w += person(Object.assign({ x: nx, y: 600, h: 280, walk: (t - u0) * 3, lid: .65, rot: 4, look: .4, lookY: .4, hold: COFFEE, hands: [[-19, -35], [12, -62]] }, NEIGHBOR, { sticks: false, band: '#8d99ae' }), t);
  for (let i = 0; i < 5; i++) w += `<circle cx="${nx - 14 + i * 7}" cy="${600 - 280 * 1.02 - Math.abs(Math.sin(i * 2.3)) * 12}" r="5" fill="#3b2a20"/>`;   // messy hair tufts
  w += person(hero(t, 880, { look: -1, mood: 'happy', hands: DOWN }), t);
  return { world: w };
}
function sh_vacation(t) {
  let w = hallway(t) + person(hero(t, 880, { look: -.3, mood: 'happy', arms: 'hips' }), t);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + t * 1.5, r = 120 + Math.sin(t * 3 + i) * 10; w += `<path transform="translate(${880 + Math.cos(a) * r},${400 + Math.sin(a) * r * .9}) scale(${.8 + .3 * Math.sin(t * 4 + i)})" d="M0,-9 Q1.5,-1.5 9,0 Q1.5,1.5 0,9 Q-1.5,1.5 -9,0 Q-1.5,-1.5 0,-9Z" fill="#fff6a8"/>`; }
  return { world: w };
}
function sh_bank24(t) {
  const w0 = at('w'), k = ioc(seg(t, w0 + DUR.w * .7, w0 + DUR.w + .2));
  return { world: hallway(t) + person(hero(t, 880, { look: -.3, mood: 'happy', hands: [[-30, -96 + Math.sin(t * 12) * 3], [30, -96 + Math.cos(t * 12) * 3]] }), t), screen: `<rect width="${W}" height="${H}" fill="#0b0d2a" opacity="${.35 * (1 - k) * pop(t, w0, .3)}"/>`, bankBig: 1 - k };
}
let MOMCHAT2 = [];
function sh_thumb(t) { return { world: office(t) + officeFront(t) + dark(.05), screen: phone(640, 380 + Math.sin(t * 1.3) * 6, 1.1, chatScreen(t, { title: 'Mom', msgs: MOMCHAT2 }), { bg: '#f2f0f7' }) + pacer(t, at('x') - .2, 'WEDNESDAY', 8, 15, 8, 16, 2.6) }; }
function sh_waited(t) {
  let w = office(t) + person(hero(t, 640, { look: 0, lookY: .7, mood: 'normal', arms: 'phone' }), t);
  return { world: w, screen: `<g transform="translate(640,96) scale(${pop(t, at('y') + .3, .3)})">${tag('4 HOURS', 0, 0, '#ffd23f', 34)}</g>` };
}

// ---------- timeline ----------
MUS('soft', 'track:life_of_riley');
S(sh_ready, { cam: [C(1.3, 900, 360), C(1.45, 940, 350)] }); Wt(.5); L('a', .3);
S(sh_list, { cam: [C(1.9, 1080, 320), C(2.1, 1110, 310)] }); L('b', .3);
TL.shots.push({ a: atw('b', 'You make') - .2, f: sh_scroll, cam: [C(1.4, 1000, 400), C(1.55, 1010, 410)] });
S(sh_list, { cam: [C(1.9, 980, 370), C(2.7, 1230, 300)] }); L('c', .4);
TL.shots.push({ a: atw('c', 'Build') - .1, f: sh_box, cam: [C(1.05, 640, 400), C(1.2, 690, 390)] });
TL.shots.push({ a: atw('c', 'Learn') - .1, f: sh_guitarBooks, cam: [C(1.4, 600, 430), C(1.85, 800, 390)] });
TL.shots.push({ a: atw('c', 'Cook') - .1, f: sh_listAll, cam: [C(1.35, 1040, 370), C(1.5, 1060, 360)] });
S(sh_month, { cam: [C(1.05, 760, 360), C(1.15, 780, 360)] }); L('d', .45);
MUS('groove', 'track:life_of_riley');
S(sh_emails, { cam: [C(1.6, 700, 400), C(1.8, 690, 390)] }); X('typing', .2, { gain: .4 }); L('e', .35);
TL.shots.push({ a: atw('e', 'Then laundry') - .1, f: sh_laundry, cam: [C(1.1, 700, 380), C(1.25, 720, 370)] });
S(sh_instr, { cam: [C(1.0, 640, 360), C(1.12, 600, 380)] }); X('cardpop', .1, { gain: .4 }); L('f', .35);
TL.shots.push({ a: atw('f', 'You build') - .1, f: sh_build, cam: [C(1.3, 760, 400), C(1.45, 780, 390)] });
TL.shots.push({ a: atw('f', 'There') - .1, f: sh_screw, cam: [C(2.0, 680, 360), C(2.3, 690, 350)] });
MUS('break', 'track:life_of_riley');
S(sh_sea, { cam: [C(1.0, 640, 340), C(1.15, 600, 350)] }); X('underwater', 0, { gain: .5 }); L('g', .3);
M('fact1'); TL.shots.push({ a: atw('g', 'Dolphins') - .15, f: sh_sea, cam: [C(1.25, 560, 270), C(1.45, 620, 250)] });
TL.shots.push({ a: atw('g', 'The other half') - .1, f: sh_breathe, cam: [C(1.15, 520, 260), C(1.45, 640, 170)] });
S(sh_breathe, { cam: [C(1.45, 470, 180), C(1.9, 640, 120)] }); L('h', .1, { dt: -.1 });
TL.shots.push({ a: atw('h', "You don't") - .1, f: sh_half, cam: [C(2.4, 760, 360), C(2.6, 760, 355)] });
MUS('groove', 'track:life_of_riley');
S(sh_guitar, { cam: [C(1.25, 640, 380), C(1.4, 660, 380)] }); L('i', .35);
TL.shots.push({ a: atw('i', 'your fingers') - .1, f: sh_guitar, cam: [C(2.3, 790, 380), C(2.5, 790, 370)] });
TL.shots.push({ a: atw('i', 'By four') - .1, f: sh_song, cam: [C(1.4, 720, 360), C(1.55, 740, 350)] });
MUS('break', 'track:life_of_riley');
S(sh_tell, { cam: [C(1.5, 620, 360), C(1.7, 610, 350)] }); X('pop', .2, { gain: .4 }); L('j', .3);
S(sh_contacts, {}); X('scrape', .4, { gain: .25 }); L('k', .3);
S(sh_asleep, { cam: [C(1.1, 640, 360), C(1.2, 640, 360)] }); L('l', .3);
S(sh_send, {}); X('whoosh', .5, { gain: .4 }); L('m', .2);
S(sh_delivered, { cam: [C(1, 640, 360), C(1, 640, 360)], noPush: true }); L('n', .4);
S(sh_fine, { cam: [C(1.5, 620, 360), C(1.6, 620, 360)] }); L('o', .35);
MUS('soft', 'track:life_of_riley');
S(sh_lessFun, { cam: [C(1.45, 660, 400), C(2.1, 800, 360)] }); L('p', .4);
MUS('groove', 'track:life_of_riley');
S(sh_done, { cam: [C(1.2, 960, 390), C(1.32, 980, 380)] }); L('q', .3);
S(sh_alone, { cam: [C(1.0, 640, 360), C(1.08, 600, 360)] }); L('r', .5);
S(sh_alarm7, { cam: [C(1.4, 520, 400), C(1.6, 480, 410)] }); X('alarm', 0, { gain: .7 }); L('s', .3);
S(sh_ticked, { cam: [C(2.4, 1195, 330), C(2.6, 1195, 325)] }); L('t', .35);
S(sh_hall, { cam: [C(1.1, 600, 380), C(1.25, 560, 380)] }); L('u', .3);
S(sh_vacation, { cam: [C(2.0, 880, 360), C(2.2, 880, 350)] }); L('v', .3);
S(sh_bank24, { cam: [C(1.3, 760, 380), C(1.4, 760, 370)] }); X('coin', DUR.w * .1, { gain: .5 }); L('w', .4);
S(sh_thumb, {}); X('notif', .4, { gain: .6 }); L('x', .3);
S(sh_waited, { cam: [C(1.8, 640, 380), C(1.95, 640, 375)] }); L('y', .8);
MUS('stop', 'track:life_of_riley');
CH.fadeIn = .3; CH.fadeOut = .5;
END(.2);

// ---------- data that needs line times ----------
NOTE_T = [atw('c', 'Answer'), atw('c', 'Do all'), atw('c', 'Build'), atw('c', 'Learn'), atw('c', 'Read'), atw('c', 'Cook')];
TICKS = [['EMAILS', atw('e', 'answered')], ['LAUNDRY', atw('e', 'Somehow')], ['BOOKSHELF', atw('f', 'You decide')], ['GUITAR', atw('i', 'But all')], ['3 BOOKS', atw('q', 'cooked') - .3], ['7 DINNERS', atw('q', 'You finished')]];
MOMCHAT = [{ me: 0, txt: 'Call me this week!', t0: -9 }, { me: 1, kind: 'video', t0: at('m') + .5, status: 'Delivered' }];
MOMCHAT2 = [{ me: 1, kind: 'video', t0: -9, status: 'Read' }, { me: 0, kind: 'thumb', t0: at('x') + DUR.x * .7 }];
BANK = [[at('a') - 1, 16], [at('s'), 24]];
const FACT_A = atw('g', 'Dolphins') - .15, FACT_B = atw('g', 'The other half') - .1;
CH.overlay = t => {
  let s = '';
  const sh = TL.shots.find(x => t >= x.a && t < x.b) || {};
  const phoneShot = [sh_contacts, sh_send, sh_delivered, sh_thumb].includes(sh.f);
  if (t >= at('e') - .3 && t < at('s') && !phoneShot && ![sh_instr, sh_sea, sh_breathe].includes(sh.f)) s += todoCard(t, TICKS);
  { const big = sh.f === sh_bank24 ? 1 - ioc(seg(t, at('w') + DUR.w * .7, at('w') + DUR.w + .2)) : 0; s += bankCorner(t, { k: 1 - big * pop(t, at('w'), .3), bx: 380, by: 300 }); }
  return s;
};
