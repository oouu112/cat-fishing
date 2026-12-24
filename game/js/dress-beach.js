// 야자수 해변 꾸미기: 하얀 모래사장, 물 위의 방갈로, 산호 띠에 부서지는 파도, 초록 화산섬과 수평선의 뭉게구름
import * as THREE from 'three';
import { toon, fxMaterial, shared } from '../vendor/noxe/engine/materials.js';
import * as K from '../vendor/noxe/scenes/kit.js';
import * as C from '../vendor/noxe/scenes/campsite-parts.js';
import { broadleaf, boulder, builder, land, palm } from './nature.js';
import { height, shoreAt, reefAt, CAY } from './place.js';
import { part, solid } from './people.js';

const n = K.noise2(77), m = K.noise2(15), V = (x, y, z) => new THREE.Vector3(x, y, z), hex = (l) => l.map((c) => new THREE.Color(c)), tint = new THREE.Color();
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z), cyl = (a, b, h, k = 7) => new THREE.CylinderGeometry(a, b, h, k), painted = (geo, noise = 0.08) => K.mesh(geo, toon('#ffffff', { vertexColors: true, noise, noiseScale: 6, snow: 0.4 }));
const SAND = hex(['#efdfb4', '#f8ecca', '#fff6de', '#ead6a6']).map((c) => c.multiplyScalar(1.3)), DAMP = new THREE.Color('#d9c193'), GRASS = hex(['#5f9a45', '#7bb04c', '#97c25a', '#4c8440']), LITTER = new THREE.Color('#c9b27c');

export function paint(x, z, h, slope, c) {
  const big = n(x * 0.4 + 40, z * 0.5), mid = n(x * 1.8, z * 2.4 + 30), tiny = m(x * 9, z * 12), rib = m(x * 0.7 + mid, z * 5.5);
  c.copy(SAND[tiny < 0.3 ? 0 : tiny < 0.62 ? 1 : 2]).lerp(SAND[3], rib > 0.62 ? 0.5 : 0);      // 바람이 남긴 모래결
  c.lerp(DAMP, 0.85 * K.smoothstep(0.075, 0.02, h + (mid - 0.5) * 0.03));                       // 파도가 적신 모래는 짙다
  const bank = Math.max(K.smoothstep(-12.6, -13.3, x + (mid - 0.5) * 1.2), K.smoothstep(12.2, 13.0, x + (mid - 0.5) * 1.2) * K.smoothstep(6.6, 7.4, z), K.smoothstep(11.6, 12.3, z + (big - 0.5) * 1.1 + Math.max(0, Math.abs(x + 0.5) - 8.2) * 0.72));
  if (bank > 0.04 && h > 0.1) { const g = Math.min(2.99, Math.max(0, (big * 0.5 + tiny * 0.5) * 3)), i = Math.floor(g); tint.copy(GRASS[i]).lerp(GRASS[i + 1], g - i); c.lerp(tint, bank * (mid > 0.28 ? 1 : 0.35)); }      // 모래톱 뒤의 풀
  if (tiny > 0.9 && h > 0.14) c.lerp(LITTER, 0.5);
}

