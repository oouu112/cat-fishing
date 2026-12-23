// 큰 그림 묶음(도감, 상점, 수족관, 주인). 낚시를 시작하는 데는 없어도 되므로 화면이 뜬 뒤에 받는다. 받기 전에는 비어 있다.
import { file } from './files.js';
export const FISH = {}, ICON = {}, PHOTO = {}, TANK = {}, LORDART = {}, TRACEART = {}, INK = {};
const get = (name) => import(file(`js/${name}.js`));
let all = null;
export const pics = {
  ready: false,
  /** 그림을 모두 받는다. 여러 번 불러도 한 번만 받고, 실패하면 다음에 다시 받는다 */
  load() {
    return (all ||= Promise.all(['fishart', 'shopart', 'tankart', 'lordart', 'traceart'].map(get)).then(([f, s, t, l, r]) => {
      for (const [to, from] of [[FISH, f.ART], [ICON, s.ICON], [PHOTO, s.PHOTO], [TANK, t.TANK], [LORDART, l.LORDART], [TRACEART, r.TRACEART], [INK, r.INK]]) Object.assign(to, from);
      pics.ready = true;
    }).catch((e) => { all = null; throw e; }));
  },
  /** 그림이 있어야 하는 일을 한다. 아직 못 받았으면 받은 다음에 */
  when(f) { if (pics.ready) f(); else pics.load().then(f, () => {}); },
};
