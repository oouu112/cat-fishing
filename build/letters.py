"""게임에 나오는 글자만 담은 작은 글꼴을 만든다 (vendor/galmuri/Galmuri11-game.woff2). 빠진 글자가 있으면 브라우저가 온전한 글꼴을 따로 받으므로 깨지지 않는다.
build.sh 가 부른다.  python3 letters.py 게임폴더   필요한 것: pip install fonttools brotli"""
import glob, os, sys; from fontTools import subset; from fontTools.ttLib import TTFont
G = sys.argv[1].rstrip('/') + '/'; src, out = G + 'vendor/galmuri/Galmuri11.woff2', G + 'vendor/galmuri/Galmuri11-game.woff2'
text = set(map(chr, range(0x20, 0x7f))) | set('·…—–‘’“”×÷°%♪←→↑↓★☆♥、。〜')
for f in glob.glob(G + 'js/*.js') + [G + 'index.html', G + 'style.css']:
    if not f.endswith('art.js'): text |= set(open(f, encoding='utf8').read())
text = {c for c in text if c >= ' '}; have = set(TTFont(src).getBestCmap()); miss = sorted(c for c in text if ord(c) not in have)
o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['*']; o.name_IDs = ['*']; o.notdef_outline = True; f = subset.load_font(src, o); s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in text]); s.subset(f); subset.save_font(f, out, o)
print(f'글자 {len(text)}개, {os.path.getsize(src) // 1024}KB → {os.path.getsize(out) // 1024}KB', '원래 글꼴에도 없는 글자: ' + ''.join(miss) if miss else '')
