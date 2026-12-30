// Общие движения и заготовки для сюрпризов. Комната за дверью: 200 × 436, коробка двери: 240 × 460.

import { INOUT, BACK, rnd, el } from './stage.js';

export const R = (inner) => `<svg class="d-in" viewBox="0 0 200 436" aria-hidden="true">${inner}</svg>`;
export const F = (inner, cls = '') => `<svg class="d-over ${cls}" viewBox="0 0 240 460" aria-hidden="true">${inner}</svg>`;
export const at = (x, y, k, inner, cls = '') => `<g transform="translate(${x} ${y}) scale(${k})"><g class="${cls}">${inner}</g></g>`;
export const T = (x, y) => `translate(${x}, ${y})`;
export const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const boards = (y, c, line) => `<rect y="${y}" width="200" height="${436 - y}" fill="${c}"/><g stroke="${line}" stroke-width="1.600">${[-150, -70, 10, 100, 190, 270, 350].map((x) => `<path d="M${100 + (x - 100) * 0.55} ${y}L${x} 436"/>`).join('')}</g>`;
export const CONFETTI = ['#b34b6e', '#e9aabd', '#f0c27a', '#6f9c86', '#6b93b6', '#fffafb'];

// ───────── общие движения ─────────

// Полотно поворачивается на петлях: внутрь (плюс) или на зрителя (минус)
export function swing(tl, leaf, { from = 0, to = 100, at: t = 0, dur = 900, ease = INOUT, handle = true } = {}) {
  if (handle) {
    const h = leaf.querySelector('.d-face:not(.d-back) .d-handle');
    tl.to(h, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-38deg)', offset: 0.35 }, { transform: 'rotate(-38deg)', offset: 0.6 }, { transform: 'rotate(0deg)' }], { at: Math.max(0, t - 190), dur: 620 });
  }
  tl.to(leaf, [{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${to}deg)` }], { at: t, dur, ease });
}
export function shake(tl, box, { at: t = 0, power = 7, dur = 320 } = {}) {
  const k = [1, -0.8, 0.6, -0.45, 0.3, -0.15, 0];
  tl.to(box, k.map((v, i) => ({ transform: `translate(${(i % 2 ? 0.5 : 1) * v * power}px, ${v * power * 0.7}px)` })), { at: t, dur, ease: 'linear' });
}
export const glow = (tl, c, t = 0, dur = 700) => { tl.to(c.spill, [{ opacity: 0 }, { opacity: 0.85 }], { at: t, dur }); };
export const blink = (tl, nodes, t) => tl.to(nodes, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.06)', offset: 0.5 }, { transform: 'scaleY(1)' }], { at: t, dur: 170, ease: 'linear' });
export const sway = (tl, node, a, b, dur = 1500, t = 0) => tl.to(node, [{ transform: `rotate(${a}deg)` }, { transform: `rotate(${b}deg)` }], { at: t, dur, loop: Infinity, alt: true, ease: 'ease-in-out' });
export const bob = (tl, node, y, dur = 1400, t = 0) => tl.to(node, [{ transform: `translateY(${-y}px)` }, { transform: `translateY(${y}px)` }], { at: t, dur, loop: Infinity, alt: true, ease: 'ease-in-out' });
export const popIn = (tl, node, t, dur = 520) => tl.to(node, [{ transform: 'scale(.7)', opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: 'scale(1)', opacity: 1 }], { at: t, dur, ease: BACK });

export function confetti(tl, c, t, n = 54) {
  const { ox, oy, ow, oh, W, H } = c.g;
  const list = seq(n, (i) => {
    const s = rnd(7, 13);
    const e = el(`<i class="bit" style="width:${s}px;height:${s * (i % 3 ? 0.55 : 1)}px;background:${CONFETTI[i % 6]};${i % 3 ? '' : 'border-radius:50%'}"></i>`);
    c.air.append(e);
    const x0 = ox + ow / 2 + rnd(-ow * 0.2, ow * 0.2);
    const y0 = oy + oh * 0.55;
    const x1 = W / 2 + rnd(-0.62, 0.62) * Math.min(W, 900);
    const y1 = oy + rnd(-0.14, 0.4) * oh;
    const sp = `rotate3d(${rnd(-1, 1).toFixed(2)}, ${rnd(-1, 1).toFixed(2)}, .4, `;
    const turn = rnd(500, 1300);
    tl.to(e, [
      { transform: `${T(`${x0}px`, `${y0}px`)} scale(.4) ${sp}0deg)`, opacity: 0, easing: 'cubic-bezier(.12, .7, .3, 1)' },
      { opacity: 1, offset: 0.04 },
      { transform: `${T(`${x1}px`, `${y1}px`)} scale(1) ${sp}${turn * 0.5}deg)`, opacity: 1, offset: 0.32, easing: 'cubic-bezier(.4, 0, .8, .7)' },
      { opacity: 1, offset: 0.9 },
      { transform: `${T(`${x1 + rnd(-46, 46)}px`, `${H + 30}px`)} scale(1) ${sp}${turn}deg)`, opacity: 1 },
    ], { at: t + rnd(0, 130), dur: rnd(2300, 3500), ease: 'linear' });
    return e;
  });
  return list;
}

export const STROKES = {
  '+': [[[0.5, 0.25], [0.5, 0.8]], [[0.1, 0.52], [0.9, 0.52]]],
  0: [[[0.5, 0], [0.96, 0.24], [0.96, 0.74], [0.5, 1], [0.04, 0.74], [0.04, 0.24], [0.5, 0]]],
  1: [[[0.2, 0.22], [0.6, 0], [0.6, 1]]],
  2: [[[0.04, 0.24], [0.42, 0], [0.92, 0.16], [0.86, 0.5], [0.04, 1], [0.96, 1]]],
  3: [[[0.06, 0.08], [0.9, 0.04], [0.44, 0.42], [0.94, 0.68], [0.56, 1], [0.04, 0.88]]],
  9: [[[0.94, 0.36], [0.5, 0.54], [0.06, 0.3], [0.46, 0], [0.92, 0.12], [0.94, 0.36], [0.62, 1]]],
};
export const spark = (x, y, r, f = '#fff') => `<path d="M${x} ${y - r}q${r * 0.14} ${r * 0.86} ${r} ${r}q-${r * 0.86} ${r * 0.14}-${r} ${r}q-${r * 0.14}-${r * 0.86}-${r}-${r}q${r * 0.86}-${r * 0.14} ${r}-${r}z" fill="${f}"/>`;
