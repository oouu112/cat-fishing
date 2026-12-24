// 물고기 집: 창가의 작은 어항, 한옥 마당의 연못, 거실의 수족관.
// 방의 배경은 art/ 의 그림이고, 물속과 물고기는 여기서 그린다.
import { byId, topFish, topLength, LOW } from './fish.js';
import { file } from './files.js';
import { TANK } from './tankart.js';
import { artOf, koiPlain } from './koi.js';

export const HOME_W = 452, HOME_H = 184;
const HD = 2;                              // 물고기는 방의 점 하나를 넷으로 나눠 촘촘하게 그린다
const ZOOM = 84 / 52;                      // 큰 화면의 어항은 이만큼 가까이서 본다
/** 그리는 크기 두 가지: small 은 물고기 집 화면, wide 는 호수 대신 띄워 두는 큰 화면 */
const SMALL = { w: 452, h: 184, art: '',
  bowl: { x: 238, y: 107, rx: 64, ry: 59, water: 81, floor: 147, k: 1.25, from: [238, 166], to: [238, 166] },
  tank: { x: 46, y: 28, w: 361, h: 122 },
  pond: { x: 240, y: 137, rx: 139, ry: 29, ex: 14, ey: 8, x0: 84, y0: 98, w: 314, h: 80, lamp: [388, 120, 74], nest: [135, 146] } };
const WIDE = { w: 640, h: 360, art: '-wide',
  bowl: { x: 339, y: 224, rx: 82, ry: 76, water: 190, floor: 275, k: ZOOM, from: [226, 92], to: [320, 180] },
  tank: { x: 59, y: 63, w: 526, h: 204 },
  pond: { x: 318, y: 223, rx: 204, ry: 50, ex: 26, ey: 14, x0: 80, y0: 152, w: 496, h: 142, lamp: [582, 200, 112], nest: [161, 240] } };
/** seats 넣을 수 있는 마릿수, max 들어갈 수 있는 종의 최대 몸길이(cm) */
export const HOMES = {
  bowl: { name: '작은 어항', seats: 5, max: 17 },
  yard: { name: '마당 연못', seats: 12, max: 120 },
  tank: { name: '거실 수족관', seats: 16, max: 9999 },
};
/** 마당 연못에는 비단잉어만 산다. 금붕어는 한 마리 한 마리가 식구라서 종으로는 넣지 않는다 (breed.js) */
export const fitsHome = (kind, sp) => kind !== 'yard' && sp.id !== 'goldfish' && sp.size[1] <= HOMES[kind].max;

/** 마당 연못에서의 몸길이(px): 다 자라도 작고 앙증맞게, 갓 깬 새끼는 그 반쯤으로 */
const yardLength = (cm) => 6 + 17 * (1 - Math.exp(-cm / 36));
const LOOK = { dawn: 'dusk', day: 'day', dusk: 'dusk', night: 'night' };
const HIGH = new Set('songsari gangjunchi binge euneo whitecloud guppy zebradanio swordtail flyingfish damsel mahi sailfish'.split(' '));
const LONG = new Set('jangeo imugi galchi gomchi'.split(' ')), STIFF = new Set('boxfish porcupine sunfish manta bluespot'.split(' ')), UPRIGHT = new Set('seahorse seadragon'.split(' '));      // 온몸으로 굽이치는 것, 몸이 뻣뻣한 것, 서서 헤엄치는 것
const ease = (k) => k * k * (3 - 2 * k), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a, b) => a + Math.random() * (b - a), TAU = Math.PI * 2;
const hash = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), s = (t) => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
/** 색 띠에서 하나를 고른다. 색과 색 사이는 엇갈린 점으로 이어진다 */
const ramp = (list, k, x, y) => list[clamp(Math.floor(k * (list.length - 1) + (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16), 0, list.length - 1)];
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
/** 점마다 색을 정해 그림 한 장을 만든다. f(x, y) → [r, g, b, a] 또는 null */
function paint(w, h, f) { const [c, g] = sheet(w, h), im = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = f(x, y); if (q) im.data.set([q[0], q[1], q[2], q[3] ?? 255], (y * w + x) * 4); } g.putImageData(im, 0, 0); return c; }
const image = (src) => { const im = new Image(); im.src = src; return im; };
const ready = (im) => im.complete && im.naturalWidth > 0;

const ART = {};
const room = (kind, look, L) => (ART[kind + L.art + look] ||= image(file(`art/${kind}${L.art}-${look}.png`)));
const SPRITE = {};
/** 자란 만큼 다른 크기의 그림으로 헤엄친다 */
const swimArt = (sp, cm) => (sp.genes.f ? (cm >= 10 ? 'old' : cm >= 6.5 ? 'teen' : 'baby') : cm < 40 ? 'mini' : 'mid');
/** 헤엄치는 모습 여덟 장: 꼬리로 갈수록 크게 물결친다. strong 1 힘차게 0 살살, tilt 1 머리를 들고 -1 숙이고 */
function strokes({ id, sp, art }, strong = 1, tilt = 0) {
  if (art) id = art + sp.id;
  const key = strong * 3 + tilt + 1;
  if (SPRITE[id]?.sets[key]) return SPRITE[id].sets[key];
  const worn = art && !SPRITE[id] ? koiPlain(sp.genes, art) : null;
  if (art && !SPRITE[id]) { if (!worn) return null; const old = Object.keys(SPRITE).filter((k) => k.includes(':')); if (old.length > 60) delete SPRITE[old[0]]; }      // 떠난 비단잉어와 금붕어의 그림은 버린다
  const s = (SPRITE[id] ||= { im: worn || image(file(`art/tank/${id}.webp`)), sets: [] });
  if (!art && !ready(s.im)) return null;
  const [w, h] = art ? artOf(sp.genes, art) : TANK[id], amp = Math.max(1, w * 0.045) * (strong ? 1 : 0.45) * (UPRIGHT.has(id) ? 0 : STIFF.has(id) ? 0.4 : 1), long = LONG.has(id), lean = UPRIGHT.has(id) ? 0 : tilt * 0.085, room = 4 + Math.ceil((w / 2) * Math.abs(lean));
  return (s.sets[key] = Array.from({ length: 8 }, (_, i) => {
    const [c, g] = sheet(w, h + room * 2);
    for (let x = 0; x < w; x++) { const k = 1 - x / w; g.drawImage(s.im, x, 0, 1, h, x, room + Math.round(Math.sin((i / 8) * TAU - k * (long ? 6 : 3.2)) * amp * (long ? 0.4 + k * 0.7 : k * k * 1.4) + (w / 2 - x) * lean), 1, h); }
    return c;
  }));
}

