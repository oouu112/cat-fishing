// 비단잉어. 유전자와 씨앗 하나로 무늬가 정해져서, 호수에서도 연못에서도 카드에서도 같은 물고기는 같은 무늬로 보인다.
//
// 유전자 g   s 씨앗, b 바탕(0 흰 1 붉은(c 가 1 이면 감빛) 2 노란 3 쪽빛 4 검은), h 붉은 무늬의 양, c 무늬색(0 붉은 1 주황 2 노랑), k 먹무늬의 양,
//            t 이마의 붉은 해, m 금속빛(1 금 2 은), r 보석비늘, d 용비늘
import { byId } from './fish.js';
import { KOI } from './koiart.js';
import { file } from './files.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
/** 씨앗에서 늘 같은 순서로 나오는 0..1 */
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hash = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); };
const cloud = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };

// ---------------------------------------------------------------- 색 (밝기를 바꿔도 색감이 흐트러지지 않는 OKLab 으로 섞는다)
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), srgb = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
const labOf = (r, g, b) => { r = lin(r / 255); g = lin(g / 255); b = lin(b / 255); const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b); return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]; };
const byteOf = (v) => Math.round(clamp(srgb(clamp(v))) * 255);
function rgbOf([L, a, b]) { const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3; return [byteOf(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), byteOf(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), byteOf(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)]; }
const hex = (h) => labOf(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)), mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const C = Object.fromEntries(Object.entries({ white: '#fcf8f1', red: '#dc3a22', redD: '#b92a1c', orange: '#f07a26', orangeD: '#d65f1c', yellow: '#f6bf3e', yellowD: '#e3a228', ink: '#26222c', inkL: '#4b4551', gold: '#f0ad1c', goldD: '#b96d08', goldL: '#fff0a4', silver: '#c3cee0', silverD: '#7f8fac', silverL: '#fbfdff', blue: '#8ea4c6', blueD: '#566d95', brown: '#b98b4a', brownD: '#5d4a28', cream: '#f3e0b6', jade: '#1f7f8c', jadeD: '#1c2f66', warm: '#fff4d2' }).map(([k, v]) => [k, hex(v)]));

