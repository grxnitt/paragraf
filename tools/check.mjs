// Проверка вопросов: node tools/check.mjs
import * as St from '../js/stats.js';
import primery from '../data/primery.js';
import doslovno from '../data/doslovno.js';
import * as T from '../js/timer.js';
import { SCENE } from '../js/doors-scenes.js';
import { VIDY, words, judge, judgeKinds } from '../data/vidy.js';
import subjects from '../data/subjects.js';
import { prepare, kinds, build, review, ticket, dailyQueue } from '../js/engine.js';

const bad = [];
const lower = (s) => s.toLowerCase();
const say = (f, m) => bad.push(`${f.id} «${(f.term || f.q).slice(0, 60)}»: ${m}`);
let built = 0, facts = 0;
const longest = { qa: [0, 0], def: [0, 0] };

for (const s of subjects) {
  prepare(s);
  facts += s.facts.length;
  if (s.byId.size !== s.facts.length) bad.push(`${s.id}: повторяются номера фактов`);
  for (const t of s.topics) if (!t.page) bad.push(`${t.k}: нет страницы`);
  for (const f of s.facts) {
    const all = JSON.stringify(f, (k, v) => (k === 'topic' ? undefined : v));
    if (/undefined|\s{2}|[—–](?!\d)|\.\.|,\s*,/.test(all.replace(/\d–\d|[IVX]–[IVX]/g, ''))) say(f, 'лишние знаки: ' + all.match(/.{12}(undefined|\s{2}|[—–]|\.\.).{0,12}/)?.[0]);
    if (f.t === 'list') {
      // длина не должна выдавать лишнее
      const mean = (a) => a.reduce((n, x) => n + x.length, 0) / a.length;
      if (f.trap.length && mean(f.items) > mean(f.trap) * 2.2 && mean(f.items) - mean(f.trap) > 40) say(f, `верные пункты заметно длиннее: ${Math.round(mean(f.items))} против ${Math.round(mean(f.trap))}`);
      const u = new Set([...f.items, ...f.trap].map((x) => x.toLowerCase()));
      if (u.size !== f.items.length + f.trap.length) say(f, 'повтор среди пунктов');
    }
    if (f.t === 'sort') {
      const ex = f.cats.flatMap((c) => c[1]);
      if (new Set(ex).size !== ex.length) say(f, 'повтор примеров');
      if (f.cats.length < 2 || f.cats.length > 6) say(f, 'категорий ' + f.cats.length);
    }
    if (f.w) {
      if (f.w.length !== 3) say(f, 'неверных ' + f.w.length);
      longest.qa[1]++;
      if (f.w.every((w) => w.length < f.a.length)) longest.qa[0]++;
      const m = Math.max(...f.w.map((w) => w.length));
      if (f.a.length > m * 1.7 && f.a.length - m > 18) say(f, `верный вариант заметно длиннее: ${f.a.length} против ${m}`);
    }
    const k = kinds(f);
    if (!k.closed.length && !k.open.length) say(f, 'нет ни одного вида вопроса');
    for (const kind of [...k.closed, ...k.open]) for (let i = 0; i < 30; i++) {
      const q = build(f, s, kind);
      built++;
      if (!q.q) say(f, kind + ': пустой вопрос');
      if (q.options) {
        const ok = q.options.filter((o) => o.ok).length;
        const uniq = new Set(q.options.map((o) => o.t.toLowerCase())).size;
        if (uniq !== q.options.length) say(f, kind + ': одинаковые варианты');
        if (q.ui === 'choice' && ok !== 1) say(f, `${kind}: верных ${ok}`);
        if (q.ui === 'choice' && q.options.length < 2) say(f, `${kind}: вариантов ${q.options.length}`);
        if (q.ui === 'multi' && (ok < 1 || ok === q.options.length)) say(f, kind + ': всё верно или всё неверно');
      }
      if (q.ui === 'sort') {
        if (new Set(q.items.map((x) => x.c)).size !== q.cats.length) say(f, 'сортировка: пустая категория');
      }
      if (q.ui === 'order' && q.items.every((x, j) => x === q.right[j])) say(f, 'порядок уже верный');
    }
  }
  const st = { facts: {}, newToday: () => 0 };
  for (let i = 0; i < 200; i++) if (ticket(s).length !== 5) { bad.push('билет не из 5 вопросов'); break; }
  if (dailyQueue(s, st).length !== 20) bad.push('первый подход не из 20 вопросов');
}

