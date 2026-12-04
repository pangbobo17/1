// EP3 ch04 — THURSDAY: out of step with everyone (boss, group chat, mom, the office, movie night, two clocks)
// RULE: anything that spans several shots is timed off a line (t - at(key)), never the shot-local `lt`.
CH.drift = 12;
// ---------- office ----------
function bossDesk(x, t, o = {}) {
  let s = `<rect x="${x - 170}" y="470" width="340" height="18" rx="6" fill="#8a5a3c"/><rect x="${x - 160}" y="488" width="320" height="112" fill="#a0703f"/>`;
  const dr = o.drawer || 0;
  s += `<rect x="${x + 10}" y="${500}" width="130" height="40" rx="5" fill="#8a5a3c"/>`;
  if (dr > 0) s += `<rect x="${x + 10 - dr * 0}" y="${500 + 0}" width="130" height="${40}" rx="5" fill="#6b4a36"/><rect x="${x + 4}" y="${504 + dr * 26}" width="142" height="40" rx="5" fill="#c48f62"/>`;
  s += `<circle cx="${x + 75}" cy="${522 + dr * 26}" r="5" fill="#ffd23f"/><rect x="${x - 140}" y="420" width="90" height="50" rx="6" fill="#2b2f45"/><rect x="${x - 134}" y="426" width="78" height="34" rx="3" fill="#9fd3ff"/>`;
  s += `<rect x="${x + 70}" y="440" width="44" height="30" rx="4" fill="#fff"/><path d="M${x + 114},448 q12,0 12,10 q0,10 -12,10" stroke="#fff" stroke-width="4" fill="none"/>`;
  return s;
}
const REPORT = (s = 1) => `<g transform="scale(${s})"><rect x="-10" y="-13" width="20" height="26" rx="2" fill="#fff" stroke="#c9c2b4" stroke-width="1.2"/><rect x="-6" y="-8" width="12" height="2" fill="#4a90e2"/><rect x="-6" y="-3" width="9" height="2" fill="#c9c2b4"/><rect x="-6" y="2" width="11" height="2" fill="#c9c2b4"/></g>`;
function bossScene(t, o = {}) {
  const f0 = at('f'), dr = o.drawer ? Math.sin(seg(t, f0 + .1, f0 + 1.4) * Math.PI) : 0;
  let w = office(t);
  w += char('boss', t, 1040, 69, { look: -1, lid: .2, hands: o.bossHands || [[-19, -35], [19, -35]], hold: o.bossHold || '' });
  w += bossDesk(1040, t, { drawer: dr });
  const onDesk = t > at('b') + DUR.b * .6 && !(o.inDrawer && t > f0 + .5);
  if (onDesk) w += `<g transform="translate(980,462)">${REPORT(3)}</g>`;
  if (o.hero !== false) w += person(hero(t, o.hx || 660, Object.assign({ look: 1, mood: 'happy', hands: t < at('b') + DUR.b * .6 ? [[-19, -35], [34, -62]] : DOWN, hold: t < at('b') + DUR.b * .6 ? REPORT(1.4) : '' }, o.hero || {})), t);
  return w;
}
function sh_early(t) {
  let w = office(t) + officeFront(t) + bossDesk(260, t).replace(/x="260"/g, 'x="260"');
  w += person(hero(t, 760, { look: 1, mood: 'happy', walk: t < at('a') + 1.6 ? t * 7 : null }), t);
  return { world: w + dark(.2 * (1 - seg(t, at('a'), at('a') + 1))), screen: pacer(t, at('a') - .2, 'THURSDAY', 8, 30, 8, 31, 3.0) };
}
function sh_report(t) { return { world: bossScene(t) + say(t, 'c', 1000, 250, { tail: 'right' }) + say(t, 'd', 680, 250, { tail: 'left' }) + say(t, 'e', 1000, 250, { tail: 'right' }) }; }
function sh_drawer(t) { return { world: bossScene(t, { drawer: true, inDrawer: true, hero: { mood: 'normal' } }) }; }
function stack(x, y, n, col, txt) { let s = ''; for (let i = 0; i < n; i++) s += `<rect x="${x - 60 + (i % 2) * 4}" y="${y - i * 12}" width="120" height="12" rx="3" fill="${col}" stroke="#fff" stroke-width="1.5"/>`; return s + `<g transform="translate(${x},${y - n * 12 - 20})">${tag(txt, 0, 0, '#fff', 16)}</g>`; }
function sh_slides(t) {
  const g0 = at('g');
  let w = office(t) + officeFront(t);
  const k1 = pop(t, atw('g', 'slides'), .3), k2 = pop(t, atw('g', 'notes'), .3);
  w += `<g transform="translate(940,470) scale(${k1})">${stack(0, 0, 9, '#4a90e2', 'MON SLIDES')}</g><g transform="translate(1100,470) scale(${k2})">${stack(0, 0, 7, '#ff7a3d', 'NOTES')}</g>`;
  w += person(hero(t, 740, { look: 1, mood: 'happy', arms: 'hips' }), t);
  return { world: w, screen: `<g transform="translate(640,100) scale(${pop(t, atw('g', 'Nobody'), .35)})">${tag('NOBODY WILL LOOK', 0, 0, '#ff7fb0', 30)}</g>` };
}
function sh_ready(t) {
  const h0 = at('h');
  let w = office(t);
  for (let i = 0; i < 3; i++) { const x = ((t - h0) * (90 + i * 30) + i * 420) % 1700 - 200; w += person(Object.assign({ x, y: 600, h: 285, walk: t * 6 + i, look: 1, lid: .3 }, [WORKER, KYLE, NURSE][i], i === 2 ? { shirt: '#ff9f6b', shirt2: '#e07f4f' } : {}), t); }
  w += person(hero(t, 640, { look: Math.sin(t * 1.5), mood: 'normal', hands: [[-24, -60], [24, -60]] }), t);
  w += `<g transform="translate(640,${600 - 30 * 2.9})">${stack(0, 0, 7, '#b9a3e3', 'DONE EARLY')}</g>`;
  return { world: w };
}
// ---------- group chat ----------
const CHAT = () => {
  const j0 = at('j'), k = n => atw('k', n);
  return [
    { me: 1, txt: 'GUESS WHAT I LEARNED', t0: j0 + .4 }, { me: 1, kind: 'video', t0: k('guitar'), icon: '' },
    { me: 1, kind: 'photo', bg: '#c48f62', t0: k('bookshelf'), icon: '' },
    { me: 1, txt: 'Book 1 was GREAT. Book 2: twist!! Book 3: cried', t0: k('A review') },
    { me: 1, kind: 'photo', bg: '#ffb36b', t0: k('A photo'), icon: '' },
    { me: 1, kind: 'photo', bg: '#ff9fb6', t0: k('Another'), icon: '', status: 'Delivered' },
    { me: 0, txt: 'Do you ever sleep?', t0: at('m') - .1 },
    { me: 0, kind: 'thumb', t0: atw('n', 'thumbs') }];
};
let CHATMSG = [];
function chatPhone(t, scroll = 0, s = 1.1, y = 390) { return phone(640, y + Math.sin(t * 1.3) * 6, s, chatScreen(t, { title: 'The Group (3)', avCol: '#ff7fb0', msgs: CHATMSG, scroll }), { bg: '#f2f0f7' }); }
function sh_chat(t) {
  const j0 = at('j'), n = Math.min(47, Math.max(0, Math.floor((t - j0 - .3) * 10)));
  let sc = chatPhone(t, 0, 1.1 + .06 * Math.sin(t * 2), 390 + Math.sin(t * 2.4) * 18);
  for (let i = 0; i < 12; i++) { const lt = ((t - j0) * .9 + i / 12) % 1; sc += `<rect x="${lerp(1300, 760, lt)}" y="${90 + (i % 6) * 95}" width="110" height="34" rx="16" fill="#4a90e2" opacity="${.85 * Math.sin(lt * Math.PI)}"/>`; }
  sc += `<g transform="translate(990,250) scale(${pop(t, j0 + .3, .3)})" filter="url(#ds)"><circle r="70" fill="#ff3b5c"/>${label(0, 16, String(n), 54, 700, '#fff')}</g>${label(990, 350, 'MESSAGES', 22, 700, '#fff')}`;
  sc += `<g transform="translate(290,250) scale(${pop(t, j0 + .2, .3)})">${tag('3 AM - 5 AM', 0, 0, '#9fd3ff', 26)}</g>`;
  return { world: nightSky(t) + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0b0d2a" opacity=".3"/>`, screen: sc };
}
function sh_waterfall(t) {
  const k0 = at('k');
  let sc = chatPhone(t, 0, 1.15, 380 + Math.sin(t * 2) * 14);
  for (let i = 0; i < 18; i++) { const lt = ((t - k0) * .6 + i / 18) % 1; sc += `<rect x="${120 + rnd(i) * 260}" y="${740 - lt * 860}" width="${80 + rnd(i + 3) * 70}" height="40" rx="18" fill="${['#4a90e2', '#ff7fb0', '#ffd23f'][i % 3]}" opacity=".9"/><rect x="${880 + rnd(i + 7) * 260}" y="${740 - ((lt + .5) % 1) * 860}" width="${80 + rnd(i + 9) * 70}" height="40" rx="18" fill="${['#4a90e2', '#4ecdc4', '#ff7a3d'][i % 3]}" opacity=".9"/>`; }
  return { world: nightSky(t) + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0b0d2a" opacity=".3"/>`, screen: sc };
}
// Maya waking up to the wall of messages
function mayaBed(t, o = {}) {
  let w = bedroom3(t, { day: true }) + sunRays(t);
  const lid = o.lid != null ? o.lid : .6;
  w += person(Object.assign({ x: 700, y: 520, h: 280, look: .3, lookY: .4, lid, talk: talking('friend', t), arms: 'phone' }, FRIEND), t);
  w += `<rect x="455" y="470" width="570" height="130" rx="18" fill="#5c6bc0"/><path d="M455,470 Q740,450 1025,472 L1025,500 L455,500Z" fill="#7986cb"/>`;
  return w;
}
function sh_wall(t) {
  let w = mayaBed(t, { lid: .6 });
  for (let i = 0; i < 10; i++) { const k = pop(t, at('l') + i * .08, .2); w += `<g transform="translate(${760 + (i % 2) * 30},${300 - i * 18}) scale(${k})"><rect x="-50" y="-10" width="100" height="18" rx="9" fill="#4a90e2" opacity=".9"/></g>`; }
  return { world: w };
}
function sh_mayaAsks(t) { return { world: mayaBed(t, { lid: .55 }) + say(t, 'm', 700, 200, { tail: 'left' }) }; }
function sh_thumbsUp(t) { return { world: bedroom3(t, { day: true }) + dark(.3), screen: chatPhone(t, 0, 1.1, 390) }; }
function sh_alot(t) {
  const o0 = at('o'), day = seg(t, atw('o', 'In the daylight') - .2, atw('o', 'In the daylight') + .3);
  let s = `<rect width="${W}" height="${H}" fill="${day > .5 ? '#bfe6ff' : '#1d2147'}"/>`;
  for (let i = 0; i < 40; i++) { const x = 80 + (i % 8) * 150 + (Math.floor(i / 8) % 2) * 40, y = 70 + Math.floor(i / 8) * 120 + Math.sin(t * 2 + i) * 4, k = day > .5 ? 1 : pop(t, o0 + i * .03, .2) * .9;
    s += `<g transform="translate(${x},${y}) scale(${k})"><rect x="-60" y="-26" width="120" height="52" rx="22" fill="${day > .5 ? '#4a90e2' : ['#ff7fb0', '#ffd23f', '#4ecdc4', '#ff7a3d'][i % 4]}"/><rect x="-44" y="-8" width="${50 + rnd(i) * 40}" height="8" rx="4" fill="#fff" opacity=".85"/></g>`; }
  if (day > .5) s += `<g transform="translate(640,360) scale(${pop(t, atw('o', 'a lot'), .35)})">${tag('A LOT', 0, 0, '#ff3b5c', 60)}</g>`;
  else s += `<g transform="translate(640,360) scale(${pop(t, atw('o', 'fun'), .35)})">${tag('FUN!', 0, 0, '#ffd23f', 60)}</g>`;
  return { world: '', screen: s, noGrade: true };
}
// ---------- mom calls ----------
function sh_ring(t) {
  let w = office(t) + officeFront(t) + person(hero(t, 760, { look: -.5, lookY: .5, mood: 'shock', arms: 'phone' }), t);
  const r = Math.sin(t * 50) * 4;
  return { world: w, screen: phone(640 + r, 360, .9, `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#2ecc71"/>${label(0, -60, 'MOM', 40, 700, '#fff')}${label(0, -20, 'calling...', 22, 500, '#fff')}<circle cx="0" cy="150" r="40" fill="#fff"/>`, { bg: '#2ecc71', rot: r }) + pacer(t, at('p') - .2, 'THURSDAY', 12, 40, 12, 41, 2.6) };
}
function split(t, left, right) {
  return `<clipPath id="spL"><rect x="0" y="0" width="636" height="720"/></clipPath><clipPath id="spR"><rect x="644" y="0" width="636" height="720"/></clipPath><g clip-path="url(#spL)">${left}</g><g clip-path="url(#spR)">${right}</g><rect x="636" y="0" width="8" height="720" fill="#1b1a2a"/>`;
}
function sh_call(t) {
  const L = `<g transform="translate(320,360) scale(1.3) translate(-500,-380)">${kitchen(t)}${char('mom', t, 500, 64, { look: 1, mood: t > at('s') - .2 ? 'worried' : 'normal', arms: 'phone' })}</g>`;
  const R = `<g transform="translate(960,360) scale(1.3) translate(-760,-380)">${office(t)}${officeFront(t)}${person(hero(t, 760, { look: -1, mood: 'happy', arms: 'phone' }), t)}</g>`;
  const zl = 1 + .08 * Math.sin(t * .9), zr = 1 + .08 * Math.cos(t * .9);
  const Lz = `<g transform="translate(320,360) scale(${zl}) translate(-320,-360)">${L}</g>`, Rz = `<g transform="translate(960,360) scale(${zr}) translate(-960,-360)">${R}</g>`;
  let waves = ''; for (let i = 0; i < 4; i++) { const lt = (t * 1.2 + i / 4) % 1; waves += `<path d="M${600 + lt * 80},${300 - 30 - lt * 20} q16,30 0,60" stroke="#fff" stroke-width="6" fill="none" opacity="${1 - lt}"/>`; }
  return { world: '', screen: split(t, Lz, Rz) + waves + say(t, 'q', 320, 200) + say(t, 'r', 960, 200) + say(t, 's', 320, 200), noGrade: true };
}
// ---------- 3 PM ----------
function sh_slump(t) {
  const t0 = at('t');
  let w = office(t);
  const desks = [[230, WORKER], [560, KYLE], [890, NURSE]];
  desks.forEach(([x, st], i) => { const jerk = (t - t0 + i * 1.3) % 3.2, drop = jerk < 2.4 ? ioc(seg(jerk, 0, 2.4)) : 1 - ioc(seg(jerk, 2.4, 2.6)); const nod = i === 1 ? drop : .3 + .2 * Math.sin(t + i);
    w += person(Object.assign({ x, y: 600, h: 285, lid: .5 + .4 * nod, rot: nod * 16 * (i === 1 ? 1 : .3), dy: nod * 8, look: 0, lookY: .5 }, st, i === 2 ? { shirt: '#ff9f6b', shirt2: '#e07f4f', hair: 'bob', hairC: '#3b2a20' } : {}), t) + deskAt(x); });
  return { world: w + `<rect x="-400" y="-300" width="2100" height="1300" fill="#ffb37a" opacity=".12"/>`, screen: pacer(t, t0 - .2, 'THURSDAY', 15, 0, 15, 2, 3.0) };
}
function deskAt(x) { return `<rect x="${x - 130}" y="470" width="260" height="16" rx="6" fill="#a8714d"/><rect x="${x - 115}" y="486" width="12" height="114" fill="#8a5a3c"/><rect x="${x + 103}" y="486" width="12" height="114" fill="#8a5a3c"/><rect x="${x - 50}" y="392" width="100" height="70" rx="8" fill="#2b2f45"/><rect x="${x - 42}" y="400" width="84" height="52" rx="4" fill="#9fd3ff"/><rect x="${x - 8}" y="462" width="16" height="10" fill="#2b2f45"/>`; }
function sh_nothingLeft(t) {
  const tap = Math.abs(Math.sin(t * 8)) * 5;
  let w = office(t) + deskAt(640) + person(hero(t, 640, { look: Math.sin(t * .7) * 1, lookY: .3, mood: 'normal', hands: [[-24, -52 - tap], [24, -52]] }), t);
  return { world: w };
}
function penCups(t, k) {     // k 0..1 sorting progress
  const cols = ['#ff3b5c', '#ff7a3d', '#ffd23f', '#2ecc71', '#4a90e2', '#9b59b6'];
  let s = '';
  for (let c = 0; c < 6; c++) { const x = 380 + c * 104; s += `<rect x="${x - 32}" y="430" width="64" height="70" rx="8" fill="#e9eef2" stroke="#c9d2d9" stroke-width="3"/>`;
    for (let j = 0; j < 4; j++) { const sorted = rnd(c * 4 + j) < k; const col = sorted ? cols[c] : cols[Math.floor(rnd(c * 4 + j + 50) * 6)]; s += `<rect x="${x - 22 + j * 12}" y="${380 + (j % 2) * 8}" width="7" height="60" rx="3" fill="${col}" transform="rotate(${sorted ? 0 : (rnd(j + c) - .5) * 30} ${x} 440)"/>`; } }
  return s;
}
function sh_pens(t) {
  const v0 = at('v'), k = seg(t, atw('v', 'Then everyone'), v0 + DUR.v + .3);
  let w = office(t) + `<rect x="280" y="500" width="720" height="16" rx="6" fill="#a8714d"/><rect x="300" y="516" width="12" height="84" fill="#8a5a3c"/><rect x="968" y="516" width="12" height="84" fill="#8a5a3c"/>` + penCups(t, k);
  w += person(hero(t, 1090, { look: -1, mood: 'happy', hands: [[-40, -60 + Math.sin(t * 14) * 6], [19, -35]] }), t);
  return { world: w };
}
function sh_nobodyAsked(t) { return { world: office(t) + `<rect x="280" y="500" width="720" height="16" rx="6" fill="#a8714d"/>` + penCups(t, 1) + char('boss', t, 1090, 69, { look: -1, lid: .2, mood: 'frown' }) }; }
// ---------- movie night ----------
function tvRoom(t, o = {}) {
  let s = livingRoom(t, true).replace(/<rect x="-120" y="470"[^>]*\/><rect x="-140" y="430"[^>]*\/><rect x="-140" y="540"[^>]*\/>/, '');
  const glow = o.tv === 'off' ? 0 : o.tv === 'dark' ? .25 : .55 + .25 * Math.sin(t * 7) * Math.sin(t * 3.1);
  s += `<rect x="-400" y="-300" width="2100" height="1300" fill="#0b0d2a" opacity=".35"/>`;
  s += `<path d="M640,${600} L240,90 L1040,90Z" fill="${o.laugh ? '#ffe7a8' : '#9fd3ff'}" opacity="${glow * .18}"/>`;
  return s;
}
function couch2(x) { return `<rect x="${x - 300}" y="400" width="600" height="90" rx="28" fill="#4c6da0"/><rect x="${x - 330}" y="430" width="70" height="170" rx="26" fill="#3f5f92"/><rect x="${x + 260}" y="430" width="70" height="170" rx="26" fill="#3f5f92"/>`; }
const couchFront = x => `<rect x="${x - 270}" y="478" width="540" height="122" rx="22" fill="#5b7fb5"/><rect x="${x - 270}" y="478" width="540" height="14" rx="7" fill="#6d8fc4"/>`;
const CX = 640;
function movieSeats(t, o = {}) {
  const z0 = at('z'), kyleDown = seg(t, z0 + .2, z0 + 1.4), mayaLean = seg(t, atw('z', 'At ten thirty'), atw('z', 'At ten thirty') + 1.3);
  const asleep = o.asleep || t > atw('z', 'At ten thirty') + 1;
  let s = couch2(CX);
  s += person(Object.assign({ x: lerp(CX - 190, CX - 70, kyleDown), y: lerp(540, 478, kyleDown), h: 270, rot: -kyleDown * 88, look: .4, lid: kyleDown > .5 ? 1 : .2, talk: false }, KYLE), t);
  s += person(Object.assign({ x: CX + 150 - mayaLean * 12, y: 540, h: 268, rot: -mayaLean * 22, look: -.4, lid: mayaLean > .6 ? 1 : .2 }, FRIEND), t);
  s += person(hero(t, CX + 20, Object.assign({ y: 540, look: o.look != null ? o.look : 0, lookY: -.2, mood: o.mood || 'normal' }, o.hero || {})), t);
  s += couchFront(CX);
  if (asleep) for (let i = 0; i < 2; i++) for (let z = 0; z < 2; z++) { const lt = (t * .6 + z * .5 + i * .3) % 1; s += label((i ? CX + 200 : CX - 130) + lt * 30, 300 - lt * 50, 'z', 18 + z * 4, 700, '#cfe4ff').replace('<text', `<text opacity="${1 - lt}"`); }
  return s;
}
function sh_doorbell(t) {
  const x0 = at('x');
  let w = tvRoom(t, { tv: 'off' }) + couch2(CX) + couchFront(CX);
  const k = seg(t, x0 + .4, x0 + 2.4);
  w += person(Object.assign({ x: lerp(1400, 1000, k), y: 600, h: 268, walk: k < 1 ? t * 7 : null, look: -1, mood: 'happy' }, FRIEND), t) + person(Object.assign({ x: lerp(1520, 1140, k), y: 600, h: 272, walk: k < 1 ? t * 7 + 1 : null, look: -1, mood: 'happy', hold: `<g transform="scale(1.3)"><path d="M-8,-8 L8,-8 L6,8 L-6,8Z" fill="#fff"/><rect x="-8" y="-8" width="16" height="4" fill="#ff3b5c"/></g>`, hands: [[-19, -35], [14, -50]] }, KYLE), t);
  w += person(hero(t, 760, { look: 1, mood: 'happy', hands: [[-30, -96 + Math.sin(t * 12) * 4], [30, -96 + Math.cos(t * 12) * 4]] }), t);
  return { world: w, screen: pacer(t, x0 - .2, 'THURSDAY', 20, 0, 20, 1, 2.6) };
}
function sh_movie(t) { return { world: tvRoom(t) + movieSeats(t, { mood: 'happy' }) }; }
function sh_alone(t) { return { world: tvRoom(t) + movieSeats(t, { asleep: true, look: 0 }) }; }
function sh_laugh(t) {
  const ab = at('ab'), turn = seg(t, atw('ab', 'You turn'), atw('ab', 'You turn') + .5);
  const flash = Math.sin(t * 9) > .2;
  let w = tvRoom(t, { laugh: flash }) + movieSeats(t, { asleep: true, mood: turn > 0 ? 'happy' : 'happy', look: lerp(0, .9, turn) });
  return { world: w };
}
function sh_noLaugh(t) { return { world: tvRoom(t) + movieSeats(t, { asleep: true, mood: 'worried', look: .9 }) }; }
function sh_still(t) { return { world: tvRoom(t, { tv: 'dark' }) + movieSeats(t, { asleep: true, mood: 'normal', look: .4, lookY: .3 }), screen: pacer(t, at('ad') - .2, 'THURSDAY', 26, 0, 26, 1, 2.4) }; }
// the TV itself (front view): credits roll, then dark and glowing
function sh_credits(t) {
  const e0 = at('ae'), end = atw('ae', 'Then the screen');
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#120f2a"/><rect x="200" y="110" width="880" height="500" rx="18" fill="#1b1a2a"/><rect x="220" y="130" width="840" height="460" rx="8" fill="${t < end ? '#05050c' : '#0d1a3a'}"/><circle cx="640" cy="360" r="${380 + Math.sin(t * 4) * 40}" fill="#3a5fa8" opacity=".18" filter="url(#blur6)"/>`;
  if (t < end + .4) { const off = (t - e0) * 150; for (let i = 0; i < 18; i++) { const y = 600 + i * 46 - off; if (y > 140 && y < 580) s += label(640, y, ['THE END', 'Directed by', 'A. Person', 'Starring', 'Somebody', 'Somebody Else', 'Music', 'Some Band', 'Catering', 'Very Tired People'][i % 10], i % 2 ? 22 : 18, 600, '#c9c6d6'); } }
  const dk = seg(t, end - .1, end + .5);
  if (dk > 0) s += `<g opacity="${dk}"><rect x="220" y="130" width="840" height="460" rx="8" fill="#0d1a3a"/><rect x="220" y="130" width="840" height="460" rx="8" fill="#3a5fa8" opacity="${.3 + .2 * Math.sin(t * 3)}"/>${label(640, 370 + Math.sin(t * 2) * 30, 'Are you still watching?', 34, 600, '#9fb8e8')}</g>`;
  s += `<rect x="560" y="610" width="160" height="20" rx="6" fill="#1b1a2a"/>`;
  s += `<g opacity=".85">${person(Object.assign({}, FRIEND, { x: 560, y: 870, h: 230, look: 0, lid: 1, rot: -14 }), t)}${person(Object.assign({}, HERO, { x: 690, y: 870, h: 240, look: 0, mood: 'normal' }), t)}</g>`;   // backs of heads in the glow
  return { world: s };
}
// ---------- two clocks ----------
function dayClock(x, y, r, t, ang, mine, ppl) {
  let g = `<g transform="translate(${x},${y})" filter="url(#ds)"><circle r="${r + 14}" fill="#1b1a2a"/>`;
  if (mine) g += `<circle r="${r}" fill="#ffd98a"/>`;
  else g += `<circle r="${r}" fill="#0f1440"/><path d="M0,0 L0,${-r} A${r},${r} 0 0 1 0,${r}Z" fill="#ffd98a" transform="rotate(${ang - 90})"/>`;
  for (let i = 0; i < 12; i++) g += `<rect x="-3" y="${-r + 6}" width="6" height="${i % 3 ? 10 : 18}" fill="#1b1a2a" transform="rotate(${i * 30})"/>`;
  g += `<path d="M0,0 L0,${-r * .82}" stroke="${mine ? '#ff7a3d' : '#ff5a5a'}" stroke-width="8" stroke-linecap="round" transform="rotate(${ang})"/><circle r="10" fill="#1b1a2a"/>`;
  if (ppl) { const night = !mine && ((ang % 360) + 360) % 360 > 180; ppl.forEach((st, i) => { const px = -r * .5 + i * r * .33, py = r * .5; g += person(Object.assign({}, st, { x: px, y: py + (night ? -6 : 0), h: 46, rot: night ? -90 : 0, lid: night ? 1 : 0, look: 0 }), t); }); }
  else g += person(Object.assign({}, HERO, { x: 0, y: r * .62, h: 52, look: Math.sin(t * 2), mood: 'normal' }), t);
  return g + '</g>';
}
function sh_clocks(t) {
  const f0 = at('af'), base = (t - f0) * 150;
  const drift = seg(t, at('ah') - .2, at('ah') + DUR.ah) * 120;
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#1b1a3a"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${rnd(i) * 1280}" cy="${rnd(i + 4) * 720}" r="${1 + rnd(i + 8) * 2}" fill="#fff" opacity="${.3 + .3 * Math.sin(t * 2 + i)}"/>`;
  const k2 = t >= at('ag') - .01 ? 1 : 0;
  s += `<g transform="translate(0,0)">${dayClock(k2 ? 380 : 640, 340, 190, t, base, false, [MOM, FRIEND, KYLE, BOSS])}</g>`;
  s += label(k2 ? 380 : 640, 590, 'EVERYONE', 30, 700, '#9fd3ff');
  if (k2) s += `<g transform="translate(900,340) scale(${k2}) translate(-900,-340)">${dayClock(900, 340, 190, t, base + drift, true)}${label(900, 590, 'YOU', 30, 700, '#ffd23f')}</g>`;
  if (drift > 5) s += `<path d="M560,140 Q640,${100 - drift * .1} 720,140" stroke="#ff7fb0" stroke-width="5" fill="none" stroke-dasharray="10 8"/><g transform="translate(640,90)">${tag('DRIFTING APART', 0, 0, '#ff7fb0', 22)}</g>`;
  return { world: s, noGrade: true };
}
function sh_bank35(t) { return { world: tvRoom(t, { tv: 'dark' }) + movieSeats(t, { asleep: true, look: .3, lookY: .2 }) }; }
function sh_noOne(t) { return { world: tvRoom(t, { tv: 'dark' }) + movieSeats(t, { asleep: true, look: .6, mood: 'worried' }) }; }

// ---------- timeline ----------
MUS('groove', 'track:daily_beetle');
S(sh_early, { cam: [C(1.0, 640, 360), C(1.1, 700, 360)] }); X('lightswitch', .2); Wt(.3); L('a', .3);
S(sh_report, { cam: [C(1.15, 850, 360), C(1.25, 860, 350)] }); L('b', .25); L('c', .2); L('d', .2); L('e', .3);
S(sh_drawer, { cam: [C(1.7, 1000, 420), C(1.9, 1020, 430)] }); X('scrape', .2, { gain: .4 }); X('thud', 1.3, { gain: .4 }); L('f', .35);
S(sh_slides, { cam: [C(1.15, 860, 360), C(1.3, 900, 360)] }); L('g', .3);
S(sh_ready, { cam: [C(1.0, 640, 360), C(1.12, 640, 350)] }); L('h', .4);
S(sh_chat, {}); X('notif', 0, { gain: .4 }); L('i', .2); L('j', .3);
for (let i = 0; i < 10; i++) X('notif', -DUR.j + .3 + i * .4, { gain: .2 });
S(sh_waterfall, {}); L('k', .3);
S(sh_wall, { cam: [C(1.5, 720, 330), C(1.65, 720, 320)] }); L('l', .2);
S(sh_mayaAsks, { cam: [C(1.9, 700, 300), C(2.0, 700, 300)] }); L('m', .3);
S(sh_thumbsUp, {}); L('n', .35);
S(sh_alot, {}); L('o', .4);
TL.shots.push({ a: atw('o', 'In the daylight') + .05, f: sh_alot, cam: [C(1, 640, 360), C(1.1, 640, 360)] });
MUS('soft', 'track:daily_beetle');
S(sh_ring, { cam: [C(1.2, 760, 360), C(1.3, 760, 350)] }); X('ring', 0, { gain: .5 }); L('p', .3);
S(sh_call, {}); L('q', .2); L('r', .2); L('s', .5);
MUS('break', 'track:daily_beetle');
S(sh_slump, { cam: [C(1.0, 560, 360), C(1.1, 560, 360)] }); L('t', .3);
TL.shots.push({ a: atw('t', 'Somebody') - .1, f: sh_slump, cam: [C(2.1, 560, 330), C(2.3, 560, 330)] });
S(sh_nothingLeft, { cam: [C(1.6, 640, 380), C(1.75, 640, 370)] }); L('u', .3);
S(sh_pens, { cam: [C(1.25, 760, 400), C(1.4, 760, 410)] }); L('v', .25);
S(sh_nobodyAsked, { cam: [C(1.5, 900, 380), C(1.6, 920, 370)] }); L('w', .5);
MUS('stop', 'track:daily_beetle'); MUS('soft', 'track:gymnopedie_no_1');
S(sh_doorbell, { cam: [C(1.0, 760, 360), C(1.1, 800, 360)] }); X('doorbell', .2, { gain: .5 }); L('x', .25);
S(sh_movie, { cam: [C(1.3, 640, 400), C(1.4, 640, 390)] }); L('y', .3);
S(sh_movie, { cam: [C(1.4, 600, 400), C(1.55, 620, 390)] }); L('z', .3);
S(sh_alone, { cam: [C(1.8, 660, 370), C(2.0, 660, 360)] }); L('aa', .3);
S(sh_laugh, { cam: [C(1.9, 680, 360), C(2.1, 700, 350)] }); L('ab', .2);
S(sh_noLaugh, { cam: [C(2.3, 720, 350), C(2.5, 720, 345)] }); L('ac', .5);
S(sh_still, { cam: [C(1.35, 640, 390), C(1.5, 660, 380)] }); L('ad', .3);
S(sh_credits, { cam: [C(0.95, 560, 400), C(1.55, 700, 330)] }); L('ae', .4);
S(sh_clocks, { cam: [C(1.0, 640, 360), C(1.12, 600, 350)] }); L('af', .3);
S(sh_clocks, { cam: [C(1.05, 640, 360), C(1.15, 680, 350)] }); L('ag', .3); L('ah', .4);
S(sh_bank35, { cam: [C(1.3, 640, 390), C(1.4, 650, 380)] }); X('coin', .1, { gain: .4 }); L('ai', .3);
S(sh_bank35, { cam: [C(1.9, 680, 360), C(2.1, 690, 350)] }); L('aj', .3);
S(sh_noOne, { cam: [C(2.4, 690, 350), C(2.6, 690, 345)] }); L('ak', .9);
MUS('stop', 'track:gymnopedie_no_1');
CH.fadeIn = .3; CH.fadeOut = .5;
END(.2);

// ---------- data that needs line times ----------
CHATMSG = CHAT();
BANK = [[0, 32], [at('aa'), 32], [at('ai') + .2, 35]];
CH.overlay = t => {
  const sh = TL.shots.find(x => t >= x.a && t < x.b) || {};
  if ([sh_alot, sh_call, sh_clocks, sh_credits].includes(sh.f)) return '';
  return bankCorner(t);
};
