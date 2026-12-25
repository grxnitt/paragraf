// Тренажёр темы «Уголовный закон»: назвать вид диспозиции или санкции и выделить в тексте слова, которые его выдают.

import { VIDY, words, judge, judgeKinds } from '../data/vidy.js';
import { review, shuffle } from './engine.js';

const SIZE = 7; // статей за подход
const key = (m, x) => `${m}:${x.id}`;
export const VIDY_TOTAL = VIDY.d.list.length + VIDY.s.list.length;

export function createVidy({ screen, on, app, state, save, today, watch, addAnswer, nb, count, ICON, FLOWER, setKey, topic }) {
  const seen = () => (state.vidy ||= {});
  const back = `#tema/${topic}`;
  const names = (m, ks) => [...ks].map((k) => VIDY[m].kinds[k].name.toLowerCase());
  const ands = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} и ${a.at(-1)}` : a[0]);

  // слова признака подряд: ['без регистрации или без лицензии', …]
  function signs(x, k) {
    const by = new Map();
    for (const w of words(x.text)) if (w.k.includes(k)) by.set(w.m, [...(by.get(w.m) || []), w.t]);
    return [...by.values()].map((a) => a.join(' ').replace(/[,.]$/, ''));
  }
  const phrase = (x, k) => {
    const s = signs(x, k);
    return s.length > 3 ? `${s.slice(0, 3).join(', ')} и другие` : s.join('; ');
  };

  // ───── выбор: диспозиции или санкции ─────

  function start() {
    const st = seen();
    const done = (m) => VIDY[m].list.filter((x) => st[key(m, x)]);
    const tile = (m, about) => {
      const n = done(m).length, all = VIDY[m].list.length;
      return `<button class="tile vid-tile" data-m="${m}"><b>${VIDY[m].title}</b><span>${about}</span>
        <span class="bar"><i style="--v:${n / all}"></i></span><span>${n ? `Разобрано ${n} из ${all}` : count(all, 'статья', 'статьи', 'статей')}</span></button>`;
    };
    const kept = (m) => Object.entries(VIDY[m].kinds).map(([k, v]) => {
      const list = done(m).filter((x) => x.types.includes(k));
      return `<details class="fact"><summary>${v.name}${list.length ? `<small>${count(list.length, 'признак', 'признака', 'признаков')}</small>` : ''}</summary><div class="fact-body"><p>${nb(v.rule)}.</p>
        ${list.map((x) => `<p class="sign"><b>${nb(x.st)}</b>${nb(phrase(x, k))}</p>`).join('') || '<p class="note">Признаки появятся после разбора статей</p>'}</div></details>`;
    }).join('');
    screen(`
      <header class="top"><a class="icon-btn" href="${back}" aria-label="К теме">${ICON.back}</a></header>
      <div class="topic-page">
        <section class="topic-head">
          <h1>Виды в&nbsp;тексте статьи</h1>
          <p class="hero-sub">Читаешь статью, называешь вид и&nbsp;выделяешь слова, которые его выдали</p>
          <div class="vid-tiles">${tile('d', 'Как описано преступление')}${tile('s', 'Какое наказание указано')}</div>
        </section>
        <section class="sheet"><div class="sheet-head"><h2>Мои признаки</h2></div>
          <p class="vid-group">Диспозиции</p>${kept('d')}<p class="vid-group">Санкции</p>${kept('s')}</section>
      </div>`, 'is-topic');
    on('[data-m]', (b) => run(b.dataset.m));
  }

  // сначала ошибки и то, что пора повторить, потом новое, а в пройденном то, что реже встречалось
  function queueOf(m) {
    const now = Date.now(), st = seen();
    const rank = (x) => { const s = st[key(m, x)]; return !s ? 1 : s.miss || s.due <= now ? 0 : 2; };
    return shuffle(VIDY[m].list).sort((a, b) => rank(a) - rank(b) || (st[key(m, a)]?.n || 0) - (st[key(m, b)]?.n || 0)).slice(0, SIZE);
  }

  // ───── подход ─────

  function run(m, list = queueOf(m)) {
    const V = VIDY[m];
    const queue = list.map((x) => ({ x, again: 0 }));
    const total = queue.length;
    const missed = new Set();
    let finished = 0, first = 0, answered = 0;
    screen(`
      <header class="top run">
        <button class="icon-btn" id="quit" aria-label="Закончить">${ICON.close}</button>
        <div class="bar" role="progressbar" aria-label="${V.title}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="0"><i style="--v:0"></i></div>
        <span class="run-n" id="run-n"></span>
      </header>
      <div class="card" id="card"></div>
      <div class="dock" id="dock" aria-live="polite"></div>`, 'is-run');
    const card = app.querySelector('#card');
    const dock = app.querySelector('#dock');
    const bar = app.querySelector('.run .bar');
    on('#quit', () => (answered ? finish() : start()));

    const next = () => {
      bar.firstElementChild.style.setProperty('--v', finished / total);
      bar.setAttribute('aria-valuenow', finished);
      app.querySelector('#run-n').textContent = `${finished} / ${total}`;
      const item = queue.shift();
      if (!item) return finish();
      watch.start(topic, 'q');
      window.scrollTo(0, 0);
      article(V, item.x, card, dock, (grade) => {
        const id = key(m, item.x), d = today();
        d.n++;
        if (grade === 2) d.ok++;
        addAnswer(d, { topic: { k: topic } }, grade === 2);
        watch.touch();
        seen()[id] = review(seen()[id], grade, Date.now(), state.exam);
        answered++;
        if (!item.again && grade === 2) first++;
        if (grade < 2) missed.add(item.x);
        if (grade < 2 && item.again < 1) queue.splice(Math.min(3, queue.length), 0, { x: item.x, again: 1 });
        else finished++;
        save();
      }, next);
      card.classList.remove('in');
      void card.offsetWidth;
      card.classList.add('in');
    };

    const finish = () => {
      watch.stop();
      save();
      const done = Math.max(1, finished + queue.filter((q) => q.again).length);
      const other = m === 'd' ? 's' : 'd';
      const left = V.list.filter((x) => !seen()[key(m, x)]).length;
      screen(`
        <div class="result">
          <div class="result-flower">${FLOWER}</div>
          <h1>${first === done ? 'Без ошибок' : first / done >= 0.7 ? 'Хороший подход' : 'Есть что повторить'}</h1>
          <p class="hero-sub">С первого раза ${first} из ${done}${left ? `. Новых статей осталось ${left}` : ''}</p>
          <div class="result-btns">
            ${missed.size ? '<button class="btn primary" id="retry">Повторить ошибки</button>' : ''}
            <button class="btn ${missed.size ? '' : 'primary'}" id="more">Ещё ${V.title.toLowerCase()}</button>
            <button class="btn" id="other">${VIDY[other].title}</button>
            <button class="btn ghost" id="home">Мои признаки</button>
          </div>
          ${missed.size ? `<section class="sheet"><div class="sheet-head"><h2>Перечитать</h2></div>${[...missed].map((x) => `
            <details class="fact miss" open><summary>${nb(x.st)}. ${nb(x.title)}</summary><div class="fact-body">
              ${[...x.types].map((k) => `<p class="sign"><b>${V.kinds[k].name}</b>${nb(phrase(x, k))}</p><p class="note">${nb(x.why[k])}</p>`).join('')}</div></details>`).join('')}</section>` : ''}
        </div>`, 'is-result');
      on('#retry', () => run(m, shuffle([...missed])));
      on('#more', () => run(m));
      on('#other', () => run(other));
      on('#home', start);
    };
    next();
  }

  // ───── одна статья: сначала вид, потом признаки по одному на каждый вид ─────

  function article(V, x, card, dock, done, next) {
    const m = V === VIDY.d ? 'd' : 's';
    const ws = words(x.text);
    const ks = Object.keys(V.kinds);
    dock.className = 'dock';
    card.innerHTML = `
      <h1 class="q" id="ask">${V.ask}</h1>
      <p class="hint" id="tip">Видов может быть несколько</p>
      <div class="verdict" id="verdict" hidden></div>
      <article class="law"><header><b>${nb(x.st)}</b><span>${nb(x.title)}</span></header>
        <p class="law-text">${ws.map((w, i) => `<span class="w" data-i="${i}">${w.t.replace(/</g, '&lt;')}</span>`).join(' ')}</p>
        ${x.cut ? '<small>Сокращено, в кодексе текст длиннее</small>' : ''}</article>
      <div class="options" id="kinds">${ks.map((k) => `<button type="button" class="option" aria-pressed="false" data-k="${k}"><span class="mark">${ICON.check}</span><span>${V.kinds[k].name}</span></button>`).join('')}</div>`;
    dock.innerHTML = '<button class="btn primary" id="go" disabled>Проверить</button>';
    const btns = [...card.querySelectorAll('#kinds .option')];
    const chosen = () => btns.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.dataset.k);
    const toggle = (b) => {
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      dock.querySelector('#go').disabled = !chosen().length;
    };
    btns.forEach((b) => b.addEventListener('click', () => toggle(b)));

    const need = [...x.types];
    let grade = 2;
    const submitKinds = () => {
      const mine = chosen();
      if (!mine.length) return;
      grade = judgeKinds(x, mine);
      const wrong = mine.filter((k) => !need.includes(k) && !(x.also || '').includes(k));
      const extra = mine.filter((k) => !need.includes(k) && (x.also || '').includes(k));
      const v = card.querySelector('#verdict');
      v.innerHTML = `<b class="g${grade}">${['Неверно', 'Почти', 'Верно'][grade]}</b>
        <ul>${need.map((k) => `<li class="${mine.includes(k) ? 'yes' : 'no'}">${V.kinds[k].name}</li>`).join('')}${extra.map((k) => `<li class="yes">${V.kinds[k].name}</li>`).join('')}${wrong.map((k) => `<li class="bad">${V.kinds[k].name}</li>`).join('')}</ul>`;
      v.hidden = false;
      card.querySelector('#kinds').remove();
      mark(0);
    };
    dock.querySelector('#go').addEventListener('click', submitKinds);
    setKey((e) => {
      const i = /^[1-9]$/.test(e.key) ? +e.key - 1 : -1;
      if (btns[i]) toggle(btns[i]);
      else if (e.key === 'Enter') { e.preventDefault(); submitKinds(); }
    });

    const spans = [...card.querySelectorAll('.w')];
    const text = card.querySelector('.law-text');
    const pen = marker(text, spans);

    function mark(n) {
      const k = need[n];
      const kind = V.kinds[k];
      dock.className = 'dock';
      dock.innerHTML = `<button class="btn primary" id="go" disabled>Это признак</button><button class="link" id="skip">Не вижу признак</button>`;
      card.querySelector('#ask').textContent = `Что выдаёт ${kind.acc}?`;
      card.querySelector('#tip').textContent = 'Веди по словам или нажимай на них';
      spans.forEach((s) => { s.className = 'w'; });
      const goBtn = dock.querySelector('#go');
      window.scrollTo({ top: 0 });
      pen.start((picked) => { goBtn.disabled = !picked.length; });
      const submit = () => {
        const picked = pen.stop();
        const r = judge(ws, picked, k);
        if (!r.ok) grade = Math.min(grade, 1);
        ws.forEach((w, i) => {
          const hot = w.k.includes(k), mine = picked.includes(i);
          spans[i].className = `w${hot ? (r.found.has(w.m) ? ' w-got' : ' w-lost') : mine && !r.ok ? ' w-extra' : ''}`;
        });
        edges(spans, ['w-got', 'w-lost', 'w-extra']);
        const last = n === need.length - 1;
        if (last) done(grade);
        const also = last && x.also ? names(m, x.also) : [];
        const tone = r.ok ? 2 : r.wide ? 1 : 0;
        dock.className = `dock said g${tone}`;
        dock.innerHTML = `<div class="said-text"><b>${r.ok ? 'Да, это признак' : r.wide ? 'Признак внутри, но выделено лишнее' : picked.length ? 'Признак в других словах' : 'Вот признак'}</b><p>${nb(x.why[k])}</p>
          ${last && x.n ? `<p>${nb(x.n)}</p>` : also.length ? `<p>${nb(`Ещё она ${ands(also)}.`)}</p>` : ''}
          ${last ? `<p class="from">${x.by ? `Пример со страницы ${x.page}, вид определён по правилу` : `Вид назван в конспекте на странице ${x.page}`}</p>` : ''}</div>
          <button class="btn primary" id="next">${last ? 'Дальше' : `Теперь ${V.kinds[need[n + 1]].name.toLowerCase()}`}</button>`;
        // первый признак остаётся на виду над разбором
        const s = card.querySelector('.w-got, .w-lost');
        const low = s ? s.getBoundingClientRect().bottom + 40 - (innerHeight - dock.offsetHeight) : 0;
        if (low > 0 && innerWidth < 900) window.scrollBy(0, low);
        const step = () => { setKey(null); if (last) next(); else mark(n + 1); };
        dock.querySelector('#next').addEventListener('click', step, { once: true });
        setKey((e) => { if (e.key === 'Enter') { e.preventDefault(); step(); } });
      };
      goBtn.addEventListener('click', submit);
      dock.querySelector('#skip').addEventListener('click', () => { pen.clear(); submit(); });
      setKey((e) => { if (e.key === 'Enter' && !goBtn.disabled) { e.preventDefault(); submit(); } else pen.key(e); });
    }
  }

  return { start };
}

// скругления только по краям выделенного куска
function edges(spans, classes) {
  spans.forEach((s, i) => {
    const c = classes.find((x) => s.classList.contains(x));
    s.classList.toggle('a', !!c && !spans[i - 1]?.classList.contains(c));
    s.classList.toggle('z', !!c && !spans[i + 1]?.classList.contains(c));
  });
}

// Маркер: провести по словам или нажать на слово. Нажатие на выделенное снимает его.
// По вертикали страница листается как обычно.
function marker(text, spans) {
  let picked = new Set(), base = null, from = -1, erase = false, moved = false, x0 = 0, y0 = 0, live = false, changed = () => {}, cur = 0;
  const paint = () => {
    spans.forEach((s, i) => s.classList.toggle('on', picked.has(i)));
    edges(spans, ['on']);
    changed([...picked]);
  };
  const range = (to) => {
    picked = new Set(base);
    for (let i = Math.min(from, to); i <= Math.max(from, to); i++) erase ? picked.delete(i) : picked.add(i);
    paint();
  };
  // палец часто попадает в пробел или между строк, тогда берём ближайшее слово
  const wordAt = ({ clientX: x, clientY: y }) => {
    let best = -1, d = 26;
    spans.forEach((s, i) => {
      for (const r of s.getClientRects()) {
        const k = Math.max(r.left - x, 0, x - r.right) + 1.5 * Math.max(r.top - y, 0, y - r.bottom);
        if (k < d) { d = k; best = i; }
      }
    });
    return best;
  };
  text.addEventListener('pointerdown', (e) => {
    if (!live || e.button || !e.isPrimary) return;
    from = wordAt(e);
    if (from < 0) return;
    base = new Set(picked);
    erase = base.has(from);
    moved = false;
    [x0, y0] = [e.clientX, e.clientY];
    text.setPointerCapture(e.pointerId);
  });
  text.addEventListener('pointermove', (e) => {
    if (from < 0) return;
    if (!moved && Math.hypot(e.clientX - x0, e.clientY - y0) < 7) return;
    moved = true;
    const i = wordAt(e);
    if (i >= 0) range(i);
  });
  text.addEventListener('pointerup', () => {
    if (from < 0) return;
    if (!moved) range(from);
    cur = from;
    from = -1;
  });
  text.addEventListener('pointercancel', () => {
    if (from < 0) return;
    picked = base;
    from = -1;
    paint();
  });
  return {
    start(fn) { picked = new Set(); changed = fn; live = true; text.classList.add('live'); paint(); },
    stop() {
      live = false;
      from = -1;
      text.classList.remove('live');
      spans.forEach((s) => s.classList.remove('cur'));
      return [...picked].sort((a, b) => a - b);
    },
    clear() { picked = new Set(); },
    // с клавиатуры: стрелки ходят по словам, пробел выделяет
    key(e) {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) cur = Math.max(0, Math.min(spans.length - 1, cur + (text.querySelector('.cur') ? d : 0)));
      else if (e.key === ' ') picked.has(cur) ? picked.delete(cur) : picked.add(cur);
      else return;
      e.preventDefault();
      paint();
      spans.forEach((s, i) => s.classList.toggle('cur', i === cur));
    },
  };
}
