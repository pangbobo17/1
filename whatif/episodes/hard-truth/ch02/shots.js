// ch02 — Monday: The rule  (storyboard 1.1–1.12)  counter 4'10" -> 4'9"
const H58 = 58 * PX_PER_IN;
// --- scene functions: (t, lt, shot) -> {world, hero, screen, cam?} ---
function sh_sneaker(t, lt) {
  const r = Math.sin(lt * 9) * 25;
  const h = hero(t, 640, { arms: 'phone', hands: [[-19, -36], [14, -70 + Math.sin(lt * 9) * 3]], hold: `<g transform="scale(1.7)">${SNEAKER(r)}</g>`, look: .6, lookY: .4, mood: 'squint' });
  return { world: bedroomDay(t) + person(h, t), hero: h, screen: pacer(t, 0, 'MONDAY', 7, 42, 7, 49, 3.4) };
}
function sh_door(t, lt) {
  const pat = Math.sin(lt * 14) > 0 ? 0 : 4;
  const h = hero(t, 1100, { arms: 'point', hands: [[-19, -36], [34 + pat, -70]], mood: 'squint', look: 1 });
  return { world: bedroomDay(t) + person(h, t), hero: h };
}
function sh_gravity(t, lt) {
  const h = hero(t, 640, { mood: 'squint', lookY: -1.2, arms: 'hips', rot: -3 + Math.sin(lt * 3) });
  return { world: bedroomDay(t) + person(h, t), hero: h };
}
function sh_tape(t, lt) {
  const grow = ioc(seg(lt, .1, 1.2));
  const show69 = at('d') + 1.15 <= t, show58 = at('d') + 2.4 <= t;
  const marks = [];
  if (show69) marks.push([69, '5\'9" this morning', '#2f80ed']);
  if (show58) marks.push([58, '4\'10" now', '#ff3b5c']);
  const h = hero(t, 560, { mood: show58 ? 'shock' : 'normal', look: .8 });
  return { world: bedroomDay(t) + person(h, t) + tapeMeasure(660, 72 * grow, PX_PER_IN, marks), hero: h };
}
// mirror scenes: hero at x=470 facing right; reflection inside mirror (flipped)
function mirrorScene(t, lt, o = {}) {
  const h = hero(t, 470, Object.assign({ look: 1 }, o));
  const refl = Object.assign({}, h, { x: 900, flip: true, talk: h.talk });
  let w = bathroomSide(t) + mirrorBack() + mirrorFront(`<rect x="${MIR.x}" y="${GROUND - 4}" width="${MIR.w}" height="40" fill="#8fbccc"/>` + person(refl, t));
  if (o.note) w += o.note;
  w += person(h, t);
  return { world: w, hero: h, reflTop: refl.top };
}

function stepFix(t, lt) { // walk-in variant
  const x = lerp(240, 470, ioc(seg(lt, 0, 1.3)));
  const h = hero(t, x, { look: 1, walk: lt < 1.3 ? lt * 9 : null });
  const refl = Object.assign({}, h, { x: 1370 - x, flip: true });
  const w = bathroomSide(t) + mirrorBack() + mirrorFront(`<rect x="${MIR.x}" y="${GROUND - 4}" width="${MIR.w}" height="40" fill="#8fbccc"/>` + person(refl, t)) + person(h, t);
  return { world: w, hero: h };
}
function sh_handsome(t, lt) {
  const lying = t >= at('f') && t < atEnd('f') + .1;
  const r = mirrorScene(t, lt, { arms: lying ? 'thumb' : 'down', mood: lying ? 'happy' : undefined });
  r.world += say(t, 'f', 960, 330, { tail: 'right' });
  return r;
}
function sh_okay(t) { return mirrorScene(t, 0, { mood: 'normal' }); }
function sh_fine(t) { const r = mirrorScene(t, 0, { mood: 'worried', look: .6 }); r.world += say(t, 'h', 940, 340, { tail: 'right' }); return r; }
function sh_nod(t, lt) { return mirrorScene(t, lt, { dy: Math.max(0, Math.sin(lt * 6)) * 6, mood: 'normal' }); }
function sh_eyes(t) { return mirrorScene(t, 0, { mood: 'squint', look: 1 }); }
function sh_hamster(t, lt) {
  const r = mirrorScene(t, lt, { mood: 'worried', look: .3, lookY: -1 });
  const inner = `<rect x="-150" y="22" width="300" height="22" rx="11" fill="#fff" stroke="#b8c4cc" stroke-width="3"/><path d="M-120,44 q120,50 240,0" fill="#e6eef2"/><rect x="90" y="-40" width="14" height="62" rx="5" fill="#b8c4cc"/>` + person(Object.assign({}, HERO, { x: -40, y: 24, h: 46, mood: 'shock', sweat: true }), t) + hamster(40, 24, 1.1) + label(0, -66, 'FRIDAY', 30, 700, '#ff3b5c');
  r.world += thought(t, at('k') - .1, atEnd('k') + .4, 1010, 210, 360, 240, inner, { tailTo: [-190, 140] });
  return r;
}
function sh_rule(t, lt) {
  const k = pop(t, at('l') + DUR.l * .55, .4);
  return mirrorScene(t, lt, { dy: Math.max(0, Math.sin(lt * 5)) * 4, mood: lt > 1 ? 'happy' : 'normal', arms: lt > 2.2 ? 'thumb' : 'down', note: stickyNote(MIR.x + 250, MIR.y + 90, ['1 WEEK', '0 LIES'], k, 5) });
}
// --- timeline ---
const camH = (x, frac = .55, dy = 0, hpx = H58) => camOn(x, GROUND, hpx, frac, dy);
const MIRW = [C(1.3, 560, 400), C(1.05, 700, 370)];
MUS('groove');
S(sh_sneaker, { cam: [camH(640, .5), camH(640, .56)] }); Wt(.25); L('a', .3);
S(sh_door, { cam: [C(2.0, 1130, 330), C(2.15, 1135, 335)] }); L('b', .3);
S(sh_gravity, { cam: [C(1.0, 640, 360), C(1.08, 640, 340)] }); L('c', .4);
S(sh_tape, { cam: [C(1.45, 680, 420), C(1.55, 680, 410)] }); X('whoosh', .1, { dur: .5, amp: .4 }); X('clink', 1.2); L('d', .5);
S(stepFix, { cam: [C(1.0, 640, 370), C(1.05, 650, 375)] }); X('pop', .2); L('e', .3);
S(sh_handsome, { cam: [C(1.6, 860, 390), C(1.95, 890, 370)] }); Wt(.1); L('f', .15); E(-1); Wt(.9);
S(sh_okay, { cam: [C(1.15, 690, 380), C(1.35, 640, 390)] }); L('g', .7);
S(sh_fine, { cam: [C(1.6, 880, 380), C(1.95, 890, 370)] }); L('h', .9);
S(sh_nod, { cam: [C(1.1, 680, 390), C(1.35, 640, 390)] }); L('i', .3);
S(sh_eyes, { cam: [C(2.7, 470, 440), C(3.1, 470, 435)] }); MUS('break'); X('drone', 0, { amp: .18, d: 3 }); L('j', .5);
S(sh_hamster, { cam: [C(1.0, 640, 360), C(1.2, 760, 330)] }); MUS('groove'); L('k', .4);
S(sh_rule, { cam: MIRW.concat() }); L('l', 1.0);
END(.3);
