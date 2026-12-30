// «Три двери»: экраны поверх сайта. Сайт под ними остаётся как был, таймер идёт на любой странице.

import * as Timer from './timer.js';
import { timeline, lifetime, OUT, INOUT, DRAWER, FALL, rnd, el, calm } from './stage.js';
import { DEFS, LOOKS, pickLooks, doorHtml, hallGeo, hallSvg, cat, studySvg, restSvg, vaseSvg, tileArt } from './doors-art.js';
import { SCENE } from './doors-scenes.js';
import { sfx, wake, mute } from './sound.js';

const plural = (n, a, b, c) => { const d = n % 10, h = n % 100; return h > 10 && h < 20 ? c : d === 1 ? a : d > 1 && d < 5 ? b : c; };
const minutes = (n) => `${n}\u00a0${plural(n, 'минута', 'минуты', 'минут')}`;
const spoken = (n) => ({ 30: 'полчаса', 90: 'полтора\u00a0часа' }[n] || minutes(n));
export const spell = (n) => {
  const h = Math.floor(n / 60);
  const m = n % 60;
  return [h && `${h}\u00a0${plural(h, 'час', 'часа', 'часов')}`, (m || !h) && minutes(m)].filter(Boolean).join(' ');
};
const TIPS = ['Встань и потянись', 'Налей воды', 'Посмотри вдаль, пусть глаза отдохнут', 'Разомни шею и плечи', 'Открой окно на минуту'];
const ICON = {
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  on: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>',
  off: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>',
};
const clamp = (v) => Math.max(0, Math.min(1, v));

