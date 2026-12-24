// 수면 아래로 비치는 것들: 바닥, 돌, 물풀, 물고기.
// 바닥은 미리 구워 둔 그림(art/bed-*.png)이고, 물풀과 물고기는 여기서 점으로 찍는다. 빛은 물의 셰이더(GLSL)가 함께 계산한다.
// 따로 그리는 화면이 없어서 켤 때도, 켜 두는 동안에도 가볍다.
import * as THREE from 'three';
import { file } from './files.js';
import { topFish } from './fish.js';
import { VIEW_W as W, VIEW_H as H, DOCK, project, unproject } from './lake.js';
import { HOLES, cracked, depthAt, look, place } from './place.js';

const DEEP = 178, TOP = H - DEEP - 12, ROWS = H - TOP, LAMPS = 6, GAPS = 12;                 // DEEP: 화면 아래에서 호수 뒤쪽 끝까지 (px), TOP: 여기부터 아래만 칠한다 (위는 땅에 가려 보이지 않는다)
const SOFT = [[0, 0, 0.17], [-3, 0, 0.09], [3, 0, 0.09], [-6, 1, 0.06], [6, 1, 0.06], [0, -2, 0.09], [0, 2, 0.09], [0, 4, 0.06], [0, -4, 0.05], [2, 2, 0.07], [-2, -2, 0.07]];     // 번진 그림자를 겹쳐 그리는 자리와 짙기
const SHADE = 0x0b2028;         // 아직 정체를 모르는 히든 물고기의 그림자 색
const WEED = [0x2c6a4f, 0x3c8054, 0x579655, 0x7bad5c];
const mix = (a, b, t) => { const f = (s) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t) << s; return f(16) | f(8) | f(0); };
/** 색을 빛의 세기로 (0~1) */
const light = (c) => [16, 8, 0].map((s) => { const v = ((c >> s) & 255) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
/** 0xRRGGBB → 그림 한 점의 값 (불투명) */
const dot = (c) => ((255 << 24) | ((c & 255) << 16) | (c & 0xff00) | (c >> 16)) >>> 0;

/** 화면의 이 자리 물 깊이 0(물가)~1(깊은 곳) */
const depthPx = (sx, sy) => { const [x, z] = unproject(sx, sy); return depthAt(x, z); };
const bedColor = (d) => { const B = look().bed; return B[Math.max(0, Math.min(B.length - 1, Math.floor(d * B.length)))]; };

const TIME = { // 낮 / 노을 / 밤에 물속으로 드는 빛
  day: { amb: [0.62, 0.66, 0.62], sun: 0.62, sunC: [1, 1, 0.88], net: light(0xf2ffd8), netA: 0.085 },
  dusk: { amb: [0.5, 0.45, 0.45], sun: 0.45, sunC: [1, 0.72, 0.5], net: light(0xffdcae), netA: 0.06 },
  night: { amb: [0.36, 0.44, 0.52], sun: 0.2, sunC: [0.6, 0.76, 1], net: light(0xaecbff), netA: 0.025 },
};
const BOUNCE = [0.087, 0.109, 0.11];

/** 물의 셰이더에 넣는 부분. pondAt(점 자리) 가 그 자리의 물속 빛깔을 돌려준다 */
const GLSL = /* glsl */`
uniform sampler2D uBed;      // 위 ${ROWS}줄은 바닥의 색, 아래 ${ROWS}줄은 햇빛을 받는 정도
uniform sampler2D uLife;     // 물풀과 물고기. a: 1 몸, 0.996 빛나는 몸, 그보다 작으면 바닥에 진 그림자
uniform vec3 uPdAmb;
uniform vec3 uPdSun;
uniform vec3 uPdNet;
uniform float uPdNetT;
uniform float uPdShine;     // 먼 물에 하늘과 산이 비치는 정도
uniform int uPdLamps;
uniform vec4 uPdLamp[${LAMPS}];
uniform vec3 uPdGlow[${LAMPS}];
uniform float uPdIce;       // 언 호수인가
uniform int uPdGaps;
uniform vec4 uPdGap[${GAPS}]; // 물이 열린 자리: 화면 x, y, 반지름, 깨진 자리면 다시 언 정도 0~1 (낚시 구멍은 -1)
vec3 pdLin(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c)); }
float pdHash(ivec2 p) {
  uint h = (uint(p.x) * 0x27D4EB2Du) ^ (uint(p.y) * 0x165667B1u);
  h = (h ^ (h >> 15)) * 0x2C1B3C6Du;
  h = (h ^ (h >> 12)) * 0x297A2D39u;
  return float(h ^ (h >> 15)) / 4294967296.0;
}
float pdNoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  ivec2 c = ivec2(i);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(pdHash(c), pdHash(c + ivec2(1, 0)), f.x), mix(pdHash(c + ivec2(0, 1)), pdHash(c + ivec2(1, 1)), f.x), f.y);
}
vec2 pdWarp(vec2 p) { return p / vec2(30.0, 11.0) + (vec2(pdNoise(p / vec2(81.0, 29.7)), pdNoise(p / vec2(81.0, 29.7) + 19.7)) - 0.5) * 0.7; }
// 바닥에 어른거리는 빛 그물: 천천히 도는 점들 사이의 경계선과 매듭
float pdNet(vec2 p) {
  vec2 hs = vec2(${(W / 2).toFixed(1)}, ${(DEEP / 2).toFixed(1)}), dd = hs - abs(p + 0.5 - vec2(${(W / 2).toFixed(1)}, ${(H - DEEP / 2).toFixed(1)}));
  float rim = min(dd.x, dd.y) / (0.25 * hs.y);
  if (rim <= 0.0) return 0.0;
  vec2 a = pdWarp(p), b = pdWarp(p + vec2(1.0, 0.0)), c = pdWarp(p + vec2(0.0, 1.0));
  ivec2 at = ivec2(floor(a));
  vec3 f1 = vec3(9.0), f2 = f1, f3 = f1;
  for (int k = 0; k < 9; k++) {
    ivec2 q = at + ivec2(k % 3 - 1, k / 3 - 1);
    float h1 = pdHash(q + ivec2(93, 0)), h2 = pdHash(q + ivec2(0, 8012)), g = 6.2831853 * (uPdNetT + h1);
    vec2 s = vec2(q) + 0.5 + 0.22 * vec2(h1 - 0.5, h2 - 0.5) + 0.3 * vec2(cos(g), sin(g + 6.2831853 * h2));
    vec3 d = vec3(length(s - a), length(s - b), length(s - c)), r = max(f1, d), t = max(f2, r);
    f1 = min(f1, d);
    f2 = min(f2, r);
    f3 = min(f3, t);
  }
  vec3 F = f2 - f1, K = f3 - f1;
  bool knot = K.x < 1.1 * max(length(vec2(K.y - K.x, K.z - K.x)), 1.0e-4);
  if (!knot && (F.x >= 0.5 * max(length(vec2(F.y - F.x, F.z - F.x)), 1.0e-4) || pdNoise(p / vec2(39.0, 14.3) + vec2(9.3, 5.0)) < 0.3)) return 0.0;
  if (rim < 0.999 && rim <= pdNoise(p / vec2(18.0, 6.6) + 31.7)) return 0.0;
  return knot ? 1.0 : 0.55;
}
vec3 pdLampAt(vec2 p) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${LAMPS}; i++) {
    if (i >= uPdLamps) break;
    float d = distance(uPdLamp[i].xy, p);
    if (d >= uPdLamp[i].w) continue;
    float u = exp(-d / uPdLamp[i].z);
    sum += uPdGlow[i] * (u >= 0.635 ? 3.3 : u >= 0.32 ? mix(1.26, 3.3, (u - 0.32) / 0.315) : u >= 0.15 ? mix(0.45, 1.26, (u - 0.15) / 0.17) : 0.45 * clamp((u - 0.06) / 0.09, 0.0, 1.0));
  }
  return sum;
}
vec3 pondAt(ivec2 f) {
  ivec2 q = ivec2(clamp(f.x, 0, ${W - 1}), clamp(${H - 1} - f.y, ${TOP}, ${H - 1})), r = q - ivec2(0, ${TOP});
  vec4 life = texelFetch(uLife, r, 0);
  vec3 bed = pdLin(texelFetch(uBed, r, 0).rgb), own = pdLin(life.rgb);
  bool body = life.a > 0.99;
  float sun = body ? 0.8 : texelFetch(uBed, r + ivec2(0, ${ROWS}), 0).r * 2.0;
  vec3 c = (body ? own : bed) * (uPdAmb + uPdSun * sun + pdLampAt(vec2(q) + 0.5));
  c /= max(1.0, max(c.r, max(c.g, c.b)));
  if (!body) c = mix(c, own, life.a);
  else if (life.a < 0.998) c += own * 0.62;
  if (uPdNet.g > 0.0005) c += uPdNet * pdNet(vec2(q));
  return mix(c, 0.6 + 0.4 * (1.0 - exp((0.6 - c) / 0.4)), step(vec3(0.6), c));      // 아주 밝은 곳은 눌러 준다
}
// 물속 그림 c 위에 얼음을 덮는다. a 는 하늘이 비치지 않는 정도 (눈 1, 맑은 얼음 0)
vec4 pdFrozen(vec3 c, ivec2 f, float t) {
  ivec2 q = ivec2(clamp(f.x, 0, ${W - 1}), clamp(${H - 1} - f.y, ${TOP}, ${H - 1}));
  vec3 m = texelFetch(uBed, q - ivec2(0, ${TOP}) + ivec2(0, ${ROWS * 2}), 0).rgb, lit = uPdAmb + uPdSun * 0.62 + pdLampAt(vec2(q) + 0.5) * 0.7;
  vec2 p = vec2(q) + 0.5;
  float dry = m.g;
  vec3 ice = c * vec3(0.93, 1.02, 1.03) + vec3(0.006, 0.026, 0.032) * lit;               // 맑은 청록빛 얼음
  ice = mix(ice, vec3(0.55, 0.9, 0.96) * lit * 0.72, m.b * 0.6);                       // 얼음 속으로 비스듬히 갈라진 면
  ice = mix(ice, vec3(0.9, 0.98, 1.0) * lit * 0.95, m.r * 0.8);                       // 금과 갇힌 공기방울
  ice = mix(ice, vec3(0.86, 0.92, 1.0) * lit * (0.9 + 0.12 * pdNoise(p / vec2(9.0, 3.0))), m.g);
  for (int i = 0; i < ${GAPS}; i++) {
    if (i >= uPdGaps) break;
    vec4 g = uPdGap[i];
    vec2 d = (p - g.xy) / vec2(g.z, g.z * 0.342);
    float e = length(d);
    if (g.w >= 0.0) e += (pdNoise(p / vec2(11.0, 5.0) + g.xy) - 0.5) * 0.5 + (pdHash(ivec2(floor(p / vec2(6.0, 3.0)))) - 0.5) * 0.16;      // 깨진 자리는 가장자리가 들쭉날쭉하다
    if (e > 1.12) continue;
    if (e > 1.0) { ice = vec3(0.9, 0.97, 1.0) * lit; dry = 0.9; continue; }             // 두꺼운 테두리
    float in2 = length((p - g.xy - vec2(0.0, 3.0)) / vec2(g.z, g.z * 0.342));            // 물은 얼음 두께만큼 아래에 있다
    if (in2 > 1.0 && d.y < 0.0 && g.w < 0.0) { ice = mix(vec3(0.42, 0.86, 0.94), vec3(0.16, 0.56, 0.7), clamp((d.y + 1.0) * 1.4, 0.0, 1.0)) * lit; dry = 0.8; continue; }
    float w = pdNoise(p / vec2(7.0, 2.2) + vec2(t * 0.5, t * 0.3));
    vec3 sea = c * vec3(0.62, 0.72, 0.78) + step(0.7, w) * vec3(0.05, 0.09, 0.1) * lit;
    dry = 0.35;
    if (g.w >= 0.0) { // 떠다니는 얼음 조각이 차츰 다시 붙는다
      vec2 s = p / vec2(13.0, 5.4) + vec2(pdNoise(p / vec2(17.0, 7.0)), pdNoise(p / vec2(17.0, 7.0) + 7.0)) * 0.9;
      ivec2 k = ivec2(floor(s));
      vec2 r = abs(fract(s) - 0.5);
      if (pdHash(k) < 0.3 + g.w * 0.75 && max(r.x, r.y) < 0.4 + 0.1 * g.w) { sea = mix(vec3(0.62, 0.92, 0.98), vec3(0.92, 0.97, 1.0), step(0.0, fract(s).x - 0.42)) * lit * 0.9; dry = 0.8; }
    }
    ice = g.w > 0.0 ? mix(sea, ice, smoothstep(0.7, 1.0, g.w)) : sea;
  }
  ice /= max(1.0, max(ice.r, max(ice.g, ice.b)));
  return vec4(ice, clamp(dry + m.r * 0.4, 0.0, 1.0));
}
`;

/** 바닥 그림. 못 받으면 깊이에 맞춘 밋밋한 바닥으로 대신한다 */
const beds = {};
const bedOf = (id) => (beds[id] ||= new Promise((ok) => {
  const im = new Image();
  im.onload = () => (im.decode ? im.decode().then(() => ok(im), () => ok(im)) : ok(im));
  im.onerror = () => { delete beds[id]; ok(null); };
  im.src = file(`art/bed-${id}.png`);
}));
function plain() {
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = W; c.height = ROWS * 2;
  for (let y = 0; y < ROWS; y += 2) for (let x = 0; x < W; x += 2) { g.fillStyle = '#' + bedColor(depthPx(x, y + TOP)).toString(16).padStart(6, '0'); g.fillRect(x, y, 2, 2); }
  g.fillStyle = '#666'; g.fillRect(0, ROWS, W, ROWS);
  return c;
}

export function createPond() {
  const bytes = new Uint8Array(W * ROWS * 4), px = new Uint32Array(bytes.buffer), life = new THREE.DataTexture(bytes, W, ROWS), bed = new THREE.Texture();
  bed.minFilter = bed.magFilter = THREE.NearestFilter;
  bed.generateMipmaps = bed.flipY = false;
  const U = {
    uBed: { value: bed }, uLife: { value: life }, uPdAmb: { value: new THREE.Vector3() }, uPdSun: { value: new THREE.Vector3() }, uPdNet: { value: new THREE.Vector3() }, uPdNetT: { value: 0 }, uPdShine: { value: 0.42 },
    uPdIce: { value: 0 }, uPdGaps: { value: 0 }, uPdGap: { value: Array.from({ length: GAPS }, () => new THREE.Vector4()) },
    uPdLamps: { value: 0 }, uPdLamp: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4()) }, uPdGlow: { value: Array.from({ length: LAMPS }, () => new THREE.Vector3()) },
  };

  // ---------------------------------------------------------------- 점 찍기
  /** 한 줄을 한 색으로 */
  function run(x, y, n, c) {
    y -= TOP;
    if (y < 0 || y >= ROWS) return;
    if (x < 0) { n += x; x = 0; }
    for (let i = y * W + x, e = i + Math.min(n, W - x); i < e; i++) px[i] = c;
  }
  /** 바닥에 지는 그림자 한 줄. a 짙기 0~1. 겹치면 더 짙어진다 */
  function shade(x, y, n, c, a) {
    y -= TOP;
    if (y < 0 || y >= ROWS) return;
    if (x < 0) { n += x; x = 0; }
    const flat = dot(c) & 0xffffff;
    for (let i = y * W + x, e = i + Math.min(n, W - x); i < e; i++) {
      const v = px[i], A = v >>> 24;
      if (!A) px[i] = (flat | (Math.round(a * 255) << 24)) >>> 0;
      else if (A > 252) px[i] = (mix(v & 0xffffff, flat, a) | (A << 24)) >>> 0;       // 물풀 위
      else { const k = A / 255, all = a + k * (1 - a); px[i] = (((v & 0xffffff) === flat ? flat : mix(v & 0xffffff, flat, a / all)) | (Math.min(250, Math.round(all * 255)) << 24)) >>> 0; }
    }
  }
  let lamps = 0;
  /** 물속에 번지는 불빛 */
  function glow(x, y, color, power, radius) {
    if (lamps >= LAMPS || power <= 0) return;
    U.uPdLamp.value[lamps].set(x, y, radius * 0.33, radius * 1.2);
    U.uPdGlow.value[lamps++].fromArray(color).multiplyScalar(power);
  }

  // ---------------------------------------------------------------- 물풀: 바닥에서 자라 물결을 따라 눕는다
  let weeds = [], sway = [], held = -1;
  function plantWeeds(count) {
    const rand = (() => { let s = 77; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
    weeds = [];
    held = -1;
    for (let k = 0; k < count; k++) {
      let cx = 0, cy = 0, d = 0;
      for (let i = 0; i < 80; i++) { cx = rand() * W; cy = H - DEEP + 8 + rand() * 135; d = depthPx(cx, cy); if (d > 0.14 && d < 0.8) break; }
      for (let i = 0; i < 9; i++) {
        const x = cx + (rand() - 0.5) * 26, y = cy + (rand() - 0.5) * 9, dd = depthPx(x, y);
        if (dd > 0.08) weeds.push({ x, y, h: 5 + rand() * 8, ph: rand() * 6 + x * 0.02, c: dot(mix(WEED[Math.floor(rand() * 4)], bedColor(dd), 0.2 + dd * 0.5)) });
      }
    }
    weeds.sort((a, b) => a.y - b.y);
  }
  /** 물풀이 덮는 점들 [자리, 색, ...]. 1초에 열 번만 새로 구한다 */
  function bend(t) {
    sway = [];
    for (const w of weeds) {
      let ax = 0, ay = 0;
      for (let i = 0; i < 5; i++) {
        const k = i / 4, x = Math.floor(w.x + Math.round(Math.sin(t * 0.9 + w.ph + k * 1.8) * k * 2.4 + k * 3)), y = Math.floor(w.y - w.h * k);
        if (i) { const n = Math.max(Math.abs(x - ax), Math.abs(y - ay), 1); for (let j = i > 1 ? 1 : 0; j <= n; j++) { const qx = Math.round(ax + ((x - ax) * j) / n), qy = Math.round(ay + ((y - ay) * j) / n) - TOP; if (qx >= 0 && qx < W && qy >= 0 && qy < ROWS) sway.push(qy * W + qx, w.c); } }
        ax = x; ay = y;
      }
    }
  }

  const amb = [0, 0, 0], sunC = [0, 0, 0];
  const three = (out, k, dusk, night) => { for (let i = 0; i < 3; i++) { const a = TIME.day[k][i] + (TIME.dusk[k][i] - TIME.day[k][i]) * dusk; out[i] = a + (TIME.night[k][i] - a) * night; } return out; };
  const one = (k, dusk, night) => { const a = TIME.day[k] + (TIME.dusk[k] - TIME.day[k]) * dusk; return a + (TIME.night[k] - a) * night; };
  let coming = Promise.resolve();

  return {
    uniforms: U,
    glsl: GLSL,
    /** 지금 장소(place.js)의 바닥으로 바꾼다. 다 바뀌면 끝나는 약속을 돌려준다 */
    enter() {
      const id = place();
      plantWeeds(look().weeds);
      return (coming = bedOf(id).then((im) => { if (place() !== id) return; bed.image = im || plain(); bed.needsUpdate = true; }));
    },
    get ready() { return coming; },
    /** fish 물고기들, extra 잠깐 지나가는 물고기 떼, giant 물의 주인 { body, fade 0~1, rise 0 깊은 그림자 ~ 1 수면 } */
    render({ t, env, fish, extra = null, giant = null }) {
      const hr = env.hour, night = env.night, clouds = env.cur.clouds;
      const dusk = Math.max(0, 1 - Math.abs(hr - 18.6) / 1.5, 1 - Math.abs(hr - 6.1) / 1.2), dim = 1 - clouds * 0.3;
      U.uPdShine.value = look().shine ? look().shine + 0.1 * dusk * (1 - night) + (look().holes ? 0.16 * night : 0) : 0.42;      // 바다는 노을 때 하늘빛을 더 머금는다
      three(amb, 'amb', dusk, night);
      three(sunC, 'sunC', dusk, night);
      U.uPdAmb.value.set(amb[0] * dim + BOUNCE[0], amb[1] * dim + BOUNCE[1], amb[2] * dim + BOUNCE[2]);
      U.uPdSun.value.fromArray(sunC).multiplyScalar(one('sun', dusk, night) * (1 - clouds * 0.6));
      const netA = one('netA', dusk, night) * (1 - clouds * 0.8);                      // 바닥에 어른거리는 빛 그물
      U.uPdNet.value.fromArray((night > 0.6 ? TIME.night : dusk > 0.5 ? TIME.dusk : TIME.day).net).multiplyScalar(netA > 0.01 ? netA : 0);
      U.uPdNetT.value = (t * 0.09) % 1;
      U.uPdIce.value = look().holes ? 1 : 0;
      if (look().holes) { // 낚시 구멍과, 주인이 깨고 나온 자리
        U.uPdNet.value.multiplyScalar(0.35);
        const all = [...HOLES.map(([x, z, r]) => [x, z, r, -1]), ...cracked].slice(0, GAPS);
        U.uPdGaps.value = all.length;
        all.forEach(([x, z, r, heal], i) => { const [sx, sy] = project(x, 0, z); U.uPdGap.value[i].set(sx, sy, r * 24, heal); });
      }

      lamps = 0;
      px.fill(0);
      if (Math.floor(t * 10) !== held) bend((held = Math.floor(t * 10)) / 10);
      for (let i = 0; i < sway.length; i += 2) px[sway[i]] = sway[i + 1];
      // 그림자를 먼저 다 깔고, 그 위에 물고기를 그린다
      const list = extra ? [...extra, ...fish] : fish;
      for (const f of list) {
        if (f.hidden) continue;
        const [sx, sy] = project(f.x, 0, f.z), x = (f.px = Math.round(sx)), y = (f.py = Math.round(sy)), d = depthAt(f.x, f.z), deep = bedColor(Math.min(1, d + 0.12));
        const murk = 1 - (1 - (f.up ? 0 : 0.02 + 0.13 * f.d)) * f.fade;
        // 자세가 눈에 띄게 달라졌을 때만 새로 그린다
        const pose = [Math.round(f.head * 12), Math.floor(f.swim * 4), Math.round(f.bend * 8), Math.round(murk * 20), deep].join();
        if (f.pose !== pose) { f.pose = pose; f.runs = topFish(f.sp, f.len, Math.round(f.head * 12) / 12, Math.floor(f.swim * 4) / 4, Math.round(f.bend * 8) / 8, murk, deep, f.runs || []); }
        const runs = f.runs, drop = Math.round(2 + 5 * d);
        for (let i = 0; i < runs.length; i += 4) shade(x + runs[i] + 2, y + runs[i + 1] + drop, runs[i + 2], 0x0b2a35, 0.26 * f.fade);
      }
      // 물의 주인: 깊이 있을 때는 번진 그림자, 떠오르면 제 빛깔
      const big = giant && giant.fade > 0.01 ? giant : null, low = big && big.rise > 0.03;
      if (big) {
        const S = big.body.shade, away = Math.round(4 + big.rise * 13);
        for (const [dx, dy, a] of low ? [[-3, away, 0.1], [3, away, 0.1], [0, away - 2, 0.12], [0, away + 2, 0.12]] : SOFT) for (let i = 0; i < S.length; i += 3) shade(S[i] + dx, S[i + 1] + dy, S[i + 2], 0x05141d, a * big.fade);
      }
      for (const f of list) {
        if (f.hidden) continue;
        const { runs, px: x, py: y } = f, lamp = !f.sp.glow ? 0 : f.sp.koi ? 0.3 * night : 1, own = lamp > 0.12 && !f.veil ? 0xfeffffff : 0xffffffff;      // 금빛과 은빛 비단잉어는 밤에만 은은하게 빛난다
        for (let i = 0; i < runs.length; i += 4) run(x + runs[i], y + runs[i + 1], runs[i + 2], (dot(f.veil ? SHADE : runs[i + 3]) & own) >>> 0);
        if (lamp > 0.02) glow(x, y, light(parseInt(f.sp.glow.slice(1), 16)), (f.veil ? 0.22 + 0.12 * Math.sin(t * 1.7) : 0.45 * lamp) * f.fade, f.veil ? 52 : 40);
      }
      if (low) {
        const R = big.body.runs, dark = mix(bedColor(0.95), 0x05141d, 0.6), murk = (1 - big.rise) ** 1.6 * 0.96, seen = new Map();
        for (let i = 0; i < R.length; i += 4) { let c = seen.get(R[i + 3]); if (c === undefined) seen.set(R[i + 3], (c = dot(mix(R[i + 3], dark, murk)))); run(R[i], R[i + 1], R[i + 2], c); }
      } else if (big?.eyes) { const [ex, ey] = big.body.at(0.05); glow(ex, ey, light(0xffb347), (0.16 + 0.2 * night) * big.fade, 20); }
      if (env.lamps > 0.05) { const [lx, ly] = project(DOCK.x + 0.3, 0, DOCK.z + 0.3); glow(lx, ly, light(0xffb35a), 0.52 * env.lamps, 58); }
      U.uPdLamps.value = lamps;
      life.needsUpdate = true;
    },
  };
}
