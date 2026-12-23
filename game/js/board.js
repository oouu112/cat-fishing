// 풍경 속에 세우는 얇은 판: 도트 그림 한 장을 화면 점에 딱 맞춰 놓는다. 앞뒤 자리가 있어서 나무와 풀에 가려지고 물에도 비친다.
import * as THREE from 'three';
import { fxMaterial } from '../vendor/noxe/engine/materials.js';

/** geo 는 화면과 풍경의 자리를 잇는 값들 (lake.js) */
export function createBoards({ root, env, geo }) {
  const { project, PPU, SE, CE, BOTTOM, VIEW_W, VIEW_H } = geo, soft = new THREE.Color(), gray = new THREE.Color();
  function board({ order = 4, mirror = true } = {}) {
    const u = { uMap: { value: null }, uLight: { value: new THREE.Color(1, 1, 1) }, uAlpha: { value: 1 }, uExp: { value: 1 } };
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), fxMaterial({
      uniforms: u, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */`
        uniform sampler2D uMap; uniform vec3 uLight; uniform float uAlpha, uExp; varying vec2 vUv;
        void main() { vec4 t = texture2D(uMap, vUv); float a = t.a * uAlpha; if (a < 0.02) discard; gl_FragColor = vec4(-log(1.0 - min(t.rgb * uLight, vec3(0.94))) / uExp, a); gNormal = vec4(0.0); }`,
    }));
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    mesh.visible = false;
    root.add(mesh);
    if (!mirror) mesh.layers.set(2);
    return {
      mesh, u,
      /** 그림의 왼쪽 위 점을 화면의 (sx, sy) 에 맞춘다. z 는 풍경에서의 앞뒤 자리 */
      put(tex, w, h, sx, sy, z, flip = false) {
        const tall = h / (PPU * CE);
        u.uMap.value = tex;
        mesh.position.set((sx + w / 2 - VIEW_W / 2) / PPU, ((VIEW_H - sy) / PPU + BOTTOM + z * SE) / CE - tall / 2, z);
        mesh.scale.set((flip ? -w : w) / PPU, tall, 1);
        mesh.visible = true;
      },
      /** 그림 f { tex, w, h, fx, fy, ready } 를 풍경의 (x, y, z) 에 세운다. front 를 주면 그만큼 앞에 있는 풀까지 가린다 */
      stand(f, x, y, z, flip = false, front = 0) {
        const [px, py] = project(x, y, z);
        if (f.ready) this.put(f.tex, f.w, f.h, Math.round(px) - (flip ? f.w - 1 - f.fx : f.fx), Math.round(py) - f.fy, z + front, flip); else mesh.visible = false;
        return [px, py - f.h * 0.45];
      },
      hide() { mesh.visible = false; },
    };
  }
  /** 지금 햇빛, 달빛에 맞춘 밝기. lamp 는 등불 곁에 있는 정도, floor 는 밤에도 보이게 더하는 빛 */
  function lit(b, { lamp = 0, floor = 0.1 } = {}) {
    const H = env.hemi, K = env.key;
    soft.setRGB(H.color.r * H.intensity + K.color.r * K.intensity * 0.4, H.color.g * H.intensity + K.color.g * K.intensity * 0.4, H.color.b * H.intensity + K.color.b * K.intensity * 0.4).multiplyScalar(0.74);
    const l = soft.r * 0.3 + soft.g * 0.55 + soft.b * 0.15;
    gray.setRGB(l, l, l);
    soft.lerp(gray, 0.4);
    soft.setRGB(soft.r + floor * env.night + lamp * env.lamps * 0.95, soft.g + floor * env.night + lamp * env.lamps * 0.7, soft.b + floor * 1.3 * env.night + lamp * env.lamps * 0.42);
    b.u.uLight.value.copy(soft);
    b.u.uExp.value = env.post.exposure;
  }
  return { board, lit };
}
const FRAMES = {};
/** 그림 몇 장을 겹쳐 판에 붙일 무늬 하나로 만든다 (한 번만). shadow 는 발밑 그림자의 반너비 */
export function picture(key, [w, h], [fx, fy], layers, shadow = 0) {
  if (FRAMES[key]) return FRAMES[key];
  const c = document.createElement('canvas'), g = c.getContext('2d'), tex = new THREE.CanvasTexture(c), f = (FRAMES[key] = { tex, w, h: h + 2, fx, fy, ready: false }), ims = layers.map((b64) => Object.assign(new Image(), { src: 'data:image/png;base64,' + b64 }));
  c.width = w;
  c.height = h + 2;
  tex.magFilter = tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  Promise.all(ims.map((im) => im.decode())).then(() => {
    if (shadow) { g.fillStyle = 'rgba(16,10,14,.34)'; for (let y = -1; y <= 1; y++) { const a = Math.round(shadow * (y ? 0.86 : 1)); g.fillRect(fx - a, fy + y, a * 2, 1); } }
    for (const im of ims) g.drawImage(im, 0, 0);
    tex.needsUpdate = true;
    f.ready = true;
  });
  return f;
}
