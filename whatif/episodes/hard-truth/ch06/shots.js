// ch06 — Tuesday afternoon: Going viral (storyboard 5.1–5.12)  counter 4'0" -> 3'11" -> 2'0"
CH.cue = 'mischief';
const c06_PPI = 6.9; // in-stream scale: 4'0" ≈ 330px, 2'0" ≈ 165px
// ---------- office ----------
function c06_office(t, lt, o = {}) {
  const h = hero(t, 720, Object.assign({ look: -1 }, o.h || {}));
  let w = office(t);
  if (!o.noKyle) w += char('kyle', t, 330, 70, Object.assign({ look: 1, arms: 'phone', hands: [[-19, -36], [16, -74]], hold: `<rect x="-6" y="-14" width="13" height="20" rx="2.5" fill="#2b2f45"/><circle cx="4" cy="-10" r="2" fill="#ff3b5c" opacity="${Math.sin(t * 8) > 0 ? 1 : .2}"/>`, mood: 'squint' }, o.k || {}));
  w += person(h, t) + officeFront(t);
  return { world: w, hero: h };
}
function c06_film(t, lt) {
  const r = c06_office(t, lt, { h: { mood: 'worried', sweat: true } });
  // phone viewfinder frame around hero
  const k = pop(t, at('a') + .5, .3);
  if (k) r.world += `<g opacity="${clamp(k)}"><rect x="600" y="300" width="240" height="320" rx="8" fill="none" stroke="#ff3b5c" stroke-width="4" stroke-dasharray="30 200"/>${label(612, 322, '● REC', 18, 700, '#ff3b5c', 'start')}</g>`;
  return r;
}
function c06_views(t, lt) {
  const v = Math.round(12000000 * Math.pow(ioc(seg(lt, .2, 2.3)), 1.5));
  const inner = `<rect x="-118" y="-246" width="236" height="150" rx="28" fill="#e8dff5"/>` + person(Object.assign({}, HERO, { x: 0, y: -100, h: 120, mood: 'shock' }), t)
    + `<circle cx="0" cy="-170" r="26" fill="#000" opacity=".35"/><path d="M-8,-182 l20,12 l-20,12z" fill="#fff"/>`
    + label(-100, -62, 'GUY SHRINKS WHEN', 15, 700, '#1b1a2a', 'start') + label(-100, -42, 'HE LIES (NOT CLICKBAIT)', 15, 700, '#1b1a2a', 'start') + label(-100, -18, 'kyle_irl · 2 hours ago', 12, 500, '#8a8aa0', 'start')
    + `<rect x="-100" y="10" width="200" height="90" rx="18" fill="#f1f1f4"/>` + label(0, 66, v.toLocaleString('en-US'), 34, 700, '#ff3b5c') + label(0, 122, 'views', 20, 600, '#6d6880')
    + [0, 1, 2].map(i => `<g transform="translate(${-60 + i * 60},${170 + Math.sin(t * 6 + i) * 4})"><path d="M0,8 C-12,0 -9,-11 0,-5 C9,-11 12,0 0,8Z" fill="#ff7fb0"/></g>`).join('');
  return { world: `<rect x="-400" y="-300" width="2100" height="1300" fill="#2f3e66"/>` + phone(640, 345, 1.1 + lt * .02, inner, { rot: Math.sin(lt * 1.5) * 2 }), noBoink: true };
}
function c06_detector(t, lt) {
  const r = c06_office(t, lt, { h: { mood: 'worried' } });
  const k = pop(t, at('c') + .3, .35);
  if (k) r.world += `<g transform="translate(930,250) scale(${k}) rotate(-4)" filter="url(#ds)"><rect x="-150" y="-36" width="300" height="72" rx="14" fill="#ffd23f" stroke="#1b1a2a" stroke-width="4"/>${label(0, 14, 'LIE DETECTOR', 38, 700, '#1b1a2a')}<path d="M-150,10 L-${210 + Math.sin(t * 8) * 8},60" stroke="#1b1a2a" stroke-width="6" stroke-linecap="round"/><path d="M-${222 + Math.sin(t * 8) * 8},68 l20,-24 l8,20z" fill="#1b1a2a"/></g>`;
  return r;
}
function c06_coin(x, y, lt, ph) { const sx = Math.cos(lt * 7 + ph); return `<g transform="translate(${x},${y + Math.abs(Math.sin(lt * 3.5 + ph)) * -30}) scale(${sx},1)"><circle r="30" fill="${sx > 0 ? '#ffd23f' : '#f2b705'}" stroke="#c98f00" stroke-width="4"/>${label(0, 10, sx > 0 ? 'H' : 'T', 28, 700, '#c98f00')}</g>`; }
function c06_fact(t, lt) {
  const r = c06_office(t, lt, { h: { mood: 'worried' } });
  r.blur = true;
  r.screen = factBig(t, at('d') - .1, { big: '54%', lines: ['lie-detection accuracy in lab studies'], src: 'Bond & DePaulo, 2006', col: '#b9a3e3', bigCol: '#7b5cc4' })
    + (t > at('d') + DUR.d * .6 ? c06_coin(380, 300, lt, 0) + c06_coin(900, 300, lt, 1.6) : '');
  return r;
}
function c06_stamp(t, lt) {
  const r = c06_office(t, lt, { noKyle: true, h: { mood: 'normal' } });
  const t0 = at('e') + .45, k = t < t0 ? 0 : clamp((t - t0) / .14), s = 2.4 - 1.4 * k;
  if (t >= t0) r.world += `<g transform="translate(880,250) rotate(-12) scale(${s})" opacity="${k}"><rect x="-120" y="-50" width="240" height="100" rx="12" fill="none" stroke="#ff3b5c" stroke-width="10"/>${label(0, 26, '100%', 72, 700, '#ff3b5c')}</g>`;
  return r;
}
// ---------- livestream ----------
const c06_FILL = ['first', 'W', 'lol', 'hi from ohio', 'ask him stuff', 'is this real', 'no way', 'kyle sent me', '👀', 'bro is SHRINKING', 'mods??', 'test him', 'real or cgi', 'say something'];
const c06_USERS = [['#4ecdc4', 'moonfan22'], ['#ffd23f', 'xX_kev'], ['#ff7fb0', 'bea.r'], ['#a3e635', 'kyle_irl'], ['#ff7a3d', 'momof3'], ['#8ec5e8', 'truthbot'], ['#b9a3e3', 'zz_top'], ['#ffb347', 'dan.k']];
let c06_CH = null;
function c06_buildChat() {
  const L0 = at('f'), E = TL.end, out = [];
  // filler: every .7s normally, faster when chat floods
  const flood = [[at('h') + .4, at('h') + 2.8, 9], [at('i') + DUR.i, at('j'), 7], [at('j'), E, 12]];
  let t = L0 - 1.5, i = 0;
  while (t < E) {
    const f = flood.find(([a, b]) => t >= a && t < b);
    const u = c06_USERS[Math.floor(rnd(i * 3.1) * c06_USERS.length)];
    const pool = t > at('h') && t < at('h') + 3 ? ['?????', 'HE FROZE', 'SAY IT', 'OMG', 'LMAO', 'no answer = answer', '💀💀💀'] : (t > at('j') ? ['ask about pizza', 'LMAOOOO', 'BOINK', 'he\'s tiny', 'again!!', 'cry at movies?', 'kyle bestie?', 'are u ok', '📉📉'] : c06_FILL);
    out.push([t, u[0], u[1], pool[Math.floor(rnd(i * 7.7 + 1) * pool.length)]]);
    t += f ? 1 / f[2] : .7; i++;
  }
  const key = [[at('f') + 1.2, 'moonfan22', '#4ecdc4', 'was the moon landing fake', 1], [atEnd('g') + .15, 'truthbot', '#8ec5e8', 'CONFIRMED', 1], [at('h') - .2, 'xX_kev', '#ffd23f', 'do u like ur boss', 1], [at('i') - .5, 'kyle_irl', '#a3e635', "rate kyle's haircut", 1], [atEnd('i') + .3, 'momof3', '#ff7a3d', 'LMAOOOO', 1]];
  for (const [kt, u, c, m] of key) out.push([kt, c, u, m, 1]);
  out.sort((a, b) => a[0] - b[0]); c06_CH = out;
}
function c06_chat(t) {
  if (!c06_CH) c06_buildChat();
  const vis = c06_CH.filter(m => m[0] <= t).slice(-7);
  let s = `<rect x="880" y="60" width="360" height="540" rx="16" fill="#201d2c"/>${label(900, 96, 'LIVE CHAT', 18, 700, '#9b95b3', 'start')}<clipPath id="c06cc"><rect x="880" y="110" width="360" height="480"/></clipPath><g clip-path="url(#c06cc)">`;
  vis.forEach((m, j) => {
    const fromBottom = vis.length - 1 - j, slide = (1 - clamp((t - m[0]) / .15)) * 62;
    const y = 560 - fromBottom * 64 + slide;
    if (m[4]) s += `<rect x="890" y="${y - 30}" width="340" height="60" rx="10" fill="#3a3550"/>`;
    s += label(902, y - 8, esc(m[2]), 16, 700, m[1], 'start') + label(902, y + 16, esc(m[3]), m[4] ? 21 : 18, m[4] ? 700 : 500, '#fff', 'start');
  });
  return s + `</g>`;
}
function c06_live(t, lt, o = {}) {
  const viewers = (2.1 + (t - at('f')) * .045).toFixed(1);
  const h = hero(t, 450, Object.assign({ ppi: c06_PPI, look: .5 }, o.h || {}));
  let w = `<rect x="-400" y="-300" width="2100" height="1200" fill="#14121c"/><clipPath id="c06sc"><rect x="40" y="60" width="820" height="540" rx="16"/></clipPath><g clip-path="url(#c06sc)"><rect x="40" y="60" width="820" height="540" fill="#e8dff5"/>`;
  w += `<rect x="560" y="130" width="140" height="190" rx="6" fill="#ff7a3d"/>${label(630, 210, 'SHARK', 30, 700, '#fff')}${label(630, 245, 'WEEK', 30, 700, '#ffd23f')}<rect x="40" y="560" width="820" height="40" fill="#cfc4e3"/>`;
  w += person(h, t);
  if (o.ticker) {
    const msg = 'BREAKING: 3 SENATORS CANCEL INTERVIEWS  •  REALITY STAR SUES LIE-DETECTOR GUY  •  ';
    const off = ((t - o.ticker) * 140) % (msg.length * 15.5);
    w += `<rect x="40" y="520" width="820" height="50" fill="#ff3b5c"/><rect x="40" y="520" width="150" height="50" fill="#1b1a2a"/>`;
    w += `<clipPath id="c06tk"><rect x="190" y="520" width="670" height="50"/></clipPath><g clip-path="url(#c06tk)">${label(860 - off, 554, msg + msg, 26, 700, '#fff', 'start')}</g>${label(115, 554, 'NEWS', 26, 700, '#ffd23f')}`;
  }
  w += `</g><rect x="40" y="60" width="820" height="540" rx="16" fill="none" stroke="#2c2a3a" stroke-width="4"/>`;
  w += `<rect x="60" y="80" width="90" height="34" rx="8" fill="#ff3b5c" opacity="${.75 + .25 * Math.sin(t * 6)}"/>${label(105, 104, 'LIVE', 20, 700, '#fff')}<rect x="160" y="80" width="180" height="34" rx="8" fill="#000" opacity=".5"/>${label(250, 104, viewers + 'M watching', 18, 600, '#fff')}`;
  w += c06_chat(t);
  if (o.extra) w += o.extra;
  return { world: w, hero: h, drift: o.drift, boinkPos: [700, 170] };
}
function c06_golive(t, lt) { const r = c06_live(t, lt, { h: { mood: 'worried', sweat: true } }); return r; }
function c06_moon(t, lt) { const r = c06_live(t, lt, { h: { mood: 'normal' } }); r.world += say(t, 'g', 610, 250, { tail: 'left' }); return r; }
function c06_boss(t, lt) {
  const fr = t > at('h') - .1 && t < at('h') + 2.6;
  return c06_live(t, lt, { h: { mood: fr ? 'shock' : 'worried', sweat: true, dy: 0, rot: fr ? Math.sin(t * 40) * 1.2 : 0 } });
}
function c06_kyle(t, lt) {
  const lying = t >= at('i') && t < atEnd('i') + .05;
  const r = c06_live(t, lt, { h: { arms: lying ? 'thumb' : 'down', mood: lying ? 'happy' : undefined, sweat: true } });
  r.world += say(t, 'i', 620, 250);
  return r;
}
function c06_mont(t, lt) {
  const m = ['m1', 'm2', 'm3', 'm4'].find(k => t >= at(k) - .05 && t < at(k) + 2.6) || 'm4';
  const [q, a] = LINES[m].split('? ');
  const r = c06_live(t, lt, { h: { mood: undefined, sweat: true } });
  const v = TL.vo.find(v => v.k === m);
  r.world += bubbleW(t, v.t, v.t + 1.55, 470, 150, q + '?', { fill: '#3a3550', ink: '#fff', tail: 'right', fs: 28 });
  r.world += bubbleW(t, v.t + .45, v.t + Math.max(1.6, v.d), 640, 270, a, { fs: 28 });
  return r;
}
function c06_tiny(t, lt) { return c06_live(t, lt, { ticker: at('k') - .3, h: { mood: 'worried', sweat: true } }); }
// ---------- timeline ----------
const camLive = [C(1.0, 640, 360), C(1.04, 640, 360)];
const camStreamCU = [C(1.55, 450, 330), C(1.7, 450, 330)];
const camChat = [C(1.6, 1000, 380), C(1.7, 1010, 390)];
MUS('groove');
S(c06_film, { cam: [C(1.15, 560, 390), C(1.3, 600, 390)] }); M('p0'); X('shutter', .6); L('a', .3);
S(c06_views, { cam: [C(1.0, 640, 360), C(1.08, 640, 350)] }); X('notif', .3, { n: 16 }); L('b', .5);
S(c06_detector, { cam: [C(1.05, 640, 370), C(1.25, 760, 360)] }); L('c', .35);
S(c06_fact, { cam: [C(1.1, 640, 370), C(1.2, 640, 370)] }); X('cardpop', -.1); X('coin', DUR.d * .6); X('coin', DUR.d * .6 + .5); L('d', .4);
S(c06_stamp, { cam: [C(1.8, 820, 360), C(1.95, 830, 355)] }); X('stamp', .45); L('e', .5);
S(c06_golive, { cam: [C(1.25, 760, 390), C(1.0, 640, 360)] }); X('chime'); MUS('busy'); L('f', .3);
S(c06_moon, { cam: camChat }); Wt(.9);
S(c06_moon, { cam: camStreamCU }); L('g', 1.0);
S(c06_boss, { cam: camLive }); Wt(.2); L('h', .3); X('notif', -1.8, { n: 22 });
S(c06_boss, { cam: camChat }); Wt(.5);
S(c06_kyle, { cam: camStreamCU }); L('i', .1); E(-1); Wt(.6);
S(c06_kyle, { cam: camChat }); Wt(.7);
S(c06_live, { cam: [C(1.0, 640, 360), C(1.15, 700, 360)] }); L('j', .15);
// montage: 23 BOINKs = 6+6+6+5 at 4/sec, bursts start with each line (under and after)
[['m1', 6], ['m2', 6], ['m3', 6], ['m4', 5]].forEach(([k, n], i) => {
  S(c06_mont, { cam: i % 2 ? camLive : [C(1.35, 520, 330), C(1.45, 520, 330)] });
  const t0 = TL.cur; L(k, 0); const e1 = TL.cur; TL.cur = t0 + .35; EB(-1, n); TL.cur = Math.max(e1, TL.cur) + .15;
});
MUS('groove');
S(c06_tiny, { cam: [C(1.0, 640, 360), C(1.1, 560, 380)] }); X('blips', .2, { n: 4 }); L('k', .3);
S(c06_tiny, { cam: [C(1.7, 450, 420), C(1.85, 450, 430)] }); Wt(1.0);
CH.overlay = t => pacer(t, .2, 'TUESDAY', 14, 10, 18, 30, 3.6);
END(.3);
