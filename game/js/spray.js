// 점 하나짜리 알갱이들: 물방울, 물안개, 반짝임, 거품, 떨어지는 잎, 공기 중의 먼지. 모두 화면의 1px 로 그린다.
const MAX = 2600;
const rnd = (a, b) => a + Math.random() * (b - a);
const WATER = ['#ffffff', '#e4f8f8', '#b9e6ea', '#8ccbd6', '#69abc0'], LEAF = ['#d98f3a', '#c4632f', '#e0b04a', '#a8502e'], GOLD = ['#ffffff', '#fff0a8', '#ffd45e', '#f5a93c'], ICE = ['#ffffff', '#e6fbff', '#b4ecf6', '#6cc8de'];

export function createSpray(W, H) {
  const list = [], leaves = [], motes = [], flurry = [], petals = [];
  let tones = LEAF, grove = null, due = 0;
  const add = (p) => { if (list.length < MAX) list.push(p); };
  const drop = (x, y, vx, vy, floor, c, foam = true) => add({ k: 0, x, y, vx, vy, floor, c, foam, t: 0, life: 3 });
  for (let i = 0; i < 26; i++) leaves.push({ x: rnd(0, W), y: rnd(100, H), p: rnd(0, 6), v: rnd(5, 11), c: LEAF[i % 4], land: rnd(190, H) });
  for (let i = 0; i < 70; i++) motes.push({ x: rnd(0, W), y: rnd(110, H - 10), p: rnd(0, 6), s: rnd(0.4, 1.3) });
  /** 벚나무에서 떨어진 꽃잎이 바람을 타고 날리다가 물에 내려앉고, 턱 가까이에서는 물살을 따라 폭포로 넘어간다. wind 0.25 산들바람 ~ 1 */
  function drift(dt, env, wind) {
    const calm = Math.max(0, 1 - env.cur.rain * 0.9 - env.cur.snow * 0.8), rate = calm * (0.22 + 0.78 * env.daylight) * (6 + 20 * Math.min(1.4, Math.max(0, wind - 0.27) / 0.38));
    for (due += rate * dt; due >= 1; due--) {
      if (petals.length >= 260) continue;
      const [cx, cy, r] = Math.random() < 0.22 ? [-20, rnd(110, 280), 14] : grove.crowns[Math.floor(rnd(0, grove.crowns.length))], a = rnd(0, 6.283), k = Math.sqrt(Math.random()), y = cy + Math.sin(a) * r * k * 0.7;      // 화면 왼쪽 밖의 나무에서도 날아온다
      petals.push({ x: cx + Math.cos(a) * r * k, y, p: rnd(0, 6), w: rnd(0, 6), s: rnd(10, 22), v: rnd(6, 11) * (0.8 + y / 600), c: tones[Math.floor(rnd(0, tones.length))], big: y + rnd(-60, 60) > 180, land: y + rnd(40, 135), on: 0, t: 0, life: 30 });
    }
    for (let i = petals.length - 1; i >= 0; i--) {
      const l = petals[i];
      l.t += dt;
      l.p += dt;
      if (l.on === 1) { // 물 위: 거의 멈춰 있다가 턱에 가까울수록 빨라진다
        const lip = grove.lip(l.x), gap = lip === null ? 999 : lip - l.y, pull = gap < 120 ? 90 / (gap + 14) : 0;
        l.x += (1.1 + Math.sin(l.p * 0.7 + l.w) * 0.8 + pull * 0.25) * dt;
        l.y += (Math.cos(l.p * 0.9 + l.w) * 0.35 + pull) * dt;
        if (pull) l.life = Math.max(l.life, l.t + 2);
        if (gap < 0.5) Object.assign(l, { on: 2, v: 16, land: lip + rnd(30, 44), t: 1, life: 9 });
      } else if (l.on === 2) { l.v += 105 * dt; l.y += l.v * dt; if (l.y > l.land) l.t = l.life; } // 폭포를 타고 떨어진다
      else {
        l.x += (l.s * (0.3 + wind * 1.5) + Math.sin(l.p * 1.9 + l.w) * 7) * dt;
        l.y += l.v * (0.8 + 0.55 * Math.sin(l.p * 1.3 + l.w * 2)) * dt;
        if (l.y > l.land) { const at = grove.under(l.x, l.y); if (at === 1) Object.assign(l, { on: 1, t: 0.4, life: rnd(6, 16) }); else if (at === 0) l.life = Math.min(l.life, l.t + 0.5); else l.land += 20; }
      }
      if (l.t >= l.life || l.x > W + 5 || l.y > H + 3) { petals[i] = petals[petals.length - 1]; petals.pop(); }
    }
  }
  return {
    list,
    petals,
    /** 흩날리는 잎의 색을 바꾼다: 호수는 단풍, 계곡은 꽃잎. trees 가 있으면 잎이 그 나무들에서만 떨어진다: { crowns [[x, y, 반지름]], under(x, y) 물 1 땅 0 벼랑 너머 -1, lip(x) 폭포가 시작되는 높이나 null } */
    season(t, trees = null) { tones = t; grove = trees; petals.length = 0; leaves.forEach((l, i) => { l.c = tones[i % tones.length]; }); },
    /** 바람에 잎이 한꺼번에 날린다. k 0~1 */
    gust(k, dt) { if (tones.length) for (let n = k * 120 * dt; n > 0; n--) if (Math.random() < n) flurry.push({ x: rnd(-60, W * 0.75), y: rnd(-20, H * 0.45), p: rnd(0, 6), v: rnd(16, 40), s: rnd(46, 118), c: tones[Math.floor(rnd(0, tones.length))], big: Math.random() < 0.45, land: rnd(170, H + 10) }); },
    /** 물이 튄다: 왕관처럼 퍼지는 방울 + 곧게 솟는 물기둥 + 낮게 깔리는 물안개 */
    splash(x, y, power = 0.6) {
      const n = Math.round(35 + power * 130);
      for (let i = 0; i < n; i++) {
        const a = rnd(0, Math.PI * 2), ring = i < n * 0.65, sp = ring ? rnd(14, 34) * (0.5 + power) : rnd(0, 12), up = (ring ? rnd(22, 62) : rnd(50, 112)) * (0.45 + power * 0.65);
        drop(x + Math.cos(a) * 3 * power, y + Math.sin(a) * 1.3, Math.cos(a) * sp, -up, y + Math.sin(a) * sp * 0.16 + rnd(-1, 2), WATER[Math.floor(Math.random() ** 1.4 * 5)]);
      }
      for (let i = 0; i < 26 * power + 8; i++) { const a = rnd(0, 6.283), r = rnd(3, 12) * (0.5 + power); add({ k: 1, x: x + Math.cos(a) * r, y: y + Math.sin(a) * r * 0.38, vx: Math.cos(a) * 9, vy: Math.sin(a) * 3 - 2, c: i % 3 ? '#d9f0f0' : '#ffffff', t: -rnd(0, 0.12), life: rnd(0.5, 1.3) }); }
    },
    /** 얼음을 받을 때 튀는 얼음 가루 */
    frost(x, y, n = 12) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), r = rnd(0, 9); drop(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.36, Math.cos(a) * rnd(4, 20), rnd(-42, -10), y + Math.sin(a) * r * 0.5 + rnd(0, 3), ICE[Math.floor(rnd(0, 3))], false); } },
    /** 얼음이 깨져 솟구치는 조각들 */
    shards(x, y, n = 60) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), up = rnd(40, 170); add({ k: 3, x: x + Math.cos(a) * rnd(0, 40), y: y + Math.sin(a) * rnd(0, 9), vx: Math.cos(a) * rnd(8, 74), vy: -up, floor: y + rnd(-9, 14), c: ICE[Math.floor(rnd(0, 4))], w: Math.floor(rnd(1, 5)), h: Math.floor(rnd(1, 4)), s: rnd(5, 16), t: -rnd(0, 0.1), life: 9, slid: 0 }); } },
    /** 몸에서 흩날리는 방울 */
    drip(x, y, vx, vy, floor, n = 1) { for (let i = 0; i < n; i++) drop(x + rnd(-2, 2), y + rnd(-2, 2), vx + rnd(-13, 13), vy + rnd(-14, 8), floor + rnd(-2, 3), WATER[Math.floor(rnd(0, 4))]); },
    bubbles(x, y, n = 4) { for (let i = 0; i < n; i++) add({ k: 1, x: x + rnd(-5, 5), y: y + rnd(-2, 2), vx: rnd(-1, 1), vy: rnd(-2, 0), c: '#e4f8f8', t: -rnd(0, 0.3), life: rnd(0.3, 0.8) }); },
    /** 잡았을 때의 반짝임 */
    glitter(x, y, n = 60) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), s = rnd(8, 62); add({ k: 2, x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 22, c: GOLD[Math.floor(rnd(0, 4))], t: -rnd(0, 0.25), life: rnd(0.6, 1.7), big: Math.random() < 0.14 }); } },
    update(dt, env, wind) {
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        if ((p.t += dt) < 0) continue;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.k === 0) { p.vy += 165 * dt; if (p.vy > 0 && p.y >= p.floor) { if (p.foam && Math.random() < 0.4) Object.assign(p, { k: 1, y: p.floor, vx: 0, vy: 0, c: '#cfeaec', t: 0, life: rnd(0.15, 0.5) }); else p.t = p.life; } }
        else if (p.k === 1) { p.vx *= 1 - dt * 2.5; p.vy *= 1 - dt * 2.5; }
        else if (p.k === 3) { if (p.slid) { p.vx *= 1 - dt * 2; p.vy = 0; } else { p.vy += 190 * dt; if (p.vy > 0 && p.y >= p.floor) { p.y = p.floor; if (p.vy > 40) { p.vy *= -0.28; p.vx *= 0.6; } else { p.slid = 1; p.life = p.t + rnd(2, 5); } } } }      // 얼음 조각은 튀다가 얼음판 위에 미끄러져 남는다
        else { p.vx *= 1 - dt * 1.8; p.vy = p.vy * (1 - dt * 1.8) + 16 * dt; }
        if (p.t >= p.life) { list[i] = list[list.length - 1]; list.pop(); }
      }
      if (grove) drift(dt, env, wind);
      else for (const l of leaves) { l.p += dt; l.x += (4 + wind * 22 + Math.sin(l.p * 1.7) * 9) * dt; l.y += l.v * dt * (0.6 + 0.4 * Math.sin(l.p * 2.3)); if (l.y > l.land || l.x > W + 4) { l.x = Math.random() < 0.6 ? rnd(-10, W * 0.8) : rnd(W * 0.85, W); l.y = rnd(105, 175); l.land = rnd(200, H - 20); } }
      for (let i = flurry.length - 1; i >= 0; i--) { const l = flurry[i]; l.p += dt * 3; l.x += l.s * (0.75 + 0.45 * Math.sin(l.p * 0.9)) * dt; l.y += (l.v + Math.sin(l.p * 1.7) * 30) * dt; if (l.x > W + 6 || l.y > l.land) { flurry[i] = flurry[flurry.length - 1]; flurry.pop(); } }
      for (const m of motes) { m.p += dt * m.s; m.x = (m.x + (1.5 + wind * 6) * dt + W) % W; m.y += Math.sin(m.p) * 3 * dt; }
    },
    draw(g, env) {
      const day = env.daylight, light = 0.4 + 0.6 * day, dry = Math.max(0, 1 - env.cur.rain * 2 - env.cur.snow * 2);
      const px = (x, y, c, a) => { if (a <= 0.02) return; g.globalAlpha = Math.min(1, a); g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), 1, 1); };
      for (const m of motes) px(m.x, m.y, '#fff2c4', dry * day * 0.55 * Math.max(0, Math.sin(m.p * 1.3)) ** 2);
      if (!grove && tones.length) for (const l of leaves) { px(l.x, l.y, l.c, light); if (Math.sin(l.p * 5) > 0) px(l.x + 1, l.y, l.c, light * 0.8); }
      for (const l of petals) { // 팔랑이며 돌아서 넓게도 좁게도 보인다
        const q = l.on === 1 ? 0.6 : Math.sin(l.p * 2.3 + l.w), a = light * Math.min(1, l.t * 3, l.life - l.t);
        px(l.x, l.y, l.c, a);
        if (q > -0.35) px(l.x + 1, l.y, l.c, a * 0.95);
        if (l.big && l.on !== 1) { if (q > -0.1) px(l.x + (q > 0.6 ? 1 : 0), l.y + 1, l.c, a * 0.85); if (q > 0.55) px(l.x + 2, l.y, l.c, a * 0.8); }
        if (l.on === 1) px(l.x, l.y + 1, '#1d5a66', a * 0.35);                        // 물에 뜬 꽃잎의 그림자
      }
      for (const l of flurry) { const q = Math.sin(l.p * 2.6); px(l.x, l.y, l.c, light); if (q > -0.5) px(l.x + 1, l.y, l.c, light); if (l.big && q > -0.1) { px(l.x, l.y + 1, l.c, light * 0.85); px(l.x + 1, l.y + 1, l.c, light * 0.7); if (q > 0.5) px(l.x + 2, l.y, l.c, light * 0.8); } }
      for (const p of list) {
        if (p.t < 0) continue;
        const k = p.t / p.life;
        if (p.k === 0) { px(p.x, p.y, p.c, light); if (Math.abs(p.vy) > 55) px(p.x - p.vx * 0.012, p.y - Math.sign(p.vy), p.c, light * 0.45); }
        else if (p.k === 1) px(p.x, p.y, p.c, light * 0.85 * (1 - k));
        else if (p.k === 3) { const q = p.slid ? 1 : Math.abs(Math.sin(p.t * p.s)), a = Math.min(1, (p.life - p.t) * 1.5); g.globalAlpha = a * light; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), p.w, Math.max(1, Math.round(p.h * q))); if (p.h > 1 && q > 0.5) { g.fillStyle = '#4fa9c4'; g.fillRect(Math.round(p.x), Math.round(p.y) + Math.round(p.h * q), p.w, 1); } }
        else { const on = Math.sin(p.t * 17 + p.x) > -0.45 ? 1 - k * k : 0.15; px(p.x, p.y, p.c, on); if (p.big && k < 0.7) for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) px(p.x + x, p.y + y, '#ffd45e', on * 0.7); }
      }
      g.globalAlpha = 1;
    },
  };
}
