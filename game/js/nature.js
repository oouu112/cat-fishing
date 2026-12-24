// 자연물 만들기: 산, 나무, 땅, 구름. 둥근 덩어리나 판 대신 잎과 가지를 하나하나 붙여 윤곽이 들쭉날쭉하게 한다.
import * as THREE from 'three';
import { toon, fxMaterial, shared } from '../vendor/noxe/engine/materials.js';
import * as K from '../vendor/noxe/scenes/kit.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const col = (h) => new THREE.Color(h);

/** 삼각형을 모아 모양 하나로 만든다. 밝기는 모양이 아니라 따로 준 방향(n)으로 정해져 덩어리가 부드럽게 보인다. */
export function builder() {
  const P = [], N = [], C = [];
  const tri = (a, b, c, n, k) => { for (const v of [a, b, c]) { P.push(v.x, v.y, v.z); N.push(n.x, n.y, n.z); C.push(k.r, k.g, k.b); } };
  return {
    tri,
    both(a, b, c, n, k) { tri(a, b, c, n, k); tri(a, c, b, n, k); },
    /** 작은 잎 뭉치 */
    leaf(p, s, n, k, rand) {
      const q = [0, 1, 2, 3].map((i) => { const a = i * 2.1 + rand() * 1.5, y = i === 3 ? 0.9 : -0.35; return V(p.x + Math.cos(a) * s * (i === 3 ? 0.2 : 1), p.y + y * s, p.z + Math.sin(a) * s * (i === 3 ? 0.2 : 1)); });
      tri(q[1], q[0], q[3], n, k); tri(q[2], q[1], q[3], n, k); tri(q[0], q[2], q[3], n, k);   // 바깥을 보는 면만
    },
    limb(a, b, r0, r1, hex) {
      const d = V(0, 0, 0).subVectors(b, a).normalize(), s = V(d.y, -d.x, 0.01).normalize(), t = V(0, 0, 0).crossVectors(d, s), k = col(hex);
      for (let i = 0; i < 5; i++) {
        const at = (j, r) => V(0, 0, 0).addScaledVector(s, Math.cos(j * 1.2566) * r).addScaledVector(t, Math.sin(j * 1.2566) * r);
        const n = at(i + 0.5, 1), a0 = at(i, r0).add(a), a1 = at(i + 1, r0).add(a), b0 = at(i, r1).add(b), b1 = at(i + 1, r1).add(b);
        this.both(a0, a1, b0, n, k); this.both(a1, b1, b0, n, k);
      }
    },
    done() {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
      g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
      return g;
    },
  };
}

/** 가문비나무: 처진 가지를 층층이 붙인다 */
export function spruce(rand, { h = 2.6, w = 0.55, levels = 15, arms = 9, tone = ['#29482f', '#345a38', '#426b3e'] } = {}) {
  const b = builder(), lean = (rand() - 0.5) * 0.08;
  b.limb(V(0, 0, 0), V(lean, h * 0.92, 0), 0.05, 0.012, '#4a382c');
  for (let i = 0; i < levels; i++) {
    const k = i / (levels - 1), y = h * (0.1 + 0.86 * k), R = w * Math.pow(1 - k, 0.82) + 0.035, off = rand() * 6;
    for (let j = 0; j < arms; j++) {
      const a = off + ((j + (rand() - 0.5) * 0.7) / arms) * Math.PI * 2, r = R * (0.62 + rand() * 0.55), dx = Math.cos(a), dz = Math.sin(a), wide = r * 0.3 + 0.025, drop = r * (0.32 + rand() * 0.3);
      const cx = lean * k, root = V(cx, y + 0.09, 0), mid = (s) => V(cx + dx * r * 0.55 - dz * wide * s, y - drop * 0.35, dz * r * 0.55 + dx * wide * s), tip = V(cx + dx * r, y - drop, dz * r);
      const n = V(dx, 0.75, dz).normalize(), c = col(tone[Math.floor(rand() * tone.length)]).multiplyScalar(0.78 + 0.4 * k + rand() * 0.12);
      b.both(root, mid(-1), mid(1), n, c.clone().multiplyScalar(0.74));
      b.both(mid(-1), tip, mid(1), n, c);
    }
  }
  return b.done();
}

