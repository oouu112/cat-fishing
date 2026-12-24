// 상점: 파는 물건과 저장. 물건은 모두 꾸미기용이라 낚시에는 영향을 주지 않는다.
import { SPECIES, byId, crownOf, gradeOf, livesIn } from './fish.js';
import { PLACES } from './place.js';
import { cleanKoi, koiAt, seatsOf, startPond, tameIn } from './breed.js';
import { cleanLord, lordById } from './lord.js';
import { HOMES, fitsHome } from './home.js';

export const TABS = [['go', '집과 여행'], ['prop', '자리 꾸미기'], ['bob', '찌'], ['hat', '모자'], ['cat', '고양이']];
export const ITEMS = [
  { id: 'bowl', tab: 'go', name: '작은 어항', price: 20, note: '금붕어가 알을 낳는 어항이에요' },
  { id: 'yard', tab: 'go', name: '마당 연못', price: 60, need: 'bowl', note: '비단잉어가 알을 낳는 연못이에요' },
  { id: 'tank', tab: 'go', name: '거실 수족관', price: 480, need: 'yard', note: '아무리 큰 물고기도 16마리까지' },
  { id: 'valley', tab: 'go', name: '산골 계곡', price: 250, note: '구름 위, 후지산이 보이는 못이에요' },
  { id: 'beach', tab: 'go', name: '야자수 해변', price: 400, note: '방갈로와 산호가 있는 따뜻한 바다예요' },
  { id: 'ice', tab: 'go', name: '얼음 호수', price: 550, note: '투명한 얼음 밑으로 물고기가 보여요' },
  { id: 'pinwheel', tab: 'prop', name: '바람개비', price: 30, note: '바람이 세면 더 빨리 돌아요' },
  { id: 'kite', tab: 'prop', name: '가오리연', price: 35, note: '하늘 높이 꼬리를 흔들어요' },
  { id: 'flamingo', tab: 'prop', name: '홍학 튜브', price: 40, note: '물 위를 둥둥 떠다녀요' },
  { id: 'telescope', tab: 'prop', name: '망원경', price: 50, note: '맑은 밤하늘을 올려다봐요' },
  { id: 'parasol', tab: 'prop', name: '파라솔', price: 60, note: '시원한 그늘에 누워 볼까요' },
  { id: 'cart', tab: 'prop', name: '꽃수레', price: 70, note: '들꽃을 한가득 실었어요' },
  { id: 'hammock', tab: 'prop', name: '해먹', price: 75, note: '바람에 흔들흔들' },
  { id: 'ducks', tab: 'prop', name: '오리 가족', price: 80, note: '엄마 뒤를 졸졸 따라다녀요' },
  { id: 'bulbs', tab: 'prop', name: '꼬마전구', price: 90, note: '해가 지면 물가가 환해져요' },
  { id: 'sloop', tab: 'prop', name: '꼬마 돛단배', price: 90, note: '바람이 불면 더 빨리 가요' },
  { id: 'canoe', tab: 'prop', name: '빨간 카누', price: 100, note: '물결을 따라 흔들려요' },
  { id: 'fire', tab: 'prop', name: '모닥불', price: 110, note: '타닥타닥 따뜻해요' },
  { id: 'lantern', tab: 'prop', name: '연꽃등', price: 130, note: '밤이면 물 위에서 은은하게 빛나요' },
  { id: 'tent', tab: 'prop', name: '텐트', price: 150, note: '오늘은 여기서 자고 갈까요' },
  { id: 'beacon', tab: 'prop', name: '꼬마 등대', price: 160, note: '밤이면 불빛이 천천히 돌아요' },
  { id: 'mill', tab: 'prop', name: '풍차', price: 180, note: '바람을 따라 날개가 돌아요' },
  { id: 'red', tab: 'bob', name: '빨간 찌', price: 0, note: '처음부터 쓰던 찌예요' },
  { id: 'acorn', tab: 'bob', name: '도토리 찌', price: 15, note: '숲에서 주웠어요' },
  { id: 'duck', tab: 'bob', name: '오리 찌', price: 25, note: '꽥 소리는 안 나요' },
  { id: 'berry', tab: 'bob', name: '딸기 찌', price: 25, note: '먹으면 안 돼요' },
  { id: 'frog', tab: 'bob', name: '개구리 찌', price: 35, note: '눈만 내놓고 떠 있어요' },
  { id: 'lotus', tab: 'bob', name: '연꽃 찌', price: 45, note: '물 위에 핀 꽃 같아요' },
  { id: 'star', tab: 'bob', name: '별 찌', price: 60, note: '밤에 빛나요' },
  { id: 'straw', tab: 'hat', name: '밀짚모자', price: 0, note: '낚시꾼의 오랜 친구' },
  { id: 'beanie', tab: 'hat', name: '방울 털모자', price: 30, note: '빙어 낚는 날에 딱이에요' },
  { id: 'cap', tab: 'hat', name: '물고기 모자', price: 30, note: '앞에 물고기가 그려져 있어요' },
  { id: 'rain', tab: 'hat', name: '노란 우비 모자', price: 40, note: '비 오는 날 써 보세요' },
  { id: 'flower', tab: 'hat', name: '꽃 밀짚모자', price: 50, note: '들꽃을 꽂았어요' },
  { id: 'leaf', tab: 'hat', name: '연잎 모자', price: 60, note: '연못에서 하나 빌려 왔어요' },
  { id: 'captain', tab: 'hat', name: '선장 모자', price: 0, gift: '바다의 주인을 만나면 받아요', note: '너울이 물 위로 밀어 올려 주었어요' },
  { id: 'ushanka', tab: 'hat', name: '북극 털모자', price: 0, gift: '얼음 호수의 주인을 만나면 받아요', note: '서리가 얼음 위에 놓고 갔어요' },
  { id: 'calico', tab: 'cat', name: '삼색이', price: 0, note: '언제나 옆자리에' },
  { id: 'cheese', tab: 'cat', name: '치즈', price: 60, note: '햇볕 드는 자리를 좋아해요' },
  { id: 'mackerel', tab: 'cat', name: '고등어', price: 60, note: '이름만 고등어예요' },
  { id: 'tuxedo', tab: 'cat', name: '턱시도', price: 60, note: '늘 차려입고 다녀요' },
  { id: 'white', tab: 'cat', name: '하양이', price: 60, note: '눈 오는 날엔 잘 안 보여요' },
  { id: 'black', tab: 'cat', name: '까망이', price: 60, note: '밤에는 눈만 반짝여요' },
  { id: 'scarf', tab: 'cat', name: '빨간 목도리', price: 30, note: '어떤 고양이에게나 어울려요' },
];
export const itemById = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

