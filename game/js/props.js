// 자리에 놓는 소품. 상점에서 사서 놓고 치울 수 있다. 놀이에는 영향이 없다.
import * as THREE from 'three';
import { toon, fxMaterial, shared } from '../vendor/noxe/engine/materials.js';
import * as K from '../vendor/noxe/scenes/kit.js';
import * as C from '../vendor/noxe/scenes/campsite-parts.js';
import { broadleaf, builder } from './nature.js';
import { place } from './place.js';
import { part, solid } from './people.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), painted = (geo, noise = 0.12) => K.mesh(geo, toon('#ffffff', { vertexColors: true, noise, noiseScale: 6, snow: 0.6 }));
/** 장소마다 놓는 자리가 다른 것: at({ lake: [x, z], … }) */
const at = (spots) => spots[place()] || spots.lake;
const cyl = (a, b, h, n = 7) => new THREE.CylinderGeometry(a, b, h, n), ball = (r, sx = 1, sy = 1, sz = 1) => new THREE.IcosahedronGeometry(r, 1).scale(sx, sy, sz), box = (x, y, z) => new THREE.BoxGeometry(x, y, z);

/** 물 위에 뜨는 불빛 하나: 분홍 연꽃등 */
function lotus() {
  const g = new THREE.Group(), petals = [];
  for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.283 + ring * 0.45, p = new THREE.ConeGeometry(0.07, 0.2 - ring * 0.03, 4);
    p.scale(1, 1, 0.4); p.rotateX(0.85 - ring * 0.42); p.translate(0, 0.075 + ring * 0.035, 0.13 - ring * 0.045); p.rotateY(a);
    petals.push(part(p, ring ? '#ffd3e0' : '#f58fb4'));
  }
  petals.push(part(cyl(0.17, 0.13, 0.03, 9), '#4f8a4a', 0, 0.015));
  g.add(solid(petals));
  const fire = K.mesh(ball(0.055, 1, 1.35, 1), K.glass('#ffc65e', 6, '#ffdb84'), { cast: false });
  fire.position.y = 0.17;
  g.add(fire);
  return g;
}
function duck(small) {
  const g = new THREE.Group(), body = small ? '#f4d35a' : '#f7f3e8', dark = small ? '#e0b83c' : '#dfd8c6', bill = '#e8842c';
  g.add(solid([part(ball(0.15, 1.35, 0.72, 0.9), body, 0, 0.08), part(ball(0.1, 1.2, 0.5, 0.75), dark, -0.09, 0.15), part(cyl(0.05, 0.075, 0.17, 6), body, 0.14, 0.2), part(ball(0.082), body, 0.17, 0.31), part(box(0.09, 0.03, 0.06), bill, 0.27, 0.3), part(box(0.02, 0.03, 0.17), '#23202a', 0.2, 0.33), part(new THREE.ConeGeometry(0.05, 0.12, 4).rotateZ(1.1), dark, -0.24, 0.13)]));
  g.scale.setScalar(small ? 0.55 : 1);
  return g;
}