// ---------------------------------------------------------------- 화산섬: 석호 너머에 우뚝 선 바위 봉우리와 푸른 산자락
const PEAK = { x: 6.4, z: -16.2 };
function isleHeight(x, z) {
  const dx = x - PEAK.x, dz = (z - PEAK.z) * 1.7, w = (n(x * 0.8, z * 1.1) - 0.5) * 0.9, rib = 1 - Math.abs(n(x * 1.15 + 3, z * 0.7 + 8) * 2 - 1), q = m(x * 3.2, z * 3.2) - 0.5;
  const bump = (cx, wide, tall, deep = 1.5) => tall * Math.exp(-(((dx - cx) / wide) ** 2) - (dz / deep) ** 2);
  const plug = (cx, wide, tall, slant) => tall * (1 + slant * (dx - cx)) * K.smoothstep(1.12, 0.62, Math.hypot((dx - cx + w * 0.25) / wide, dz / 1.15) + q * 0.16);
  const skirt = 2.05 * Math.max(0, 1 - Math.hypot((dx + 0.1) / 3.9, dz / 2.6)) ** 1.15;
  const h = Math.max(plug(-0.45, 1.05, 2.45, 0.1), plug(1.05, 0.5, 1.45, -0.2)) + skirt * (0.72 + 0.5 * rib) + bump(-3.6, 1.7, 0.62) + bump(3.7, 1.9, 0.72) + bump(5.6, 1.1, 0.3) - 0.14;
  return h + q * 0.14 * K.smoothstep(0.1, 1, h);
}
function isle(fine = true, skin = null) {
  const rock = hex(['#6d6764', '#857d74', '#57545a', '#9b9185']), green = hex(['#1f5c36', '#2f7a3f', '#4a9447', '#74b04f']), haze = new THREE.Color('#a4cfe6'), sand = new THREE.Color('#f4e6bf');
  const mesh = land({ x0: 0.4, x1: 13.8, z0: -17.95, z1: -14.2, nx: fine ? 250 : 90, nz: fine ? 84 : 26, noise: 0.08, steep: true, h: isleHeight, paint(x, z, y, slope, c) {
    const a = n(x * 2.6, z * 2.6 + y * 1.4), b = m(x * 7, y * 5 + z * 3), streak = m(x * 5.5, y * 0.9 + 9);
    c.copy(green[Math.min(3, Math.floor((a * 0.75 + b * 0.35) * 4))]);
    const bare = K.smoothstep(2.2, 3.4, slope + (a - 0.5) * 1.6 + (y - 2) * 0.35);
    tint.copy(rock[Math.min(3, Math.floor((streak * 0.7 + b * 0.3) * 4))]);
    c.lerp(tint, bare);
    if (bare > 0.5 && b > 0.66) c.lerp(green[1], 0.7);                                             // 바위틈의 덤불
    if (y < 0.075) c.copy(sand);
    c.lerp(haze, 0.14 + 0.2 * K.smoothstep(1.2, 0, y));
  } }), g = mesh.geometry, P = g.attributes.position, I = g.index.array, keep = [];
  for (let i = 0; i < I.length; i += 3) if (Math.max(P.getY(I[i]), P.getY(I[i + 1]), P.getY(I[i + 2])) > -0.03) keep.push(I[i], I[i + 1], I[i + 2]);      // 물에 잠긴 자락은 물빛에 비치지 않게 버린다
  g.setIndex(keep);
  if (skin) mesh.material = skin;
  return mesh;
}
/** 수평선에 피어오른 뭉게구름: 둥근 덩어리를 겹쳐 밝기를 구하고 몇 단계의 색으로 칠한 도트 그림 한 장 */
function cumulus() {
  const W = 760, H = 96, rand = K.rng(23), P = [], lit = new Float32Array(W * H).fill(-1), puff = (x, y, r) => P.push([x, y, r]);
  for (const [cx, wide, tall] of [[34, 62, 44], [118, 50, 27], [204, 30, 14], [296, 44, 22], [372, 52, 50], [448, 34, 17], [604, 58, 40], [694, 66, 66], [752, 40, 34]]) { // 뭉게구름 하나: 아래는 넓고 위로 갈수록 뭉쳐 솟는다
    for (let i = 0; i < 10 + tall * 0.9; i++) { const k = rand() ** 1.25, w = wide * (1 - k * 0.72), x = cx + (rand() - 0.5) * 2 * w * (0.55 + 0.45 * rand()) + k * 7; puff(x, H - 2 - k * tall, (5 + rand() * 6.5) * (1.15 - k * 0.35) * (0.7 + tall * 0.009)); }
    for (let i = 0; i < tall * 1.6; i++) { const a = rand() * 3.14, k = rand(); puff(cx + Math.cos(a) * wide * (0.55 + 0.4 * rand()) * (1 - k * 0.45) + k * 6, H - 3 - Math.sin(a) * tall * (0.75 + 0.35 * rand()), 2.4 + rand() * 3.2); }
  }
  for (let x = 0; x < W; x += 5) puff(x + rand() * 4, H - 1 + rand() * 2, 3 + rand() * 4.5);      // 수평선을 따라 낮게 깔린 띠
  P.sort((a, b) => a[1] - b[1]);
  for (const [cx, cy, r] of P) for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(H - 1, cy + r); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(W - 1, cx + r); x++) {
    const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy) / r, q = u * u + v * v;
    if (q < 1) lit[y * W + x] = Math.max(0, 0.5 - v * 0.42 - u * 0.24 + Math.sqrt(1 - q) * 0.16 + ((H - cy) / H) * 0.22);      // 빛은 왼쪽 위에서
  }
  const d = new Uint8Array(W * H * 4), T = [[150, 186, 224], [184, 212, 238], [216, 234, 248], [240, 248, 254], [255, 255, 255]], B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const l = lit[y * W + x]; if (l < 0) continue; const g = Math.min(4, Math.max(0, Math.floor(l * 5.2 - 0.35 + (B[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.55))); d.set([...T[g], 255], ((H - 1 - y) * W + x) * 4); }
  const tex = new THREE.DataTexture(d, W, H), u = { uMap: { value: tex }, uSun: { value: new THREE.Color(1, 1, 1) }, uShade: { value: new THREE.Color(1, 1, 1) } };
  tex.needsUpdate = true;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W / 24, H / 24), fxMaterial({
    uniforms: u,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform sampler2D uMap; uniform vec3 uSun, uShade; varying vec2 vUv; void main() { vec4 c = texture2D(uMap, vUv); if (c.a < 0.5) discard; float k = smoothstep(0.55, 1.0, c.r); gl_FragColor = vec4(c.rgb * c.rgb * mix(uShade, uSun, k), 1.0); gNormal = vec4(0.0); }',
  }));
  mesh.position.set(0, 1.72, -18.9);
  mesh.rotation.x = -0.349;                                                        // 화면과 나란하게 세워 점 하나가 화면의 점 하나가 되게 한다
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  return { mesh, u };
}

