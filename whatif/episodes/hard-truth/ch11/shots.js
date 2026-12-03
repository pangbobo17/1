function c11_sweater(h, t) {
  const s = h.h / 100;
  return `<g transform="translate(${h.x},${h.y + (h.dy || 0)}) rotate(${h.rot || 0}) scale(${s * h.sq[0]},${s * h.sq[1]})"><path d="M-17,-64 Q-21,-62 -21,-52 L-20,-28 L20,-28 L21,-52 Q21,-62 17,-64Z" fill="#e94b5a"/>`
    + [-56, -46, -36].map(y => `<rect x="-20.5" y="${y}" width="41" height="4" fill="#fff" opacity=".9"/>`).join('')
    + `<rect x="-14" y="-69" width="28" height="8" rx="4" fill="#c73745"/><path d="M-21,-50 l-6,12 M21,-50 l6,12" stroke="#e94b5a" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-42" r="5" fill="#c9c4b8"/></g>`;
}
// ch11 — Thursday: The comeback (storyboard 10.1–10.8)  counter 3" -> 2'7"
const c11_Eat = t => E(+1, t - TL.cur);
const TABLE_Y = 480;
// macro table-top: hero drawn at large ppi standing on tablecloth; giant meatloaf plate
function c11_table(t, ppi) {
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#ffe7cc"/>`;
  for (let x = -400; x < 1700; x += 120) s += `<rect x="${x}" y="-300" width="52" height="900" fill="#ffdcb8" opacity=".5"/>`;
  s += `<circle cx="1050" cy="120" r="260" fill="url(#lamp)"/>`;
  s += `<rect x="-400" y="${GROUND}" width="2100" height="500" fill="#f08a5d"/>`;
  for (let x = -400; x < 1700; x += 80) for (let y = GROUND; y < 1100; y += 80) if (((x + y) / 80) % 2 === 0) s += `<rect x="${x}" y="${y}" width="80" height="80" fill="#fff" opacity=".22"/>`;
  const pr = 5 * ppi;
  s += `<ellipse cx="${1000 + pr * .3}" cy="${GROUND + 14}" rx="${pr * 1.1}" ry="${pr * .28}" fill="#fff"/><ellipse cx="${1000 + pr * .3}" cy="${GROUND + 8}" rx="${pr * .8}" ry="${pr * .18}" fill="#eef0f4"/>`;
  s += `<rect x="${1000 - pr * .3}" y="${GROUND - pr * .45}" width="${pr * 1.2}" height="${pr * .5}" rx="${pr * .12}" fill="#9a4a2c"/><rect x="${1000 - pr * .3}" y="${GROUND - pr * .45}" width="${pr * 1.2}" height="${pr * .1}" rx="${pr * .05}" fill="#d9472b"/>`;
  return s;
}
function sh_wide(t, lt) {
  const h = hero(t, 745, { y: TABLE_Y, look: -1, mood: 'worried' });
  const w = kitchen(t) + char('mom', t, 690, 64, { look: 1, mood: 'normal', arms: 'hips' }) + kitchenFront() + person(h, t) + c11_sweater(h, t);
  return { world: w, hero: h, screen: pacer(t, 0, 'THURSDAY', 8, 10, 8, 14, 3.2) };
}
function sh_macro(t, lt) {
  const ppi = 48, h = hero(t, 560, { ppi, look: 1, mood: t > at('b') + 1.2 ? undefined : 'worried', sweat: true });
  return { world: c11_table(t, ppi) + person(h, t) + c11_sweater(h, t), hero: h };
}
function sh_momclose(t) {
  const w = kitchen(t) + char('mom', t, 640, 64, { look: -1, lookY: .6, mood: 'worried', arms: 'heart' }) + kitchenFront().replace(/x="610"/, 'x="610"') + say(t, 'c', 800, 300);
  return { world: w };
}
function sh_laugh(t, lt) {
  const shakeL = Math.sin(lt * 22) * 3;
  const h = hero(t, 745, { y: TABLE_Y, look: -1, mood: 'happy', arms: 'up', dy: -Math.abs(Math.sin(lt * 11)) * 3 });
  const w = kitchen(t) + char('mom', t, 690, 64, { look: 1, mood: 'happy', arms: 'up', dy: -Math.abs(Math.sin(lt * 10)) * 6, rot: shakeL }) + kitchenFront() + person(h, t) + c11_sweater(h, t);
  return { world: w, hero: h };
}
function sh_office(t, lt) {
  const nod = t > at('e') + 4.6 ? Math.max(0, Math.sin((t - at('e')) * 7)) * 4 : 0;
  const h = hero(t, 860, { y: 482, look: -1, mood: t < at('e') + 4.4 ? 'worried' : undefined, sweat: t < at('e') + 4.4 });
  const w = office(t) + officeFront(t) + char('boss', t, 700, 72, { look: 1, mood: t > at('e') + 4.6 ? 'happy' : 'normal', arms: 'hips', dy: nod }) + person(h, t);
  return { world: w, hero: h };
}
function sh_neighbor(t, lt) {
  const relief = t > at('f') + 2.4;
  const h = hero(t, 760, { look: -1, mood: relief ? 'happy' : 'worried' });
  const w = street(t) + char('neighbor', t, 600, 68, { look: 1, mood: relief ? 'happy' : 'normal', arms: relief ? 'down' : 'up', rot: relief ? 0 : Math.sin(lt * 8) * 2 }) + person(h, t);
  return { world: w, hero: h };
}
function sh_mont(bg, who, inch, hx) {
  return (t, lt) => {
    const h = hero(t, hx, { look: -1, arms: lt > .2 && lt < 2 ? 'point' : 'down', mood: undefined });
    let w = (bg === 'kitchen' ? kitchen(t) : bg === 'office' ? office(t) : street(t));
    w += char(who, t, hx - 220, inch, { look: 1, mood: 'shock' }) + person(h, t);
    const key = bg === 'kitchen' ? 'm1' : bg === 'office' ? 'm2' : 'm3';
    w += say(t, key, hx - 70, h.top - 50, { fs: 26, tail: 'right' });
    return { world: w, hero: h };
  };
}
function sh_night(t, lt) {
  const h = hero(t, 640, { mood: 'squint', look: 0, rot: -4 + Math.sin(lt * 1.5) * 2, dy: Math.sin(lt * 2) * 2, arms: 'down' });
  return { world: bedroomNight(t) + person(h, t), hero: h, screen: pacer(t, t - lt, 'THURSDAY', 23, 58, 24, 0, 3.4) };
}
// --- timeline ---
CH.drift = 16;
MUS('groove');
S(sh_wide, { cam: [C(1.85, 730, 400), C(2.05, 750, 410)] }); Wt(.3); L('a', .35);
S(sh_macro, { cam: [C(0.95, 700, 370), C(1.35, 600, 420)] }); L('b', .1); E(+1); Wt(.85);
S(sh_momclose, { cam: [C(2.0, 680, 330), C(2.2, 690, 330)] }); L('c', .3);
S(sh_laugh, { cam: [C(1.9, 740, 400), C(1.7, 740, 400)] }); L('d', .9);
S(sh_office, { cam: [C(1.5, 760, 400), C(2.2, 830, 440)] }); M('e0'); L('e', .4); c11_Eat(at('e') + 4.35);
TL.shots.push({ a: at('e') + 4.6, f: sh_office, cam: [C(2.4, 720, 330), C(2.0, 760, 380)] });
S(sh_neighbor, { cam: [C(1.5, 680, 420), C(2.3, 720, 500)] }); L('f', .3); c11_Eat(at('f') + 2.3);
TL.shots.push({ a: at('f') + 2.8, f: sh_neighbor, cam: [C(2.2, 620, 380), C(1.8, 660, 420)] }); X('cymbal', at('f') + 2.4 - TL.cur, { amp: .2 });
MUS('busy');
S(sh_mont('kitchen', 'mom', 64, 760), { cam: [C(1.45, 640, 450), C(1.8, 720, 480)] }); L('m1', .05); EB(+1, 8);
S(sh_mont('office', 'boss', 72, 760), { cam: [C(1.8, 720, 470), C(1.45, 660, 440)] }); L('m2', .05); EB(+1, 8);
S(sh_mont('street', 'friend', 66, 760), { cam: [C(1.35, 660, 430), C(1.7, 720, 470)] }); L('m3', .05); EB(+1, 9); Wt(.25);
MUS('soft');
S(sh_night, { cam: [C(1.2, 640, 380), C(1.9, 640, 460)] }); X('chime', .3, { amp: .25 }); Wt(.4); L('g', 1.0);
END(.3);