/** 활엽수: 가지 끝 여러 뭉치에 잎을 흩뿌린다 */
export function broadleaf(rand, { h = 2.3, leaves = ['#c98a35'], bits = 210, bark = '#8f8678', spread = 0.5 } = {}) {
  const b = builder(), top = V((rand() - 0.5) * 0.2, h * 0.62, (rand() - 0.5) * 0.2), mid = V(top.x * 0.3, h * 0.34, top.z * 0.3), lobes = [];
  b.limb(V(0, 0, 0), mid, 0.055, 0.042, bark);
  b.limb(mid, top, 0.042, 0.022, bark);
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4 + rand(), k = i / 7, r = spread * (1 - Math.abs(k - 0.35) * 0.95) * (0.65 + rand() * 0.5), p = V(top.x * k + Math.cos(a) * r, h * (0.42 + 0.46 * k) + rand() * 0.1, top.z * k + Math.sin(a) * r);
    b.limb(mid.clone().lerp(top, k * 0.8), p, 0.02, 0.009, bark);
    lobes.push([p, 0.25 + rand() * 0.15]);
  }
  const heart = V(0, h * 0.6, 0);
  for (let i = 0; i < bits; i++) {
    const [p, r] = lobes[i % lobes.length], u = rand() * 2 - 1, a = rand() * 6.283, s = Math.sqrt(1 - u * u), d = V(Math.cos(a) * s, u * 0.8, Math.sin(a) * s), far = Math.pow(rand(), 0.4);
    const q = p.clone().addScaledVector(d, r * far * 1.15), n = q.clone().sub(heart).normalize().addScaledVector(d, 0.8).add(V(0, 0.35, 0)).normalize();
    const lit = 0.62 + 0.3 * far + 0.22 * THREE.MathUtils.clamp((q.y - h * 0.4) / (h * 0.5), 0, 1);
    b.leaf(q, 0.045 + rand() * 0.04, n, col(leaves[Math.floor(rand() * leaves.length)]).multiplyScalar(lit), rand);
  }
  return b.done();
}

