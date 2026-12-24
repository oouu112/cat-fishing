// 장소: 땅의 높이와 물 깊이, 장소마다 다른 색. 호수, 산골 계곡, 야자수 해변, 얼음 호수 가운데 지금 있는 곳을 기억한다.
import * as K from '../vendor/noxe/scenes/kit.js';

const n = K.noise2(31), v1 = K.noise2(404), v2 = K.noise2(91), b1 = K.noise2(1207), i1 = K.noise2(2718);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** 호수: 넓고 완만하다 */
function lakeHeight(x, z) {
  const wob = (n(x * 0.17 + 3, z * 0.17 + 8) - 0.5) * 2.6 + (n(x * 0.42 + 20, z * 0.42) - 0.5) * 1.3 + (n(x * 1.3, z * 1.3 + 9) - 0.5) * 0.45;
  const back = -9.7 - z + wob * 0.6 + Math.max(0, Math.abs(x) - 8.5) * 0.42;
  const front = z - 7.9 + wob * 0.45 + Math.max(0, Math.abs(x) - 8) * 0.3;
  const left = -12.1 - x + wob * 0.6, right = x - 12.1 + wob * 0.6;
  const cape = 1.7 - Math.hypot(x + 12.6, (z - 5.4) * 0.8) + wob * 0.12;
  const islet = 0.62 - Math.hypot((x - 8.4) * 0.62, z + 5.9) + wob * 0.1;
  const d = Math.max(back, front, left, right, cape, islet);
  if (d < 0) return Math.max(-0.07 + d * 0.27, -1.3);
  const h = 0.05 + Math.min(d, 0.9) * 0.34 + Math.max(0, d - 0.9) * 0.13 + (n(x * 0.8, z * 0.8 + 3) - 0.5) * 0.26 * K.smoothstep(0.2, 0.9, d);
  return h + (0.02 - h) * K.smoothstep(-13.2, -15, z);   // 산 뒤는 낮춰서 산 너머로 비치지 않게 한다
}

