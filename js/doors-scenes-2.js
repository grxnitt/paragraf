// Сюрпризы с отсылками, часть первая: дом ужасов, королевы крика, капитан Леви, GTA.
// Всё нарисовано заново нашими зверями. В подписях настоящие статьи УК, чтобы заодно повторить.

import { cat, catFace, mouse, num } from './doors-art.js';
import { OUT, INOUT, BACK, FALL, rnd, any, el, calm } from './stage.js';
import { R, F, at, T, seq, swing, shake, glow, blink, sway, bob, popIn, confetti, STROKES } from './doors-moves.js';

const INK = '#4b2333';
// тот же кот, но другой масти
export const fur = (s, c) => s.replaceAll(`fill="${INK}"`, `fill="${c}"`).replaceAll(`stroke="${INK}" stroke-width="10"`, `stroke="${c}" stroke-width="10"`);
// точка коридора в перспективе: s = 1 у двери, меньше значит дальше
const deep = (vx, vy) => (x, y, s) => `${(vx + (x - vx) * s).toFixed(1)} ${(vy + (y - vy) * s).toFixed(1)}`;
const cover = (c, cls, style = '') => { const e = el(`<div class="cover ${cls}" style="${style}"></div>`); c.air.append(e); return e; };

// ───────── 11. дом ужасов ─────────

const SUIT = `<path d="M100 150c-22 0-34 16-34 40 0 16 5 28 12 35-20 6-30 20-33 44l-11 84c-1 9 11 11 13 2l14-64 1 46-6 70c0 4 4 6 10 6h28l6-62 6 62h28c6 0 10-2 10-6l-6-70 1-46 14 64c2 9 14 7 13-2l-11-84c-3-24-13-38-33-44 7-7 12-19 12-35 0-24-12-40-34-40z" fill="#1a141f"/>
  <g fill="none" stroke="#fff" stroke-linecap="round" opacity=".34"><path d="M76 176c2-10 8-16 16-18" stroke-width="5"/><path d="M55 268c2-14 8-22 18-27" stroke-width="5"/><path d="M80 262c-4 24-4 44-1 66" stroke-width="4"/><path d="M80 356l-3 36M120 356l3 36" stroke-width="4"/><path d="M143 270l6 44" stroke-width="3.500"/></g>
  <path d="M78 188q9-9 17 1-9 6-17-1zM122 188q-9-9-17 1 9 6 17-1z" fill="#f4efff"/><circle cx="88" cy="188.500" r="2.400" fill="#b3263f"/><circle cx="112" cy="188.500" r="2.400" fill="#b3263f"/>`;
