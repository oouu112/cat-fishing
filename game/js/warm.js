// 켤 때 멈추지 않게: 낚시에 꼭 필요한 것만 먼저 하고, 나머지 준비는 화면이 뜬 뒤 틈틈이 나눠서 한다.

/** 화면이 한 번 그려질 틈을 준다 (가려진 창에서는 기다리지 않는다) */
export const breath = () => new Promise((ok) => { let done = false; const go = () => { if (!done) { done = true; setTimeout(ok); } }; requestAnimationFrame(go); setTimeout(go, 120); });

// ---------------------------------------------------------------- 화면이 뜬 뒤에 할 일들: 한가할 때 하나씩
const jobs = [];
let busy = false;
const idle = (f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 60));
/** 나중에 해도 되는 준비를 맡긴다. 맡긴 차례대로, 한 번에 하나씩 한다 */
export function later(...list) {
  jobs.push(...list);
  if (busy) return;
  busy = true;
  const next = () => idle(async () => { const f = jobs.shift(); if (!f) { busy = false; return; } try { await f(); } catch (e) { console.info('나중 준비를 건너뛰었어요', e); } setTimeout(next, 40); });
  next();
}
export const waiting = () => jobs.length + (busy ? 1 : 0);
