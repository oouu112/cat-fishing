// 도트 물고기. 뛰어오를 때와 낚아 올릴 때 쓴다. (도감과 카드의 그림은 fishart.js)
// 큰 그림을 줄이거나 돌리지 않는다: 휜 자세와 기울기를 먼저 정하고, 그 모양이 덮는 점마다 정해진 몇 가지 색 가운데 하나를 고른다.
import { curve } from './fish.js';

const num = (h) => parseInt(h.slice(1), 16);
const mix = (a, b, t) => { const f = (s) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t) << s; return f(16) | f(8) | f(0); };
const hash = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); };
const noise = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), s = (t) => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const NAVY = 0x141c30, WARM = 0xfff3cf, SS = 3;
const BODY = 1, FIN = 2, TAIL = 3, PEC = 4;

/** 종류마다 쓰는 색: 어두운 쪽은 푸르게, 밝은 쪽은 따뜻하게 옮겨 간다 */
const PALS = {};
function palette(sp) {
  if (PALS[sp.id]) return PALS[sp.id];
  if (sp.koi) { const f = sp.koi.finC || 0xf6e6de, d = sp.koi.tex[24 * 96 + 50], line = mix(d, NAVY, 0.72); return (PALS[sp.id] = { line, back: d, mid: f, side: 0xffffff, light: 0xfffaf0, belly: 0xffffff, under: 0xe8dcd8, shine: 0xffffff, mark: d, markD: d, fin: f, finD: mix(f, NAVY, 0.3), finL: mix(f, 0xffffff, 0.5) }); }
  const c = Object.fromEntries(Object.entries(sp.col).map(([k, v]) => [k, num(v)])), pale = sp.id === 'moon';
  return (PALS[sp.id] = {
    line: pale ? 0x5a6ea8 : mix(c.back, NAVY, 0.68), back: mix(c.back, NAVY, pale ? 0.05 : 0.18), mid: mix(c.back, c.side, 0.5), side: c.side, light: mix(c.side, WARM, 0.42),
    belly: mix(c.belly, WARM, 0.25), under: mix(c.belly, c.side, 0.55), shine: mix(c.side, 0xffffff, 0.8), mark: c.mark, markD: mix(c.mark, NAVY, 0.3),
    fin: c.fin, finD: mix(c.fin, NAVY, pale ? 0.25 : 0.42), finL: mix(c.fin, WARM, 0.45),
    core: c.core, ...(c.tail === undefined ? {} : { tail: c.tail, tailD: mix(c.tail, NAVY, 0.42), tailL: mix(c.tail, WARM, 0.45) }),        // 꼬리만 다른 색인 종
  });
}

