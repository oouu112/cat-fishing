// 고양이와 낚시: 놀이 규칙과 화면 연결.
// 시점은 고정. 물속(pond.js)을 호수(lake.js, noxe)의 수면 아래로 비추고, 그 위에 낚싯대와 줄을 그린다.
import { createWidget } from './widget.js';
import { createLake, DOCK, PAIL, UNIT, Z_SCALE, project, unproject } from './lake.js';
import { depthAt, height, setPlace, place, look, PLACES, SPILL, lipAt, beyond, HOLES, holeBy, openAt, cracked } from './place.js';
import { createPond } from './pond.js';
import { FISH, fishImage, loadSkins, pics } from './pics.js';
import { breath, later, waiting } from './warm.js';
import { SPECIES, byId, pickSpecies, phaseOf, weightOf, topLength, SQUASH, rollSize, LOW, gradeOf } from './fish.js';
import { artSprite, fishSprite } from './sprite.js';
import { createSpray } from './spray.js';
import { createUi, icon } from './ui.js';
import { createSound } from './sound.js';
import { file, own, packed } from './files.js';
import { arrive } from './records.js';
import { drawBob, drawCoin } from './bobber.js';
import { keep, loadSave, writeSave, record, jot } from './shop.js';
import { HOMES, createHome } from './home.js';
import { fillBasket, emptyBasket, photoOf, keepPhoto, seeSight } from './idle.js';
import { sightById } from './sights.js';
import { artOf, child, kindById, kindOf, koiAhead, koiFish, koiLength, koiPlain, solid, wildKoi } from './koi.js';
import { goldChild, goldOf, wildGold } from './gold.js';
import { bookOf, catchKoi, cmOf, hatch, koiAt, koiBy, ripe, scene, startPond, tagOf, tendPond } from './breed.js';

import { LORDS, TIRED, TRACES, findTrace, isDue, lordAway, lordById, lordOf, lordTime, needOf, winLord } from './lord.js';
import { createGiant, warmGiant } from './giant.js';
import { leapFrame, LEAPS } from './print.js';

const VW = 640, VH = 360;
let stale = 3;      // 도감이나 상점이 열려 있는 동안에는 바뀐 것이 있을 때만 호수를 다시 그린다
const $ = (id) => document.getElementById(id);
const stage = $('stage'), world = $('world'), over = $('over'), g = over.getContext('2d');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rnd = (a, b) => a + Math.random() * (b - a);
const turnTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));   // a 에서 b 로 가는 가장 짧은 회전

// ---------------------------------------------------------------- 화면 크기: 점 하나를 실제 화면의 정수 배로
let scale = 2, widget = null;
const touch = matchMedia('(pointer: coarse)');
function fit() {
  const dpr = window.devicePixelRatio || 1, k = Math.min((innerWidth * dpr) / VW, (innerHeight * dpr) / VH), tiny = !!widget?.mini, nest = !!widget?.handy, whole = k >= 1 && !touch.matches && !tiny && !nest;   // 휴대폰과 떠 있는 창은 화면을 꽉 채운다
  scale = (whole ? Math.floor(k) : k) / dpr;
  document.documentElement.style.setProperty('--s', `${scale}px`);
  const dots = whole ? Math.floor((Math.floor(k) * 4) / 3) : touch.matches ? Math.min(Math.round((k * 4) / 3), Math.floor((innerWidth * dpr) / 540), Math.floor((innerHeight * dpr) / 256)) : (k * 4) / 3;
  document.body.classList.toggle('soft', !touch.matches && Math.abs(k - Math.round(k)) > 0.01 && !whole);      // 정수 배가 아니면 점을 고르게 펴서 보여 준다
  document.documentElement.style.setProperty('--u', `${tiny ? Math.max(innerWidth < 400 ? 0.8 : 1, k / dpr) : (whole || touch.matches ? Math.max(1, dots) : dots) / dpr}px`);   // 버튼과 글자의 점 크기
  document.documentElement.style.setProperty('--c', `${(touch.matches ? Math.max(1, Math.round(dpr)) : Math.max(1, Math.floor(dots / 2))) / dpr}px`);     // 잡은 물고기 카드의 점 크기: 다른 화면의 절반
  document.documentElement.style.setProperty('--p', `${Math.max(1, Math.floor(Math.min(1.6, (innerWidth - 24) / 228) * dpr) / dpr)}px`);   // 휴대폰을 세로로 들었을 때 도감과 카드의 점 크기
  if (nest && !tiny) { // 떠 있는 창은 크게 펼쳐도 작다(크롬이 화면의 4분의 1까지만 열어 준다). 단추와 글자가 잘 보이게 창에 꼭 맞는 만큼 키운다
    const w = VW * scale, h = VH * scale, row = $('hud'), units = (row.offsetWidth + $('bank').offsetWidth) / (parseFloat(getComputedStyle(row).getPropertyValue('--s')) || 1) + 10, snap = (v) => Math.max(1, dpr > 1 ? Math.floor(v * dpr) / dpr : v < 2 ? Math.floor(v * 4) / 4 : Math.floor(v)), u = snap(Math.min(w / 482, h / 275));
    for (const [name, v] of [['--u', u], ['--c', snap(u * 0.7)], ['--h', snap(w / (units > 100 ? units : 372))]]) document.documentElement.style.setProperty(name, `${v}px`);
  } else document.documentElement.style.removeProperty('--h');
}
addEventListener('resize', fit);
addEventListener('visibilitychange', () => { stale = 3; if (ready && !document.hidden && !keep.on && !asleep) keep.lost(); });      // 다른 창에 다녀오면 멈춰 둔 호수도 다시 그린다
fit();

// ---------------------------------------------------------------- 저장
const came = own && !packed ? await arrive() : '';                              // 예전 링크에서 기록을 들고 홈페이지로 건너왔는가
const save = loadSave(), store = () => { save.moon = lake.night; writeSave(save); };
// ---------------------------------------------------------------- 위젯: 화면 구석에 작게 띄워 두기
/** 앱 아이콘 그림 (네모난 PNG 의 주소) */
async function appIcon() { const im = new Image(), c = document.createElement('canvas'); im.src = file('art/app-icon.png'); await im.decode(); c.width = c.height = 256; c.getContext('2d').drawImage(im, 0, 0); return c.toDataURL('image/png'); }
let ready = false, asleep = false;
const said = [];                                                               // 아직 켜는 중에 생긴 알림
widget = createWidget({
  stage, icon, sketch: appIcon,
  tick: (now) => frame(now),
  say: (title, sub) => { if (ready) ui.toast({ title, sub, hot: true }); else said.push([title, sub]); },
  tint: () => ui.tint(),
  sound: { get music() { return save.music; }, get nature() { return save.sound; }, flip: (kind) => flipSound(kind) },
  keep: () => store(),
  /** 떠 있는 창에서 게임이 돌아가는 동안 이 화면의 게임은 잠들고, 저장도 하지 않는다 */
  doze() { store(); halt(); },
  /** 작게 떠 있는 동안에는 저절로 낚고, 커지면 하던 대로 돌아간다 */
  change() {
    fit();
    stale = 3;
    if (!ready) return;
    ui.tint(false);
    if (widget.mini) { ui.close(); ui.haul(null); }
    if (widget.small) hands.play = -1e9;
    else { hands.any = hands.play = performance.now(); if (!save.auto) { G.auto = false; G.down = false; } }
  },
});
/** 이 화면의 게임을 멈춘다. 다시 켜기 전까지 그리지도 저장하지도 않는다 */
function halt() { keep.on = false; asleep = true; ui.close(); sound.set(false); }
keep.lost = () => { if (document.hidden || asleep) return; halt(); widget.away(); };           // 탭을 두 개 열어 두면 나중에 한 쪽만 저장한다
const idling = () => save.auto || widget.small;                                 // 저절로 낚는 때인가
/** kind 'music' 음악, 'nature' 배경소리 (물, 바람, 새, 풀벌레와 낚시 소리) */
function flipSound(kind) {
  const k = kind === 'music' ? 'music' : 'sound', name = kind === 'music' ? '음악' : '배경소리';
  save[k] = !save[k];
  store();
  sound.set(save.music, save.sound);
  ui.toast({ title: `${name}${kind === 'music' ? '을' : '를'} ${save[k] ? '켰어요' : '껐어요'}`, mark: { music: ['nomusic', 'music'], sound: ['mute', 'sound'] }[k][+save[k]] });
}
const done = (k) => { if (!save.done[k]) { save.done[k] = 1; store(); } };

// ---------------------------------------------------------------- 만들기
setPlace(save.place);
/** 얼음에 구멍을 뚫고 낚는 곳인가 */
const iced = () => !!look().holes;
// 낚시에 꼭 필요한 것(호수, 물고기, 낚시꾼)부터 만들어 화면을 띄우고, 소리와 비, 눈, 주인 같은 것은 later 로 미룬다.
// 한 가지를 할 때마다 쉬어서, 기다리는 화면이 멈추지 않게 한다
const progress = (k) => $('loading').style.setProperty('--k', k);
const took = [performance.now()], pace = { n: 0, t: 0, fps: 0, worst: 0 };           // 켜는 데 걸린 시간과 1초에 그리는 장수. 개발자 모드에서 볼 수 있다
const pond = createPond(), sound = createSound();
pond.enter();                                                                   // 바닥 그림은 뒤에서 받는 동안
progress(0.15);
await breath();
const lake = createLake($('lake'), pond, sound), env = lake.env;
lake.dress(save.use);
lake.place(save.use.props);
lake.enter(place());
took.push(performance.now());
progress(0.4);
await breath();
await lake.ready();                              // 땅과 나무와 물의 셰이더는 뒤에서 한꺼번에
progress(0.8);
await pond.ready;
took.push(performance.now());
progress(0.9);
await breath();
const spray = createSpray(VW, VH);
/** 화면 (px, py) 에 있는 것: 물 1, 땅 0, 벼랑 너머 -1 */
const underPx = (px, py) => { const [x, z] = unproject(px, py); return beyond(x, z) ? -1 : depthAt(x, z) > 0.02 ? 1 : 0; };
const lipPx = (px) => { const x = (px - VW / 2) / UNIT; return x > SPILL.x[0] && x < SPILL.x[1] ? project(x, 0, lipAt(x))[1] : null; };
const settleIn = () => { const crowns = lake.crowns; spray.season(look().leaf, crowns && { crowns, under: underPx, lip: lipPx }); sound.falls(place() === 'valley' && !indoors() ? 1 : 0); sound.inside(indoors(), place()); };
lake.onSplash = (x, z, power) => splash(x, z, power);
lake.onSnow = (px, py) => { spray.frost(px, py, 30); sound.plop(0.12); };
function splash(x, z, power) {
  const [px, py] = project(x, 0, z);
  if (!openAt(x, z, 0.12)) { if (power > 0.55) spray.bubbles(px, py, 3); return; }         // 얼음 밑에서는 물이 튀지 않는다
  lake.splash(x, z, power);
  spray.splash(px, py + (iced() ? 1 : 0), iced() && !cracked.length ? power * 0.45 : power);
}
env.setHour(17.4);
lake.night = save.moon;                       // 시각을 맞춘 다음에 달을 맞춘다
env.dayLength = 420;               // 하루 = 7분
env.cycle = true;
env.setWeather('clear', true);

// 자리(x, z)는 모두 수면 위의 3D 자리다. 1 = 화면 24px
const G = {
  state: 'idle', t: 0, st: 0, down: false, pressed: false, released: false,
  aim: { x: 0, z: 0.5, key: false }, lure: { x: 0, z: 0, y: 0 }, from: null, to: { x: 0, z: 0 },
  rod: 55, bend: 0, fish: [], suitor: null, fight: null, wait: 0, reelT: 0, shake: 0, jump: 9, climb: 14,
  auto: false, ai: { t: 0, hold: 0, move: 40 }, land: null, happy: 0, skyT: 70, gain: null, moving: false, shot: null, tag: null, saveT: 20, koiT: 15,
  big: null, float: null, show: null, slap: null, hold: false, passT: 0, flock: [],
};
const go = (state) => { G.state = state; G.st = 0; };
const fromDock = (p) => Math.hypot(p.x - DOCK.x, p.z - DOCK.z);

/** 던질 수 있는 자리로 고친다: 땅이나 너무 먼 곳이면 낚시꾼 쪽으로 당긴다 */
function reachable(x, z) {
  if (iced()) { const [hx, hz] = holeBy(x, z); return { x: hx, z: hz }; }        // 언 호수에서는 구멍에만 드리울 수 있다
  const dx = x - DOCK.x, dz = z - DOCK.z, d = Math.hypot(dx, dz) || 1;
  for (let k = clamp(d, 1.7, 26); k > 1.2; k -= 0.15) {
    const p = { x: DOCK.x + (dx / d) * k, z: DOCK.z + (dz / d) * k };
    if (depthAt(p.x, p.z) > 0.12) return p;
  }
  return { x: DOCK.x + 1.7, z: DOCK.z - 0.2 };
}

