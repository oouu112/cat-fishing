// 얼음 호수 꾸미기: 하늘 끝까지 눈 덮인 산, 호수로 내려와 닿는 푸른 빙하, 얼음 위의 낚시 천막, 눈 쌓인 숲과 통나무집
import * as THREE from 'three';
import { toon } from '../vendor/noxe/engine/materials.js';
import * as K from '../vendor/noxe/scenes/kit.js';
import * as C from '../vendor/noxe/scenes/campsite-parts.js';
import { broadleaf, builder, crag, land, oldPine, peakHeight, spruce as spruceGeo } from './nature.js';
import { CRAG, HOLES, height } from './place.js';
import { part, solid } from './people.js';

const n = K.noise2(812), m = K.noise2(44), V = (x, y, z) => new THREE.Vector3(x, y, z), hex = (l) => l.map((c) => new THREE.Color(c)), tint = new THREE.Color(), WHITE = new THREE.Color('#ffffff');
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z), cyl = (a, b, h, k = 7) => new THREE.CylinderGeometry(a, b, h, k), ball = (r, d = 1) => new THREE.IcosahedronGeometry(r, d), painted = (geo, noise = 0.06, snow = 0.5) => K.mesh(geo, toon('#ffffff', { vertexColors: true, noise, noiseScale: 6, snow }));
const SNOW = hex(['#cfe0f3', '#e6f0fb', '#fbfdff', '#b9d0ea']).map((c) => c.multiplyScalar(1.24));

export function paint(x, z, h, slope, c) {
  const big = n(x * 0.4 + 30, z * 0.6), rib = m(x * 0.8 + big * 2, z * 4.2), tiny = m(x * 8, z * 9);
  c.copy(SNOW[tiny < 0.3 ? 1 : 2]).lerp(SNOW[0], rib > 0.6 ? 0.7 : 0).lerp(SNOW[3], (big < 0.36 ? 0.45 : 0) + 0.3 * K.smoothstep(0.1, 0.02, h));      // 바람이 쓸고 간 눈결
}

