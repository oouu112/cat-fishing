// 찌 그림. 한 글자가 점 하나고, 맨 아랫줄이 물에 닿는다.
const TONE = { r: '#e24a33', w: '#f7f1e0', d: '#fff6e0', y: '#f8cf3a', s: '#e0a92c', o: '#ee7f2c', k: '#1c1620', b: '#7a5230', c: '#c98a42', t: '#a86c2e', g: '#5fa548', l: '#8cc868', m: '#3f7f35', p: '#f590b6', q: '#ffd9e6', e: '#e2383e', f: '#ffe08a' };
const BOBS = {
  red: ['.d.', 'rrr', 'rrr', 'rrr', 'www', 'www'],
  acorn: ['..b..', '.bbb.', 'bbbbb', 'bbbbb', '.ccc.', '.cct.', '..c..'],
  duck: ['....yyy..', '....ykyoo', 's...yyy..', 'yyyyyyyy.', 'yyssyyyy.', '.yyyyyy..'],
  berry: ['..g..', 'ggggg', 'efeee', 'eeefe', '.eee.', '..e..'],
  frog: ['.w...w.', 'gkg.gkg', 'ggggggg', 'gmmmmmg', '.lllll.'],
  lotus: ['...q...', '.q.p.q.', '.pqpqp.', 'pqpppqp', 'ggggggg'],
  star: ['...y...', '..yyy..', 'yyyyyyy', '.ykyky.', '.yyyyy.', '.ys.sy.'],
};
/** 찌를 그린다. (x, y) 물에 닿는 자리, sunk 잠긴 정도 0~3, night 어두운 정도 0~1 */
export function drawBob(g, id, x, y, sunk, night) {
  const rows = BOBS[id] || BOBS.red, w = rows[0].length, h = rows.length, sink = Math.round((sunk / 3) * h);
  if (id === 'star' && night > 0.1 && sunk < 3) {
    const q = g.createRadialGradient(x, y - 3, 1, x, y - 3, 17);
    q.addColorStop(0, `rgba(255,214,110,${0.5 * night})`);
    q.addColorStop(1, 'rgba(255,214,110,0)');
    g.fillStyle = q;
    g.fillRect(x - 17, y - 20, 34, 34);
  }
  for (let j = 0; j < h - sink; j++) for (let i = 0; i < w; i++) { const c = TONE[rows[j][i]]; if (c) { g.fillStyle = c; g.fillRect(x - (w >> 1) + i, y - h + 1 + j + sink, 1, 1); } }
}
const COIN = ['.ooo.', 'oymyo', 'oyoyo', 'oyyyo', '.ooo.'], GOLD = { o: '#c9791f', y: '#ffd45e', m: '#fff3c0' };
/** 잡았을 때 통 위로 튀어오르는 코인 */
export function drawCoin(g, x, y, a) { g.globalAlpha = a; COIN.forEach((r, j) => [...r].forEach((c, i) => { if (GOLD[c]) { g.fillStyle = GOLD[c]; g.fillRect(x - 2 + i, y - 2 + j, 1, 1); } })); g.globalAlpha = 1; }