// ---------------------------------------------------------------- 버튼들
const NEXT_HOUR = { night: 6, dawn: 11.5, day: 18.4, dusk: 22.5 };
const SKY_ORDER = ['clear', 'cloudy', 'rain', 'snow', 'fog'], skies = () => SKY_ORDER.filter((s) => !(look().warm && s === 'snow') && !(look().cold && s === 'rain'));      // 따뜻한 바다에는 눈이, 언 호수에는 비가 오지 않는다
const ui = createUi({
  save, sound,
  speed() {
    const s = (ms) => (ms / 1000).toFixed(1), [a, b, c, d] = took;
    return [`켜는 데 ${s(d)}초 걸렸어요`, `받기 ${s(a)} · 풍경 ${s(b - a)} · 그래픽 ${s(c - b)} · 첫 장 ${s(d - c)}`, `1초에 ${Math.round(pace.fps)}장 · 가장 긴 멈춤 ${(pace.worst / 1000).toFixed(2)}초`];
  },
  onPhase() { env.goToHour(NEXT_HOUR[phaseOf(env.hour)], 3); },
  onWeather() { const L = skies(); lake.changeSky(L[(L.indexOf(env.weather) + 1) % L.length], 15); G.skyT = 180; },
  onAuto() { save.auto = !save.auto; store(); G.down = false; G.auto = save.auto; G.ai.t = 0.6; hands.play = save.auto ? -1e9 : performance.now(); wake(); },
  onSound: (kind) => flipSound(kind),
  onFloat() { wake(); widget.press(); },
  onArm() { widget.arm(); },
  onToast(pic, title, sub) { widget.tell(pic, title, sub); },
  /** 투명도 막대가 지금 바꾸는 것과 그 값 (0.2 ~ 1): 비치는 위젯으로 작게 떠 있으면 위젯 전체, 아니면 화면 위의 단추와 알림 */
  tintOf: () => (widget.see === null ? ['단추와 알림 투명도', save.tint] : ['위젯 전체 투명도', widget.see]),
  onTint(v, keepIt) { if (widget.see !== null) return widget.fade(v, keepIt); save.tint = v; tinted(); if (keepIt) store(); },
  onWidth() { if (widget.handy && !widget.mini) fit(); },
  onOpen() { G.down = false; G.released = false; stale = 3; wake(); },
  /** 상점이나 집에서 무언가 바뀌었다 */
  onChange() { stale = 3; furnish(); mingle(); store(); lake.dress(save.use); lake.place(save.use.props); },
  onTrip(to) { travel(to); },
  onBasket() { emptyBasket(save); store(); veils(); sound.coin(true); },
  onDev: developer,
  onHatch: wakeEgg,
  onReplay(id) { const l = lordById[id], go2 = () => encore(l.id); ui.close(); if (indoors() || place() !== l.at) travel(l.at, go2); else go2(); },
});
const tinted = () => document.documentElement.style.setProperty('--tint', save.tint);
tinted();
const veils = () => { for (const f of G.fish) f.veil = !!f.sp.hidden && !save.log[f.sp.id]; };

// ---------------------------------------------------------------- 색깔 연못
/** 깨어날 때가 된 알을 깨운다 */
function wakeEgg() {
  const K = bookOf(save, ui.now === 'home' ? save.home : save.view), got = ui.bornOpen || !K ? null : hatch(save, K);
  if (!got) return;
  if (got.packed) { sound.no(); return ui.toast({ egg: true, title: '보관함까지 가득 찼어요', sub: '자리를 비우면 알이 깨어나요' }); }
  store();
  furnish();
  mingle();
  ui.born(got);
}
/** 연못과 어항의 시간을 보내고, 달라진 것이 있으면 화면에 알린다 */
const nest = {}, NEWS = { bowl: ['작은 어항에 금붕어 두 마리가 왔어요', '작은 어항에서 깨워 주세요'], yard: ['마당 연못에 비단잉어 두 마리가 왔어요', '마당 연못에서 깨워 주세요'] };
function pondTime(sec) {
  let moved = false;
  for (const at in NEWS) if (save.own[at]) {
    const K = bookOf(save, at);
    if (startPond(save, K)) { store(); ui.toast({ koi: K.list[0].g, title: NEWS[at][0], sub: '함께 두면 알을 낳아요' }); }
    const before = ripe(K);
    tendPond(save, sec, K);
    const now = ripe(K), was = nest[at];
    nest[at] = [K.eggs.length, now, K.list.length, K.pair].join();
    if (nest[at] === was) continue;
    moved = true;
    if (was !== undefined && now > before && !indoors() && !ui.now) { ui.toast({ egg: true, title: '알이 깨어나려고 해요', sub: NEWS[at][1] }); sound.nibble(); }
  }
  if (!moved) return;
  furnish();
  ui.pondChanged();
}
/** 놓아준 비단잉어와 금붕어들이 호수를 함께 헤엄친다. 방금 낚였던 아이는 잠시 쉬었다 돌아온다 */
const rest = {};
function mingle(limit = 8) {
  const here = new Set();
  for (const f of G.fish) if (f.who?.i) { const K = f.who.gold ? save.gold : save.koi; if (koiBy(K, f.who.i)?.at !== 'lake') f.leaving = true; else here.add(tagOf(K, f.who.i)); }
  if (place() !== 'lake') return;
  for (const K of [save.koi, save.gold]) for (const k of koiAt(K, 'lake').reverse()) { const tag = tagOf(K, k.i); if (here.size < limit && !here.has(tag) && !(rest[tag] > G.t)) { here.add(tag); G.fish.push(koiSwim(k.g, cmOf(K, k), { who: { i: k.i, gold: K === save.gold }, pet: true })); } }
}
/** 호수에서 헤엄치는 비단잉어나 금붕어 한 마리 */
function koiSwim(genes, cm, more) { const sp = koiFish(genes); return fishOf(sp, 0.5, haunt(sp), { cm, len: genes.f ? topLength(byId.goldfish, clamp((cm - 4) / 12, 0, 1)) : koiLength(cm) * 1.04, ...more }); }
/** 그 종 한 마리. 금붕어는 붉은 것, 흰 것, 검은 것 가운데 하나로 나온다 */
function swimmer(sp, k, at, more = {}) {
  if (sp.id !== 'goldfish') return fishOf(sp, k, at, more);
  const g = wildGold();
  return { ...koiSwim(g, sp.size[0] + (sp.size[1] - sp.size[0]) * k, { who: { g, gold: true }, ...more }), x: at.x, z: at.z };
}

/** 개발자 모드에서 고른 일 */
function developer(what, v) {
  if (what === 'coins') save.coins = v < 0 ? 0 : save.coins + v;
  if (what === 'fish' && v.how === 'log') { const had = save.coins; record(save, byId[v.id], v.cm); save.coins = had; veils(); }
  if (what === 'fish' && v.how === 'water') { const at = haunt(byId[v.id], { x: rnd(-3, 5), z: rnd(-1, 4) }); G.fish.push(swimmer(byId[v.id], v.k, at, { pet: true })); }
  if (what === 'away') { fillBasket(save, v, place()); pondTime(v); }
  if (what === 'wild') { save.own.bowl = save.own.yard = 1; pondTime(1); const K = save.koi; for (const id in solid) if (koiAt(K, 'yard').length < 8) { const g = solid[id](); K.list.push({ i: K.n++, g, max: 72, b: K.t - 30000, at: 'yard', p: null }); K.kinds[id] ||= { n: 1, g }; } pondTime(0.01); }
  if (what === 'pond') { save.own.bowl = save.own.yard = 1; pondTime(v); }
  if (what === 'bowl') { save.own.bowl = 1; pondTime(v); }
  if (what === 'wildgold') { save.own.bowl = 1; pondTime(1); for (const id of ['gred', 'gwhite', 'gblack']) catchKoi(save, { g: goldOf(id) }, rnd(9, 13), save.gold, null); pondTime(0.01); }
  if (what === 'roe') {
    save.own.bowl = 1;
    pondTime(1);
    const K = save.gold, any = () => goldOf(['gred', 'gwhite', 'gblack', 'gpetal', 'glemon'][Math.floor(Math.random() * 5)]);
    if (K.eggs.length >= 2) K.eggs.pop();
    K.eggs.unshift({ g: v ? goldOf(v) : goldChild(any(), any()), r: 0, p: null });
    pondTime(0.01);
  }
  if (what === 'egg') {
    save.own.bowl = save.own.yard = 1;
    pondTime(1);
    const K = save.koi, mix = Object.values(solid), any1 = () => mix[Math.floor(Math.random() * 4)](), g = child(child(any1(), any1()), child(any1(), any1()));
    if (K.eggs.length >= 3) K.eggs.pop();
    K.eggs.unshift({ g: v === 'gold' ? { ...g, m: 1, r: 0, d: 0 } : v === 'silver' ? { ...g, m: 2, r: 0, d: 0 } : v === 'dragon' ? { ...g, d: 1 } : v === 'gem' ? { ...g, r: 1, d: 0 } : g, r: 0, p: null });
    pondTime(0.01);
  }
  if (what === 'lord') {
    const l = lordOf(place()), S = save.lord[l.id];
    if (v === 'trace' && S.found < TRACES) S.wait = needOf(S);
    if (v === 'all') { S.found = TRACES; S.wait = 0; }
    if (v === 'call' || v === 'tired') { S.found = TRACES; if (v === 'tired') S.hp = TIRED; S.wait = needOf(S); if (G.big?.mode === 'pass') G.big.leave = true; }
    if (v === 'pass') G.passT = 0.1;
    if (v === 'reset') Object.assign(S, { found: 0, wait: 0, hp: 100, n: 0, best: 0, last: 0, day: 0, seen: 0 });
    ui.open(null);
    if (indoors()) travel(place());
  }
  if (what === 'hour') env.goToHour({ dawn: 6.2, day: 12, dusk: 18.4, night: 22.5 }[v], 2);
  if (what === 'sky' && skies().includes(v)) { lake.changeSky(v, 4); G.skyT = 240; }
  if (what === 'moon') { lake.night = v; env.goToHour(21.5, 1.5); lake.changeSky('clear', 1); G.skyT = 200; }
  if (what === 'sight') {
    const s = sightById[v], go2 = () => { env.cycle = true; env.tween = null; env.setHour({ firefly: 21.6, meteor: 22.5, owl: 21.6, aurora: 23, geese: 18.3, deer: 17.4, fireworks: 21.4, glowsea: 23, dolphin: 17.9, snowl: 20.5, dust: 8.6 }[v] ?? 11); lake.changeSky('clear', 0.1); G.skyT = 200; lake.sights.start(v); };
    ui.open(null);
    if (indoors() || !s.at.includes(place())) travel(s.at.includes(place()) ? place() : s.at[0], go2); else go2();
  }
  store();
}

