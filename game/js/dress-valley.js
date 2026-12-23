// 산골 계곡 꾸미기: 산꼭대기의 못. 바위 턱을 넘어 구름 속으로 떨어지는 폭포, 벚나무, 구름바다와 그 위로 솟은 후지산, 돌탑, 백로
import * as THREE from 'three';
import { toon } from '../vendor/noxe/engine/materials.js';
import * as K from '../vendor/noxe/scenes/kit.js';
import * as C from '../vendor/noxe/scenes/campsite-parts.js';
import { spruce as spruceGeo, broadleaf, cherryTree, crag, boulder, overflow, fallSpray } from './nature.js';
import { height, crestAt, lipAt, SPILL, ROCKS } from './place.js';
import { part, solid } from './people.js';

const n = K.noise2(52), m = K.noise2(8), V = (x, y, z) => new THREE.Vector3(x, y, z), hex = (l) => l.map((c) => new THREE.Color(c)), tint = new THREE.Color();
const PEBBLE = hex(['#a9a294', '#8f8c84', '#c0b8a4', '#7c7f7c']), GREEN = hex(['#4f7a37', '#649041', '#7da84d', '#93b659', '#b0c468']), ROCK = hex(['#8a8984', '#a3a097', '#b6b1a4', '#979388']), MOSS = hex(['#5c8a3a', '#74a046', '#4b7434']), CRACK = new THREE.Color('#4a4d4c');