const now = Date.now(), D = 864e5;
let st = review(null, 2, now);
const eq = (a, b, m) => a === b || bad.push(`повторы, ${m}: ${a} вместо ${b}`);
eq(st.b, 1, 'первая ступень'); eq(st.due, now + D, 'повтор завтра');
eq(review(st, 2, now + 1000).b, 1, 'раньше срока ступень не растёт');
eq(review(st, 2, now + D).b, 2, 'в срок растёт');
eq(review({ b: 5, due: 0, n: 5, miss: 0 }, 0, now).b, 2, 'ошибка опускает');
eq(review({ b: 4, due: 0, n: 5, miss: 0 }, 2, now, now + 10 * D).due, now + 9 * D, 'не позже чем за день до экзамена');

// «Три двери»
{
  const M = 60000, looks = () => [0, 1, 2], tq = (x, y, m) => JSON.stringify(x) === JSON.stringify(y) || bad.push(`двери, ${m}: ${JSON.stringify(x)} вместо ${JSON.stringify(y)}`);
  const s = T.blank();
  T.start(s, now, M);
  tq(T.advance(s, now + 30 * M - 1, M, looks).length, 0, 'раньше времени ничего');
  tq([T.advance(s, now + 30 * M, M, looks).map((l) => l.what), s.phase, s.done], [['study'], 'rest', [30]], 'через 30 минут отдых');
  tq([T.advance(s, now + 35 * M, M, looks).map((l) => l.what), s.phase], [['rest'], 'doors'], 'через 35 минут двери');
  tq(s.deal.times.slice().sort(), [10, 30, 90], 'за дверями 10, 30 и 90');
  const t = T.open(s, 1);
  T.enter(s, now + 36 * M, M);
  tq([s.phase, s.end], ['study', now + (36 + t) * M], 'за дверью столько, сколько выпало');
  T.pause(s, now + 40 * M);
  tq([T.advance(s, now + 500 * M, M, looks).length, T.remain(s, now + 500 * M)], [0, (t - 4) * M], 'на паузе время стоит');
  T.pause(s, now + 500 * M);
  tq(T.stop(s, now + 503.5 * M, M), 7, 'раньше конца идут целые минуты');
  tq([s.phase, T.total(s)], ['end', 37], 'итог');
  const z = T.blank();
  T.start(z, now, M);
  tq([T.advance(z, now + 60 * M, M, looks).map((l) => l.what), z.phase], [['study', 'rest'], 'doors'], 'телефон был заблокирован');
  const y = T.blank();
  T.start(y, now, M);
  T.advance(y, now + 20 * 60 * M, M, looks);
  tq([y.phase, y.done], ['idle', [30]], 'вчерашние двери закрываются, минуты остаются');
  const seen = [], b = T.blank();
  const all = T.SCENES.length;
  for (let i = 0; i < all * 50; i++) seen.push(T.drawScene(b));
  for (let i = 0; i < all * 50; i += all) if (new Set(seen.slice(i, i + all)).size !== all) { bad.push('сюрпризы повторились раньше, чем вышли все'); break; }
  // очередь осталась от версии, где сюрпризов было десять
  const old = { ...T.blank(), known: undefined, bag: ['kot', 'sud'], seen: T.SCENES.slice(0, 9) };
  const fresh = Array.from({ length: all - 9 }, () => T.drawScene(old));
  tq(fresh.slice().sort(), T.SCENES.slice(9).sort(), 'новые сюрпризы идут первыми');
  if (seen.some((x, i) => x === seen[i + 1])) bad.push('один сюрприз два раза подряд');
  // цифры в части сюрпризов нарисованы вручную, поэтому каждая комната должна уметь каждое время
  for (const k of T.SCENES) for (const t of T.TIMES) {
    try { if (/undefined|NaN/.test(SCENE[k].room(t, 0, 1) + (SCENE[k].front?.(t) || ''))) throw Error('пустое место'); } catch (e) { bad.push(`сюрприз ${k} не рисует ${t}: ${e.message}`); }
  }
}

