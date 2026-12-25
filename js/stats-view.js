// Экран статистики: период, время, график, точность и темы
import { sum, streak, buckets, scale, clock, percent, weak } from './stats.js';
import { progress } from './engine.js';

const MON = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const MONTH = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const FULL = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const DAY = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
const PERIODS = [['week', 'Неделя'], ['month', 'Месяц'], ['all', 'Всё время']];
const SORTS = [['time', 'По времени'], ['weak', 'Слабые'], ['order', 'По порядку']];
let period = 'week', sorting = 'time';

const name = (b) => {
  const d = (x) => `${x.getDate()}\u00a0${FULL[x.getMonth()]}`;
  if (b.unit === 'month') return `${MONTH[b.from.getMonth()]} ${b.from.getFullYear()}`;
  if (b.unit === 'week') {
    if (+b.from === +b.to) return d(b.from);
    return b.from.getMonth() === b.to.getMonth() ? `${b.from.getDate()}–${d(b.to)}` : `с\u00a0${d(b.from)} по\u00a0${d(b.to)}`;
  }
  return d(b.from);
};

function axis(list, i) {
  const b = list[i], d = b.from;
  if (b.unit === 'month') return list.length <= 12 || i % 3 === 0 ? MON[d.getMonth()] : '';
  if (b.unit === 'week') return i === 0 || d.getMonth() !== list[i - 1].from.getMonth() ? MON[b.to.getMonth()] : '';
  if (list.length <= 7) return DAY[d.getDay()];
  return (list.length - 1 - i) % 7 === 0 ? `${d.getDate()}\u00a0${MON[d.getMonth()]}` : '';
}

const seg = (items, cur, attr, label) => `<div class="modes three" role="radiogroup" aria-label="${label}">${items.map(([k, t]) => `<button type="button" role="radio" aria-checked="${k === cur}" data-${attr}="${k}">${t}</button>`).join('')}</div>`;

