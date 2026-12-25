// Время и точность: секундомер по темам и подсчёт для экрана статистики. Без страницы, чтобы проверять из tools/check.mjs.

export const IDLE = 90_000; // дольше этого без единого касания не считаем: отошла или задумалась о другом
const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (t = Date.now()) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const shift = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const dateOf = (key) => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d); };

// add(тема, 'q' вопросы | 'r' шпаргалка, миллисекунды, момент)
export function createWatch({ add, now = Date.now }) {
  let what = null, last = 0, held = false;
  const settle = () => {
    const t = now();
    if (what && !held) {
      const ms = Math.min(IDLE, Math.max(0, t - last));
      if (ms) add(what.topic, what.kind, ms, t);
    }
    last = t;
  };
  return {
    start(topic, kind) { settle(); what = { topic, kind }; },
    stop() { settle(); what = null; },
    touch: settle,
    hold() { settle(); held = true; },
    resume() { if (held) { held = false; last = now(); } },
    on: () => !!what && !held,
  };
}

// ───── запись по дням: { n, ok, fresh, min, sec, over, tn, tok, t: { тема: { q, r, n, ok } } } ─────

const part = (day, k) => ((day.t ||= {})[k] ||= { q: 0, r: 0, n: 0, ok: 0 });

// over: сколько из этого времени шёл ещё и таймер дверей, иначе одни и те же минуты посчитаются дважды
export function addTime(day, topic, kind, ms, underTimer) {
  const s = ms / 1000;
  day.sec = (day.sec || 0) + s;
  if (underTimer) day.over = (day.over || 0) + s;
  part(day, topic)[kind] += s;
}
export function addAnswer(day, fact, right) {
  const p = part(day, fact.topic.k);
  p.n++;
  if (right) p.ok++;
  if (fact.task) { day.tn = (day.tn || 0) + 1; if (right) day.tok = (day.tok || 0) + 1; }
}

const doorsSec = (d) => Math.max(0, (d.min || 0) * 60 - (d.over || 0));
const daySec = (d) => (d.sec || 0) + doorsSec(d);
const busy = (d) => !!d && (d.n > 0 || daySec(d) >= 60);

export function sum(days, keys) {
  const r = { sec: 0, q: 0, r: 0, doors: 0, n: 0, ok: 0, tn: 0, tok: 0, active: 0, old: 0, t: {} };
  for (const k of keys) {
    const d = days[k];
    if (!d) continue;
    if (busy(d)) r.active++;
    r.sec += daySec(d);
    r.doors += doorsSec(d);
    r.n += d.n || 0;
    r.ok += d.ok || 0;
    r.tn += d.tn || 0;
    r.tok += d.tok || 0;
    let known = 0;
    for (const [id, p] of Object.entries(d.t || {})) {
      const x = (r.t[id] ||= { q: 0, r: 0, n: 0, ok: 0 });
      for (const f in x) x[f] += p[f] || 0;
      r.q += p.q;
      r.r += p.r;
      known += p.n;
    }
    r.old += Math.max(0, (d.n || 0) - known); // ответы до того, как появился учёт по темам
  }
  return r;
}

export function streak(days, now = Date.now()) {
  let d = new Date(now), n = 0;
  if (!busy(days[dayKey(d)])) d = shift(d, -1);
  while (busy(days[dayKey(d)])) { n++; d = shift(d, -1); }
  return n;
}

// Столбики графика: дни за неделю и месяц, недели или месяцы за всё время
export function buckets(days, period, now = Date.now()) {
  const end = new Date(now);
  const list = (n) => Array.from({ length: n }, (_, i) => shift(end, i - n + 1));
  if (period !== 'all') return list(period === 'week' ? 7 : 30).map((d) => ({ unit: 'day', from: d, to: d, keys: [dayKey(d)] }));

  const first = Object.keys(days).filter((k) => busy(days[k])).sort()[0];
  const start = first ? dateOf(first) : end;
  const monday = (d) => shift(d, -((d.getDay() + 6) % 7));
  const weeks = Math.round((monday(end) - monday(start)) / 6048e5) + 1;
  const out = [];
  const push = (unit, from, next) => {
    const keys = [];
    let to = from;
    for (let d = from; d < next && d <= end; d = shift(d, 1)) { keys.push(dayKey(d)); to = d; }
    out.push({ unit, from, to, keys });
  };
  if (weeks <= 26) {
    const n = Math.max(8, weeks);
    for (let i = n - 1; i >= 0; i--) { const f = shift(monday(end), -7 * i); push('week', f, shift(f, 7)); }
  } else {
    for (let d = new Date(start.getFullYear(), start.getMonth(), 1); d <= end;) {
      const next = new Date(d.getFullYear(), d.getMonth() + 1, 1);
      push('month', d, next);
      d = next;
    }
  }
  return out;
}

// Ровная шкала: не больше четырёх делений
export function scale(maxSec) {
  const max = Math.max(maxSec, 60) / 60;
  const step = [1, 2, 5, 10, 15, 30, 60, 120, 180, 300, 600, 1200, 3000].find((s) => max / s <= 4) || Math.ceil(max / 240) * 60;
  const n = Math.max(2, Math.ceil(max / step));
  return { top: n * step * 60, ticks: Array.from({ length: n + 1 }, (_, i) => i * step * 60) };
}

export function clock(sec) {
  if (sec < 59.5) return `${Math.round(sec)}\u00a0сек`;
  const m = Math.round(sec / 60), h = Math.floor(m / 60);
  return [h && `${h}\u00a0ч`, (m % 60 || !h) && `${m % 60}\u00a0мин`].filter(Boolean).join(' ');
}
export const percent = (ok, n) => (n ? Math.round((ok / n) * 100) : 0);

// Слабые темы: не меньше пяти ответов и верных меньше 80%
export const weak = (t) => Object.entries(t).filter(([, p]) => p.n >= 5 && p.ok / p.n < 0.8).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
