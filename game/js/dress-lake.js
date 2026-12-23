// 호숫가 꾸미기: 가을 숲, 오두막, 갈대, 수련, 물새
import * as THREE from 'three';
import { toon } from '../vendor/noxe/engine/materials.js';
import * as K from '../vendor/noxe/scenes/kit.js';
import * as C from '../vendor/noxe/scenes/campsite-parts.js';
import { spruce as spruceGeo, broadleaf, oldPine, mountains, hills, hillHeight } from './nature.js';
import { height } from './place.js';
import { part, solid } from './people.js';

const n = K.noise2(31), nc = K.noise2(7);
const SOIL = ['#8f7d5e', '#a3906c', '#7f7155'].map((c) => new THREE.Color(c)), GRASS = ['#526f3a', '#62803f', '#7a8f48', '#95984f', '#a98f4c'].map((c) => new THREE.Color(c)), tint = new THREE.Color();
export const LILIES = [[8.8, 4.6], [10.2, 1.2], [-10.2, -2.6], [-1.5, -8.4]];
export function paint(x, z, h, slope, c) {
  const big = n(x * 0.35 + 40, z * 0.35), mid = n(x * 1.7, z * 1.7 + 30), tiny = nc(x * 11, z * 11);
  c.copy(SOIL[tiny < 0.4 ? 0 : tiny < 0.75 ? 1 : 2]);
  const g = Math.min(3.99, Math.max(0, (big * 0.55 + mid * 0.3 + tiny * 0.25 - 0.18) * 4.6)), i = Math.floor(g);
  tint.copy(GRASS[i]).lerp(GRASS[i + 1], g - i);
  c.lerp(tint, K.smoothstep(0.03, 0.2, h + (mid - 0.5) * 0.14));
}

