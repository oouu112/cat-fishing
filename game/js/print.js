// 주인의 그림, 흔적 그림, 그리고 어탁(먹을 묻혀 한지에 찍어 낸 물고기).
import { INK, LORDART, TRACEART } from './pics.js';
import { file } from './files.js';

const cache = {}, fetched = (key, src) => (cache[key] ||= (() => { const im = Object.assign(new Image(), { src }); return im.decode().then(() => im, (e) => { cache[key] = null; throw e; }); })()), load = (key, b64) => fetched(key, 'data:image/png;base64,' + b64);
/** 주인의 촘촘한 그림: card 는 파일 하나, small 은 받아 둔 묶음에 */
const fineArt = (id, size) => fetched(id + size, size === 'card' ? file(`art/lord/${id}.webp`) : 'data:image/webp;base64,' + LORDART[id].small[2]);
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, hash = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); };

export function tracePicture(id, i, found = true) {
  const c = canvas(30, 30), g = c.getContext('2d');
  load(id + i, TRACEART[id][i]).then((im) => { g.drawImage(im, 0, 0); if (!found) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#a58e68'; g.fillRect(0, 0, 30, 30); } });
  return c;
}
/** 주인의 모습. 흔적을 found 개 모은 만큼 꼬리부터 드러나고 나머지는 그림자로 남는다 */
export function lordPicture(id, found = 6, size = 'card') {
  const [w, h] = LORDART[id][size], c = canvas(w, h), g = c.getContext('2d', { willReadFrequently: true });
  fineArt(id, size).then((im) => {
    g.drawImage(im, 0, 0);
    if (found >= 6) return;
    const d = g.getImageData(0, 0, w, h), q = d.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (q[i + 3] && (x / w) * 6 + (hash(x >> 2, y >> 2) - 0.5) * 0.9 > found - (found ? 0 : 1)) { q[i] = 34; q[i + 1] = 30; q[i + 2] = 40; q[i + 3] = 255; } }
    g.putImageData(d, 0, 0);
  }).then(() => c.done?.(), () => {});
  return c;
}
/** 솟구치는 그림 한 장 [그림, 가운데 x, y]. 아직 못 읽었으면 null */
const frames = {};
export function leapFrame(id, k) { if (!LORDART[id]) return null; const L = (frames[id] ||= LORDART[id].leap.map(([w, h, x, y, b64], i) => { const f = { im: null, x, y, w, h, tail: w / 2 }; load(id + 'leap' + i, b64).then((im) => { // tail: 맨 위(또는 아래)에 있는 꼬리의 가로 자리
    const c = canvas(w, h), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); const d = g.getImageData(0, 14, w, 1).data; let n = 0, sum = 0; for (let k = 0; k < w; k++) if (d[k * 4 + 3]) { n++; sum += k; } if (n) f.tail = sum / n; f.im = im; }); return f; })); return L[k].im ? L[k] : null; }
export const LEAPS = 7;

