// Превращает факты в вопросы и считает, когда что повторять. Без DOM, поэтому проверяется из Node.

export const INTERVALS = [0, 1, 3, 7, 16, 35, 80]; // дни между повторами
export const LEARNED = 4; // с этой ступени факт считается выученным
const DAY = 864e5;

export const shuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const sample = (a, n) => shuffle(a).slice(0, n);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const lower = (s) => s[0].toLowerCase() + s.slice(1);
export const upper = (s) => s[0].toUpperCase() + s.slice(1);

const hash = (s) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};

// Плоский список фактов предмета с постоянными номерами
export function prepare(subject) {
  const facts = [];
  for (const topic of subject.topics) {
    topic.facts = topic.f.map((f) => {
      const fact = { ...f, id: `${f.home || topic.k}:${hash(f.t + (f.term || f.q))}`, topic };
      facts.push(fact);
      return fact;
    });
  }
  subject.facts = facts;
  subject.byId = new Map(facts.map((f) => [f.id, f]));
  return subject;
}

// ───────── какие виды вопросов можно сделать из факта ─────────

const FIT = 260; // определение длиннее не помещается вариантом ответа на экран телефона

export function kinds(fact) {
  if (fact.t === 'def') return { closed: fact.def.length <= FIT ? ['term', 'def'] : ['term'], open: ['open'] };
  if (fact.t === 'sort') return { closed: ['sort'], open: [] };
  if (fact.t === 'qa') return { closed: fact.w ? ['choice'] : [], open: ['open'] };
  const closed = [];
  if (fact.ord) closed.push('order');
  if (fact.trap.length >= 1) closed.push('multi');
  if (fact.items.length >= 3 && fact.trap.length >= 1) closed.push('odd');
  if (fact.items.length >= 3 && fact.items.length <= 6 && fact.trap.length >= 2) closed.push('missing');
  return { closed, open: ['check'] };
}

// Новое сначала узнаём среди вариантов, знакомое вспоминаем без подсказок
export function chooseKind(fact, { mode = 'mix', box = 0, last = null } = {}) {
  const k = kinds(fact);
  let pool;
  if (mode === 'test') pool = k.closed.length ? k.closed : k.open;
  else if (mode === 'aloud') pool = k.open.length ? k.open : k.closed;
  else {
    const wantOpen = Math.random() < (box === 0 ? 0.15 : box === 1 ? 0.45 : 0.7);
    pool = wantOpen && k.open.length ? k.open : k.closed.length ? k.closed : k.open;
    if (last && pool.length === 1 && pool[0] === last) pool = [...k.closed, ...k.open];
  }
  const fresh = pool.filter((x) => x !== last);
  return pick(fresh.length ? fresh : pool);
}

const near = (pool, len, n) =>
  sample([...pool].sort((a, b) => Math.abs(a.length - len) - Math.abs(b.length - len)).slice(0, n + 2), n);

export function build(fact, subject, kind) {
  const base = { fact, kind, note: fact.n || '', cite: fact.k };
  const ask = (o) => ({ ...base, ...o });

  if (fact.t === 'def') {
    const what = `${fact.who ? 'Кто такой' : 'Что такое'} ${lower(fact.term)}?`;
    if (kind === 'open') return ask({ ui: 'open', q: what, answer: upper(fact.def) + '.' });
    const same = fact.topic.facts.filter((f) => f.t === 'def' && f !== fact);
    const other = subject.facts.filter((f) => f.t === 'def' && f.topic !== fact.topic);
    if (kind === 'term') {
      const terms = sample(same, 3).map((f) => f.term);
      while (terms.length < 3) {
        const t = pick(other).term;
        if (!terms.includes(t)) terms.push(t);
      }
      return ask({ ui: 'choice', q: 'О чём речь?', quote: upper(fact.def) + '.', options: opts(fact.term, terms) });
    }
    const fit = (f) => f.def.length <= FIT;
    let defs = near(same.filter(fit).map((f) => f.def), fact.def.length, 2);
    if (defs.length < 2) defs = [...defs, ...near(other.filter(fit).map((f) => f.def), fact.def.length, 2 - defs.length)];
    return ask({ ui: 'choice', q: what, options: opts(upper(fact.def), defs.map(upper)) });
  }

  if (fact.t === 'qa') {
    if (kind === 'open') return ask({ ui: 'open', q: fact.q, answer: /[.!?]$/.test(fact.a) ? fact.a : fact.a + '.' });
    return ask({ ui: 'choice', q: fact.q, options: opts(fact.a, fact.w) });
  }

  if (fact.t === 'sort') {
    const names = fact.cats.map((c) => c[0]);
    const first = fact.cats.map(([c, ex]) => ({ t: pick(ex), c }));
    const rest = fact.cats.flatMap(([c, ex]) => ex.map((t) => ({ t, c }))).filter((x) => !first.some((y) => y.t === x.t));
    const items = shuffle([...first, ...sample(rest, Math.max(0, 6 - first.length))]);
    return ask({ ui: 'sort', q: fact.q, cats: names, items });
  }

  // перечень
  const { items, trap } = fact;
  if (kind === 'check') return ask({ ui: 'check', q: fact.q, points: items, ord: !!fact.ord });
  if (kind === 'order') {
    let mixed = shuffle(items);
    while (items.length > 1 && mixed.every((x, i) => x === items[i])) mixed = shuffle(items);
    return ask({ ui: 'order', q: fact.q, items: mixed, right: items });
  }
  if (kind === 'odd') {
    const wrong = pick(trap);
    return ask({ ui: 'choice', q: 'Что здесь лишнее?', quote: fact.q, options: opts(upper(wrong), sample(items, 3).map(upper)), list: items });
  }
  if (kind === 'missing') {
    const gone = pick(items);
    return ask({
      ui: 'choice', q: 'Чего не хватает?', quote: fact.q,
      given: items.filter((x) => x !== gone), options: opts(upper(gone), sample(trap, 3).map(upper)),
    });
  }
  const yes = sample(items, 5);
  const no = sample(trap, Math.min(3, 7 - yes.length));
  return ask({
    ui: 'multi', q: fact.q, list: items,
    options: shuffle([...yes.map((t) => ({ t: upper(t), ok: true })), ...no.map((t) => ({ t: upper(t), ok: false }))]),
  });
}

