import subjects from '../data/subjects.js';
import {
  prepare, build, chooseKind, answerOf, review, plan, dailyQueue, topicQueue, ticket, progress, daysLeft, shuffle, upper,
} from './engine.js';
import { createDoors, spell } from './doors.js';
import { createWatch, addTime, addAnswer, dayKey, sum, clock } from './stats.js';
import { statScreen } from './stats-view.js';
import { createVidy, VIDY_TOTAL } from './vidy-view.js';
import { createEkzamen, EKZ, EKZ_TOTAL, EKZ_REAL } from './ekzamen-view.js';

const app = document.getElementById('app');
subjects.forEach(prepare);

// ───────── память ─────────

const KEY = 'paragraf.v1';
function load() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* память пустая или закрыта */ }
  return { facts: {}, days: {}, mode: 'mix', exam: 0, subject: subjects[0].id, ...s };
}
const state = load();
Object.defineProperty(state, 'newToday', { value: (now) => state.days[dayKey(now)]?.fresh || 0, enumerable: false });
let unsaved = false; // есть секунды, которые ещё не записаны
const save = () => { unsaved = false; try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* приватный режим */ } };
// сайт открыт в двух вкладках: берём то, что записала другая, иначе старая вкладка затрёт новый прогресс
window.addEventListener('storage', (e) => {
  if (e.key !== KEY || !e.newValue) return;
  const { facts, days, vidy, probnik } = JSON.parse(e.newValue);
  Object.assign(state, { facts, days, vidy, probnik });
});
const today = (at) => (state.days[dayKey(at)] ||= { n: 0, ok: 0, fresh: 0 });

let subject = subjects.find((s) => s.id === state.subject) || subjects[0];

// ───────── мелочи ─────────

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// короткие слова не отрываются от следующих
const GLUE = /(^|[\s(«])([А-Яа-яёЁ]{1,2}|ст\.|ч\.|п\.|№) /g; // дважды, потому что короткие слова идут подряд: «по ч. 1»
const nb = (s) => esc(s).replace(GLUE, '$1$2\u00a0').replace(GLUE, '$1$2\u00a0').replace(/(\d) (?=[а-яё%])/g, '$1\u00a0');
const lower = (s) => (/^[А-ЯЁ][а-яё]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const plural = (n, a, b, c) => {
  const d = n % 10, h = n % 100;
  return h > 10 && h < 20 ? c : d === 1 ? a : d > 1 && d < 5 ? b : c;
};
const count = (n, a, b, c) => `${n}\u00a0${plural(n, a, b, c)}`;
const FLOWER = `<svg class="flower" viewBox="-130 -130 260 260" aria-hidden="true">${[0, 72, 144, 216, 288]
  .map((r) => `<ellipse rx="34" ry="70" cy="-58" transform="rotate(${r})"/>`).join('')}<circle r="28"/></svg>`;
const ICON = {
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
};
const MODES = [['mix', 'Вперемешку'], ['test', 'Тест'], ['aloud', 'Вслух']];
const MODE_HINT = {
  mix: 'Новое с вариантами, знакомое по памяти',
  test: 'Только вопросы с вариантами',
  aloud: 'Отвечаешь сама, потом сверяешь',
};

// ───────── секундомер по темам ─────────

let savedAt = 0;
const watch = createWatch({
  add(topic, kind, ms, at) {
    addTime(today(at), topic, kind, ms, !test && state.doors.phase === 'study' && !state.doors.left);
    unsaved = true;
    if (at - savedAt > 10_000) { savedAt = at; save(); }
  },
});
['pointerdown', 'pointermove', 'keydown', 'scroll'].forEach((e) => window.addEventListener(e, () => watch.on() && watch.touch(), { passive: true, capture: true }));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { watch.hold(); if (unsaved) save(); }
  else if (!doors.isOpen()) watch.resume();
});
window.addEventListener('pagehide', () => { watch.hold(); if (unsaved) save(); });
window.addEventListener('pageshow', () => { if (!document.hidden && !doors.isOpen()) watch.resume(); });

