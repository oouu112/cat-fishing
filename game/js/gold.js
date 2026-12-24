// 금붕어. 첫 번째 호수에서만 낚이고, 야생은 붉은 것, 흰 것, 검은 것 셋뿐이다. 나머지 무늬는 작은 어항에서 짝을 지어 태어난다.
// 비단잉어와 마찬가지로 유전자와 씨앗 하나로 무늬가 정해져서 어디에서나 같은 모습이고, 같은 무늬라도 한 마리 한 마리가 다르다.
//
// 유전자 g   f 무늬의 번호 (GOLDS 의 차례, 1부터), s 씨앗, h 붉은 무늬의 양, k 검은 무늬의 양. b c t m r d 는 비단잉어의 것이라 늘 0
import { clamp, cloud, hash, hex, mix, rgbOf, rng, smooth } from './hue.js';

// ---------------------------------------------------------------- 무늬의 이름
/** wild 야생으로 낚이는 곳, from 어떤 둘 사이에서 태어나나, base 지닌 빛깔 (W 흰 R 붉은 K 검은 Y 노란) */
export const GOLDS = [
  { id: 'gred', name: '붉은금붕어', star: 1, note: '노을처럼 붉어요', wild: 'lake', base: 'R' },
  { id: 'gwhite', name: '흰금붕어', star: 1, note: '눈송이처럼 하얘요', wild: 'lake', base: 'W' },
  { id: 'gblack', name: '먹금붕어', star: 1, note: '벼루의 먹처럼 까매요', wild: 'lake', base: 'K' },
  { id: 'gpetal', name: '꽃잎금붕어', star: 2, note: '흰 몸에 붉은 꽃잎이 앉았어요', from: ['gwhite', 'gred'], base: 'WR' },
  { id: 'gpanda', name: '판다금붕어', star: 2, note: '눈가가 까매서 판다 같아요', from: ['gwhite', 'gblack'], base: 'WK' },
  { id: 'gember', name: '숯불금붕어', star: 2, note: '지느러미 끝이 까맣게 그을렸어요', from: ['gred', 'gblack'], base: 'RK' },
  { id: 'glemon', name: '레몬금붕어', star: 2, note: '새콤한 노란빛이에요', from: ['gred', 'gred'], base: 'Y' },
  { id: 'gcalico', name: '얼룩금붕어', star: 3, note: '하늘빛 몸에 붉고 검은 점', from: ['gpetal', 'gblack'], base: 'WRK' },
  { id: 'gcap', name: '빨간모자', star: 3, note: '이마에 빨간 모자를 썼어요', from: ['gpetal', 'gwhite'], base: 'WR' },
  { id: 'gblue', name: '푸른금붕어', star: 3, note: '새벽하늘처럼 푸르스름해요', from: ['gpanda', 'gwhite'], base: 'WK' },
  { id: 'gtiger', name: '호랑금붕어', star: 3, note: '노란 몸에 검은 줄무늬', from: ['glemon', 'gblack'], base: 'YK' },
  { id: 'gchoco', name: '초코금붕어', star: 3, note: '달콤한 밤색이에요', from: ['gember', 'gblack'], base: 'RK' },
  { id: 'gpeach', name: '복숭아금붕어', star: 4, note: '볼이 발그레해요', from: ['gpetal', 'gpetal'], base: 'WR' },
  { id: 'ggold', name: '금빛금붕어', star: 4, note: '온몸이 금빛으로 빛나요', from: ['glemon', 'glemon'], base: 'Y' },
  { id: 'gsilver', name: '은빛금붕어', star: 4, note: '달빛 같은 은빛이에요', from: ['gwhite', 'gwhite'], base: 'W' },
  { id: 'grainbow', name: '무지개금붕어', star: 5, note: '비늘마다 무지개가 떴어요', from: ['ggold', 'gsilver'], base: 'WRY' },
  { id: 'gstarry', name: '별밤금붕어', star: 5, note: '등에 밤하늘을 업었어요', from: ['gblue', 'ggold'], base: 'K' },
];
const NO = Object.fromEntries(GOLDS.map((k, i) => [k.id, i + 1]));
export const goldKind = (g) => GOLDS[g.f - 1]?.id || 'gred';