// ---------------------------------------------------------------- 방치: 가만두면 알아서 낚고, 버튼도 숨는다
const QUIET = 9, BACK = 22;                       // 버튼이 숨기까지, 직접 하다가 다시 저절로 낚기까지 (초)
const hands = { any: performance.now(), play: save.done.aim ? -1e9 : performance.now(), asleep: false, woke: false };
for (const type of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(type, (e) => {
  hands.any = performance.now();
  if (type === 'pointerdown') hands.woke = hands.asleep && G.auto && e.pointerType !== 'mouse';       // 저절로 낚는 중에 손가락으로 깨운 것은 던지기로 치지 않는다
  if (hands.asleep) { hands.asleep = false; document.body.classList.remove('quiet'); }
}, { capture: true, passive: true });
function tend(now) {
  const still = (now - hands.any) / 1000;
  if (!hands.asleep && still > QUIET && !ui.now && !ui.haulOpen && !G.moving) { hands.asleep = true; document.body.classList.add('quiet'); }
  if (ui.now && still > 150) ui.open(null);                                                 // 화면을 열어 둔 채 떠났으면 풍경으로 돌아간다
  if (ui.haulOpen && still > 25) ui.haul(null);
  if (ui.bornOpen && still > 60) ui.closeBorn();
  if (idling() && !G.auto && !ui.now && !indoors() && (now - hands.play) / 1000 > BACK && ['idle', 'water', 'card', 'lost'].includes(G.state)) { G.auto = true; G.ai.t = rnd(0.8, 1.8); G.ai.move = G.st + rnd(20, 45); }
}
/** 꺼 두었거나 가려져 있던 시간만큼 바구니를 채운다 */
let wall = Date.now();
function away(seconds) {
  pondTime(seconds);
  if (!save.auto || !(seconds > 45)) return;
  const lord = lordOf(place()), S = save.lord[lord.id], got = lordAway(S, seconds);
  fillBasket(save, seconds, place());
  store();
  if (seconds > 600 && save.basket.length && !ui.now) setTimeout(() => ui.haul(seconds, got.map((i) => [lord.id, i])), 900);
  else got.forEach((i, k) => setTimeout(() => ui.toast({ trace: [lord.id, i], title: lord.traces[i][0], sub: `${lord.title}이 남긴 흔적`, tag: `${i + 1}/${TRACES}` }), 1500 + k * 1400));
}
addEventListener('pagehide', () => store());

// ---------------------------------------------------------------- 큰 화면으로 띄워 둔 물고기 집
const indoors = () => !!save.view, roomy = createHome($('room'), true);
function furnish() { if (indoors()) roomy.set(...scene(save, save.view)); }
function showView() {
  $('room').hidden = !indoors();
  $('lake').style.visibility = over.style.visibility = indoors() ? 'hidden' : '';
  furnish();
  settleIn();
}

// ---------------------------------------------------------------- 다른 곳으로 가기: 막을 덮은 사이에 풍경을 바꾼다
function travel(to, then = null) {
  const inside = !!HOMES[to];
  if (G.moving || (inside ? save.view === to : !indoors() && to === place())) return;
  const veil = $('fade');
  G.moving = true;
  G.down = false;
  ui.closeCard();
  ui.haul(null);
  veil.textContent = inside ? HOMES[to].name : PLACES[to].name;
  veil.classList.add('on');
  setTimeout(async () => {
    letGo();
    save.view = inside ? to : '';
    if (!inside && to !== place()) {
      const thaw = look().cold;
      setPlace(to);
      save.place = to;
      if (!skies().includes(env.weather)) { env.setWeather('clear', true); env.snowCover = 0; }      // 눈 오던 곳에서 따뜻한 바다로
      if (thaw && env.weather !== 'snow') env.snowCover = 0;
      cracked.length = marks.length = 0;
      pond.enter();
      G.hush = true;                                          // 새 풍경의 셰이더가 준비될 때까지 막 뒤에서 기다린다
      lake.enter(to);
      await Promise.all([lake.ready(), pond.ready]);
      G.hush = false;
      Object.assign(G, { fish: [], flock: [], suitor: null, fight: null, land: null, gain: null, wait: 0, shake: 0, jump: 9, big: null, float: null, show: null, slap: null, hold: false, passT: rnd(60, 150) });
      ui.boss(null);
      stock();
    }
    G.ai.t = 1.6;
    G.auto = idling();
    go('idle');
    store();
    showView();
    G.moving = false;
    then?.();
    later(() => lake.ready(true), () => warmGiant(lordOf(place()).id));
    setTimeout(() => veil.classList.remove('on'), 350);
  }, 420);
}

// ---------------------------------------------------------------- 누르기 (마우스, 터치, 스페이스)
const wake = () => sound.wake(save.music, save.sound);
function press(aim) {
  wake();
  if (ui.now || G.moving || indoors() || (widget.mini && !widget.handy)) return;
  hands.play = performance.now();
  if (G.auto) { G.auto = false; G.down = false; }                 // 만지는 순간부터 직접 한다
  if (aim) Object.assign(G.aim, aim, { key: false }); else G.aim.key = true;
  G.down = G.pressed = true;
}
function release() { if (G.down) { G.down = false; G.released = true; } }
function pointAt(e) {
  const b = stage.getBoundingClientRect(), [x, z] = unproject(((e.clientX - b.left) / b.width) * VW, ((e.clientY - b.top) / b.height) * VH);
  return { x, z };
}
$('tag').addEventListener('pointerdown', (e) => e.stopPropagation());
$('tag').addEventListener('click', () => { if (!ui.now) ui.dex(roomy.named); });          // 이름을 누르면 도감의 그 쪽이 펴진다
stage.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || hands.woke) return;
  if (!indoors() || ui.now || G.moving) return press(pointAt(e));
  const b = stage.getBoundingClientRect(), hit = roomy.tap(((e.clientX - b.left) / b.width) * VW, ((e.clientY - b.top) / b.height) * VH);
  wake();
  if (hit === 'egg') wakeEgg(); else if (hit === 'food') sound.plop(0.3); else if (hit) sound.tick();
});
addEventListener('pointermove', (e) => { if (G.down && !G.aim.key) Object.assign(G.aim, pointAt(e)); });
addEventListener('pointerup', release);
// 휴대폰은 손을 뗄 때에야 소리를 허락한다
addEventListener('pointerup', () => { const c = sound.amb.ctx; if ((save.sound || save.music) && c && c.state !== 'running') c.resume().catch(() => {}); });
addEventListener('pointercancel', release);
addEventListener('blur', release);
addEventListener('keydown', (e) => {
  if (ui.bornOpen && ['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); return e.repeat ? undefined : ui.closeBorn(); }
  if (e.key === 'Escape' && ui.haulOpen) return ui.haul(null);
  if (e.key === 'Escape' && ui.now) return ui.open(null);
  if ((e.code !== 'Space' && e.key !== 'Enter') || e.target instanceof HTMLButtonElement) return;
  e.preventDefault();
  if (!e.repeat) press();
});
addEventListener('keyup', (e) => { if (e.code === 'Space' || e.key === 'Enter') release(); });
stage.addEventListener('contextmenu', (e) => e.preventDefault());

// ---------------------------------------------------------------- 물고기
/** 그 종류가 좋아하는 깊이의 자리를 하나 고른다 */
function haunt(sp, near = null) {
  let best = { x: 1, z: 0 }, score = Infinity;
  for (let i = 0; i < 26; i++) {
    const x = near ? near.x + rnd(-4, 4) : rnd(-11.6, 11.6), z = near ? near.z + rnd(-3.4, 3.4) : rnd(-9.8, 7.6), d = depthAt(x, z);
    if (d < 0.16) continue;
    const off = Math.max(0, sp.depth[0] - d, d - sp.depth[1]) + Math.random() * 0.12;
    if (off < score) { score = off; best = { x, z }; }
  }
  return best;
}
/** 언 호수의 물고기는 이따금 빛과 바람이 드는 구멍 밑으로 모인다 */
function byHole(f) { const [x, z, r] = HOLES.reduce((a, b) => (Math.hypot(a[0] - f.x, a[1] - f.z) + rnd(0, 5) < Math.hypot(b[0] - f.x, b[1] - f.z) + rnd(0, 5) ? a : b)); return { x: x + rnd(-1, 1) * r, z: z + rnd(-1, 1) * r }; }
function spawn() {
  if (!look().warm && !look().cold && Math.random() < 0.045 && G.fish.filter((f) => f.who?.g && !f.who.gold).length < 2) { const g = wildKoi(place()); G.fish.push(koiSwim(g, rnd(18, 72), { who: { g } })); return; }      // 가끔 야생 비단잉어 (무늬는 없다)
  const sp = pickSpecies(phaseOf(env.hour), env.weather, place());
  G.fish.push(swimmer(sp, rollSize(), haunt(sp)));
}
/** 물고기 한 마리. k 크기 0~1, at 자리 */
function fishOf(sp, k, at, more = {}) {
  return {
    sp, cm: sp.size[0] + (sp.size[1] - sp.size[0]) * k, len: topLength(sp, k), x: at.x, z: at.z, d: (sp.depth[0] + sp.depth[1]) / 2,
    head: rnd(0, 6.28), v: 0, bend: 0, swim: rnd(0, 6), mode: 'swim', goal: haunt(sp, at), t: rnd(2, 6), age: rnd(0, 20), shy: 0, fade: 0, up: false, hidden: false, veil: !!sp.hidden && !save.log[sp.id], ...more,
  };
}
function stock() { for (let i = 0; i < 17; i++) spawn(); for (const f of G.fish) f.fade = 1; for (let n = 1; n <= 8; n++) later(() => mingle(n)); }      // 놓아준 비단잉어는 화면이 뜬 뒤 한 마리씩
stock();

/** 머리를 천천히 돌리며 나아간다. 몸은 도는 쪽으로 휜다. */
function steer(f, tx, tz, speed, dt, agility = 1.8) {
  const want = Math.atan2(tz - f.z, tx - f.x), far = Math.hypot(tx - f.x, tz - f.z), dh = clamp(turnTo(f.head, want), -agility * dt, agility * dt);
  f.head += dh;
  f.bend += (clamp((-dh / Math.max(dt, 1e-4)) * 0.45, -0.9, 0.9) - f.bend) * Math.min(1, dt * 5);
  const face = 0.35 + 0.65 * Math.max(0, Math.cos(turnTo(f.head, want)));
  f.v += (Math.min(speed, far * 1.6) * face - f.v) * Math.min(1, dt * 3);
  const nx = f.x + Math.cos(f.head) * f.v * dt, nz = f.z + Math.sin(f.head) * f.v * dt;
  if (depthAt(nx, nz) > 0.1) { f.x = nx; f.z = nz; } else { f.head += dt * 2.6; f.v *= 0.9; if (f.mode === 'swim') f.goal = { x: 1, z: 0 }; }
  f.swim += dt * (2.5 + f.v * 5);
}
/** 코끝에서 몸 가운데까지 (수면 위 거리) */
const noseX = (f) => (Math.cos(f.head) * f.len) / 2 / UNIT, noseZ = (f) => (Math.sin(f.head) * f.len * SQUASH) / 2 / UNIT / Z_SCALE;

function updateFish(dt) {
  const L = G.lure, inWater = G.state === 'water';
  for (const f of G.fish) {
    f.age += dt;
    f.shy = Math.max(0, f.shy - dt);
    f.fade = clamp(f.fade + (f.leaving ? -dt * 0.5 : dt * 0.6), 0, 1);
    if (f.hooked || f.landed) continue;
    if (f.jump) { stepJump(f, dt); continue; }
    if (f.mode === 'swim') {
      f.up = false;
      if ((f.t -= dt) < 0 || Math.hypot(f.goal.x - f.x, f.goal.z - f.z) < 0.4) {
        f.t = rnd(4, 9);
        f.goal = iced() && Math.random() < 0.3 ? byHole(f) : haunt(f.sp, Math.random() < 0.7 ? f : null);
        if (!f.pet && (f.age > 80 || weightOf(f.sp, phaseOf(env.hour), env.weather) < 0.1)) f.leaving = true;
      }
      steer(f, f.goal.x, f.goal.z, 0.42 + 0.3 * f.sp.power, dt, 1.3);
    } else if (f.mode === 'flee') {
      f.up = false;
      steer(f, f.goal.x, f.goal.z, 4, dt, 6);
      if ((f.t -= dt) < 0) f.mode = 'swim';
    } else if (!inWater) {
      f.mode = 'swim';
      if (G.suitor === f) G.suitor = null;
    } else if (f.mode === 'curious') {
      // 몸길이의 반만큼 떨어진 곳까지만 다가가고, 거기서 고개를 돌려 입을 댄다
      const dx = L.x - f.x, dz = L.z - f.z, d = Math.hypot(dx, dz), a = Math.atan2(dz, dx);
      const near = (f.len / 2 / UNIT) * Math.hypot(Math.cos(a), (Math.sin(a) * SQUASH) / Z_SCALE) + 0.25;
      f.up = d < 1.8;
      f.chase = (f.chase || 0) + dt;
      if (d > near) steer(f, L.x, L.z, 1.7, dt, 3.4);
      else {
        const off = d < 0.2 ? 0 : turnTo(f.head, a);
        f.head += clamp(off, -3.4 * dt, 3.4 * dt);
        f.v = 0;
        f.swim += dt * 4;
        if (Math.abs(off) < 0.5) { f.mode = 'nibble'; f.n = 1 + Math.floor(Math.random() * 2.6); f.t = rnd(0.4, 0.8); }
      }
      if (f.mode === 'curious' && f.chase > 12) { f.mode = 'swim'; f.shy = 6; G.suitor = null; }   // 길이 막히면 그만둔다
    } else {
      // 입질: 코끝을 찌에 대고 있다
      const k = 1 - Math.exp(-dt * 7);
      f.up = true;
      f.v = 0;
      f.bend *= 0.95;
      f.x += (L.x - noseX(f) - f.x) * k;
      f.z += (L.z - noseZ(f) - f.z) * k;
      f.t -= dt;
      f.swim += dt * (f.mode === 'bite' ? 14 : 4);
      if (f.mode === 'nibble') {
        if (f.t < 0) {
          if (f.n-- > 0) { f.t = rnd(0.45, 0.9); L.dip = 0.22; sound.nibble(); lake.ripple(L.x, L.z, 0.45); }
          else { f.mode = 'bite'; f.t = 1.4; f.fresh = 0.18; sound.bite(); splash(L.x, L.z, 0.35); }
        }
      } else {
        f.fresh -= dt;
        if (G.pressed || (G.down && f.fresh < 0)) hook(f);
        else if (f.t < 0) { flee(f); G.suitor = null; }
      }
    }
  }
  G.fish = G.fish.filter((f) => !f.landed && !(f.leaving && f.fade <= 0));
  const tame = G.fish.reduce((n, f) => n + (f.who && !(f.who.gold && f.who.g) ? 1 : 0), 0);
  if (G.fish.length - tame < 17 - (tame >> 1) && Math.random() < dt * 0.7) spawn();
  if ((G.koiT -= dt) < 0) { G.koiT = 15; mingle(); }

  // 가끔 한 마리가 물 위로 뛰어오른다
  if ((G.jump -= dt) < 0) {
    G.jump = rnd(6, 15);
    const list = G.fish.filter((f) => f.mode === 'swim' && f.fade > 0.9 && !f.leaving && !f.sp.shape.eel && !LOW.has(f.sp.id) && (!f.sp.shape.form || f.sp.leap) && depthAt(f.x, f.z) > 0.3 && (!iced() || (f.len < 48 && openAt(f.x, f.z, 0.25))));
    const odds = list.map((f) => (f.sp.leap ? 2.4 : 1));
    let r = Math.random() * odds.reduce((a, b) => a + b, 0);
    const f = list[odds.findIndex((o) => (r -= o) <= 0)];
    if (f && env.cur.storm < 0.5) hop(f);
  }
  // 날치는 한 마리가 날면 곁의 날치들이 잇달아 난다
  for (const q of G.flock) if ((q.t -= dt) < 0 && !q.f.jump && q.f.mode === 'swim') hop(q.f, q.dir);
  if (G.flock.length) G.flock = G.flock.filter((q) => q.t > 0);

  // 홍연어 같은 물고기는 폭포를 거슬러 이 못으로 뛰어오른다
  if (place() === 'valley' && (G.climb -= dt) < 0) { G.climb = rnd(26, 60); if (env.cur.storm < 0.5) climb(); }

  // 찌를 알아보기
  if (inWater && !G.suitor) {
    G.wait += dt;
    const late = G.auto ? 58 : 8, calm = G.auto ? CALM[place()] : 1, reach = G.wait > late ? 30 : 3.3;      // 저절로 낚을 때는 1분에 한 마리쯤으로 느긋하다
    let best = null, bestD = reach;
    for (const f of G.fish) {
      if (f.mode !== 'swim' || f.shy > 0 || f.leaving || f.jump) continue;
      const d = Math.hypot(f.x - L.x, f.z - L.z);
      if (d < bestD && (G.wait > late || Math.random() < calm * dt * (G.st < 2.5 ? 1.2 : 0.7) * (1.15 - f.sp.star * 0.15))) { best = f; bestD = d; }
    }
    if (best) { best.mode = 'curious'; best.chase = 0; G.suitor = best; G.wait = 0; }
  }
}
const CALM = { lake: 0.013, valley: 0.021, beach: 0.016, ice: 0.016 };      // 저절로 낚을 때 물고기가 찌를 알아보는 정도 (직접 낚을 때는 1)
const JUMP = 1, HIGH = 40;   // 뛰어오르는 시간(초)과 높이(px)
/** 뛰어오르는 모양: 걸리는 시간(초), 나아가는 거리, 높이(px). 날치는 날개를 펴고 물 위를 길게 미끄러지고, 쥐가오리는 크고 느리게 솟는다 */
const hopOf = (sp) => (iced() ? { time: 0.95, far: 0.12, high: 30 } : sp.shape.wing === 1 ? { time: 2.3, far: 7, high: 19, glide: true } : sp.id === 'manta' ? { time: 1.4, far: 2.7, high: 36 } : { time: JUMP, far: 2.1, high: HIGH });
const hopUp = (H, k) => (H.glide ? H.high * Math.min(1, Math.sin(k * Math.PI) * 1.9) * (0.9 + 0.1 * Math.sin(k * 15)) : flight(k, H.high));
function hop(f, way = Math.cos(f.head) < 0 ? -1 : 1) {
  const H = hopOf(f.sp), clear = (d) => depthAt(f.x + d * H.far, f.z) > 0.12 && depthAt(f.x + d * H.far * 0.5, f.z) > 0.12, dir = H.glide && !clear(way) ? -way : way;
  if (H.glide && !clear(dir)) return;
  if (iced()) { const [hx, hz] = holeBy(f.x, f.z); f.x = hx; f.z = hz + 0.12; }        // 구멍 한가운데로 솟았다가 도로 떨어진다
  f.jump = { t: 0, dir, x: f.x, z: f.z, H };
  f.hidden = true;
  splash(f.x, f.z, H.glide ? 0.3 : 0.45);
  sound.plop(0.35);
  if (!H.glide || G.flock.length || f.led) return;
  const mates = G.fish.filter((q) => q !== f && q.sp === f.sp && q.mode === 'swim' && !q.jump && q.fade > 0.8 && Math.hypot(q.x - f.x, q.z - f.z) < 7);
  while (mates.length < 3) { const at = { x: f.x - dir * rnd(0.3, 1.6), z: f.z + rnd(-1.6, 1.6) }; if (depthAt(at.x, at.z) < 0.2) break; const q = fishOf(f.sp, rollSize(), at, { fade: 1, age: 40, led: true }); q.head = dir > 0 ? 0 : Math.PI; G.fish.push(q); mates.push(q); }
  G.flock = mates.slice(0, 5).map((q, i) => ({ f: q, dir, t: 0.16 + i * 0.17 + rnd(0, 0.1) }));
}
/** 폭포 아래에서 한 마리가 솟구쳐 턱을 넘어온다 */
function climb(sp = null) {
  if (!sp) {
    const list = SPECIES.filter((s) => s.leap && (s.at || []).includes('valley')).map((s) => [s, weightOf(s, phaseOf(env.hour), env.weather)]);
    let r = Math.random() * list.reduce((a, b) => a + b[1], 0);
    sp = (list.find(([, w]) => (r -= w) <= 0) || list[0])[0];
  }
  const x = rnd(SPILL.x[0] + 0.9, SPILL.x[1] - 0.7), lip = lipAt(x), f = fishOf(sp, rollSize(), { x, z: lip - 2 });
  Object.assign(f, { fade: 1, hidden: true, x: x - 0.8, z: lip - rnd(1.7, 2.4) });
  f.jump = { t: 0, dir: -1, climb: true, from: [x, -2.1, lip + 0.75], to: [f.x, 0, f.z] };
  G.fish.push(f);
}
/** 폭포를 오르는 물고기의 자리 (화면 px). k 0 폭포 아래 ~ 1 못에 떨어짐 */
const climbAt = ({ from: a, to: b }, k) => project(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + 7.2 * k * (1 - k), a[2] + (b[2] - a[2]) * k);
const CLIMB = 1.35;            // 폭포를 넘는 데 걸리는 시간(초)
function stepJump(f, dt) {
  const j = f.jump;
  j.t += dt;
  if (j.climb) {
    const k = Math.min(1, j.t / CLIMB), [px, py] = climbAt(j, k);
    if (k < 0.9) spray.drip(px + f.len * 0.3, py + f.len * 0.2, 5, 14, py + 60, k < 0.45 ? 6 : 2);
    if (k > 0.93 && !j.hit) { j.hit = true; splash(f.x, f.z, 1); sound.plop(0.45); }
    if (k >= 1) { f.jump = null; f.hidden = false; f.head = Math.PI * 1.1; f.v = 1.2; }
    return;
  }
  const H = j.H, T = H.time;
  f.x = j.x + j.dir * H.far * Math.min(1, j.t / T);
  if (depthAt(f.x, f.z) < 0.1) { j.x += j.dir * -0.4; f.x = j.x; }
  const k = Math.min(1, j.t / T), [px, py] = project(f.x, 0, f.z);
  if (k > (H.glide ? 0.95 : 0.8) && !j.hit) { j.hit = true; splash(f.x, f.z, H.glide ? 0.4 : 0.9 * (f.len > 50 ? 1.4 : 1)); sound.plop(H.glide ? 0.25 : 0.5); }
  if (k < (H.glide ? 0.3 : 0.85)) spray.drip(px - j.dir * f.len * 0.25, py - hopUp(H, k), -j.dir * 6, 8, py, k < 0.4 ? (H.glide ? 2 : 4) : 2);
  if (j.t >= T) { f.jump = null; f.hidden = false; f.head = j.dir > 0 ? 0 : Math.PI; f.v = 1; }
}
function flee(f) { f.mode = 'flee'; f.t = 1.5; f.shy = 14; f.goal = haunt(f.sp); f.head += Math.PI * 0.6; }

function hook(f) {
  f.hooked = true;
  f.mode = 'hooked';
  G.suitor = null;
  if (!G.auto) f.sp.koi ? koiAhead(f.sp.genes) : pics.ahead(f.sp.id);      // 카드에 쓸 그림을 미리
  G.fight = { f, stamina: 1, run: true, t: rnd(0.5, 0.9), tension: 0.25, clickT: 0, splashT: 0, sway: rnd(0, 6) };
  G.shake = 0.2;
  if (!G.auto) done('bite');
  splash(f.x, f.z, 0.8);
  sound.drag();
  go('fight');
}
function snap(f) {
  f.hooked = false;
  flee(f);
  G.fight = null;
  sound.snap();
  splash(f.x, f.z, 0.8);
  go('lost');
}

// ---------------------------------------------------------------- 저절로 낚시: 낚시꾼이 알아서 누르고 뗀다
function autoPlay(dt) {
  const a = G.ai, was = G.down;
  a.t -= dt;
  let want = false;
  if (G.state === 'idle') {
    if (a.t < 0) {
      const list = G.fish.filter((f) => f.mode === 'swim' && f.fade > 0.8 && !f.leaving && f.shy <= 0), f = list[Math.floor(Math.random() * list.length)];
      Object.assign(G.aim, lordWaits() ? { x: rnd(-3.6, 2.4), z: rnd(-3, 0.6) } : f ? { x: f.x + rnd(-0.9, 0.9), z: f.z + rnd(-0.9, 0.9) } : { x: rnd(-6, 8), z: rnd(-7, 5) }, { key: false });       // 주인이 기다리면 깊은 곳으로 던진다
      a.hold = 0.7;
      want = true;
    }
  } else if (G.state === 'charge') want = (a.hold -= dt) > 0;
  else if (G.state === 'water') want = G.suitor ? G.suitor.mode === 'bite' && G.suitor.t < 1 : G.st > a.move || (G.st > 2 && lordWaits() && depthAt(G.lure.x, G.lure.z) <= 0.35);      // 오래 소식이 없으면 감아서 다른 데로 던진다
  else if (G.state === 'fight' || G.state === 'duel') want = !G.fight.run && G.fight.tension < 0.75;
  else if (G.state === 'card') want = G.st > (G.hold ? 45 : 5);
  if (G.state === 'fly') a.move = rnd(26, 70);
  if (G.state !== 'idle' && G.state !== 'charge') a.t = rnd(1.4, 3.5);
  G.down = want;
  if (want && !was) G.pressed = true;
  if (!want && was) G.released = true;
}

// ---------------------------------------------------------------- 언 호수: 물의 주인이 밑에서 받으면 금이 가고, 뚫고 나온 자리는 차츰 다시 언다
const marks = [];                                                                  // 금 { x, y, t, dots [[x, y, 짙기]] }
function knock(x, z, power = 1) {
  const [px, py] = project(x, 0, z), dots = [], n = 5 + Math.floor(rnd(0, 4) * power), a0 = rnd(0, 6.283);
  for (let i = 0; i < n; i++) for (let a = a0 + (i / n) * 6.283 + rnd(-0.3, 0.3), r = 0, len = rnd(12, 34) * power, qx = 0, qy = 0; r < len; r += 0.7) { if (Math.random() < 0.09) a += rnd(-0.7, 0.7); qx += Math.cos(a) * 0.7; qy += Math.sin(a) * 0.7 * 0.36; dots.push([Math.round(px + qx), Math.round(py + qy), 1 - (r / len) * 0.75]); }
  marks.push({ t: 0, dots: dots.filter(([dx, dy]) => { const [wx, wz] = unproject(dx, dy); return depthAt(wx, wz) > 0.03; }) });
  if (marks.length > 12) marks.shift();
  spray.frost(px, py, Math.round(16 * power));
  sound.thump();
  sound.ice(power);
  G.shake = Math.max(G.shake, 0.16 * power);
}
const HEAL = 50;                                                                   // 깨진 얼음이 다시 붙는 데 걸리는 시간(초)
function iceStep(dt) {
  for (const c of cracked) c[3] += dt / HEAL;
  while (cracked.length && cracked[0][3] >= 1) cracked.shift();
  for (const m of marks) m.t += dt;
  while (marks.length && marks[0].t > 34) marks.shift();
}
function drawMarks(light) { for (const m of marks) { const k = Math.max(0, 1 - (m.t / 34) ** 2) * (0.5 + 0.5 * light); for (const [x, y, a] of m.dots) { g.fillStyle = `rgba(236,250,255,${(a * k * 0.9).toFixed(2)})`; g.fillRect(x, y, 1, 1); } } }

// ---------------------------------------------------------------- 물의 주인: 그림자, 흔적, 힘겨루기, 솟구침
const present = () => performance.now() - hands.any < 90000;                       // 마지막 순간은 곁에 있을 때 온다
const iga = (w) => ((w.charCodeAt(w.length - 1) - 0xac00) % 28 ? '이' : '가');
const FAR = [[7.4, -1.6], [5, -3], [7.8, 1.8], [3.6, 3.2]], NEAR = [[-4, 0.4], [-2.4, 2.8], [-3.4, -2]], any = (list) => { const [x, z] = list[Math.floor(Math.random() * list.length)]; return { x: x + rnd(-0.8, 0.8), z: z + rnd(-0.6, 0.6) }; };

/** 물의 주인이 나타난다. mode pass 지나간다, stalk 찌로 다가온다 */
function summon(mode, drop = false) {
  const lord = lordOf(place()), side = mode === 'stalk' ? (G.lure.x > 0.5 ? -1 : 1) : Math.random() < 0.5 ? -1 : 1;
  const x = mode === 'stalk' ? clamp(G.lure.x + side * 10.5, -11.5, 11.5) : side * 11.4, z = mode === 'stalk' ? clamp(G.lure.z + rnd(-2.6, 1), -4.6, 2.4) : rnd(-3.6, 0.4);
  const path = mode === 'stalk' ? [] : [{ x: side * 4, z: rnd(-3, 1.8) }, { x: -side * 3.5, z: rnd(-3.2, 1.6) }, { x: -side * 13.5, z: rnd(-3, 0.6) }], to = path[0] || G.lure, a = Math.atan2(to.z - z, to.x - x), [px, py] = project(x, 0, z);
  G.big = { id: lord.id, lord, mode, drop, x, z, a, v: 1, t: 0, phase: rnd(0, 6), fade: 0, rise: 0, path, scareT: 0, wakeT: 1.5, body: createGiant(lord.id, px, py, Math.atan2((Math.sin(a) * Z_SCALE) / SQUASH, Math.cos(a))) };
  if (mode === 'stalk') G.suitor = { mode: 'curious', giant: true };
  sound.deep();
}
function swimBig(B, to, speed, dt, agility) {
  B.a += clamp(turnTo(B.a, Math.atan2(to.z - B.z, to.x - B.x)), -agility * dt, agility * dt);
  B.v += (speed - B.v) * Math.min(1, dt * 1.7);
  B.x = clamp(B.x + Math.cos(B.a) * B.v * dt, -13.5, 13.5);
  B.z = clamp(B.z + Math.sin(B.a) * B.v * dt, B.mode === 'duel' ? -3 : -7.5, B.mode === 'duel' ? 3.9 : 5.4);      // 겨룰 때는 나무 그림자가 비치지 않는 가운데에서
  B.phase += dt * (1.1 + B.v * 1.5);
  B.body.move(...project(B.x, 0, B.z));
}
/** 커다란 몸이 지나가면 작은 물고기들이 흩어진다 */
function scare(B, reach) { for (const f of G.fish) if (f.mode === 'swim' && !f.jump && !f.landed && Math.hypot(f.x - B.x, (f.z - B.z) * 1.3) < reach) { flee(f); f.shy = 6; } }
const tailOf = (B) => { const [px, py] = B.body.at(0.94), [x, z] = unproject(px, py); return { x, z }; };
function leaveBig(B) { B.mode = 'dive'; B.body.lift = false; G.slap = null; if (G.suitor?.giant) G.suitor = null; }

const lordWaits = () => { const S = save.lord[lordOf(place()).id]; return S.found >= TRACES && isDue(S) && (S.hp > TIRED || present()); };
function lordStep(dt) {
  const lord = lordOf(place()), S = save.lord[lord.id];
  let B = G.big;
  if (!B && G.state !== 'triumph' && G.state !== 'duel') {
    lordTime(S, dt);
    const calm = G.state === 'idle' || G.state === 'water';
    if (isDue(S) && !G.float && S.found < TRACES && calm) summon('pass', true);
    else if (isDue(S) && S.found >= TRACES && G.state === 'water' && !G.suitor && G.st > 2.5 && depthAt(G.lure.x, G.lure.z) > 0.35 && (S.hp > TIRED || present())) summon('stalk');
    else if ((G.passT -= dt) < 0 && calm) summon('pass');
    B = G.big;
  }
  if (B) {
    B.t += dt;
    if ((B.scareT -= dt) < 0) { B.scareT = 0.35; scare(B, B.mode === 'duel' ? 3.4 : 2.3); }
    if ((B.wakeT -= dt) < 0 && B.fade > 0.5) { B.wakeT = B.mode === 'duel' ? 0.5 : 1.7; lake.ripple(B.x, B.z, 1.3); }
    if (B.mode === 'pass') {
      B.fade = Math.min(1, B.fade + dt * 0.3);
      swimBig(B, B.path[0], 1.55, dt, 0.45);
      if (Math.hypot(B.path[0].x - B.x, B.path[0].z - B.z) < 1.3 && B.path.length > 1) B.path.shift();
      if (B.path.length === 1 && !B.told) {
        B.told = true;
        if (!S.seen++) ui.toast({ lord: lord.id, title: '커다란 그림자', sub: '방금 그건 뭐였을까요?' });
        if (B.drop) { const [px, py] = B.body.at(0.75), [x, z] = unproject(px, py); const [hx, hz] = iced() ? holeBy(x, z) : [clamp(x, -9, 9), clamp(z, -5, 4)]; G.float = { lord, i: S.found, x: hx, z: hz, t: 0 }; }
      }
      if (B.leave || Math.abs(B.x) > 11 && B.path.length === 1 || B.t > 45) B.mode = 'dive';
    } else if (B.mode === 'stalk' || B.mode === 'taste') stalk(B, dt);
    else if (B.mode === 'dive') {
      swimBig(B, { x: B.x + Math.cos(B.a) * 5, z: B.z + Math.sin(B.a) * 2 }, 1.7, dt, 0.5);
      B.rise = Math.max(0, B.rise - dt * 0.7);
      if (B.rise < 0.25) B.fade -= dt * 0.34;
      if (B.fade <= 0) { G.big = null; G.passT = rnd(230, 460); }
    }
    if (G.big) B.body.pose(...project(B.x, 0, B.z), B.phase, G.t);
  }
  // 흔적: 그림자가 지나간 자리에 떠올라 잠시 떠 있다가 통으로 들어온다
  const T = G.float;
  if (T) {
    T.t += dt;
    if (T.t > 1 && T.t < 9 && Math.random() < dt * 0.9) lake.ripple(T.x, T.z, 0.5);
    if (T.t > 1 && T.t - dt <= 1) { splash(T.x, T.z, 0.4); sound.plop(0.5); }
    if (T.t > 10.2) {
      const i = findTrace(S), [bx, by] = project(PAIL.x, DOCK.y + 0.4, PAIL.z);
      G.float = null;
      G.passT = Math.max(G.passT, rnd(200, 380));
      store();
      sound.caught(1);
      spray.glitter(bx, by, 40);
      if (i >= 0) ui.toast({ trace: [lord.id, i], title: lord.traces[i][0], sub: `${lord.title}이 남긴 흔적`, tag: `${S.found}/${TRACES}` });
      if (S.found === TRACES) setTimeout(() => { ui.toast({ lord: lord.id, clear: true, title: `${lord.title} ${lord.name}`, sub: '드디어 정체가 드러났어요' }); sound.caught(3); }, 2200);
    }
  }
}
/** 찌로 다가와 입을 댄다 */
function stalk(B, dt) {
  const L = G.lure, d = Math.hypot(L.x - B.x, L.z - B.z), S = save.lord[B.id], Q = G.suitor;
  if (G.state !== 'water' || !Q?.giant) { S.wait = Math.max(0, needOf(S) - 90); return leaveBig(B); }
  B.fade = Math.min(1, B.fade + dt * 0.35);
  if (B.mode === 'stalk') {
    B.rise += ((d < 4 ? 0.38 : 0) - B.rise) * Math.min(1, dt * 0.8);
    if (B.t > 45) { S.wait = Math.max(0, needOf(S) - 20); return leaveBig(B); }                       // 너무 오래 걸리면 물러났다가 다시 온다
    if (d > 0.4) { // 찌를 향하지 않았으면 천천히 크게 돌아 맞춘다 (둘레만 맴돌지 않게)
      const off = Math.abs(turnTo(B.a, Math.atan2(L.z - B.z, L.x - B.x)));
      return swimBig(B, L, (d < 2.6 ? 0.9 : 2.2) * (off > 0.5 ? 0.35 : 1), dt, d < 2.6 ? 2 : 1.3);
    }
    B.mode = 'taste';
    B.n = 2;
    B.w = 0.8;
    return;
  }
  B.phase += dt * 1.4;
  B.w -= dt;
  if (Q.mode !== 'bite') {
    if (B.w > 0) return;
    if (B.n-- > 0) { B.w = rnd(0.7, 1.1); L.dip = 0.35; sound.nibble(); sound.thump(); lake.ripple(L.x, L.z, 1.3); return; }
    Object.assign(Q, { mode: 'bite', t: 2.4 });
    sound.bite();
    sound.wave(0.5);
    splash(L.x, L.z, 0.9);
  } else {
    Q.t -= dt;
    if (G.pressed || (G.down && Q.t < 2.1)) startDuel(B, S);
    else if (Q.t < 0) { S.wait = Math.max(0, needOf(S) - 120); leaveBig(B); }
  }
}
function startDuel(B, S) {
  G.suitor = null;
  B.mode = 'duel';
  B.duel = { t: 0, max: G.auto ? rnd(16, 20) : 27, from: S.hp, sure: present(), goal: any(FAR), slapT: 1.2 };
  G.fight = { f: B, stamina: 1, run: true, t: 1.7, tension: 0.25, clickT: 0, splashT: 0, sway: 0 };
  G.shake = 0.4;
  if (iced()) knock(B.x + rnd(-0.8, 0.8), B.z - 0.9, 1.1);
  else { for (let i = 0; i < 3; i++) splash(B.x + rnd(-0.6, 0.6), B.z + rnd(-0.3, 0.3), 1); sound.wave(0.8); }
  sound.drag();
  ui.boss({ name: B.lord.name, title: B.lord.title, hp: S.hp, from: S.hp });
  go('duel');
}
/** 힘겨루기: 감는 동안 기운이 빠지고, 뺀 만큼은 그대로 남는다 */
function duel(B, F, dt) {
  const S = save.lord[B.id], D = B.duel, L = G.lure, weak = 0.55 + 0.45 * (S.hp / 100);
  D.t += dt;
  if (D.sure || present()) D.sure = true;
  if ((F.t -= dt) < 0) {
    F.run = !F.run && Math.random() < 0.85;
    F.t = F.run ? rnd(1.1, 2) : rnd(1.9, 3);
    D.goal = any(F.run ? FAR : NEAR);
    if (F.run) { G.shake = 0.25; sound.drag(); if (iced()) knock(B.x, B.z, 1); else { splash(B.x, B.z, 1.2); sound.wave(0.45); } }
  }
  let hurt = 0;
  if (G.down && !F.run) { hurt = G.auto ? 1.05 : 2.2; F.tension += (0.5 - F.tension) * Math.min(1, dt * 1.4); }
  else if (G.down) { hurt = 0.5; F.tension += dt * 0.6; }
  else { hurt = F.run ? 0.35 : 0; F.tension -= dt * (F.run ? 0.55 : 0.9); }
  F.tension = clamp(F.tension, 0.08, 1);
  S.hp = Math.max(0, S.hp - hurt * dt);
  if (S.hp <= 0 && !D.sure) S.hp = TIRED;
  B.rise += ((F.run ? 0.97 : 0.86) - B.rise) * Math.min(1, dt * 1.5);
  B.fade = Math.min(1, B.fade + dt);
  if (Math.hypot(D.goal.x - B.x, D.goal.z - B.z) < 1.4) D.goal = any(F.run ? FAR : NEAR);
  swimBig(B, D.goal, F.run ? 4.6 * weak : G.down ? 2.2 : 1, dt, F.run ? 1.15 : 0.85);
  L.x = B.x;
  L.z = B.z;
  if ((F.clickT -= dt) < 0) { F.clickT = F.run ? 0.05 : 0.09; if (F.run) sound.drag(); else if (G.down) sound.reel(); }
  if ((F.splashT -= dt) < 0) { F.splashT = F.run ? 0.2 : 0.7; if (F.run) splash(B.x, B.z, 0.7); }
  if ((D.slapT -= dt) < 0 && !G.slap) { // 꼬리가 물 위로 솟았다가 수면을 내리친다
    const q = tailOf(B), [px, py] = project(q.x, 0, q.z);
    D.slapT = rnd(1.5, 3.2) * (F.run ? 0.7 : 1.3);
    if (iced()) { if (depthAt(q.x, q.z) > 0.2) knock(q.x, q.z, F.run ? 0.9 : 0.6); }                   // 얼음 밑에서는 꼬리로 얼음을 받는다
    else if (px > 90 && px < 550 && depthAt(q.x, q.z) > 0.2) { G.slap = { id: B.id, t: 0, x: px, y: py, dir: Math.cos(B.a) > 0 ? 1 : -1, high: F.run ? 1 : 0.7 }; splash(q.x, q.z, 0.8); sound.thump(); }
  }
  ui.boss({ name: B.lord.name, title: B.lord.title, hp: S.hp, from: D.from });
  if (S.hp <= 0) { // 마침내 힘이 다했다
    G.fight = null;
    leaveBig(B);
    ui.boss(null);
    G.show = { id: B.id, t: 0, replay: false, dir: B.x > 0 ? -1 : 1 };
    G.down = false;
    return go('triumph');
  }
  if (F.tension < 1 && D.t < D.max) return;
  const spent = Math.max(1, Math.round(D.from - S.hp)), tired = S.hp <= TIRED, q = tailOf(B);
  S.wait = 0;
  G.fight = null;
  sound.snap();
  sound.wave(0.7);
  splash(q.x, q.z, 1.3);
  splash(B.x, B.z, 1);
  leaveBig(B);
  ui.boss(null);
  store();
  ui.toast({ lord: B.id, clear: true, title: tired ? `${B.lord.name}${iga(B.lord.name)} 거의 지쳤어요` : `${B.lord.name}의 기운을 ${spent} 뺐어요`, sub: tired ? '곁에 있으면 곧 다시 올라와요' : `줄을 끊고 달아났어요 · 남은 기운 ${Math.ceil(S.hp)}` });
  go('lost');
}
const SLAP = 1.25;
const slapUp = (T) => { const k = clamp(T.t / SLAP, 0, 1); return k < 0.55 ? Math.sin((k / 0.55) * 1.57) : Math.max(0, Math.cos(((k - 0.55) / 0.45) * 1.57)) ** 0.7; };
/** 물 위로 솟은 꼬리: 솟았다가 내리치며 크게 튄다 */
function slapStep(dt) {
  const T = G.slap;
  if (!T) return;
  const was = T.t, up = slapUp(T), body = G.big?.body;
  T.t += dt;
  if (body) { body.lift = T.t < SLAP; [T.x, T.y] = body.at(0.86); }
  if (T.t >= SLAP) { G.slap = null; return; }
  if (was < SLAP * 0.86 && T.t >= SLAP * 0.86) { for (let i = 0; i < 3; i++) spray.splash(T.x + rnd(-14, 14), T.y + rnd(-3, 3), T.high * rnd(0.8, 1.2)); const [x, z] = unproject(T.x, T.y); lake.splash(x, z, 1.2); G.shake = Math.max(G.shake, 0.2); sound.wave(0.45); }
  if (Math.random() < dt * 34) spray.drip(T.x + rnd(-14, 14), T.y - rnd(10, 60) * up * T.high, 0, 4, T.y, 2);
}
function drawSlap() {
  const T = G.slap, f = T && leapFrame(T.id, LEAPS - 1);
  if (!f) return;
  const root = T.dir > 0 ? f.x - f.tail : f.tail - f.x, up = slapUp(T);                        // 꼬리 끝이 그 자리에 오도록
  sprite(f, T.x + root, T.y + f.y - 74 * up * T.high, T.dir, T.y);
}
const SINK = 1.4, SOAR = 2.7, SETTLE = 1.5;
/** 솟구치는 동안의 자리: 떠오를 때 빠르고 꼭대기에서 느리다. [x, y, 기울기(도)] */
function soar(q) {
  const k = q + (0.42 * Math.sin(q * Math.PI * 2)) / (Math.PI * 2), D = G.show.dir, y0 = project(0, 0, -0.4)[1], h = Math.sin(k * Math.PI) * 268 - 118;
  return [320 + D * (k - 0.5) * 236, y0 - h, (Math.atan2(Math.cos(k * Math.PI) * Math.PI * 268, 236) * 180) / Math.PI, y0];
}
function triumph(dt) {
  const W = G.show, was = W.t;
  W.t += dt;
  const at = (k) => was < k && W.t >= k, [x, y, , sea] = soar(clamp((W.t - SINK) / SOAR, 0, 1)), burst = (px, power, n) => { if (iced()) { const [wx, wz] = unproject(px, sea); cracked.push([wx, wz, 2.7, 0]); knock(wx, wz, 2.2); spray.shards(px, sea, 90); } for (let i = 0; i < n; i++) spray.splash(px + rnd(-34, 34), sea + rnd(-5, 6), power * rnd(0.7, 1.1)); for (let i = 0; i < 4; i++) { const [wx, wz] = unproject(px + rnd(-40, 40), sea + rnd(-6, 6)); lake.splash(wx, wz, 1.3); } G.shake = 0.5; sound.wave(1); };
  if (W.t < SINK && iced()) for (const [k, p] of [[0.2, 0.7], [0.65, 1.1], [1.05, 1.6]]) if (at(k)) { const [wx, wz] = unproject(soar(0.05)[0] + rnd(-16, 16), sea + rnd(-4, 4)); knock(wx, wz, p); }      // 솟구치기 전에 얼음을 들이받는다
  if (W.t < SINK) { if (Math.random() < dt * 26) spray.bubbles(soar(0.03)[0] + rnd(-26, 26), sea + rnd(-8, 8), 3); if (at(0.5)) sound.deep(); }
  if (at(SINK + 0.12)) burst(soar(0.05)[0], 1.5, 5);
  const q = (W.t - SINK) / SOAR;
  if (q > 0.1 && q < 0.95) for (let n = dt * 90; n > 0; n--) if (Math.random() < n) spray.drip(x + rnd(-95, 95), y + rnd(-20, 34), 0, 6, sea, 1);
  if (at(SINK + SOAR * 0.42)) { spray.glitter(x, y, 90); if (!W.replay) sound.caught(4); }
  if (at(SINK + SOAR * 0.86)) burst(soar(0.94)[0], 1.7, 6);
  if (W.t < SINK + SOAR + SETTLE) return;
  G.show = null;
  G.big = null;
  G.passT = rnd(230, 460);
  if (W.replay) { G.auto = idling(); G.ai.t = 1.5; return go('idle'); }
  const lord = lordById[W.id], got = winLord(save, lord);
  jot(save, [lord.id, got.cm, Date.now(), place(), '', got.first ? 1 : 0]);
  store();
  furnish();
  sound.coin(true);
  sound.meow();
  G.gain = { n: 5, t: 0 };
  if (G.auto) { // 저절로 낚는 동안에는 이것도 구석에 작게. 어탁은 수첩에 남는다
    ui.toast({ lord: lord.id, clear: true, title: `${lord.title} ${lord.name}`, sub: `${got.cm.toFixed(1)}cm · 어탁을 수첩에 담았어요`, coins: got.coins, hot: true, tag: got.first ? '잡았다!' : got.isBest ? '최고!' : '' });
    if (got.first) got.lines.slice(0, -1).forEach((s, i) => setTimeout(() => ui.toast({ lord: lord.id, clear: true, title: `${lord.name}의 선물`, sub: s, hot: true }), 1600 * (i + 1)));
    G.ai.t = 3;
    return go('idle');
  }
  G.hold = true;
  ui.trophy(lord, save.lord[lord.id], got);
  go('card');
}
/** 하던 낚시를 놓는다: 걸린 물고기는 헤엄쳐 가고, 겨루던 주인은 깊은 곳으로 돌아간다 */
function letGo() {
  const F = G.fight, S = G.big && save.lord[G.big.id];
  if (F && F.f.hooked) Object.assign(F.f, { hooked: false, mode: 'swim', shy: 8 });
  if (S && G.big.mode !== 'pass' && G.big.mode !== 'dive') S.wait = Math.max(0, needOf(S) - 120);
  Object.assign(G, { fight: null, suitor: null, big: null, slap: null, show: null, land: null, hold: false, down: false });
  for (const f of G.fish) if (f.mode === 'curious' || f.mode === 'nibble' || f.mode === 'bite') f.mode = 'swim';
  ui.boss(null);
}
/** 수첩에서 다시 보기 */
function encore(id) { letGo(); G.float = null; ui.closeCard(); G.show = { id, t: 0, replay: true, dir: Math.random() < 0.5 ? -1 : 1 }; hands.any = performance.now(); go('triumph'); }
const stagePic = document.createElement('canvas');
stagePic.width = stagePic.height = 420;
function drawTriumph() {
  const W = G.show, q = W ? (W.t - SINK) / SOAR : -1;
  if (q < 0 || q > 1) return;
  const [x, y, deg, sea] = soar(q), at = [68, 46, 22, -4, -30, -54, -72], i = at.reduce((b, d, k) => (Math.abs(d - deg) < Math.abs(at[b] - deg) ? k : b), 0), f = leapFrame(W.id, Math.min(LEAPS - 1, i));
  if (f) sprite(f, x, y, W.dir, sea);
}
/** 거대한 그림 한 장을 물 위에 놓는다. sea 아래는 물에 잠겨 보이지 않는다 */
function sprite(f, x, y, dir, sea) {
  const k = stagePic.getContext('2d', { willReadFrequently: true }), top = Math.round(y) - f.y, h = Math.min(f.h, Math.round(sea) - top), left = Math.round(x) - (dir > 0 ? f.x : f.w - f.x);
  if (h <= 0) return;
  k.clearRect(0, 0, 420, 420);
  k.save();
  if (dir < 0) { k.translate(f.w, 0); k.scale(-1, 1); }
  k.drawImage(f.im, 0, 0);
  k.restore();
  const dark = 0.52 * env.night + 0.12 * env.cur.clouds;                       // 밤에는 밤빛으로 물든다
  if (dark > 0.02) { k.globalCompositeOperation = 'source-atop'; k.fillStyle = `rgba(14,26,60,${dark})`; k.fillRect(0, 0, f.w, f.h); k.globalCompositeOperation = 'source-over'; }
  g.drawImage(stagePic, 0, 0, f.w, h, left, top, f.w, h);
  if (h < f.h) { const row = k.getImageData(0, h - 1, f.w, 1).data; for (let n = 0; n < f.w; n++) if (row[n * 4 + 3]) for (let m = 0; m < 4; m++) dot(left + n + Math.random() * 10 - 5, sea - 3 + Math.random() * 7, Math.random() < 0.65 ? '#ffffff' : '#b9e6ea'); }
}
/** 물에 떠오른 흔적 */
function drawFloat(r) {
  const T = G.float;
  if (!T || T.t < 1) return;
  const pic = ui.trace(T.lord.id, T.i);
  if (!pic) return;
  const [x, y] = project(T.x, 0, T.z), k = clamp((T.t - 9.3) / 0.9, 0, 1), up = smooth01((T.t - 1) / 0.7);
  if (k <= 0) {
    const w = 20, h = Math.round(15 * up + Math.sin(G.t * 2.1) * 1);
    g.fillStyle = 'rgba(10,34,44,.3)'; g.fillRect(Math.round(x) - 8, Math.round(y) + 1, 16, 2);
    g.drawImage(pic, 0, 0, 30, h * 1.5, Math.round(x) - w / 2, Math.round(y) - h, w, h);
    g.fillStyle = 'rgba(232,248,246,.8)'; for (let i = 0; i < 7; i++) g.fillRect(Math.round(x + Math.sin(G.t * 1.7 + i * 2.1) * 10), Math.round(y + Math.cos(G.t * 1.3 + i) * 1.4), 2, 1);
    if (Math.sin(G.t * 3) > 0.4) for (const [a, b] of [[-9, -14], [10, -9], [3, -19]]) { g.fillStyle = '#fff3b8'; g.fillRect(Math.round(x + a), Math.round(y + b), 1, 1); }
  } else { const [bx, by] = project(PAIL.x, DOCK.y + 0.3, PAIL.z), px = x + (bx - x) * k, py = y - 8 + (by - y + 8) * k - flight(k, 60); pxCurve(r.tx, r.ty, (r.tx + px) / 2, (r.ty + py) / 2, px, py - 6, 'rgba(240,246,238,.6)'); g.drawImage(pic, Math.round(px) - 10, Math.round(py) - 10, 20, 20); }
}
const smooth01 = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- 놀이 진행
/** 비단잉어나 금붕어를 낚았을 때: 놓아준 아이면 다시 놓아주고, 야생이면 집으로 데려온다. 야생 금붕어는 도감의 금붕어로도 적는다 */
function tameCatch(who, cm) {
  const gold = !!who.gold, K = gold ? save.gold : save.koi, rec = gold && !who.i ? record(save, byId.goldfish, cm) : null, got = catchKoi(save, who, cm, K, rec ? 0 : 2), k = got.koi, inn = gold ? '작은 어항' : '마당 연못';
  if (rec) save.diary[0][6] = k.g; else jot(save, [gold ? 'goldfish' : 'koi', cm, Date.now(), place(), '', got.isNew ? 1 : 0, k.g]);
  if (k.i) rest[tagOf(K, k.i)] = G.t + 90;
  furnish();
  return { ...got, crown: rec?.crown || '', isBest: !!rec?.isBest, coins: got.coins + (rec?.coins || 0), rare: (kindById[kindOf(k.g)]?.star || 0) > 3, line: got.again ? `호수에 놓아준 아이예요${got.up >= 0.1 ? ` · ${got.up.toFixed(1)}cm 자랐어요` : ''}` : { none: `${inn}이 있으면 데려올 수 있어요`, same: '같은 색이 여섯 마리나 있어서 보내 주었어요', full: '보관함까지 가득 차서 보내 주었어요', box: '보관함에 넣어 두었어요', '': `${inn}으로 데려왔어요` }[got.why], tag: got.isNew ? '새 무늬!' : got.again ? '다시 만났어요' : '' };
}
const ROD = 1.75;
/** 낚싯대의 손, 가운데, 끝 (화면 px) */
function rodPx() {
  const [hx, hy, hz] = lake.hand(), a = (G.rod * Math.PI) / 180, cy = Math.cos(lake.yaw), sy = -Math.sin(lake.yaw);
  const at = (k) => project(hx + Math.cos(a) * ROD * k * cy, hy + Math.sin(a) * ROD * k, hz + Math.cos(a) * ROD * k * sy);
  const h = at(0), m = at(0.6), t = at(1);
  return { hx: h[0], hy: h[1], mx: m[0], my: m[1], tx: t[0] + G.bend * 5 * Math.sign(cy || 1), ty: t[1] + G.bend * 15 };
}
const flight = (k, lift) => Math.sin(k * Math.PI) * lift;

function step(dt) {
  G.t += dt;
  G.st += dt;
  if (G.auto) autoPlay(dt);
  const L = G.lure;
  let rod = 55, arm = 0.25, lean = 0, bend = 0.05, look = 0, face = { x: 1, z: 0.3 };
  L.dip = Math.max(0, (L.dip || 0) - dt);

  switch (G.state) {
    case 'idle':
      if (G.pressed) go('charge');
      break;
    case 'charge': {
      if (G.aim.key) { // 키보드: 누르고 있는 동안 표시가 연못을 천천히 훑는다
        const q = G.st * 0.9;
        Object.assign(G.aim, { x: 0.6 + Math.sin(q - 1.2) * 9, z: -1 + Math.sin(q * 1.7) * 6 });
      }
      G.to = reachable(G.aim.x, G.aim.z);
      face = G.to;
      const pull = clamp(G.st / 0.35, 0, 1);
      rod = 60 + pull * 58;
      arm = 0.4 + pull;
      lean = pull * 0.8;
      if (!G.down && G.st > 0.22) { G.from = null; sound.cast(); go('fly'); }
      break;
    }
    case 'fly': {
      face = G.to;
      rod = 24;
      arm = -0.05;
      lean = -0.8;
      look = 1;
      const time = 0.45 + fromDock(G.to) * 0.032, k = clamp((G.st - 0.13) / time, 0, 1);
      if (G.st > 0.13 && !G.from) { const r = rodPx(); G.from = [r.tx, r.ty]; }
      L.k = k;
      if (k >= 1) {
        Object.assign(L, { x: G.to.x, z: G.to.z, up: 0, hole: iced() ? [G.to.x, G.to.z] : null });
        splash(L.x, L.z, 0.5);
        sound.plop();
        if (!G.auto) done('aim');
        G.wait = 0;
        G.pressed = false;
        go('water');
      }
      break;
    }
    case 'water': {
      face = L;
      rod = 34 + (G.down ? 8 : 0);
      bend = G.down ? 0.2 : 0.05;
      arm = 0.05;
      look = 0.7;
      const busy = G.suitor && (G.suitor.mode === 'nibble' || G.suitor.mode === 'bite');
      if (busy) { look = 1; bend = G.suitor.mode === 'bite' ? 0.6 : 0.15; }
      else if (G.down && G.st > 0.25) {
        const d = fromDock(L) || 1, v = 2.5 * dt;
        if (iced()) { if ((L.up = (L.up || 0) + dt) > 0.45) { L.up = 0; splash(L.x, L.z, 0.35); sound.plop(0.4); G.suitor = null; go('idle'); break; } }      // 얼음 위로는 끌 수 없으니 구멍에서 들어 올린다
        else { L.x += ((DOCK.x - L.x) / d) * v; L.z += ((DOCK.z - L.z) / d) * v; }
        if ((G.reelT -= dt) < 0) { G.reelT = 0.09; sound.reel(); if (Math.random() < 0.25) lake.ripple(L.x, L.z, 0.35); }
      }
      if (fromDock(L) < 1.15 && !busy) { G.suitor = null; go('idle'); }
      break;
    }
    case 'fight': {
      const F = G.fight, f = F.f, p = f.sp.power, run = F.run;
      F.t -= dt;
      if (F.t < 0) {
        F.run = !run && Math.random() < 0.4 + 0.6 * F.stamina;
        F.t = F.run ? rnd(0.7, 1.3) * (0.6 + 0.4 * p) * (0.55 + 0.45 * F.stamina) : rnd(1.3, 2.3);
        if (F.run) { G.shake = 0.14; F.sway = rnd(-1, 1); splash(f.x, f.z, 0.7); }
      }
      const H = L.hole, dx = (H ? H[0] : DOCK.x + 0.3) - f.x, dz = (H ? H[1] : DOCK.z - 0.1) - f.z, d = Math.hypot(dx, dz) || 1, home = Math.atan2(dz, dx);        // 언 호수에서는 드리운 구멍으로 끌어올린다
      if (H && d < 0.6 && F.stamina > 0.42 && !run) { F.run = true; F.t = rnd(0.7, 1.2); F.sway = rnd(-1.4, 1.4); splash(f.x, f.z, 0.5); lake.ripple(H[0], H[1], 0.6); }        // 구멍 앞까지 왔다가도 힘이 남아 있으면 다시 달아난다
      let v = 0, dir = home;
      if (G.down && !run) { v = 3.2 / (0.6 + 0.4 * p); F.tension += (0.42 - F.tension) * Math.min(1, dt * 1.6); F.stamina -= (dt * 0.13) / p; }
      else if (G.down) { v = 0.6; dir = home + Math.PI; F.tension += dt * (0.5 + 0.32 * p) * (G.st < 1.2 ? 0.3 : 1); F.stamina -= dt * 0.2; }
      else if (run) { v = 1.7 * p * (0.5 + 0.5 * F.stamina); dir = home + Math.PI + F.sway + Math.sin(G.t * 4) * 0.5; F.tension -= dt * 0.75; F.stamina -= dt * 0.12; }
      else { v = 0.3; dir = home + Math.PI; F.tension -= dt * 1.1; }
      F.tension = clamp(F.tension, 0.08, 1);
      F.stamina = Math.max(0, F.stamina);
      const nx = f.x + Math.cos(dir) * v * dt, nz = f.z + Math.sin(dir) * v * dt;
      if (depthAt(nx, nz) > 0.1 || height(nx, nz) < height(f.x, f.z) || (G.down && !run)) { f.x = nx; f.z = nz; }
      const want = run || (H && !G.down) ? dir : home, dh = clamp(turnTo(f.head, want), -dt * 9, dt * 9);
      f.head += dh + (run ? Math.sin(G.t * 24) * 0.09 : Math.sin(G.t * 9) * 0.02);
      f.bend = Math.sin(G.t * (run ? 17 : 7)) * (run ? 0.8 : 0.3);
      f.swim += dt * (run ? 20 : 8);
      f.up = true;
      L.x = f.x + noseX(f);
      L.z = f.z + noseZ(f);
      if ((F.clickT -= dt) < 0) { F.clickT = run ? 0.05 : 0.09; if (run) sound.drag(); else if (G.down) sound.reel(); }
      if ((F.splashT -= dt) < 0) { F.splashT = run ? 0.28 : 0.6; if (run) splash(f.x, f.z, 0.45); else lake.ripple(f.x, f.z, 0.8); }
      face = f;
      rod = 50 + (G.down ? 12 : 0);
      bend = 0.35 + F.tension * 0.8 + (run ? Math.sin(G.t * 34) * 0.06 : 0);
      arm = 0.25 + F.tension * 0.3;
      lean = 0.35 + F.tension * 0.9;
      look = 1;
      if (F.tension >= 1) snap(f);
      else if (H ? d < 0.6 && F.stamina <= 0.42 : d < 1.35) {
        f.landed = true;
        G.fight = null;
        splash(f.x, f.z, 1);
        sound.plop(1.4);
        if (!G.auto) done('fight');
        G.land = { sp: f.sp, who: f.who, veil: f.veil, cm: f.cm, at: project(f.x, 0, f.z), len: Math.round(f.len * 1.05) };
        go('land');
      }
      break;
    }
    case 'land':
      rod = 68;
      bend = 0.15;
      arm = 0.6;
      look = 1;
      G.happy = clamp(G.st * 2, 0, 1);
      if (G.st < 0.8) { const k = G.st / 0.8, [bx, by] = project(PAIL.x, DOCK.y + 0.2, PAIL.z), [ax, ay] = G.land.at; spray.drip(ax + (bx - ax) * k, ay + (by - ay) * k - flight(k, 40), 10, 5, ay + (by - ay) * k + 4, 5); }
      if (G.st > 0.95) {
        const { sp, cm, who } = G.land, got = who ? tameCatch(who, cm) : record(save, sp, cm);
        store();
        veils();
        { const [bx, by] = project(DOCK.x - 0.6, DOCK.y + 0.9, DOCK.z); spray.glitter(bx, by, 50 + sp.star * 35 + (got.crown ? 60 : 0)); }
        G.gain = { n: got.coins, t: 0 };
        sound.caught(sp.star);
        sound.coin();
        sound.meow();
        if (!G.auto && !widget.mini) { ui.card(sp, cm, got); go('card'); }
        else { ui.toast({ ...(who ? { koi: sp.genes } : { fish: sp.id }), title: sp.name, sub: `${cm.toFixed(1)}cm`, coins: got.coins, crown: got.crown, grade: who ? 0 : gradeOf(sp), hot: got.isNew || got.crown || got.rare, tag: got.tag || (got.isNew ? (sp.hidden ? '히든!' : '처음!') : got.isBest ? '최고!' : '') }); G.land = null; G.ai.t = rnd(2, 4.5); go('idle'); }    // 저절로 낚은 것은 무엇이든 구석에 작게
      }
      break;
    case 'card':
      G.happy = Math.max(0, 1 - G.st * 0.5);
      rod = 60;
      if (G.pressed && G.st > (G.hold ? 1.2 : 0.4)) { ui.closeCard(); G.land = null; G.hold = false; G.ai.t = 1.4; go('idle'); }
      break;
    case 'duel': {
      const B = G.big, F = G.fight, run = F.run;
      face = B;
      rod = 46 + (G.down ? 10 : 0);
      bend = 0.75 + F.tension * 0.7 + (run ? Math.sin(G.t * 34) * 0.1 : 0);
      arm = 0.45 + F.tension * 0.3;
      lean = 0.7 + F.tension;
      look = 1;
      duel(B, F, dt);
      break;
    }
    case 'triumph':
      rod = 68;
      arm = 0.6;
      look = 1;
      G.happy = clamp((G.st - 2) * 2, 0, 1);
      triumph(dt);
      break;
    case 'lost':
      rod = 60;
      bend = -0.1 * Math.max(0, 1 - G.st * 2);
      if (G.st > 1.1) go('idle');
      break;
  }

  lordStep(dt);
  slapStep(dt);
  if (iced()) iceStep(dt);
  updateFish(dt);
  const ease = (r) => 1 - Math.exp(-dt * r);
  G.rod += (rod - G.rod) * ease(G.state === 'fly' ? 26 : 9);
  G.bend += (bend - G.bend) * ease(12);
  G.shake = Math.max(0, G.shake - dt);
  if (lake.sights.near) look = 1;                                 // 새가 앉으면 고양이가 올려다본다
  const free = G.state === 'idle' || G.state === 'triumph' || G.state === 'land' || G.state === 'card' || G.state === 'lost';
  const yaw = free ? 0.12 : -Math.atan2(face.z - DOCK.z, face.x - DOCK.x);
  lake.pose({ arm, lean, look, yaw, happy: G.state === 'land' || G.state === 'card' || G.state === 'triumph' ? G.happy : 0, back: lake.sights.near });

  // 날씨는 가끔 저절로 바뀐다
  if ((G.skyT -= dt) < 0) {
    const r = Math.random();
    const next = r < 0.46 ? 'clear' : r < 0.64 ? 'cloudy' : r < 0.82 ? 'rain' : r < 0.91 ? 'snow' : 'fog';
    lake.changeSky(skies().includes(next) ? next : 'clear');
    G.skyT = rnd(110, 200);
  }
  lake.update(dt);
  lake.sights.update(dt, (id) => !!save.sights[id], (id, f) => { G.shot = [id, f]; });
  if (lake.sights.gust) spray.gust(lake.sights.gust, dt);
  spray.update(dt, env, lake.wind);
  if (G.fight?.run && Math.random() < dt * 40) { const [px, py] = project(G.fight.f.x, 0, G.fight.f.z); spray.drip(px, py - 1, 0, -38, py, 3); }
  sound.update(dt, env);
  G.pressed = G.released = false;
}

// ---------------------------------------------------------------- 낚싯대, 줄, 표시 그리기
const dot = (x, y, c, s = 1) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), s, s); };
function pxLine(x0, y0, x1, y1, c, s = 1) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
  g.fillStyle = c;
  for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), s, s);
}
/** 겹치지 않게 점을 모아 한 번에 칠한다 (비치는 줄이 얼룩지지 않는다) */
function pxCurve(x0, y0, cx, cy, x1, y1, c) {
  const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.3) + 8, seen = new Set();
  g.fillStyle = c;
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t, x = Math.round(u * u * x0 + 2 * u * t * cx + t * t * x1), y = Math.round(u * u * y0 + 2 * u * t * cy + t * t * y1), k = y * 1000 + x;
    if (!seen.has(k)) { seen.add(k); g.fillRect(x, y, 1, 1); }
  }
}
const rgb = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
/** 뛰어오르는 그림의 바탕: 도감에 쓰는 세밀한 그림. 아직 못 받았으면 null */
function bodyArt(sp) {
  if (!pics.ready) return null;
  if (sp.koi) { const c = koiPlain(sp.genes, 'mini'), [w, h, , , ex, ey] = artOf(sp.genes, 'mini'); return c && [c, w, h, ex, ey]; }
  const [w, h, , ex, ey] = FISH[sp.id].small, im = fishImage(sp.id, 'small');
  return im.complete && im.naturalWidth ? [im, w, h, ex, ey] : null;
}
/** 공중의 물고기. 자세마다 점을 새로 찍고, sea 를 주면 수면 아래는 그리지 않는다. */
const poses = new Map(), SHADE = '#10242e';      // SHADE: 아직 정체를 모르는 히든 물고기
function leap(sp, len, x, y, angle, flex, wag, flip, sea = null, flat = null) {
  const a = Math.round(angle * 8) / 8, b = Math.round(flex * 4) / 4, w = Math.round(wag * 2) / 2, art = bodyArt(sp), key = [sp.id, len, a, b, w, flip, flat, !art].join();
  let pic = poses.get(key);
  if (!pic) {
    if (!art && sp.shape.form) return;                                            // 그림을 아직 받지 못했다
    if (poses.size > 80) poses.clear();
    poses.set(key, (pic = art ? artSprite(art, len, { angle: a, flex: b, wag: w * 0.8, flip, flat }) : fishSprite(sp, len, { angle: a, flex: b, wag: w, flip, flat })));
  }
  const px = Math.round(x) - pic.cx, py = Math.round(y) - pic.cy, h = sea === null ? pic.height : Math.min(pic.height, Math.round(sea) - py);
  if (h <= 0) return;
  g.drawImage(pic, 0, 0, pic.width, h, px, py, pic.width, h);
  if (h < pic.height) { // 몸이 수면을 가르는 곳에 흰 거품
    const row = pic.getContext('2d').getImageData(0, h - 1, pic.width, 1).data;
    for (let i = 0; i < pic.width; i++) if (row[i * 4 + 3]) for (let n = 0; n < 3; n++) dot(px + i + Math.random() * 6 - 3, py + h - 2 + Math.random() * 4, Math.random() < 0.6 ? '#ffffff' : '#b9e6ea');
  }
}