/** 물에 잠기지 않는 큰 바위 [x, z, 크기] */
export const ROCKS = [[-5.6, -6.7, 0.75], [8.9, -4.6, 0.95], [10.6, 1.2, 0.7], [-9.9, -3.2, 0.8], [6.2, -8.0, 0.7]];
/** 못의 물이 넘쳐 떨어지는 바위 턱: 오른쪽 앞이 비스듬히 끊겨 있다. x 는 물이 넘치는 왼쪽 끝과 오른쪽 끝 */
export const SPILL = { x: [5.0, 10.3] };
export const lipAt = (x) => (x > 4.2 ? 5.55 - 0.5 * (x - 4.2) : 5.55 + 1.9 * (4.2 - x)) + (v1(x * 0.8 + 4, 11) - 0.5) * 0.6 + (v1(x * 0.42 + 2, 31) - 0.5) * 0.9;
/** 못 뒤에 선 바위 등성이의 높이. 낮아서 뒤의 후지산이 산기슭까지 다 보인다 */
export const crestAt = (x) => 0.95 + (v2(x * 0.33 + 2.2, 5) - 0.5) * 0.7 + 0.75 * Math.exp(-(((x - 7.4) / 2.2) ** 2)) + 0.35 * K.smoothstep(8, 12, Math.abs(x - 1));
/** 계곡: 산꼭대기의 못. 뒤는 낮은 바위 등성이, 그 너머는 구름바다, 오른쪽 앞은 물이 넘쳐 떨어지는 벼랑이다 */
function valleyHeight(x, z) {
  const wob = (v1(x * 0.21 + 5, z * 0.21 + 2) - 0.5) * 2.4 + (v1(x * 0.6 + 9, z * 0.6) - 0.5) * 1.2 + (v1(x * 1.7, z * 1.7 + 4) - 0.5) * 0.5, e = z < -3 ? -9 : z - lipAt(x);      // 턱은 앞쪽에만 있다
  if (e > 0) return sill(x) - 5.2 * K.smoothstep(0.02, 0.55, e) - e * 0.4;         // 턱 너머는 벼랑
  const back = -8.7 - z + wob * 0.45 + Math.max(0, Math.abs(x - 1) - 8) * 0.55;
  const front = z - 7.7 + wob * 0.5 + Math.max(0, Math.abs(x) - 8) * 0.35;
  const left = -11.9 - x + wob * 0.6, right = x - 11.9 + wob * 0.6;
  const cape = 1.7 - Math.hypot(x + 12.6, (z - 5.4) * 0.8) + wob * 0.12;
  let rock = -9;
  for (const [rx, rz, s] of ROCKS) { const a = x - rx, b = (z - rz) * 1.25, q = a * a + b * b; if (q < 25) rock = Math.max(rock, s * 0.8 - Math.sqrt(q)); }      // 더 멀면 어차피 바닥 깊이가 한계라 보지 않아도 된다
  const d = Math.max(back, front, left, right, cape, rock);
  let h;
  if (d < 0) h = Math.max(-0.07 + d * 0.31, -1.3);
  else {
    h = 0.05 + Math.min(d, 0.9) * 0.34 + (v1(x * 0.8, z * 0.8 + 3) - 0.5) * 0.24 * K.smoothstep(0.2, 0.9, d);
    h += Math.min(1.1, Math.max(0, Math.max(left, right) - 0.7) * 0.45);
    if (back > 0) h = Math.max(h, 0.05 + cliff(x, back));
    h += (0.02 - h) * K.smoothstep(-11.9, -13.1, z);                                // 등성이 너머는 떨어져 내려 구름에 잠긴다
  }
  return e > -5 ? Math.max(h, sill(x) + e * (0.24 + 0.9 * K.smoothstep(SPILL.x[0] + 1.6, SPILL.x[0] - 2.2, x) + 0.9 * K.smoothstep(SPILL.x[1] - 0.6, SPILL.x[1] + 1.4, x))) : h;      // 턱 가까이는 얕아진다
}
/** 못의 물이 닿지 않는 벼랑 쪽인가. 물 표면은 여기서 끊는다 */
export const beyond = (x, z) => z > brim(x);
/** x 에서 물이 끝나는 앞쪽 자리 */
export const brim = (x) => (now === 'valley' ? lipAt(x) + (dry(x) > 0.3 ? -0.12 : 0.2) : 99);
/** 턱의 양 끝은 물 위로 나온 바위다 */
const dry = (x) => Math.max(K.smoothstep(SPILL.x[0], SPILL.x[0] - 0.7, x), K.smoothstep(SPILL.x[1], SPILL.x[1] + 0.7, x));
const sill = (x) => -0.13 + dry(x) * (0.42 + (v1(x * 2.1, 5) - 0.5) * 0.3);
const hash = (i, k) => { const h = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return h - Math.floor(h); };
/** 절벽을 이루는 바위 덩어리 한 줄: 너비가 제각각인 덩어리마다 높이와 물러난 정도가 다르다. [물러난 거리, 높이, 틈까지의 거리] */
function blocks(x, k, wide) {
  const u = x / wide + (v2(x * 0.9 + k * 13, 7) - 0.5) * 0.5 + k * 3.7;
  let i = Math.floor(u);
  const cut = hash(i, k + 50) * 0.36;                                              // 덩어리 사이의 경계를 불규칙하게
  if (u - i < cut) i--;
  const from = i + hash(i, k + 50) * 0.36, to = i + 1 + hash(i + 1, k + 50) * 0.36;
  return [hash(i, k), hash(i, k + 20), Math.min(u - from, to - u) * wide];
}
/** 바위 등성이를 이루는 세 단: [번호, 덩어리 너비, 물러난 거리, 등성이 높이에 견준 높이] */
const STEPS = [[1, 2.3, 1.45, 0.86], [2, 1.7, 0.78, 0.54], [3, 1.25, 0.14, 0.25]];
/** x 만으로 정해지는 것들. 같은 x 에서 앞뒤로 여러 번 재므로 마지막 것을 기억해 둔다: at, top 단마다의 시작과 높이, soil 등성이 위 흙의 바탕 */
const at = [0, 0, 0], top = [0, 0, 0];
let atX = NaN, soil0 = 0;
function face(x) {
  const tall = crestAt(x);
  STEPS.forEach(([k, wide, back, part], i) => {
    const [a, b, crack] = blocks(x, k, wide);
    at[i] = back + (a - 0.5) * 0.62 + (crack < 0.07 ? 0.16 : 0);
    top[i] = tall * (part + (b - 0.5) * 0.34);
  });
  soil0 = tall * 0.94;                                                             // 등성이 위의 흙
  atX = x;
}
/** 바위 등성이의 높이. d 물가에서 뒤로 물러난 거리 */
function cliff(x, d) {
  if (x !== atX) face(x);
  let h = 0;
  for (let i = 0; i < 3; i++) { const e = d - at[i]; if (e > 0) h = Math.max(h, top[i] * K.smoothstep(0, 0.1, e) * (1 - 0.07 * Math.exp(-e * 7))); }
  return h + (Math.max(h, soil0 + (d - 2.2) * 0.12) - h) * K.smoothstep(1.75, 2.35, d);
}