let onKey = null;
document.addEventListener('keydown', (e) => {
  if (doors.isOpen() || e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input, textarea')) return;
  onKey?.(e);
});

function screen(html, cls = '') {
  onKey = null;
  watch.stop();
  app.className = cls;
  app.innerHTML = html;
  window.scrollTo(0, 0);
}
const on = (sel, fn, root = app) => root.querySelectorAll(sel).forEach((el) => el.addEventListener('click', (e) => fn(el, e)));

// ───────── виды диспозиций и санкций ─────────

const VIDY = '#tema/zakon/vidy';
const vidy = createVidy({
  screen, on, app, state, save, today, watch, addAnswer, nb, count, ICON, FLOWER, topic: 'zakon',
  setKey: (fn) => { onKey = fn; },
});

// ───────── пробный экзамен ─────────

const ekzamen = createEkzamen({
  screen, on, app, state, save, today, watch, addAnswer, nb, count, ICON, FLOWER, esc,
  topicOf: (k) => subject.topics.find((t) => t.k === k),
  go: (hash) => go(hash),
});

// ───────── адреса: #, #tema/ключ, #tema/zakon/vidy, #ekzamen/вариант, #stat, #dveri ─────────

const DOORS = '#dveri';
let below = null; // страница, которая лежит под дверями
function route() {
  if (location.hash === DOORS) {
    if (below === null) { below = ''; home(); }
    watch.hold();
    doors.open();
    return;
  }
  const back = doors.isOpen();
  doors.close();
  if (!document.hidden) watch.resume();
  // подход, начатый до дверей, продолжается с того же вопроса
  if (back && location.hash === below && app.classList.contains('is-run')) return;
  below = location.hash;
  const [, topic] = location.hash.match(/^#tema\/([\w-]+)/) || [];
  const t = topic && subject.topics.find((x) => x.k === topic);
  if (location.hash === VIDY) vidy.start();
  else if (location.hash.split('/')[0] === EKZ) ekzamen.open(location.hash.split('/')[1]);
  else if (t) topicScreen(t);
  else if (location.hash === '#stat') statScreen({ screen, on, app, subject, state, nb, count, back: ICON.back, start: () => session(nextQueue(), { title: 'Сегодня' }) });
  else home();
}
window.addEventListener('hashchange', route);
const go = (hash) => {
  if (location.hash === hash || (!hash && !location.hash)) route();
  else location.hash = hash;
};

// ───────── три двери ─────────

// ?test: минута идёт за секунду, прогресс не сохраняется
const test = new URLSearchParams(location.search).has('test');
state.doors ||= {};
const doors = createDoors({
  test,
  store: test ? {} : state.doors,
  save: test ? () => {} : save,
  credit: (min, at) => {
    if (test) return;
    const d = today(at);
    d.min = (d.min || 0) + min;
  },
  inQuiz: () => app.classList.contains('is-run'),
  leave: () => go(below || ''),
});

// ───────── главная ─────────

const modeSwitch = () => `
  <div class="modes" role="radiogroup" aria-label="Как спрашивать">
    ${MODES.map(([k, t]) => `<button type="button" role="radio" aria-checked="${state.mode === k}" data-mode="${k}">${t}</button>`).join('')}
  </div>
  <p class="mode-hint" id="mode-hint">${MODE_HINT[state.mode]}</p>`;

function bindModes() {
  on('[data-mode]', (el) => {
    state.mode = el.dataset.mode;
    save();
    app.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-checked', String(b === el)));
    app.querySelector('#mode-hint').textContent = MODE_HINT[state.mode];
  });
}

function home() {
  const p = plan(subject, state);
  const all = progress(subject.facts, state);
  const t = state.days[dayKey()];
  const todo = p.due.length + p.todayNew;
  const lead = !all.seen
    ? `${count(all.total, 'карточка', 'карточки', 'карточек')} по ${count(subject.topics.length, 'теме', 'темам', 'темам')}`
    : todo
      ? [p.due.length && `повторить ${p.due.length}`, p.todayNew && `новых ${p.todayNew}`].filter(Boolean).join(', ')
      : 'На сегодня всё. Можно взять тему или билет';
  const tasks = subject.facts.filter((f) => f.task);
  const spent = t ? sum(state.days, [dayKey()]).sec : 0;
  const examValue = state.exam ? dayKey(state.exam) : '';

  screen(`
    <header class="top">
      <div class="brand">${FLOWER}<span>Параграф</span></div>
      ${subjects.length > 1 ? `<select id="subject" aria-label="Предмет">${subjects.map((s) => `<option value="${s.id}"${s === subject ? ' selected' : ''}>${esc(s.title)}</option>`).join('')}</select>` : ''}
    </header>
    <div class="home">
      <section class="hero">
        <h1>${esc(subject.title)}</h1>
        <p class="hero-sub">${esc(subject.sub)}</p>
        <div class="bar big" role="img" aria-label="Готовность ${Math.round(all.share * 100)} процентов"><i style="--v:${all.share}"></i></div>
        <p class="hero-stat"><b>${Math.round(all.share * 100)}%</b> готовности, выучено ${all.learned} из ${all.total}</p>
        <button class="btn primary" id="start">${!all.seen ? 'Начать' : todo ? 'Заниматься сегодня' : 'Ещё один подход'}</button>
        <p class="hero-lead">${lead}</p>
        ${modeSwitch()}
        <div class="duo">
          <button class="tile" id="ticket"><b>Билет</b><span>5 вопросов вслух</span></button>
          <button class="tile" id="miss"${p.miss.length ? '' : ' disabled'}><b>Ошибки</b><span>${p.miss.length ? count(p.miss.length, 'карточка', 'карточки', 'карточек') : 'пока нет'}</span></button>
          <button class="tile" id="tasks"><b>Задачи</b><span>${count(tasks.length, 'случай', 'случая', 'случаев')}</span></button>
          <button class="tile" id="stat"><b>Статистика</b><span>${spent >= 60 ? `сегодня ${clock(spent)}` : 'время и темы'}</span></button>
          <button class="tile wide" id="ekzamen"><b>Пробный экзамен</b><span>${count(EKZ_TOTAL, 'вариант', 'варианта', 'вариантов')}, из них настоящих ${EKZ_REAL}</span></button>
        </div>
        ${doors.tile()}
        <label class="exam">
          <span id="exam-text">${examText(p)}</span>
          <input type="date" id="exam" value="${examValue}" min="${dayKey()}" aria-label="Дата экзамена">
        </label>
        ${t?.n || t?.min ? `<p class="done-today">Сегодня ${[t.n && `${count(t.n, 'ответ', 'ответа', 'ответов')}, верных ${t.ok}`, t.min && `${spell(t.min)} за\u00a0дверями`].filter(Boolean).join(', ')}</p>` : ''}
      </section>
      <section class="topics" aria-label="Темы">
        <h2>Темы</h2>
        <ol>
          ${subject.topics.map((x) => {
            const g = progress(x.facts, state);
            const due = x.facts.filter((f) => state.facts[f.id]?.due <= Date.now()).length;
            return `<li><a class="topic" href="#tema/${x.k}">
              <span class="topic-t">${nb(x.title)}</span>
              <span class="topic-n">${due && g.seen ? `<em>${due} к повтору</em>` : `${g.seen} из ${g.total}`}</span>
              <span class="bar"><i style="--v:${g.share}"></i></span>
            </a></li>`;
          }).join('')}
        </ol>
      </section>
    </div>`, 'is-home');

  bindModes();
  on('#start', () => {
    session(nextQueue(), { title: 'Сегодня' });
  });
  on('#doors', () => go(DOORS));
  on('#stat', () => go('#stat'));
  on('#ekzamen', () => go(EKZ));
  on('#tasks', () => session(taskQueue(tasks), { title: 'Задачи', more: () => taskQueue(tasks) }));
  on('#ticket', () => session(ticket(subject), { title: 'Билет', mode: 'ticket' }));
  on('#miss', () => session(shuffle(p.miss).slice(0, 20), { title: 'Ошибки' }));
  app.querySelector('#exam').addEventListener('change', (e) => {
    state.exam = e.target.value ? new Date(`${e.target.value}T09:00`).getTime() : 0;
    save();
    home();
  });
  app.querySelector('#subject')?.addEventListener('change', (e) => {
    subject = subjects.find((s) => s.id === e.target.value);
    state.subject = subject.id;
    save();
    home();
  });
}

const taskQueue = (facts) => topicQueue({ facts }, state);

// План на сегодня, а когда он выполнен, следующие новые или случайные карточки
function nextQueue() {
  const q = dailyQueue(subject, state);
  if (q.length) return q;
  const { fresh } = plan(subject, state);
  return fresh.length ? fresh.slice(0, 15) : shuffle(subject.facts).slice(0, 15);
}

function examText(p) {
  if (!state.exam) return 'Когда экзамен?';
  const left = daysLeft(state.exam);
  if (!left) return 'Экзамен прошёл';
  return `До экзамена ${count(left, 'день', 'дня', 'дней')}${p.fresh.length ? `, по ${p.perDay} новых в день` : ''}`;
}

// ───────── тема и шпаргалка ─────────

const cite = (k) => (k ? `<div class="cite"><b>В конспекте</b>${k.map((x) => `<p>${nb(x)}</p>`).join('')}</div>` : '');
const example = (ex) => (ex ? `<p class="ex"><b>Пример</b>${nb(ex)}</p>` : '');
const factView = (a) => `
  ${a.text ? `<p>${nb(a.text)}</p>` : ''}
  ${a.list ? `<${a.ord ? 'ol' : 'ul'}>${a.list.map((x) => `<li>${nb(x)}</li>`).join('')}</${a.ord ? 'ol' : 'ul'}>` : ''}
  ${a.cats ? `<dl>${a.cats.map(([c, ex]) => `<div><dt>${nb(c)}</dt>${ex.map((x) => `<dd>${nb(x)}</dd>`).join('')}</div>`).join('')}</dl>` : ''}
  ${cite(a.cite)}${a.note ? `<p class="note">${nb(a.note)}</p>` : ''}${example(a.ex)}`;

function topicScreen(topic) {
  const g = progress(topic.facts, state);
  const tasks = topic.facts.filter((f) => f.task);
  const mark = (f) => {
    const s = state.facts[f.id];
    return !s ? '' : s.miss ? 'miss' : s.b >= 4 ? 'done' : 'seen';
  };
  screen(`
    <header class="top"><a class="icon-btn" href="#" aria-label="К темам">${ICON.back}</a></header>
    <div class="topic-page">
      <section class="topic-head">
        <h1>${nb(topic.title)}</h1>
        <p class="hero-sub">Пройдено ${g.seen} из ${g.total}. В конспекте со страницы ${topic.page}</p>
        <div class="bar big"><i style="--v:${g.share}"></i></div>
        <button class="btn primary" id="start">Повторить тему</button>
        <button class="btn second" id="tasks">Решать ${count(tasks.length, 'задачу', 'задачи', 'задач')}</button>
        ${topic.k === 'zakon' ? `<button class="btn second" id="vidy">Виды в\u00a0тексте, ${count(VIDY_TOTAL, 'статья', 'статьи', 'статей')}</button>` : ''}
        ${modeSwitch()}
      </section>
      <section class="sheet">
        <div class="sheet-head"><h2>Шпаргалка</h2><button class="link" id="all">Открыть всё</button></div>
        ${topic.facts.map((f) => {
          const a = answerOf(f);
          return `<details class="fact ${mark(f)}"><summary>${f.task ? '<small>Задача</small>' : ''}${nb(a.title)}</summary><div class="fact-body">${factView(a)}</div></details>`;
        }).join('')}
      </section>
    </div>`, 'is-topic');
  bindModes();
  on('#start', () => session(topicQueue(topic, state), { title: topic.title, back: `#tema/${topic.k}`, topic }));
  on('#tasks', () => session(taskQueue(tasks), { title: topic.title, back: `#tema/${topic.k}`, topic, more: () => taskQueue(tasks) }));
  on('#vidy', () => go(VIDY));
  // чтение шпаргалки считаем, пока открыт хотя бы один ответ
  app.querySelector('.sheet').addEventListener('toggle', () => {
    const reading = !!app.querySelector('.fact[open]');
    if (reading && !watch.on()) watch.start(topic.k, 'r');
    if (!reading) { watch.stop(); save(); }
  }, true);
  on('#all', (el) => {
    const open = el.textContent === 'Открыть всё';
    app.querySelectorAll('details').forEach((d) => { d.open = open; });
    el.textContent = open ? 'Свернуть всё' : 'Открыть всё';
  });
}

// ───────── подход ─────────

function session(facts, { title, back = '', mode = state.mode, topic = null, more = null } = {}) {
  // повтор ошибки ставится через несколько вопросов, не больше двух раз за подход
  const queue = facts.map((fact) => ({ fact, again: 0, last: null }));
  const total = queue.length;
  const res = { first: 0, missed: new Map(), n: 0 };
  let finished = 0;

  screen(`
    <header class="top run">
      <button class="icon-btn" id="quit" aria-label="Закончить">${ICON.close}</button>
      <div class="bar" role="progressbar" aria-label="${esc(title)}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="0"><i style="--v:0"></i></div>
      <span class="run-n" id="run-n"></span>
    </header>
    <div class="card" id="card"></div>
    <div class="dock" id="dock" aria-live="polite"></div>`, 'is-run');
  const card = app.querySelector('#card');
  const dock = app.querySelector('#dock');
  const bar = app.querySelector('.run .bar');
  on('#quit', () => (res.n ? finish() : go(back)));

  const step = () => {
    bar.firstElementChild.style.setProperty('--v', finished / total);
    bar.setAttribute('aria-valuenow', finished);
    app.querySelector('#run-n').textContent = `${finished} / ${total}`;
  };

  const next = () => {
    step();
    const item = queue.shift();
    if (!item) return finish();
    const box = state.facts[item.fact.id]?.b || 0;
    const m = mode === 'ticket' ? 'aloud' : mode;
    const kind = chooseKind(item.fact, { mode: m, box: item.again ? 0 : box, last: item.last });
    const q = build(item.fact, subject, kind);
    watch.start(item.fact.topic.k, 'q');
    window.scrollTo(0, 0);
    dock.innerHTML = '';
    dock.className = 'dock';
    onKey = null;
    show(q, card, dock, (grade, detail) => {
      record(item, q, grade);
      feedback(q, grade, detail, dock, next);
    });
    card.classList.remove('in');
    void card.offsetWidth;
    card.classList.add('in');
  };

  const record = (item, q, grade) => {
    const id = item.fact.id;
    const d = today();
    d.n++;
    if (grade === 2) d.ok++;
    if (!state.facts[id]) d.fresh++;
    addAnswer(d, item.fact, grade === 2);
    watch.touch();
    state.facts[id] = review(state.facts[id], grade, Date.now(), state.exam);
    res.n++;
    if (!item.again && grade === 2) res.first++;
    if (grade < 2) res.missed.set(id, item.fact);
    if (grade === 0 && item.again < 2) queue.splice(Math.min(4, queue.length), 0, { fact: item.fact, again: item.again + 1, last: q.kind });
    else finished++;
    save();
  };

  const finish = () => {
    watch.stop();
    save();
    const seen = Math.max(1, finished + queue.filter((x) => x.again).length);
    const share = res.first / seen;
    const missed = [...res.missed.values()];
    screen(`
      <div class="result">
        <div class="result-flower">${FLOWER}</div>
        <h1>${share === 1 ? 'Без ошибок' : share >= 0.7 ? 'Хороший подход' : 'Есть что повторить'}</h1>
        <p class="hero-sub">С первого раза ${res.first} из ${seen}</p>
        <div class="result-btns">
          ${missed.length ? '<button class="btn primary" id="retry">Повторить ошибки</button>' : ''}
          <button class="btn ${missed.length ? '' : 'primary'}" id="more">${mode === 'ticket' ? 'Новый билет' : 'Ещё подход'}</button>
          <button class="btn ghost" id="home">${topic ? 'К теме' : 'На главную'}</button>
        </div>
        ${missed.length ? `<section class="sheet"><div class="sheet-head"><h2>Перечитать</h2></div>
          ${missed.map((f) => { const a = answerOf(f); return `<details class="fact miss" open><summary>${nb(a.title)}</summary><div class="fact-body">${factView(a)}<p class="note">«${nb(f.topic.title)}», в конспекте со страницы ${f.topic.page}</p></div></details>`; }).join('')}
        </section>` : ''}
      </div>`, 'is-result');
    on('#home', () => go(back));
    on('#retry', () => session(shuffle(missed), { title: 'Ошибки', back, topic }));
    on('#more', () => {
      if (mode === 'ticket') return session(ticket(subject), { title, back, mode });
      session(more ? more() : topic ? topicQueue(topic, state) : nextQueue(), { title, back, topic, more });
    });
  };

  next();
}

// ───────── вопрос на экране ─────────

const LETTERS = 'АБВГДЕЖ';

function show(q, card, dock, done) {
  const long = q.q.length > 95;
  const head = `
    <p class="where">${nb(q.fact.topic.title)}</p>
    <h1 class="q${long ? ' long' : ''}">${nb(q.q)}</h1>
    ${q.quote ? `<p class="quote">${nb(q.quote)}</p>` : ''}`;
  ({ choice, multi, order, sort, open, check })[q.ui](q, card, dock, head, done);
}

const option = (o, i, multiple) => `
  <button type="button" class="option" data-i="${i}"${multiple ? ' aria-pressed="false"' : ''}>
    <span class="mark">${multiple ? ICON.check : LETTERS[i]}</span><span>${nb(upper(o.t))}</span>
  </button>`;

const digit = (e, n) => (/^[1-9]$/.test(e.key) && +e.key <= n ? +e.key - 1 : -1);

function choice(q, card, dock, head, done) {
  card.innerHTML = `${head}
    ${q.given ? `<ul class="given">${q.given.map((x) => `<li>${ICON.check}${nb(upper(x))}</li>`).join('')}</ul>` : ''}
    <div class="options">${q.options.map((o, i) => option(o, i)).join('')}</div>`;
  const btns = [...card.querySelectorAll('.option')];
  const answer = (i) => {
    if (btns[0].disabled) return;
    btns.forEach((b, j) => {
      b.disabled = true;
      b.classList.add(q.options[j].ok ? 'right' : j === i ? 'wrong' : 'dim');
    });
    done(q.options[i].ok ? 2 : 0);
  };
  btns.forEach((b, i) => b.addEventListener('click', () => answer(i)));
  onKey = (e) => { const i = digit(e, btns.length); if (i >= 0) answer(i); };
}

function multi(q, card, dock, head, done) {
  const total = q.options.filter((o) => o.ok).length;
  card.innerHTML = `${head}<p class="hint">Отметь все верные: их ${total}</p>
    <div class="options">${q.options.map((o, i) => option(o, i, true)).join('')}</div>`;
  dock.innerHTML = '<button class="btn primary" id="go" disabled>Проверить</button>';
  const btns = [...card.querySelectorAll('.option')];
  const goBtn = dock.querySelector('#go');
  const toggle = (b) => {
    if (b.disabled) return;
    b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
    goBtn.disabled = !btns.some((x) => x.getAttribute('aria-pressed') === 'true');
  };
  const submit = () => {
    if (goBtn.disabled) return;
    let slips = 0;
    btns.forEach((b, i) => {
      const on = b.getAttribute('aria-pressed') === 'true', { ok } = q.options[i];
      b.disabled = true;
      if (on !== ok) slips++;
      b.classList.add(ok ? (on ? 'right' : 'missed') : on ? 'wrong' : 'dim');
    });
    done(slips === 0 ? 2 : slips === 1 && total > 2 ? 1 : 0);
  };
  btns.forEach((b) => b.addEventListener('click', () => toggle(b)));
  goBtn.addEventListener('click', submit);
  onKey = (e) => {
    const i = digit(e, btns.length);
    if (i >= 0) toggle(btns[i]);
    else if (e.key === 'Enter') { e.preventDefault(); submit(); }
  };
}

function order(q, card, dock, head, done) {
  card.innerHTML = `${head}<p class="hint">Нажимай по порядку, с первого</p>
    <div class="options">${q.items.map((t, i) => `<button type="button" class="option" data-i="${i}"><span class="mark"></span><span>${nb(upper(t))}</span></button>`).join('')}</div>`;
  dock.innerHTML = '<button class="btn primary" id="go" disabled>Проверить</button>';
  const btns = [...card.querySelectorAll('.option')];
  const goBtn = dock.querySelector('#go');
  let seq = [];
  const paint = () => {
    btns.forEach((b, i) => {
      const n = seq.indexOf(i);
      b.classList.toggle('on', n >= 0);
      b.querySelector('.mark').textContent = n >= 0 ? n + 1 : '';
    });
    goBtn.disabled = seq.length < btns.length;
  };
  const tap = (i) => {
    if (btns[i].disabled) return;
    seq = seq.includes(i) ? seq.slice(0, seq.indexOf(i)) : [...seq, i];
    paint();
  };
  const submit = () => {
    if (goBtn.disabled) return;
    let slips = 0;
    btns.forEach((b, i) => {
      const want = q.right.indexOf(q.items[i]), ok = seq[want] === i;
      if (!ok) slips++;
      b.disabled = true;
      b.style.order = want;
      b.classList.add(ok ? 'right' : 'wrong');
      b.querySelector('.mark').textContent = want + 1;
    });
    done(slips === 0 ? 2 : slips <= 2 && btns.length > 3 ? 1 : 0);
  };
  btns.forEach((b, i) => b.addEventListener('click', () => tap(i)));
  goBtn.addEventListener('click', submit);
  onKey = (e) => {
    const i = digit(e, btns.length);
    if (i >= 0) tap(i);
    else if (e.key === 'Enter') { e.preventDefault(); submit(); }
  };
}

function sort(q, card, dock, head, done) {
  // все примеры лежат друг под другом, поэтому рамка сразу по самому длинному и кнопки не прыгают
  card.innerHTML = `${head}<div class="sort-now" id="now"><span class="sort-n"></span><div>${q.items.map((x) => `<p${x.t.length > 140 ? ' class="long"' : ''}>${nb(x.t)}</p>`).join('')}</div></div><div class="options cats">${q.cats.map((c, i) => `
    <button type="button" class="option" data-i="${i}"><span class="mark">${LETTERS[i]}</span><span>${nb(c)}</span></button>`).join('')}</div>
    <ul class="sorted" id="sorted"></ul>`;
  const now = card.querySelector('#now');
  const btns = [...card.querySelectorAll('.option')];
  const log = card.querySelector('#sorted');
  let i = 0, slips = 0, busy = false;
  const paint = () => {
    now.querySelector('.sort-n').textContent = `${i + 1} из ${q.items.length}`;
    now.querySelectorAll('p').forEach((p, n) => p.classList.toggle('on', n === i));
  };
  const answer = (j) => {
    if (busy || i >= q.items.length) return;
    const item = q.items[i], ok = q.cats[j] === item.c;
    if (!ok) slips++;
    busy = true;
    btns.forEach((b, n) => b.classList.add(q.cats[n] === item.c ? 'right' : n === j ? 'wrong' : 'dim'));
    log.insertAdjacentHTML('beforeend', `<li><span>${nb(item.t)}</span><b>${nb(item.c)}</b>${ok ? '' : `<small>Твой ответ: ${nb(lower(q.cats[j]))}</small>`}</li>`);
    setTimeout(() => {
      i++;
      busy = false;
      if (i < q.items.length) {
        btns.forEach((b) => b.classList.remove('right', 'wrong', 'dim'));
        paint();
      } else {
        now.remove();
        card.querySelector('.cats').remove();
        done(slips === 0 ? 2 : slips === 1 && q.items.length > 3 ? 1 : 0);
      }
    }, ok ? 420 : 1250);
  };
  btns.forEach((b, j) => b.addEventListener('click', () => answer(j)));
  onKey = (e) => { const j = digit(e, btns.length); if (j >= 0) answer(j); };
  paint();
}

const GRADES = [['Не помню', 0], ['Почти', 1], ['Помню', 2]];

function open(q, card, dock, head, done) {
  card.innerHTML = `${q.fact.task ? head.replace('<h1', '<p class="hint">Задача</p><h1') : head}<p class="hint" id="think">Ответь вслух или про себя</p><div class="answer" hidden>${`<p>${nb(q.answer)}</p>`}${cite(q.cite)}${q.note ? `<p class="note">${nb(q.note)}</p>` : ''}${example(q.fact.ex)}</div>`;
  dock.innerHTML = '<button class="btn primary" id="go">Показать ответ</button>';
  const reveal = () => {
    card.querySelector('#think').remove();
    card.querySelector('.answer').hidden = false;
    dock.innerHTML = `<div class="grades">${GRADES.map(([t, g]) => `<button class="btn g${g}" data-g="${g}">${t}</button>`).join('')}</div>`;
    on('[data-g]', (el) => done(+el.dataset.g, 'self'), dock);
    onKey = (e) => { const i = digit(e, 3); if (i >= 0) done(GRADES[i][1], 'self'); };
  };
  on('#go', reveal, dock);
  onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(); } };
}