// ---------------------------------------------------------------- 야생과 교배
const seedNow = (r = Math.random) => Math.floor(r() * 4294967296);
/** 그 무늬의 금붕어 하나. h 붉은 무늬, k 검은 무늬의 양 */
export const goldOf = (id, { r = Math.random, h = 0.35 + r() * 0.5, k = 0.3 + r() * 0.5 } = {}) => ({ s: seedNow(r), f: NO[id], b: 0, h: Math.round(h * 100) / 100, c: 0, k: Math.round(k * 100) / 100, t: 0, m: 0, r: 0, d: 0 });
export function wildGold(r = Math.random) { const x = r(); return goldOf(x < 0.42 ? 'gred' : x < 0.7 ? 'gwhite' : 'gblack', { r }); }
/** 정해진 짝에서 그 무늬가 나올 셈: 별이 많을수록 드물다 */
const CHANCE = { 2: 0.46, 3: 0.2, 4: 0.05, 5: 0.07 };
/** 두 어버이 사이의 새끼. luck 드문 무늬가 오래 안 나온 만큼 조금 더 */
export function goldChild(a, b, r = Math.random, luck = 0) {
  const A = goldKind(a), B = goldKind(b), of = (id) => GOLDS[NO[id] - 1], near = (key) => clamp((a[key] + b[key]) / 2 + (r() - 0.5) * 0.5, 0.12, 1), born = (id) => goldOf(id, { r, h: near('h'), k: near('k') });
  const made = GOLDS.filter((k) => k.from && ((k.from[0] === A && k.from[1] === B) || (k.from[0] === B && k.from[1] === A))).sort((p, q) => q.star - p.star);
  for (const k of made) if (r() < (k.id === 'glemon' ? 0.3 : CHANCE[k.star]) + (k.star > 3 ? luck : 0)) return born(k.id);
  const x = r();                                                                  // 어버이를 그대로 닮거나 (드문 무늬일수록 덜 닮는다)
  for (const [i, id] of [A, B].entries()) if (x > i * 0.36 && x < i * 0.36 + (of(id).star > 3 ? 0.2 : 0.36)) return born(id);
  const pick = (s) => s[Math.floor(r() * s.length)], mix2 = [pick(of(A).base), pick(of(B).base)].sort().join('');      // 두 어버이가 지닌 빛깔이 하나씩 만난다
  return born({ RR: 'gred', WW: 'gwhite', KK: 'gblack', YY: 'glemon', RW: 'gpetal', KW: 'gpanda', KR: 'gember', RY: r() < 0.5 ? 'gred' : 'glemon', WY: r() < 0.5 ? 'glemon' : 'gpetal', KY: r() < 0.4 ? 'gtiger' : 'gember' }[mix2]);
}

// ---------------------------------------------------------------- 무늬 칠하기
const ramp = (...list) => { const c = list.map(hex), n = c.length - 1; return (x) => { const q = clamp(x) * n, i = Math.min(n - 1, Math.floor(q)); return mix(c[i], c[i + 1], q - i); }; };
const RED = ramp('#c92f14', '#ee4f1c', '#ff7a34', '#ffb574'), WHITE = ramp('#efe4df', '#fdf8f2', '#fffdf9'), INK = ramp('#17141c', '#2a2530', '#463d4c', '#7c6a62'), LEMON = ramp('#ecc21c', '#ffe44a', '#fff08a', '#fffbdc'), PETAL = ramp('#d63325', '#f2523c', '#ff7b62'), BLUE = ramp('#35558a', '#668cc0', '#a4c0de', '#edf3f8'), CHOCO = ramp('#3f2316', '#744224', '#a5673a', '#dcb080');
const PEACH = ramp('#ff93a6', '#ffb9c2', '#ffe1de', '#fff8f3'), RAIN = ramp('#ff6f6f', '#ffb14e', '#ffe65e', '#7fe392', '#5fcbf2', '#8f90fa', '#e594f2'), NIGHT = ramp('#0f1438', '#1f2766', '#3b3796', '#7a5fc8'), GILT = ramp('#a35a06', '#e2920f', '#ffc337'), MOON = ramp('#7a8aa8', '#c0cce0', '#eef3fb'), SKY = ramp('#8ba6c8', '#c9d8e8', '#f6f8f9');
const F = { red: ramp('#ee5a26', '#ff8748', '#ffb98c'), white: ramp('#fdf3ee', '#fffaf6', '#f7e6df'), ink: ramp('#1f1a24', '#352d3a', '#5b515f'), lemon: ramp('#ffe358', '#ffef90', '#fffad2'), blue: ramp('#6b8fc0', '#a5c1de', '#d8e6f1'), choco: ramp('#7a4727', '#a56a3e', '#d0a070'), peach: ramp('#ffb0bb', '#ffd6d8', '#fff3ef'), gilt: ramp('#e08e12', '#ffbb34', '#ffe28a'), moon: ramp('#b4c2da', '#dde6f4', '#fbfdff'), night: ramp('#2f2f8c', '#6a5cd8', '#a4e6ff') };
const DARK = hex('#201a24'), EMBER = hex('#a92f16'), BLUSH = hex('#ff8799'), PINK = hex('#ffc4b8'), CAP = hex('#e2301e'), CAPD = hex('#b81f14'), ORANGE = hex('#f06d2c'), STAR = hex('#fff6c8');