export function createDoors({ store, save, credit, leave, inQuiz, test }) {
  const MIN = test ? 1000 : 60_000;
  const S = Object.assign(store, { ...Timer.blank(), ...store });
  // двери, которые ждали выбора со старым временем, перераздаются
  if (S.deal?.pick < 0 && S.deal.times.some((t) => !Timer.TIMES.includes(t))) S.deal.times = Timer.mix(Timer.TIMES);
  mute(!S.sound);

  const root = el(`<div class="dz" hidden role="dialog" aria-modal="true" aria-label="Три двери">${DEFS}
    <div class="dz-view"></div><div class="dz-veil"></div>
    <div class="dz-top"><button type="button" class="icon-btn" id="dz-close" aria-label="Свернуть">${ICON.down}</button>
      ${test ? `<select id="dz-test" aria-label="Показать сюрприз"><option value="">Проверка: минута за секунду</option>${Timer.SCENES.map((k) => `<option value="${k}">${SCENE[k].name}</option>`).join('')}</select>` : ''}
      <button type="button" class="icon-btn" id="dz-sound"></button></div>
    <p class="dz-say" role="status" aria-live="polite"></p></div>`);
  const bar = el('<button type="button" class="dz-bar" hidden><span class="dz-bar-l"></span><b></b></button>');
  document.body.append(root);
  document.body.prepend(bar);
  const view = root.querySelector('.dz-view');
  const veil = root.querySelector('.dz-veil');
  const say = root.querySelector('.dz-say');

  let shown = '';      // какой экран нарисован
  let live = lifetime();
  let busy = false;    // идёт сцена, её нельзя перерисовать
  let lock = null;
  let geo = null;      // размеры нарисованного коридора

  const $ = (s) => view.querySelector(s);
  const on = (s, fn) => view.querySelectorAll(s).forEach((n) => n.addEventListener('click', () => { wake(); fn(n); }));
  const opened = () => !root.hidden;

  function clear(name) {
    live.end();
    live = lifetime();
    busy = false;
    shown = name;
    say.textContent = '';
    say.classList.remove('on');
  }
  function hint(text) {
    say.textContent = text || say.textContent;
    say.classList.toggle('on', !!text);
  }

  // ───── коридор ─────

  function hall({ head = '', foot = '', looks, lit = 0, live: canPick = false }) {
    view.innerHTML = `<div class="dz-head">${head}</div>`;
    const g = geo = hallGeo(root.clientWidth, root.clientHeight, head ? $('.dz-head').offsetTop + $('.dz-head').offsetHeight + 8 : 0);
    const cw = Math.round(g.dw * (g.phone ? 0.78 : 0.62));
    const cx = g.phone ? g.W - cw - 14 : g.xs[2] + g.dw + 34;
    const cy = g.phone ? g.floor + g.dh * 0.1 : g.floor - cw * 1.333 + g.dh * 0.14;
    view.innerHTML = `<div class="shaker"><div class="hall" style="${looks.map((l, i) => `--c${i}:${LOOKS[l][0]}`).join(';')}">${hallSvg(g)}
      ${looks.map((l, i) => `<button type="button" class="spot" data-i="${i}" ${canPick ? '' : 'tabindex="-1"'} aria-label="${['Первая', 'Вторая', 'Третья'][i]} дверь" style="--w:${g.dw}px;left:${g.xs[i]}px;top:${g.floor - g.dh}px">${doorHtml(l, i + 1)}</button>`).join('')}
      <svg class="hall-cat" viewBox="0 0 120 160" style="width:${cw}px;left:${cx}px;top:${cy}px" aria-hidden="true"><ellipse cx="60" cy="153" rx="50" ry="7" fill="#4b2333" opacity=".18"/>${cat()}</svg></div></div>
      <div class="air"></div><div class="dz-head">${head}</div><div class="dz-foot">${foot}</div>`;
    const lamps = [...view.querySelectorAll('.h-lamp')];
    const tl = timeline(live);
    lamps.forEach((l, i) => {
      const glow = [l.querySelector('.h-glow'), l.querySelector('.h-cone')];
      const bulb = l.querySelector('.h-bulb');
      if (!lit) return;
      const t = lit === 2 ? 0 : 450 + i * 330;
      if (lit === 1) tl.cue(t, () => sfx('click'));
      tl.to(glow, lit === 2 ? [{ opacity: 1 }, { opacity: 1 }] : [{ opacity: 0 }, { opacity: 0.8, offset: 0.12 }, { opacity: 0.25, offset: 0.26 }, { opacity: 1 }], { at: t, dur: 420, ease: 'linear' });
      tl.to(bulb, [{ fill: '#e8cfae' }, { fill: '#fff8dc' }], { at: t, dur: 160 });
    });
    const c = $('.hall-cat');
    tl.to(c.querySelector('.p-tail'), [{ transform: 'rotate(-5deg)' }, { transform: 'rotate(9deg)' }], { dur: 1500, loop: Infinity, alt: true, ease: 'ease-in-out' });
    tl.to(c.querySelectorAll('.p-eye'), [{ transform: 'scaleY(1)', offset: 0 }, { transform: 'scaleY(1)', offset: 0.95 }, { transform: 'scaleY(.06)', offset: 0.975 }, { transform: 'scaleY(1)', offset: 1 }], { at: 900, dur: 4200, loop: Infinity, ease: 'linear' });
    tl.play();
    const look = (i) => c.querySelectorAll('.p-pupil').forEach((p) => { p.style.transform = i === null ? '' : `translate(${(i - 2) * 1.300 - 0.600}px, -1.500px)`; });
    view.querySelectorAll('.spot').forEach((s) => {
      s.addEventListener('pointerenter', () => look(+s.dataset.i));
      s.addEventListener('focus', () => look(+s.dataset.i));
      s.addEventListener('pointerleave', () => look(null));
    });
    return g;
  }

  function idle() {
    clear('idle');
    const looks = pickLooks();
    hall({
      looks,
      head: '<h1>Три двери</h1><p>Полчаса учёбы, 5&nbsp;минут отдыха. Потом открываешь дверь, за ней сюрприз и&nbsp;ещё 10&nbsp;минут, полчаса или полтора часа</p>',
      foot: '<button type="button" class="btn primary" id="dz-start">Начать 30&nbsp;минут</button>',
    });
    on('#dz-start', () => { Timer.start(S, Date.now(), MIN); save(); swap(study); });
    on('.spot', (s) => {
      // пока двери закрыты, они только вздрагивают
      sfx('rattle');
      hint('Сначала полчаса учёбы');
      live.later(1700, () => hint(''));
      s.animate(calm() ? [] : [0, 4, -4, 3, -2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 300 });
    });
  }

  function doors(first) {
    clear('doors');
    if (S.deal.pick >= 0) { standPrize(); return; }
    hall({
      looks: S.deal.looks, lit: first ? 1 : 2, live: true,
      head: '<h1>Выбери дверь</h1><p>За&nbsp;одной 10&nbsp;минут, за&nbsp;другой полчаса, за&nbsp;третьей полтора часа</p>',
      foot: '<button type="button" class="btn soft" id="dz-stop">Закончить на сегодня</button>',
    });
    on('#dz-stop', finish);
    on('.spot', (s) => pick(+s.dataset.i));
    const tl = timeline(live);
    tl.to(view.querySelectorAll('.spot .d'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-2.500%)', offset: 0.35 }, { transform: 'translateY(0)' }], { at: (i) => 640 + i * 330, dur: 420, ease: OUT });
    if (first) tl.play();
  }

  function pick(i) {
    if (busy) return;
    const t = Timer.open(S, i);
    save();
    run({ i, t, id: S.deal.scene, look: S.deal.looks[i], then: () => prize(true) });
  }

  // Дверь выбрана: камера подъезжает, играет сюрприз
  async function run({ i, t, id, look, then }) {
    busy = true;
    const me = live;
    const scene = SCENE[id];
    const g = { ...geo };
    const u = g.bw / 240;
    Object.assign(g, { ox: g.bx + 20 * u, oy: g.by + 24 * u, ow: 200 * u, oh: 436 * u });
    const spots = view.querySelectorAll('.spot');
    spots.forEach((s) => { s.disabled = true; });
    const spot = spots[i];
    const shaker = $('.shaker');
    const hallEl = $('.hall');
    const air = $('.air');
    const out = [$('.dz-head'), $('.dz-foot'), $('.hall-cat')];
    out.slice(0, 2).forEach((n) => { n.inert = true; });

    const c = {
      g, i, t, look, spot, shaker, air, sfx,
      tl: () => timeline(me),
      wait: (ms) => me.wait(ms),
      ask: (text, host = c.big) => new Promise((ok) => {
        const b = el(`<button type="button" class="hit" aria-label="${text}"></button>`);
        hint(text);
        host.append(b);
        b.focus({ preventScroll: true });
        b.addEventListener('click', () => { wake(); b.remove(); hint(''); ok(); }, { once: true });
      }),
      dust(tl, at, n, size) {
        for (let k = 0; k < n; k++) {
          const s = g.bw * size * rnd(0.6, 1.3);
          const p = el(`<i class="puff" style="width:${s}px;height:${s}px;left:${g.ox + rnd(-0.06, 1.06) * g.ow - s / 2}px;top:${g.oy + g.oh - s * 0.62}px"></i>`);
          air.append(p);
          tl.to(p, [{ transform: 'translate(0, 0) scale(.4)', opacity: 0 }, { opacity: 0.9, offset: 0.12 }, { transform: `translate(${rnd(-0.32, 0.32) * g.bw}px, ${rnd(-0.32, -0.04) * g.bw}px) scale(1.400)`, opacity: 0 }], { at: at + rnd(0, 90), dur: rnd(700, 1200) });
        }
      },
    };

    const away = timeline(me);
    away.to(out, [{ opacity: 1 }, { opacity: 0 }], { dur: 220, ease: 'ease' });
    away.play();
    if (scene.before) await scene.before(c);

    const big = el(`<div class="bigbox" style="--w:${g.bw}px;left:${g.bx}px;top:${g.by}px">${doorHtml(look, i + 1, scene.room(t, look, i + 1))}<div class="d-front">${scene.front ? scene.front(t) : ''}</div></div>`);
    c.big = big;
    c.leaf = big.querySelector(':scope > .d > .d-hinge > .d-leaf');
    c.room = big.querySelector('.d-room');
    c.front = big.querySelector('.d-front');
    c.$ = (s) => big.querySelector(s);
    c.spill = view.querySelectorAll('.h-spill')[i];
    // вложенные двери получают свой размер в точках
    big.querySelectorAll('.nest').forEach((n, k) => n.style.setProperty('--w', `${g.bw * (200 / 240) ** (k + 1)}px`));
    c.front.style.visibility = 'hidden';
    shaker.append(big);
    spot.style.visibility = 'hidden';

    const y0 = g.floor - g.dh;
    const zoom = timeline(me);
    zoom.cue(0, () => sfx('step')).cue(230, () => sfx('step')).cue(460, () => sfx('step'));
    zoom.to(hallEl, [{ transform: 'translate(0, 0) scale(1)' }, { transform: `translate(${g.bx - g.k * g.xs[i]}px, ${g.by - g.k * y0}px) scale(${g.k})` }], { dur: 880, ease: INOUT });
    zoom.to(big, [{ transform: `translate(${g.xs[i] - g.bx}px, ${y0 - g.by}px) scale(${1 / g.k})` }, { transform: 'translate(0, 0) scale(1)' }], { dur: 880, ease: INOUT });
    await zoom.play();
    c.front.style.visibility = '';
    await scene.play(c);
    const e = view.querySelector('.dz-foot');
    e.getAnimations().forEach((a) => a.cancel());
    e.inert = false;
    then();
  }

  // ───── что выпало ─────

  function prizeHtml(t) {
    const rest = S.deal.times.filter((_, k) => k !== S.deal.pick);
    return `<div class="prize"><p class="prize-t">+${minutes(t)}</p><p class="prize-l">${line(S.deal.scene)}. За другими дверями прятались ${rest.sort((a, b) => a - b).map(spoken).join(' и ')}</p>
      <button type="button" class="btn primary" id="dz-go">Заниматься ${spoken(t)}</button><button type="button" class="link" id="dz-stop">На сегодня хватит</button></div>`;
  }
  function prize(fresh) {
    const t = S.deal.times[S.deal.pick];
    $('.dz-foot').innerHTML = prizeHtml(t);
    bindPrize(fresh);
    rise();
    $('#dz-go').focus({ preventScroll: true });
  }
  function rise() {
    const tl = timeline(live);
    tl.to($('.prize'), [{ transform: 'translateY(108%)' }, { transform: 'translateY(0)' }], { dur: 480, ease: DRAWER });
    tl.play();
  }
  function bindPrize(walk) {
    on('#dz-stop', finish);
    on('#dz-go', () => {
      Timer.enter(S, Date.now(), MIN);
      save();
      if (walk) walkIn(); else swap(study);
    });
  }
  // дверь уже открыта, а страницу перезагрузили или повернули телефон
  function standPrize() {
    shown = 'prize';
    hall({ looks: S.deal.looks, lit: 2, foot: prizeHtml(S.deal.times[S.deal.pick]) });
    view.querySelectorAll('.spot').forEach((s) => { s.disabled = true; });
    bindPrize(false);
  }

  // Камера проходит в дверь, за ней комната для учёбы
  async function walkIn() {
    const me = live;
    const g = geo;
    const tl = timeline(me);
    const sh = $('.shaker');
    sh.style.transformOrigin = `${g.W / 2}px ${g.by + g.bh * 0.55}px`;
    tl.to($('.dz-foot'), [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(60%)', opacity: 0 }], { dur: 260 });
    tl.to($('.air'), [{ opacity: 1 }, { opacity: 0 }], { dur: 260, ease: 'ease' });
    tl.to(sh, [{ transform: 'scale(1)' }, { transform: 'scale(2.600)' }], { at: 60, dur: 900, ease: INOUT });
    tl.to(veil, [{ opacity: 0 }, { opacity: 1 }], { at: 430, dur: 460, ease: 'ease' });
    tl.cue(80, () => sfx('step')).cue(320, () => sfx('step')).cue(560, () => sfx('step'));
    await tl.play();
    study();
    lift();
  }
  const lift = () => { veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease', fill: 'forwards' }); };
  async function swap(next) {
    const me = live;
    const a = veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: calm() ? 1 : 240, easing: 'ease', fill: 'forwards' });
    me.off(() => a.cancel());
    await me.wait(250);
    next();
    lift();
  }

  // ───── учёба и отдых ─────

  const roomBtns = (main) => `<div class="room-btns">${main}<div class="room-row"><button type="button" class="btn" id="dz-pause">${S.left ? 'Продолжить' : 'Пауза'}</button><button type="button" class="btn" id="dz-stop">Закончить</button></div></div>`;
  function study() {
    clear('study');
    const d = new Date();
    view.innerHTML = `<div class="room"><div class="room-pic">${studySvg({ hour: d.getHours(), month: d.getMonth(), vase: S.done })}</div>
      <div class="room-text"><p class="room-l" data-l="${S.done.length ? `Уже позанималась ${spell(Timer.total(S))}` : 'Учёба'}"></p><p class="room-t" role="timer"></p><p class="room-s">Цветок распустится, когда выйдет время</p></div>
      ${roomBtns(`<button type="button" class="btn primary" id="dz-cards">${inQuiz() ? 'Вернуться к вопросам' : 'К карточкам'}</button>`)}</div>`;
    on('#dz-cards', leave);
    bindRoom();
    paint();
    stayAwake();
  }
  function rest() {
    clear('rest');
    view.innerHTML = `<div class="room is-rest"><div class="room-pic">${restSvg()}</div>
      <div class="room-text"><p class="room-l" data-l="Отдых"></p><p class="room-t" role="timer"></p><p class="room-s" id="dz-tip"></p></div>
      ${roomBtns('<button type="button" class="btn primary" id="dz-skip">К дверям сейчас</button>')}</div>`;
    on('#dz-skip', () => { Timer.skipRest(S, Date.now()); tick(); });
    bindRoom();
    paint();
    stayAwake();
  }
  function bindRoom() {
    on('#dz-stop', finish);
    on('#dz-pause', (b) => {
      Timer.pause(S, Date.now());
      save();
      b.textContent = S.left ? 'Продолжить' : 'Пауза';
      paint();
    });
  }

  function paint() {
    const now = Date.now();
    const t = Timer.clock(Timer.remain(S, now));
    const p = Timer.share(S, now, MIN);
    if (shown === 'study' || shown === 'rest') {
      const room = $('.room');
      room.classList.toggle('paused', !!S.left);
      const n = $('.room-t');
      if (n.textContent !== t) n.textContent = t;
      const l = $('.room-l');
      const want = S.left ? 'Пауза' : l.dataset.l;
      if (l.textContent !== want) l.textContent = want;
    }
    if (shown === 'study') {
      $('.g-stem').style.strokeDashoffset = 1 - clamp(p / 0.5);
      view.querySelectorAll('.g-leaf').forEach((n, i) => { n.style.transform = `scale(${clamp((p - 0.12 - i * 0.12) / 0.14)})`; });
      const bud = clamp((p - 0.44) / 0.12);
      const bloom = clamp((p - 0.6) / 0.38);
      $('.g-bud').style.cssText = `transform:scale(${bud * (1 - bloom * 0.5)});opacity:${bloom > 0.15 ? 0 : 1}`;
      view.querySelectorAll('.g-petal').forEach((n, i) => { n.style.transform = `scale(${clamp((p - 0.6 - i * 0.066) / 0.12)})`; });
      $('.g-heart').style.transform = `scale(${clamp((p - 0.58) / 0.08)})`;
    }
    if (shown === 'rest') {
      $('.tea').style.transform = `translateY(${p * 44}px)`;
      const tip = TIPS[Math.min(TIPS.length - 1, Math.floor(p * TIPS.length))];
      if ($('#dz-tip').textContent !== tip) $('#dz-tip').textContent = tip;
    }
    // полоска на остальных страницах
    const label = { study: 'Учёба', rest: 'Отдых', doors: 'Двери ждут, выбирай' }[S.phase];
    bar.hidden = !label || opened();
    document.body.classList.toggle('with-bar', !bar.hidden);
    if (label) {
      bar.dataset.phase = S.phase;
      bar.firstElementChild.textContent = S.left ? `${label}, пауза` : label;
      bar.lastElementChild.textContent = S.phase === 'doors' ? '' : t;
      bar.style.setProperty('--p', S.phase === 'doors' ? 1 : p);
    }
    const run = S.phase === 'study' || S.phase === 'rest';
    document.title = run ? `${t} ${label}` : S.phase === 'doors' ? 'Выбирай дверь' : 'Параграф';
  }

  function tick() {
    const log = Timer.advance(S, Date.now(), MIN, pickLooks);
    if (log.length) {
      log.filter((x) => x.what === 'study').forEach((x) => credit(x.min, x.at));
      save();
      sfx('bell');
      if (opened() && !busy) swap(() => show(true));
    }
    if (S.phase === 'study' || S.phase === 'rest' || log.length) paint();
  }

  function finish() {
    const part = Timer.stop(S, Date.now(), MIN);
    if (part) credit(part, Date.now());
    save();
    paint();
    swap(end);
  }

  // ───── итог ─────

  function end() {
    clear('end');
    const total = Timer.total(S);
    const n = S.done.length;
    view.innerHTML = `<div class="room is-end"><div class="room-pic">${n ? `<svg class="room-svg" viewBox="0 0 360 300" aria-hidden="true"><ellipse cx="180" cy="284" rx="120" ry="10" fill="#b34b6e" opacity=".16"/>${vaseSvg(S.done, 180, 284, 1.25)}</svg>` : ''}</div>
      <div class="room-text"><h1>${total ? spell(total) : 'Пока без минут'}</h1><p class="room-s">${n ? `${n}\u00a0${plural(n, 'цветок', 'цветка', 'цветков')} в вазе, по одному за заход${S.opened ? `. Дверей открыто: ${S.opened}` : ''}` : 'Заход был короче минуты'}</p></div>
      <div class="finds"><h2>Сюрпризы, ${S.seen.length} из ${Timer.SCENES.length}</h2><div class="find-list">${Timer.SCENES.map((k) => (S.seen.includes(k)
    ? `<button type="button" class="find" data-k="${k}"><svg viewBox="0 0 100 100" aria-hidden="true">${SCENE[k].icon()}</svg><span>${SCENE[k].name}</span></button>`
    : '<div class="find none"><i>?</i></div>')).join('')}</div></div>
      <div class="room-btns"><button type="button" class="btn primary" id="dz-done">Готово</button></div></div>`;
    on('#dz-done', () => { S.phase = 'idle'; save(); leave(); });
    on('.find', (b) => swap(() => preview(b.dataset.k, end)));
    const tl = timeline(live);
    tl.to(view.querySelectorAll('.v-up'), [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { at: (i) => 180 + i * 90, dur: 620, ease: 'cubic-bezier(.34, 1.56, .64, 1)' });
    tl.to(view.querySelectorAll('.find'), [{ transform: 'translateY(10px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { at: (i) => 260 + i * 40, dur: 320 });
    tl.play();
  }

  // Номер статьи не отрывается от слова при переносе
  const line = (id) => SCENE[id].line.replace(/(стать[яи]|ст\.) (?=\d)/g, '$1\u00a0');

  // Повтор уже открытого сюрприза: время не считается
  function preview(id, back) {
    clear('preview');
    const looks = pickLooks();
    const t = Timer.mix(Timer.TIMES)[0];
    const i = Math.floor(Math.random() * 3);
    hall({ looks, lit: 2 });
    live.later(420, () => run({ i, t, id, look: looks[i], then: () => {
      $('.dz-foot').innerHTML = `<div class="prize"><p class="prize-t">+${minutes(t)}</p><p class="prize-l">${line(id)}. Это повтор, время не идёт</p><button type="button" class="btn primary" id="dz-back">Назад</button></div>`;
      on('#dz-back', () => swap(back));
      rise();
    } }));
  }

  // ───── открыть, свернуть ─────

  function show(first = false) {
    ({ idle, study, rest, doors: () => doors(first), end }[S.phase] || idle)();
  }
  async function stayAwake() {
    // экран не гаснет, пока таймер открыт
    if (lock || !opened() || !navigator.wakeLock) return;
    try { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } catch { lock = null; }
  }
  function open() {
    if (opened()) return;
    root.hidden = false;
    document.getElementById('app').inert = true;
    document.documentElement.classList.add('dz-open');
    tick();
    if (S.phase === 'end') S.phase = 'idle';
    show(S.phase === 'doors' && S.deal.pick < 0);
    paint();
    lift();
    root.querySelector('#dz-close').focus({ preventScroll: true });
  }
  function close() {
    if (!opened()) return;
    clear('');
    view.innerHTML = '';
    root.hidden = true;
    document.getElementById('app').inert = false;
    document.documentElement.classList.remove('dz-open');
    lock?.release().catch(() => {});
    if (S.phase === 'end') S.phase = 'idle';
    save();
    paint();
  }

  const soundIcon = () => {
    const b = root.querySelector('#dz-sound');
    b.innerHTML = S.sound ? ICON.on : ICON.off;
    b.setAttribute('aria-label', S.sound ? 'Выключить звук' : 'Включить звук');
  };
  soundIcon();
  root.querySelector('#dz-sound').addEventListener('click', () => {
    S.sound = !S.sound;
    mute(!S.sound);
    save();
    soundIcon();
    if (S.sound) { wake(); setTimeout(() => sfx('click'), 60); }
  });
  root.querySelector('#dz-close').addEventListener('click', leave);
  root.querySelector('#dz-test')?.addEventListener('change', (e) => { const k = e.target.value; e.target.value = ''; wake(); if (k) preview(k, () => show()); });
  bar.addEventListener('click', () => { wake(); location.hash = '#dveri'; });
  document.addEventListener('keydown', (e) => { if (opened() && e.key === 'Escape') leave(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { tick(); if (shown === 'study' || shown === 'rest') stayAwake(); } });
  let rz = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    const w = root.clientWidth;
    rz = setTimeout(() => {
      if (!opened() || busy && Math.abs(w - root.dataset.w) < 2) return;
      if (['idle', 'doors', 'prize'].includes(shown) && +root.dataset.w !== root.clientWidth) show();
      root.dataset.w = root.clientWidth;
    }, 200);
  });
  setInterval(tick, 250);
  paint();

  return { open, close, isOpen: opened, state: S, preview, tile: () => `<button type="button" class="tile doors-tile" id="doors"><span class="dt-text"><b>Три двери</b><span>Полчаса учёбы, отдых и&nbsp;дверь с&nbsp;сюрпризом</span></span>${tileArt()}</button>` };
}
