// 풍경의 바탕. noxe-pixel-engine 이 3D 로 만든 풍경을 픽셀 그림으로 바꿔 그린다. 장소마다의 꾸밈은 dress-*.js 에 있다.
// 시점은 한곳에 고정되어 있고, 물속(pond.js)은 이 물의 수면 아래로 비쳐 보인다.
import * as THREE from 'three';
import { PixelEngine } from '../vendor/noxe/engine/pixel-engine.js';
import { Environment } from '../vendor/noxe/engine/environment.js';
import { toon, shared } from '../vendor/noxe/engine/materials.js';
import * as K from '../vendor/noxe/scenes/kit.js';
import * as C from '../vendor/noxe/scenes/campsite-parts.js';
import { land, skyClouds } from './nature.js';
import { beyond, brim, height, look, openAt, setPlace } from './place.js';
import { angler, part, solid } from './people.js';
import { createBoards, picture } from './board.js';
import { CATS } from './catart.js';
import { createProps } from './props.js';
import { createSights } from './sights.js';
import * as lakeSide from './dress-lake.js';
import * as valleySide from './dress-valley.js';
import * as beachSide from './dress-beach.js';
import * as iceSide from './dress-ice.js';

export const VIEW_W = 640, VIEW_H = 360;
const PPU = 24;                                    // 3D 의 1 = 화면 24px (작을수록 넓게 보인다)
const EL = THREE.MathUtils.degToRad(20), SE = Math.sin(EL), CE = Math.cos(EL);
const FRONT = 9.6, BOTTOM = -FRONT * SE;                          // 화면 맨 아래에 놓이는 앞쪽 땅
const SIZE = 36;

export const Z_SCALE = SE;                         // 앞뒤로 1 가면 화면에서는 PPU * SE 만큼 움직인다
export const UNIT = PPU;
export const DOCK = { x: -9.3, z: 5.2, y: 0.34 };  // 낚시꾼이 앉은 나무 다리의 끝

/** 달이 지나는 길: x 뜨는 곳과 지는 곳, y 산 뒤에 숨은 높이와 가장 높은 곳, clear 산 위로 올라왔다고 보는 높이 (화면 비율, 아래가 0) */
const MOON = {
  lake: { x: [0.17, 0.85], y: [0.66, 0.93], clear: [0.77, 0.84] },
  valley: { x: [0.55, 0.92], y: [0.67, 0.895], clear: [0.76, 0.82] },                             // 후지산 어깨 너머에서 떠올라 오른쪽 구름바다로 진다
  ice: { x: [0.12, 0.5], y: [0.62, 0.92], clear: [0.72, 0.8] },                                   // 숲 너머에서 떠올라 빙하 뒤로 진다
  beach: { x: [0.2, 0.74], y: [0.6, 0.91], clear: [0.65, 0.72] },                                 // 수평선에서 떠올라 화산섬 뒤로 진다
};
const RISE = 18.8, MOONTIME = 10.8, NIGHTS = 8;                   // 뜨는 시각, 떠 있는 시간, 초승달에서 그믐달까지 걸리는 밤
export const PAIL = { x: DOCK.x - 1.95, z: DOCK.z + 0.24 };       // 물고기를 담는 통

/** 자리(x 오른쪽, y 위, z 앞) → 화면 px */
export const project = (x, y, z) => [VIEW_W / 2 + x * PPU, VIEW_H - (y * CE - z * SE - BOTTOM) * PPU];
/** 화면 px → 수면 위의 자리 */
export const unproject = (sx, sy) => [(sx - VIEW_W / 2) / PPU, -((VIEW_H - sy) / PPU + BOTTOM) / SE];