// ---------------------------------------------------------------- 빙하: 산 사이를 내려와 호수에서 푸른 벽으로 끝난다
const wall = (x) => -10.7 + (n(x * 0.42, 3) - 0.5) * 1.5 + (n(x * 1.7, 8) - 0.5) * 0.5;
const spread = (x) => K.smoothstep(1.1, 3.9, x + (n(x * 1.3, 77) - 0.5) * 0.8);
function iceField(x, z) {
  const b = wall(x) - z;
  if (b < 0) return -0.3;
  if (b > 5.6) return -0.3;
  const k = spread(x), split = 1 - Math.abs(n(x * 0.95 + z * 0.3 + 5, z * 1.25) * 2 - 1), rift = 1 - Math.abs(n(x * 2.1 - z * 0.5, z * 0.8 + 40) * 2 - 1);
  const tall = 1.05 + 0.8 * n(x * 0.36, 20) + 0.42 * (Math.floor(n(x * 1.9, 31) * 4) / 4 - 0.4), tooth = 0.62 * K.smoothstep(0.45, 0.8, n(x * 2.3 + 9, z * 1.6 + 3)) * K.smoothstep(0.1, 0.5, b) * K.smoothstep(3.4, 0.8, b);      // 빙벽 가까이는 얼음 기둥이 삐죽삐죽하다
  return k * (tall * K.smoothstep(-0.02, 0.1, b) + b * 0.17 + tooth - 0.62 * K.smoothstep(0.84, 0.98, split) - 0.36 * K.smoothstep(0.86, 0.98, rift)) - 0.2 * (1 - k);
}
function glacier() {
  const blue = hex(['#1f7fae', '#38a5cb', '#66c9e0', '#a4e6f0', '#dff8fc']);
  const g = crag({ x0: 0.8, x1: 16.5, z0: -16.4, z1: (x) => wall(x) + 0.12, nx: 330, rows: 92, cuts: 300, h: iceField, rough: (x, y) => (m(x * 2.6, y * 1.5) - 0.5) * 0.34 + (n(x * 7, y * 3) - 0.5) * 0.12, paint(x, z, y, steep, c) {
    const streak = m(x * 4.6, y * 0.7 + 9), band = n(x * 0.7, y * 3.4 + x * 0.3), deep = K.smoothstep(1.7, 0.1, y - Math.max(0, (wall(x) - z) * 0.24));
    const k = Math.min(3.99, Math.max(0, (1 - deep * 0.62) * 2.9 + (streak - 0.5) * 2.3 + (band - 0.5) * 1.2)), i = Math.floor(k);
    tint.copy(blue[i]).lerp(blue[i + 1], k - i);
    const hollow = K.smoothstep(0.75, 0.97, 1 - Math.abs(n(x * 0.95 + z * 0.3 + 5, z * 1.25) * 2 - 1));
    c.copy(SNOW[2]).lerp(SNOW[0], n(x * 1.2, z * 2.6) > 0.56 ? 0.9 : 0.15).lerp(blue[2], 0.75 * hollow).lerp(tint, K.smoothstep(0.14, 0.5, steep));
  } });
  return g;
}
/** 눈 덮인 산줄기. 빙하가 흘러나오는 자리는 낮다 */
const alpHeight = (x, z) => peakHeight(x * 0.92 + 11, z) * (1.08 - 0.3 * Math.exp(-(((x - 6.9) / 1.9) ** 2)) + 0.24 * Math.exp(-(((x + 1.5) / 2.2) ** 2)) + 0.3 * Math.exp(-(((x - 10.8) / 1.8) ** 2)));
function alps() {
  const rock = hex(['#5d6a86', '#717c98', '#4c5876']), haze = new THREE.Color('#a9c3e2'), wood = new THREE.Color('#4a6675');
  return land({ x0: -16, x1: 16, z0: -21.5, z1: -12.6, nx: 300, nz: 96, noise: 0.08, steep: true, snow: 0.6, h: alpHeight, paint(x, z, y, slope, c) {
    const a = n(x * 2.2, z * 2.2 + y), b = m(x * 6, y * 9), bare = K.smoothstep(1.7, 2.7, slope + (a - 0.5) * 1.8 - (y - 2.6) * 0.3);
    c.copy(SNOW[a > 0.55 ? 1 : 2]);
    tint.copy(rock[b < 0.4 ? 0 : b < 0.7 ? 1 : 2]);
    c.lerp(tint, bare > 0.5 ? 0.9 : bare > 0.2 && b > 0.55 ? 0.55 : 0);
    c.lerp(wood, 0.75 * K.smoothstep(1.15, 0.5, y + (m(x * 2.6, z * 2.6) - 0.5) * 0.9));
    c.lerp(haze, 0.14 + 0.24 * K.smoothstep(1.8, 0, y));
  } });
}

