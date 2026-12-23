"""들여온 이름을 안쪽에서 다시 선언해 가리는 곳, 한 함수 안에서 두 번 선언한 함수를 찾는다. 둘 다 오류 없이 엉뚱하게 돌아가서 눈에 잘 안 띈다. build.sh 가 부른다.  python3 names.py 게임폴더"""
import re, glob, sys, os
bad = 0
for f in sorted(glob.glob(sys.argv[1] + '/js/*.js')):
    if f.endswith('art.js'): continue
    s = open(f, encoding='utf8').read(); took = {n.split(' as ')[-1].strip() for b in re.findall(r'^import \{([^}]*)\}', s, re.M) for n in b.split(',') if n.strip()}
    made = re.findall(r'^([ \t]*)(?:export )?(?:async )?function (\w+)', s, re.M) + re.findall(r'^([ \t]+)(?:const|let) (\w+) = (?:async )?(?:\([^)]*\)|\w+) =>', s, re.M)
    for name in sorted({n for _, n in made} & took): print(f'{os.path.basename(f)}: 들여온 {name} 을 안에서 다시 만들어 가린다'); bad = 1
    tops = [n for ind, n in re.findall(r'^( {0,2})(?:export )?(?:async )?function (\w+)', s, re.M) if len(ind) in (0, 2)]
    for name in sorted({n for n in tops if tops.count(n) > 1}): print(f'{os.path.basename(f)}: 함수 {name} 이 두 번 있다'); bad = 1
sys.exit(bad)