function drawOver() {
  g.clearRect(0, 0, VW, VH);
  const L = G.lure, light = 0.45 + 0.55 * env.daylight, r = rodPx();
  if (marks.length) drawMarks(light);
  // 뛰어오른 물고기
  for (const f of G.fish) if (f.jump?.climb) {
    const k = clamp(f.jump.t / CLIMB, 0, 1), [x, y] = climbAt(f.jump, k);
    leap(f.sp, Math.round(f.len), x, y, -1.15 + k * 1.9, 0.9 * Math.sin(k * 12), Math.sin(k * 26) * 0.9, true, k > 0.7 ? project(f.x, 0, f.z)[1] + 1 : null, f.veil ? SHADE : null);
  } else if (f.jump) {
    const H = f.jump.H, k = clamp(f.jump.t / H.time, 0, 1), [x, y] = project(f.x, 0, f.z);
    leap(f.sp, Math.round(f.len * (H.glide ? 1.15 : 1)), x, y + f.len * 0.3 * Math.abs(k * 2 - 1) ** 3 * (H.glide ? 0.3 : 1) - hopUp(H, k), H.glide ? (k - 0.5) ** 3 * 4 : (k - 0.5) * 2.1, H.glide ? 0 : 0.9 * Math.sin(k * 9), Math.sin(k * 16) * 0.8, f.jump.dir < 0, y + 1, f.veil ? SHADE : null);
    if (H.glide && k > 0.1 && k < 0.92) { g.fillStyle = 'rgba(8,60,90,.28)'; g.fillRect(Math.round(x - f.len * 0.3), Math.round(y), Math.round(f.len * 0.6), 1); }      // 물에 비친 그림자
  }
  lake.sights.over(g);
  drawSlap();
  drawTriumph();
  spray.draw(g, env);
  drawFloat(r);
  // 던질 자리
  if (G.state === 'charge') {
    const [x, y] = project(G.to.x, 0, G.to.z), w = 7 + Math.sin(G.t * 10) * 1.2;
    for (let a = 0; a < 22; a++) { const q = (a / 22) * Math.PI * 2; dot(x + Math.cos(q) * w, y + Math.sin(q) * w * 0.42, '#fff3c4'); }
    const n = Math.max(5, Math.round(Math.hypot(x - r.tx, y - r.ty) / 16));
    for (let i = 1; i < n; i++) { const k = i / n; dot(r.tx + (x - r.tx) * k, r.ty + (y - r.ty) * k - flight(k, 26), 'rgba(255,243,196,.65)'); }
  }
  // 찌의 화면 자리
  let lx = r.tx + Math.sin(G.t * 1.3) * 2, ly = r.ty + 11, out = false;
  if (G.state === 'fly' && G.from) { const [x, y] = project(G.to.x, 0, G.to.z); lx = G.from[0] + (x - G.from[0]) * L.k; ly = G.from[1] + (y - G.from[1]) * L.k - flight(L.k, 26); out = true; }
  else if (G.state === 'water' || G.state === 'fight' || G.state === 'duel') { [lx, ly] = project(L.x, 0, L.z); out = true; if (G.state === 'water') ly += Math.sin(G.t * 2.2) * 0.6; }
  // 줄: 팽팽할수록 붉어진다
  const T = G.fight ? G.fight.tension : 0, calm = `rgba(240,246,238,${0.3 + 0.35 * light})`;
  if (out && G.fight && L.hole) { // 얼음 밑의 줄은 흐릿하게 비친다
    const [hx, hy] = project(L.hole[0], 0, L.hole[1]);
    pxCurve(hx, hy + 1, (hx + lx) / 2, (hy + ly) / 2 + 2, lx, ly, `rgba(214,244,250,${0.22 + 0.2 * light})`);
    [lx, ly] = [hx, hy + 1];
  }
  if (out) {
    const taut = G.fight ? 1 : G.down ? 0.75 : 0, c = T > 0.45 ? rgb([255, 226, 130], [255, 70, 50], clamp((T - 0.45) / 0.45, 0, 1)) : calm;
    pxCurve(r.tx, r.ty, (r.tx + lx) / 2 + (T > 0.6 ? Math.sin(G.t * 60) * 1.2 : 0), (r.ty + ly) / 2 + (1 - taut) * (G.state === 'fly' ? -5 : 13), lx, ly - (G.fight ? 0 : 3), c);
  } else pxCurve(r.tx, r.ty, r.tx + 2 + Math.sin(G.t * 1.3), r.ty + 6, lx, ly, calm);
  // 낚싯대
  const wood = rgb([60, 44, 44], [176, 118, 66], light), tipC = rgb([100, 88, 86], [240, 210, 150], light);
  pxLine(r.hx - (r.mx - r.hx) * 0.2, r.hy - (r.my - r.hy) * 0.2, r.hx + (r.mx - r.hx) * 0.3, r.hy + (r.my - r.hy) * 0.3, rgb([34, 28, 32], [84, 54, 44], light));
  pxCurve(r.hx + (r.mx - r.hx) * 0.2, r.hy + (r.my - r.hy) * 0.2, r.mx, r.my, r.tx, r.ty, wood);
  pxLine(r.tx, r.ty, r.tx - (r.tx - r.mx) * 0.25, r.ty - (r.ty - r.my) * 0.25, tipC);
  // 찌: 입질하면 잠긴다
  if (!G.fight && G.state !== 'land' && G.state !== 'lost' && G.state !== 'triumph') {
    const s = G.suitor, sunk = G.state !== 'water' ? 0 : s?.mode === 'bite' ? 3 : L.dip > 0 ? 2 : 0, x = Math.round(lx) - 1, y = Math.round(ly);
    drawBob(g, save.use.bob, x + 1, y, sunk, env.night);
    if (G.state === 'water') { g.fillStyle = 'rgba(12,34,44,.35)'; g.fillRect(x - 1, y + 1, 5, 1); }
  }
  // 물었다!
  if (G.suitor?.mode === 'bite') {
    const x = Math.round(lx) - 1, y = Math.round(ly) - 25 - Math.round(Math.abs(Math.sin(G.t * 11)) * 3);
    g.fillStyle = '#33262b'; g.fillRect(x - 3, y - 2, 9, 17);
    g.fillStyle = '#ffd45e'; g.fillRect(x, y, 3, 8); g.fillRect(x, y + 10, 3, 3);
  }
  // 줄의 팽팽함
  if (G.fight) {
    const { f, tension, run } = G.fight, n = 8, [fx, fy] = project(f.x, 0, f.z), x = clamp(Math.round(fx) - 17, 4, VW - 40), y = clamp(Math.round(fy) - 21, 4, VH - 10);
    g.fillStyle = '#17202c'; g.fillRect(x - 2, y - 2, n * 4 + 3, 7);
    for (let i = 0; i < n; i++) { g.fillStyle = i / n < tension ? (i < 4 ? '#8fd18a' : i < 6 ? '#ffd45e' : '#f0553c') : '#3b4a5a'; g.fillRect(x + i * 4, y, 3, 3); }
    if (run && Math.floor(G.t * 9) % 2) { g.fillStyle = '#f0553c'; g.fillRect(x - 2, y - 3, n * 4 + 3, 1); g.fillRect(x - 2, y + 5, n * 4 + 3, 1); }
  }
  // 낚아 올린 물고기가 고양이 옆 통으로 날아온다
  if (G.state === 'land') {
    const k = clamp(G.st / 0.8, 0, 1), [bx, by] = project(PAIL.x, DOCK.y + 0.2, PAIL.z), [ax, ay] = G.land.at, x = ax + (bx - ax) * k, y = ay + (by - ay) * k - flight(k, 40);
    if (k < 1) { pxLine(r.tx, r.ty, x, y, 'rgba(240,246,238,.6)'); leap(G.land.sp, G.land.len, x, y, -0.95 + k * 0.7, Math.sin(G.t * 15) * 0.9, Math.sin(G.t * 21) * 0.8, true, null, G.land.veil ? SHADE : null); }
  }
}