/** 활짝 핀 벚나무: 옆으로 퍼진 가지 끝마다 꽃이 뭉게뭉게 뭉쳐 있다. tones 그늘, 중간, 밝은 꽃, 흰 꽃 */
export function cherryTree(rand, { h = 2.2, wide = 1, tones, bits = 470, bark = '#5b4542' } = {}) {
  const b = builder(), T = tones.map(col), lean = (rand() - 0.5) * 0.3, knee = V(lean * 0.3, h * 0.18, 0), fork = V(lean * 0.6, h * 0.34, 0), lobes = [];
  b.limb(V(0, 0, 0), knee, 0.082, 0.062, bark);
  b.limb(knee, fork, 0.062, 0.05, bark);
  const turn = rand() * 6;
  for (const [count, reach, y, r] of [[8, 0.4, 0.55, 0.125], [6, 0.27, 0.68, 0.135], [4, 0.15, 0.8, 0.13], [1, 0.03, 0.9, 0.12]]) for (let i = 0; i < count; i++) {
    const a = turn + ((i + (rand() - 0.5) * 0.5) / count) * 6.283 + y * 3, R = reach * h * wide * (0.72 + rand() * 0.5), p = V(fork.x + Math.cos(a) * R, h * (y + (rand() - 0.5) * 0.12), Math.sin(a) * R);
    if (count > 1 && i % 2 === 0) b.limb(fork.clone().lerp(p, 0.04), p, count > 6 ? 0.036 : 0.03, 0.012, bark);
    lobes.push([p, r * h * (0.8 + rand() * 0.5)]);
  }
  const heart = V(fork.x, h * 0.55, 0), ball = new THREE.IcosahedronGeometry(1, 0).attributes.position, tone = (t) => { const g = Math.min(2.999, Math.max(0, t * 3)), i = Math.floor(g); return T[i].clone().lerp(T[i + 1], g - i); }, high = (y) => (y / h - 0.45) / 0.55;
  for (const [p, r] of lobes) for (let i = 0; i < ball.count; i += 3) { // 꽃 뭉치의 속: 겉의 꽃송이 사이로 비치는 그늘
    const v = [0, 1, 2].map((k) => { const d = V(0, 0, 0).fromBufferAttribute(ball, i + k); return d.multiplyScalar(r * 0.92).multiply(V(1, 0.8, 1)).add(p); }), mid = v[0].clone().add(v[1]).add(v[2]).divideScalar(3), n = mid.clone().sub(p).normalize().add(mid.clone().sub(heart).normalize()).add(V(0, 0.3, 0)).normalize();
    b.tri(v[0], v[1], v[2], n, tone(0.24 * high(mid.y) + 0.16 * n.y));
  }
  for (let i = 0, tries = 0; i < bits && tries < bits * 6; tries++) { // 겉의 꽃송이
    const [p, r] = lobes[Math.floor(rand() * lobes.length)], u = rand() * 1.75 - 0.75, a = rand() * 6.283, s = Math.sqrt(Math.max(0, 1 - u * u)), d = V(Math.cos(a) * s, u, Math.sin(a) * s), q = p.clone().addScaledVector(V(d.x, d.y * 0.82, d.z), r * (0.8 + rand() * 0.42));
    if (lobes.some(([o, k]) => o !== p && q.distanceTo(o) < k * 0.72)) continue;
    const n = q.clone().sub(heart).normalize().add(d).add(V(0, 0.45, 0)).normalize();
    b.leaf(q, 0.036 + rand() * 0.034, n, tone(0.24 + 0.3 * high(q.y) + 0.24 * d.y + rand() * 0.5).multiplyScalar(1.16), rand);
    i++;
  }
  return b.done();
}

/** 야자수: 휘어 오른 줄기 끝에서 깃털 같은 잎이 사방으로 늘어진다. lean 기운 정도, len 잎의 길이, nuts 열매 수 */
export function palm(rand, { h = 3, lean = 0.8, fronds = 17, len = 1.3, nuts = 5, tone = ['#1f5a33', '#2f7a3d', '#4d9b45', '#7dbd4c', '#b4d75c'], bark = ['#8a7156', '#a48b6a'] } = {}) {
  const b = builder(), T = tone.map(col), at = (k) => V(lean * k ** 1.75, h * (k - 0.07 * lean * k * k), 0), N = 14, top = at(1), turn = rand() * 6.283;
  for (let i = 0; i < N; i++) { const k = i / N, r = 0.078 - 0.04 * k + Math.max(0, 0.035 * (1 - i / 2)); b.limb(at(k), at((i + 1) / N), r * 1.14, r * 0.88, bark[i & 1]); }
  for (let i = 0; i < nuts; i++) { const a = turn + i * 1.4, p = top.clone().add(V(Math.cos(a) * 0.085, -0.09 - (i & 1) * 0.05, Math.sin(a) * 0.085)); for (let j = 0; j < 3; j++) b.leaf(p, 0.055, V(Math.cos(a), 0.4, Math.sin(a)).normalize(), col(['#8a5a30', '#6e4526', '#a8763e'][i % 3]), rand); }
  for (let i = 0; i < fronds; i++) { // 0 위로 솟은 어린 잎 ~ 아래로 처진 묵은 잎
    const k = i / (fronds - 1), a = turn + i * 2.4 + (rand() - 0.5) * 0.4, up = 1.2 - 1.45 * k + (rand() - 0.5) * 0.24, L = len * (0.86 + 0.28 * rand()) * (0.8 + 0.4 * Math.sin(Math.PI * (0.2 + 0.7 * k))), sag = 0.42 + 0.5 * k + 0.16 * rand(), M = 12;
    const dir = V(Math.cos(a), 0, Math.sin(a)), side = V(-Math.sin(a), 0, Math.cos(a)), rib = (s) => top.clone().addScaledVector(dir, L * (s * Math.cos(up) + 0.12 * s * s)).add(V(0, L * (s * Math.sin(up) - sag * s * s), 0));
    for (let j = 0; j < M; j++) {
      const s0 = j / M, p0 = rib(s0), p1 = rib((j + 1) / M), w = L * 0.27 * Math.sin(Math.PI * Math.min(1, 0.13 + 0.8 * s0)) ** 0.75 + 0.03;
      for (const sd of [-1, 1]) {
        const mid = p0.clone().lerp(p1, 0.78), tip = p0.clone().lerp(p1, 0.5).addScaledVector(side, sd * w * (0.85 + 0.3 * rand())).addScaledVector(dir, w * 0.55).add(V(0, -w * (0.3 + 0.35 * k + 0.25 * rand()), 0)), n = V(0, 1, 0).addScaledVector(side, sd * 0.35).addScaledVector(dir, 0.3).normalize();
        const g = Math.min(3.999, Math.max(0, (0.3 + 0.42 * (1 - k) + 0.3 * s0 + (sd > 0 ? 0.08 : -0.06) + (rand() - 0.5) * 0.22) * 4)), q = Math.floor(g), c = k > 0.93 ? col('#a98f4c') : T[q].clone().lerp(T[q + 1], g - q);
        b.both(p0, mid, tip, n, c);
      }
    }
  }
  return b.done();
}