const opts = (right, wrong) => shuffle([{ t: right, ok: true }, ...wrong.map((t) => ({ t, ok: false }))]);

// Правильный ответ одним блоком: для разбора ошибок и шпаргалки
export function answerOf(fact) {
  if (fact.t === 'def') return { title: fact.term, text: upper(fact.def) + '.', cite: fact.k, note: fact.n, ex: fact.ex };
  if (fact.t === 'list') return { title: fact.q, list: fact.items, ord: fact.ord, cite: fact.k, note: fact.n, ex: fact.ex };
  if (fact.t === 'sort') return { title: fact.q, cats: fact.cats, cite: fact.k, note: fact.n, ex: fact.ex };
  return { title: fact.q, text: /[.!?]$/.test(fact.a) ? fact.a : fact.a + '.', cite: fact.k, note: fact.n, ex: fact.ex };
}

// ───────── повторение ─────────

// grade: 2 верно, 1 почти, 0 неверно. examAt не даёт повтору уехать за экзамен.
export function review(st, grade, now = Date.now(), examAt = 0) {
  const s = st || { b: 0, due: 0, n: 0, miss: 0 };
  const isDue = s.b === 0 || s.due <= now;
  let { b, due } = s;
  if (grade === 2) {
    if (isDue) {
      b = Math.min(INTERVALS.length - 1, b + 1);
      due = now + INTERVALS[b] * DAY;
    }
  } else if (grade === 1) {
    b = Math.max(1, b);
    due = now + DAY;
  } else {
    b = Math.max(1, Math.floor(b / 2));
    due = now + 6e5;
  }
  if (examAt > now + DAY && due > examAt - DAY) due = examAt - DAY;
  return { b, due, n: s.n + 1, miss: grade === 0 ? 2 : grade === 2 && s.miss ? s.miss - 1 : s.miss };
}

export const daysLeft = (examAt, now = Date.now()) => (examAt > now ? Math.ceil((examAt - now) / DAY) : 0);

export function plan(subject, state, now = Date.now()) {
  const due = [], fresh = [], miss = [];
  for (const f of subject.facts) {
    const s = state.facts[f.id];
    if (!s) fresh.push(f);
    else {
      if (s.due <= now) due.push(f);
      if (s.miss) miss.push(f);
    }
  }
  const left = daysLeft(state.exam, now);
  // последние три дня перед экзаменом только повторяем, новое раскладываем по дням до них
  const perDay = left ? Math.max(10, Math.ceil((fresh.length + state.newToday(now)) / Math.max(1, left - 3))) : 20;
  return { due, fresh, miss, left, perDay, todayNew: Math.max(0, Math.min(fresh.length, perDay - state.newToday(now))) };
}

// Подход не длиннее size: сначала то, что пора повторить, новое идёт вперемешку с ним
export function dailyQueue(subject, state, size = 20, now = Date.now()) {
  const p = plan(subject, state, now);
  const due = [...p.due].sort((a, b) => state.facts[a.id].due - state.facts[b.id].due);
  const fresh = p.fresh.slice(0, p.todayNew);
  const nDue = Math.min(due.length, Math.max(size - fresh.length, Math.ceil(size * 0.6)));
  const q = [...due.slice(0, nDue), ...fresh.slice(0, size - nDue)];
  return shuffle(q);
}

export function topicQueue(topic, state, size = 15, now = Date.now()) {
  const rank = (f) => {
    const s = state.facts[f.id];
    if (!s) return 1;
    return s.miss ? 0 : s.due <= now ? 0.5 : 2 + s.b;
  };
  return shuffle(shuffle(topic.facts).sort((a, b) => rank(a) - rank(b)).slice(0, size));
}

// Билет: два вопроса на перечни или сравнения вслух, определение и две задачи из разных тем
export function ticket(subject) {
  const used = new Set();
  const take = (test, n) => {
    const r = [];
    for (const f of shuffle(subject.facts)) {
      if (r.length === n) break;
      if (used.has(f.topic.k) || !test(f)) continue;
      used.add(f.topic.k);
      r.push(f);
    }
    return r;
  };
  return [
    ...take((f) => (f.t === 'list' && f.items.length >= 3) || (f.t === 'qa' && !f.w), 2),
    ...take((f) => f.t === 'def', 1),
    ...take((f) => f.task, 2),
  ];
}

export const progress = (facts, state) => {
  let seen = 0, learned = 0, sum = 0;
  for (const f of facts) {
    const s = state.facts[f.id];
    if (!s) continue;
    seen++;
    if (s.b >= LEARNED) learned++;
    sum += Math.min(s.b, LEARNED) / LEARNED;
  }
  return { total: facts.length, seen, learned, share: facts.length ? sum / facts.length : 0 };
};
