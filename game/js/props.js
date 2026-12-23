// 자리에 놓는 소품. 상점에서 사서 놓고 치울 수 있다. 놀이에는 영향이 없다.
import * as THREE from 'three';
import { toon, fxMaterial, shared } from '../vendor/noxe/engine/materials.js';
import * as K from '../vendor/noxe/scenes/kit.js';
import * as C from '../vendor/noxe/scenes/campsite-parts.js';
import { part, solid } from './people.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), painted = (geo, noise = 0.12) => K.mesh(geo, toon('#ffffff', { vertexColors: true, noise, noiseScale: 6, snow: 0.6 }));
const cyl = (a, b, h, n = 7) => new THREE.CylinderGeometry(a, b, h, n), ball = (r, sx = 1, sy = 1, sz = 1) => new THREE.IcosahedronGeometry(r, 1).scale(sx, sy, sz), box = (x, y, z) => new THREE.BoxGeometry(x, y, z);

/** 물 위에 뜨는 불빛 하나: 분홍 연꽃등 */
function lotus() {
  const g = new THREE.Group(), petals = [];
  for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.283 + ring * 0.45, p = new THREE.ConeGeometry(0.07, 0.2 - ring * 0.03, 4);
    p.scale(1, 1, 0.4); p.rotateX(0.85 - ring * 0.42); p.translate(0, 0.075 + ring * 0.035, 0.13 - ring * 0.045); p.rotateY(a);
    petals.push(part(p, ring ? '#ffd3e0' : '#f58fb4'));
  }
  petals.push(part(cyl(0.17, 0.13, 0.03, 9), '#4f8a4a', 0, 0.015));
  g.add(solid(petals));
  const fire = K.mesh(ball(0.055, 1, 1.35, 1), K.glass('#ffc65e', 6, '#ffdb84'), { cast: false });
  fire.position.y = 0.17;
  g.add(fire);
  return g;
}
function duck(small) {
  const g = new THREE.Group(), body = small ? '#f4d35a' : '#f7f3e8', dark = small ? '#e0b83c' : '#dfd8c6', bill = '#e8842c';
  g.add(solid([part(ball(0.15, 1.35, 0.72, 0.9), body, 0, 0.08), part(ball(0.1, 1.2, 0.5, 0.75), dark, -0.09, 0.15), part(cyl(0.05, 0.075, 0.17, 6), body, 0.14, 0.2), part(ball(0.082), body, 0.17, 0.31), part(box(0.09, 0.03, 0.06), bill, 0.27, 0.3), part(box(0.02, 0.03, 0.17), '#23202a', 0.2, 0.33), part(new THREE.ConeGeometry(0.05, 0.12, 4).rotateZ(1.1), dark, -0.24, 0.13)]));
  g.scale.setScalar(small ? 0.55 : 1);
  return g;
}