// ---------------------------------------------------------------- 야자수 해변
/** x 에서 바닷물이 백사장에 닿는 앞쪽 자리 (z). 활처럼 휜 만이다 */
export const shoreAt = (x) => 7.2 - 0.17 * Math.max(0, x - 0.5) ** 1.03 - 0.05 * Math.max(0, -6 - x) + (b1(x * 0.33 + 3, 7) - 0.5) * 0.6;
/** 산호 띠: 파도가 하얗게 부서지는 자리. 이 너머는 깊은 바다 */
export const reefAt = (x) => -10.75 + (b1(x * 0.2 + 11, 3) - 0.5) * 1.1;
/** 작은 모래섬 [x, z, 반지름] */
export const CAY = [9.7, -4.7, 1.25];
/** 해변: 앞은 완만한 백사장, 왼쪽은 야자수 둑, 오른쪽과 뒤는 트인 바다. 왼쪽 뒤는 방갈로가 선 얕은 물, 가운데와 오른쪽은 깊고 푸르다 */
function beachHeight(x, z) {
  const wide = b1(x * 0.18 + 5, z * 0.24 + 2) - 0.5, mid = b1(x * 0.5 + 9, z * 0.75) - 0.5, fine = b1(x * 1.5, z * 2.1 + 4) - 0.5, wob = wide * 2.2 + mid * 1.1 + fine * 0.4;
  const front = z - shoreAt(x), left = Math.min(-12.05 - x + wob * 0.45, z + 6.4 + wob * 0.4), cape = 1.75 - Math.hypot(x + 12.6, (z - 5.4) * 0.8) + wob * 0.1;
  const cay = Math.max(CAY[2] - Math.hypot((x - CAY[0]) * 0.72, (z - CAY[1]) * 1.12), CAY[2] * 0.62 - Math.hypot((x - CAY[0] + 1.75) * 0.8, (z - CAY[1] - 0.75) * 1.25)) + wob * 0.3, d = Math.max(front, left, cape, cay);
  if (d >= 0) return 0.03 + Math.min(d, 1.6) * 0.17 + Math.max(0, d - 1.6) * 0.07 + (b1(x * 0.7, z * 0.7 + 3) - 0.5) * 0.14 * K.smoothstep(0.3, 1.4, d);
  let h = -0.03 + Math.max(d, -1.1) * 0.13 + Math.min(0, d + 1.1) * 0.3;                                // 물가는 아주 완만하고, 조금 나가면 깊어진다
  const shoal = -0.26 - 0.4 * Math.max(0, Math.hypot((x + 8.4) * 0.5, (z + 7.0) * 0.85) - 1.9 + wob * 0.75), bar = -0.44 - 0.42 * Math.max(0, Math.abs(z - (-0.5 + 2.1 * Math.sin(x * 0.36 + 2.1)) + wob * 0.7) - 0.45 - wide) - 0.13 * Math.max(0, x - 0.5) - Math.max(0, mid) * 0.7;      // 방갈로가 선 얕은 물, 굽이진 모래톱
  h = Math.max(h, shoal, bar, -1.3) + (mid * 0.3 + fine * 0.16) * K.smoothstep(0, -1.4, d);
  const r = z - reefAt(x);
  if (r < 1.6) h = r < -0.5 ? -1.3 : Math.max(h, -0.2 - Math.abs(r) * 0.62 + fine * 0.2 - 0.6 * K.smoothstep(0.6, 0.72, b1(x * 0.23 + 40, 9)));      // 산호 띠는 군데군데 끊겨 배가 드나든다
  return Math.max(-1.3, h);
}

