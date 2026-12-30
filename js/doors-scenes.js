// Первые десять сюрпризов, остальные в doors-scenes-2.js и doors-scenes-3.js. У каждого своя комната за дверью (room) и свой ход открытия (play).
// Координаты комнаты: 200 × 436, координаты коробки двери: 240 × 460.

import { TIMES } from './timer.js';
import { cat, catFace, mouse, owl, fish, flower, num, doorHtml, leafSvg, LOOKS, quad } from './doors-art.js';
import { OUT, INOUT, BACK, FALL, DRAWER, rnd, any, el } from './stage.js';
import { R, F, at, T, seq, boards, CONFETTI, swing, shake, glow, blink, sway, bob, popIn, confetti, STROKES, spark } from './doors-moves.js';
import { SCENE_2 } from './doors-scenes-2.js';
import { SCENE_3 } from './doors-scenes-3.js';
import { SCENE_4 } from './doors-scenes-4.js';
import { SCENE_5 } from './doors-scenes-5.js';

// ───────── 1. кот ─────────

const kot = {
  name: 'Кот', line: 'Кот открыл тебе сам',
  icon: () => `<g transform="translate(5 6) scale(.75)">${catFace()}</g>`,
  room: (t) => R(`<rect width="200" height="436" fill="#fbd9a2"/>${seq(7, (i) => `<rect x="${i * 30 + 4}" width="13" height="352" fill="#fff" opacity=".26"/>`).join('')}
    <g transform="translate(58 46)"><rect width="84" height="62" rx="4" fill="#a5762c"/><rect x="6" y="6" width="72" height="50" fill="#e8f3f1"/>${at(18, 18, 0.6, fish())}</g>
    <path d="M22 156h34v4H22zM144 156h34v4h-34z" fill="#a5762c"/><path d="M30 156c-3-14 0-22 8-26 8 4 11 12 8 26z" fill="#84b39b"/><rect x="150" y="136" width="7" height="20" fill="#b34b6e"/><rect x="158" y="132" width="6" height="24" fill="#6b93b6"/><rect x="165" y="138" width="8" height="18" fill="#6f9c86"/>
    ${boards(352, '#d99a68', '#b97a4a')}<rect y="344" width="200" height="8" fill="#fffafb"/><ellipse cx="100" cy="404" rx="88" ry="20" fill="#e9aabd"/><ellipse cx="100" cy="404" rx="74" ry="15" fill="none" stroke="#fffafb" stroke-width="2.500" stroke-dasharray="6 7"/>
    <g transform="translate(16 186) scale(1.4)">${cat({ front: `<g class="k-sign"><rect x="8" y="92" width="104" height="46" rx="8" fill="#b34b6e"/><rect x="12" y="96" width="96" height="38" rx="5" fill="#fffafb"/>${num(60, 125, t, 31)}<ellipse cx="26" cy="93" rx="10" ry="7" fill="#fff6f8"/><ellipse cx="94" cy="93" rx="10" ry="7" fill="#fff6f8"/><path d="M23 90v5M29 90v5M91 90v5M97 90v5" stroke="#d8a9b7" stroke-width="1.200" stroke-linecap="round"/></g>` })}</g>
    <rect class="k-dark" width="200" height="436" fill="#2a0f1b"/><g class="k-eyes"><g class="p-eye"><ellipse cx="164" cy="214" rx="8" ry="9.500" fill="#ffd766"/><ellipse class="k-pup" cx="163" cy="214" rx="3" ry="8" fill="#2a0f1b"/></g><g class="p-eye"><ellipse cx="187" cy="214" rx="8" ry="9.500" fill="#ffd766"/><ellipse class="k-pup" cx="186" cy="214" rx="3" ry="8" fill="#2a0f1b"/></g></g>`),
  front: () => F(`<g class="k-paw"><path d="M220 250h-48c-13 0-22 8-22 18s9 18 22 18h48z" fill="#4b2333"/><path d="M182 250h-10c-13 0-22 8-22 18s9 18 22 18h10c-5-11-5-25 0-36z" fill="#fff6f8"/><path d="M153 261.500h11M151.500 268h12.500M153 274.500h11" stroke="#d8a9b7" stroke-width="2" stroke-linecap="round"/></g>`),
  async play(c) {
    const { $, leaf } = c;
    const tl = c.tl();
    const eyes = $('.k-eyes', true);
    const lids = c.room.querySelectorAll('.k-eyes .p-eye');
    tl.cue(80, () => c.sfx('latch')).cue(260, () => c.sfx('creak'));
    swing(tl, leaf, { to: 40, at: 240, dur: 950, ease: OUT });
    tl.to(eyes, [{ opacity: 0 }, { opacity: 1 }], { at: 900, dur: 120 });
    tl.to(lids, [{ transform: 'scaleY(.06)' }, { transform: 'scaleY(1)' }], { at: 1000, dur: 200 });
    blink(tl, lids, 1650);
    tl.to(c.room.querySelectorAll('.k-pup'), [{ transform: 'translateX(0)' }, { transform: 'translateX(-3px)', offset: 0.25 }, { transform: 'translateX(-3px)', offset: 0.7 }, { transform: 'translateX(2px)' }], { at: 1850, dur: 700, ease: 'ease-in-out' });
    blink(tl, lids, 2480);
    tl.to($('.k-paw'), [{ opacity: 0, transform: 'translateX(34px)' }, { opacity: 1, offset: 0.15 }, { opacity: 1, transform: 'translateX(0)' }], { at: 2620, dur: 260 });
    tl.to($('.k-paw'), [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 1, offset: 0.7 }, { opacity: 0, transform: 'translateX(40px)' }], { at: 3120, dur: 260 });
    tl.to(eyes, [{ opacity: 1 }, { opacity: 0 }], { at: 3160, dur: 80 });
    tl.cue(3160, () => c.sfx('creak'));
    swing(tl, leaf, { from: 40, to: 101, at: 3140, dur: 760, handle: false });
    tl.to($('.k-dark'), [{ opacity: 0.97 }, { opacity: 0 }], { at: 3260, dur: 420, ease: 'ease' });
    glow(tl, c, 3260);
    tl.cue(3640, () => c.sfx('meow'));
    tl.to($('.k-sign'), [{ transform: 'translateY(26px)', opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: 'translateY(0)', opacity: 1 }], { at: 3480, dur: 560, ease: BACK });
    tl.to($('.p-cat .p-head'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-9deg)', offset: 0.3 }, { transform: 'rotate(-9deg)', offset: 0.65 }, { transform: 'rotate(0deg)' }], { at: 3700, dur: 1100, ease: 'ease-in-out' });
    sway(tl, $('.p-cat .p-tail'), -6, 9, 900, 3300);
    await tl.play();
  },
};

// ───────── 2. суд ─────────

