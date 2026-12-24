// 큰 그림 묶음(도감, 상점, 수족관, 주인). 낚시를 시작하는 데는 없어도 되므로 화면이 뜬 뒤에 받는다. 받기 전에는 비어 있다.
import { file } from './files.js';
import { wearSkins } from './fish.js';
export const FISH = {}, ICON = {}, PHOTO = {}, LORDART = {}, TRACEART = {}, INK = {};
const SHOWN = {};
/** 물고기 그림: small 은 받아 둔 묶음에 들어 있고, big 은 종마다 파일 하나라서 처음 볼 때 받는다 */
export const fishImage = (id, kind) => {
  const im = (SHOWN[id + kind] ||= Object.assign(new Image(), { src: kind === 'big' ? file(`art/fish/${id}.webp`) : 'data:image/webp;base64,' + FISH[id].small[2], onerror() { delete SHOWN[id + kind]; } }));      // 못 받았으면 다음에 다시
  return im;
};
/** 헤엄치는 물고기의 살갗을 받아 입힌다. 첫 화면이 뜬 뒤에 부르고, 못 받으면 그냥 지금까지의 무늬로 헤엄친다 */
export async function loadSkins() {
  const im = Object.assign(new Image(), { src: file('art/skins.webp') });
  await im.decode();
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
  c.width = im.width; c.height = im.height;
  g.drawImage(im, 0, 0);
  wearSkins(g.getImageData(0, 0, im.width, im.height).data);
}
const get = (name) => import(file(`js/${name}.js`));
let all = null;
export const pics = {
  ready: false,
  /** 그림을 모두 받는다. 여러 번 불러도 한 번만 받고, 실패하면 다음에 다시 받는다 */
  load() {
    return (all ||= Promise.all(['fishart', 'shopart', 'lordart', 'traceart'].map(get)).then(([f, s, l, r]) => {
      for (const [to, from] of [[FISH, f.ART], [ICON, s.ICON], [PHOTO, s.PHOTO], [LORDART, l.LORDART], [TRACEART, r.TRACEART], [INK, r.INK]]) Object.assign(to, from);
      pics.ready = true;
    }).catch((e) => { all = null; throw e; }));
  },
  /** 물고기의 큰 그림을 미리 받아 둔다 (물었을 때 불러 두면 카드가 뜰 때 바로 보인다) */
  ahead: (id) => { if (pics.ready && FISH[id]) fishImage(id, 'big'); },
  /** 그림이 있어야 하는 일을 한다. 아직 못 받았으면 받은 다음에 */
  when(f) { if (pics.ready) f(); else pics.load().then(f, () => {}); },
};
