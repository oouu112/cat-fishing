// 기록 옮기기: 링크로 하던 기록을 위젯 파일로, 위젯에서 하던 기록을 링크로. 저장을 한 덩어리로 묶고, 가져온 것으로 바꾼다.
import { keep } from './shop.js';
const PRE = 'cat-fishing.', MAIN = PRE + 'v1', PHOTO = PRE + 'photo.', BEFORE = PRE + 'before', MARK = PRE + 'carried', GAME = '고양이와 낚시';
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
export function brief(rec) {
  let s = {};
  try { s = JSON.parse(rec.keys[MAIN]) || {}; } catch { /* 못 읽으면 빈 기록 */ }
  const day = s.seen > 0 ? new Date(s.seen) : null;
  return [`물고기 ${Object.keys(s.log || {}).length}종`, `코인 ${Math.max(0, Math.floor(s.coins) || 0)}`, ...(day ? [`${day.getMonth() + 1}월 ${day.getDate()}일`] : [])].join(' · ');
}
/** 얼마나 많이 했나: 지금까지 잡은 마릿수 */
const heft = (raw) => { try { return Object.values(JSON.parse(raw).log || {}).reduce((a, b) => a + (b?.n || 0), 0); } catch { return -1; } };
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
/** 예전 링크에서 기록을 들고 건너왔으면 받는다. 여기서 하던 기록이 없으면 그대로 이어서 하고, 들고 온 쪽이 더 많이 했으면 게임이 켜진 다음 고르게 한다 */
export async function arrive() {
  const [, tail] = /^#r=([\w-]+)$/.exec(location.hash) || [];
  if (!tail) return;
  history.replaceState(null, '', location.pathname + location.search);
  try {
    const bytes = Uint8Array.from(atob(tail.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)), rec = parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()), mine = localStorage.getItem(MAIN);
    if (!rec) return;
    if (!mine) { localStorage.setItem(MAIN, rec.keys[MAIN]); settled(rec); } else if (heft(rec.keys[MAIN]) > heft(mine)) window.__carried = rec;
    album(rec, false);
  } catch { /* 못 읽는 기록이면 여기서 하던 대로 */ }
}
/** 이 덩어리는 이미 물어봤다고 적는다 */
export const settled = (rec) => { try { localStorage.setItem(MARK, String(rec.t)); } catch { /* 다음에 또 묻는다 */ } };
/** 가져온 기록으로 바꾸고 게임을 다시 켠다. 지금 기록은 한 벌 남겨 둔다 */
export function adopt(rec) {
  keep.on = false;                                                               // 나가면서 지금 기록으로 덮어쓰지 않게
  try {
    const old = localStorage.getItem(MAIN);
    if (old) localStorage.setItem(BEFORE, old);
    localStorage.setItem(MAIN, rec.keys[MAIN]);
  } catch { keep.on = true; return false; }
  album(rec, true);
  settled(rec);
  location.reload();
  return true;
}