// ---------------------------------------------------------------- 무늬
const PAT = new Map(), keyOf = (g) => [g.s, g.b, Math.round(g.h * 99), g.c, Math.round(g.k * 99), g.t, g.m, g.r, g.d].join();
/** 유전자 → { at(u, t) 몸의 자리마다의 색, fin 지느러미 색, shine 금속 광택, gem, tex 위에서 볼 때 쓰는 무늬판 } . u 코 0 ~ 꼬리 1, t 등 0 ~ 배 ±1 */
export function pattern(g) {
  const key = keyOf(g);
  if (PAT.has(key)) return PAT.get(key);
  const r = rng(g.s), sx = r() * 90, sy = r() * 90, rough = (u, t, k) => k * (cloud(u * 10 + sx, t * 3 + sy) - 0.5) + k * 0.55 * (cloud(u * 25 + sy, t * 7.5 + sx) - 0.5);
  const metal = g.m, hiC = g.m === 1 ? [C.orange, C.orangeD] : g.m === 2 ? [C.gold, C.goldD] : [[C.red, C.redD], [C.orange, C.orangeD], [C.yellow, C.yellowD]][g.c || 0];
  const red = [], ink = [];
  if (g.t) red.push([0.118 + r() * 0.012, 0, 0.062, 0.3 + r() * 0.06, 0.12]);
  else if (g.h > 0.04 && g.b !== 3) { // 등에 얹힌 붉은 무늬: 한 덩이로 이어지기도, 두세 걸음으로 나뉘기도 한다
    const n = Math.min(4, 1 + Math.floor(r() * 3.4)), full = 0.45 + 0.6 * g.h, lean = r() < 0.5 ? -1 : 1, head = r();
    for (let i = 0; i < n; i++) { const w = 0.4 / n; red.push([0.13 + (i + 0.5) * (0.78 / n) + (r() - 0.5) * 0.07, lean * (i % 2 ? -1 : 1) * r() * (n > 1 ? 0.36 : 0.12), w * full * (0.85 + r() * 0.35), 0.3 + 0.34 * g.h + r() * 0.22, 0.62]); }
    if (head < 0.42) red.push([0.12, (r() - 0.5) * 0.1, 0.07, 0.34, 0.2]);                    // 이마의 붉은 점
  }
  if (g.k > 0.04) {
    if (g.b === 2 && !metal) { const n = 6 + Math.floor(r() * 3); for (let i = 0; i < n; i++) ink.push([0.24 + (i + 0.3 + r() * 0.4) * (0.7 / n), 0, 0.013 + r() * 0.014 + 0.008 * g.k, 9, 0.7, (r() - 0.5) * 0.3]); }   // 호랑이 줄무늬
    else if (g.k < 0.55 || g.b === 1 || g.b === 2) { const n = 3 + Math.round(g.k * 13); for (let i = 0; i < n; i++) ink.push([0.27 + r() * 0.62, (r() - 0.5) * 1.05, 0.013 + r() * r() * 0.05 * (0.6 + g.k), 0.08 + r() * 0.2 * (0.6 + g.k), 0.5]); }   // 톡톡 떨어진 먹점
    else { const n = 3 + Math.floor(r() * 3); for (let i = 0; i < n; i++) ink.push([0.1 + (i + 0.35 + r() * 0.4) * (0.84 / n), 0, 0.03 + r() * 0.045 * g.k + 0.012, 9, 0.95, (r() - 0.5) * 0.34]); if (r() < 0.7) ink.push([0.17, 0, 0.022, 9, 0.5, r() < 0.5 ? 0.22 : -0.22]); }   // 몸을 감는 굵은 먹
  }
  const inside = (list, u, t) => { let best = -9; for (const [c, o, a, b, k, slant] of list) { const d = slant === undefined ? 1 - Math.hypot((u - c) / a, (t - o) / b) : 1 - Math.abs(u - c - slant * t) / a; if (d > -k) best = Math.max(best, d + rough(u + c, t, k)); } return best; };
  const crow = g.b === 4;
  function at(u, t) {
    const a = Math.abs(t);
    let c;
    if (g.d) { c = mix(C.jadeD, C.jade, smooth(0.08, 0.5, a)); const edge = 0.6 + rough(u, t, 0.1); if (a > edge) c = mix(C.orange, C.gold, smooth(edge, edge + 0.22, a)); if (u < 0.2 && a > 0.3) c = mix(c, C.red, 0.5); if (a < 0.1 && u > 0.2) c = C.gold; return c; }
    if (metal) c = metal === 1 ? mix(C.goldD, C.gold, smooth(0, 0.34, a + 0.06)) : mix(C.silverD, C.silver, smooth(0, 0.34, a + 0.06));
    else if (g.b === 5) c = a > 0.62 ? mix(C.brown, C.cream, smooth(0.62, 0.86, a)) : mix(C.brownD, C.brown, smooth(0.02, 0.5, a));
    else if (g.b === 3) { c = mix(C.blueD, C.blue, smooth(0.02, 0.46, a)); if (u < 0.235) c = mix(c, C.white, 0.55); if (g.h > 0.04 && a > 0.6 - 0.16 * g.h + rough(u, t, 0.14)) c = mix(hiC[0], C.white, 0.08); else if (a > 0.7) c = mix(c, C.white, 0.75); }
    else if (crow) c = a > 0.66 ? mix(C.ink, C.inkL, smooth(0.66, 0.95, a)) : C.ink;
    else if (g.b === 1) c = g.c === 1 ? mix(C.orangeD, C.orange, smooth(0, 0.4, a + 0.1)) : mix(C.redD, C.red, smooth(0, 0.4, a + 0.1));
    else if (g.b === 2) c = mix(C.yellowD, C.yellow, smooth(0, 0.4, a + 0.1));
    else c = C.white;
    const canRed = g.t || (u > 0.062 && u < 0.955 && a < (u < 0.22 ? 0.46 : 0.8));
    if (red.length && canRed && inside(red, u, t) > 0) c = mix(hiC[1], hiC[0], smooth(0, 0.36, a + 0.1));
    if (ink.length && u > 0.03 && inside(ink, u, t) > 0) c = C.ink;
    return c;
  }
  const fin = g.d ? mix(C.orange, C.gold, 0.55) : metal === 1 ? mix(C.gold, C.goldL, 0.45) : metal === 2 ? C.silverL : g.b === 5 ? hex('#c98850') : crow ? hex('#57505e') : g.b === 1 ? mix(C.orange, C.white, 0.35) : g.b === 2 ? mix(C.yellow, C.white, 0.4) : g.b === 3 ? mix(hiC[0], C.white, g.h > 0.04 ? 0.45 : 0.9) : hex('#fbeee8');
  const P = { at, fin, metal, gem: !!g.r || !!g.d, dragon: !!g.d, dark: crow || g.k > 0.6, tex: null };
  // 위에서 본 무늬판: 가로 코~꼬리 96칸, 세로 왼배~등~오른배 49칸
  P.tex = new Int32Array(96 * 49);
  for (let j = 0; j < 49; j++) for (let i = 0; i < 96; i++) { const [R, G, B] = rgbOf(at((i + 0.5) / 96, (j - 24) / 24)); P.tex[j * 96 + i] = (R << 16) | (G << 8) | B; }
  if (PAT.size > 160) PAT.clear();
  PAT.set(key, P);
  return P;
}
/** 무늬판에서 색 하나. u 코~꼬리, t 왼배 -1 ~ 등 0 ~ 오른배 1 */
export const texel = (P, u, t) => P.tex[Math.min(48, Math.max(0, Math.round(t * 24 + 24))) * 96 + Math.min(95, Math.max(0, Math.floor(u * 96)))];

