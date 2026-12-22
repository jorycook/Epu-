import io,sys
p='/home/user/epu-gG/check/flows-test.js'
s=open(p,encoding='utf-8').read()
W='/tmp/claude-0/s/063964463969/scratchpad/gate-repair/work/'
rd=lambda f: open(W+f,encoding='utf-8').read()
def cut(s, start, end):
    i=s.index(start); j=s.index(end, i)
    return i,j
# R2
i,j=cut(s,"  await step('R2 the words written are the ones the lesson asked for'","  await step('R3 a paste and Safari")
s=s[:i]+rd('r2.js')+s[j:]
# R9
i,j=cut(s,"  await step('R9 a save that an older build wrote last'","  await step('R10 small things said right'")
s=s[:i]+rd('r9.js')+s[j:]
# helpers before R1
a="  await step('R1 the round left for later fits the day\\'s page'"
assert s.count(a)==1
s=s.replace(a, rd('r-helpers.js')+a)
# new steps before the return of partR: the first 'return {};' after R10
i=s.index("  await step('R10 small things said right'")
j=s.index("\n  return {};\n", i)
s=s[:j]+"\n"+rd('r-new.js').rstrip('\n')+"\n"+s[j:]
# the measure in R0
a="      sound: (window.__gnSoundFiles || []).length > 0,\n    };\n  });\n  await ctx.close();\n  const D1 = W.days[0];"
assert s.count(a)==1
b="      sound: (window.__gnSoundFiles || []).length > 0,\n      /* the measure of the course, as a save carries it: for each level with something written, its written sessions */\n      measure: (() => { const out = {}; C.ORDER.forEach((lv) => { const n = C.written(lv).sessions; if (n > 0) out[lv] = n; }); return out; })(),\n    };\n  });\n  await ctx.close();\n  const D1 = W.days[0];"
s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s)
print('applied')