/** 물가의 늙은 소나무 */
export function oldPine(rand, h = 5.6) {
  const b = builder(), at = (k) => V(Math.sin(k * 2.6) * 0.22 + k * 0.25, h * k, Math.sin(k * 4) * 0.08);
  for (let i = 0; i < 8; i++) b.limb(at(i / 8), at((i + 1) / 8), 0.13 * (1 - i / 9), 0.13 * (1 - (i + 1) / 9), i < 3 ? '#5e4436' : '#7b5238');
  for (let i = 0; i < 17; i++) {
    const k = 0.4 + 0.6 * (i / 16), from = at(k), a = i * 2.4 + rand() * 0.6, len = (1.3 - k * 0.75) * (0.75 + rand() * 0.45), end = from.clone().add(V(Math.cos(a) * len, 0.1 + rand() * 0.2, Math.sin(a) * len));
    b.limb(from, end, 0.035, 0.013, '#5e4436');
    for (let c = 0; c < 3; c++) {
      const p = from.clone().lerp(end, 0.5 + c * 0.27).add(V((rand() - 0.5) * 0.15, 0.06, (rand() - 0.5) * 0.15)), r = 0.24 + rand() * 0.14;
      for (let j = 0; j < 34; j++) {
        const q = rand() * 6.283, s = Math.sqrt(rand()), y = rand(), d = V(Math.cos(q) * s, (y - 0.35) * (1 - s * 0.6) * 0.75, Math.sin(q) * s);
        b.leaf(p.clone().addScaledVector(d, r * 1.25), 0.05 + rand() * 0.035, V(d.x, 0.7 + d.y, d.z).normalize(), col(['#31543a', '#3c6440', '#4c7445'][Math.floor(rand() * 3)]).multiplyScalar(0.62 + y * 0.5), rand);
      }
    }
  }
  return b.done();
}

/** 울퉁불퉁한 땅 한 장. h(x, z) 높이, paint(x, z, h, 기울기, color) 색. 기울기는 steep 일 때만 구한다 (높이를 세 번 재야 해서 오래 걸린다) */
export function land({ x0, x1, z0, z1, nx, nz, h, paint, noise = 0.16, ramp = 'soft', snow = 1, steep = false }) {
  const P = [], C = [], I = [], c = new THREE.Color(), dx = (x1 - x0) / nx, dz = (z1 - z0) / nz;
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = x0 + i * dx, z = z0 + j * dz, y = h(x, z), slope = !steep ? 0 : Math.hypot(h(x + 0.08, z) - y, h(x, z + 0.08) - y) / 0.08;
    paint(x, z, y, slope, c);
    P.push(x, y, z);
    C.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1, e = d + 1; I.push(a, d, b, b, d, e); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  return K.mesh(g, toon('#ffffff', { vertexColors: true, noise, noiseScale: 5, ramp, snow }), { cast: false });
}