export function dress({ root, scene, rand, foliage, instanced, lights, toWorld, dock, DOCK }) {
  const backdrop = [mountains(), hills()];
  root.add(...backdrop);
  // ---------------------------------------------------------------- 나무와 풀
  const CABIN = { x: 4.6, z: -11.0, s: 0.6 };
  const spruce = [], autumn = [], green = [], far = [];
  const free = (x, z, r) => ![...spruce, ...autumn, ...green].some((t) => Math.hypot(t[0] - x, (t[1] - z) * 0.7) < r);
  const plant = (x, z, s) => { const q = rand() + (n(x * 0.5, 60) - 0.5) * 0.5; (q < 0.2 ? autumn : q < 0.36 ? green : spruce).push([x, z, s, rand() * 6]); };
  for (let i = 0; i < 6000 && spruce.length + autumn.length + green.length < 105; i++) {   // 건너편 숲: 듬성한 곳과 빽빽한 곳이 있다
    const x = (rand() - 0.5) * 29, z = -12.7 + rand() * 2.9;
    if (height(x, z) < 0.2 || (Math.abs(x - CABIN.x) < 1.3 && z > -12.2) || n(x * 0.45 + 70, z * 0.3) < 0.3 || !free(x, z, 0.42)) continue;
    plant(x, z, 0.46 + rand() * 0.36);
  }
  for (let i = 0; i < 1500; i++) { // 양옆 둑
    const side = rand() < 0.5 ? -1 : 1, x = side * (11.4 + rand() * 3), z = -9 + rand() * 15;
    if (height(x, z) < 0.2 || !free(x, z, 0.9) || (side < 0 && z > 0.6)) continue;
    plant(x, z, 0.62 + rand() * 0.34);
  }
  spruce.push([8.4, -6.0, 0.5, 0], [8.95, -5.8, 0.36, 2]);
  autumn.push([12.9, 5.6, 1.25, 1], [12.3, 7.6, 0.95, 3]);
  for (let i = 0; i < 260; i++) { const x = (rand() - 0.5) * 31, z = -14.3 + rand() * 2; far.push([x, z, 0.24 + rand() * 0.17, rand() * 6, hillHeight(x, z)]); }
  instanced([0, 1, 2, 3, 4].map((i) => spruceGeo(K.rng(200 + i), { h: 2.3 + i * 0.24, w: 0.5 + (i % 3) * 0.08 })), foliage(0.025), spruce);
  instanced([0, 1, 2].map((i) => spruceGeo(K.rng(260 + i), { h: 2.4, w: 0.62, levels: 8, arms: 6, tone: ['#3a5b4a', '#446650', '#4f7054'] })), foliage(0), far, true);
  const leaf = [['#b9813a', '#c99343', '#a56d33', '#d0a24c'], ['#b89a48', '#c9ab55', '#9d8a43'], ['#a05a3a', '#b46a3f', '#8a4c36', '#bd7c45']];
  instanced(leaf.map((leaves, i) => broadleaf(K.rng(300 + i), { h: 2.3 + i * 0.15, leaves })), foliage(0.04), autumn);
  instanced([0, 1].map((i) => broadleaf(K.rng(330 + i), { h: 2.2 + i * 0.3, leaves: ['#58763d', '#688445', '#7b904b', '#4b6838'], bark: '#6b5a49' })), foliage(0.04), green);
  const pine = K.mesh(oldPine(K.rng(77)), foliage(0.012));
  pine.position.set(-12.75, height(-12.75, 3.4) - 0.03, 3.4);
  root.add(pine);
  const meadow = K.grass(rand, 3000, (r) => {
    const x = (r() - 0.5) * 29, z = r() < 0.6 ? 6.6 + r() * 3.4 : -12 + r() * 19, h = height(x, z);
    return h < 0.09 || n(x * 1.1, z * 1.1 + 50) < 0.3 ? null : [x, h - 0.02, z];
  }, ['#7f9447', '#6a843f', '#a3924c', '#93a052', '#5d7739']);
  root.add(meadow);
  root.add(K.flowers(rand, 110, (r) => { const x = (r() - 0.5) * 27, z = 7 + r() * 2.8, h = height(x, z); return h < 0.18 ? null : [x, h + 0.03, z]; }));
  const bushes = [];
  for (let i = 0; i < 2500 && bushes.length < 60; i++) {
    const front = rand() < 0.35, x = (rand() - 0.5) * 28, z = front ? 8 + rand() * 1.8 : -11 + rand() * 1.6;
    if (height(x, z) > 0.12 && !(front && Math.abs(x) < 7)) bushes.push([x, z, 0.3 + rand() * 0.22, rand() * 6]);
  }
  instanced([['#5f7a3f', '#71893f', '#4f6a38'], ['#7f8a45', '#93924c', '#66793f'], ['#8a5f3c', '#a0713f', '#74563a']].map((leaves, i) => broadleaf(K.rng(400 + i), { h: 1.2, leaves, bits: 150, spread: 0.55, bark: '#5d4a3b' })), foliage(0.05), bushes, true);
  // 갈대
  const reeds = [];
  for (let i = 0; i < 9000 && reeds.length < 170; i++) {
    const x = (rand() - 0.5) * 26, z = -10.5 + rand() * 19, h = height(x, z), clump = n(x * 0.8 + 5, z * 0.8 + 70);
    if (h > -0.2 && h < 0.1 && clump > 0.56 && !(Math.abs(x) < 6 && z > 0) && !(x < -6 && z > 2)) reeds.push([x, z, 0.85 + rand() * 0.6, rand() * 6]);
  }
  const reedGeo = K.merge([0, 1, 2].flatMap((k) => {
    const a = new THREE.Vector3((k - 1) * 0.05, 0, (k % 2) * 0.05), b = new THREE.Vector3((k - 1) * 0.13, 0.52 + k * 0.08, 0);
    return [C.limb(a, b, 0.022, 0.018, '#a99a55', 3), C.limb(b, b.clone().add(new THREE.Vector3(0.01, 0.14, 0)), 0.036, 0.03, '#7a4a2b', 4)];
  }));
  instanced([reedGeo], foliage(0.12), reeds);
  const stones = [];
  for (let i = 0; i < 2000 && stones.length < 46; i++) { const x = (rand() - 0.5) * 26, z = -10.5 + rand() * 19, h = height(x, z); if (h > -0.12 && h < 0.14) stones.push([x, z, 0.5 + rand() * 0.9, rand() * 6]); }
  instanced([0, 1, 2].map((i) => K.rockGeometry(K.rng(500 + i), 0.24, ['#8d909b', '#a39d95', '#7d8590'][i])), toon('#ffffff', { vertexColors: true, noise: 0.22, noiseScale: 5 }), stones);
  const lily = C.lilyPads(rand, 92, (r) => {
    const [cx, cz] = LILIES[Math.floor(r() * 4)], x = cx + (r() - 0.5) * 2.6, z = cz + (r() - 0.5) * 2.8;
    return height(x, z) > -0.08 ? null : [x, z];
  });
  root.add(lily.pads);
  if (lily.flowers) root.add(lily.flowers);

  // ---------------------------------------------------------------- 오두막
  const cabin = K.cottage({ w: 2.1, d: 1.5, h: 1.0, wall: '#9b6a45', roof: '#5d6b78', trim: '#e8d6b0' });
  const cy = Math.max(0.15, height(CABIN.x, CABIN.z));
  cabin.group.scale.setScalar(CABIN.s);
  cabin.group.position.set(CABIN.x, cy, CABIN.z);
  K.mergeGroup(cabin.group);
  root.add(cabin.group);
  lights.push(K.lampLight(root, new THREE.Vector3(CABIN.x, cy + 0.4, CABIN.z + 0.95), { power: 1.8, distance: 3.4 }));
  scene.add(K.smoke(toWorld(CABIN.x + cabin.smoke.x * CABIN.s, cy + cabin.smoke.y * CABIN.s, CABIN.z + cabin.smoke.z * CABIN.s), { count: 22 }));
  root.add(K.pier({ x0: CABIN.x - 2.6, x1: CABIN.x - 1.2, z: -9.3, deck: 0.18, width: 0.4, bottom: -0.5 }));

  // ---------------------------------------------------------------- 나무 다리
  dock.add(K.pier({ x0: DOCK.x - 3.4, x1: DOCK.x, z: DOCK.z, deck: DOCK.y - 0.035, width: 0.85, bottom: -0.9 }));
  const px = DOCK.x - 1.35, pz = DOCK.z - 0.36, v = (x, y, z) => new THREE.Vector3(x, y, z);
  dock.add(solid([C.limb(v(px, DOCK.y, pz), v(px, DOCK.y + 0.95, pz), 0.035, 0.03, '#4a3528', 5), C.limb(v(px, DOCK.y + 0.93, pz), v(px + 0.22, DOCK.y + 0.93, pz), 0.028, 0.028, '#4a3528', 4)]));
  const lamp = K.mesh(new THREE.BoxGeometry(0.13, 0.17, 0.13), K.glass('#ffb95c', 5, '#c9b48a'), { cast: false });
  lamp.position.set(px + 0.22, DOCK.y + 0.78, pz);
  dock.add(lamp);
  lights.push(K.lampLight(dock, v(px + 0.3, DOCK.y + 0.8, pz + 0.4), { color: '#ffb35a', power: 3, distance: 4.4 }));

  const loon = C.loon();
  loon.group.scale.setScalar(0.95);
  root.add(loon.group);
  return {
    perch: [px + 0.16, DOCK.y + 0.965, pz],      // 새가 내려앉는 자리: 등불을 건 가로대
    far: [...backdrop, meadow],
    update(t) {
      const a = t * 0.045;
      loon.group.position.set(2.6 + Math.cos(a) * 4.2, -0.012 + Math.sin(t * 1.4) * 0.01, -5.8 + Math.sin(a) * 1.5);
      loon.group.rotation.y = Math.atan2(-Math.cos(a) * 1.5, -Math.sin(a) * 4.2);
    },
  };
}
