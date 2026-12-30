// Сюрпризы с отсылками, часть вторая: юристы и Япония.

import { TIMES } from './timer.js';
import { cat, catFace, mouse, num } from './doors-art.js';
import { OUT, INOUT, BACK, FALL, rnd, any, el, calm } from './stage.js';
import { R, F, at, T, seq, swing, shake, glow, blink, sway, bob, popIn, confetti, spark } from './doors-moves.js';
import { fur } from './doors-scenes-2.js';

// ───────── 15. форс-мажоры ─────────

const PIX = { '+': '000010111010000', 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 9: '111101111001111' };
const SUITED = fur(cat({
  hat: '<g fill="#fff" fill-opacity=".18" stroke="#2a0f1b" stroke-width="3"><circle cx="44" cy="45.500" r="12.500"/><circle cx="76" cy="45.500" r="12.500"/></g><path d="M56.500 44q3.500-3 7 0M31 42l-7-4M89 42l7-4" fill="none" stroke="#2a0f1b" stroke-width="3" stroke-linecap="round"/>',
  front: '<path d="M21 156c-4-44 10-78 39-78s43 34 39 78z" fill="#2f3d66"/><path d="M60 80l-16 5 16 46 16-46z" fill="#fff"/><path d="M55 85h10l3 6-4 5 5 24-9 10-9-10 5-24-4-5z" fill="#b34b6e"/><path d="M53 104l12-7M52 114l15-9M55 122l11-7" stroke="#fff" stroke-width="1.800" opacity=".6"/><path d="M45 83L31 97l13 7-5 8 21 25zM75 83l14 14-13 7 5 8-21 25z" fill="#435589"/><path d="M78 122h13v-6l-4 3-3-6-4 4z" fill="#fff"/><path d="M77 122h15" stroke="#1d2745" stroke-width="2"/><circle cx="60" cy="144" r="2.400" fill="#c9d0e6"/>',
}), '#5a4a55');
const NAME = 'M36 296c8-32 24-46 24-24 0 18-14 30-9 13 5-18 20-24 19-8 0 9 7 8 13-6 5-11 11-9 10 1 0 9 8 8 14-4 7-13 11-3 13 1 4 8 20 3 40-22';
const dogovor = {
  name: 'Форс-мажоры', line: 'Сделка закрыта. Кот обязан не мешать',
  icon: () => '<circle cx="50" cy="50" r="42" fill="#2f3d66"/><path d="M50 14L30 22l20 58 20-58z" fill="#fff"/><path d="M44 20h12l4 8-5 6 7 32-12 14-12-14 7-32-5-6z" fill="#b34b6e"/><path d="M30 20L13 40l18 9-7 11 26 32zM70 20l17 20-18 9 7 11-26 32z" fill="#435589"/>',
  room: (t) => {
    const lit = new Set();
    `+${t}`.split('').forEach((ch, n) => [...PIX[ch]].forEach((v, i) => { if (v === '1') lit.add(`${n * 4 + (i % 3)}:${1 + Math.floor(i / 3)}`); }));
    const win = seq(12, (r) => seq(11, (k) => `<rect x="${(29.500 + k * 13).toFixed(1)}" y="${84 + r * 20}" width="10.500" height="15" rx="1" fill="${r > 5 && (r * 7 + k * 5) % 6 === 0 ? '#c99a5e' : '#2b3566'}"/>`).join('')).join('');
    const on = [...lit].map((s) => { const [k, r] = s.split(':'); return `<rect class="y-lit" x="${(29.500 + k * 13).toFixed(1)}" y="${84 + r * 20}" width="10.500" height="15" rx="1" fill="#ffd97a"/>`; }).join('');
    return R(`<defs><linearGradient id="y-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2350"/><stop offset=".55" stop-color="#6a4a86"/><stop offset="1" stop-color="#e58a86"/></linearGradient></defs><rect width="200" height="436" fill="url(#y-sky)"/><circle cx="176" cy="36" r="13" fill="#fff3d6"/>${spark(20, 34, 5)}${spark(46, 18, 3.5)}${spark(144, 20, 4)}
      <g fill="#4a3a74">${[[-4, 150, 30], [22, 190, 24], [160, 170, 26], [180, 126, 26]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="260"/>`).join('')}</g><g fill="#ffd97a" opacity=".8">${seq(26, (i) => { const x = i % 2 ? 182 + ((i * 7) % 14) : (i * 5) % 20; return `<rect class="y-far" x="${x}" y="${164 + ((i * 29) % 190)}" width="3.400" height="5"/>`; }).join('')}</g>
      <path d="M100 26v40" stroke="#1a2148" stroke-width="4"/><circle class="y-red" cx="100" cy="25" r="4" fill="#ff5a6e"/><path d="M58 74l10-16h64l10 16z" fill="#1a2148"/><rect x="22" y="72" width="156" height="300" fill="#1f2853"/>${win}${on}
      <g stroke="#e9ddd8" stroke-width="5"><path d="M2 0v372M198 0v372M0 2h200"/></g>
      <g class="y-cat">${at(42, 226, 0.97, SUITED)}</g>
      <g class="y-copy"><path d="M142 330l34-8 9 40-34 8z" fill="#fffdf8" stroke="#d9c3cb"/><path d="M149 337l22-5M151 344l22-5M153 351l14-3" stroke="#c9a9b4" stroke-width="2"/><circle cx="172" cy="355" r="6" fill="none" stroke="#3f5fa8" stroke-width="2"/><ellipse cx="146" cy="362" rx="10" ry="7" fill="#5a4a55"/></g>
      <path d="M-4 372h208v13H-4z" fill="#a8744a"/><path d="M-4 372h208v4H-4z" fill="#c68f60"/><rect y="385" width="200" height="51" fill="#7a4d33"/><rect x="10" y="393" width="180" height="50" rx="3" fill="#8d5b3e"/>
      <rect x="34" y="398" width="132" height="25" rx="4" fill="url(#g-brass)"/><rect x="37.500" y="401.500" width="125" height="18" rx="2" fill="none" stroke="#8a5f22" stroke-width="1"/><text x="100" y="415" text-anchor="middle" font-size="11.500" font-weight="700" fill="#4b2333">СТАРШИЙ ПАРТНЁР</text>
      <path d="M14 372v-18h18v18z" fill="#fffafb"/><path d="M32 358c9-1 9 10 0 10" fill="none" stroke="#fffafb" stroke-width="3"/>`);
  },
  async play(c) {
    const { $, leaf, g } = c;
    const w = Math.min(g.W * 0.82, 350, (g.H * 0.66 * 300) / 392);
    const h = (w * 392) / 300;
    const doc = el(`<div class="bit doc" style="width:${w}px;height:${h}px"><div class="doc-in"><svg viewBox="0 0 300 392" aria-hidden="true"><rect width="300" height="392" rx="5" fill="#fffdf8"/><rect x="10" y="10" width="280" height="372" rx="2" fill="none" stroke="#e9c3cf" stroke-width="1.500"/><rect x="14" y="14" width="272" height="364" rx="1" fill="none" stroke="#e9c3cf"/>
      <text x="150" y="56" text-anchor="middle" font-size="27" font-weight="700" fill="#4b2333">ДОГОВОР</text><text x="150" y="77" text-anchor="middle" font-size="14" fill="#8a5468">между студенткой и дверью</text>
      <g font-size="15.500" fill="#4b2333">${[[114, '1. Студентка учится ещё немного.'], [134, 'Сколько, покажет дверь.'], [164, '2. Кот не ложится на конспекты.'], [194, '3. Чай приносят по первому'], [214, 'требованию.']].map(([y, s]) => `<text x="${/^\d/.test(s) ? 26 : 43}" y="${y}">${s}</text>`).join('')}</g><text x="26" y="238" font-size="9.500" fill="#a98592">Мелкий шрифт: отказ от чая считается форс-мажором.</text>
      <path d="M26 312h150" stroke="#4b2333" stroke-width="1.500"/><text x="101" y="329" text-anchor="middle" font-size="12" fill="#8a5468">подпись</text><circle cx="232" cy="308" r="42" fill="none" stroke="#d9bcc7" stroke-width="1.500" stroke-dasharray="5 5"/><text class="y-mp" x="232" y="313" text-anchor="middle" font-size="14" fill="#c9a9b4">М. П.</text>
      <path class="y-name" pathLength="1" d="${NAME}" fill="none" stroke="#2f4fa8" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="y-seal" style="transform-origin:232px 308px" fill="none" stroke="#3f5fa8"><circle cx="232" cy="308" r="41" stroke-width="4"/><circle cx="232" cy="308" r="27" stroke-width="1.800"/><path id="y-arc" d="M199.500 308a32.500 32.500 0 1 1 65 0a32.500 32.500 0 1 1-65 0" stroke="none"/><text font-size="10.500" font-weight="700" fill="#3f5fa8" stroke="none"><textPath href="#y-arc" textLength="198">КОТ СОГЛАСЕН · КОТ СОГЛАСЕН ·</textPath></text><path d="M214 316c-2-12 0-22 3-28l9 8h12l9-8c3 6 5 16 3 28-3 9-33 9-36 0z" fill="#3f5fa8" stroke="none"/><path d="M225 308v4M239 308v4M229 318q3 3 6 0" stroke="#fffdf8" stroke-width="2.400" stroke-linecap="round"/></g>
      <g class="y-pen"><path d="M0 0l5-19 11 7z" fill="url(#g-brass)"/><path d="M4-20l44-68c4-6 17 2 13 9L17-11z" fill="#b34b6e"/><path d="M28-50l13 8" stroke="url(#g-brass)" stroke-width="4"/><path d="M12-26l34-54" stroke="#fff" stroke-width="2.500" opacity=".45" stroke-linecap="round"/></g></svg></div><i class="doc-roll"></i></div>`);
    c.air.append(doc);
    const x = (g.W - w) / 2;
    const y = Math.max(g.H * 0.09, (g.H - h) * 0.36);
    const mid = g.ox + g.ow / 2 - w / 2;
    const foot = g.oy + g.oh;
    const flat = `${T(`${mid}px`, `${foot - h * 0.12}px`)} perspective(900px) rotateX(74deg) scale(.42)`;
    const pen = doc.querySelector('.y-pen');
    const name = doc.querySelector('.y-name');
    const full = `${T(`${x}px`, `${y}px`)} perspective(900px) rotateX(0deg) scale(1)`;
    let tl = c.tl();
    // стук, и из-под двери выезжает свиток
    [120, 330].forEach((t) => { tl.cue(t, () => c.sfx('knock')); shake(tl, leaf, { at: t, power: 3, dur: 150 }); });
    tl.to([pen, doc.querySelector('.y-seal'), name], [{ opacity: 0 }, { opacity: 0 }], { dur: 1 });
    tl.cue(780, () => c.sfx('paper'));
    tl.to(doc, [{ transform: `${T(`${mid}px`, `${foot - h * 0.5}px`)} perspective(900px) rotateX(74deg) scale(.42, .2)`, opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: flat, opacity: 1, offset: 0.45, easing: 'cubic-bezier(.4, 0, .2, 1)' }, { transform: full, opacity: 1 }], { at: 760, dur: 1300, ease: OUT });
    tl.to(doc.querySelector('.doc-in'), [{ clipPath: 'inset(0 -2% 84% -2%)' }, { clipPath: 'inset(0 -2% -2% -2%)' }], { at: 1650, dur: 900, ease: INOUT });
    tl.to(doc.querySelector('.doc-roll'), [{ transform: `translateY(${h * 0.16 - 9}px) scaleY(1.500)` }, { transform: `translateY(${h - 9}px) scaleY(.7)` }], { at: 1650, dur: 900, ease: INOUT });
    tl.cue(1700, () => c.sfx('paper'));
    await tl.play();
    await c.ask('Прочитай и распишись', doc);
    tl = c.tl();
    const len = name.getTotalLength();
    const pts = seq(26, (i) => name.getPointAtLength((len * i) / 25));
    tl.cue(120, () => c.sfx('scribble')).cue(620, () => c.sfx('scribble'));
    tl.to(pen, [{ opacity: 0 }, { opacity: 1 }], { dur: 120, ease: 'linear' });
    tl.to(pen, pts.map((p) => ({ transform: `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)` })), { at: 120, dur: 1050, ease: 'linear' });
    tl.to(name, [{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], { at: 120, dur: 1050, ease: 'linear' });
    tl.to(pen, [{ opacity: 1 }, { opacity: 0 }], { at: 1200, dur: 160 });
    tl.to(doc.querySelector('.y-seal'), [{ transform: 'scale(2.200) rotate(-24deg)', opacity: 0 }, { opacity: 0.9, offset: 0.5 }, { transform: 'scale(1) rotate(-12deg)', opacity: 0.9 }], { at: 1420, dur: 180, ease: FALL });
    tl.to(doc.querySelector('.y-mp'), [{ opacity: 1 }, { opacity: 0 }], { at: 1560, dur: 60 });
    tl.cue(1590, () => c.sfx('stamp'));
    shake(tl, doc.firstElementChild, { at: 1595, power: 5, dur: 260 });
    // дверь открывается, кот забирает свой экземпляр
    tl.cue(2050, () => c.sfx('latch')).cue(2160, () => c.sfx('whoosh'));
    swing(tl, leaf, { to: 103, at: 2150, dur: 760 });
    glow(tl, c, 2250);
    tl.to($('.y-copy'), [{ opacity: 0 }, { opacity: 0 }], { dur: 2700 });
    const u = g.ow / 200;
    tl.to(doc, [{ transform: full, opacity: 1 }, { opacity: 1, offset: 0.85 }, { transform: `${T(`${g.ox + 163 * u - w / 2}px`, `${g.oy + 346 * u - h / 2}px`)} perspective(900px) rotateX(0deg) scale(${((42 * u) / h).toFixed(3)}) rotate(-12deg)`, opacity: 0 }], { at: 2300, dur: 820, ease: INOUT });
    tl.to($('.y-copy'), [{ opacity: 0 }, { opacity: 1 }], { at: 3040, dur: 100 });
    // в небоскрёбе загораются окна
    const lits = [...c.room.querySelectorAll('.y-lit')].map((n) => [Math.random(), n]).sort((a, b) => a[0] - b[0]).map(([, n]) => n);
    tl.to(lits, [{ opacity: 0 }, { opacity: 1 }], { at: (i) => 3200 + i * 46, dur: 90, ease: 'linear' });
    seq(6, (i) => tl.cue(3200 + i * lits.length * 7.6, () => c.sfx('click')));
    const done = 3200 + lits.length * 46;
    tl.cue(done, () => c.sfx('shine'));
    blink(tl, c.room.querySelectorAll('.y-cat .p-eye'), done + 100);
    tl.to($('.y-cat .p-head'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-7deg)', offset: 0.35 }, { transform: 'rotate(-7deg)', offset: 0.7 }, { transform: 'rotate(0deg)' }], { at: done + 200, dur: 900, ease: 'ease-in-out' });
    await tl.play();
    const idle = c.tl();
    idle.to($('.y-red'), [{ opacity: 1 }, { opacity: 0.15 }], { dur: 900, loop: Infinity, alt: true, ease: 'ease-in-out' });
    idle.to(c.room.querySelectorAll('.y-far'), [{ opacity: 0.9 }, { opacity: 0.2 }], { at: (i) => i * 310, dur: (i) => 900 + (i % 5) * 500, loop: Infinity, alt: true, ease: 'steps(2)' });
    idle.play();
  },
};

// ───────── 16. лучше звоните мыши ─────────

const LAWYER = mouse(`<path d="M9 48c0-8 4-13 9-15 4 3 8 4 12 4s8-1 12-4c5 2 9 7 9 15 0 7-9 8-21 8S9 55 9 48z" fill="#7a3fb0"/><path d="M22 35l8 16 8-16c-5 3-11 3-16 0z" fill="#ffb23e"/><path d="M27.500 37h5l1.500 3-1.500 9-2.500 3-2.500-3L26 40z" fill="#2fa38a"/><path d="M22 35l-5 6 6 3 7 8zM38 35l5 6-6 3-7 8z" fill="#9358c9"/>
  <path d="M14 15C13 4 23-1 32 0c9 1 15 7 14 15-4-5-9-7-14-7-6 0-10 3-18 7z" fill="#4a2c1e"/><path d="M20 7q8-5 17-2" fill="none" stroke="#8a5a3c" stroke-width="1.600" stroke-linecap="round"/><path d="M18.500 16.500q4-3 8-1M33.500 14q4-2.500 8 .5" fill="none" stroke="#4a2c1e" stroke-width="1.800" stroke-linecap="round"/><path d="M24.500 30.500q6 4.500 12-1z" fill="#fff" stroke="#6b4a57" stroke-width=".8"/>`);
const TUBE = (n) => `<g class="k-seg" style="transform-origin:0 0"><path d="M-10 2V-34H10V2z" fill="#e23b4e"/><path d="M-10 2V-34h5V2z" fill="#fff" opacity=".22"/><path d="M-10-10H10" stroke="#ffd23e" stroke-width="5"/>${n ? `<g transform="translate(0 -32)">${TUBE(n - 1)}</g>` : `<g class="k-arm" style="transform-origin:-9px -22px"><path d="M-9-22c-14-4-22-14-28-28" fill="none" stroke="#e23b4e" stroke-width="7" stroke-linecap="round"/><path d="M-37-50l-6-8M-37-50v-10M-37-50l7-7" stroke="#ffd23e" stroke-width="3" stroke-linecap="round"/></g><g class="k-arm" style="transform-origin:9px -22px"><path d="M9-22c14-2 22-10 26-24" fill="none" stroke="#e23b4e" stroke-width="7" stroke-linecap="round"/><path d="M35-46l6-7M35-46v-10M35-46l-6-8" stroke="#ffd23e" stroke-width="3" stroke-linecap="round"/></g><path d="M-11-30v-22c0-12 22-12 22 0v22z" fill="#e23b4e"/><circle cx="-4" cy="-47" r="3.600" fill="#fff"/><circle cx="5" cy="-47" r="3.600" fill="#fff"/><circle cx="-3.500" cy="-46.500" r="1.700" fill="#2a0f1b"/><circle cx="5.500" cy="-46.500" r="1.700" fill="#2a0f1b"/><path d="M-6-40q6 8 12 0z" fill="#2a0f1b"/><path d="M-6-60l-3-10M0-61v-11M6-60l3-10" stroke="#ffd23e" stroke-width="3" stroke-linecap="round"/>`}</g>`;
const reklama = {
  name: 'Лучше звоните мыши', line: 'Право на защиту, статья 48 Конституции. Мышь уже едет',
  icon: () => `<circle cx="50" cy="50" r="42" fill="#ffc93e"/><g fill="#ff9a3e">${seq(6, (i) => `<path d="M50 50L${(50 + 42 * Math.cos(i * 1.0472)).toFixed(1)} ${(50 + 42 * Math.sin(i * 1.0472)).toFixed(1)}A42 42 0 0 1 ${(50 + 42 * Math.cos(i * 1.0472 + 0.5236)).toFixed(1)} ${(50 + 42 * Math.sin(i * 1.0472 + 0.5236)).toFixed(1)}z"/>`).join('')}</g><g transform="translate(12 14) scale(1.280)">${LAWYER}</g>`,
  room: (t) => {
    const star = seq(32, (i) => { const r = i % 2 ? 60 : 72; const a = (i / 32) * Math.PI * 2; return `${(100 + r * Math.cos(a)).toFixed(1)} ${(166 + r * 0.8 * Math.sin(a)).toFixed(1)}`; }).join('L');
    const column = (x) => `<rect x="${x - 4}" y="92" width="34" height="9" rx="2" fill="#fff"/><rect x="${x - 1}" y="101" width="28" height="7" fill="#e7dccf"/><rect x="${x}" y="108" width="26" height="282" fill="#fdf7ee"/><path d="M${x + 5} 110v278M${x + 10} 110v278M${x + 16} 110v278M${x + 21} 110v278" stroke="#ddcfbe" stroke-width="2.200"/>`;
    return R(`<g class="k-all" style="transform-origin:100px 218px"><rect width="200" height="436" fill="#ffc93e"/><g class="k-rays" style="transform-origin:100px 190px" fill="#ff9a3e">${seq(12, (i) => { const a = (i / 12) * Math.PI * 2; const p = (v) => `${(100 + 420 * Math.cos(v)).toFixed(0)} ${(190 + 420 * Math.sin(v)).toFixed(0)}`; return `<path d="M100 190L${p(a)}L${p(a + 0.262)}z"/>`; }).join('')}</g>
      ${column(2)}${column(172)}
      <g class="k-head" style="transform-origin:100px 46px"><rect x="-4" y="10" width="208" height="70" fill="#d92f45"/><path d="M-4 10h208M-4 80h208" stroke="#fff" stroke-width="3"/><text x="100" y="38" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">ЛУЧШЕ ЗВОНИТЕ</text><text x="100" y="71" text-anchor="middle" font-size="33" font-weight="700" fill="#ffe14d">МЫШИ!</text></g>
      <g transform="translate(160 402) scale(.94)"><g class="k-tube">${TUBE(3)}</g></g>
      <g class="k-burst" style="transform-origin:100px 166px"><path d="M${star}z" fill="#d92f45"/><path d="M${star}z" fill="#fff" transform="translate(9 15) scale(.91)"/>${num(97, 178, t, 51, '#d92f45')}<text x="100" y="195" text-anchor="middle" font-size="10.500" font-weight="700" fill="#4b2333">минут бесплатно</text></g>
      <g class="k-law">${at(-2, 252, 2.35, `${LAWYER}<g class="k-hand" style="transform-origin:46px 44px"><path d="M44 44c5 0 9-3 13-9" fill="none" stroke="#7a3fb0" stroke-width="7" stroke-linecap="round"/><circle cx="58" cy="33" r="4.600" fill="#c6b1ba"/><path d="M59 31l5-6" stroke="#c6b1ba" stroke-width="3.400" stroke-linecap="round"/></g>`)}</g>
      <rect x="-4" y="388" width="208" height="50" fill="#2446a8"/><path d="M-4 388h208" stroke="#ffe14d" stroke-width="3"/><text class="k-num" style="transform-box:fill-box;transform-origin:50% 50%" x="100" y="419" text-anchor="middle" font-size="20.500" font-weight="700" fill="#ffe14d">8 800 ПИ-ПИ-ПИ</text></g>
      <g opacity=".09">${seq(73, (i) => `<rect y="${i * 6}" width="200" height="2.600" fill="#2a0f1b"/>`).join('')}</g><rect class="k-bar" y="-60" width="200" height="46" fill="#fff" opacity=".12"/>
      <g class="k-noise"><rect width="200" height="436" fill="#6a6670"/><g class="k-snow">${seq(420, (i) => `<rect x="${rnd(-14, 206).toFixed(0)}" y="${rnd(-10, 440).toFixed(0)}" width="${rnd(5, 20).toFixed(0)}" height="5" fill="${['#fff', '#2a2730', '#c9c4d0'][i % 3]}"/>`).join('')}</g></g><rect class="k-black" width="200" height="436" fill="#140d14"/>`);
  },
  front: () => F(`<g class="k-ant" style="transform-origin:120px -6px"><path d="M98-7L70-26M142-7l28-19" stroke="#8d9aa3" stroke-width="4" stroke-linecap="round"/><circle cx="69" cy="-27" r="5" fill="#d92f45"/><circle cx="171" cy="-27" r="5" fill="#d92f45"/></g>
    <g class="k-phone" style="transform-origin:120px 220px"><g transform="translate(120 214)"><rect x="-48" y="-36" width="96" height="124" rx="18" fill="#8f1d33"/><rect x="-48" y="-40" width="96" height="122" rx="18" fill="#d92f45"/><path d="M-40-26v90" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/><circle cy="30" r="34" fill="#fffafb"/><circle cy="30" r="13" fill="#d92f45"/>${seq(10, (i) => { const a = -0.9 + i * 0.56; return `<circle cx="${(24 * Math.cos(a)).toFixed(1)}" cy="${(30 + 24 * Math.sin(a)).toFixed(1)}" r="4.400" fill="#4b2333"/>`; }).join('')}<rect x="-30" y="-46" width="14" height="16" rx="3" fill="#8f1d33"/><rect x="16" y="-46" width="14" height="16" rx="3" fill="#8f1d33"/><path class="k-cord" d="M-46 74c-16 4-16 14-4 16s8 14-6 14" fill="none" stroke="#8f1d33" stroke-width="4.500" stroke-linecap="round"/>
      <g class="k-tel"><path d="M-68-40c-4-24 22-36 68-36s72 12 68 36c-1 6-5 8-11 8H36c-6 0-8-4-8-10 0-5-10-7-28-7s-28 2-28 7c0 6-2 10-8 10h-21c-6 0-10-2-11-8z" fill="#d92f45"/><path d="M-56-50c6-12 26-17 56-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/><path d="M-66-40h36M30-40h36" stroke="#8f1d33" stroke-width="4"/></g></g></g>
    <g class="k-ding" fill="none" stroke="#4b2333" stroke-width="6" stroke-linecap="round"><path d="M34 150c-12 14-12 34 0 48M18 138c-18 22-18 50 0 72M206 150c12 14 12 34 0 48M222 138c18 22 18 50 0 72"/></g>
    <g class="k-say" style="transform-origin:120px 150px"><path d="M48 62h144c10 0 16 6 16 16v34c0 10-6 16-16 16h-58l-14 18-14-18H48c-10 0-16-6-16-16V78c0-10 6-16 16-16z" fill="#fff"/><text x="120" y="91" text-anchor="middle" font-size="19" font-weight="700" fill="#4b2333">Алло! Включай</text><text x="120" y="114" text-anchor="middle" font-size="19" font-weight="700" fill="#4b2333">телевизор!</text></g>`),
  async play(c) {
    const { $, leaf } = c;
    let tl = c.tl();
    tl.to([$('.k-say')], [{ opacity: 0 }, { opacity: 0 }], { dur: 1 });
    tl.to($('.k-ant'), [{ transform: 'scale(.7, 0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { at: 80, dur: 420, ease: BACK });
    tl.to($('.k-phone'), [{ transform: 'scale(1.700)', opacity: 0 }, { opacity: 1, offset: 0.5 }, { transform: 'scale(1)', opacity: 1 }], { at: 260, dur: 260, ease: FALL });
    tl.cue(500, () => c.sfx('knock'));
    shake(tl, leaf, { at: 500, power: 4, dur: 240 });
    tl.to($('.k-ding'), [{ opacity: 0 }, { opacity: 0 }], { dur: 700 });
    [760, 1860].forEach((t) => {
      tl.cue(t, () => c.sfx('ring'));
      tl.to($('.k-phone'), seq(17, (i) => ({ transform: `scale(1) rotate(${i === 16 ? 0 : i % 2 ? 3 : -3}deg)` })), { at: t, dur: 760, ease: 'linear' });
      tl.to($('.k-tel'), seq(17, (i) => ({ transform: `translateY(${i === 16 ? 0 : i % 2 ? -7 : -1}px)` })), { at: t, dur: 760, ease: 'linear' });
      tl.to($('.k-ding'), [{ opacity: 0 }, { opacity: 0.95, offset: 0.1 }, { opacity: 0.35, offset: 0.4 }, { opacity: 0.95, offset: 0.6 }, { opacity: 0 }], { at: t, dur: 800, ease: 'linear' });
    });
    await tl.play();
    await c.ask('Звонят! Сними трубку');
    tl = c.tl();
    tl.cue(20, () => c.sfx('click')).cue(260, () => c.sfx('squeak'));
    tl.to($('.k-tel'), [{ transform: 'translate(0, 0) rotate(0deg)' }, { transform: 'translate(14px, -26px) rotate(16deg)' }], { dur: 340, ease: BACK });
    popIn(tl, $('.k-say'), 240, 380);
    tl.to($('.k-say'), [{ opacity: 1 }, { opacity: 0 }], { at: 1500, dur: 140 });
    tl.to($('.k-phone'), [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.8)', opacity: 0 }], { at: 1560, dur: 180 });
    // дверь выключается, как старый телевизор, и ловит канал
    leaf.style.transformOrigin = '50% 50%';
    tl.cue(1760, () => c.sfx('click')).cue(1780, () => c.sfx('whoosh'));
    tl.to(leaf, [{ transform: 'scale(1, 1)', filter: 'brightness(1)', easing: FALL }, { transform: 'scale(1, .012)', filter: 'brightness(4)', offset: 0.6, easing: OUT }, { transform: 'scale(1, .012)', filter: 'brightness(8)', offset: 0.72, easing: FALL }, { transform: 'scale(0, .012)', filter: 'brightness(8)' }], { at: 1760, dur: 430, ease: 'linear' });
    tl.to($('.k-snow'), seq(9, (i) => ({ transform: `translate(${[0, -7, 5, -3, 8, -6, 3, -8, 0][i]}px, ${[0, 6, -7, 8, -4, 3, -8, 5, 0][i]}px) scaleX(${i % 2 ? -1 : 1})` })), { at: 2200, dur: 700, ease: 'steps(1)', loop: 2 });
    $('.k-snow').style.transformOrigin = '100px 218px';
    tl.to($('.k-black'), [{ opacity: 1, offset: 0 }, { opacity: 0, offset: 0.02 }, { opacity: 0, offset: 0.55 }, { opacity: 1, offset: 0.56 }, { opacity: 1, offset: 0.62 }, { opacity: 0, offset: 0.63 }, { opacity: 0 }], { at: 2330, dur: 800, ease: 'linear' });
    tl.cue(2340, () => c.sfx('static'));
    tl.to($('.k-noise'), [{ opacity: 1, offset: 0 }, { opacity: 1, offset: 0.99 }, { opacity: 0 }], { at: 2300, dur: 820, ease: 'linear' });
    glow(tl, c, 2340, 160);
    // реклама врывается сразу на полную громкость
    const S = 3120;
    tl.cue(S, () => c.sfx('jingle'));
    tl.to($('.k-all'), [{ transform: 'scale(1.350)' }, { transform: 'scale(1)' }], { at: S, dur: 520 });
    tl.to($('.k-head'), [{ transform: 'translateY(-110px)' }, { transform: 'translateY(0)' }], { at: S + 60, dur: 460, ease: BACK });
    tl.to($('.k-law'), [{ transform: 'translateY(200px)' }, { transform: 'translateY(0)' }], { at: S + 300, dur: 520, ease: BACK });
    tl.to($('.k-burst'), [{ transform: 'scale(.3) rotate(-200deg)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'scale(1) rotate(-6deg)', opacity: 1 }], { at: S + 760, dur: 640, ease: BACK });
    tl.cue(S + 800, () => c.sfx('pop')).cue(S + 1300, () => c.sfx('ding'));
    shake(tl, c.shaker, { at: S + 1100, power: 6 });
    tl.to($('.k-hand'), seq(7, (i) => ({ transform: `rotate(${i % 2 ? -22 : 0}deg)` })), { at: S + 1300, dur: 1000, ease: 'ease-in-out' });
    tl.to(c.room.querySelectorAll('.k-seg'), [{ transform: 'rotate(-13deg)' }, { transform: 'rotate(13deg)' }], { at: (i) => i * 170 - 600, dur: (i) => 620 + i * 60, loop: Infinity, alt: true, ease: 'ease-in-out' });
    tl.to(c.room.querySelectorAll('.k-arm'), [{ transform: 'rotate(-26deg)' }, { transform: 'rotate(30deg)' }], { at: (i) => i * -140, dur: (i) => 300 + i * 50, loop: Infinity, alt: true, ease: 'ease-in-out' });
    tl.to($('.k-rays'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { dur: 26000, loop: Infinity, ease: 'linear' });
    tl.to($('.k-bar'), [{ transform: 'translateY(0)' }, { transform: 'translateY(520px)' }], { at: S, dur: 3600, loop: Infinity, ease: 'linear' });
    tl.to($('.k-num'), [{ transform: 'scale(1)' }, { transform: 'scale(1.070)' }], { at: S + 900, dur: 330, loop: 6, alt: true, ease: 'ease-in-out' });
    await tl.play();
    const idle = c.tl();
    idle.to($('.k-burst'), [{ transform: 'scale(1) rotate(-6deg)' }, { transform: 'scale(1.050) rotate(4deg)' }], { dur: 900, loop: Infinity, alt: true, ease: 'ease-in-out' });
    blink(idle, c.room.querySelectorAll('.k-law .p-eye'), 700);
    idle.play();
  },
};

// ───────── 17. манэки-нэко ─────────

const bloss = (x, y, k, f = '#ffd3e0') => `<g transform="translate(${x} ${y}) scale(${k})">${seq(5, (i) => `<path d="M0 0c-7-5-8-14-3-19l3 4 3-4c5 5 4 14-3 19z" transform="rotate(${i * 72})" fill="${f}"/>`).join('')}<circle r="3" fill="#d9486e"/></g>`;
const CALICO = `<path d="M28 42C22 28 22 12 25 5c1.500-3 5-2 7 0l17 14c-3 12-9 20-21 23z" fill="#e39a4f"/><path d="M31 31c-3-8-3-15-2-19l12 11z" fill="#ffd3e0"/><path d="M71 19L88 5c2-2 5.500-3 7 0 2 5 3 13 1 22-10 2-20-1-25-8z" fill="#5a4a55"/><path d="M89 31c3-8 3-15 2-19L79 23z" fill="#ffd3e0"/>
    <g fill="#fffafb"><circle cx="44" cy="45" r="10.500"/><circle cx="76" cy="45" r="10.500"/></g><path d="M36 48q8-10 16 0M68 48q8-10 16 0" fill="none" stroke="#2a0f1b" stroke-width="3.600" stroke-linecap="round"/>`;
const NEKO = fur(cat({
  hat: CALICO,
  front: `<path d="M32 80q28 13 56 0" fill="none" stroke="#d92f45" stroke-width="8" stroke-linecap="round"/><g class="j-coin"><ellipse cx="54" cy="123" rx="25" ry="33" fill="url(#g-brass)"/><ellipse cx="54" cy="123" rx="20.500" ry="28.500" fill="#fbe7b2" stroke="#a5762c" stroke-width="1.500"/><g text-anchor="middle" font-size="21" font-weight="700" fill="#8a5a1c"><text x="54" y="121">合</text><text x="54" y="143">格</text></g></g><circle cx="60" cy="88" r="7.500" fill="url(#g-brass)"/><path d="M53 88h14M60 90v4" stroke="#8a5f22" stroke-width="1.800"/><ellipse cx="30" cy="124" rx="11" ry="9" fill="#fffafb" stroke="#e6cfd7" stroke-width="1.500"/>
    <g class="j-paw" style="transform-origin:92px 112px"><path d="M80 116C78 92 86 64 90 52c4-11 24-9 22 5-2 14-8 40-12 60z" fill="#fffafb" stroke="#e6cfd7" stroke-width="1.500"/><path d="M95 49v8M101 48v9M107 50v7" stroke="#e39ab0" stroke-width="2" stroke-linecap="round"/></g>`,
}), '#fffafb');
const SHADOW = '<g class="j-sh" fill="#6a4a58"><path d="M42 250c-6-20-6-40-2-50 2-4 7-3 9 0l22 22h34l22-22c2-3 7-4 9 0 4 10 4 30-2 50 6 26-6 44-16 50 16 16 24 44 24 84v60H32v-60c0-40 8-68 24-84-10-6-20-24-14-50z"/><g class="j-shp" style="transform-origin:138px 350px"><path d="M122 354c-2-34 8-74 14-92 5-14 30-10 28 7-4 26-12 58-18 85z"/></g></g>';
const lattice = `<g fill="none" stroke="#6b4430"><path d="M0 0h100v436H0z" stroke-width="12"/><g stroke-width="2.600">${[33, 67].map((x) => `<path d="M${x} 0v330"/>`).join('')}${seq(6, (i) => `<path d="M0 ${i * 55}h100"/>`).join('')}</g><path d="M0 330h100" stroke-width="7"/></g><rect x="6" y="334" width="88" height="96" fill="#8a5a3c"/><path d="M6 366h88M6 398h88" stroke="#6b4430" stroke-width="2"/>`;
const shoji = (side) => `<g class="j-${side}1"><g transform="translate(${side === 'l' ? 0 : 100} 0)"><rect width="100" height="436" fill="#fff3d9"/><g clip-path="url(#j-half)"><g transform="translate(${side === 'l' ? 0 : -100} 0)" opacity=".5">${SHADOW}</g></g>${lattice}<rect x="${side === 'l' ? 84 : 8}" y="214" width="8" height="30" rx="4" fill="#4b2f22"/></g></g>`;
const foam = [[-8, 292, 15], [14, 262, 13], [36, 238, 12], [62, 224, 12], [88, 226, 10], [106, 238, 9], [116, 254, 7], [124, 268, 6]];
const WAVE = `<rect width="200" height="436" fill="#e9c678"/><circle cx="146" cy="110" r="34" fill="#d9574e"/><g fill="#fff6e0" opacity=".6"><path d="M10 80h60a9 9 0 0 0 0-14 14 14 0 0 0-24-4 12 12 0 0 0-22 4c-14 0-22 12-14 14zM150 176h52v-12a12 12 0 0 0-20-3 12 12 0 0 0-22 4c-12 0-16 9-10 11z"/></g>
  <path d="M-10 436V300C0 250 50 214 96 224c26 6 34 26 30 46-14-22-40-20-52 0-14 24 6 56 40 56 40 0 60-30 96-34v144z" fill="#2f5f8f"/><path d="M-10 436v-60c40-30 60 10 100 4s60-44 120-30v86z" fill="#3f7fae"/><path d="M-10 340c20-60 50-90 90-92M-4 380c24-20 50-14 80 4M90 400c40 4 60-40 110-36" fill="none" stroke="#bfe0ea" stroke-width="4" stroke-linecap="round"/>${foam.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffafb"/>`).join('')}`;
const fusuma = (side) => `<g class="j-${side}2"><g transform="translate(${side === 'l' ? 0 : 100} 0)"><g clip-path="url(#j-half)"><g transform="translate(${side === 'l' ? 0 : -100} 0)">${WAVE}</g></g><path d="M0 0h100v436H0z" fill="none" stroke="#2a1a22" stroke-width="9"/><circle cx="${side === 'l' ? 84 : 16}" cy="232" r="8" fill="#2a1a22"/><circle cx="${side === 'l' ? 84 : 16}" cy="232" r="5" fill="url(#g-brass)"/></g></g>`;
const chochin = (x, y) => `<path d="M${x}-6v${y}" stroke="#6b4430" stroke-width="1.800"/><g class="j-lan" style="transform-origin:${x}px -6px"><rect x="${x - 8}" y="${y - 8}" width="16" height="6" rx="2" fill="#2a1a22"/><ellipse cx="${x}" cy="${y + 15}" rx="15" ry="19" fill="#e2463f"/><path d="M${x - 14} ${y + 8}h28M${x - 15} ${y + 15}h30M${x - 14} ${y + 22}h28" stroke="#b32f33" stroke-width="1.500"/><ellipse cx="${x - 5}" cy="${y + 13}" rx="3" ry="10" fill="#fff" opacity=".3"/><rect x="${x - 7}" y="${y + 31}" width="14" height="5" rx="2" fill="#2a1a22"/><path d="M${x} ${y + 36}v12" stroke="#e9c678" stroke-width="3"/></g>`;
const sakura = {
  name: 'Манэки-нэко', line: 'На монете написано 合格, это значит «экзамен сдан»',
  icon: () => `<circle cx="50" cy="50" r="42" fill="#d9574e"/><g transform="translate(9 14) scale(.68)">${fur(catFace(CALICO), '#fffafb')}</g>`,
  room: (t) => R(`<defs><clipPath id="j-half"><rect width="100" height="436"/></clipPath><linearGradient id="j-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8b8c8"/><stop offset="1" stop-color="#ffeacb"/></linearGradient><linearGradient id="j-fu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6c7fae"/><stop offset="1" stop-color="#b8b3cf"/></linearGradient></defs><rect width="200" height="300" fill="url(#j-sky)"/>
    <g class="j-sun"><circle cx="100" cy="112" r="57" fill="#dc4a4a"/>${num(97, 131, t, 55, '#fff')}</g>
    <path d="M-30 292C30 262 58 214 78 178c6-6 38-6 44 0 20 36 48 84 108 114z" fill="url(#j-fu)"/><path d="M78 178c6-6 38-6 44 0 7 13 14 25 21 36l-13-6-9 12-11-14-11 15-11-14-10 12-8-12-14 8c8-12 15-24 22-37z" fill="#fff"/>
    <rect y="284" width="200" height="110" fill="#8fc3cc"/><path d="M0 284h200v5H0z" fill="#d9eef0"/><g fill="#fff" opacity=".5"><rect x="8" y="306" width="36" height="2.500" rx="1"/><rect x="150" y="300" width="44" height="2.500" rx="1"/><rect x="164" y="330" width="26" height="2.500" rx="1"/><rect x="2" y="352" width="26" height="2.500" rx="1"/></g>
    <g fill="#d9483f"><path d="M6 238c14 5 34 5 48 0l2 7c-16 5-36 5-52 0z"/><rect x="9" y="256" width="42" height="5"/><path d="M13 246h6l-2 60h-7zM41 246h6l3 60h-7z"/></g><path d="M6 238c14 5 34 5 48 0l1 3c-16 5-34 5-50 0z" fill="#2a1a22"/>
    <g transform="translate(174 288)"><g fill="#7a4a5c">${[0, 1, 2].map((i) => `<path d="M${-22 + i * 4} ${-18 - i * 22}q${22 - i * 4} -8 ${44 - i * 8} 0l-6-8h${-(32 - i * 8)}z"/><rect x="${-13 + i * 2}" y="${-18 - i * 22}" width="${26 - i * 4}" height="${i ? 14 : 18}" fill="#e9c9b0"/>`).join('')}<path d="M-1-70h2v-18h-2z"/></g></g>
    <g fill="none" stroke="#6b4430" stroke-linecap="round"><path d="M-8 34C30 30 44 18 66 20" stroke-width="7"/><path d="M26 30c8 14 14 18 26 20" stroke-width="4"/><path d="M208 26c-30 2-44-8-62-4" stroke-width="7"/><path d="M178 26c-8 12-16 14-24 26" stroke-width="4"/></g>
    ${[[4, 40, 0.9], [20, 24, 0.8], [38, 34, 1], [52, 52, 0.85], [58, 16, 0.8], [68, 24, 0.7], [30, 48, 0.6], [196, 30, 0.95], [180, 18, 0.75], [168, 38, 0.95], [154, 54, 0.8], [148, 20, 0.75], [186, 48, 0.6]].map(([x, y, k], i) => bloss(x, y, k, i % 3 ? '#ffd3e0' : '#fff0f4')).join('')}
    ${chochin(20, 74)}${chochin(180, 74)}
    <rect y="384" width="200" height="52" fill="#b98052"/><path d="M0 384h200v7H0z" fill="#d9a272"/><path d="M0 408h200M0 424h200" stroke="#95613a" stroke-width="1.800"/><g class="j-koi"><g transform="translate(8 338) rotate(-60) scale(.6)"><path d="M0 12C-12 2-18 2-20 4c4 5 4 12 0 17 2 1 8 0 20-9z" fill="#f08a5d"/><path d="M-4 12C6-2 30-4 48 12 30 28 6 26-4 12z" fill="#fffafb"/><path d="M8 4c8-5 18-6 26-2-4 10-16 14-26 2zM40 8l8 4-8 5z" fill="#f08a5d"/><circle cx="41" cy="9" r="2" fill="#2a0f1b"/></g></g>
    <ellipse cx="100" cy="408" rx="58" ry="9" fill="#6b4430" opacity=".35"/><g class="j-cat">${at(30, 226, 1.16, NEKO)}</g>
    ${fusuma('l')}${fusuma('r')}${shoji('l')}${shoji('r')}`),
  async play(c) {
    const { $, leaf, g } = c;
    leaf.parentNode.style.overflow = 'hidden';
    const all = (s) => c.room.querySelectorAll(s);
    const tl = c.tl();
    // дверь уезжает в стену, за ней бумажные створки и чья-то тень
    tl.cue(120, () => c.sfx('slide'));
    tl.to(leaf, [{ transform: 'translateX(0)' }, { transform: 'translateX(-101%)' }], { at: 140, dur: 760, ease: INOUT });
    tl.cue(760, () => c.sfx('koto'));
    tl.to(all('.j-sh'), [{ transform: 'translate(190px, 0)' }, { transform: 'translate(140px, -10px)', offset: 0.25 }, { transform: 'translate(95px, 0)', offset: 0.5 }, { transform: 'translate(45px, -10px)', offset: 0.75 }, { transform: 'translate(0, 0)' }], { at: 820, dur: 1150, ease: 'linear' });
    tl.to(all('.j-shp'), seq(7, (i) => ({ transform: `rotate(${i % 2 ? 26 : 0}deg)` })), { at: 2050, dur: 1100, ease: 'ease-in-out' });
    tl.cue(2150, () => c.sfx('meow'));
    [[3250, 1], [3780, 2]].forEach(([t, n]) => {
      tl.cue(t, () => c.sfx('slide'));
      tl.to($(`.j-l${n}`), [{ transform: 'translateX(0)' }, { transform: 'translateX(-110px)' }], { at: t, dur: 660, ease: INOUT });
      tl.to($(`.j-r${n}`), [{ transform: 'translateX(0)' }, { transform: 'translateX(110px)' }], { at: t, dur: 660, ease: INOUT });
    });
    glow(tl, c, 4000);
    tl.cue(4150, () => c.sfx('koto'));
    // солнце встаёт из-за Фудзи
    tl.to($('.j-sun'), [{ transform: 'translateY(136px)' }, { transform: 'translateY(0)' }], { at: 4160, dur: 1700, ease: 'cubic-bezier(.3, .1, .2, 1)' });
    tl.to(all('.j-paw'), [{ transform: 'rotate(26deg)' }, { transform: 'rotate(-7deg)' }], { at: 4000, dur: 420, loop: Infinity, alt: true, ease: 'ease-in-out' });
    tl.to(all('.j-lan'), [{ transform: 'rotate(-5deg)' }, { transform: 'rotate(5deg)' }], { dur: (i) => 1300 + i * 200, loop: Infinity, alt: true, ease: 'ease-in-out' });
    sway(tl, $('.j-cat .p-tail'), -6, 8, 1000);
    // карп выпрыгивает из воды
    tl.to($('.j-koi'), [{ opacity: 0 }, { opacity: 0 }], { dur: 5100 });
    $('.j-koi').style.transformOrigin = '14px 352px';
    tl.to($('.j-koi'), [{ transform: 'translate(-6px, 40px) rotate(0deg)', opacity: 0, easing: OUT }, { opacity: 1, offset: 0.12, easing: OUT }, { transform: 'translate(2px, -24px) rotate(40deg)', opacity: 1, offset: 0.5, easing: FALL }, { opacity: 1, offset: 0.88 }, { transform: 'translate(14px, 40px) rotate(100deg)', opacity: 0 }], { at: 5120, dur: 900, ease: 'linear' });
    tl.cue(5180, () => c.sfx('drip')).cue(5960, () => c.sfx('drip'));
    tl.cue(5560, () => c.sfx('shine'));
    // лепестки вылетают в коридор
    seq(34, (i) => {
      const s = rnd(14, 26);
      const e = el(`<svg class="bit" viewBox="0 0 20 20" style="width:${s}px;height:${s}px"><path d="M10 19C2 13 1 5 6 1l4 4 4-4c5 4 4 12-4 18z" fill="${any(['#ffd3e0', '#f7a8bf', '#fff0f4', '#f3b6c6'])}"/></svg>`);
      c.air.append(e);
      const x0 = g.ox + g.ow * rnd(0.1, 0.9);
      const y0 = g.oy + g.oh * rnd(0.05, 0.6);
      const dir = Math.random() < 0.5 ? -1 : 1;
      const x1 = x0 + dir * rnd(0.2, 0.9) * Math.min(g.W, 900) * 0.6;
      const y1 = y0 + rnd(0.35, 0.7) * g.H;
      const ax = `rotate3d(${rnd(0.3, 1).toFixed(2)}, ${rnd(-1, 1).toFixed(2)}, .5, `;
      tl.to(e, seq(6, (n) => { const p = n / 5; return { transform: `${T(`${(x0 + (x1 - x0) * p + Math.sin(p * 9 + i) * 26).toFixed(1)}px`, `${(y0 + (y1 - y0) * p ** 1.4).toFixed(1)}px`)} scale(${(0.5 + p * 0.7).toFixed(2)}) ${ax}${Math.round(p * 620)}deg)`, opacity: n === 0 || n === 5 ? 0 : 1 }; }), { at: 3950 + i * 62, dur: rnd(2600, 3600), ease: 'linear' });
    });
    // лепестки долетят сами
    await Promise.race([tl.play(), c.wait(calm() ? 200 : 6500)]);
  },
};

// ───────── 18. гасяпон ─────────

const CAPS = ['#e35f8a', '#ffc93e', '#4fb3a5', '#5b8fd6', '#a874d6', '#ff8f4d'];
const ball = (x, y, r, f, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})"><circle r="${r}" fill="#fdf6ff" opacity=".92"/><path d="M${-r} 0a${r} ${r} 0 0 0 ${2 * r} 0z" fill="${f}"/><path d="M${-r} 0h${2 * r}" stroke="#2a0f1b" stroke-opacity=".25" stroke-width="1.600"/><path d="M${-r * 0.6} ${-r * 0.35}a${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.5}-${r * 0.36}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`;
const ONI = '<g class="a-oni"><path d="M100 88c10 0 15 5 21 15l26 46c7 13 1 25-14 25H67c-15 0-21-12-14-25l26-46c6-10 11-15 21-15z" fill="#fffdf6" stroke="#e4d9c6" stroke-width="2.500"/><path d="M78 142h44v33H78z" fill="#26352f"/><g class="p-eye"><circle cx="86" cy="124" r="4.500" fill="#2a0f1b"/><circle cx="87.500" cy="122.500" r="1.500" fill="#fff"/></g><g class="p-eye"><circle cx="114" cy="124" r="4.500" fill="#2a0f1b"/><circle cx="115.500" cy="122.500" r="1.500" fill="#fff"/></g><path d="M95 129q5 6 10 0" fill="none" stroke="#2a0f1b" stroke-width="2.600" stroke-linecap="round"/><ellipse cx="77" cy="131" rx="6" ry="3.500" fill="#f7a8bf"/><ellipse cx="123" cy="131" rx="6" ry="3.500" fill="#f7a8bf"/><path d="M62 140c-12-8-14-22-10-34M138 140c12-8 14-22 10-34" fill="none" stroke="#fffdf6" stroke-width="10" stroke-linecap="round"/></g>';
const kapsula = {
  name: 'Гасяпон', line: 'Попался редкий онигири. Он в тебя верит',
  icon: () => `<circle cx="50" cy="50" r="42" fill="#3a2a66"/><g transform="translate(50 50) rotate(-16)"><circle r="29" fill="#fdf6ff"/><path d="M-29 0a29 29 0 0 0 58 0z" fill="#e35f8a"/><path d="M-29 0h58" stroke="#2a0f1b" stroke-opacity=".3" stroke-width="3"/><path d="M-17-10a20 20 0 0 1 14-11" fill="none" stroke="#c9b6e6" stroke-width="5" stroke-linecap="round"/></g>`,
  room: () => R(`<defs><linearGradient id="a-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1642"/><stop offset="1" stop-color="#5b2f77"/></linearGradient></defs><rect width="200" height="436" fill="url(#a-sky)"/><rect y="390" width="200" height="46" fill="#2b1d4d"/><g opacity=".5"><rect x="6" y="396" width="20" height="40" fill="#ff5fa2" opacity=".5"/><rect x="174" y="396" width="20" height="40" fill="#4fe0e6" opacity=".5"/></g>
    <g><rect x="3" y="26" width="26" height="126" rx="5" fill="#2a1a4d" stroke="#ff5fa2" stroke-width="3"/><g class="a-neon" text-anchor="middle" font-size="20" font-weight="700" fill="#ff9cc6">${[...'ガチャ'].map((s, i) => `<text x="16" y="${62 + i * 32}">${s}</text>`).join('')}</g><rect x="171" y="44" width="26" height="142" rx="5" fill="#1a2a4d" stroke="#4fe0e6" stroke-width="3"/><g class="a-neon" text-anchor="middle" font-size="19" font-weight="700" fill="#a5f4f7">${[...'カラオケ'].map((s, i) => `<text x="184" y="${74 + i * 30}">${s}</text>`).join('')}</g></g>
    <path d="M0 14q50 18 100 4t100 0" fill="none" stroke="#120c2a" stroke-width="2"/>${[20, 60, 100, 140, 180].map((x, i) => `<g class="a-lamp"><circle cx="${x}" cy="${[25, 27, 22, 20, 22][i]}" r="8" fill="${i % 2 ? '#fff0c4' : '#ff6b5e'}"/></g>`).join('')}
    <g class="a-box" style="transform-origin:100px 396px"><rect x="32" y="386" width="136" height="12" rx="4" fill="#120c2a"/><rect x="30" y="48" width="140" height="342" rx="16" fill="#e2463f"/><rect x="33.500" y="64" width="4" height="310" rx="2" fill="#fff" opacity=".4"/><rect x="40" y="56" width="120" height="36" rx="8" fill="#fffafb"/><text x="100" y="81" text-anchor="middle" font-size="20" font-weight="700" fill="#e2463f">ГАСЯПОН</text>
      <rect x="40" y="100" width="120" height="124" rx="10" fill="#33244f"/><clipPath id="a-gl"><rect x="40" y="100" width="120" height="124" rx="10"/></clipPath><g clip-path="url(#a-gl)">${seq(20, (i) => { const r = Math.floor(i / 5); return `<g class="a-cap">${ball(52 + (i % 5) * 24 + (r % 2 ? 6 : 0), 212 - r * 22, 13, CAPS[(i * 5 + r) % 6], (i * 67) % 360)}</g>`; }).join('')}</g><path d="M46 200v-84a10 10 0 0 1 10-10h16L46 172z" fill="#fff" opacity=".22"/><rect x="40" y="100" width="120" height="124" rx="10" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
      <rect x="40" y="234" width="120" height="84" rx="10" fill="#c22f33"/><circle cx="100" cy="276" r="35" fill="#fffafb"/><circle cx="100" cy="276" r="35" fill="none" stroke="#e9d3d6" stroke-width="3"/><path d="M100 236a40 40 0 0 1 34 20" fill="none" stroke="#ffd23e" stroke-width="4" stroke-linecap="round"/><path d="M137 263l-5-11 11 1z" fill="#ffd23e"/>
      <g class="a-knob" style="transform-origin:100px 276px"><circle cx="100" cy="276" r="25" fill="url(#g-brass)"/><rect x="91" y="246" width="18" height="60" rx="9" fill="#fffafb"/><rect x="95" y="250" width="4" height="50" rx="2" fill="#e4d3d8"/></g>
      <rect x="62" y="328" width="76" height="52" rx="12" fill="#5c1420"/><rect x="68" y="334" width="64" height="46" rx="9" fill="#2a0b12"/><g class="a-fall">${ball(100, 360, 17, '#e35f8a', -20)}</g><path class="a-flap" style="transform-origin:100px 334px" d="M68 334h64v20q-32 8-64 0z" fill="#fff" opacity=".28"/></g>`),
  async play(c) {
    const { $, leaf, g } = c;
    leaf.parentNode.style.overflow = 'hidden';
    const caps = c.room.querySelectorAll('.a-cap');
    const tone = [['#5b8fd6', '#b8d3f5'], ['#4fb3a5', '#bfe8df'], ['#ffb52e', '#ffe9ad']][TIMES.indexOf(c.t)];
    let tl = c.tl();
    // полотно сворачивается вверх, как рольставня у ночной лавки
    seq(4, (i) => tl.cue(120 + i * 260, () => c.sfx('rattle')));
    tl.to(leaf, [0, 3, 2, 24, 22, 52, 50, 82, 80, 101].map((v, i) => ({ transform: `translateY(${-v}%)`, offset: [0, 0.08, 0.13, 0.33, 0.38, 0.58, 0.63, 0.82, 0.86, 1][i] })), { at: 120, dur: 1250, ease: 'linear' });
    shake(tl, c.big, { at: 1340, power: 4, dur: 240 });
    tl.cue(1340, () => c.sfx('knock'));
    glow(tl, c, 500);
    tl.to($('.a-fall'), [{ opacity: 0 }, { opacity: 0 }], { dur: 1 });
    tl.to(c.room.querySelectorAll('.a-neon'), [{ opacity: 0.25 }, { opacity: 1, offset: 0.1 }, { opacity: 0.3, offset: 0.2 }, { opacity: 1, offset: 0.35 }, { opacity: 1 }], { at: (i) => 900 + i * 260, dur: 700, ease: 'steps(1)' });
    tl.to($('.a-box'), [{ transform: 'scale(1)' }, { transform: 'scale(1.040, .96)', offset: 0.3 }, { transform: 'scale(.98, 1.030)', offset: 0.6 }, { transform: 'scale(1)' }], { at: 1500, dur: 480, ease: 'ease-in-out' });
    await tl.play();
    await c.ask('Поверни ручку');
    tl = c.tl();
    // четыре щелчка, капсулы пересыпаются
    seq(4, (i) => {
      tl.cue(i * 330 + 60, () => c.sfx('crank'));
      tl.to($('.a-knob'), [{ transform: `rotate(${i * 90}deg)` }, { transform: `rotate(${i * 90 + 98}deg)`, offset: 0.7 }, { transform: `rotate(${i * 90 + 90}deg)` }], { at: i * 330, dur: 290 });
      tl.to(caps, [{ transform: 'translate(0, 0)' }, { transform: `translate(${i % 2 ? 4 : -4}px, -${5 + i}px)`, offset: 0.35 }, { transform: 'translate(0, 0)' }], { at: (n) => i * 330 + (n % 5) * 14, dur: 280, ease: 'ease-out' });
    });
    tl.to($('.a-fall'), [{ transform: 'translateY(-60px)', opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'translateY(0)', opacity: 1, offset: 0.7 }, { transform: 'translateY(-6px)', offset: 0.84 }, { transform: 'translateY(0)', opacity: 1 }], { at: 1400, dur: 420, ease: FALL });
    tl.cue(1680, () => c.sfx('knock'));
    // капсула выкатывается в коридор и подпрыгивает к тебе
    const w = Math.min(g.bw * 0.94, g.W * 0.82, 330);
    const cap = el(`<div class="bit cap" style="width:${w}px;height:${w * 1.15}px"><svg viewBox="0 0 200 230" aria-hidden="true"><g class="a-rays" style="transform-origin:100px 116px" fill="${tone[1]}">${seq(10, (i) => { const a = (i / 10) * Math.PI * 2; const p = (v) => `${(100 + 150 * Math.cos(v)).toFixed(0)} ${(116 + 150 * Math.sin(v)).toFixed(0)}`; return `<path d="M100 116L${p(a)}L${p(a + 0.3)}z"/>`; }).join('')}</g>
      <g class="a-toy" style="transform-origin:100px 170px">${ONI}<g class="a-flag" style="transform-origin:100px 100px"><path d="M52 108V56M148 108V56" stroke="#a8744a" stroke-width="6" stroke-linecap="round"/><rect x="24" y="4" width="152" height="74" rx="13" fill="${tone[0]}"/><rect x="31" y="11" width="138" height="60" rx="8" fill="#fffafb"/>${num(98, 60, c.t, 54)}</g></g>
      <g class="a-ball" style="transform-origin:100px 140px"><g class="a-bot"><path d="M34 140a66 66 0 0 0 132 0z" fill="${tone[0]}"/><path d="M48 152a54 54 0 0 0 30 40" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/><rect x="30" y="134" width="140" height="11" rx="5.500" fill="${tone[0]}"/><rect x="30" y="134" width="140" height="11" rx="5.500" fill="#fff" opacity=".35"/></g><g class="a-top" style="transform-origin:100px 100px"><path d="M34 136a66 66 0 0 1 132 0z" fill="#fdf6ff" opacity=".93"/><path d="M50 122a52 52 0 0 1 32-36" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M34 136a66 66 0 0 1 132 0" fill="none" stroke="#d8c6ea" stroke-width="3"/><path d="M100 98l6 12 13 2-9.500 9 2.300 13-11.800-6-11.800 6 2.300-13-9.500-9 13-2z" fill="${tone[0]}"/></g></g></svg></div>`);
    c.air.append(cap);
    const pos = (x, y, k, r = 0) => `${T(`${x - w / 2}px`, `${y - w * 0.7}px`)} scale(${k}) rotate(${r}deg)`;
    const u = g.ow / 200;
    const ball1 = cap.querySelector('.a-ball');
    const [cx, cy] = [g.W / 2, g.oy + g.oh * 0.52];
    const k0 = (34 * u) / (w * 0.66);
    cap.style.transformOrigin = '50% 60.870%';
    const B = 2050;
    tl.to(cap, [{ opacity: 0 }, { opacity: 0 }], { dur: B - 1 });
    tl.to($('.a-flap'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(-.7)', offset: 0.4 }, { transform: 'scaleY(1)' }], { at: B - 60, dur: 420 });
    tl.to($('.a-fall'), [{ opacity: 1 }, { opacity: 0 }], { at: B, dur: 20 });
    const side = c.i === 2 ? -1 : 1;
    tl.to(cap, [
      { transform: pos(g.ox + 100 * u, g.oy + 360 * u, k0, -20), opacity: 1, easing: OUT },
      { transform: pos(g.ox + 128 * u, g.oy + 330 * u, k0 * 1.3, 100 * side), opacity: 1, offset: 0.16, easing: FALL },
      { transform: pos(cx + side * g.bw * 0.16, g.oy + g.oh + g.bw * 0.03, k0 * 1.7, 260 * side), offset: 0.34, easing: OUT },
      { transform: pos(cx + side * g.bw * 0.2, g.oy + g.oh * 0.76, 0.55, 420 * side), offset: 0.52, easing: FALL },
      { transform: pos(cx + side * g.bw * 0.1, g.oy + g.oh + g.bw * 0.02, 0.62, 560 * side), offset: 0.68, easing: OUT },
      { transform: pos(cx, cy, 1, 720 * side), opacity: 1 },
    ], { at: B, dur: 1900, ease: 'linear' });
    [B, B + 646, B + 1292].forEach((t, i) => tl.cue(t, () => c.sfx(i ? 'knock' : 'pop')));
    // встряхивается и раскрывается
    tl.to([cap.querySelector('.a-rays'), cap.querySelector('.a-toy')], [{ opacity: 0 }, { opacity: 0 }], { dur: B + 2700 });
    [B + 2000, B + 2380].forEach((t) => {
      tl.to(ball1, [0, -12, 12, -8, 0].map((a) => ({ transform: `rotate(${a}deg)` })), { at: t, dur: 300, ease: 'ease-in-out' });
      tl.cue(t, () => c.sfx('crank'));
    });
    const O = B + 2820;
    tl.cue(O, () => { c.sfx('pop'); c.sfx('shine'); });
    tl.to(cap.querySelector('.a-top'), [{ transform: 'translate(0, 0) rotate(0deg)', opacity: 1 }, { opacity: 1, offset: 0.7 }, { transform: 'translate(60px, -170px) rotate(130deg)', opacity: 0 }], { at: O, dur: 700 });
    tl.to(cap.querySelector('.a-bot'), [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(16px) scale(1.060, .92)', offset: 0.3 }, { transform: 'translateY(12px) scale(1)' }], { at: O, dur: 460 });
    tl.to(cap.querySelector('.a-toy'), [{ transform: 'translateY(60px) scale(.4)', opacity: 1 }, { transform: 'translateY(-26px) scale(1.060)', opacity: 1, offset: 0.55 }, { transform: 'translateY(-12px) scale(1)', opacity: 1 }], { at: O + 40, dur: 620, ease: 'ease-out' });
    tl.to(cap.querySelector('.a-rays'), [{ transform: 'scale(.3) rotate(0deg)', opacity: 0 }, { transform: 'scale(1) rotate(24deg)', opacity: 0.85 }], { at: O + 20, dur: 700 });
    confetti(tl, c, O + 40, 40).forEach((e) => c.air.insertBefore(e, cap));
    blink(tl, cap.querySelectorAll('.p-eye'), O + 1000);
    await Promise.race([tl.play(), c.wait(calm() ? 200 : O + 1500)]);
    const idle = c.tl();
    idle.to(cap.querySelector('.a-rays'), [{ transform: 'scale(1) rotate(24deg)' }, { transform: 'scale(1) rotate(384deg)' }], { dur: 24000, loop: Infinity, ease: 'linear' });
    bob(idle, cap.querySelector('.a-oni'), 2, 1100);
    idle.play();
  },
};

export const SCENE_3 = { dogovor, reklama, sakura, kapsula };
