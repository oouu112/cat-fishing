// 가끔 지나가는 볼거리: 무지개, 별똥별, 물 마시러 온 고라니... 놀이에는 영향이 없고, 처음 본 순간은 사진으로 남는다.
// 하늘과 동물은 풍경(3D) 안에 얇은 판으로 세워서 산과 나무에 가려지고 물에도 비친다.
import * as THREE from 'three';
import { ANIMALS } from './sightart.js';
import { HOLES, depthAt, height, place, shoreAt } from './place.js';
import { byId } from './fish.js';

const TAU = Math.PI * 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[Math.floor(Math.random() * l.length)];
const ease = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const DAY = (e) => e.daylight > 0.75, NIGHT = (e) => e.night > 0.85, DIM = (e) => e.night > 0.12 && e.night < 0.8, CLEAR = (e) => e.weather === 'clear' && e.cur.clouds < 0.3, DRY = (e) => e.cur.rain < 0.1 && e.cur.snow < 0.1 && e.cur.fog < 0.3;

/** name 이름, hint 아직 못 봤을 때의 귀띔, at 장소, rare 드문 정도(작을수록 드묾), when 나올 수 있는 때 */
export const SIGHTS = [
  { id: 'rainbow', name: '무지개', hint: '비가 막 그친 낮', at: ['lake', 'valley', 'beach'], rare: 0, when: () => false },
  { id: 'meteor', name: '별똥별', hint: '구름 없는 밤', at: ['lake', 'valley', 'beach', 'ice'], rare: 1, when: (e) => NIGHT(e) && CLEAR(e) },
  { id: 'geese', name: '기러기 떼', hint: '새벽이나 노을 진 하늘', at: ['lake', 'valley'], rare: 1.1, when: (e) => DIM(e) && DRY(e) },
  { id: 'king', name: '물총새', hint: '낮에 등불 위를 보세요', at: ['lake', 'valley'], rare: 1.2, when: (e) => DAY(e) && DRY(e) },
  { id: 'deer', name: '고라니', hint: '새벽이나 저녁의 물가', at: ['lake', 'valley'], rare: 1.1, when: (e) => (DIM(e) || e.hour < 10 || (e.hour > 16 && e.night < 0.8)) && e.cur.rain < 0.3 },
  { id: 'otter', name: '수달', hint: '물결이 저 혼자 갈라지면', at: ['lake', 'valley'], rare: 0.9, when: () => true },
  { id: 'school', name: '은빛 물고기 떼', hint: '물속이 반짝일 때', at: ['lake', 'valley', 'beach', 'ice'], rare: 0.9, when: (e) => e.night < 0.6 },
  { id: 'owl', name: '부엉이', by: ['울음소리 녹음 felix.blume · CC0', 'https://freesound.org/people/felix.blume/sounds/612651/'], hint: '밤에 등불 위를 보세요', at: ['lake', 'valley'], rare: 1, when: (e) => NIGHT(e) && e.cur.rain < 0.2 },
  { id: 'firefly', name: '반딧불이', hint: '맑은 밤의 물가 풀숲', at: ['lake', 'valley'], rare: 0, when: () => false },          // 다른 볼거리와 따로 나온다
  { id: 'balloon', name: '열기구', hint: '맑은 낮의 하늘', at: ['lake', 'beach'], rare: 0.9, when: (e) => DAY(e) && CLEAR(e) },
  { id: 'dragonfly', name: '고추잠자리', hint: '볕 좋은 낮의 물 위', at: ['lake'], rare: 1, when: (e) => e.daylight > 0.5 && DRY(e) },
  { id: 'leaves', name: '낙엽비', hint: '숲에 바람이 불 때', at: ['lake'], rare: 0.9, when: (e) => e.night < 0.7 && DRY(e) },
  { id: 'aurora', name: '오로라', hint: '눈이 그친 깊은 밤', at: ['lake', 'ice'], rare: 0.35, when: (e) => e.night > 0.95 && e.cur.clouds < 0.35 && (e.snowCover > 0.05 || Math.random() < 0.3) },
  { id: 'bear', name: '반달가슴곰', hint: '못 뒤의 등성이', at: ['valley'], rare: 0.6, when: (e) => e.night < 0.75 && e.cur.rain < 0.3 },
  { id: 'butterfly', name: '나비 떼', hint: '볕 좋은 낮의 꽃밭', at: ['valley'], rare: 1, when: (e) => DAY(e) && DRY(e) },
  { id: 'dolphin', name: '돌고래', hint: '맑은 날, 산호 띠 너머', at: ['beach'], rare: 1, when: (e) => e.night < 0.6 && DRY(e) },
  { id: 'turtle', name: '바다거북', hint: '잔잔한 낮의 바닷속', at: ['beach'], rare: 1, when: (e) => e.night < 0.7 && e.cur.rain < 0.3 },
  { id: 'whale', name: '고래', hint: '수평선을 오래 바라보면', at: ['beach'], rare: 0.55, when: (e) => e.daylight > 0.35 && DRY(e) },
  { id: 'hermit', name: '소라게', hint: '발치의 모래밭', at: ['beach'], rare: 0.9, when: (e) => e.night < 0.8 && e.cur.rain < 0.3 },
  { id: 'pelican', name: '펠리컨', hint: '낮에 등불 위를 보세요', at: ['beach'], rare: 1, when: (e) => DAY(e) && DRY(e) },
  { id: 'fireworks', name: '불꽃놀이', hint: '맑은 밤, 방갈로 마을', at: ['beach'], rare: 1, when: (e) => NIGHT(e) && e.cur.rain < 0.1 && e.cur.fog < 0.3 },
  { id: 'glowsea', name: '빛나는 파도', hint: '깊은 밤의 물가', at: ['beach'], rare: 0.8, when: (e) => e.night > 0.95 && e.cur.rain < 0.2 },
  { id: 'seal', name: '물범', hint: '얼음 구멍을 지켜보면', at: ['ice'], rare: 1, when: (e) => e.night < 0.9 },
  { id: 'fox', name: '북극여우', hint: '눈 덮인 앞쪽 둑', at: ['ice'], rare: 1, when: (e) => e.night < 0.8 },
  { id: 'sled', name: '개썰매', hint: '먼 얼음 위를 달려요', at: ['ice'], rare: 0.9, when: (e) => e.daylight > 0.3 && e.cur.fog < 0.4 },
  { id: 'snowl', name: '흰올빼미', by: ['울음소리 녹음 felix.blume · CC0', 'https://freesound.org/people/felix.blume/sounds/612651/'], hint: '저녁에 등불 위를 보세요', at: ['ice'], rare: 1, when: (e) => e.night > 0.12 && DRY(e) },
  { id: 'dust', name: '다이아몬드 더스트', hint: '맑고 아주 추운 아침', at: ['ice'], rare: 0.9, when: (e) => e.hour > 6.5 && e.hour < 12 && CLEAR(e) },
  { id: 'petals', name: '꽃보라', hint: '벚나무에 바람이 불 때', at: ['valley'], rare: 0.9, when: (e) => e.night < 0.7 && DRY(e) },
];
export const sightById = Object.fromEntries(SIGHTS.map((s) => [s.id, s]));