// ---------------------------------------------------------------- 작은 어항
const GLASS = { day: ['#b7e3e4', '#9ad4da', '#7ec3cf', '#66b0c1', '#519db1', '#418a9f'], dusk: ['#a3cdc4', '#83b9b6', '#66a2a6', '#4f8b95', '#3e7584', '#305f70'], night: ['#8fc2cc', '#6fa9ba', '#558fa6', '#427891', '#33617b', '#274c64'] };
const PEBBLES = ['#e9dcc0', '#cdbb98', '#f4eee0', '#b79f7e', '#e7a9a0', '#8fb7c0'].map(rgb);
/** 유리와 물, 자갈. 모양은 본디 크기(GLASSWARE)로 정해 두고, from 이 to 에 오도록 k 배로 늘린다 */
const GLASSWARE = { x: 238, y: 119, rx: 51, ry: 47, water: 98, floor: 151 };
function bowlLayers(look, L) {
  const { x: cx, y: cy, rx, ry, water, floor } = GLASSWARE, { k, from, to } = L.bowl, near = (f) => paint(L.w, L.h, (px, py) => f((px + 0.5 - to[0]) / k + from[0], (py + 0.5 - to[1]) / k + from[1], px, py));
  const tones = GLASS[look].map(rgb), dim = look === 'day' ? 1 : 0.82, mul = (c, q) => c.map((v) => v * q);
  const back = near((x, y, px, py) => {
    const u = (x - cx) / rx, v = (y - cy) / ry, r = Math.hypot(u, v);
    if (y >= 163 && Math.hypot((x - cx - 5) / 50, (y - 167) / 5) < 1) return r < 1 ? null : [28, 14, 8, 95];
    if (r >= 1 || y < 76) return null;
    if (y < water) return [235, 248, 250, r > 0.95 ? 120 : 26];
    if (y > floor + (noise(x * 0.22, 3) - 0.5) * 5) { const q = hash(px >> 1, (py >> 1) + 40); return mul(PEBBLES[Math.floor(q * 6)], dim * (0.72 + 0.3 * hash(px, py) - (r > 0.9 ? 0.16 : 0))); }
    return [...ramp(tones, clamp((y - water) / (floor - water) + (r > 0.86 ? 0.2 : 0), 0, 1), px, py), 214];
  });
  const front = near((x, y) => {
    const u = (x - cx) / rx, v = (y - cy) / ry, r = Math.hypot(u, v), a = Math.atan2(v, u), rim = Math.hypot((x - cx) / 25, (y - 76.5) / 3.6);
    if (rim < 1.06 && rim > 0.86) return [240, 252, 252, y >= 76.5 ? 235 : 130];                    // 어항 입구
    if (y < 76 || r > 1.012) return null;
    if (r > 0.972) return [226, 246, 248, y < water ? 130 : 165];
    if (y >= water - 2 && y < water + 2 && r < 0.97) {
      const e = Math.abs(u) / Math.sqrt(1 - ((water - cy) / ry) ** 2);
      if ((y >= water + 1 && e < 0.9) || (y >= water && y < water + 1 && e >= 0.9)) return [240, 253, 252, 210];
      if (y < water - 1 && e < 0.86) return [240, 253, 252, 90];
      return y < water + 1 ? [214, 242, 243, 70] : null;
    }
    if (r > 0.80 && r < 0.88 && a > -2.72 && a < -2.2) return [255, 255, 255, 165];
    if (r > 0.82 && r < 0.86 && a > -2.1 && a < -1.96) return [255, 255, 255, 140];
    if (r > 0.86 && r < 0.91 && a > 0.1 && a < 0.75) return [255, 255, 255, 80];
    return null;
  });
  return [back, front];
}

