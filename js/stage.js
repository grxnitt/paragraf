// Лента анимаций. Всё движение сцены раскладывается по времени заранее,
// поэтому любую секунду можно остановить и рассмотреть.

export const OUT = 'cubic-bezier(.23, 1, .32, 1)';
export const INOUT = 'cubic-bezier(.77, 0, .175, 1)';
export const DRAWER = 'cubic-bezier(.32, .72, 0, 1)';
export const BACK = 'cubic-bezier(.34, 1.56, .64, 1)';
export const FALL = 'cubic-bezier(.55, .06, .68, .19)';

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function timeline(live) {
  const items = [];
  const cues = [];
  const busy = new Map();
  let len = 0;
  const tl = {
    to(target, frames, { at = 0, dur = 400, ease = OUT, loop = 1, alt = false } = {}) {
      const list = !target ? [] : target.animate ? [target] : [...target];
      const props = Object.keys(Array.isArray(frames) ? Object.assign({}, ...frames) : frames).filter((p) => p !== 'offset' && p !== 'easing');
      list.forEach((el, i) => {
        const was = busy.get(el) || new Set();
        // первая анимация свойства держит его и до своего начала, следующие только после
        const fill = props.some((p) => was.has(p)) ? 'forwards' : 'both';
        props.forEach((p) => was.add(p));
        busy.set(el, was);
        items.push([el, frames, {
          delay: typeof at === 'function' ? at(i) : at, duration: typeof dur === 'function' ? dur(i) : dur,
          easing: ease, iterations: loop, direction: alt ? 'alternate' : 'normal', fill,
        }]);
        const o = items[items.length - 1][2];
        if (loop !== Infinity) len = Math.max(len, o.delay + o.duration * loop);
      });
      return tl;
    },
    cue(at, fn) { cues.push([at, fn]); len = Math.max(len, at); return tl; },
    get len() { return len; },
    // Возвращает обещание: выполнится, когда лента закончится (бесконечные движения идут дальше)
    play() {
      const still = calm();
      items.forEach(([el, f, o]) => {
        if (still && o.iterations === Infinity) return;
        const a = el.animate(f, o);
        if (still) a.finish();
        live.anims.add(a);
      });
      if (still) { cues.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn()); return live.wait(120); }
      cues.forEach(([at, fn]) => live.later(at, fn));
      return live.wait(len);
    },
  };
  return tl;
}

// Жизнь одного экрана: когда экран уходит, вместе с ним уходят таймеры и анимации
export function lifetime() {
  const timers = new Set();
  const offs = [];
  const live = {
    dead: false,
    anims: new Set(),
    later(ms, fn) {
      const id = setTimeout(() => { timers.delete(id); if (!live.dead) fn(); }, ms);
      timers.add(id);
      return id;
    },
    wait: (ms) => new Promise((ok) => { live.later(ms, ok); }),
    off(fn) { offs.push(fn); },
    end() {
      if (live.dead) return;
      live.dead = true;
      timers.forEach(clearTimeout);
      live.anims.forEach((a) => a.cancel());
      offs.forEach((fn) => fn());
    },
  };
  return live;
}

export const rnd = (a, b) => a + Math.random() * (b - a);
export const any = (a) => a[Math.floor(Math.random() * a.length)];
export const el = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};
