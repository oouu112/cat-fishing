// 위젯: 게임을 화면 구석에 작게 띄워 두고 다른 일을 한다. 어디에서 켰느냐에 따라 길이 셋이다.
//  떠 있는 창 홈페이지(깃허브에 올린 주소)나 위젯 파일(takeout.js)을 크롬이나 엣지로 바로 연 것. 늘 맨 위에 떠 있는 창을 열고 그 안에서 게임을 돌린다. 작은 채로도 눌러서 낚을 수 있다.
//  영상     링크로 연 게임. 다른 사이트 안에 들어 있어서 창은 못 열고, 화면 속 화면(PiP)으로 풍경을 비추기만 한다. 그것마저 막힌 화면이면 하던 기록을 들고 홈페이지로 건너가게 한다.
//  앱       Claude 데스크톱 앱에서 "앱으로 설치" 한 창. 테두리 없는 작은 창이 늘 맨 위에 떠 있고, 누르면 커졌다가 다른 곳을 누르면 도로 작아진다. 창이 비칠 수 있어서 위젯 전체의 투명도를 조절한다.
import { own, packed } from './files.js';
import { adopt, brief, gather, parse, settled, squeeze, undo } from './records.js';
import { prepare } from './takeout.js';

const KEY = 'cat-fishing.widget', WIDTHS = [320, 480, 640], WIDE = 700;         // 창이 이보다 좁으면 단추를 숨긴 작은 모습
const HOME = 'https://oouu112.github.io/cat-fishing/', PAPER = '고양이와 낚시 위젯.html';
/** 떠 있는 창의 모양. 값이 달라지면 창이 다시 만들어지므로 늘 같은 것을 넘긴다. 크기와 자리는 place 로만 바꾼다 */
const STYLE = { frame: false, transparent: true, alwaysOnTop: true, dragHeight: 0, resizable: false, maximizable: false, fullscreenable: false, hasShadow: false, minWidth: 240, minHeight: 135 };
const SOLID = { frame: false, alwaysOnTop: true, dragHeight: 0, resizable: false, maximizable: false, fullscreenable: false, hasShadow: true, roundedCorners: true, backgroundColor: '#10202a', minWidth: 240, minHeight: 135 };      // 비치는 창을 못 만드는 앱에서
const quiet = () => {}, isNum = Number.isFinite;

function remember() {
  const m = { size: 1, at: null, tries: [], told: 0, see: 0.8, solid: 0 };
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o === 'object') { if (WIDTHS[o.size]) m.size = o.size; if (o.told) m.told = 1; if (o.solid) m.solid = 1; if (o.see >= 0.2 && o.see <= 1) m.see = o.see; if (isNum(o.at?.x) && isNum(o.at?.y)) m.at = { x: o.at.x, y: o.at.y }; if (Array.isArray(o.tries)) m.tries = o.tries.filter(isNum).slice(-4); } } catch { /* 기억이 없으면 처음 모습대로 */ }
  return m;
}

/**
 * stage 게임 화면, icon(이름) 점 그림, sketch() 앱 아이콘 (그림 주소의 약속), change() 작아지거나 커졌을 때,
 * tick(now) 탭이 가려진 동안 대신 한 장 돌리기, say(제목, 설명) 구석 알림, tint() 투명도 막대 열고 닫기, sound { music, nature, flip('music' | 'nature') },
 * keep() 지금 저장하기, doze() 저장하고 이 화면의 게임을 재우기
 */
