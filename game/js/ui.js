// 버튼 그림, 잡았을 때 카드, 물고기 도감과 풍경 수첩, 상점, 물고기 집, 장소 고르기, 바구니, 개발자 모드
import { SPECIES, byId, phaseOf, livesIn, crownOf, gradeOf, GRADES } from './fish.js';
import { FISH, ICON, PHOTO, fishImage, pics } from './pics.js';
import { CATS } from './catart.js';
import { KINDS, kindById, kindOf, koiName, koiSide } from './koi.js';
import { LORDS, TIRED, TRACES, lordById } from './lord.js';
import { lordPicture, takbon, takbonSmall, tracePicture } from './print.js';
import { GOLDS } from './gold.js';
import { BOX, SEATS, aboutKoi, bookOf, brewing, canMove, cmOf, homeOf, isGrown, koiAt, koiBy, moveKoi, placeOf, ripe, scene, starsOf, tagOf, tameIn, togglePair, wayTo } from './breed.js';
import { HOMES, HOME_W, HOME_H, fitsHome, createHome } from './home.js';
import { TABS, ITEMS, itemById, GROUPS, countOf, owned, inUse, blocked, buy, toggle, moveFish } from './shop.js';
import { BASKET, peekBasket, photoOf, span } from './idle.js';
import { SIGHTS, sightById } from './sights.js';
import { PLACES } from './place.js';

const COLORS = { y: '#ffd45e', o: '#f08a3c', p: '#ef8f8a', w: '#fbf4e2', g: '#aebccb', b: '#7fc0ea', d: '#5b6d80', r: '#e2674a', m: '#f3e6a8', k: '#33262b', n: '#8fd18a', s: '#d9e0ea', c: '#a9743f', v: '#7f9a58', t: '#d9a866' };
const ART = {
  dawn: ['.....w.....', '....www....', '...w.w.w...', '.....w.....', '...........', '....ppp....', '..ppyyypp..', '.ppyyyyypp.', '.pyyyyyyyp.', 'ddddddddddd', '...........'],
  day: ['.....y.....', '.y...y...y.', '..y.....y..', '....yyy....', '...yyyyy...', 'yy.yyyyy.yy', '...yyyyy...', '....yyy....', '..y.....y..', '.y...y...y.', '.....y.....'],
  dusk: ['...........', '.....o.....', '...o.o.o...', '....ooo....', '.....o.....', '...........', '....rrr....', '..rroooRr..', '.rroooooor.', 'ddddddddddd', '...........'],
  night: ['...........', '....mmm..w.', '..mmm......', '..mm.......', '.mmm....w..', '.mmm.......', '.mmmm......', '..mmmm..mm.', '...mmmmmm..', '.....mmm...', '...........'],
  clear: ['...........', '...y...y...', '....yyy....', '.y.yyyyy.y.', '...yyyyy...', '...yyyyy...', '.y.yyyyy.y.', '....yyy....', '...y...y...', '...........', '...........'],
  cloudy: ['...........', '...........', '....www....', '...wwwww...', '.wwwwwwwww.', 'wwwwwwwwwww', 'wwwwwwwwwww', '.ggggggggg.', '...........', '...........', '...........'],
  rain: ['....www....', '..wwwwwww..', '.wwwwwwwww.', '.wwwwwwwww.', '..ggggggg..', '...........', '..b..b..b..', '..b..b..b..', '...........', '.b..b..b...', '.b..b..b...'],
  snow: ['....www....', '..wwwwwww..', '.wwwwwwwww.', '.wwwwwwwww.', '..ggggggg..', '...........', '.w...w...w.', '...........', '...w...w...', '...........', '.w...w...w.'],
  fog: ['...........', '..wwwwwww..', '...........', 'wwwwwwww...', '...........', '..ggggggggg', '...........', '.wwwwwww...', '...........', '...gggggg..', '...........'],
  book: ['...........', '.rrrr.rrrr.', 'rwwwwrwwwwr', 'rwggwrwggwr', 'rwwwwrwwwwr', 'rwggwrwggwr', 'rwwwwrwwwwr', 'rwggwrwwwwr', 'rwwwwrwwwwr', '.rrrrrrrrr.', '...........'],
  auto: ['......wwwww', '.........w.', '........w..', '.......w...', '.wwww.wwwww', '....w......', '...w.......', '..w........', '.wwww......', '...........', '...........'],
  sound: ['...........', '....w...w..', '...ww....w.', '.wwww..w.w.', '.wwww...ww.', '.wwww...ww.', '.wwww..w.w.', '...ww....w.', '....w...w..', '...........', '...........'],
  mute: ['...........', '....w......', '...ww......', '.wwww.r...r', '.wwww..r.r.', '.wwww...r..', '.wwww..r.r.', '...ww.r...r', '....w......', '...........', '...........'],
  music: ['...........', '...wwwwwww.', '...wwwwwww.', '...w.....w.', '...w.....w.', '...w.....w.', '...w.....w.', '.www...www.', 'wwww..wwww.', '.ww....ww..', '...........'],
  nomusic: ['....w......', '....ww.....', '....w.r...r', '....w..r.r.', '....w...r..', '....w..r.r.', '..www.r...r', '.wwww......', '..ww.......', '...........', '...........'],
  tint: ['...........', '...wwwww...', '..wwww..w..', '.wwwww...w.', '.wwwww...w.', '.wwwww...w.', '.wwwww...w.', '.wwwww...w.', '..wwww..w..', '...wwwww...', '...........'],
  shop: ['...........', '.rrwwrrwwr.', '.rrwwrrwwr.', 'rrrwwrrwwrr', '.r.ww.rr.r.', '.ccccccccc.', '.cwwwcbbbc.', '.cwwwcbbbc.', '.cwcwcbbbc.', '.cwwwcccccc', '...........'],
  home: ['...wwwww...', '..w.....w..', '.w.......w.', 'wbbbbbbbbbw', 'wbbbbbbbbbw', 'wboobbobbbw', 'wbooooobbbw', 'wboobbobbbw', '.wbbbbbbbw.', '..wmmmmmw..', '...wwwww...'],
  trip: ['.....c.....', '.wwwwwwww..', '.wggggggww.', '.wwwwwwww..', '.....c.....', '..nnnnnnnn.', '.nnggggggn.', '..nnnnnnnn.', '.....c.....', '.....c.....', '....ccc....'],
  coin: ['...ooooo...', '..oyyyyyo..', '.oymmyyyyo.', 'oymmyyyoyyo', 'oymyyoooyyo', 'oymyoooooyo', 'oyyyyoooyyo', 'oyyyyyoyyyo', '.oyyyyyyyo.', '..oyyyyyo..', '...ooooo...'],
  basket: ['...........', '...ccccc...', '..c..s..c..', '..c.sss.c..', 'ccccccccccc', '.tctctctct.', '.ctctctctc.', '.tctctctct.', '..tctctct..', '..ccccccc..', '...........'],
  gold: ['.kk....k....kk.', 'kyyk..kyk..kyyk', 'kyyk..kyk..kyyk', '.kyykkyyykkyyk.', '.kyyyyyyyyyyyk.', '.kymyyyyyyyyyk.', '.kyyyyyryyyyyk.', '.kybyyrrryybyk.', '.kyyyyyryyyyyk.', '.koooooooooook.', '.kkkkkkkkkkkkk.'],
  silver: ['.kk....k....kk.', 'kssk..ksk..kssk', 'kssk..ksk..kssk', '.ksskkssskkssk.', '.ksssssssssssk.', '.kswsssssssssk.', '.ksssssbsssssk.', '.ksbssbbbssbsk.', '.ksssssbsssssk.', '.kgggggggggggk.', '.kkkkkkkkkkkkk.'],
  mini: ['.k..k..k.', 'kykkykkyk', 'kyyyyyyyk', 'kymyryyyk', 'koooooook', '.kkkkkkk.'],
  lake: ['...........', '..v...vv...', '.vvv.vvvv..', 'vvvvvvvvvvv', 'bbbbbbbbbbb', 'bwwbbbbwwbb', 'bbbbbbbbbbb', 'bbbbwwwbbbb', 'bbbbbbbbbbb', '...........', '...........'],
  ice: ['....w......', '.w..w..w...', '..w.w.w....', '...www.....', 'wwwwwwwww..', '...www.....', '..w.w.w....', '.w..w..w...', '....w......', '...........', '...........'].map((r) => '.' + r.slice(0, 10)),
  beach: ['...........', '..vv..vv...', '.vvvvvvvv..', 'vv.vvcvv.v.', '.v..c..v...', '....c......', '...cc......', 'bbbccbbbbbb', 'bbmccmbbbwb', 'mmmmmmmmbbb', '...........'],
  valley: ['...........', 'vvvvwwwvvvv', 'ddddwbwdddd', 'dgddwwwddgd', 'ddddwbwdddd', 'ddgdwwwdddd', 'ddddwbwdgdd', '.bwwwwwwwb.', 'bbbbbbbbbbb', '..bbbbbbb..', '...........'],
  float: ['wwwwwwwww..', 'wggggggggw.', 'w.......w..', 'w.......w..', 'w...ooooooo', 'w...obbbbbo', 'w...obbbbbo', 'w...ovvvvvo', 'wwwwobbbbbo', '....ooooooo', '...........'],
  grow: ['...........', '.wwww.wwww.', '.w.......w.', '.w.......w.', '.w.......w.', '...........', '.w.......w.', '.w.......w.', '.w.......w.', '.wwww.wwww.', '...........'],
  tools: ['......ss...', '.....ss....', '.....ss..s.', '.....sssss.', '....sssss..', '...sss.....', '..sss......', '.sss.......', '.s.s.......', '.sss.......', '...........'],
  size: ['...........', 'wwwwwwwww..', 'w.......w..', 'w.......w..', 'w.......w..', 'w...ooooo..', 'w...o...o..', 'w...o...o..', 'wwwwooooo..', '...........', '...........'],
  hide: ['...........', '...........', '...........', '...........', '...........', '...........', '...........', '...........', '.wwwwwwwww.', '.wwwwwwwww.', '...........'],
  close: ['...........', '.ww.....ww.', '.www...www.', '..www.www..', '...wwwww...', '....www....', '...wwwww...', '..www.www..', '.www...www.', '.ww.....ww.', '...........'],
};

