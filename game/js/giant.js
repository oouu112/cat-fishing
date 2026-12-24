// 물의 주인의 몸: 화면 절반만 한 물고기. 머리가 지나간 길을 온몸이 그대로 따라가며 휜다.
// 깊이 있을 때는 어두운 그림자로만, 떠오르면 제 빛깔로 보인다.
import { SQUASH } from './fish.js';

const W = 640, TOP = 164, H = 196, grid = new Int32Array(W * H);              // 물이 보이는 만큼만
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => { const f = (s) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t) << s; return f(16) | f(8) | f(0); };
const hash = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); };
const cloud = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };

/** len 코~꼬리 끝(px), half 가장 굵은 곳의 반지름(px), wide 자리마다의 굵기, body 몸통이 끝나는 자리 */
export const BODY = {
  meok: { len: 296, half: 30, body: 0.9, sway: 0.032, wave: 4.4, wide: [[0, 0.62], [0.03, 0.78], [0.08, 0.94], [0.15, 1], [0.27, 0.95], [0.38, 0.74], [0.52, 0.53], [0.7, 0.36], [0.84, 0.24], [0.9, 0.2]] },
  mir: { len: 272, half: 25, body: 0.74, sway: 0.044, wave: 3.5, wide: [[0, 0.3], [0.03, 0.47], [0.08, 0.72], [0.16, 0.92], [0.27, 1], [0.4, 0.92], [0.54, 0.68], [0.66, 0.42], [0.74, 0.3]] },
  neoul: { len: 284, half: 23, body: 0.84, sway: 0.03, wave: 3.2, wide: [[0, 0.2], [0.03, 0.4], [0.08, 0.72], [0.15, 0.95], [0.25, 1], [0.4, 0.88], [0.56, 0.6], [0.7, 0.34], [0.84, 0.13]] },
  seori: { len: 304, half: 23, body: 0.83, sway: 0.03, wave: 3.6, wide: [[0, 0.1], [0.04, 0.3], [0.08, 0.56], [0.13, 0.85], [0.2, 1], [0.34, 0.97], [0.5, 0.76], [0.64, 0.52], [0.76, 0.32], [0.83, 0.2]] },
};
const wideAt = (B, u) => { const L = B.wide; let i = 0; while (i < L.length - 2 && u > L[i + 1][0]) i++; const [a, p] = L[i], [b, q] = L[i + 1], t = clamp((u - a) / (b - a)); return B.half * (p + (q - p) * t) * Math.sqrt(1 - (1 - clamp(u / 0.024)) ** 2); };

