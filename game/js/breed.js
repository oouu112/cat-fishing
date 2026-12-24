// 무늬 교배: 마당 연못의 비단잉어와 작은 어항의 금붕어가 알을 낳고, 깨어나고, 자라고, 호수로 돌아간다. 시간은 켜 둔 동안과 비운 동안 모두 흐른다.
//
// save.koi 와 save.gold 는 꼴이 같다 (금붕어 쪽에는 line: 'gold' 가 적혀 있다)
//   t 집의 시계(초), n 다음 번호, list 식구들, eggs 둥지의 알, next 다음에 알을 낳는 때, pair 정해 준 짝, born 태어난 수,
//   kinds 지금까지 본 무늬 { 무늬: { n 마릿수, g 그림에 쓸 유전자 } }, luck 드문 빛이 안 나온 횟수, gift 주인을 잡아 열린 무늬 (비단잉어만)
// 식구  i 번호, g 유전자, max 다 자란 길이, b 태어난 때, at 사는 곳 yard(연못) bowl(어항) tank(수족관) box(보관함) lake(호수), p 어버이 번호
// 집이 가득 차도 저절로 떠나보내지 않는다. 자리가 없는 아이는 보관함에서 지낸다
import { byId } from './fish.js';
import { child, kindById, kindOf, koiFish, koiName, solid } from './koi.js';
import { GOLDS, goldChild, goldOf } from './gold.js';

export const SEATS = 12, BOWL = 5, BOX = 60, FREE = 20;      // 연못 자리, 어항 자리, 보관함 자리, 호수에 놓아준 것을 기억하는 마릿수
const SAME = 6;                                   // 같은 색의 야생은 여섯 마리까지만 데려온다
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v), rnd = (a, b) => a + Math.random() * (b - a), num = (v, d, lo = 0, hi = 1e12) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
/** 두 갈래. home 사는 집, seats 그 집의 자리, nest 둥지의 알 자리, small 갓 깬 크기, grown 어른 크기(cm), slow 자라는 데 걸리는 정도(초), lay 알 낳는 간격, hatch 깨어나기까지(초), max 다 자란 크기의 범위 */
const LINES = {
  koi: { home: 'yard', seats: () => SEATS, nest: 3, small: 8, grown: 25, slow: 9000, lay: 900, hatch: 240, max: [48, 94], wild: 98, lim: [20, 99], place: '연못',
    start: () => [[solid.white(), rnd(56, 74)], [solid.red(), rnd(56, 74)]], first: (g) => Object.assign(g, { b: 0, h: rnd(0.5, 0.8), c: 0, k: 0, t: 0, m: 0, r: 0, d: 0 }), child: (a, b, K, luck) => child(a, b, Math.random, K.gift, luck) },
  gold: { home: 'bowl', seats: (save) => BOWL - save.fish.bowl.length, nest: 2, small: 2.5, grown: 8, slow: 5200, lay: 900, hatch: 240, max: [10, 16], wild: 17, lim: [6, 20], place: '어항',
    start: () => [[goldOf('gred'), rnd(12, 14)], [goldOf('gwhite'), rnd(12, 14)]], first: (g) => Object.assign(g, goldOf('gpetal')), child: (a, b, K, luck) => goldChild(a, b, Math.random, luck) },
};
const line = (K) => LINES[K.line] || LINES.koi;
/** 그 집에 알을 낳는 식구들의 장부. 없으면 null */
export const bookOf = (save, home) => (home === 'yard' ? save.koi : home === 'bowl' ? save.gold : null);
const nestOf = (K) => line(K).nest;
export const homeOf = (K) => line(K).home, placeOf = (K) => line(K).place, seatsOf = (save, K) => line(K).seats(save);

