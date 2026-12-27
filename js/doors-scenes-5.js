// Сюрпризы, часть четвёртая: великаны, суд и следствие, зелья, острова и паук. Все герои свои.

import { cat, catFace, mouse, num, shiba, shibaHead } from './doors-art.js';
import { OUT, INOUT, BACK, FALL, rnd, el } from './stage.js';
import { R, at, T, seq, boards, swing, shake, glow, blink, sway, bob, popIn, confetti, spark } from './doors-moves.js';
import { fur } from './doors-scenes-2.js';

const o = (x, y) => `style="transform-origin:${x}px ${y}px"`;
const hide = (tl, nodes) => tl.to(nodes, [{ opacity: 0 }, { opacity: 0 }], { dur: 1 });
// стопки и кирпичи стены
const bricks = (y, h, c, line) => `<rect y="${y}" width="200" height="${h}" fill="${c}"/><g stroke="${line}" stroke-width="1.600">${seq(Math.ceil(h / 18), (r) => `<path d="M0 ${y + r * 18}h200"/>${seq(6, (i) => `<path d="M${i * 40 + (r % 2 ? 20 : 0)} ${y + r * 18}v${Math.min(18, h - r * 18)}"/>`).join('')}`).join('')}</g>`;
const merlons = (y, c) => seq(5, (i) => `<rect x="${i * 44 - 4}" y="${y}" width="28" height="20" fill="${c}"/>`).join('');

// ───────── 23. каменный великан ─────────

const GORA = `<path d="M8 232C-6 128 34 62 100 60s108 66 92 172z" fill="#7f8fa3"/><path d="M22 118c10-34 40-56 78-56s70 24 80 60c-14-8-22 6-36-2s-22 8-40 0-24 8-40 0-28 6-42-2z" fill="#7ba36b"/>
  <g><path d="M96 64V34h9v30z" fill="#7a5138"/><circle cx="100" cy="24" r="19" fill="#5f9160"/><circle cx="85" cy="33" r="12" fill="#6fa46d"/><circle cx="116" cy="33" r="13" fill="#6fa46d"/><circle cx="92" cy="20" r="2.600" fill="#e0525f"/><circle cx="108" cy="29" r="2.600" fill="#e0525f"/></g>
  <path d="M34 190l14 9-6 13M166 176l-12 10 8 12M58 220l10 8" fill="none" stroke="#65748a" stroke-width="3" stroke-linecap="round"/>
  <g class="p-eye"><circle cx="66" cy="146" r="19" fill="#fff8e6"/><circle cx="68" cy="148" r="10" fill="#3f5a4a"/><circle cx="72" cy="143" r="3.600" fill="#fff"/></g><g class="p-eye"><circle cx="134" cy="146" r="19" fill="#fff8e6"/><circle cx="132" cy="148" r="10" fill="#3f5a4a"/><circle cx="136" cy="143" r="3.600" fill="#fff"/></g>
  <path class="vk-mouth" d="M82 184q18 16 36 0" fill="none" stroke="#465266" stroke-width="5" stroke-linecap="round"/><ellipse cx="46" cy="176" rx="11" ry="6" fill="#e9aabd" opacity=".6"/><ellipse cx="154" cy="176" rx="11" ry="6" fill="#e9aabd" opacity=".6"/>`;