function drawGain(dt) {
  if (!G.gain) return;
  const k = (G.gain.t += dt) / 1.5, [x, y] = project(PAIL.x, DOCK.y + 0.45, PAIL.z);
  if (k >= 1) { G.gain = null; return; }
  for (let i = 0; i < Math.min(5, G.gain.n); i++) { const q = Math.min(1, Math.max(0, k * 1.7 - i * 0.14)); if (q > 0) drawCoin(g, Math.round(x + (i - (Math.min(5, G.gain.n) - 1) / 2) * 6), Math.round(y - 30 * (1 - (1 - q) ** 2)), Math.min(1, (1 - k) * 3)); }
}
/** 처음 하는 동안에만 한 줄로 알려 준다 */
function hintNow() {
  if (G.auto || ui.now || G.moving) return '';
  const D = save.done;
  if (!D.aim && G.state === 'idle') return '물고기 가까이를 눌러 던져요';
  if (G.state === 'water' && !D.bite) return G.suitor?.mode === 'bite' ? '지금 눌러요!' : '물고기가 오길 기다려요';
  if (G.state === 'fight' && !D.fight) return G.fight.run ? '손 떼기!' : '꾹 눌러 감기';
  return '';
}

/** 볼거리를 본 순간을 사진으로 남긴다. [가운데 x, y, 확대] */
function photograph([id, [fx, fy, zoom]]) {
  const isNew = seeSight(save, id, place(), phaseOf(env.hour));
  if (isNew || !photoOf(id)) {
    const w = Math.floor(216 / zoom), h = Math.floor(116 / zoom), x = clamp(Math.round(fx - w / 2), 0, VW - w), y = clamp(Math.round(fy - h / 2), 0, VH - h), c = document.createElement('canvas'), k = c.getContext('2d');
    c.width = zoom >= 1 ? w : 216;
    c.height = zoom >= 1 ? h : 116;
    k.imageSmoothingEnabled = zoom < 1;
    k.drawImage($('lake'), x, y, w, h, 0, 0, c.width, c.height);
    k.drawImage(over, x, y, w, h, 0, 0, c.width, c.height);
    keepPhoto(id, c.toDataURL('image/png'));
  }
  if (isNew) { save.coins += 3; sound.coin(); ui.toast({ photo: photoOf(id), title: sightById[id].name, sub: '풍경 수첩에 담았어요', coins: 3 }); }
  store();
}