// время, статистика
{
  const same = (x, y, m) => JSON.stringify(x) === JSON.stringify(y) || bad.push(`статистика, ${m}: ${JSON.stringify(x)} вместо ${JSON.stringify(y)}`);
  let t = new Date(2026, 11, 25, 12).getTime();
  const log = {}, w = St.createWatch({ now: () => t, add: (k, kind, ms) => { log[k + kind] = (log[k + kind] || 0) + ms / 1000; } });
  const pass = (s) => { t += s * 1000; };
  pass(50); w.start('vina', 'q'); pass(20); w.touch(); pass(15); w.start('stadii', 'q');
  same(log, { vinaq: 35 }, 'время идёт теме вопроса');
  pass(3600); w.touch();
  same(log.stadiiq, 90, 'ушла на час, засчитано полторы минуты');
  w.hold(); pass(500); w.touch(); w.resume(); pass(10); w.stop(); pass(40); w.touch();
  same(log.stadiiq, 100, 'свёрнутый сайт не считается');

  const day = { n: 0, ok: 0, fresh: 0 };
  St.addTime(day, 'vina', 'q', 600_000, true);
  St.addTime(day, 'vina', 'r', 120_000, false);
  day.min = 30; day.n = 3; day.ok = 2;
  St.addAnswer(day, { topic: { k: 'vina' }, task: true }, true);
  St.addAnswer(day, { topic: { k: 'otkaz' } }, false);
  const k = St.dayKey(t), r = St.sum({ [k]: day }, [k]);
  same([r.sec, r.doors, r.q, r.r], [600 + 120 + 1200, 1200, 600, 120], 'таймер дверей и ответы не складываются дважды');
  same([r.old, r.tn, r.tok, r.t.otkaz.n], [1, 1, 1, 1], 'ответы по темам');
  same(St.sum({ [k]: { n: 5, ok: 4, fresh: 5 } }, [k]).old, 5, 'старые записи читаются');

  const D1 = (n) => St.dayKey(new Date(2026, 11, 25 - n).getTime()), one = { n: 1, ok: 1 };
  same(St.streak({ [D1(1)]: one, [D1(2)]: one, [D1(4)]: one }, t), 2, 'дни подряд, сегодня ещё впереди');
  const days = { [D1(0)]: one, [D1(100)]: one, [D1(200)]: one };
  for (const p of ['week', 'month', 'all']) {
    const keys = St.buckets(days, p, t).flatMap((b) => b.keys);
    same(new Set(keys).size, keys.length, `${p}: дни не повторяются`);
    same(keys.at(-1), k, `${p}: последний день сегодня`);
  }
  same(St.sum(days, St.buckets(days, 'all', t).flatMap((b) => b.keys)).n, 3, 'за всё время попадают все дни');
  same(St.buckets({ ...days, [D1(100)]: one, [D1(200)]: undefined }, 'all', t)[0].unit, 'week', 'меньше полугода по неделям');
  same(St.buckets(days, 'all', t)[0].unit, 'month', 'больше полугода по месяцам');
  for (const s of [0, 40, 61, 900, 5000, 40000, 900000]) { const c = St.scale(s); if (c.top < s || c.ticks.length > 6) bad.push(`шкала для ${s}: ${JSON.stringify(c)}`); }
  same(['clock'].map(() => [St.clock(59.6), St.clock(3600), St.clock(5400)])[0], ['1\u00a0мин', '1\u00a0ч', '1\u00a0ч 30\u00a0мин'], 'запись времени');
}

// виды диспозиций и санкций: у каждого названного вида есть признак в тексте и объяснение
let laws = 0;
for (const V of Object.values(VIDY)) {
  if (new Set(V.list.map((x) => x.id)).size !== V.list.length) bad.push(`${V.title}: статья повторяется`);
  for (const x of V.list) {
    laws++;
    const say2 = (m) => bad.push(`${V.title}, ${x.st}: ${m}`);
    const ws = words(x.text), plain = x.text.replace(/\[[а-я]+:|\]/g, '');
    if (ws.map((w) => w.t).join(' ') !== plain) say2('текст по словам не совпал с исходным');
    if (/[\[\]a-z]|[—–]|\s{2}|undefined/i.test(plain + x.title + (x.n || '') + Object.values(x.why).join(''))) say2('лишние знаки');
    if (!x.page || !x.types) say2('нет страницы или вида');
    for (const k of new Set([...x.types, ...(x.also || ''), ...ws.flatMap((w) => [...w.k])])) {
      if (!V.kinds[k]) say2(`неизвестный вид ${k}`);
      if (!x.types.includes(k) && !(x.also || '').includes(k)) say2(`признак вида ${k}, которого нет в списке`);
    }
    for (const k of x.types) {
      if ((x.also || '').includes(k)) say2(`вид ${k} записан дважды`);
      if (!x.why[k]) say2(`нет объяснения для ${k}`);
      const mine = ws.flatMap((w, i) => (w.k.includes(k) ? [i] : []));
      const r = judge(ws, mine, k);
      if (!r.ok || r.found.size !== new Set(mine.map((i) => ws[i].m)).size) say2(`признак ${k} не засчитан целиком`);
      if (judge(ws, [], k).ok) say2('пустое выделение засчитано');
      const all = judge(ws, ws.map((_, i) => i), k);
      if (ws.length > 60 && mine.length < 15 && all.ok) say2(`весь текст засчитан за признак ${k}`);
    }
    if (judgeKinds(x, [...x.types]) !== 2 || judgeKinds(x, [...x.types, ...(x.also || '')]) !== 2) say2('верный ответ не засчитан');
    const no = Object.keys(V.kinds).find((k) => !x.types.includes(k) && !(x.also || '').includes(k));
    if (no && judgeKinds(x, [...x.types, no]) !== 0) say2('неверный вид засчитан');
  }
}

