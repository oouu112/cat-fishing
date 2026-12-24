// 소리. 바람, 물, 새, 잔잔한 음악은 noxe 의 Ambience 가 만들고, 낚시 소리와 밤의 귀뚜라미, 개구리는 여기서 만든다.
import { file } from './files.js';
import { Ambience } from '../vendor/noxe/engine/audio.js';

const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// 밤에 우는 것들. f 높이, pan 들리는 쪽, g 가까운 정도, beat 우는 간격, k 울림통 크기
const BUGS = [{ f: 4420, pan: -0.6, g: 1, beat: 0.47 }, { f: 4720, pan: 0.65, g: 0.6, beat: 0.53 }, { f: 4080, pan: 0.1, g: 0.35, beat: 0.61 }];
const FROGS = [{ f: 128, k: 1, pan: -0.3, g: 1, beat: 0.4 }, { f: 104, k: 0.84, pan: 0.55, g: 0.7, beat: 0.46 }, { f: 152, k: 1.24, pan: 0.85, g: 0.45, beat: 0.35 }, { f: 117, k: 0.94, pan: -0.85, g: 0.4, beat: 0.43 }];

export function createSound() {
  const amb = new Ambience();
  amb.volume = 0.3;
  amb.scene = { water: 0.7, birds: 0.8, crickets: 0, foghorn: 0, rainLevel: 0.22 };
  amb.setLoop('lofi', 0.55);
  const note = (from, to, dur, gain, { type = 'sine', delay = 0, mid } = {}) => {
    if (!amb.ctx || !amb.on || !amb.mix.nature) return;
    const t = amb.now() + 0.01 + delay, o = amb.ctx.createOscillator(), g = amb.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    if (mid) o.frequency.exponentialRampToValueAtTime(mid, t + dur * 0.35);
    o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.02, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(amb.master);
    o.start(t);
    o.stop(t + dur + 0.05);
  };
  // 폭포 소리: 귀를 기울여야 들릴 만큼 작게 깔리는 낮은 물소리
  let fall = null, near = 0;
  function waterfall() {
    if (!amb.ctx || !amb.on) { fall = null; return; }
    if (!fall || fall.ctx !== amb.ctx) {
      const src = amb.ctx.createBufferSource(), low = amb.ctx.createBiquadFilter(), g = amb.ctx.createGain();
      src.buffer = amb.pink; src.loop = true; low.type = 'lowpass'; low.frequency.value = 620; g.gain.value = 0;
      src.connect(low).connect(g).connect(amb.master);
      src.start();
      fall = { ctx: amb.ctx, g };
    }
    fall.g.gain.setTargetAtTime(near * 0.06, amb.now(), 0.8);
  }
  // 바닷가: 파도가 밀려왔다 쓸려 가는 소리와, 가끔 멀리서 우는 갈매기. 모두 아주 작게
  const coast = { on: 0, node: null, t: 0, cry: 9 }, frozen = { on: 0, t: 18 };
  /** 언 호수에서 멀리 얼음이 우는 소리: 아주 작게, 길게 미끄러져 내린다 */
  function groan(dt) {
    if (!frozen.on || (frozen.t -= dt) > 0) return;
    frozen.t = rnd(26, 75);
    const f = rnd(420, 760);
    for (const [d, k] of [[0, 1], [0.34, 0.5], [0.7, 0.25]]) { note(f, f * 0.24, 1.5, 0.007 * k, { delay: d }); note(f * 1.5, f * 0.33, 1.1, 0.003 * k, { delay: d + 0.03 }); }
  }
  function waves(dt, env) {
    if (!amb.ctx || !amb.on) { coast.node = null; return; }
    if (!coast.on && !coast.node) return;
    if (coast.node?.ctx !== amb.ctx) {
      const src = amb.ctx.createBufferSource(), low = amb.ctx.createBiquadFilter(), g = amb.ctx.createGain();
      src.buffer = amb.pink; src.loop = true; low.type = 'lowpass'; low.frequency.value = 700; g.gain.value = 0;
      src.connect(low).connect(g).connect(amb.master);
      src.start();
      coast.node = { ctx: amb.ctx, g, low };
    }
    // 물결은 3초마다 하나씩 닿는다 (dress-beach.js 의 surf 와 같은 때): 다가올수록 커지다가 스르르 스러진다
    const q = ((env.time / 3) % 1 + 1) % 1, swell = q < 0.62 ? (q / 0.62) ** 2.2 : Math.max(0, 1 - (q - 0.62) / 0.38) ** 1.4;
    coast.node.g.gain.setTargetAtTime(coast.on * (0.012 + 0.045 * swell), amb.now(), 0.16);
    coast.node.low.frequency.setTargetAtTime(480 + 900 * swell, amb.now(), 0.2);
    if ((coast.cry -= dt) < 0) { coast.cry = rnd(14, 38); if (coast.on > 0.5 && env.daylight > 0.5 && env.cur.rain < 0.3) gull(); }
  }
  /** 끼룩: 높은 데서 미끄러져 내리는 짧은 울음 두세 번 */
  function gull() {
    const base = rnd(860, 1080), n = 2 + (Math.random() < 0.5 ? 1 : 0), far = rnd(0.35, 0.8);
    for (let i = 0; i < n; i++) { note(base * 0.82, base * 0.74, 0.34, 0.012 * far, { type: 'triangle', delay: i * 0.42, mid: base * 1.28 }); note(base * 1.64, base * 1.48, 0.3, 0.005 * far, { delay: i * 0.42, mid: base * 2.5 }); }
  }
  // ---------------------------------------------------------------- 밤의 귀뚜라미와 개구리: 여러 마리가 저마다 다른 자리에서 울다가 쉰다
  const wild = { bugs: 0.05, frogs: 0.42, near: 1 }, singers = [...BUGS.map((s) => ({ ...s, bug: true })), ...FROGS].map((s) => ({ ...s, on: 0, off: rnd(0.5, 6), next: 0 }));
  let field = null;
  /** 귀뚤: 높은 소리 네 번을 짧게 잇는다 */
  function chirp(s, t, gain) {
    const o = amb.ctx.createOscillator(), g = amb.ctx.createGain();
    o.frequency.value = s.f * rnd(0.995, 1.005);
    g.gain.setValueAtTime(0.0001, t);
    for (let i = 0; i < 4; i++) { const a = t + i * 0.025; g.gain.setValueAtTime(0.0001, a); g.gain.exponentialRampToValueAtTime(gain * (i ? 1 : 0.5), a + 0.007); g.gain.exponentialRampToValueAtTime(0.0001, a + 0.021); }
    o.connect(g).connect(s.out);
    o.start(t);
    o.stop(t + 0.13);
  }
  /** 개굴: 목을 떠는 낮은 소리가 입안에서 두 번 울린다 */
  function croak(s, t, gain) {
    const o = amb.ctx.createOscillator(), low = amb.ctx.createBiquadFilter(), high = amb.ctx.createBiquadFilter(), soft = amb.ctx.createGain(), g = amb.ctx.createGain(), f = s.f * rnd(0.96, 1.05), G = g.gain;
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(f * 0.92, t); o.frequency.linearRampToValueAtTime(f * 1.1, t + 0.07); o.frequency.linearRampToValueAtTime(f * 0.88, t + 0.23);
    low.type = high.type = 'bandpass'; low.Q.value = 4; high.Q.value = 6; high.frequency.value = 3150 * s.k; soft.gain.value = 0.5;
    low.frequency.setValueAtTime(1250 * s.k, t); low.frequency.linearRampToValueAtTime(1950 * s.k, t + 0.08); low.frequency.linearRampToValueAtTime(1400 * s.k, t + 0.22);
    G.setValueAtTime(0.0001, t); G.exponentialRampToValueAtTime(gain * 0.7, t + 0.014); G.exponentialRampToValueAtTime(gain * 0.16, t + 0.068); G.exponentialRampToValueAtTime(gain, t + 0.1); G.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(low).connect(g); o.connect(high).connect(soft).connect(g); g.connect(s.out);
    o.start(t);
    o.stop(t + 0.28);
  }
  function nightlife(dt, env) {
    if (!amb.ctx || !amb.on) return;
    if (field?.ctx !== amb.ctx) {
      field = { ctx: amb.ctx, out: amb.ctx.createGain() };
      field.out.gain.value = 0;
      field.out.connect(amb.master);
      for (const s of singers) {
        const far = amb.ctx.createBiquadFilter(), side = amb.ctx.createStereoPanner?.();                 // 멀리 있을수록 먹먹하다
        far.type = 'lowpass'; far.frequency.value = s.bug ? 9000 : 2600 + 3000 * s.g;
        s.out = far;
        if (side) { side.pan.value = s.pan; far.connect(side).connect(field.out); } else far.connect(field.out);
      }
    }
    const W = env.cur, dark = clamp((env.night - 0.5) / 0.4, 0, 1) * (1 - W.snow) * (1 - W.storm);
    field.out.gain.setTargetAtTime(dark * wild.near, amb.now(), 0.8);
    if (dark < 0.05) return;
    const chorus = singers.some((s) => !s.bug && s.on > 0);
    for (const s of singers) {
      if (s.on <= 0) { if ((s.off -= dt * (chorus && !s.bug ? 3 : 1)) < 0) { s.on = s.bug ? rnd(5, 13) : rnd(1.2, 4.2); s.next = 0; } continue; }       // 한 마리가 울면 다른 개구리도 따라 운다
      s.on -= dt;
      if (s.on <= 0) s.off = s.bug ? rnd(2.5, 9) : rnd(5, 17);
      if ((s.next -= dt) > 0) continue;
      s.next = s.beat * rnd(0.94, 1.1);
      const level = s.bug ? wild.bugs * (frozen.on ? 0 : coast.on ? 0.5 : 1) * clamp(1 - W.rain * 2.5, 0, 1) : coast.on || frozen.on ? 0 : wild.frogs * (1 - 0.25 * W.rain);
      if (level > 0.001) (s.bug ? chirp : croak)(s, amb.now() + 0.03, level * s.g * rnd(0.8, 1));
    }
  }
  // 부엉이의 울음은 숲에서 녹음한 진짜 소리다 (sound/owl.mp3, 녹음한 사람과 이용 조건은 sound/LICENSE.txt)
  let owl = null;
  /** 녹음을 받아 푼다. 부엉이가 날아오기 시작할 때 미리 불러 둔다 */
  function fetchOwl() {
    if (!amb.ctx || !amb.mix.nature) return Promise.resolve(null);
    return (owl ||= fetch(file('sound/owl.mp3')).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((b) => amb.ctx.decodeAudioData(b)).catch(() => (owl = null)));      // 못 받으면 조용히 두고 다음에 다시 받는다
  }
  async function hoot() {
    const cry = amb.ctx && amb.on && amb.mix.nature && await fetchOwl();
    if (!cry || !amb.on) return;
    const c = amb.ctx, t0 = amb.now() + 0.04, out = c.createGain();
    out.gain.value = 0.17 * wild.near;                                          // 낮은 소리라 새소리보다 조금 크게 틀어야 비슷하게 들린다
    out.connect(amb.master);
    for (const [at, power] of [[0, 1], [6.6, 0.85]]) {                             // "후, 후우~ 후우~ 후 후" … 쉬었다가 한 번 더
      const s = c.createBufferSource(), v = c.createGain();
      s.buffer = cry;
      v.gain.value = power;
      s.connect(v).connect(out);
      s.start(t0 + at);
    }
  }
  const burst = (delay, dur, o) => { if (amb.ctx && amb.on && amb.mix.nature) amb._burst(amb.now() + 0.01 + delay, dur, o); };
  return {
    amb, wild,
    /** 음악과 배경소리(물, 바람, 새, 풀벌레와 낚시 소리)를 따로 켜고 끈다. 브라우저는 누른 다음에야 소리를 허락하므로 누를 때마다 불러 둔다 */
    wake(music, nature = music) { if ((music || nature) && !amb.on) this.set(music, nature); },
    /** 소리를 켤 때 멈추지 않게 바람, 비, 물소리의 바탕을 미리 만들어 둔다 (할 일의 묶음) */
    chores: ['white', 'brown', 'pink'].map((k) => () => { if (!amb.ctx) amb.prepare(k); }),
    set(music, nature = music) { amb.mix = { music: !!music, nature: !!nature }; if (music || nature) amb.start(); else amb.stop(); },
    update(dt, env) { amb.update(dt, env); waterfall(); waves(dt, env); groan(dt); nightlife(dt, env); },
    /** 집 안에 있으면 바깥 소리를 낮춘다. at 밖의 장소: 바닷가에서는 숲새 대신 파도와 갈매기 소리가 난다 */
    inside(on, at = 'lake') { const sea = at === 'beach', ice = at === 'ice'; frozen.on = ice && !on ? 1 : 0; Object.assign(amb.scene, on ? { water: 0.25, birds: sea || ice ? 0.05 : 0.25, rainLevel: 0.1 } : { water: ice ? 0.05 : sea ? 0.35 : 0.7, birds: sea || ice ? 0.1 : 0.8, rainLevel: 0.22 }); wild.near = on ? 0.4 : 1; coast.on = sea ? (on ? 0.35 : 1) : 0; },
    /** 폭포가 가까우면 1, 멀면 0 */
    falls(k) { near = k; },
    /** 물속 깊은 곳을 커다란 것이 지나간다 */
    deep() { note(62, 44, 2.8, 0.09, { mid: 70 }); note(124, 90, 2.4, 0.035, { delay: 0.15, mid: 138 }); burst(0.2, 2.2, { buf: amb.pink, type: 'lowpass', freq: 260, gain: 0.1 }); },
    /** 커다란 물보라 */
    wave(power = 1) { note(150, 48, 0.7, 0.16 * power); burst(0, 1.5, { buf: amb.pink, type: 'lowpass', freq: 1100, gain: 0.34 * power }); burst(0.12, 1.1, { buf: amb.pink, type: 'highpass', freq: 1800, gain: 0.07 * power }); },
    thump() { note(96, 58, 0.24, 0.13); },
    hoot, fetchOwl,
    /** 멀리서 터지는 불꽃. 퍽, 하고 낮게 */
    pop(k = 1) { note(120, 52, 0.4, 0.05 * k); burst(0, 0.5, { buf: amb.pink, type: 'lowpass', freq: 520, gain: 0.05 * k }); burst(0.18, 0.9, { type: 'highpass', freq: 3600, gain: 0.006 * k }); },
    /** 얼음이 쩡 하고 갈라지는 소리 */
    ice(k = 1) { const f = rnd(1000, 1700); note(f, f * 0.2, 0.4, 0.016 * k); note(f * 1.6, f * 0.3, 0.26, 0.007 * k, { delay: 0.02 }); burst(0, 0.09, { type: 'highpass', freq: 3200, gain: 0.012 * k }); },
    /** 고래가 물을 뿜는 숨소리 */
    blow() { burst(0, 1.1, { buf: amb.pink, type: 'bandpass', freq: 900, q: 0.7, gain: 0.07 }); },
    tick() { note(880, 760, 0.05, 0.05, { type: 'triangle' }); },
    no() { note(260, 190, 0.14, 0.07, { type: 'triangle' }); },
    coin(big = false) { note(1180, 1180, 0.07, 0.05, { type: 'triangle' }); note(1580, 1580, big ? 0.28 : 0.16, 0.055, { type: 'triangle', delay: 0.06 }); },
    cast() { amb.play('whoosh', { dur: 0.45, gain: 0.5 }); },
    plop(power = 1) { note(420, 130, 0.16, 0.2 * power); burst(0, 0.22, { buf: amb.pink, type: 'lowpass', freq: 1500, gain: 0.28 * power }); note(700, 1200, 0.07, 0.05, { delay: 0.12 }); },
    nibble() { note(520, 380, 0.07, 0.12); },
    bite() { note(660, 660, 0.1, 0.12, { type: 'triangle' }); note(990, 990, 0.16, 0.14, { type: 'triangle', delay: 0.09 }); },
    reel() { burst(0, 0.012, { freq: 2500, q: 3, gain: 0.07 }); },
    drag() { burst(0, 0.014, { freq: 1500, q: 5, gain: 0.13 }); },
    snap() { burst(0, 0.05, { type: 'highpass', freq: 2200, gain: 0.3 }); note(360, 170, 0.5, 0.1, { type: 'triangle', delay: 0.08 }); },
    meow() { note(560, 430, 0.42, 0.07, { type: 'sawtooth', mid: 860 }); note(1120, 860, 0.4, 0.03, { mid: 1720 }); },
    caught(star) { const base = [60, 64, 67, 72, 76, 79].slice(0, 3 + star); base.forEach((n, i) => amb.play('chord', { notes: [n], dur: 1.6, gain: 0.05, delay: i * 0.1 })); },
  };
}