/** 화면을 그린다. 풍경이나 집을 새로 그렸으면 true */
function render(dt) {
  if (G.hush) return false;
  let drawn = false;
  const hour = env.tween ? (env.tween.from + env.tween.dist) % 24 : env.hour, tag = $('tag');
  if (ui.now === 'home') ui.animate(dt, phaseOf(env.hour));                                  // 집을 보는 동안에는 호수를 그리지 않는다
  else if (indoors()) {
    if (!ui.now || stale-- > 0) {
      const t = roomy.render(dt, phaseOf(env.hour));
      drawn = true;
      tag.hidden = !t;
      if (t) { tag.textContent = `${t.name} ${t.cm.toFixed(1)}cm`; tag.style.left = `${clamp((t.x / VW) * 100, 10, 90)}%`; tag.style.top = `${Math.max(6, (t.y / VH) * 100)}%`; }
    }
  } else if (!ui.now || stale-- > 0) {
    const shake = G.shake > 0 ? Math.round(Math.sin(G.t * 70) * G.shake * 6) : 0;
    world.style.transform = shake ? `translate(${shake * scale}px, 0)` : '';
    pond.render({ t: G.t, dt, env, fish: G.fish, extra: lake.sights.fish, giant: G.big && { body: G.big.body, fade: G.big.fade, rise: G.big.rise, eyes: save.lord[G.big.id].found > 2 } });
    lake.render();
    drawOver();
    drawn = true;
    if (G.shot) { const shot = G.shot; G.shot = null; photograph(shot); }
    drawGain(ui.now ? 0 : dt);
  }
  if (!indoors()) tag.hidden = true;
  ui.hud(hour, env.weather, save.auto, save, indoors(), widget.button);
  ui.hint(hintNow());
  return drawn;
}