const PLACES = new Set(['yard', 'bowl', 'tank', 'box', 'lake']), GENE = { b: 4, c: 2, t: 1, m: 2, r: 1, d: 1 };
const starOf = (g) => kindById[kindOf(g)]?.star || 0;
const cleanGene = (g) => { if (!isObj(g)) return null; const o = { s: num(g.s, 1, 0, 4294967295) >>> 0, h: num(g.h, 0, 0, 1), k: num(g.k, 0, 0, 1) }; for (const k in GENE) o[k] = Math.floor(num(g[k], 0, 0, GENE[k])); if (g.f > 0) o.f = Math.floor(num(g.f, 1, 1, GOLDS.length)); return o; };
/** 저장된 식구들을 읽는다. 모자라거나 이상한 값은 고친다. what 금붕어면 'gold' */
export function cleanKoi(old, what = '') {
  const K = { t: 0, n: 1, list: [], eggs: [], next: 0, pair: [], born: 0, kinds: {}, luck: 0, gift: {}, ...(isObj(old) ? old : {}) }, { lim, home } = LINES[what || 'koi'], ours = (g) => g && !!g.f === !!what;
  if (what) K.line = what; else delete K.line;
  for (const k of ['t', 'n', 'next', 'born', 'luck']) K[k] = num(K[k], k === 'n' ? 1 : 0);
  K.list = (Array.isArray(K.list) ? K.list : []).map((k) => { const g = isObj(k) && cleanGene(k.g); return ours(g) && Number.isInteger(k.i) && PLACES.has(k.at) ? { i: k.i, g, max: num(k.max, lim[0] * 2, ...lim), b: num(k.b, 0, -1e9), at: k.at, p: Array.isArray(k.p) ? k.p.slice(0, 2) : null, ...(k.last > 0 ? { last: num(k.last, 8, 2, 99) } : {}) } : null; }).filter(Boolean).slice(0, SEATS + BOX + FREE + 32);
  K.eggs = (Array.isArray(K.eggs) ? K.eggs : []).map((e) => { const g = isObj(e) && cleanGene(e.g); return ours(g) ? { g, r: num(e.r, 0), p: Array.isArray(e.p) ? e.p.slice(0, 2) : null } : null; }).filter(Boolean).slice(0, LINES[what || 'koi'].nest);
  K.pair = (Array.isArray(K.pair) ? K.pair : []).filter((i) => K.list.some((k) => k.i === i && k.at === home)).slice(0, 2);
  K.n = Math.max(K.n, 1, ...K.list.map((k) => k.i + 1));
  if (!isObj(K.kinds)) K.kinds = {};
  for (const id in K.kinds) { const v = K.kinds[id], g = isObj(v) && cleanGene(v.g); if (ours(g) && kindOf(g) === id) K.kinds[id] = { n: num(v.n, 1, 1), g }; else delete K.kinds[id]; }
  if (!isObj(K.gift)) K.gift = {};
  if (!['gem', 'dragon'].includes(K.sure)) K.sure = '';
  return K;
}