export function statScreen({ screen, on, app, subject, state, nb, count, back, start }) {
  const draw = (keep) => {
    const y = window.scrollY;
    const list = buckets(state.days, period);
    const cols = list.map((b) => sum(state.days, b.keys));
    const all = sum(state.days, list.flatMap((b) => b.keys));
    const ever = sum(state.days, Object.keys(state.days));
    const ready = progress(subject.facts, state);

    if (!ever.n && ever.sec < 1) {
      screen(`<header class="top"><a class="icon-btn" href="#" aria-label="На главную">${back}</a></header>
        <div class="stat"><h1>Статистика</h1><p class="hero-sub">Здесь будет время по дням и темам, точность и то, что стоит подтянуть. Пройди первый подход, и появятся цифры</p>
        <button class="btn primary" id="start">Начать</button></div>`, 'is-stat');
      on('#start', start);
      return;
    }

    const { top, ticks } = scale(Math.max(...cols.map((c) => c.sec)));
    let cur = cols.length - 1;
    const unit = { day: 'дням', week: 'неделям', month: 'месяцам' }[list[0].unit];
    const parts = [all.q >= 1 && `вопросы ${clock(all.q)}`, all.r >= 1 && `шпаргалки ${clock(all.r)}`, all.doors >= 1 && `таймер «Трёх дверей» ${clock(all.doors)}`].filter(Boolean);
    const run = streak(state.days);

    const rows = subject.topics.map((x, i) => {
      const p = all.t[x.k] || { q: 0, r: 0, n: 0, ok: 0 };
      return { x, i, ...p, sec: p.q + p.r, g: progress(x.facts, state) };
    });
    const touched = rows.filter((r) => r.sec >= 1 || r.n);
    const untouched = rows.filter((r) => !(r.sec >= 1 || r.n));
    const share = (r) => (r.n ? r.ok / r.n : 2);
    touched.sort({ time: (a, b) => b.sec - a.sec, weak: (a, b) => share(a) - share(b) || b.n - a.n, order: (a, b) => a.i - b.i }[sorting]);
    const maxT = Math.max(1, ...touched.map((r) => r.sec));
    const low = weak(all.t).map(([k, p]) => ({ p, x: subject.topics.find((t) => t.k === k) })).filter((r) => r.x).slice(0, 3);
    const theory = { n: all.n - all.old - all.tn, ok: Object.values(all.t).reduce((s, p) => s + p.ok, 0) - all.tok };

    screen(`
      <header class="top"><a class="icon-btn" href="#" aria-label="На главную">${back}</a></header>
      <div class="stat">
        <h1>Статистика</h1>
        ${seg(PERIODS, period, 'period', 'Период')}
        <div class="stat-cols">
          <section aria-label="Время">
            <p class="stat-big">${clock(all.sec)}</p>
            <p class="stat-sub">${parts.length ? parts.join(', ') : 'за это время занятий не было'}</p>
            <p class="chart-now" id="now" aria-live="polite"></p>
            <div class="chart" style="--n:${cols.length}" role="group" aria-label="Время по ${unit}">
              ${ticks.map((s) => `<span class="grid${s ? '' : ' base'}" style="bottom:${(s / top) * 100}%"><i>${s ? clock(s) : '0'}</i></span>`).join('')}
              <div class="cols">${cols.map((c, i) => `<button type="button" data-i="${i}" tabindex="-1" aria-label="${name(list[i])}: ${clock(c.sec)}, ${count(c.n, 'ответ', 'ответа', 'ответов')}"><i style="height:${c.sec ? Math.max(1.5, (c.sec / top) * 100) : 0}%"></i></button>`).join('')}</div>
            </div>
            <div class="axis" style="--n:${cols.length}" aria-hidden="true">${cols.map((c, i) => `<span>${axis(list, i)}</span>`).join('')}</div>
            <details class="as-table"><summary>Таблицей</summary><table><thead><tr><th>Когда</th><th>Время</th><th>Ответов</th><th>Верно</th></tr></thead><tbody>
              ${cols.map((c, i) => ({ c, i })).filter(({ c }) => c.sec || c.n).reverse().map(({ c, i }) => `<tr><td>${name(list[i])}</td><td>${clock(c.sec)}</td><td>${c.n}</td><td>${c.n ? `${percent(c.ok, c.n)}%` : ''}</td></tr>`).join('') || '<tr><td colspan="4">Пока пусто</td></tr>'}
            </tbody></table></details>
            <dl class="figs">
              <div><dt>Ответов</dt><dd>${all.n}</dd></div>
              <div><dt>Верных</dt><dd>${all.n ? `${percent(all.ok, all.n)}%` : 'нет'}</dd></div>
              <div><dt>На один вопрос</dt><dd>${all.n - all.old && all.q >= 1 ? clock(all.q / (all.n - all.old)) : 'нет'}</dd></div>
              <div><dt>В день занятий</dt><dd>${all.active ? clock(all.sec / all.active) : 'нет'}</dd></div>
              <div><dt>Дней подряд</dt><dd>${run}</dd></div>
              <div><dt>Готовность</dt><dd>${Math.round(ready.share * 100)}%</dd></div>
            </dl>
            ${all.tn && theory.n > 0 ? `<div class="versus"><h2>Теория и задачи</h2>
              ${[['Теория', theory.ok, theory.n], ['Задачи', all.tok, all.tn]].map(([t, ok, n]) => `<p><span>${t}</span><span class="bar"><i style="--v:${ok / n}"></i></span><b>${percent(ok, n)}%</b><small>верно ${ok} из ${n}</small></p>`).join('')}</div>` : ''}
          </section>
          <section aria-label="По темам">
            ${low.length ? `<h2>Что подтянуть</h2><div class="low">${low.map((r) => `<a href="#tema/${r.x.k}"><b>${nb(r.x.title)}</b><span>верно ${percent(r.p.ok, r.p.n)}%, ответов ${r.p.n}</span></a>`).join('')}</div>` : ''}
            <h2>Темы</h2>
            ${touched.length ? `${seg(SORTS, sorting, 'sort', 'Порядок тем')}
            <ol class="by-topic">${touched.map((r) => `<li><a href="#tema/${r.x.k}">
              <span class="topic-t">${nb(r.x.title)}</span><b>${clock(r.sec)}</b>
              <span class="len"><i style="width:${(r.sec / maxT) * 100}%"></i></span>
              <small>${[r.n && `верно ${percent(r.ok, r.n)}% из ${count(r.n, 'ответа', 'ответов', 'ответов')}`, `готовность ${Math.round(r.g.share * 100)}%`].filter(Boolean).join(', ')}</small>
            </a></li>`).join('')}</ol>` : '<p class="hero-sub">За этот период тем нет</p>'}
            ${all.old ? `<p class="note">${count(all.old, 'ответ', 'ответа', 'ответов')} до появления статистики: по темам и времени их не разложить</p>` : ''}
            ${untouched.length && touched.length ? `<details class="as-table"><summary>Не открывала за это время: ${untouched.length}</summary><ul>${untouched.map((r) => `<li><a href="#tema/${r.x.k}">${nb(r.x.title)}</a></li>`).join('')}</ul></details>` : ''}
            <p class="note">Время идёт, пока ты отвечаешь или читаешь шпаргалку. Если ничего не трогать полторы минуты, счёт останавливается</p>
          </section>
        </div>
      </div>`, 'is-stat');
    if (keep) window.scrollTo(0, y);

    const btns = [...app.querySelectorAll('.cols button')];
    const pick = (i, focus) => {
      cur = i;
      btns.forEach((b, j) => { b.classList.toggle('on', j === i); b.tabIndex = j === i ? 0 : -1; });
      const c = cols[i];
      app.querySelector('#now').innerHTML = `<b>${name(list[i])}</b> ${c.sec >= 1 || c.n ? `${clock(c.sec)}${c.n ? `, ${count(c.n, 'ответ', 'ответа', 'ответов')}, верных ${percent(c.ok, c.n)}%` : ''}` : 'без занятий'}`;
      if (focus) btns[i].focus();
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => pick(i));
      b.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && pick(i));
      b.addEventListener('keydown', (e) => {
        const to = { ArrowLeft: cur - 1, ArrowRight: cur + 1, Home: 0, End: btns.length - 1 }[e.key];
        if (to >= 0 && to < btns.length) { e.preventDefault(); pick(to, true); }
      });
    });
    pick(cur);
    const again = (sel) => app.querySelector(sel)?.focus({ preventScroll: true });
    on('[data-period]', (el) => { period = el.dataset.period; draw(true); again(`[data-period=${period}]`); });
    on('[data-sort]', (el) => { sorting = el.dataset.sort; draw(true); again(`[data-sort=${sorting}]`); });
  };
  draw();
}