let last = 0;
function loop(now) { if (asleep) return; requestAnimationFrame(loop); frame(now); }
/** 한 장. 탭이 가려진 채 작은 창만 떠 있을 때는 widget.js 의 시계가 부른다 */
function frame(now) {
  const real = Date.now(), gone = (real - wall) / 1000;
  wall = real;
  if (gone > 45) away(gone);                                      // 가려져 있거나 컴퓨터가 자고 온 시간
  else pondTime(gone);
  if (hands.asleep && now - last < 30) return;                    // 아무도 만지지 않을 때는 1초에 서른 번만 그린다
  const dt = clamp((now - last) / 1000 || 0.016, 0, 0.05);           // 첫 장은 시각이 거꾸로 갈 때가 있다
  if (gone < 1) { // 1초에 몇 장이나 그리는지 센다
    if (now - took[3] < 10000) pace.worst = Math.max(pace.worst, now - last);
    if ((pace.n++, pace.t += now - last) > 2000) { pace.fps = (pace.n * 1000) / pace.t; pace.n = pace.t = 0; }
  }
  last = now;
  tend(now);
  if (!G.moving) {
    if (indoors()) { lordTime(save.lord[lordOf(place()).id], dt); env.update(dt); if (save.auto) fillBasket(save, dt, place()); sound.update(dt, env); }        // 집을 띄워 둔 동안에는 바구니에 천천히 담긴다
    else if (!ui.now) step(dt);
  }
  if ((G.saveT -= dt) < 0) { G.saveT = 20; store(); if (save.view === 'yard') furnish(); }                      // 조금씩 자란 몸도 함께 고친다
  if (render(dt)) widget.paint(indoors() ? [$('room')] : [$('lake'), over]);
}
G.passT = save.lord[lordOf(place()).id].seen ? rnd(110, 300) : rnd(55, 95);
showView();
if (save.done.aim && save.auto) { G.auto = true; G.ai.t = 2.4; }
if (save.seen) {
  const gone = (Date.now() - save.seen) / 1000;
  if (gone > 3 * 3600) lake.night += 1;                          // 오래 비웠다 오면 달도 한 밤 더 차 있다
  away(gone);
}
if (indoors()) await pics.load().then(furnish, () => {});                  // 물고기 집을 띄워 두었다면 그 그림부터
for (let i = 0; i < 3; i++) { render(0.016); await breath(); }                // 처음 몇 장은 가려 둔 채로 그려 본다
last = performance.now();
wall = Date.now();
progress(1);
took.push(performance.now());
stage.classList.remove('wait');
$('loading').classList.add('done');
setTimeout(() => { $('loading').hidden = true; }, 750);
ready = true;
if (widget.small) hands.play = -1e9;
for (const [title, sub] of said) ui.toast({ title, sub, hot: true });
widget.begin(came);
requestAnimationFrame(loop);
loadSkins().catch(() => {});                                                  // 헤엄치는 물고기의 살갗, 그다음에 도감과 상점과 주인의 그림. 모두 화면이 뜬 다음에 받는다
pics.load().then(furnish, () => {});
later(() => lake.ready(true), ...sound.chores, () => warmGiant(lordOf(place()).id));                 // 비와 눈, 소리, 주인은 그다음에 틈틈이

// 만드는 동안 살펴보기 위한 손잡이
window.__game = { spray, splash, sound, G, env, lake, pond, save, store, SPECIES, byId, step, render, press, release, ui, project, depthAt, travel, place, hands, tend, away, roomy, indoors, developer, summon, encore, soar, lordOf, waiting, pics, climb, widget, frame };