export const MAKE = {
  // 바람개비 셋
  pinwheel({ height }) {
    const g = new THREE.Group(), spin = [];
    [[-3.3, 8.45, 0.72, '#e8544a', '#ffe9c9'], [-2.75, 8.7, 0.58, '#3f8fd0', '#fff3d6'], [-2.2, 8.4, 0.8, '#f0b53a', '#fff3d6']].forEach(([x, z, h, a, b], i) => {
      const y = height(x, z), w = new THREE.Group(), blades = [];
      g.add(solid([part(cyl(0.02, 0.025, h, 5), '#8a6a4a', x, y + h / 2, z)]));
      for (let k = 0; k < 4; k++) { const t = new THREE.BufferGeometry(); t.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.25, 0.02, 0.05, 0.13, 0.2, 0, 0, 0, 0, 0.13, 0.2, 0, 0.25, 0.02, 0.05], 3)); t.computeVertexNormals(); t.rotateZ((k * Math.PI) / 2); blades.push(part(t, k % 2 ? a : b)); }
      blades.push(part(ball(0.035), '#fffbe8', 0, 0, 0.05).deleteAttribute('uv'));
      w.add(painted(K.merge(blades.map((q) => (q.index ? q.toNonIndexed() : q)))));
      w.position.set(x, y + h, z + 0.05);
      g.add(w);
      spin.push([w, 1.2 + i * 0.35]);
    });
    return { group: g, update(t, dt, env) { for (const [w, k] of spin) w.rotation.z -= dt * k * (0.8 + env.cur.wind * 9); } };
  },
  // 꼬마전구
  bulbs({ height }) {
    const g = new THREE.Group(), posts = [[-8.1, 8.55], [-4.9, 8.85], [-1.7, 8.55]].map(([x, z]) => V(x, height(x, z), z)), H = 1.42, wood = [], wire = [], bulbs = [], tones = ['#ffcf7a', '#ff9d6a', '#ffe9a8', '#ffb35a'];
    for (const p of posts) wood.push(C.limb(p, V(p.x, p.y + H + 0.05, p.z), 0.035, 0.028, '#5f4735', 5));
    for (let s = 0; s < 2; s++) {
      const a = posts[s].clone().setY(posts[s].y + H), b = posts[s + 1].clone().setY(posts[s + 1].y + H), at = (k) => a.clone().lerp(b, k).add(V(0, -0.34 * 4 * k * (1 - k), 0));
      for (let i = 0; i < 12; i++) wire.push(C.limb(at(i / 12), at((i + 1) / 12), 0.011, 0.011, '#3a322e', 3));
      for (let i = 1; i < 8; i++) { const p = at(i / 8), m = K.mesh(ball(0.052, 1, 1.25, 1), K.glass(tones[(i + s) % 4], 6, ['#ffd98a', '#ffb98a', '#fff0b8', '#ffcf7a'][(i + s) % 4]), { cast: false }); m.position.copy(p).y -= 0.07; bulbs.push(m); }
    }
    g.add(solid(wood), solid(wire), ...bulbs);
    return { group: g, lights: [K.lampLight(g, V(-6.4, 1.3, 9.0), { color: '#ffc670', power: 2.4, distance: 4.2 }), K.lampLight(g, V(-3.2, 1.3, 9.0), { color: '#ffc670', power: 2.4, distance: 4.2 })] };
  },
  // 모닥불
  fire({ height, toWorld }) {
    const g = new THREE.Group(), fx = new THREE.Group(), rand = K.rng(5), x = -4.6, z = 8.75, y = height(x, z), at = toWorld(x, y, z);
    const ring = painted(C.fireRing(rand, { r: 0.34 }), 0.15);
    ring.position.set(x, y, z);
    const log = painted(C.logGeometry(rand, { len: 0.8, r: 0.1 }), 0.15);
    log.position.set(x + 0.85, y + 0.08, z + 0.1);
    log.rotation.y = 1.2;
    g.add(ring, log);
    const flame = C.flame({ width: 0.8, height: 0.85 }), smoke = C.fireSmoke(at.clone().add(V(0, 0.75, 0)), { count: 22 }), sparks = C.sparks(at.clone().add(V(0, 0.35, 0)), { count: 40, burst: 1 });
    flame.material.uniforms.uOrigin.value.copy(at).add(V(0, 0.05, 0));
    fx.add(flame, smoke, sparks);
    const light = new THREE.PointLight('#ff9a4a', 2, 4.6, 2);
    light.position.set(x, y + 0.5, z + 0.35);
    g.add(light);
    return { group: g, fx, update(t, dt, env) { const wet = 1 - 0.55 * env.cur.rain; light.intensity = (0.7 + 2.6 * env.lamps) * wet * (1 + Math.sin(t * 11) * 0.08 + Math.sin(t * 27) * 0.05); flame.material.uniforms.uBright.value = 0.6 + 0.4 * env.lamps; flame.material.uniforms.uH.value = 0.85 * wet; const s = smoke.material.uniforms; s.uOn.value = 0.2 + 0.4 * env.daylight; s.uColor.value.setRGB(0.52, 0.53, 0.56).multiplyScalar(0.25 + 0.75 * env.daylight); s.uGlow.value.setRGB(0.36, 0.16, 0.05).multiplyScalar(env.night); sparks.material.uniforms.uRate.value = 0.3 * wet; } };
  },
  // 텐트
  tent({ height }) {
    const t = C.tent({ L: 1.45, W: 1.1, H: 0.82 }), x = -6.75, z = 8.72;
    t.group.position.set(x, height(x, z) - 0.02, z);
    t.group.rotation.y = -0.35;
    const lit = K.lampLight(t.group, V(0.2, 0.35, 0), { color: '#ffb85e', power: 1.7, distance: 2.6 });
    return { group: t.group, lights: [lit] };
  },
  // 빨간 카누
  canoe() {
    const g = new THREE.Group(), boat = painted(C.canoe({ L: 2.05, B: 0.5, D: 0.22 }), 0.06);
    g.add(boat);
    g.position.set(0.9, 0.02, 6.7);
    return { group: g, update(t) { g.position.y = 0.015 + Math.sin(t * 1.1) * 0.012; g.rotation.set(Math.sin(t * 0.9) * 0.03, -0.12 + Math.sin(t * 0.23) * 0.05, Math.sin(t * 0.7) * 0.012); } };
  },
  // 오리 가족
  ducks({ rip }) {
    const g = new THREE.Group(), all = [duck(false), duck(true), duck(true), duck(true)];
    g.add(...all);
    const at = (s) => [3.4 + Math.cos(s) * 4.4 + Math.sin(s * 2.3) * 0.7, 1.2 + Math.sin(s) * 2.9];
    let wake = 0;
    return { group: g, update(t, dt) {
      all.forEach((d, i) => { const s = t * 0.05 - (i ? 0.12 + i * 0.1 : 0), [x, z] = at(s), [x2, z2] = at(s + 0.02); d.position.set(x, -0.015 + Math.sin(t * 2.2 + i * 1.7) * 0.012, z); d.rotation.y = -Math.atan2(z2 - z, x2 - x) + Math.sin(t * 1.3 + i * 2) * 0.12; });
      if ((wake -= dt) < 0) { wake = 1.6; rip.ring(all[0].position.x, all[0].position.z, t, 0.45, 1.8); }
    } };
  },
  // 연꽃등
  lantern() {
    const g = new THREE.Group(), list = [[-3.2, -1.2], [-0.6, 2.6], [1.6, -3.4], [3.9, 0.6], [6.4, 3.4], [7.0, -2.0], [-1.8, 5.2]].map(([x, z], i) => { const l = lotus(); l.position.set(x, 0, z); l.scale.setScalar(1.2 + (i % 3) * 0.15); g.add(l); return [l, x, z, i * 1.9]; });
    const lights = [[-1.6, 1.6], [4.6, 0.2]].map(([x, z]) => K.lampLight(g, V(x, 0.7, z), { color: '#ffb877', power: 2.0, distance: 5.2 }));
    return { group: g, lights, update(t) { for (const [l, x, z, p] of list) { l.position.set(x + Math.sin(t * 0.07 + p) * 0.5, Math.sin(t * 1.4 + p) * 0.01, z + Math.cos(t * 0.06 + p) * 0.35); l.rotation.y = t * 0.08 + p; } } };
  },
  // 별 보는 망원경
  telescope({ height }) {
    const g = new THREE.Group(), x = -9.0, z = 8.5, y = height(x, z), legs = [[0.2, 0.12], [-0.2, 0.12], [0, -0.22]].map(([a, b]) => C.limb(V(a, 0, b), V(0, 0.62, 0), 0.02, 0.018, '#6b4d34', 4)), tube = new THREE.Group();
    g.add(solid(legs));
    tube.add(solid([part(cyl(0.085, 0.07, 0.62, 8), '#e9e4d6', 0, 0.12), part(cyl(0.1, 0.1, 0.09, 8), '#c0453a', 0, 0.42), part(cyl(0.045, 0.045, 0.14, 7), '#3b3f4c', 0, -0.24), part(cyl(0.02, 0.02, 0.24, 5), '#3b3f4c', 0.1, 0.12)]));
    tube.position.y = 0.66;
    tube.rotation.z = -0.72;
    g.add(tube);
    g.position.set(x, y, z);
    return { group: g, update(t) { g.rotation.y = 0.5 + Math.sin(t * 0.03) * 0.25; } };
  },
};

export function createProps(ctx) {
  const { root, scene, lights, prepare } = ctx, made = {};
  let on = [];
  return {
    /** 아직 없는 소품을 만들어 숨겨 둔다. 새로 만든 것이 있으면 true */
    make(ids) {
      let fresh = false;
      for (const id of ids) if (!made[id] && MAKE[id]) {
        const p = (made[id] = MAKE[id](ctx));
        root.add(p.group);
        if (p.fx) scene.add(p.fx);
        prepare(p.group);
        if (p.fx) prepare(p.fx);
        for (const l of p.lights || []) lights.push(l);
        p.group.visible = false;
        if (p.fx) p.fx.visible = false;
        fresh = true;
      }
      return fresh;
    },
    /** ids 에 있는 소품만 보인다 */
    show(ids) {
      this.make(ids);
      for (const id in made) { made[id].group.visible = ids.has(id); if (made[id].fx) made[id].fx.visible = ids.has(id); }
      on = Object.keys(made).filter((id) => ids.has(id)).map((id) => made[id]);
    },
    update(t, dt, env) { for (const p of on) p.update?.(t, dt, env); },
  };
}