// каждый пример нашёл свою карточку
for (const [k, m] of Object.entries(primery)) {
  const t = subjects.flatMap((s) => s.topics).find((x) => x.k === k);
  for (const [key, text] of Object.entries(m)) {
    if (!t?.f.some((f) => (f.term || f.q) === key && f.ex === text)) bad.push(`пример без карточки: ${k}, ${key}`);
    if (/[—]|  |\.\./.test(text) || !/[.!?»]$/.test(text)) bad.push(`запись примера: ${text}`);
  }
}

// формулировки из конспекта: каждая нашла карточку и подошла ей по числу пунктов, без имён преподавателей
for (const [k, m] of Object.entries(doslovno)) {
  const t = subjects.flatMap((s) => s.topics).find((x) => x.k === k);
  for (const [key, d] of Object.entries(m)) {
    const f = t?.f.find((x) => (x.term || x.q) === key), say4 = (x) => bad.push(`дословно, ${k}, ${key}: ${x}`);
    if (!f) { say4('нет карточки'); continue; }
    if (d.def && f.t !== 'def' || d.items && f.t !== 'list' || d.cats && f.t !== 'sort') say4('не тот вид карточки');
    if (d.def && f.def !== d.def || d.items && f.items !== d.items) say4('не подставилось');
    if (d.cats && f.cats.some((c, i) => c[1] !== d.cats[i] || !c[1]?.length)) say4('категории не совпали');
    if (d.def && lower(d.def).startsWith(lower(key))) say4('определение начинается с самого термина');
    if (/Н\.\s?И\.|СПбГУ|юрфак/.test(JSON.stringify(d))) say4('личные данные');
  }
}

// пробный экзамен: состав варианта, пометки, источник, и правильный ответ проходит собственную сверку
const asked = [0, 0];
{
  const { EXAMS, sourceOf, hits, labelOf, maxOf } = await import('../data/ekzamen.js');
  const topics = new Set(subjects.flatMap((s) => s.topics).map((t) => t.k));
  if (new Set(EXAMS.map((v) => v.id)).size !== EXAMS.length || new Set(EXAMS.map((v) => v.name)).size !== EXAMS.length) bad.push('варианты экзамена повторяются');
  for (const v of EXAMS) {
    const all = [...v.qs, ...v.tasks];
    if (v.qs.length !== 10 || v.tasks.length !== 2 || maxOf(v, 'all') !== 100 || maxOf(v, 'q') !== 40) bad.push(`${v.name}: не 10 вопросов и 2 задачи`);
    if (!v.law || !v.st) bad.push(`${v.name}: нет статьи`);
    if (new Set(v.qs.map((x) => x.q)).size !== 10) bad.push(`${v.name}: вопрос повторяется`);
    all.forEach((x, i) => {
      const say3 = (m) => bad.push(`${v.name}, ${i < 10 ? `вопрос ${i + 1}` : `задача ${i - 9}`}: ${m}`);
      asked[x.real ? 0 : 1]++;
      if (!topics.has(x.k)) say3(`нет темы ${x.k}`);
      if (!(x.p > 4 && x.p < 187)) say3('нет страницы');
      if (!!x.real !== (x.from !== 'note')) say3('пометка не совпала с источником');
      if (!sourceOf(x, i > 9)) say3('нет источника');
      if (x.from === 'minus' && !x.was) say3('не сказано, за что минус');
      const text = [x.q, x.ask, x.was, x.more, x.by, ...[].concat(x.a, x.list || [], x.text || [], x.ref || []), ...x.keys.map(labelOf)].filter(Boolean);
      // ответы с плюсом переписаны с работ как есть, вместе с их тире
      for (const t of text) if (/—|\s{2}|undefined|\.\.|[a-z]/i.test(t) || (x.from !== 'plus' && /(?<!\d)–|–(?!\d)/.test(t))) say3(`лишние знаки: ${t.slice(0, 60)}`);
      hits(x, [].concat(x.a).join(' ')).forEach((ok, j) => { if (!ok) say3(`свой же ответ не засчитан: ${x.keys[j]}`); });
      if (hits(x, 'не знаю').some(Boolean) || hits(x, '').some(Boolean)) say3('пустой ответ засчитан');
    });
  }
}

console.log(`фактов ${facts}, собрано вопросов ${built}, статей с видами ${laws}, вопросов экзамена настоящих ${asked[0]}, по конспекту ${asked[1]}`);
console.log(`верный вариант самый длинный в ${longest.qa[0]} из ${longest.qa[1]} тестовых вопросов`);
if (bad.length) { console.log(`\nпроблем ${new Set(bad).size}:`); for (const b of new Set(bad)) console.log(' ', b); process.exit(1); }
console.log('всё в порядке');
