// Предметы сайта. Новый конспект: положить рядом файл с темами и добавить сюда ещё один предмет.
import p1 from './ugolovnoe-1.js';
import p2 from './ugolovnoe-2.js';
import p3 from './ugolovnoe-3.js';
import p4 from './ugolovnoe-4.js';
import { motiv, otkaz, more } from './ugolovnoe-5.js';
import primery from './primery.js';

// страница конспекта, с которой начинается тема (версия на 186 страниц)
const PAGES = {
  otrasl: 5, zakon: 11, prostranstvo: 16, vremya: 25, prestuplenie: 34, sostav: 39, obekt: 46, obstorona: 50,
  subekt: 59, vina: 68, motiv: 74, stadii: 86, otkaz: 98, mnozh: 103, souchastie: 108, formy: 113, oborona: 122, neobh: 128,
  nakazanie: 133, vidy: 137, svoboda: 148, naznach: 156, sovokup: 167, osvob: 177,
};
const AFTER = { vina: motiv, stadii: otkaz };

const topics = [...p1, ...p2, ...p3, ...p4].flatMap((t) => [t, AFTER[t.k]].filter(Boolean)).map((t) => ({
  ...t,
  page: PAGES[t.k],
  f: [...t.f, ...(more[t.k] || [])].map((f) => {
    const ex = primery[t.k]?.[f.term || f.q];
    return ex ? { ...f, ex } : f;
  }),
}));

export default [{ id: 'ugol', title: 'Уголовное право', sub: 'Общая часть', topics }];