// ---------------------------------------------------------------- 파도
const NOISE = /* glsl */`
float aHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float aNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(aHash(i), aHash(i + vec2(1.0, 0.0)), f.x), mix(aHash(i + vec2(0.0, 1.0)), aHash(i + vec2(1.0, 1.0)), f.x), f.y); }
`;
/** 밀려와 부서지는 물결. line(x) 닿는 자리, from~to 그 자리에서 앞뒤로 얼마까지(+ 가 앞), y 높이, wash 백사장을 적시며 오르내리는 물결인가 (아니면 먼 산호 띠의 흰 파도) */
function surf({ x0, x1, line, from, to, y, wash, nx = 200, rows = 16 }) {
  const P = [], UV = [], I = [];
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= nx; i++) {
    const x = x0 + ((x1 - x0) * i) / nx, v = from + ((to - from) * j) / rows, z = line(x) + v;
    P.push(x, y(x, z), z);
    UV.push(x, v);
    if (i < nx && j < rows) { const a = j * (nx + 1) + i; I.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.setIndex(I);
  const u = { uTime: shared.uTime, uLight: { value: new THREE.Color(1, 1, 1) }, uTint: { value: new THREE.Color('#bff4ea') }, uGlow: { value: new THREE.Color(0, 0, 0) } };
  const mesh = new THREE.Mesh(g, fxMaterial({
    uniforms: u, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: NOISE + (wash ? /* glsl */`
      uniform float uTime; uniform vec3 uLight, uTint, uGlow; varying vec2 vUv;
      void main() {
        float x = vUv.x, v = vUv.y, white = 0.0, film = 0.0;
        for (int k = 0; k < 3; k++) {
          float t = uTime / 9.0 + float(k) / 3.0 + 0.10 * sin(x * 0.31 + float(k)), turn = floor(t), q = t - turn;                    // 한 물결이 밀려와(0~0.6) 모래 위로 오르고(0.6~0.72) 스러진다
          float top = 0.18 + 0.34 * aNoise(vec2(x * 0.55 + turn * 7.0, turn));
          float at = q < 0.62 ? mix(-2.3, 0.0, pow(q / 0.62, 1.15)) : q < 0.76 ? top * sin((q - 0.62) / 0.14 * 1.5708) : top - (q - 0.76) * 3.4;
          at += (aNoise(vec2(x * 2.1 + float(k) * 9.0, uTime * 0.35)) - 0.5) * 0.24 + (aNoise(vec2(x * 7.0, turn)) - 0.5) * 0.08;
          float back = at - v, grow = smoothstep(0.05, 0.5, q) * (1.0 - smoothstep(0.80, 0.98, q));
          if (back < 0.0) continue;
          float lace = aNoise(vec2(x * 6.5, (v - at * 0.6) * 9.0 + float(k) * 5.0)) * 0.6 + aNoise(vec2(x * 14.0 + 3.0, v * 17.0)) * 0.4;
          float line1 = step(back, 0.07 + 0.07 * grow) * step(0.12, grow);                                                              // 물결의 흰 앞머리
          float web = step(0.60 + back * 0.42, lace + 0.16 * smoothstep(0.55, 0.75, q)) * step(0.35, grow) * step(back, 0.85);            // 뒤에 남는 거품 무늬
          white = max(white, max(line1, web));
          if (v > -0.12 && q > 0.55 && q < 0.97) film = max(film, 1.0);
        }
        if (white < 0.5 && film < 0.5) discard;
        gl_FragColor = white > 0.5 ? vec4(uLight + uGlow, 0.95) : vec4(uTint * uLight + uGlow * 0.35, 0.42);
        gNormal = vec4(0.0);
      }` : /* glsl */`
      uniform float uTime; uniform vec3 uLight, uTint, uGlow; varying vec2 vUv;
      void main() {
        float x = vUv.x, v = vUv.y, white = 0.0, face = 0.0;
        float open = smoothstep(0.60, 0.72, aNoise(vec2(x * 0.23 + 40.0, 9.0)));                                                         // 산호 띠가 끊긴 곳에서는 부서지지 않는다
        for (int k = 0; k < 3; k++) {
          float t = uTime / 11.0 + float(k) / 3.0 + 0.55 * aNoise(vec2(x * 0.16 + float(k) * 4.0, 2.0)), turn = floor(t), q = t - turn;
          float at = mix(-1.5, 0.85, q) + (aNoise(vec2(x * 1.1 + turn * 5.0, 3.0)) - 0.5) * 0.35, back = at - v;
          float tall = smoothstep(0.10, 0.45, q) * (1.0 - smoothstep(0.60, 0.95, q)) * (1.0 - open) * smoothstep(0.30, 0.55, aNoise(vec2(x * 0.42 + turn * 3.0 + float(k) * 8.0, 6.0)));
          if (back < 0.0 || tall < 0.05) continue;
          float lace = aNoise(vec2(x * 5.0, v * 8.0 - uTime * 0.4)) * 0.6 + aNoise(vec2(x * 13.0, v * 19.0)) * 0.4;
          if (back < 0.10 + 0.26 * tall) { if (lace > 0.62 - 0.42 * tall) white = 1.0; else face = 1.0; }
          else if (back < 0.95 && lace > 0.70 + 0.22 * back - 0.14 * tall) white = 1.0;
        }
        if (white < 0.5 && face < 0.5) discard;
        gl_FragColor = white > 0.5 ? vec4(uLight + uGlow, 0.96) : vec4(uTint * uLight + uGlow * 0.35, 0.5);
        gNormal = vec4(0.0);
      }`),
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  return { mesh, u };
}

// ---------------------------------------------------------------- 물 위의 방갈로
/** 짚을 층층이 얹은 지붕. w, d 처마의 너비와 깊이, r 용마루 길이 */
function thatch(b, rand, w, d, r, y0, y1, tones = ['#8a6a3f', '#a98450', '#c39d62', '#d9b878']) {
  const T = hex(tones), flare = (v) => y0 + (y1 - y0) * (v < 0 ? v : v ** 1.18), LAYERS = 5;
  const slope = (u, v, k) => (k === 0 ? V((u - 0.5) * (w + (r - w) * v), flare(v), (d / 2) * (1 - v)) : k === 1 ? V((0.5 - u) * (w + (r - w) * v), flare(v), (-d / 2) * (1 - v)) : k === 2 ? V(w / 2 + (r / 2 - w / 2) * v, flare(v), (0.5 - u) * d * (1 - v)) : V(-w / 2 + (w / 2 - r / 2) * v, flare(v), (u - 0.5) * d * (1 - v)));
  const N = [V(0, 0.75, 0.66), V(0, 0.75, -0.66), V(0.7, 0.7, 0), V(-0.7, 0.7, 0)];
  for (let k = 0; k < 4; k++) for (let l = LAYERS - 1; l >= 0; l--) {
    const strips = Math.round((k < 2 ? w : d) * 15);
    for (let i = 0; i < strips; i++) {
      const u0 = i / strips, u1 = (i + 1) / strips, low = l / LAYERS - 0.05 - rand() * 0.07, high = Math.min(1, (l + 1.25) / LAYERS), lift = N[k].clone().multiplyScalar(0.02 + 0.012 * (LAYERS - l)), g = rand(), c = T[Math.min(3, Math.floor((0.2 + 0.7 * g + 0.12 * (l / LAYERS)) * 4))], dark = c.clone().multiplyScalar(0.66);
      const a0 = slope(u0, low, k).add(lift), a1 = slope(u1, low, k).add(lift), b0 = slope(u0, high, k), b1 = slope(u1, high, k), m0 = a0.clone().lerp(b0, 0.2), m1 = a1.clone().lerp(b1, 0.2);
      b.both(a0, a1, m0, N[k], dark); b.both(a1, m1, m0, N[k], dark);
      b.both(m0, m1, b0, N[k], c); b.both(m1, b1, b0, N[k], c);
    }
  }
  b.limb(V(-r / 2 - 0.05, y1 + 0.02, 0), V(r / 2 + 0.05, y1 + 0.02, 0), 0.05, 0.05, '#8a6a3f');
}
function bungalow(rand, { w = 1.3, d = 1.05, wall = '#c79b68' } = {}) {
  const g = new THREE.Group(), Y = 0.34, H = 0.62, b = builder(), parts = [], glass = [], dark = '#7a5638';
  for (const x of [-0.5, 0, 0.5]) for (const z of [-0.45, 0.62]) parts.push(part(cyl(0.032, 0.038, 1.35, 5), '#6d5440', x * (w + 0.35), Y - 0.67, z * d));
  for (let i = 0; i < 11; i++) parts.push(part(box((w + 0.5) / 11 - 0.012, 0.05, d + 0.62), ['#c8a273', '#b99162', '#d2ae80'][i % 3], (i - 5) * ((w + 0.5) / 11), Y, 0.14));      // 마루
  parts.push(part(box(w, H, d), wall, 0, Y + H / 2, -0.12));
  for (const x of [-0.5, -0.17, 0.17, 0.5]) parts.push(part(box(0.05, H + 0.02, 0.05), dark, x * w, Y + H / 2, d / 2 - 0.12));
  parts.push(part(box(w + 0.03, 0.05, 0.05), dark, 0, Y + H * 0.93, d / 2 - 0.12), part(box(0.36, 0.05, 0.3), '#f5efe0', w * 0.3, Y + 0.09, d / 2 + 0.16));      // 평상
  for (const [x, wide, tall, y] of [[0, 0.3, 0.46, 0.25], [-w * 0.335, 0.27, 0.28, 0.32], [w * 0.335, 0.27, 0.28, 0.32]]) { const q = K.mesh(box(wide, tall, 0.03), K.glass('#ffc471', 4.2, '#8fd0dc'), { cast: false }); q.position.set(x, Y + y, d / 2 - 0.1); glass.push(q); }
  for (const x of [-1, 1]) parts.push(part(cyl(0.018, 0.018, 0.3, 4), '#8a6a4a', x * (w / 2 + 0.2), Y + 0.15, d / 2 + 0.4));
  for (let i = 0; i < 3; i++) parts.push(part(box(0.26, 0.03, 0.09), '#a98458', -w * 0.3, Y - 0.1 - i * 0.12, d / 2 + 0.5 + i * 0.05));                     // 물로 내려가는 계단
  thatch(b, rand, w + 0.62, d + 0.62, w * 0.42, Y + H - 0.04, Y + H + 0.78);
  const roof = K.mesh(b.done(), toon('#ffffff', { vertexColors: true, noise: 0.14, noiseScale: 7, snow: 0.8 }));
  roof.position.z = -0.12;
  g.add(solid(parts), roof, ...glass);
  return g;
}
/** 줄무늬 파라솔과 나무 침대 둘 */
export function parasol(a = '#f0705a', b2 = '#fff6e6') {
  const g = new THREE.Group(), b = builder(), R = 0.78, H = 1.12, S = 16, c1 = new THREE.Color(a), c2 = new THREE.Color(b2);
  for (let i = 0; i < S; i++) {
    const p = (j, r, y) => V(Math.cos((j / S) * 6.283) * r, y, Math.sin((j / S) * 6.283) * r), tip = V(0, H + 0.22, 0), mid0 = p(i, R * 0.55, H + 0.1), mid1 = p(i + 1, R * 0.55, H + 0.1), e0 = p(i, R, H - 0.08), e1 = p(i + 1, R, H - 0.08), nn = p(i + 0.5, 0.7, 0.72).normalize(), c = Math.floor(i / 2) % 2 ? c1 : c2;
    b.both(tip, mid1, mid0, nn, c); b.both(mid0, mid1, e0, nn, c); b.both(mid1, e1, e0, nn, c); b.both(e0, e1, p(i + 0.5, R * 1.01, H - 0.17), nn, c.clone().multiplyScalar(0.82));
  }
  const top = K.mesh(b.done(), toon('#ffffff', { vertexColors: true, noise: 0.03 }));
  g.add(top, solid([part(cyl(0.025, 0.028, H + 0.2, 6), '#f3ead6', 0, H / 2 + 0.08), part(new THREE.IcosahedronGeometry(0.045, 1), a, 0, H + 0.26)]));
  return g;
}
export function lounger(towel = '#f0705a') {
  const L = [part(box(0.98, 0.05, 0.36), '#d9b483', 0.04, 0.17), part(box(0.96, 0.045, 0.32), '#fffaf0', 0.05, 0.215), part(box(0.34, 0.05, 0.33), towel, 0.3, 0.24)], back = part(box(0.44, 0.05, 0.34), '#fffaf0'), wood = part(box(0.46, 0.04, 0.38), '#d9b483', 0, -0.035);
  for (const q of [back, wood]) { q.rotateZ(-0.62); q.translate(-0.58, 0.32, 0); L.push(q); }
  for (const [x, z] of [[-0.36, 0.14], [-0.36, -0.14], [0.44, 0.14], [0.44, -0.14]]) L.push(part(box(0.04, 0.17, 0.04), '#b98f5e', x, 0.085, z));
  return solid(L);
}
function gull() {
  const g = new THREE.Group(), wings = [], b = builder(), white = new THREE.Color('#ffffff'), grey = new THREE.Color('#c6d0da'), up = V(0, 1, 0);
  b.both(V(0.17, 0, 0), V(-0.15, 0.01, 0.035), V(-0.15, 0.01, -0.035), up, white); b.both(V(-0.12, 0.01, 0), V(-0.25, 0.01, 0.05), V(-0.25, 0.01, -0.05), up, white);
  const mat = toon('#ffffff', { vertexColors: true, noise: 0, ramp: 'flat', snow: 0, wet: 0 });
  g.add(K.mesh(b.done(), mat, { cast: false }));
  for (const s of [-1, 1]) { const w = builder(); w.both(V(0.07, 0, 0), V(-0.06, 0, 0), V(0.05, 0.02, s * 0.24), up, white); w.both(V(-0.06, 0, 0), V(-0.05, 0.02, s * 0.22), V(0.05, 0.02, s * 0.24), up, white); w.both(V(0.05, 0.02, s * 0.24), V(-0.05, 0.02, s * 0.22), V(-0.1, 0, s * 0.48), up, grey); const q = K.mesh(w.done(), mat, { cast: false }); wings.push([q, s]); g.add(q); }
  g.traverse((o) => { o.userData.plain = true; });
  return { group: g, wings };
}
function sailboat(stripe = '#f0705a') {
  const g = new THREE.Group(), b = builder(), white = new THREE.Color('#ffffff').multiplyScalar(1.2), c = new THREE.Color(stripe), nn = V(0, 1, 0);
  const hull = new THREE.BoxGeometry(0.86, 0.15, 0.24, 6, 1, 1), p = hull.attributes.position;
  for (let i = 0; i < p.count; i++) { const t = Math.abs(p.getX(i)) / 0.43; p.setZ(i, p.getZ(i) * (1 - t * t * 0.8) * (p.getY(i) < 0 ? 0.6 : 1)); if (p.getY(i) < 0) p.setX(i, p.getX(i) * 0.8); }
  for (let i = 0; i < 5; i++) { const y0 = 0.16 + i * 0.19, y1 = y0 + 0.19, w = (y) => 0.5 * (1 - (y - 0.16) / 0.95); b.both(V(0.02, y0, 0), V(-w(y0), y0, 0.03), V(0.02, y1, 0), nn, i === 1 ? c : white); b.both(V(-w(y0), y0, 0.03), V(-w(y1), y1, 0.03), V(0.02, y1, 0), nn, i === 1 ? c : white); }
  b.both(V(0.06, 0.14, 0), V(0.42, 0.14, 0), V(0.04, 0.92, 0), nn, new THREE.Color('#f2f4f6'));
  g.add(solid([part(hull, '#fbf8f0', 0, 0.05), part(box(0.6, 0.03, 0.14), '#b98a5a', 0, 0.13), part(cyl(0.012, 0.014, 1.15, 4), '#e8dcc4', 0.03, 0.66)]), K.mesh(b.done(), toon('#ffffff', { vertexColors: true, noise: 0, ramp: 'flat', wet: 0, snow: 0 }), { cast: false, receive: false }));
  return g;
}

export function dress({ root, rand, foliage, instanced, lights, dock, DOCK }) {
  const peak = isle(), clouds = cumulus(), backdrop = [peak, clouds.mesh], twin = isle(false, peak.material);
  twin.layers.set(3);                                                              // 물에 비친 모습에만 나온다
  twin.scale.y = 0.42;                                                             // 물결에 부서져 산자락만 짧게 비친다
  root.add(...backdrop, twin);

  // ---------------------------------------------------------------- 야자수
  const tall = [], small = [], distant = [];
  for (const t of [[-13.0, 3.5, 1.42, 0.2], [-13.5, -0.2, 1.5, 6.0], [-12.75, -2.9, 1.18, 0.5], [-13.6, -4.7, 1.35, 5.8], [-12.9, -5.9, 0.98, 0.9], [12.9, 8.5, 1.36, 2.9], [13.6, 6.9, 1.2, 3.5], [CAY[0] + 0.1, CAY[1] - 0.25, 1.12, 0.5], [CAY[0] - 0.55, CAY[1] + 0.1, 0.92, 2.7], [CAY[0] + 0.85, CAY[1] + 0.05, 0.78, 6.0]]) tall.push([t[0], t[1], t[2], -t[3]]);
  for (let i = 0; i < 1500 && small.length < 16; i++) { const x = -14.6 + rand() * 2.3, z = -6 + rand() * 12.5; if (height(x, z) > 0.2 && !tall.concat(small).some((t) => Math.hypot(t[0] - x, (t[1] - z) * 0.7) < 0.85)) small.push([x, z, 0.5 + rand() * 0.32, rand() * 6]); }
  for (let i = 0; i < 6000 && distant.length < 150; i++) { const x = 0.8 + rand() * 12.6, z = -17.2 + rand() * 2.9, h = isleHeight(x, z); if (h > 0.05 && h < 0.42) distant.push([x, z, 0.12 + rand() * 0.075, rand() * 6, h]); }
  for (let i = 0; i < 26; i++) { const a = rand(); distant.push([-10.4 + a * 3.3, -17.5 + rand() * 0.25, 0.11 + 0.05 * rand() + 0.05 * Math.sin(a * 3.14), rand() * 6, 0.03]); }
  const sway = foliage(0.022);
  instanced([0, 1, 2, 3].map((i) => palm(K.rng(900 + i), { h: 3.1 + (i % 2) * 0.35, lean: 0.75 + i * 0.18, len: 1.34, fronds: 18 })), sway, tall);
  instanced([0, 1].map((i) => palm(K.rng(920 + i), { h: 2.7, lean: 0.4 + i * 0.4, len: 1.45, fronds: 15, nuts: 0 })), sway, small);
  instanced([0, 1].map((i) => palm(K.rng(940 + i), { h: 2.6, lean: 0.5, len: 1.7, fronds: 11, nuts: 0, tone: ['#2c6b42', '#3a8048', '#55994f', '#7ab458', '#97c868'] })), foliage(0), distant, true);
  root.add(land({ x0: -10.9, x1: -6.6, z0: -17.9, z1: -17.0, nx: 40, nz: 8, h: (x, z) => 0.12 - Math.hypot((x + 8.75) / 2.1, (z + 17.45) / 0.42) * 0.12, paint(x, z, y, s, c) { c.set(y < 0.055 ? '#f4e6bf' : '#4a8a4c'); } }));      // 멀리 납작한 산호섬

  // ---------------------------------------------------------------- 덤불과 꽃, 풀
  const bushes = [], blooms = [];
  for (let i = 0; i < 3000 && bushes.length < 46; i++) { const side = rand(), x = side < 0.62 ? -14.4 + rand() * 2.0 : 12.4 + rand() * 1.8, z = side < 0.62 ? -6 + rand() * 15.6 : 6.8 + rand() * 2.8; if (height(x, z) > 0.2 && !(x > -12.7 && z > 3.6 && z < 7)) (rand() < 0.3 ? blooms : bushes).push([x, z, 0.3 + rand() * 0.28, rand() * 6]); }
  for (const [x, z, s] of [[-11.9, 8.9, 0.5], [-10.8, 9.2, 0.42], [11.2, 9.1, 0.46], [CAY[0] - 0.1, CAY[1] + 0.25, 0.34], [CAY[0] + 0.6, CAY[1] - 0.35, 0.4]]) blooms.push([x, z, s, rand() * 6]);
  instanced([['#3f8a45', '#5aa64c', '#2f7340', '#7cbc54'], ['#4d9a4a', '#6fb552', '#38803f']].map((leaves, i) => broadleaf(K.rng(960 + i), { h: 1.1, leaves, bits: 120, spread: 0.6, bark: '#6b5540' })), foliage(0.05), bushes, true);
  instanced([['#3f8a45', '#f0567a', '#5aa64c', '#ff86a2', '#2f7340'], ['#4d9a4a', '#ffb347', '#6fb552', '#ff7a5c'], ['#3f8a45', '#ffffff', '#5aa64c', '#ffe9b0']].map((leaves, i) => broadleaf(K.rng(970 + i), { h: 1.1, leaves, bits: 120, spread: 0.6, bark: '#6b5540' })), foliage(0.05), blooms, true);
  const meadow = K.grass(rand, 420, (r) => { const q = r(), x = q < 0.62 ? -14.5 + r() * (q < 0.2 ? 5 : 2.2) : 11.4 + r() * 2.8, z = q < 0.2 ? 8.7 + r() * 1 : q < 0.62 ? -6 + r() * 15 : 7.4 + r() * 2.3, h = height(x, z); return h < 0.2 ? null : [x, h - 0.02, z]; }, ['#8fbf5a', '#74a94c', '#b3cf72', '#5f9a45']);
  root.add(meadow);

  // ---------------------------------------------------------------- 바위, 조개, 불가사리
  const rocks = [[CAY[0] + 1.35, CAY[1] + 0.5, 0.62, 1], [CAY[0] + 1.75, CAY[1] + 0.15, 0.42, 3], [CAY[0] - 1.5, CAY[1] - 0.35, 0.4, 2], [-11.8, -6.2, 0.7, 4], [-11.25, -6.5, 0.45, 1], [12.7, 4.9, 0.75, 2], [12.2, 5.2, 0.42, 5]].map(([x, z, s, r]) => [x, z, s, r, Math.max(-0.06, height(x, z) - 0.03)]);
  instanced([0, 1, 2].map((i) => boulder(K.rng(980 + i), { s: 0.62, flat: 0.8, moss: 0.04, stone: ['#8e8478', '#a4998a', '#766e68'] })), toon('#ffffff', { vertexColors: true, noise: 0.2, noiseScale: 6 }), rocks);
  { const b = builder(), up = V(0, 1, 0), star = hex(['#f0603c', '#ffb03a', '#e84f7a', '#f7a06a']), shell = hex(['#ffffff', '#ffd9c9', '#f3b8a6', '#f6e7c8']);
    for (let i = 0; i < 74; i++) {
      const x = (rand() - 0.5) * 25, z = shoreAt(x) + 0.15 + rand() ** 1.6 * 1.7, y = height(x, z) + 0.022;
      if (y < 0.04) continue;
      if (i % 7 === 0) { const c = star[(i / 7) % 4 | 0], a0 = rand() * 6; for (let k = 0; k < 5; k++) { const a = a0 + k * 1.2566, p = (q, r) => V(x + Math.cos(q) * r, y, z + Math.sin(q) * r * 1.7); b.both(p(a, 0.115), p(a + 1.9, 0.045), p(a - 1.9, 0.045), up, c); } }
      else { const c = shell[i % 4], r = 0.025 + rand() * 0.02; b.both(V(x - r, y, z), V(x + r, y, z), V(x, y + r * 1.6, z - r), up, c); }
    }
    root.add(K.mesh(b.done(), toon('#ffffff', { vertexColors: true, noise: 0 }), { cast: false })); }

  // ---------------------------------------------------------------- 방갈로 마을: 얕은 물 위의 나무길과 짚으로 이은 집들
  const village = new THREE.Group(), WALK = { x0: -12.7, x1: -1.9, z: 0, deck: 0.34 };
  village.position.set(0, 0, -6.95);
  { const w = K.pier({ x0: WALK.x0, x1: WALK.x1, z: 0, deck: WALK.deck, width: 0.42, bottom: -0.7 }); village.add(w); }
  const homes = [[-10.7, -1.25, 0.98, '#c79b68'], [-8.25, -1.35, 0.95, '#b98a5c'], [-5.8, -1.45, 0.92, '#cfa674'], [-3.3, -1.5, 0.9, '#c0925f']];
  homes.forEach(([x, z, s, wall], i) => { const h = bungalow(K.rng(1000 + i), { wall }); h.position.set(x, 0, z); h.scale.setScalar(s); h.rotation.y = (i - 1.5) * -0.05; K.mergeGroup(h); village.add(h); village.add(K.mesh(box(0.34, 0.06, 0.7), toon('#b99162', { noise: 0.12 }), { cast: false }).translateX(x + 0.1).translateY(WALK.deck - 0.01).translateZ(-0.45)); });
  { const wood = [], bulbs = [], wire = []; let prev = null;
    for (let i = 0; i < 9; i++) { const x = -12.0 + i * 1.24, p = V(x, 0.98, 0.19); wood.push(C.limb(V(x, 0.3, 0.19), p, 0.022, 0.018, '#7a5a40', 4)); const l = K.mesh(new THREE.IcosahedronGeometry(0.052, 1), K.glass('#ffcf86', 6, '#fff0c8'), { cast: false }); l.position.set(x, 1.0, 0.19); bulbs.push(l); if (prev) { const at = (k) => prev.clone().lerp(p, k).add(V(0, -0.2 * 4 * k * (1 - k), 0)); for (let j = 0; j < 6; j++) wire.push(C.limb(at(j / 6), at((j + 1) / 6), 0.009, 0.009, '#4a3d34', 3)); } prev = p; }
    village.add(solid(wood), solid(wire), ...bulbs); }
  root.add(village);
  for (const [x, p] of [[-10.6, 1.5], [-7, 1.6], [-3.4, 1.5]]) lights.push(K.lampLight(village, V(x, 0.85, -0.15), { color: '#ffbf78', power: p, distance: 3.6 }));
  const skiff = K.boat({ hull: '#2f9aa8', rim: '#fff6e2' });
  skiff.scale.setScalar(0.72);
  root.add(skiff);

  // ---------------------------------------------------------------- 백사장의 휴양객 자리: 파라솔과 침대, 서핑보드, 초가 매점
  const lay = (o, x, z, ry = 0, s = 1) => { o.position.set(x, height(x, z) - 0.01, z); o.rotation.y = ry; o.scale.setScalar(s); root.add(o); return o; };
  lay(parasol('#f0705a'), 4.6, 7.5); lay(lounger('#f0705a'), 3.95, 7.95, 0.12); lay(lounger('#ffd35e'), 5.35, 8.0, -0.08);
  lay(parasol('#2fa6a0'), 8.0, 6.85); lay(lounger('#2fa6a0'), 7.35, 7.35, 0.1); lay(lounger('#ff9ab0'), 8.75, 7.35, -0.1);
  { const boards = [[1.35, 8.95, '#ffd35e', '#f0705a', 0.16], [1.78, 9.05, '#58c4c0', '#ffffff', -0.02], [2.2, 8.98, '#ff9ab0', '#ffffff', -0.2]].map(([x, z, a, b2, tilt]) => { const s = new THREE.SphereGeometry(0.5, 10, 8); s.scale(0.3, 1.02, 0.07); const q = K.merge([part(s, a), part(box(0.035, 0.98, 0.076), b2)]); q.rotateZ(tilt); q.translate(x, height(x, z) + 0.42, z); return q; }); root.add(painted(K.merge(boards), 0.02)); }
  const bar = new THREE.Group();
  { const b = builder(), parts = [], goods = ['#f0705a', '#ffd35e', '#58c4c0', '#ff9ab0', '#fff6e6'];
    for (const x of [-0.62, 0.62]) for (const z of [-0.36, 0.36]) parts.push(part(cyl(0.035, 0.04, 1.1, 5), '#8a6a48', x, 0.55, z));
    for (let i = 0; i < 9; i++) parts.push(part(box(0.135, 0.44, 0.05), ['#d0a873', '#c0955f'][i & 1], -0.56 + i * 0.14, 0.24, 0.4));
    parts.push(part(box(1.4, 0.05, 0.28), '#e6c794', 0, 0.48, 0.4), part(box(1.2, 0.05, 0.14), '#b98a5c', 0, 0.72, -0.32));
    for (let i = 0; i < 7; i++) parts.push(part(cyl(0.03, 0.035, 0.12 + (i % 3) * 0.03, 5), goods[i % 5], -0.48 + i * 0.16, 0.81, -0.32));
    for (const x of [-0.35, 0.12, 0.42]) parts.push(part(new THREE.IcosahedronGeometry(0.06, 1), '#8a5a30', x, 0.55, 0.42), part(cyl(0.008, 0.008, 0.12, 3), '#ff5d73', x + 0.02, 0.64, 0.42));      // 코코넛 음료
    thatch(b, K.rng(1010), 1.95, 1.35, 0.7, 1.05, 1.62);
    const glow = K.mesh(box(1.0, 0.05, 0.04), K.glass('#ffc471', 5, '#fff0c8'), { cast: false });
    glow.position.set(0, 1.0, 0.3);
    bar.add(solid(parts), K.mesh(b.done(), toon('#ffffff', { vertexColors: true, noise: 0.14, noiseScale: 7, snow: 0.8 })), glow); }
  lay(bar, 11.1, 6.75, -0.2);
  lights.push(K.lampLight(bar, V(0, 0.8, 0.5), { color: '#ffbf78', power: 2.0, distance: 3.2 }));

  // ---------------------------------------------------------------- 앉는 자리: 밝은 나무 선창과 등나무 등
  { const parts = [], tone = ['#d3b083', '#c5a071', '#dcbc92'];
    for (let x = DOCK.x - 3.6, i = 0; x < DOCK.x - 0.01; x += 0.2, i++) parts.push(part(box(0.184, 0.07, 0.9), tone[i % 3], x + 0.1, DOCK.y - 0.035, DOCK.z));
    for (let x = DOCK.x - 3.4; x <= DOCK.x; x += 1.1) for (const s of [-1, 1]) parts.push(part(cyl(0.055, 0.065, 1.5, 7), '#9a7a58', x, DOCK.y - 0.72, DOCK.z + s * 0.42));
    for (const x of [DOCK.x - 0.1, DOCK.x - 2.3]) parts.push(part(cyl(0.045, 0.05, 0.24, 7), '#9a7a58', x, DOCK.y + 0.1, DOCK.z - 0.42), part(cyl(0.056, 0.056, 0.05, 7), '#f6f0e2', x, DOCK.y + 0.14, DOCK.z - 0.42));
    dock.add(painted(K.merge(parts), 0.1)); }
  const px = DOCK.x - 1.35, pz = DOCK.z - 0.36;
  dock.add(solid([C.limb(V(px, DOCK.y, pz), V(px, DOCK.y + 0.98, pz), 0.036, 0.03, '#8a6a4a', 5), C.limb(V(px - 0.04, DOCK.y + 0.95, pz), V(px + 0.26, DOCK.y + 0.95, pz), 0.026, 0.024, '#8a6a4a', 4), C.limb(V(px + 0.23, DOCK.y + 0.95, pz), V(px + 0.23, DOCK.y + 0.86, pz), 0.008, 0.008, '#4a3d34', 3)]));
  const lamp = K.mesh(new THREE.IcosahedronGeometry(0.1, 1).scale(1, 0.88, 1), K.glass('#ffbe66', 5, '#e0c08a'), { cast: false });
  lamp.position.set(px + 0.23, DOCK.y + 0.77, pz);
  dock.add(lamp, solid([part(cyl(0.05, 0.05, 0.022, 7), '#8a6a4a', px + 0.23, DOCK.y + 0.86, pz), part(cyl(0.05, 0.05, 0.022, 7), '#8a6a4a', px + 0.23, DOCK.y + 0.685, pz)]));
  lights.push(K.lampLight(dock, V(px + 0.3, DOCK.y + 0.8, pz + 0.4), { color: '#ffb35a', power: 3, distance: 4.4 }));

  // ---------------------------------------------------------------- 파도, 돛단배, 갈매기
  const shore = surf({ x0: -13.4, x1: 14.4, line: shoreAt, from: -2.4, to: 0.95, y: (x, z) => Math.max(0.045, height(x, z) + 0.022), wash: true, nx: 240, rows: 22 });
  const reef = surf({ x0: -16, x1: 16, line: reefAt, from: -1.6, to: 1.3, y: () => 0.05, wash: false });
  root.add(shore.mesh, reef.mesh);
  const boats = [[sailboat('#f0705a'), -13.7, 0.9, 0.050, 4], [sailboat('#2f8fc4'), -15.6, 0.62, -0.034, 19], [sailboat('#ffd35e'), -12.6, 1.05, 0.028, 27]];
  for (const [b, , s] of boats) { b.scale.setScalar(s); root.add(b); }
  const birds = Array.from({ length: 5 }, (_, i) => { const g = gull(); g.group.scale.setScalar([1.1, 0.95, 1.05, 0.7, 0.62][i]); root.add(g.group); return { ...g, r: 2.2 + i * 0.7, cx: [-2, -1.2, 3.4, 5, 7][i], cz: [-5, -6, -7, -13, -13.6][i], y: [3.4, 3.9, 4.2, 3.0, 3.3][i], v: 0.26 - i * 0.02, p: i * 1.9 }; });
  const light = new THREE.Color(), glowC = new THREE.Color(), MOONLIT = new THREE.Color(0.24, 0.32, 0.56);
  /** 노을의 붉은 빛을 덜어 낸다: 저녁에도 구름은 분홍, 섬은 푸르게 남는다 */
  const soften = (mat, k, sun) => mat.color.setRGB(1, 1 + k * Math.max(0, sun.r / Math.max(0.05, sun.g) - 1), 1 + k * Math.max(0, sun.r / Math.max(0.05, sun.b) - 1));
  return {
    far: [...backdrop, meadow],
    perch: [px + 0.1, DOCK.y + 0.975, pz],        // 새가 내려앉는 자리: 등을 건 가로대
    update(t, dt, env, sights) {
      const tide = sights?.tide || 0;                                                // 밤바다가 푸르게 빛나는 정도
      for (const w of [shore, reef]) w.u.uGlow.value.setRGB(0.1, 1.25, 2.3).multiplyScalar(tide);
      const dim = 1 - env.daylight;
      light.setRGB(1, 1, 1).lerp(env.post.skyBottom, 0.2).multiplyScalar(0.26 + 0.86 * env.daylight).lerp(MOONLIT, env.night * 0.85);
      shore.u.uLight.value.copy(light);
      reef.u.uLight.value.copy(light);
      // 해가 수평선으로 내려앉는다
      const set = K.smoothstep(16.8, 17.6, env.hour) * (1 - K.smoothstep(19.25, 19.5, env.hour)), low = K.smoothstep(17.4, 18.9, env.hour);
      env.post.sun = set * (1 - 0.85 * env.cur.clouds);
      env.post.sunLow = low;
      env.post.sunPos.set(0.36, 0.86 - 0.262 * K.smoothstep(16.8, 19.4, env.hour) ** 1.1);
      const sun = env.key.color;
      soften(peak.material, 0.24, sun);
      glowC.copy(env.post.skyBottom).lerp(light, 0.45);
      clouds.u.uSun.value.copy(light).lerp(glowC, 0.25 + 0.5 * dim).multiplyScalar(1.06 - 0.62 * env.night);
      clouds.u.uShade.value.copy(env.post.skyTop).lerp(env.post.skyBottom, 0.62).lerp(clouds.u.uSun.value, 0.32);
      clouds.mesh.position.x = Math.round(Math.sin(t * 0.012) * 24) / 24;            // 뭉게구름은 아주 천천히 흐른다
      boats.forEach(([b, z, , v, at], i) => { const span = 34, x = ((((t * Math.abs(v) + at) % span) + span) % span) - 17; b.position.set(v > 0 ? x : -x, -0.02 + Math.sin(t * 0.9 + i) * 0.02, z); b.rotation.set(0, v > 0 ? 0 : Math.PI, Math.sin(t * 0.7 + i * 2) * 0.05 + (v > 0 ? -0.05 : 0.05)); });
      skiff.position.set(-1.05, -0.03 + Math.sin(t * 1.1) * 0.012, -6.75);
      skiff.rotation.set(Math.sin(t * 0.9) * 0.04, 0.1 + Math.sin(t * 0.21) * 0.08, 0);
      const out = env.night < 0.6 && env.cur.rain < 0.4;
      birds.forEach((b, i) => { b.group.visible = out; const a = t * b.v * (i % 2 ? -1 : 1) + b.p, glide = Math.max(0, Math.sin(t * 0.5 + b.p * 2)), f = Math.sin(t * 6.4 + b.p * 3) * (0.22 + 0.5 * glide) + 0.16; b.group.position.set(b.cx + Math.cos(a) * b.r * 1.7, b.y + Math.sin(t * 0.4 + b.p) * 0.25, b.cz + Math.sin(a) * b.r); b.group.rotation.set(0, -a - (i % 2 ? -1 : 1) * Math.PI / 2, 0); for (const [w, s] of b.wings) w.rotation.x = -s * f; });
    },
  };
}
