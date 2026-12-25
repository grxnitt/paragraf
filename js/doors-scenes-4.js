// Сюрпризы, часть третья: сиба-ину, ночной дежурный и юный картограф.

import { cat, catFace, mouse, num, shiba, shibaHead, shibaLie } from './doors-art.js';
import { OUT, INOUT, BACK, FALL, rnd, el } from './stage.js';
import { R, F, at, T, seq, swing, shake, glow, blink, sway, bob, popIn } from './doors-moves.js';
import { fur } from './doors-scenes-2.js';

const o = (x, y) => `style="transform-origin:${x}px ${y}px"`;

// ───────── 19. раскопки ─────────

const BONE = (t) => `<g class="sb-bone" ${o(100, 300)}><path d="M46 288c-9-9-24-1-20 11-11 6-6 23 7 21 5 9 18 7 20-3h94c2 10 15 12 20 3 13 2 18-15 7-21 4-12-11-20-20-11z" fill="#8a5f22" opacity=".35" transform="translate(0 4)"/><path d="M46 284c-9-9-24-1-20 11-11 6-6 23 7 21 5 9 18 7 20-3h94c2 10 15 12 20 3 13 2 18-15 7-21 4-12-11-20-20-11z" fill="url(#g-brass)"/><path d="M50 290h100" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/><rect x="66" y="280" width="68" height="37" rx="11" fill="#fffafb"/>${num(100, 308, t, 27)}</g>`;
const siba = {
  name: 'Сиба-ину', line: 'Подкоп под дверь. Умысла не было, сиба искала косточку',
  icon: () => `<g transform="translate(5 9) scale(.75)">${shibaHead({ tongue: true })}</g>`,
  room: (t) => R(`<defs><linearGradient id="sb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d8ee"/><stop offset="1" stop-color="#fdf3e0"/></linearGradient></defs><rect width="200" height="436" fill="url(#sb-sky)"/><circle cx="160" cy="52" r="20" fill="#fff3c4"/>
    <g class="sb-cl" fill="#fff" opacity=".9"><path d="M14 74c0-9 12-12 18-5 5-12 24-10 25 3 12-1 15 14 3 15H20c-9 0-12-9-6-13z"/></g>
    <g fill="#fffafb" stroke="#e6cfd6" stroke-width="1.500">${seq(8, (i) => `<path d="M${i * 27 - 6} 236v-84l10-11 10 11v84z"/>`).join('')}<path d="M-4 172h208v9H-4zM-4 212h208v9H-4z"/></g>
    <path d="M-4 226c50-14 150-14 208 0v214H-4z" fill="#9cc58f"/><path d="M-4 252c60-12 140-12 208 0v188H-4z" fill="#86b57c"/>
    <g>${[[18, 262, '#e58aa3'], [182, 256, '#f0c27a'], [172, 300, '#e58aa3'], [22, 318, '#fffafb'], [187, 344, '#fffafb']].map(([x, y, c]) => `<g transform="translate(${x} ${y})"><path d="M0 0v14" stroke="#5f9160" stroke-width="2"/>${[0, 72, 144, 216, 288].map((r) => `<ellipse rx="2.800" ry="4.600" cy="-4" transform="rotate(${r})" fill="${c}"/>`).join('')}<circle r="2.300" fill="#dcae58"/></g>`).join('')}</g>
    <ellipse cx="100" cy="392" rx="92" ry="26" fill="#6e4630"/><ellipse cx="100" cy="397" rx="80" ry="20" fill="#4c2e22"/><path d="M8 392c-8-18 18-28 34-20 8-8 24-4 24 6 0 12-14 20-30 22-14 2-26 0-28-8zM192 392c6-16-14-24-28-18-8-8-22-2-22 8 0 12 14 18 28 20 12 1 22-2 22-10z" fill="#8a5a3c"/>
    <g class="sb-dog" ${o(100, 390)}>${at(30, 212, 1.18, shiba({ tongue: true, front: '<g fill="#8a5a3c"><path d="M52 51.500q8-5 16 0-1 5-8 5t-8-5z"/><circle cx="36" cy="64" r="2.600"/><circle cx="82" cy="66" r="2.200"/><circle cx="50" cy="26" r="2.400"/></g>' }))}</g><path d="M-4 404c30-12 54 6 104 4s76-16 104-4v40H-4z" fill="#8a5a3c"/><path d="M20 418q8-6 16 0M92 424q9-6 18 0M160 416q8-6 16 0" fill="none" stroke="#6e4630" stroke-width="3" stroke-linecap="round"/><g transform="translate(0 44)">${BONE(t)}</g>`),
  front: () => F(`<g class="sb-paws">${[[84, 'l'], [142, 'r']].map(([x, s]) => `<g class="sb-${s}" ${o(x, 470)}><path d="M${x - 15} 474v-30c0-19 30-19 30 0v30z" fill="#e2985a"/><path d="M${x - 15} 452v-8c0-19 30-19 30 0v8c-8 5-22 5-30 0z" fill="#fff4e6"/><path d="M${x - 5} 434v8M${x + 5} 434v8" stroke="#dcb893" stroke-width="2" stroke-linecap="round"/></g>`).join('')}</g>
    <g class="sb-mound" ${o(120, 466)}><path d="M14 468c4-22 30-30 48-20 10-18 40-22 54-8 16-14 44-10 52 8 20-8 50-2 56 20z" fill="#8a5a3c"/><path d="M60 456q8-9 17-4M126 450q9-8 18-1M176 458q8-6 15 0" fill="none" stroke="#6e4630" stroke-width="3" stroke-linecap="round"/></g>`),
  async play(c) {
    const { $, leaf, g } = c;
    const { ox, oy, ow, oh, bw } = g;
    const base = oy + oh;
    const clods = (tl, from, n, power = 1) => seq(n, (i) => {
      const s = bw * rnd(0.03, 0.085);
      const p = el(`<i class="bit" style="width:${s}px;height:${s * 0.8}px;background:${i % 3 ? '#8a5a3c' : '#6e4630'};border-radius:46% 54% 60% 40%"></i>`);
      c.air.append(p);
      const x = ox + ow * rnd(0.25, 0.75), dx = rnd(-0.75, 0.75) * bw * power, up = rnd(0.3, 1.05) * bw * power;
      tl.to(p, [{ transform: `${T(`${x}px`, `${base}px`)} rotate(0deg)`, opacity: 1, easing: 'cubic-bezier(.2, .7, .5, 1)' }, { transform: `${T(`${x + dx * 0.55}px`, `${base - up}px`)} rotate(200deg)`, opacity: 1, offset: 0.42, easing: 'cubic-bezier(.5, 0, .9, .6)' }, { opacity: 1, offset: 0.9 }, { transform: `${T(`${x + dx}px`, `${base + bw * 0.32}px`)} rotate(460deg)`, opacity: 0 }], { at: from + i * 26 + rnd(0, 40), dur: rnd(620, 900), ease: 'linear' });
      // пока не вылетел, лежит за краем экрана
      p.style.opacity = 0;
    });
    const dig = (tl, from, n) => seq(n, (i) => {
      const t = from + i * 150;
      tl.to($(i % 2 ? '.sb-r' : '.sb-l'), [{ transform: 'translateY(0) rotate(0deg)' }, { transform: `translateY(-16px) rotate(${i % 2 ? 9 : -9}deg)`, offset: 0.4 }, { transform: 'translateY(0) rotate(0deg)' }], { at: t, dur: 230 });
      if (i % 2 === 0) tl.cue(t, () => c.sfx('dig'));
    });
    let tl = c.tl();
    // под дверью кто-то скребётся, показываются лапы
    tl.to($('.sb-mound'), [{ transform: 'scale(.6, 0)' }, { transform: 'scale(.6, 0)' }], { dur: 1 });
    tl.cue(120, () => c.sfx('dig')).cue(420, () => c.sfx('dig'));
    shake(tl, leaf, { at: 140, power: 2.5, dur: 420 });
    tl.to($('.sb-paws'), [{ transform: 'translateY(52px)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'translateY(0)', opacity: 1 }], { at: 720, dur: 420, ease: BACK });
    dig(tl, 1200, 8);
    clods(tl, 1240, 26, 0.8);
    tl.to($('.sb-mound'), [{ transform: 'scale(.6, 0)' }, { transform: 'scale(.8, .55)' }], { at: 1300, dur: 1100, ease: 'linear' });
    tl.cue(2560, () => c.sfx('woof'));
    shake(tl, leaf, { at: 2560, power: 3, dur: 240 });
    await tl.play();
    await c.ask('Помоги копать');
    tl = c.tl();
    // копают вдвоём, и дверь уходит в яму
    dig(tl, 0, 9);
    clods(tl, 0, 46, 1.25);
    tl.to($('.sb-mound'), [{ transform: 'scale(.8, .55)' }, { transform: 'scale(1, 1)' }], { at: 0, dur: 900 });
    tl.to(leaf, [{ transform: 'translateY(0) rotate(0deg)', clipPath: 'inset(-2% -2% 0% -2%)' }, { transform: 'translateY(9%) rotate(-2deg)', clipPath: 'inset(-2% -2% 9% -2%)' }], { at: 700, dur: 260, ease: FALL });
    tl.cue(950, () => c.sfx('knock'));
    tl.to(leaf, [{ transform: 'translateY(9%) rotate(-2deg)', clipPath: 'inset(-2% -2% 9% -2%)' }, { transform: 'translateY(104%) rotate(1.500deg)', clipPath: 'inset(-2% -2% 104% -2%)' }], { at: 1280, dur: 760, ease: FALL });
    tl.cue(1300, () => c.sfx('whoosh')).cue(2010, () => c.sfx('boom'));
    tl.to($('.sb-paws'), [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(60px)', opacity: 0 }], { at: 1240, dur: 240 });
    glow(tl, c, 1400);
    c.dust(tl, 1980, 14, 0.26);
    shake(tl, c.shaker, { at: 2020, power: 8 });
    tl.to($('.sb-mound'), [{ transform: 'scale(1, 1)', opacity: 1 }, { transform: 'scale(1.150, .35)', opacity: 1, offset: 0.5 }, { transform: 'scale(1.200, .2)', opacity: 0 }], { at: 2040, dur: 700 });
    // сиба выглядывает из ямы, потом достаёт находку
    tl.to($('.sb-dog'), [{ transform: 'translateY(210px)' }, { transform: 'translateY(0)' }], { at: 2300, dur: 640, ease: BACK });
    tl.cue(2560, () => c.sfx('woof')).cue(2800, () => c.sfx('woof'));
    blink(tl, c.room.querySelectorAll('.p-eye'), 3150);
    tl.to($('.sb-bone'), [{ transform: 'translateY(90px) scale(.6) rotate(-14deg)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'translateY(-14px) scale(1.080) rotate(4deg)', offset: 0.7 }, { transform: 'translateY(0) scale(1) rotate(0deg)', opacity: 1 }], { at: 3250, dur: 720, ease: OUT });
    tl.cue(3500, () => c.sfx('shine'));
    tl.to($('.sb-dog .p-head'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-11deg)', offset: 0.35 }, { transform: 'rotate(-11deg)', offset: 0.7 }, { transform: 'rotate(0deg)' }], { at: 3750, dur: 1000, ease: 'ease-in-out' });
    await tl.play();
    const idle = c.tl();
    sway(idle, $('.sb-dog .p-tail'), -9, 13, 210);
    idle.to($('.sb-cl'), [{ transform: 'translateX(-6px)' }, { transform: 'translateX(26px)' }], { dur: 7000, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.play();
  },
};

// ───────── 20. вау ─────────

const WOW = [['вау', 42, 84, 24, '#e0407a', -12], ['очень кодекс', 128, 58, 17, '#3f7fd0', 7], ['такой отдых', 60, 128, 17, '#3a9a5c', 5], ['сильно статья', 142, 141, 14, '#d9702a', -5], ['вау', 170, 100, 19, '#8a4fc0', 12]];
const vau = {
  name: 'Вау', line: 'Сиба никуда не идёт. Очень дверь, такой экзамен, вау',
  icon: () => `<rect x="4" y="4" width="92" height="92" rx="22" fill="#f6dfa6"/><g transform="translate(14 22) scale(.6)">${shibaHead()}</g><text x="50" y="24" text-anchor="middle" font-size="19" font-weight="700" fill="#e0407a" transform="rotate(-6 50 20)">вау</text>`,
  room: (t) => R(`<rect width="200" height="436" fill="#f3dfb0"/><rect width="200" height="246" fill="#f7e8c4"/>${seq(6, (i) => `<path d="M${i * 40 + 0} 0v246" stroke="#eed49a" stroke-width="10" opacity=".6"/>`).join('')}
    <path d="M-6 178c0-18 14-26 30-26h152c16 0 30 8 30 26v150H-6z" fill="#cf8f72"/><path d="M100 154v96" stroke="#b27558" stroke-width="2.500"/><path d="M-6 250h212v84H-6z" fill="#dba086"/><path d="M-6 250h212" stroke="#b27558" stroke-width="3"/><path d="M-6 330h212v20H-6z" fill="#b27558"/>
    <rect y="348" width="200" height="88" fill="#c79a68"/><path d="M0 348h200" stroke="#a37747" stroke-width="3"/><ellipse cx="100" cy="398" rx="96" ry="25" fill="#8fb7a3"/><ellipse cx="100" cy="398" rx="82" ry="19" fill="none" stroke="#fffafb" stroke-width="2.500" stroke-dasharray="6 7"/>
    <g class="vw-sit" ${o(100, 398)}>${at(30, 202, 1.18, shiba({ front: `<path d="M27 78c10 9 56 9 66 0l3 9c-14 11-58 11-72 0z" fill="#d43d52"/><circle cx="93" cy="86" r="4.500" fill="url(#g-brass)"/><g class="vw-squish" ${o(60, 78)}><path d="M14 62c-6 8 2 20 14 17 6 6 16 5 20-1M106 62c6 8-2 20-14 17-6 6-16 5-20-1" fill="#fff4e6" stroke="#e6c7a2" stroke-width="2"/></g>` }))}</g>
    <g class="vw-lie">${at(16, 292, 0.98, shibaLie())}</g>
    <g font-family="'Comic Sans MS','Chalkboard SE','Comic Neue',Manrope,cursive" font-weight="700" text-anchor="middle">${WOW.map(([s, x, y, size, c, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><text class="vw-t" ${o(0, 0)} font-size="${size}" fill="${c}">${s}</text></g>`).join('')}
    <g transform="translate(100 226) rotate(-3)"><g class="vw-n" ${o(0, -18)}><text font-size="62" fill="#fffafb" stroke="#fffafb" stroke-width="9" stroke-linejoin="round">+${t}</text><text font-size="62" fill="#e0407a">+${t}</text></g></g></g>`),
  async play(c) {
    const { $, leaf, g } = c;
    const { W, H, ox, oy, ow, oh } = g;
    const k = ow / 200;
    const neck = [ox + 140 * k, oy + (202 + 86 * 1.18) * k];
    const hand = [Math.min(W + 20, ox + ow * 1.7), Math.min(H * 0.98, oy + oh * 1.02)];
    const rope = (sag) => `M${neck[0].toFixed(1)} ${neck[1].toFixed(1)}Q${((neck[0] + hand[0]) / 2).toFixed(1)} ${((neck[1] + hand[1]) / 2 + sag).toFixed(1)} ${hand[0].toFixed(1)} ${hand[1].toFixed(1)}`;
    const line = el(`<svg class="full" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g fill="none" stroke-linecap="round"><path class="vw-r" d="${rope(90 * k)}" stroke="#d43d52" stroke-width="${6 * k}"/><path class="vw-tight" d="${rope(0)}" stroke="#d43d52" stroke-width="${6 * k}"/></g></svg>`);
    c.air.append(line);
    const loose = line.querySelector('.vw-r');
    const tight = line.querySelector('.vw-tight');
    let tl = c.tl();
    tl.to([loose, tight, $('.vw-lie'), $('.vw-squish'), $('.vw-n'), ...c.room.querySelectorAll('.vw-t')], [{ opacity: 0 }, { opacity: 0 }], { dur: 1 });
    tl.cue(60, () => c.sfx('latch')).cue(240, () => c.sfx('creak'));
    swing(tl, leaf, { to: 102, at: 200, dur: 900 });
    glow(tl, c, 320);
    tl.to(loose, [{ opacity: 0 }, { opacity: 1 }], { at: 980, dur: 200 });
    blink(tl, c.room.querySelectorAll('.vw-sit .p-eye'), 1250);
    await tl.play();
    // два рывка: поводок натянут, щёки собрались, сиба ни с места
    for (const i of [0, 1]) {
      await c.ask(i ? 'Тяни сильнее' : 'Потяни поводок');
      const p = c.tl();
      const pull = i ? 15 : 9;
      p.cue(0, () => c.sfx('rope')).cue(160, () => c.sfx(i ? 'woof' : 'squeak'));
      p.to(loose, [{ opacity: 1 }, { opacity: 0 }], { dur: 40 });
      p.to(tight, [{ opacity: 0 }, { opacity: 1 }], { dur: 40 });
      p.to($('.vw-squish'), [{ opacity: 0, transform: 'scale(.86, .7)' }, { opacity: 1, transform: `scale(${i ? 1.12 : 1})` }], { dur: 160 });
      p.to($('.vw-sit'), [{ transform: 'translateX(0) rotate(0deg)' }, { transform: `translateX(${pull}px) rotate(${-pull * 0.55}deg)`, offset: 0.2 }, { transform: `translateX(${pull * 0.8}px) rotate(${-pull * 0.45}deg)`, offset: 0.35 }, { transform: `translateX(${pull}px) rotate(${-pull * 0.55}deg)`, offset: 0.55 }, { transform: 'translateX(0) rotate(0deg)' }], { dur: 1150 });
      p.to($('.vw-squish'), [{ opacity: 1 }, { opacity: 0 }], { at: 760, dur: 160 });
      p.to(tight, [{ opacity: 1 }, { opacity: 0 }], { at: 760, dur: 60 });
      p.to(loose, [{ opacity: 0 }, { opacity: 1 }], { at: 760, dur: 60 });
      await p.play();
    }
    tl = c.tl();
    // думает и ложится
    tl.to($('.vw-sit .p-head'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(10deg)' }], { at: 150, dur: 320, ease: 'ease-in-out' });
    tl.to(loose, [{ opacity: 1 }, { opacity: 0 }], { at: 760, dur: 160 });
    tl.to($('.vw-sit'), [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.180, .5)', opacity: 1, offset: 0.9 }, { transform: 'scale(1.180, .5)', opacity: 0 }], { at: 860, dur: 260, ease: FALL });
    tl.to($('.vw-lie'), [{ opacity: 0 }, { opacity: 1 }], { at: 1090, dur: 60 });
    tl.cue(1090, () => c.sfx('stamp'));
    shake(tl, c.shaker, { at: 1100, power: 5 });
    c.room.querySelectorAll('.vw-t').forEach((n, i) => {
      popIn(tl, n, 1500 + i * 230, 420);
      tl.cue(1500 + i * 230, () => c.sfx('pop'));
    });
    popIn(tl, $('.vw-n'), 2780, 620);
    tl.cue(2780, () => c.sfx('shine')).cue(2950, () => c.sfx('woof'));
    blink(tl, c.room.querySelectorAll('.vw-lie .p-eye'), 3300);
    await tl.play();
    const idle = c.tl();
    [...c.room.querySelectorAll('.vw-t')].forEach((n, i) => bob(idle, n, 2.4, 1300 + i * 170));
    bob(idle, $('.vw-n'), 2, 1500);
    idle.play();
  },
};

// ───────── 21. ночной дежурный ─────────

const SOU = '<path d="M8 42c4-10 16-14 24-16 2-16 14-26 28-26s26 10 28 26c8 2 20 6 24 16 1 5-4 7-10 5-26-8-58-8-84 0-6 2-11 0-10-5z" fill="#f2b632"/><path d="M32 26c18-6 38-6 56 0" fill="none" stroke="#c98a1c" stroke-width="3"/><path d="M42 10q7-6 15-6" fill="none" stroke="#ffdf8a" stroke-width="3" stroke-linecap="round"/>';
const RAINCOAT = '<path d="M16 156c-6-42 10-80 44-80s50 38 44 80z" fill="#f2b632"/><path d="M40 80q20 14 40 0l5 10q-25 17-50 0z" fill="#d99a22"/><path d="M60 94v62" stroke="#c98a1c" stroke-width="2.500"/><g fill="#7a4d14"><circle cx="66" cy="106" r="2.800"/><circle cx="66" cy="122" r="2.800"/><circle cx="66" cy="138" r="2.800"/></g><path d="M28 126h18v13H28z" fill="#e3a628" stroke="#c98a1c" stroke-width="1.800"/>';
const LANTERN = '<g><path d="M92 112q11-14 22 0" fill="none" stroke="#3a4152" stroke-width="3"/><path d="M92 112h22v5H92zM90 142h26v6H90z" fill="#3a4152"/><path d="M94 117h18l2 25H92z" fill="#ffe9a6"/><path d="M103 123c5 6 5 13 0 15-5-2-5-9 0-15z" fill="#f08a3c"/><ellipse cx="96" cy="112" rx="10" ry="7" fill="#8e97a8"/></g>';
const zombie = () => mouse('<path d="M9 48c0-8 4-13 9-15 4 3 8 4 12 4s8-1 12-4c5 2 9 7 9 15 0 7-9 8-21 8S9 55 9 48z" fill="#6a7384"/><path d="M14 46l6 3-4 4M44 40l-5 5 6 3" fill="none" stroke="#4d5565" stroke-width="1.800"/>')
  .replaceAll('#b9a3ad', '#8ba388').replaceAll('#c6b1ba', '#9db49a').replace('<circle cx="23" cy="21" r="2.800" fill="#2a0f1b"/><circle cx="37" cy="21" r="2.800" fill="#2a0f1b"/>', '<circle cx="23" cy="21" r="4" fill="#f5f0d8"/><circle cx="37" cy="21" r="3.200" fill="#f5f0d8"/><circle cx="24" cy="22" r="1.300" fill="#2a0f1b"/><circle cx="36" cy="20" r="1.300" fill="#2a0f1b"/>')
  + '<path d="M44 36c10-4 18-6 24-3" fill="none" stroke="#8ba388" stroke-width="7" stroke-linecap="round"/>';
const FILES = ['#b8607c', '#5f8f8a', '#d3a24e', '#7a6aa0', '#e0cfae'];
const dozor = {
  name: 'Ночной дежурный', line: 'Зомби просили мозги. Экзамену они нужнее',
  icon: () => `<circle cx="50" cy="50" r="46" fill="#24505a"/><g transform="translate(8 16) scale(.7)">${fur(catFace(SOU), '#8e97a8')}</g>`,
  room: (t) => R(`<defs><radialGradient id="nd-lamp"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient></defs>
    <rect width="200" height="436" fill="#2c5f69"/><circle cx="100" cy="84" r="47" fill="#17363d"/><circle cx="100" cy="84" r="40" fill="#33507a"/><circle cx="114" cy="72" r="13" fill="#fff3d0"/><circle cx="120" cy="68" r="11" fill="#33507a"/><g stroke="#b9cbe0" stroke-width="1.300" opacity=".7">${seq(8, (i) => `<path class="nd-rain" d="M${76 + ((i * 23) % 50)} ${62 + ((i * 17) % 40)}l-3 12"/>`).join('')}</g><path d="M100 44v80M60 84h80" stroke="#17363d" stroke-width="4"/>
    ${[0, 146].map((x) => `<g transform="translate(${x} 40)"><rect width="54" height="268" fill="#17363d"/>${seq(5, (r) => `<path d="M3 ${50 + r * 53}h48v5H3z" fill="#4b8791"/>${seq(5, (i) => `<rect x="${5 + i * 9}" y="${50 + r * 53 - 30 - ((i * 7 + r * 5) % 9)}" width="8" height="${30 + ((i * 7 + r * 5) % 9)}" rx="1" fill="${FILES[(i + r * 2) % 5]}"/>`).join('')}`).join('')}</g>`).join('')}
    <rect y="308" width="200" height="128" fill="#a77b57"/><g stroke="#8a6142" stroke-width="2"><path d="M0 308h200M0 332h200M0 366h200M52 308v24M130 308v24M88 332v34M168 332v34"/></g>
    <g class="nd-z1">${at(2, 246, 1.02, zombie())}</g><g class="nd-z2">${at(198, 246, 1.02, `<g transform="scale(-1 1)">${zombie()}</g>`)}</g>
    <g class="nd-say"><path d="M4 176h62a9 9 0 0 1 9 9v18a9 9 0 0 1-9 9H40l-9 20-3-20H13a9 9 0 0 1-9-9v-18a9 9 0 0 1 9-9z" fill="#fffafb"/><text x="39" y="199" text-anchor="middle" font-size="14" font-weight="700" fill="#4b2333">мозги…</text></g>
    <g class="nd-cat">${at(43, 200, 0.98, fur(cat({ hat: SOU, front: RAINCOAT + LANTERN }), '#8e97a8'))}</g>
    <rect class="nd-dark" width="200" height="436" fill="#0b1a1f"/><circle class="nd-glim" ${o(144, 328)} cx="144" cy="328" r="62" fill="url(#nd-lamp)"/><circle class="nd-lamp" cx="100" cy="200" r="170" fill="url(#nd-lamp)"/>
    <path d="M-4 386h208v54H-4z" fill="#7a4d38"/><path d="M-4 386h208v5H-4z" fill="#a06a4c"/>
    <g><path d="M58 388l6-10h72l6 10z" fill="#17363d"/><rect x="50" y="312" width="100" height="68" rx="12" fill="#e58aa3"/><rect x="58" y="320" width="84" height="52" rx="7" fill="#2a1a24"/><g class="nd-num">${num(100, 358, t, 34, '#fffafb')}</g><g class="nd-zero"><path d="M74 346h20M106 346h20" stroke="#fffafb" stroke-width="5" stroke-linecap="round"/></g><rect class="nd-flap" ${o(100, 346)} x="58" y="320" width="84" height="26" rx="5" fill="#4a3040"/><path d="M58 346h84" stroke="#2a1a24" stroke-width="1.500"/><path d="M54 341h6v10h-6zM140 341h6v10h-6z" fill="#b8607c"/></g>`),
  async play(c) {
    const { $, leaf } = c;
    let tl = c.tl();
    // за дверью стонут и скребутся
    tl.cue(60, () => c.sfx('groan'));
    [500, 900, 1100, 1900, 2080].forEach((t) => { tl.cue(t, () => c.sfx('knock')); shake(tl, leaf, { at: t, power: 4, dur: 170 }); });
    tl.cue(1450, () => c.sfx('groan'));
    await tl.play();
    await c.ask('Выбей дверь');
    tl = c.tl();
    tl.to(c.shaker, [{ transform: 'scale(1)' }, { transform: 'scale(.985)', offset: 0.55 }, { transform: 'scale(1)' }], { dur: 240 });
    tl.cue(170, () => c.sfx('boom'));
    shake(tl, c.big, { at: 180, power: 12, dur: 420 });
    c.dust(tl, 200, 16, 0.26);
    // дверь слетает с петель внутрь
    tl.to(leaf, [{ transform: 'perspective(900px) translateZ(0) rotateX(0deg) rotate(0deg)', opacity: 1 }, { transform: 'perspective(900px) translateZ(-420px) rotateX(38deg) rotate(9deg)', opacity: 1, offset: 0.72 }, { transform: 'perspective(900px) translateZ(-640px) rotateX(76deg) rotate(14deg)', opacity: 0 }], { at: 180, dur: 620, ease: 'cubic-bezier(.2, .6, .5, 1)' });
    tl.to([$('.nd-lamp'), $('.nd-say'), $('.nd-glim'), $('.nd-num')], [{ opacity: 0 }, { opacity: 0 }], { dur: 1 });
    // темнота, разгорается фонарь
    tl.to($('.nd-dark'), [{ opacity: 0.93 }, { opacity: 0.93 }], { dur: 1 });
    tl.cue(1150, () => c.sfx('click'));
    tl.to($('.nd-glim'), [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1.100)', offset: 0.4 }, { opacity: 0.5, transform: 'scale(.9)', offset: 0.6 }, { opacity: 1, transform: 'scale(1)' }], { at: 1150, dur: 700 });
    tl.to($('.nd-dark'), [{ opacity: 0.93 }, { opacity: 0.7 }], { at: 1150, dur: 700 });
    tl.to($('.nd-z1'), [{ transform: 'translateX(-54px)' }, { transform: 'translateX(-20px)' }], { at: 1500, dur: 900, ease: 'ease-in-out' });
    tl.to($('.nd-z2'), [{ transform: 'translateX(54px)' }, { transform: 'translateX(22px)' }], { at: 1700, dur: 900, ease: 'ease-in-out' });
    tl.cue(1900, () => c.sfx('groan'));
    // свет: зомби просят мозги, дежурный не удивлён
    tl.cue(3000, () => c.sfx('click'));
    tl.to($('.nd-dark'), [{ opacity: 0.7 }, { opacity: 0.1, offset: 0.2 }, { opacity: 0.6, offset: 0.4 }, { opacity: 0 }], { at: 3000, dur: 420, ease: 'linear' });
    tl.to($('.nd-lamp'), [{ opacity: 0 }, { opacity: 0.32 }], { at: 3100, dur: 500 });
    glow(tl, c, 3100);
    tl.to($('.nd-z1'), [{ transform: 'translateX(-20px)' }, { transform: 'translateX(0)' }], { at: 3400, dur: 700, ease: 'ease-in-out' });
    tl.to($('.nd-z2'), [{ transform: 'translateX(22px)' }, { transform: 'translateX(0)' }], { at: 3500, dur: 700, ease: 'ease-in-out' });
    popIn(tl, $('.nd-say'), 3750, 420);
    tl.cue(3750, () => c.sfx('groan'));
    blink(tl, c.room.querySelectorAll('.nd-cat .p-eye'), 4300);
    tl.to($('.nd-cat .p-head'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-8deg)', offset: 0.3 }, { transform: 'rotate(-8deg)', offset: 0.7 }, { transform: 'rotate(0deg)' }], { at: 4450, dur: 900, ease: 'ease-in-out' });
    // табло перелистывается на минуты отдыха
    tl.to($('.nd-flap'), [{ opacity: 0 }, { opacity: 0 }], { dur: 1 });
    [0, 1, 2].forEach((i) => {
      const t = 5250 + i * 230;
      tl.cue(t, () => c.sfx('type'));
      tl.to($('.nd-flap'), [{ transform: 'scaleY(1)', opacity: 1 }, { transform: 'scaleY(.04)', opacity: 1, offset: 0.96 }, { transform: 'scaleY(.04)', opacity: 0 }], { at: t, dur: 200, ease: 'ease-in-out' });
    });
    tl.to($('.nd-zero'), [{ opacity: 1 }, { opacity: 0 }], { at: 5710, dur: 10 });
    tl.to($('.nd-num'), [{ opacity: 0 }, { opacity: 1 }], { at: 5710, dur: 10 });
    tl.cue(5940, () => c.sfx('ding'));
    await tl.play();
    const idle = c.tl();
    sway(idle, $('.nd-z1'), -1.2, 1.2, 1300);
    sway(idle, $('.nd-z2'), 1.2, -1.2, 1500);
    sway(idle, $('.nd-cat .p-tail'), -4, 7, 1300);
    bob(idle, $('.nd-say'), 1.6, 1100);
    idle.to(c.room.querySelectorAll('.nd-rain'), [{ transform: 'translate(2px, -10px)', opacity: 0 }, { opacity: 0.8, offset: 0.5 }, { transform: 'translate(-2px, 10px)', opacity: 0 }], { at: (i) => i * 90, dur: 620, loop: Infinity, ease: 'linear' });
    idle.play();
  },
};

// ───────── 22. юный картограф ─────────

const STRAW = '<ellipse cx="60" cy="34" rx="58" ry="11" fill="#e8c27a"/><path d="M30 33C30 8 42 0 60 0s30 8 30 33c-18 7-42 7-60 0z" fill="#f3d796"/><path d="M30 24c18 8 42 8 60 0v9c-18 7-42 7-60 0z" fill="#3f7f8f"/><path d="M44 8q6-4 13-4" fill="none" stroke="#fff3cf" stroke-width="3" stroke-linecap="round"/>';
const SAILOR = '<path d="M20 156c-4-44 10-80 40-80s44 36 40 80z" fill="#fffafb"/><path d="M31 100h58M25 114h70M22 128h76M20 142h80" stroke="#4b78b5" stroke-width="5"/><path d="M36 80q24 14 48 0l4 9q-28 17-56 0z" fill="#d9536f"/><path d="M58 90l-10 22 9-3 6 8 3-26z" fill="#c23f5c"/>';
const SPYGLASS = '<g><g fill="#c6b1ba"><ellipse cx="45" cy="153" rx="13" ry="7"/><ellipse cx="75" cy="153" rx="13" ry="7"/></g><path d="M74 118l30-14 5 11-30 14z" fill="#8a5a3c"/><path d="M101 102l13-6 7 15-13 6z" fill="url(#g-brass)"/><path d="M71 119l6-3 5 12-6 3z" fill="url(#g-brass)"/><ellipse cx="85" cy="124" rx="10" ry="7" fill="#d9b48c"/></g>';
const PAGES = [
  ['Старая карта', '<path d="M8 20l24-8 26 8 24-8v76l-24 8-26-8-24 8z" fill="#e9d29c"/><path d="M32 12v76M58 20v76" stroke="#c9ab6c" stroke-width="1.500"/><path d="M16 80c10-14 20-2 28-16s14-6 24-24" fill="none" stroke="#a3543c" stroke-width="2.500" stroke-dasharray="4 5"/><path d="M64 30l10 10M74 30L64 40" stroke="#d9536f" stroke-width="4" stroke-linecap="round"/>'],
  ['Компас', '<circle cx="45" cy="54" r="34" fill="#dcae58"/><circle cx="45" cy="54" r="27" fill="#fffafb"/><path d="M45 30l7 24h-14z" fill="#d9536f"/><path d="M45 78l7-24h-14z" fill="#4b78b5"/><circle cx="45" cy="54" r="3.500" fill="#5a4030"/>'],
  ['Море', '<path d="M8 56c12-8 18 6 30 0s18 6 30 0 10 0 14 0v44H8z" fill="#4f9fc4"/><path d="M8 70c12-8 18 6 30 0s18 6 30 0 10 0 14 0" fill="none" stroke="#fff" stroke-width="3"/><circle cx="62" cy="34" r="10" fill="#ffd97a"/>'],
];
const karta = {
  name: 'Юный картограф', line: 'Дошёл по карте до самого моря. До конца билета ближе',
  icon: () => `<circle cx="50" cy="50" r="46" fill="#7cc0dc"/><g transform="translate(6 14) scale(.73)">${fur(catFace(STRAW), '#d9b48c')}</g>`,
  room: (t) => R(`<defs><linearGradient id="kr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb5db"/><stop offset="1" stop-color="#fbeed3"/></linearGradient><linearGradient id="kr-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f7fae"/><stop offset="1" stop-color="#8bd3d6"/></linearGradient></defs>
    <rect width="200" height="436" fill="url(#kr-sky)"/><circle cx="54" cy="62" r="24" fill="#fff7d8"/><circle cx="54" cy="62" r="40" fill="#fff7d8" opacity=".35"/>
    <g class="kr-cl" fill="#fff" opacity=".9"><path d="M104 60c0-9 12-12 18-5 5-12 24-10 25 3 12-1 15 14 3 15h-40c-9 0-12-9-6-13z"/><path d="M16 118c0-7 9-9 13-4 4-9 18-7 19 2 9 0 11 11 2 11H20c-7 0-9-6-4-9z" opacity=".8"/></g>
    <g transform="translate(0 -14)"><g class="kr-spout" ${o(151, 142)} fill="none" stroke="#e6f7fb" stroke-width="5" stroke-linecap="round"><path d="M151 142v-22M151 122c-2-12-16-14-18-4M151 122c2-12 16-14 18-4"/></g>
    <g class="kr-whale"><path d="M108 178c-2-22 18-37 42-37 26 0 42 14 45 37z" fill="#4b6f9c"/><path d="M108 178c4-9 20-12 42-12s40 3 45 12z" fill="#dfeaf2"/><circle cx="126" cy="160" r="3" fill="#1d2c40"/><path d="M117 169q7 5 14 1" fill="none" stroke="#1d2c40" stroke-width="2" stroke-linecap="round"/></g></g>
    <rect y="164" width="200" height="140" fill="url(#kr-sea)"/><path d="M0 164h200" stroke="#d9f1f3" stroke-width="2"/><g stroke="#fff" stroke-width="2.200" stroke-linecap="round" opacity=".75">${[[34, 176, 28], [52, 186, 18], [28, 197, 40], [120, 190, 20], [150, 206, 26], [60, 212, 24], [104, 224, 30]].map(([x, y, w]) => `<path d="M${x} ${y}h${w}"/>`).join('')}</g>
    <path d="M-4 262c40-10 70 8 108 0s70-10 100 2v176H-4z" fill="#f3dcae"/><path d="M-4 284c50-8 80 8 120 2s60-8 88 0v154H-4z" fill="#edd09a"/>
    <g class="kr-num" transform="translate(100 408)">${num(0, 0, t, 54, '#a97c3f', 'opacity=".95"')}${num(0, 2.5, t, 54, '#fff3d3', 'opacity=".5"')}</g>
    <path d="M22 336l5 7 8-1-5 7 4 8-8-3-7 5 1-9-7-5 8-2z" fill="#e8836b"/>
    <g class="kr-wave"><path d="M-10 250h220v112c-14 10-26-2-40 6s-26 2-40-2-28 10-44 4-26-8-42-2-30 6-54-4z" fill="#8bd3d6" opacity=".93"/><path d="M-10 362c24 10 38 8 54 4s26-4 42 2 30-8 44-4 26 10 40 2 26 4 40-6" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>
    <g class="kr-cat">${at(45, 212, 0.94, fur(cat({ hat: STRAW, front: SAILOR + SPYGLASS }), '#d9b48c'))}</g>`),
  async play(c) {
    const { $, leaf, g } = c;
    const w = Math.min(g.W * 0.84, 380);
    const h = (w * 210) / 300;
    const page = ([name, art]) => `<g transform="translate(20 18)"><rect width="110" height="128" rx="3" fill="#fff8e6" stroke="#e2cfa6" stroke-width="1.500"/><g transform="translate(10 6)">${art}</g></g><text x="75" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="#5a4030">${name}</text>`;
    const book = el(`<div class="bit" style="width:${w}px;height:${h}px"><svg viewBox="0 0 300 210" width="100%" style="display:block;overflow:visible" aria-hidden="true"><rect x="-6" y="-4" width="312" height="216" rx="10" fill="#3f6f8f"/><path d="M150 6C120-4 40-4 4 4v196c36-8 116-8 146 4 30-12 110-12 146-4V4c-36-8-116-8-146 2z" fill="#f6e9cc"/><path d="M150 6v198" stroke="#cdb585" stroke-width="3"/>
      ${PAGES.map((p, i) => `<g class="kr-pg" transform="translate(${i % 2 ? 150 : 0} 14)"><g>${page(p)}</g></g>`).join('')}
      <g class="kr-leaf" ${o(150, 100)}><path d="M150 6c30-10 110-10 146-2v196c-36-8-116-8-146 4z" fill="#fdf3da" stroke="#dcc79a" stroke-width="1.500"/></g></svg></div>`);
    c.air.append(book);
    const pg = [...book.querySelectorAll('.kr-pg > g')];
    const sheet = book.querySelector('.kr-leaf');
    const x = (g.W - w) / 2;
    const y = Math.max(70, g.oy + g.oh * 0.3 - h / 2);
    let tl = c.tl();
    // в руки падает путевой альбом
    tl.to([pg[2], sheet], [{ opacity: 0 }, { opacity: 0 }], { dur: 1 });
    tl.to(book, [{ transform: `${T(`${x}px`, `${-h * 1.3}px`)} rotate(-16deg)` }, { transform: `${T(`${x}px`, `${y}px`)} rotate(-2deg)` }], { at: 160, dur: 780, ease: BACK });
    tl.cue(160, () => c.sfx('whoosh')).cue(620, () => c.sfx('paper'));
    await tl.play();
    await c.ask('Переверни страницу', book);
    tl = c.tl();
    tl.cue(0, () => c.sfx('paper'));
    tl.to(sheet, [{ transform: 'scaleX(1)', opacity: 1 }, { transform: 'scaleX(0)', opacity: 1, offset: 0.5 }, { transform: 'scaleX(-1)', opacity: 1 }], { dur: 560, ease: INOUT });
    tl.to(pg[1], [{ opacity: 1 }, { opacity: 0 }], { at: 40, dur: 10 });
    tl.to(pg[0], [{ opacity: 1 }, { opacity: 0 }], { at: 520, dur: 30 });
    // на развороте море, и за дверью слышен прибой
    tl.to(sheet, [{ opacity: 1 }, { opacity: 0 }], { at: 560, dur: 120 });
    tl.to(pg[2], [{ opacity: 0 }, { opacity: 1 }], { at: 560, dur: 240 });
    tl.cue(900, () => c.sfx('surf'));
    tl.to(book, [{ transform: `${T(`${x}px`, `${y}px`)} rotate(-2deg) scale(1)`, opacity: 1 }, { transform: `${T(`${x}px`, `${y}px`)} rotate(0deg) scale(1.060)`, opacity: 1, offset: 0.55 }, { transform: `${T(`${x}px`, `${y + h * 0.2}px`)} scale(.7)`, opacity: 0 }], { at: 1250, dur: 900, ease: 'ease-in-out' });
    tl.to([$('.kr-spout'), $('.kr-num')], [{ opacity: 0 }, { opacity: 0 }], { dur: 1 });
    tl.to($('.kr-whale'), [{ transform: 'translateY(50px)' }, { transform: 'translateY(50px)' }], { dur: 1 });
    tl.cue(2080, () => c.sfx('latch'));
    swing(tl, leaf, { to: 104, at: 2100, dur: 1100 });
    glow(tl, c, 2150, 900);
    tl.cue(2300, () => c.sfx('surf'));
    blink(tl, c.room.querySelectorAll('.kr-cat .p-eye'), 3150);
    tl.to($('.kr-cat .p-head'), [{ transform: 'rotate(0deg) translateY(0)' }, { transform: 'rotate(-5deg) translateY(-4px)', offset: 0.4 }, { transform: 'rotate(0deg) translateY(0)' }], { at: 3350, dur: 1000, ease: 'ease-in-out' });
    // на горизонте всплывает кит и пускает фонтан
    tl.to($('.kr-whale'), [{ transform: 'translateY(50px)' }, { transform: 'translateY(0)' }], { at: 4300, dur: 900, ease: BACK });
    tl.cue(4350, () => c.sfx('splash'));
    tl.to($('.kr-spout'), [{ transform: 'scale(.6, 0)', opacity: 1 }, { transform: 'scale(1.080, 1.150)', opacity: 1, offset: 0.6 }, { transform: 'scale(1, 1)', opacity: 1 }], { at: 5150, dur: 480, ease: OUT });
    tl.cue(5150, () => c.sfx('splash'));
    // волна уходит и открывает надпись на песке
    tl.cue(5900, () => c.sfx('surf'));
    tl.to($('.kr-wave'), [{ transform: 'translateY(0)' }, { transform: 'translateY(74px)', offset: 0.35 }, { transform: 'translateY(-92px)' }], { at: 5600, dur: 1900, ease: 'ease-in-out' });
    tl.to($('.kr-num'), [{ opacity: 0 }, { opacity: 1 }], { at: 6260, dur: 40 });
    await tl.play();
    const idle = c.tl();
    idle.to($('.kr-wave'), [{ transform: 'translateY(-92px)' }, { transform: 'translateY(-78px)' }], { dur: 2400, loop: Infinity, alt: true, ease: 'ease-in-out' });
    sway(idle, $('.kr-cat .p-tail'), -5, 7, 1400);
    bob(idle, [$('.kr-whale'), $('.kr-spout')], 1.5, 1700);
    idle.to($('.kr-cl'), [{ transform: 'translateX(-4px)' }, { transform: 'translateX(14px)' }], { dur: 8000, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.play();
  },
};

export const SCENE_4 = { siba, vau, dozor, karta };