export function icon(name) {
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = ART[name][0].length;
  c.height = ART[name].length;
  ART[name].forEach((row, y) => [...row].forEach((ch, x) => { const col = COLORS[ch.toLowerCase()]; if (col && ch !== '.') { g.fillStyle = col; g.fillRect(x, y, 1, 1); } }));
  return c;
}

const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };

// ---------------------------------------------------------------- 물고기 그림: 화면의 점 하나에 그림의 점 넷이 들어가는 촘촘한 도트
/** kind: big(크게) small(도감 칸). flat 을 주면 그 색 하나로 채운 그림자가 된다 */
function fishPicture(id, kind, flat = null) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), im = fishImage(id, kind);
  [c.width, c.height] = FISH[id][kind];
  const draw = () => {
    for (let i = 0; i < (flat ? 6 : 1); i++) g.drawImage(im, 0, 0);
    if (flat) { g.globalCompositeOperation = 'source-in'; g.fillStyle = flat; g.fillRect(0, 0, c.width, c.height); }
    c.done?.();
  };
  if (im.complete && im.naturalWidth) draw(); else im.addEventListener('load', draw, { once: true });
  return c;
}
/** 촘촘한 그림을 화면에 놓는다: 그림의 점 둘이 화면의 점 하나 길이다.
 *  그림의 점이 실제 화면의 점과 딱 맞지 않는 크기에서는, 넉넉히 키운 다음 줄여서 점의 굵기를 고르게 한다 */
const fits = new ResizeObserver((list) => { for (const q of list) q.target.lay(q.contentBoxSize[0].inlineSize); });
function fine(art) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), W = art.width, H = art.height;
  c.width = W;
  c.height = H;
  c.style.width = `calc(var(--s) * ${W / 2})`;
  c.style.height = `calc(var(--s) * ${H / 2})`;
  let was = 0;
  c.lay = (w) => {
    const r = (w * (devicePixelRatio || 1)) / W, near = Math.max(1, Math.round(r)), n = r < 0.99 ? r : Math.abs(r - near) < 0.02 ? 1 : Math.ceil(r);
    if (!w || n === was) return;
    was = n;
    c.width = Math.round(W * n);
    c.height = Math.round(H * n);
    c.style.imageRendering = n === 1 ? '' : 'auto';
    g.imageSmoothingEnabled = n < 1;
    g.imageSmoothingQuality = 'high';
    g.drawImage(art, 0, 0, c.width, c.height);
  };
  c.plain = art;
  art.done = () => { g.clearRect(0, 0, c.width, c.height); g.drawImage(art, 0, 0, c.width, c.height); };
  art.done();
  fits.observe(c);
  return c;
}

/** 그림을 상자에 맞춘다. 점 하나가 언제나 정수 배가 된다 */
function sized(canvas, maxW, maxH) {
  const k = Math.max(1, Math.floor(Math.min(maxW / canvas.width, maxH / canvas.height)));
  canvas.style.width = `calc(var(--s) * ${canvas.width * k})`;
  canvas.style.height = `calc(var(--s) * ${canvas.height * k})`;
  return canvas;
}

/** 도트 그림 하나를 캔버스에 옮긴다. art 는 [가로, 세로, PNG] */
const KEEP = {};
function drawing(key, [w, h, b64], more = null) {
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = w;
  c.height = h;
  const im = (KEEP[key] ||= Object.assign(new Image(), { src: 'data:image/png;base64,' + b64 })), draw = () => { g.drawImage(im, 0, 0); if (more) g.drawImage(drawing(...more), 0, 0); };
  if (im.complete && im.naturalWidth) draw(); else im.addEventListener('load', draw, { once: true });
  return c;
}
/** 집이나 여행지 사진의 가운데를 잘라 쓴다 */
function photoCrop(id, w, h) {
  const [W, H, b64] = PHOTO[id], c = document.createElement('canvas'), im = (KEEP['photo' + id] ||= Object.assign(new Image(), { src: 'data:image/png;base64,' + b64 })), draw = () => c.getContext('2d').drawImage(im, (w - W) >> 1, (h - H) >> 1);
  c.width = w;
  c.height = h;
  if (im.complete && im.naturalWidth) draw(); else im.addEventListener('load', draw, { once: true });
  return c;
}
/** 상점 물건의 그림 */
function itemPicture(it, large = false, coat = 'calico') {
  if (it.tab === 'go') return large ? drawing('photo' + it.id, PHOTO[it.id]) : drawing('go' + it.id, ICON['go_' + it.id]);
  if (it.tab === 'cat') return catPicture(it.id, large, coat);
  return drawing(it.tab + it.id, ICON[`${it.tab}_${it.id}`]);
}
/** 그림 여러 장을 차례로 겹친다. parts [[PNG, x, y]] */
function stack(w, h, parts) {
  const c = document.createElement('canvas'), ims = parts.map(([b64]) => (KEEP[b64] ||= Object.assign(new Image(), { src: 'data:image/png;base64,' + b64 }))), draw = () => ims.forEach((im, i) => c.getContext('2d').drawImage(im, parts[i][1], parts[i][2]));
  c.width = w;
  c.height = h;
  if (ims.every((im) => im.complete && im.naturalWidth)) draw(); else Promise.all(ims.map((im) => im.decode())).then(draw);
  return c;
}
/** 고양이는 낚시터에 앉은 작은 모습 그대로 보여준다. 크게 볼 때는 낚시터 풍경에 앉힌다 */
function catPicture(id, large, coat) {
  const D = CATS.dockSit, [x, y] = large ? [22 - D.foot[0], 26 - D.foot[1]] : [0, 0], parts = [[(D[id === 'scarf' ? coat : id] || D.calico)[0], x, y]];
  if (id === 'scarf') parts.push([D.scarf, x, y]);
  return large ? stack(PHOTO.dock[0], PHOTO.dock[1], [[PHOTO.dock[2], 0, 0], ...parts]) : stack(...D.size, parts);
}

const PHASES = [['dawn', '새벽'], ['day', '낮'], ['dusk', '노을'], ['night', '밤']];
const SKIES = [['clear', '맑음'], ['cloudy', '흐림'], ['rain', '비'], ['snow', '눈'], ['fog', '안개']];
const CROWN = { gold: '금왕관', silver: '은왕관', mini: '꼬마 금왕관' };
/** 희귀도 등급 이름표와, 칸 아래에 두르는 같은 색 띠 */
const gradeTag = (n) => el('span', `grade g${n}`, GRADES[n]);
const tier = (sp) => ` tier g${gradeOf(sp)}`;
const crown = (name, cls = '') => { const c = icon(name); c.className = 'crown ' + cls; c.title = CROWN[name]; return c; };
/** 가장 큰 기록의 왕관(금, 은)과 가장 작은 기록의 왕관(꼬마) */
const crownsOf = (sp, rec) => [rec ? { gold: 'gold', silver: 'silver' }[crownOf(sp, rec.best)] : '', rec && crownOf(sp, rec.min ?? sp.size[1]) === 'mini' ? 'mini' : ''];

/** 수첩의 사진. thumb 이면 가운데만 잘라 작은 칸에 맞춘다 */
function snapshot(url, maxW, maxH, thumb = false) {
  const c = document.createElement('canvas'), im = new Image();
  im.onload = () => { const w = thumb ? Math.min(maxW, im.width) : im.width, h = thumb ? Math.min(maxH, im.height) : im.height; c.width = w; c.height = h; c.getContext('2d').drawImage(im, Math.round((im.width - w) / 2), Math.round((im.height - h) / 2), w, h, 0, 0, w, h); sized(c, maxW, maxH); };
  im.src = url;
  return c;
}
const PHASE_NAME = { dawn: '새벽', day: '낮', dusk: '노을', night: '밤' };