// ---------------------------------------------------------------- 등의 무늬 (가로 코~꼬리 224칸, 세로 왼옆~등~오른옆 41칸)
const TU = 224, TV = 41, skins = {};
function skin(id) {
  if (skins[id]) return skins[id];
  const t = new Int32Array(TU * TV), B = BODY[id];
  for (let j = 0; j < TV; j++) for (let i = 0; i < TU; i++) {
    const u = (i + 0.5) / TU, r = (j - (TV - 1) / 2) / ((TV - 1) / 2), a = Math.abs(r), X = u * B.len, Y = r * wideAt(B, u);
    let c;
    if (id === 'meok') {
      const w = cloud(X * 0.055 + 2.4 * cloud(X * 0.03, Y * 0.07 + 5), Y * 0.085 + 3) * 0.7 + 0.3 * cloud(X * 0.16, Y * 0.2 + 9), m = cloud(X * 0.1 + 40, Y * 0.17) * 0.65 + 0.35 * cloud(X * 0.33, Y * 0.4);
      c = mix(0x141c26, 0x2d3b49, smooth(0.15, 0.95, a));
      if (w > 0.56) c = mix(c, 0x647b8e, 0.55 * smooth(0.56, 0.66, w)); else if (w < 0.42) c = mix(c, 0x0a0f16, 0.6);
      if (u > 0.15 && u < 0.8 && m > 0.56 + a * 0.42) c = mix(c, m > 0.7 ? 0x9fb255 : 0x5d7834, 0.85);                                  // 이끼
      if (r < -0.2 && r > -0.46) c = mix(c, 0x9db4c4, 0.42 * (u < 0.86 ? 1 : 0));                                                       // 등을 타고 흐르는 물빛
      if (a > 0.9) c = mix(c, 0x93a1a8, 0.3);
      for (const x of [0.5, 0.525, 0.552]) if (r > 0.12 && r < 0.86 && Math.abs(u - x - r * 0.045) < 0.0045) c = 0xcfccbd;                  // 할퀸 자국
    } else if (id === 'neoul') {
      const w = cloud(X * 0.06, Y * 0.12 + 3) * 0.7 + 0.3 * cloud(X * 0.2, Y * 0.3 + 7), bar = (((X + 5 * Math.cos(r * 2.4)) / 14) % 1 + 1) % 1;
      c = mix(0x14296a, 0x2f7ecb, smooth(0.2, 0.85, a));
      if (w > 0.6) c = mix(c, 0x5aa4e8, 0.45); else if (w < 0.36) c = mix(c, 0x0c1a4a, 0.5);
      if (u > 0.17 && u < 0.93 && bar < 0.22 && a < 0.93 && a > 0.12) c = mix(c, 0x5fe0f8, 0.8);                                             // 푸르게 빛나는 줄
      if (a < 0.12 && u > 0.15 && u < 0.72) c = Math.floor(X / 3) % 3 ? 0x0c1742 : 0x24489c;                                             // 접은 등지느러미
      if (a > 0.86) c = mix(c, 0xe8f4fa, 0.55);
      if (u < 0.15) c = mix(0x101f54, 0x3a78c0, smooth(0.1, 0.85, a));
      if (Math.abs(u - 0.15) < 0.004 && a > 0.25) c = 0x0a143c;
      for (const x of [0.46, 0.485, 0.512]) if (r > 0.14 && r < 0.84 && Math.abs(u - x - r * 0.045) < 0.0045) c = 0xe4f2f8;                    // 상어와 싸운 흉터
    } else if (id === 'seori') {
      const w = cloud(X * 0.05, Y * 0.1 + 3) * 0.7 + 0.3 * cloud(X * 0.22, Y * 0.3 + 7), step = X / 11.5, q = step - Math.floor(step) - 0.5, h = hash(Math.floor(step), 9), row = Math.max(Math.abs(q) * 2.1, a * 5.2), mid = X / 8.5 + 0.3, q2 = mid - Math.floor(mid) - 0.5, side = Math.max(Math.abs(q2) * 2.2, Math.abs(a - 0.66) * 7.5);
      c = mix(0xb4cfe2, 0xeaf4fb, smooth(0.1, 0.75, a));
      if (w > 0.58) c = mix(c, 0xffffff, 0.55); else if (w < 0.38) c = mix(c, 0x7ea6c6, 0.5);                                            // 눈처럼 희고 푸른 그늘이 진 살갗
      if (hash(Math.floor(X), Math.floor(Y) + 80) > 0.93) c = mix(c, 0x6f97b8, 0.4);
      if (u > 0.17 && u < 0.8 && row < 1) c = row > 0.72 ? 0x5e86a8 : q < -0.05 ? 0xffffff : mix(0xcfe8f6, 0x9cc4de, h);                       // 등을 따라 늘어선 별 모양 갑옷판
      if (u > 0.2 && u < 0.8 && side < 1) c = side > 0.66 ? 0x7ba3c2 : 0xf8fdff;                                                          // 옆구리의 갑옷판
      if (u < 0.17) { c = mix(0xa9c8de, 0xe6f1f8, smooth(0.15, 0.85, a)); if (Math.abs(u - 0.165) < 0.004 && a > 0.2) c = 0x5e86a8; if (u < 0.05) c = mix(c, 0xf4d9d4, 0.45); }
      for (const x of [0.4, 0.424, 0.45]) if (r < -0.14 && r > -0.84 && Math.abs(u - x + r * 0.045) < 0.0042) c = 0x5a7fa0;                       // 얼음에 긁힌 자국
    } else {
      const row = Math.round(Y / 5), q = X / 7 + (row & 1) * 0.5, col = Math.floor(q), f = q - col, h = hash(col, row + 70), edge = Math.max(Math.abs(f - 0.5) * 2, Math.abs(Y / 5 - row) * 1.7);
      c = mix(0x1b2f62, 0x1d7a8c, smooth(0.12, 0.7, a));
      if (h > 0.965 - a * a * 0.42) c = h > 0.975 ? 0xfff0b0 : mix(0xe9a52c, 0xf6c452, h);                                                                  // 금비늘
      if (edge > 0.86) c = mix(c, 0x0e1b3a, 0.5); else if (f > 0.25 && f < 0.55) c = mix(c, 0xc8f4ea, 0.22);
      if (r < -0.24 && r > -0.46 && u > 0.19) c = mix(c, 0x9fe6e0, 0.28);
      if (u < 0.19) { c = mix(0x1c3c70, 0x3f9c9a, smooth(0.1, 0.8, a)); if (Math.abs(u - 0.185) < 0.006 && a > 0.3) c = 0x122347; if (a > 0.82) c = 0xe7a733; }
      if (a < 0.13 && u > 0.29) c = Math.floor(X / 3) % 2 ? 0xc94a22 : 0xf2a63a;                                                       // 불꽃 같은 등지느러미
      if (a > 0.88 && u >= 0.19) c = mix(c, 0xf3c65c, 0.7);
    }
    const lit = 1 + (id === 'meok' ? 0.42 : 0.24) * Math.exp(-(((r + 0.32) / 0.24) ** 2)) - 0.24 * smooth(0.45, 1, r), k = (s) => Math.min(255, Math.round(((c >> s) & 255) * (Math.round(lit * 9) / 9))) << s;
    t[j * TU + i] = k(16) | k(8) | k(0);
  }
  return (skins[id] = t);
}