// ---------------------------------------------------------------- 이름
/** wild 야생으로 낚이는 곳, from 어떤 둘 사이에서 태어나나, gift 주인을 잡아야 열린다 */
export const KINDS = [
  { id: 'white', name: '백잉어', star: 1, note: '티 없이 하얘요', wild: 'lake' },
  { id: 'red', name: '홍잉어', star: 1, note: '머리부터 꼬리까지 붉어요', wild: 'lake' },
  { id: 'crow', name: '까마귀잉어', star: 1, note: '밤처럼 까매요', wild: 'lake' },
  { id: 'lemon', name: '노랑잉어', star: 1, note: '볕을 닮은 노란빛', wild: 'valley' },
  { id: 'redwhite', name: '홍백', star: 2, note: '흰 몸에 붉은 무늬', from: ['white', 'red'] },
  { id: 'ink', name: '먹점박이', star: 2, note: '흰 몸에 먹을 톡톡', from: ['white', 'crow'] },
  { id: 'redink', name: '홍먹', star: 2, note: '붉은 몸에 먹무늬', from: ['red', 'crow'] },
  { id: 'orange', name: '감빛잉어', star: 2, note: '잘 익은 감 같은 주황빛', from: ['red', 'lemon'] },
  { id: 'yellowwhite', name: '노랑무늬', star: 2, note: '흰 몸에 노란 무늬', from: ['white', 'lemon'] },
  { id: 'tiger', name: '호랑잉어', star: 2, note: '노란 몸에 검은 줄무늬', from: ['lemon', 'crow'] },
  { id: 'three', name: '삼색', star: 3, note: '붉은 무늬 위에 먹점', from: ['redwhite', 'crow'] },
  { id: 'indigo', name: '쪽빛잉어', star: 3, note: '푸른 등을 가졌어요', from: ['white', 'crow'] },
  { id: 'sun', name: '단정', star: 3, note: '이마에 붉은 해 하나', from: ['white', 'redwhite'] },
  { id: 'blackwhite', name: '흑백', star: 3, note: '먹구름 같은 굵은 무늬', from: ['ink', 'crow'] },
  { id: 'inkthree', name: '먹삼색', star: 3, note: '굵은 먹이 몸을 감아요', from: ['three', 'crow'] },
  { id: 'silver', name: '백은', star: 4, note: '달빛 같은 은빛', from: ['white', 'white'] },
  { id: 'gold', name: '황금', star: 4, note: '온몸이 금빛으로 빛나요', from: ['lemon', 'lemon'] },
  { id: 'goldmark', name: '금무늬', star: 4, note: '금빛 위에 어린 무늬', from: ['gold', 'redwhite'] },
  { id: 'silvermark', name: '금은', star: 4, note: '은빛 위에 어린 무늬', from: ['silver', 'yellowwhite'] },
  { id: 'gem', name: '보석비늘', star: 5, note: '비늘마다 반짝여요', gift: 'gem' },
  { id: 'dragon', name: '용비늘', star: 5, note: '폭포를 오른 잉어의 빛', gift: 'dragon' },
];
export const kindById = Object.fromEntries(KINDS.map((k) => [k.id, k]));
/** 유전자가 어떤 무늬로 불리는가 */
export function kindOf(g) {
  if (g.d) return 'dragon';
  if (g.r) return 'gem';
  if (g.m) return (g.m === 1 ? 'gold' : 'silver') + (g.h > 0.04 || g.k > 0.04 ? 'mark' : '');
  if (g.t) return 'sun';
  if (g.b === 3) return 'indigo';
  if (g.b === 4) return 'crow';
  if (g.b === 1) return g.k > 0.04 ? 'redink' : g.c === 1 ? 'orange' : 'red';
  if (g.b === 2) return g.k > 0.04 ? 'tiger' : 'lemon';
  if (g.h > 0.04) return g.k > 0.04 ? (g.k < 0.55 ? 'three' : 'inkthree') : g.c === 2 ? 'yellowwhite' : 'redwhite';
  return g.k <= 0.04 ? 'white' : g.k < 0.55 ? 'ink' : 'blackwhite';
}
export const koiName = (g) => kindById[kindOf(g)]?.name || '잉어';