// ---------------------------------------------------------------- 거실 수족관
const TW = SMALL.tank.w, TH = SMALL.tank.h;           // 꾸밈은 작은 화면의 크기로 정해 두고 늘려 쓴다
const SEA = { day: ['#8fdbe0', '#6cc8d5', '#4fb2c8', '#3a9ab8', '#2b82a5', '#206c90', '#19597b'], night: ['#6cc0d2', '#4aa5bf', '#348aaa', '#267193', '#1c5b7c', '#154866', '#103a54'] };
function tankLayers(look, L) {
  const T = L.tank;
  const tones = SEA[look === 'day' ? 'day' : 'night'].map(rgb), k0 = look === 'day' ? 1 : 0.84, wood = ['#5a3d2c', '#7a5539', '#96704a'].map(rgb), sand = ['#bfa877', '#d6c293', '#e8d9ae', '#a99364'].map(rgb), stone = ['#48606a', '#5d7780', '#76919a', '#8ea8ad'].map(rgb), mul = (c, k) => c.map((v) => v * k);
  const bed = (x) => TH - 13 - Math.round(noise(x * 0.018, 4) * 9 + noise(x * 0.09, 9) * 3);
  return paint(T.w, T.h, (px, py) => {
    const x = (px / T.w) * TW, y = (py / T.h) * TH, deep = y / TH, b = bed(x);
    if (y >= b) { const q = hash(px, py), e = (y - b) / 16; if (hash(px >> 2, (py >> 1) + 5) > 0.93) return mul(stone[2 + ((px >> 2) & 1)], k0); return mul(sand[q > 0.86 ? 3 : q > 0.55 ? 1 : q > 0.25 ? 2 : 0], k0 * (1.02 - e * 0.35)); }
    // 큰 돌과 유목
    for (const [sx, sw, sh, s] of [[262, 38, 46, 3], [304, 26, 30, 8], [68, 24, 22, 15]]) {
      const u = (x - sx) / sw, v = (TH - 8 - y) / sh, edge = 1 + (noise(x * 0.12 + s, y * 0.12) - 0.5) * 0.5;
      if (v > 0 && u * u + v * v < edge * edge * 0.98) { const lit = clamp(0.5 - u * 0.45 + v * 0.35 + (noise(x * 0.3, y * 0.3 + s) - 0.5) * 0.9, 0, 0.999); return mul(stone[Math.floor(lit * 4)], k0 * (lit > 0.7 && noise(x * 0.16, y * 0.2 + s) > 0.55 ? 0.92 : 1)); }
    }
    for (const [x0, y0, x1, y1, w] of [[118, 116, 205, 62, 6], [160, 92, 178, 44, 3.4], [186, 74, 232, 70, 3], [205, 62, 222, 36, 2.6]]) {
      const dx = x1 - x0, dy = y1 - y0, t = clamp(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy), 0, 1), d = Math.hypot(x - x0 - dx * t - Math.sin(t * 7) * 3, y - y0 - dy * t), r = w * (1 - t * 0.45) + (noise(x * 0.25, y * 0.25) - 0.5) * 1.8;
      if (d < r) { const lit = (y0 + dy * t - y) / r; return mul(wood[lit > 0.25 ? 2 : lit > -0.4 ? 1 : 0], k0 * (0.9 + 0.2 * noise(x * 0.5, y * 0.12))); }
    }
    const far = noise(x * 0.024 + 9, 2) * 34 + noise(x * 0.11, 7) * 9, c = ramp(tones, clamp(deep * 0.95 + Math.abs(x / TW - 0.5) * 0.18, 0, 1), px, py);
    return TH - y < 16 + far ? c.map((v, i) => v * 0.86 + [16, 44, 52][i] * 0.14) : c;       // 멀리 흐릿한 바위
  });
}
const PLANTS = (() => { // 물풀: 뒤(0)와 앞(1)
  const r = (() => { let s = 5; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })(), list = [];
  const bunch = (x, n, h, wide, tones, layer, w = 1) => { for (let i = 0; i < n; i++) list.push({ x: x + (r() - 0.5) * wide, y: TH - 9 - r() * 4, h: h * (0.55 + r() * 0.5), p: r() * 6, w, c: tones[Math.floor(r() * tones.length)], layer }); };
  bunch(28, 17, 92, 34, ['#3f8f54', '#4fa45c', '#357a4b', '#69b765'], 0, 2); bunch(344, 14, 84, 26, ['#3f8f54', '#4fa45c', '#357a4b'], 0, 2); bunch(222, 9, 60, 20, ['#a8503f', '#c4654a', '#8a3f38'], 0, 2); bunch(100, 9, 40, 22, ['#6fbf6a', '#8ed07a', '#57a85e'], 0);
  bunch(150, 16, 15, 34, ['#7cc46c', '#93d57e', '#5fae5d'], 1); bunch(306, 20, 17, 44, ['#7cc46c', '#93d57e', '#5fae5d'], 1); bunch(8, 9, 34, 14, ['#57a85e', '#6fbf6a'], 1, 2);
  return list;
})();
function drawPlants(g, list, t, T) {
  const kx = T.w / TW, ky = T.h / TH;
  for (const p of list) {
    g.fillStyle = p.c;
    const h = p.h * ky, w = p.w > 1 && ky > 1.3 ? 3 : p.w;
    for (let j = 0; j < h; j += 2) { const k = j / h, x = T.x + p.x * kx + Math.sin(t * 0.8 + p.p + k * 2.4) * k * k * (2 + h * 0.055); g.fillRect(Math.round(x), Math.round(T.y + p.y * ky - j - 2), k > 0.9 ? 1 : k > 0.6 ? Math.min(w, 2) : w, 2); }
  }
}

// ---------------------------------------------------------------- 마당 연못
const POOL = { day: ['#a9ad87', '#87a88c', '#659b8f', '#4a8a88', '#3a7a7e', '#306c73'], dusk: ['#8d8464', '#75806c', '#5d766f', '#47686a', '#385a60', '#2d4c55'], night: ['#4b6470', '#3b586a', '#2d4b61', '#234057', '#1b354b', '#152b3f'] };
const waterOf = (look) => parseInt(POOL[look][3].slice(1), 16);
function pondLayer(look, L) {
  const P = L.pond;
  const tones = POOL[look].map(rgb), stone = { day: '#b9b7a4', dusk: '#94886e', night: '#5a7386' }[look], s = rgb(stone);
  return paint(P.w, P.h, (x, y) => {
    const r = Math.hypot((x + P.x0 - P.x) / (P.rx + P.ex), (y + P.y0 - P.y) / (P.ry + P.ey)), k = clamp((1.08 - r) * 1.25 + (noise(x * 0.07, y * 0.13) - 0.5) * 0.35, 0, 1), c = ramp(tones, k, x, y), q = noise(x * 0.3, y * 0.52 + 20);
    return q > 0.72 && k < 0.8 ? c.map((v, i) => v + (s[i] - v) * 0.42 * (1 - k * 0.8)) : c;
  });
}
/** 바닥에 어른거리는 빛 그물 여덟 장 */
const nets = {};
const netAt = (i, P) => (nets[P.w + '_' + i] ||= paint(P.w / 2, P.h / 2, (x, y) => { let a = 9, b = 9; const px = x / 11, py = y / 5.5; for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) { const cx = Math.floor(px) + k, cy = Math.floor(py) + j, h = hash(cx, cy + 90) * TAU, d = Math.hypot(cx + 0.5 + Math.cos(h + (i / 8) * TAU) * 0.36 - px, cy + 0.5 + Math.sin(h * 1.7 + (i / 8) * TAU) * 0.36 - py); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a < 0.1 ? [255, 255, 230, 255] : null; }));