/** 무늬가 있는 점인가. a 코에서 px, b 등(-)배(+) px, u·v 는 몸에 대한 비율 */
function marked(sp, u, v, a, b, L) {
  switch (sp.mark) {
    case 'bars': { const n = sp.id === 'pirami' ? 8 : 6; return u > 0.27 && u < 0.95 && v > -0.75 && v < 0.35 - 0.3 * hash(Math.floor(u * n), 5) && (u * n + v * 0.12) % 1 < 0.42; }
    case 'line': return u > 0.27 && Math.abs(v + 0.02) < (sp.id === 'bass' ? 0.1 + 0.16 * hash(Math.floor(a / Math.max(3, L * 0.05)), 3) : 0.12);
    case 'spots':
    case 'leopard': return u > 0.03 && v < 0.55 && noise(u * 15 + 5, v * 2.7 + 20) > 0.56;
    case 'blotch': return u > 0.22 && v < 0.35 && noise(u * 11, v * 2 + 7) > 0.58;
    case 'tail': return u > 0.48 && Math.abs(v + 0.02) < 0.08 + 0.2 * (u - 0.48);
    case 'speck': return u > 0.08 && v < 0.35 && hash(Math.floor(a / 2), Math.floor(b / 2) + 7) > 0.86;
    case 'row': return u > 0.27 && u < 0.95 && Math.abs(v) < 0.24 && (u * 10) % 1 < 0.55;
    case 'saddle': return v < 0.15 && Math.min(Math.abs(u - 0.4), Math.abs(u - 0.66), Math.abs(u - 0.92)) < 0.065;
    case 'block': return u > 0.14 && u < 0.97 && (v < -0.1 || (v > 0.06 && v < 0.42)) && Math.min(Math.abs(u - 0.4), Math.abs(u - 0.67), Math.abs(u - 0.93)) > 0.03;
    case 'parr': return u > 0.27 && u < 0.95 && v > -0.42 && v < 0.36 && (u * 10) % 1 < 0.46;
    case 'swiri': return u < 0.24 || v < -0.55 || v > 0.14 ? false : v < -0.28 ? 0xf28a1e : v < 0 ? true : 0xffd23c;
    case 'star': return u > 0.1 && hash(Math.floor(a), Math.floor(b) + 31) > 0.955 ? 0xffffff : Math.abs(v + 0.1) < 0.5 && noise(u * 8 + 2, v * 1.6 + 9) > 0.6;
    case 'ridge': return v < -0.7;
    case 'cheek': return u > 0.26 && u < 0.33 && v > -0.35 && v < 0.2;
    case 'dots': { const y = Math.floor(b / 2 + 40), x = a / 4 + (y & 1) * 0.5; return u > 0.25 && v > -0.92 && v < 0.6 && x - Math.floor(x) < 0.3 && (b / 2 + 40) % 1 < 0.55; }
    case 'stripes': return u > 0.25 && u < 0.98 && v > -0.85 && v < 0.5 && (b + 60) % 3 < 1.1;
    case 'rungs': return u > 0.2 && u < 0.98 && v > -0.95 && v < 0.75 && (a / Math.max(4, L * 0.062)) % 1 < 0.48;
    case 'zebra': return v < 0.86 && (((a + b * 1.4) / Math.max(5, L * 0.1)) % 1 + 1) % 1 < 0.52;
    case 'belts': return (u > 0.06 && u < 0.17) || (u > 0.35 && u < 0.52) || (u > 0.74 && u < 0.93);
    case 'hood': return u < 0.235;
    case 'marble': return v < 0.7 && Math.abs(noise(u * 13 + 3, v * 3.2 + 5) - 0.5) < 0.075;
    case 'koi': return v < 0.4 && (u < 0.2 ? v < 0.05 && u > 0.05 : (u > 0.34 && u < 0.56 && v < 0.25 - Math.abs(u - 0.45) * 3) || (u > 0.72 && u < 0.88 && v < 0.05));
    case 'clown': { const d = Math.min(Math.abs(u - 0.27), Math.abs(u - 0.58), Math.abs(u - 0.93)) * L; return d < Math.max(1, L * 0.04) ? true : d < Math.max(1.8, L * 0.075) ? 0x17110e : false; }
    case 'maze': return Math.abs(noise(u * 9 + 3, v * 2.4 + 5) - 0.5) < 0.13;
    case 'mask': return Math.abs(u - 0.13 - 0.04 * Math.max(0, -v)) < 0.036 ? true : Math.abs(u - 0.245) < 0.036 ? 0xfffaf0 : false;
    case 'moor': return (u > 0.13 && u < 0.32) || (u > 0.66 && u < 0.87) ? true : u > 0.4 && u < 0.66 ? 0xffe05a : false;
    case 'cape': return u > 0.88 ? 0xffd21e : v < 0.1 && u > 0.1 && Math.abs(v + 0.35 - u * 0.25) < 0.3 && Math.hypot((u - 0.5) / 0.14, (v + 0.3) / 0.2) > 1;
    case 'tiger': return u > 0.2 && u < 0.96 && v < -0.1 && ((a * 0.8 + Math.sin(b * 0.9 + a * 0.6)) % 4 + 4) % 4 < 1.6;
    default: return false;
  }
}

/**
 * 도트 물고기 한 장을 그린다.
 * L 몸길이(점), angle 기울기(라디안, +면 코가 아래로), flex 몸이 휜 정도, wag 꼬리 방향, flip 왼쪽 보기, flat 한 색 그림자
 * 돌려주는 캔버스의 cx, cy 는 몸 한가운데 자리.
 */