// ---------------------------------------------------------------- 야생과 교배
const seedNow = () => Math.floor(Math.random() * 4294967296), plain = (o) => ({ s: seedNow(), b: 0, h: 0, c: 0, k: 0, t: 0, m: 0, r: 0, d: 0, ...o });
/** 야생 잉어는 무늬 없는 네 가지뿐이다: 호수에 흰, 붉은, 검은 잉어, 계곡에 노란 잉어 */
export function wildKoi(place, r = Math.random) { const x = r(); return plain({ b: place === 'valley' ? 2 : x < 0.42 ? 0 : x < 0.78 ? 1 : 4 }); }
export const solid = { white: () => plain({}), red: () => plain({ b: 1 }), crow: () => plain({ b: 4 }), lemon: () => plain({ b: 2 }) };

/** 몸에 지닌 빛깔: W 흰 R 붉은 O 감빛 Y 노란 K 먹 */
function tints(g) {
  const t = g.m === 1 ? ['Y'] : g.m === 2 ? ['W'] : g.b === 1 ? [g.c === 1 ? 'O' : 'R'] : g.b === 2 ? ['Y'] : g.b === 3 ? ['W', 'K'] : g.b === 4 ? ['K'] : ['W'];
  if (g.h > 0.04) t.push('ROY'[g.c]);
  if (g.t) t.push('R');
  if (g.k > 0.04) t.push('K');
  return [...new Set(t)];
}
/** 두 어버이 사이의 새끼. 지닌 빛깔이 섞여 무늬가 되고, 무늬의 모양은 언제나 새로 나온다. gifts 주인을 잡아 열린 무늬 */
export function child(a, b, r = Math.random, gifts = {}, luck = 0) {
  const T = new Set(), g = { ...plain({}), s: Math.floor(r() * 4294967296) }, both = [a, b];
  for (const p of both) { const t = tints(p), got = t.length === 1 ? t : t.filter(() => r() < 0.68); for (const c of got.length ? got : [t[Math.floor(r() * t.length)]]) T.add(c); }
  const W = T.has('W'), K = T.has('K'), met = T.has('R') && T.has('Y') && !T.has('O'), y = r(), x = r();
  const hue = T.has('O') || (met && y < 0.72) ? 1 : T.has('R') && (!met || y < 0.86) ? 0 : T.has('Y') ? 2 : -1;                 // 붉은빛과 노란빛이 만나면 감빛이 된다
  const near = (list, blank) => (list.length ? clamp(list.reduce((p, q) => p + q, 0) / list.length + (r() - 0.5) * 0.4, 0.08, 1) : blank());
  const patch = () => near(both.map((p) => p.h).filter((v) => v > 0.04), () => 0.28 + r() * 0.62);
  const ink = () => { const own = both.map((p) => (p.k > 0.04 ? p.k : 0)).filter(Boolean), crows = both.filter((p) => p.b === 4 && !p.m).length; return own.length && crows ? clamp((own[0] + 0.8) / 2 + (r() - 0.5) * 0.4, 0.1, 1) : near(own, () => 0.1 + r() * 0.42); };
  const all = () => { if (hue === 2) g.b = 2; else { g.b = 1; g.c = hue; } };
  if (W && hue >= 0) {
    g.c = hue;
    if (K) { if (x < 0.14) { g.b = 3; g.h = patch(); } else if (x < 0.26) g.h = patch(); else if (x < 0.34) { g.c = 0; g.k = ink(); } else { g.h = patch(); g.k = ink(); } }
    else if (x < 0.07) g.c = 0; else if (x < 0.14) all(); else if (x < 0.23 && hue === 0) g.t = 1; else g.h = patch();
  } else if (W) { if (K) { if (x < 0.08) g.b = 0; else if (x < 0.16) g.b = 4; else if (x < 0.36) g.b = 3; else g.k = ink(); } }
  else if (hue >= 0) { if (K && x < 0.12) g.b = 4; else { all(); if (K && x > 0.24) g.k = ink(); } }
  else g.b = 4;
  // 금빛과 은빛: 야생에는 없다. 아주 드물게 태어나고, 한번 태어나면 물려준다
  const shiny = both.filter((p) => p.m), warm = !W && !K && hue > 0, pale = W && hue < 0 && !K, z = r();
  if (shiny.length && z < 0.26 * shiny.length) g.m = shiny[Math.floor(r() * shiny.length)].m;
  else if (z > 1 - (0.006 + luck + (warm ? 0.03 : pale ? 0.024 : 0))) g.m = r() < (warm ? 0.92 : pale ? 0.08 : hue > 0 ? 0.6 : 0.35) ? 1 : 2;
  if (g.m) { const mark = hue >= 0 && !(g.m === 1 && hue === 2) && r() < 0.62; Object.assign(g, { b: 0, t: 0, h: mark ? patch() : 0, k: K && r() < 0.5 ? ink() : 0 }); }
  const gem = both.filter((p) => p.r).length, dragon = both.filter((p) => p.d).length;
  if (gem ? r() < 0.22 * gem : gifts.gem && r() < 0.04) g.r = 1;
  if (dragon ? r() < 0.18 * dragon : gifts.dragon && r() < 0.025) g.d = 1;
  return g;
}