/** 물이 수면 아래 그림(pond.js)을 비추게 한다: 물결에 흔들리고, 멀수록 하늘과 숲이 더 비친다. */
function seeThrough(material, pond) {
  const base = material.onBeforeCompile;
  material.onBeforeCompile = function (shader, renderer) {
    base.call(this, shader, renderer);
    Object.assign(shader.uniforms, pond.uniforms);
    const swap = (from, to) => {
      if (!shader.fragmentShader.includes(from)) throw new Error('물 셰이더에서 찾지 못함: ' + from);
      shader.fragmentShader = shader.fragmentShader.replace(from, to);
    };
    swap('uniform sampler2D uMirror;', 'uniform sampler2D uMirror;\n' + pond.glsl);
    swap('vec4 nxRp = uMirrorMatrix', /* glsl */`
      if (vNxDepth > 1.5) discard;                                                   // 벼랑 너머에는 물이 없다
      float pdZ = dot(vNxWorld.xz, vec2(0.70711));                                  // 앞(+) ~ 뒤(-)
      float pdFar = smoothstep(1.0, -6.0, pdZ);
      float pdT0 = uTime * (1.0 - uPdIce), pdRough = 0.0;                            // 얼음은 일렁이지 않는다. 다만 고르지 않아 조금 비뚤게 비친다
      float pdA = nxNoise(vec3(vNxWorld.xz * 1.5, pdT0 * 0.7)), pdB = nxNoise(vec3(vNxWorld.zx * 1.9 + 7.0, pdT0 * 0.8));
      vec3 pdC = pondAt(ivec2(gl_FragCoord.xy) + ivec2(floor(vec2((pdA - 0.5) * 3.2, (pdB - 0.5) * 1.9) * (1.0 - 0.62 * uPdIce) + 0.5))); // 점 단위로 일렁임
      if (uPdIce > 0.5) { vec4 pdI = pdFrozen(pdC, ivec2(gl_FragCoord.xy), uTime); pdC = pdI.rgb; pdRough = pdI.a; }
      pdC = -log(1.0 - min(pdC, vec3(0.94)));
      vec2 pdG = vNxWorld.xz * 1.5, pdCell = floor(pdG);                             // 빗방울 동그라미
      float pdS = nxHash(vec3(pdCell, 3.1)), pdT = fract(uTime * 0.9 + pdS);
      float pdR = abs(length(fract(pdG) - 0.5 - (vec2(nxHash(vec3(pdCell, 5.0)), nxHash(vec3(pdCell, 8.0))) - 0.5) * 0.4) - pdT * 0.4);
      pdC += vec3(0.35, 0.42, 0.45) * (1.0 - smoothstep(0.0, 0.06, pdR)) * (1.0 - pdT) * step(pdS, uRain * 1.2) * uRain;
      float pdEdge = max(uPdIce, smoothstep(0.05, 0.13, vNxDepth) * (1.0 - smoothstep(-11.6, -13.2, pdZ)));      // 먼바다에는 물속 그림이 없다
      outgoingLight = mix(outgoingLight, pdC + totalEmissiveRadiance, pdEdge);
      diffuseColor.a = mix(diffuseColor.a, 1.0, pdEdge);
      vec4 nxRp = uMirrorMatrix`);
    swap('outgoingLight = mix(outgoingLight, nxRefl, nxRk);', 'outgoingLight = mix(outgoingLight, nxRefl, nxRk * mix(0.05, uPdShine, pdFar) * (1.0 - pdRough));');
  };
  material.customProgramCacheKey = () => 'nx-toon-pond';
}

const DRESS = { lake: lakeSide, valley: valleySide, beach: beachSide, ice: iceSide };
const WHITE = new THREE.Color(1, 1, 1), MOONPATH = new THREE.Color(0.8, 0.88, 1.0), SUNPATH = new THREE.Color(1.0, 0.62, 0.3);

