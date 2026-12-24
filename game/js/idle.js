// 방치: 자리를 비운 동안의 바구니와, 볼거리를 본 순간을 모으는 풍경 수첩.
import { pickSpecies, byId, rollSize } from './fish.js';
import { record } from './shop.js';
import { catchKoi } from './breed.js';
import { wildGold } from './gold.js';

/** every 한 마리가 담기는 데 걸리는 시간(초), room 바구니에 담을 수 있는 마릿수 */
export const BASKET = { every: 480, room: 30 };
const PHASES = [['day', 8.5], ['night', 9], ['dawn', 3.5], ['dusk', 3]], SKIES = [['clear', 46], ['cloudy', 18], ['rain', 18], ['snow', 9], ['fog', 9]];
const draw = (list) => { let r = Math.random() * list.reduce((a, b) => a + b[1], 0); for (const [v, w] of list) if ((r -= w) <= 0) return v; return list[0][0]; };

/** 비운 시간(초)만큼 바구니를 채운다. 히든은 직접 봐야 하므로 담기지 않는다. 새로 담긴 마릿수를 돌려준다 */
export function fillBasket(save, seconds, place) {
  if (!(seconds > 0) || save.basket.length >= BASKET.room) { save.wait = 0; return 0; }
  save.wait = (save.wait || 0) + Math.min(seconds, BASKET.every * BASKET.room) / BASKET.every;
  let added = 0;
  while (save.wait >= 1) {
    save.wait -= 1;
    if (save.basket.length >= BASKET.room) { save.wait = 0; break; }
    let sp = null;
    for (let i = 0; i < 20 && (!sp || sp.hidden); i++) sp = pickSpecies(draw(PHASES), draw(SKIES), place);
    if (sp.hidden) continue;
    save.basket.push([sp.id, Math.round((sp.size[0] + (sp.size[1] - sp.size[0]) * rollSize()) * 100) / 100, place, Math.round(Date.now() - save.wait * BASKET.every * 1000)]);
    added++;
  }
  return added;
}
/** 바구니를 비우면 어떻게 되는지 미리 본다: 종류별로 모은 목록과 합계 */
export function peekBasket(save) {
  const trial = { log: JSON.parse(JSON.stringify(save.log)), coins: 0 }, groups = new Map();
  let crowns = 0, fresh = 0;
  for (const [id, cm] of save.basket) {
    const got = record(trial, byId[id], cm), g = groups.get(id) || { sp: byId[id], n: 0, crown: '', isNew: false };
    g.n++;
    if (got.crown) crowns++;
    if (got.isNew) { g.isNew = true; fresh++; }
    if (['', 'mini', 'silver', 'gold'].indexOf(got.crown) > ['', 'mini', 'silver', 'gold'].indexOf(g.crown)) g.crown = got.crown;
    groups.set(id, g);
  }
  const rank = (g) => (g.isNew ? 100 : 0) + { '': 0, mini: 20, silver: 30, gold: 40 }[g.crown] + g.sp.star * 3 + g.n * 0.1;
  return { total: save.basket.length, coins: trial.coins, crowns, fresh, list: [...groups.values()].sort((a, b) => rank(b) - rank(a)) };
}
/** 바구니를 비우고 도감과 코인에 넣는다 */
export function emptyBasket(save) {
  for (const [id, cm, p, t] of save.basket) {
    record(save, byId[id], cm, { p: p || save.place, t: t || Date.now() });
    if (id === 'goldfish') catchKoi(save, { g: wildGold() }, cm, save.gold, null);      // 비운 동안 낚인 금붕어도 어항이나 보관함으로 온다
  }
  save.basket = [];
}

// ---------------------------------------------------------------- 풍경 수첩의 사진 (저장이 막혀 있으면 켜 둔 동안만 남는다)
const KEY = 'cat-fishing.photo.', shots = {};
export function photoOf(id) {
  if (shots[id] !== undefined) return shots[id];
  let url = null;
  try { url = localStorage.getItem(KEY + id); } catch { /* 저장을 못 읽는다 */ }
  return (shots[id] = typeof url === 'string' && url.startsWith('data:image/png') ? url : null);
}
export function keepPhoto(id, url) {
  shots[id] = url;
  try { localStorage.setItem(KEY + id, url); } catch { /* 자리가 모자라면 이번에만 본다 */ }
}
/** 볼거리를 봤다고 적는다. 처음이면 true */
export function seeSight(save, id, place, phase) {
  const old = save.sights[id];
  save.sights[id] = { n: (old?.n || 0) + 1, t: old?.t || Date.now(), p: old?.p || place, h: old?.h || phase };
  return !old;
}
/** 비운 시간을 읽기 좋게: 3시간 20분 */
export function span(seconds) {
  const m = Math.round(seconds / 60), h = Math.floor(m / 60), d = Math.floor(h / 24);
  return d ? `${d}일 ${h % 24}시간` : h ? (m % 60 ? `${h}시간 ${m % 60}분` : `${h}시간`) : `${Math.max(1, m)}분`;
}