/** 화면 px 자리 [x, y] 에 머리를 두고 heading 쪽을 보는 몸 하나 */
export function createGiant(id, x, y, heading) {
  const B = BODY[id], trail = [[x, y / SQUASH]], dx = -Math.cos(heading), dy = -Math.sin(heading);
  for (let i = 1; i * 3 < B.len + 30; i++) trail.push([x + dx * i * 3, y / SQUASH + dy * i * 3]);
  const n = B.len + 14, PX = new Float32Array(n), PY = new Float32Array(n), NX = new Float32Array(n), NY = new Float32Array(n), runs = [], shade = [];
  let beat = -1;
  /** 지나온 길을 따라 등뼈를 1px 간격으로 놓는다 */
  function spine(hx, hy, phase) {
    let k = 0, ax = hx, ay = hy, left = 0;
    for (let i = 0; i < n; i++) {
      while (k < trail.length) { const [bx, by] = trail[k], d = Math.hypot(bx - ax, by - ay); if (d + left >= 1) { const q = (1 - left) / d; ax += (bx - ax) * q; ay += (by - ay) * q; left = 0; break; } left += d; ax = bx; ay = by; k++; }
      PX[i] = i ? ax : hx; PY[i] = i ? ay : hy;
    }
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - 7), b = Math.min(n - 1, i + 7), tx = PX[b] - PX[a], ty = PY[b] - PY[a], l = Math.hypot(tx, ty) || 1; NX[i] = -ty / l; NY[i] = tx / l; }
    for (let i = n - 1; i >= 0; i--) { const u = i / B.len, w = Math.sin(u * B.wave - phase) * B.len * B.sway * (0.12 + u * u * 1.5); PX[i] += NX[i] * w; PY[i] += NY[i] * w; }
  }
  const put = (u, v, c) => {
    const s = u * B.len, i = clamp(Math.round(s), 0, n - 1), over = s < 0 ? s : 0;                              // 코보다 앞이면 고개 방향으로 더 나간다
    const X = Math.round(PX[i] + NX[i] * v + (over ? -NY[0] * -over : 0)), Y = Math.round((PY[i] + NY[i] * v + (over ? NX[0] * -over : 0)) * SQUASH) - TOP;
    if (X >= 0 && Y >= 0 && X < W && Y < H) grid[Y * W + X] = c;
  };
  const line = (pts, c, t = 0) => { for (let i = 0; i <= 60; i++) { const [u, v] = pts(i / 60); put(u, v, typeof c === 'function' ? c(i / 60) : c); if (t && i / 60 < t) put(u, v + 1, typeof c === 'function' ? c(i / 60) : c); } };
  function build(phase) {
    const T = skin(id), meok = id === 'meok', sea = id === 'neoul', frost = id === 'seori', fin = meok ? [0x4c5862, 0x2b343f, 0x75828c] : frost ? [0xa9c9df, 0x6d96b6, 0xf2f9fd] : sea ? [0x24489c, 0x101f58, 0x7fa8e8] : [0xf2a63a, 0xb1401f, 0xffd98a];
    grid.fill(-1);
    // 가슴지느러미와 배지느러미
    for (const side of [-1, 1]) for (const [u0, len, w0, flap] of meok ? [[0.19, 0.13, 0.95, 0.10], [0.42, 0.055, 0.85, 0.05]] : frost ? [[0.2, 0.15, 0.95, 0.08], [0.58, 0.075, 0.85, 0.05]] : sea ? [[0.19, 0.2, 0.9, 0.07], [0.6, 0.05, 0.8, 0.04]] : [[0.21, 0.17, 0.9, 0.14], [0.43, 0.10, 0.85, 0.08], [0.6, 0.075, 0.6, 0.05]]) {
      const R = B.len * len, open = 0.5 + flap * Math.sin(phase * 0.7 + side), at = wideAt(B, u0) * w0;
      for (let q = 0; q <= R; q += 0.7) for (let k = 0; k <= 1; k += 0.6 / (q + 4)) { const a = open + k * (sea ? 0.36 : 0.85) + (sea ? 0.35 * (q / R) : 0), r = q * (1 - (sea ? 0.45 : 0.28) * k); put(u0 + (Math.sin(a) * r) / B.len, side * (at + Math.cos(a) * r), (k * 9) % 1 < 0.28 ? fin[1] : q / R > 0.84 ? fin[2] : fin[0]); }
    }
    // 꼬리
    if (!body.lift) for (let s = 0; s <= 1; s += 0.6 / (B.len * (1 - B.body))) {
      const base = wideAt(B, B.body) * 0.9, w = meok ? base + B.half * 0.42 * Math.sin(Math.min(1, s * 1.25) * 1.57) * (1 - 0.35 * smooth(0.8, 1, s)) : base + B.half * (sea ? 2.7 : 1.18) * s ** (sea ? 1.05 : 0.85), wave = 0.86 + 0.14 * Math.sin(phase);
      for (let v = -w; v <= w; v += 0.6) if (meok || Math.abs(v) > (s - (sea ? 0.2 : 0.42)) * w * (sea ? 1.16 : 1.35)) put(B.body - 0.012 + s * (1.012 - B.body), v * wave, ((v / w + 1) * (meok ? 5 : 7)) % 1 < 0.26 ? fin[1] : s > 0.88 ? fin[2] : fin[0]);
    }
    // 청새치의 부리
    if (sea) for (let i = 0; i < B.len * 0.17; i += 0.5) { const w = 1.9 * (1 - i / (B.len * 0.17)); for (let v = -w; v <= w; v += 0.6) put(-i / B.len, v, v < 0 ? 0x6f86a8 : 0x3a4c70); }
    // 수염
    if (frost) for (const side of [-1, 1]) for (const v0 of [0.05, 0.16]) line((t) => [0.07 - 0.035 * t, side * (B.half * v0 + 6 * t + 2 * Math.sin(phase + t * 4 + side))], 0xf2f8fc);
    else if (!sea) for (const side of [-1, 1]) for (const [v0, out, back, slow] of meok ? [[0.34, 46, 0.24, 0.9], [0.2, 26, 0.13, 1.3]] : [[0.2, 34, 0.13, 1], [0.12, 18, 0.05, 1.4]]) line((t) => [0.012 - 0.05 * Math.sin(t * 3.1) * (1 - t * 0.5) + back * t * t, side * (B.half * v0 + out * t ** 0.8 + 5 * t * Math.sin(phase * 0.6 * slow + t * 4 + side))], (t) => (meok ? (t > 0.4 ? 0xf4f7f4 : 0xb8c2c8) : (t > 0.5 ? 0xffe9a8 : 0xe89a34)), meok ? 0.6 : 0.3);
    // 몸통
    const end = Math.round(B.body * B.len);
    for (let s = 0; s <= end; s += 0.55) {
      const u = s / B.len, w = wideAt(B, u), i = Math.min(TU - 1, Math.floor(u * TU)), st = 0.55;
      for (let v = -w; v <= w; v += st) put(u, v, T[Math.min(TV - 1, Math.max(0, Math.round((v / Math.max(0.5, w)) * ((TV - 1) / 2) + (TV - 1) / 2))) * TU + i]);
    }
    if (meok) { // 등에 자란 물풀과 흰 꽃
      for (const [k, u0] of [0.24, 0.29, 0.35, 0.41, 0.47, 0.54, 0.6].entries()) for (let b = -1; b <= 1; b++) { const lean = Math.sin(phase * 0.5 + k + b) * 3; line((t) => [u0 + b * 0.008 + t * 0.045, b * 3 + lean * t + b * 5 * t], (t) => (t > 0.7 ? 0xc3d46c : t > 0.3 ? 0x83a243 : 0x4d6b2e)); }
      for (const [u, v] of [[0.312, 3], [0.41, -4], [0.5, 2], [0.565, -3]]) { for (const [a, b] of [[-1, 0], [1, 0], [0, -1.7], [0, 1.7]]) put(u + a / B.len, v + b, 0xffffff); put(u, v, 0xffcf4a); }
    } else if (!sea && !frost) for (const side of [-1, 1]) { line((t) => [0.135 + 0.07 * t, side * (5 + 9 * t ** 0.8)], (t) => (t > 0.6 ? 0xfff0c0 : 0xd08a3a), 0.8); line((t) => [0.165 + 0.03 * t, side * (9 + 7 * t)], 0xf3cf86); }
    // 눈
    for (const side of [-1, 1]) { const u = meok ? 0.066 : 0.078, v = side * wideAt(B, u) * (meok ? 0.8 : 0.78); for (const [a, b] of [[-1, 0], [0, 0], [1, 0], [0, 1], [0, -1], [-1, 1], [1, 1], [1, -1], [-1, -1]]) put(u + a / B.len, v + b * 1.2, 0xf0a83a); put(u, v, 0x0a0d13); put(u + 1 / B.len, v, 0x0a0d13); }
    // 크게 휜 바깥쪽에 생긴 빈틈을 메운다
    for (let i = W; i < W * H - W; i++) if (grid[i] === -1) { if (grid[i - 1] >= 0 && grid[i + 1] >= 0) grid[i] = grid[i - 1]; else if (grid[i - W] >= 0 && grid[i + W] >= 0) grid[i] = grid[i - W]; }
    // 어두운 테두리
    for (let i = W; i < W * H - W; i++) if (grid[i] === -1 && (grid[i - 1] >= 0 || grid[i + 1] >= 0 || grid[i - W] >= 0 || grid[i + W] >= 0)) grid[i] = -2;
    for (let i = 0; i < W * H; i++) if (grid[i] === -2) grid[i] = meok ? 0x060b12 : sea ? 0x081030 : frost ? 0x23435e : 0x0e1a38;
    runs.length = shade.length = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W;) {
      const c = grid[y * W + x];
      if (c < 0) { x++; continue; }
      let m = 1, o = 1;
      while (x + m < W && grid[y * W + x + m] === c) m++;
      runs.push(x, y + TOP, m, c);
      if (!shade.length || shade[shade.length - 2] !== y + TOP || shade[shade.length - 3] + shade[shade.length - 1] !== x) shade.push(x, y + TOP, m); else shade[shade.length - 1] += m;
      x += m;
    }
  }
  const body = {
    id, runs, shade,
    /** 꼬리가 물 위로 솟아 있으면 물속에는 그리지 않는다 */
    lift: false,
    /** 머리를 [x, y] (화면 px)로 옮긴다 */
    move(x, y) { const Y = y / SQUASH, [ax, ay] = trail[0]; if (Math.hypot(x - ax, Y - ay) < 1.6) return; trail.unshift([x, Y]); let s = 0; for (let i = 1; i < trail.length; i++) { s += Math.hypot(trail[i][0] - trail[i - 1][0], trail[i][1] - trail[i - 1][1]); if (s > B.len + 40) { trail.length = i + 1; break; } } },
    /** 1초에 열두 번쯤 자세를 새로 만든다 */
    pose(x, y, phase, t) { const b = Math.floor(t * 12); if (b === beat) return; beat = b; spine(x, y / SQUASH, phase); build(phase); },
    /** 몸의 한 자리 (u 코 0 ~ 꼬리 1) 화면 px */
    at(u) { const i = clamp(Math.round(u * B.len), 0, n - 1); return [PX[i], PY[i] * SQUASH]; },
  };
  return body;
}
/** 처음 나타날 때 멈추지 않게 등 무늬를 미리 만들어 둔다 */
export const warmGiant = (id) => { skin(id); };
export { mix };
