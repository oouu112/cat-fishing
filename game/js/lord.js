// 물의 주인: 장소마다 한 마리. 커다란 그림자 → 흔적 여섯 개 → 며칠에 걸친 힘겨루기 → 어탁.
//
// save.lord[id]  found 찾은 흔적 수, wait 다음 일이 일어날 때까지 모인 시간(초), hp 남은 기운(뺀 만큼은 그대로 남는다),
//                n 잡은 횟수, best 가장 큰 크기(cm), last 마지막에 잡은 크기, day 처음 잡은 날(ms), seen 그림자를 본 횟수
const num = (v, d, lo = 0, hi = 1e13) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d), isObj = (v) => v && typeof v === 'object' && !Array.isArray(v), rnd = (a, b) => a + Math.random() * (b - a);

export const LORDS = [
  { id: 'meok', at: 'lake', name: '먹구름', title: '호수의 주인', size: [241, 330], gift: 'gem', note: '등에 풀이 자랄 만큼 오래 산 메기예요',
    traces: [['끊어진 줄', '밧줄만큼 굵은데 단번에 끊겼어요'], ['펴진 바늘', '쇠바늘이 엿가락처럼 펴졌어요'], ['찢어진 통발', '안에서 찢고 나갔어요'], ['이빨 자국 난 노', '한입에 이만큼이에요'], ['하얀 수염', '팔 길이보다 긴 수염이에요'], ['빛바랜 사진', '할아버지의 할아버지 때도 이만했대요']] },
  { id: 'mir', at: 'valley', name: '미르', title: '계곡의 주인', size: [178, 246], gift: 'dragon', note: '폭포를 오르면 용이 된다는 잉어예요',
    traces: [['금가루 묻은 돌', '금빛 몸을 비비고 갔어요'], ['손바닥만 한 비늘', '물에 담그면 푸르게 빛나요'], ['부러진 낚싯대', '줄이 끝까지 풀려 나갔어요'], ['긁힌 바위', '폭포를 오르려다 남긴 자국 같아요'], ['오래된 그림 조각', '폭포를 오른 잉어는 용이 된대요'], ['푸른 구슬', '귀를 대면 물소리가 들려요']] },
  { id: 'neoul', at: 'beach', name: '너울', title: '바다의 주인', size: [312, 468], hat: 'captain', note: '큰 물결을 몰고 다니는 늙은 청새치예요',
    traces: [['따개비 앉은 작살', '아주 오래전에 던진 것 같아요'], ['구멍 난 구명튜브', '뾰족한 것이 한 번에 뚫고 갔어요'], ['찢어진 돛', '솟구치면서 베고 지나갔대요'], ['부러진 부리 끝', '단단하기가 쇠 같아요'], ['병에 든 편지', '여든네 날째 그 녀석을 기다린대요'], ['낡은 항해 일지', '큰 물결이 이는 밤엔 푸른 등이 보인대요']] },
  { id: 'seori', at: 'ice', name: '서리', title: '얼음 호수의 주인', size: [352, 540], hat: 'ushanka', note: '백 번의 겨울을 난 하얀 철갑상어예요',
    traces: [['부러진 얼음 송곳', '얼음 밑에서 무언가 붙잡고 놓지 않았대요'], ['끌려간 낚시 의자', '구멍보다 큰데 구멍으로 사라졌대요'], ['별 모양 갑옷 조각', '손바닥보다 크고 돌처럼 단단해요'], ['얼어붙은 깃발', '셋이서 붙잡았는데도 끌려 들어갔대요'], ['금 간 스케이트', '얼음이 크게 울던 날 빠뜨렸대요'], ['얼음 속 회중시계', '백 년 전 겨울에 멈춰 있어요']] },
];
export const lordById = Object.fromEntries(LORDS.map((l) => [l.id, l])), lordOf = (place) => LORDS.find((l) => l.at === place);
export const TRACES = 6, TIRED = 3;
const NEED = [170, 540, 900, 1200, 1500, 1500], BOUT = 1000;                    // 흔적을 하나씩 찾기까지, 다시 겨루기까지 걸리는 시간(초)

export function cleanLord(old) {
  const o = {};
  for (const l of LORDS) {
    const v = isObj(old) && isObj(old[l.id]) ? old[l.id] : {}, n = Math.floor(num(v.n, 0, 0, 9999));
    o[l.id] = { found: n ? TRACES : Math.floor(num(v.found, 0, 0, TRACES)), wait: num(v.wait, 0, 0, 1e6), hp: num(v.hp, 100, 0, 100), n, best: num(v.best, 0, 0, 999), last: num(v.last, 0, 0, 999), day: num(v.day, 0), seen: Math.floor(num(v.seen, 0, 0, 1e6)) };
  }
  return o;
}
export const needOf = (S) => (S.found < TRACES ? NEED[S.found] : S.hp <= TIRED ? 25 : BOUT);
export const isDue = (S) => S.wait >= needOf(S);
export const lordTime = (S, sec) => { S.wait = Math.min(needOf(S), S.wait + sec); };
/** 흔적 하나를 찾았다. 몇 번째인지 돌려준다 */
export function findTrace(S) { S.wait = 0; return S.found < TRACES ? S.found++ : -1; }
/** 비운 동안에도 흔적은 천천히 떠오른다 (한 번에 둘까지). 찾은 것의 번호들 */
export function lordAway(S, seconds) {
  const got = [];
  S.wait += seconds * 0.3;
  while (S.found < TRACES && got.length < 2 && S.wait >= needOf(S)) { const left = S.wait - needOf(S); got.push(findTrace(S)); S.wait = left; }
  S.wait = Math.min(S.wait, needOf(S));
  return got;
}
/** 마침내 잡았다 */
export function winLord(save, lord) {
  const S = save.lord[lord.id], first = !S.n, [lo, hi] = lord.size, cm = Math.round(Math.min(hi, first ? rnd(lo, lo + (hi - lo) * 0.3) : S.best + rnd(-6, 13)) * 10) / 10, isBest = cm > S.best, coins = first ? 30 : 10, lines = [];
  if (first) S.day = Date.now();
  if (first && lord.gift) { save.koi.gift[lord.gift] = 1; save.koi.sure = lord.gift; }
  if (first && lord.hat) { save.own[lord.hat] = 1; lines.push(lord.hat === 'captain' ? '선장 모자를 건져 올렸어요' : '북극 털모자를 건져 올렸어요'); }
  if (first && lord.at === 'lake' && !save.own.valley) { save.own.valley = 1; lines.push('산골 계곡으로 가는 길을 알려 주었어요'); }
  if (first && lord.at === 'valley' && !save.own.beach) { save.own.beach = 1; lines.push('야자수 해변으로 가는 길을 알려 주었어요'); }
  if (first && lord.at === 'beach' && !save.own.ice) { save.own.ice = 1; lines.push('얼음 호수로 가는 길을 알려 주었어요'); }
  if (first && lord.gift) lines.push(save.own.yard ? `다음 알에서 ${lord.gift === 'gem' ? '보석비늘' : '용비늘'}이 태어나요` : `마당 연못에 ${lord.gift === 'gem' ? '보석비늘' : '용비늘'} 무늬가 열렸어요`);
  lines.push('어탁을 뜨고 다시 놓아주었어요');
  Object.assign(S, { n: S.n + 1, last: cm, best: Math.max(S.best, cm), hp: 100, wait: 0 });
  save.coins += coins;
  return { cm, first, isBest: isBest && !first, coins, lines };
}
