// ch04 — Monday night: The dating app (storyboard 3.1–3.10). Counter holds at 4'9"; "...Not at all." = true, no BOINK.
const c04_blanket = `<path d="M600,470 Q800,440 1000,460 L1000,540 L600,540Z" fill="#7986cb"/><path d="M600,470 Q800,440 1000,460" stroke="#9aa5e0" stroke-width="6" fill="none"/>`;
function c04_inBed(t, o = {}) {
  const h = hero(t, 720, Object.assign({ y: 520, arms: 'phone', look: .3, lookY: .7 }, o));
  const headY = h.y - h.h * .83;
  const glow = `<circle cx="${h.x + 10}" cy="${headY + 10}" r="${70 + Math.sin(t * 3) * 4}" fill="#9fd3ff" opacity=".28" filter="url(#blur6)"/>`;
  return { world: bedroomNight(t) + glow + person(h, t) + c04_blanket, hero: h };
}
// app UI inside phone (phone-local coords, screen 236x492 centered)
const c04_ROWS = [['6\'0"', '4\'9"', 'c'], ['Loves hiking', 'Has hiked once', 'd'], ['Fluent in French', 'Knows "croissant"', 'e']];
function c04_app(t) {
  let s = `<rect x="-118" y="-246" width="236" height="170" rx="26" fill="#ffd9c7"/>` + `<g transform="translate(0,-82)">${person(Object.assign({}, HERO, { x: 0, y: 0, h: 26 * PX_PER_IN, mood: 'happy', arms: 'thumb' }), t)}</g>`;
  s += `<path d="M-100,-222 c-8,-10 -22,0 -10,12 l10,9 l10,-9 c12,-12 -2,-22 -10,-12z" fill="#ff5a7a"/>` + label(-82, -206, 'Profile', 16, 700, '#ff5a7a', 'start');
  s += label(-100, -46, 'You, 27', 22, 700, '#1b1a2a', 'start');
  c04_ROWS.forEach(([a, b, k], i) => {
    const y = -6 + i * 62, t0 = at(k) + .25, st = seg(t, t0, t0 + .3), ty = seg(t, t0 + .35, t0 + 1.1);
    s += `<text x="-100" y="${y}" ${F} font-size="16" fill="${st > 0 ? '#aaa' : '#1b1a2a'}" font-weight="${st > 0 ? 400 : 600}">${esc(a)}</text>`;
    if (st > 0) s += `<path d="M-102,${y - 5} h${(a.length * 8.2 + 4) * st}" stroke="#ff3b5c" stroke-width="2.4"/>`;
    if (ty > 0) { const n = Math.ceil(b.length * ty); s += label(-100, y + 24, esc(b.slice(0, n)) + (ty < 1 && Math.floor(t * 6) % 2 ? '|' : ''), 18, 600, '#ff7a3d', 'start'); }
  });
  const f0 = at('f'), m = Math.max(0, Math.round(12 - 12 * ioc(seg(t, f0 + .2, f0 + DUR.f + .3))));
  s += `<rect x="-100" y="182" width="200" height="40" rx="20" fill="#f1f1f4"/>` + label(0, 208, `Matches: ${m}`, 18, 700, m < 12 ? '#ff3b5c' : '#1b1a2a');
  // satisfaction pop-up
  const g0 = at('g');
  if (t > g0 && t < at('j')) {
    const k = pop(t, g0 + .1, .3), pick = t > at('i') + .2;
    s += `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#1b1a2a" opacity="${.45 * clamp(k)}"/><g transform="scale(${k})"><rect x="-104" y="-120" width="208" height="230" rx="18" fill="#fff"/>`;
    ['How satisfied are', 'you with your', 'experience?'].forEach((l, i) => s += label(0, -84 + i * 22, l, 17, 700));
    ['Very', 'Somewhat', 'Not at all'].forEach((o, i) => { const sel = pick && i === 2; s += `<rect x="-80" y="${-6 + i * 38}" width="160" height="30" rx="15" fill="${sel ? '#ff5a7a' : '#f1f1f4'}"/>` + label(0, 15 + i * 38, o, 15, 600, sel ? '#fff' : '#1b1a2a'); });
    s += `</g>`;
  }
  const j0 = at('j');
  if (t > j0) {
    const k = pop(t, j0 + .1, .35);
    s += `<g transform="translate(0,${-260 + 60 * clamp(k)})" filter="url(#ds)"><rect x="-110" y="0" width="220" height="64" rx="16" fill="#fff8d6" stroke="#ffd23f" stroke-width="3"/><path d="M-96,14 h36 v10 a6,6 0 0 0 0,12 v10 h-36 v-10 a6,6 0 0 0 0,-12z" fill="#ffd23f"/>${label(-50, 28, 'You earned a coupon!', 14, 700, '#1b1a2a', 'start')}${label(-50, 48, '20% OFF Premium', 13, 600, '#ff7a3d', 'start')}</g>`;
  }
  return s;
}
let c04_n = 0;
function sh04_phone(t, lt, sh) {
  if (sh.side == null) sh.side = (c04_n++ % 2) ? 1 : -1;
  const z = .9 + .12 * ioc(seg(t, sh.a, sh.b)), bob = Math.sin(lt * 2.1) * 12;
  const enter = 1 - ioc(seg(lt, 0, .45));
  const px = 640 + sh.side * 700 * enter + Math.sin(lt * 1.3) * 34;
  return { world: bedroomNight(t) + `<rect x="-400" y="-300" width="2100" height="1300" fill="#120f22" opacity=".45"/>`, drift: 30, noBoink: true,
    screen: phone(px, 318 + bob, z, c04_app(t), { rot: Math.sin(lt * 1.4) * 4 + sh.side * 12 * enter }) };
}
function sh04_react(t, lt) { return c04_inBed(t, { mood: lt > .6 ? 'squint' : 'normal', look: .6, lookY: .9 }); }
function sh04_wide(t, lt) { const r = c04_inBed(t); r.screen = pacer(t, 0, 'MONDAY', 23, 48, 23, 52, 3.2); return r; }
function sh04_stare(t, lt) { return c04_inBed(t, { mood: 'normal', look: .3, lookY: .4 }); }
function sh04_type(t, lt) { const r = c04_inBed(t, { mood: 'squint', dy: Math.sin(lt * 20) > .6 ? 1.5 : 0 }); r.world += say(t, 'i', 860, 250, { max: 16 }); return r; }
function sh04_win(t, lt) { return c04_inBed(t, { mood: 'happy', arms: lt > .4 ? 'thumb' : 'phone' }); }
// --- timeline ---
MUS('soft');
S(sh04_wide, { cam: [C(1.0, 680, 360), C(1.15, 720, 360)] }); Wt(.3); L('a', .4);
S(sh04_phone, {}); MUS('groove'); L('b', -DUR.b * .45); S(sh04_react, { cam: [C(1.5, 740, 360), C(1.9, 750, 340)] }); Wt(DUR.b * .45 + .35);
S(sh04_phone, {}); X('typing', .6); L('c', .6);
S(sh04_phone, {}); X('typing', .6); L('d', .5);
S(sh04_phone, {}); X('typing', .6); L('e', .7);
S(sh04_phone, {}); X('blips', .2, { n: 8, amp: .18 }); L('f', .1); S(sh04_react, { cam: [C(1.6, 740, 350), C(2.0, 750, 335)] }); Wt(.9);
S(sh04_phone, {}); X('ding', .1); L('g', .5);
S(sh04_stare, { cam: [C(1.4, 720, 380), C(2.4, 760, 320)] }); MUS('break'); Wt(.4); L('h', 1.2);
S(sh04_type, { cam: [C(2.1, 780, 320), C(2.3, 790, 315)] }); X('taps', 0, { n: 4, amp: .2 }); Wt(.2); L('i', .7);
S(sh04_phone, {}); MUS('groove'); X('coin', .1); L('j', -DUR.j * .45);
S(sh04_win, { cam: [C(1.7, 740, 340), C(2.05, 750, 330)] }); Wt(DUR.j * .45 + 1.1);
END(.3);
