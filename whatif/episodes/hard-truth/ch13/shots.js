// ch13 — Saturday: The trap with no exit (storyboard 12.1–12.9)  counter 2'10" -> 2'11"
CH.drift = 18;
const c13_STEP = 560, c13_HX = 830, c13_MX = 610;
function c13_stoop(t, open = 1) {
  let s = street(t);
  s += `<rect x="700" y="250" width="260" height="315" fill="#d9705c"/><rect x="690" y="240" width="280" height="22" rx="4" fill="#b85a48"/>`;
  s += `<rect x="755" y="300" width="150" height="262" fill="#ffe3b0"/><rect x="755" y="300" width="150" height="40" fill="#ffd089"/><circle cx="830" cy="330" r="70" fill="url(#lamp)"/><rect x="745" y="292" width="170" height="10" fill="#f6efe2"/>`;
  const dw = 150 * (1 - .75 * open);
  s += `<rect x="755" y="300" width="${dw}" height="262" fill="#4fb5a5" stroke="#3f9a8b" stroke-width="3"/><circle cx="${755 + dw - 14}" cy="440" r="6" fill="#ffd23f"/>`;
  s += `<rect x="720" y="${c13_STEP}" width="220" height="22" fill="#cfc2ae"/><rect x="700" y="${c13_STEP + 20}" width="260" height="22" fill="#bfb29d"/>`;
  s += `<rect x="925" y="330" width="22" height="30" rx="5" fill="#f6efe2"/><circle cx="936" cy="345" r="5" fill="#ffd23f"/>`;
  return s;
}
function c13_hero(t, extra = {}) { return hero(t, c13_HX, Object.assign({ y: c13_STEP, look: -1 }, extra)); }
function c13_maya(t, extra = {}) { return char('friend', t, c13_MX, 66, Object.assign({ look: 1 }, extra)); }
function sh_door(t, lt) {
  const open = ioc(seg(lt, .4, 1.3)), fid = Math.sin(lt * 9);
  const h = c13_hero(t, { mood: 'normal' });
  const w = c13_stoop(t, open) + (open > .5 ? person(h, t) : '') + c13_maya(t, { look: fid > 0 ? 1 : -1, dy: Math.abs(fid) * -4, arms: 'hips', mood: 'normal' });
  return { world: w, hero: open > .5 ? h : null, screen: pacer(t, t - lt, 'SATURDAY', 16, 15, 16, 17, 3.4) };
}
function sh_mayaQ(t, lt) {
  const h = c13_hero(t, { mood: 'normal' });
  const w = c13_stoop(t) + person(h, t) + c13_maya(t, { look: Math.sin(lt * 4) > 0 ? 1 : .3, mood: 'happy', arms: 'hips', rot: Math.sin(lt * 5) * 2 }) + say(t, 'b', 420, 300, { tail: 'right', max: 24 });
  return { world: w, hero: h };
}
function sh_whisper(t, lt) {
  const lean = Math.sin(lt * 3) * 2;
  let w = office(t) + officeFront(t);
  w += `<g transform="translate(560,520) rotate(-8)"><rect x="-120" y="-16" width="240" height="32" rx="16" fill="#ff7fb0"/>${label(-40, 8, 'SURPR', 22, 700, '#fff')}<circle cx="120" cy="0" r="16" fill="#e0457b"/></g>`;
  w += char('kyle', t, 470, 70, { look: 1, rot: 4 + lean, mood: 'squint', arms: 'heart' }) + char('boss', t, 640, 72, { look: -1, rot: -4 - lean, mood: 'squint', arms: 'hips' });
  const fl = 1 - seg(lt, 0, .35);
  return { world: w, screen: `<rect width="${W}" height="${H}" fill="#fff" opacity="${fl}"/>` + bigText(t, t - lt + .2, 230, 110, 'EARLIER...', { fs: 40, rot: -3, fill: '#ffd23f' }) };
}
function sh_list(t, lt) {
  const w = bedroomDay(t) + char('friend', t, 470, 66, { look: 1, lookY: .7, mood: 'normal', arms: 'phone', hands: [[-19, -36], [12, -52 + Math.sin(lt * 12) * 1.5]], hold: `<rect x="-2" y="-14" width="16" height="20" rx="2" fill="#fff" stroke="#c9c4d8"/>` });
  const names = ['Mom', 'Mr. Dawson', 'Neighbor (+ drums?)', 'Kyle ??'];
  let card = `<g transform="translate(900,330) rotate(3)" filter="url(#ds)"><rect x="-170" y="-190" width="340" height="380" rx="10" fill="#fffdf6"/><rect x="-170" y="-190" width="340" height="56" rx="10" fill="#ff7fb0"/>${label(0, -152, 'GUEST LIST', 28, 700, '#fff')}`;
  names.forEach((n, i) => { const k = seg(lt, .5 + i * .7, .9 + i * .7); if (k > 0) card += `<g opacity="${k}">${label(-120, -80 + i * 64, n, 26, 600, '#1b1a2a', 'start')}<path d="M-150,${-88 + i * 64} l8,9 l14,-18" stroke="#2ecc71" stroke-width="4" fill="none" stroke-linecap="round"/></g>`; });
  card += label(0, 170, '— Maya', 20, 500, '#8a8aa0') + `</g>`;
  return { world: w + card };
}
function sh_imagine1(t, lt) {
  const h = c13_hero(t, { mood: 'worried', sweat: true, lookY: -1 });
  const k1 = t > at('e') + 1.0;
  const mini = person(Object.assign({}, HERO, { x: -70, y: 95, h: 105, mood: k1 ? 'shock' : 'happy', arms: 'thumb' }), t) + bubbleW(t, at('e') + .2, at('e') + 1.3, -40, -40, 'No idea!', { fs: 22 }) +
    counterPill(-110, -60, k1 ? `2'9"` : `2'10"`, k1 ? 'down' : 'idle', .55) + person(Object.assign({}, FRIEND, { x: 75, y: 95, h: 150, look: -1, mood: k1 ? 'worried' : 'happy' }), t) + label(0, 120, 'imagined', 16, 600, '#ff3b5c');
  const w = c13_stoop(t) + person(h, t) + c13_maya(t, { mood: 'happy', arms: 'hips' }) + thought(t, at('e') - .1, atEnd('e') + .2, 1090, 310, 360, 280, mini, { tailTo: [-200, 150] });
  return { world: w, hero: h };
}
function sh_imagine2(t, lt) {
  const h = c13_hero(t, { mood: 'worried', sweat: true, lookY: -1 });
  const sag = ioc(seg(t, at('f') + .5, at('f') + 2.2));
  let dec = '';
  'SURPRISE'.split('').forEach((ch, i) => { const x = -105 + i * 30, y = -40 + sag * (Math.sin(i / 7 * Math.PI) * 40 + i * 3); dec += `<path d="M${x - 13},${y} L${x + 13},${y} L${x},${y + 30}Z" fill="${['#ff7a3d', '#4ecdc4', '#ffd23f', '#b9a3e3'][i % 4]}" transform="rotate(${sag * (i - 4) * 6} ${x} ${y})"/>${label(x, y + 15, ch, 13, 700, '#fff')}`; });
  [[-90, 40, '#ff7fb0'], [90, 30, '#4ecdc4']].forEach(([x, y, c]) => { dec += `<ellipse cx="${x}" cy="${y + sag * 30}" rx="${20 * (1 - sag * .45)}" ry="${26 * (1 - sag * .6)}" fill="${c}"/>`; });
  const w = c13_stoop(t) + person(h, t) + c13_maya(t, { mood: 'happy', arms: 'hips' }) + thought(t, at('f') - .1, atEnd('f') + .3, 1090, 310, 360, 280, `<g transform="scale(1.3)">${dec}</g>` + label(0, 120, 'imagined', 16, 600, '#ff3b5c'), { tailTo: [-200, 150] });
  return { world: w, hero: h };
}
function sh_pop(t, lt) {
  const h = c13_hero(t, { mood: lt < 2.5 ? 'squint' : 'normal', lookY: lt < 2.5 ? -.6 : 0 });
  let bubbles = '';
  [[970, 240, .3], [1060, 320, .9], [900, 330, 1.5]].forEach(([x, y, tp], i) => {
    const k = lt - tp;
    if (k < 0) bubbles += `<circle cx="${x}" cy="${y + Math.sin(t * 3 + i) * 6}" r="${34 - i * 6}" fill="#fff" opacity=".9" filter="url(#ds)"/>`;
    else if (k < .3) for (let j = 0; j < 8; j++) { const a = j / 8 * 6.28; bubbles += `<circle cx="${x + Math.cos(a) * (20 + k * 160)}" cy="${y + Math.sin(a) * (20 + k * 160)}" r="4" fill="#fff" opacity="${1 - k / .3}"/>`; }
  });
  return { world: c13_stoop(t) + person(h, t) + c13_maya(t, { mood: 'happy', arms: 'hips' }) + bubbles, hero: h };
}
function sh_answer(t, lt) {
  const after = t > atEnd('h') + .2;
  const h = c13_hero(t, { mood: after ? 'happy' : 'normal' });
  const w = c13_stoop(t) + person(h, t) + c13_maya(t, { mood: after ? 'hearts' : 'shock', arms: after ? 'heart' : 'down' }) + say(t, 'h', 1060, 330, { max: 22, hold: .3 });
  return { world: w, hero: h, boinkPos: [330, 120] };
}
function sh_skip(t, lt) {
  const k = seg(lt, .6, 5), mx = c13_MX + k * 700;
  const h = c13_hero(t, { mood: 'happy', look: .8, arms: lt > 2 ? 'up' : 'down' });
  const w = c13_stoop(t) + person(h, t) + char('friend', t, mx, 66, { walk: k > 0 && k < 1 ? lt * 11 : null, dy: k > 0 && k < 1 ? -Math.abs(Math.sin(lt * 5.5)) * 14 : 0, look: 1, mood: 'happy', arms: 'up' });
  return { world: w, hero: h };
}
// --- timeline ---
MUS('groove');
S(sh_door, { cam: [C(1.0, 680, 370), C(1.4, 760, 410)] }); X('doorbell', 0, { amp: .3 }); X('squeak', .5, { amp: .12 }); Wt(.5); L('a', .3);
S(sh_mayaQ, { cam: [C(1.7, 620, 360), C(1.95, 620, 350)] }); L('b', .35);
S(sh_whisper, { cam: [C(1.5, 560, 380), C(1.75, 560, 370)] }); X('whoosh', -.1, { dur: .3, amp: .3 }); X('whisper', .2, { amp: .14 }); X('whisper', 1.9, { amp: .12 }); L('c', .3);
S(sh_list, { cam: [C(.95, 640, 360), C(1.3, 760, 350)] }); X('taps', .5, { n: 10, amp: .12 }); L('d', .35);
MUS('break');
S(sh_imagine1, { cam: [C(1.15, 860, 370), C(1.45, 940, 360)] }); X('boink', 1.0, { amp: .15 }); L('e', .3);
S(sh_imagine2, { cam: [C(1.5, 940, 360), C(1.15, 860, 370)] }); X('trombone', .4, { amp: .2 }); L('f', .3);
S(sh_pop, { cam: [C(1.9, 860, 380), C(2.2, 860, 380)] }); X('bubblepop', .3); X('bubblepop', .9); X('bubblepop', 1.5); L('g', .4);
MUS('soft');
S(sh_answer, { cam: [C(1.15, 760, 390), C(1.85, 820, 410)] }); L('h', .15); E(+1); Wt(.7);
MUS('busy');
S(sh_skip, { cam: [C(1.25, 760, 400), C(.92, 980, 350)] }); L('i', 1.0);
END(.3);