/** 잡았을 때 받는 코인: 한 마리에 1, 희귀는 2, 영웅은 3, 전설은 10. 왕관이나 처음 잡은 종이면 조금 더 */
export const coinsFor = (sp, crown, isNew) => [1, 1, 1, 2, 3, 10][gradeOf(sp)] + ({ gold: 3, mini: 2, silver: 1 }[crown] || 0) + (isNew ? 2 : 0);

const KEY = 'cat-fishing.v1';
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
/** 저장을 읽는다. 예전 저장에는 코인이 없으니 그동안 잡은 만큼(많아야 60) 넣어 준다 */
export function loadSave() {
  let old = {};
  try { old = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { /* 저장을 못 읽으면 새로 시작 */ }
  if (!isObj(old)) old = {};
  const s = { log: {}, done: {}, sound: true, auto: true, own: {}, place: 'lake', view: '', home: 'bowl', seen: 0, wait: 0, moon: 0, sights: {}, ...old };
  for (const k of ['log', 'done', 'own', 'sights']) if (!isObj(s[k])) s[k] = {};
  for (const id in s.log) if (!byId[id] || !isObj(s.log[id]) || !(s.log[id].n > 0)) delete s.log[id];
  if (!Number.isFinite(s.coins)) s.coins = Math.min(60, Object.values(s.log).reduce((a, b) => a + b.n, 0));
  s.coins = Math.max(0, Math.floor(s.coins));
  s.use = { hat: 'straw', cat: 'calico', bob: 'red', scarf: false, props: [], ...(isObj(old.use) ? old.use : {}) };
  s.use.props = (Array.isArray(s.use.props) ? s.use.props : []).filter((id) => itemById[id]?.tab === 'prop');
  s.fish = { bowl: [], yard: [], tank: [], ...(isObj(old.fish) ? old.fish : {}) };
  for (const k in HOMES) s.fish[k] = (Array.isArray(s.fish[k]) ? s.fish[k] : []).filter((id) => s.log[id] && fitsHome(k, byId[id])).slice(0, HOMES[k].seats);
  if (s.place !== 'lake' && !s.own[s.place]) s.place = 'lake';
  if (!s.own[s.home]) s.home = 'bowl';
  if (!HOMES[s.view] || !s.own[s.view]) s.view = '';                      // 호수 대신 띄워 둔 집 ('' 이면 바깥)
  s.basket = (Array.isArray(s.basket) ? s.basket : []).filter((e) => Array.isArray(e) && byId[e[0]] && e[1] > 0).slice(0, 30);
  s.diary = (Array.isArray(s.diary) ? s.diary : []).filter((e) => Array.isArray(e) && e[1] > 0 && e[2] > 0 && (byId[e[0]] || lordById[e[0]] || (e[0] === 'koi' && isObj(e[6])))).slice(0, DIARY);
  if (!(s.seen > 0)) s.seen = 0;
  mine = s.seen;
  if (!(s.tint >= 0.2 && s.tint <= 1)) s.tint = 1;                               // 화면 위에 뜨는 단추와 알림이 얼마나 진한가
  if (typeof s.music !== 'boolean') s.music = s.sound !== false;            // 예전에는 소리 단추가 하나였다: 그때 켜고 끈 대로 음악에도 이어받는다. sound 는 배경소리
  if (!(s.wait >= 0 && s.wait < 1)) s.wait = 0;
  if (!(Number.isInteger(s.moon) && s.moon >= 0 && s.moon < 8)) s.moon = 0;
  for (const id in s.sights) if (!isObj(s.sights[id])) delete s.sights[id];
  s.koi = cleanKoi(old.koi);
  s.gold = cleanKoi(old.gold, 'gold');
  koiAt(s.gold, 'bowl').slice(Math.max(0, seatsOf(s, s.gold))).forEach((k) => { k.at = 'box'; });      // 어항에 자리가 모자라면 보관함으로
  s.lord = cleanLord(old.lord);
  return s;
}
/** on 저장해도 되는가. 다른 기록으로 바꾸는 중이거나 작은 창에서 게임이 도는 동안에는 이 화면이 덮어쓰지 않는다. lost() 다른 창에서 더 나중까지 했을 때 */
export const keep = { on: true, lost: () => {} };
let mine = 0;                                                                   // 이 화면이 마지막으로 읽거나 적은 저장의 시각
/** 저장한다. 그사이 다른 창이 더 나중 기록을 남겼으면 덮어쓰지 않고 손을 뗀다 */
export const writeSave = (s) => {
  if (!keep.on) return;
  try {
    if ((JSON.parse(localStorage.getItem(KEY) || '{}')?.seen || 0) > mine) { keep.on = false; return keep.lost(); }
  } catch { /* 못 읽는 저장은 새로 적는다 */ }
  s.seen = mine = Math.max(Date.now(), mine + 1);
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* 저장 못 해도 놀 수는 있다 */ }
};