const PAT = new Map();
/** 유전자 → 비단잉어의 pattern() 과 같은 꼴. finAt(어느 지느러미, 뿌리에서 끝 0..1, 줄기를 따라 0..1). u 코 0 ~ 꼬리 뿌리 1, t 등 0 ~ 배 ±1 */
export function goldPattern(g) {
  const key = [g.s, g.f, g.h, g.k].join();
  if (PAT.has(key)) return PAT.get(key);
  const id = goldKind(g), r = rng(g.s), sx = r() * 90, sy = r() * 90, side = r() < 0.5 ? -1 : 1, style = r(), wild = r();
  const rough = (u, t, k) => k * (cloud(u * 9 + sx, t * 3 + sy) - 0.5) + k * 0.55 * (cloud(u * 23 + sy, t * 7 + sx) - 0.5);
  /** 얼룩의 안쪽 깊이 (밖이면 0 아래). 얼룩 [가운데 u, t, 반지름 u, t] */
  const depth = (list, u, t, k = 0.6) => { let best = -9; for (const [c, o, a, b] of list) { const d = 1 - Math.hypot((u - c) / a, (t - o) / b); if (d > -k) best = Math.max(best, d + rough(u + c, t, k)); } return best; };
  const spots = (n, size) => Array.from({ length: n }, () => { const a = size * (0.55 + r() * 0.9); return [0.08 + r() * 0.88, (r() * 2 - 1) * 0.92, a, a * 2.4]; }), speck = (list, u, t) => list.some(([c, o, a, b]) => Math.hypot((u - c) / a, (t - o) / b) < 1);
  let at, fin = () => F.red(0.5), more = {};
  switch (id) {
    case 'gred': at = (u, a) => RED(a * 0.9 + rough(u, a, 0.12)); fin = (z, j) => F.red(j); break;
    case 'gwhite': at = (u, a) => WHITE(a * 1.4); fin = (z, j) => F.white(j); more = { pale: true }; break;
    case 'gblack': at = (u, a) => INK(a * 0.95 + rough(u, a, 0.1)); fin = (z, j) => F.ink(j); more = { dark: true }; break;
    case 'gpetal': { // 붉은 꽃잎 두세 장이 등에 앉는다. 꼬리는 저마다 다르게 물든다
      const n = 2 + Math.floor(r() * 2.6), list = Array.from({ length: n }, (_, i) => [0.36 + ((i + 0.2 + r() * 0.6) * 0.58) / n, side * (i % 2 ? -1 : 1) * r() * 0.3, (0.05 + 0.09 * g.h) * (0.8 + r() * 0.5), 0.3 + 0.36 * g.h + r() * 0.2]);
      if (wild < 0.55) list.push([0.13, 0, 0.085 + r() * 0.05, 0.3 + r() * 0.25]);
      at = (u, a, t) => { const d = depth(list, u, t); return d > 0 ? PETAL(a * 1.3) : d > -0.13 ? mix(WHITE(a), PINK, 0.75) : WHITE(a * 1.4); };
      fin = (z, j, k) => (z === 1 ? (style < 0.4 ? mix(PETAL(0.7), F.white(0.6), smooth(0.2, 0.62, j)) : style < 0.7 ? mix(F.white(j), PETAL(0.8), smooth(0.5, 0.95, j) * 0.85) : hash(Math.floor(k * 7), g.s % 97) > 0.55 ? PETAL(0.6 + j * 0.5) : F.white(j)) : z === 2 && style > 0.5 ? mix(PETAL(0.8), F.white(0.6), smooth(0.35, 0.8, j)) : F.white(j));
      more = { pale: true };
      break;
    }
    case 'gpanda': { // 눈가와 등, 꼬리 뿌리가 까맣다
      const list = [[0.125, 0.36, 0.062, 0.2], [0.125, -0.36, 0.062, 0.2], [0.44 + r() * 0.2, side * r() * 0.15, 0.08 + 0.1 * g.k, 0.36 + 0.3 * g.k], [0.97, 0, 0.07 + r() * 0.05, 1]];
      if (wild < 0.5) list.push([0.3 + r() * 0.5, side * 0.6, 0.05 + r() * 0.05, 0.22 + r() * 0.2]);
      at = (u, a, t) => (depth(list, u, t, 0.42) > 0 ? INK(a * 0.5) : WHITE(a * 1.4));
      fin = (z, j) => (z === 3 && style < 0.4 ? F.white(j) : mix(F.ink(j * 0.7), F.white(0.9), smooth(0.78, 1, j) * (style > 0.6 ? 0.75 : 0.1)));
      more = { pale: true };
      break;
    }
    case 'gember': { // 등과 지느러미 끝이 까맣게 그을렸다
      const list = spots(5 + Math.round(g.k * 14), 0.017);
      at = (u, a, t) => { const e = 0.16 + 0.22 * g.k + rough(u, t, 0.34) - (u < 0.26 ? 0.1 : 0); return a < e ? mix(DARK, EMBER, smooth(e - 0.12, e, a) * 0.7) : speck(list, u, t) ? DARK : RED(a * 0.95); };
      fin = (z, j) => { const e = z === 2 ? 0.3 : 0.46; return j < e ? F.red(j) : mix(j < e + 0.16 ? mix(F.red(j), EMBER, smooth(e, e + 0.16, j)) : EMBER, DARK, smooth(e + 0.12, e + 0.3, j)); };
      break;
    }
    case 'glemon': at = (u, a) => LEMON(a * 0.95 + rough(u, a, 0.1)); fin = (z, j) => F.lemon(j); break;
    case 'gcalico': { // 하늘빛 바탕에 붉은 얼룩과 먹점
      const n = 2 + Math.floor(r() * 2.4), red = Array.from({ length: n }, (_, i) => [0.14 + ((i + r() * 0.8) * 0.8) / n, side * (i % 2 ? -1 : 1) * r() * 0.4, (0.05 + 0.07 * g.h) * (0.8 + r() * 0.5), 0.26 + 0.3 * g.h]), ink = spots(20 + Math.round(g.k * 24), 0.0135);
      at = (u, a, t) => (speck(ink, u, t) ? DARK : depth(red, u, t) > 0 ? mix(ORANGE, PETAL(a), 0.35) : SKY(a * 1.2 + rough(u, t, 0.3)));
      fin = (z, j, k) => { const q = hash(Math.floor(k * 13), z * 7 + (g.s % 53)); return q > 0.76 && j > 0.12 && j < 0.55 + q * 0.4 ? F.ink(j * 0.6) : q < 0.16 ? mix(ORANGE, F.white(0.5), 0.35 + j * 0.4) : F.white(j); };
      more = { pale: true };
      break;
    }
    case 'gcap': at = (u, a, t) => { const e = 0.47 + rough(u, t, 0.16) - Math.max(0, u - 0.2) * 3.4; return u < 0.3 && a < e && u > 0.035 ? mix(CAPD, CAP, smooth(0, 0.3, a)) : WHITE(a * 1.4); }; fin = (z, j) => F.white(j); more = { pale: true }; break;
    case 'gblue': at = (u, a) => BLUE(a * 1.05 + rough(u, a, 0.16)); fin = (z, j) => F.blue(j); break;
    case 'gtiger': { // 등에서 옆구리로 내려오는 검은 줄
      const n = 5 + Math.floor(r() * 3), list = Array.from({ length: n }, (_, i) => [0.27 + ((i + 0.25 + r() * 0.4) * 0.7) / n, (r() - 0.5) * 0.14, 0.017 + 0.016 * g.k + r() * 0.01]);
      at = (u, a, t) => (list.some(([c, s, w]) => Math.abs(u - c - s * t - rough(u, t, 0.045)) < w * (1.15 - a * 0.75)) && a < 0.82 ? DARK : mix(LEMON(a * 0.8 + 0.02), hex('#ffb42a'), 0.45));
      fin = (z, j) => ((j > 0.3 && j < 0.44) || (j > 0.7 && j < 0.86) ? mix(F.ink(0.2), F.lemon(j), 0.12) : F.lemon(j * 0.7));
      break;
    }
    case 'gchoco': at = (u, a) => CHOCO(a * 0.95 + rough(u, a, 0.12)); fin = (z, j) => F.choco(j); break;
    case 'gpeach': at = (u, a) => mix(PEACH(a * 1.05 + rough(u, a, 0.14)), BLUSH, 0.75 * smooth(0.07, 0.02, Math.hypot(u - 0.2, (a - 0.56) * 0.2))); fin = (z, j) => F.peach(j); more = { pale: true }; break;
    case 'ggold': at = (u, a) => GILT(a * 2.2 + 0.12); fin = (z, j) => F.gilt(j); more = { metal: 1 }; break;
    case 'gsilver': at = (u, a) => MOON(a * 2.2 + 0.12); fin = (z, j) => F.moon(j); more = { metal: 2 }; break;
    case 'grainbow': at = (u, a) => mix(RAIN((u * 1.02 + a * 0.16 + wild * 0.3 + rough(u, a, 0.1)) % 1), WHITE(1), 0.12 + 0.42 * smooth(0.45, 1, a)); fin = (z, j, k) => mix(RAIN((wild * 0.3 + (z === 1 ? 0.15 + j * 0.85 : z === 2 ? k : 0.3 + j * 0.5)) % 1), WHITE(1), 0.2 + j * 0.15); more = { gem: true }; break;
    default: at = (u, a, t) => mix(NIGHT(a * 0.85 + rough(u, a, 0.12)), hex(style < 0.5 ? '#c86ad8' : '#4ab4e8'), 0.5 * smooth(0.52, 0.72, cloud(u * 5 + sx, t * 2 + sy))); fin = (z, j) => F.night(j); more = { dark: true, stars: g.s % 89 };      // 별밤
  }
  const P = { at: (u, t) => at(u, Math.abs(t), t), fin: fin(2, 0.5, 0.4), tail: fin(1, 0.55, 0.4), finAt: fin, metal: 0, gem: false, dragon: false, dark: false, pale: false, tex: new Int32Array(96 * 49), ...more };
  for (let j = 0; j < 49; j++) for (let i = 0; i < 96; i++) { const [R, G, B] = rgbOf(starOn(P, (i + 0.5) / 96, (j - 24) / 24) ? STAR : P.at((i + 0.5) / 96, (j - 24) / 24)); P.tex[j * 96 + i] = (R << 16) | (G << 8) | B; }
  if (PAT.size > 160) PAT.clear();
  PAT.set(key, P);
  return P;
}
/** 별밤금붕어의 등에 뜬 별인가 */
export function starOn(P, u, t) { if (P.stars === undefined || u < 0.05) return false; const x = u * 30, y = t * 11, i = Math.floor(x), j = Math.floor(y); return hash(i + P.stars, j * 3 + 1) > 0.76 && Math.hypot(x - i - 0.25 - 0.5 * hash(i * 3, j + P.stars), (y - j - 0.25 - 0.5 * hash(i + P.stars, j * 5)) * 0.9) < 0.13 + 0.2 * hash(i, j + P.stars); }
export const STARLIGHT = STAR;