export function fishSprite(sp, L, { angle = 0, flex = 0, wag = 0, flip = false, flat = null } = {}) {
  const s = sp.shape, P = palette(sp), body = L * (s.eel ? 0.97 : 0.8), R = Math.ceil(L * 0.72) + 4, D = R * 2, W = D * SS;
  const part = new Uint8Array(W * W), U = new Float32Array(W * W), Q = new Float32Array(W * W);
  if (s.eel) flex = flex * 1.5;
  // 등뼈: 코에서 꼬리로 가며 조금씩 돈다
  const N = 48, bone = [];
  { let x = 0, y = 0; for (let i = 0; i <= N; i++) { const u = i / N, a = flex * (u - 0.45) * (0.5 + u) + (s.eel ? Math.sin(u * 7 + wag * 2) * 0.42 : wag * Math.max(0, u - 0.55) * 1.1); bone.push([x, y, a]); x -= (Math.cos(a) * body) / N; y -= (Math.sin(a) * body) / N; } }
  const c0 = bone[Math.round(N * 0.45)], ca = Math.cos(angle), sa = Math.sin(angle), fx = flip ? -1 : 1;
  const place = (u, along, off) => { // u 등뼈 자리, along 뒤로 더 간 거리, off 아래로 떨어진 거리
    const t = Math.min(1, Math.max(0, u)) * N, i = Math.min(N - 1, Math.floor(t)), f = t - i, p = bone[i], q = bone[i + 1], a = p[2] + (q[2] - p[2]) * f, c = Math.cos(a), d = Math.sin(a);
    const x = p[0] + (q[0] - p[0]) * f - c * along - d * off - c0[0], y = p[1] + (q[1] - p[1]) * f - d * along + c * off - c0[1];
    return [(x * ca - y * sa) * fx + R, x * sa + y * ca + R];
  };
  const put = (kind, u, v, along, off, uu, vv) => { const [x, y] = place(u, along, off), X = Math.floor(x * SS), Y = Math.floor(y * SS); if (X >= 0 && Y >= 0 && X < W && Y < W) { const i = Y * W + X; part[i] = kind; U[i] = uu; Q[i] = vv; } };
  const top = (u) => curve(s.top, u) * L, bot = (u) => curve(s.bot, u) * L, st = 0.6 / SS;

  // 꼬리지느러미
  if (s.tail !== 'none') {
    const len = L * ({ veil: 0.28, fan: 0.3 }[s.tail] || 0.21), root = (top(1) + bot(1)) / 2, spread = L * { fork: 0.15, soft: 0.13, round: 0.105, veil: 0.18, fan: 0.19, sword: 0.12 }[s.tail], mid = (bot(1) - top(1)) / 2;
    for (let a = -1; a <= 1; a += st / spread) {
      const reach = len * { fork: 0.42 + 0.58 * Math.abs(a) ** 1.2, soft: 0.8 + 0.2 * a * a, round: 1 - 0.28 * a * a, veil: 0.5 + 0.5 * Math.abs(a), fan: 1 - 0.14 * a * a, sword: 0.8 }[s.tail];
      for (let r = -1; r <= reach; r += st) { const q = Math.max(0, r / reach); put(TAIL, 1, 0, r, mid + a * (root + (spread - root) * q ** 0.8) + wag * r * 0.25, a, q); }
    }
    if (s.tail === 'sword') for (let r = 0; r <= L * 0.3; r += st) for (let t = -0.95 + r / L; t <= 0.95 - r / L; t += st) put(FIN, 1, 0, len * 0.4 + r, mid + spread * 0.86 + r * (0.12 + wag * 0.25) + t, 0.6, 0.3);      // 꼬리 아래로 길게 뻗은 칼
  }
  // 등·배 지느러미
  s.fins.forEach(([side, u0, u1, h0, h1, h2, lean, spiny], fi) => {
    const span = (u1 - u0) * body, rays = Math.max(3, Math.round(span / 3));
    for (let d = 0; d <= span; d += st) {
      const k = d / span, u = u0 + (u1 - u0) * k, e = k < 0.5 ? k * 2 : k * 2 - 1, z = e * e * (3 - 2 * e);
      let tall = Math.max(s.eel ? 1 : 1.6, (k < 0.5 ? h0 + (h1 - h0) * z : h1 + (h2 - h1) * z) * L * 1.12);
      if (spiny) tall *= (k * rays) % 1 < 0.5 ? 1 : 0.78;
      for (let j = -1.5; j <= tall; j += st) { const q = Math.max(0, j / tall); put(FIN, u, 0, lean * L * q * (0.6 + q * 0.6), side < 0 ? -top(u) - j : bot(u) + j, k * rays + fi * 10, q); }
    }
  });
  if (s.adipose) for (let d = 0; d < L * 0.035; d += st) for (let j = -1; j < L * 0.03; j += st) put(FIN, 0.8 + d / body, 0, j * 0.7, -top(0.8) - j, 0.2, 0.5);
  // 몸통
  for (let d = 0; d <= body; d += st) { const u = d / body, t = top(u), b = bot(u); for (let y = -t; y <= b; y += st) put(BODY, u, 0, 0, y, u, y < 0 ? y / t : y / b); }
  // 가슴지느러미
  { const pu = s.eel ? 0.14 : 0.3, pl = L * (s.eel ? 0.03 : 0.115), y0 = bot(pu) * 0.35; for (let a = 0.1; a < 0.85; a += st / pl) for (let r = 0; r < pl * (1 - (a - 0.1) * 0.35); r += st) put(PEC, pu, 0, Math.cos(a) * r, y0 + Math.sin(a) * r, a, r / pl); }

  // 점마다 가장 많이 덮은 부분을 고른다
  const kind = new Uint8Array(D * D), pu = new Float32Array(D * D), pv = new Float32Array(D * D), out = new Int32Array(D * D).fill(-1);
  for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) {
    const n = [0, 0, 0, 0, 0], us = [0, 0, 0, 0, 0], vs = [0, 0, 0, 0, 0];
    for (let j = 0; j < SS; j++) for (let i = 0; i < SS; i++) { const o = (y * SS + j) * W + x * SS + i, k = part[o]; n[k]++; us[k] += U[o]; vs[k] += Q[o]; }
    if (n[0] > 5) continue;
    let k = BODY;
    for (let i = 2; i < 5; i++) if (n[i] > n[k]) k = i;
    const o = y * D + x;
    kind[o] = k; pu[o] = us[k] / n[k]; pv[o] = vs[k] / n[k];
  }
  const gill = 0.235, sc = Math.max(3, Math.round(L * 0.042));
  for (let o = 0; o < D * D; o++) {
    const k = kind[o], u = pu[o], v = pv[o];
    if (!k) continue;
    if (k === TAIL) out[o] = v < 0.1 ? P.mid : P.core && Math.abs(u) < 0.42 ? P.core : v > 0.86 ? P.tailL ?? P.finL : Math.floor((u + 1) * Math.max(3, L * 0.045)) % 2 ? P.tailD ?? P.finD : P.tail ?? P.fin;
    else if (k === FIN) out[o] = v > 0.8 ? P.finL : u % 1 < 0.45 ? P.finD : P.fin;
    else if (k === PEC) out[o] = v > 0.8 ? P.finL : u > 0.62 ? P.finD : P.fin;
    else {
      const a = u * body, b = v * (v < 0 ? top(u) : bot(u)), step = (Math.floor(a / 2) & 1 ? 0.05 : -0.05);   // 색의 경계를 두 점씩 엇갈리게
      let c = v < -0.52 + step ? P.back : v < -0.14 + step ? P.mid : v < 0.34 + step ? P.side : v < 0.84 ? P.belly : P.under;
      let m = sp.koi ? false : marked(sp, u, v, a, b, L);
      if (sp.koi) { // 비단잉어: 무늬판의 색을 등은 짙게, 배는 밝게
        const K = sp.koi, q = K.tex[Math.min(48, Math.round(((v + 1) / 2) * 24 + 24)) * 96 + Math.min(95, Math.floor(u * 96))];
        c = v < -0.55 + step ? mix(q, NAVY, 0.22) : v > 0.62 + step ? mix(q, 0xffffff, K.dark ? 0.12 : 0.3) : v > -0.42 && v < -0.2 ? mix(q, 0xffffff, K.metal ? 0.6 : 0.22) : q;
        m = true;
      } else if (m) c = m !== true ? m : v < -0.45 ? P.markD : P.mark;
      if (sp.mark === 'trout') { if (Math.abs(v - 0.06) < 0.17 && u > 0.12) c = P.mark; else if (v < 0 && u > 0.05 && L > 40 && Math.floor(a) % 5 === (Math.floor(b / 2) & 1 ? 1 : 3) && Math.floor(b) % 3 === 0) c = P.line; }
      // 비늘: 엇갈린 점 무늬
      if (!m && L > 60 && s.scale > 0.018 && u > gill + 0.06 && u < 0.94 && v > -0.8 && v < 0.62) {
        const row = Math.floor(b / sc + 50), g = (((a + (row & 1) * sc * 0.5) % sc) + sc) % sc, r = (((b % sc) + sc) % sc);
        if (g < 1.05 && r < sc * 0.62) c = v < -0.5 ? P.line : v < -0.1 ? P.back : v < 0.34 ? P.mid : P.under;
      }
      // 젖은 등에 맺힌 빛: 짧게 끊어진 줄
      if (v > -0.5 && v < -0.5 + Math.max(0.12, 2.1 / top(u)) && u > 0.3 && u < 0.76 && Math.floor(a / Math.max(2, L * 0.035)) % 4 !== 3) c = m ? P.light : L > 60 ? P.shine : P.light;
      if (u < gill && v < 0.3 && v > -0.2 && !m) c = u < 0.09 ? P.side : P.light;
      if (!s.eel && Math.abs(a - (gill + 0.025 * (1 - v * v)) * body) < 0.62 && v > -0.6 && v < 0.75) c = P.back;
      out[o] = c;
    }
  }
  // 바깥 테두리: 몸 색을 어둡게 한 한 점
  const edge = [];
  for (let y = 1; y < D - 1; y++) for (let x = 1; x < D - 1; x++) { const o = y * D + x; if (kind[o]) continue; if (kind[o - 1] || kind[o + 1] || kind[o - D] || kind[o + D]) edge.push(o); }
  for (const o of edge) out[o] = P.line;
  // 눈과 입
  const stamp = (x, y, c) => { x = Math.floor(x); y = Math.floor(y); if (x >= 0 && y >= 0 && x < D && y < D) out[y * D + x] = c; };
  const cat = s.whisker === 3, eu = s.eel ? 0.05 : cat ? 0.1 : 0.125, [ex, ey] = place(eu, 0, -top(eu) * (cat ? 0.45 : 0.22)), er = s.eel || cat ? (L > 70 ? 1 : 0) : L > 84 ? 2 : L > 40 ? 1 : 0;
  if (er === 2) { for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (Math.abs(x) + Math.abs(y) < 4) stamp(ex + x, ey + y, Math.abs(x) === 2 || Math.abs(y) === 2 ? P.line : 0xf0cf62); for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1]]) stamp(ex + x, ey + y, 0x0c0f18); stamp(ex, ey, 0xffffff); }
  else if (er === 1) { for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) stamp(ex + x, ey + y, x && y ? 0xe8cd72 : 0x0c0f18); stamp(ex, ey - 1, 0xffffff); }
  else { stamp(ex, ey, 0x0c0f18); stamp(ex, ey - 1, 0xffffff); }
  const ml = L * (s.mouth ? 0.095 : 0.04);
  if (L > 30) for (let i = 0; i < ml; i += 0.5) { const [x, y] = place(i / body, 0, L * 0.008 + i * (s.mouth ? 0.32 : 0.12)); stamp(x, y, P.line); }
  if (s.whisker) for (const [dx, dy, len] of cat ? [[0.7, -0.55, 0.13], [0.35, 1, 0.12], [-0.2, 1, 0.08]] : [[0.25, 1, 0.045], [-0.3, 1, 0.035]]) for (let i = 0; i < L * len; i += 0.5) { const [x, y] = place(0.02, -dx * i, bot(0.02) + dy * i * (1 - (i / (L * len)) * 0.4)); stamp(x, y, P.line); }

  const cv = document.createElement('canvas'), g = cv.getContext('2d');
  let x0 = D, x1 = 0, y0 = D, y1 = 0;
  for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) if (out[y * D + x] >= 0) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  cv.width = x1 - x0 + 1; cv.height = y1 - y0 + 1;
  const im = g.createImageData(cv.width, cv.height), f = flat && num(flat);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = out[y * D + x]; if (c >= 0) { const q = f || c; im.data.set([(q >> 16) & 255, (q >> 8) & 255, q & 255, 255], ((y - y0) * cv.width + x - x0) * 4); } }
  g.putImageData(im, 0, 0);
  cv.cx = R - x0; cv.cy = R - y0;
  return cv;
}