export function paint(x, z, h, slope, c) {
  const big = n(x * 0.35 + 40, z * 0.35), mid = n(x * 1.7, z * 1.7 + 30), tiny = m(x * 11, z * 11), pick = m(x * 5.3 + 9, z * 5.3);
  c.copy(PEBBLE[Math.floor(pick * 3.99)]).multiplyScalar(0.86 + tiny * 0.28);
  const g = Math.min(3.99, Math.max(0, (big * 0.5 + mid * 0.35 + tiny * 0.25 - 0.18) * 4.6)), i = Math.floor(g);
  tint.copy(GREEN[i]).lerp(GREEN[i + 1], g - i);
  c.lerp(tint, K.smoothstep(0.12, 0.34, h + (mid - 0.5) * 0.3));
}
/** 등성이와 벼랑은 따로 곱게 만들므로 그 자리의 바탕 땅은 아래로 내려 숨긴다 */
export const under = (x, z) => 1.8 * K.smoothstep(-8.0, -8.5, z) + 2.4 * K.smoothstep(-0.8, -0.3, z - lipAt(x));
/** 절벽 겉의 결: 큰 굴곡과 가로로 터진 금 */
const rough = (x, y) => (n(x * 1.5 + 11, y * 1.7) - 0.5) * 0.34 + (m(x * 4.2, y * 4.6) - 0.5) * 0.16 - 0.08 * K.smoothstep(0.80, 0.90, m(x * 0.8 + 3, y * 3.1));
/** 절벽의 색: 덩어리마다 다른 돌빛, 가로 금과 틈의 그늘, 윗면과 물기 도는 곳의 이끼 */
function cliffPaint(x, z, y, steep, c) {
  const layer = m(x * 0.8 + 3, y * 3.1), grain = n(x * 7.5, y * 7.5 + z * 4), patch = n(x * 0.9 + 4, y * 1.1);
  c.copy(ROCK[Math.floor(Math.min(0.999, patch * 0.65 + grain * 0.35) * 4)]).multiplyScalar(0.86 + 0.26 * grain);
  if (layer > 0.8) c.lerp(CRACK, 0.45);
  if (m(x * 5.5, y * 1.1 + 20) > 0.78) c.lerp(CRACK, 0.4);
  const flat = K.smoothstep(0.42, 0.16, steep + (grain - 0.5) * 0.3), seep = K.smoothstep(0.74, 0.84, n(x * 1.4 + 30, y * 0.6 + 5)) * (0.35 + 0.5 * grain);
  c.lerp(MOSS[Math.floor(grain * 2.99)], Math.min(0.94, Math.max(flat, seep)));
  if (flat > 0.5 && y > crestAt(x) * 0.72) paint(x, z, 1, 0, c);                    // 등성이 위는 풀밭
}
/** 앞쪽 벼랑의 색: 물이 넘치는 곳은 젖어 검고, 아래로 갈수록 구름에 잠긴다 */
const WET = new THREE.Color('#3f4a4c'), CLOUD = new THREE.Color(1.02, 1.08, 1.2);
function brinkPaint(x, z, y, steep, c) {
  const grain = n(x * 7.5, y * 7.5 + z * 4), patch = n(x * 0.9 + 4, y * 1.1), wet = K.smoothstep(SPILL.x[0] - 0.4, SPILL.x[0] + 0.3, x) * K.smoothstep(SPILL.x[1] + 0.4, SPILL.x[1] - 0.3, x);
  if (steep < 0.4 && y > 0.16) return paint(x, z, y, 0, c);
  c.copy(ROCK[Math.floor(Math.min(0.999, patch * 0.65 + grain * 0.35) * 4)]).multiplyScalar(0.8 + 0.3 * grain);
  if (m(x * 0.8 + 3, y * 3.1) > 0.8 || m(x * 5.5, y * 1.1 + 20) > 0.78) c.lerp(CRACK, 0.45);
  c.lerp(WET, wet * 0.6);
  if (grain > 0.66 && y > -0.9) c.lerp(MOSS[Math.floor(patch * 2.99)], 0.7 - wet * 0.3);
  c.lerp(CLOUD, 0.85 * K.smoothstep(-0.7, -2.0, y));
}
/** 구름바다: 둥근 덩어리가 겹친 낮은 구름 밭. 무늬가 옆으로 되풀이되므로 천천히 흘러가도 이음매가 없다 */
const SEA = { span: 20, z0: -19.2, z1: -11.9 };
function cloudSea() {
  const rand = K.rng(77), wide = 34 + SEA.span, x0 = -17 - SEA.span, nx = 290, nz = 40, dx = wide / nx, dz = (SEA.z1 - SEA.z0) / nz, Y = new Float32Array((nx + 1) * (nz + 1)), floor = (z) => 0.3 + 0.42 * ((SEA.z1 - z) / (SEA.z1 - SEA.z0));      // 멀수록 조금 높아 지평선이 보인다
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) Y[j * (nx + 1) + i] = floor(SEA.z0 + j * dz);
  for (let p = 0; p < 190; p++) {
    const r = 0.4 + rand() ** 1.7 * 1.15, px = rand() * SEA.span, pz = SEA.z0 + 0.2 + rand() * (SEA.z1 - SEA.z0 - 0.9), tall = r * (0.36 + rand() * 0.24), deep = r * 0.7, base = floor(pz) - r * 0.08;
    for (let copy = x0 + px; copy < x0 + wide + r; copy += SEA.span) for (let j = Math.max(0, Math.ceil((pz - deep - SEA.z0) / dz)); j <= Math.min(nz, (pz + deep - SEA.z0) / dz); j++) for (let i = Math.max(0, Math.ceil((copy - r - x0) / dx)); i <= Math.min(nx, (copy + r - x0) / dx); i++) {
      const q = ((x0 + i * dx - copy) / r) ** 2 + ((SEA.z0 + j * dz - pz) / deep) ** 2, o = j * (nx + 1) + i;
      if (q < 1) Y[o] = Math.max(Y[o], base + tall * Math.sqrt(1 - q));
    }
  }
  const P = new Float32Array(Y.length * 3), C = new Float32Array(Y.length * 3), I = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const o = j * (nx + 1) + i, z = SEA.z0 + j * dz, up = Math.min(1, Math.max(0, (Y[o] - floor(z)) / 0.42));
    P.set([x0 + i * dx, Y[o], z], o * 3);
    C.set([0.6 + 0.54 * up, 0.72 + 0.44 * up, 1.0 + 0.26 * up], o * 3);        // 솟은 데는 희고 사이는 푸르스름하다
    if (i < nx && j < nz) I.push(o, o + nx + 1, o + 1, o + 1, o + nx + 1, o + nx + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  const mesh = K.mesh(g, toon('#ffffff', { vertexColors: true, noise: 0.03, noiseScale: 2, ramp: 'flat', snow: 0, wet: 0 }), { cast: false, receive: false });
  mesh.frustumCulled = false;
  return mesh;
}
/** 앞쪽 벼랑 밑에 걸린 구름 덩어리들. 떨어지는 물이 이 속으로 사라진다 */
function brinkClouds() {
  const rand = K.rng(41), N = 74, ball = new THREE.IcosahedronGeometry(1, 3), mesh = new THREE.InstancedMesh(ball, toon('#ffffff', { vertexColors: true, noise: 0.03, noiseScale: 2, ramp: 'flat', snow: 0, wet: 0 }), N), d = new THREE.Object3D(), c = new THREE.Color(), tone = new Float32Array(ball.attributes.position.count * 3);
  for (let i = 0; i < tone.length / 3; i++) { const up = K.smoothstep(-0.25, 0.8, ball.attributes.position.getY(i)); tone.set([0.6 + 0.56 * up, 0.72 + 0.46 * up, 1.02 + 0.26 * up], i * 3); }      // 위는 희고 아래는 푸르스름하다
  ball.setAttribute('color', new THREE.BufferAttribute(tone, 3));
  for (let i = 0; i < N; i++) {
    const x = 2.7 + rand() * 14, back = rand(), r = 0.42 + rand() ** 1.5 * 0.75;
    d.position.set(x, -1.5 + back * 0.12 - Math.max(0, x - 7) * 0.05 - r * 0.16, lipAt(x) + 0.62 + r * 0.4 + (1 - back) * 1.3);
    d.scale.set(r * 1.25, r * 0.62, r * 0.75);
    d.updateMatrix();
    mesh.setMatrixAt(i, d.matrix);
    mesh.setColorAt(i, c.setScalar(0.93 + rand() * 0.12));
  }
  mesh.userData.plain = true;
  mesh.frustumCulled = false;
  return mesh;
}
// ---------------------------------------------------------------- 후지산
/** x, z 봉우리의 자리, tall 높이, wide 옆선이 퍼지는 정도, top 꼭대기 분화구의 반지름, deep 앞뒤로 눌린 정도 */
const FUJI = { x: -4.1, z: -19.3, tall: 5.06, wide: 7.6, top: 0.5, deep: 4.4 };
/** 산허리를 따라 흘러내린 골. 0 등성이 ~ 1 골 */
const gully = (r, a) => { const q = a * 9 + (n(r * 0.5, a * 3) - 0.5) * 1.6; return n(q, 4) * 0.62 + m(q * 2.3 + 5, r * 0.35) * 0.38; };
/** 꼭대기에서 r 떨어지고 a 쪽에 있는 자리의 높이. g 그 자리의 골 */
function fujiAt(r, a, g) {
  const body = FUJI.tall * (1.07 * Math.exp(-Math.max(0, r - FUJI.top) / FUJI.wide) - 0.07);
  if (r < FUJI.top) return body + (n(a * 2.2 + 9, 2) - 0.5) * 0.16 - 0.1 * (1 - r / FUJI.top);                       // 들쭉날쭉한 분화구 가장자리
  return body - g * 0.3 * Math.min(1, (r - FUJI.top) / 2.4) + (n(a * 2.2 + 9, 2) - 0.5) * 0.16 * Math.max(0, 1 - (r - FUJI.top) / 0.5);
}
/** fine 이 아니면 물에 비칠 때만 쓰는 성긴 산 */
function fuji(fine = true, skin = null) {
  const rock = [[0.115, 0.185, 0.46], [0.15, 0.23, 0.54], [0.085, 0.145, 0.38]], low = [0.27, 0.4, 0.72], snow = [1.38, 1.32, 1.56], shadeC = [0.8, 0.9, 1.4], haze = [0.8, 0.93, 1.2];      // 저녁 햇빛에도 눈은 분홍으로, 바위는 남보라로 남게 1보다 밝고 푸르다
  const na = fine ? 220 : 80, nr = fine ? 68 : 26, P = [], C = [], I = [], c = [0, 0, 0], set = (a, k = 1) => { c[0] = a[0] * k; c[1] = a[1] * k; c[2] = a[2] * k; }, toward = (b, k) => { if (k > 0) for (let i = 0; i < 3; i++) c[i] += (b[i] - c[i]) * k; };
  for (let j = 0; j <= nr; j++) {
    const y0 = FUJI.tall * (1 - (Math.max(0, j - 3) / (nr - 3)) * 0.94), r = j < 3 ? (FUJI.top * j) / 3 : FUJI.top - FUJI.wide * Math.log((y0 / FUJI.tall + 0.07) / 1.07);      // 높이가 고르게 낮아지도록 바깥으로 나간다
    for (let i = 0; i <= na; i++) {
      const a = -0.4 + (Math.PI + 0.8) * (i / na), x = FUJI.x + Math.cos(a) * r, z = FUJI.z + (Math.sin(a) * r) / FUJI.deep, g = gully(r, a), y = fujiAt(r, a, g), q = m(a * 40, y * 5), line = 3.12 + (0.5 - g) * 2.5 + (q - 0.5) * 0.2;       // 눈은 골을 따라 더 아래까지 흘러내린다
      if (y > line) { set(snow); toward(shadeC, g > 0.56 ? 0.7 : g > 0.46 ? 0.3 : 0); }
      else { set(rock[g < 0.42 ? 1 : g < 0.6 ? 0 : 2], 0.93 + q * 0.14); toward(low, K.smoothstep(2.9, 1.4, y) * 0.75); }
      toward(haze, 0.9 * K.smoothstep(1.45, 0.7, y));                              // 산기슭은 구름에 잠긴다
      P.push(x, y, z);
      C.push(c[0], c[1], c[2]);
      if (i < na && j < nr) { const o = j * (na + 1) + i; I.push(o, o + 1, o + na + 1, o + 1, o + na + 2, o + na + 1); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  return K.mesh(g, skin || toon('#ffffff', { vertexColors: true, noise: 0.05, noiseScale: 5, ramp: 'soft', snow: 0.4, wet: 0 }), { cast: false, receive: false });
}

/** 백로: 얕은 물가에 서서 가끔 고개를 숙인다 */
function egret() {
  const g = new THREE.Group(), white = '#fbfaf4', ball = (r, sx, sy, sz, c, x, y, z = 0) => part(new THREE.IcosahedronGeometry(r, 1).scale(sx, sy, sz), c, x, y, z);
  g.add(solid([ball(0.16, 1.45, 0.85, 0.75, white, 0, 0.5), ball(0.1, 1.5, 0.5, 0.6, '#e8e6dc', -0.2, 0.46), C.limb(V(0.02, 0.4, 0.03), V(0.03, -0.1, 0.03), 0.014, 0.012, '#3a3a3a', 4), C.limb(V(-0.02, 0.4, -0.03), V(-0.04, -0.1, -0.03), 0.014, 0.012, '#3a3a3a', 4)]));
  const neck = new THREE.Group();
  neck.position.set(0.17, 0.55, 0);
  neck.add(solid([C.limb(V(0, 0, 0), V(0.09, 0.16, 0), 0.045, 0.034, white, 5), C.limb(V(0.09, 0.16, 0), V(0.04, 0.33, 0), 0.034, 0.028, white, 5), ball(0.05, 1.3, 0.9, 0.9, white, 0.06, 0.36), C.limb(V(0.1, 0.36, 0), V(0.27, 0.33, 0), 0.016, 0.004, '#e0a52e', 4)]));
  g.add(neck);
  return { group: g, neck };
}
/** 벚나무 밑에 떨어져 쌓인 꽃잎 */
function fallen(rand, trees) {
  const P = [], N = [], C = [], c = new THREE.Color();
  for (const [tx, tz, s] of trees) for (let i = 0; i < 30 * s; i++) {
    const a = rand() * 6.283, r = Math.sqrt(rand()) * 1.35 * s, x = tx + Math.cos(a) * r + 0.2, z = tz + Math.sin(a) * r * 1.2, y = height(x, z) + 0.03, w = rand() < 0.3 ? 0.045 : 0.024;
    if (y < 0.12) continue;
    c.set(['#f9d0dc', '#f3b4c8', '#ffeef3'][Math.floor(rand() * 3)]);
    for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) { P.push(x + u * w, y + v * 0.048, z); N.push(0, 1, 0); C.push(c.r, c.g, c.b); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  const m = K.mesh(g, toon('#ffffff', { vertexColors: true, noise: 0 }), { cast: false });
  m.userData.plain = true;
  return m;
}
/** 돌탑 */
function cairn(rand, count) {
  const list = [];
  let y = 0, r = 0.27;
  for (let i = 0; i < count; i++) { const h = 0.085 + rand() * 0.06, g = new THREE.IcosahedronGeometry(r, 1); K.jitter(g, r * 0.22, Math.floor(rand() * 900)); g.scale(1, (h * 0.75) / r, 0.9); list.push(part(g, ['#c4c0b2', '#aca99e', '#d6d0bf', '#98988f'][Math.floor(rand() * 4)], (rand() - 0.5) * 0.09, y + h * 0.6, (rand() - 0.5) * 0.05)); y += h * 1.12; r *= 0.7 + rand() * 0.24; }
  return K.merge(list);
}
export function dress({ root, rand, foliage, instanced, lights, dock, DOCK }) {
  const sea = cloudSea(), peak = fuji(), backdrop = [peak, sea], twin = fuji(false, peak.material);
  twin.layers.set(3);                                                              // 물에 비친 모습에만 나온다
  root.add(...backdrop, twin);
  const wall = crag({ x0: -15.4, x1: 15.4, z0: -12.9, z1: -7.7, nx: 300, rows: 68, cuts: 170, rough: (x, y) => (y > 0.1 ? rough(x, y) : 0), h: (x, z) => height(x, z) + (z < -8.6 ? 0.02 : -0.03), paint(x, z, y, s, c) { if (y > 0.3) cliffPaint(x, z, y, s, c); else paint(x, z, y, s, c); } });
  wall.castShadow = true;
  root.add(wall);

  // ---------------------------------------------------------------- 폭포: 고인 물이 바위 턱을 넘어 구름 속으로 떨어진다
  const brink = crag({ x0: 2.2, x1: 15.6, z0: (x) => lipAt(x) - 0.95, z1: (x) => lipAt(x) + 1.2, nx: 160, rows: 50, cuts: 100, rough: (x, y) => (y < 0.2 ? rough(x, y) * (x > SPILL.x[0] - 0.2 && x < SPILL.x[1] + 0.2 ? 0.3 : 1.3) : 0), h: (x, z) => height(x, z) + 0.01, paint: brinkPaint });
  const falls = overflow({ x0: SPILL.x[0], x1: SPILL.x[1], lip: lipAt, drop: 2.4, run: 1.9, gaps: [[6.55, 0.26], [8.5, 0.2], [9.75, 0.13]] }), puffs = brinkClouds(), MID = (SPILL.x[0] + SPILL.x[1]) / 2, mist = fallSpray(root.localToWorld(V(MID, -1.15, lipAt(MID) + 0.75)), { count: 260, spread: 2.5, rise: 1.25 });
  root.add(brink, falls.mesh, puffs);
  root.parent.add(mist.mesh);

  // ---------------------------------------------------------------- 나무
  const fresh = [], cherry = [], dark = [];
  const free = (x, z, r) => ![...fresh, ...cherry, ...dark].some((t) => Math.hypot(t[0] - x, (t[1] - z) * 0.7) < r);
  const plant = (x, z, s) => { const q = rand(); (q < 0.88 ? cherry : q < 0.95 ? dark : fresh).push([x, z, s, rand() * 6]); };      // 벚나무가 기본이고, 소나무와 푸른 나무는 드문드문
  cherry.push([7.7, -10.9, 1.2, 1], [-12.9, 2.6, 1.4, 2], [-13.4, -3.4, 1.5, 3], [13.0, -2.6, 1.45, 5], [-13.0, 7.9, 0.95, 4], [-11.6, -7.6, 1.05, 1], [11.6, -8.3, 1.05, 5], [12.7, 0.4, 1.15, 2]);
  dark.push([-14.6, -8.6, 0.85, 0], [14.4, -8.6, 0.95, 0], [9.7, -11.2, 0.6, 2]);
  for (let i = 0; i < 4000 && cherry.length + dark.length + fresh.length < 40; i++) {      // 등성이 위. 후지산 앞은 비워 둔다
    const x = (rand() - 0.5) * 30, z = -11.7 + rand() * 0.9;
    if (height(x, z) < crestAt(x) * 0.8 || (x > -9.6 && x < 0.2 && rand() < 0.93) || !free(x, z, 1.0)) continue;
    plant(x, z, x > -9.6 && x < 0.2 ? 0.34 + rand() * 0.12 : 0.55 + rand() * 0.36);
  }
  for (let i = 0; i < 1500; i++) {                                                         // 양옆 둑
    const s = rand() < 0.5 ? -1 : 1, x = s * (12 + rand() * 3), z = -8.4 + rand() * 14;
    if (height(x, z) < 0.25 || !free(x, z, 1.25) || (s < 0 && z > 1.2)) continue;
    plant(x, z, 0.72 + rand() * 0.42);
  }
  const blossom = foliage(0.03), bloom = [['#d987a8', '#f6b4ca', '#ffdbe6', '#fff6f9'], ['#d2759b', '#f29dbb', '#ffc6d8', '#ffeaf1'], ['#e096b2', '#fac4d5', '#ffe6ee', '#ffffff']];
  instanced([['#7fae47', '#94c155', '#6a9a3e', '#a9cd62'], ['#5f9544', '#77aa4c', '#8dbb58'], ['#93b74c', '#aecb63', '#7fa544']].map((leaves, i) => broadleaf(K.rng(610 + i), { h: 2.3 + i * 0.2, leaves, bits: 230 })), foliage(0.04), fresh);
  instanced(bloom.map((tones, i) => cherryTree(K.rng(640 + i), { h: 2.2 + i * 0.1, wide: 1 + i * 0.08, tones })), blossom, cherry);
  root.add(fallen(rand, cherry));
  instanced([0, 1, 2].map((i) => spruceGeo(K.rng(660 + i), { h: 2.5 + i * 0.3, w: 0.52, tone: ['#2f5a3c', '#3b6c44', '#4b7d4c'] })), foliage(0.025), dark);

  // 턱마다 핀 진달래와 덤불
  const azalea = [], shrub = [];
  for (let i = 0; i < 9000 && azalea.length < 20; i++) {
    const x = (rand() - 0.5) * 27, z = -11.6 + rand() * 3, h = height(x, z);
    if (h < 0.3 || h > crestAt(x) * 0.7 || Math.abs(height(x, z + 0.09) - h) > 0.1 || Math.abs(height(x + 0.12, z) - h) > 0.12) continue;
    (rand() < 0.6 ? azalea : shrub).push([x, z, 0.24 + rand() * 0.2, rand() * 6]);
  }
  for (let i = 0; i < 1200 && shrub.length < 70; i++) { const front = rand() < 0.4, x = (rand() - 0.5) * 28, z = front ? 8.3 + rand() * 1.4 : -9 + rand() * 13; if (height(x, z) > 0.2 && Math.abs(x) > (front ? 8 : 11.4)) (rand() < 0.25 ? azalea : shrub).push([x, z, 0.3 + rand() * 0.24, rand() * 6]); }
  for (let i = 0; i < 400 && shrub.length < 92; i++) { const s = i % 2 ? 1 : -1, x = s * (9.4 + rand() * 3), z = -9.6 + rand() * 2.6; if (height(x, z) > 0.2) shrub.push([x, z, 0.3 + rand() * 0.3, rand() * 6]); }
  instanced([['#e0558f', '#ee7dab', '#c93f7c', '#f7a9c6'], ['#e8689c', '#f493b8', '#d14d86']].map((leaves, i) => broadleaf(K.rng(700 + i), { h: 1.1, leaves, bits: 110, spread: 0.55, bark: '#5d4a3b' })), foliage(0.05), azalea, true);
  instanced([['#5f8f3f', '#79a94a', '#4d7a38'], ['#86a94a', '#9dbb58', '#6a9240']].map((leaves, i) => broadleaf(K.rng(720 + i), { h: 1.1, leaves, bits: 95, spread: 0.55, bark: '#5d4a3b' })), foliage(0.05), shrub, true);
  const meadow = K.grass(rand, 2600, (r) => { const q = r(), x = (r() - 0.5) * 29, z = q < 0.62 ? 7.4 + r() * 2.6 : -9 + r() * 16, h = height(x, z); return h < 0.17 || n(x * 1.1, z * 1.1 + 50) < 0.34 ? null : [x, h - 0.02, z]; }, ['#86b34c', '#6f9f42', '#a4c65c', '#5c8a3a', '#97bd58']);
  root.add(meadow, K.flowers(rand, 90, (r) => { const x = (r() - 0.5) * 27, z = 7.8 + r() * 2, h = height(x, z); return h < 0.22 ? null : [x, h + 0.03, z]; }, ['#ffffff', '#ffe27a', '#f7a9c6', '#c9b0ff']));

  // ---------------------------------------------------------------- 바위
  const rocks = ROCKS.map(([x, z, s]) => [x, z, s * 1.75, rand() * 6, -0.02]), stones = [];
  for (const [x, back, s] of [[4.5, 0.25, 1.15], [3.9, 0.05, 0.8], [5.15, 0.5, 0.6], [6.55, 0.1, 0.78], [8.5, 0.12, 0.62], [10.55, 0.3, 1.05], [11.2, 0.1, 0.8], [10.1, 0.75, 0.5]]) rocks.push([x, lipAt(x) - back, s, rand() * 6, -0.1]);      // 턱에 걸린 바위들이 물을 가른다
  for (let i = 0; i < 3000 && rocks.length < 34; i++) {
    const back = rand() < 0.55, x = (rand() - 0.5) * 27, z = back ? -9.4 + rand() * 1.5 : -8 + rand() * 16.5, h = height(x, z);
    if (h < -0.2 || h > 0.45 || (Math.abs(z - lipAt(x)) < 0.9 && x > SPILL.x[0] - 0.2 && x < SPILL.x[1] + 0.2) || (x < -7 && z > 3) || rocks.some((r) => Math.hypot(r[0] - x, r[1] - z) < 0.7)) continue;
    rocks.push([x, z, 0.4 + rand() ** 2 * 0.95, rand() * 6, Math.max(-0.08, h - 0.04)]);
  }
  instanced([0, 1, 2, 3].map((i) => boulder(K.rng(800 + i), { s: 0.62, flat: 0.74 + (i % 2) * 0.16, moss: 0.06 + i * 0.09 })), toon('#ffffff', { vertexColors: true, noise: 0.2, noiseScale: 6 }), rocks);
  for (let i = 0; i < 6000 && stones.length < 210; i++) { const x = (rand() - 0.5) * 27, z = -9 + rand() * 18, h = height(x, z); if (h > -0.1 && h < 0.24) stones.push([x, z, 0.24 + rand() * 0.55, rand() * 6]); }
  instanced([0, 1, 2, 3].map((i) => K.rockGeometry(K.rng(830 + i), 0.24, ['#a5a398', '#8c8d88', '#bbb5a5', '#767b7b'][i])), toon('#ffffff', { vertexColors: true, noise: 0.22, noiseScale: 5 }), stones);
  const towers = [[1.5, 8.3, 7], [2.3, 8.65, 5], [0.4, 8.75, 9], [-1.6, 8.7, 6]].map(([x, z, c]) => { const g = cairn(rand, c); g.translate(x, height(x, z) - 0.02, z); return g; });
  root.add(K.mesh(K.merge(towers), toon('#ffffff', { vertexColors: true, noise: 0.16, noiseScale: 6 })));

  // ---------------------------------------------------------------- 앉는 자리: 넓적한 바위와 등불
  const slab = new THREE.BoxGeometry(3.7, 0.95, 1.25, 26, 7, 9), p = slab.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const e = Math.min(1, Math.max(0, (Math.abs(x) - 1.25) / 0.6)), side2 = 1 - 0.32 * e * e, low = (0.475 - y) / 0.95;
    z *= side2 + low * 0.2 + (n(x * 1.6 + 7, y * 2) - 0.5) * 0.22; x *= 1 + low * 0.07 + (m(z * 2.2, y * 2 + 4) - 0.5) * 0.06;
    if (y > 0.46) y += (n(x * 2.2, z * 2.2) - 0.5) * 0.03 - (Math.abs(z) > 0.5 ? 0.05 : 0) - (Math.abs(x) > 1.75 ? 0.05 : 0); else y += (m(x * 2, z * 3) - 0.5) * 0.06;
    p.setXYZ(i, x, y, z);
  }
  slab.computeVertexNormals();
  slab.deleteAttribute('uv');
  { const nn = slab.attributes.normal, arr = new Float32Array(p.count * 3), c = new THREE.Color(); for (let i = 0; i < p.count; i++) { const q = m(p.getX(i) * 5, p.getZ(i) * 5 + p.getY(i) * 4); c.set(['#9b988d', '#86867f', '#aca799'][Math.floor(q * 2.99)]).multiplyScalar(0.7 + 0.32 * (p.getY(i) + 0.5)); if (nn.getY(i) > 0.6 && n(p.getX(i) * 2.4 + 5, p.getZ(i) * 3) > 0.6) c.lerp(MOSS[1], 0.75); arr.set([c.r, c.g, c.b], i * 3); } slab.setAttribute('color', new THREE.BufferAttribute(arr, 3)); }
  slab.translate(DOCK.x - 1.72, DOCK.y - 0.485, DOCK.z);
  dock.add(K.mesh(slab, toon('#ffffff', { vertexColors: true, noise: 0.2, noiseScale: 6 })));
  const lx = DOCK.x - 1.5, lz = DOCK.z - 0.32;
  dock.add(solid([part(new THREE.CylinderGeometry(0.09, 0.1, 0.035, 8), '#3a3230', lx, DOCK.y + 0.02, lz), part(new THREE.CylinderGeometry(0.03, 0.09, 0.07, 8), '#3a3230', lx, DOCK.y + 0.27, lz)]));
  const lamp = K.mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.19, 7), K.glass('#ffb95c', 5, '#cdbb8c'), { cast: false });
  lamp.position.set(lx, DOCK.y + 0.13, lz);
  dock.add(lamp);
  lights.push(K.lampLight(dock, V(lx + 0.15, DOCK.y + 0.35, lz + 0.45), { color: '#ffb35a', power: 2.8, distance: 4.4 }));

  const bird = egret();
  bird.group.position.set(9.4, Math.max(-0.12, height(9.4, 0.4)) + 0.02, 0.4);
  bird.group.rotation.y = Math.PI * 0.86;
  root.add(bird.group);
  const light = new THREE.Color(), DAY = hex(['#55b7a2', '#93ceb1']), NIGHT = hex(['#1a6379', '#3a7e95']), MOONLIT = new THREE.Color(0.2, 0.27, 0.5);
  /** 노을의 붉은 빛을 덜어 낸다: 저녁에도 벚꽃은 분홍, 산은 남보라로 남는다 */
  const soften = (mat, k, sun) => mat.color.setRGB(1, 1 + k * Math.max(0, sun.r / Math.max(0.05, sun.g) - 1), 1 + k * Math.max(0, sun.r / Math.max(0.05, sun.b) - 1));
  return {
    far: [...backdrop, meadow],
    crowns: cherry.map(([x, z, s]) => [x, height(x, z) + 1.5 * s, z, 0.75 * s]),      // 꽃잎이 떨어지는 자리: 벚나무마다 가운데와 반지름
    perch: [lx, DOCK.y + 0.31, lz],               // 새가 내려앉는 자리: 등불 위
    update(t, dt, env) {
      sea.position.x = (t * 0.045) % SEA.span;                 // 구름바다가 아주 천천히 흘러간다
      light.setRGB(1, 1, 1).lerp(env.post.skyBottom, 0.22).multiplyScalar(0.24 + 0.82 * env.daylight);
      mist.u.uColor.value.copy(light);
      light.lerp(MOONLIT, env.night * 0.9);
      falls.u.uLight.value.copy(light);
      falls.u.uPoolA.value.copy(DAY[0]).multiply(light).lerp(NIGHT[0], env.night * 0.9);
      falls.u.uPoolB.value.copy(DAY[1]).multiply(light).lerp(NIGHT[1], env.night * 0.9);
      const sun = env.key.color;
      soften(blossom, 0.34, sun); soften(peak.material, 0.3, sun); soften(sea.material, 0.26, sun); soften(puffs.material, 0.26, sun);
      puffs.position.x = Math.sin(t * 0.06) * 0.35;
      const dip = Math.max(0, Math.sin(t * 0.21 + 1)) ** 12;      // 가끔 물을 들여다본다
      bird.neck.rotation.z = -dip * 1.5 + Math.sin(t * 0.7) * 0.03;
      bird.group.rotation.y = Math.PI * (0.86 + 0.08 * Math.sin(t * 0.09));
    },
  };
}
