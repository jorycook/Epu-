  /* ---------- helpers for the steps about the save across builds (R2, R9, R11 to R14) ---------- */
  /* a phone on which two builds of the app are opened at one address: no service worker, so that each page is served
     the build its check gives it */
  const twoBuilds = () => phone(browser, { serviceWorkers: 'block' });
  const toTab = (pg, name) => tap(pg, { sel: '#gn-stage nav a:has-text("' + name + '")' }, 600);
  const shows = async (pg, what) => { const c = control(pg, what); return (await c.count()) > 0 && (await c.isVisible().catch(() => false)); };
  const NEWER = 'Hay una versión más nueva de la app';
  /* a field as two builds may save it: nothing, null and an empty list or table are the same */
  const canon = (x) => JSON.stringify(x == null || (typeof x === 'object' && !Object.keys(x).length) ? null : x);
  /* the fields that every build of form 1 saved and this build reads as they are (not `tp`: step R13) */
  const SAME = ['started', 'level', 'plan', 'plans', 'cur', 'done', 'tests', 'exams', 'mistakes', 'set', 'placement', 'typed', 'profile', 'exposure', 'seen', 'voice'];
  /* A day's words lesson from the day's page, in this build or in one published before: the sound page and the scene
     passed (the round «¿Te acordás?» answered right where the build has it), then `write` words written, or every
     word the lesson asks for when write is null. With all of them written the question is answered and the lesson
     ends on the day's page; else the lesson is left by its cross. → the words written in this visit, in order */
  const wordsLesson = async (pg, sid, write) => {
    await tap(pg, { sel: '#gn-stage a[href="Words.dc.html"]' }, 700);
    if (await shows(pg, 'Siguiente: las palabras')) await tap(pg, 'Siguiente: las palabras', 600);
    if (await shows(pg, '¿te acordás?')) await recallRound(pg, sid);
    if (await shows(pg, 'Siguiente: escribir')) await tap(pg, 'Siguiente: escribir', 650);
    else if ((await shows(pg, 'Siguiente: la pregunta')) && !(await shows(pg, 'Escribí la palabra primero'))) await tap(pg, 'Siguiente: la pregunta', 650);
    const list = await spellList(pg, sid);
    const wrote = [];
    for (let guard = 0; guard < 24 && (await shows(pg, 'Escribí la palabra primero')); guard++) {
      /* the word asked for: the one of the day's list that the page shows (the longest, where one holds another) */
      const on = await text(pg);
      const w = list.filter((x) => on.includes(x.gn)).sort((a, b) => b.gn.length - a.gn.length)[0];
      if (!w) throw new Error('the writing of ' + sid + ' asks for a word that is not on the day\'s list: ' + on.slice(0, 200));
      await spellOne(pg, w);
      wrote.push(w.gn);
      if (write != null && wrote.length >= write) break;
      await tap(pg, (await shows(pg, 'Siguiente: la pregunta')) ? 'Siguiente: la pregunta' : 'Siguiente:', 600);
    }
    if (write != null) { await tap(pg, { aria: 'Cerrar la lección' }, 600); return wrote; }
    const kc = await pg.evaluate((id) => { const C = window.gnCourse; const plain = C.plain || ((x) => String(x).replace(/[{}]/g, '')); const it = C.day(id).words.check; return { answer: it.answer, options: it.options.map((o) => plain(o)) }; }, sid);
    await tap(pg, exact(kc.answer + ' ' + kc.options[kc.answer - 1]), 500);
    await tap(pg, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")' }, 800);
    return wrote;
  };
  /* the sentence of a sealed day that says what the day came to («Hoy: 2 formas, 8 palabras y 4 escritas.») */
  const cameTo = (t) => (/(Hoy|En este día): [^.]*\./.exec(t) || [''])[0];
  const written = (n) => n + (n === 1 ? ' escrita' : ' escritas');

