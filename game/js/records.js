// 기록 옮기기: 링크로 하던 기록을 위젯 파일로, 위젯에서 하던 기록을 링크로. 저장을 한 덩어리로 묶고, 가져온 것으로 바꾼다.
import { keep } from './shop.js';
const PRE = 'cat-fishing.', MAIN = PRE + 'v1', PHOTO = PRE + 'photo.', BEFORE = PRE + 'before', MARK = PRE + 'carried', MOVED = PRE + 'moved', GAME = '고양이와 낚시';
const good = (k, v) => typeof v === 'string' && (k === MAIN || (k.startsWith(PHOTO) && v.startsWith('data:image/')));

/** 이 브라우저에 있는 기록 한 덩어리 (저장과 풍경 사진) */
export function gather() {
  const keys = {};
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i), v = localStorage.getItem(k); if (good(k, v)) keys[k] = v; } } catch { /* 저장이 막혀 있으면 빈 기록 */ }
  return { game: GAME, t: Date.now(), keys };
}
/** 글로 적힌 기록을 읽는다. 이 게임의 기록이 아니면 null */
export function parse(text) {
  try {
    const o = typeof text === 'string' ? JSON.parse(text) : text;
    if (o?.game !== GAME || typeof o.keys?.[MAIN] !== 'string') return null;
    const s = JSON.parse(o.keys[MAIN]);
    return s && typeof s === 'object' && !Array.isArray(s) ? { ...o, t: Number(o.t) || 0 } : null;
  } catch { return null; }
}
/** 어떤 기록인지 한 줄로: 물고기 45종 · 코인 64 · 12월 23일 */
export function brief(rec, when = true) {
  let s = {};
  try { s = JSON.parse(rec.keys[MAIN]) || {}; } catch { /* 못 읽으면 빈 기록 */ }
  const day = s.seen > 0 ? new Date(s.seen) : null;
  return [`물고기 ${Object.keys(s.log || {}).length}종`, `코인 ${Math.max(0, Math.floor(s.coins) || 0)}`, ...(day && when ? [`${day.getMonth() + 1}월 ${day.getDate()}일`] : [])].join(' · ');
}
/** 얼마나 많이 했나: 지금까지 잡은 마릿수 */
const heft = (raw) => { try { return Object.values(JSON.parse(raw).log || {}).reduce((a, b) => a + (b?.n || 0), 0); } catch { return -1; } };
/** 기록의 지문: 잡은 것과 코인, 비단잉어와 금붕어가 같으면 같다 */
const print = (raw) => { try { const s = JSON.parse(raw); let h = 7; for (const c of JSON.stringify([s.log, s.coins, s.koi?.n, ...(s.gold ? [s.gold.n] : [])])) h = (Math.imul(h, 31) + c.charCodeAt(0)) | 0; return String(h); } catch { return ''; } };
/** 기록을 주소 끝(# 뒤)에 붙일 만큼 줄인다. # 뒤는 서버로 보내지지 않고 브라우저 안에만 있다 */
export async function squeeze(rec) {
  const zip = new Blob([JSON.stringify(rec)]).stream().pipeThrough(new CompressionStream('deflate-raw')), bytes = new Uint8Array(await new Response(zip).arrayBuffer());
  let s = '';
  for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
/** 풍경 사진을 옮겨 담는다. over 가 아니면 여기 없는 것만 */
function album(rec, over) {
  for (const k in rec.keys) if (k !== MAIN && good(k, rec.keys[k]) && (over || !localStorage.getItem(k))) try { localStorage.setItem(k, rec.keys[k]); } catch { break; }      // 사진은 자리가 모자라면 그만둔다
}
/** 기록을 이 브라우저의 저장으로 앉힌다. 있던 기록은 한 벌 남긴다. 방금 저장한 것으로 도장을 찍어서, 옛 기록을 들고 있는 다른 탭이 덮어쓰지 못하게 한다. 어떤 기록을 옮겨 왔는지도 적어 둔다 */
function seat(rec) {
  const old = localStorage.getItem(MAIN);
  if (old) localStorage.setItem(BEFORE, old);
  localStorage.setItem(MAIN, JSON.stringify({ ...JSON.parse(rec.keys[MAIN]), seen: Date.now() }));
  try { localStorage.setItem(MOVED, print(rec.keys[MAIN])); } catch { /* 다음에 한 번 더 묻는다 */ }
  settled(rec);
}
/**
 * 예전 링크의 '이어 하기'로 기록을 들고 건너왔으면 받는다. 이어서 하려고 누른 것이므로 묻지 않고 그 기록으로 바꾼다.
 * 여기서 더 많이 했을 때만 게임이 켜진 다음 고르게 한다 (window.__carried).
 * 돌려주는 것: 'moved' 이어졌다, 'swapped' 여기 있던 기록 대신 이어졌다, 'ask' 물어봐야 한다, 'broken' 기록을 못 읽었다, '' 들고 온 것이 없다
 */
export async function arrive() {
  const [, tail] = /^#r=([\w-]+)$/.exec(location.hash) || [];
  if (tail || location.search) history.replaceState(null, '', location.pathname);
  if (!tail) return '';
  try {
    const bytes = Uint8Array.from(atob(tail.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)), rec = parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()), mine = localStorage.getItem(MAIN);
    if (!rec) return 'broken';
    album(rec, false);
    const mark = print(rec.keys[MAIN]);
    // 여기서 더 많이 했다. 전에 옮겨 와서 이어 하던 바로 그 기록이면 (링크의 기록은 이제 늘지 않는다) 여기서 하던 대로, 아니면 고르게 한다. 옮기지 않기로 했던 기록은 다음에도 다시 고를 수 있다
    if (mine && heft(mine) >= heft(rec.keys[MAIN])) { if (localStorage.getItem(MOVED) === mark || print(mine) === mark) return 'moved'; window.__carried = rec; return 'ask'; }
    const had = mine && heft(mine) > 0;
    seat(rec);
    return had ? 'swapped' : 'moved';
  } catch { return 'broken'; }
}
/** 바꾸기 전에 여기 있던 기록으로 되돌린다 */
export function undo() {
  const old = localStorage.getItem(BEFORE);
  if (!old) return;
  keep.on = false;
  seat({ keys: { [MAIN]: old }, t: Date.now() });
  localStorage.removeItem(MOVED);                                                // 되돌렸으니 '이어 하기'를 다시 누르면 다시 옮긴다
  location.reload();
}
/** 이 덩어리는 이미 물어봤다고 적는다 */
export const settled = (rec) => { try { localStorage.setItem(MARK, String(rec.t)); } catch { /* 다음에 또 묻는다 */ } };
/** 가져온 기록으로 바꾸고 게임을 다시 켠다. 지금 기록은 한 벌 남겨 둔다 */
export function adopt(rec) {
  keep.on = false;                                                               // 나가면서 지금 기록으로 덮어쓰지 않게
  try { seat(rec); } catch { keep.on = true; return false; }
  album(rec, true);
  location.reload();
  return true;
}