const sud = {
  name: 'Суд', line: 'Суд постановил: учиться дальше',
  icon: () => at(7, 8, 0.52, owl()),
  room: (t) => R(`<rect width="200" height="436" fill="#5c8674"/>${seq(3, (i) => `<rect x="${12 + i * 62}" y="28" width="52" height="236" rx="4" fill="#4c7363"/><rect x="${17 + i * 62}" y="33" width="42" height="226" rx="3" fill="#628e7c"/>`).join('')}
    <g transform="translate(100 62)" fill="none" stroke="url(#g-brass)" stroke-width="4" stroke-linecap="round"><path d="M0-22v44M-30-14h60M-14 24h28"/><path d="M-30-14l-10 22h20zM30-14L20 8h20z" stroke-width="2.500"/><path d="M-41 8a11 8 0 0 0 22 0zM19 8a11 8 0 0 0 22 0z" fill="url(#g-brass)" stroke-width="1"/></g>
    <g class="s-owl">${at(20, 110, 1, owl())}</g>
    <rect x="-4" y="266" width="208" height="16" rx="3" fill="#a8744a"/><rect x="-4" y="266" width="208" height="5" rx="2" fill="#c68f60"/><rect y="282" width="200" height="154" fill="#8a5a3c"/><rect x="10" y="294" width="180" height="130" rx="4" fill="#754a30"/><rect x="15" y="299" width="170" height="120" rx="3" fill="#966546"/>
    <g class="s-stamp"><g transform="rotate(-5 100 358)"><rect x="24" y="312" width="152" height="92" rx="7" fill="#fff6e8"/><rect x="31" y="319" width="138" height="78" rx="4" fill="none" stroke="#b83753" stroke-width="3.500"/>${num(100, 372, t, 47, '#b83753')}<text x="100" y="390" text-anchor="middle" font-size="13" font-weight="700" fill="#b83753">минут</text></g></g>
    <ellipse cx="138" cy="268" rx="20" ry="5" fill="#6b4228"/><rect x="118" y="262" width="40" height="7" rx="3.500" fill="#b07a4e"/>
    <g class="s-gavel"><rect x="142" y="242" width="58" height="8" rx="4" fill="#c68f60"/><rect x="126" y="228" width="22" height="34" rx="5" fill="#a8744a"/><path d="M126 235h22M126 255h22" stroke="url(#g-brass)" stroke-width="4"/></g>`),
  async play(c) {
    const { $, leaf } = c;
    const tl = c.tl();
    tl.cue(60, () => c.sfx('latch')).cue(200, () => c.sfx('whoosh'));
    swing(tl, leaf, { to: 103, at: 200, dur: 720 });
    glow(tl, c, 260);
    tl.to($('.s-owl'), [{ transform: 'translateY(90px)' }, { transform: 'translateY(0)' }], { at: 520, dur: 620, ease: BACK });
    tl.cue(900, () => c.sfx('hoot'));
    blink(tl, c.room.querySelectorAll('.s-owl .p-eye'), 1250);
    const g = $('.s-gavel');
    [1500, 2060, 2700].forEach((t, i) => {
      const up = i === 2 ? 58 : 40;
      tl.to(g, [{ transform: 'rotate(0deg)', easing: OUT }, { transform: `rotate(${up}deg)`, offset: 0.68, easing: FALL }, { transform: 'rotate(0deg)' }], { at: t, dur: 360 + i * 40, ease: 'linear' });
      tl.cue(t + 355 + i * 40, () => c.sfx('gavel'));
      shake(tl, c.shaker, { at: t + 350 + i * 40, power: 4 + i * 3, dur: 260 });
    });
    tl.to($('.s-stamp'), [{ transform: 'scale(2.1)', opacity: 0 }, { opacity: 1, offset: 0.5 }, { transform: 'scale(1)', opacity: 1 }], { at: 3080, dur: 170, ease: FALL });
    tl.cue(3230, () => c.sfx('stamp'));
    shake(tl, c.shaker, { at: 3240, power: 9 });
    tl.to($('.s-owl'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)', offset: 0.3 }, { transform: 'translateY(0)' }], { at: 3230, dur: 360 });
    blink(tl, c.room.querySelectorAll('.s-owl .p-eye'), 3600);
    await tl.play();
  },
};

// ───────── 3. заело ─────────

const zaelo = {
  name: 'Заело', line: 'Дверь сдалась с третьего толчка',
  icon: () => at(18, 14, 1.05, mouse('<path d="M13 8L30-10 47 8z" fill="#fff" stroke="#d9cdd2" stroke-width="1.500"/>')),
  room: (t) => R(`<rect width="200" height="436" fill="#f7efe6"/><path d="M0 0h200v116q-14 10-28 0t-30 6-28-4-34 8-26-8-28 6-26-4z" fill="#84b39b"/>
    ${num(84, 236, t, 74, '#b34b6e', 'class="z-num"')}<g class="z-num" fill="#b34b6e"><path d="M43 222v28a3.500 3.500 0 0 0 7 0v-28zM76 230v42a3.500 3.500 0 0 0 7 0v-42zM117 230v22a3 3 0 0 0 6 0v-22z"/></g>
    ${boards(352, '#d8c4b2', '#b9a18c')}<path d="M146 352l-14 60M184 352l12 60M147 400h46M150 384h40" stroke="#a8744a" stroke-width="6" stroke-linecap="round"/><path d="M150 160l-20 252M178 160l18 252" stroke="#c68f60" stroke-width="7" stroke-linecap="round"/><path d="M146 206h36M143 250h42M139 294h49M136 338h55" stroke="#c68f60" stroke-width="6" stroke-linecap="round"/>
    <g class="z-mouse">${at(128, 118, 1.25, mouse('<path d="M13 8L30-10 47 8z" fill="#fff" stroke="#d9cdd2" stroke-width="1.500"/>'))}<g class="z-brush"><path d="M134 176l-20 14" stroke="#c68f60" stroke-width="5" stroke-linecap="round"/><path d="M118 182l-12 16 14-4 6-6z" fill="#b34b6e"/></g></g>
    <path d="M26 376h40l-5 34H31z" fill="#6b93b6"/><ellipse cx="46" cy="376" rx="20" ry="5" fill="#b34b6e"/><path d="M26 376c0-24 40-24 40 0" fill="none" stroke="#4b6f8f" stroke-width="2"/>`),
  async play(c) {
    const { $, leaf } = c;
    const h = leaf.querySelector('.d-handle');
    const jam = (tl, t) => {
      tl.to(h, [{ transform: 'rotate(0deg)' }, ...seq(5, (i) => ({ transform: `rotate(${i % 2 ? -8 : -34}deg)` })), { transform: 'rotate(0deg)' }], { at: t, dur: 520, ease: 'linear' });
      tl.cue(t, () => c.sfx('rattle'));
    };
    leaf.style.transformOrigin = '0 2%';
    let tl = c.tl();
    jam(tl, 100);
    tl.to(leaf, [0, 0.5, -0.5, 0.4, -0.3, 0].map((a) => ({ transform: `translateX(${a * 5}px)` })), { at: 180, dur: 380, ease: 'linear' });
    jam(tl, 820);
    await tl.play();
    const poses = ['rotateZ(0deg) translate(0, 0)', 'rotateZ(1.2deg) translate(1%, .4%)', 'rotateZ(-2.6deg) translate(-1.5%, 1.2%)'];
    for (let i = 0; i < 2; i++) {
      await c.ask(i ? 'Ещё разок' : 'Заело. Толкни!');
      tl = c.tl();
      c.sfx('knock');
      tl.to(leaf, [{ transform: poses[i] }, { transform: `${poses[i + 1]} scale(.965)`, offset: 0.25 }, { transform: poses[i + 1] }], { dur: 340, ease: OUT });
      shake(tl, c.shaker, { power: 6 + i * 3 });
      c.dust(tl, 0, 5, 0.06);
      if (!i) jam(tl, 260);
      await tl.play();
    }
    await c.ask('Со всей силы!');
    // полотно падает внутрь, через нижний край
    tl = c.tl();
    c.sfx('knock');
    const wrap = leaf.parentNode;
    leaf.style.transformOrigin = '50% 100%';
    wrap.style.perspectiveOrigin = '50% 40%';
    tl.to(leaf, [
      { transform: 'rotateZ(-1.500deg) rotateX(0deg)', easing: FALL }, { transform: 'rotateZ(0deg) rotateX(90deg)', offset: 0.62, easing: OUT },
      { transform: 'rotateZ(0deg) rotateX(81deg)', offset: 0.78, easing: FALL }, { transform: 'rotateZ(0deg) rotateX(90deg)' },
    ], { dur: 860, ease: 'linear' });
    tl.to(leaf, [{ opacity: 1 }, { opacity: 0 }], { at: 1500, dur: 420, ease: 'ease' });
    tl.cue(520, () => c.sfx('boom'));
    shake(tl, c.shaker, { at: 530, power: 13, dur: 460 });
    c.dust(tl, 520, 16, 0.3);
    glow(tl, c, 200, 400);
    tl.to($('.z-mouse'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-26px)', offset: 0.35 }, { transform: 'translateY(0)' }], { at: 560, dur: 460, ease: 'ease-in-out' });
    tl.cue(640, () => c.sfx('squeak'));
    sway(tl, $('.z-brush'), -8, 10, 420, 1300);
    await tl.play();
  },
};

// ───────── 4. дверь за дверью ─────────

const matreshka = {
  name: 'Матрёшка', line: 'Мышь жила за третьей дверью',
  icon: () => [[10, 6, 80, 88, '#b34b6e'], [24, 28, 52, 66, '#6f9c86'], [37, 50, 26, 44, '#f0c27a']].map(([x, y, w, h, f]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${f}" stroke="#fffafb" stroke-width="4"/>`).join(''),
  room: (t, look, n) => {
    const l2 = (look + 2) % LOOKS.length;
    const l3 = (look + 5) % LOOKS.length;
    const lobby = (a, b) => R(`<rect width="200" height="436" fill="${a}"/>${seq(8, (i) => `<rect x="${i * 27}" width="12" height="372" fill="#fff" opacity=".2"/>`).join('')}${boards(372, b, '#0002')}<rect y="364" width="200" height="8" fill="#fffafb"/>`);
    const last = R(`<rect width="200" height="436" fill="#fdeecb"/><circle cx="100" cy="330" r="190" fill="url(#g-glow)" opacity=".9"/>${boards(360, '#e8b98a', '#c99566')}<rect y="352" width="200" height="8" fill="#fffafb"/><path d="M62 360v-40a38 38 0 0 1 76 0v40z" fill="#6b4228" opacity=".9"/>
      <g class="m-mouse"><ellipse cx="100" cy="404" rx="46" ry="7" fill="#7a4a2c" opacity=".25"/>${at(59, 326, 1.4, mouse())}<g class="m-sign"><path d="M150 398v-74" stroke="#a8744a" stroke-width="5" stroke-linecap="round"/><rect x="101" y="262" width="92" height="62" rx="8" fill="#b34b6e"/><rect x="106" y="267" width="82" height="52" rx="5" fill="#fffafb"/>${num(147, 305, t, 34)}</g></g>`);
    return `${lobby('#d9c3dc', '#a98bb0')}<div class="nest">${doorHtml(l2, `${n}.1`, `${lobby('#c5dcd0', '#8bae9c')}<div class="nest">${doorHtml(l3, `${n}.2`, last)}</div>`)}</div>`;
  },
  async play(c) {
    const tl = c.tl();
    const nests = c.room.querySelectorAll('.nest');
    const leaves = [c.leaf, ...[...nests].map((n) => n.querySelector(':scope > .d > .d-hinge > .d-leaf'))];
    const grow = (n, t) => tl.to(n, [{ transform: 'scale(.46)' }, { transform: 'scale(1.2)' }], { at: t, dur: 900, ease: INOUT });
    tl.cue(60, () => c.sfx('latch')).cue(260, () => c.sfx('creak'));
    swing(tl, leaves[0], { to: 102, at: 240, dur: 800 });
    glow(tl, c, 300);
    grow(nests[0], 700);
    tl.cue(1480, () => c.sfx('latch')).cue(1620, () => c.sfx('creak'));
    swing(tl, leaves[1], { to: 102, at: 1640, dur: 700 });
    grow(nests[1], 2060);
    tl.cue(2840, () => c.sfx('latch')).cue(2960, () => c.sfx('creak'));
    swing(tl, leaves[2], { to: 102, at: 3000, dur: 700 });
    const m = c.$('.m-mouse');
    tl.to(m, [{ transform: 'translateY(-30px) scale(.24)' }, { transform: 'translateY(-26px) scale(.24)', offset: 0.35 }, { transform: 'translateY(0) scale(1)' }], { at: 3300, dur: 1100, ease: INOUT });
    tl.cue(3800, () => c.sfx('squeak')).cue(4300, () => c.sfx('squeak'));
    sway(tl, c.$('.m-sign'), -2.5, 2.5, 900, 4300);
    await tl.play();
  },
};

// ───────── 5. архив ─────────

const sheet = (i) => `<svg class="sheet3d" viewBox="0 0 60 80" aria-hidden="true"><path d="M2 2h42l14 14v62H2z" fill="${i % 5 === 1 ? '#fdeecb' : '#fffdfb'}" stroke="#e5d3d9" stroke-width="1.500"/><path d="M44 2v14h14" fill="#eadbe0"/><g stroke="#c9b3bc" stroke-width="2.600" stroke-linecap="round"><path d="M11 ${26}h34M11 35h38M11 44h30M11 53h36M11 62h20"/></g>${i % 3 ? '' : '<text x="11" y="19" font-size="12" font-weight="700" fill="#b34b6e">§</text>'}${i % 4 ? '' : '<circle cx="43" cy="63" r="8" fill="none" stroke="#b83753" stroke-width="2"/>'}</svg>`;
const zaval = {
  name: 'Архив', line: 'Архив не выдержал',
  icon: () => `<g transform="translate(20 8) scale(1.05)">${['rotate(-14 30 40)', 'rotate(10 30 40)', ''].map((r) => `<g transform="${r}"><path d="M2 2h42l14 14v62H2z" fill="#fffdfb" stroke="#d9b9c4" stroke-width="2.500"/><path d="M12 30h32M12 42h36M12 54h26" stroke="#c9b3bc" stroke-width="3.500" stroke-linecap="round"/></g>`).join('')}</g>`,
  room: () => R(`<rect width="200" height="436" fill="#e9d8c4"/>${seq(5, (r) => `<rect y="${66 + r * 72}" width="200" height="8" fill="#a8744a"/>${seq(11, (i) => { const h = 38 + ((i * 7 + r * 11) % 17); return `<rect x="${3 + i * 18}" y="${66 + r * 72 - h}" width="15" height="${h}" rx="2" fill="${['#b34b6e', '#6f9c86', '#6b93b6', '#d98a5f', '#8a5468', '#f0c27a'][(i * 5 + r * 3) % 6]}"/><rect x="${6 + i * 18}" y="${66 + r * 72 - h + 9}" width="9" height="11" rx="1" fill="#fffafb"/>`; }).join('')}`).join('')}
    ${boards(396, '#c9a582', '#a8835f')}<g>${seq(9, (i) => `<g transform="translate(${8 + i * 20} ${392 - (i % 3) * 9}) rotate(${(i * 37) % 40 - 20})"><rect width="42" height="30" fill="#fffdfb" stroke="#e0cdb8"/><path d="M6 9h28M6 16h30M6 23h18" stroke="#cbb6a0" stroke-width="2"/></g>`).join('')}</g>`),
  front: () => F(`<g class="v-leak">${seq(5, (i) => `<g transform="translate(${44 + i * 34} 452) rotate(${i * 13 - 26})"><g class="v-lk"><path d="M-14-4h28v18h-28z" fill="#fffdfb" stroke="#e0cdd3"/><path d="M-9 4H8M-9 9H4" stroke="#cbb6c0" stroke-width="1.600"/></g></g>`).join('')}</g>`),
  async play(c) {
    const { leaf, g, air } = c;
    c.big.classList.add('out');
    const tl = c.tl();
    tl.to(c.front.querySelectorAll('.v-lk'), [{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'translateY(0)' }], { at: (i) => 80 + i * 110, dur: 260 });
    tl.cue(80, () => c.sfx('paper'));
    // дверь распирает изнутри
    tl.to(leaf, [0, -2.5, -0.6, -4.5, -1.5, -7, -4].map((a) => ({ transform: `rotateY(${a}deg) scale(${1 - a / 420})` })), { at: 420, dur: 1050, ease: 'ease-in-out' });
    tl.cue(520, () => c.sfx('rattle')).cue(980, () => c.sfx('rattle'));
    tl.to(leaf, [{ transform: 'rotateY(-4deg) scale(1.010)' }, { transform: 'rotateY(-131deg) scale(1)', offset: 0.6 }, { transform: 'rotateY(-122deg) scale(1)' }], { at: 1480, dur: 900, ease: OUT });
    tl.to(c.$('.v-leak'), [{ opacity: 1 }, { opacity: 0 }], { at: 1500, dur: 120 });
    tl.cue(1480, () => { c.sfx('boom'); c.sfx('paper'); }).cue(1900, () => c.sfx('paper'));
    shake(tl, c.shaker, { at: 1500, power: 11, dur: 420 });
    glow(tl, c, 1500, 300);
    const unit = g.bw / 240;
    seq(g.phone ? 34 : 46, (i) => {
      const e = el(sheet(i));
      const w = rnd(46, 74) * unit;
      e.style.width = `${w}px`;
      air.append(e);
      const x0 = g.ox + g.ow * rnd(0.25, 0.75) - w / 2;
      const y0 = g.oy + g.oh * rnd(0.25, 0.8);
      const ang = rnd(0, Math.PI * 2);
      const far = rnd(0.5, 1.05) * Math.max(g.W, g.H * 0.7);
      const x1 = g.W / 2 + Math.cos(ang) * far * 0.85;
      const y1 = g.oy + g.oh * 0.45 + Math.sin(ang) * far * 0.6 - g.H * 0.08;
      const ax = `rotate3d(${rnd(-1, 1).toFixed(2)}, ${rnd(-1, 1).toFixed(2)}, ${rnd(-0.6, 0.6).toFixed(2)}, `;
      const turn = rnd(260, 900);
      const big = rnd(1, 2.5);
      tl.to(e, [
        { transform: `${T(`${x0}px`, `${y0}px`)} scale(.35) ${ax}0deg)`, opacity: 0 }, { opacity: 1, offset: 0.05 },
        { transform: `${T(`${x0 + (x1 - x0) * 0.62}px`, `${y0 + (y1 - y0) * 0.62}px`)} scale(${(0.35 + big) / 1.5}) ${ax}${turn * 0.5}deg)`, offset: 0.4, easing: 'cubic-bezier(.4, 0, .9, .8)' },
        { opacity: 1, offset: 0.92 },
        { transform: `${T(`${x1}px`, `${Math.max(y1, y0) + g.H * 0.75}px`)} scale(${big}) ${ax}${turn}deg)`, opacity: 1 },
      ], { at: 1480 + (i < 16 ? rnd(0, 160) : rnd(160, 1000)), dur: rnd(1500, 2300), ease: 'cubic-bezier(.2, .7, .4, 1)' });
    });
    // последний лист ложится прямо перед тобой
    const w = g.ow * 0.94;
    const card = el(`<svg class="sheet3d v-last" viewBox="0 0 190 236" style="width:${w}px" aria-hidden="true"><path d="M3 3h148l36 36v194H3z" fill="#fffdfb" stroke="#e5d3d9" stroke-width="2"/><path d="M151 3v36h36" fill="#eadbe0"/><text x="22" y="46" font-size="17" font-weight="700" fill="#4b2333">Дело о дверях</text>
      <g stroke="#dccad1" stroke-width="4" stroke-linecap="round"><path d="M22 66h140M22 80h118M22 186h92M22 200h70"/></g>${num(95, 150, c.t, 62)}<text x="95" y="169" text-anchor="middle" font-size="15" font-weight="600" fill="#7d5563">минут</text>
      <g transform="translate(146 194) rotate(-14)"><circle r="25" fill="none" stroke="#b83753" stroke-width="3"/><circle r="19" fill="none" stroke="#b83753" stroke-width="1.500"/><text y="9" text-anchor="middle" font-size="26" font-weight="700" fill="#b83753">§</text></g></svg>`);
    air.append(card);
    const x = g.W / 2 - w / 2;
    const y = g.oy + g.oh * 0.24;
    tl.to(card, [
      { transform: `${T(`${x}px`, `${g.oy + g.oh * 0.5}px`)} scale(.12) rotate3d(1, .4, .2, 0deg)`, opacity: 0 }, { opacity: 1, offset: 0.08 },
      { transform: `${T(`${x + g.W * 0.12}px`, `${y - g.H * 0.1}px`)} scale(.8) rotate3d(1, .4, .2, 410deg)`, offset: 0.55, easing: 'cubic-bezier(.3, 0, .3, 1)' },
      { transform: `${T(`${x}px`, `${y}px`)} scale(1) rotate3d(0, 0, 1, -3deg)`, opacity: 1 },
    ], { at: 2350, dur: 1500, ease: OUT });
    tl.cue(2500, () => c.sfx('whoosh')).cue(3800, () => c.sfx('stamp'));
    await tl.play();
  },
};

// ───────── 6. космос ─────────

function starNumber(t, x, y, w, h, gap) {
  return `+${t}`.split('').map((ch, i) => STROKES[ch].map((line) => {
    const pts = line.map(([a, b]) => [x + i * (w + gap) + a * w, y + b * h]);
    return `<path class="c-line" pathLength="1" d="M${pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="#ffe9b0" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>${pts.map(([a, b]) => `<circle class="c-star" cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="4.600" fill="#fffdf2"/>`).join('')}`;
  }).join('')).join('');
}
const kosmos = {
  name: 'Космос', line: 'За дверью оказался космос',
  icon: () => `<circle cx="50" cy="50" r="42" fill="#2b2a55"/><circle cx="50" cy="52" r="19" fill="#e9aabd"/><ellipse cx="50" cy="52" rx="33" ry="8" fill="none" stroke="#f0c27a" stroke-width="5" transform="rotate(-18 50 52)"/>${spark(26, 28, 7)}${spark(74, 24, 5)}`,
  room: (t) => R(`<defs><linearGradient id="c-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1c40"/><stop offset=".6" stop-color="#47305f"/><stop offset="1" stop-color="#8d4a70"/></linearGradient><radialGradient id="c-neb"><stop offset="0" stop-color="#e58aa3" stop-opacity=".6"/><stop offset="1" stop-color="#e58aa3" stop-opacity="0"/></radialGradient></defs>
    <rect width="200" height="436" fill="url(#c-sky)"/><g class="c-deep"><ellipse cx="150" cy="180" rx="130" ry="90" fill="url(#c-neb)"/><ellipse cx="20" cy="330" rx="120" ry="80" fill="url(#c-neb)"/>${seq(54, (i) => `<circle cx="${(i * 73 + 11) % 200}" cy="${(i * 97 + 23) % 436}" r="${0.8 + (i % 4) * 0.45}" fill="#fff" opacity="${0.45 + (i % 3) * 0.25}"/>`).join('')}${spark(30, 60, 8)}${spark(172, 236, 9)}${spark(24, 214, 6)}</g>
    <g class="c-num">${starNumber(t, 24, 72, 42, 78, 13)}</g>
    <g class="c-planet"><path d="M-6 392a58 14 -16 0 1 6-10" fill="none"/><circle cx="46" cy="388" r="50" fill="#e08aa3"/><path d="M0 372c30 14 64 12 94-2M-2 396c34 14 68 12 98-2" stroke="#f3b6c6" stroke-width="7" fill="none" opacity=".7"/><circle cx="46" cy="388" r="50" fill="url(#g-hi)"/><ellipse cx="46" cy="388" rx="84" ry="17" fill="none" stroke="#f0c27a" stroke-width="7" transform="rotate(-14 46 388)"/><path d="M-4 388a50 50 0 0 1 100 0" fill="#e08aa3" transform="rotate(-14 46 388)"/><path d="M4 372c28 9 58 7 86-6" stroke="#f3b6c6" stroke-width="6" fill="none" opacity=".7"/></g>
    <g class="c-cat"><g transform="translate(86 214) scale(.92)"><path d="M34 88c-16 6-20 26-12 44M86 88c16 6 24 20 26 34" stroke="#fffafb" stroke-width="17" stroke-linecap="round" fill="none"/><path d="M40 132c-6 14-12 20-20 22M76 134c2 14 8 22 16 24" stroke="#fffafb" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M60 74c-22 0-32 18-32 38s10 32 32 32 32-12 32-32-10-38-32-38z" fill="#fffafb"/><rect x="42" y="98" width="36" height="24" rx="5" fill="#f3cdd8"/><circle cx="51" cy="110" r="4" fill="#b34b6e"/><circle cx="62" cy="110" r="4" fill="#6f9c86"/><circle cx="72" cy="110" r="3" fill="#f0c27a"/>
      <circle cx="60" cy="42" r="54" fill="#cfe3f2" opacity=".35"/><g transform="translate(6 6) scale(.9)">${catFace()}</g><circle cx="60" cy="42" r="54" fill="none" stroke="#fffafb" stroke-width="6"/><path d="M24 22a44 44 0 0 1 22-16" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/></g></g>`),
  async play(c) {
    const { $, leaf, g } = c;
    const tl = c.tl();
    tl.cue(60, () => c.sfx('latch')).cue(260, () => c.sfx('creak')).cue(900, () => c.sfx('shine'));
    swing(tl, leaf, { to: 104, at: 240, dur: 1700 });
    tl.to($('.c-deep'), [{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { at: 240, dur: 3600, ease: OUT });
    tl.to($('.c-planet'), [{ transform: 'translate(-90px, 60px)' }, { transform: 'translate(0, 0)' }], { at: 700, dur: 2200 });
    tl.to($('.c-cat'), [{ transform: 'translate(130px, 60px) rotate(70deg)' }, { transform: 'translate(0, 0) rotate(-9deg)' }], { at: 1300, dur: 2000 });
    const lines = c.room.querySelectorAll('.c-line');
    const stars = c.room.querySelectorAll('.c-star');
    tl.to(stars, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.5)', offset: 0.5 }, { opacity: 1, transform: 'scale(1)' }], { at: (i) => 1700 + i * 60, dur: 420 });
    tl.to(lines, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { at: (i) => 2200 + i * 260, dur: 700, ease: INOUT });
    tl.cue(2300, () => c.sfx('shine'));
    // звёзды выплывают в коридор
    seq(18, (i) => {
      const s = rnd(12, 30);
      const e = el(`<svg class="bit" viewBox="0 0 20 20" style="width:${s}px;height:${s}px">${spark(10, 10, 9, any(['#ffe9b0', '#fff', '#f3b6c6']))}</svg>`);
      c.air.append(e);
      const x0 = g.ox + g.ow * rnd(0.2, 0.8), y0 = g.oy + g.oh * rnd(0.2, 0.7);
      const x1 = g.W / 2 + rnd(-0.55, 0.55) * Math.min(g.W, 1000), y1 = g.oy + g.oh * rnd(-0.1, 0.8);
      tl.to(e, [{ transform: `${T(`${x0}px`, `${y0}px`)} scale(.3) rotate(0deg)`, opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 1, offset: 0.7 }, { transform: `${T(`${x1}px`, `${y1}px`)} scale(1) rotate(${rnd(-120, 120)}deg)`, opacity: 0 }], { at: 900 + i * 90, dur: rnd(2400, 3600), ease: 'cubic-bezier(.2, .6, .4, 1)' });
    });
    tl.to(c.$('.d-plaque', true), [{ transform: 'translate(0, 0) rotate(0deg)' }, { transform: 'translate(9px, -15px) rotate(13deg)' }], { at: 900, dur: 3400, ease: INOUT });
    await tl.play();
    const idle = c.tl();
    idle.to($('.c-cat'), [{ transform: 'translate(0, 0) rotate(-9deg)' }, { transform: 'translate(-6px, -12px) rotate(4deg)' }], { dur: 2600, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.play();
  },
};

// ───────── 7. потоп ─────────

const wave = (c1) => `<svg class="wave" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22${seq(12, () => 'q25-22 50 0t50 0').join('')}V41H0z" fill="${c1}"/></svg>`;
const more = {
  name: 'Потоп', line: 'Кто-то не закрыл кран',
  icon: () => `<circle cx="50" cy="50" r="42" fill="#8ec7d6"/><path d="M10 58q10-9 20 0t20 0 20 0 20 0a42 42 0 0 1-80 4z" fill="#4e9db3"/>${at(26, 26, 0.6, fish())}`,
  room: (t) => R(`<defs><linearGradient id="w-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc3d4"/><stop offset="1" stop-color="#2e7391"/></linearGradient></defs>
    <rect width="200" height="436" fill="#fbe3ea"/><rect y="150" width="200" height="286" fill="url(#w-in)"/>
    <g class="w-top"><path d="M-80 152${seq(5, () => 'q20-14 40 0t40 0').join('')}v7H-80z" fill="#a8dbe6"/></g>
    <path d="M0 420q30-22 66-10t70-4 64 6v24H0z" fill="#f3d9a6"/><g fill="none" stroke-linecap="round"><path class="w-weed" d="M24 414c-12-26 12-40 0-70s10-34 4-50" stroke="#4f9a7c" stroke-width="7"/><path class="w-weed" d="M44 416c8-20-8-30 2-54" stroke="#6fb394" stroke-width="6"/><path d="M168 414v-34m0 14l-14-14m14 0l14-18m-14 2l-8-12" stroke="#e58aa3" stroke-width="8"/></g>
    <g class="w-f1">${at(18, 300, 0.9, fish())}</g><g class="w-f2"><g transform="translate(190 352) scale(-.62 .62)">${fish('#e58aa3', '#ffe3ea')}</g></g>${[[70, 380, 4], [78, 350, 3], [150, 330, 5], [140, 286, 3], [60, 250, 4]].map(([x, y, r]) => `<circle class="w-bub" cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".5"/>`).join('')}
    <g class="w-ring"><circle cx="100" cy="152" r="50" fill="none" stroke="#fffafb" stroke-width="25"/><g stroke="#d9485f" stroke-width="25" fill="none">${[0, 90, 180, 270].map((a) => `<path d="M${100 + 50 * Math.cos(((a - 19) * Math.PI) / 180)} ${152 + 50 * Math.sin(((a - 19) * Math.PI) / 180)}A50 50 0 0 1 ${100 + 50 * Math.cos(((a + 19) * Math.PI) / 180)} ${152 + 50 * Math.sin(((a + 19) * Math.PI) / 180)}" transform="rotate(45 100 152)"/>`).join('')}</g><circle cx="100" cy="152" r="37.500" fill="#fffafb"/><circle cx="100" cy="152" r="37" fill="none" stroke="#4b2333" stroke-opacity=".12" stroke-width="2"/>${num(98, 165, t, 36, '#2e7391')}</g>
    <path d="M0 214q25-9 50 0t50 0 50 0 50 0v222H0z" fill="#4e9db3" opacity=".22"/>`),
  front: () => F(`<g class="w-drops">${seq(4, (i) => `<path class="w-drop" d="M${195 + (i % 2)} 276c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13z" fill="#6bb6ca"/>`).join('')}</g>`),
  async play(c) {
    const { $, leaf, g } = c;
    c.big.classList.add('out');
    const water = el(`<div class="water">${wave('#8ccbd9')}${wave('#6bb6ca')}<div class="water-in"></div></div>`);
    c.air.append(water);
    const tl = c.tl();
    [100, 560, 900, 1120].forEach((t, i) => {
      tl.to(c.front.querySelectorAll('.w-drop')[i], [{ transform: 'translateY(0) scale(.4)', opacity: 0 }, { transform: 'translateY(0) scale(1)', opacity: 1, offset: 0.3, easing: FALL }, { transform: 'translateY(172px) scale(1)', opacity: 1, offset: 0.97 }, { transform: 'translateY(174px) scale(1.300, .3)', opacity: 0 }], { at: t, dur: 760, ease: 'linear' });
      tl.cue(t + 740, () => c.sfx('drip'));
    });
    tl.to(leaf, [0, -2, 0, -4, -1, -7].map((a) => ({ transform: `rotateY(${a}deg)` })), { at: 1250, dur: 750, ease: 'ease-in-out' });
    tl.cue(1300, () => c.sfx('rattle')).cue(1980, () => c.sfx('splash'));
    tl.to(leaf, [{ transform: 'rotateY(-7deg)' }, { transform: 'rotateY(-128deg)', offset: 0.6 }, { transform: 'rotateY(-119deg)' }], { at: 2000, dur: 900, ease: OUT });
    shake(tl, c.shaker, { at: 2010, power: 8, dur: 500 });
    tl.to(water, [{ transform: 'translateY(100%)' }, { transform: 'translateY(9%)' }], { at: 2020, dur: 1250, ease: 'cubic-bezier(.3, .2, .2, 1)' });
    tl.to(water.querySelectorAll('.wave'), [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { at: 0, dur: (i) => 2600 + i * 900, loop: Infinity, ease: 'linear' });
    seq(26, () => {
      const s = rnd(6, 22);
      const e = el(`<i class="bub" style="width:${s}px;height:${s}px;left:${rnd(2, 96)}%"></i>`);
      water.append(e);
      tl.to(e, [{ transform: 'translateY(0)', opacity: 0 }, { opacity: 0.9, offset: 0.2 }, { transform: `translateY(-${rnd(0.4, 0.85) * g.H}px)`, opacity: 0 }], { at: 2300 + rnd(0, 1500), dur: rnd(1100, 1900), ease: 'ease-out' });
    });
    [[0.3, 1, 1.5, '#f08a5d', '#ffd9a8'], [0.52, -1, 1.1, '#e58aa3', '#ffe3ea'], [0.68, 1, 0.9, '#f0c27a', '#fff3d6'], [0.42, 1, 0.7, '#b34b6e', '#f8dfe6']].forEach(([y, dir, k, a, b], i) => {
      const w = 92 * k;
      const e = el(`<svg class="swim" viewBox="0 0 80 50" style="width:${w}px;top:${y * 100}%"><g transform="${dir < 0 ? 'translate(80 0) scale(-1 1)' : ''}">${fish(a, b)}</g></svg>`);
      water.append(e);
      const [x0, x1] = dir > 0 ? [-w, g.W + w] : [g.W + w, -w];
      tl.to(e, seq(7, (n) => ({ transform: `translate(${x0 + ((x1 - x0) * n) / 6}px, ${n % 2 ? -14 : 14}px)` })), { at: 2700 + i * 260, dur: 2500, ease: 'linear' });
      tl.to(e.querySelector('.p-fin'), [{ transform: 'scaleX(1)' }, { transform: 'scaleX(.55)' }], { at: 2700, dur: 170, loop: Infinity, alt: true, ease: 'ease-in-out' });
    });
    tl.cue(3300, () => c.sfx('gulp')).cue(4300, () => c.sfx('gulp'));
    tl.to(water, [{ transform: 'translateY(9%)' }, { transform: 'translateY(104%)' }], { at: 4500, dur: 1500, ease: INOUT });
    glow(tl, c, 4600);
    tl.to($('.w-ring'), [{ transform: 'translateY(150px) rotate(-30deg)' }, { transform: 'translateY(0) rotate(0deg)' }], { at: 4700, dur: 1100, ease: BACK });
    sway(tl, c.room.querySelectorAll('.w-weed'), -5, 6, 1600, 0);
    tl.to($('.w-top'), [{ transform: 'translateX(0)' }, { transform: 'translateX(80px)' }], { dur: 2200, loop: Infinity, ease: 'linear' });
    tl.to($('.w-f1'), [{ transform: 'translateX(-90px)' }, { transform: 'translateX(100px)' }], { at: 5000, dur: 5200, loop: Infinity, ease: 'linear' });
    tl.to($('.w-f2'), [{ transform: 'translateX(70px)' }, { transform: 'translateX(-200px)' }], { at: 5000, dur: 6400, loop: Infinity, ease: 'linear' });
    tl.to(c.room.querySelectorAll('.w-bub'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-150px)' }], { dur: (i) => 2600 + i * 500, loop: Infinity, ease: 'linear' });
    await tl.play();
    const idle = c.tl();
    idle.to($('.w-ring'), [{ transform: 'translateY(0) rotate(0deg)' }, { transform: 'translateY(6px) rotate(4deg)', offset: 0.5 }, { transform: 'translateY(0) rotate(0deg)' }], { dur: 3000, loop: Infinity, ease: 'ease-in-out' });
    idle.play();
  },
};

// ───────── 8. темнота ─────────

const party = (x, y, c, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-13 16L0-22 13 16z" fill="${c}"/><path d="M-8 4l12-10M-11 14L8-2" stroke="#fff" stroke-width="3" opacity=".6"/><circle cy="-23" r="5" fill="#fff3c9"/></g>`;
const temnota = {
  name: 'Темнота', line: 'Тебя тут ждали',
  icon: () => `<circle cx="50" cy="50" r="42" fill="#3a1a29"/><path d="M50 14v14" stroke="#dcae58" stroke-width="4"/><path d="M32 52a18 18 0 1 1 36 0c0 8-7 10-8 18H40c-1-8-8-10-8-18z" fill="#ffe3a6"/><rect x="41" y="72" width="18" height="9" rx="3" fill="#dcae58"/>`,
  room: (t) => R(`<rect width="200" height="436" fill="#f9c9d6"/>${seq(24, (i) => `<circle cx="${(i * 53 + 14) % 200}" cy="${(i * 71 + 30) % 330}" r="5" fill="#fff" opacity=".4"/>`).join('')}
    <path d="M0 26q50 40 100 14t100-10" fill="none" stroke="#9b3f5e" stroke-width="2.500"/>${[[16, 36], [44, 47], [74, 48], [104, 39], [134, 32], [166, 30]].map(([x, y], i) => `<path d="M${x - 11} ${y}h22l-11 24z" fill="${['#b34b6e', '#f0c27a', '#6f9c86', '#6b93b6', '#e58aa3', '#d98a5f'][i]}"/>`).join('')}
    <g class="t-ban"><rect x="22" y="92" width="156" height="78" rx="12" fill="#fffafb"/><rect x="28" y="98" width="144" height="66" rx="8" fill="none" stroke="#e9aabd" stroke-width="2.500" stroke-dasharray="5 6"/>${num(98, 150, t, 54)}</g>
    ${boards(350, '#c98ba0', '#a9687f')}<rect y="342" width="200" height="8" fill="#fffafb"/>
    <g class="t-a">${at(-14, 206, 0.86, `${owl(false)}${party(80, 16, '#6f9c86', 1.3)}`)}</g><g class="t-b">${at(88, 204, 1, cat({ hat: party(60, 6, '#f0c27a', 1) }))}</g>
    <g><ellipse cx="100" cy="418" rx="58" ry="9" fill="#7a3d55" opacity=".25"/><rect x="50" y="372" width="100" height="44" rx="8" fill="#fff3e2"/><path d="M50 384c8 12 14 12 20 0 6 14 14 14 20 0 6 12 14 12 20 0 6 14 14 14 20 0 6 12 14 12 20 0v-6a8 8 0 0 0-8-8H58a8 8 0 0 0-8 8z" fill="#e58aa3"/>${[70, 90, 110, 130].map((x, i) => `<rect x="${x - 3}" y="350" width="6" height="22" rx="2" fill="${['#6b93b6', '#f0c27a', '#6f9c86', '#b34b6e'][i]}"/><path class="t-fl" d="M${x} 334c5 6 5 13 0 14-5-1-5-8 0-14z" fill="#ffb84d"/>`).join('')}</g>
    <g class="t-c">${at(150, 380, 0.8, mouse(party(30, 4, '#b34b6e', 0.7)))}</g>
    <rect class="t-dark" width="200" height="436" fill="#1d0a13"/>
    <g class="t-cord"><path d="M100 -20v206" stroke="#8d6a4a" stroke-width="2.600"/><circle cx="100" cy="196" r="30" fill="url(#g-glow)" opacity=".4"/><path d="M94 186h12l4 20a10 10 0 0 1-20 0z" fill="url(#g-brass)"/></g>`),
  async play(c) {
    const { $, leaf } = c;
    let tl = c.tl();
    tl.cue(60, () => c.sfx('latch')).cue(240, () => c.sfx('creak'));
    swing(tl, leaf, { to: 102, at: 220, dur: 1200 });
    const cord = $('.t-cord');
    tl.to(cord, [{ opacity: 0 }, { opacity: 1 }], { at: 900, dur: 500, ease: 'ease' });
    sway(tl, cord, -3.500, 3.500, 1300, 900);
    await tl.play();
    await c.ask('Темно. Дёрни за шнурок');
    tl = c.tl();
    tl.to($('.t-cord'), [{ transform: 'translateY(0)' }, { transform: 'translateY(26px)', offset: 0.45 }, { transform: 'translateY(0)' }], { dur: 340, ease: OUT });
    tl.cue(150, () => c.sfx('click'));
    tl.to($('.t-dark'), [{ opacity: 1, offset: 0 }, { opacity: 0.35, offset: 0.12 }, { opacity: 0.95, offset: 0.22 }, { opacity: 0.95, offset: 0.42 }, { opacity: 0.25, offset: 0.5 }, { opacity: 0.8, offset: 0.6 }, { opacity: 0 }], { at: 180, dur: 720, ease: 'linear' });
    tl.to(cord, [{ opacity: 1 }, { opacity: 0 }], { at: 760, dur: 220 });
    glow(tl, c, 700, 300);
    ['.t-a', '.t-b', '.t-c'].forEach((s, i) => tl.to($(s), [{ transform: 'translateY(0) scaleY(1)' }, { transform: 'translateY(3px) scaleY(.94)', offset: 0.18 }, { transform: 'translateY(-34px) scaleY(1.040)', offset: 0.5 }, { transform: 'translateY(0) scaleY(1)' }], { at: 860 + i * 70, dur: 560, ease: 'ease-out' }));
    popIn(tl, $('.t-ban'), 900);
    tl.cue(880, () => { c.sfx('pop'); c.sfx('shine'); }).cue(1300, () => c.sfx('meow'));
    confetti(tl, c, 880);
    tl.to(c.room.querySelectorAll('.t-fl'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.78)' }], { dur: (i) => 230 + i * 40, loop: Infinity, alt: true, ease: 'ease-in-out' });
    sway(tl, $('.t-b .p-tail'), -6, 9, 800);
    await tl.play();
  },
};

// ───────── 9. побег ─────────

const RUN = (look) => `<div class="runner" style="--c:${LOOKS[look][0]}"><div class="run-in"><svg class="run-legs" viewBox="0 0 200 520" aria-hidden="true">
  <g class="r-leg"><path d="M70 420v66" stroke="#4b2333" stroke-width="13" stroke-linecap="round"/><path d="M58 484h26c12 0 22 8 22 20H58z" fill="#fffafb" stroke="#b34b6e" stroke-width="5" stroke-linejoin="round"/></g><g class="r-leg"><path d="M130 420v66" stroke="#4b2333" stroke-width="13" stroke-linecap="round"/><path d="M118 484h26c12 0 22 8 22 20h-48z" fill="#fffafb" stroke="#b34b6e" stroke-width="5" stroke-linejoin="round"/></g></svg>
  <div class="run-leaf">${leafSvg(look)}</div><svg class="run-face" viewBox="0 0 200 436" aria-hidden="true"><g class="r-eyes"><g class="p-eye"><ellipse cx="70" cy="104" rx="25" ry="29" fill="#fff" stroke="#4b2333" stroke-width="4"/><circle class="r-pup" cx="74" cy="108" r="12" fill="#2a0f1b"/></g><g class="p-eye"><ellipse cx="130" cy="104" rx="25" ry="29" fill="#fff" stroke="#4b2333" stroke-width="4"/><circle class="r-pup" cx="134" cy="108" r="12" fill="#2a0f1b"/></g></g><path class="r-mouth" d="M76 152q24 26 48 0z" fill="#2a0f1b"/></svg></div></div>`;
const pobeg = {
  name: 'Побег', line: 'Догнала! Двери просто хотелось погулять',
  icon: () => `<rect x="28" y="8" width="44" height="62" rx="4" fill="#6f9c86"/><circle cx="42" cy="28" r="7" fill="#fff"/><circle cx="60" cy="28" r="7" fill="#fff"/><circle cx="44" cy="29" r="3.500" fill="#2a0f1b"/><circle cx="62" cy="29" r="3.500" fill="#2a0f1b"/><path d="M42 44q9 9 18 0" fill="none" stroke="#2a0f1b" stroke-width="3.500" stroke-linecap="round"/><path d="M40 70l-10 18h-9M60 70l8 18h10" fill="none" stroke="#4b2333" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  room: (t) => R(`<rect width="200" height="436" fill="#cfe5ee"/><circle cx="154" cy="70" r="24" fill="#fff3c9"/><path d="M0 250q50-50 104-26t96-20v120H0z" fill="#a9cfa8"/><path d="M0 286q60-40 200-14v60H0z" fill="#8dbc93"/>
    <path d="M58 312h84l78 124H-20z" fill="#d97b63"/><path d="M86 312L38 436M114 312l48 124" stroke="#fffafb" stroke-width="4"/><path d="M0 436l58-124M200 436l-58-124" stroke="#fffafb" stroke-width="3" opacity=".6"/>
    <path d="M26 314v-72M174 314v-72" stroke="#a5762c" stroke-width="6" stroke-linecap="round"/><path d="M26 246h148v26H26z" fill="#fffafb"/>${seq(12, (i) => `<rect x="${26 + i * 12.33}" y="${i % 2 ? 246 : 259}" width="12.330" height="13" fill="#4b2333"/>`).join('')}
    <g class="b-medal"><path d="M62 0l28 104h20L138 0h-24l-14 56L86 0z" fill="#b34b6e"/><path d="M86 0l14 56 5-20L98 0z" fill="#8f3654"/><circle cx="100" cy="150" r="58" fill="url(#g-brass)"/><circle cx="100" cy="150" r="47" fill="#fbe7b2"/><circle cx="100" cy="150" r="47" fill="none" stroke="#a5762c" stroke-width="2.500"/>${num(98, 168, t, 49, '#8a5a1c')}</g>`),
  // дверь убегает ещё в коридоре, до приближения
  async before(c) {
    const { g, spot, shaker } = c;
    const small = spot.querySelector('.d');
    const leaf = small.querySelector('.d-leaf');
    const r = el(RUN(c.look));
    const lw = (g.dw * 200) / 240;
    const lh = (g.dw * 436) / 240;
    const home = { x: g.xs[c.i] + g.dw / 12, y: g.floor - lh };
    r.style.cssText += `width:${lw}px;height:${lh}px`;
    shaker.append(r);
    const inn = r.querySelector('.run-in');
    const legs = r.querySelectorAll('.r-leg');
    const pos = (x, y, k = 1, z = 0) => `translate(${x}px, ${y}px) scale(${k}) rotate(${z}deg)`;
    small.querySelector('.d-room').innerHTML = R(`<rect width="200" height="436" fill="#c98a74"/><g stroke="#f0d3c6" stroke-width="4">${seq(16, (n) => `<path d="M0 ${n * 28}h200"/>${seq(4, (k) => `<path d="M${k * 60 + (n % 2 ? 30 : 0)} ${n * 28}v28"/>`).join('')}`).join('')}</g>`);
    let tl = c.tl();
    tl.cue(60, () => c.sfx('rattle'));
    tl.to(r.querySelector('.run-legs'), [{ transform: 'translateY(-20%)' }, { transform: 'translateY(0)' }], { at: 520, dur: 260, ease: BACK });
    tl.to(r.querySelector('.run-face'), [{ opacity: 0 }, { opacity: 1 }], { at: 340, dur: 120 });
    blink(tl, r.querySelectorAll('.p-eye'), 760);
    leaf.style.visibility = 'hidden';
    const up = lh * 0.155;
    tl.to(r, [{ transform: pos(home.x, home.y) }, { transform: pos(home.x, home.y - up) }], { at: 520, dur: 260, ease: BACK });
    // убегает за ближний край
    const side = c.i === 0 ? -1 : 1;
    const off = side < 0 ? -lw * 1.6 : g.W + lw * 0.7;
    tl.to(r, [{ transform: pos(home.x, home.y - up) }, { transform: pos(home.x, home.y - up * 0.4 + g.dh * 0.16, 1.1, side * 5), offset: 0.2 }, { transform: pos(off, home.y + g.dh * 0.2, 1.15, side * 8) }], { at: 1050, dur: 900, ease: 'cubic-bezier(.5, 0, .9, .8)' });
    seq(9, (n) => tl.cue(1080 + n * 95, () => c.sfx('step')));
    tl.to(legs, [{ transform: 'rotate(34deg)' }, { transform: 'rotate(-34deg)' }], { at: (n) => 1050 + n * 110 - 110, dur: 110, loop: Infinity, alt: true, ease: 'ease-in-out' });
    tl.to(inn, [{ transform: 'translateY(0)' }, { transform: 'translateY(-4%)' }], { at: 1050, dur: 110, loop: Infinity, alt: true, ease: 'ease-out' });
    await tl.play();
    // выглядывает с другой стороны и дразнится
    const spots = [
      { x: side < 0 ? g.W - lw * 0.92 : -lw * 0.1, y: g.floor - lh * 0.68, from: side < 0 ? g.W + lw : -lw * 1.7, z: side * 6 },
      { x: g.W / 2 - lw / 2, y: g.floor - lh * 0.5, z: 0 },
    ];
    tl = c.tl();
    tl.to(r, [{ transform: pos(spots[0].from, spots[0].y, 1.08, spots[0].z) }, { transform: pos(spots[0].x, spots[0].y, 1.08, spots[0].z) }], { at: 260, dur: 620, ease: OUT });
    tl.cue(500, () => c.sfx('squeak'));
    await tl.play();
    await c.ask('Лови её!', r);
    tl = c.tl();
    c.sfx('squeak');
    tl.to(r, [{ transform: pos(spots[0].x, spots[0].y, 1.08, spots[0].z) }, { transform: pos((spots[0].x + spots[1].x) / 2, spots[1].y - lh * 0.55, 1.05, side * -14), offset: 0.45 }, { transform: pos(spots[1].x, spots[1].y, 1.08, 0) }], { dur: 720, ease: 'ease-in-out' });
    seq(5, (n) => tl.cue(480 + n * 90, () => c.sfx('step')));
    await tl.play();
    await c.ask('Почти! Ещё раз', r);
    tl = c.tl();
    c.sfx('pop');
    tl.to(r.querySelector('.r-mouth'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(-.5)' }], { dur: 160 });
    tl.to(r, [{ transform: pos(spots[1].x, spots[1].y, 1.08, 0) }, { transform: pos(spots[1].x, spots[1].y + lh * 0.03, 1.12, 0), offset: 0.18 }, { transform: pos((spots[1].x + home.x) / 2, home.y - lh * 0.3, 1.02, (home.x - spots[1].x) / 22), offset: 0.55 }, { transform: pos(home.x, home.y) }], { dur: 1000, ease: 'ease-in-out' });
    tl.to(r.querySelector('.run-legs'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-20%)' }], { at: 880, dur: 200 });
    tl.to(r.querySelector('.run-face'), [{ opacity: 1 }, { opacity: 0 }], { at: 1180, dur: 180 });
    tl.cue(990, () => c.sfx('knock'));
    shake(tl, shaker, { at: 990, power: 6 });
    await tl.play();
    leaf.style.visibility = '';
    r.remove();
  },
  async play(c) {
    const { $, leaf } = c;
    const tl = c.tl();
    tl.cue(60, () => c.sfx('latch')).cue(200, () => c.sfx('whoosh'));
    swing(tl, leaf, { to: 102, at: 200, dur: 760 });
    glow(tl, c, 260);
    tl.to($('.b-medal'), [{ transform: 'translateY(-230px) rotate(0deg)' }, { transform: 'translateY(0) rotate(9deg)', offset: 0.45, easing: 'ease-in-out' }, { transform: 'translateY(0) rotate(-6deg)', offset: 0.65, easing: 'ease-in-out' }, { transform: 'translateY(0) rotate(3deg)', offset: 0.83, easing: 'ease-in-out' }, { transform: 'translateY(0) rotate(0deg)' }], { at: 620, dur: 1900, ease: OUT });
    tl.cue(1200, () => { c.sfx('pop'); c.sfx('shine'); });
    confetti(tl, c, 1200, 40);
    await tl.play();
  },
};

// ───────── 10. лифт ─────────

const lift = {
  name: 'Лифт', line: 'Приехали. Тебе на этот этаж',
  icon: () => `<rect x="16" y="8" width="68" height="84" rx="6" fill="#8d9aa3"/><rect x="23" y="26" width="26" height="60" fill="#dfe6ea"/><rect x="51" y="26" width="26" height="60" fill="#cdd7dc"/><rect x="34" y="12" width="32" height="10" rx="2" fill="#2a0f1b"/><path d="M44 19l6-6 6 6z" fill="#ff8a7a"/>`,
  room: (t) => R(`<defs><linearGradient id="l-met" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9c6cc"/><stop offset=".3" stop-color="#eef3f5"/><stop offset=".55" stop-color="#c6d1d7"/><stop offset="1" stop-color="#e2e9ec"/></linearGradient></defs>
    <rect width="200" height="436" fill="url(#l-met)"/><path d="M0 0l30 26v338L0 436zM200 0l-30 26v338l30 72z" fill="#9fadb5"/><path d="M0 0h200l-30 26H30z" fill="#fff6dc"/><rect x="62" y="6" width="76" height="12" rx="6" fill="#fff"/><path d="M0 436l30-72h140l30 72z" fill="#8a5468"/><path d="M30 364h140" stroke="#5c3647" stroke-width="3"/>
    <g stroke="#94a4ad" stroke-width="1.500" opacity=".7"><path d="M76 26v338M124 26v338"/></g><rect x="42" y="60" width="116" height="76" rx="9" fill="#2a0f1b"/><rect x="48" y="66" width="104" height="64" rx="5" fill="#45182a"/>${num(98, 113, t, 46, '#ff9d8a')}
    <rect x="30" y="258" width="140" height="8" rx="4" fill="url(#g-brass)"/>
    <g transform="translate(140 160)"><rect width="26" height="84" rx="6" fill="#7f8f98"/>${TIMES.slice().reverse().map((v, i) => `<g class="l-btn" data-v="${v}"><circle cx="13" cy="${16 + i * 26}" r="10" fill="#eef3f5"/><text x="13" y="${20 + i * 26}" text-anchor="middle" font-size="10.500" font-weight="700" fill="#4b2333">${v}</text></g><circle class="l-lit" data-v="${v}" cx="13" cy="${16 + i * 26}" r="10" fill="none" stroke="#ff9d8a" stroke-width="3.500" opacity="0"/>`).join('')}</g>
    <g class="l-boy"><ellipse cx="86" cy="408" rx="50" ry="8" fill="#4b2333" opacity=".25"/>${at(32, 294, 2, mouse('<path d="M17 6c0-10 26-10 26 0v5H17z" fill="#b34b6e"/><rect x="17" y="6" width="26" height="3.500" fill="#f0c27a"/><circle cx="30" cy="-3" r="2" fill="#f0c27a"/><path d="M30 36l-7-3.500v7zM30 36l7-3.500v7z" fill="#b34b6e"/><circle cx="30" cy="36" r="1.500" fill="#f0c27a"/><circle cx="30" cy="42.500" r="1.200" fill="#b34b6e"/><circle cx="30" cy="47" r="1.200" fill="#b34b6e"/>'))}</g>`),
  front: () => F(`<g class="l-ind"><rect x="78" y="-30" width="84" height="38" rx="9" fill="#2a0f1b" stroke="url(#g-brass)" stroke-width="4"/><path class="l-arr" d="M92 -4l8-13 8 13z" fill="#ff9d8a"/><text class="l-dig" x="136" y="-2" text-anchor="middle" font-size="23" font-weight="700" fill="#ff9d8a">1</text></g>`),
  async play(c) {
    const { $, leaf, big } = c;
    const face = leaf.querySelector('.d-face').innerHTML;
    const box = big.querySelector('.d-hinge');
    const halves = ['l', 'r'].map((s) => el(`<div class="half half-${s}"><div>${face}</div></div>`));
    const wrap = el('<div class="halves"></div>');
    wrap.append(...halves);
    box.append(wrap);
    leaf.style.visibility = 'hidden';
    const tl = c.tl();
    const dig = $('.l-dig');
    tl.to($('.l-ind'), [{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { at: 60, dur: 420, ease: BACK });
    tl.to($('.l-arr'), [{ opacity: 1 }, { opacity: 0.2 }], { at: 480, dur: 230, loop: 7, alt: true, ease: 'linear' });
    const [a, b, z] = TIMES;
    const run = [a, b, z, b, a, b, z].filter((v, i) => i < 4 || v !== c.t);
    run.forEach((v, i) => tl.cue(520 + i * 260, () => { dig.textContent = v; c.sfx('beep'); }));
    const stop = 520 + run.length * 260;
    tl.cue(stop, () => { dig.textContent = c.t; c.sfx('ding'); });
    tl.to(dig, [{ transform: 'scale(1)' }, { transform: 'scale(1.350)', offset: 0.4 }, { transform: 'scale(1)' }], { at: stop, dur: 420 });
    tl.to(halves[0], [{ transform: 'translateX(0)' }, { transform: 'translateX(-97%)' }], { at: stop + 520, dur: 1050, ease: INOUT });
    tl.to(halves[1], [{ transform: 'translateX(0)' }, { transform: 'translateX(97%)' }], { at: stop + 520, dur: 1050, ease: INOUT });
    tl.cue(stop + 560, () => c.sfx('whoosh'));
    glow(tl, c, stop + 800);
    tl.to(c.room.querySelector(`.l-lit[data-v="${c.t}"]`), [{ opacity: 0 }, { opacity: 1 }], { at: stop + 1300, dur: 160 });
    tl.to($('.l-boy'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-22px)', offset: 0.4 }, { transform: 'translateY(0)' }], { at: stop + 1350, dur: 460, ease: 'ease-out' });
    tl.cue(stop + 1400, () => c.sfx('squeak'));
    await tl.play();
  },
};

export const SCENE = { kot, sud, zaelo, matreshka, zaval, kosmos, more, temnota, pobeg, lift, ...SCENE_2, ...SCENE_3, ...SCENE_4, ...SCENE_5 };