function check(q, card, dock, head, done) {
  card.innerHTML = `${head}<p class="hint" id="think">Назови по памяти, всего ${count(q.points.length, 'пункт', 'пункта', 'пунктов')}${q.ord ? ' по порядку' : ''}</p>
    <div class="options" hidden>${q.points.map((t, i) => option({ t }, i, true)).join('')}</div>`;
  dock.innerHTML = '<button class="btn primary" id="go">Сверить</button>';
  const reveal = () => {
    const btns = [...card.querySelectorAll('.option')];
    card.querySelector('#think').textContent = 'Отметь то, что назвала';
    card.querySelector('.options').hidden = false;
    dock.innerHTML = '<button class="btn primary" id="go">Назвала 0 из ' + btns.length + '</button>';
    const goBtn = dock.querySelector('#go');
    const got = () => btns.filter((b) => b.getAttribute('aria-pressed') === 'true').length;
    const toggle = (b) => {
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      goBtn.textContent = `Назвала ${got()} из ${btns.length}`;
    };
    const submit = () => {
      if (goBtn.disabled) return;
      goBtn.disabled = true;
      btns.forEach((b) => { b.disabled = true; b.classList.add(b.getAttribute('aria-pressed') === 'true' ? 'right' : 'missed'); });
      const s = got() / btns.length;
      done(s === 1 ? 2 : s >= 0.6 ? 1 : 0, 'list');
    };
    btns.forEach((b) => b.addEventListener('click', () => toggle(b)));
    goBtn.addEventListener('click', submit);
    onKey = (e) => {
      const i = digit(e, btns.length);
      if (i >= 0) toggle(btns[i]);
      else if (e.key === 'Enter') { e.preventDefault(); submit(); }
    };
  };
  on('#go', reveal, dock);
  onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reveal(); } };
}