const uzhas = {
  name: 'Дом ужасов', line: 'Незаконное проникновение в жилище, статья 139. Это были мыши',
  icon: () => `<circle cx="50" cy="50" r="42" fill="#2b2038"/><circle cx="68" cy="30" r="12" fill="#fff6dc"/><path d="M24 78V46l26-20 26 20v32z" fill="#0f0b16"/><path d="M34 40V26h7v9z" fill="#0f0b16"/><rect x="32" y="52" width="10" height="13" fill="#ffc94d"/><rect x="58" y="52" width="10" height="13" fill="#ffc94d"/><path d="M45 78V63a5 5 0 0 1 10 0v15z" fill="#b34b6e"/>`,
  room: (t) => {
    const p = deep(100, 250);
    const wall = (x) => `M${p(x, 0, 1)}L${p(x, 0, 0.34)}L${p(x, 436, 0.34)}L${p(x, 436, 1)}z`;
    const pic = (x, a, b, y0, y1) => `M${p(x, y0, a)}L${p(x, y0, b)}L${p(x, y1, b)}L${p(x, y1, a)}z`;
    return R(`<defs><clipPath id="u-l"><rect x="-40" y="120" width="140" height="330"/></clipPath><clipPath id="u-r"><rect x="100" y="120" width="140" height="330"/></clipPath><clipPath id="u-win"><path d="M80 268v-44a20 20 0 0 1 40 0v44z"/></clipPath></defs>
    <rect width="200" height="436" fill="#c9a3b4"/><path d="M0 0H200L134 165H66z" fill="#7d5a75"/><path d="${wall(0)}" fill="#a5788f"/><path d="${wall(200)}" fill="#b5889d"/>
    <g stroke="#8a5f78" stroke-width="1.600" opacity=".8">${seq(9, (i) => { const s = 1 - i * 0.078; return `<path d="M${p(0, 0, s)}L${p(0, 290, s)}M${p(200, 0, s)}L${p(200, 290, s)}"/>`; }).join('')}</g>
    <path d="M${p(0, 290, 1)}L${p(0, 290, 0.34)}L${p(0, 436, 0.34)}L${p(0, 436, 1)}z" fill="#6d4560"/><path d="M${p(200, 290, 1)}L${p(200, 290, 0.34)}L${p(200, 436, 0.34)}L${p(200, 436, 1)}z" fill="#7a4f6b"/>
    <path d="M66 313H134L200 436H0z" fill="#8a5a48"/><g stroke="#6b4234" stroke-width="1.500">${[20, 60, 140, 180].map((x) => `<path d="M${p(x, 436, 0.34)}L${p(x, 436, 1)}"/>`).join('')}</g>
    <path d="M${p(52, 436, 0.34)}L${p(148, 436, 0.34)}L${p(148, 436, 1)}L${p(52, 436, 1)}z" fill="#9b2f4c"/><path d="M${p(62, 436, 0.34)}L${p(62, 436, 1)}M${p(138, 436, 0.34)}L${p(138, 436, 1)}" stroke="#e0b36a" stroke-width="2.500"/>
    <rect x="66" y="165" width="68" height="148" fill="#c69bae"/><g transform="translate(0 10)"><g clip-path="url(#u-win)"><rect x="80" y="200" width="40" height="70" fill="#4f86a8"/><path d="M80 268l20-34 20 34z" fill="#4f9a7c"/><circle cx="100" cy="222" r="11" fill="#ffc94d"/><path d="M80 200h14v24H80zM106 200h14v24h-14z" fill="#c2506e"/><path d="M80 240l14-8v36H80zM120 240l-14-8v36h14z" fill="#d98a5f"/></g>
    <path d="M80 268v-44a20 20 0 0 1 40 0v44zM100 204v64M80 238h40M94 204l-14 34M106 204l14 34" fill="none" stroke="#2b2038" stroke-width="2.200"/></g>
    <path d="${pic(0, 0.86, 0.58, 120, 232)}" fill="url(#g-brass)"/><path d="${pic(0, 0.83, 0.61, 130, 222)}" fill="#3d2a45"/><g class="u-eyes" fill="#ffc94d"><circle cx="25" cy="190" r="3.600"/><circle cx="33" cy="192" r="3"/></g>
    <path d="${pic(200, 0.86, 0.58, 120, 232)}" fill="url(#g-brass)"/><path d="${pic(200, 0.83, 0.61, 130, 222)}" fill="#3d2a45"/><path d="M160 218c0-20 4-30 10-32 8 0 12 14 12 36z" fill="#8f6a86"/><circle cx="171" cy="180" r="6.500" fill="#e8c9d4"/>
    <g class="u-chand" style="transform-origin:100px -10px"><path d="M100-10v52" stroke="#a5762c" stroke-width="3"/><path d="M62 58q38 26 76 0" fill="none" stroke="url(#g-brass)" stroke-width="0"/><path d="M62 56q38 30 76 0M76 60q24 16 48 0" fill="none" stroke="#c9963f" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="46" r="7" fill="url(#g-brass)"/>${[62, 81, 100, 119, 138].map((x, i) => { const y = [56, 67, 71, 67, 56][i]; return `<rect x="${x - 3}" y="${y - 16}" width="6" height="15" rx="1" fill="#fff6e6"/><path class="u-fl" style="transform-box:fill-box;transform-origin:50% 100%" d="M${x} ${y - 30}c5 6 4 13 0 14-4-1-5-8 0-14z" fill="#ffb84d"/><path d="M${x} ${y + 3}l3 6-3 5-3-5z" fill="#dff0f7"/>`; }).join('')}</g>
    <g class="u-mice" opacity="0">${[326, 260, 194].map((y, i) => `<g class="u-m">${at(55 + (i === 1 ? 3 : 0), y, 1.5, mouse())}</g>`).join('')}<g class="u-sign" style="transform-origin:150px 268px"><path d="M150 268v-112" stroke="#a8744a" stroke-width="5" stroke-linecap="round"/><path d="M121 252q14 4 26-7" fill="none" stroke="#b9a3ad" stroke-width="10" stroke-linecap="round"/><circle cx="149" cy="243" r="6" fill="#f0b3c3"/><rect x="42" y="92" width="126" height="72" rx="10" fill="#b34b6e"/><rect x="48" y="98" width="114" height="60" rx="6" fill="#fffafb"/>${num(103, 145, t, 48)}</g></g>
    <g class="u-fig" style="transform-origin:100px 250px" opacity="0"><ellipse cx="100" cy="412" rx="62" ry="9" fill="#120c18" opacity=".5"/><g class="u-tilt" style="transform-origin:100px 412px"><g class="u-hl" style="transform-origin:86px 412px"><g clip-path="url(#u-l)">${SUIT}</g></g><g class="u-hr" style="transform-origin:114px 412px"><g clip-path="url(#u-r)">${SUIT}</g></g>
      <path class="u-line" d="M100 152V352" stroke="#c9c3d6" stroke-width="2.600" stroke-dasharray="3 2.500"/><g class="u-zip"><rect x="94" y="150" width="12" height="13" rx="3" fill="#e6e1ef"/><rect x="97" y="161" width="6" height="14" rx="3" fill="#b8b1c6"/></g></g></g>
    <rect class="u-dark" width="200" height="436" fill="#120c1d"/><rect class="u-flash" width="200" height="436" fill="#cdd6ff" opacity="0"/>`);
  },
  async play(c) {
    const { $, leaf, g } = c;
    const night = el('<div class="cover night"></div>');
    c.shaker.insertBefore(night, c.big);
    const lit = cover(c, 'bolt');
    const dim = c.big.querySelectorAll('.d-frame, .d-face');
    let tl = c.tl();
    // в коридоре мигает и гаснет свет
    tl.to(night, [0, 0.5, 0.15, 0.62, 0.4, 0.78].map((o) => ({ opacity: o })), { dur: 1100, ease: 'linear' });
    tl.to(dim, [1, 0.6, 0.9, 0.5, 0.7, 0.4].map((b) => ({ filter: `brightness(${b})` })), { dur: 1100, ease: 'linear' });
    [180, 480, 860].forEach((t) => tl.cue(t, () => c.sfx('click')));
    tl.cue(700, () => c.sfx('drone')).cue(1000, () => c.sfx('creak')).cue(1900, () => c.sfx('creak'));
    swing(tl, leaf, { to: 104, at: 900, dur: 2300, ease: 'cubic-bezier(.4, 0, .4, 1)' });
    sway(tl, $('.u-chand'), -4, 4, 1700, 900);
    // из темноты выкатывается красный мяч
    const s = g.bw * 0.2;
    const ball = el(`<svg class="bit" viewBox="0 0 40 40" style="width:${s}px;height:${s}px"><circle cx="20" cy="20" r="19" fill="#c62f45"/><path d="M4 12q16 8 32 0M3 27q17-9 34 0" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/><circle cx="13" cy="11" r="4" fill="#fff" opacity=".55"/></svg>`);
    c.air.append(ball);
    const bx = g.ox + g.ow / 2 - s / 2;
    const fy = g.oy + g.oh;
    const end = g.phone ? -s * 2 : g.ox - g.bw * 1.2;
    const hop = [[bx, fy - g.oh * 0.3, 0.3], [bx - g.ow * 0.02, fy - g.oh * 0.42, 0.42], [bx - g.ow * 0.06, fy - g.oh * 0.2, 0.55], [bx - g.ow * 0.12, fy - g.oh * 0.32, 0.72], [bx - g.ow * 0.2, fy - s * 0.7, 0.9], [bx - g.ow * 0.36, fy - g.oh * 0.12, 1], [bx - g.ow * 0.55, fy - s * 0.4, 1.1], [end, fy - s * 0.3, 1.15]];
    tl.to(ball, hop.map(([x, y, k], i) => ({ transform: `${T(`${x}px`, `${y}px`)} scale(${k}) rotate(${-i * 105}deg)`, easing: i % 2 ? 'cubic-bezier(.5, 0, 1, .7)' : 'cubic-bezier(0, .4, .5, 1)' })), { at: 1900, dur: 2100, ease: 'linear' });
    tl.to(ball, [{ opacity: 0 }, { opacity: 1 }], { at: 1900, dur: 200 });
    [2480, 3060, 3660].forEach((t) => tl.cue(t, () => c.sfx('knock')));
    // три молнии, и с каждой фигура ближе
    const T1 = 3900;
    const step = 1050;
    seq(3, (i) => {
      tl.cue(T1 + i * step, () => c.sfx('thunder'));
      tl.to([$('.u-flash'), lit], [{ opacity: 0 }, { opacity: 0.6, offset: 0.12 }, { opacity: 0.16, offset: 0.4 }, { opacity: 0 }], { at: T1 + i * step, dur: 520, ease: 'linear' });
    });
    const k = [0.34, 0.6, 1].map((v) => `scale(${v})`);
    tl.to($('.u-fig'), [{ opacity: 0 }, { opacity: 0 }], { at: 0, dur: T1 - 1 });
    tl.to($('.u-fig'), [
      { transform: k[0], opacity: 1, offset: 0 }, { transform: k[0], opacity: 1, offset: 0.2 }, { transform: k[0], opacity: 0, offset: 0.24 },
      { transform: k[1], opacity: 0, offset: 0.495 }, { transform: k[1], opacity: 1, offset: 0.5 }, { transform: k[1], opacity: 1, offset: 0.7 }, { transform: k[1], opacity: 0, offset: 0.74 },
      { transform: k[2], opacity: 0, offset: 0.995 }, { transform: k[2], opacity: 1, offset: 1 },
    ], { at: T1, dur: step * 2, ease: 'linear' });
    tl.to($('.u-dark'), [{ opacity: 0.94, offset: 0 }, { opacity: 0.94, offset: 0.004 }, { opacity: 0.2, offset: 0.03 }, { opacity: 0.94, offset: 0.2 }, { opacity: 0.94, offset: 0.4 }, { opacity: 0.2, offset: 0.43 }, { opacity: 0.94, offset: 0.6 }, { opacity: 0.94, offset: 0.8 }, { opacity: 0.1, offset: 0.83 }, { opacity: 0.42 }], { at: T1, dur: step * 2.5, ease: 'linear' });
    tl.to($('.u-tilt'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(5deg)' }], { at: T1 + step * 2 + 700, dur: 900, ease: INOUT });
    await tl.play();
    await c.ask('Кто там? Расстегни молнию');
    tl = c.tl();
    tl.cue(0, () => c.sfx('zip'));
    tl.to($('.u-tilt'), [{ transform: 'rotate(5deg)' }, { transform: 'rotate(0deg)' }], { dur: 300 });
    tl.to($('.u-zip'), [{ transform: 'translateY(0)' }, { transform: 'translateY(190px)' }], { dur: 560, ease: 'cubic-bezier(.5, 0, .7, 1)' });
    tl.to([$('.u-line'), $('.u-zip')], [{ opacity: 1 }, { opacity: 0 }], { at: 560, dur: 80 });
    tl.to($('.u-mice'), [{ opacity: 0 }, { opacity: 1 }], { at: 520, dur: 40, ease: 'linear' });
    tl.to($('.u-hl'), [{ transform: 'translate(0, 0) rotate(0deg)', opacity: 1 }, { opacity: 1, offset: 0.6 }, { transform: 'translate(-34px, 40px) rotate(-62deg)', opacity: 0 }], { at: 600, dur: 760, ease: 'cubic-bezier(.5, 0, .8, .6)' });
    tl.to($('.u-hr'), [{ transform: 'translate(0, 0) rotate(0deg)', opacity: 1 }, { opacity: 1, offset: 0.6 }, { transform: 'translate(34px, 40px) rotate(62deg)', opacity: 0 }], { at: 600, dur: 760, ease: 'cubic-bezier(.5, 0, .8, .6)' });
    tl.to($('.u-fig > ellipse'), [{ opacity: 0.5 }, { opacity: 0 }], { at: 700, dur: 300 });
    tl.cue(640, () => c.sfx('click'));
    tl.to($('.u-dark'), [{ opacity: 0.42 }, { opacity: 0 }], { at: 640, dur: 260, ease: 'ease' });
    tl.to(night, [{ opacity: 0.78 }, { opacity: 0 }], { at: 640, dur: 400, ease: 'ease' });
    tl.to(dim, [{ filter: 'brightness(.4)' }, { filter: 'brightness(1)' }], { at: 640, dur: 400, ease: 'ease' });
    glow(tl, c, 700);
    popIn(tl, $('.u-sign'), 1080);
    [900, 1040, 1180].forEach((t) => tl.cue(t, () => c.sfx('squeak')));
    tl.to(c.room.querySelectorAll('.u-m'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-9px)', offset: 0.4 }, { transform: 'translateY(0)' }], { at: (i) => 1150 + i * 110, dur: 420 });
    tl.to(c.room.querySelectorAll('.u-fl'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.76)' }], { dur: (i) => 220 + i * 30, loop: Infinity, alt: true, ease: 'ease-in-out' });
    await tl.play();
    const idle = c.tl();
    idle.to(c.room.querySelectorAll('.u-m'), [{ transform: 'translateX(-1.500px)' }, { transform: 'translateX(1.500px)' }], { dur: 900, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.play();
  },
};

// ───────── 12. королевы крика ─────────

const heart = (cx, cy, k, n = 46) => seq(n, (i) => { const a = Math.PI + (i / n) * Math.PI * 2; return [cx + 16 * k * Math.sin(a) ** 3, cy - k * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]; });
const HEART = heart(100, 146, 4.1);
const line = (pts) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}z`;
const DEVIL = `<g class="q-dev"><path d="M60 92c-26 4-40 26-44 78h88c-4-52-18-74-44-78z" fill="#a3162f"/><path d="M60 92c-20 6-30 30-32 78h64c-2-48-12-72-32-78z" fill="#c62842"/><path d="M46 100l14 12 14-12v14L60 112l-14 2z" fill="#2a0f1b"/>
  <path d="M28 28C14 22 8 8 12-8c8 10 20 14 32 18zM92 28c14-6 20-20 16-36-8 10-20 14-32 18z" fill="#7d1024"/><path d="M60 4c26 0 42 18 42 44S84 98 60 98 18 74 18 48 34 4 60 4z" fill="#d6304a"/><path d="M60 4c26 0 42 18 42 44S84 98 60 98" fill="#2a0f1b" opacity=".1"/>
  <path d="M28 40l26 9c-2 9-22 9-26-9zM92 40l-26 9c2 9 22 9 26-9z" fill="#ffe08a"/><circle cx="43" cy="47" r="3.400" fill="#2a0f1b"/><circle cx="77" cy="47" r="3.400" fill="#2a0f1b"/><path d="M24 34l32 9M96 34l-32 9" stroke="#2a0f1b" stroke-width="5" stroke-linecap="round"/><path d="M54 58l6-5 6 5-6 5z" fill="#7d1024"/>
  <path d="M32 66q28 14 56 0c-2 18-14 25-28 25S34 84 32 66z" fill="#2a0f1b"/><path d="M36 69.500l6 7 6-4.500 6 6 6-5.500 6 5.500 6-6 6 4.500 6-7q-24 10-48 0z" fill="#fff"/><path d="M52 97l8 18 8-18z" fill="#2a0f1b"/></g>`;
const SAW = `<g class="q-chain"><rect x="-13" y="-31" width="26" height="62" rx="13" fill="#4a4f57"/><rect x="-9" y="-27" width="18" height="54" rx="9" fill="#c3cbd1"/><path d="M-4-20v40" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>${seq(7, (i) => `<path d="M-13 ${-24 + i * 7}l-6 3 6 3zM13 ${-24 + i * 7}l6 3-6 3z" fill="#2f333a"/>`).join('')}</g>`;
const chanel = (skin, coat, puff, muff) => fur(cat({
  hat: `<path d="M23 47C20-8 100-8 97 47" fill="none" stroke="${muff}" stroke-width="5"/>${[21, 99].map((x) => `<circle cx="${x}" cy="49" r="13" fill="${muff}"/>${seq(8, (i) => `<circle cx="${(x + 11 * Math.cos(i * 0.785)).toFixed(1)}" cy="${(49 + 11 * Math.sin(i * 0.785)).toFixed(1)}" r="5" fill="${muff}"/>`).join('')}<circle cx="${x - 3}" cy="45" r="5" fill="#fff" opacity=".45"/>`).join('')}<g class="q-mouth" style="transform-box:fill-box;transform-origin:50% 0"><ellipse cx="60" cy="68" rx="9.500" ry="10.500" fill="#2a0f1b"/><ellipse cx="60" cy="74" rx="6" ry="4" fill="#d96c8a"/></g>`,
  front: `<path d="M22 154c-2-40 8-76 38-76s40 36 38 76z" fill="${coat}"/><path d="M60 84v70" stroke="#2a0f1b" stroke-opacity=".16" stroke-width="2"/><path d="M36 116c-4 12-4 22-2 32M84 116c4 12 4 22 2 32" stroke="#2a0f1b" stroke-opacity=".14" stroke-width="2.500" fill="none"/>${seq(9, (i) => `<circle cx="${28 + i * 8}" cy="${84 + Math.sin((i / 8) * Math.PI) * 9}" r="8.500" fill="${puff}"/>`).join('')}${[104, 122].map((y) => `<circle cx="60" cy="${y}" r="3" fill="url(#g-brass)"/>`).join('')}<ellipse cx="46" cy="152" rx="10" ry="6" fill="#fff6f8"/><ellipse cx="74" cy="152" rx="10" ry="6" fill="#fff6f8"/>`,
}), skin);
const hung = (x, y, c, h = 96) => `<path d="M${x} ${y}v-8a5 5 0 1 1 5-5" fill="none" stroke="#a5762c" stroke-width="2"/><path d="M${x - 18} ${y + 8}q18-16 36 0l7 ${h}h-50z" fill="${c}"/><path d="M${x} ${y + 2}v${h}" stroke="#2a0f1b" stroke-opacity=".12" stroke-width="2"/>${seq(5, (i) => `<circle cx="${x - 14 + i * 7}" cy="${y + 7 - (2 - Math.abs(i - 2)) * 2}" r="5" fill="#fff" opacity=".6"/>`).join('')}`;
const kriki = {
  name: 'Королевы крика', line: 'Повреждение имущества, статья 167. Дьявол сам испугался',
  icon: () => `<g transform="translate(8 14) scale(.7)">${DEVIL.replace(/<path d="M60 92c-26[^>]*>|<path d="M60 92c-20[^>]*>|<path d="M46 100l14[^>]*>/g, '')}</g>`,
  room: (t) => R(`<rect width="200" height="436" fill="#f7b9cb"/>${seq(8, (i) => `<rect x="${i * 27}" width="12" height="360" fill="#fff" opacity=".22"/>`).join('')}<path d="M-6 118h52M154 118h52" stroke="url(#g-brass)" stroke-width="0"/><rect x="-6" y="112" width="54" height="5" rx="2" fill="#c9963f"/><rect x="152" y="112" width="54" height="5" rx="2" fill="#c9963f"/>
    ${hung(4, 128, '#b8e0cf')}${hung(30, 128, '#fff1d2')}${hung(170, 128, '#d9c3ec')}${hung(196, 128, '#f78fb0')}
    <rect y="252" width="200" height="6" fill="#fffafb"/><g><rect x="4" y="222" width="38" height="30" rx="3" fill="#b34b6e"/><rect x="2" y="217" width="42" height="9" rx="3" fill="#8f3654"/><rect x="158" y="226" width="36" height="26" rx="3" fill="#6f9c86"/><rect x="156" y="221" width="40" height="8" rx="3" fill="#567f6b"/></g>
    <rect y="352" width="200" height="8" fill="#fffafb"/><rect y="360" width="200" height="76" fill="#fbe3ea"/><g fill="#f3c3d1">${seq(18, (i) => `<rect x="${((i * 2) % 12) * 18 + (Math.floor(i / 6) % 2) * 18 - 8}" y="${360 + Math.floor(i / 6) * 26}" width="18" height="26"/>`).join('')}</g>
    <g class="q-mir"><rect x="36" y="14" width="128" height="88" rx="16" fill="#e08aa3"/><rect x="50" y="27" width="100" height="62" rx="8" fill="#fffafb"/><path d="M58 80l34-46h16L74 80z" fill="#f7dfe7" opacity=".7"/>${num(98, 75, t, 44)}${[[43, 21], [68, 20], [100, 20], [132, 20], [157, 21], [43, 58], [157, 58], [43, 95], [68, 96], [100, 96], [132, 96], [157, 95]].map(([x, y]) => `<circle class="q-bulb" cx="${x}" cy="${y}" r="4.600" fill="#fff3c9"/>`).join('')}</g>
    <g class="q-run"><g transform="translate(40 106)">${DEVIL}</g></g>
    <g class="q-c">${at(-16, 236, 0.86, chanel('#d98a4e', '#b8e0cf', '#e4f6ee', '#7fc4a8'))}</g><g class="q-c">${at(112, 236, 0.86, chanel(INK, '#d9c3ec', '#f1e7fa', '#b48fd6'))}</g><g class="q-c">${at(39, 246, 1.02, chanel('#f0d6b0', '#f78fb0', '#ffe3ec', '#e35f8a'))}</g>`),
  front: () => F(`<g transform="translate(20 24)"><path class="q-cut" pathLength="1" d="${line(HEART)}" fill="none" stroke="#2a0f1b" stroke-width="5" stroke-linejoin="round" stroke-dasharray="1"/><g class="q-saw">${SAW}</g></g>`),
  async play(c) {
    const { $, leaf, g } = c;
    const u = g.bw / 240;
    const mouths = c.room.querySelectorAll('.q-mouth');
    const saw = $('.q-saw');
    const [hx, hy] = HEART[0];
    let tl = c.tl();
    // цепь прогрызает дверь и ведёт по контуру сердца
    tl.cue(120, () => c.sfx('saw')).cue(1250, () => c.sfx('saw')).cue(2300, () => c.sfx('saw'));
    tl.to(saw, [{ transform: `${T(`${hx}px`, `${hy}px`)} scale(0)`, opacity: 1 }, { transform: `${T(`${hx}px`, `${hy}px`)} scale(1)`, opacity: 1 }], { at: 240, dur: 240, ease: BACK });
    const cut = $('.q-cut');
    const len = cut.getTotalLength();
    const way = seq(47, (i) => { const p = cut.getPointAtLength((len * i) / 46); return [p.x, p.y]; });
    tl.to(saw, way.map(([x, y], i, a) => { const n = a[Math.min(i + 1, a.length - 1)]; const turn = i === a.length - 1 ? 0 : Math.atan2(n[0] - x, 60) * 57; return { transform: `${T(`${x + (i % 2 ? 1.2 : -1.2)}px`, `${y}px`)} scale(1) rotate(${turn.toFixed(1)}deg)`, opacity: 1 }; }), { at: 620, dur: 2350, ease: 'cubic-bezier(.35, .1, .65, .9)' });
    tl.to(cut, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { at: 620, dur: 2350, ease: 'cubic-bezier(.35, .1, .65, .9)' });
    tl.to($('.q-chain'), [{ transform: 'translateX(-1px)' }, { transform: 'translateX(1px)' }], { dur: 50, loop: 62, alt: true, ease: 'linear' });
    tl.to(leaf, seq(30, (i) => ({ transform: `translate(${i % 2 ? 0.7 : -0.7}px, ${i % 3 ? 0.4 : -0.4}px)` })), { at: 300, dur: 2650, ease: 'linear' });
    seq(30, (i) => {
      const p = HEART[Math.min(HEART.length - 1, Math.floor((i / 30) * HEART.length))];
      const s = rnd(4, 9) * u * 1.4;
      const e = el(`<i class="bit" style="width:${s}px;height:${s * 0.6}px;background:${any(['#d9a877', '#c68f60', '#f0d2ae'])}"></i>`);
      c.air.append(e);
      const x = g.ox + p[0] * u;
      const y = g.oy + p[1] * u;
      const dx = rnd(-0.35, 0.35) * g.bw;
      tl.to(e, [{ transform: `${T(`${x}px`, `${y}px`)} rotate(0deg)`, opacity: 0 }, { opacity: 1, offset: 0.05 }, { transform: `${T(`${x + dx * 0.6}px`, `${y - rnd(8, 40) * u}px`)} rotate(200deg)`, offset: 0.25, easing: FALL }, { opacity: 1, offset: 0.9 }, { transform: `${T(`${x + dx}px`, `${g.oy + g.oh + rnd(0, 0.12) * g.bw}px`)} rotate(560deg)`, opacity: 0 }], { at: 640 + i * 78, dur: rnd(800, 1150), ease: OUT });
    });
    tl.to(saw, [{ transform: `${T(`${hx}px`, `${hy}px`)} scale(1)`, opacity: 1 }, { transform: `${T(`${hx}px`, `${hy}px`)} scale(0)`, opacity: 0 }], { at: 3010, dur: 180 });
    await tl.play();
    // сердце выпадает, в дыре видна комната
    const px = (pts, mirror) => pts.map(([x, y]) => `${((mirror ? 200 - x : x) * u).toFixed(1)} ${(y * u).toFixed(1)}`).join('L');
    const [w, h] = [g.ow, g.oh];
    const piece = el(`<div class="q-piece" style="clip-path:path('M${px(HEART)}z');transform-origin:${100 * u}px ${212 * u}px">${leaf.querySelector('.d-face').innerHTML}</div>`);
    leaf.querySelectorAll('.d-face').forEach((f, i) => { f.style.clipPath = `path(evenodd, 'M0 0H${w}V${h}H0zM${px(HEART, i)}z')`; });
    leaf.parentNode.append(piece);
    tl = c.tl();
    tl.cue(60, () => c.sfx('whoosh')).cue(690, () => c.sfx('knock'));
    tl.to(piece, [{ transform: 'translateY(0) rotateX(0deg) scale(1)', easing: FALL }, { transform: `translateY(${8 * u}px) rotateX(-24deg) scale(1.040)`, offset: 0.25, easing: FALL }, { transform: `translateY(${226 * u}px) rotateX(-84deg) scale(1.120)`, offset: 0.72, easing: OUT }, { transform: `translateY(${214 * u}px) rotateX(-76deg) scale(1.120)`, offset: 0.84, easing: FALL }, { transform: `translateY(${226 * u}px) rotateX(-85deg) scale(1.120)` }], { at: 60, dur: 860, ease: 'linear' });
    tl.to(piece, [{ opacity: 1 }, { opacity: 0 }], { at: 2200, dur: 300, ease: 'ease' });
    tl.to($('.q-cut'), [{ opacity: 1 }, { opacity: 0 }], { at: 60, dur: 100 });
    tl.to(mouths, [{ transform: 'scale(0)' }, { transform: 'scale(0)' }], { at: 0, dur: 1900 });
    tl.to($('.q-run'), [{ transform: 'translateY(76px)' }, { transform: 'translateY(0)' }], { at: 560, dur: 460, ease: BACK });
    tl.cue(700, () => c.sfx('hoot'));
    tl.to($('.q-dev'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-7deg)', offset: 0.35 }, { transform: 'rotate(7deg)', offset: 0.75 }, { transform: 'rotate(0deg)' }], { at: 1050, dur: 760, ease: 'ease-in-out' });
    // дверь распахивается, и тут кричат все
    tl.cue(1780, () => c.sfx('latch')).cue(1900, () => c.sfx('creak'));
    swing(tl, leaf, { to: 104, at: 1900, dur: 620, ease: OUT });
    glow(tl, c, 1950, 300);
    tl.cue(2420, () => c.sfx('scream')).cue(3150, () => c.sfx('scream'));
    tl.to(mouths, [{ transform: 'scale(0)' }, { transform: 'scale(1.150)', offset: 0.12 }, { transform: 'scale(1, .85)', offset: 0.3 }, { transform: 'scale(1.100, 1.150)', offset: 0.5 }, { transform: 'scale(1, .9)', offset: 0.75 }, { transform: 'scale(0)' }], { at: 2400, dur: 1700, ease: 'linear' });
    tl.to(c.room.querySelectorAll('.q-c'), [{ transform: 'translate(0, 0)' }, { transform: 'translate(0, -16px)', offset: 0.06 }, ...seq(16, (i) => ({ transform: `translate(${i % 2 ? 1.8 : -1.8}px, ${-6 + (i % 3)}px)`, offset: 0.1 + i * 0.05 })), { transform: 'translate(0, 0)' }], { at: (i) => 2400 + i * 40, dur: 1700, ease: 'linear' });
    tl.to(c.room.querySelectorAll('.q-c .p-eye'), [{ transform: 'scale(1)' }, { transform: 'scale(1.350)', offset: 0.1 }, { transform: 'scale(1.350)', offset: 0.85 }, { transform: 'scale(1)' }], { at: 2400, dur: 1700 });
    shake(tl, c.shaker, { at: 2420, power: 10, dur: 900 });
    seq(14, (i) => {
      const s = rnd(0.13, 0.26) * g.bw;
      const e = el(`<b class="bit yell" style="font-size:${s}px;color:${any(['#b34b6e', '#e35f8a', '#7fc4a8', '#b48fd6', '#c62842'])}">А</b>`);
      c.air.append(e);
      const a = rnd(-Math.PI * 1.05, 0.05);
      const r = rnd(0.5, 0.95) * Math.max(g.W * 0.62, g.bw);
      const [x0, y0] = [g.ox + g.ow * rnd(0.25, 0.7), g.oy + g.oh * 0.66];
      tl.to(e, [{ transform: `${T(`${x0}px`, `${y0}px`)} scale(.2) rotate(0deg)`, opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.65 }, { transform: `${T(`${x0 + Math.cos(a) * r}px`, `${y0 + Math.sin(a) * r}px`)} scale(1.200) rotate(${rnd(-50, 50)}deg)`, opacity: 0 }], { at: 2440 + i * 85, dur: 1150 });
    });
    // дьявол кричит вместе с ними и убегает
    tl.to($('.q-dev'), [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-26px) scale(.96, 1.080)', offset: 0.3 }, { transform: 'translateY(0) scale(1)' }], { at: 2620, dur: 420 });
    tl.to($('.q-run'), [{ transform: 'translate(0, 0) rotate(0deg)' }, { transform: 'translate(-14px, 0) rotate(-5deg)', offset: 0.18 }, { transform: 'translate(260px, 8px) rotate(14deg)' }], { at: 3300, dur: 620, ease: 'cubic-bezier(.5, 0, .9, .8)' });
    seq(5, (i) => tl.cue(3400 + i * 90, () => c.sfx('step')));
    tl.to($('.q-mir'), [{ transform: 'scale(1)' }, { transform: 'scale(1.060)', offset: 0.4 }, { transform: 'scale(1)' }], { at: 4000, dur: 460 });
    tl.cue(4000, () => c.sfx('shine'));
    tl.to(c.room.querySelectorAll('.q-bulb'), [{ fill: '#fff3c9' }, { fill: '#ffc65c' }], { at: (i) => 2000 + (i % 2) * 260, dur: 260, loop: Infinity, alt: true, ease: 'steps(1)' });
    await tl.play();
    const idle = c.tl();
    blink(idle, c.room.querySelectorAll('.q-c .p-eye'), 500);
    sway(idle, c.room.querySelectorAll('.q-c .p-tail'), -5, 8, 900);
    idle.play();
  },
};

// ───────── 13. капитан Леви ─────────

const WINGS = `<g><path d="M-1 12C-14 10-20 0-20-14c5 5 9 6 13 6-3-4-4-8-4-12 5 6 9 10 10 16z" fill="#fff"/><path d="M1 12c13-2 19-12 19-26-5 5-9 6-13 6 3-4 4-8 4-12C6-14 2-10 1-4z" fill="#5d7fb5"/></g>`;
const LOCKS = '<path d="M22 45C18 14 38-1 60-1s42 15 38 46c-5-5-8-11-9-18-4 6-9 9-15 10 2-5 2-9 1-13-4 8-11 13-20 15 2-5 2-8 1-12-5 8-11 12-18 13-1-3-1-6 0-9-5 4-8 9-16 14z" fill="#1d1a24"/><path d="M34 14C42 6 52 4 62 5" stroke="#5b5669" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M33 37.500h22v7c-7-3-15-3-22-1zM87 37.500H65v7c7-3 15-3 22-1z" fill="#8f8a9c"/><path d="M34 36l20 4M86 36l-20 4" stroke="#1d1a24" stroke-width="3.400" stroke-linecap="round"/>';
const CLOAK = '<path d="M20 154c-3-42 8-80 40-80s43 38 40 80z" fill="#4c7a5c"/><path d="M60 76c-9 0-16 3-22 8l22 26 22-26c-6-5-13-8-22-8z" fill="#fffdf7"/><path d="M51 84l9 6 9-6 3 9-12 24-12-24z" fill="#fff" stroke="#d9d2c4" stroke-width="1.500"/><path d="M38 84l22 27v43M82 84l-22 27" fill="none" stroke="#365a44" stroke-width="2.500"/>';
const levi = {
  name: 'Леви', line: 'Крайняя необходимость, статья 39. Капитан Леви уже пьёт чай',
  icon: () => `<g transform="translate(5 8) scale(.75)">${fur(catFace(LOCKS), '#8f8a9c')}</g>`,
  room: (t) => {
    const w = 36, h = 64, gap = 15, x = 30, y = 166;
    const cuts = `+${t}`.split('').map((ch, i) => STROKES[ch].map((ln) => { const d = `M${ln.map(([a, b]) => `${(x + i * (w + gap) + a * w).toFixed(1)} ${(y + b * h).toFixed(1)}`).join('L')}`; return `<path class="v-cut" pathLength="1" d="${d}" stroke="#57493f" stroke-width="13"/><path class="v-cut" pathLength="1" d="${d}" stroke="#fff6df" stroke-width="7.500"/>`; }).join('')).join('');
    return R(`<defs><linearGradient id="v-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb6d6"/><stop offset="1" stop-color="#f6e6c8"/></linearGradient></defs><rect width="200" height="436" fill="url(#v-sky)"/>
    <g fill="#fff" opacity=".85"><path class="v-cl" d="M-6 52c0-9 12-12 18-5 5-12 24-10 25 3 12-1 15 14 3 15H0c-9 0-12-9-6-13z"/><path class="v-cl" d="M150 34c0-8 10-10 15-4 4-10 20-9 21 2 10-1 13 12 2 13h-34c-8 0-10-8-4-11z"/></g>
    <g class="v-titan"><g transform="translate(14 18) scale(2.900)">${mouse().replace('fill="#c6b1ba"', 'fill="#d98873"').replaceAll('fill="#b9a3ad"', 'fill="#c0705e"').replaceAll('fill="#f0b3c3"', 'fill="#8f3f3a"')}<g fill="none" stroke="#a8493f" stroke-width="1.300" stroke-linecap="round" opacity=".8"><path d="M17 15q4-4 9-4M43 15q-4-4-9-4M16 22q-1 5 3 8M44 22q1 5-3 8M27 12q3 2 6 0"/></g><path d="M23 30.500h14v3.400H23z" fill="#fff" stroke="#8f3f3a" stroke-width=".8"/><path d="M26 30.500v3.400M30 30.500v3.400M34 30.500v3.400" stroke="#8f3f3a" stroke-width=".6"/></g><g class="v-drop"><path d="M139 50c7 10 9 14 9 19a9 9 0 0 1-18 0c0-5 2-9 9-19z" fill="#9fd8ec" stroke="#fff" stroke-width="2"/></g></g>
    <g class="v-steam" fill="#fff">${[[34, 96, 16], [64, 74, 12], [140, 78, 13], [168, 100, 17], [100, 60, 11]].map(([a, b, r]) => `<circle class="v-st" style="transform-box:fill-box;transform-origin:50% 50%" cx="${a}" cy="${b}" r="${r}" opacity=".7"/>`).join('')}</g>
    <rect y="136" width="200" height="300" fill="#cbb79c"/><rect y="130" width="200" height="14" fill="#dccbb2"/><path d="M0 144h200" stroke="#a08c74" stroke-width="2.500"/><g stroke="#b29d83" stroke-width="1.800">${seq(8, (r) => `<path d="M0 ${172 + r * 28}h200"/>${seq(5, (i) => `<path d="M${i * 48 + (r % 2 ? 24 : 4)} ${144 + r * 28}v28"/>`).join('')}`).join('')}</g>
    <g class="v-hands" fill="#d98873" stroke="#a8493f" stroke-width="2">${[14, 28, 42, 146, 160, 174].map((a) => `<rect x="${a}" y="118" width="13" height="38" rx="6.500"/>`).join('')}</g>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">${cuts}</g>
    <path d="M-10 398L44 352l60 46z" fill="#b5553f"/><path d="M96 398l56-52 60 52z" fill="#c4674e"/><rect y="394" width="200" height="42" fill="#e8d3b4"/><path d="M-10 398h220" stroke="#8f3f2e" stroke-width="5"/><g stroke="#8f3f2e" stroke-width="1.500" opacity=".6"><path d="M12 380h50M28 366h34M116 380h72M132 366h42"/></g>
    <g class="v-levi"><g transform="translate(96 252) scale(.92)"><g class="v-blades" stroke-linecap="round"><path d="M22 128L-26 78M98 128l30-54" stroke="#dfe8ee" stroke-width="6"/><path d="M22 128L-26 78M98 128l30-54" stroke="#9fb1bd" stroke-width="1.500"/></g>${fur(cat({ hat: LOCKS, front: `${CLOAK}<g transform="translate(37 128) scale(.62)">${WINGS}</g><g class="v-tea"><path d="M66 122h28c0 16-5 22-14 22s-14-6-14-22z" fill="#fff" stroke="#d5c9b8" stroke-width="1.500"/><path d="M68 125h24" stroke="#a5623a" stroke-width="3.500"/><path d="M93 126c9-1 9 11-1 11" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="80" cy="119" rx="13" ry="6.500" fill="#8f8a9c"/><path class="v-warm" d="M76 110c-4-6 4-8 0-15M85 110c-4-6 4-8 0-15" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/></g>` }), '#8f8a9c')}</g></g>`);
  },
  async play(c) {
    const { $, leaf, g } = c;
    const { W, H, ox, oy, ow, oh, bw } = g;
    const face = leaf.querySelector('.d-face').innerHTML;
    const cut = ['0 0, 100% 0, 100% 20%, 59% 44.6%, 0 8%', '100% 20%, 100% 70%, 59% 44.6%', '100% 70%, 100% 100%, 0 100%, 0 80%, 59% 44.6%', '0 8%, 59% 44.6%, 0 80%'];
    const parts = cut.map((p) => el(`<div class="q-piece" style="clip-path:polygon(${p})">${face}</div>`));
    const sky = el(`<svg class="full" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g fill="none" stroke="#3c3f45" stroke-width="2.600"><path class="v-rope" pathLength="1" d="M${W * 0.06} ${H}L${ox + ow * 0.04} ${oy - bw * 0.05}"/><path class="v-rope" pathLength="1" d="M${W * 0.94} ${H}L${ox + ow * 0.96} ${oy - bw * 0.05}"/></g>
      <g fill="#fff"><path class="v-sl" d="M${ox - ow * 0.3} ${oy - oh * 0.105}Q${ox + ow * 0.52} ${oy + oh * 0.36} ${ox + ow * 1.3} ${oy + oh * 0.886}Q${ox + ow * 0.48} ${oy + oh * 0.42} ${ox - ow * 0.3} ${oy - oh * 0.105}z"/><path class="v-sl" d="M${ox + ow * 1.3} ${oy + oh * 0.02}Q${ox + ow * 0.52} ${oy + oh * 0.46} ${ox - ow * 0.3} ${oy + oh * 0.98}Q${ox + ow * 0.48} ${oy + oh * 0.52} ${ox + ow * 1.3} ${oy + oh * 0.02}z"/></g></svg>`);
    c.air.append(sky);
    parts.forEach((p) => { p.style.visibility = 'hidden'; });
    leaf.parentNode.append(...parts);
    const fly = el(`<div class="bit v-fly" style="width:${bw * 0.42}px"><svg viewBox="-40 -30 200 190" aria-hidden="true"><g stroke-linecap="round"><path d="M22 92L-32 48M98 92l54-44" stroke="#dfe8ee" stroke-width="7"/><path d="M22 92L-32 48M98 92l54-44" stroke="#8c9da8" stroke-width="1.500"/></g><path d="M32 30C24 16 26 4 30 0l20 18zM88 30c8-14 6-26 2-30L70 18z" fill="#8f8a9c"/><circle cx="60" cy="38" r="32" fill="#1d1a24"/><path d="M60 58c-34 4-48 38-56 92l28-10 14 14 14-14 14 14 14-14 28 10c-8-54-22-88-56-92z" fill="#4c7a5c"/><path d="M40 80c-8 20-12 40-14 58M80 80c8 20 12 40 14 58" stroke="#365a44" stroke-width="3" fill="none"/><g transform="translate(60 98) scale(1.200)">${WINGS}</g></svg></div>`);
    c.air.append(fly);
    const ropes = sky.querySelectorAll('.v-rope');
    const cuts = sky.querySelectorAll('.v-sl');
    const fw = bw * 0.42;
    const pos = (x, y, k, r) => `${T(`${x - fw / 2}px`, `${y - fw / 2}px`)} scale(${k}) rotate(${r}deg)`;
    let tl = c.tl();
    // тросы впиваются в косяк, потом два удара
    tl.to(ropes, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { at: (i) => 120 + i * 130, dur: 190, ease: 'linear' });
    tl.cue(120, () => c.sfx('gas')).cue(310, () => c.sfx('knock')).cue(440, () => c.sfx('knock'));
    shake(tl, c.big, { at: 310, power: 3, dur: 260 });
    tl.cue(700, () => c.sfx('gas'));
    tl.to(fly, [{ transform: pos(W * 0.1, H + fw, 2.6, 30) }, { transform: pos(ox - ow * 0.1, oy + oh * 0.02, 1, -30) }], { at: 700, dur: 420, ease: 'cubic-bezier(.2, .6, .5, 1)' });
    tl.to(fly, [{ transform: pos(ox - ow * 0.1, oy + oh * 0.02, 1, -30) }, { transform: pos(ox + ow * 1.15, oy + oh * 0.8, 1.25, 690) }], { at: 1120, dur: 300, ease: 'linear' });
    tl.to(fly, [{ transform: pos(ox + ow * 1.15, oy + oh * 0.8, 1.25, 690) }, { transform: pos(ox + ow * 1.2, oy + oh * 0.05, 1, 750) }], { at: 1420, dur: 300, ease: OUT });
    tl.to(fly, [{ transform: pos(ox + ow * 1.2, oy + oh * 0.05, 1, 750) }, { transform: pos(ox - ow * 0.2, oy + oh * 0.9, 1.3, 30) }], { at: 1720, dur: 280, ease: 'linear' });
    tl.to(fly, [{ transform: pos(ox - ow * 0.2, oy + oh * 0.9, 1.3, 30) }, { transform: pos(-fw * 2, -fw, 1.8, -50) }], { at: 2000, dur: 420, ease: 'cubic-bezier(.4, 0, .8, .7)' });
    [1160, 1760].forEach((t, i) => {
      tl.to(cuts[i], [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.4 }, { opacity: 0 }], { at: t, dur: 420, ease: 'linear' });
      tl.cue(t, () => c.sfx('slash'));
    });
    tl.to(ropes, [{ opacity: 1 }, { opacity: 0 }], { at: 2060, dur: 160 });
    // мгновение тишины, и дверь разъезжается на четыре куска
    tl.cue(2380, () => { leaf.style.visibility = 'hidden'; parts.forEach((p) => { p.style.visibility = ''; }); });
    [[-0.04, -0.02, -5], [0.05, 0.02, 7], [0.02, 0.03, -3], [-0.06, 0.01, 6]].forEach(([dx, dy, r], i) => {
      tl.to(parts[i], [{ transform: 'translate(0, 0) rotate(0deg)', easing: OUT }, { transform: `translate(${dx * ow}px, ${dy * ow}px) rotate(${r * 0.3}deg)`, offset: 0.3, easing: FALL }, { transform: `translate(${dx * ow * 5}px, ${(1.05 - i * 0.05) * oh}px) rotate(${r * 7}deg)` }], { at: 2400 + i * 50, dur: 1000, ease: 'linear' });
      tl.to(parts[i], [{ opacity: 1 }, { opacity: 0 }], { at: 3080 + i * 50, dur: 260, ease: 'ease' });
    });
    tl.cue(3080, () => c.sfx('boom'));
    shake(tl, c.shaker, { at: 3080, power: 9 });
    c.dust(tl, 3060, 12, 0.24);
    glow(tl, c, 2500, 400);
    // из-за стены поднимается титан
    const hide = 'translateY(150px)';
    tl.to([$('.v-titan')], [{ transform: hide }, { transform: 'translateY(0)' }], { at: 3500, dur: 1300, ease: 'cubic-bezier(.3, 0, .2, 1)' });
    tl.to($('.v-hands'), [{ transform: 'translateY(46px)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'translateY(0)', opacity: 1 }], { at: 4180, dur: 360, ease: BACK });
    tl.cue(3500, () => c.sfx('thunder')).cue(4200, () => c.sfx('boom'));
    shake(tl, c.shaker, { at: 4200, power: 7 });
    tl.to(c.room.querySelectorAll('.v-st'), [{ transform: 'translateY(20px) scale(.3)', opacity: 0 }, { opacity: 0.8, offset: 0.3 }, { transform: 'translateY(-46px) scale(2)', opacity: 0 }], { at: (i) => 3700 + i * 130, dur: 1500 });
    tl.to($('.v-drop'), [{ opacity: 0 }, { opacity: 0 }], { at: 0, dur: 5000 });
    tl.to($('.v-tea'), [{ opacity: 0 }, { opacity: 0 }], { at: 0, dur: 5000 });
    // Леви приземляется на крышу и вырезает на стене время
    tl.cue(4750, () => c.sfx('gas'));
    tl.to($('.v-levi'), [{ transform: 'translate(-230px, -250px) rotate(-40deg)' }, { transform: 'translate(0, 0) rotate(0deg)' }], { at: 4750, dur: 460, ease: 'cubic-bezier(.3, .3, .4, 1)' });
    tl.cue(5190, () => c.sfx('step'));
    const lines = [...c.room.querySelectorAll('.v-cut')];
    lines.forEach((n, i) => tl.to(n, [{ strokeDashoffset: 1, opacity: 0 }, { opacity: 1, offset: 0.05 }, { strokeDashoffset: 0, opacity: 1 }], { at: 5350 + Math.floor(i / 2) * 190, dur: 200, ease: 'linear' }));
    seq(lines.length / 2, (i) => tl.cue(5350 + i * 190, () => c.sfx('slash')));
    const done = 5350 + (lines.length / 2) * 190 + 160;
    tl.to($('.v-drop'), [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'translateY(0)' }], { at: done, dur: 260 });
    blink(tl, c.room.querySelectorAll('.v-levi .p-eye'), done + 200);
    tl.to($('.v-blades'), [{ opacity: 1 }, { opacity: 0 }], { at: done + 250, dur: 160 });
    popIn(tl, $('.v-tea'), done + 380, 420);
    await tl.play();
    const idle = c.tl();
    idle.to($('.v-warm'), [{ transform: 'translateY(4px)', opacity: 0 }, { opacity: 0.9, offset: 0.4 }, { transform: 'translateY(-7px)', opacity: 0 }], { dur: 2200, loop: Infinity, ease: 'linear' });
    bob(idle, $('.v-titan'), 2, 1900);
    sway(idle, $('.v-levi .p-tail'), -5, 7, 1200);
    idle.play();
  },
};

// ───────── 14. GTA ─────────

const frond = (r, k = 1) => `<path d="M0 0C12-17 34-19 52 5 36-5 16-4 0 0z" transform="translate(9 -104) rotate(${r}) scale(${k})"/>`;
const palm = (c = '#3a1747') => `<g fill="${c}"><path d="M-5 0C2-34 0-70 7-104h5C8-70 9-34 6 0z"/>${frond(-14)}${frond(26, 0.9)}${frond(-52, 0.9)}<g transform="translate(18 0) scale(-1 1)">${frond(-14)}${frond(26, 0.9)}${frond(-52, 0.9)}</g></g>`;
const SHADES = '<path d="M31 40h25v5c0 9-5 13-12 13s-13-4-13-13zM64 40h25v5c0 9-6 13-13 13s-12-4-12-13z" fill="#1d0f26"/><path d="M54 43h12" stroke="#1d0f26" stroke-width="4"/><path d="M36 44l8 9M69 44l8 9" stroke="#ff8fc0" stroke-width="3" stroke-linecap="round" opacity=".8"/>';
const CAR = `<ellipse cx="70" cy="93" rx="76" ry="7" fill="#1d0f26" opacity=".45"/><rect x="12" y="74" width="24" height="20" rx="5" fill="#1d0f26"/><rect x="104" y="74" width="24" height="20" rx="5" fill="#1d0f26"/><path d="M28 40L42 10h56l14 30z" fill="#ff4f9b"/><path d="M34 40L46 14h48l12 26z" fill="#7a2c6a"/>
  <g transform="translate(27 -11) scale(.4)">${catFace(SHADES)}</g><g transform="translate(66 -11) scale(.4)">${fur(catFace(SHADES), '#d98a4e')}</g><path d="M34 40L46 14h48l12 26z" fill="#bfe9f2" opacity=".28"/><path d="M52 38l12-22h8L60 38z" fill="#fff" opacity=".4"/>
  <path d="M4 64c0-17 10-25 28-26h76c18 1 28 9 28 26v18c0 4-3 6-7 6H11c-4 0-7-2-7-6z" fill="#ff5fa2"/><path d="M32 38h76c18 1 28 9 28 26-30-9-102-9-132 0 0-17 10-25 28-26z" fill="#ff86bb"/><rect x="42" y="58" width="56" height="13" rx="6" fill="#3a1747"/><g stroke="#ff86bb" stroke-width="1.600">${[52, 61, 70, 79, 88].map((x) => `<path d="M${x} 59v11"/>`).join('')}</g><circle cx="22" cy="63" r="10" fill="#fff6d0"/><circle cx="118" cy="63" r="10" fill="#fff6d0"/><circle cx="22" cy="63" r="10" fill="none" stroke="#fff" stroke-width="2.500"/><circle cx="118" cy="63" r="10" fill="none" stroke="#fff" stroke-width="2.500"/>
  <rect x="0" y="77" width="140" height="10" rx="5" fill="#f1eef5"/><rect x="47" y="73" width="46" height="16" rx="3" fill="#fff" stroke="#3a1747" stroke-width="1.500"/><text x="70" y="85" text-anchor="middle" font-size="11.500" font-weight="700" fill="#3a1747">ст. 166</text>`;
const COP = `<rect x="16" y="50" width="16" height="14" rx="3" fill="#1d0f26"/><rect x="68" y="50" width="16" height="14" rx="3" fill="#1d0f26"/><path d="M20 28l8-18h44l8 18z" fill="#2c3f73"/><path d="M8 44c0-11 7-16 18-16h48c11 0 18 5 18 16v12H8z" fill="#f4f4fa"/><path d="M8 44h84v5H8z" fill="#2c57b8"/><circle cx="19" cy="42" r="6" fill="#fff6d0"/><circle cx="81" cy="42" r="6" fill="#fff6d0"/><rect class="g-red" x="32" y="3" width="17" height="7" rx="3" fill="#ff3b4e"/><rect class="g-blue" x="51" y="3" width="17" height="7" rx="3" fill="#3f7bff"/>`;
const gta = {
  name: 'GTA', line: 'Угон, статья 166. Зато миссия выполнена',
  icon: () => `<defs><linearGradient id="g-ic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a2c86"/><stop offset=".6" stop-color="#f0508e"/><stop offset="1" stop-color="#ffa35c"/></linearGradient></defs><circle cx="50" cy="50" r="42" fill="url(#g-ic)"/><circle cx="50" cy="64" r="17" fill="#ffe08a"/><path d="M12 68h76a42 42 0 0 1-76 0z" fill="#3a1747"/><g transform="translate(26 78) scale(.56)">${palm()}</g><g transform="translate(66 80) scale(.44)">${palm()}</g>`,
  room: (t) => R(`<defs><linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a80"/><stop offset=".45" stop-color="#e2498d"/><stop offset=".85" stop-color="#ff9a56"/><stop offset="1" stop-color="#ffd37a"/></linearGradient><linearGradient id="g-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a3a72"/><stop offset="1" stop-color="#43254f"/></linearGradient></defs>
    <rect width="200" height="240" fill="url(#g-sky)"/><circle cx="100" cy="204" r="46" fill="#ffe08a"/><g fill="#f97a6b"><rect x="50" y="206" width="100" height="3"/><rect x="50" y="216" width="100" height="5"/><rect x="50" y="227" width="100" height="7"/></g>
    <g fill="#8a2f72">${[[0, 34, 12], [14, 50, 14], [30, 26, 10], [146, 30, 12], [160, 56, 13], [175, 40, 12], [188, 24, 14]].map(([x, h, w]) => `<rect x="${x}" y="${236 - h}" width="${w}" height="${h}"/>`).join('')}</g><g fill="#ffd37a">${seq(22, (i) => { const [x, h] = [[2, 34], [17, 50], [150, 30], [163, 56], [178, 40]][i % 5]; return `<rect x="${x + (i % 2) * 5}" y="${236 - h + 6 + (Math.floor(i / 5) * 8) % (h - 8)}" width="2.600" height="3"/>`; }).join('')}</g>
    <rect y="236" width="200" height="200" fill="#e8788c"/><rect y="236" width="200" height="10" fill="#6fc3cf"/><path d="M92 236h16l150 200H-58z" fill="url(#g-road)"/><path d="M92 236L-58 436M108 236l150 200" stroke="#ffd9c0" stroke-width="3"/>
    <g transform="translate(22 262) scale(.52)">${palm('#5a1f5c')}</g><g transform="translate(176 264) scale(.56)">${palm('#5a1f5c')}</g><g transform="translate(60 246) scale(.24)">${palm('#7a2a68')}</g><g transform="translate(142 246) scale(.24)">${palm('#7a2a68')}</g>
    ${seq(4, () => '<path class="g-dash" style="transform-origin:100px 236px" d="M96 300h8l5 46H91z" fill="#ffe9d6" opacity="0"/>').join('')}
    ${seq(6, (i) => `<g class="g-side" style="transform-origin:100px 236px" opacity="0"><g transform="translate(${i % 2 ? 212 : -12} 356) scale(1.150)">${palm()}</g></g>`).join('')}
    <g class="g-cop" style="transform-origin:100px 236px"><g transform="translate(-4 262)">${COP}</g></g><g class="g-cop" style="transform-origin:100px 236px"><g transform="translate(106 262)">${COP}</g></g>
    <g class="g-car" style="transform-origin:100px 236px"><g class="g-drift" style="transform-origin:100px 380px"><g transform="translate(16 274) scale(1.200)">${CAR}</g></g></g>
    <g class="g-stars">${seq(5, (i) => `<g transform="translate(${42 + i * 29} 30)"><path class="g-star" d="M0-12l3.500 8.200 8.900.7-6.800 5.800 2.100 8.700L0 6.700l-7.700 4.700 2.100-8.700-6.800-5.800 8.900-.7z" fill="#fff" stroke="#3a1747" stroke-width="1.500"/></g>`).join('')}</g>
    <g class="g-done"><rect y="92" width="200" height="136" fill="#170a20" opacity=".74"/><path d="M0 92h200M0 228h200" stroke="#ffc65c" stroke-width="2.500"/><text x="100" y="122" text-anchor="middle" font-size="16.500" font-weight="700" fill="#ffc65c">МИССИЯ ВЫПОЛНЕНА</text>${num(97, 182, t, 62, '#fff')}<text x="100" y="211" text-anchor="middle" font-size="15" font-weight="700" fill="#8fe3a0">Уважение +</text></g>
    <g class="g-croc"><path d="M0 24c-14-2-24 2-34 12 14-2 24 0 34 2z" fill="#4f8a55"/><path d="M0 20c14-10 40-10 56-4l34 2c6 1 6 9 0 10l-38 4c-18 6-38 6-52 2z" fill="#6aa86c"/><path d="M8 15l5-6 5 5 5-6 5 5 5-6 5 6 5-4 4 6z" fill="#4f8a55"/><path d="M54 27l34-3" stroke="#fff" stroke-width="2.500" stroke-dasharray="3 3"/><rect x="50" y="11" width="17" height="7" rx="3" fill="#1d0f26"/><path class="g-leg" d="M14 32l-4 9M42 32l4 9" stroke="#4f8a55" stroke-width="6" stroke-linecap="round"/></g>`),
  async play(c) {
    const { $, leaf, g } = c;
    c.big.classList.add('out');
    const lost = el('<div class="cover lost"><b>Потрачено</b></div>');
    const sirens = [cover(c, 'siren'), cover(c, 'siren blue')];
    c.air.append(lost);
    // пока дверь не открылась, на дороге пусто
    const later = c.room.querySelectorAll('.g-car, .g-cop, .g-stars, .g-done, .g-croc');
    later.forEach((n) => { n.style.visibility = 'hidden'; });
    let tl = c.tl();
    tl.cue(80, () => c.sfx('engine'));
    tl.to(leaf, seq(14, (i) => ({ transform: `translateX(${i % 2 ? 1 : -1}px)` })), { at: 100, dur: 700, ease: 'linear' });
    // дверь прилетает прямо в тебя
    tl.cue(860, () => { c.sfx('boom'); });
    tl.to(leaf, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-132deg)', offset: 0.6 }, { transform: 'rotateY(-120deg)' }], { at: 840, dur: 620, ease: OUT });
    shake(tl, c.shaker, { at: 880, power: 16, dur: 520 });
    glow(tl, c, 900, 200);
    tl.to(c.shaker, [{ filter: 'grayscale(0) brightness(1)' }, { filter: 'grayscale(1) brightness(.72)' }], { at: 980, dur: 240, ease: 'linear' });
    tl.cue(1080, () => c.sfx('drone'));
    tl.to(lost, [{ opacity: 0 }, { opacity: 1 }], { at: 1080, dur: 160, ease: 'linear' });
    tl.to(lost.firstElementChild, [{ transform: 'scale(1.350)' }, { transform: 'scale(1)' }], { at: 1080, dur: 1500, ease: OUT });
    tl.to(lost, [{ opacity: 1 }, { opacity: 0 }], { at: 2560, dur: 200, ease: 'linear' });
    tl.to(c.shaker, [{ filter: 'grayscale(1) brightness(.72)' }, { filter: 'grayscale(0) brightness(1)' }], { at: 2600, dur: 320, ease: 'linear' });
    await tl.play();
    later.forEach((n) => { n.style.visibility = ''; });
    $('.g-done').style.transformOrigin = '100px 160px';
    tl = c.tl();
    // погоня
    const stop = 3300;
    tl.cue(0, () => c.sfx('engine')).cue(500, () => c.sfx('siren')).cue(1500, () => c.sfx('siren'));
    tl.to(c.room.querySelectorAll('.g-side'), [{ transform: 'scale(.12)', opacity: 0 }, { opacity: 1, offset: 0.15 }, { transform: 'scale(3)', opacity: 1 }], { at: (i) => i * 180, dur: 1080, loop: 3, ease: 'cubic-bezier(.7, 0, 1, .7)' });
    tl.to(c.room.querySelectorAll('.g-dash'), [{ transform: 'scale(.05)', opacity: 0 }, { opacity: 1, offset: 0.1 }, { transform: 'scale(3.600)', opacity: 1 }], { at: (i) => i * 175, dur: 700, loop: 5, ease: 'cubic-bezier(.6, 0, 1, .7)' });
    tl.to($('.g-car'), [{ transform: 'translateX(0) scale(.03)' }, { transform: 'translateX(-22px) scale(.3)', offset: 0.3 }, { transform: 'translateX(26px) scale(.55)', offset: 0.58 }, { transform: 'translateX(-16px) scale(.8)', offset: 0.82 }, { transform: 'translateX(0) scale(1)' }], { dur: stop, ease: 'ease-in-out' });
    tl.to($('.g-drift'), [{ transform: 'rotate(0deg) skewX(0deg)' }, { transform: 'rotate(-5deg) skewX(-5deg)', offset: 0.35 }, { transform: 'rotate(5deg) skewX(5deg)', offset: 0.65 }, { transform: 'rotate(-3deg) skewX(-3deg)', offset: 0.86 }, { transform: 'rotate(0deg) skewX(0deg)' }], { dur: stop, ease: 'ease-in-out' });
    tl.cue(stop - 380, () => c.sfx('skid'));
    const cops = c.room.querySelectorAll('.g-cop');
    tl.to(cops, [{ transform: 'scale(.02)' }, { transform: 'scale(.62)' }], { at: (i) => 700 + i * 240, dur: 2300, ease: 'ease-in-out' });
    tl.to(c.room.querySelectorAll('.g-star'), [{ opacity: 0, transform: 'scale(2.400)' }, { opacity: 1, transform: 'scale(1)' }], { at: (i) => 600 + i * 420, dur: 260, ease: BACK });
    seq(5, (i) => tl.cue(600 + i * 420, () => c.sfx('beep')));
    tl.to(sirens, [{ opacity: 0 }, { opacity: 0.85, offset: 0.5 }, { opacity: 0 }], { at: (i) => 900 + i * 330, dur: 660, loop: 4, ease: 'ease-in-out' });
    tl.to(c.room.querySelectorAll('.g-red'), [{ opacity: 1 }, { opacity: 0.25 }], { dur: 330, loop: 14, alt: true, ease: 'steps(1)' });
    tl.to(c.room.querySelectorAll('.g-blue'), [{ opacity: 0.25 }, { opacity: 1 }], { dur: 330, loop: 14, alt: true, ease: 'steps(1)' });
    // звёзды гаснут, полиция отстаёт
    tl.to(c.room.querySelectorAll('.g-star'), [{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0 }], { at: stop + 250, dur: 700, ease: 'steps(1)' });
    tl.to(cops, [{ transform: 'scale(.62)' }, { transform: 'scale(0)' }], { at: stop + 300, dur: 800, ease: INOUT });
    tl.to($('.g-done'), [{ transform: 'scaleY(0)', opacity: 0 }, { transform: 'scaleY(1)', opacity: 1 }], { at: stop + 850, dur: 380 });
    tl.cue(stop + 850, () => c.sfx('mission'));
    confetti(tl, c, stop + 950, 22);
    seq(16, (i) => {
      const w = rnd(34, 58);
      const e = el(`<svg class="bit" viewBox="0 0 60 30" style="width:${w}px;height:${w / 2}px"><rect x="1" y="1" width="58" height="28" rx="3" fill="#a9d9a6" stroke="#5d9a63" stroke-width="2"/><circle cx="30" cy="15" r="9" fill="#d9f0d4"/><text x="30" y="20.500" text-anchor="middle" font-size="15" font-weight="700" fill="#3f7a48">§</text></svg>`);
      c.air.append(e);
      const x = rnd(0.02, 0.9) * g.W;
      const ax = `rotate3d(${rnd(0.4, 1).toFixed(2)}, ${rnd(-1, 1).toFixed(2)}, .3, `;
      tl.to(e, [{ transform: `${T(`${x}px`, '-60px')} ${ax}0deg)` }, { transform: `${T(`${x + rnd(-60, 60)}px`, `${g.H + 60}px`)} ${ax}${rnd(500, 1100)}deg)` }], { at: stop + 900 + i * 90, dur: rnd(2200, 3200), ease: 'linear' });
    });
    tl.to($('.g-croc'), [{ transform: 'translate(-110px, 384px)' }, { transform: 'translate(230px, 384px)' }], { at: stop + 1100, dur: 5200, ease: 'linear' });
    tl.to($('.g-leg'), [{ transform: 'translateX(-2px)' }, { transform: 'translateX(3px)' }], { at: stop + 1100, dur: 170, loop: 30, alt: true, ease: 'ease-in-out' });
    // крокодил дойдёт сам
    await Promise.race([tl.play(), c.wait(calm() ? 200 : stop + 2500)]);
  },
};

export const SCENE_2 = { uzhas, kriki, levi, gta };