export function createWidget({ stage, icon, sketch, change, tick, say, tint, sound, keep: store, doze }) {
  const mem = remember(), keep = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { /* 다음에 처음 자리에서 뜬다 */ } };
  const fresh = !gather().keys['cat-fishing.v1'];                                // 여기서 처음 켜는가
  let desk = null, install = null, state = '', mini = false, floating = false, glass = false;
  const nest = own && window !== window.parent && location.hash === '#widget', host = own && !nest && window === window.top && 'documentPictureInPicture' in window;      // 떠 있는 창 속의 게임인가, 그 창을 띄울 수 있는 화면인가

  // ---------------------------------------------------------------- 쪽지: 화면 아래에 묻거나 알려 준다
  const card = document.createElement('div');
  card.id = 'invite';
  for (const type of ['pointerdown', 'pointerup']) card.addEventListener(type, (e) => e.stopPropagation());
  /** acts [[적을 말, 할 일 또는 주소, 모양]] */
  function note(title, sub, acts) {
    const words = document.createElement('p'), row = document.createElement('div');
    words.append(title);
    for (const line of [sub].flat()) if (line) { const s = document.createElement('small'); s.textContent = line; words.append(s); }
    for (const [label, act, look = ''] of acts) {
      const link = typeof act === 'string', b = document.createElement(link ? 'a' : 'button');
      if (link) Object.assign(b, { href: act, target: '_blank', rel: 'noopener' }); else { b.type = 'button'; b.addEventListener('click', () => act(b)); }
      b.className = look;
      b.textContent = label;
      row.append(b);
    }
    card.className = [sub].flat().filter(Boolean).length > 1 || acts.some((a) => a[2] === 'wide') ? 'tall' : '';      // 설명이 두 줄이거나 단추의 말이 길면 단추를 아래에 놓는다
    card.replaceChildren(words, row);
    if (!card.isConnected) stage.append(card);
  }
  const shut = () => card.remove();

  // ---------------------------------------------------------------- 앱의 떠 있는 창
  const bar = document.createElement('div'), tool = (name, label, fn) => { const b = document.createElement('button'); b.type = 'button'; b.title = label; b.setAttribute('aria-label', label); b.append(icon(name)); b.addEventListener('click', () => { b.blur(); fn(); }); bar.append(b); return b; };
  bar.id = 'float';
  tool('grow', '크게 하기', () => (nest ? stretch(widest()) : grow()));
  tool('size', '크기 바꾸기', () => { mem.size = (mem.size + 1) % WIDTHS.length; keep(); if (nest) stretch(WIDTHS[mem.size]); else shrink(); });
  tool('tint', '투명도 설정', () => tint());
  const tune = tool('music', '음악', () => { sound.flip('music'); listen(); }), ear = tool('sound', '배경소리', () => { sound.flip('nature'); listen(); });
  const listen = () => { tune.replaceChildren(icon(sound.music ? 'music' : 'nomusic')); ear.replaceChildren(icon(sound.nature ? 'sound' : 'mute')); };
  if (!nest) tool('hide', '내려 두기', () => desk.window.hide().catch(quiet));
  for (const type of ['pointerdown', 'pointerup']) bar.addEventListener(type, (e) => e.stopPropagation());
  const grip = document.createElement('div');
  grip.id = 'grip';
  grip.title = '잡고 옮기기';

  const show = (small) => { mini = small; document.body.classList.toggle('mini', small); document.body.classList.toggle('float', floating && !small); listen(); change(); };
  /** 풍경을 얼마나 비치게 할지. 단추와 막대는 풍경 밖에 있어서 늘 또렷하다 */
  const fade = () => document.documentElement.style.setProperty('--see', mem.see);
  /** 창이 화면의 어느 구석에 가까운가. 크기가 바뀌어도 그 구석은 그대로 있다 */
  async function corner() {
    const b = await desk.window.getBounds(), x = b.x + b.width / 2 - (screen.availLeft || 0), y = b.y + b.height / 2 - (screen.availTop || 0);
    return `${y > screen.availHeight / 2 ? 'bottom' : 'top'}_${x > screen.availWidth / 2 ? 'right' : 'left'}`;
  }
  const box = (width) => ({ width: Math.round(width), height: Math.round((width * 9) / 16) });
  async function shrink() {
    if (!mini) show(true);
    await desk.window.place({ pin: await corner(), ...box(WIDTHS[mem.size]) });
    mark();
  }
  async function grow() {
    const dpr = devicePixelRatio || 1, most = Math.min(screen.availWidth * 0.86, (screen.availHeight * 0.86 * 16) / 9), k = Math.max(1, Math.floor((most * dpr) / 640));      // 점이 또렷하게 정수 배로
    await desk.window.place({ pin: await corner(), ...box(Math.min(most, (640 * k) / dpr)) });
    show(false);
    desk.window.show().catch(quiet);
  }
  /** 작은 창을 둔 자리를 적어 둔다 */
  async function mark() {
    if (!mini) return;
    const b = await desk.window.getBounds().catch(() => null);
    if (b && (mem.at?.x !== b.x || mem.at?.y !== b.y)) { mem.at = { x: b.x, y: b.y }; keep(); }
  }
  /** 지난번 자리가 아직 화면 안에 있으면 거기에, 아니면 오른쪽 아래 구석에 놓는다 */
  async function settle() {
    const size = box(WIDTHS[mem.size]), at = mem.at, all = at && await desk.screen.getAllDisplays().catch(() => []), mid = at && [at.x + size.width / 2, at.y + size.height / 2];
    show(true);
    if (all?.some(({ workArea: w }) => mid[0] > w.x && mid[0] < w.x + w.width && mid[1] > w.y && mid[1] < w.y + w.height)) await desk.window.setBounds({ ...at, ...size });
    else await desk.window.place({ anchor: 'bottom_right', margin: 18, ...size });
    desk.window.setVisibleOnAllWorkspaces(true).catch(quiet);
    watch();
  }
  /** 마우스가 창 위에 오면 단추를 보여 준다. 창을 잡아끄는 자리에서는 마우스 움직임을 받을 수 없어서 자리를 물어본다 */
  let watching = 0;
  function watch() {
    if (watching) return;
    watching = setInterval(async () => {
      if (!mini || document.hidden) return;
      const p = await desk.screen.getCursorScreenPoint().catch(() => null);
      bar.classList.toggle('near', !p || (p.x >= screenX && p.x < screenX + innerWidth && p.y >= screenY && p.y < screenY + innerHeight));
    }, 220);
    setInterval(mark, 3000);
    // 크게 하다가 다른 곳을 누르면 도로 작아진다
    let away = 0;
    addEventListener('blur', () => { clearTimeout(away); away = setTimeout(() => { if (!mini && !document.hasFocus()) shrink().catch(quiet); }, 1500); });
    addEventListener('focus', () => clearTimeout(away));
  }
  /** 떠 있는 창으로 바꾼다. 모양이 바뀌면 창이 다시 만들어지면서 게임이 다시 켜지고, 그때 이어서 자리를 잡는다 */
  async function float() {
    const now = (await desk.window.getOptions().catch(() => null))?.applied;
    if (!(now?.frame === false && now?.alwaysOnTop && (mem.solid || now?.transparent))) {
      const t = Date.now();
      if (mem.tries.filter((v) => t - v < 40000).length > 2) return say('작은 창으로 바꾸지 못했어요', '앱을 껐다가 다시 켜 주세요');      // 끝없이 다시 켜지는 일을 막는다
      mem.tries = [...mem.tries, t].slice(-4);
      keep();
      const r = await desk.window.setOptions(mem.solid ? SOLID : STYLE).catch((e) => { if (mem.solid || /^EPERM/.test(e?.message)) throw e; mem.solid = 1; keep(); return desk.window.setOptions(SOLID); });
      if (r.reloading) return;
      if (r.applied === 'next_open') return say('다음에 켤 때 작은 창으로 떠요', '앱을 껐다가 다시 켜 주세요');
    }
    floating = true;
    glass = !mem.solid;
    document.documentElement.classList.toggle('glass', glass);
    fade();
    await settle().catch(() => addEventListener('focus', () => settle().catch(quiet), { once: true }));      // 창이 내려가 있으면 다시 올라왔을 때 자리를 잡는다
  }
  /** 앱으로 처음 켰을 때 한 번 묻는다 */
  const invite = () => note('화면 구석에 작게 띄워 둘까요?', ['뒤가 비치게 투명도를 조절할 수 있어요.', fresh && '다른 곳에서 하던 기록은 Ctrl+V로 옮겨 올 수 있어요.'], [['띄우기', () => ask().catch(quiet)], ['나중에', shut, 'no']]);
  async function ask() {
    shut();
    const got = await desk.permissions.request(['overlay']).then((m) => m.overlay, () => 'prompt');
    const allowed = got === 'granted' || (got === 'denied' && (await desk.permissions.manage().catch(quiet), await desk.permissions.state('overlay').catch(() => '')) === 'granted');      // 전에 거절했으면 허락을 바꾸는 창을 연다
    if (!allowed) return say('아직 띄울 수 없어요', '떠 있는 창을 허락해 주세요');
    await float().catch(() => say('작은 창으로 바꾸지 못했어요', 'Claude 앱에서 먼저 앱으로 설치해 주세요'));
  }

  // ---------------------------------------------------------------- 위젯 파일의 떠 있는 창
  const widest = () => { const dpr = devicePixelRatio || 1, most = Math.min(screen.availWidth * 0.78, (screen.availHeight * 0.74 * 16) / 9), k = Math.floor((most * dpr) / 640) / dpr; return 640 * k >= WIDE + 60 ? 640 * k : most; };      // 될 수 있으면 점이 또렷한 정수 배로
  /** 떠 있는 창의 크기를 바꿔 달라고 창을 연 화면에 부탁한다. 누른 바로 그때만 된다 */
  const stretch = (width) => parent.postMessage({ fishing: 'size', ...box(width) }, '*');
  /** 떠 있는 창을 열고 그 안에서 게임을 켠다. 이 화면의 게임은 저장하고 잠들었다가, 창이 닫히면 이어서 한다 */
  async function launch() {
    let w = null;
    try { w = await documentPictureInPicture.requestWindow(box(WIDTHS[mem.size])); } catch (e) { return say('작은 창을 띄우지 못했어요', `한 번 더 눌러 주세요 (${e.name})`); }
    doze();
    const f = w.document.createElement('iframe');
    w.document.title = document.title;
    w.document.body.style.cssText = 'margin:0;background:#10202a;overflow:hidden';
    f.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0';
    f.allow = 'autoplay';
    f.title = document.title;
    f.src = `${location.href.split('#')[0]}#widget`;
    w.document.body.append(f);
    w.addEventListener('message', (e) => {
      const d = e.data;
      if (e.source !== f.contentWindow || d?.fishing !== 'size' || !isNum(d.width) || !isNum(d.height)) return;
      try { w.resizeTo(d.width + w.outerWidth - w.innerWidth, d.height + w.outerHeight - w.innerHeight); } catch { /* 누른 지 오래됐으면 그대로 둔다 */ }
    });
    w.addEventListener('pagehide', () => setTimeout(() => location.reload(), 60));          // 작은 창에서 하던 기록으로 다시 켠다
    document.title = '낚시 중 (닫지 마세요)';
    document.body.classList.add('doze');
    note('작은 창에서 낚시하고 있어요', '이 탭을 닫으면 작은 창도 같이 닫혀요. 그대로 두고 다른 일을 하세요.', [['여기로 되돌리기', () => w.close()]]);
  }
  let swapped = false;                                                          // 방금 다른 기록을 이어받아서 여기 있던 것과 바뀌었는가
  const open = () => note('화면 구석에 작게 띄워 둘까요?', [host ? '작은 창에서도 눌러서 낚을 수 있어요.' : '작은 창에서 알아서 낚시해요.', fresh && '다른 곳에서 하던 기록은 Ctrl+V로 옮겨 올 수 있어요.'], [['띄우기', () => (host ? launch() : pop())], ['여기서 하기', shut, 'no'], swapped ? ['바꾸기 전 기록으로', undo, 'no'] : ['기록 복사하기', copy, 'no']]);
  /** 창이 좁으면 풍경만, 넓히면 보통 게임처럼 */
  function settleNest() {
    state = 'nest';
    stage.append(bar);
    document.body.classList.add('nest');
    let first = true;
    const look = () => { const small = innerWidth < WIDE; if (first || small !== mini) { first = false; show(small); } };
    addEventListener('resize', look);
    queueMicrotask(look);
  }

  // ---------------------------------------------------------------- 기록 옮기기
  async function copy() {
    store();
    const words = JSON.stringify(gather());
    try { await navigator.clipboard.writeText(words); } catch { return say('기록을 복사하지 못했어요', '한 번 더 눌러 주세요'); }
    say('기록을 복사했어요', '옮겨 갈 게임 화면을 한 번 누르고 Ctrl+V를 누르세요');
  }
  /** 가져온 기록과 여기 있는 기록 가운데 고른다. 어느 쪽인지 헷갈리지 않게 단추에 숫자를 적는다 */
  function offer(rec, held) {
    store();
    const back = () => { settled(rec); shut(); if (packed || (own && desktop)) open(); }, take = () => { if (!adopt(rec)) say('기록을 옮기지 못했어요', '저장할 자리가 모자라요'); };
    if (!held) return note('이 기록으로 바꿀까요?', [`가져온 기록  ${brief(rec)}`, `지금 기록  ${brief(gather())}`], [['그만두기', back, 'no'], ['바꾸기', take]]);
    note('기록이 두 개예요. 이어서 할 것을 고르세요', '', [[`여기서 하던 것: ${brief(gather(), false)}`, back, 'wide'], [`${packed ? '파일에 담긴 것' : '링크에서 온 것'}: ${brief(rec, false)}`, take, 'wide']]);
  }
  addEventListener('paste', (e) => { const rec = parse(e.clipboardData?.getData('text') || ''); if (rec) { e.preventDefault(); offer(rec, false); } });

  // ---------------------------------------------------------------- 작은 창이 막힌 화면: 제 창을 띄울 수 있는 홈페이지로 건너간다
  const saver = own ? Promise.resolve(null) : Promise.resolve(window.claude?.use?.('downloads')).catch(() => null);
  let making = null;
  /** 홈페이지를 권한다. 하던 기록을 주소 끝에 붙여 보내서 그대로 이어지게 한다. 인터넷 없이 하고 싶으면 파일로도 받을 수 있다 */
  async function cross(title) {
    store();
    const tail = await squeeze(gather()).catch(() => ''), box = await Promise.race([saver, new Promise((r) => setTimeout(r, 1200, null))]);
    note(title, [`1. 아래 초록 단추로 홈페이지를 열어요${tail ? ' (하던 기록도 같이 가요)' : ''}`, '2. 열린 화면에서 띄우기를 눌러요'], [['홈페이지 열기', HOME + (tail && `#r=${tail}`)], ...(box ? [['파일로 받기', (b) => hand(box, b), 'no']] : []), ['닫기', shut, 'no']]);
  }
  /** 위젯 파일 한 장을 내려받게 한다 */
  async function hand(box, b) {
    b.disabled = true;
    b.textContent = '담는 중…';
    const make = await (making ||= prepare().catch(() => (making = null)));
    if (!make) { shut(); return say('파일을 만들지 못했어요', '잠시 뒤에 다시 눌러 주세요'); }
    store();
    try { await box.save({ filename: PAPER, data: make(gather()) }); } catch (e) { shut(); return e?.code === 'declined' ? undefined : say('파일을 받지 못했어요', `다시 눌러 주세요 (${e?.code || e?.name || '?'})`); }
    note('위젯 파일을 받았어요', ['브라우저 오른쪽 위에 뜬 파일을 눌러 열고, 띄우기를 누르세요.', '파일을 바탕화면에 옮겨 두면 언제든 켤 수 있어요.'], [['알겠어요', shut]]);
  }
  /** 이 화면에서 작은 창을 띄우지 못했다: 까닭에 맞는 길을 알려 준다 */
  function blocked() {
    if (!('documentPictureInPicture' in window || HTMLVideoElement.prototype.requestPictureInPicture)) return say('이 브라우저에는 작은 창 기능이 없어요', '크롬이나 엣지로 열어 주세요');
    if (own) return say('작은 창을 띄우지 못했어요', '한 번 더 눌러 주세요');
    return cross('위젯은 게임 홈페이지에서 바로 띄워요');
  }
  /** 영상으로 비추는 창이 처음 떴을 때 한 번, 직접 낚을 수 있는 위젯도 있다고 알린다 */
  function mention() {
    if (mem.told) return;
    mem.told = 1;
    keep();
    cross('지금 뜬 창은 보기만 돼요. 눌러서 낚는 위젯은 홈페이지에 있어요');
  }

  // ---------------------------------------------------------------- 브라우저의 작은 창
  const pip = { on: false, video: null, send: quiet, ready: null, c: null, g: null, tag: null, until: 0 };
  const canPip = () => !!document.pictureInPictureEnabled && !!HTMLVideoElement.prototype.requestPictureInPicture;
  const desktop = !/android|iphone|ipad|mobile/i.test(navigator.userAgent);          // 휴대폰이 아니라 컴퓨터인가 (화면을 손으로 누를 수 있는 노트북도 컴퓨터다)
  /** 풍경을 받아 비출 영상을 준비한다. 단추에 마우스를 올릴 때 미리 해 두면 누르는 순간 바로 뜬다 */
  function arm() {
    pip.until = performance.now() + 5000;                                           // 뜨기 전에도 잠깐은 풍경을 비춰 둔다
    if (pip.video) return pip.ready;
    const c = (pip.c = document.createElement('canvas')), video = (pip.video = document.createElement('video'));
    c.width = 1280; c.height = 720;
    pip.g = c.getContext('2d', { alpha: false });
    pip.g.imageSmoothingEnabled = false;
    Object.assign(video, { muted: true, playsInline: true, autoplay: true });
    video.id = 'pip';
    if (window.MediaStreamTrackGenerator && window.VideoFrame) { // 탭이 가려져도 그림이 끊기지 않는 길
      const track = new MediaStreamTrackGenerator({ kind: 'video' }), out = track.writable.getWriter();
      video.srcObject = new MediaStream([track]);
      pip.send = () => { if (out.desiredSize > 0) { const f = new VideoFrame(c, { timestamp: Math.round(performance.now() * 1000) }); out.write(f).catch(() => f.close()); } };
    } else video.srcObject = c.captureStream(30);
    video.addEventListener('enterpictureinpicture', () => { pip.on = true; pulse(33); change(); if (!own) mention(); });
    video.addEventListener('leavepictureinpicture', () => { pip.on = false; pulse(0); change(); });
    document.body.append(video);
    pip.g.fillStyle = '#10202a';
    pip.g.fillRect(0, 0, 1280, 720);
    const start = setInterval(() => { if (video.readyState > 1) clearInterval(start); else pip.send(); }, 60);      // 그림이 이어져 들어와야 영상이 시작된다
    return (pip.ready = video.play().catch(quiet));
  }
  /** 탭이 가려지면 브라우저가 그리기를 멈춘다. 그동안은 따로 도는 시계가 대신 깨운다 */
  let clock = null;
  function pulse(ms) {
    if (!clock) {
      if (!ms) return;
      try { clock = new Worker(URL.createObjectURL(new Blob(['let t=0;onmessage=(e)=>{clearInterval(t);if(e.data)t=setInterval(()=>postMessage(0),e.data)}'], { type: 'text/javascript' }))); } catch { return; }
      clock.onmessage = () => { if (document.hidden && pip.on) tick(performance.now()); };
    }
    clock.postMessage(ms);
  }
  async function pop() {
    if (document.pictureInPictureElement) return document.exitPictureInPicture().catch(quiet);
    if (!canPip()) return blocked();
    arm();
    try { await pip.ready; await pip.video.requestPictureInPicture(); } catch { await blocked(); }
  }
  function caption() {
    const n = pip.tag, g = pip.g, age = (performance.now() - n.t) / 1000;
    if (age > 5) { pip.tag = null; return; }
    g.save();
    g.globalAlpha = Math.min(1, age * 5, (5 - age) * 2.5);
    g.font = "24px Galmuri11, 'Galmuri11 Full', sans-serif";
    const pic = n.pic?.plain || n.pic, z = n.pic?.plain ? 1 : 2, pw = pic ? pic.width * z : 0, wide = Math.max(g.measureText(n.title).width, g.measureText(n.sub).width), w = 24 + (pw ? pw + 16 : 0) + wide + 12;
    g.fillStyle = 'rgba(23,32,44,.78)'; g.fillRect(16, 16, w, 92);
    if (pic) g.drawImage(pic, 28, 62 - (pic.height * z) / 2, pw, pic.height * z);
    g.textBaseline = 'middle';
    g.fillStyle = '#fbf1d8'; g.fillText(n.title, 28 + (pw ? pw + 16 : 0), 46); g.fillStyle = '#d9cfb4'; g.fillText(n.sub, 28 + (pw ? pw + 16 : 0), 80);
    g.restore();
  }

  // ---------------------------------------------------------------- 앱으로 설치하기
  /** 누른 바로 그때 불러야 한다 */
  const setup = () => { shut(); return install.request().then((s) => { if (s === 'installed') say('앱으로 설치하고 있어요', '끝나면 새로 생긴 고양이와 낚시 위젯 앱을 열어 주세요'); else if (s !== 'cancelled') say('지금은 설치할 수 없어요', '잠시 뒤에 다시 눌러 주세요'); }, quiet); };
  /** 설치할 수 없는 화면(브라우저, 휴대폰)에서 열었다 */
  function guide() { if (!state) note('비치는 위젯은 Claude 데스크톱 앱에서 설치해요', ['PC의 Claude 앱에서 이 화면을 열면 설치 단추가 나와요.', '그냥 게임만 하려면 홈페이지에서 하세요.'], [['홈페이지 열기', HOME], ['닫기', shut, 'no']]); }

  // ---------------------------------------------------------------- 어디에서 켜졌는지 알아보기
  if (nest) settleNest();
  else if (!own) (async () => {
    const lost = setTimeout(guide, 9000), all = await Promise.resolve(window.claude?.use?.('desktop')).catch(() => null);
    clearTimeout(lost);
    install = all?.install || null;
    if (all?.window) {
      desk = all;
      document.body.append(bar, document.getElementById('tint'));                    // 비치는 풍경 밖에 두어야 단추와 투명도 막대가 또렷하다
      stage.append(grip);
      sketch().then((png) => desk.app.dock.setIcon(png)).catch(quiet);
      state = 'app';
      change();
      let may = '';
      for (let i = 0; i < 8 && !['granted', 'prompt', 'denied'].includes(may); i++) { if (i) await new Promise((r) => setTimeout(r, 1000)); may = await desk.permissions.state('overlay').catch(() => ''); }      // 앱이 막 켜질 때는 아직 모른다고 할 수 있다
      if (may === 'granted') await float().catch(quiet); else if (may !== 'denied') invite();      // 지난번에 허락했으면 켜자마자 작은 창으로, 거절했으면 조르지 않는다
    } else {
      const s = await Promise.resolve(install?.state()).catch(() => '');
      if (!(s === 'available' || (s === 'installed' && install.open))) return guide();
      state = s;
      change();
      if (s === 'available') note('비치는 위젯으로 설치할까요?', '바탕화면 구석에 늘 떠 있고, 투명도를 조절할 수 있어요.', [['위젯 설치', setup], ['나중에', shut, 'no']]);
      else note('위젯이 설치되어 있어요', '', [['위젯 열기', () => { shut(); install.open().catch(quiet); }], ['여기서 하기', shut, 'no']]);
    }
  })().catch(quiet);

  return {
    /** 단추에 적을 말과 설명. 쓸 수 없는 곳이면 빈 말 */
    get button() {
      const [word, about] = state === 'app' || nest ? ['작게', '구석에 작게 두기'] : state === 'available' ? ['위젯 설치', '바탕화면 위젯으로 설치하기'] : state === 'installed' ? ['위젯 열기', '바탕화면 위젯 열기'] : pip.on ? ['위젯 끄기', '작은 창 닫기'] : desktop ? ['위젯', '작은 창으로 띄우기'] : ['', ''];      // 막힌 화면에서도 단추는 보여 주고, 누르면 다른 길을 알려 준다
      return { word, about, floating: mini || pip.on };
    },
    /** 작은 모습으로 떠 있는가: 이때는 저절로 낚는다 */
    get small() { return mini || pip.on; },
    get mini() { return mini; },
    /** 위젯 전체가 얼마나 진한가 (0.2 ~ 1). 비치는 창으로 작게 떠 있을 때가 아니면 null */
    get see() { return glass && mini ? mem.see : null; },
    fade(v, keepIt) { mem.see = v; fade(); if (keepIt) keep(); },
    /** 작은 채로도 눌러서 낚을 수 있는가 */
    get handy() { return nest; },
    /** 앱인데 아직 작은 창을 허락받지 않았는가 */
    get fresh() { return state === 'app' && !floating; },
    arm() { if (!state && !host && desktop && canPip()) arm(); },
    /** 게임이 다 켜졌다. came 은 예전 링크에서 들고 온 기록이 어떻게 됐는지 (records.js 의 arrive). 제 창을 띄울 수 있는 화면이면 띄울지 묻는다 (휴대폰에는 그런 창이 없다) */
    begin(came = '') {
      if (nest || !own) return;
      swapped = came === 'swapped';
      if (came === 'moved' || came === 'swapped') say('하던 기록으로 이어졌어요', brief(gather(), false));
      if (came === 'broken') say('기록을 읽지 못했어요', '안내 화면에서 다시 한 번 눌러 주세요');
      if (came === 'ask') return offer(parse(window.__carried), true);
      if (!packed && !desktop) return;
      const rec = parse(window.__carried || '');
      if (rec) offer(rec, true); else if (host || canPip()) open(); else note('작은 창은 크롬이나 엣지에서 띄울 수 있어요', '크롬이나 엣지로 열어 주세요.', [['알겠어요', shut]]);
    },
    /** 다른 창에서 더 나중까지 한 기록이 있어서 이 화면은 멈췄다 */
    away() { document.body.classList.add('doze'); note('다른 창에서 이어서 하고 있어요', '두 곳에서 같이 하면 기록이 섞여서, 여기는 잠시 멈췄어요.', [['여기서 이어서 하기', () => location.reload()]]); },
    /** 위젯 파일 한 장 (도구가 쓴다) */
    paper: () => prepare().then((make) => make(gather())),
    press() {
      if (nest) return stretch(WIDTHS[mem.size]);
      if (host) return launch();
      if (state === 'app') return (floating ? shrink() : ask()).catch(quiet);
      if (state === 'available') return setup();
      if (state === 'installed') return install.open().catch(quiet);
      return pop();
    },
    /** 한 장 그릴 때마다 부른다. layers 지금 보이는 화면들 */
    paint(layers) {
      if (!pip.on && !(performance.now() < pip.until)) return;
      for (const c of layers) pip.g.drawImage(c, 0, 0, 1280, 720);
      if (pip.tag) caption();
      pip.send();
    },
    /** 구석 알림을 작은 창에도 적는다 */
    tell(pic, title, sub) { if (pip.on) pip.tag = { pic, title, sub: sub || '', t: performance.now() }; },
  };
}