const COOKIE = '<circle cx="50" cy="50" r="46" fill="#d99a55"/><circle cx="50" cy="50" r="46" fill="none" stroke="#b9783a" stroke-width="5"/><g fill="#6e4630"><circle cx="34" cy="34" r="7"/><circle cx="62" cy="30" r="6"/><circle cx="70" cy="58" r="7"/><circle cx="40" cy="66" r="6"/><circle cx="52" cy="48" r="5"/></g>';
const velikan = {
  name: 'Каменный великан', line: 'Жилище неприкосновенно, статья 139. Поэтому великан сначала постучал',
  icon: () => `<g transform="translate(4 8) scale(.46)">${GORA}</g>`,
  room: (t) => R(`<defs><linearGradient id="vk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2b7a0"/><stop offset="1" stop-color="#fdeccb"/></linearGradient></defs><rect width="200" height="436" fill="url(#vk-sky)"/>
    <path d="M-4 210l44-60 36 44 40-70 44 62 44-36v90H-4z" fill="#d99c93" opacity=".6"/><g class="vk-birds" fill="none" stroke="#8a5a5f" stroke-width="2.200" stroke-linecap="round"><path d="M28 60q6-6 10 0 5-6 10 0M150 42q5-5 8 0 4-5 8 0"/></g>
    <g class="vk-g" ${o(100, 170)}>${at(10, 84, 0.9, GORA)}</g>
    ${merlons(270, '#b48b7c')}${bricks(288, 150, '#c79c8b', '#a97d6e')}
    <g class="vk-hands"><path d="M10 300c-6-22 6-34 22-32s24 12 20 32z" fill="#8b9bb0"/><path d="M148 300c-4-20 6-34 22-32s26 14 20 32z" fill="#8b9bb0"/><path d="M24 272v18M36 272v18M164 272v18M176 272v18" stroke="#65748a" stroke-width="2.500" stroke-linecap="round"/></g>
    <g class="vk-sign" ${o(100, 300)}><path d="M52 306v-8M148 306v-8" stroke="#7a5138" stroke-width="3"/><rect x="38" y="306" width="124" height="60" rx="8" fill="#fff6e2" stroke="#7a5138" stroke-width="4"/>${num(100, 351, t, 42)}</g>
    <g class="vk-m1">${at(8, 380, 0.95, mouse('<path d="M14 14c2-12 30-12 32 0z" fill="#8a97a8"/><rect x="11" y="13" width="38" height="4" rx="2" fill="#65748a"/>'))}</g><g class="vk-m2">${at(134, 380, 0.95, mouse('<path d="M14 14c2-12 30-12 32 0z" fill="#8a97a8"/><rect x="11" y="13" width="38" height="4" rx="2" fill="#65748a"/>'))}</g>`),
  async play(c) {
    const { $, leaf, g } = c;
    let tl = c.tl();
    // шаги всё ближе, потом вежливый стук
    [0, 620, 1240].forEach((t, i) => { tl.cue(t, () => c.sfx('boom')); shake(tl, c.shaker, { at: t, power: 4 + i * 4, dur: 360 }); });
    [2050, 2230, 2410].forEach((t) => { tl.cue(t, () => c.sfx('knock')); shake(tl, leaf, { at: t, power: 3, dur: 140 }); });
    tl.cue(2850, () => c.sfx('latch'));
    // в проёме один огромный глаз
    tl.to($('.vk-g'), [{ transform: 'translate(141px, -199px) scale(4.600)' }, { transform: 'translate(141px, -199px) scale(4.600)' }], { dur: 1 });
    hide(tl, [$('.vk-hands'), $('.vk-sign')]);
    swing(tl, leaf, { to: 103, at: 2900, dur: 900 });
    glow(tl, c, 3000);
    blink(tl, c.room.querySelectorAll('.vk-g .p-eye'), 4000);
    blink(tl, c.room.querySelectorAll('.vk-g .p-eye'), 4400);
    await tl.play();
    await c.ask('Угости печеньем');
    const s = g.bw * 0.3;
    const cookie = el(`<div class="bit" style="width:${s}px;height:${s}px"><svg viewBox="0 0 100 100" width="100%" style="display:block">${COOKIE}</svg></div>`);
    c.air.append(cookie);
    const x = g.ox + g.ow / 2 - s / 2;
    tl = c.tl();
    tl.cue(0, () => c.sfx('whoosh'));
    tl.to(cookie, [{ transform: `${T(`${x}px`, `${g.H}px`)} rotate(0deg) scale(1)`, opacity: 1 }, { transform: `${T(`${x}px`, `${g.oy + g.oh * 0.42}px`)} rotate(320deg) scale(.55)`, opacity: 1, offset: 0.9 }, { transform: `${T(`${x}px`, `${g.oy + g.oh * 0.42}px`)} rotate(350deg) scale(.4)`, opacity: 0 }], { dur: 620, ease: OUT });
    tl.cue(560, () => c.sfx('gulp'));
    // отходит, и видно его целиком
    tl.cue(900, () => c.sfx('boom')).cue(1350, () => c.sfx('boom'));
    tl.to($('.vk-g'), [{ transform: 'translate(141px, -199px) scale(4.600)' }, { transform: 'translate(0, 0) scale(1)' }], { at: 850, dur: 1100, ease: INOUT });
    shake(tl, c.shaker, { at: 1350, power: 6 });
    tl.to($('.vk-hands'), [{ transform: 'translateY(40px)', opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'translateY(0)', opacity: 1 }], { at: 1950, dur: 420, ease: BACK });
    tl.to($('.vk-sign'), [{ transform: 'rotate(-20deg) translateY(-30px)', opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'rotate(0deg) translateY(0)', opacity: 1 }], { at: 2300, dur: 640, ease: BACK });
    tl.cue(2400, () => c.sfx('shine'));
    tl.to([$('.vk-m1'), $('.vk-m2')], [{ transform: 'translateY(0)' }, { transform: 'translateY(-12px)', offset: 0.5 }, { transform: 'translateY(0)' }], { at: 2700, dur: 380 });
    tl.cue(2700, () => c.sfx('squeak'));
    blink(tl, c.room.querySelectorAll('.vk-g .p-eye'), 3100);
    await tl.play();
    const idle = c.tl();
    bob(idle, $('.vk-g'), 2.2, 1900);
    idle.to($('.vk-birds'), [{ transform: 'translateX(-8px)' }, { transform: 'translateX(22px)' }], { dur: 6000, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.play();
  },
};

// ───────── 24. бумажный гигант ─────────

const SHEETS = [[60, 40, 70, 84, -6], [36, 96, 60, 78, 9], [84, 92, 64, 82, -8], [58, 128, 72, 80, 4], [20, 100, 32, 72, 16], [140, 98, 32, 74, -14], [44, 190, 42, 66, 5], [98, 190, 42, 66, -4]];
const page = (w, h) => `<rect width="${w}" height="${h}" rx="2" fill="#fffaf0" stroke="#dccbb2" stroke-width="1.500"/>${seq(Math.floor(h / 11) - 1, (i) => `<path d="M6 ${11 + i * 11}h${w - 12 - ((i * 7) % 14)}" stroke="${i % 4 === 1 ? '#e58aa3' : '#c5b8b0'}" stroke-width="2"/>`).join('')}`;
const oborona = {
  name: 'Гигант из долгов', line: 'Необходимая оборона, статья 37. Гигант из долгов рассыпался',
  icon: () => `<g transform="translate(18 14)">${page(56, 70)}</g><circle cx="38" cy="42" r="6" fill="#d43d52"/><circle cx="58" cy="42" r="6" fill="#d43d52"/><path d="M34 60l6-5 6 5 6-5 6 5 5-5" fill="none" stroke="#5a3a34" stroke-width="3"/>`,
  room: (t) => R(`<rect width="200" height="436" fill="#cfe3ea"/><circle cx="38" cy="50" r="18" fill="#fff3c4"/><path d="M-4 270c40-30 70-10 104-24s70-10 104 6v60H-4z" fill="#a9c79a"/><path d="M-4 290c50-14 90 4 208-6v64H-4z" fill="#8fb583"/>
    <g class="ob-g" ${o(100, 300)}>${SHEETS.map(([x, y, w, h, r]) => `<g transform="translate(${x} ${y}) rotate(${r} ${w / 2} ${h / 2})"><g class="ob-p" ${o(w / 2, h / 2)}>${page(w, h)}</g></g>`).join('')}<g class="ob-face"><path d="M72 66l18 6M116 66l-18 6" stroke="#5a3a34" stroke-width="4" stroke-linecap="round"/><circle cx="82" cy="80" r="6.500" fill="#d43d52"/><circle cx="108" cy="80" r="6.500" fill="#d43d52"/><path d="M74 102l7-6 7 6 7-6 7 6 7-6 7 6" fill="none" stroke="#5a3a34" stroke-width="3.500" stroke-linejoin="round"/></g></g>
    <g class="ob-win" ${o(100, 200)}><g transform="translate(46 130) rotate(-3 54 66)">${page(108, 132)}<rect x="10" y="38" width="88" height="58" fill="#fffaf0"/>${num(54, 84, t, 44)}<g transform="rotate(-12 74 112)"><rect x="42" y="102" width="60" height="19" rx="4" fill="none" stroke="#3a9a5c" stroke-width="2.500"/><text x="72" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#3a9a5c">СДАНО</text></g></g></g>
    ${merlons(322, '#a9927f')}${bricks(340, 98, '#bda591', '#9d8571')}
    <g class="ob-dog">${at(4, 284, 0.62, shiba({ hat: '<path d="M22 32c2-24 74-24 76 0l-6 5c-20-8-44-8-64 0z" fill="#4f7f8c"/><path d="M60 6c-3-8 4-12 10-9" fill="none" stroke="#d43d52" stroke-width="5" stroke-linecap="round"/>' }))}</g>
    <g transform="translate(104 296)"><path d="M6 80L22 50l18 30M4 80h74" stroke="#7a5138" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="14" cy="82" r="8" fill="#5a3a28"/><circle cx="66" cy="82" r="8" fill="#5a3a28"/><g class="ob-arm" ${o(22, 52)}><path d="M22 52L78 62" stroke="#94654a" stroke-width="7" stroke-linecap="round"/><path d="M66 62c4 12 24 12 26-2z" fill="#5a3a28"/><g class="ob-load"><rect x="72" y="46" width="14" height="12" rx="3" fill="#9b3f5e"/><rect x="66" y="56" width="26" height="8" rx="3" fill="#b34b6e"/></g></g></g>
    <g class="ob-fly"><rect x="-7" y="-14" width="14" height="13" rx="3" fill="#9b3f5e"/><rect x="-14" y="-3" width="28" height="9" rx="3" fill="#b34b6e"/></g>`),
  async play(c) {
    const { $, leaf } = c;
    let tl = c.tl();
    hide(tl, [$('.ob-win'), $('.ob-fly')]);
    tl.cue(60, () => c.sfx('paper')).cue(300, () => c.sfx('latch'));
    swing(tl, leaf, { to: 102, at: 320, dur: 850 });
    glow(tl, c, 400);
    // гигант идёт к стене вперевалку
    tl.to($('.ob-g'), [{ transform: 'translate(0, 70px) scale(.5) rotate(0deg)' }, { transform: 'translate(-8px, 46px) scale(.66) rotate(-5deg)', offset: 0.33 }, { transform: 'translate(8px, 22px) scale(.84) rotate(5deg)', offset: 0.66 }, { transform: 'translate(0, 0) scale(1) rotate(0deg)' }], { at: 700, dur: 2100, ease: 'ease-in-out' });
    [1400, 2090, 2780].forEach((t, i) => { tl.cue(t, () => c.sfx('boom')); shake(tl, c.shaker, { at: t, power: 3 + i * 3, dur: 260 }); });
    tl.cue(2300, () => c.sfx('groan')).cue(2950, () => c.sfx('woof'));
    await tl.play();
    await c.ask('Пли!');
    tl = c.tl();
    tl.cue(0, () => c.sfx('rope'));
    tl.to($('.ob-arm'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(8deg)', offset: 0.4 }, { transform: 'rotate(-92deg)', offset: 0.7 }, { transform: 'rotate(-78deg)' }], { dur: 420 });
    tl.to($('.ob-load'), [{ opacity: 1 }, { opacity: 0 }], { at: 250, dur: 10 });
    tl.cue(260, () => c.sfx('whoosh'));
    tl.to($('.ob-fly'), [{ transform: 'translate(130px, 288px) rotate(0deg) scale(1)', opacity: 1 }, { transform: 'translate(150px, 60px) rotate(240deg) scale(1.200)', opacity: 1, offset: 0.55 }, { transform: 'translate(98px, 120px) rotate(360deg) scale(1.500)', opacity: 1, offset: 0.96 }, { transform: 'translate(98px, 120px) rotate(360deg) scale(1.500)', opacity: 0 }], { at: 250, dur: 760, ease: 'linear' });
    // печать попала, долги разлетаются
    tl.cue(990, () => c.sfx('stamp'));
    shake(tl, c.shaker, { at: 1000, power: 10 });
    tl.to($('.ob-face'), [{ opacity: 1 }, { opacity: 0 }], { at: 1000, dur: 60 });
    tl.cue(1060, () => c.sfx('paper')).cue(1300, () => c.sfx('paper'));
    tl.to(c.room.querySelectorAll('.ob-p'), [{ transform: 'translate(0, 0) rotate(0deg)', opacity: 1 }, { opacity: 1, offset: 0.6 }, { transform: `translate(${0}px, 190px) rotate(300deg)`, opacity: 0 }], { at: (i) => 1040 + i * 50, dur: (i) => 900 + i * 40, ease: FALL });
    tl.to($('.ob-win'), [{ transform: 'translateY(-170px) rotate(-16deg)', opacity: 0 }, { opacity: 1, offset: 0.15 }, { transform: 'translateY(-70px) rotate(12deg)', offset: 0.45 }, { transform: 'translateY(0) rotate(0deg)', opacity: 1 }], { at: 1750, dur: 1100, ease: 'ease-in-out' });
    tl.cue(2850, () => c.sfx('shine')).cue(3000, () => c.sfx('woof'));
    tl.to($('.ob-dog'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-14px)', offset: 0.5 }, { transform: 'translateY(0)' }], { at: 2950, dur: 420 });
    await tl.play();
    const idle = c.tl();
    sway(idle, $('.ob-dog .p-tail'), -9, 13, 230);
    bob(idle, $('.ob-win'), 2.5, 1600);
    idle.play();
  },
};

// ───────── 25. присяжные ─────────

const TIES = ['#b34b6e', '#6b93b6', '#6f9c86', '#d3a24e', '#7a6aa0', '#d9702a', '#3f7f8f', '#9b3f5e'];
const prisyazh = {
  name: 'Присяжные', line: 'Вердикт восьми присяжных: отдых заслужен, единогласно',
  icon: () => `<rect x="4" y="8" width="92" height="84" rx="16" fill="#8a5a3c"/><g transform="translate(8 22) scale(.7)">${mouse()}</g><g transform="translate(46 22) scale(.7)">${mouse()}</g><rect x="8" y="62" width="84" height="26" rx="5" fill="#a97350"/>`,
  room: (t) => R(`<rect width="200" height="436" fill="#6d3f4e"/>${seq(5, (i) => `<rect x="${i * 42 - 2}" y="0" width="36" height="230" fill="#7b4a5a"/>`).join('')}
    <g class="pr-ban" ${o(100, 18)}><path d="M34 0v24M166 0v24" stroke="url(#g-brass)" stroke-width="3"/><rect x="16" y="24" width="168" height="98" rx="8" fill="#fff6e8" stroke="#dcae58" stroke-width="4"/><text x="100" y="52" text-anchor="middle" font-size="17" font-weight="700" fill="#6d3f4e">Вердикт</text><g class="pr-wait" fill="#c9a9b0"><circle cx="78" cy="86" r="6"/><circle cx="100" cy="86" r="6"/><circle cx="122" cy="86" r="6"/></g><g class="pr-num" ${o(100, 88)}>${num(100, 106, t, 50)}</g></g>
    ${[0, 1].map((r) => `${seq(4, (i) => { const k = r * 4 + i; const x = 4 + i * 49; const y = 188 + r * 104; return `<g class="pr-m" ${o(x + 22, y + 44)}>${at(x, y, 0.76, mouse(`<path d="M30 40l-6 4 6 12 6-12z" fill="${TIES[k]}"/>`))}</g><g class="pr-c" ${o(x + 24, y + 6)}><path d="M${x + 24} ${y + 16}v-20" stroke="#8a5a3c" stroke-width="3"/><rect x="${x + 6}" y="${y - 28}" width="36" height="26" rx="5" fill="#e8f5ec" stroke="#3a9a5c" stroke-width="2.500"/><text x="${x + 24}" y="${y - 9}" text-anchor="middle" font-size="16" font-weight="700" fill="#2f7f4b">да</text></g>`; }).join('')}<path d="M-4 ${230 + r * 104}h208v${r ? 110 : 36}H-4z" fill="${r ? '#a97350' : '#94623f'}"/><path d="M-4 ${230 + r * 104}h208v7H-4z" fill="#c08a62"/>${r ? seq(4, (i) => `<rect x="${8 + i * 48}" y="352" width="40" height="66" rx="3" fill="none" stroke="#8a5a3c" stroke-width="2.500"/>`).join('') : ''}`).join('')}`),
  async play(c) {
    const { $, leaf } = c;
    const mice = [...c.room.querySelectorAll('.pr-m')];
    const cards = [...c.room.querySelectorAll('.pr-c')];
    let tl = c.tl();
    hide(tl, [$('.pr-num'), ...cards]);
    tl.cue(60, () => c.sfx('gavel')).cue(360, () => c.sfx('gavel')).cue(700, () => c.sfx('latch'));
    shake(tl, leaf, { at: 60, power: 3, dur: 160 });
    swing(tl, leaf, { to: 102, at: 760, dur: 900 });
    glow(tl, c, 850);
    // шепчутся
    tl.to(mice, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(9deg)', offset: 0.25 }, { transform: 'rotate(9deg)', offset: 0.45 }, { transform: 'rotate(-9deg)', offset: 0.65 }, { transform: 'rotate(0deg)' }], { at: (i) => 1300 + (i % 3) * 130, dur: 1200, ease: 'ease-in-out' });
    [1500, 1850, 2150].forEach((t) => tl.cue(t, () => c.sfx('squeak')));
    tl.to($('.pr-wait').children, [{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)', offset: 0.5 }, { transform: 'translateY(0)' }], { at: (i) => 1300 + i * 150, dur: 420, loop: 3 });
    await tl.play();
    await c.ask('Узнай вердикт');
    tl = c.tl();
    // таблички поднимаются по одной, у последнего пауза
    cards.forEach((n, i) => {
      const t = i < 7 ? i * 190 : 7 * 190 + 850;
      tl.to(n, [{ transform: 'translateY(30px) scale(.8)', opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], { at: t, dur: 340, ease: BACK });
      tl.to(mice[i], [{ transform: 'translateY(0)' }, { transform: 'translateY(-7px)', offset: 0.5 }, { transform: 'translateY(0)' }], { at: t, dur: 260 });
      tl.cue(t, () => c.sfx('pop'));
    });
    const end = 7 * 190 + 1400;
    tl.cue(end, () => c.sfx('gavel'));
    shake(tl, c.shaker, { at: end, power: 6 });
    tl.to($('.pr-wait'), [{ opacity: 1 }, { opacity: 0 }], { at: end, dur: 80 });
    popIn(tl, $('.pr-num'), end + 60, 560);
    tl.cue(end + 120, () => c.sfx('shine'));
    confetti(tl, c, end + 60, 34);
    await tl.play();
    const idle = c.tl();
    mice.forEach((n, i) => bob(idle, n, 1.4, 700 + (i % 4) * 90));
    sway(idle, $('.pr-ban'), -0.8, 0.8, 2100);
    idle.play();
  },
};

// ───────── 26. следствие ─────────

const PAW = (c) => `<g fill="${c}"><ellipse cx="0" cy="5" rx="7" ry="6"/><circle cx="-8" cy="-3" r="3.200"/><circle cx="-3" cy="-8" r="3.200"/><circle cx="3" cy="-8" r="3.200"/><circle cx="8" cy="-3" r="3.200"/></g>`;
const photo = (x, y, r, art, cls = '') => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="${cls}" ${o(24, 28)}><rect width="48" height="56" rx="2" fill="#fffaf2"/><rect x="4" y="4" width="40" height="38" fill="#cfdde0"/>${art}</g><circle cx="24" cy="1" r="3.500" fill="#d43d52"/></g>`;
const BERET = '<path d="M24 28c0-22 72-22 72 0-16-7-56-7-72 0z" fill="#5f7f6a"/><path d="M18 30c14-9 70-9 84 0-20 5-64 5-84 0z" fill="#4b6856"/><circle cx="60" cy="8" r="4" fill="#4b6856"/>';
const COAT = '<path d="M18 154c-2-44 10-76 42-76s44 32 42 76z" fill="#c8a982"/><path d="M60 80l-20 8 20 34 20-34z" fill="#fffaf2"/><path d="M40 86l-10 10 26 28 4-10zM80 86l10 10-26 28-4-10z" fill="#b08f68"/><path d="M60 118v36" stroke="#9a7a54" stroke-width="2.500"/>';
const ulika = {
  name: 'Следствие', line: 'Улики собраны, протокол составлен. Печенье так и не нашли',
  icon: () => `<rect x="6" y="8" width="88" height="84" rx="14" fill="#c99b6a"/><g transform="translate(30 32) scale(1.500)">${PAW('#5a3a34')}</g><circle cx="60" cy="54" r="22" fill="#dff1f5" fill-opacity=".5" stroke="#5a3a34" stroke-width="6"/><path d="M76 70l14 14" stroke="#5a3a34" stroke-width="9" stroke-linecap="round"/>`,
  room: (t) => R(`<rect width="200" height="436" fill="#4b5f6b"/>${boards(350, '#7b5a48', '#654737')}<rect x="10" y="40" width="180" height="198" rx="6" fill="#8a5f3f"/><rect x="18" y="48" width="164" height="182" fill="#d3a878"/>
    ${photo(26, 60, -5, `<path d="M10 42c0-18 28-18 28 0z" fill="#4b2333"/><path d="M14 30l3-9 6 6h4l6-6 3 9z" fill="#4b2333"/><text x="24" y="52" text-anchor="middle" font-size="8" font-weight="700" fill="#5a3a34">кот</text>`)}
    ${photo(124, 58, 6, `<ellipse cx="24" cy="30" rx="13" ry="10" fill="#b9a3ad"/><circle cx="13" cy="20" r="6" fill="#b9a3ad"/><circle cx="35" cy="20" r="6" fill="#b9a3ad"/><text x="24" y="52" text-anchor="middle" font-size="8" font-weight="700" fill="#5a3a34">мышь</text>`)}
    ${photo(28, 156, 4, `<g transform="translate(24 24) scale(1.300)">${PAW('#8a5a3c')}</g><text x="24" y="52" text-anchor="middle" font-size="8" font-weight="700" fill="#5a3a34">след</text>`)}
    ${photo(124, 154, -4, `<g transform="translate(9 9) scale(.3)">${COOKIE}</g><text x="24" y="52" text-anchor="middle" font-size="8" font-weight="700" fill="#5a3a34">пропажа</text>`)}
    <g fill="none" stroke="#d43d52" stroke-width="2.200"><path class="e-line" pathLength="1" d="M50 61L148 59"/><path class="e-line" pathLength="1" d="M148 59L52 157"/><path class="e-line" pathLength="1" d="M52 157L148 155"/></g>
    <g class="ul-card" ${o(100, 136)}><rect x="55" y="104" width="90" height="68" rx="4" fill="#fffaf2" stroke="#d43d52" stroke-width="3"/><text x="100" y="121" text-anchor="middle" font-size="10.500" font-weight="700" fill="#5a3a34">Вещдок № 1</text>${num(100, 160, t, 40)}</g>
    <g class="ul-steps">${[[186, 404], [160, 392], [176, 372], [150, 362]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${-30 + i * 8}) scale(.8)"><g class="ul-s">${PAW('#4b2f28')}</g></g>`).join('')}</g>
    <g class="ul-dog">${at(12, 236, 1.05, shiba({ hat: BERET, front: COAT }))}</g>
    <g class="ul-lens"><circle r="25" fill="#dff1f5" fill-opacity=".32" stroke="#3b2a2e" stroke-width="6"/><path d="M-12-10q6-9 14-8" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><path d="M18 18l20 22" stroke="#3b2a2e" stroke-width="9" stroke-linecap="round"/></g>
    <rect class="ul-dark" width="200" height="436" fill="#141b22"/>`),
  async play(c) {
    const { $, leaf } = c;
    const lens = (x, y) => ({ transform: `translate(${x}px, ${y}px)` });
    const lines = [...c.room.querySelectorAll('.e-line')];
    let tl = c.tl();
    hide(tl, [$('.ul-card'), ...c.room.querySelectorAll('.ul-s')]);
    tl.to(lines, [{ strokeDashoffset: 1 }, { strokeDashoffset: 1 }], { dur: 1 });
    tl.cue(80, () => c.sfx('latch')).cue(260, () => c.sfx('creak'));
    swing(tl, leaf, { to: 102, at: 240, dur: 1000 });
    tl.to($('.ul-lens'), [lens(148, 330), lens(148, 330)], { dur: 1 });
    // щёлкает лампа, на полу проступают следы
    tl.cue(1350, () => c.sfx('click'));
    tl.to($('.ul-dark'), [{ opacity: 0.82 }, { opacity: 0.2, offset: 0.25 }, { opacity: 0.7, offset: 0.45 }, { opacity: 0 }], { at: 1350, dur: 380, ease: 'linear' });
    glow(tl, c, 1400);
    c.room.querySelectorAll('.ul-s').forEach((n, i) => {
      tl.to(n, [{ transform: 'scale(1.500)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { at: 1850 + i * 200, dur: 200 });
      tl.cue(1850 + i * 200, () => c.sfx('step'));
    });
    await tl.play();
    await c.ask('Веди следствие');
    tl = c.tl();
    // лупа идёт по уликам, следом тянется нить
    tl.to($('.ul-lens'), [lens(148, 330), { ...lens(50, 88), offset: 0.18 }, { ...lens(50, 88), offset: 0.28 }, { ...lens(148, 86), offset: 0.44 }, { ...lens(148, 86), offset: 0.54 }, { ...lens(52, 184), offset: 0.7 }, { ...lens(52, 184), offset: 0.8 }, lens(148, 182)], { dur: 3000, ease: 'ease-in-out' });
    lines.forEach((n, i) => {
      const t = [820, 1600, 2380][i];
      tl.to(n, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { at: t, dur: 480, ease: 'ease-in-out' });
      tl.cue(t, () => c.sfx('zip'));
    });
    tl.to($('.ul-dog .p-head'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-9deg)', offset: 0.3 }, { transform: 'rotate(8deg)', offset: 0.6 }, { transform: 'rotate(0deg)' }], { at: 300, dur: 2600, ease: 'ease-in-out' });
    tl.to($('.ul-lens'), [lens(148, 182), lens(158, 318)], { at: 3050, dur: 520, ease: INOUT });
    tl.to($('.ul-card'), [{ transform: 'scale(1.700) rotate(12deg)', opacity: 0 }, { transform: 'scale(1) rotate(-3deg)', opacity: 1 }], { at: 3300, dur: 260, ease: FALL });
    tl.cue(3540, () => c.sfx('stamp'));
    shake(tl, c.shaker, { at: 3550, power: 7 });
    tl.cue(3700, () => c.sfx('woof'));
    blink(tl, c.room.querySelectorAll('.ul-dog .p-eye'), 3900);
    await tl.play();
    const idle = c.tl();
    sway(idle, $('.ul-dog .p-tail'), -8, 12, 260);
    idle.to($('.ul-lens'), [lens(158, 318), lens(156, 312)], { dur: 1500, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.play();
  },
};

// ───────── 27. весы ─────────

const CHAIN = '<path d="M0 0L-32 74M0 0L32 74" stroke="#c99a45" stroke-width="2"/><path d="M-38 74h76c-3 18-20 24-38 24s-35-6-38-24z" fill="url(#g-brass)"/>';
const vesy = {
  name: 'Весы', line: 'Учёба на одной чаше, отдых на другой. Равновесие соблюдено',
  icon: () => '<path d="M50 14v66M28 84h44M18 28h64" stroke="#c99a45" stroke-width="7" stroke-linecap="round"/><path d="M18 28L6 58h24zM82 28L70 58h24z" fill="none" stroke="#c99a45" stroke-width="3"/><path d="M4 58h28c-2 12-26 12-28 0zM68 58h28c-2 12-26 12-28 0z" fill="#dcae58"/>',
  room: (t) => R(`<defs><linearGradient id="vs-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe6ef"/><stop offset="1" stop-color="#f6eee6"/></linearGradient></defs><rect width="200" height="436" fill="url(#vs-w)"/>
    ${[2, 162].map((x) => `<g transform="translate(${x} 0)"><rect x="4" width="28" height="350" fill="#fffdf8"/><path d="M11 0v350M18 0v350M25 0v350" stroke="#d8d3cf" stroke-width="2"/><rect y="338" width="36" height="14" fill="#ece5de"/></g>`).join('')}<path d="M46 96a54 54 0 0 1 108 0v90H46z" fill="#cfe0ea"/>
    <rect y="350" width="200" height="86" fill="#d9c9c0"/><path d="M0 350h200M0 384h200M66 350L30 436M134 350l36 86" stroke="#c4b1a7" stroke-width="2"/>
    <ellipse cx="100" cy="394" rx="52" ry="10" fill="#4b2333" opacity=".15"/><path d="M58 392c0-14 20-18 42-18s42 4 42 18z" fill="url(#g-brass)"/><path d="M95 160h10l4 216H91z" fill="url(#g-brass)"/>
    <g class="vs-l"><g transform="translate(40 166)">${CHAIN}<g transform="translate(-24 30)"><rect width="48" height="44" rx="3" fill="#9b3f5e"/><rect x="4" y="36" width="42" height="6" fill="#fffaf2"/><text x="24" y="25" text-anchor="middle" font-size="19" font-weight="700" fill="#fbe7b2">УК</text></g></g></g>
    <g class="vs-r"><g transform="translate(160 166)">${CHAIN}<g class="vs-w"><path d="M-26 74l6-42h40l6 42z" fill="#6f9c86"/><path d="M-9 32a9 9 0 1 1 18 0" fill="none" stroke="#5a8570" stroke-width="5"/>${num(0, 64, t, 23, '#fffafb')}</g></g></g>
    <g class="vs-beam" ${o(100, 166)}><path d="M36 162h128v8H36z" fill="url(#g-brass)"/><circle cx="40" cy="166" r="6" fill="#c99a45"/><circle cx="160" cy="166" r="6" fill="#c99a45"/></g><circle cx="100" cy="164" r="12" fill="url(#g-brass)"/><path d="M100 128l7 24h-14z" fill="#c99a45"/>
    <g class="vs-m">${at(-2, 352, 1, mouse('<path d="M12 14c0-14 36-14 36 0 5 1 6 10 2 14-3-4-4-8-6-10-8 4-20 4-28 0-2 2-3 6-6 10-4-4-3-13 2-14z" fill="#fffdf8" stroke="#d8d3cf" stroke-width="1.500"/>'))}</g>
    <g class="vs-big" ${o(100, 60)}>${num(100, 78, t, 54)}</g>`),
  async play(c) {
    const { $, leaf } = c;
    // коромысло и чаши движутся вместе
    const tilt = (tl, list, at0, dur, ease = 'ease-in-out') => {
      const n = list.length - 1;
      const off = (i) => ({ offset: i / n });
      tl.to($('.vs-beam'), list.map((a, i) => ({ transform: `rotate(${a}deg)`, ...off(i) })), { at: at0, dur, ease });
      tl.to($('.vs-l'), list.map((a, i) => ({ transform: `translateY(${-60 * Math.sin((a * Math.PI) / 180)}px)`, ...off(i) })), { at: at0, dur, ease });
      tl.to($('.vs-r'), list.map((a, i) => ({ transform: `translateY(${60 * Math.sin((a * Math.PI) / 180)}px)`, ...off(i) })), { at: at0, dur, ease });
    };
    let tl = c.tl();
    hide(tl, [$('.vs-big'), $('.vs-w')]);
    tilt(tl, [-19, -19], 0, 1);
    tl.cue(80, () => c.sfx('latch'));
    swing(tl, leaf, { to: 102, at: 200, dur: 1000 });
    glow(tl, c, 320);
    tilt(tl, [-19, -16.5, -19], 1300, 900);
    tl.cue(1350, () => c.sfx('creak')).cue(2100, () => c.sfx('squeak'));
    await tl.play();
    await c.ask('Добавь отдых');
    tl = c.tl();
    tl.cue(0, () => c.sfx('whoosh'));
    tl.to($('.vs-w'), [{ transform: 'translateY(-190px)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'translateY(0)', opacity: 1 }], { dur: 430, ease: FALL });
    tl.cue(430, () => c.sfx('stamp'));
    shake(tl, c.shaker, { at: 430, power: 5 });
    // качаются и приходят в равновесие
    tilt(tl, [-19, 13, -9, 5.5, -3, 1.2, 0], 430, 2600);
    [700, 1150, 1600].forEach((t) => tl.cue(t, () => c.sfx('creak')));
    popIn(tl, $('.vs-big'), 2850, 560);
    tl.cue(2850, () => c.sfx('bell')).cue(3050, () => c.sfx('shine'));
    tl.to($('.vs-m'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-12px)', offset: 0.5 }, { transform: 'translateY(0)' }], { at: 3000, dur: 380 });
    await tl.play();
    const idle = c.tl();
    idle.to($('.vs-beam'), [{ transform: 'rotate(-.8deg)' }, { transform: 'rotate(.8deg)' }], { dur: 1900, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.to($('.vs-l'), [{ transform: 'translateY(.84px)' }, { transform: 'translateY(-.84px)' }], { dur: 1900, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.to($('.vs-r'), [{ transform: 'translateY(-.84px)' }, { transform: 'translateY(.84px)' }], { dur: 1900, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.play();
  },
};

// ───────── 28. травница ─────────

const CAP = '<path d="M6 36C6 8 32-8 60-8s54 16 54 44c-22 9-86 9-108 0z" fill="#d9605a"/><g fill="#fff6e8"><ellipse cx="34" cy="14" rx="9" ry="7"/><ellipse cx="66" cy="5" rx="10" ry="7"/><ellipse cx="92" cy="20" rx="8" ry="7"/><ellipse cx="58" cy="26" rx="6" ry="4"/></g><path d="M8 36c22 9 82 9 104 0-4 8-22 11-52 11S12 44 8 36z" fill="#f3ddc2"/>';
const APRON = '<path d="M36 82h48l10 72H26z" fill="#7fa88a"/><path d="M38 82q22 14 44 0" fill="none" stroke="#5f8a6c" stroke-width="3"/><path d="M46 116h28v18H46z" fill="#6b9478"/><path d="M54 116c-2-10 2-14 4-18 2 6 2 12 0 18M64 116c0-8 6-10 8-14 0 6-2 10-4 14" fill="#4f7a52"/>';
const bottle = (x, y, c, h = 26) => `<g transform="translate(${x} ${y})"><path d="M5-${h}h8v8c8 3 8 8 8 18H-3c0-10 0-15 8-18z" fill="${c}"/><rect x="4" y="-${h + 4}" width="10" height="5" rx="1.500" fill="#a97350"/><path d="M1-6v-6" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>`;
const zelye = {
  name: 'Травница', line: 'Зелье от волнения. Состав законный: мята, мёд и отдых',
  icon: () => `<circle cx="50" cy="50" r="46" fill="#4f6b5a"/><g transform="translate(8 20) scale(.7)">${fur(catFace(CAP), '#7d6a86')}</g>`,
  room: (t) => R(`<rect width="200" height="436" fill="#55705f"/><g fill="#4b6455">${seq(6, (i) => `<circle cx="${(i * 47) % 200}" cy="${30 + i * 44}" r="26"/>`).join('')}</g><path d="M66 40a34 34 0 0 1 68 0v66H66z" fill="#f7e3b0"/><path d="M66 40a34 34 0 0 1 68 0v66H66zM100 6v100M66 58h68" fill="none" stroke="#7a5138" stroke-width="5"/>
    ${[[0, 96], [140, 96], [0, 162], [140, 162]].map(([x, y]) => `<rect x="${x}" y="${y}" width="60" height="7" fill="#7a5138"/>`).join('')}${bottle(6, 96, '#e58aa3')}${bottle(34, 96, '#6b93b6', 34)}${bottle(146, 96, '#f0c27a', 32)}${bottle(172, 96, '#9a7fc0')}${bottle(8, 162, '#8bd3d6', 34)}${bottle(34, 162, '#d9605a')}${bottle(148, 162, '#a9c79a')}${bottle(174, 162, '#e9aabd', 34)}
    <g class="zl-herbs" ${o(100, 112)}><path d="M30 112h140" stroke="#a97350" stroke-width="2.500"/>${[44, 70, 130, 156].map((x, i) => `<path d="M${x} 112v10M${x} 122c-9 6-9 18-3 26 8-4 12-16 3-26zM${x} 122c8 5 11 14 7 22" fill="${i % 2 ? '#a9c79a' : '#c8b6e0'}" stroke="#5f8a6c" stroke-width="1.500"/>`).join('')}</g>
    ${boards(352, '#8a6248', '#6f4c37')}
    <g class="zl-cat">${at(40, 172, 1, fur(cat({ hat: CAP, front: APRON }), '#7d6a86'))}</g>
    <g class="zl-pot"><path d="M54 398l-8 20M146 398l8 20" stroke="#2e3440" stroke-width="8" stroke-linecap="round"/><path d="M34 326c-14 44 12 84 66 84s80-40 66-84z" fill="#3a4150"/><path d="M48 352c-2 22 8 38 24 46" fill="none" stroke="#5a6376" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="326" rx="70" ry="15" fill="#2e3440"/><ellipse cx="100" cy="325" rx="61" ry="11" fill="#7bbf6a"/><ellipse class="zl-new" cx="100" cy="325" rx="61" ry="11" fill="#f08fb4"/>
      <g fill="#fff" fill-opacity=".55">${[[70, 5], [92, 7], [116, 5], [134, 4], [84, 4]].map(([x, r]) => `<circle class="zl-b" cx="${x}" cy="322" r="${r}"/>`).join('')}</g></g>
    <g class="zl-fire">${[[78, '#f08a3c'], [100, '#f6b94a'], [122, '#f08a3c']].map(([x, k]) => `<path class="t-fl zl-f" d="M${x} 404c10 8 12 20 0 26-12-6-10-18 0-26z" fill="${k}"/>`).join('')}</g>
    <g class="zl-out" ${o(100, 62)}><circle cx="100" cy="62" r="46" fill="#fbd3e2" fill-opacity=".93" stroke="#fff" stroke-width="3"/><path d="M70 46q8-16 24-19" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${num(100, 78, t, 42)}</g>
    ${[[36, 36, 9], [166, 30, 11], [44, 84, 7], [160, 82, 8]].map(([x, y, r]) => `<g class="zl-sp" ${o(x, y)}>${spark(x, y, r, '#fff3c4')}</g>`).join('')}`),
  async play(c) {
    const { $, leaf, g } = c;
    // дым в воздухе коридора
    const smoke = (tl, from, n, color, power = 1) => seq(n, (i) => {
      const s = g.bw * rnd(0.2, 0.42);
      const p = el(`<i class="bit" style="width:${s}px;height:${s}px;border-radius:50%;opacity:0;background:radial-gradient(${color} 25%, transparent 70%)"></i>`);
      c.air.append(p);
      const x = g.ox + g.ow * rnd(0.1, 0.9) - s / 2, y = g.oy + g.oh * (power > 1 ? 0.62 : 0.94);
      tl.to(p, [{ transform: `${T(`${x}px`, `${y}px`)} scale(.4)`, opacity: 0 }, { opacity: 0.85, offset: 0.25 }, { transform: `${T(`${x + rnd(-0.5, 0.5) * g.bw * power}px`, `${y - rnd(0.3, 0.8) * g.bw * power}px`)} scale(1.500)`, opacity: 0 }], { at: from + i * 45, dur: rnd(900, 1500) });
    });
    let tl = c.tl();
    hide(tl, [$('.zl-new'), $('.zl-out'), ...c.room.querySelectorAll('.zl-sp')]);
    // из-под двери ползёт зелёный дым
    smoke(tl, 60, 12, 'rgb(150 205 130 / .9)');
    tl.cue(80, () => c.sfx('gas')).cue(900, () => c.sfx('gulp'));
    tl.cue(1200, () => c.sfx('latch'));
    swing(tl, leaf, { to: 102, at: 1250, dur: 950 });
    glow(tl, c, 1350);
    blink(tl, c.room.querySelectorAll('.zl-cat .p-eye'), 2300);
    tl.to(c.room.querySelectorAll('.zl-b'), [{ transform: 'translateY(4px)', opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'translateY(-10px)', opacity: 0 }], { at: (i) => 1500 + i * 130, dur: 620, loop: 2 });
    await tl.play();
    await c.ask('Брось щепотку мяты');
    tl = c.tl();
    seq(9, (i) => {
      const s = g.bw * 0.05;
      const p = el(`<i class="bit" style="width:${s}px;height:${s * 0.6}px;border-radius:70% 0;background:#8fd08a"></i>`);
      c.air.append(p);
      const x0 = g.W / 2 + rnd(-20, 20), x1 = g.ox + g.ow * rnd(0.35, 0.65);
      tl.to(p, [{ transform: `${T(`${x0}px`, `${g.H}px`)} rotate(0deg)`, opacity: 1 }, { transform: `${T(`${(x0 + x1) / 2}px`, `${g.oy + g.oh * 0.42}px`)} rotate(200deg)`, opacity: 1, offset: 0.6 }, { transform: `${T(`${x1}px`, `${g.oy + g.oh * 0.74}px`)} rotate(420deg)`, opacity: 0 }], { at: i * 35, dur: 760, ease: 'ease-in-out' });
    });
    tl.cue(0, () => c.sfx('whoosh')).cue(780, () => c.sfx('splash'));
    // котёл дрожит, зелье розовеет, хлопок
    tl.to($('.zl-new'), [{ opacity: 0 }, { opacity: 1 }], { at: 900, dur: 700 });
    shake(tl, $('.zl-pot'), { at: 1000, power: 4, dur: 700 });
    tl.cue(1000, () => c.sfx('rattle')).cue(1700, () => c.sfx('boom'));
    smoke(tl, 1700, 16, 'rgb(250 175 205 / .95)', 1.6);
    shake(tl, c.shaker, { at: 1710, power: 8 });
    tl.to($('.zl-out'), [{ transform: 'translateY(260px) scale(.2)', opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], { at: 1900, dur: 1000, ease: BACK });
    c.room.querySelectorAll('.zl-sp').forEach((n, i) => popIn(tl, n, 2450 + i * 110, 380));
    tl.cue(2400, () => c.sfx('shine'));
    await tl.play();
    const idle = c.tl();
    bob(idle, $('.zl-out'), 3, 1700);
    sway(idle, $('.zl-herbs'), -1, 1, 2200);
    idle.to(c.room.querySelectorAll('.zl-b'), [{ transform: 'translateY(4px)', opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'translateY(-10px)', opacity: 0 }], { at: (i) => i * 260, dur: 1100, loop: Infinity });
    idle.to(c.room.querySelectorAll('.zl-f'), [{ transform: 'scale(1, 1)' }, { transform: 'scale(.9, 1.220)' }], { dur: (i) => 280 + i * 60, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.play();
  },
};

// ───────── 29. летающие острова ─────────

const island = (w, trees = '') => `<path d="M0 0h${w}c-4 18-16 22-22 38-6 14-14 26-${w / 2 - 22} 34-10-10-14-20-22-30C6 30 2 16 0 0z" fill="#a9806a"/><path d="M8 8l12 22M${w - 12} 8l-14 24M${w / 2} 14v36" stroke="#8a6350" stroke-width="3" stroke-linecap="round"/><path d="M-5 0c0-9 ${w + 10}-9 ${w + 10} 0 0 8-8 12-14 7-6 8-14 8-20 1-6 7-14 7-20 0-8 7-16 6-20-1-8 6-26 4-26-7z" fill="#8cc07a"/>${trees}`;
const FLUFF = `<g stroke="#fff" stroke-width="2.200" stroke-linecap="round">${seq(11, (i) => { const a = Math.PI * (1.08 + i * 0.084); return `<path d="M0 0L${(Math.cos(a) * 52).toFixed(1)} ${(Math.sin(a) * 52).toFixed(1)}"/>`; }).join('')}</g><g fill="#fff">${seq(11, (i) => { const a = Math.PI * (1.08 + i * 0.084); return `<circle cx="${(Math.cos(a) * 54).toFixed(1)}" cy="${(Math.sin(a) * 54).toFixed(1)}" r="7"/>`; }).join('')}</g>`;
const ostrova = {
  name: 'Летающие острова', line: 'Клад делят поровну с хозяином острова, статья 233 ГК. Он не против',
  icon: () => `<circle cx="50" cy="50" r="46" fill="#9fd4ec"/><g transform="translate(22 50) scale(.6)">${island(92)}</g><g transform="translate(50 46) scale(.5)">${FLUFF}<path d="M0 0v14" stroke="#7a9a5c" stroke-width="4"/></g>`,
  room: (t) => R(`<defs><linearGradient id="os-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc4ea"/><stop offset="1" stop-color="#fbe9e4"/></linearGradient><linearGradient id="os-ray" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff3b8" stop-opacity=".95"/><stop offset="1" stop-color="#fff3b8" stop-opacity="0"/></linearGradient></defs><rect width="200" height="436" fill="url(#os-sky)"/>
    <g class="os-cl" fill="#fff" opacity=".9"><path d="M-10 420c10-24 34-24 44-10 10-20 40-18 46 2 16-10 34-4 36 10 20-14 48-8 52 8 14-6 40-2 42 14H-10z"/><path transform="translate(-6 -92)" d="M130 118c0-8 10-10 15-4 5-10 21-8 22 3 10-1 13 12 3 13h-35c-8 0-10-8-5-12z"/></g>
    <g class="os-far">${at(118, 176, 0.62, island(100, `<g transform="translate(50 -4)"><path d="M-9 0l4-44H5l4 44z" fill="#fff6e8"/><path d="M-8-44L0-58l8 14z" fill="#d9605a"/><g class="os-mill" ${o(0, -44)}>${[0, 90, 180, 270].map((r) => `<path d="M-1-44v-30h10l-2 30z" transform="rotate(${r} 0 -44)" fill="#fffaf2" stroke="#c9a9a0" stroke-width="1"/>`).join('')}</g></g>`))}</g>
    <g class="os-mid">${at(4, 150, 0.5, island(92, '<path d="M28 0v-18M64 0v-14" stroke="#7a5138" stroke-width="5"/><circle cx="28" cy="-28" r="17" fill="#f2b7c8"/><circle cx="64" cy="-22" r="13" fill="#f7cdd8"/>'))}</g>
    <path class="os-ray" ${o(100, 330)} d="M72 330L20 40h160l-52 290z" fill="url(#os-ray)"/>
    <g class="os-near"><g transform="translate(18 344)">${`<path d="M0 0h164c-6 26-24 34-34 54-12 20-26 34-48 44-22-10-34-26-46-46C24 34 6 24 0 0z" fill="#a9806a"/><path d="M22 14l18 32M142 14l-22 34M82 22v50" stroke="#8a6350" stroke-width="4" stroke-linecap="round"/><path d="M-8 0c0-13 180-13 180 0 0 11-14 17-24 9-10 12-24 10-34 0-10 12-24 11-32 1-10 10-26 9-34-1-10 9-24 9-32-1-10 7-24 3-24-8z" fill="#8cc07a"/>`}</g>
      <g transform="translate(66 296)"><rect y="18" width="68" height="34" rx="4" fill="#8a5a3c"/><path d="M0 18h68v8H0z" fill="#6e4630"/><path d="M12 18v34M56 18v34" stroke="url(#g-brass)" stroke-width="6"/><g class="os-lid" ${o(34, 20)}><path d="M0 20C0-2 68-2 68 20z" fill="#a06a45"/><path d="M12 20V7M56 20V7" stroke="#dcae58" stroke-width="6"/></g><rect x="27" y="14" width="14" height="15" rx="3" fill="url(#g-brass)"/><circle cx="34" cy="21" r="2.500" fill="#5a3a28"/></g></g>
    <g class="os-num" ${o(100, 80)}>${num(100, 98, t, 58, '#fffafb', 'stroke="#fffafb" stroke-width="10" stroke-linejoin="round"')}${num(100, 98, t, 58, '#c9742c')}</g>
    ${[[30, 66, 9], [174, 62, 10], [36, 120, 7], [108, 250, 8]].map(([x, y, r]) => `<g class="os-sp" ${o(x, y)}>${spark(x, y, r, '#fff')}</g>`).join('')}
    <g class="os-dog"><g transform="translate(34 34) scale(.72)">${FLUFF}<path d="M0 0v52" stroke="#7a9a5c" stroke-width="3.500"/></g><g transform="translate(2 66) scale(.52)">${shiba({ tongue: true, front: '<path d="M30 78q30 17 60 0l3 9q-33 18-66 0z" fill="#3f7f8f"/><path d="M84 84l16 20-14 2z" fill="#35707f"/>' })}</g></g>`),
  async play(c) {
    const { $, leaf } = c;
    let tl = c.tl();
    hide(tl, [$('.os-num'), $('.os-ray'), ...c.room.querySelectorAll('.os-sp')]);
    // порыв ветра распахивает дверь
    tl.cue(60, () => c.sfx('surf')).cue(520, () => c.sfx('rattle'));
    shake(tl, leaf, { at: 500, power: 4, dur: 420 });
    tl.cue(960, () => c.sfx('whoosh'));
    swing(tl, leaf, { to: 108, at: 980, dur: 620, ease: BACK });
    glow(tl, c, 1050);
    // сиба прилетает на одуванчике
    tl.to($('.os-dog'), [{ transform: 'translate(150px, -170px) rotate(16deg)' }, { transform: 'translate(70px, 10px) rotate(-10deg)', offset: 0.45 }, { transform: 'translate(98px, 90px) rotate(8deg)', offset: 0.72 }, { transform: 'translate(6px, 192px) rotate(0deg)' }], { at: 1300, dur: 2300, ease: 'ease-in-out' });
    tl.cue(3500, () => c.sfx('woof'));
    await tl.play();
    await c.ask('Открой сундук');
    tl = c.tl();
    shake(tl, $('.os-near'), { at: 0, power: 3, dur: 420 });
    tl.cue(0, () => c.sfx('rattle')).cue(480, () => c.sfx('creak'));
    tl.to($('.os-lid'), [{ transform: 'translateY(0) scaleY(1)' }, { transform: 'translateY(-9px) scaleY(.35)', offset: 0.5 }, { transform: 'translateY(-14px) scaleY(-.75)' }], { at: 480, dur: 420, ease: OUT });
    tl.to($('.os-ray'), [{ transform: 'scale(.4, 0)', opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: 'scale(1, 1)', opacity: 0.8 }], { at: 620, dur: 620, ease: OUT });
    tl.cue(700, () => c.sfx('shine'));
    tl.to($('.os-num'), [{ transform: 'translateY(210px) scale(.2)', opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], { at: 780, dur: 820, ease: BACK });
    c.room.querySelectorAll('.os-sp').forEach((n, i) => popIn(tl, n, 1250 + i * 120, 380));
    tl.cue(1500, () => c.sfx('jingle')).cue(1900, () => c.sfx('woof'));
    blink(tl, c.room.querySelectorAll('.os-dog .p-eye'), 2100);
    await tl.play();
    const idle = c.tl();
    sway(idle, $('.os-dog .p-tail'), -9, 13, 230);
    bob(idle, $('.os-far'), 4, 2600);
    bob(idle, $('.os-mid'), 3, 2100);
    bob(idle, $('.os-num'), 3, 1600);
    idle.to($('.os-mill'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { dur: 7000, loop: Infinity, ease: 'linear' });
    idle.play();
  },
};

// ───────── 30. участковый Паук ─────────

const leg = (s, i) => { const y = 58 + i * 9; const k = [-34, -14, 12, 36][i]; return `<path class="pk-leg" d="M${60 + s * 24} ${y}q${s * 26} ${k * 0.7 - 12} ${s * 40} ${k + 8}" fill="none" stroke="#5b4a86" stroke-width="7" stroke-linecap="round"/>`; };
const SPIDER = `${seq(4, (i) => leg(-1, i) + leg(1, i)).join('')}<path d="M60 26c27 0 42 20 42 44s-17 40-42 40-42-16-42-40 15-44 42-44z" fill="#7a66ab"/><path d="M30 92c8 12 18 17 30 17s22-5 30-17c-8-8-18-11-30-11s-22 3-30 11z" fill="#f4c95d"/><path d="M40 84l4 21M60 81v28M80 84l-4 21" stroke="#d9a53a" stroke-width="3"/>
  <g class="p-eye"><circle cx="46" cy="58" r="12" fill="#fff"/><circle cx="48" cy="60" r="6.500" fill="#2a1f3d"/><circle cx="50.500" cy="57" r="2.400" fill="#fff"/></g><g class="p-eye"><circle cx="74" cy="58" r="12" fill="#fff"/><circle cx="72" cy="60" r="6.500" fill="#2a1f3d"/><circle cx="74.500" cy="57" r="2.400" fill="#fff"/></g><circle cx="28" cy="50" r="4.500" fill="#fff"/><circle cx="29" cy="51" r="2.300" fill="#2a1f3d"/><circle cx="92" cy="50" r="4.500" fill="#fff"/><circle cx="91" cy="51" r="2.300" fill="#2a1f3d"/>
  <path d="M51 74q9 8 18 0" fill="none" stroke="#2a1f3d" stroke-width="2.800" stroke-linecap="round"/><ellipse cx="34" cy="70" rx="6" ry="3.500" fill="#e58aa3" opacity=".7"/><ellipse cx="86" cy="70" rx="6" ry="3.500" fill="#e58aa3" opacity=".7"/>
  <path d="M24 30C22 10 40 4 60 4s38 6 36 26c-20-7-52-7-72 0z" fill="#2f7f78"/><path d="M24 30c20-7 52-7 72 0l-3 8c-18-6-48-6-66 0z" fill="#235f5a"/><path d="M34 37c16-5 36-5 52 0-8 8-44 8-52 0z" fill="#1d3f3d"/>${spark(60, 17, 8, '#f4c95d')}`;
const WEB = (cx, cy) => { const a = seq(10, (i) => (i * Math.PI) / 5 + 0.1); const p = (r, k) => `${(cx + Math.cos(a[k % 10]) * r).toFixed(1)} ${(cy + Math.sin(a[k % 10]) * r).toFixed(1)}`; return `<g fill="none" stroke="#fff" stroke-linecap="round">${a.map((_, i) => `<path class="e-line pk-w" pathLength="1" d="M${cx} ${cy}L${p(150, i)}" stroke-width="2.200"/>`).join('')}${[34, 62, 92, 124].map((r) => `<path class="e-line pk-w" pathLength="1" d="M${p(r, 0)}${seq(10, (i) => { const m = (a[i] + (i === 9 ? a[0] + 2 * Math.PI : a[i + 1])) / 2; return `Q${(cx + Math.cos(m) * r * 0.82).toFixed(1)} ${(cy + Math.sin(m) * r * 0.82).toFixed(1)} ${p(r, i + 1)}`; }).join('')}" stroke-width="2"/>`).join('')}</g>`; };
const pauk = {
  name: 'Участковый Паук', line: 'Участковый Паук на месте. Дверь задержана до выяснения',
  icon: () => `<g transform="translate(2 4) scale(.8)">${SPIDER}</g>`,
  room: (t) => R(`<defs><linearGradient id="pk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f3a6e"/><stop offset="1" stop-color="#e79a8c"/></linearGradient></defs><rect width="200" height="436" fill="url(#pk-sky)"/><g fill="#fff6d8">${[[24, 40], [70, 22], [150, 34], [182, 84], [40, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.800"/>`).join('')}</g>
    ${[[-6, 236, 56, '#5a4a7c'], [46, 276, 44, '#6b5688'], [86, 222, 52, '#54456f'], [134, 262, 72, '#64507f']].map(([x, y, w, k], b) => `<rect x="${x}" y="${y}" width="${w}" height="${436 - y}" fill="${k}"/>${seq(12, (i) => `<rect x="${x + 8 + (i % 3) * (w - 14) / 3}" y="${y + 14 + Math.floor(i / 3) * 34}" width="8" height="13" rx="1" fill="${(i * 5 + b) % 4 ? '#ffdf8f' : '#453a5e'}"/>`).join('')}`).join('')}
    <path d="M-4 402h208v40H-4z" fill="#3d3358"/><path d="M-4 402h208v5H-4z" fill="#857199"/>
    ${WEB(100, 250)}<g class="pk-num" ${o(100, 250)}><circle cx="100" cy="250" r="42" fill="#3f3a6e" opacity=".85"/>${num(100, 267, t, 46, '#fff')}</g>
    <g class="pk-s"><path d="M100-300V70" stroke="#fff" stroke-width="2.200"/>${at(46, 62, 0.9, SPIDER)}</g>`),
  async play(c) {
    const { $, leaf, g } = c;
    const { ox, oy, ow, oh, W, H } = g;
    const web = c.room.querySelectorAll('.pk-w');
    let tl = c.tl();
    hide(tl, $('.pk-num'));
    tl.to(web, [{ strokeDashoffset: 1 }, { strokeDashoffset: 1 }], { dur: 1 });
    tl.to($('.pk-s'), [{ transform: 'translateY(-240px)' }, { transform: 'translateY(-240px)' }], { dur: 1 });
    // петли сдались, дверь повисла на одном углу
    tl.cue(200, () => c.sfx('creak')).cue(620, () => c.sfx('ding'));
    tl.to(leaf, [{ transform: 'rotate(0deg)', transformOrigin: '0% 100%' }, { transform: 'rotate(7deg)', transformOrigin: '0% 100%', offset: 0.5 }, { transform: 'rotate(4deg)', transformOrigin: '0% 100%', offset: 0.75 }, { transform: 'rotate(6deg)', transformOrigin: '0% 100%' }], { at: 620, dur: 800, ease: 'ease-in-out' });
    glow(tl, c, 700);
    tl.cue(1500, () => c.sfx('creak'));
    tl.to(leaf, [{ transform: 'rotate(6deg)' }, { transform: 'rotate(11deg)' }], { at: 1500, dur: 700, ease: 'ease-in-out' });
    await tl.play();
    await c.ask('Зови участкового');
    // две нити прилетают с двух сторон коридора и ловят дверь
    const spot = [ox + ow * 0.72, oy + oh * 0.3];
    const line = el(`<svg class="full" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="${ow * 0.02}" stroke-linecap="round" style="filter:drop-shadow(0 1px 1px rgb(75 35 51 / .5))"><path class="e-line" pathLength="1" d="M${W + 10} ${oy}L${spot}"/><path class="e-line" pathLength="1" d="M${W + 10} ${oy + oh * 0.55}L${[spot[0], oy + oh * 0.55]}"/></g></svg>`);
    c.air.append(line);
    const threads = line.querySelectorAll('.e-line');
    tl = c.tl();
    tl.to(threads, [{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], { at: (i) => i * 160, dur: 190 });
    tl.cue(0, () => c.sfx('zip')).cue(160, () => c.sfx('zip'));
    tl.to(leaf, [{ transform: 'rotate(11deg)' }, { transform: 'rotate(8deg)' }], { at: 360, dur: 160 });
    tl.cue(620, () => c.sfx('rope')).cue(760, () => c.sfx('whoosh'));
    // рывок: дверь уезжает вбок, нити за ней
    tl.to(leaf, [{ transform: 'translateX(0) rotate(8deg)', opacity: 1 }, { transform: 'translateX(-6%) rotate(5deg)', opacity: 1, offset: 0.25 }, { transform: 'translateX(230%) rotate(24deg)', opacity: 1, offset: 0.98 }, { transform: 'translateX(230%) rotate(24deg)', opacity: 0 }], { at: 620, dur: 680, ease: FALL });
    tl.to(line, [{ transform: 'translateX(0)', opacity: 1 }, { transform: `translateX(${W * 0.9}px)`, opacity: 0 }], { at: 790, dur: 460, ease: FALL });
    // внутри плетётся паутина, спускается участковый
    tl.to(web, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { at: (i) => (i < 10 ? 1300 + i * 35 : 1700 + (i - 10) * 170), dur: (i) => (i < 10 ? 260 : 420), ease: 'ease-in-out' });
    [1300, 1700, 2040].forEach((t) => tl.cue(t, () => c.sfx('zip')));
    popIn(tl, $('.pk-num'), 2450, 520);
    tl.cue(2450, () => c.sfx('shine'));
    tl.to($('.pk-s'), [{ transform: 'translateY(-240px)' }, { transform: 'translateY(0)' }], { at: 2200, dur: 900, ease: BACK });
    blink(tl, c.room.querySelectorAll('.pk-s .p-eye'), 3300);
    tl.cue(3250, () => c.sfx('squeak'));
    await tl.play();
    const idle = c.tl();
    idle.to($('.pk-s'), [{ transform: 'translateY(-3px)' }, { transform: 'translateY(5px)' }], { dur: 1500, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.play();
  },
};

export const SCENE_5 = { velikan, oborona, prisyazh, ulika, vesy, zelye, ostrova, pauk };