/** 물속을 지나가는 바다거북 (물고기처럼 그린다) */
const TURTLE = { id: 'turtle', depth: [0.2, 0.8], power: 1, shape: { form: 'turtle' }, col: { back: '#6a4a24', side: '#b88a3e', belly: '#e8d08a', fin: '#7f9a5a', mark: '#4a5f34' } };
const TEX = {};
/** 동물 그림 한 장을 무늬로 (한 번만 만든다) */
function frame(id, name) {
  const key = id + name;
  if (TEX[key]) return TEX[key];
  const [w, h, fx, fy, b64] = ANIMALS[id][name], tex = new THREE.Texture(), im = new Image();
  tex.magFilter = tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  im.onload = () => { tex.image = im; tex.needsUpdate = true; f.ready = true; };
  im.src = 'data:image/png;base64,' + b64;
  const f = (TEX[key] = { tex, w, h, fx, fy, im, ready: false });
  return f;
}

export function createSights({ env, geo, boards, lampAt, ripple, splash, snow, sound }) {
  const { project, VIEW_W, DOCK } = geo, { board, lit } = boards, lampPos = lampAt || [DOCK.x, DOCK.y + 1, DOCK.z];
  const stand = (b, id, name, ...at) => b.stand(frame(id, name), ...at);
  /** 하늘에 점을 찍어 그리는 큰 판 (가로 전체 × 위쪽 230줄) */
  const SKY_H = 230;
  function skyBoard(z, order = 0, tall = SKY_H) {
    const c = document.createElement('canvas'), tex = new THREE.CanvasTexture(c), b = board({ order });
    c.width = VIEW_W;
    c.height = tall;
    tex.magFilter = tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    tex.colorSpace = THREE.SRGBColorSpace;
    const g = c.getContext('2d');
    b.put(tex, VIEW_W, tall, 0, 0, z);
    return { b, g, tex, w: VIEW_W, h: tall, begin() { g.clearRect(0, 0, VIEW_W, tall); }, end() { tex.needsUpdate = true; }, free() { b.hide(); tex.dispose(); } };
  }
  // ---------------------------------------------------------------- 볼거리마다의 연출
  // 돌려주는 것: life 길이(초), shot 사진을 찍는 때, focus() 사진 한가운데 [x, y, 확대], update(t, dt), 필요하면 over(g) 와 fish
  const LAMP = () => { const [px, py] = project(...lampPos); return [px, py]; };
  const SPECTRUM = [[255, 84, 74], [255, 150, 62], [255, 226, 96], [110, 214, 118], [86, 176, 240], [96, 112, 226], [166, 104, 214]];
  const MAKE = {
    rainbow() {
      const valley = place() === 'valley', [fx, fy] = project(5.2, 0, -10.2), cx = valley ? Math.round(fx) - 6 : 322, cy = valley ? Math.round(fy) + 6 : 232, R = valley ? 118 : 206, wide = valley ? 17 : 24, s = skyBoard(valley ? -8.0 : -14.7, valley ? 5 : 0), im = s.g.createImageData(s.w, s.h);
      for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) {
        const r = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), k = (R - r) / wide, k2 = (r - R - wide * 1.1) / (wide * 1.3), o = (y * s.w + x) * 4;
        if (k >= 0 && k < 1) { const q = clamp(k * 7 - 0.5, 0, 5.999), i = Math.floor(q), c = SPECTRUM[i].map((v, n) => v + (SPECTRUM[i + 1][n] - v) * (q - i)), a = Math.sin(clamp(k, 0, 1) * Math.PI) ** 0.7; im.data.set([c[0], c[1], c[2], 104 * a], o); }
        else if (k2 >= 0 && k2 < 1) { const c = SPECTRUM[Math.floor(k2 * 7)]; im.data.set([c[0], c[1], c[2], 20 * Math.sin(k2 * Math.PI)], o); }      // 바깥의 흐린 쌍무지개
        else if (k >= 1) im.data.set([255, 255, 240, 18 * (r / R) ** 3], o);       // 무지개 안쪽은 조금 밝다
      }
      s.g.putImageData(im, 0, 0);
      s.end();
      const life = 44;
      return { life, shot: 11, focus: () => (valley ? [cx, cy - 66, 1] : [cx - 70, 104, 0.5]), update(t) { s.b.u.uAlpha.value = ease(t / 7) * ease((life - t) / 9) * (0.55 + 0.45 * env.daylight) * (1 - env.cur.clouds * 0.35); lit(s.b, { floor: 0.2 }); s.b.u.uLight.value.setRGB(1, 1, 1); }, end: s.free };
    },
    meteor() {
      const s = skyBoard(-22.4), list = [], life = 22;
      let next = 0.6, n = 0, best = null;
      return { life, shot: null, focus: () => [best ? best[0] : 320, best ? best[1] : 60, 1], update(t, dt) {
        if ((next -= dt) < 0 && t < life - 2) { next = n++ % 4 === 3 ? 0.25 : rnd(0.8, 2.3); const a = rnd(0.36, 0.62); list.push({ x: rnd(120, 690), y: rnd(-14, 26), dx: -Math.cos(a), dy: Math.sin(a), v: rnd(230, 330), len: rnd(34, 74), t: 0, life: rnd(0.55, 0.95) }); }
        s.begin();
        for (let i = list.length - 1; i >= 0; i--) {
          const m = list[i], k = (m.t += dt) / m.life, hx = m.x + m.dx * m.v * m.t, hy = m.y + m.dy * m.v * m.t, on = Math.sin(clamp(k, 0, 1) * Math.PI) ** 0.6;
          if (k >= 1) { list.splice(i, 1); continue; }
          for (let j = 0; j < m.len; j++) { const q = 1 - j / m.len; s.g.fillStyle = `rgba(${j < 3 ? '255,255,255' : '190,220,255'},${on * q * q})`; s.g.fillRect(Math.round(hx - m.dx * j), Math.round(hy - m.dy * j), 1, 1); }
          s.g.fillStyle = `rgba(255,255,255,${on})`; s.g.fillRect(Math.round(hx) - 1, Math.round(hy), 2, 1);
          if (k > 0.35 && k < 0.6 && hx > 110 && hx < 530 && this.shot === null && t > 1.5) { best = [hx + 14, hy + 34]; this.shot = t; }
        }
        s.end();
        s.b.u.uLight.value.setRGB(1, 1, 1);
        s.b.u.uExp.value = 0.62;
      }, end: s.free };
    },
    geese() {
      const s = skyBoard(-14.7), left = Math.random() < 0.5, dir = left ? 1 : -1, n = 9 + Math.floor(Math.random() * 4), valley = place() === 'valley', y0 = valley ? 26 : rnd(42, 62), v = 25, F = ['up', 'mid', 'down', 'mid'].map((k) => frame('goose', k)), birds = [];
      for (let i = 0; i < n; i++) { const row = Math.ceil(i / 2), side = i % 2 ? 1 : -1; birds.push([row * 15.5 + rnd(-1.5, 1.5), row * side * (valley ? 2.6 : 5.2) + rnd(-1, 1), rnd(0, 4)]); }
      const span = Math.ceil(n / 2) * 15.5 + 40, life = (VIEW_W + span) / v, head = (t) => (left ? -20 + v * t : VIEW_W + 20 - v * t);
      return { life, shot: (VIEW_W * 0.5 + 20 + span * 0.3) / v, focus: () => [clamp(head(this_.t) - dir * span * 0.35, 60, 580), y0 + (valley ? 24 : 12), 1], update(t) {
        this_.t = t;
        s.begin();
        for (const [bx, by, p] of birds) { const f = F[Math.floor(t * 6.5 + p) & 3]; if (!f.ready) continue; const x = Math.round(head(t) - dir * bx), y = Math.round(y0 + by + Math.sin(t * 0.7) * 3 + Math.sin(t * 3 + p) * 0.8); s.g.save(); s.g.translate(x, y); if (!left) s.g.scale(-1, 1); s.g.drawImage(f.im, -f.fx, -f.fy); s.g.restore(); }
        s.end();
        lit(s.b, { floor: 0.05 });
      }, end: s.free };
    },
    balloon() {
      const b = board({ order: 0 }), left = Math.random() < 0.5, life = 84, f = frame('balloon', 'fly'), x = (t) => (left ? -34 + (t / life) * (VIEW_W + 40) : VIEW_W - (t / life) * (VIEW_W + 40)), y = (t) => Math.round(27 + Math.sin(t * 0.13 + 1) * 7);
      return { life, shot: 34, focus: () => [x(this_.t) + 17, y(this_.t) + 40, 1], update(t) { this_.t = t; if (f.ready) b.put(f.tex, f.w, f.h, Math.round(x(t)), y(t), -14.7); lit(b, { floor: 0.1 }); }, end: b.hide };
    },
    aurora() {
      const life = 52;
      return { life, shot: 17, focus: () => [300, 96, 0.5], update(t) { const ice = place() === 'ice', k = ease(t / 11) * ease((life - t) / 13); env.sky.aurora = ice ? Math.max(env.sky.aurora, 1.35 * k) : 0.9 * k; }, end() { env.sky.aurora = 0; } };        // 언 호수에서는 늘 흐르던 것이 온 하늘로 번진다
    },
    deer() {
      const b = board(), valley = place() === 'valley', z = valley ? -10.9 : 8.2, stop = valley ? 4.4 : 5.4, far = 14.2, v = 0.82, walk = (far - stop) / v, life = walk * 2 + 21;
      let last = [560, 320];
      return { life, shot: walk + 6, focus: () => [last[0], last[1] - 6, 2], update(t) {
        let x = stop, pose = 'stand', flip = true;
        if (t < walk) { x = far - v * t; pose = ['walk1', 'stand', 'walk2', 'stand'][Math.floor(t * 5.2) & 3]; }
        else if (t < walk + 21) { const q = t - walk; pose = q < 3 ? 'stand' : q < 11 ? 'drink' : q < 14 ? 'stand' : q < 18.5 ? 'drink' : 'stand'; }
        else { x = stop + v * (t - walk - 21); pose = ['walk1', 'stand', 'walk2', 'stand'][Math.floor(t * 5.2) & 3]; flip = false; }
        last = stand(b, 'deer', pose, x, Math.max(0.03, height(x, z)) - 0.02, z, flip, 1.0);
        if (pose === 'drink' && !valley && Math.random() < 0.02) ripple(x - 1.1, z - 0.9, 0.3);
        lit(b, { floor: 0.12 });
      }, end: b.hide };
    },
    otter() {
      const b = board({ order: 4 }), from = [11.2, -1.6], to = [1.4, 1.2], v = 1.15, swim = Math.hypot(to[0] - from[0], to[1] - from[1]) / v, life = swim + 19;
      let ring = 0, last = [400, 250], gone = false;
      return { life, shot: swim + 5, focus: () => [last[0], last[1], 2], update(t, dt) {
        const k = Math.min(1, t / swim), q = t - swim, wob = Math.sin(t * 0.9) * 0.35;
        let x = from[0] + (to[0] - from[0]) * k, z = from[1] + (to[1] - from[1]) * k + wob * Math.sin(k * Math.PI);
        if (q > 0) x -= q * 0.06;
        if (depthAt(x, z) < 0.05) { b.hide(); return; }
        if (q > 16) { if (!gone) { gone = true; splash(x, z, 0.7); sound.plop(0.45); } b.hide(); return; }
        const step2 = Math.floor(t * (q > 0 ? 1.6 : 4)) & 1;
        last = stand(b, 'otter', (q > 0 ? 'lie' : 'swim') + (step2 + 1), x, 0, z, true);
        if ((ring -= dt) < 0) { ring = q > 0 ? 1.5 : 0.34; ripple(x + (q > 0 ? 0 : 0.35), z, q > 0 ? 0.55 : 0.6); }
        lit(b, { floor: 0.14 });
      }, end: b.hide };
    },
    school() {
      const n = 52, sp = byId.binge, list = [], A = [-9.5, -6.2], B = [3.5, 0.6], C = [10.8, 5.8], life = 25;
      for (let i = 0; i < n; i++) { const a = rnd(0, TAU), r = Math.sqrt(Math.random()); list.push({ sp, len: rnd(12.5, 16), a: Math.cos(a) * r * 2.3, b: Math.sin(a) * r * 1.35, p: rnd(0, 6), lag: rnd(0, 0.03), x: -99, z: -99, d: 0.25, head: 0, swim: rnd(0, 6), bend: 0, fade: 0, up: true, hidden: false }); }
      const at = (k) => { const q = 1 - k; return [q * q * A[0] + 2 * q * k * B[0] + k * k * C[0], q * q * A[1] + 2 * q * k * B[1] + k * k * C[1]]; };
      return { life, fish: list, shot: 12, focus: () => { const [x, z] = at(this_.t / life), [px, py] = project(x, 0, z); return [px, py, 1]; }, update(t, dt) {
        this_.t = t;
        for (const f of list) {
          const k = clamp(t / life - f.lag, 0, 1), [x, z] = at(k), [x2, z2] = at(Math.min(1, k + 0.02)), h = Math.atan2(z2 - z, x2 - x), sw = Math.sin(t * 1.1 + f.a) * 0.35;
          f.x = x + Math.cos(h) * f.a - Math.sin(h) * (f.b + sw);
          f.z = z + Math.sin(h) * f.a + Math.cos(h) * (f.b + sw);
          f.head = h + Math.cos(t * 1.1 + f.a) * 0.18;
          f.swim += dt * 13;
          f.bend = Math.sin(t * 5 + f.p) * 0.25;
          f.d = 0.15 + 0.1 * Math.sin(f.p);
          f.hidden = depthAt(f.x, f.z) < 0.08;
          f.fade = clamp(Math.min(t / 2.5, (life - t) / 2.5), 0, 1) * (0.75 + 0.25 * Math.sin(t * 3 + f.p * 2));
        }
      }, end() { } };
    },
    king() {
      const b = board({ order: 6 }), [X, Y, Z] = lampPos, dive = [DOCK.x + 3.4, 0, DOCK.z - 2.3], A = [X + 12, Y + 5.6, Z - 3], T1 = 2.4, T2 = 9.4, T3 = 10.2, T4 = 10.9, T5 = 12.3, T6 = 18.8, life = 21.4, mixV = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k), P = [X, Y, Z];
      let last = LAMP(), hit = false, out = false;
      const flap = (t) => (Math.floor(t * 12) & 1 ? '1' : '2');
      return { life, shot: 5, near: true, focus: () => [last[0] + 3, last[1] - 1, 3], update(t) {
        if (t < T1) { const k = ease(t / T1), p = mixV(A, P, k); p[1] -= Math.sin(k * Math.PI) * 1.1; stand(b, 'king', 'fly' + flap(t), ...p, true); }
        else if (t < T2) last = stand(b, 'king', 'perch', X, Y, Z, Math.floor(t * 0.7) % 4 === 3);
        else if (t < T3) { const k = ((t - T2) / (T3 - T2)) ** 1.5; stand(b, 'king', 'dive', ...mixV(P, dive, k)); }
        else if (t < T4) { b.hide(); if (!hit) { hit = true; splash(dive[0], dive[2], 0.55); sound.plop(0.4); } }
        else if (t < T5) { const k = (t - T4) / (T5 - T4), p = mixV(dive, P, ease(k)); p[1] += Math.sin(k * Math.PI) * 0.6; if (!out) { out = true; splash(dive[0], dive[2], 0.3); } stand(b, 'king', 'back' + flap(t), ...p, true); }
        else if (t < T6) last = stand(b, 'king', 'fish', X, Y, Z, false);
        else { const k = (t - T6) / (life - T6), p = mixV(P, [X + 11, Y + 6.5, Z - 4], k * k); stand(b, 'king', 'back' + flap(t), ...p, false); }
        lit(b, { floor: 0.1 });
      }, end: b.hide };
    },
    owl(kind = 'owl') {
      const b = board({ order: 6 }), [X, Y, Z] = lampPos, A = [X + 10.5, Y + 4.6, Z - 5], T1 = 3.4, life = 30, T6 = life - 3.2, mixV = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
      let last = LAMP(), hoot = 1.8;
      sound.fetchOwl?.();                                                        // 날아오는 동안 울음소리를 받아 둔다
      return { life, shot: 6, near: true, focus: () => [last[0], last[1], 3], update(t, dt) {
        const flap = Math.floor(t * 5) % 3 ? 'fly2' : 'fly1';
        if (t < T1) { const k = ease(t / T1), p = mixV(A, [X, Y + 0.2, Z], k); p[1] -= Math.sin(k * Math.PI) * 1.3; stand(b, kind, flap, ...p, true); }
        else if (t < T6) { const q = t - T1; last = stand(b, kind, q % 5.2 < 0.18 ? 'blink' : Math.floor(q / 4) % 2 ? 'side' : 'open', X, Y, Z, Math.floor(q / 8) % 2 === 1); if ((hoot -= dt) < 0) { hoot = Infinity; sound.hoot(); } }      // 내려앉아 한 구절 울고, 쉬었다가 한 번 더 운다

        else { const k = (t - T6) / (life - T6), p = mixV([X, Y + 0.2, Z], [X - 6, Y + 6, Z - 6], k * k); stand(b, kind, flap, ...p, true); }
        lit(b, { lamp: 0.55, floor: 0.16 });
      }, end: b.hide };
    },
    bear() {
      const b = board({ order: 4 }), z = -11.02, from = -14.2, stop = -7.0, v = 0.95, walk = (stop - from) / v, life = walk * 2 + 14;
      let last = [150, 90];
      return { life, shot: walk + 5.5, focus: () => [last[0], last[1], 2], update(t) {
        let x = stop, pose = 'walk1', flip = false;
        if (t < walk) { x = from + v * t; pose = Math.floor(t * 3.4) & 1 ? 'walk1' : 'walk2'; }
        else if (t < walk + 14) { const q = t - walk; pose = q < 3.2 ? 'sniff' : q < 10.5 ? 'stand' : 'sniff'; }
        else { x = stop - v * (t - walk - 14); pose = Math.floor(t * 3.4) & 1 ? 'walk1' : 'walk2'; flip = true; }
        last = stand(b, 'bear', pose, x, height(x, z) - 0.03, z, flip);
        lit(b, { floor: 0.14 });
      }, end: b.hide };
    },
    leaves: () => gust(18),
    petals: () => gust(20),
    dragonfly() {
      const life = 40, list = Array.from({ length: 11 }, (_, i) => ({ x: rnd(-60, 700), y: rnd(120, 300), hx: rnd(150, 420), hy: rnd(215, 300), t: rnd(0, 2), dir: 1, v: 0, p: rnd(0, 6), i }));
      return { life, shot: 13, focus: () => [this_.c?.[0] ?? 280, this_.c?.[1] ?? 255, 2], update(t, dt) {
        for (const d of list) {
          if ((d.t -= dt) < 0) { d.t = rnd(0.5, 2.6); d.hx = t > life - 6 ? (d.i % 2 ? 720 : -60) : rnd(130, 440); d.hy = rnd(205, 305); }
          const dx = d.hx - d.x, dy = d.hy - d.y, far = Math.hypot(dx, dy), v = Math.min(150, far * 3.2);
          if (far > 1) { d.x += (dx / far) * v * dt; d.y += (dy / far) * v * dt; if (Math.abs(dx) > 4) d.dir = Math.sign(dx); }
        }
        this_.c = [clamp(list[0].x, 90, 550), clamp(list[0].y, 60, 300)];
      }, over(g, bright) {
        for (const d of list) {
          const x = Math.round(d.x), y = Math.round(d.y + Math.sin(this_.time * 5 + d.p) * 1.2), s = d.dir;
          g.globalAlpha = 0.5 * bright; g.fillStyle = '#eef8fa';
          if (Math.floor(this_.time * 22 + d.i) & 1) { g.fillRect(x - 1, y - 3, 1, 3); g.fillRect(x + 1, y - 3, 1, 3); g.fillRect(x - 2, y - 3, 1, 1); g.fillRect(x + 2, y - 3, 1, 1); } else { g.fillRect(x - 2, y - 1, 5, 1); g.fillRect(x - 1, y + 1, 1, 2); g.fillRect(x + 1, y + 1, 1, 2); }
          g.globalAlpha = bright; g.fillStyle = '#d63a2a'; g.fillRect(s > 0 ? x - 5 : x, y, 6, 1); g.fillStyle = '#f0684a'; g.fillRect(x - (s > 0 ? 1 : 0), y, 2, 1); g.fillStyle = '#5a1a16'; g.fillRect(x + s * 2, y, 1, 1);
        }
        g.globalAlpha = 1;
      }, end() { } };
    },
    butterfly() {
      const life = 40, mid = [rnd(220, 420), rnd(266, 300)], TONES = [['#ffffff', '#f3e8c8'], ['#ffd84a', '#f0a830'], ['#ffffff', '#f3e8c8'], ['#8fc4ff', '#4f8ee0'], ['#ffb0cc', '#ee7dab']], list = Array.from({ length: 13 }, (_, i) => ({ x: i % 2 ? rnd(660, 760) : rnd(-90, -20), y: rnd(240, 330), hx: rnd(140, 520), hy: rnd(255, 330), t: rnd(0, 2), p: rnd(0, 6), c: TONES[i % 5], i }));
      return { life, shot: 15, focus: () => [this_.c?.[0] ?? 320, this_.c?.[1] ?? 290, 2], update(t, dt) {
        for (const d of list) {
          if ((d.t -= dt) < 0) { d.t = rnd(1.2, 3.5); d.hx = t > life - 9 ? (d.i % 2 ? 740 : -70) : mid[0] + rnd(-52, 52); d.hy = clamp(mid[1] + rnd(-27, 27), 236, 332); }
          const dx = d.hx - d.x, dy = d.hy - d.y, far = Math.hypot(dx, dy) || 1, v = Math.min(46, far * 1.4);
          d.x += (dx / far) * v * dt + Math.sin(this_.time * 7 + d.p) * 10 * dt;
          d.y += (dy / far) * v * dt + Math.cos(this_.time * 9 + d.p) * 22 * dt;
        }
        mid[0] += Math.sin(t * 0.21) * 5 * dt;                                          // 한데 모여 팔랑이다가 흩어진다
        this_.c = mid;
      }, over(g, bright) {
        g.globalAlpha = bright;
        for (const d of list) {
          const x = Math.round(d.x), y = Math.round(d.y), f = Math.floor(this_.time * 9 + d.p) % 3, [a, b2] = d.c;
          g.fillStyle = a;
          if (f === 0) { g.fillRect(x - 3, y - 2, 2, 3); g.fillRect(x, y - 2, 2, 3); g.fillStyle = b2; g.fillRect(x - 2, y + 1, 1, 2); g.fillRect(x, y + 1, 1, 2); }
          else if (f === 1) { g.fillRect(x - 2, y - 3, 1, 3); g.fillRect(x, y - 3, 1, 3); g.fillStyle = b2; g.fillRect(x - 2, y, 1, 1); g.fillRect(x, y, 1, 1); }
          else { g.fillRect(x - 1, y - 3, 2, 3); g.fillStyle = b2; g.fillRect(x - 1, y - 1, 2, 1); }
          g.fillStyle = '#3a2a2a'; g.fillRect(x - 1, y - 1, 1, 3);
        }
        g.globalAlpha = 1;
      }, end() { } };
    },
  };
  // ---------------------------------------------------------------- 얼음 호수의 볼거리
  Object.assign(MAKE, {
    snowl: () => MAKE.owl('snowl'),
    seal() {
      const b = board({ order: 4 }), [hx, hz] = pick(HOLES.filter(([x]) => x > -6 && x < 8)), z = hz + 0.16, life = 31;
      let last = project(hx, 0.3, hz), rip = 0, blew = false;
      return { life, shot: 7, focus: () => [last[0], last[1] - 5, 3], update(t, dt) {
        const q = t < 1.2 ? 'peek' : t > life - 1.4 ? 'peek' : (t % 9.5) < 4.2 ? 'up' : (t % 9.5) < 7.2 ? 'look' : 'nod';
        if (t < 0.4 || t > life - 0.5) { if (t > life - 0.5 && !blew) { blew = true; splash(hx, hz, 0.4); sound.plop(0.4); } b.hide(); return; }
        if ((rip -= dt) < 0) { rip = 1.9; ripple(hx, hz, 0.4); }
        last = stand(b, 'seal', q, hx, Math.sin(t * 1.7) * 0.02, z, Math.floor(t / 9.5) % 2 === 1);
        lit(b, { floor: 0.14 });
      }, end: b.hide };
    },
    fox() {
      const b = board({ order: 6 }), from = 13.8, stop = 1.6, v = 1.15, walk = (from - stop) / v, life = walk + 24;
      let last = [420, 330], hit = false;
      return { life, shot: walk + 3.35, focus: () => [last[0], last[1] - 8, 2], update(t) {
        let x = stop, z = 8.75, y = 0, pose = 'sit', flip = true;
        const q = t - walk;
        if (q < 0) { x = from - v * t; pose = Math.floor(t * 5.4) & 1 ? 'walk1' : 'walk2'; }
        else if (q < 2.6) pose = 'sniff';                                          // 눈 밑의 소리에 귀를 기울이다가
        else if (q < 3.05) { const k = (q - 2.6) / 0.45; x = stop - 0.55 * k; y = 0.85 * Math.sin(k * 1.4); pose = 'leap'; }
        else if (q < 3.5) { const k = (q - 3.05) / 0.45; x = stop - 0.55 - 0.45 * k; y = 0.84 * Math.cos(k * 1.5); pose = 'dive'; }
        else if (q < 6.4) { x = stop - 1.0; pose = 'stuck'; if (!hit) { hit = true; const [px, py] = project(x, height(x, z), z); snow(px, py); } }      // 코부터 눈에 박힌다
        else if (q < 11) x = stop - 1.0;
        else { x = stop - 1.0 - v * (q - 11); pose = Math.floor(t * 5.4) & 1 ? 'walk1' : 'walk2'; }
        last = stand(b, 'fox', pose, x, height(x, z) + y, z, flip);
        lit(b, { floor: 0.12 });
      }, end: b.hide };
    },
    sled() {
      const team = Array.from({ length: 4 }, () => board({ order: 2 })), cart = board({ order: 2 }), life = 24, v = 1.32, left = Math.random() < 0.5, dir = left ? 1 : -1, z = -5.95;
      let last = [320, 200];
      return { life, shot: 11, focus: () => [last[0], last[1] - 4, 2], update(t) {
        const x0 = dir * (-14.6 + v * t);
        team.forEach((b, i) => { stand(b, 'dog', Math.floor(t * 6.5 + i * 0.7) & 1 ? 'run1' : 'run2', x0 + dir * (1.6 + (i >> 1) * 0.95 + (i & 1) * 0.12), Math.abs(Math.sin(t * 20 + i)) * 0.02, z + (i & 1 ? 0.2 : -0.12), !left); lit(b, { floor: 0.12 }); });
        last = stand(cart, 'sled', 'go', x0, 0, z, !left);
        lit(cart, { floor: 0.12 });
      }, over(g) { // 개들을 잇는 줄
        const x0 = last[0], y0 = last[1] + 6;
        g.fillStyle = 'rgba(60,40,30,.7)';
        for (let i = 0; i < 62; i++) g.fillRect(Math.round(x0 + dir * (10 + i)), Math.round(y0 - 1 + Math.sin(i * 0.1) * 0.6), 1, 1);
      }, end() { for (const b of [...team, cart]) b.hide(); } };
    },
    dust() {
      const life = 40, bits = Array.from({ length: 260 }, () => ({ x: rnd(0, 640), y: rnd(20, 330), v: rnd(3, 9), p: rnd(0, 9), s: rnd(2, 6) })), sx = 478, sy = 45;
      return { life, shot: 16, focus: () => [sx + 60, sy + 34, 1], update(t, dt) { this.k = ease(t / 7) * ease((life - t) / 8); for (const m of bits) { m.y += m.v * dt; m.x += Math.sin(m.p + m.y * 0.05) * 5 * dt; if (m.y > 330) { m.y = 10; m.x = rnd(0, 640); } } }, over(g, bright) {
        const k = (this.k || 0) * bright;
        g.save();
        g.globalCompositeOperation = 'lighter';
        const glow = (x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, 'rgba(255,240,200,0)'); g.globalAlpha = a * k; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
        glow(sx, sy, 34, 'rgba(255,248,224,1)', 0.8);
        for (let y = -38; y < 60; y++) { const a = 0.26 * (1 - Math.abs(y - 6) / 62) * k; if (a > 0) { g.globalAlpha = a; g.fillStyle = '#fff0c8'; g.fillRect(sx - 1, sy + y, 3, 1); } }                    // 해기둥
        for (const [r, w, a] of [[40, 3, 0.3], [43, 2, 0.14]]) for (let i = 0; i < 380; i++) { const q = (i / 380) * TAU, x = Math.round(sx + Math.cos(q) * r), y = Math.round(sy + Math.sin(q) * r); if (y > 150 || y < 0) continue; g.globalAlpha = a * k * (0.65 + 0.35 * Math.abs(Math.cos(q))); g.fillStyle = r === 40 ? '#ffd9b0' : '#cfe8ff'; g.fillRect(x, y, 1, w > 2 ? 2 : 1); }      // 햇무리
        for (const s of [-1, 1]) { glow(sx + s * 41, sy, 9, 'rgba(255,214,170,1)', 0.75); glow(sx + s * 44, sy, 6, 'rgba(200,226,255,1)', 0.5); }      // 양옆의 무리해
        for (const m of bits) { const a = Math.max(0, Math.sin(this_.time * m.s + m.p)) ** 7 * k; if (a < 0.06) continue; g.globalAlpha = a; g.fillStyle = '#ffffff'; g.fillRect(Math.round(m.x), Math.round(m.y), 1, 1); if (a > 0.6) { g.globalAlpha = a * 0.5; g.fillStyle = '#ffeec0'; g.fillRect(Math.round(m.x) - 1, Math.round(m.y), 3, 1); g.fillRect(Math.round(m.x), Math.round(m.y) - 1, 1, 3); } }
        g.restore();
      }, end() { } };
    },
  });
  // ---------------------------------------------------------------- 바닷가의 볼거리
  Object.assign(MAKE, {
    dolphin() {
      const pod = Array.from({ length: 4 }, (_, i) => ({ b: board({ order: 2 }), lag: i * 1.55 + rnd(-0.3, 0.3), z: -12.7 + (i % 3) * 0.55, up: rnd(1.25, 1.75), n: -1, out: false })), v = 1.75, T = 2.5, AIR = 1.05, life = 15;
      let last = [250, 160];
      return { life, shot: 4.6, focus: () => [last[0], last[1], 1], update(t) {
        for (const [i, d] of pod.entries()) {
          const q = t - d.lag, turn = Math.floor(q / T), k = (q - turn * T) / AIR, x = -11.5 + v * q;
          if (q < 0 || k >= 1 || x > 3.4) { if (d.out) { d.out = false; splash(x, d.z, 0.5); if (i < 2) sound.plop(0.2); } d.b.hide(); continue; }
          if (d.n !== turn) { d.n = turn; d.out = true; splash(x, d.z, 0.4); }
          const p = stand(d.b, 'dolphin', k < 0.18 ? 'up' : k < 0.38 ? 'rise' : k < 0.6 ? 'top' : k < 0.82 ? 'fall' : 'dive', x, d.up * Math.sin(k * Math.PI) - 0.12, d.z);
          if (i === 1) last = [p[0] + 6, p[1] + 14];
          lit(d.b, { floor: 0.1 });
        }
      }, end() { for (const d of pod) d.b.hide(); } };
    },
    turtle() {
      const f = { sp: TURTLE, len: 46, x: 12, z: 3.4, d: 0.35, head: Math.PI, swim: 0, bend: 0, fade: 0, up: false, hidden: false }, A = [11.4, 3.9], B = [4.5, -1.8], C = [-7.6, 1.9], life = 42;
      const at = (k) => { const q = 1 - k; return [q * q * A[0] + 2 * q * k * B[0] + k * k * C[0], q * q * A[1] + 2 * q * k * B[1] + k * k * C[1]]; };
      let breath = 0;
      return { life, fish: [f], shot: 16, focus: () => { const [px, py] = project(f.x, 0, f.z); return [px, py, 2]; }, update(t, dt) {
        const k = clamp(t / life, 0, 1), [x, z] = at(k), [x2, z2] = at(Math.min(1, k + 0.01)), rest = Math.sin(t * 0.42) > 0.86;                            // 가끔 물 위로 고개를 내밀고 숨을 쉰다
        f.head = Math.atan2(z2 - z, x2 - x) + Math.sin(t * 0.5) * 0.12;
        f.x = x; f.z = z + Math.sin(t * 0.37) * 0.25;
        f.swim += dt * (rest ? 1.6 : 4.2);
        f.up = rest;
        f.d = rest ? 0 : 0.45;
        f.fade = clamp(Math.min(t / 3, (life - t) / 3), 0, 1);
        if (rest && (breath -= dt) < 0) { breath = 1.1; ripple(f.x - 0.9, f.z, 0.6); }
      }, end() { } };
    },
    whale() {
      const b = board({ order: 3 }), z = -15.6, x0 = rnd(-8.5, -3.5), v = 0.3, life = 25;
      let last = [200, 140], spout = -9;
      return { life, shot: 9.6, focus: () => [last[0], last[1] - 6, 1], update(t) {
        const q = t % 13.5, x = x0 + v * t + (t > 13.5 ? 1.4 : 0);
        this_.time2 = q;
        if (t > 23) return b.hide();
        const pose = q < 0.7 ? 'back1' : q < 4.6 ? 'back2' : q < 5.6 ? 'back3' : q < 7.6 ? '' : q < 7.95 ? 'tail1' : q < 8.4 ? 'tail2' : q < 10.6 ? 'tail3' : q < 11.1 ? 'tail4' : q < 11.4 ? 'tail2' : q < 11.8 ? 'tail1' : '';
        if (q > 1.2 && spout < 0) { spout = 0; sound.blow(); }
        if (q > 5.6) spout = -9;
        if (spout >= 0) this_.spout = [x + 0.55, z, q - 1.2]; else this_.spout = null;
        if (!pose) return b.hide();
        last = stand(b, 'whale', pose, x + (pose.startsWith('tail') ? -0.4 : 0), 0, z);
        lit(b, { floor: 0.08 });
      }, over(g, bright) {
        const s = this_.spout;
        if (!s || s[2] < 0 || s[2] > 2.6) return;
        const [px, py] = project(s[0], 0.36, s[1]), k = s[2] / 2.6;
        for (let i = 0; i < 46; i++) { const a = (i / 46 - 0.5) * 1.1, r = 15 * Math.min(1, k * 2.6) * (0.35 + 0.65 * ((i * 7.31) % 1)), fall = 9 * k * k * ((i * 3.7) % 1); g.globalAlpha = bright * (1 - k) * 0.9; g.fillStyle = i % 3 ? '#ffffff' : '#d8ecf6'; g.fillRect(Math.round(px + Math.sin(a) * r * (0.5 + k)), Math.round(py - Math.cos(a) * r + fall), 1, 1); }
        g.globalAlpha = 1;
      }, end() { this_.spout = null; b.hide(); } };
    },
    hermit() {
      const b = board({ order: 6 }), life = 46, x0 = 0.9, dir = -1;
      let x = x0, last = [360, 340], hide = 0, wait = rnd(5, 9);
      return { life, shot: 9, focus: () => [last[0], last[1] - 4, 3], update(t, dt) {
        if (hide > 0) hide -= dt; else { x += dir * 0.17 * dt * (Math.sin(t * 1.3) > -0.4 ? 1 : 0); if ((wait -= dt) < 0) { wait = rnd(8, 14); hide = rnd(1.6, 2.6); } }      // 가다가 멈칫하고, 가끔 껍데기 속으로 숨는다
        const z = shoreAt(x) + 0.62 + Math.sin(t * 0.21) * 0.12, still = Math.sin(t * 1.3) <= -0.4;
        last = stand(b, 'hermit', hide > 0 ? 'hide' : still ? 'walk1' : Math.floor(t * 5) & 1 ? 'walk1' : 'walk2', x, Math.max(0.03, height(x, z)) - 0.02, z, true);
        b.u.uAlpha.value = Math.min(1, t * 1.5, (life - t) * 1.5);
        lit(b, { floor: 0.14 });
      }, end: b.hide };
    },
    pelican() {
      const b = board({ order: 6 }), [X, Y, Z] = lampPos, A = [X + 12, Y + 5.2, Z - 4], T1 = 3.2, life = 27, T6 = life - 3, mixV = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
      let last = LAMP();
      return { life, shot: 7, near: true, focus: () => [last[0] + 3, last[1] - 2, 3], update(t) {
        const flap = Math.floor(t * 4.2) & 1 ? 'fly1' : 'fly2';
        if (t < T1) { const k = ease(t / T1), p = mixV(A, [X, Y + 0.3, Z], k); p[1] -= Math.sin(k * Math.PI) * 1.2; stand(b, 'pelican', flap, ...p, true); }
        else if (t < T6) { const q = t - T1, gulp = q % 7.5 > 6.1; last = stand(b, 'pelican', gulp ? 'gulp' : 'perch', X, Y, Z, Math.floor(q / 9) % 2 === 1); }
        else { const k = (t - T6) / (life - T6), p = mixV([X, Y + 0.3, Z], [X + 11, Y + 6, Z - 6], k * k); stand(b, 'pelican', flap, ...p, false); }
        lit(b, { floor: 0.1 });
      }, end: b.hide };
    },
    fireworks() {
      const s = skyBoard(-14.9, 0, 200), life = 30, bits = [], TONE = [['#ffd45e', '#fff3b8', '#ff9a3c'], ['#ff6f8f', '#ffd0dc', '#ff4a6a'], ['#6fd0ff', '#e0f6ff', '#3f9cf0'], ['#9ff08a', '#f0ffe0', '#5fcf5a'], ['#d8a0ff', '#f6e8ff', '#a86af0'], ['#ffffff', '#ffe9b0', '#ffc85e']];
      let next = 0.4, shells = [], n = 0, best = [250, 70];
      const burst = (x, y, big) => { const c = TONE[Math.floor(Math.random() * TONE.length)], kind = Math.random(), m = Math.round((kind < 0.3 ? 64 : 120) * big); best = [x, y + 14]; for (let i = 0; i < m; i++) { const a = rnd(0, TAU), sp = kind < 0.3 ? 54 * big * (0.95 + 0.1 * Math.random()) : 64 * big * Math.sqrt(Math.random()); bits.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.92, t: 0, life: rnd(1.1, 1.9) * (kind > 0.75 ? 1.35 : 1), c: c[Math.floor(Math.random() * 3)], wil: kind > 0.75 }); } sound.pop(0.5 + 0.5 * big); };
      return { life, shot: 7.2, focus: () => [clamp(best[0], 110, 530), clamp(best[1], 60, 130), 1], update(t, dt) {
        if ((next -= dt) < 0 && t < life - 3.5) { const last = t > life - 8; next = last ? rnd(0.25, 0.5) : n % 4 === 3 ? rnd(0.3, 0.5) : rnd(1.1, 2.4); n++; const x = rnd(110, 330); shells.push({ x, y: 150, to: rnd(34, 84), vx: rnd(-6, 6), big: rnd(0.75, 1.2) }); }
        s.begin();
        shells = shells.filter((q) => { q.y -= (q.y - q.to + 14) * 2.1 * dt; q.x += q.vx * dt; if (q.y < q.to + 6) { burst(Math.round(q.x), Math.round(q.y), q.big); return false; } s.g.fillStyle = '#ffe9b0'; s.g.fillRect(Math.round(q.x), Math.round(q.y), 1, 2); s.g.fillStyle = 'rgba(255,190,110,.5)'; s.g.fillRect(Math.round(q.x), Math.round(q.y) + 2, 1, 4); return true; });
        for (let i = bits.length - 1; i >= 0; i--) {
          const q = bits[i], k = (q.t += dt) / q.life;
          if (k >= 1) { bits.splice(i, 1); continue; }
          q.vx *= 1 - dt * 1.5; q.vy = q.vy * (1 - dt * 1.5) + (q.wil ? 17 : 11) * dt; q.x += q.vx * dt; q.y += q.vy * dt;
          if (k > 0.6 && Math.sin(q.t * 40 + i) > 0.2) continue;                      // 스러지며 깜박인다
          s.g.globalAlpha = Math.min(1, (1 - k) * 1.8); s.g.fillStyle = q.c; s.g.fillRect(Math.round(q.x), Math.round(q.y), 1, 1);
          if (k < 0.55) { s.g.globalAlpha *= 0.45; s.g.fillRect(Math.round(q.x - q.vx * 0.05), Math.round(q.y - q.vy * 0.05), 1, 1); }
        }
        s.g.globalAlpha = 1;
        s.end();
        s.b.u.uLight.value.setRGB(1, 1, 1);
        s.b.u.uExp.value = 0.8;
      }, end: s.free };
    },
    glowsea() {
      const life = 62, pts = Array.from({ length: 130 }, () => { const x = rnd(-12, 12.6); return { x, v: rnd(0, 1) ** 1.6 * 2.6, p: rnd(0, 40), s: rnd(0.5, 1.4) }; });
      return { life, shot: 17, tide: 0, focus: () => [330, 320, 1], update(t) { this.tide = ease(t / 8) * ease((life - t) / 9) * ease((env.night - 0.5) / 0.4); }, over(g) {
        g.save();
        g.globalCompositeOperation = 'lighter';
        for (const q of pts) { // 물가에서 반짝이는 작은 것들
          const a = Math.max(0, Math.sin(this_.time * q.s + q.p)) ** 6 * cur.tide, z = shoreAt(q.x) - 0.15 - q.v;
          if (a < 0.05 || depthAt(q.x, z) < 0.01) continue;
          const [px, py] = project(q.x + Math.sin(this_.time * 0.3 + q.p) * 0.1, 0, z).map(Math.round);
          g.globalAlpha = a; g.fillStyle = '#7ff4ff'; g.fillRect(px, py, 1, 1);
          g.globalAlpha = a * 0.4; g.fillStyle = '#2fb4ff'; g.fillRect(px - 1, py, 3, 1); g.fillRect(px, py - 1, 1, 3);
        }
        g.restore();
      }, end() { } };
    },
  });
  /** 바람이 불어 잎이나 꽃잎이 한꺼번에 날린다 */
  const gust = (life) => ({ life, shot: 8.5, focus: () => [300, 170, 1], gust: 0, update(t) { this.gust = ease(t / 3) * ease((life - t) / 5); env.cur.wind = Math.max(env.cur.wind, 0.95 * this.gust); }, end() { } });
  const this_ = { t: 0, time: 0, c: null };
  // ---------------------------------------------------------------- 반딧불이: 맑은 밤에 가끔 물가에서 깜박이며 떠다닌다. 다른 볼거리와 함께 나올 수 있다
  const flies = { list: [], t: 0, life: 0, amount: 0, wait: rnd(4, 14), taken: false };
  function hatch() {
    // 앉은 자리 곁, 왼쪽 갈대, 앞쪽 풀숲 둘, 오른쪽 물가, 건너편 숲가 둘
    const groups = [[DOCK.x + 2.2, DOCK.z - 0.9, 3, 1.4, 11], [-11.4, 2.6, 1.5, 3, 8], [rnd(-6, -1), 6.6, 4.4, 0.8, 12], [rnd(4, 8), 6.5, 4.2, 0.9, 12], [10.6, 2.2, 1.9, 3, 12], [rnd(-8, -2), -6.6, 4.4, 1, 10], [rnd(3, 8), -6.2, 4, 1, 10]];
    flies.list = groups.flatMap(([cx, cz, rx, rz, n]) => Array.from({ length: n }, () => { const a = rnd(0, TAU), r = Math.sqrt(Math.random()); return { x: cx + Math.cos(a) * r * rx, z: cz + Math.sin(a) * r * rz, y: rnd(0.4, 2.3), p: rnd(0, 40), q: rnd(0, 40), s: rnd(0.22, 0.42), beat: rnd(2.6, 5.2) }; }));
    Object.assign(flies, { t: 0, life: rnd(55, 85), taken: false });
  }
  /** 반딧불이 한 마리의 자리와 밝기 */
  const flyAt = (f, t) => { const c = ((t + f.q) % f.beat) / f.beat; return [f.x + Math.sin(t * f.s + f.p) * 1.1 + Math.sin(t * f.s * 2.7 + f.q) * 0.35, Math.max(0.2, f.y + Math.sin(t * f.s * 1.9 + f.q) * 0.45), f.z + Math.cos(t * f.s * 0.8 + f.p) * 0.9, ease(c / 0.14) * (1 - ease((c - 0.42) / 0.34))]; };
  function glowworms(dt, onShot) {
    if (flies.life > 0) {
      flies.t += dt;
      flies.amount = ease(flies.t / 7) * ease((flies.life - flies.t) / 9) * ease((env.night - 0.45) / 0.35) * (1 - Math.min(1, env.cur.rain * 2)) * (1 - env.cur.snow);
      if (!flies.taken && flies.t > 16 && flies.amount > 0.8) { flies.taken = true; const [x, y] = project(DOCK.x + 1.6, 1, DOCK.z - 1); onShot('firefly', [x, y - 8, 1]); }
      if (flies.t >= flies.life) { Object.assign(flies, { life: 0, amount: 0, list: [], wait: rnd(110, 320) }); }
    } else if (place() !== 'beach' && place() !== 'ice' && NIGHT(env) && DRY(env) && env.cur.fog < 0.6 && (flies.wait -= dt) < 0) hatch();
  }
  /** 불빛 하나의 그림: 가운데는 밝고 둘레는 은은하다 (한 번만 만든다) */
  const bulbs = {};
  function bulb(R) {
    if (bulbs[R]) return bulbs[R];
    const c = document.createElement('canvas'), g = c.getContext('2d');
    c.width = c.height = R * 2 + 1;
    for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
      const d = Math.hypot(x, y) / (R + 0.4);
      if (d >= 1) continue;
      g.globalAlpha = d < (R > 3 ? 0.2 : 0.01) ? 1 : (1 - d) ** 1.7 * 0.78;
      g.fillStyle = d < 0.3 ? '#f6ffbe' : '#b4ea3c';
      g.fillRect(x + R, y + R, 1, 1);
    }
    return (bulbs[R] = c);
  }
  function drawFlies(g) {
    if (flies.amount < 0.02) return;
    g.save();
    g.globalCompositeOperation = 'lighter';
    for (const f of flies.list) {
      const [x, y, z, k] = flyAt(f, this_.time), a = k * flies.amount;
      if (a < 0.04) continue;
      const [px, py] = project(x, y, z).map(Math.round);
      const c = bulb(z > 0.5 ? 5 : 3);                                                              // 가까운 것은 불빛이 크다
      g.globalAlpha = a;
      g.drawImage(c, px - (c.width >> 1), py - (c.height >> 1));
      if (depthAt(x, z) > 0.08) { const [, ry] = project(x, -y, z); g.fillStyle = '#c8ec60'; for (let i = -1; i <= 2; i++) { g.globalAlpha = a * (i < 1 ? 0.3 : 0.14); g.fillRect(px + Math.round(Math.sin(this_.time * 3 + i * 1.7 + f.p) * 0.9), Math.round(ry) + i, 1, 1); } }        // 물에 어린 빛
    }
    g.restore();
  }

  let cur = null, last = '', wait = rnd(50, 95), soaked = false;
  const api = {
    /** 지금 지나가는 볼거리의 id */
    get now() { return cur?.id || null; },
    get fish() { return cur?.fish || null; },
    get gust() { return cur?.gust || 0; },
    /** 파도가 푸르게 빛나는 정도 */
    get tide() { return cur?.tide || 0; },
    /** 반딧불이가 나온 정도 */
    get glow() { return flies.amount; },
    /** 고양이가 바라볼 것이 가까이 있는가 */
    get near() { return !!cur?.near && cur.t > 1.5; },
    start(id) {
      if (id === 'firefly') return hatch();
      if (cur) api.stop();
      if (!MAKE[id]) return;
      for (const k of Object.keys(ANIMALS[id] || {})) frame(id, k);      // 몸짓 그림을 미리 불러 둔다
      last = id;
      this_.t = 0;
      this_.c = null;
      cur = Object.assign(MAKE[id](), { id, t: 0, taken: false });
    },
    stop() { cur?.end(); cur = null; },
    /** seen(id) 본 적이 있는가, onShot(id, [x, y, 확대]) 사진을 찍을 순간 */
    update(dt, seen, onShot) {
      this_.time += dt;
      glowworms(dt, onShot);
      if (cur) {
        cur.t += dt;
        cur.update(cur.t, dt);
        if (!cur.taken && cur.shot !== null && cur.t >= cur.shot) { cur.taken = true; onShot(cur.id, cur.focus()); }
        if (cur.t >= cur.life) api.stop();
        return;
      }
      // 비가 그치면 무지개가 뜬다
      if (env.cur.rain > 0.3) soaked = true;
      else if (soaked && env.cur.rain < 0.14) { soaked = false; if (env.daylight > 0.45 && env.cur.snow < 0.1 && (!seen('rainbow') || Math.random() < 0.6)) { api.start('rainbow'); wait = rnd(200, 360); return; } }
      if ((wait -= dt) > 0) return;
      const here = SIGHTS.filter((s) => s.rare && s.at.includes(place()) && s.when(env)).map((s) => [s, s.rare * (seen(s.id) ? 1 : 3) * (s.id === last ? 0.1 : 1)]);
      let r = Math.random() * here.reduce((a, b) => a + b[1], 0);
      wait = here.length ? rnd(210, 390) : 20;
      for (const [s, w] of here) if ((r -= w) <= 0) { api.start(s.id); return; }
    },
    /** 풍경 위에 바로 그리는 것 (잠자리, 나비) */
    over(g) { cur?.over?.(g, 0.45 + 0.55 * env.daylight); drawFlies(g); },
  };
  return api;
}