/** 낙관: 네모난 붉은 도장에 고양이 발바닥 */
function seal(g, x, y) {
  for (let j = 0; j < 15; j++) for (let i = 0; i < 15; i++) if (!((i % 14 === 0 || j % 14 === 0) && hash(i + 3, j) > 0.8) && hash(i, j + 9) > 0.06) { g.fillStyle = hash(i, j) > 0.75 ? '#c9412c' : '#b32f22'; g.fillRect(x + i, y + j, 1, 1); }
  g.fillStyle = '#f0e2c2';
  for (const [i, j, w, h] of [[5, 7, 5, 4], [4, 9, 7, 2], [6, 6, 3, 1], [3, 5, 2, 3], [5, 3, 2, 3], [8, 3, 2, 3], [10, 5, 2, 3]]) g.fillRect(x + i, y + j, w, h);
}
/** 칸에 넣을 작은 어탁 */
export function takbonSmall(id) {
  const [w, h] = LORDART[id].small, c = canvas(124, 88), g = c.getContext('2d');
  for (let y = 0; y < 88; y++) for (let x = 0; x < 124; x += 2) { g.fillStyle = hash(x >> 2, y) > 0.8 ? '#e4d6b2' : '#f0e6ca'; g.fillRect(x, y, 2, 1); }
  fineArt(id, 'small').then((im) => {
    const t = canvas(w, h), q = t.getContext('2d', { willReadFrequently: true });
    q.drawImage(im, 0, 0);
    const d = q.getImageData(0, 0, w, h).data, x0 = Math.round((114 - w) / 2), y0 = Math.round((84 - h) / 2);
    for (let i = 0; i < w * h; i++) if (d[i * 4 + 3]) { const l = d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11, v = l + (hash(i % w, (i / w) | 0) - 0.5) * 46; g.fillStyle = v < 70 ? '#23252f' : v < 115 ? '#4a4c55' : v < 165 ? '#7f7c76' : '#b9b09b'; g.fillRect(x0 + (i % w), y0 + ((i / w) | 0), 1, 1); }
    g.fillStyle = '#b32f22'; g.fillRect(106, 66, 13, 13); g.fillStyle = '#f0e2c2'; g.fillRect(110, 72, 5, 4); for (const [x, y] of [[109, 69], [112, 68], [115, 69]]) g.fillRect(x, y, 2, 2);
  }).then(() => c.done?.(), () => {});
  return c;
}
/** 어탁 한 장 (216x116) */
export function takbon(lord, rec) {
  const c = canvas(216, 116), g = c.getContext('2d');
  for (let y = 0; y < 116; y++) for (let x = 0; x < 216; x++) { const n = hash(x >> 1, y) * 0.5 + hash(x * 0.3, y * 2.1) * 0.5; g.fillStyle = n > 0.86 ? '#e2d3ae' : n > 0.7 ? '#ebdfbf' : '#f0e6ca'; g.fillRect(x, y, 1, 1); }
  for (let i = 0; i < 46; i++) { const a = hash(i, 1) * 3.2, x = hash(i, 2) * 216, y = hash(i, 3) * 116, n = 5 + hash(i, 4) * 13; g.fillStyle = i % 3 ? '#d9c79c' : '#faf3de'; for (let k = 0; k < n; k++) g.fillRect(Math.round(x + Math.cos(a + k * 0.04) * k), Math.round(y + Math.sin(a + k * 0.04) * k), 1, 1); }      // 닥나무 결
  const [w, h, b64] = INK[lord.id], x0 = 8, y0 = Math.round(64 - h / 2) - (lord.id === 'mir' ? 4 : 2), tone = ['', '#cdc3ab', '#aaa392', '#87837a', '#656464', '#464852', '#2d303b', '#191b25'];
  load(lord.id + 'ink', b64).then((im) => {
    const t = canvas(w, h), q = t.getContext('2d', { willReadFrequently: true });
    q.drawImage(im, 0, 0);
    const d = q.getImageData(0, 0, w, h).data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let v = Math.round(d[(y * w + x) * 4] / 36); if (!v) continue; const n = hash(x * 1.7, y * 0.9); if (n > 0.9) v -= 2; else if (n < 0.07) v += 1; if (v > 0) { g.fillStyle = tone[Math.min(7, v)]; g.fillRect(x0 + x, y0 + y, 1, 1); } }
  });
  const write = () => {
    g.fillStyle = '#23252f';
    g.textBaseline = 'top';
    g.font = "22px 'Galmuri11'";
    [...lord.name].forEach((s, i) => g.fillText(s, 186, 8 + i * 23));
    const day = new Date(rec.day || Date.now()), y = 8 + lord.name.length * 23 + 3;
    g.font = "11px 'Galmuri11'";
    const side = `${rec.best.toFixed(1)}cm`, date = `${day.getFullYear()}.${day.getMonth() + 1}.${day.getDate()}`;
    g.fillText(date, 8, 100);
    g.fillText(side, 8 + g.measureText(date).width + 9, 100);
    seal(g, 189, Math.min(97, y));
  };
  if (document.fonts?.load) document.fonts.load("22px 'Galmuri11'").then(write, write); else write();
  return c;
}
