p='/home/user/epu-gG/check/flows-test.js'
s=open(p,encoding='utf-8').read()
W='/tmp/claude-0/s/063964463969/scratchpad/gate-repair/work/'
rd=lambda f: open(W+f,encoding='utf-8').read()
def swap(s, start, end, new):
    assert s.count(start)==1, start
    i=s.index(start); j=s.index(end, i)
    return s[:i]+new+s[j:]
s=swap(s,"    await step('K5 a sitting saved by the build published before', async () => {","    await step('K5 a sitting given up in one tab while another tab saves'",rd('k5.js'))
s=swap(s,"    for (const commit of PUBLISHED) {\n      await step('K6 a run through the build published before","    await step('K6 a mini exam under way, beside a week test'",rd('k6.js'))
s=swap(s,"  /* ----- item 2: a run with plays, through the builds published before ----- */","  /* ----- item 3: the test's first page says what is heard, before the clock starts ----- */",rd('l9.js'))
s=swap(s,"  /* ----- item 4: a result with `read`, through the builds published before ----- */","  /* ---------- what an independent test of this part found: each repair with its check ---------- */",rd('l12.js'))
# module-level helpers beside buildOf
a="const buildOf = (pg) => pg.evaluate(() => String(window.__gnBuild || ''));\n"
assert s.count(a)==1
s=s.replace(a, a+"/* the save as it is stored, to the letter (null: nothing is stored) */\nconst storedText = (pg) => pg.evaluate((k) => localStorage.getItem(k), KEY);\n/* what the week path says in a copy of the app that found the save of a later build */\nconst NEWER_NOTICE = 'Hay una versión más nueva de la app';\n")
# the comment over PUBLISHED in part K
a="  /* f9d98cc is the build the phones ran when these checks were written, 872e705 the one before it */\n"
assert s.count(a)==1
s=s.replace(a,"  /* f9d98cc is the build the phones ran when these checks were written, 872e705 the one before it: neither knows a\n     test left under way (`runs`). Both wrote form 1, as did every build up to FORM1_NEWEST */\n")
open(p,'w',encoding='utf-8').write(s)
print('ok')
