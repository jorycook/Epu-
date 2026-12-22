import sys, difflib, subprocess, re
wt, a, b, path = sys.argv[1:5]
def get(rev):
    return subprocess.run(['git','-C',wt,'show',f'{rev}:{path}'],capture_output=True,text=True,check=True).stdout.split('\n')
A, B = get(a), get(b)
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
def words(s): return re.findall(r'\s+|[^\s]+', s)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == 'equal': continue
    olds, news = A[i1:i2], B[j1:j2]
    if tag == 'replace' and len(olds) == len(news):
        for k,(o,n) in enumerate(zip(olds,news)):
            wo, wn = words(o), words(n)
            s2 = difflib.SequenceMatcher(None, wo, wn, autojunk=False)
            print(f'@@ line {j1+k+1}')
            for t, a1, a2, b1, b2 in s2.get_opcodes():
                if t == 'equal': continue
                ctxl = ''.join(wo[max(0,a1-14):a1])
                ctxr = ''.join(wo[a2:a2+10])
                print(f'   …{ctxl}[-{"".join(wo[a1:a2])}-]{{+{"".join(wn[b1:b2])}+}}{ctxr}…')
    else:
        print(f'@@ lines {j1+1}..{j2} ({tag}: {len(olds)} out, {len(news)} in)')
        for o in olds: print('   - ' + o)
        for n in news: print('   + ' + n)