// ---------------------------------------------------------------- 옆모습 그림 (카드, 도감, 수족관)
const maps = {}, asked = {}, waiting = {};
/** 바탕 그림을 읽는다. 연못에서 헤엄치는 크기(tank, small)는 게임에 들어 있고, 카드와 도감의 촘촘한 크기(big, mid, mini)는 처음 쓸 때 받는다 */
function base(size) {
  const [w, h, art, map] = KOI[size], at = (b64, name) => (b64 ? 'data:image/png;base64,' + b64 : file(`art/koi/${name}.webp`));
  const read = (src) => { const im = Object.assign(new Image(), { src }); return im.decode().then(() => { const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = w; c.height = h; g.drawImage(im, 0, 0); return g.getImageData(0, 0, w, h).data; }); };
  return (asked[size] ||= Promise.all([read(at(art, size)), read(at(map, size + '-map'))]).then(([a, m]) => { maps[size] = { w, h, a, m }; for (const f of (waiting[size] || []).splice(0)) f(); }).catch(() => { asked[size] = null; }));
}
const FIRST = ['tank', 'small'];
FIRST.forEach(base);
function fill(c, g, size) {
  const { w, h, a, m } = maps[size], P = pattern(g), q = c.getContext('2d'), im = q.createImageData(w, h), o = im.data, coloured = !(g.b === 0 && !g.m) || g.d;
  for (let i = 0; i < w * h * 4; i += 4) {
    if (!a[i + 3]) continue;
    const B = m[i + 2];
    let out;
    if (B) {
      const u = m[i] / 255, v = m[i + 1] / 127.5 - 1, t = (1 - v) / 2, code = (B - 1) >> 3, base = P.at(u, t);
      let [L, A, Q] = base, spec = ((B - 1) & 7) / 5;
      if (coloured) L *= 1 - 0.13 * smooth(0.02, 0.52, v);
      const spark = u > 0.27 ? hash(Math.round(u * 255), Math.round(v * 127)) : 0;                      // 비늘마다 다른 값
      if (P.gem && spark > 0.74) { const G = P.dragon ? C.goldL : C.silverL, k = spark > 0.87 ? 0.92 : 0.6; [L, A, Q] = mix([L, A, Q], G, k); }
      if (P.metal) { // 금빛과 은빛: 옆구리를 따라 빛의 띠가 흐르고, 비늘 몇 장이 번쩍인다
        const band = Math.exp(-(((v - 0.42) / 0.17) ** 2)) * 0.62 + Math.exp(-(((v + 0.28) / 0.13) ** 2)) * 0.3;
        [L, A, Q] = mix([L, A, Q], P.metal === 1 ? C.goldL : C.silverL, Math.min(0.9, band * (0.55 + 0.45 * (code / 31)) + (spark > 0.88 ? 0.5 : 0)));
        spec = Math.min(1, spec * 1.6);
      }
      if (code < 16) { const f = 0.2 + (0.8 * code) / 16; L = L * f + 0.01 * (1 - f); Q -= 0.016 * (1 - f); } else { const k = ((code - 16) / 15) * 0.62, W = P.metal === 2 ? C.silverL : P.metal || P.dragon ? C.goldL : C.warm; [L, A, Q] = mix([L, A, Q], W, k); }
      if (spec > 0) { const k = P.metal || P.dragon ? 0.6 : 0.12, hi = [Math.min(0.985, base[0] + 0.46 * (1 - base[0])), base[1] * 1.45, base[2] * 1.45]; [L, A, Q] = mix([L, A, Q], mix([0.99, 0, 0.012], hi, k), spec * (P.dark ? 0.55 : 0.9)); }
      out = rgbOf([L, A, Q]);
    } else if (m[i] === 1) { const [L] = labOf(a[i], a[i + 1], a[i + 2]), k = L / 0.945; out = rgbOf([Math.min(0.985, P.fin[0] * k), P.fin[1] * (0.5 + 0.5 * k), P.fin[2] * (0.5 + 0.5 * k)]); } else out = [a[i], a[i + 1], a[i + 2]];
    o[i] = out[0]; o[i + 1] = out[1]; o[i + 2] = out[2]; o[i + 3] = a[i + 3];
  }
  q.putImageData(im, 0, 0);
}
const SIDE = new Map();
/** 무늬를 입힌 그림 그대로(고치지 말 것). 바탕을 아직 못 받았으면 null. size big(카드) mid(고른 한 마리) mini(칸) 은 촘촘한 그림, tank small 은 연못에서 헤엄치는 크기 */
export function koiPlain(g, size) {
  const key = size + keyOf(g);
  if (!maps[size]) { base(size); return null; }
  if (!SIDE.has(key)) { const s = document.createElement('canvas'); [s.width, s.height] = KOI[size]; fill(s, g, size); if (SIDE.size > 160) SIDE.clear(); SIDE.set(key, s); }
  return SIDE.get(key);
}
/** 화면에 놓을 옆모습 캔버스 */
export function koiSide(g, size = 'big') {
  const c = document.createElement('canvas');
  [c.width, c.height] = KOI[size];
  const go = () => { c.getContext('2d').drawImage(koiPlain(g, size), 0, 0); c.done?.(); };
  if (maps[size]) go(); else { (waiting[size] ||= []).push(go); base(size); }
  return c;
}
/** 카드에 쓸 큰 그림의 바탕을 미리 받아 둔다 */
export const koiAhead = () => base('big');
export const koiLoaded = () => FIRST.every((k) => maps[k]);
export const koiReady = () => Promise.all(FIRST.map(base));

// ---------------------------------------------------------------- 물고기로 다루기
const FISH = new Map(), carp = byId.carp;
/** 물속에서 헤엄치고 낚이는 물고기로. 종 정보는 잉어를 따르고 무늬만 다르다 */
export function koiFish(g) {
  const key = keyOf(g);
  if (!FISH.has(key)) { if (FISH.size > 200) FISH.clear(); const k = kindById[kindOf(g)]; FISH.set(key, { ...carp, id: 'koi:' + key, name: koiName(g), at: ['lake', 'valley'], size: [8, 95], star: k ? Math.min(4, k.star) : 2, hidden: false, sky: undefined, mark: 'none', power: 1.05, glow: g.d ? '#8ff0d8' : g.m === 1 ? '#ffd76a' : g.m === 2 ? '#dfe9ff' : undefined, koi: pattern(g), genes: g }); }
  return FISH.get(key);
}
/** 위에서 본 길이(px): 새끼는 작고 다 자라면 길다 */
export const koiLength = (cm) => 13 + cm * 0.46;