// ---------------------------------------------------------------- 얼음 호수
/** 얼음에 뚫어 둔 낚시 구멍 [x, z, 반지름]. 찌는 이 구멍에만 드리운다 */
export const HOLES = [[-6.5, 3.7, 0.6], [-3.1, 1.1, 0.62], [-7.2, -2.5, 0.58], [0.3, 4.1, 0.64], [1.7, -2.0, 0.62], [5.0, 1.5, 0.62], [-2.4, -5.3, 0.56], [6.2, -4.7, 0.56], [8.9, 4.0, 0.62]];
/** 오른쪽에서 얼음 위로 튀어나온 바위곶 [x, z, 크기] */
export const CRAG = [11.7, -2.9, 1.5];
/** 얼음 호수: 꽁꽁 언 넓은 물. 왼쪽 뒤는 눈 덮인 숲, 오른쪽 뒤는 빙하가 내려와 닿는 자리다 */
function iceHeight(x, z) {
  const wob = (i1(x * 0.19 + 7, z * 0.19 + 3) - 0.5) * 2.2 + (i1(x * 0.55 + 9, z * 0.55) - 0.5) * 1.1 + (i1(x * 1.6, z * 1.6 + 4) - 0.5) * 0.4;
  const back = -9.6 - z + wob * 0.5 + Math.max(0, -x - 7) * 0.5, front = z - 8 + wob * 0.4 + Math.max(0, Math.abs(x) - 8) * 0.32;
  const left = -12.1 - x + wob * 0.6, right = x - 12.4 + wob * 0.5, cape = 1.7 - Math.hypot(x + 12.6, (z - 5.4) * 0.8) + wob * 0.12, crag = CRAG[2] - Math.hypot((x - CRAG[0]) * 0.8, (z - CRAG[1]) * 1.05) + wob * 0.2;
  const d = Math.max(back, front, left, right, cape, crag);
  if (d < 0) return Math.max((-0.07 + d * 0.23) * (0.55 + 0.75 * i1(x * 0.27 + 31, z * 0.4 + 5)), -1.3);      // 바닥에도 골과 둔덕이 있다
  const h = 0.04 + Math.min(d, 0.9) * 0.3 + Math.max(0, d - 0.9) * 0.15 + (i1(x * 0.6, z * 0.9 + 3) - 0.5) * 0.2 * K.smoothstep(0.2, 1, d);
  return h + (0.02 - h) * K.smoothstep(-13.4, -15, z);
}
/** 물이 열려 있는 자리인가. 언 호수에서는 구멍과, 물의 주인이 깨고 나온 자리만 */
export const cracked = [];                                                       // 깨진 자리 [x, z, 반지름]
export const openAt = (x, z, pad = 0) => !PLACES[now].holes || HOLES.some(([a, b, r]) => Math.hypot(x - a, z - b) < r + pad) || cracked.some(([a, b, r]) => Math.hypot(x - a, (z - b) * 0.8) < r + pad);
/** 화면에서 보기에 가장 가까운 구멍 */
export const holeBy = (x, z) => HOLES.reduce((best, h) => (Math.hypot(h[0] - x, (h[1] - z) * 0.45) < Math.hypot(best[0] - x, (best[1] - z) * 0.45) ? h : best));