/** 얼음 위의 낚시 천막: 네 벽과 지붕의 가운데가 불룩하고, 밤이면 안에서 불빛이 비친다 */
function tent(main, side, glow) {
  const g = new THREE.Group(), b = builder(), A = 0.55, H = 0.92, a = new THREE.Color(main), d = new THREE.Color(side), tones = [0.72, 0.9, 1.08, 0.98].map((k) => a.clone().multiplyScalar(k));
  for (let i = 0; i < 4; i++) {
    const q = (i * Math.PI) / 2, R = (x, y, z) => V(x * Math.cos(q) + z * Math.sin(q), y, -x * Math.sin(q) + z * Math.cos(q)), N = R(0, 0.12, 1), hub = R(0, H * 0.52, A + 0.07), c = [R(-A, 0, A), R(A, 0, A), R(A * 0.86, H, A * 0.86), R(-A * 0.86, H, A * 0.86)];
    c.forEach((p, k) => b.both(p, c[(k + 1) % 4], hub, N.clone().add(V(0, [-0.5, 0, 0.6, 0][k], 0)).add(R([0, 0.25, 0, -0.25][k], 0, 0)).normalize(), tones[k]));
    b.both(c[3], c[2], V(0, H + 0.2, 0), R(0, 0.8, 0.5).normalize(), i % 2 ? d : d.clone().multiplyScalar(1.15));
    b.limb(c[0], c[3], 0.022, 0.018, '#2a3040'); b.limb(c[3], c[2], 0.016, 0.016, '#2a3040'); b.limb(c[3], V(0, H + 0.2, 0), 0.014, 0.014, '#2a3040');      // 뼈대
  }
  const cloth = K.mesh(b.done(), toon('#ffffff', { vertexColors: true, noise: 0.03, snow: 0.35, emissive: glow, emissiveIntensity: 0.62, lamp: true })), win = K.mesh(box(0.2, 0.15, 0.02), K.glass('#ffd98a', 5, '#8fb0c0'), { cast: false });
  win.position.set(0.22, H * 0.66, A + 0.07);
  g.add(cloth, win, solid([part(box(0.3, 0.6, 0.02), '#2c333f', -0.16, 0.31, A + 0.075)]));
  return g;
}
/** 찌 대신 세워 두는 깃발: 물면 일어선다 */
function flagRig() {
  return solid([part(box(0.34, 0.025, 0.035), '#8a5e3a', 0, 0.05), part(box(0.035, 0.025, 0.34), '#9a6c44', 0, 0.06), C.limb(V(0, 0.06, 0), V(0.1, 0.36, 0), 0.011, 0.009, '#3a3f4a', 4), part(box(0.12, 0.08, 0.008), '#ff5a3c', 0.165, 0.345)]);
}
/** 밀려 올라와 쌓인 얼음판 */
function slabs(rand, list) {
  const P = [], faces = hex(['#8edbe9', '#b8eef5', '#63bcd2']), top = new THREE.Color('#f4fdff');
  for (const [x, z, s, lean, turn] of list) {
    const g = box(0.5 * s, 0.62 * s, 0.13 * s), p = g.attributes.position, c = [];
    for (let i = 0; i < p.count; i++) { p.setX(i, p.getX(i) * (1 + (rand() - 0.5) * 0.35) + p.getY(i) * 0.12); p.setY(i, p.getY(i) * (1 + (p.getX(i) > 0 ? 0.25 : -0.1))); }
    g.rotateZ(lean); g.rotateY(turn); g.translate(x, height(x, z) + 0.16 * s, z);
    g.computeVertexNormals();
    const q = g.toNonIndexed(), r = q.attributes.position, nn = q.attributes.normal, base = faces[Math.floor(rand() * 3)];
    for (let i = 0; i < r.count; i++) { const k = K.smoothstep(0, 0.55 * s, r.getY(i) - height(x, z)), v = nn.getY(i) > 0.55 ? top : base.clone().lerp(top, k * 0.55); c.push(v.r, v.g, v.b); }
    q.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    q.deleteAttribute('uv');
    P.push(q);
  }
  return K.mesh(K.merge(P), toon('#ffffff', { vertexColors: true, noise: 0.1, noiseScale: 7, snow: 0.5 }));
}

