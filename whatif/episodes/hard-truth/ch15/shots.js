// ch15 — Ending + ~7 s end screen (storyboard 14.1–14.8). Counter holds 5'10".
window.CH.fadeOut = 1.2;
const TOAST = `<g><ellipse cx="0" cy="0" rx="44" ry="9" fill="#fff" stroke="#e6e2ee" stroke-width="2"/><rect x="-24" y="-24" width="48" height="22" rx="10" fill="#e9b36b"/><rect x="-20" y="-21" width="40" height="15" rx="7" fill="#f7d79b"/><circle cx="26" cy="-8" r="9" fill="#fff4c4"/><circle cx="26" cy="-8" r="4.5" fill="#ffc93c"/></g>`;
function table(plateX, both) {
  let s = `<rect x="560" y="480" width="460" height="16" rx="6" fill="#f08a5d"/><rect x="580" y="496" width="10" height="104" fill="#c96b42"/><rect x="990" y="496" width="10" height="104" fill="#c96b42"/>`;
  s += `<g transform="translate(${plateX},474)">${TOAST}</g>`;
  if (both) s += `<g transform="translate(660,474)">${TOAST}</g>`;
  return s + `<rect x="760" y="448" width="26" height="32" rx="6" fill="#4ecdc4"/>`;
}
function sc(t, o = {}) {
  const h = hero(t, 900, Object.assign({ look: -1 }, o.h || {}));
  const mom = char('mom', t, o.momX || 330, 64, Object.assign({ look: 1, arms: talking('mom', t) ? 'point' : 'hips', mood: 'happy' }, o.m || {}));
  return { world: kitchen(t) + mom + person(h, t) + table(o.plateX || 820, o.both) + (o.extra || ''), hero: h };
}
function s_wide(t) { const r = sc(t, { plateX: -200 }); r.screen = pacer(t, 0, 'MONDAY', 7, 45, 7, 47, 3.0); return r; }
function s_mom(t) { const r = sc(t, { plateX: -200 }); r.world += say(t, 'b', 440, 300); return r; }
function s_nope(t) { const r = sc(t, { plateX: -200, h: { mood: 'happy', look: -1 } }); r.world += say(t, 'c', 1010, 300, { tail: 'left' }); return r; }
function s_plate(t, lt) {
  const k = ioc(seg(lt, .2, 1.6)), px = lerp(600, 820, k);
  const hx = clamp((px - 40 - 470) / (64 * PX_PER_IN / 100), 10, 60);
  const r = sc(t, { plateX: px, momX: 470, m: { arms: 'point', hands: [[-19, -36], [hx, -46]] } });
  return r;
}
function s_eat(t, lt) {
  const ch = Math.sin(lt * 7) > .3;
  return sc(t, { momX: 600, both: true, plateX: 820, h: { arms: 'phone', hold: FORK, mood: ch ? 'happy' : 'normal' }, m: { arms: 'phone', hold: FORK, mood: 'happy', look: 1 } });
}
function s_cam(t, lt) { return sc(t, { momX: 600, both: true, h: { look: lt > .6 ? 0 : -1, mood: lt > 2 ? 'happy' : 'normal' }, m: { arms: 'hips', mood: 'happy' } }); }
function subBtn(t, t0, x, y, s = 1) {
  const k = pop(t, t0, .4); if (!k) return '';
  const click = t > t0 + 1.0, ck = pop(t, t0 + 1.0, .25);
  const cx = lerp(x + 260, x + 60, ioc(seg(t, t0 + .3, t0 + 1.0))), cy = lerp(y + 160, y + 18, ioc(seg(t, t0 + .3, t0 + 1.0)));
  return `<g transform="translate(${x},${y}) scale(${k * s})" filter="url(#ds)"><rect x="-150" y="-38" width="300" height="76" rx="14" fill="${click ? '#606060' : '#ff0033'}"/>${label(0, 13, click ? 'SUBSCRIBED' : 'SUBSCRIBE', 34, 700, '#fff')}</g>`
    + `<g transform="translate(${x + 190 * s},${y}) scale(${k * s})"><circle r="30" fill="#fff" filter="url(#ds)"/><path d="M-11,8 h22 l-4,-5 v-8 a7,7 0 0 0 -14,0 v8z M-3,11 a3,3 0 0 0 6,0" fill="#1b1a2a" transform="rotate(${click ? Math.sin((t - t0) * 20) * 15 * Math.max(0, 1.6 - (t - t0)) : 0})"/></g>`
    + `<g transform="translate(${cx},${cy}) scale(${1 - .15 * (ck > 0 && t < t0 + 1.25 ? 1 : 0)})"><path d="M0,0 L0,34 L9,26 L15,40 L21,37 L15,24 L27,24Z" fill="#fff" stroke="#1b1a2a" stroke-width="2.5" stroke-linejoin="round"/></g>`;
}
function s_sub(t) { const r = sc(t, { momX: 600, both: true, h: { look: 0, mood: 'happy', arms: 'thumb' }, m: { mood: 'happy' } }); r.screen = subBtn(t, at('g') + .2, 640, 140); return r; }
function s_end(t, lt) {
  const wave = Math.sin(lt * 7);
  let conf = '';
  for (let i = 0; i < 70; i++) { const y = ((lt * (60 + rnd(i) * 70) + rnd(i + 3) * 800) % 820) - 60, x = rnd(i + 7) * 1400 - 60 + Math.sin(lt * 1.5 + i) * 25; conf += `<rect x="${x}" y="${y}" width="14" height="8" rx="2" fill="${['#ff7a3d', '#4ecdc4', '#ffd23f', '#ff7fb0', '#b9a3e3'][i % 5]}" transform="rotate(${lt * 160 + i * 37} ${x} ${y})" opacity=".9"/>`; }
  const h = hero(t, 1010, { look: -.5, mood: 'happy', arms: 'up', hands: [[-19, -36], [27 + wave * 5, -92 + wave * 3]] });
  const w = kitchen(t) + table(-200) + char('mom', t, 820, 64, { look: 1, mood: 'happy', arms: 'up', hands: [[-19, -36], [27 - wave * 5, -92 - wave * 3]] }) + person(h, t);
  const slot = (x, y, i) => { const k = pop(t, TL.marks.end + .2 + i * .25, .4); return `<g transform="translate(${x},${y}) scale(${k})" filter="url(#ds)"><rect x="-210" y="-118" width="420" height="236" rx="18" fill="#1b1a2a" opacity=".88"/><rect x="-200" y="-108" width="400" height="216" rx="12" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10" opacity=".85"/><path d="M-22,-26 v52 l44,-26z" fill="#fff" opacity=".9"/>${label(0, 78, i ? 'WHAT IF… #2' : 'WHAT IF… #1', 22, 700, '#ffd23f')}</g>`; };
  const subk = pop(t, TL.marks.end + .7, .4);
  const sub = `<g transform="translate(700,240) scale(${subk})" filter="url(#ds)"><circle r="96" fill="#1b1a2a" opacity=".88"/><circle r="86" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="12 9"/>${label(0, 10, 'SUBSCRIBE', 26, 700, '#fff')}</g>`;
  return { world: w, hero: h, screen: `<rect width="${W}" height="${H}" fill="#14121c" opacity=".25"/>` + conf + slot(280, 190, 0) + slot(280, 470, 1) + sub };
}
// --- timeline ---
window.CH.cue = 'tender'; MUS('soft', 'tender');
S(s_wide, { cam: [C(1.05, 620, 400), C(1.13, 600, 410)] }); Wt(.3); L('a', .4);
S(s_mom, { cam: [C(1.6, 400, 410), C(1.75, 400, 400)] }); L('b', .3);
S(s_nope, { cam: [C(1.9, 900, 370), C(2.3, 915, 350)] }); L('c', .7);
S(s_plate, { cam: [C(1.9, 720, 430), C(2.05, 740, 430)] }); X('clink', 1.6); L('d', .4);
S(s_eat, { cam: [C(1.7, 760, 400), C(1.0, 640, 370)] }); MUS('groove', 'tender'); X('chewing', 1); L('e', .4);
S(s_cam, { cam: [C(1.4, 820, 390), C(1.9, 900, 365)] }); L('f', .4);
S(s_sub, { cam: [C(1.0, 640, 370), C(1.18, 700, 360)] }); X('pop', .2); X('tap', 1.2, { amp: .4 }); X('ding', 1.3); L('g', 1.6, { dt: 0 });
M('end'); S(s_end, { cam: [C(1.25, 520, 380), C(1.05, 760, 350)] }); X('pop', .2); X('pop', .45); X('pop', .9); Wt(7.0);
END(0);
