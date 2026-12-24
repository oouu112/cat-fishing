// 낚시꾼. 모자를 갈아 쓸 수 있다. 오른쪽(+x)을 본다. (고양이는 도트 그림이라 lake.js 에서 판으로 세운다)
import * as THREE from 'three';
import { toon } from '../vendor/noxe/engine/materials.js';
import * as K from '../vendor/noxe/scenes/kit.js';

export const part = (geo, color, x = 0, y = 0, z = 0) => { geo.translate(x, y, z); return K.paint(geo, color); };
export const solid = (list, noise = 0.05) => K.mesh(K.merge(list), toon('#ffffff', { vertexColors: true, noise, snow: 0.35 }));
const cyl = (a, b, h, n = 10) => new THREE.CylinderGeometry(a, b, h, n), ball = (r, d = 1) => new THREE.IcosahedronGeometry(r, d);

const straw = (band, brim = 0.27) => [part(cyl(brim, brim + 0.02, 0.04), '#c9ad72', 0, 0.09), part(cyl(0.12, 0.15, 0.12, 8), '#d4ba80', 0, 0.16), part(cyl(0.153, 0.155, 0.045, 8), band, 0, 0.125)];
const HATS = {
  ushanka: () => [part(cyl(0.165, 0.175, 0.17, 9), '#6a4a34', -0.01, 0.13), part(new THREE.BoxGeometry(0.09, 0.13, 0.25), '#efe6d6', 0.125, 0.115), part(new THREE.BoxGeometry(0.15, 0.2, 0.05), '#efe6d6', -0.02, -0.01, 0.15), part(new THREE.BoxGeometry(0.15, 0.2, 0.05), '#efe6d6', -0.02, -0.01, -0.15), part(cyl(0.16, 0.165, 0.03, 9), '#7d5a40', -0.01, 0.22)],
  captain: () => [part(cyl(0.16, 0.155, 0.07, 10), '#23345a', -0.01, 0.075), part(cyl(0.205, 0.165, 0.085, 10), '#fbf8ee', -0.015, 0.15), part(new THREE.BoxGeometry(0.13, 0.025, 0.2), '#1a2440', 0.15, 0.05), part(new THREE.BoxGeometry(0.02, 0.05, 0.06), '#f2c04a', 0.15, 0.085)],
  straw: () => straw('#a33f33'),
  beanie: () => [part(ball(0.155).scale(1, 0.95, 1), '#b8392f', -0.01, 0.08), part(cyl(0.162, 0.162, 0.07, 9), '#f0e2c4', -0.01, 0.06), part(ball(0.065, 0), '#f6ecd6', -0.01, 0.27)],
  cap: () => [part(ball(0.155).scale(1, 0.85, 1), '#2f6fae', -0.01, 0.08), part(new THREE.BoxGeometry(0.2, 0.03, 0.23), '#f0ead8', 0.19, 0.075), part(ball(0.03, 0), '#f0ead8', -0.01, 0.215)],
  rain: () => [part(cyl(0.2, 0.3, 0.05), '#d99a1c', -0.05, 0.07), part(ball(0.165).scale(1, 0.9, 1), '#f5c12e', -0.01, 0.1)],
  flower: () => [...straw('#5f8a4a'), ...[[0.12, 0.09], [0.15, -0.02], [0.08, -0.13], [-0.03, 0.15], [-0.13, 0.08]].map(([x, z], i) => part(ball(0.05, 0), ['#f58fb0', '#ffe07a', '#ffffff'][i % 3], x, 0.145, z))],
  leaf: () => [part(cyl(0.36, 0.33, 0.035, 11), '#5fa04a', -0.02, 0.13), part(cyl(0.2, 0.3, 0.05, 9), '#74b558', -0.02, 0.165), part(cyl(0.015, 0.025, 0.14, 5), '#4a7f3a', -0.02, 0.25)],
};

export function angler(hat = 'straw') {
  const g = new THREE.Group(), coat = '#7c7350', coatDark = '#665e42', skin = '#e6b38b', box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
  g.add(solid([part(box(0.36, 0.13, 0.12), '#38455e', 0.13, 0.07, 0.08), part(box(0.36, 0.13, 0.12), '#2f3a50', 0.13, 0.07, -0.08), part(box(0.11, 0.26, 0.11), '#38455e', 0.32, -0.08, 0.08), part(box(0.11, 0.26, 0.11), '#2f3a50', 0.32, -0.08, -0.08)]));
  const body = new THREE.Group(), head = new THREE.Group(), arm = new THREE.Group();
  body.add(solid([part(cyl(0.13, 0.17, 0.4, 7), coat, 0, 0.27, 0), part(cyl(0.105, 0.12, 0.07, 7), '#f0d9a8', 0.01, 0.48, 0)]));
  head.position.set(0.02, 0.6, 0);
  head.add(solid([part(ball(0.13), skin, 0.01, 0, 0), part(box(0.17, 0.12, 0.23), '#3b2a22', -0.055, 0.01, 0), ...(HATS[hat] || HATS.straw)()]));
  arm.position.set(0.03, 0.4, 0.13);
  arm.add(solid([part(box(0.3, 0.09, 0.09), coatDark, 0.13, 0, 0), part(box(0.08, 0.08, 0.08), skin, 0.31, 0, 0)]));
  body.add(head, arm);
  g.add(body);
  return { group: g, body, head, arm };
}