/** 새로 찍은 세밀한 그림(점의 색과 자리)을 한 번 읽어 둔다 */
const READ = new WeakMap();
function pixels(im, w, h) {
  if (READ.has(im)) return READ.get(im);
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), out = new Int32Array(w * h).fill(-1);
  c.width = w; c.height = h;
  g.drawImage(im, 0, 0);
  const d = g.getImageData(0, 0, w, h).data;
  for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] > 120) out[i] = (d[i * 4] << 16) | (d[i * 4 + 1] << 8) | d[i * 4 + 2];
  READ.set(im, out);
  return out;
}
/**
 * 도감의 세밀한 그림을 등뼈를 따라 휘고 기울여, 화면의 점 크기로 다시 찍은 한 장. 뛰어오르고 낚아 올릴 때 쓴다.
 * 점마다 그 자리에 모인 아홉 색 가운데 평균에 가장 가까운 색을 골라, 줄여도 흐려지지 않는다. art [그림, 가로, 세로, 눈의 가로, 눈의 세로], L 몸길이(점), 나머지는 fishSprite 와 같다
 */
export function artSprite([im, w, h, ex, ey], L, { angle = 0, flex = 0, wag = 0, flip = false, flat = null } = {}) {
  const src = pixels(im, w, h), k = Math.max(0.2, (L * 1.18) / Math.max(w, h * 1.1)), R = Math.ceil((Math.hypot(w, h) * k) / 2) + 4, D = R * 2, W = D * SS, sub = new Int32Array(W * W).fill(-1), N = 40, bone = [];
  { let x = 0, y = 0; const len = w * k; for (let i = 0; i <= N; i++) { const u = i / N, a = flex * (u - 0.45) * (0.5 + u) + wag * Math.max(0, u - 0.55) * 1.1; bone.push([x, y, a]); x -= (Math.cos(a) * len) / N; y -= (Math.sin(a) * len) / N; } }
  const c0 = bone[N >> 1], ca = Math.cos(angle), sa = Math.sin(angle), fx = flip ? -1 : 1, st = 0.72 / (SS * k);
  for (let sx = st / 2; sx < w; sx += st) {
    const t = (1 - sx / w) * N, i = Math.min(N - 1, Math.floor(t)), f = t - i, p = bone[i], q = bone[i + 1], a = p[2] + (q[2] - p[2]) * f, c = Math.cos(a), d = Math.sin(a), x0 = p[0] + (q[0] - p[0]) * f - c0[0], y0 = p[1] + (q[1] - p[1]) * f - c0[1], col = Math.floor(sx);
    for (let sy = st / 2; sy < h; sy += st) {
      const v = src[Math.floor(sy) * w + col];
      if (v < 0) continue;
      const off = (sy - h / 2) * k, x = x0 - d * off, y = y0 + c * off, X = Math.floor(((x * ca - y * sa) * fx + R) * SS), Y = Math.floor((x * sa + y * ca + R) * SS);
      if (X >= 0 && Y >= 0 && X < W && Y < W) sub[Y * W + X] = v;
    }
  }
  const avg = new Float32Array(D * D * 3), on = new Uint8Array(D * D), out = new Int32Array(D * D).fill(-1);
  for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) {
    let n = 0, r = 0, g = 0, b = 0;
    for (let j = 0; j < SS; j++) for (let i = 0; i < SS; i++) { const v = sub[(y * SS + j) * W + x * SS + i]; if (v >= 0) { n++; r += v >> 16; g += (v >> 8) & 255; b += v & 255; } }
    if (n < 4) continue;
    const o = y * D + x;
    on[o] = 1; avg[o * 3] = r / n; avg[o * 3 + 1] = g / n; avg[o * 3 + 2] = b / n;
  }
  for (let y = 1; y < D - 1; y++) for (let x = 1; x < D - 1; x++) {
    const o = y * D + x;
    if (!on[o]) continue;
    const m = [0, 0, 0]; let n = 0;                                               // 둘레와의 차이를 조금 키워, 작은 점에서도 무늬가 또렷하다
    for (const e of [o - 1, o + 1, o - D, o + D]) if (on[e]) { n++; for (let i = 0; i < 3; i++) m[i] += avg[e * 3 + i]; }
    for (let i = 0; i < 3; i++) m[i] = avg[o * 3 + i] + (n ? (avg[o * 3 + i] - m[i] / n) * 0.55 : 0);
    let best = 1e9;
    for (let j = 0; j < SS; j++) for (let i = 0; i < SS; i++) { const v = sub[(y * SS + j) * W + x * SS + i]; if (v < 0) continue; const e = ((v >> 16) - m[0]) ** 2 + (((v >> 8) & 255) - m[1]) ** 2 * 1.6 + ((v & 255) - m[2]) ** 2 * 0.7; if (e < best) { best = e; out[o] = v; } }
  }
  const edge = [];                                                                // 바깥 테두리: 맞닿은 색을 어둡고 푸르게
  for (let y = 1; y < D - 1; y++) for (let x = 1; x < D - 1; x++) { const o = y * D + x; if (out[o] >= 0) continue; const q = [o - 1, o + 1, o - D, o + D].filter((e) => out[e] >= 0); if (q.length) edge.push([o, mix(out[q[0]], NAVY, 0.74)]); }
  for (const [o, c] of edge) out[o] = c;
  if (ex) { // 눈은 줄이면 뭉개지므로 자리를 재어 또렷하게 다시 찍는다: 검은 눈동자에 흰 점 하나
    const t = (1 - ex / w) * N, i = Math.min(N - 1, Math.floor(t)), f = t - i, p = bone[i], q = bone[i + 1], a = p[2] + (q[2] - p[2]) * f, off = (ey - h / 2) * k, x = p[0] + (q[0] - p[0]) * f - c0[0] - Math.sin(a) * off, y = p[1] + (q[1] - p[1]) * f - c0[1] + Math.cos(a) * off;
    const big = L >= 42, X = Math.floor((x * ca - y * sa) * fx + R - (big ? 0.5 : 0)), Y = Math.floor(x * sa + y * ca + R - (big ? 0.5 : 0)), dab = (i, j, c) => { const o = (Y + j) * D + X + i; if (out[o] >= 0) out[o] = c; };
    if (big) { dab(0, 0, 0x0c0f18); dab(1, 0, 0x0c0f18); dab(0, 1, 0x0c0f18); dab(1, 1, 0x0c0f18); dab(flip ? 0 : 1, 0, 0xf4f1e6); } else { dab(0, 0, 0x0c0f18); dab(flip ? 1 : -1, 0, 0xe2d9b4); }
  }
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), im2 = g.createImageData(D, D), f = flat && num(flat);
  cv.width = cv.height = D;
  for (let o = 0; o < D * D; o++) if (out[o] >= 0) { const q = f || out[o]; im2.data.set([(q >> 16) & 255, (q >> 8) & 255, q & 255, 255], o * 4); }
  g.putImageData(im2, 0, 0);
  cv.cx = cv.cy = R;
  return cv;
}