export function createLake(canvas, pond, sound) {
  const engine = new PixelEngine(canvas);
  Object.assign(engine.look, { pixelSize: 1, levels: 18, dither: 0.4, outline: 0.2, highlight: 0.06, edge: 0.1, bloom: 0.95, bloomThreshold: 2.3, contrast: 1.07, saturation: 1.16, vignette: 0, texture: 1.05 });
  engine.setOutput(VIEW_W, VIEW_H);
  engine.applyLook();
  Object.assign(engine.view, { size: VIEW_H / PPU, azimuth: 45, elevation: 20, zoom: 1, snap: false });
  engine.view.target.set(0, (BOTTOM + VIEW_H / PPU / 2) / CE, 0);
  engine.mirror = { y: 0 };
  engine.mirrorCam.layers.enable(3);               // 물에 비칠 때만 나오는 것 (후지산)

  const env = new Environment();
  env.sky = { milky: 0.9, aurora: 0, moon: 0.95, moonPos: [0.7, 0.93] };
  env.windDir.set(Math.SQRT1_2, -Math.SQRT1_2);
  Object.assign(env.post, { sun: 0, sunLow: 0, sunPos: new THREE.Vector2(0.36, 0.8) });       // 수평선으로 지는 해 (해변에서만)

  const fillNight = new THREE.Color('#8ea4e6'), fillDusk = new THREE.Color('#e0a59a'), warm = new THREE.Color('#ffc09a'), mistColor = new THREE.Color(), rl = new THREE.Color();
  const toLocal = (wx, wz) => [(wx - wz) * Math.SQRT1_2, (wx + wz) * Math.SQRT1_2];
  const wear = { hat: 'straw', cat: 'calico', scarf: false }, shown = new Set();
  const moon = { night: 2, last: 12 };
  let S = null, onSplash = () => {}, onSnow = () => {};         // 지금 보이는 장소, 볼거리가 물을 튀길 때 부를 것

  function build(id) {
    setPlace(id);
    env.post.sun = 0;
    const L = look(), scene = new THREE.Scene(), root = new THREE.Group(), rand = K.rng(2026), lights = [];
    root.rotation.y = Math.PI / 4;      // 엔진의 기본 시점(45도)과 마주 보게 돌린다: 안에서는 +x 오른쪽, +z 앞
    scene.add(root);
    root.updateMatrixWorld(true);
    const toWorld = (x, y, z) => root.localToWorld(new THREE.Vector3(x, y, z));

    const cells = id === 'valley' ? 150 : 190;                // 계곡은 절벽을 따로 곱게 만들므로 바탕 땅은 성글게
    root.add(land({ x0: -SIZE / 2, x1: SIZE / 2, z0: -SIZE / 2, z1: SIZE / 2, nx: cells, nz: cells, h: (x, z) => height(x, z) - (DRESS[id].under?.(x, z) || 0), noise: 0.26, paint: DRESS[id].paint }));
    const lakeWater = K.water({ size: SIZE, level: 0, heightAt: (x, z) => (beyond(x, z) ? -60 : height(x, z)), segments: id === 'valley' ? 144 : 180, base: -1.5, edgeCells: 50, ...L.water, deepAt: 1.0, reflect: 0.95 });
    seeThrough(lakeWater.children[0].material, pond);
    root.add(lakeWater);
    const clouds = skyClouds();
    root.add(clouds.mesh);

    const foliage = (wind) => toon('#ffffff', { vertexColors: true, ramp: 'foliage', wind, noise: 0.16, noiseScale: 4.5, snow: 0.9 });
    const instanced = (geos, mat, list, plain = false) => geos.forEach((geo, gi) => {
      const items = list.filter((_, i) => i % geos.length === gi);
      if (!items.length) return;
      const m = new THREE.InstancedMesh(geo, mat, items.length), d = new THREE.Object3D();
      items.forEach(([x, z, s, ry, y], i) => {
        d.position.set(x, (y ?? height(x, z)) - 0.02, z);
        d.rotation.set(0, ry, 0);
        d.scale.setScalar(s);
        d.updateMatrix();
        m.setMatrixAt(i, d.matrix);
      });
      m.castShadow = m.receiveShadow = !plain;
      if (plain) m.userData.plain = true;     // 멀거나 작은 것: 그림자와 물에 비친 모습을 생략
      m.frustumCulled = false;
      root.add(m);
    });
    const dock = new THREE.Group();
    const place = DRESS[id].dress({ root, scene, rand, foliage, instanced, lights, toWorld, dock, DOCK, env });

    // ---------------------------------------------------------------- 낚시꾼과 고양이, 물고기 통
    const seat = new THREE.Group();
    dock.add(seat);
    dock.add(solid([
      part(new THREE.CylinderGeometry(0.12, 0.1, 0.19, 8), '#7f97a6', PAIL.x, DOCK.y + 0.1, PAIL.z),
      part(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 8), '#3d6c86', PAIL.x, DOCK.y + 0.19, PAIL.z),
    ]));
    root.add(dock);

    // ---------------------------------------------------------------- 물결, 안개, 반딧불
    const rip = C.ripples(18), sparkle = C.lakeSparkle({ size: SIZE }), fog = C.mist({ size: 44 });
    { const p = [], h = SIZE / 2, end = (x) => Math.min(h, brim(x) - 0.1); for (let x = -h; x < h; x += 0.5) { const a = end(x), b = end(x + 0.5); p.push(x, 0.04, -h, x, 0.04, a, x + 0.5, 0.04, -h, x + 0.5, 0.04, -h, x, 0.04, a, x + 0.5, 0.04, b); } sparkle.geometry.dispose(); sparkle.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }      // 달빛은 물이 있는 데까지만 반짝인다
    root.add(rip.group, sparkle);
    scene.add(fog.group);
    const flyAt = [];
    for (let i = 0; i < 3000 && flyAt.length < 60; i++) {
      const x = (rand() - 0.5) * 26, z = -10 + rand() * 18, h = height(x, z);
      if (h > -0.25 && h < 0.5) flyAt.push(toWorld(x, 0.3 + rand() * 0.9, z).toArray());
    }
    const flies = C.shoreFireflies(flyAt);
    scene.add(flies);
    const fill = new THREE.DirectionalLight('#8ea4e6', 0);
    fill.position.set(6, 9, 10);
    scene.add(fill);

    env.sky.milky = id === 'valley' ? 1.25 : 0.9;
    env.attach(scene, {
      size: SIZE, top: -1.7, bottom: -1.5, weather: { w: 40, d: 40, top: 14, bottom: 0, snowScale: 1 },
      surfaceAt: (x, z) => (beyond(...toLocal(x, z)) ? -30 : Math.max(0, height(...toLocal(x, z)))), isLand: (x, z) => height(...toLocal(x, z)) > 0.1,
    });
    const props = createProps({ root, scene, height, toWorld, lights, rip, prepare: (g) => engine.prepareScene(g) });
    engine.prepareScene(scene);
    clouds.mesh.layers.set(2);
    for (const m of place.far) m.layers.set(2);
    root.traverse((o) => { if (o.userData.plain) o.layers.set(2); });
    for (const o of env.fx.group.children) if (o.isMesh) o.layers.disableAll();   // 엔진의 공 모양 구름은 쓰지 않는다
    const geo = { project, PPU, SE, CE, BOTTOM, VIEW_W, VIEW_H, DOCK }, boards = createBoards({ root, env, geo }), kitty = boards.board({ order: 5 });
    const sights = createSights({ env, geo, boards, lampAt: place.perch, ripple: (x, z, size) => rip.ring(x, z, env.time, size, 1.9), splash: (x, z, power) => onSplash(x, z, power), snow: (px, py) => onSnow(px, py), sound });
    return { id, scene, root, place, dock, seat, rip, sparkle, fog, flies, fill, clouds, lights, props, sights, boards, kitty };
  }

  /** 낚시꾼을 지금 차림으로 앉힌다 */
  function sit() {
    S.seat.clear();
    const man = angler(wear.hat);
    man.group.scale.setScalar(0.86);
    man.group.position.set(DOCK.x - 0.2, DOCK.y, DOCK.z);
    S.seat.add(man.group);
    engine.prepareScene(S.seat);
    S.man = man;
    for (const kind of ['dockSit', 'dockLook', 'dockHappy', 'dockNap']) for (let f = 0; f < CATS[kind].calico.length; f++) catPicture(kind, f);
  }
  /** 고양이의 몸짓 그림 (지금 털색과 목도리로) */
  function catPicture(kind, f) {
    const set = CATS[kind], coat = set[wear.cat] ? wear.cat : 'calico';
    return picture([kind, coat, f, !!wear.scarf].join(), set.size, set.foot, wear.scarf ? [set[coat][f], set.scarf] : [set[coat][f]], 4);
  }
  // 고양이: 평소에는 앉아서 눈을 깜박이고, 입질이 오면 물을 보고, 잡으면 좋아하고, 한가하면 존다
  const mood = { calm: 0, nap: 0, blink: 3, tail: 5 };
  function cat(t, dt) {
    mood.calm = pose.look > 0.3 || pose.happy > 0 ? 0 : mood.calm + dt;
    if (mood.calm === 0) mood.nap = 0;
    else if (mood.nap > 0) mood.nap -= dt;
    else if (mood.calm > 24 && Math.random() < dt * 0.035) mood.nap = 25 + Math.random() * 45;
    if ((mood.blink -= dt) < -0.15) mood.blink = 1.8 + Math.random() * 4;
    if ((mood.tail -= dt) < -1.1) mood.tail = 3 + Math.random() * 6;
    const hop = pose.happy > 0 ? Math.abs(Math.sin(t * 9)) * 0.13 * pose.happy : 0, [kind, f] = pose.happy > 0 ? ['dockHappy', 0] : mood.nap > 0 ? ['dockNap', Math.floor(t / 1.6) & 1] : pose.look > 0.3 ? ['dockLook', mood.blink < 0 ? 1 : 0] : ['dockSit', mood.blink < 0 ? 1 : mood.tail < 0 ? 2 : 0];
    const pic = catPicture(kind, f);
    if (pic.ready) mood.pic = pic;                                  // 새 그림이 준비될 때까지 앞의 것을 그대로 둔다
    if (mood.pic) S.kitty.stand(mood.pic, DOCK.x - 1.02, DOCK.y + hop, DOCK.z + 0.24, pose.back);
    S.boards.lit(S.kitty, { lamp: 0.5, floor: 0.12 });
  }
  function dispose(old) {
    old.scene.traverse((o) => { if (o.isInstancedMesh) o.dispose(); });
    K.disposeTree(old.scene);
  }
  function enter(id) {
    const old = S;
    old?.sights.stop();
    S = build(id);
    sit();
    S.props.show(shown);
    if (old) dispose(old);
  }

  /** 살랑바람: 잔잔하다가 가끔 한 줄기 불어온다. now 지금 부는 정도 0~1 */
  const breeze = { rest: 3, t: 0, len: 1, top: 0, now: 0 };
  function blow(dt) {
    if ((breeze.rest -= dt) < 0) { breeze.len = 4 + Math.random() * 4; breeze.top = 0.55 + 0.45 * Math.random(); breeze.t = 0; breeze.rest = breeze.len + 5 + Math.random() * 10; }
    breeze.now = (breeze.t += dt) < breeze.len ? breeze.top * Math.sin((Math.PI * breeze.t) / breeze.len) ** 2 : 0;
    shared.uWindStrength.value = Math.min(1.1, env.cur.wind + 0.4 * breeze.now);
  }

  /** 물결 동그라미. 언 호수에서는 구멍 안에서만 작게 인다 */
  const ring = (x, z, size, life) => { if (openAt(x, z, 0.1)) S.rip.ring(x, z, env.time, look().holes ? Math.min(size, 0.42) : size, look().holes ? 1.2 : life); };
  const pose = { arm: 0, lean: 0, look: 0, happy: 0, yaw: 0, back: false };
  let yaw = 0, sky = null;
  const v3 = new THREE.Vector3();
  /** 달이 왼쪽 산 뒤에서 떠올라 오른쪽 산 뒤로 진다. 모양은 밤마다 차올랐다가 기운다 */
  function moveMoon() {
    const h = env.hour, M = MOON[S.id], P = env.post, t = THREE.MathUtils.clamp((((h - RISE) % 24) + 24) % 24 / MOONTIME, 0, 1);
    if (moon.last < 12 && h >= 12 && h - moon.last < 4) moon.night = (moon.night + 1) % NIGHTS;                   // 한낮에, 보이지 않을 때 다음 밤으로 넘어간다
    moon.last = h;
    const up = Math.sin(Math.PI * t), y = M.y[0] + (M.y[1] - M.y[0]) * up ** 0.75, x = M.x[0] + (M.x[1] - M.x[0]) * t, phase = 0.08 + 0.84 * ((moon.night + ((h + 12) % 24) / 24) / NIGHTS), full = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
    P.moonPos.set(x, y);
    P.moonPhase = phase;
    P.moonLow = 1 - K.smoothstep(0.35, 0.8, up);
    moon.shine = P.moon * K.smoothstep(M.clear[0], M.clear[1], y) * (0.35 + 0.65 * full);     // 물에 비치는 빛
    if (env.k.sunI > 0.02) return;
    const lx = -0.62 + 1.24 * t, ly = 0.55 + 0.3 * up, lz = 0.34;                               // 달빛도 달을 따라 왼쪽에서 오른쪽으로 옮겨 간다
    env.key.position.copy(env.center).add(v3.set((lx + lz) * Math.SQRT1_2, ly, (lz - lx) * Math.SQRT1_2).normalize().multiplyScalar(40));
    env.key.intensity *= 0.72 + 0.4 * full * K.smoothstep(0, 0.5, up);
  }

  return {
    env, engine, enter,
    /** 셰이더를 뒤에서 준비한다. hidden 이면 비, 눈, 볼거리처럼 아직 보이지 않는 것까지 */
    async ready(hidden = false) { await engine.prepare(S.scene, hidden); engine.keep(); },
    /** 달의 모양이 몇 번째 밤인지 (0 초승달 … 4 보름달 … 7 그믐달) */
    get night() { return moon.night; },
    set night(n) { moon.night = ((n % NIGHTS) + NIGHTS) % NIGHTS; moon.last = env.hour; },
    /** 차림을 바꾼다: hat 모자, cat 털색, scarf 목도리 */
    dress(w) { const before = JSON.stringify(wear); Object.assign(wear, w); if (S && JSON.stringify(wear) !== before) sit(); },
    /** 지금 장소의 볼거리 (sights.js) */
    get sights() { return S.sights; },
    set onSplash(f) { onSplash = f; },
    set onSnow(f) { onSnow = f; },
    /** 살랑바람까지 더한 지금의 바람 */
    get wind() { return shared.uWindStrength.value; },
    /** 꽃잎이 떨어지는 나무들 [화면 x, y, 반지름]. 없는 곳이면 null */
    get crowns() { return S.place.crowns?.map(([x, y, z, r]) => [...project(x, y, z), r * PPU]) || null; },
    /** 자리에 놓을 소품을 정한다 */
    async place(ids) {
      const now = S, before = new Set(shown);
      shown.clear();
      for (const id of ids) shown.add(id);
      if (now?.props.make(shown)) { // 새로 놓는 소품은 셰이더가 준비된 다음에 나타난다. 등불이 늘면 다른 셰이더도 바뀌므로, 다 놓은 모습으로 준비시키고 잠깐 되돌려 둔다
        now.props.show(shown);
        const wait = engine.prepare(now.scene);
        now.props.show(before);
        await wait;
      }
      if (now && now === S) { now.props.show(shown); engine.keep(); }
    },
    /** 날씨를 서서히 바꾼다: 지금 하늘에서 새 하늘로 secs 초에 걸쳐 넘어간다 */
    changeSky(name, secs = 30) { env.setWeather(name); sky = { from: { ...env.cur }, to: { ...env.target }, t: 0, secs }; },
    ripple(x, z, size = 1) { ring(x, z, size, 1.9); },
    splash(x, z, power = 0.7) { ring(x, z, 0.7 + power * 0.8, 2.2); },
    /** 낚시꾼 손의 자리 [x, y, z] */
    hand() { S.man.arm.updateWorldMatrix(true, false); S.root.worldToLocal(S.man.arm.localToWorld(v3.set(0.32, 0, 0))); return [v3.x, v3.y, v3.z]; },
    get yaw() { return yaw; },
    /** arm 팔 각도, lean 몸 기울기, look 고양이가 보는 정도, happy 고양이가 기뻐하는 정도, yaw 바라보는 방향, back 고양이가 등불 쪽으로 돌아앉는가 */
    pose(p) { Object.assign(pose, p); },
    update(dt) {
      if (sky) {
        sky.t = Math.min(1, sky.t + dt / sky.secs);
        const k = sky.t * sky.t * (3 - 2 * sky.t);
        for (const key in sky.to) env.cur[key] = env.target[key] = sky.from[key] + (sky.to[key] - sky.from[key]) * k;
        if (sky.t >= 1) sky = null;
      }
      env.update(dt);
      blow(dt);
      moveMoon();
      const t = env.time, W = env.cur, hr = env.hour, { man, sparkle, flies, fill, clouds } = S;
      K.updateLamps(S.lights, env);
      yaw += (pose.yaw - yaw) * (1 - Math.exp(-dt * 7));
      man.group.rotation.y = yaw;
      man.body.rotation.z = -pose.lean * 0.2 + Math.sin(t * 1.5) * 0.01;
      man.arm.rotation.z = 0.2 + pose.arm;
      man.head.rotation.z = Math.sin(t * 0.37) * 0.05 - pose.lean * 0.05;
      cat(t, dt);
      S.place.update(t, dt, env, S.sights);
      S.props.update(t, dt, env);
      rl.setRGB(0.85, 0.92, 0.92).multiplyScalar(0.25 + 0.75 * env.daylight);
      S.rip.update(t, rl);
      const glow = env.fireflies * S.sights.glow;                // 멀리 숲가의 작은 반딧불
      flies.material.uniforms.uAmount.value = glow;
      flies.visible = glow > 0.01;
      const ku = sparkle.material.uniforms;
      ku.uMoon.value = moon.shine * 0.55;
      ku.uStars.value = env.post.stars * 0.6;
      ku.uMoonPos.value.copy(env.post.moonPos);
      ku.uGlow.value.copy(MOONPATH);
      if (env.post.sun > 0.02) { ku.uMoon.value = env.post.sun * (0.5 + 0.7 * env.post.sunLow); ku.uMoonPos.value.copy(env.post.sunPos); ku.uGlow.value.copy(SUNPATH); }      // 지는 해가 바다에 긴 빛길을 낸다
      const dawn = K.smoothstep(4.6, 5.8, hr) * (1 - K.smoothstep(7.8, 9.4, hr));
      const amount = THREE.MathUtils.clamp(Math.max(W.fog * 1.1, dawn * 0.6) * (1 - W.rain * 0.7), 0, 1);
      mistColor.copy(env.post.fogColor).lerp(WHITE, 0.35).lerp(warm, dawn * 0.3 * env.daylight).multiplyScalar(0.45 + 0.75 * env.daylight);
      S.fog.set(amount, mistColor);
      const dusk = Math.max(K.smoothstep(17.9, 19, hr) * (1 - K.smoothstep(20.2, 21.4, hr)), K.smoothstep(4.8, 5.6, hr) * (1 - K.smoothstep(6.8, 7.9, hr)));
      fill.intensity = Math.max(K.smoothstep(0.15, 0.9, env.night) * 0.55, dusk * 0.6) * (1 - 0.4 * W.clouds);
      fill.color.copy(fillDusk).lerp(fillNight, K.smoothstep(0.45, 0.95, env.night));
      env.post.tint.lerp(WHITE, 0.4 * env.night);
      clouds.u.uAmt.value = Math.min(1, W.clouds * 0.95 + 0.08);
      clouds.u.uLight.value.copy(WHITE).multiplyScalar(0.12 + 0.95 * env.daylight * (1 - W.rain * 0.4)).lerp(env.post.skyBottom, 0.35 + dusk * 0.35);
      clouds.u.uDark.value.copy(env.post.skyTop).lerp(env.post.skyBottom, 0.5).lerp(clouds.u.uLight.value, 0.28);
    },
    /** pond.js 가 방금 찍은 물속까지 전체를 그린다 */
    render() { engine.render(S.scene, env); engine.keep(); },
  };
}