/** bed 얕은 곳부터 깊은 곳까지 바닥의 색 (art/bed-*.png 과 같은 색), weeds 물풀 무더기, leaf 흩날리는 잎의 색, shine 먼 물이 하늘을 비추는 정도, warm 눈이 오지 않는 따뜻한 곳, cold 비 대신 눈만 오는 추운 곳, holes 얼음에 구멍을 뚫고 낚는 곳 */
export const PLACES = {
  lake: { name: '호숫가', height: lakeHeight, water: { shallow: '#8fae93', deep: '#2f6a78', foam: '#e4efe6' },
    bed: [0xc2b483, 0xb5b081, 0xa7ac7f, 0x98a881, 0x87a384, 0x769e86, 0x679887, 0x589288, 0x4f8c88, 0x468687, 0x408085, 0x3a7b81, 0x36757e, 0x32707a, 0x2e6b76], weeds: 30, leaf: ['#d98f3a', '#c4632f', '#e0b04a', '#a8502e'] },
  valley: { name: '산골 계곡', height: valleyHeight, water: { shallow: '#a3cdb0', deep: '#1f7476', foam: '#f2fbf6' },
    bed: [0xb1b6a4, 0xa7b5a1, 0x9db39f, 0x92b49d, 0x87b79d, 0x79b59b, 0x65ae98, 0x4fa695, 0x439d91, 0x37948c, 0x2f8c88, 0x298582, 0x247d7d, 0x207678, 0x1c6e73], weeds: 7, leaf: ['#ffc6d8', '#f9a0be', '#ffe1ea', '#f48bae'] },
  beach: { name: '야자수 해변', height: beachHeight, water: { shallow: '#c9f3e4', deep: '#1664ae', foam: '#ffffff' },
    bed: [0xf0e2bd, 0xdfe6c4, 0xc4e8cc, 0xa3e6d2, 0x7fdfd2, 0x64d8d2, 0x4dcdd0, 0x3dc1cc, 0x32b4c7, 0x2aa8c1, 0x249cbb, 0x2092b4, 0x1d88ac, 0x1b7fa5, 0x19769d], weeds: 9, leaf: [], shine: 0.2, warm: true },
  ice: { name: '얼음 호수', height: iceHeight, water: { shallow: '#cfe6ec', deep: '#1c5f86', foam: '#ffffff' },
    bed: [0xc2dcd4, 0xaad4cf, 0x92cbca, 0x7ac1c4, 0x64b6bd, 0x50aab6, 0x409eae, 0x3492a6, 0x2b879e, 0x267d96, 0x22748f, 0x1f6b87, 0x1c637f, 0x1a5c78, 0x185570], weeds: 12, leaf: [], shine: 0.12, cold: true, holes: true },
};

let now = 'lake';
export const setPlace = (id) => { now = PLACES[id] ? id : 'lake'; };
export const place = () => now;
export const look = () => PLACES[now];
export const height = (x, z) => PLACES[now].height(x, z);
/** 물 깊이 0(물가) ~ 1(가장 깊은 곳). 땅이거나 턱 너머, 산호 띠 너머의 먼바다면 0 (그리로는 던지지도 헤엄치지도 않는다) */
export const depthAt = (x, z) => ((now === 'valley' && z > lipAt(x) - 0.1) || (now === 'beach' && z < -10) ? 0 : clamp(-height(x, z) / 1.3, 0, 1));