export function dress({ root, scene, rand, foliage, instanced, lights, toWorld, dock, DOCK, env }) {
  const backdrop = [alps(), glacier()];
  root.add(...backdrop);
  // ---------------------------------------------------------------- 눈 쌓인 숲
  const HUT = { x: -8.7, z: -10.9, s: 0.66 }, trees = [], low = [], far = [];
  const free = (x, z, r) => !trees.some((t) => Math.hypot(t[0] - x, (t[1] - z) * 0.7) < r), away = (x, z) => Math.abs(x - HUT.x) > 1.5 || z < -12.1;
  for (let i = 0; i < 6000 && trees.length < 78; i++) { // 왼쪽 뒤의 숲. 오른쪽으로 갈수록 드물어진다
    const x = -14.5 + rand() * 17, z = -13 + rand() * 3.6;
    if (height(x, z) < 0.16 || !away(x, z) || n(x * 0.4 + 70, z * 0.35) < 0.26 + 0.3 * K.smoothstep(-3, 3, x) || !free(x, z, 0.46)) continue;
    trees.push([x, z, 0.5 + rand() * 0.42, rand() * 6]);
  }
  for (let i = 0; i < 2500; i++) { // 양옆 둑
    const side = rand() < 0.62 ? -1 : 1, x = side * (11.6 + rand() * 2.8), z = -9 + rand() * 15;
    if (height(x, z) < 0.2 || !free(x, z, 0.95) || (side < 0 && z > 0.8) || (side > 0 && z < 1.2)) continue;
    trees.push([x, z, 0.7 + rand() * 0.4, rand() * 6]);
  }
  trees.push([12.9, 6.3, 1.15, 1], [11.9, 8.1, 0.72, 4], [-12.9, 2.6, 1.2, 2]);
  const SPRUCE = { tone: ['#1f4a46', '#2b5b52', '#386c5e'] };
  instanced([0, 1, 2, 3, 4].map((i) => spruceGeo(K.rng(900 + i), { h: 2.4 + i * 0.26, w: 0.54 + (i % 3) * 0.08, ...SPRUCE })), foliage(0.016), trees);
  for (let i = 0; i < 230; i++) { const x = -15.5 + rand() * 20, z = -14.6 + rand() * 1.8; far.push([x, z, 0.26 + rand() * 0.2, rand() * 6, Math.max(0.02, alpHeight(x, z) - 0.02)]); }
  instanced([0, 1, 2].map((i) => spruceGeo(K.rng(960 + i), { h: 2.4, w: 0.62, levels: 8, arms: 6, tone: ['#34596a', '#41677a', '#4e7485'] })), foliage(0), far, true);
  // 앞쪽 둑: 눈 위로 나온 붉은 열매 덤불과 서리 앉은 갈대
  for (let i = 0; i < 2600 && low.length < 34; i++) { const x = (rand() - 0.5) * 28, z = 8.3 + rand() * 1.6; if (height(x, z) > 0.1 && Math.abs(x + 9.4) > 2 && !low.some((q) => Math.hypot(q[0] - x, q[1] - z) < 0.6)) low.push([x, z, 0.3 + rand() * 0.24, rand() * 6]); }
  instanced([['#e9f2fa', '#c43a32', '#e2574a'], ['#dfeaf5', '#f4f9ff', '#a9bccf'], ['#eef5fb', '#d14a3a', '#cfdeec']].map((leaves, i) => broadleaf(K.rng(980 + i), { h: 1.15, leaves, bits: 120, spread: 0.55, bark: '#5a4a44' })), foliage(0.03), low, true);
  const reeds = [], reedGeo = K.merge([0, 1, 2].flatMap((k) => { const a = V((k - 1) * 0.05, 0, (k % 2) * 0.05), b = V((k - 1) * 0.15, 0.5 + k * 0.09, 0); return [C.limb(a, b, 0.018, 0.014, '#d8cfb4', 3), C.limb(b, b.clone().add(V(0.012, 0.13, 0)), 0.034, 0.028, k === 1 ? '#a88468' : '#eef4fa', 4)]; }));
  for (let i = 0; i < 9000 && reeds.length < 120; i++) { const x = (rand() - 0.5) * 26, z = -9.8 + rand() * 18.6, h = height(x, z), clump = n(x * 0.8 + 5, z * 0.8 + 70); if (h > -0.09 && h < 0.12 && clump > 0.55 && !(Math.abs(x) < 7 && z > 0 && clump < 0.68) && !(x < -6 && z > 2) && !(x > 2 && z < -8)) reeds.push([x, z, 0.8 + rand() * 0.6, rand() * 6]); }
  instanced([reedGeo], foliage(0.08), reeds);
  const stones = [];
  for (let i = 0; i < 2000 && stones.length < 30; i++) { const x = (rand() - 0.5) * 26, z = -9.8 + rand() * 18.6, h = height(x, z); if (h > -0.06 && h < 0.2 && !(x < -7 && z > 3)) stones.push([x, z, 0.5 + rand() * 1.1, rand() * 6]); }
  for (let i = 0; i < 26; i++) { const a = rand() * 6.28, r = CRAG[2] * (0.2 + rand() * 0.75); stones.push([CRAG[0] + Math.cos(a) * r, CRAG[1] + Math.sin(a) * r * 0.8, 1.1 + rand() * 1.6, rand() * 6]); }
  instanced([0, 1, 2].map((i) => K.rockGeometry(K.rng(990 + i), 0.26, ['#7c8798', '#8f97a4', '#6b768a'][i])), toon('#ffffff', { vertexColors: true, noise: 0.2, noiseScale: 5, snow: 0.85 }), stones);
  const pine = K.mesh(oldPine(K.rng(71), 2.9), foliage(0.01));
  pine.position.set(CRAG[0] + 0.5, height(CRAG[0] + 0.5, CRAG[1] - 0.2) - 0.03, CRAG[1] - 0.2);
  root.add(pine);

  // ---------------------------------------------------------------- 밀려 올라온 얼음판과, 빙하에서 떨어진 얼음 덩어리
  const heap = [];
  for (let i = 0; i < 30; i++) { const k = i / 30, x = 6.6 + k * 4.2 + (rand() - 0.5) * 0.5, z = -7.7 + Math.sin(k * 4) * 0.5 + k * 2.1 + (rand() - 0.5) * 0.55; heap.push([x, z, 0.62 + rand() * 0.85 * Math.sin(Math.PI * (0.15 + 0.7 * k)) + 0.1, (rand() - 0.5) * 1.5, rand() * 1.1 - 0.5]); }
  for (let i = 0; i < 15; i++) { const x = 3.4 + rand() * 9; heap.push([x, wall(x) + 0.35 + rand() * 0.75, 0.42 + rand() * 0.6, (rand() - 0.5) * 1.3, rand() * 3]); }
  root.add(slabs(rand, heap));

  // ---------------------------------------------------------------- 천막들과 곁의 물건
  const TENTS = [[-0.6, -7.55, '#e2463a', '#2f3a52', '#ff7a3c', 0.25], [3.35, -6.9, '#f2a531', '#d9552f', '#ffb03c', -0.2], [-4.75, -7.9, '#3f86c4', '#f3efe2', '#7fc4ff', 0.12]];
  for (const [x, z, a, b, glow, ry] of TENTS) {
    const t = tent(a, b, glow);
    t.position.set(x, 0, z);
    t.rotation.y = ry;
    root.add(t);
    lights.push(K.lampLight(root, V(x, 0.5, z + 1), { color: glow, power: 1.5, distance: 2.8 }));
  }
  for (const [x, z] of [[-1.9, -4.75], [5.6, -4.1], [2.4, -1.6], [9.6, 4.35]]) { const f = flagRig(); f.position.set(x, 0, z); f.rotation.y = x; root.add(f); }
  root.add(solid([ // 천막 앞의 썰매와 상자
    part(box(0.62, 0.05, 0.3), '#c8453a', 1.1, 0.13, -6.75), part(box(0.66, 0.03, 0.04), '#4a4f5c', 1.12, 0.05, -6.62), part(box(0.66, 0.03, 0.04), '#4a4f5c', 1.12, 0.05, -6.88), part(box(0.2, 0.16, 0.2), '#3f7f9c', 0.98, 0.23, -6.75), part(box(0.16, 0.12, 0.18), '#e8c25a', 1.22, 0.21, -6.75),
    part(cyl(0.12, 0.11, 0.17), '#f0f4f8', 4.5, 0.09, -6.4), part(cyl(0.13, 0.13, 0.03), '#d9553c', 4.5, 0.19, -6.4)]));
  // 눈사람
  const sx = 10.1, sz = 7.5, sy = height(sx, sz);
  root.add(solid([part(ball(0.3, 2), '#f6faff', sx, sy + 0.24, sz), part(ball(0.215, 2), '#fbfdff', sx, sy + 0.6, sz), part(ball(0.155, 2), '#ffffff', sx, sy + 0.88, sz), part(new THREE.ConeGeometry(0.028, 0.17, 5).rotateX(Math.PI / 2).rotateY(-0.35), '#f08a34', sx - 0.03, sy + 0.88, sz + 0.2), part(ball(0.022), '#1d222c', sx - 0.075, sy + 0.92, sz + 0.14), part(ball(0.022), '#1d222c', sx + 0.03, sy + 0.92, sz + 0.15),
    part(new THREE.TorusGeometry(0.15, 0.045, 6, 14).rotateX(Math.PI / 2), '#d8433a', sx, sy + 0.75, sz), part(box(0.07, 0.2, 0.03), '#d8433a', sx + 0.1, sy + 0.65, sz + 0.17), C.limb(V(sx - 0.18, sy + 0.62, sz), V(sx - 0.52, sy + 0.86, sz + 0.05), 0.016, 0.01, '#5a4335', 4), C.limb(V(sx + 0.18, sy + 0.62, sz), V(sx + 0.5, sy + 0.78, sz + 0.05), 0.016, 0.01, '#5a4335', 4), part(cyl(0.17, 0.19, 0.03, 10), '#35507a', sx, sy + 1.0, sz), part(cyl(0.1, 0.125, 0.16, 10), '#3f5f8f', sx, sy + 1.08, sz)], 0.02));

  // ---------------------------------------------------------------- 통나무집
  const hut = K.cottage({ w: 2.2, d: 1.5, h: 1.0, wall: '#8d5b3a', roof: '#dfe9f4', trim: '#f0dcae' }), hy = Math.max(0.12, height(HUT.x, HUT.z));
  hut.group.scale.setScalar(HUT.s);
  hut.group.position.set(HUT.x, hy, HUT.z);
  K.mergeGroup(hut.group);
  root.add(hut.group);
  lights.push(K.lampLight(root, V(HUT.x, hy + 0.45, HUT.z + 1.05), { power: 2.2, distance: 3.8 }));
  scene.add(K.smoke(toWorld(HUT.x + hut.smoke.x * HUT.s, hy + hut.smoke.y * HUT.s, HUT.z + hut.smoke.z * HUT.s), { count: 24 }));

  // ---------------------------------------------------------------- 낚시 자리: 얼음 위의 나무 평상과 등불, 얼음 뚫는 송곳
  dock.add(K.pier({ x0: DOCK.x - 3, x1: DOCK.x + 0.05, z: DOCK.z, deck: DOCK.y - 0.035, width: 0.9, bottom: -0.05 }));
  const px = DOCK.x - 1.35, pz = DOCK.z - 0.36;
  dock.add(solid([C.limb(V(px, 0, pz), V(px, DOCK.y + 0.95, pz), 0.035, 0.03, '#4a3528', 5), C.limb(V(px, DOCK.y + 0.93, pz), V(px + 0.22, DOCK.y + 0.93, pz), 0.028, 0.028, '#4a3528', 4),
    part(box(0.95, 0.035, 0.62), '#b5493f', DOCK.x - 0.52, DOCK.y + 0.005, DOCK.z + 0.02), part(box(0.97, 0.037, 0.07), '#f0e2c4', DOCK.x - 0.52, DOCK.y + 0.006, DOCK.z + 0.2), part(box(0.97, 0.037, 0.07), '#f0e2c4', DOCK.x - 0.52, DOCK.y + 0.006, DOCK.z - 0.16),      // 바닥에 깐 담요
    C.limb(V(DOCK.x - 2.45, 0, DOCK.z + 0.72), V(DOCK.x - 2.3, 0.98, DOCK.z + 0.66), 0.026, 0.022, '#d8553c', 5), C.limb(V(DOCK.x - 2.3, 0.98, DOCK.z + 0.66), V(DOCK.x - 2.12, 1.0, DOCK.z + 0.66), 0.016, 0.016, '#2f3542', 4), part(cyl(0.075, 0.06, 0.5, 8), '#8fa3b4', DOCK.x - 2.42, 0.22, DOCK.z + 0.71),
    part(cyl(0.05, 0.05, 0.19, 8), '#3f7f6a', DOCK.x - 1.62, DOCK.y + 0.1, DOCK.z + 0.3), part(cyl(0.035, 0.035, 0.05, 8), '#d8dde2', DOCK.x - 1.62, DOCK.y + 0.21, DOCK.z + 0.3)]));
  const lamp = K.mesh(box(0.13, 0.17, 0.13), K.glass('#ffb95c', 5, '#c9b48a'), { cast: false });
  lamp.position.set(px + 0.22, DOCK.y + 0.78, pz);
  dock.add(lamp);
  lights.push(K.lampLight(dock, V(px + 0.3, DOCK.y + 0.8, pz + 0.4), { color: '#ffb35a', power: 3, distance: 4.4 }));
  // 얼음으로 만든 등: 밤이면 속에서 촛불이 비친다
  for (const [x, z] of [[-7.7, 6.6], [-4.4, 7.35], [-0.9, 7.55]]) { const q = K.mesh(cyl(0.12, 0.14, 0.26, 7), K.glass('#ffc27a', 3.2, '#c6ecf4')); q.position.set(x, height(x, z) + 0.12, z); root.add(q); }

  env.snowCover = 0.68;
  const PINK = new THREE.Color('#ffd0d4'), LILAC = new THREE.Color('#c6b8f4'), ROSE = new THREE.Color('#ffeef4');
  return {
    perch: [px + 0.16, DOCK.y + 0.965, pz],
    far: [...backdrop],
    update(t, dt, E) {
      E.snowCover = Math.min(0.78, Math.max(0.62, E.snowCover));
      const low = K.smoothstep(16.6, 17.8, E.hour) * (1 - K.smoothstep(19, 20.2, E.hour)) + K.smoothstep(4.8, 5.8, E.hour) * (1 - K.smoothstep(7.2, 8.6, E.hour));
      E.key.color.lerp(PINK, 0.8 * low);                                                               // 해가 낮으면 눈 덮인 산이 분홍빛으로 물든다
      E.hemi.color.lerp(LILAC, 0.75 * low);
      E.post.tint.lerp(ROSE, 0.6 * low);
      E.sky.aurora = 0.46 + 0.16 * Math.sin(t * 0.05) + 0.08 * Math.sin(t * 0.13 + 2);                // 맑은 밤이면 늘 옅은 오로라가 흐른다
    },
  };
}