export const owned = (s, it) => (it.price === 0 && !it.gift) || !!s.own[it.id];
export const inUse = (s, it) => (it.tab === 'prop' ? s.use.props.includes(it.id) : it.id === 'scarf' ? !!s.use.scarf : it.tab === 'go' ? false : s.use[it.tab] === it.id);
/** 살 수 있는가: '' 살 수 있음, 'gift' 사는 것이 아니라 받는 것, 'need' 먼저 살 것이 있음, 'coins' 코인이 모자람 */
export const blocked = (s, it) => (it.gift ? 'gift' : it.need && !s.own[it.need] ? 'need' : s.coins < it.price ? 'coins' : '');
/** 산 물건을 쓰거나 놓고, 이미 쓰는 소품과 목도리는 치운다 */
export function toggle(s, it) {
  if (it.tab === 'prop') s.use.props = s.use.props.includes(it.id) ? s.use.props.filter((id) => id !== it.id) : [...s.use.props, it.id];
  else if (it.id === 'scarf') s.use.scarf = !s.use.scarf;
  else if (it.tab !== 'go') s.use[it.tab] = it.id;
}
export function buy(s, it) {
  if (owned(s, it) || blocked(s, it)) return false;
  s.coins -= it.price;
  s.own[it.id] = 1;
  if (it.id === 'yard') { s.home = 'yard'; startPond(s); }                 // 연못에는 잉어 두 마리가 함께 온다
  else if (HOMES[it.id]) { s.home = it.id; const away = new Set(Object.values(s.fish).flat()); s.fish[it.id] = Object.keys(s.log).filter((id) => fitsHome(it.id, byId[id]) && !away.has(id)).slice(0, it.id === 'bowl' ? 2 : HOMES[it.id].seats); if (it.id === 'bowl') startPond(s, s.gold); }   // 새집에는 잡아 둔 물고기부터 데려온다. 어항에는 금붕어 두 마리도 함께 온다
  else toggle(s, it);
  return true;
}
/** 물고기를 집에 넣거나 뺀다. 한 마리는 한 집에만 산다. 자리가 없으면 false */
export function moveFish(s, home, id) {
  if (s.fish[home].includes(id)) { s.fish[home] = s.fish[home].filter((q) => q !== id); return true; }
  if (s.fish[home].length + tameIn(s, home) >= HOMES[home].seats) return false;
  for (const k in s.fish) s.fish[k] = s.fish[k].filter((q) => q !== id);
  s.fish[home].push(id);
  return true;
}
/** 낚시 기록장에 적는다. 최근 것부터 [무엇, cm, 때, 곳, 왕관, 처음인가, 비단잉어의 무늬] */
export const DIARY = 60;
export function jot(s, e) {
  if (!s.diary) return;
  s.diary.unshift(e);
  if (s.diary[1]?.[2] > e[2]) s.diary.sort((a, b) => b[2] - a[2]);          // 바구니에 있던 것은 잡힌 때의 자리로
  if (s.diary.length > DIARY) s.diary.length = DIARY;
}
/** 잡은 기록을 남기고 카드에 쓸 것을 돌려준다. t 잡은 때, p 잡은 곳 */
export function record(s, sp, cm, { t = Date.now(), p = s.place } = {}) {
  const old = s.log[sp.id], crown = crownOf(sp, cm), isNew = !old, isBest = !!old && cm > old.best, coins = coinsFor(sp, crown, isNew);
  s.log[sp.id] = { ...(old || { t, p }), n: (old?.n || 0) + 1, best: Math.max(old?.best || 0, cm), min: Math.min(old?.min ?? Infinity, cm) };
  jot(s, [sp.id, cm, t, p, crown, isNew ? 1 : 0]);
  s.coins += coins;
  return { crown, isNew, isBest, coins };
}
export const countOf = (s, list) => list.filter((sp) => s.log[sp.id]).length;
/** 도감의 묶음: 장소마다 (두 곳에 사는 종은 먼저 열리는 곳에), 그리고 히든 */
const firstHome = (sp) => Object.keys(PLACES).find((p) => livesIn(sp, p));
export const GROUPS = [...Object.entries(PLACES).map(([p, P]) => [P.name, SPECIES.filter((sp) => !sp.hidden && firstHome(sp) === p)]), ['히든', SPECIES.filter((sp) => sp.hidden)]];