const n1 = K.noise2(3), n2 = K.noise2(58);
/** 비바람에 깎인 산줄기: 큰 봉우리에서 갈라져 내려오는 능선 */
const spur = (x, z) => {
  let s = 0, a = 0.55, f = 0.55;
  const wx = x + (n2(x * 0.5, z * 0.5) - 0.5) * 1.7, wz = z + (n2(x * 0.5 + 40, z * 0.5) - 0.5) * 1.2;
  for (let o = 0; o < 5; o++) { const r = 1 - Math.abs(n1(wx * f + o * 17, wz * f * 0.62 + o * 9) * 2 - 1); s += a * r * r; a *= 0.5; f *= 2.05; }
  return s;
};
const CREST = -17.2;
export function peakHeight(x, z) {
  const tall = 1.55 + 3.0 * Math.pow(n1(x * 0.17 + 5.3, 2), 1.25) + 0.5 * n1(x * 0.5, 7), wave = (n2(x * 0.28, 3) - 0.5) * 1.6, k = Math.max(0, 1 - Math.abs(z - CREST - wave) / 4.6);
  return tall * Math.pow(k, 0.95) * (0.6 + 0.6 * spur(x, z)) - 0.12;
}
export function mountains() {
  const rock = [col('#6f7385'), col('#878799'), col('#5d6277')], snowC = col('#eef0f6'), wood = col('#4d6a63'), haze = col('#94a5be');
  return land({
    x0: -16, x1: 16, z0: -21.5, z1: -12.6, nx: 300, nz: 96, noise: 0.1, steep: true, h: peakHeight,
    paint(x, z, y, slope, c) {
      const a = n1(x * 2.2, z * 2.2 + y), b = n2(x * 6, y * 9);
      c.copy(rock[a < 0.4 ? 0 : a < 0.65 ? 1 : 2]).multiplyScalar(0.92 + b * 0.16);
      const snow = K.smoothstep(2.05, 2.75, y + (n2(x * 1.6, z * 1.6) - 0.5) * 1.5 - Math.max(0, slope - 1.6) * 0.5);
      c.lerp(wood, K.smoothstep(1.35, 0.55, y + (n2(x * 2.6, z * 2.6) - 0.5) * 0.9));
      c.lerp(snowC, snow > 0.5 ? 0.92 : snow > 0.25 && b > 0.5 ? 0.6 : 0);
      c.lerp(haze, 0.2 + 0.22 * K.smoothstep(1.6, 0, y));
    },
  });
}
export const hillHeight = (x, z) => (0.35 + 1.25 * n2(x * 0.22 + 9, 4)) * Math.max(0, 1 - ((z + 13.3) / 1.9) ** 2) + (n1(x * 1.4, z * 1.4) - 0.5) * 0.16;
export function hills() {
  const g = [col('#3f5f4c'), col('#4b6b50'), col('#5a7452')];
  return land({ x0: -16, x1: 16, z0: -15.2, z1: -11.4, nx: 200, nz: 24, h: hillHeight, paint(x, z, y, s, c) { const a = n1(x * 3, z * 3); c.copy(g[a < 0.4 ? 0 : a < 0.7 ? 1 : 2]); } });
}

