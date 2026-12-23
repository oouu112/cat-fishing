// 위젯 파일 만들기: 게임과 지금까지의 기록을 HTML 한 장에 담는다.
// 크롬은 다른 사이트 안에 들어 있는 화면에서는 작은 창을 막는다. 파일로 받아서 열면 막지 않으므로 늘 띄울 수 있다.
// 겉모양(widget.json)은 묶을 때 index.html 로 만들고, 나머지는 게임이 쓰는 파일을 그대로 읽어 담는다.
const KIND = { png: 'image/png', webp: 'image/webp', mp3: 'audio/mpeg', js: 'text/javascript', woff2: 'font/woff2' };
const read = async (path) => { const r = await fetch(new URL(path, document.baseURI)); if (!r.ok) throw new Error(`${path} ${r.status}`); return r; };
const text = (path) => read(path).then((r) => r.text());
/** 파일을 글자로 바꾼 주소 */
const spell = async (path) => {
  const bytes = await read(path).then((r) => r.arrayBuffer()), said = new Blob([bytes], { type: KIND[path.split('.').pop()] });
  return new Promise((yes, no) => { const f = new FileReader(); f.onload = () => yes(f.result); f.onerror = () => no(f.error); f.readAsDataURL(said); });
};
const tame = (code) => code.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');      // 코드 속의 글자가 HTML 로 읽히지 않게
const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c');

/** 담을 것을 모두 읽어 두고, 기록을 넣어 파일로 만드는 일을 돌려준다 */
export async function prepare() {
  const { shell, files, notices } = JSON.parse(await text('widget.json'));
  const [style, game, font, face, words, ...art] = await Promise.all([text('style.css'), text('game.js'), spell('vendor/galmuri/Galmuri11-game.woff2'), spell('art/app-icon.png'), Promise.all(notices.map(text)), ...files.map(spell)]);
  const parts = {
    style: style.replace(/@font-face[^}]*Galmuri11\.woff2[^}]*\}\n?/, '').replace('vendor/galmuri/Galmuri11-game.woff2', () => font).replace(/<\/(style)/gi, '<\\/$1'),
    icon: face,
    pack: json(Object.fromEntries(files.map((f, i) => [f, art[i]]))),
    game: tame(game),
    notices: tame(words.map((w, i) => `${notices[i]}\n${w}`).join('\n\n')),
  };
  return (record) => new Blob([shell.replace(/\{\{(\w+)\}\}/g, (all, name) => (name === 'record' ? json(record) : parts[name] ?? all))], { type: 'text/html' });
}
