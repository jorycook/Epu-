p='/home/user/epu-gG/check/flows-test.js'
s=open(p,encoding='utf-8').read()
W='/tmp/claude-0/s/063964463969/scratchpad/gate-repair/work/'
rd=lambda f: open(W+f,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, (s.count(a), a[:90])
    s=s.replace(a,b)
# wordsLesson: a lesson left open on its writing
rep("""     word the lesson asks for when write is null. With all of them written the question is answered and the lesson
     ends on the day's page; else the lesson is left by its cross. → the words written in this visit, in order */
  const wordsLesson = async (pg, sid, write) => {""", """     word the lesson asks for when write is null. With all of them written the question is answered and the lesson
     ends on the day's page; else the lesson is left by its cross, or with `stay` it is left open on its writing, the
     last word written. → the words written in this visit, in order */
  const wordsLesson = async (pg, sid, write, stay) => {""")
rep("""    if (write != null) { await tap(pg, { aria: 'Cerrar la lección' }, 600); return wrote; }""", """    if (write != null) { if (!stay) await tap(pg, { aria: 'Cerrar la lección' }, 600); return wrote; }""")
# R15 to R17 at the end of part R
a="""    await shot(page, 'R14-code-of-a-later-build');"""
i=s.index(a)
j=s.index("\n  return {};\n}\n", i)
s=s[:j]+"\n"+rd('r-tabs.js').rstrip('\n')+"\n"+s[j:]
# K7 at the end of part K's last block
a="""  }
}

/* ---------- L: the week test's «Escucha» questions are heard ----------"""
rep(a, rd('k7.js').rstrip('\n')+"\n"+a)
# L18 at the end of part L
a="""}

/* The run counts days: a mistake is due tomorrow, the day after a sealed day is the next one's."""
rep(a, rd('l18.js').rstrip('\n')+"\n"+a)
open(p,'w',encoding='utf-8').write(s)
print('applied')
