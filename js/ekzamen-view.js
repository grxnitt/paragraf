// Пробный экзамен: выбрать вариант, написать ответы, потом сверить каждый с правильным и получить баллы.
// Черновик хранится отдельно для каждого варианта и режима, поэтому закрыть сайт можно на любом вопросе.

import { EXAMS, POINTS, partOf, maxOf, sourceOf, hits, labelOf } from '../data/ekzamen.js';
import { clock } from './stats.js';

export const EKZ = '#ekzamen';
export const EKZ_TOTAL = EXAMS.length;
const MODES = [
  ['all', 'Весь вариант', '10 вопросов и 2 задачи'],
  ['q', 'Только вопросы', '10 коротких вопросов'],
  ['t', 'Только задачи', '2 задачи'],
];
const isReal = (v) => !!v.from && !v.mixed;
export const EKZ_REAL = EXAMS.filter(isReal).length;
const isTask = (v, x) => v.tasks.includes(x);

export function createEkzamen({ screen, on, app, state, save, today, watch, addAnswer, nb, count, ICON, FLOWER, esc, topicOf, go }) {
  const store = () => {
    const s = (state.probnik ||= {});
    s.d ||= {}; // черновики
    s.r ||= {}; // результаты
    return s;
  };
  const keyOf = (v, mode) => `${v.id}:${mode}`;
  const born = (v, x) => (isTask(v, x) ? (x.real ? 'Настоящая' : 'Сгенерирована по конспекту') : x.real ? 'Настоящий' : 'Сгенерирован по конспекту');
  const tag = (v, x) => `<span class="ekz-tag${x.real ? ' real' : ''}">${born(v, x)}</span>`;
  const top = (href, label) => `<header class="top"><a class="icon-btn" href="${href}" aria-label="${label}">${ICON.back}</a></header>`;
  const paras = (a) => [].concat(a).map((t) => `<p>${nb(t)}</p>`).join('');
  const law = (v) => `<article class="law ekz-law"><header><b>${nb(v.st)}</b></header><p>${nb(v.law)}</p></article>`;

  // условие: вопрос или задача целиком
  function ask(v, x) {
    if (!isTask(v, x)) return `${x.law ? law(v) : ''}<h1 class="q ekz-q">${nb(x.q)}</h1>`;
    const list = x.list ? `<ol class="ekz-list">${x.list.map((t) => `<li>${nb(t)}</li>`).join('')}</ol>` : '';
    const say = x.ask ? `<h1 class="ekz-ask">${nb(x.ask)}</h1>` : '';
    return `<div class="ekz-case"><p>${nb(x.q)}</p>${paras(x.text || [])}${x.askFirst ? say + list : list + say}${(x.ref || []).map((t) => `<p class="note">${nb(t)}</p>`).join('')}</div>`;
  }

  // правильный ответ и откуда он взялся
  function answer(v, x) {
    const t = isTask(v, x);
    const about = t ? 'Про это решение' : x.from === 'plus' || x.from === 'minus' ? 'Что не засчитали' : 'Про ответ в образце';
    return `<div class="ekz-right"><b>${t ? 'Решение' : 'Правильный ответ'}</b>${paras(x.a)}${x.more ? `<p class="note">${nb(x.more)}</p>` : ''}</div>
      ${x.was ? `<div class="ex"><b>${about}</b>${nb(x.was)}</div>` : ''}
      <p class="ekz-from">${nb(sourceOf(x, t))}</p>`;
  }

  // ───── список вариантов ─────

  function start() {
    const s = store();
    const row = (v) => {
      const best = MODES.map(([m]) => [m, s.r[keyOf(v, m)]]).filter(([, r]) => r);
      const open = MODES.find(([m]) => s.d[keyOf(v, m)]);
      const word = { all: 'целиком', q: 'вопросы', t: 'задачи' };
      const line = open ? 'Начат, можно продолжить' : best.length ? best.map(([m, r]) => `${word[m]} ${r.best} из ${maxOf(v, m)}`).join(', ') : v.mixed ? 'Задачи настоящие, вопросы сгенерированы' : v.from || 'Сгенерирован';
      return `<li><a class="ekz-row" href="${EKZ}/${v.id}"><b>${v.name}</b><span class="ekz-st">${nb(v.st)}</span><small${open || best.length ? ' class="on"' : ''}>${nb(line[0].toUpperCase() + line.slice(1))}</small></a></li>`;
    };
    screen(`${top('#', 'На главную')}
      <div class="topic-page">
        <section class="topic-head">
          <h1>Пробный экзамен</h1>
          <p class="hero-sub">Сначала отвечаешь на всё без подсказок, потом сверяешь с&nbsp;правильными ответами</p>
          <ul class="ekz-rules">
            <li><b>40</b><span>10 вопросов по 4 балла</span></li>
            <li><b>60</b><span>2 задачи по 30 баллов</span></li>
          </ul>
        </section>
        <div>
          <section class="sheet"><div class="sheet-head"><h2>Настоящие</h2></div>
            <p class="note ekz-about">Из образца и с проверенных работ</p><ul>${EXAMS.filter(isReal).map(row).join('')}</ul></section>
          <section class="sheet ekz-more"><div class="sheet-head"><h2>По конспекту</h2></div>
            <p class="note ekz-about">Составлены по образцу настоящих, вся теория из твоего конспекта</p><ul>${EXAMS.filter((v) => !isReal(v)).map(row).join('')}</ul></section>
        </div>
      </div>`, 'is-topic');
  }

  // ───── страница варианта ─────

  function variant(v) {
    const s = store();
    const tile = ([m, title, about]) => {
      const d = s.d[keyOf(v, m)], r = s.r[keyOf(v, m)], n = partOf(v, m).length;
      const line = d ? (d.m ? 'Осталось сверить ответы' : `Продолжить с ${d.i + 1} из ${n}`) : r ? `Лучший результат ${r.best} из ${maxOf(v, m)}` : `${about}, ${maxOf(v, m)} баллов`;
      return `<div class="ekz-mode"><button class="tile vid-tile" data-m="${m}"><b>${title}</b><span>${nb(line)}</span></button>${d ? `<button class="link" data-new="${m}">Начать заново</button>` : ''}</div>`;
    };
    const read = (x, i) => `<details class="fact"><summary>${nb(isTask(v, x) ? `Задача ${i + 1}` : x.q)}<small>${born(v, x)}</small></summary>
      <div class="fact-body">${isTask(v, x) ? ask(v, x) : ''}${answer(v, x)}</div></details>`;
    screen(`${top(EKZ, 'Ко всем вариантам')}
      <div class="topic-page">
        <section class="topic-head">
          <h1>${v.name}</h1>
          <p class="hero-sub">${nb(v.from || 'Сгенерирован по конспекту')}</p>
          <div class="vid-tiles">${MODES.map(tile).join('')}</div>
        </section>
        <section class="sheet">${law(v)}
          <details class="ekz-read"><summary>Читать вопросы с ответами</summary>${v.qs.map(read).join('')}${v.tasks.map(read).join('')}</details></section>
      </div>`, 'is-topic');
    on('[data-m]', (b) => {
      const d = s.d[keyOf(v, b.dataset.m)];
      if (d?.m) check(v, b.dataset.m, d); else run(v, b.dataset.m, d);
    });
    on('[data-new]', (b) => {
      // первое нажатие спрашивает, чтобы не стереть ответы случайно
      if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Стереть ответы и начать заново'; return; }
      delete s.d[keyOf(v, b.dataset.new)];
      run(v, b.dataset.new);
    });
  }

  // ───── сам экзамен ─────

  let tick = null; // считает время открытого вопроса
  document.addEventListener('visibilitychange', () => {
    if (app.querySelector('#in')) tick?.(!document.hidden); else tick = null;
  });

  function run(v, mode, d = { i: 0, a: {}, sec: 0 }) {
    const items = partOf(v, mode), key = keyOf(v, mode);
    // открыла и сразу вышла: черновика нет
    const keep = () => { if (d.i || Object.values(d.a).some((t) => t.trim())) store().d[key] = d; else delete store().d[key]; save(); };
    let t0 = Date.now();
    tick = (skip) => {
      const now = Date.now();
      if (!skip) d.sec += Math.min(now - t0, 600_000) / 1000;
      t0 = now;
      if (document.hidden) keep();
    };
    screen(`
      <header class="top run">
        <button class="icon-btn" id="quit" aria-label="Выйти, ответы сохранятся">${ICON.close}</button>
        <div class="bar" role="progressbar" aria-label="${v.name}" aria-valuemin="0" aria-valuemax="${items.length}" aria-valuenow="0"><i style="--v:0"></i></div>
        <span class="run-n" id="run-n"></span>
      </header>
      <div class="card" id="card"></div>
      <div class="dock ekz-dock" id="dock"></div>`, 'is-run');
    const card = app.querySelector('#card'), dock = app.querySelector('#dock'), bar = app.querySelector('.run .bar');
    on('#quit', () => { tick(); tick = null; keep(); variant(v); });

    const show = () => {
      const x = items[d.i], task = isTask(v, x), last = d.i === items.length - 1;
      bar.firstElementChild.style.setProperty('--v', d.i / items.length);
      bar.setAttribute('aria-valuenow', d.i);
      app.querySelector('#run-n').textContent = `${d.i + 1} / ${items.length}`;
      card.innerHTML = `<p class="ekz-where">${task ? `Задача ${v.tasks.indexOf(x) + 1}` : `Вопрос ${v.qs.indexOf(x) + 1}`}${tag(v, x)}</p>${ask(v, x)}
        <textarea class="ekz-in" id="in" rows="${task ? 7 : 3}" aria-label="Твой ответ" placeholder="Твой ответ" autocomplete="off">${esc(d.a[d.i] || '')}</textarea>
        <p class="hint" id="left"></p>`;
      dock.innerHTML = `${d.i ? '<button class="btn" id="prev">Назад</button>' : ''}<button class="btn primary" id="next">${last ? 'Сдать' : 'Дальше'}</button>`;
      const input = card.querySelector('#in'), left = card.querySelector('#left');
      const fit = () => { input.style.height = 'auto'; input.style.height = `${input.scrollHeight + 3}px`; };
      const empty = () => {
        const n = items.filter((_, i) => !d.a[i]?.trim()).length;
        left.textContent = last && n ? `Без ответа: ${n}. Сдать можно и так` : '';
      };
      let timer = 0;
      input.addEventListener('input', () => {
        d.a[d.i] = input.value;
        fit(); empty(); watch.touch();
        clearTimeout(timer);
        timer = setTimeout(keep, 400);
      });
      const move = (to) => {
        clearTimeout(timer);
        tick();
        if (to < items.length) { d.i = to; keep(); show(); return; }
        tick = null;
        d.m = {}; // дальше сверка
        items.forEach((y, i) => { d.m[i] = guess(v, y, d.a[i]); });
        keep();
        check(v, mode, d);
      };
      on('#prev', () => move(d.i - 1), dock);
      on('#next', () => move(d.i + 1), dock);
      watch.start(x.k, 'q');
      window.scrollTo(0, 0);
      fit(); empty();
      if (matchMedia('(hover: hover)').matches) input.focus({ preventScroll: true });
      card.classList.remove('in');
      void card.offsetWidth;
      card.classList.add('in');
    };
    show();
  }

  // ───── сверка ─────

  // вопрос: плюс или минус, как ставит преподаватель. Задача: что из решения прозвучало
  function guess(v, x, text = '') {
    const h = text.trim() ? hits(x, text) : x.keys.map(() => false);
    if (isTask(v, x)) return h.map(Number);
    const lost = h.filter((ok) => !ok).length;
    return lost === 0 || (h.length > 4 && lost === 1) ? 1 : 0;
  }
  const scoreOf = (v, x, m) => (isTask(v, x) ? Math.round((POINTS.t * m.filter(Boolean).length) / m.length) : m * POINTS.q);
  function total(v, mode, d) {
    const r = { q: 0, t: 0 };
    partOf(v, mode).forEach((x, i) => { r[isTask(v, x) ? 't' : 'q'] += scoreOf(v, x, d.m[i]); });
    return { ...r, sum: r.q + r.t };
  }

  function check(v, mode, d) {
    const items = partOf(v, mode), key = keyOf(v, mode), max = maxOf(v, mode);
    const keep = () => { store().d[key] = d; save(); };
    const item = (x, i) => {
      const task = isTask(v, x), mine = (d.a[i] || '').trim(), h = mine ? hits(x, mine) : [];
      const lost = x.keys.filter((_, j) => !h[j]).map(labelOf);
      const n = (task ? v.tasks : v.qs).indexOf(x) + 1;
      return `<details class="fact ekz-item" data-i="${i}"${task || !d.m[i] ? ' open' : ''}>
        <summary><span class="ekz-mark"></span><span>${nb(task ? `Задача ${n}` : x.q)}<small>${born(v, x)}</small></span></summary>
        <div class="fact-body">
          ${task ? `<details class="ekz-cond"><summary>Условие</summary>${ask(v, x)}</details>` : ''}
          <div class="ekz-mine"><b>Твой ответ</b>${mine ? mine.split(/\n+/).map((t) => `<p>${nb(t)}</p>`).join('') : '<p class="note">Поле пустое</p>'}</div>
          ${answer(v, x)}
          ${task ? `<p class="ekz-say">Отметь, что есть в твоём решении</p>
            <div class="options ekz-keys">${x.keys.map((k, j) => `<button type="button" class="option" aria-pressed="${!!d.m[i][j]}" data-j="${j}"><span class="mark">${ICON.check}</span><span>${nb(labelOf(k))}</span></button>`).join('')}</div>`
          : `${mine && lost.length ? `<p class="ekz-lost">${nb(`Не нашлось в ответе: ${lost.join('; ')}`)}</p>` : ''}
            <div class="ekz-pm" role="radiogroup" aria-label="Оценка ответа"><button type="button" role="radio" data-pm="1">Плюс</button><button type="button" role="radio" data-pm="0">Минус</button></div>`}
        </div></details>`;
    };
    screen(`<header class="top"><button class="icon-btn" id="quit" aria-label="К варианту">${ICON.back}</button></header>
      <div class="ekz-check">
        <h1>Сверка</h1>
        <p class="hero-sub">Оценки сайт предложил по ключевым словам. Сравни сама и&nbsp;поправь, если он ошибся</p>
        ${v.qs.includes(items[0]) ? `<details class="ekz-cond"><summary>Текст статьи</summary>${law(v)}</details>` : ''}
        ${items.map(item).join('')}
      </div>
      <div class="dock ekz-total" id="dock"><p aria-live="polite"><b id="sum"></b><span>из ${max}</span></p><button class="btn primary" id="done">Готово</button></div>`, 'is-check');
    const paint = () => {
      app.querySelectorAll('.ekz-item').forEach((el) => {
        const i = +el.dataset.i, x = items[i], pts = scoreOf(v, x, d.m[i]);
        const mark = el.querySelector('.ekz-mark');
        const task = isTask(v, x);
        mark.textContent = task ? pts : d.m[i] ? '+' : '−';
        mark.className = `ekz-mark ${pts >= (task ? 20 : 1) ? 'g2' : task && pts ? 'g1' : 'g0'}`;
        el.querySelectorAll('[data-pm]').forEach((b) => b.setAttribute('aria-checked', String(+b.dataset.pm === d.m[i])));
      });
      app.querySelector('#sum').textContent = total(v, mode, d).sum;
    };
    app.querySelectorAll('.ekz-item').forEach((el) => {
      const i = +el.dataset.i;
      on('[data-pm]', (b) => { d.m[i] = +b.dataset.pm; paint(); keep(); }, el);
      on('[data-j]', (b) => {
        const j = +b.dataset.j;
        d.m[i][j] = d.m[i][j] ? 0 : 1;
        b.setAttribute('aria-pressed', String(!!d.m[i][j]));
        paint(); keep();
      }, el);
    });
    on('#quit', () => variant(v));
    on('#done', () => finish(v, mode, d));
    paint();
  }

  function finish(v, mode, d) {
    const items = partOf(v, mode), key = keyOf(v, mode), max = maxOf(v, mode), r = total(v, mode, d);
    const day = today();
    const weak = [];
    items.forEach((x, i) => {
      const task = isTask(v, x), pts = scoreOf(v, x, d.m[i]), ok = pts >= (task ? 20 : POINTS.q);
      day.n++;
      if (ok) day.ok++; else weak.push(x.k);
      addAnswer(day, { topic: { k: x.k }, task }, ok);
    });
    const s = store(), was = s.r[key];
    s.r[key] = { best: Math.max(r.sum, was?.best || 0), last: r.sum, n: (was?.n || 0) + 1, at: Date.now() };
    delete s.d[key];
    save();
    const lines = [mode === 'all' && `Вопросы ${r.q} из ${POINTS.q * v.qs.length}, задачи ${r.t} из ${POINTS.t * v.tasks.length}`, d.sec >= 60 && `Время ${clock(d.sec)}`].filter(Boolean);
    screen(`
      <div class="result">
        <div class="result-flower">${FLOWER}</div>
        <h1>${r.sum} из ${max}</h1>
        <p class="hero-sub">${lines.join('<br>') || v.name}</p>
        ${mode === 'all' ? `<p class="note ekz-scale">${nb('На проверенных работах 81 балл это «отлично», 66 «хорошо», 45 «неудовлетворительно»')}</p>` : ''}
        <div class="result-btns">
          <button class="btn primary" id="list">Другой вариант</button>
          <button class="btn" id="again">Этот же вариант</button>
          <button class="btn ghost" id="home">На главную</button>
        </div>
        ${weak.length ? `<section class="sheet"><div class="sheet-head"><h2>Повторить темы</h2></div><ul class="ekz-weak">${[...new Set(weak)].map((k) => `<li><a href="#tema/${k}">${nb(topicOf(k).title)}<small>${count(weak.filter((w) => w === k).length, 'минус', 'минуса', 'минусов')}</small></a></li>`).join('')}</ul></section>` : ''}
      </div>`, 'is-result');
    on('#list', () => go(EKZ));
    on('#again', () => variant(v));
    on('#home', () => go(''));
  }

  return {
    open(id) {
      tick = null;
      const v = EXAMS.find((x) => x.id === id);
      if (v) variant(v); else start();
    },
  };
}