const WORDS = { 2: 'Верно', 1: 'Почти', 0: 'Неверно' };

function feedback(q, grade, how, dock, next) {
  if (how === 'self') return next();
  const lines = [];
  if (q.kind === 'odd') lines.push(`Сюда относятся: ${q.list.join(', ')}.`);
  if (q.kind === 'multi' && q.list.length > q.options.filter((o) => o.ok).length) lines.push(`Полностью: ${q.list.join(', ')}.`);
  const tail = [q.note, grade === 0 && `В конспекте тема со страницы ${q.fact.topic.page}.`].filter(Boolean);
  const p = (l) => `<p>${nb(l)}</p>`;
  dock.className = `dock said g${grade}`;
  dock.innerHTML = `<div class="said-text"><b>${WORDS[grade]}</b>${lines.map(p).join('')}${cite(q.cite)}${tail.map(p).join('')}${example(q.fact.ex)}</div>
    <button class="btn primary" id="next">Дальше</button>`;
  // разбор не должен закрывать верный ответ
  const right = [...app.querySelectorAll('.option.right, .option.missed')].pop();
  const hidden = right && innerWidth < 900 ? right.getBoundingClientRect().bottom + 12 - (innerHeight - dock.offsetHeight) : 0;
  if (hidden > 0) {
    const y = scrollY;
    window.scrollTo(0, y + hidden);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) app.querySelector('#card').animate([{ transform: `translateY(${scrollY - y}px)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.22, 1, .36, 1)' });
  }
  const b = dock.querySelector('#next');
  b.addEventListener('click', next, { once: true });
  onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onKey = null; next(); } };
}

route();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