export const cmOf = (K, k) => { const { small, slow } = line(K); return Math.round((small + (k.max - small) * (1 - Math.exp(-Math.max(0, K.t - k.b) / slow))) * 10) / 10; };
export const isGrown = (K, k) => cmOf(K, k) >= line(K).grown;
export const starsOf = (k) => starOf(k.g);
export const koiAt = (K, at) => K.list.filter((k) => k.at === at);
export const koiBy = (K, i) => K.list.find((k) => k.i === i);
export const ripe = (K) => K.eggs.filter((e) => e.r <= K.t).length;
/** 알을 낳을 두 마리. 정해 준 짝이 없으면 다 자란 것 가운데 아무나 */
export function couple(K) {
  const big = koiAt(K, homeOf(K)).filter((k) => isGrown(K, k)), set = K.pair.map((i) => big.find((k) => k.i === i)).filter(Boolean);
  if (big.length < 2) return null;
  while (set.length < 2) { const k = big[Math.floor(Math.random() * big.length)]; if (!set.includes(k)) set.push(k); }
  return set;
}
/** 집을 처음 들이면 흰 것과 붉은 것이 함께 온다. 둘 사이에서 처음 태어나는 아이가 홍백(금붕어는 꽃잎금붕어)이다 */
export function startPond(save, K = save.koi) {
  const { home, start } = line(K);
  if (!save.own[home] || K.n > 1) return false;
  for (const [g, max] of start()) { K.list.push({ i: K.n++, g, max, b: K.t - 30000, at: canMove(save, home, K) ? home : 'box', p: null }); know(K, g); }
  K.next = K.t + 30;
  return true;
}
/** 집의 시간을 sec 초 보낸다 */
export function tendPond(save, sec, K = save.koi) {
  const { home, nest, lay, hatch: warm, first: eldest, child: mate } = line(K);
  if (!save.own[home] || K.n < 2 || !(sec > 0)) return;
  const end = K.t + sec;
  if (!(K.from <= K.next)) K.from = K.t;
  for (let i = 0; i < 400 && K.next <= end; i++) {
    K.t = Math.max(K.t, K.next);
    const two = K.eggs.length < nest ? couple(K) : null, first = K.born + K.eggs.length === 0;
    if (two) {
      const g = mate(two[0].g, two[1].g, K, Math.min(0.03, K.luck * 0.0006));
      if (first && kindOf(two[0].g) !== kindOf(two[1].g)) eldest(g);                 // 처음 태어나는 아이는 홍백
      if (K.sure && !first) { g[K.sure === 'gem' ? 'r' : 'd'] = 1; if (K.sure === 'gem') { g.d = 0; if (!g.h && !g.k && !g.m) g.h = rnd(0.5, 0.8); } K.sure = ''; }                 // 주인이 준 무늬
      K.eggs.push({ g, r: K.t + (first ? 40 : warm), p: [two[0].i, two[1].i] });
    }
    K.from = K.t;
    K.next = K.t + (K.born + K.eggs.length < 3 ? 200 : lay * rnd(0.85, 1.15));
  }
  K.t = end;
}
/** 집 화면에 넘길 것들: 집, 식구들, 둥지의 알, 짝 */
export function scene(save, kind) {
  const K = bookOf(save, kind);
  return [kind, residents(save, kind), K ? K.eggs.map((e) => ({ ripe: e.r <= K.t })) : [], K?.pair.length === 2 ? K.pair.map((i) => tagOf(K, i)) : []];
}
/** 화면에서 부르는 이름: 비단잉어 k12, 금붕어 g12 */
export const tagOf = (K, i) => (K.line === 'gold' ? 'g' : 'k') + i;
const know = (K, g, add = 1) => { const id = kindOf(g), old = K.kinds[id]; K.kinds[id] = { n: (old?.n || 0) + add, g: old?.g || g }; return !old; };
/** 호수에 놓아준 것이 너무 많아지면 흔한 무늬부터, 그중 오래된 것부터 멀리 떠난다 */
const thin = (K) => { const out = koiAt(K, 'lake').sort((a, b) => starOf(a.g) - starOf(b.g)); while (out.length > FREE) { const k = out.shift(); K.list.splice(K.list.indexOf(k), 1); } };
function join(save, g, p, K) {
  const { home, max } = line(K), koi = { i: K.n++, g, max: rnd(...max), b: K.t, at: canMove(save, home, K) ? home : 'box', p }, isNew = know(K, g), coins = isNew ? 5 : 0;
  K.list.push(koi);
  save.coins += coins;
  thin(K);
  return { koi, isNew, coins };
}
/** 깨어날 때가 된 알 하나를 연다. 없으면 null, 집도 보관함도 가득 차 있으면 { packed } 만 돌려주고 알은 그대로 둔다 */
export function hatch(save, K = save.koi) {
  const i = K.eggs.findIndex((e) => e.r <= K.t);
  if (i < 0) return null;
  if (!canMove(save, homeOf(K), K) && !canMove(save, 'box', K)) return { packed: true };
  const [e] = K.eggs.splice(i, 1);
  K.born++;
  K.luck = starOf(e.g) > 3 ? 0 : K.luck + 1;
  return { ...join(save, e.g, e.p, K), line: K.line || '' };
}
/** 수족관에 사는 비단잉어와 금붕어의 수 */
export const tameIn = (save, at) => koiAt(save.koi, at).length + koiAt(save.gold, at).length;
const tankRoom = (save) => 16 - save.fish.tank.length - tameIn(save, 'tank');
export const canMove = (save, at, K = save.koi) => (at === homeOf(K) ? koiAt(K, at).length < seatsOf(save, K) : at === 'box' ? koiAt(K, 'box').length < BOX : at === 'tank' ? !!save.own.tank && tankRoom(save) > 0 : true);
export function moveKoi(save, i, at, K = save.koi) {
  const k = koiBy(K, i);
  if (!k || k.at === at || !canMove(save, at, K)) return false;
  k.at = at;
  if (at === 'lake') k.last = cmOf(K, k);                              // 다시 만났을 때 얼마나 자랐는지 알 수 있게
  K.pair = K.pair.filter((q) => q !== i);
  K.list.push(K.list.splice(K.list.indexOf(k), 1)[0]);
  thin(K);
  return true;
}
/** 짝을 정하거나 푼다 (둘까지) */
export function togglePair(K, i) { K.pair = K.pair.includes(i) ? K.pair.filter((q) => q !== i) : [...K.pair, i].slice(-2); }