/** wide 를 주면 호수 대신 띄워 두는 큰 화면(640×360)으로 만든다 */
export function createHome(canvas, wide = false) {
  const L = wide ? WIDE : SMALL, W = L.w, H = L.h, BOWL = L.bowl, T = L.tank, POND = L.pond, sand = 13 * (T.h / TH);
  canvas.width = W * HD;
  canvas.height = H * HD;
  const g = canvas.getContext('2d'), layers = {};
  g.imageSmoothingEnabled = false;
  g.scale(HD, HD);                         // 방과 물은 지금까지처럼 방의 점으로 그린다
  let kind = 'bowl', fish = [], bits = [], food = [], label = null, t = 0, eggs = [], pick = null, love = 4;
  const layer = (name, look, make) => (layers[name + look] ||= make(look, L));
  /** 헤엄칠 수 있는 범위 [왼쪽, 오른쪽, 위, 아래] (f 의 몸이 벽에 닿지 않게) */
  function range(f, y = f.y) {
    const w = f.w / 2, h = f.h / 2;
    if (kind === 'tank') return [T.x + 6 + w, T.x + T.w - 6 - w, T.y + 9 + h, T.y + T.h - sand - h];
    const top = BOWL.water + 4 * BOWL.k + h, low = BOWL.floor - 1 - h, k = Math.min(1, Math.max(Math.abs(y - h - BOWL.y), Math.abs(y + h - BOWL.y)) / BOWL.ry), a = Math.max(3, BOWL.rx * 0.93 * Math.sqrt(1 - k * k) - w);
    return [BOWL.x - a, BOWL.x + a, top, Math.max(top, low)];
  }
  /** 다음 갈 곳: 대개 가던 쪽으로 조금 더, 가끔 돌아선다. 다른 물고기와 겹치지 않는 쪽을 고른다 */
  function aim(f, far = false) {
    f.t = rnd(8, 20);
    let best = -1;
    for (let i = 0; i < 6; i++) {
      let x, y;
      if (kind === 'yard') { const a = rnd(0, TAU), r = Math.sqrt(Math.random()) * 0.92; x = POND.x + Math.cos(a) * r * POND.rx; y = POND.y + Math.sin(a) * r * POND.ry; }
      else {
        const [, , top, low] = range(f, BOWL.y + 6), deep = LOW.has(f.id), q = deep ? rnd(0.86, 1.05) : HIGH.has(f.id) ? rnd(0, 0.32) : rnd(0.04, 0.95), at = top + (low - top) * q;
        y = clamp(far || deep ? at : f.y + clamp(at - f.y, -rnd(4, 26), rnd(4, 26)), top, low);
        const [l, r] = range(f, y), way = Math.random() < 0.24 ? -f.dir : f.dir;
        x = far ? rnd(l, r) : f.x + way * rnd(0.22, 0.7) * (deep ? 0.5 : 1) * (r - l);
        if (x > r) x = f.dir > 0 && r - f.x > 26 ? r : f.x - rnd(0.2, 0.6) * (r - l);          // 벽에 다다르면 돌아선다
        else if (x < l) x = f.dir < 0 && f.x - l > 26 ? l : f.x + rnd(0.2, 0.6) * (r - l);
        x = clamp(x, l, r);
      }
      let room = 1e6;
      for (const o of fish) if (o !== f) room = Math.min(room, Math.hypot(x - o.tx, (y - o.ty) * 1.8), Math.hypot(x - o.x, (y - o.y) * 1.8) * 1.2);
      if (room > best) { best = room; f.tx = x; f.ty = y; }
    }
  }
  function born(e, i) {
    const sp = e.sp || byId[e.id], q = clamp((e.cm - sp.size[0]) / (sp.size[1] - sp.size[0]), 0, 1), art = sp.koi ? swimArt(sp, e.cm) : '', [w, h] = (art ? artOf(sp.genes, art) : TANK[e.id]).map((v) => v / HD);
    const f = { id: e.id, sp, art, cm: e.cm, w, h, len: sp.koi ? yardLength(e.cm) : topLength(sp, q) * 0.86, dir: Math.random() < 0.5 ? -1 : 1, turn: 0, v: 0, head: rnd(0, TAU), bend: 0, phase: rnd(0, 8), z: hash(i, e.id.length), t: 0, x: 0, y: 0, tx: 0, ty: 0, vy: 0, rest: false, push: 0, kick: rnd(0, 2), work: 0.2, tilt: 0 };
    const big = clamp((kind === 'yard' ? f.len : w) / 90, 0.1, 1.2);
    f.speed = 4.6 + 4.4 * Math.sqrt(big);                  // 느긋하게 갈 때의 빠르기(px/초). 큰 물고기는 몸집에 견주면 더 느리다
    f.beat = 1.55 - 0.7 * Math.min(1, big);                // 힘주어 저을 때 꼬리를 1초에 몇 번 젓는가
    f.slow = 1.05 + 0.75 * big;                            // 돌아서는 데 걸리는 시간(초)
    aim(f, true);
    f.x = f.tx;                                            // 처음에는 흩어진 채로 시작한다
    f.y = f.ty;
    aim(f);
    if (Math.random() < 0.45) { f.rest = true; f.t = rnd(1, 9); }
    return f;
  }
  const nose = (f) => (kind === 'yard' ? [f.x + (Math.cos(f.head) * f.len) / 2, f.y + (Math.sin(f.head) * f.len * 0.62) / 2] : [f.x + f.dir * f.w * 0.46, f.y]);

  /** 한 번 힘주어 젓고 한동안 미끄러진다. go 가고 싶은 빠르기. 돌려주는 값은 지금 몸에 들어간 힘 0~1 */
  function glide(f, go, dt) {
    if ((f.kick -= dt) < 0 && go > 0.5) { f.push = rnd(0.45, 0.8); f.kick = rnd(1.7, 3.4) * (0.75 + f.slow * 0.3); }
    if (f.push > 0) { f.push -= dt; f.v += (go * 1.3 - f.v) * Math.min(1, dt * 1.9); } else f.v -= f.v * Math.min(1, dt * (go > 0.5 ? 0.34 : 0.9));
    f.work += ((f.push > 0 ? 1 : 0.12 + 0.38 * Math.min(1, f.v / f.speed)) - f.work) * Math.min(1, dt * 2.6);
  }
  function step(f, dt) {
    f.t -= dt;
    let best = null, near = 1e9;
    for (const p of food) { const [nx, ny] = nose(f), d = Math.hypot(p.x - nx, p.y - ny); if (d < near && d < 170) { near = d; best = p; } }
    if (best) {
      f.rest = false;
      f.tx = kind === 'yard' ? best.x : best.x - f.dir * f.w * 0.4;
      f.ty = best.y;
      if (near < 4.5) { food.splice(food.indexOf(best), 1); const [nx, ny] = nose(f); bits.push({ k: 'heart', x: nx, y: ny - 5, t: 0, life: 1.3 }); f.t = 0.8; }
    } else if (f.rest) { if (f.t < 0) { f.rest = false; aim(f); } }
    else if (f.t < 0 || Math.hypot(f.tx - f.x, f.ty - f.y) < 7) { // 다 왔으면 쉬거나 더 간다. 바닥에 사는 물고기는 오래 쉰다
      if (Math.random() < (LOW.has(f.id) ? 0.85 : 0.5)) { f.rest = true; f.t = rnd(4, 12) * (LOW.has(f.id) ? 2 : 1); } else aim(f);
    }
    const eager = best ? 2.5 : 1;
    if (kind === 'yard') {
      const want = Math.atan2((f.ty - f.y) / 0.62, f.tx - f.x), far = Math.hypot(f.tx - f.x, f.ty - f.y), turn = f.rest ? 0 : Math.atan2(Math.sin(want - f.head), Math.cos(want - f.head)), most = (0.35 + 0.045 * f.v) * eager * dt, dh = clamp(turn * dt * 1.6, -most, most);
      f.head += dh;
      f.bend += (clamp((-dh / Math.max(dt, 1e-4)) * 0.8, -0.8, 0.8) - f.bend) * Math.min(1, dt * 2.5);
      glide(f, f.rest ? 0 : Math.min(f.speed * eager, 2 + far * 0.7) * (0.45 + 0.55 * Math.max(0, Math.cos(turn))), dt);
      f.phase += dt * (0.9 + 5.4 * f.beat * f.work * (best ? 1.4 : 1) * 0.62);
      f.x += Math.cos(f.head) * f.v * dt;
      f.y += Math.sin(f.head) * f.v * 0.62 * dt;
      const r = Math.hypot((f.x - POND.x) / POND.rx, (f.y - POND.y) / POND.ry);
      if (r > 1) { f.x = POND.x + (f.x - POND.x) / r; f.y = POND.y + (f.y - POND.y) / r; if (!best && !f.rest) aim(f); }
      return;
    }
    const dx = f.tx - f.x, face = !f.rest && Math.abs(dx) > 9 ? Math.sign(dx) : f.dir;
    if (face !== f.dir || f.turn > 0.5) { f.turn += (dt / f.slow) * (best ? 1.7 : 1); if (f.turn >= 1) { f.dir = -f.dir; f.turn = 0; } } else f.turn = Math.max(0, f.turn - dt / f.slow);
    const round = Math.cos(ease(f.turn) * Math.PI);                                                  // 1 가던 쪽 → 0 정면 → -1 반대쪽
    glide(f, f.rest ? 0 : f.turn > 0 ? f.speed * 0.5 : Math.min(f.speed * eager, 1.5 + Math.abs(dx) * 0.6), dt);
    f.phase += dt * 8 * (0.16 + f.beat * f.work * (best ? 1.35 : 0.8));
    f.x += f.dir * round * f.v * dt;
    const most = 0.9 + 0.42 * f.v * (best ? 1.6 : 1);
    f.vy += (clamp((f.ty - f.y) * 0.45, -most, most) * (f.rest ? 0.25 : 1) - f.vy) * Math.min(1, dt * 1.3);
    if (!LOW.has(f.id)) for (const o of fish) if (o !== f) { // 겹치면 위아래로 슬며시 비켜 간다
      const near = 1 - Math.abs(o.x - f.x) / ((o.w + f.w) * 0.46), gap = (f.y - o.y) / ((o.h + f.h) * 0.62);
      if (near > 0 && Math.abs(gap) < 1) f.vy += (gap < 0 || (gap === 0 && f.z < o.z) ? -1 : 1) * near * (1 - Math.abs(gap)) * dt * 9;
    }
    f.y += f.vy * dt;
    const steep = f.vy / Math.max(3, f.v);
    f.tilt = f.turn > 0 || Math.abs(steep) < 0.2 ? 0 : Math.abs(steep) > 0.32 ? -Math.sign(steep) : f.tilt;
    const [l, r, top, low] = range(f);
    f.x = clamp(f.x, l, r);
    f.y = clamp(f.y, top, low);
  }

  function drawFish(f, look) {
    if (kind === 'yard') {
      const pose = [Math.round(f.head * 12), Math.floor(f.phase * 1.6), Math.round(f.bend * 8), look].join();
      if (f.pose !== pose) { f.pose = pose; f.runs = topFish(f.sp, f.len * HD, Math.round(f.head * 12) / 12, Math.floor(f.phase * 1.6) / 1.6, Math.round(f.bend * 8) / 8, look === 'night' ? 0.34 : 0.1, waterOf(look), f.runs || []); }
      const x = Math.round(f.x * HD) / HD, y = Math.round(f.y * HD) / HD, q = f.runs, dx = f.len > 14 ? 2 : 1, dy = f.len > 14 ? 4 : 3;      // 바닥에 지는 그림자
      g.fillStyle = 'rgba(10,30,36,.26)';
      for (let i = 0; i < q.length; i += 4) g.fillRect(x + q[i] / HD + dx, y + q[i + 1] / HD + dy, q[i + 2] / HD, 1 / HD);
      for (let i = 0; i < q.length; i += 4) { g.fillStyle = '#' + q[i + 3].toString(16).padStart(6, '0'); g.fillRect(x + q[i] / HD, y + q[i + 1] / HD, q[i + 2] / HD, 1 / HD); }
      return;
    }
    f.hard = f.work > (f.hard ? 0.34 : 0.5) ? 1 : 0;
    const s = strokes(f, f.hard, f.tilt);
    if (!s) return;
    const pic = s[Math.floor(f.phase) & 7], k = f.dir * Math.cos(ease(f.turn) * Math.PI), w = Math.max(3, Math.round(f.w * HD * Math.max(0.2, Math.abs(k))) / HD), bob = LOW.has(f.id) ? 0 : Math.sin(t * 0.55 + f.z * 9) * 0.9;      // 가만히 있어도 물결에 살짝 오르내린다
    g.save();
    g.translate(Math.round(f.x * HD) / HD, Math.round((f.y + bob) * HD) / HD);
    if (k < 0) g.scale(-1, 1);
    g.drawImage(pic, -Math.round((w * HD) / 2) / HD, -(pic.height >> 1) / HD, w, pic.height / HD);
    g.restore();
  }
  function glow(f) {
    if (!f.sp.glow) return;
    const r = f.w * 0.75, q = g.createRadialGradient(f.x, f.y, 2, f.x, f.y, r);
    q.addColorStop(0, f.sp.glow + (f.sp.koi ? '24' : '55')); q.addColorStop(1, f.sp.glow + '00');
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(f.x - r, f.y - r, r * 2, r * 2); g.restore();
  }


  let couple = [];
  /** 알이 놓인 자리: 연못에서는 연잎 위, 어항에서는 물풀 밑 */
  const eggAt = (i) => (kind === 'yard' ? [POND.nest[0] + i * 11, POND.nest[1]] : [BOWL.x + (-13 + i * 8) * BOWL.k, BOWL.floor - 2 * BOWL.k]);
  /** 어항 바닥의 작고 말간 알. 깨어날 때가 되면 빛나며 흔들린다 */
  function drawRoe(look) {
    const dim = look === 'day' ? 1 : 0.86, c = (r, a, b) => `rgb(${Math.round(r * dim)},${Math.round(a * dim)},${Math.round(b * dim)})`;
    eggs.forEach((e, i) => {
      const [ex, ey] = eggAt(i), x = Math.round(ex) + (e.ripe ? Math.round(Math.sin(t * 9 + i * 2) * (Math.sin(t * 1.3 + i) > 0.2 ? 1 : 0)) / HD : 0), y = Math.round(ey);
      if (e.ripe) { const q = g.createRadialGradient(x, y, 1, x, y, 10 + Math.sin(t * 4) * 2); q.addColorStop(0, 'rgba(255,232,150,.65)'); q.addColorStop(1, 'rgba(255,232,150,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(x - 12, y - 12, 24, 24); g.restore(); }
      for (let j = -6; j <= 6; j++) { const w = Math.sqrt(Math.max(0, 42 - j * j)); g.fillStyle = j < -3 ? c(255, 226, 170) : j < 2 ? c(255, 186, 104) : c(226, 132, 66); g.fillRect(x - w / 2, y + j / 2, w, 0.5); }
      g.fillStyle = c(116, 48, 36); g.fillRect(x, y, 1.5, 1.5); g.fillRect(x - 0.5, y + 1, 1, 1);
      g.fillStyle = c(255, 250, 234); g.fillRect(x - 1.5, y - 2, 1.5, 1);
    });
  }
  /** 고른 물고기 위에서 까닥이는 화살표 */
  function point(f) { const x = Math.round(f.x * HD) / HD, y = Math.round((f.y - f.h / 2 - 5 + Math.sin(t * 4)) * HD) / HD; g.fillStyle = 'rgba(28,20,24,.75)'; g.fillRect(x - 3.5, y - 1, 7, 1); g.fillRect(x - 2.5, y, 5, 1); g.fillRect(x - 1.5, y + 1, 3, 1.5); g.fillStyle = '#fff4c4'; g.fillRect(x - 3, y - 0.5, 6, 0.5); g.fillRect(x - 2, y, 4, 1); g.fillRect(x - 1, y + 1, 2, 1); }
  /** 연잎 둥지에 놓인 알. 깨어날 때가 되면 빛나며 흔들린다 */
  function drawEggs(look) {
    if (!eggs.length) return;
    const [nx, ny] = POND.nest, dim = look === 'night' ? 0.62 : look === 'day' ? 1 : 0.84, c = (r, a, b) => `rgb(${Math.round(r * dim)},${Math.round(a * dim)},${Math.round(b * dim)})`;
    for (let y = -4; y <= 5; y++) { const a = Math.round((eggs.length * 6 + 6) * Math.sqrt(Math.max(0, 1 - (y / 5.6) ** 2))); g.fillStyle = y > 3 ? c(38, 74, 46) : y < -2 ? c(110, 156, 78) : c(78, 124, 62); g.fillRect(nx + (eggs.length - 1) * 5 - a, ny + 3 + y, a * 2, 1); }
    eggs.forEach((e, i) => {
      const sway = e.ripe ? Math.round(Math.sin(t * 9 + i * 2) * (Math.sin(t * 1.3 + i) > 0.2 ? 1 : 0)) : 0, x = nx + i * 11 + sway, y = ny - 1;
      if (e.ripe) { const q = g.createRadialGradient(x, y, 1, x, y, 13 + Math.sin(t * 4) * 2); q.addColorStop(0, 'rgba(255,226,140,.6)'); q.addColorStop(1, 'rgba(255,226,140,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(x - 16, y - 16, 32, 32); g.restore(); }
      for (const [dy, w] of [[-4, 3], [-3, 5], [-2, 7], [-1, 7], [0, 7], [1, 7], [2, 7], [3, 5], [4, 3]]) { g.fillStyle = dy > 2 ? c(214, 120, 62) : dy < -2 ? c(255, 214, 150) : c(247, 168, 92); g.fillRect(x - (w >> 1), y + dy, w, 1); }
      g.fillStyle = c(120, 52, 36); g.fillRect(x, y, 2, 2); g.fillRect(x - 1, y + 1, 1, 1);
      g.fillStyle = c(255, 246, 224); g.fillRect(x - 2, y - 2, 2, 1); g.fillRect(x - 2, y - 1, 1, 1);
    });
  }

  function clipBowl() { g.beginPath(); g.ellipse(BOWL.x, BOWL.y, BOWL.rx * 0.97, BOWL.ry * 0.97, 0, 0, TAU); g.clip(); }
  function drawBits() {
    for (const p of food) { g.fillStyle = '#7a4a24'; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 2); g.fillStyle = '#c98a4a'; g.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
    for (const b of bits) {
      const k = b.t / b.life, x = Math.round(b.x), y = Math.round(b.y);
      if (b.k === 'heart') { g.globalAlpha = 1 - k * k; g.fillStyle = '#ff7f96'; for (const [a, c, w] of [[-2, 0, 2], [1, 0, 2], [-2, 1, 5], [-1, 2, 3], [0, 3, 1]]) g.fillRect(x + a, Math.round(y - k * 9) + c, w, 1); g.globalAlpha = 1; }
      else if (b.k === 'ring') { g.fillStyle = `rgba(235,250,248,${0.6 * (1 - k)})`; const r = 2 + k * 12; for (let i = 0; i < 24; i++) g.fillRect(Math.round(b.x + Math.cos((i / 24) * TAU) * r), Math.round(b.y + Math.sin((i / 24) * TAU) * r * 0.5), 1, 1); }
      else { g.fillStyle = 'rgba(232,250,252,.85)'; if (b.big) { g.fillRect(x, y - 1, 2, 1); g.fillRect(x, y + 2, 2, 1); g.fillRect(x - 1, y, 1, 2); g.fillRect(x + 2, y, 1, 2); } else g.fillRect(x, y, 1, 1); }
    }
  }
  function bubble(x, y, big) { bits.push({ k: 'bubble', x, y, big, t: 0, life: 20, vy: rnd(12, 22), p: rnd(0, 6) }); }

  return {
    get kind() { return kind; },
    get fish() { return fish; },
    /** 지금 이름이 떠 있는 물고기 */
    get named() { return label?.f || null; },
    /** kind 집, list [{id, cm, sp}], nest 연못 둥지의 알 [{ ripe }], pair 짝을 이룬 물고기의 id 들 */
    set(k, list, nest = [], pair = []) {
      if (k !== kind) { kind = k; fish = []; food = []; bits = []; label = null; }
      const old = new Map(fish.map((f) => [f.id, f]));
      fish = [];
      eggs = nest;
      love = Math.min(love, 4);
      couple = pair;
      for (const [i, e] of list.filter((q) => q.sp?.koi || (byId[q.id] && TANK[q.id])).entries()) fish.push(old.get(e.id) || born(e, i));
      for (const f of fish) { f.cm = list.find((e) => e.id === f.id).cm; if (f.sp.koi) { f.len = yardLength(f.cm); const art = swimArt(f.sp, f.cm); if (art !== f.art) { f.art = art; [f.w, f.h] = artOf(f.sp.genes, art).map((v) => v / HD); } } }
      fish.sort((a, b) => a.z - b.z);
      if (label && !fish.includes(label.f)) label = null;
    },
    /** 누르면 물고기 이름이 뜨고, 물을 누르면 먹이를 뿌린다. 물고기를 눌렀으면 'fish', 먹이면 'food' */
    /** 고른 물고기에 표시를 한다 */
    choose(id) { pick = id; },
    tap(x, y) {
      if (eggs.some((e, i) => { const [ex, ey] = eggAt(i); return e.ripe && Math.hypot(x - ex, y - ey) < 11; })) return 'egg';
      for (let i = fish.length - 1; i >= 0; i--) { const f = fish[i], w = kind === 'yard' ? f.len * 0.45 : f.w * 0.5, h = kind === 'yard' ? f.len * 0.3 : f.h * 0.55; if (Math.abs(x - f.x) < Math.max(8, w) && Math.abs(y - f.y) < Math.max(7, h)) { label = { f, t: 4 }; return 'fish'; } }
      const wet = kind === 'tank' ? x > T.x + 4 && x < T.x + T.w - 4 && y > T.y && y < T.y + T.h : kind === 'bowl' ? Math.hypot((x - BOWL.x) / BOWL.rx, (y - BOWL.y) / BOWL.ry) < 1 : Math.hypot((x - POND.x) / (POND.rx + 8), (y - POND.y) / (POND.ry + 5)) < 1;
      if (!wet || food.length > 14) return '';
      for (let i = 0; i < 5; i++) {
        if (kind === 'yard') { const px = x + rnd(-9, 9), py = y + rnd(-4, 4); food.push({ x: px, y: py, vy: 0, t: 0 }); if (i < 2) bits.push({ k: 'ring', x: px, y: py, t: 0, life: 0.9 }); }
        else food.push({ x: clamp(x + rnd(-8, 8), kind === 'tank' ? T.x + 8 : BOWL.x - 40 * BOWL.k, kind === 'tank' ? T.x + T.w - 8 : BOWL.x + 40 * BOWL.k), y: (kind === 'tank' ? T.y + 5 : BOWL.water + 3) + rnd(0, 5), vy: rnd(5, 9), t: 0 });
      }
      return 'food';
    },
    render(dt, phase) {
      t += dt;
      const look = LOOK[phase] || 'day', bg = room(kind, look, L);
      for (const f of fish) step(f, dt);
      for (let i = food.length - 1; i >= 0; i--) { const p = food[i]; p.t += dt; p.y = Math.min(p.y + p.vy * dt, kind === 'tank' ? T.y + T.h - sand + 1 : kind === 'bowl' ? BOWL.floor : p.y); if (p.t > 16) food.splice(i, 1); }
      for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.t += dt; if (b.k === 'bubble') { b.y -= b.vy * dt; b.x += Math.sin(t * 5 + b.p) * dt * 5; if (b.y < (kind === 'tank' ? T.y + 4 : BOWL.water + 2)) b.t = b.life; } if (b.t >= b.life) bits.splice(i, 1); }
      g.clearRect(0, 0, W, H);
      if (kind === 'bowl') {
        if (ready(bg)) g.drawImage(bg, 0, 0);
        const [back, front] = layer('bowl', look, bowlLayers);
        g.drawImage(back, 0, 0);
        g.save(); clipBowl();
        for (let i = 0; i < 9; i++) { g.fillStyle = ['#3f8f54', '#5fae5d', '#4c9c57'][i % 3]; const x0 = BOWL.x + (i < 6 ? -27 + i * 2.6 : 20 + (i - 6) * 3) * BOWL.k, h = (i < 6 ? 34 : 20) * (0.7 + 0.35 * hash(i, 3)) * BOWL.k; for (let j = 0; j < h; j += 2) { const k = j / h; g.fillRect(Math.round(x0 + Math.sin(t * 0.9 + i + k * 2.4) * k * k * 4), Math.round(BOWL.floor + 2 - j), k > 0.85 ? 1 : wide ? 3 : 2, 2); } }
        drawRoe(look);
        for (const f of fish) { if (f.sp.glow) glow(f); drawFish(f, look); if (f.id === pick) point(f); }
        if ((love -= dt) < 0) { love = rnd(5, 10); for (const f of fish) if (couple.includes(f.id)) bits.push({ k: 'heart', x: f.x, y: f.y - 8, t: 0, life: 1.5 }); }
        drawBits();
        g.restore();
        g.drawImage(front, 0, 0);
        if (fish.length && Math.random() < dt * 0.5) { const f = fish[Math.floor(Math.random() * fish.length)], [nx, ny] = nose(f); bubble(nx, ny - 1, Math.random() < 0.3); }
      } else if (kind === 'tank') {
        g.drawImage(layer('tank', look, tankLayers), T.x, T.y);
        g.save(); g.beginPath(); g.rect(T.x, T.y, T.w, T.h); g.clip();
        const held = Math.floor(t * 9) / 9, back = fish.slice(0, Math.floor(fish.length / 2)), near = fish.slice(back.length);
        drawPlants(g, PLANTS.filter((p) => !p.layer), held, T);
        for (const f of back) drawFish(f, look);
        g.fillStyle = look === 'day' ? 'rgba(58,150,184,.16)' : 'rgba(30,96,130,.18)';
        g.fillRect(T.x, T.y, T.w, T.h - sand - 1);                                        // 뒤쪽 물고기는 물빛에 조금 잠긴다
        g.globalCompositeOperation = 'lighter';
        for (let i = 0; i < Math.round(T.w / 62); i++) { const x = T.x + 24 + i * 62 + Math.sin(t * 0.25 + i * 1.7) * 14, w = 12 + (i % 3) * 7, a = (0.05 + 0.025 * Math.sin(t * 0.6 + i * 2)) * (look === 'day' ? 1 : 0.8); for (let j = 0; j < 6; j++) { g.fillStyle = `rgba(190,240,240,${a * (1 - j / 6)})`; g.fillRect(Math.round(x - j * 6), T.y + Math.round(j * T.h * 0.156), w + j * 3, Math.round(T.h * 0.156)); } }
        g.globalCompositeOperation = 'source-over';
        for (const f of near) { glow(f); drawFish(f, look); }
        drawPlants(g, PLANTS.filter((p) => p.layer), held, T);
        drawBits();
        g.fillStyle = 'rgba(224,250,250,.85)';
        for (let x = 0; x < T.w; x++) g.fillRect(T.x + x, T.y + 2 + Math.round(Math.sin(x * 0.09 + t * 1.3) * 0.8 + Math.sin(x * 0.031 - t * 0.8) * 0.8), 1, 1);
        g.fillStyle = 'rgba(214,246,248,.22)'; g.fillRect(T.x, T.y, T.w, 3);
        g.fillStyle = 'rgba(255,255,255,.055)';
        for (let y = 0; y < T.h; y++) { g.fillRect(T.x + Math.round(T.w * 0.81 - y * 0.6), T.y + y, 26, 1); g.fillRect(T.x + Math.round(T.w * 0.81 - y * 0.6) + 38, T.y + y, 7, 1); }
        g.restore();
        if (Math.random() < dt * 7) bubble(T.x + T.w * 0.68 + rnd(-2, 2), T.y + T.h - sand - 5, Math.random() < 0.35);
        if (ready(bg)) g.drawImage(bg, 0, 0);
      } else {
        g.drawImage(layer('yard', look, pondLayer), POND.x0, POND.y0);
        g.save(); g.globalAlpha = { day: 0.17, dusk: 0.12, night: 0.05 }[look]; g.drawImage(netAt(Math.floor(t * 3.2) & 7, POND), POND.x0, POND.y0, POND.w, POND.h); g.restore();
        for (const f of fish.slice().sort((a, b) => a.y - b.y)) {
          if (f.id === pick) { g.fillStyle = 'rgba(255,244,196,.85)'; for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU + t * 0.6; if (i % 5 < 3) g.fillRect(Math.round(f.x + Math.cos(a) * f.len * 0.62), Math.round(f.y + Math.sin(a) * f.len * 0.4), 1, 1); } }
          glow({ ...f, w: f.len }); drawFish(f, look);
        }
        if ((love -= dt) < 0) { love = rnd(5, 10); for (const f of fish) if (couple.includes(f.id)) bits.push({ k: 'heart', x: f.x, y: f.y - 8, t: 0, life: 1.5 }); }
        drawEggs(look);
        drawBits();
        g.fillStyle = look === 'night' ? 'rgba(170,196,255,.5)' : 'rgba(255,255,255,.42)';                // 수면의 반짝임
        for (let i = 0; i < (wide ? 48 : 26); i++) { const k = Math.sin(t * (0.6 + hash(i, 1)) + i * 2.4); if (k > 0.72) g.fillRect(Math.round(POND.x0 + 12 + hash(i, 2) * (POND.w - 24)), Math.round(POND.y0 + 8 + hash(i, 3) * (POND.h - 16)), 2 + Math.round(k * 2), 1); }
        if (look === 'night') { const [lx, ly, lr] = POND.lamp, q = g.createRadialGradient(lx, ly, 4, lx, ly, lr); q.addColorStop(0, 'rgba(255,176,90,.30)'); q.addColorStop(1, 'rgba(255,176,90,0)'); g.fillStyle = q; g.fillRect(POND.x0, POND.y0, POND.w, POND.h); }
        if (ready(bg)) g.drawImage(bg, 0, 0);
      }
      if (label && (label.t -= dt) < 0) label = null;
      return label && { name: label.f.sp.name, cm: label.f.cm, x: label.f.x, y: label.f.y - (kind === 'yard' ? label.f.len * 0.3 : label.f.h / 2) - 4 };
    },
  };
}