export const MAKE = {
  // 파라솔과 나무 침대 둘
  parasol({ height }) {
    const g = new THREE.Group(), [x, z] = at({ lake: [1.5, 8.55], valley: [-0.5, 9.0], beach: [-0.4, 7.85], ice: [3.0, 8.75] }), b = builder(), R = 0.78, H = 1.12, c1 = new THREE.Color('#ffce4a'), c2 = new THREE.Color('#fffaf0');
    for (let i = 0; i < 16; i++) {
      const p = (j, r, y) => V(Math.cos((j / 16) * 6.283) * r, y, Math.sin((j / 16) * 6.283) * r), tip = V(0, H + 0.22, 0), m0 = p(i, R * 0.55, H + 0.1), m1 = p(i + 1, R * 0.55, H + 0.1), e0 = p(i, R, H - 0.08), e1 = p(i + 1, R, H - 0.08), n = p(i + 0.5, 0.7, 0.72).normalize(), c = Math.floor(i / 2) % 2 ? c1 : c2;
      b.both(tip, m1, m0, n, c); b.both(m0, m1, e0, n, c); b.both(m1, e1, e0, n, c); b.both(e0, e1, p(i + 0.5, R * 1.01, H - 0.17), n, c.clone().multiplyScalar(0.82));
    }
    g.add(painted(b.done(), 0.03), solid([part(cyl(0.025, 0.028, H + 0.2, 6), '#f3ead6', 0, H / 2 + 0.08), part(ball(0.045), '#f0a030', 0, H + 0.26)]));
    for (const [dx, ry, towel] of [[-0.62, 0.12, '#58b8d8'], [0.72, -0.08, '#ff9a6a']]) {
      const L = [part(box(0.98, 0.05, 0.36), '#d9b483', 0.04, 0.17), part(box(0.96, 0.045, 0.32), '#fffaf0', 0.05, 0.215), part(box(0.34, 0.05, 0.33), towel, 0.3, 0.24)];
      for (const [col, w, y] of [['#fffaf0', 0.44, 0], ['#d9b483', 0.46, -0.035]]) { const q = part(box(w, 0.045, 0.34), col, 0, y); q.rotateZ(-0.62); q.translate(-0.58, 0.32, 0); L.push(q); }
      for (const [a, c] of [[-0.36, 0.14], [-0.36, -0.14], [0.44, 0.14], [0.44, -0.14]]) L.push(part(box(0.04, 0.17, 0.04), '#b98f5e', a, 0.085, c));
      const s = solid(L);
      s.position.set(dx, 0, 0.42);
      s.rotation.y = ry;
      g.add(s);
    }
    g.position.set(x, height(x, z) - 0.01, z);
    return { group: g };
  },
  // 가오리연: 땅에 박은 얼레에서 하늘 높이
  kite({ height }) {
    const g = new THREE.Group(), [x, z] = at({ lake: [9.2, 8.7], valley: [2.9, 9.2], beach: [2.75, 7.8], ice: [7.6, 8.7] }), y = height(x, z), kite = new THREE.Group(), b = builder(), n = V(0, 0.3, 1).normalize(), red = new THREE.Color('#ee5a48'), blue = new THREE.Color('#3f8fd8'), white = new THREE.Color('#fffaf0'), T = V(0, 0.62, 0), L = V(-0.46, 0, 0), R = V(0.46, 0, 0), D = V(0, -0.5, 0), M = V(0, 0.08, 0.03);
    b.both(T, L, M, n, red); b.both(T, M, R, n, blue); b.both(L, D, M, n, blue); b.both(M, D, R, n, red); b.both(V(-0.13, 0.2, 0.04), V(0.13, 0.2, 0.04), V(0, 0.02, 0.05), n, white);
    kite.add(painted(b.done(), 0));
    const tail = Array.from({ length: 11 }, (_, i) => { const q = K.mesh(box(0.1, 0.13, 0.02), toon(['#ffd35e', '#fffaf0', '#ff8f9f'][i % 3], { noise: 0 }), { cast: false }); g.add(q); return q; }), S = 26, line = new THREE.BufferGeometry(), P = new Float32Array(S * 6 * 3);
    line.setAttribute('position', new THREE.BufferAttribute(P, 3));
    line.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(S * 18).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    const string = new THREE.Mesh(line, toon('#f4f0e2', { noise: 0, ramp: 'flat' }));
    string.frustumCulled = false;
    g.add(kite, string, solid([part(cyl(0.022, 0.028, 0.42, 5), '#8a6a4a', x, y + 0.2, z), part(cyl(0.07, 0.07, 0.12, 8).rotateZ(1.57), '#c98f52', x, y + 0.36, z)]));
    const from = V(x, y + 0.36, z), to = V(0, 0, 0), a = V(0, 0, 0), c = V(0, 0, 0), sway = { x: 0, y: 0, k: 0.4 };
    kite.userData.plain = true;
    return { group: g, update(t, dt, env) {
      sway.k += (0.35 + Math.min(1, env.cur.wind * 1.1) - sway.k) * Math.min(1, dt * 0.5);
      to.set(x + 2.2 + Math.sin(t * 0.31) * 1.1 * sway.k + Math.sin(t * 1.3) * 0.16, 8.2 + 1.5 * Math.min(1, sway.k) + Math.sin(t * 0.47) * 0.4, z - 6.5);
      kite.position.copy(to);
      kite.rotation.set(-0.35, 0, -0.35 + Math.sin(t * 1.7) * 0.16 * (0.5 + sway.k) + Math.cos(t * 0.31) * 0.25);
      tail.forEach((q, i) => { const k = (i + 1) * 0.2; q.position.set(to.x - 0.18 + Math.sin(t * 2.6 - i * 0.55) * 0.06 * (i + 1) * 0.5 - k * 0.42 * sway.k, to.y - 0.45 - k, to.z); q.rotation.z = Math.sin(t * 2.6 - i * 0.55) * 0.5; });
      for (let i = 0; i < S; i++) { const at2 = (k, v) => { v.copy(from).lerp(to, k); v.y -= Math.sin(k * Math.PI) * 0.9 * (1.2 - Math.min(1, sway.k)); return v; }; at2(i / S, a); at2((i + 1) / S, c); const w = 0.012, o = i * 18; P.set([a.x - w, a.y, a.z, a.x + w, a.y, a.z, c.x + w, c.y, c.z, a.x - w, a.y, a.z, c.x + w, c.y, c.z, c.x - w, c.y, c.z], o); }
      line.attributes.position.needsUpdate = true;
    } };
  },
  // 홍학 튜브
  flamingo({ rip }) {
    const g = new THREE.Group(), [cx, cz] = at({ lake: [4.4, 4.9], valley: [1.2, 4.2], beach: [2.4, 4.6], ice: [5.6, 5.6] }), pink = '#ff86ae', deep = '#f0608f', ring = new THREE.TorusGeometry(0.34, 0.135, 8, 18).rotateX(Math.PI / 2), neck = [[0.34, 0.1], [0.5, 0.36], [0.46, 0.62], [0.58, 0.78]].map(([x, y]) => V(x, y, 0));
    const parts = [part(ring, pink, 0, 0.08)];
    for (let i = 0; i < 3; i++) parts.push(C.limb(neck[i], neck[i + 1], 0.085 - i * 0.008, 0.077 - i * 0.008, i % 2 ? pink : '#ff94b8', 7));
    parts.push(part(ball(0.115, 1.15, 1, 0.95), pink, 0.62, 0.8), part(ball(0.06, 1.5, 0.75, 0.8), '#fff2e6', 0.74, 0.75), part(ball(0.045, 1.2, 0.8, 0.8), '#2a2430', 0.82, 0.71), part(ball(0.022), '#1a1620', 0.66, 0.84, 0.095));
    for (const s of [-1, 1]) parts.push(part(ball(0.2, 1.25, 0.75, 0.42), deep, -0.12, 0.2, s * 0.34));
    parts.push(part(ball(0.12, 1.3, 0.8, 0.8), deep, -0.46, 0.2));
    g.add(solid(parts, 0.02));
    let wake = 2;
    return { group: g, update(t, dt, env) { const w = 0.6 + env.cur.wind; g.position.set(cx + Math.sin(t * 0.045) * 2.1, -0.02 + Math.sin(t * 1.3) * 0.022, cz + Math.sin(t * 0.071 + 1) * 0.7); g.rotation.set(Math.sin(t * 1.1) * 0.05 * w, t * 0.05 + Math.sin(t * 0.23) * 0.6, Math.sin(t * 0.9) * 0.05 * w); if ((wake -= dt) < 0) { wake = 3.4; rip.ring(g.position.x, g.position.z, t, 0.4, 1.9); } } };
  },
  // 꽃수레
  cart({ height }) {
    const g = new THREE.Group(), [x, z] = at({ lake: [3.8, 8.75], valley: [1.05, 9.15], beach: [-7.55, 7.7], ice: [-2.6, 8.85] }), rand = K.rng(62), parts = [], wood = ['#b98a58', '#a97a4a', '#c89a68'];
    for (let i = 0; i < 6; i++) parts.push(part(box(0.165, 0.045, 0.52), wood[i % 3], -0.42 + i * 0.17, 0.33));
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) parts.push(part(box(1.04, 0.085, 0.035), wood[(i + 1) % 3], 0, 0.42 + i * 0.1, s * 0.255));
    for (const s of [-1, 1]) parts.push(part(box(0.04, 0.2, 0.5), wood[0], s * 0.51, 0.46), C.limb(V(0.48, 0.36, s * 0.2), V(1.02, 0.5, s * 0.16), 0.022, 0.018, '#8a6238', 5));
    parts.push(C.limb(V(0.62, 0.02, 0), V(0.6, 0.36, 0), 0.024, 0.024, '#8a6238', 5));
    for (const s of [-1, 1]) { parts.push(part(new THREE.TorusGeometry(0.225, 0.028, 6, 18), '#7a5230', -0.14, 0.23, s * 0.315), part(ball(0.045), '#5a3a22', -0.14, 0.23, s * 0.315)); for (let i = 0; i < 6; i++) { const a = i * 1.047; parts.push(C.limb(V(-0.14, 0.23, s * 0.315), V(-0.14 + Math.cos(a) * 0.215, 0.23 + Math.sin(a) * 0.215, s * 0.315), 0.011, 0.011, '#96683e', 4)); } }
    g.add(solid(parts, 0.1));
    for (let i = 0; i < 6; i++) { const q = K.mesh(broadleaf(K.rng(630 + i), { h: 0.62, leaves: [['#5fa04a', '#ff7f9f', '#ffd0dc'], ['#5fa04a', '#ffd35e', '#fff0b0'], ['#6bab50', '#b58cff', '#e4d4ff'], ['#5fa04a', '#ffffff', '#ffe9c8'], ['#6bab50', '#ff8f4a', '#ffc890'], ['#5fa04a', '#6fb8ff', '#d0e8ff']][i], bits: 46, spread: 0.42 }), toon('#ffffff', { vertexColors: true, ramp: 'foliage', noise: 0.1, wind: 0.03 })); q.position.set(-0.4 + (i % 3) * 0.38 + rand() * 0.06, 0.4, (i < 3 ? -1 : 1) * 0.1); q.scale.setScalar(0.72 + rand() * 0.16); g.add(q); }
    g.position.set(x, height(x, z) - 0.01, z);
    g.rotation.y = 0.18;
    return { group: g };
  },
  // 해먹: 두 기둥 사이에 걸린 그물침대
  hammock({ height }) {
    const g = new THREE.Group(), swing = new THREE.Group(), [x, z] = at({ lake: [6.5, 8.6], valley: [-11.4, 8.35], beach: [9.15, -3.95], ice: [0.4, 8.9] }), b = builder(), tones = ['#fff6e2', '#ff8f7a', '#fff6e2', '#58b8b0'].map((c) => new THREE.Color(c)), W = 1.75, sag = (u) => -0.42 * (1 - (2 * u - 1) ** 2);
    for (const s of [-1, 1]) g.add(solid([C.limb(V(s * (W / 2 + 0.24), -0.05, 0), V(s * (W / 2 + 0.16), 1.06, 0), 0.05, 0.042, '#8a6442', 6), part(cyl(0.056, 0.056, 0.05, 7), '#e8d8b4', s * (W / 2 + 0.172), 0.96)]));
    for (let i = 0; i < 20; i++) for (let j = 0; j < 4; j++) { const p = (u, v) => V((u - 0.5) * W, sag(u) + 0.13 * (2 * v - 1) ** 2 * (0.3 + 0.7 * Math.sin(u * Math.PI)), (v - 0.5) * 0.62 * Math.max(0.12, Math.sin(u * Math.PI) ** 0.55)), u0 = i / 20, u1 = (i + 1) / 20, v0 = j / 4, v1 = (j + 1) / 4, n = V((0.5 - u0) * 0.8, 1, 0).normalize(), c = tones[Math.floor(i / 2) % 4]; b.both(p(u0, v0), p(u0, v1), p(u1, v0), n, c); b.both(p(u0, v1), p(u1, v1), p(u1, v0), n, c); }
    swing.add(painted(b.done(), 0.05), solid([C.limb(V(-W / 2 - 0.17, 0.02, 0), V(-W / 2, 0, 0), 0.012, 0.012, '#e8dcc0', 4), C.limb(V(W / 2 + 0.17, 0.02, 0), V(W / 2, 0, 0), 0.012, 0.012, '#e8dcc0', 4), part(ball(0.15, 1.3, 0.55, 0.9), '#ffe08a', -0.46, -0.2)]));
    swing.position.y = 0.95;
    g.add(swing);
    g.position.set(x, height(x, z), z);
    return { group: g, update(t, dt, env) { swing.rotation.x = Math.sin(t * 1.15) * (0.05 + 0.16 * Math.min(1, env.cur.wind)); } };
  },
  // 꼬마 돛단배
  sloop({ rip }) {
    const g = new THREE.Group(), boat = new THREE.Group(), b = builder(), up = V(0, 1, 0), white = new THREE.Color('#ffffff').multiplyScalar(1.12), red = new THREE.Color('#ee6a4c'), [cx, cz] = at({ lake: [1.6, -3.4], valley: [0.4, -3.6], beach: [2.2, -4.4], ice: [1.8, -4.3] }), hull = new THREE.BoxGeometry(0.92, 0.17, 0.28, 8, 1, 1), p = hull.attributes.position;
    for (let i = 0; i < p.count; i++) { const t = Math.abs(p.getX(i)) / 0.46; p.setZ(i, p.getZ(i) * (1 - t * t * 0.82) * (p.getY(i) < 0 ? 0.6 : 1)); if (p.getY(i) < 0) p.setX(i, p.getX(i) * 0.8); }
    for (let i = 0; i < 6; i++) { const y0 = 0.2 + i * 0.165, y1 = y0 + 0.165, w = (y) => 0.56 * (1 - (y - 0.2) / 0.99), c = i % 2 ? red : white; b.both(V(0.03, y0, 0), V(-w(y0), y0, 0.05), V(0.03, y1, 0), up, c); b.both(V(-w(y0), y0, 0.05), V(-w(y1), y1, 0.05), V(0.03, y1, 0), up, c); }
    b.both(V(0.07, 0.18, 0), V(0.46, 0.17, 0), V(0.05, 0.98, 0), up, white);
    boat.add(solid([part(hull, '#3f8fc8', 0, 0.06), part(box(0.66, 0.035, 0.17), '#d0a068', 0, 0.15), part(cyl(0.013, 0.016, 1.12, 5), '#e8dcc4', 0.04, 0.68), part(box(0.14, 0.07, 0.01), '#ffd35e', -0.04, 1.2)]), painted(b.done(), 0));
    g.add(boat);
    let s = 0, wake = 1;
    return { group: g, update(t, dt, env) {
      s += dt * 0.055 * (0.5 + 1.7 * Math.min(1.1, env.cur.wind));
      const f = (q) => [cx + Math.cos(q) * 4.6, cz + Math.sin(q) * 1.55 + Math.sin(q * 2) * 0.3], [x, z] = f(s), [x2, z2] = f(s + 0.03);
      g.position.set(x, -0.02 + Math.sin(t * 1.2) * 0.015, z);
      g.rotation.y = -Math.atan2(z2 - z, x2 - x);
      boat.rotation.set(Math.sin(t * 0.8) * 0.05 + 0.1 * Math.min(1, env.cur.wind), 0, Math.sin(t * 1.1) * 0.03);
      if ((wake -= dt) < 0) { wake = 1.5; rip.ring(x, z, t, 0.4, 1.8); }
    } };
  },
  // 꼬마 등대: 밤이면 불빛이 천천히 돈다
  beacon() {
    const g = new THREE.Group(), [x, z] = at({ lake: [11.0, 3.2], valley: [10.6, -2.2], beach: [6.6, -8.7], ice: [10.4, -4.4] }), rand = K.rng(88), parts = [], tones = ['#e2523c', '#fdf8ec'];
    for (let i = 0; i < 5; i++) { const q = K.rockGeometry(rand, 0.42 - i * 0.03, ['#8d8a86', '#a39d95', '#7d7a78'][i % 3]); q.translate(Math.cos(i * 1.3) * 0.34, -0.02, Math.sin(i * 1.3) * 0.26); parts.push(q); }
    g.add(painted(K.merge(parts), 0.2));
    const tower = [];
    for (let i = 0; i < 5; i++) tower.push(part(cyl(0.265 - (i + 1) * 0.022, 0.265 - i * 0.022, 0.27, 12), tones[i % 2 ? 1 : 0], 0, 0.28 + i * 0.27));
    tower.push(part(cyl(0.23, 0.2, 0.05, 12), '#4a4a55', 0, 1.53), part(cyl(0.024, 0.024, 0.2, 5), '#4a4a55', 0, 1.98), part(new THREE.ConeGeometry(0.2, 0.17, 12), '#c8412e', 0, 1.86), part(box(0.09, 0.17, 0.02), '#5a3d2c', 0, 0.3, 0.262));
    for (let i = 0; i < 8; i++) { const a = i * 0.785; tower.push(part(cyl(0.01, 0.01, 0.13, 4), '#5a5a66', Math.cos(a) * 0.215, 1.61, Math.sin(a) * 0.215)); }
    g.add(solid(tower, 0.04));
    const lamp = K.mesh(cyl(0.115, 0.115, 0.23, 10), K.glass('#ffe08a', 5, '#cfe4ea'), { cast: false }), beam = new THREE.Group(), u = { uA: { value: 0 } };
    lamp.position.y = 1.67;
    const fan = new THREE.BufferGeometry();
    fan.setAttribute('position', new THREE.Float32BufferAttribute([0.12, 0, 0, 5.2, 0.5, 0, 5.2, -0.62, 0], 3));
    const ray = new THREE.Mesh(fan, fxMaterial({ uniforms: u, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float vX; void main() { vX = position.x / 5.2; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform float uA; varying float vX; void main() { gl_FragColor = vec4(vec3(1.0, 0.84, 0.48) * uA * (1.0 - vX) * (1.0 - vX) * 0.8, 1.0); gNormal = vec4(0.0); }' }));
    ray.frustumCulled = false;
    beam.add(ray);
    beam.position.y = 1.67;
    g.add(lamp, beam);
    g.position.set(x, -0.02, z);
    const light = K.lampLight(g, V(0, 1.75, 0.35), { color: '#ffd98a', power: 1.8, distance: 4.4 });
    return { group: g, lights: [light], update(t, dt, env) { beam.rotation.y = t * 0.55; u.uA.value = env.lamps * (1 - 0.5 * env.cur.fog); beam.visible = env.lamps > 0.02; } };
  },
  // 풍차
  mill({ height }) {
    const g = new THREE.Group(), [x, z, float] = at({ lake: [-2.7, -10.25], valley: [3.0, -9.75], beach: [0.7, -8.0, 1], ice: [-6.1, -10.4] }), wheel = new THREE.Group(), body = [];
    if (float) { const rand = K.rng(91), parts = []; for (let i = 0; i < 7; i++) { const q = K.rockGeometry(rand, 0.36, ['#b8b0a0', '#a39d90', '#c9c2b0'][i % 3]); q.translate(Math.cos(i * 0.9) * 0.46, -0.05, Math.sin(i * 0.9) * 0.34); parts.push(q); } g.add(painted(K.merge(parts), 0.2), solid([part(cyl(0.62, 0.66, 0.12, 12), '#d8cdb4', 0, 0.12)])); }
    for (let i = 0; i < 5; i++) body.push(part(cyl(0.46 - (i + 1) * 0.045, 0.46 - i * 0.045, 0.3, 10), i % 2 ? '#f4ead4' : '#fbf5e6', 0, 0.3 + i * 0.3));
    body.push(part(new THREE.ConeGeometry(0.34, 0.36, 10), '#c8583c', 0, 1.83), part(box(0.22, 0.34, 0.04), '#7a5236', 0, 0.32, 0.44), part(box(0.05, 0.05, 0.2), '#6a4a34', 0, 1.42, 0.32), part(cyl(0.5, 0.5, 0.04, 12), '#c9a878', 0, 0.76));
    g.add(solid(body, 0.06));
    for (const [wx, wy, wz] of [[-0.17, 1.0, 0.33], [0.17, 1.0, 0.33]]) { const w = K.mesh(box(0.1, 0.13, 0.03), K.glass('#ffc471', 4, '#7fb0bc'), { cast: false }); w.position.set(wx, wy, wz); g.add(w); }
    const arms = [part(ball(0.06), '#8a5a3a', 0, 0, 0.03)];
    for (let k = 0; k < 4; k++) { const L = []; L.push(part(box(0.035, 0.92, 0.03), '#8a6242', 0, 0.46), part(box(0.2, 0.64, 0.012), k % 2 ? '#fdf6e4' : '#f6d9a8', 0.115, 0.56)); for (let i = 0; i < 4; i++) L.push(part(box(0.22, 0.014, 0.022), '#a87a52', 0.11, 0.26 + i * 0.2)); for (const q of L) { q.rotateZ((k * Math.PI) / 2); arms.push(q); } }
    wheel.add(solid(arms, 0.03));
    wheel.position.set(0, 1.42, 0.44);
    g.add(wheel);
    g.position.set(x, float ? 0 : Math.max(0.1, height(x, z)) - 0.04, z);
    g.scale.setScalar(1.12);
    let v = 0.4;
    return { group: g, lights: [K.lampLight(g, V(0, 0.95, 0.8), { color: '#ffbf78', power: 1.2, distance: 2.6 })], update(t, dt, env) { v += (0.25 + 1.9 * Math.min(1.1, env.cur.wind) - v) * Math.min(1, dt * 0.4); wheel.rotation.z -= dt * v; } };
  },
  // 바람개비 셋
  pinwheel({ height }) {
    const g = new THREE.Group(), spin = [];
    [[-3.3, 8.45, 0.72, '#e8544a', '#ffe9c9'], [-2.75, 8.7, 0.58, '#3f8fd0', '#fff3d6'], [-2.2, 8.4, 0.8, '#f0b53a', '#fff3d6']].forEach(([x, z, h, a, b], i) => {
      const y = height(x, z), w = new THREE.Group(), blades = [];
      g.add(solid([part(cyl(0.02, 0.025, h, 5), '#8a6a4a', x, y + h / 2, z)]));
      for (let k = 0; k < 4; k++) { const t = new THREE.BufferGeometry(); t.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.25, 0.02, 0.05, 0.13, 0.2, 0, 0, 0, 0, 0.13, 0.2, 0, 0.25, 0.02, 0.05], 3)); t.computeVertexNormals(); t.rotateZ((k * Math.PI) / 2); blades.push(part(t, k % 2 ? a : b)); }
      blades.push(part(ball(0.035), '#fffbe8', 0, 0, 0.05).deleteAttribute('uv'));
      w.add(painted(K.merge(blades.map((q) => (q.index ? q.toNonIndexed() : q)))));
      w.position.set(x, y + h, z + 0.05);
      g.add(w);
      spin.push([w, 1.2 + i * 0.35]);
    });
    return { group: g, update(t, dt, env) { for (const [w, k] of spin) w.rotation.z -= dt * k * (0.8 + env.cur.wind * 9); } };
  },
  // 꼬마전구
  bulbs({ height }) {
    const g = new THREE.Group(), posts = [[-8.1, 8.55], [-4.9, 8.85], [-1.7, 8.55]].map(([x, z]) => V(x, height(x, z), z)), H = 1.42, wood = [], wire = [], bulbs = [], tones = ['#ffcf7a', '#ff9d6a', '#ffe9a8', '#ffb35a'];
    for (const p of posts) wood.push(C.limb(p, V(p.x, p.y + H + 0.05, p.z), 0.035, 0.028, '#5f4735', 5));
    for (let s = 0; s < 2; s++) {
      const a = posts[s].clone().setY(posts[s].y + H), b = posts[s + 1].clone().setY(posts[s + 1].y + H), at = (k) => a.clone().lerp(b, k).add(V(0, -0.34 * 4 * k * (1 - k), 0));
      for (let i = 0; i < 12; i++) wire.push(C.limb(at(i / 12), at((i + 1) / 12), 0.011, 0.011, '#3a322e', 3));
      for (let i = 1; i < 8; i++) { const p = at(i / 8), m = K.mesh(ball(0.052, 1, 1.25, 1), K.glass(tones[(i + s) % 4], 6, ['#ffd98a', '#ffb98a', '#fff0b8', '#ffcf7a'][(i + s) % 4]), { cast: false }); m.position.copy(p).y -= 0.07; bulbs.push(m); }
    }
    g.add(solid(wood), solid(wire), ...bulbs);
    return { group: g, lights: [K.lampLight(g, V(-6.4, 1.3, 9.0), { color: '#ffc670', power: 2.4, distance: 4.2 }), K.lampLight(g, V(-3.2, 1.3, 9.0), { color: '#ffc670', power: 2.4, distance: 4.2 })] };
  },
  // 모닥불
  fire({ height, toWorld }) {
    const g = new THREE.Group(), fx = new THREE.Group(), rand = K.rng(5), x = -4.6, z = 8.75, y = height(x, z), at = toWorld(x, y, z);
    const ring = painted(C.fireRing(rand, { r: 0.34 }), 0.15);
    ring.position.set(x, y, z);
    const log = painted(C.logGeometry(rand, { len: 0.8, r: 0.1 }), 0.15);
    log.position.set(x + 0.85, y + 0.08, z + 0.1);
    log.rotation.y = 1.2;
    g.add(ring, log);
    const flame = C.flame({ width: 0.8, height: 0.85 }), smoke = C.fireSmoke(at.clone().add(V(0, 0.75, 0)), { count: 22 }), sparks = C.sparks(at.clone().add(V(0, 0.35, 0)), { count: 40, burst: 1 });
    flame.material.uniforms.uOrigin.value.copy(at).add(V(0, 0.05, 0));
    fx.add(flame, smoke, sparks);
    const light = new THREE.PointLight('#ff9a4a', 2, 4.6, 2);
    light.position.set(x, y + 0.5, z + 0.35);
    g.add(light);
    return { group: g, fx, update(t, dt, env) { const wet = 1 - 0.55 * env.cur.rain; light.intensity = (0.7 + 2.6 * env.lamps) * wet * (1 + Math.sin(t * 11) * 0.08 + Math.sin(t * 27) * 0.05); flame.material.uniforms.uBright.value = 0.6 + 0.4 * env.lamps; flame.material.uniforms.uH.value = 0.85 * wet; const s = smoke.material.uniforms; s.uOn.value = 0.2 + 0.4 * env.daylight; s.uColor.value.setRGB(0.52, 0.53, 0.56).multiplyScalar(0.25 + 0.75 * env.daylight); s.uGlow.value.setRGB(0.36, 0.16, 0.05).multiplyScalar(env.night); sparks.material.uniforms.uRate.value = 0.3 * wet; } };
  },
  // 텐트
  tent({ height }) {
    const t = C.tent({ L: 1.45, W: 1.1, H: 0.82 }), x = -6.75, z = 8.72;
    t.group.position.set(x, height(x, z) - 0.02, z);
    t.group.rotation.y = -0.35;
    const lit = K.lampLight(t.group, V(0.2, 0.35, 0), { color: '#ffb85e', power: 1.7, distance: 2.6 });
    return { group: t.group, lights: [lit] };
  },
  // 빨간 카누
  canoe() {
    const g = new THREE.Group(), boat = painted(C.canoe({ L: 2.05, B: 0.5, D: 0.22 }), 0.06);
    g.add(boat);
    g.position.set(0.9, 0.02, 6.7);
    return { group: g, update(t) { g.position.y = 0.015 + Math.sin(t * 1.1) * 0.012; g.rotation.set(Math.sin(t * 0.9) * 0.03, -0.12 + Math.sin(t * 0.23) * 0.05, Math.sin(t * 0.7) * 0.012); } };
  },
  // 오리 가족
  ducks({ rip }) {
    const g = new THREE.Group(), all = [duck(false), duck(true), duck(true), duck(true)];
    g.add(...all);
    const at = (s) => [3.4 + Math.cos(s) * 4.4 + Math.sin(s * 2.3) * 0.7, 1.2 + Math.sin(s) * 2.9];
    let wake = 0;
    return { group: g, update(t, dt) {
      all.forEach((d, i) => { const s = t * 0.05 - (i ? 0.12 + i * 0.1 : 0), [x, z] = at(s), [x2, z2] = at(s + 0.02); d.position.set(x, -0.015 + Math.sin(t * 2.2 + i * 1.7) * 0.012, z); d.rotation.y = -Math.atan2(z2 - z, x2 - x) + Math.sin(t * 1.3 + i * 2) * 0.12; });
      if ((wake -= dt) < 0) { wake = 1.6; rip.ring(all[0].position.x, all[0].position.z, t, 0.45, 1.8); }
    } };
  },
  // 연꽃등
  lantern() {
    const g = new THREE.Group(), list = [[-3.2, -1.2], [-0.6, 2.6], [1.6, -3.4], [3.9, 0.6], [6.4, 3.4], [7.0, -2.0], [-1.8, 5.2]].map(([x, z], i) => { const l = lotus(); l.position.set(x, 0, z); l.scale.setScalar(1.2 + (i % 3) * 0.15); g.add(l); return [l, x, z, i * 1.9]; });
    const lights = [[-1.6, 1.6], [4.6, 0.2]].map(([x, z]) => K.lampLight(g, V(x, 0.7, z), { color: '#ffb877', power: 2.0, distance: 5.2 }));
    return { group: g, lights, update(t) { for (const [l, x, z, p] of list) { l.position.set(x + Math.sin(t * 0.07 + p) * 0.5, Math.sin(t * 1.4 + p) * 0.01, z + Math.cos(t * 0.06 + p) * 0.35); l.rotation.y = t * 0.08 + p; } } };
  },
  // 별 보는 망원경
  telescope({ height }) {
    const g = new THREE.Group(), x = -9.0, z = 8.5, y = height(x, z), legs = [[0.2, 0.12], [-0.2, 0.12], [0, -0.22]].map(([a, b]) => C.limb(V(a, 0, b), V(0, 0.62, 0), 0.02, 0.018, '#6b4d34', 4)), tube = new THREE.Group();
    g.add(solid(legs));
    tube.add(solid([part(cyl(0.085, 0.07, 0.62, 8), '#e9e4d6', 0, 0.12), part(cyl(0.1, 0.1, 0.09, 8), '#c0453a', 0, 0.42), part(cyl(0.045, 0.045, 0.14, 7), '#3b3f4c', 0, -0.24), part(cyl(0.02, 0.02, 0.24, 5), '#3b3f4c', 0.1, 0.12)]));
    tube.position.y = 0.66;
    tube.rotation.z = -0.72;
    g.add(tube);
    g.position.set(x, y, z);
    return { group: g, update(t) { g.rotation.y = 0.5 + Math.sin(t * 0.03) * 0.25; } };
  },
};

export function createProps(ctx) {
  const { root, scene, lights, prepare } = ctx, made = {};
  let on = [];
  return {
    /** 아직 없는 소품을 만들어 숨겨 둔다. 새로 만든 것이 있으면 true */
    make(ids) {
      let fresh = false;
      for (const id of ids) if (!made[id] && MAKE[id]) {
        const p = (made[id] = MAKE[id](ctx));
        root.add(p.group);
        if (p.fx) scene.add(p.fx);
        prepare(p.group);
        if (p.fx) prepare(p.fx);
        for (const l of p.lights || []) lights.push(l);
        p.group.visible = false;
        if (p.fx) p.fx.visible = false;
        fresh = true;
      }
      return fresh;
    },
    /** ids 에 있는 소품만 보인다 */
    show(ids) {
      this.make(ids);
      for (const id in made) { made[id].group.visible = ids.has(id); if (made[id].fx) made[id].fx.visible = ids.has(id); }
      on = Object.keys(made).filter((id) => ids.has(id)).map((id) => made[id]);
    },
    update(t, dt, env) { for (const p of on) p.update?.(t, dt, env); },
  };
}
