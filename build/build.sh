#!/bin/bash
# 올릴 판을 만든다: game 의 코드를 game.js 하나로 묶고, 필요한 파일만 site 에 담아 판 번호를 붙인다.
#   ./build/build.sh          필요한 것: node(npx), python3, pip install fonttools brotli
#   ESBUILD=길 ./build/build.sh   이미 받아 둔 esbuild 를 쓸 때
set -e
root=$(cd "$(dirname "$0")/.." && pwd); src=$root/game; out=$root/site; esbuild=${ESBUILD:-npx --yes esbuild@0.28.2}
python3 "$root/build/letters.py" "$src"          # 게임에 나오는 글자만 담은 작은 글꼴
python3 "$root/build/names.py" "$src"            # 이름이 겹쳐 엉뚱하게 도는 곳이 없는지
rm -rf "$out"; mkdir -p "$out/js" "$out/vendor/galmuri" "$out/vendor/three" "$out/vendor/noxe" "$out/vendor/barramundi"
$esbuild "$src/js/main.js" --bundle --minify --format=esm --target=es2022 --charset=utf8 --legal-comments=none "--alias:three=$src/vendor/three/build/three.module.js" "--alias:three/addons=$src/vendor/three/addons" --outfile="$out/game.js" --log-level=warning
sed -i '1i /* three.js 와 noxe-pixel-engine 을 함께 담았다. 바닥 그림(art/bed-*.png)은 pixelcore 로 구웠다. 저작권 표시는 vendor 폴더의 LICENSE.txt 에 있다. */' "$out/game.js"
cp -r "$src/art" "$src/sound" "$src/style.css" "$src/index.html" "$out/"
for n in fishart shopart lordart traceart; do cp "$src/js/$n.js" "$out/js/"; done
cp "$src"/vendor/galmuri/* "$out/vendor/galmuri/"; cp "$src/vendor/three/LICENSE.txt" "$out/vendor/three/"; cp "$src/vendor/noxe/LICENSE.txt" "$out/vendor/noxe/"; cp "$src/vendor/barramundi/LICENSE.txt" "$out/vendor/barramundi/"
touch "$out/.nojekyll"
python3 "$root/build/stamp.py" "$out"