/** 비단잉어나 금붕어를 낚았다. who { i } 놓아준 아이, { g } 야생. pay 낚은 값 (금붕어는 종의 기록에서 이미 받는다) */
export function catchKoi(save, who, cm, K = save.koi, pay = 2) {
  const { home, small, slow, wild, max: [least], place } = line(K), old = who.i && koiBy(K, who.i);
  save.coins += pay;
  if (old) { const up = Math.max(0, cm - (old.last || cm)); old.last = cm; return { koi: old, again: true, up, isNew: false, coins: pay, place }; }
  const like = K.list.filter((k) => k.at !== 'lake' && kindOf(k.g) === kindOf(who.g)), inHome = like.filter((k) => k.at === home).length, max = Math.max(cm * 1.03, rnd(Math.max(least, cm * 1.04), wild)), koi = { i: 0, g: who.g, max, b: K.t + Math.log(Math.max(0.02, 1 - (cm - small) / (max - small))) * slow, at: home, p: null };
  const why = !save.own[home] ? 'none' : like.length >= SAME ? 'same' : inHome < 2 && koiAt(K, home).length < seatsOf(save, K) - 1 ? '' : canMove(save, 'box', K) ? 'box' : 'full';      // 집에는 새끼가 태어날 자리를 남겨 둔다
  if (!why || why === 'box') { koi.i = K.n++; koi.at = why || home; K.list.push(koi); }
  const isNew = know(K, who.g), coins = isNew && pay !== null ? 5 : 0;
  save.coins += coins;
  return { koi, why, isNew, coins: coins + (pay || 0), place };
}
/** 집 화면에 보일 식구들 [{ id, cm, sp }] */
export function residents(save, kind) {
  const list = kind === 'yard' ? [] : save.fish[kind].map((id) => ({ id, cm: save.log[id].best, sp: byId[id] }));
  for (const K of [save.koi, save.gold]) for (const k of koiAt(K, kind)) list.push({ id: tagOf(K, k.i), cm: cmOf(K, k), sp: koiFish(k.g), koi: k });
  return list;
}
/** 이 무늬를 만나는 길: 어디서 낚이는지, 어떤 둘 사이에서 태어나는지 */
export function wayTo(K, k) {
  if (k.wild) return `${k.wild === 'lake' ? '호숫가' : '산골 계곡'}에서 낚여요`;
  if (k.gift) return K.gift[k.gift] ? '알에서 드물게 태어나요' : '물의 주인이 품고 있는 무늬예요';
  const [a, b] = k.from.map((id) => kindById[id].name), often = k.star > 3 ? '아주 드물게 ' : k.star > 2 ? '가끔 ' : '';
  return a === b ? `${a}끼리 두면 ${often}태어나요` : `${a}${josa(a)} ${b} 사이에서 ${often}태어나요`;
}
const josa = (w) => ((w.charCodeAt(w.length - 1) - 0xac00) % 28 ? '과' : '와');
/** 한 줄 소개: 홍백과 쪽빛잉어의 아이 */
export function aboutKoi(K, k) {
  const [a, b] = (k.p || []).map((i) => koiBy(K, i)).filter(Boolean).map((q) => koiName(q.g));
  return !isGrown(K, k) ? '아직 어려요' : a && b ? (a === b ? `${a} 부부의 아이예요` : `${a}${josa(a)} ${b}의 아이예요`) : k.p ? `우리 ${line(K).place}에서 태어났어요` : '물에서 만났어요';
}
/** 다음 알이 얼마나 여물었나 0..1. 다 자란 두 마리가 없거나 둥지가 차 있으면 null */
export const brewing = (K) => (K.eggs.length >= nestOf(K) || koiAt(K, homeOf(K)).filter((k) => isGrown(K, k)).length < 2 ? null : Math.min(1, Math.max(0, (K.t - K.from) / Math.max(1, K.next - K.from) || 0)));
