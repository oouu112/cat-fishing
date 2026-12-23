"""판 번호를 붙인다: 담긴 것이 하나라도 바뀌면 번호가 바뀌어서, 브라우저가 예전 파일 대신 새 파일을 받는다.  python3 stamp.py 담은폴더"""
import sys, re, os, hashlib
o = sys.argv[1] + '/'; h = hashlib.sha256()
for d, _, fs in sorted(os.walk(o)):
    for f in sorted(fs): h.update(f.encode()); h.update(open(os.path.join(d, f), 'rb').read())
v = h.hexdigest()[:8]; s = open(o + 'index.html', encoding='utf8').read()
def swap(a, b):
    global s
    s, n = re.subn(a, lambda m: b, s, flags=re.S); assert n == 1, (a, n)
swap(r'<meta name="claude:search".*?>\n<script type="application/json" id="claude-artifacts-manifest">.*?</script>\n', '<meta name="description" content="켜 두면 알아서 낚시하는 픽셀 아트 방치 게임. PC 크롬에서는 화면 구석에 작은 위젯으로 띄울 수 있어요.">\n<script>window.__web = \'%s\';</script>\n' % v)
swap(r'<script type="importmap">.*?</script>\n', '')
swap(r'<script type="module" src="js/main.js"></script>', '<script type="module" src="game.js"></script>')
swap(r'<link rel="icon" href="data:,">', f'<link rel="icon" type="image/png" href="art/app-icon.png?v={v}">')
swap(r'href="style\.css"', f'href="style.css?v={v}"'); swap(r'src="game\.js"', f'src="game.js?v={v}"')
open(o + 'index.html', 'w', encoding='utf8').write(s)
c = open(o + 'style.css', encoding='utf8').read(); c, n = re.subn(r'Galmuri11-game\.woff2\)', f'Galmuri11-game.woff2?v={v})', c); assert n == 1; open(o + 'style.css', 'w', encoding='utf8').write(c)
print('판', v)
