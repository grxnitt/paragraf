// Ход «Трёх дверей» без картинки: учёба, отдых, выбор двери. Всё считается от времени конца,
// поэтому таймер переживает закрытую вкладку и заблокированный телефон.

export const STUDY = 30;
export const REST = 5;
export const TIMES = [10, 30, 90]; // разброс большой нарочно, иначе выбирать дверь неинтересно
export const SCENES = ['kot', 'sud', 'zaelo', 'matreshka', 'zaval', 'kosmos', 'more', 'temnota', 'pobeg', 'lift',
  'uzhas', 'kriki', 'levi', 'gta', 'dogovor', 'reklama', 'sakura', 'kapsula',
  'siba', 'vau', 'dozor', 'karta',
  'velikan', 'oborona', 'prisyazh', 'ulika', 'vesy', 'zelye', 'ostrova', 'pauk'];
const STALE = 3 * 3600_000;

export const blank = () => ({ phase: 'idle', len: 0, end: 0, left: 0, deal: null, done: [], opened: 0, bag: [], known: 0, seen: [], sound: true });

export function mix(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

// Сюрпризы идут без повторов, пока не выйдут все.
// Когда на сайте появились новые, сначала идут те, которых ещё не было
export function drawScene(s) {
  if (s.known !== SCENES.length) {
    s.known = SCENES.length;
    s.bag = mix(SCENES.filter((k) => !s.seen.includes(k)));
  }
  if (!s.bag.length) {
    s.bag = mix(SCENES);
    if (s.bag[s.bag.length - 1] === s.last) s.bag.reverse();
  }
  s.last = s.bag.pop();
  return s.last;
}

export function deal(s, looks) {
  s.deal = { times: mix(TIMES), looks: looks(), scene: drawScene(s), pick: -1 };
}

export function start(s, now, min) {
  Object.assign(s, { phase: 'study', len: STUDY, end: now + STUDY * min, left: 0, deal: null, done: [], opened: 0 });
}

// Двигает фазы, пока их время вышло. Возвращает, что произошло: [{ what, at, min }]
export function advance(s, now, min, looks) {
  const log = [];
  while (!s.left && (s.phase === 'study' || s.phase === 'rest') && now >= s.end) {
    if (s.phase === 'study') {
      s.done.push(s.len);
      log.push({ what: 'study', at: s.end, min: s.len });
      s.phase = 'rest';
      s.len = REST;
      s.end += REST * min;
    } else {
      log.push({ what: 'rest', at: s.end });
      s.phase = 'doors';
      deal(s, looks);
    }
  }
  // вчерашний коридор не ждёт вечно
  if (s.phase === 'doors' && now - s.end > STALE) s.phase = 'idle';
  return log;
}

export function pause(s, now) {
  if (s.left) { s.end = now + s.left; s.left = 0; } else s.left = Math.max(1, s.end - now);
}
export const remain = (s, now) => Math.max(0, s.left || s.end - now);
export const share = (s, now, min) => (s.len ? Math.min(1, 1 - remain(s, now) / (s.len * min)) : 0);

export function skipRest(s, now) { s.left = 0; s.end = now; }

export function open(s, i) {
  s.deal.pick = i;
  s.opened += 1;
  if (!s.seen.includes(s.deal.scene)) s.seen.push(s.deal.scene);
  return s.deal.times[i];
}

export function enter(s, now, min) {
  s.len = s.deal.times[s.deal.pick];
  Object.assign(s, { phase: 'study', end: now + s.len * min, left: 0, deal: null });
}

// Закончить раньше: засчитываются прошедшие целые минуты
export function stop(s, now, min) {
  let part = 0;
  if (s.phase === 'study') {
    part = Math.floor(share(s, now, min) * s.len + 1e-6);
    if (part) s.done.push(part);
  }
  Object.assign(s, { phase: 'end', left: 0, deal: null });
  return part;
}
export const total = (s) => s.done.reduce((a, b) => a + b, 0);

export const clock = (ms) => {
  const t = Math.ceil(ms / 1000);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};