/** 하늘에 떠가는 구름 (얇은 막에 물결 무늬로 그린다) */
export function skyClouds() {
  const u = { uTime: shared.uTime, uAmt: { value: 0 }, uLight: { value: col('#ffffff') }, uDark: { value: col('#99a5b8') } };
  const m = new THREE.Mesh(new THREE.PlaneGeometry(36, 11), fxMaterial({
    uniforms: u,
    vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`
      uniform float uTime, uAmt; uniform vec3 uLight, uDark; varying vec2 vP;
      float h(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.13 + p.y * 3.7); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
      float cloud(vec2 p) { vec2 q = vec2(p.x * 0.2 + uTime * 0.012, p.y * 0.62); q.x += fbm(q * 1.3 + 4.0) * 0.5; return fbm(q + vec2(uTime * 0.003, 0.0)); }
      void main() {
        float d = cloud(vP), cut = mix(0.66, 0.24, uAmt), a = smoothstep(cut, cut + 0.17, d);
        if (a < 0.03) discard;
        float up = clamp(0.5 + (d - cloud(vP + vec2(-0.25, 0.4))) * 4.5, 0.0, 1.0);
        gl_FragColor = vec4(mix(uDark, uLight, up), a * mix(0.75, 0.95, uAmt));
        gNormal = vec4(0.0);
      }`,
  }));
  m.position.set(0, 2, -23);
  m.frustumCulled = false;
  return { mesh: m, u };
}