export function createUi({ save, onPhase, onWeather, onAuto, onSound, onOpen, onChange, onTrip, onBasket, onDev, onHatch, onReplay, onFloat, onArm, onToast, onTint, tintOf, onWidth, speed, sound }) {
  const $ = (id) => document.getElementById(id);
  const hud = $('hud'), card = $('card'), hint = $('hint'), purse = $('purse'), tools = $('tools'), pail = $('pail'), haul = $('haul'), toasts = $('toasts'), panels = { book: $('book'), shop: $('shop'), home: $('home'), trip: $('trip'), dev: $('dev') };
  const btn = (label, fn, name) => {
    const b = el('button');
    b.type = 'button';
    b.title = label;
    b.setAttribute('aria-label', label);
    b.addEventListener('click', () => { b.blur(); fn(); });
    if (name) b.append(icon(name));
    hud.append(b);
    return b;
  };
  const button = (cls, fn, ...kids) => { const b = el('button', cls, ...kids); b.type = 'button'; b.addEventListener('click', fn); return b; };
  const bPhase = btn('시간 넘기기', onPhase), bSky = btn('날씨 바꾸기', onWeather);
  btn('물고기 도감', () => (now ? ui.open('book') : ui.dex()), 'book');
  const bHome = btn('내 물고기', () => { const at = now !== 'home' && [save.home, 'bowl', 'yard'].find((h) => save.own[h] && bookOf(save, h) && ripe(bookOf(save, h))); if (at) { save.home = at; koiSel = 0; boxed = false; } ui.open('home'); }, 'home');      // 깨어날 알이 있는 집부터
  btn('상점', () => ui.open('shop'), 'shop');
  const bTrip = btn('다른 곳으로 가기', () => ui.open('trip'), 'trip'), bAuto = btn('저절로 낚시', onAuto, 'auto'), bMusic = btn('음악', () => onSound('music')), bSound = btn('배경소리', () => onSound('nature')), bTint = btn('투명도 설정', () => ui.tint(), 'tint'), bFloat = btn('작은 창으로 띄우기', onFloat, 'float'), bWord = el('span', '', '위젯');
  bFloat.append(bWord);                                                           // 그림만으로는 알기 어려우니 글자도 적는다
  bFloat.className = 'widget';
  bFloat.hidden = true;
  bFloat.addEventListener('pointerenter', onArm);
  // 투명도: 막대를 끄는 동안 바로 달라지는 것이 보인다. 한동안 두면 저절로 닫힌다
  const tintBox = $('tint'), slide = el('input'), tintWord = el('p');
  let tintT = 0;
  Object.assign(slide, { type: 'range', min: 20, max: 100, step: 5 });
  tintBox.append(tintWord, slide, el('div', '', el('span', '', '연하게'), el('span', '', '진하게')));
  const lingerTint = () => { clearTimeout(tintT); tintT = setTimeout(() => ui.tint(false), 7000); };
  slide.addEventListener('input', () => { onTint(slide.value / 100, false); lingerTint(); });
  slide.addEventListener('change', () => onTint(slide.value / 100, true));
  tintBox.addEventListener('pointermove', lingerTint);
  // 다른 곳을 누르면 닫는다. 물을 눌렀을 때는 닫기만 하고 던지지 않는다
  addEventListener('pointerdown', (e) => {
    if (tintBox.hidden || tintBox.contains(e.target) || e.target.closest?.('[aria-label="투명도 설정"]')) return;
    ui.tint(false);
    if (!e.target.closest?.('button, a, .panel')) e.stopPropagation();
  }, true);
  const show = (b, name) => { if (b.dataset.icon !== name) { b.dataset.icon = name; b.replaceChildren(icon(name)); } };
  const money = (n) => el('span', 'coin', icon('coin'), String(n));
  const closer = (name) => { const b = button('close', () => ui.open(null), icon('close')); b.setAttribute('aria-label', `${name} 닫기`); return b; };
  /** 목록을 다시 그려도 보던 자리를 지킨다. 도감에서 다른 쪽으로 넘기면 맨 위부터 */
  const refill = (box, ...kids) => { const page = box === panels.book ? leaf : '', old = (box.dataset.leaf || '') === page ? box.querySelector('.scroll')?.scrollTop || 0 : 0; box.dataset.leaf = page; box.replaceChildren(...kids); const s = box.querySelector('.scroll'); if (s) s.scrollTop = old; };
  let under = null, boxed = false;                                                // 도감 밑에 펴 둔 집, 보관함을 보고 있는가
  let sel = SPECIES[0].id, leaf = 'fish', kindSel = save.own.yard ? 'redwhite' : 'gpetal', koiSel = 0, lordSel = 'meok', slot = -1, seenSel = SIGHTS[0].id, hintText = '', now = null, tab = 'go', pailShown = -1, dev = { id: SPECIES[0].id, size: 0, more: false }, pick = { go: 'bowl', prop: 'pinwheel', bob: 'acorn', hat: 'beanie', cat: 'cheese' }, coinsShown = -1, eggsShown = 0, wide = 0;

  // ---------------------------------------------------------------- 물고기 도감
  const bookTabs = () => {
    const t = el('div', 'tabs'), fish = SPECIES.filter((s) => save.log[s.id]).length, seen = SIGHTS.filter((s) => save.sights[s.id]).length;
    for (const [k, label, n, all] of [['fish', '물고기', fish, SPECIES.length], ['koi', '무늬', Object.keys(save.koi.kinds).length + Object.keys(save.gold.kinds).length, KINDS.length + GOLDS.length], ['lord', '주인', LORDS.filter((l) => save.lord[l.id].n).length, LORDS.length], ['sight', '풍경', seen, SIGHTS.length], ['diary', '기록', 0, 0]]) t.append(button(leaf === k ? 'on' : '', () => { leaf = k; drawBook(); }, leaf === k && all ? `${label} ${n}/${all}` : label));
    return t;
  };
  function drawBook() {
    if (leaf !== 'fish') return { koi: drawKinds, lord: drawLords, sight: drawNotes, diary: drawDiary }[leaf]();
    const sp = byId[sel], rec = save.log[sel], secret = sp.hidden && !rec, [big, small] = crownsOf(sp, rec);
    const pic = el('div', 'pic' + (sp.glow && rec ? ' glow' : '') + (secret ? ' secret' : ''), fine(fishPicture(sel, 'big', rec ? null : secret ? '#120d12' : '#5b4d3d')), gradeTag(gradeOf(sp)));
    const page = el('div', 'page', pic, el('h2', '', rec ? sp.name : '???', rec ? el('small', '', `${rec.n}마리`) : ''));
    if (rec) {
      const line = el('p', 'best', el('span', '', '최고 ', el('b', '', rec.best.toFixed(1)), 'cm'));
      if (big) line.firstChild.append(crown(big));
      if (rec.min) { const a = el('span', '', '최소 ', el('b', '', rec.min.toFixed(1)), 'cm'); if (small) a.append(crown(small)); line.append(a); }
      page.append(line);
      if (rec.t) page.append(el('p', 'count', `처음 ${dayOf(rec.t)} · ${PLACES[rec.p]?.name || '호숫가'}`));
    } else page.append(el('p', 'count', secret ? '정체를 알 수 없어요' : '아직 못 만났어요'));
    if (!secret) {
      const when = el('div', 'when'), add = (k, label, cls = '') => { const i = icon(k); i.title = label; if (cls) i.className = cls; when.append(i); };
      for (const p in PLACES) if (livesIn(sp, p)) add(p, PLACES[p].name, 'spot');
      PHASES.forEach(([k, label], n) => add(k, label, (sp.when[k] < 0.5 ? 'off' : '') + (n ? '' : ' gap')));
      SKIES.filter(([k]) => (sp.sky?.[k] ?? 1) > 1.5).forEach(([k, label], n) => add(k, label, n ? '' : 'gap'));
      const deep = el('div', 'deep'), mark = el('i');
      deep.title = '사는 곳 (왼쪽은 얕은 물가, 오른쪽은 깊은 가운데)';
      mark.style.left = `${sp.depth[0] * 100}%`;
      mark.style.right = `${(1 - sp.depth[1]) * 100}%`;
      deep.append(mark);
      page.append(when, deep);
    }
    const grid = el('div', 'grid scroll');
    for (const [name, list] of GROUPS) {
      grid.append(el('h3', '', name, el('small', '', `${countOf(save, list)} / ${list.length}`)));
      for (const s of list) {
        const got = save.log[s.id], [b1, b2] = crownsOf(s, got), b = button((got ? '' : s.hidden ? 'none secret' : 'none') + tier(s) + (s.id === sel ? ' sel' : ''), () => { sel = s.id; drawBook(); }, fine(fishPicture(s.id, 'small', got ? null : s.hidden ? '#120d12' : '#5b4d3d')));
        if (b1) b.append(crown(b1));
        if (b2) b.append(crown(b2, 'low'));
        b.setAttribute('aria-label', `${got ? s.name : '아직 못 잡은 물고기'}, ${GRADES[gradeOf(s)]}`);
        grid.append(b);
      }
    }
    refill(panels.book, page, el('div', 'side', bookTabs(), grid), closer('도감'));
  }
  // 풍경 수첩: 지나가는 볼거리를 본 순간의 사진
  function drawNotes() {
    const s = sightById[seenSel], rec = save.sights[s.id], url = rec && photoOf(s.id), day = rec && new Date(rec.t);
    const pic = el('div', 'pic note' + (rec ? '' : ' blank'), url ? snapshot(url, 216, 118) : el('b', '', rec ? s.name : '?'));
    const page = el('div', 'page', pic, el('h2', '', rec ? s.name : '???'));
    if (rec) page.append(el('p', 'count', `${day.getMonth() + 1}월 ${day.getDate()}일, ${PLACES[rec.p]?.name || '호숫가'}의 ${PHASE_NAME[rec.h] || '낮'}`), el('p', 'count', `${rec.n}번 봤어요`), ...(s.by ? [Object.assign(el('a', 'by', s.by[0]), { href: s.by[1], target: '_blank', rel: 'noopener' })] : []));      // 녹음을 빌려 쓴 소리는 녹음한 사람을 밝힌다
    else page.append(el('p', 'count', s.hint), el('p', 'count', s.at.length === Object.keys(PLACES).length ? '어디서나' : s.at.map((p) => PLACES[p].name).join(', ')));
    const grid = el('div', 'grid scroll');
    for (const q of SIGHTS) {
      const got = save.sights[q.id], shot = got && photoOf(q.id), b = button((got ? 'shot' : 'none') + (q.id === s.id ? ' sel' : ''), () => { seenSel = q.id; drawBook(); }, shot ? snapshot(shot, 66, 50, true) : el('b', '', got ? q.name : '?'));
      b.setAttribute('aria-label', got ? q.name : '아직 못 본 풍경');
      grid.append(b);
    }
    refill(panels.book, page, el('div', 'side', bookTabs(), grid), closer('도감'));
  }

  // ---------------------------------------------------------------- 낚시 기록장: 등급마다 얼마나 모았는지와, 최근에 잡은 것들
  const dayOf = (t) => { const d = new Date(t); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };
  const timeOf = (t) => { const d = new Date(t), today = new Date().setHours(0, 0, 0, 0), gap = Math.round((today - new Date(t).setHours(0, 0, 0, 0)) / 864e5), h = d.getHours(); return `${gap === 0 ? '오늘' : gap === 1 ? '어제' : dayOf(t)} ${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`; };
  function drawDiary() {
    const got = SPECIES.filter((s) => save.log[s.id]), total = got.reduce((a, s) => a + save.log[s.id].n, 0), big = got.reduce((a, s) => (!a || save.log[s.id].best > save.log[a.id].best ? s : a), null), won = { gold: 0, silver: 0, mini: 0 }, bars = el('div', 'grades');
    for (const s of got) for (const c of crownsOf(s, save.log[s.id])) if (c) won[c]++;
    for (let n = 1; n < GRADES.length; n++) { const all = SPECIES.filter((s) => gradeOf(s) === n), have = all.filter((s) => save.log[s.id]).length, i = el('i', `g${n}`); i.style.width = `${(have / all.length) * 100}%`; bars.append(gradeTag(n), el('div', 'bar', i), el('span', '', `${have}/${all.length}`)); }
    const page = el('div', 'page diary', el('h2', '', '낚시 기록'), el('p', 'best', el('span', '', '모두 ', el('b', '', String(total)), '마리')), bars, el('p', 'won', ...Object.entries(won).flatMap(([k, n]) => [crown(k), String(n)])));
    if (big) page.append(el('p', 'count', `가장 큰 물고기 ${big.name} ${save.log[big.id].best.toFixed(1)}cm`));
    const list = el('div', 'rows scroll');
    for (const [id, cm, t, p, c, first, genes] of save.diary) {
      const sp = byId[id], lord = lordById[id], koi = !!genes, name = koi ? koiName(genes) : (sp || lord).name;
      const b = button('tier side g' + (koi ? kindById[kindOf(genes)]?.star || 1 : lord ? 5 : gradeOf(sp)), () => { if (koi) { kindSel = kindOf(genes); leaf = 'koi'; } else if (lord) { lordSel = id; slot = -1; leaf = 'lord'; } else { sel = id; leaf = 'fish'; } drawBook(); },
        el('div', 'pic', koi ? fine(koiSide(genes, 'mini')) : lord ? fine(lordPicture(id, TRACES, 'small')) : fine(fishPicture(id, 'small'))), el('div', '', el('b', '', name, c ? crown(c) : '', first ? el('i', '', '처음') : ''), el('span', '', `${cm.toFixed(1)}cm · ${PLACES[p]?.name || '호숫가'}`), el('span', '', timeOf(t))));
      list.append(b);
    }
    if (!save.diary.length) list.append(el('p', 'empty', '이제부터 잡은 물고기가', el('br'), '여기에 차곡차곡 적혀요'));
    refill(panels.book, page, el('div', 'side', bookTabs(), list), closer('도감'));
  }
  // ---------------------------------------------------------------- 무늬 도감: 비단잉어와 금붕어에게서 태어난 무늬들
  function drawKinds() {
    const k = kindById[kindSel], met = { ...save.koi.kinds, ...save.gold.kinds }, rec = met[k.id], book = GOLDS.includes(k) ? save.gold : save.koi;
    const recipe = () => (k.from ? el('div', 'mix', ...k.from.flatMap((id, i) => [i ? el('b', '', '+') : '', met[id] ? fine(koiSide(met[id].g, 'mid')) : el('b', 'ask', '?')])) : el('b', 'ask', '?'));          // 아직 못 본 무늬는 어떤 둘을 짝지으면 되는지 보여 준다
    const pic = el('div', 'pic' + (rec && k.star > 3 ? ' glow gold' : ''), rec ? fine(koiSide(rec.g, 'big')) : recipe()), page = el('div', 'page', pic, el('h2', '', rec ? k.name : '???'));
    pic.append(gradeTag(k.star));
    if (rec) page.append(el('p', 'count', k.note));
    page.append(el('p', 'count', wayTo(book, k)));
    if (rec) page.append(el('p', 'count', `${rec.n}마리 만났어요`));
    const grid = el('div', 'grid scroll');
    const books = [['비단잉어', KINDS, save.koi.kinds], ['금붕어', GOLDS, save.gold.kinds]];
    // 연못을 들이기 전에는 금붕어부터
    for (const [title, list, mine] of save.own.yard ? books : books.reverse()) { grid.append(el('h3', '', title, el('small', '', `${Object.keys(mine).length} / ${list.length}`))); for (const q of list) { const got = mine[q.id], b = button(`${got ? '' : 'none'} tier g${q.star}${q.id === k.id ? ' sel' : ''}`, () => { kindSel = q.id; drawBook(); }, got ? fine(koiSide(got.g, 'mini')) : el('b', '', '?')); b.setAttribute('aria-label', got ? q.name : '아직 못 본 무늬'); grid.append(b); } }
    refill(panels.book, page, el('div', 'side', bookTabs(), grid), closer('도감'));
    const a = grid.querySelector('.sel')?.getBoundingClientRect(), b = grid.getBoundingClientRect();       // 고른 무늬가 가려져 있으면 보이게
    if (a && (a.top < b.top - 1 || a.bottom > b.bottom + 1)) grid.scrollTop += (a.top + a.bottom - b.top - b.bottom) / 2;
  }

  // ---------------------------------------------------------------- 물의 주인: 드러나는 모습, 흔적 여섯 개, 어탁
  const PRINT = 6;                                                                 // slot -1 주인, 0~5 흔적, 6 어탁
  const power = (hp) => { const i = el('i'); i.style.width = `${hp}%`; const b = el('div', 'power', i); b.setAttribute('role', 'img'); b.setAttribute('aria-label', `남은 기운 ${Math.ceil(hp)}`); return b; };
  function drawLords() {
    const L = lordById[lordSel], S = save.lord[L.id], known = S.found >= TRACES, page = el('div', 'page');
    if (slot === PRINT && S.n) page.append(el('div', 'pic photo', sized(takbon(L, S), 216, 116)), el('h2', '', `${L.name} 어탁`), el('p', 'count', `최고 ${S.best.toFixed(1)}cm · ${S.n}번 만났어요`), button('act', () => onReplay(L.id), '솟구치던 순간 보기'));
    else if (slot >= 0 && slot < TRACES) { const got = slot < S.found; page.append(el('div', 'pic trace', got ? sized(tracePicture(L.id, slot), 90, 90) : el('b', 'ask', '?')), el('h2', '', got ? L.traces[slot][0] : '???'), el('p', 'count', got ? L.traces[slot][1] : '아직 떠오르지 않았어요')); }
    else {
      page.append(el('div', 'pic lord', fine(lordPicture(L.id, S.found))), el('h2', '', known ? L.name : '???'), el('p', 'count', L.title));
      if (!known) page.append(el('p', 'count', S.found ? `흔적 ${S.found}/${TRACES} · 모을수록 정체가 드러나요` : '가끔 커다란 그림자가 지나가요'));
      else page.append(el('p', 'count', L.note), power(S.hp), el('p', 'count', S.hp <= TIRED ? '거의 지쳤어요. 곁에 있으면 올라와요' : S.hp < 100 ? `남은 기운 ${Math.ceil(S.hp)} · 뺀 만큼은 그대로예요` : '찌를 물면 힘겨루기가 시작돼요'));
    }
    const grid = el('div', 'grid scroll lords'), pick = (id, i) => () => { lordSel = id; slot = i; drawBook(); }, on = (id, i) => (id === lordSel && i === slot ? ' sel' : '');
    for (const l of LORDS) {
      const s = save.lord[l.id], main = button('wide' + on(l.id, -1), pick(l.id, -1), fine(lordPicture(l.id, s.found, 'small')), s.found >= TRACES ? power(s.hp) : el('span', 'pips', ...Array.from({ length: TRACES }, (_, i) => el('i', i < s.found ? 'on' : '')))), print = button((s.n ? 'shot' : 'none') + on(l.id, PRINT), pick(l.id, s.n ? PRINT : -1), s.n ? fine(takbonSmall(l.id)) : el('b', '', '?'));
      main.setAttribute('aria-label', l.title);
      print.setAttribute('aria-label', s.n ? `${l.name} 어탁` : '아직 없는 어탁');
      grid.append(el('h3', '', l.title, el('small', '', s.n ? `${s.n}번 만남` : `${s.found}/${TRACES}`)), main, print);
      for (let i = 0; i < TRACES; i++) { const got = i < s.found, b = button((got ? '' : 'none') + on(l.id, i), pick(l.id, i), got ? sized(tracePicture(l.id, i), 45, 45) : el('b', '', '?')); b.setAttribute('aria-label', got ? l.traces[i][0] : '아직 못 찾은 흔적'); grid.append(b); }
    }
    refill(panels.book, page, el('div', 'side', bookTabs(), grid), closer('도감'));
  }

  // ---------------------------------------------------------------- 장소 고르기: 낚시터들, 그리고 내 물고기 집
  function drawTrip() {
    const grid = el('div', 'grid scroll'), here = save.view || save.place;
    for (const [id, name] of [...Object.entries(PLACES), ...Object.entries(HOMES)].map(([k, v]) => [k, v.name])) {
      if (id !== 'lake' && !save.own[id]) continue;
      const b = button(id === here ? 'sel' : '', () => { ui.open(null); onTrip(id); }, el('div', 'box', sized(photoCrop(id, 126, 88), 126, 88)), el('p', '', name));
      b.setAttribute('aria-current', id === here);
      grid.append(b);
    }
    panels.trip.style.setProperty('--n', Math.min(3, grid.children.length));
    refill(panels.trip, grid, closer('장소 고르기'));
  }

  // ---------------------------------------------------------------- 개발자 모드: 코인 옆의 단추로 연다
  const SIZES = [['보통', 0.55], ['은왕관', 0.94], ['금왕관', 0.995], ['꼬마', 0.01]];
  function drawDev() {
    const sp = byId[dev.id], k = SIZES[dev.size][1], cm = sp.size[0] + (sp.size[1] - sp.size[0]) * k, act = (label, how) => button('act', () => { onDev('fish', { id: sp.id, cm, k, how }); sound.tick(); drawDev(); }, label);
    const sizes = el('div', 'tabs'); SIZES.forEach(([label], i) => sizes.append(button(i === dev.size ? 'on' : '', () => { dev.size = i; drawDev(); }, label)));
    const page = el('div', 'page', el('div', 'pic', fine(fishPicture(sp.id, 'big'))), el('h2', '', sp.name), el('p', 'count', `${cm.toFixed(1)}cm · 도감에 ${save.log[sp.id]?.n || 0}마리`), sizes, el('div', 'acts', act('도감에 넣기', 'log'), act('물에 풀기', 'water')));
    const tabs = el('div', 'tabs', button(dev.more ? '' : 'on', () => { dev.more = false; drawDev(); }, '물고기'), button(dev.more ? 'on' : '', () => { dev.more = true; drawDev(); }, '코인과 풍경'));
    const list = el('div', dev.more ? 'more scroll' : 'grid scroll');
    if (dev.more) {
      const row = (title, items) => { const r = el('div', 'chips'); for (const [label, what, v] of items) r.append(button('', () => { onDev(what, v); sound.tick(); if (now === 'dev') drawDev(); }, label)); list.append(el('h3', '', title), r); };
      for (const line of speed()) list.append(el('p', 'count', line));
      row(`코인 (지금 ${save.coins})`, [['+10', 'coins', 10], ['+100', 'coins', 100], ['+1000', 'coins', 1000], ['0으로', 'coins', -1]]);
      row('연못', [['야생 넷', 'wild', ''], ['섞인 알', 'egg', ''], ['금빛 알', 'egg', 'gold'], ['은빛 알', 'egg', 'silver'], ['용비늘 알', 'egg', 'dragon'], ['1시간 보내기', 'pond', 3600]]);
      row('어항의 금붕어', [['야생 셋', 'wildgold', ''], ['섞인 알', 'roe', ''], ['금빛 알', 'roe', 'ggold'], ['무지개 알', 'roe', 'grainbow'], ['별밤 알', 'roe', 'gstarry'], ['1시간 보내기', 'bowl', 3600]]);
      row('물의 주인', [['그림자', 'lord', 'pass'], ['흔적 하나', 'lord', 'trace'], ['흔적 모두', 'lord', 'all'], ['부르기', 'lord', 'call'], ['지친 채 부르기', 'lord', 'tired'], ['처음으로', 'lord', 'reset']]);
      row('볼거리 부르기', SIGHTS.map((s) => [s.name, 'sight', s.id]));
      row('시간', PHASES.map(([p, label]) => [label, 'hour', p]));
      row('날씨', SKIES.map(([p, label]) => [label, 'sky', p]));
      row('달', [['초승달', 'moon', 0], ['반달', 'moon', 2], ['보름달', 'moon', 4], ['그믐달', 'moon', 7]]);
      row(`바구니 (${save.basket.length} / ${BASKET.room})`, [['1시간 비운 셈', 'away', 3600], ['4시간 비운 셈', 'away', 14400]]);
    } else for (const s of SPECIES) { const b = button(s.id === dev.id ? 'sel' : '', () => { dev.id = s.id; drawDev(); }, fine(fishPicture(s.id, 'small'))); b.setAttribute('aria-label', s.name); list.append(b); }
    refill(panels.dev, page, el('div', 'side', tabs, list), closer('개발자 모드'));
  }
  tools.append(icon('tools'));
  tools.addEventListener('click', () => { tools.blur(); ui.open('dev'); });

  // ---------------------------------------------------------------- 바구니: 자리를 비운 동안 잡은 것
  let signs = [];                                                                 // 비운 동안 떠오른 주인의 흔적
  function drawHaul(away) {
    const got = peekBasket(save), row = el('div', 'catch scroll');
    for (const g of got.list) { const t = el('div', (g.isNew ? 'new' : '') + tier(g.sp), fine(fishPicture(g.sp.id, 'small')), el('p', '', g.sp.name, g.n > 1 ? el('small', '', ` ×${g.n}`) : '')); if (g.crown) t.append(crown(g.crown)); row.append(t); }
    for (const [id, i] of signs) row.prepend(el('div', 'new', sized(tracePicture(id, i), 45, 45), el('p', '', lordById[id].traces[i][0])));
    const eggs = ripe(save.koi) + ripe(save.gold), facts = [`${got.total}마리`]; if (signs.length) facts.push(`주인의 흔적 ${signs.length}`); if (eggs) facts.push(`깨어날 알 ${eggs}`); if (got.fresh) facts.push(`처음 잡은 종 ${got.fresh}`); if (got.crowns) facts.push(`왕관 ${got.crowns}`); if (got.total >= BASKET.room) facts.push('가득 찼어요');
    haul.replaceChildren(el('h2', '', away ? `${span(away)} 만이에요` : '바구니'), el('p', 'count', ...facts.flatMap((s, i) => [i ? ' · ' : '', el('span', 'fact', s)])), row, button('act buy', () => { ui.haul(null); onBasket(); }, money(`+${got.coins}`), '바구니 비우기'));
  }
  pail.addEventListener('click', () => { pail.blur(); ui.haul(haul.hidden ? 0 : null); });

  // ---------------------------------------------------------------- 상점
  function drawShop() {
    const it = itemById[pick[tab]], have = owned(save, it), stop = blocked(save, it), used = inUse(save, it);
    const act = button('act' + (have ? (used ? ' off' : '') : stop ? ' off' : ' buy'), () => {
      if (!have) { if (!buy(save, it)) return sound.no(); sound.coin(true); onChange(it); if (PLACES[it.id] || HOMES[it.id]) { drawShop(); return; } }
      else if (HOMES[it.id]) { save.home = it.id; return ui.open('home'); }
      else if (PLACES[it.id]) { ui.open(null); return onTrip(save.place === it.id && !save.view ? 'lake' : it.id); }
      else if (used && it.tab !== 'prop' && it.id !== 'scarf') return;
      else { toggle(save, it); sound.tick(); onChange(it); }
      drawShop();
    });
    if (!have && it.gift) act.append('아직 없어요');
    else if (!have) act.append(money(it.price), '사기');
    else act.append(HOMES[it.id] ? '보러 가기' : PLACES[it.id] ? (save.place === it.id && !save.view ? '호숫가로 돌아가기' : '떠나기') : it.tab === 'prop' || it.id === 'scarf' ? (used ? '치우기' : it.tab === 'prop' ? '놓기' : '두르기') : used ? '쓰는 중' : it.tab === 'cat' ? '데려오기' : '쓰기');
    const why = have || !stop ? it.note : stop === 'gift' ? it.gift : stop === 'need' ? `${itemById[it.need].name}이 먼저 있어야 해요` : `코인이 ${it.price - save.coins}개 모자라요`;
    const page = el('div', 'page', el('div', it.tab === 'go' || it.tab === 'cat' ? 'pic photo' : 'pic', sized(itemPicture(it, true, save.use.cat), 216, 118)), el('h2', '', it.name), el('p', 'count', why), act);
    const tabs = el('div', 'tabs');
    for (const [k, label] of TABS) tabs.append(button(k === tab ? 'on' : '', () => { tab = k; drawShop(); }, label));
    const grid = el('div', 'grid scroll');
    for (const q of ITEMS.filter((i) => i.tab === tab)) {
      const got = owned(save, q), b = button((q.id === it.id ? 'sel' : '') + (got ? ' got' : ''), () => { pick[tab] = q.id; drawShop(); }, el('div', 'box', sized(itemPicture(q, false, save.use.cat), q.tab === 'cat' ? 46 : 64, 52)), el('p', '', got ? (inUse(save, q) ? (tab === 'prop' ? '놓았어요' : '쓰는 중') : '있어요') : q.gift ? '???' : money(q.price)));
      b.setAttribute('aria-label', q.name);
      grid.append(b);
    }
    refill(panels.shop, page, el('div', 'side', tabs, grid), el('div', 'wallet', money(save.coins)), closer('상점'));
  }

  // ---------------------------------------------------------------- 물고기 집
  const view = document.createElement('canvas'), home = createHome(view), bubble = el('p', 'name'), frame = el('div', 'view', view, bubble), shelf = el('div', 'shelf');
  view.addEventListener('pointerdown', (e) => { const b = view.getBoundingClientRect(), hit = home.tap(((e.clientX - b.left) / b.width) * HOME_W, ((e.clientY - b.top) / b.height) * HOME_H); if (hit === 'egg') onHatch(); else if (hit === 'food') sound.plop(0.3); else if (hit) sound.tick(); });
  bubble.addEventListener('click', () => ui.dex(home.named));
  /** 지금 보는 집의 식구 장부: 연못이면 비단잉어, 어항이면 금붕어, 수족관이면 없다 */
  const book = () => bookOf(save, save.home);
  const settle = () => { home.set(...scene(save, save.home)); home.choose(book() && koiSel ? tagOf(book(), koiSel) : null); };
  function drawHome() {
    const kind = save.home, H = HOMES[kind], inside = save.fish[kind], bar = el('div', 'bar'), K = book(), tame = K ? koiAt(K, kind) : [], room = kind === 'yard' ? SEATS : H.seats;
    const store = K && boxed;
    for (const k in HOMES) if (save.own[k]) bar.append(button(k === kind && !store ? 'on' : '', () => { save.home = k; koiSel = 0; boxed = false; onChange(); settle(); drawHome(); }, HOMES[k].name));
    if (K) { const b = button('store' + (store ? ' on' : ''), () => { boxed = !boxed; koiSel = 0; sound.tick(); settle(); drawHome(); }, '보관함', el('small', '', String(koiAt(K, 'box').length))); b.setAttribute('aria-pressed', store); bar.append(b); }
    bar.append(button('dex', () => ui.dex(), '도감'));
    panels.home.classList.toggle('storing', store);
    if (save.view !== kind && !store) bar.append(button('big', () => { ui.open(null); onTrip(kind); }, '크게 보기'));
    bar.append(el('span', 'seats', `${(kind === 'yard' ? 0 : inside.length) + tameIn(save, kind)} / ${room}`));
    if (store) { bar.lastChild.remove(); const one = koiSel && ['box', 'lake'].includes(koiBy(K, koiSel)?.at); shelf.replaceChildren(one ? koiPage() : el('p', 'empty', koiAt(K, 'box').length ? `고르면 ${placeOf(K)}으로 꺼낼 수 있어요` : `${placeOf(K)}이 가득 차면 새 식구는 여기로 와요`)); const old = panels.home.querySelector('.boxes')?.scrollTop || 0, grid = boxGrid(); panels.home.replaceChildren(bar, grid, shelf, closer('물고기 집')); grid.scrollTop = old; return; }
    if (K?.pair.length === 1) { bar.lastChild.textContent = '한 마리 더 골라요'; bar.lastChild.classList.add('full'); }
    if (kind === 'yard' || (K && koiSel && koiBy(K, koiSel)?.at === kind)) { shelf.replaceChildren(koiSel && koiBy(K, koiSel)?.at === kind ? koiPage() : koiRow(tame)); return panels.home.replaceChildren(bar, frame, shelf, closer('물고기 집')); }
    const list = SPECIES.filter((sp) => save.log[sp.id] && fitsHome(kind, sp)), old = shelf.querySelector('.scroll'), at = old ? [old.scrollLeft, old.scrollTop] : [0, 0], row = K ? koiRow(tame) : el('div', 'row scroll');
    // 수족관에 사는 비단잉어와 금붕어는 누르면 제집으로 (자리가 없으면 보관함으로) 돌아간다
    if (!K) for (const B of [save.koi, save.gold]) for (const k of koiAt(B, kind)) { const b = button('on', () => { if (!moveKoi(save, k.i, save.own[homeOf(B)] && canMove(save, homeOf(B), B) ? homeOf(B) : 'box', B)) return sound.no(); sound.plop(0.25); onChange(); settle(); drawHome(); }, fine(koiSide(k.g, 'mini'))); b.title = koiName(k.g); b.setAttribute('aria-label', `${koiName(k.g)} ${placeOf(B)}으로 보내기`); row.append(b); }
    for (const sp of list) {
      const on = inside.includes(sp.id), b = button(on ? 'on' : '', () => { if (moveFish(save, kind, sp.id)) { sound.plop(on ? 0.25 : 0.5); onChange(); settle(); } else { sound.no(); bar.lastChild.classList.add('full'); setTimeout(() => bar.lastChild.classList.remove('full'), 500); return; } drawHome(); }, fine(fishPicture(sp.id, 'small')));
      b.title = sp.name;
      b.setAttribute('aria-label', `${sp.name} ${on ? '빼기' : '넣기'}`);
      b.setAttribute('aria-pressed', on);
      row.append(b);
    }
    if (!list.length && !tameIn(save, kind)) row.append(el('p', 'empty', `${H.max}cm보다 작은 물고기를 잡으면 데려올 수 있어요`));
    shelf.replaceChildren(row);
    [row.scrollLeft, row.scrollTop] = at;
    if (!K) row.addEventListener('wheel', (e) => { if (row.scrollWidth > row.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { row.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    panels.home.replaceChildren(bar, frame, shelf, closer('물고기 집'));
  }

  /** 다음 알이 차오르는 모습을 고친다 */
  let brew = null;
  function fillEgg() { const q = book() ? brewing(book()) : null, v = q === null ? -1 : Math.round(q * 19); if (!brew || v === brew.v) return; brew.v = v; const g = brew.c.getContext('2d'); g.clearRect(0, 0, 19, 19); g.globalAlpha = 0.24; g.drawImage(eggPicture(false), 0, 0); g.globalAlpha = 1; if (v > 0) g.drawImage(eggPicture(false), 0, 19 - v, 19, v, 0, 19 - v, 19, v); }
  /** 비단잉어 알: 말간 주황빛 속에 새끼가 웅크리고 있다 */
  function eggPicture(ready) {
    const c = document.createElement('canvas'), g = c.getContext('2d'), tone = ready ? ['#fff2c8', '#ffd68c', '#ffb75a', '#f4913a', '#cf6426', '#8f3d1c'] : ['#f4e3bf', '#e8c48a', '#d9a566', '#c2854a', '#9c6236', '#6c4027'];
    c.width = c.height = 19;
    for (let y = 0; y < 19; y++) for (let x = 0; x < 19; x++) {
      const dx = x - 9, dy = y - 9, d = Math.hypot(dx, dy);
      if (d > 9.2) continue;
      const lit = (-dx * 0.55 - dy * 0.8) / 9 + 0.25 * (d / 9) ** 2 * (dx + dy > 6 ? 1.6 : 0);
      g.fillStyle = d > 8.3 ? tone[5] : lit > 0.62 ? tone[0] : lit > 0.34 ? tone[1] : lit > -0.06 ? tone[2] : lit > -0.5 ? tone[3] : tone[4];
      g.fillRect(x, y, 1, 1);
    }
    g.fillStyle = ready ? '#7a2f22' : '#7b5238';
    for (let i = 0; i < 26; i++) { const a = 0.5 + i * 0.16, w = i < 6 ? 3 : i < 16 ? 2 : 1; g.fillRect(Math.round(9.4 + Math.cos(a) * 4.4) - (w >> 1), Math.round(9.8 + Math.sin(a) * 4) - (w >> 1), w, w); }
    g.fillStyle = '#1c1216'; g.fillRect(12, 11, 2, 2);
    g.fillStyle = '#ffffff'; g.fillRect(13, 11, 1, 1); g.fillRect(5, 4, 3, 1); g.fillRect(4, 5, 2, 2);
    return c;
  }
  /** 연못이나 어항의 알과 식구들 */
  function koiRow(tame) {
    const K = book(), row = el('div', 'row scroll koi'), old = shelf.querySelector('.scroll'), at = old ? [old.scrollLeft, old.scrollTop] : [0, 0], pairs = K.pair;
    for (const e of K.eggs) { const ready = e.r <= K.t, b = button('egg' + (ready ? ' ripe' : ''), () => ready && onHatch(), sized(eggPicture(ready), 26, 26)); b.disabled = !ready; b.setAttribute('aria-label', ready ? '알 깨우기' : '아직 자고 있는 알'); b.title = ready ? '깨어나려고 해요' : '아직 자고 있어요'; row.append(b); }
    brew = null;
    if (brewing(K) !== null) { brew = { c: eggPicture(false), v: -1 }; const b = el('div', 'egg none', sized(brew.c, 26, 26)); b.title = '다음 알이 여물고 있어요'; row.append(b); fillEgg(); }
    for (const k of tame) { const b = button(pairs.includes(k.i) ? 'on' : '', () => { koiSel = k.i; settle(); drawHome(); sound.tick(); }, fine(koiSide(k.g, 'mini'))); if (pairs.includes(k.i)) b.append(el('span', 'heart', '♥')); if (!isGrown(K, k)) b.classList.add('young'); b.setAttribute('aria-label', `${koiName(k.g)} ${cmOf(K, k).toFixed(0)}cm`); row.append(b); }
    [row.scrollLeft, row.scrollTop] = at;
    row.addEventListener('wheel', (e) => { if (row.scrollWidth > row.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { row.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    return row;
  }
  /** 보관함: 연못이나 어항에 자리가 없는 아이들이 지낸다. 그 아래에는 호수에 놓아준 아이들이 있어 다시 데려올 수 있다 */
  function boxGrid() {
    const K = book(), grid = el('div', 'grid scroll boxes'), sorted = (at) => koiAt(K, at).sort((a, b) => starsOf(b) - starsOf(a) || b.i - a.i), box = sorted('box'), away = sorted('lake');
    const cell = (k) => { const b = button((k.i === koiSel ? 'sel' : '') + (isGrown(K, k) ? '' : ' young'), () => { koiSel = k.i; sound.tick(); drawHome(); }, fine(koiSide(k.g, 'mini'))); b.title = koiName(k.g); b.setAttribute('aria-label', `${koiName(k.g)} ${cmOf(K, k).toFixed(0)}cm`); return b; };
    grid.append(el('h3', '', '보관함', el('small', '', `${box.length} / ${BOX}`)), ...(box.length ? box.map(cell) : [el('p', 'empty', '아직 비어 있어요')]));
    if (away.length) grid.append(el('h3', '', '호수에 놓아준 아이들', el('small', '', `${away.length}마리`)), ...away.map(cell));
    return grid;
  }
  /** 고른 비단잉어나 금붕어 한 마리 */
  function koiPage() {
    const K = book(), inn = homeOf(K), place = placeOf(K), k = koiBy(K, koiSel), kind = kindById[kindOf(k.g)], big = isGrown(K, k), on = K.pair.includes(k.i), go = (at) => { if (!moveKoi(save, k.i, at, K)) return sound.no(); koiSel = 0; sound.plop(0.6); onChange(); settle(); drawHome(); };
    const acts = el('div', 'acts');
    if (k.at !== inn) { const open = canMove(save, inn, K); acts.append(button('act' + (open ? '' : ' off'), () => go(inn), open ? `${place}으로 ${k.at === 'lake' ? '데려오기' : '꺼내기'}` : `${place}이 가득 찼어요`)); }
    else if (big) acts.append(button('act' + (on ? ' off' : ''), () => { togglePair(K, k.i); koiSel = 0; sound.tick(); onChange(); settle(); drawHome(); }, on ? '짝 풀기' : '짝 지어 주기'));
    if (k.at !== 'box') acts.append(button('act', () => go('box'), '보관함에 넣기'));
    if (k.at !== 'lake') acts.append(button('act', () => go('lake'), '호수에 놓아주기'));
    if (canMove(save, 'tank', K)) acts.append(button('act', () => go('tank'), '수족관으로'));
    return el('div', 'koi-one', button('back', () => { koiSel = 0; settle(); drawHome(); }, '‹'), el('div', 'pic', fine(koiSide(k.g, k.g.f ? 'mini' : 'mid'))), el('div', 'say', el('p', '', el('b', '', koiName(k.g)), kind ? gradeTag(kind.star) : '', el('span', 'len', `${cmOf(K, k).toFixed(1)}cm`)), el('p', '', aboutKoi(K, k))), acts);
  }
  /** 알이 깨어나는 장면. got { koi, isNew, coins } */
  const bornBox = $('born'), bossBox = $('boss'), floats = {};
  let asked = 0;                                                                  // 카드를 부른 차례: 그림을 기다리는 사이에 닫혔으면 띄우지 않는다
  const wait = (f) => { if (pics.ready) return false; const my = ++asked; pics.when(() => { if (my === asked) f(); }); return true; };
  let bornT = 0;
  function born(got) {
    const kind = kindById[kindOf(got.koi.g)], egg = el('div', 'shell', sized(eggPicture(true), 26, 26)), show = () => {
      const lines = [el('div', 'pic' + (kind.star > 3 ? ' glow gold' : ''), fine(koiSide(got.koi.g, 'big')), gradeTag(kind.star)), el('h2', '', kind.name), el('p', 'count', kind.note)];
      if (got.isNew) lines.push(el('p', 'gain', money(`+${got.coins}`)));
      if (got.koi.at === 'box') lines.push(el('p', 'count', `${got.line ? '어항' : '연못'}이 가득 차서 보관함에 넣었어요`));
      bornBox.replaceChildren(el('div', 'paper' + (kind.star > 3 ? ' rare' : ''), ...lines, got.isNew ? el('span', kind.star > 3 ? 'tag gold' : 'tag', '새 무늬!') : ''));
      sound.caught(Math.min(4, kind.star));
      if (got.isNew) sound.coin();
      bornT = performance.now();
    };
    kindSel = kind.id;
    bornBox.replaceChildren(egg);
    bornBox.hidden = false;
    bornT = Infinity;
    sound.nibble();
    setTimeout(() => sound.nibble(), 420);
    setTimeout(() => { if (!bornBox.hidden) show(); }, 1150);
  }
  bornBox.addEventListener('click', () => { if (performance.now() - bornT > 350) { bornBox.hidden = true; if (now === 'home') { settle(); drawHome(); } } });

  // 화면과 버튼을 누른 것이 낚싯대로 전해지지 않게 막는다
  for (const e of [hud, purse, tools, pail, tintBox, haul, bornBox, ...Object.values(panels)]) for (const type of ['pointerdown', 'pointerup']) e.addEventListener(type, (ev) => ev.stopPropagation());

  const ui = {
    /** 열린 화면: 'book', 'shop', 'home', 없으면 null */
    get now() { return now; },
    get bookOpen() { return !!now; },
    /** 화면을 연다. 이미 열린 것을 다시 부르거나 null 이면 닫는다 */
    open(name) {
      if (name && !pics.ready) return pics.when(() => ui.open(name));                 // 그림을 다 받은 다음에 연다
      const shut = !name || name === now, to = shut ? (now === 'book' ? under : null) : name;      // 집에서 편 도감을 덮으면 집으로 돌아간다
      under = to === 'book' && now === 'home' ? 'home' : null;
      now = to;
      if (now === 'home' && !save.own[save.home]) now = 'shop';
      for (const k in panels) panels[k].hidden = k !== now;
      if (now === 'book') drawBook();
      if (now === 'shop') drawShop();
      if (now === 'home') { if (!shut) { koiSel = 0; boxed = false; } settle(); drawHome(); }
      if (now === 'trip') drawTrip();
      if (now === 'dev') drawDev();
      if (now) ui.haul(null);
      onOpen(now);
    },
    /** 도감을 편다. 연못에서는 코이, 어항과 수족관에서는 물고기 쪽을, f 를 주면 그 물고기의 쪽을 */
    dex(f = null) {
      const kind = now === 'home' ? save.home : now ? '' : save.view;
      if (f?.sp.koi) { leaf = 'koi'; const id = kindOf(f.sp.genes); if (kindById[id]) kindSel = id; } else if (f) { leaf = 'fish'; sel = f.id; } else if (kind) { // 연못에서는 비단잉어의 무늬, 금붕어가 사는 어항에서는 금붕어의 무늬, 수족관에서는 물고기
        const K = bookOf(save, kind), one = K && (koiAt(K, kind).at(-1) || koiAt(K, 'box')[0]);
        leaf = one ? 'koi' : 'fish';
        if (one && GOLDS.includes(kindById[kindSel]) !== (K === save.gold)) kindSel = kindOf(one.g);
      }
      if (now !== 'book') ui.open('book'); else drawBook();
    },
    /** 투명도 막대를 열거나 닫는다 */
    tint(open = tintBox.hidden) { clearTimeout(tintT); tintBox.hidden = !open; if (open) { const [word, v] = tintOf(); tintWord.textContent = word; slide.setAttribute('aria-label', word); slide.value = Math.round(v * 100); lingerTint(); } },
    /** 겹쳐 연 것까지 모두 닫는다 */
    close() { under = null; if (now) ui.open(null); },
    toggleBook(open = now !== 'book') { if (open !== (now === 'book')) ui.open('book'); },
    /** 물고기 집이 열려 있는 동안 화면마다 부른다 */
    animate(dt, phase) {
      const tag = home.render(dt, phase);
      if (brew && save.home === 'yard') fillEgg();
      bubble.hidden = !tag;
      if (tag) { bubble.textContent = `${tag.name} ${tag.cm.toFixed(1)}cm`; bubble.style.left = `${Math.min(88, Math.max(12, (tag.x / HOME_W) * 100))}%`; bubble.style.top = `${Math.max(9, (tag.y / HOME_H) * 100)}%`; }
    },
    /** 바구니를 펼친다. away 비웠던 시간(초), null 이면 접는다. traces 그동안 떠오른 흔적 [[주인, 번호]] */
    haul(away, traces = []) { if (away !== null && !pics.ready) return pics.when(() => ui.haul(away, traces)); signs = traces; haul.hidden = away === null || !save.basket.length; if (!haul.hidden) drawHaul(away); },
    get haulOpen() { return !haul.hidden; },
    born,
    get bornOpen() { return !bornBox.hidden; },
    closeBorn() { bornBox.hidden = true; if (now === 'home') { settle(); drawHome(); } },
    /** 연못이 달라졌다 (알을 낳았거나 깨어날 때가 됐다) */
    pondChanged() { if (now === 'home' && book()) { settle(); drawHome(); } },
    /** 구석에 작게 알린다: fish 물고기, photo 사진, title, sub, coins, tag. mark 를 주면 그 단추 그림과 한 줄만 잠깐 */
    toast(o) {
      if (!pics.ready) return pics.when(() => ui.toast(o));
      const { fish = null, photo = null, koi = null, egg = false, trace = null, lord = '', clear = false, title, sub, coins = 0, tag = '', crown: won = '', hot = false, mark = '', grade = 0 } = o;
      if (mark) toasts.querySelector('.brief')?.remove();                          // 단추를 잇달아 눌러도 쌓이지 않게
      const t = el('div', hot ? 'toast hot' : mark ? 'toast brief' : 'toast', el('div', 'pic', mark ? sized(icon(mark), 22, 22) : trace ? sized(tracePicture(...trace), 34, 34) : lord ? fine(lordPicture(lord, clear ? TRACES : 0, 'small')) : egg ? sized(eggPicture(true), 26, 26) : koi ? fine(koiSide(koi, 'mini')) : fish ? fine(fishPicture(fish, 'small')) : photo ? snapshot(photo, 60, 40, true) : ''), el('div', '', el('b', '', title, grade > 2 ? gradeTag(grade) : '', won ? crown(won) : ''), el('span', '', sub || '', tag ? el('i', '', tag) : '')));
      if (coins) t.append(money(`+${coins}`));
      t.addEventListener('animationend', () => t.remove());
      toasts.append(t);
      while (toasts.children.length > 3) toasts.firstChild.remove();
      onToast(t.querySelector('.pic canvas'), title, [sub, tag].filter(Boolean).join('  '));
    },
    /** word 위젯 단추에 적을 말 (없으면 숨긴다), about 자세한 설명, floating 지금 작은 창이 떠 있는가 */
    hud(hour, weather, auto, { music, sound: nature }, inside = false, { word = '', about = '', floating = false } = {}) {
      if (bFloat.hidden === !!word || bWord.textContent !== word) { bFloat.hidden = !word; bWord.textContent = word; bFloat.title = about; bFloat.setAttribute('aria-label', about); }
      bFloat.classList.toggle('on', floating);
      show(bPhase, phaseOf(hour));
      show(bSky, weather);
      show(bMusic, music ? 'music' : 'nomusic');
      show(bSound, nature ? 'sound' : 'mute');
      bMusic.setAttribute('aria-pressed', !!music);
      bSound.setAttribute('aria-pressed', !!nature);
      bAuto.classList.toggle('on', auto);
      bAuto.setAttribute('aria-pressed', auto);
      bHome.hidden = !save.own.bowl;
      const eggs = ripe(save.koi) + ripe(save.gold);
      if (eggs !== eggsShown) { eggsShown = eggs; bHome.querySelector('.dot')?.remove(); if (eggs) bHome.append(el('span', 'dot', String(eggs))); }
      bTrip.hidden = !save.own.bowl && !Object.keys(PLACES).some((p) => save.own[p]);
      bSky.hidden = bAuto.hidden = inside;
      if (String(save.coins).length + (save.basket.length ? 9 + String(save.basket.length).length : 0) !== wide) { wide = String(save.coins).length + (save.basket.length ? 9 + String(save.basket.length).length : 0); requestAnimationFrame(onWidth); }      // 숫자가 길어지면 윗줄의 크기를 다시 맞춘다
      if (save.basket.length !== pailShown) { pailShown = save.basket.length; pail.hidden = !pailShown; pail.replaceChildren(icon('basket'), String(pailShown)); pail.setAttribute('aria-label', `바구니에 ${pailShown}마리`); }
      if (save.coins !== coinsShown) { const up = coinsShown >= 0 && save.coins > coinsShown; coinsShown = save.coins; purse.replaceChildren(money(coinsShown)); purse.setAttribute('aria-label', `코인 ${coinsShown}개`); if (up) { purse.classList.remove('pop'); void purse.offsetWidth; purse.classList.add('pop'); } }
    },
    hint(text) {
      if (text === hintText) return;
      hintText = text;
      if (text) hint.textContent = text;
      hint.classList.toggle('on', !!text);
    },
    /** 잡은 물고기 카드. got { crown, isNew, isBest, coins } */
    card(sp, cm, got) {
      if (wait(() => ui.card(sp, cm, got))) return;
      const size = el('p', 'cm', cm.toFixed(1), el('small', '', ' cm'));
      if (got.crown) { const c = crown(got.crown); c.style.width = `calc(var(--s) * ${c.width * 2})`; c.style.height = `calc(var(--s) * ${c.height * 2})`; size.prepend(c); }
      card.replaceChildren(el('div', (sp.glow ? 'pic glow' : 'pic') + (sp.koi ? ' gold' : ''), fine(sp.koi ? koiSide(sp.genes, 'big') : fishPicture(sp.id, 'big')), gradeTag(sp.koi ? kindById[kindOf(sp.genes)]?.star || 1 : gradeOf(sp))), el('h2', '', sp.name), size, el('p', 'gain', money(`+${got.coins}`)));
      if (got.line) card.append(el('p', 'count', got.line));
      const tag = got.tag || (got.isNew ? (sp.hidden ? '히든!' : '처음!') : got.crown ? `${CROWN[got.crown]}!` : got.isBest ? '최고!' : '');
      if (tag) card.append(el('span', got.crown === 'gold' && !got.isNew ? 'tag gold' : 'tag', tag));
      card.hidden = false;
      if (sp.koi) { if (kindById[kindOf(sp.genes)]) kindSel = kindOf(sp.genes); } else sel = sp.id;
    },
    closeCard() { asked++; card.hidden = true; },
    /** 힘겨루기를 하는 동안 위에 뜨는 기운 막대. null 이면 치운다 */
    boss(v) {
      if (!v) { bossBox.hidden = true; return; }
      if (bossBox.hidden) { bossBox.replaceChildren(el('p', '', el('span', '', v.title), v.name), el('div', 'power', el('s'), el('i'))); bossBox.hidden = false; }
      bossBox.querySelector('s').style.width = `${v.from}%`;
      bossBox.querySelector('i').style.width = `${v.hp}%`;
    },
    /** 주인을 잡은 카드: 어탁 한 장 */
    trophy(lord, rec, got) {
      if (wait(() => ui.trophy(lord, rec, got))) return;
      card.replaceChildren(el('div', 'pic print', sized(takbon(lord, { best: got.cm, day: Date.now() }), 216, 116)), el('h2', '', lord.name), el('p', 'cm', got.cm.toFixed(1), el('small', '', ' cm')), el('p', 'gain', money(`+${got.coins}`)), ...got.lines.map((s) => el('p', 'count', s)), el('span', 'tag gold', got.first ? `${lord.title}!` : got.isBest ? '최고!' : '다시 만났어요'));
      card.hidden = false;
      leaf = 'lord';
      lordSel = lord.id;
      slot = PRINT;
    },
    /** 물에 떠오른 흔적을 그릴 그림 */
    trace: (id, i) => (pics.ready ? (floats[id + i] ||= tracePicture(id, i)) : null),
  };
  return ui;
}
