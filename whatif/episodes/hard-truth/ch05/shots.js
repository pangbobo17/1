// ch05 — Tuesday: Cracks (storyboard 4.1–4.13). 4'9" -> 4'8" -> 4'7" -> 4'6" -> montage x6 -> 4'0"
function c05_coffee(t) { return coffee().replace(/<path d="M600,330 L640,330 L635,405 L605,405Z"[\s\S]*?Jaosn<\/text>/, ''); }
function c05_cup(x, y = 405, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-20,-75 L20,-75 L15,0 L-15,0Z" fill="#fff"/><rect x="-22" y="-83" width="44" height="10" rx="4" fill="#ff7a3d"/><rect x="-18" y="-50" width="36" height="22" rx="3" fill="#f3e3cf"/>${label(0, -33, 'Jaosn', 11, 600, '#1b1a2a')}</g>`; }
function c05_eyebags(h) { const s = h.h / 100, y = h.y - (83 - 7.5) * s * (h.sq ? h.sq[1] : 1); let g = ''; for (const sd of [-1, 1]) g += `<path d="M${h.x + (sd * 6.8 + (h.look || 0) * 3) * s - 4.5 * s},${y} q${4.5 * s},${3.2 * s} ${9 * s},0" stroke="#7b5cc4" stroke-width="${1.6 * s}" fill="none" stroke-linecap="round" opacity=".9"/>`; return g; }
function sh05_wait(t, lt) {
  const h = hero(t, 760, { look: 1, arms: 'hips' });
  return { world: c05_coffee(t) + person(h, t), hero: h, screen: pacer(t, 0, 'TUESDAY', 8, 5, 8, 12, 3.0) };
}
function sh05_cup(t, lt) {
  const k = ioc(seg(lt, .15, 1.0)), cx = lerp(1020, 700, k);
  const hand = `<rect x="${cx + 24}" y="358" width="420" height="30" rx="14" fill="#2f5d50"/><rect x="${cx + 24}" y="358" width="40" height="30" rx="8" fill="#e9e3d6"/><circle cx="${cx + 20}" cy="372" r="16" fill="${INK}"/>`;
  const h = hero(t, 560, { look: 1, lookY: .6 });
  return { world: c05_coffee(t) + person(h, t) + c05_cup(cx, 408) + (lt < 2.2 ? hand : ''), hero: h };
}
function sh05_perfect(t, lt) {
  const lying = t >= at('c') && t < atEnd('c') + .15;
  const h = hero(t, 640, { arms: 'thumb', hold: '', mood: lying ? 'happy' : undefined, look: .3 });
  return { world: c05_coffee(t) + person(h, t) + c05_cup(700, 408) + say(t, 'c', 820, 290), hero: h };
}
function c05_stoop(t, o = {}) {
  const tw = t * 9;
  const sticks = `<g transform="rotate(${tw * 57})"><path d="M-18,0 L18,0" stroke="#b5793e" stroke-width="3.4" stroke-linecap="round"/><circle cx="18" cy="0" r="2.2" fill="#b5793e"/></g>`;
  const h = hero(t, 800, Object.assign({ look: -1 }, o));
  const nb = char('neighbor', t, 500, 68, { look: 1, mood: 'happy', sticks: false, arms: 'up', hold: sticks, holdL: sticks });
  return { world: street(t) + nb + person(h, t) + (o.bags ? c05_eyebags(h) : ''), hero: h };
}
function sh05_neighbor(t, lt) { return c05_stoop(t, { bags: true }); }
function sh05_hear(t, lt) {
  const lying = t >= at('e') && t < atEnd('e') + .15;
  const r = c05_stoop(t, { bags: true, mood: lying ? 'happy' : undefined, arms: lying ? 'thumb' : 'down' });
  r.world += say(t, 'e', 940, 300, { max: 14 }); return r;
}
// bed (morning): phone on pillow, then hero lying under blanket
function c05_phoneOnPillow(t, lt) { const j = Math.sin(t * 90) * 3; return `<g transform="translate(${560 + j},${404}) rotate(${-8 + j})"><rect x="-16" y="-9" width="32" height="18" rx="4" fill="#2b2f45"/><rect x="-13" y="-6" width="26" height="12" rx="2" fill="#7fd0ff"/></g><path d="M528,392 q-8,-8 0,-16 M592,392 q8,-8 0,-16" stroke="#1b1a2a" stroke-width="2.5" fill="none" opacity="${.5 + .5 * Math.sin(t * 20)}"/>`; }
function sh05_ring(t, lt) { return { world: bedroomDay(t) + c05_phoneOnPillow(t, lt) }; }
function sh05_bed(t, lt) {
  const lying = t >= at('g') && t < atEnd('g') + .15;
  const h = hero(t, 820, { y: 440, rot: -90, arms: 'phone', look: -1, mood: lying ? 'happy' : 'squint' });
  const s = h.h / 100, hx = h.x - 83 * s * h.sq[1];
  const blanket = `<path d="M${hx + 22 * s},${h.y - 26 * s} Q${(hx + h.x) / 2},${h.y - 34 * s} ${h.x + 24},${h.y - 22 * s} L${h.x + 30},${h.y + 22} L${hx + 22 * s},${h.y + 22}Z" fill="#7986cb"/><path d="M${hx + 22 * s},${h.y - 26 * s} Q${(hx + h.x) / 2},${h.y - 34 * s} ${h.x + 24},${h.y - 22 * s}" stroke="#9aa5e0" stroke-width="6" fill="none"/>`;
  return { world: bedroomDay(t) + person(h, t) + blanket + say(t, 'g', hx + 150, h.y - 90, { max: 18 }), hero: { x: hx, top: h.y - 30 * s - 8 } };
}
function sh05_walkin(t, lt, sh) {
  const k = seg(t, sh.a, sh.b), x = lerp(260, 640, k);
  const h = hero(t, x, { walk: lt * 9 });
  return { world: office(t) + person(h, t) + officeFront(t), hero: h };
}
// montage
const c05_M = [
  { k: 'm1', who: 'kyle', prop: 'baby' }, { k: 'm2', who: null, prop: 'logo' }, { k: 'm3', who: 'boss', prop: 'chart' },
  { k: 'm4', who: null, prop: 'call' }, { k: 'm5', who: 'kyle', prop: 'none' }, { k: 'm6', who: 'kyle', prop: 'flyer' }];
function c05_mont(i) {
  return function (t, lt) {
    const m = c05_M[i], lying = t >= at(m.k) && t < atEnd(m.k) + .1;
    const hx = m.who ? 760 : 640;
    const h = hero(t, hx, { look: m.who ? -1 : .4, arms: m.prop === 'call' ? 'phone' : (lying ? 'thumb' : 'down'), mood: lying ? 'happy' : undefined, sweat: true });
    let w = office(t);
    if (m.prop === 'chart') w += `<rect x="740" y="150" width="300" height="190" rx="8" fill="#fff" stroke="#b8c4cc" stroke-width="6"/><path d="M770,310 L830,270 L890,290 L960,210 L1010,190" stroke="#ff7a3d" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    if (m.who) {
      const ex = m.prop === 'baby' ? { arms: 'point', hold: `<g transform="rotate(-10)"><rect x="-9" y="-16" width="18" height="30" rx="3" fill="#2b2f45"/><rect x="-7" y="-13" width="14" height="24" rx="2" fill="#ffd9c7"/><circle cx="0" cy="-2" r="5" fill="#f4c19a"/><path d="M-3,-2 q3,3 6,0" stroke="#1b1a2a" stroke-width="1" fill="none"/></g>` }
        : m.prop === 'flyer' ? { arms: 'point', hold: `<g transform="rotate(-6)"><rect x="-14" y="-22" width="28" height="34" rx="2" fill="#ffd23f"/><text x="0" y="-8" ${F} font-size="6" font-weight="700" text-anchor="middle">TEAM</text><text x="0" y="1" ${F} font-size="5.4" font-weight="700" text-anchor="middle">KARAOKE</text></g>` } : { arms: 'hips' };
      w += char(m.who, t, 470, m.who === 'boss' ? 72 : 70, Object.assign({ look: 1, mood: 'squint' }, ex));
    }
    w += person(h, t);
    if (m.prop === 'logo' || m.prop === 'none') w += officeFront(t);
    if (m.prop === 'logo') w += `<g transform="translate(985,405)"><circle r="26" fill="#ff7a3d"/><path d="M0,-16 l5,10 l11,1 l-8,7 l2,11 l-10,-6 l-10,6 l2,-11 l-8,-7 l11,-1z" fill="#fff"/></g>`;
    w += say(t, m.k, hx + 150, GROUND - h.h * .72, { max: 16 });
    return { world: w, hero: h, screen: pacer(t, at('m1') - .1, 'TUESDAY', 9, 30, 11, 58, (atEnd('m6') + .6) - at('m1')) };
  };
}
function c05_elevator(t) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#dfe8f3"/><rect x="-400" y="600" width="2100" height="400" fill="#8fa2bb"/>`;
  s += `<rect x="380" y="160" width="300" height="440" fill="#9aa6b8"/><rect x="392" y="172" width="136" height="428" fill="#c9d2de"/><rect x="532" y="172" width="136" height="428" fill="#c9d2de"/><path d="M530,172 V600" stroke="#7e8a9c" stroke-width="4"/>`;
  s += `<rect x="470" y="110" width="120" height="40" rx="8" fill="#1b1a2a"/>${label(530, 138, '▲ 12', 22, 700, '#ffd23f')}`;
  s += `<rect x="680" y="290" width="54" height="110" rx="10" fill="#b8c4cc"/><circle cx="707" cy="322" r="13" fill="#fff" stroke="#7e8a9c" stroke-width="3"/><circle cx="707" cy="367" r="13" fill="#fff" stroke="#7e8a9c" stroke-width="3"/><path d="M701,326 l6,-8 l6,8 M701,363 l6,8 l6,-8" stroke="#1b1a2a" stroke-width="2.5" fill="none"/>`;
  return s;
}
function sh05_elev(t, lt) {
  const jump = Math.max(0, Math.sin(lt * 4.2)) * 26;
  const h = hero(t, 790, { dy: -jump, arms: 'up', hands: [[-19, -40], [-12, -104]], look: -1, lookY: -1.2, mood: 'worried', sweat: lt > 1.5 });
  return { world: c05_elevator(t) + person(h, t), hero: h };
}
function sh05_chair(t, lt) {
  const sp = (a, b) => (lt > a && lt < b) ? (lt - a) / (b - a) * Math.PI * 2 : 0;
  const ang = sp(.4, 1.6) + sp(2.3, 3.5), c = Math.cos(ang);
  const sx = Math.max(.18, Math.abs(c));
  const h = hero(t, 700, { y: 525, sq: [sx, 1], flip: c < 0, mood: ang ? 'shock' : 'normal', arms: ang ? 'up' : 'down' });
  const back = `<g transform="translate(700,0) scale(${Math.max(.2, Math.abs(c))},1)"><rect x="-62" y="${360}" width="124" height="120" rx="22" fill="#3a3f55"/></g>`;
  const seat = `<rect x="610" y="480" width="180" height="26" rx="12" fill="#4a5068"/><rect x="694" y="506" width="12" height="60" fill="#2b2f45"/><path d="M640,590 L700,566 L760,590 M700,566 V594" stroke="#2b2f45" stroke-width="8" stroke-linecap="round"/><circle cx="640" cy="594" r="7" fill="#1b1a2a"/><circle cx="760" cy="594" r="7" fill="#1b1a2a"/><circle cx="700" cy="596" r="7" fill="#1b1a2a"/>`;
  let lines = '';
  if (ang) for (let i = 0; i < 4; i++) lines += `<path d="M${600 - i * 14},${380 + i * 30} q-30,10 -50,0" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/><path d="M${800 + i * 14},${380 + i * 30} q30,10 50,0" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>`;
  return { world: office(t) + back + person(h, t) + seat + lines, hero: h };
}
function sh05_fact(t, lt, sh) {
  return { world: office(t) + officeFront(t), blur: true, noBoink: true, drift: 30, screen: factBig(t, sh.a + .1, { big: '5%', lines: ['of people tell nearly', 'half of all lies'], src: 'Serota, Levine & Boster, 2010', col: '#2ecc71', bigCol: '#1f9e57' }) };
}
function sh05_spot(t, lt) {
  const h = hero(t, 640, { mood: 'worried', look: 0, lookY: -.4 });
  const k = clamp(lt / .3);
  const dark = `<rect x="-400" y="-300" width="2100" height="1300" fill="#0b0a14" opacity="${.72 * k}"/>`;
  const cone = `<path d="M600,-300 L680,-300 L800,620 L480,620Z" fill="#fff4c4" opacity="${.22 * k}"/><ellipse cx="640" cy="604" rx="160" ry="22" fill="#fff4c4" opacity="${.35 * k}"/>`;
  return { world: office(t) + dark + cone + person(h, t), hero: h };
}
// --- timeline ---
MUS('groove');
S(sh05_wait, { cam: [C(1.0, 680, 360), C(1.12, 720, 370)] }); Wt(.2); L('a', .3);
S(sh05_cup, { cam: [C(2.1, 760, 360), C(2.3, 720, 365)] }); X('scrape', .15, { amp: .2 }); L('b', .3);
S(sh05_perfect, { cam: [C(1.7, 690, 380), C(1.95, 700, 375)] }); L('c', .05); E(-1); Wt(.9);
S(sh05_neighbor, { cam: [C(1.25, 650, 400), C(1.4, 640, 395)] }); X('drumfill', .2); L('d', .2);
S(sh05_hear, { cam: [C(1.8, 840, 400), C(2.0, 850, 395)] }); L('e', .05); E(-1); Wt(.9);
S(sh05_ring, { cam: [C(2.6, 570, 400), C(3.0, 565, 400)] }); X('ring', 0); L('f', .2);
S(sh05_bed, { cam: [C(1.5, 720, 380), C(1.7, 710, 375)] }); L('g', .05); E(-1); Wt(.9);
S(sh05_walkin, { cam: [C(1.0, 560, 380), C(1.3, 640, 400)] }); L('h', .2);
MUS('busy');
c05_M.forEach((m, i) => { const z = [1.5, 1.6, 1.45, 1.7, 1.5, 1.6][i]; S(c05_mont(i), { cam: [C(z, m.who ? 640 : 680, 400), C(z + .12, m.who ? 650 : 690, 395)] }); X('whoosh', -.05, { dur: .25, amp: .25 }); L(m.k, .02); E(-1); Wt(.22); });
MUS('groove');
S(sh05_elev, { cam: [C(1.35, 640, 380), C(1.6, 720, 360)] }); L('i', .3);
S(sh05_chair, { cam: [C(1.4, 700, 420), C(1.6, 700, 410)] }); X('squeak', .4); X('whoosh', .5, { dur: 1.0, amp: .3 }); X('squeak', 2.3); X('whoosh', 2.4, { dur: 1.0, amp: .3 }); L('j', .4);
S(sh05_fact, {}); X('cardpop', .1); Wt(.4); L('k', .8);
S(sh05_spot, { cam: [C(1.0, 640, 380), C(1.6, 640, 400)] }); MUS('break'); X('spotlight', 0); Wt(.3); L('l', 1.0);
END(.3);