// ---------------------------------------------------------------- 계곡에 쓰는 것들
/** 절벽: 세로면에도 점이 고르게 놓이도록 앞뒤 단면의 길이를 따라 나눈 땅. rough 로 겉을 울퉁불퉁하게 만든다. z0, z1 은 x 에 따라 달라질 수 있다 */
export function crag({ x0, x1, z0, z1, nx, rows, h, rough, paint, cuts = 420 }) {
  const P = [], C = [], I = [], c = new THREE.Color(), M = cuts, from = typeof z0 === 'function' ? z0 : () => z0, to = typeof z1 === 'function' ? z1 : () => z1, Z = new Float32Array(M + 1), Y = new Float32Array(M + 1), S = new Float32Array(M + 1);
  for (let i = 0; i <= nx; i++) {
    const x = x0 + ((x1 - x0) * i) / nx, za = from(x), zb = to(x);
    for (let k = 0; k <= M; k++) { Z[k] = za + ((zb - za) * k) / M; Y[k] = h(x, Z[k]); S[k] = k ? S[k - 1] + Math.hypot(Z[k] - Z[k - 1], Y[k] - Y[k - 1]) : 0; }
    for (let j = 0, k = 0; j <= rows; j++) {
      const s = (S[M] * j) / rows;
      while (k < M - 1 && S[k + 1] < s) k++;
      const f = Math.min(1, Math.max(0, (s - S[k]) / Math.max(1e-6, S[k + 1] - S[k]))), y = Y[k] + (Y[k + 1] - Y[k]) * f, steep = Math.min(1, Math.abs(Y[k + 1] - Y[k]) / Math.max(1e-6, Z[k + 1] - Z[k]) / 2.5), z = Z[k] + (Z[k + 1] - Z[k]) * f + rough(x, y) * steep;
      paint(x, z, y, steep, c);
      P.push(x, y, z);
      C.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < nx; i++) for (let j = 0; j < rows; j++) { const a = i * (rows + 1) + j, b = a + 1, d = a + rows + 1, e = d + 1; I.push(a, b, d, b, e, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  return K.mesh(g, toon('#ffffff', { vertexColors: true, noise: 0.1, noiseScale: 6, ramp: 'soft', snow: 1 }));
}
/** 이끼 낀 바위: 위는 이끼, 옆은 돌 */
export function boulder(rand, { s = 0.5, flat = 0.66, moss = 0.5, stone = ['#8c8f8a', '#7d8380', '#9a9a90'], green = ['#6d8f3e', '#7fa049', '#5c7f3a'] } = {}) {
  const g = new THREE.IcosahedronGeometry(s, 3), p = g.attributes.position, a = rand() * 90, b = K.noise2(Math.floor(rand() * 900)), C = new Float32Array(p.count * 3), c = new THREE.Color(), v = V(0, 0, 0);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).divideScalar(s);
    const k = 0.72 + 0.42 * b(v.x * 1.2 + a, v.y * 1.2 + v.z * 1.7) + 0.16 * (b(v.x * 3.4 + a, v.z * 3.4 + v.y * 2) - 0.5) - Math.max(0, v.y - 0.45) * 0.35;
    p.setXYZ(i, v.x * k * s, Math.max(-0.35 * s, v.y * k * s * flat), v.z * k * s * 0.92);
  }
  g.computeVertexNormals();
  const n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / s, y = p.getY(i) / s, z = p.getZ(i) / s, q = b(x * 4 + a, z * 4 + 11), up = n.getY(i) + (q - 0.5) * 0.7;
    c.set(stone[Math.floor(b(x * 5 + 3, y * 7 + z * 3) * 2.99)]).multiplyScalar(0.72 + 0.42 * Math.min(1, Math.max(0, y + 0.55)));
    if (up > 1 - moss) c.lerp(col(green[Math.floor(q * 2.99)]), 0.88);
    C.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  g.deleteAttribute('uv');
  return g;
}

const GLSL_NOISE = /* glsl */`
float aHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float aNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(aHash(i), aHash(i + vec2(1.0, 0.0)), f.x), mix(aHash(i + vec2(0.0, 1.0)), aHash(i + vec2(1.0, 1.0)), f.x), f.y); }
`;
/** 고인 물이 바위 턱을 넘어 떨어지는 물. x0~x1 턱의 양 끝, lip(x) 턱의 앞뒤 자리, drop 떨어지는 높이, run 턱 앞에서 물살이 보이기 시작하는 거리, gaps 바위가 물을 가르는 자리 [x, 반너비] 셋. uPoolA, uPoolB 턱 왼쪽과 오른쪽 못의 물빛 (빛까지 받은 색) */
export function overflow({ x0, x1, lip, drop = 3, run = 1.5, gaps }) {
  const nx = 66, rows = 28, P = [], UV = [], I = [], bed = 8;                        // 처음 bed 줄은 물 위, 나머지는 떨어지는 물
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= nx; i++) {
    const x = x0 + ((x1 - x0) * i) / nx, z = lip(x), t = j <= bed ? 0 : ((j - bed) / (rows - bed)) ** 1.3, s = j <= bed ? (j / bed - 1) * run : t * drop;      // s 턱에서 잰 거리: 앞은 음수, 떨어지면 양수
    P.push(x + 0.1 * t, j <= bed ? 0.05 : 0.05 - s, j <= bed ? z + s + 0.2 : z + 0.2 + 0.52 * Math.sqrt(Math.min(1, t * 2)));      // 턱에서 둥글게 휘어 넘어간다
    UV.push(x, s);
    if (i < nx && j < rows) { const a = j * (nx + 1) + i; I.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.setIndex(I);
  const u = { uTime: shared.uTime, uEnds: { value: new THREE.Vector2(x0, x1) }, uRun: { value: run }, uDrop: { value: drop }, uGap: { value: gaps.map((v) => new THREE.Vector2(...v)) }, uPoolA: { value: new THREE.Color() }, uPoolB: { value: new THREE.Color() }, uLight: { value: new THREE.Color(1, 1, 1) } };
  const m = new THREE.Mesh(g, fxMaterial({
    uniforms: u, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: GLSL_NOISE + /* glsl */`
      uniform float uTime, uRun, uDrop; uniform vec2 uEnds, uGap[3]; uniform vec3 uLight, uPoolA, uPoolB; varying vec2 vUv;
      void main() {
        float x = vUv.x, s = vUv.y, on = clamp(1.0 + s / uRun, 0.0, 1.0);                             // on 0 잔잔한 물 ~ 1 턱
        float flow = s > 0.0 ? s * 1.25 - uTime * 2.4 : s * 1.1 - uTime * 1.2;
        float a = aNoise(vec2(x * 7.0, flow)) * 0.58 + aNoise(vec2(x * 15.0 + 4.0, flow * 1.9 + 1.7)) * 0.42;
        vec3 uPool = mix(uPoolA, uPoolB, smoothstep(0.35, 0.95, (x - uEnds.x) / (uEnds.y - uEnds.x)));
        float side = min(x - uEnds.x, uEnds.y - x);                                                    // 물줄기 가장자리까지의 거리
        for (int i = 0; i < 3; i++) side = min(side, abs(x - uGap[i].x - 0.05 * s) - uGap[i].y * (0.75 + 0.35 * smoothstep(0.0, 0.7, s)));
        side += (aNoise(vec2(x * 5.0, s * 1.6 - uTime * 1.1)) - 0.5) * 0.16;                           // 가장자리는 들쭉날쭉하다
        if (side < 0.0) discard;
        if (s < 0.0) { // 턱으로 밀려가는 물살: 잔물결이 턱 쪽으로 미끄러진다
          float w = aNoise(vec2(x * 1.7 + 2.0, s * 9.0 - uTime * 2.6));
          bool lit = w > mix(0.95, 0.78, on * on);
          if (!lit && s < -0.34 - 0.12 * a) discard;                                                   // 턱에 닿은 물은 못의 물빛 그대로 이어진다
          gl_FragColor = vec4(lit ? mix(uPool * 1.5, uLight, 0.55) : a > 0.6 ? uPool * 1.22 : uPool, 1.0);
        } else {
          float thin = smoothstep(0.52, 0.30, aNoise(vec2(x * 1.3 + 7.0, 3.0))) * smoothstep(0.15, 0.6, s);    // 물이 성긴 자리에는 젖은 바위가 비친다
          if (a < thin * 0.52) discard;
          float foam = smoothstep(0.0, 0.75, s) * 0.30 + smoothstep(0.55, 0.95, s / uDrop) * 0.25 + smoothstep(0.10, 0.0, side) * 0.16;      // 떨어질수록 하얗게 부서진다
          float w = a + foam;
          vec3 c = w > 0.78 ? uLight : w > 0.62 ? vec3(0.80, 0.94, 0.95) * uLight : w > 0.46 ? mix(uPool * 1.28, vec3(0.58, 0.82, 0.86) * uLight, smoothstep(0.1, 0.8, s)) : mix(uPool, vec3(0.42, 0.68, 0.75) * uLight, smoothstep(0.1, 0.9, s));
          gl_FragColor = vec4(c, 1.0);
        }
        gNormal = vec4(0.0);
      }`,
  }));
  m.frustumCulled = false;
  m.renderOrder = 3;
  return { mesh: m, u };
}
/** 폭포 아래에서 피어오르는 물보라 */
export function fallSpray(origin, { count = 160, spread = 0.9, rise = 0.8 } = {}) {
  const g = new THREE.BufferGeometry(), seed = new Float32Array(count * 4).map(() => Math.random());
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
  const u = { uTime: shared.uTime, uWind: shared.uWind, uWindStrength: shared.uWindStrength, uOrigin: { value: origin.clone() }, uSpread: { value: spread }, uRise: { value: rise }, uColor: { value: new THREE.Color(1, 1, 1) } };
  const m = new THREE.Points(g, fxMaterial({
    uniforms: u,
    vertexShader: /* glsl */`
      uniform float uTime, uSpread, uRise, uWindStrength; uniform vec3 uOrigin, uWind; attribute vec4 aSeed; varying float vA;
      void main() {
        float life = 0.8 + aSeed.y * 1.1, t = fract(uTime / life + aSeed.x), ang = aSeed.z * 6.2832, sp = uSpread * (0.25 + aSeed.w * 0.9);
        vec3 p = uOrigin + vec3(cos(ang) * sp * t, uRise * (0.4 + aSeed.w) * (t * 2.2 - t * t * 1.7), sin(ang) * sp * t * 0.6);
        p.xz += uWind.xz * (0.1 + uWindStrength) * t * 0.5;
        vA = (1.0 - t) * step(-0.02, p.y - uOrigin.y);
        gl_PointSize = (aSeed.w > 0.8 && t < 0.35) ? 2.0 : 1.0;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: 'uniform vec3 uColor; varying float vA; void main() { if (vA < 0.3) discard; gl_FragColor = vec4(uColor, 0.9); gNormal = vec4(0.0); }',
  }));
  m.frustumCulled = false;
  return { mesh: m, u };
}
