/* Guarani course engine: the course engine of the Yaoki suite, for Guarani taught in Spanish.
 * The lessons themselves are data (gn-course-a1.js … gn-course-c2.js, made from content/*.json by tools/build-course.mjs).
 * This file is what every screen uses to read them: the six levels of the Common European Framework (A1 to C2) in one
 * app, the list of study sessions, the plan that lays them out on the calendar (up to a target date, or one a day),
 * the learner's progress, the mistake notebook's review spacing, the end-of-level exam, the placement check, the
 * small text markup the content is written in, and the Guarani text helpers (one puso, tildes kept, letters counted
 * as a reader sees them). It works the same on the design canvas and in the app. */
(function () {
  var C = window.gnCourse = window.gnCourse || {};
  var DAY = 86400000;
  var STEPS = [1, 3, 7];            /* a mistake comes back after 1 day, then 3, then 7; the third right answer in a row clears it */
  var DAYS_PER_UNIT = 7;            /* 5 study days, the review day (repaso), the week test */
  var EXAM_WEEK = 7;                /* with a target date, the last week before it is kept for review and the level exam */

  /* ---------- levels ----------
     The six levels of the CEFR (MCER) in one app. Each level's lessons are their own data file, all loaded side by
     side; one level is current at a time (state.level). Session and item ids carry the level: a1u03d4, a1u03t, b2u01d2. */
  var ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var META = {
    A1: { name: 'Acceso', can: 'Saludás, te presentás y pedís lo básico, si te hablan despacio.' },
    A2: { name: 'Plataforma', can: 'Resolvés compras, turnos y caminos, y contás lo que hiciste.' },
    B1: { name: 'Umbral', can: 'Seguís noticias y charlas sobre temas conocidos y das tu opinión con razones.' },
    B2: { name: 'Avanzado', can: 'Entendés la radio y la tele en guaraní y en jopara, y argumentás con soltura.' },
    C1: { name: 'Dominio operativo eficaz', can: 'Leés leyes e informes, elegís el registro y mediás en salud, justicia y administración.' },
    C2: { name: 'Maestría', can: 'Entendés literatura, humor e ironía, y traducís lo que casi no se puede traducir.' }
  };
  var LEVEL = 'A1';
  function all() { return window.__gnCourses || {}; }
  function dataOf(lv) { return all()[lv] || { units: [], items: {} }; }
  function data() { return dataOf(LEVEL); }
  function prefix(lv) { return String(lv || 'A1').toLowerCase(); }
  C.ORDER = ORDER;
  C.level = function () { return LEVEL; };
  C.setLevel = function (lv) { if (lv && ORDER.indexOf(lv) >= 0) LEVEL = lv; else if (!lv) LEVEL = 'A1'; return LEVEL; };
  C.meta = function (lv) { return META[lv || LEVEL] || META.A1; };
  /* run fn with another level current, for screens that compare levels (the goal screen, the level menu) */
  C.withLevel = function (lv, fn) { var was = LEVEL; C.setLevel(lv); try { return fn(); } finally { LEVEL = was; } };
  /* What of a level is written, counted in one place for all who ask (the level menu's «30 de 48 días escritos», the
     plan's arithmetic, the goal screen's plan card, the pace chips of the week path and of Progreso): its sessions (a
     day with its lessons, a week test with its questions), its days, and its units (a unit is written when its six
     days and its week test are). from: how many sessions a plan made again leaves behind it; left is then the
     written sessions from that place on.
     → { sessions, of, left, days, dayCount, units, unitCount,
         whole: every session is written, none: no session is, part: some are and some are still to be written } */
  C.written = function (lv, from) {
    return C.withLevel(lv || LEVEL, function () {
      var us = C.units();
      var list = C.sessions();
      var f = Math.max(0, Math.floor(+from || 0));
      var n = 0, left = 0, days = 0, dayCount = 0, units = 0;
      list.forEach(function (s, k) { if (s.ready) { n++; if (k >= f) left++; } });
      us.forEach(function (u) {
        (u.days || []).forEach(function (x) { dayCount++; if (x && x.grammar) days++; });
        var own = list.filter(function (s) { return s.unit === u.n; });
        if (own.length && own.every(function (s) { return s.ready; })) units++;
      });
      return { sessions: n, of: list.length, left: left, days: days, dayCount: dayCount, units: units, unitCount: us.length, whole: list.length > 0 && n === list.length, none: n === 0, part: n > 0 && n < list.length };
    });
  };
  /* the levels of the app, in course order: whether any of their days are written, and how big they are */
  C.levels = function () {
    return ORDER.map(function (lv) {
      var w = C.written(lv);
      return { level: lv, name: META[lv].name, can: META[lv].can, ready: w.days > 0, written: w.days, days: w.dayCount, units: w.unitCount };
    });
  };
  /* the level a session or item id belongs to */
  C.levelOf = function (id) { var m = /^([abc][12])/i.exec(id || ''); return m ? m[1].toUpperCase() : 'A1'; };
  /* the level after this one, or null after C2 */
  C.nextLevel = function (lv) { var i = ORDER.indexOf(lv || LEVEL); return i >= 0 && i < ORDER.length - 1 ? ORDER[i + 1] : null; };

  /* ---------- Guarani text ----------
     One puso everywhere: the apostrophe U+0027. Typed text may bring ’ ‘ ʼ ´ ` instead (a phone's smart punctuation
     turns ' into ’), so everything typed or compared goes through norm(). Tildes are kept: a and ã are different
     letters. Unicode has no single g̃: it is g + U+0303 and stays two code points after NFC, so text is cut and
     counted by graphemes (chars), never by code units. */
  var PUSO = /[’‘ʼ´`ʹʻ]/g;
  C.norm = function (s) {
    var t = String(s == null ? '' : s);
    if (t.normalize) t = t.normalize('NFC');
    return t.replace(PUSO, "'");
  };
  /* for matching typed answers: one puso, NFC, lower case, single spaces, no end punctuation */
  C.fold = function (s) {
    return C.norm(s).toLowerCase().replace(/\s+/g, ' ').replace(/^[\s¿¡"«]+|[\s.,;:!?"»]+$/g, '');
  };
  /* the letters as a reader sees them: g̃ and ẽ are one each */
  C.chars = function (s) {
    var t = C.norm(s);
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      try { return Array.from(new Intl.Segmenter('gn', { granularity: 'grapheme' }).segment(t), function (x) { return x.segment; }); } catch (e) {}
    }
    return t.match(/[\s\S][̀-ͯ]*/g) || [];
  };
  /* a slice of text that never cuts a letter in two (for quotes in the notebook) */
  C.cut = function (s, n) {
    var cs = C.chars(s);
    return cs.length > n ? cs.slice(0, Math.max(1, n - 1)).join('') + '…' : cs.join('');
  };
  var NASAL = { 'ã': 'a', 'ẽ': 'e', 'ĩ': 'i', 'õ': 'o', 'ũ': 'u', 'ỹ': 'y', 'Ã': 'A', 'Ẽ': 'E', 'Ĩ': 'I', 'Õ': 'O', 'Ũ': 'U', 'Ỹ': 'Y' };
  var ACUTE = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ý': 'y', 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ý': 'Y' };
  function strip(s, what) {
    var t = s;
    if (what.puso) t = t.replace(/'/g, '');
    if (what.nasal) t = t.replace(/[ãẽĩõũỹÃẼĨÕŨỸ]/g, function (c) { return NASAL[c]; }).replace(/̃/g, '');
    if (what.acento) t = t.replace(/[áéíóúýÁÉÍÓÚÝ]/g, function (c) { return ACUTE[c]; }).replace(/́/g, '');
    return t;
  }
  function count(s, re) { var m = s.match(re); return m ? m.length : 0; }
  /* Check a typed Guarani word against the answer and name what is off, the way a teacher would: the puso, the nasal
     tilde, the accent, or other letters. ok is exact (after norm and case); near means only marks are off.
     issues: [{ k: 'puso' | 'nasal' | 'acento' | 'letras', more: true when the learner put one too many }] */
  C.spell = function (typed, answer) {
    var a = C.fold(typed);
    var b = C.fold(answer);
    if (a === b) return { ok: true, near: false, issues: [], at: -1 };
    var keys = ['puso', 'nasal', 'acento'];
    var sets = [[0], [1], [2], [0, 1], [0, 2], [1, 2], [0, 1, 2]];
    for (var i = 0; i < sets.length; i++) {
      var what = {};
      sets[i].forEach(function (k) { what[keys[k]] = true; });
      if (strip(a, what) === strip(b, what)) {
        var issues = sets[i].map(function (k) {
          var key = keys[k];
          var re = key === 'puso' ? /'/g : key === 'nasal' ? /[ãẽĩõũỹ̃]/g : /[áéíóúý́]/g;
          return { k: key, more: count(a, re) > count(b, re) };
        });
        return { ok: false, near: true, issues: issues, at: firstDiff(a, b) };
      }
    }
    return { ok: false, near: false, issues: [{ k: 'letras', more: false }], at: firstDiff(a, b) };
  };
  function firstDiff(a, b) {
    var x = C.chars(a), y = C.chars(b);
    for (var i = 0; i < Math.max(x.length, y.length); i++) if (x[i] !== y[i]) return i;
    return -1;
  }
  /* what to tell the learner about each issue (Spanish, short) */
  C.spellNote = function (issue) {
    if (!issue) return '';
    if (issue.k === 'puso') return issue.more ? 'Sobra un puso (\')' : 'Falta el puso (\')';
    if (issue.k === 'nasal') return issue.more ? 'Sobra una tilde nasal (~)' : 'Falta la tilde nasal (~)';
    if (issue.k === 'acento') return issue.more ? 'Esta palabra no lleva acento escrito' : 'Falta el acento (´)';
    return 'Revisá las letras';
  };

  /* ---------- text markup ----------
     {ndajapói}        highlighted (the form being taught; works inside a word: {nd}ajapo{i}, óga{pe})
     [ñande|incl.]     a small gloss above the base (shown on demand; never in exam conditions)
     _réra_            underlined (the word a question asks about)
     ^ko'ẽrõ^          a clue: plain until the answer is shown, then marked (clue:'line' underlines it, clue:'mark' highlights it)
     Options: ruby:false drops glosses (exam conditions), hl:false shows highlights as plain text. */
  C.rich = function (src, opt) {
    opt = opt || {};
    var out = [];
    var hl = false;
    var line = false;
    var clue = false;
    var buf = '';
    function seg(t, r, blank) {
      if (!t && !blank) return;
      var on = (hl && opt.hl !== false) || (clue && opt.clue === 'mark');
      out.push({
        t: t,
        r: r || '',
        ruby: !!r,
        plain: !r && !blank,
        blank: !!blank,
        bg: on ? '#FFE9B0' : 'transparent',
        pad: on ? '0 2px' : '0',
        ws: on ? 'nowrap' : 'normal',
        line: line ? '2px solid #1B2440' : clue && opt.clue === 'line' ? '3px solid #F2B43A' : 'none'
      });
    }
    function flush() { seg(buf); buf = ''; }
    var s = C.norm(src);
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      /* the blank of a question, "(   )": one segment with blank: true, drawn by every screen as the same empty box */
      if (ch === '(' && s.slice(i, i + 5) === '(   )') { flush(); seg('', '', true); i += 4; continue; }
      if (ch === '{' || ch === '}') { flush(); hl = ch === '{'; continue; }
      if (ch === '_') { flush(); line = !line; continue; }
      if (ch === '^') { flush(); clue = !clue; continue; }
      if (ch === '[') {
        var end = s.indexOf(']', i);
        var bar = s.indexOf('|', i);
        if (end > i && bar > i && bar < end) {
          flush();
          var base = s.slice(i + 1, bar);
          var gloss = s.slice(bar + 1, end);
          if (opt.ruby === false) seg(base);
          else seg(base, gloss);
          i = end;
          continue;
        }
      }
      buf += ch;
    }
    flush();
    return out;
  };
  /* the same text with all markup removed, for labels, the notebook and screen readers */
  C.plain = function (src) {
    return C.norm(src).replace(/\[([^|\]]*)\|[^\]]*\]/g, '$1').replace(/[{}_^]/g, '');
  };
  /* A Spanish line that quotes Guarani (a day's title, a sound focus): its pieces in order, [{ t, gn, es }], so a screen
     that builds a line of its own around it can wrap the Guarani in lang="gn". Only what is surely Guarani is marked: a
     word with a letter Spanish never writes (ã ẽ ĩ õ ũ ỹ, ý, g̃) or with a puso between two letters. A word that could
     be either (óga, che) stays with the Spanish around it. */
  var TILDE = String.fromCharCode(0x303), ACCENT = String.fromCharCode(0x301); /* the combining tilde (of g̃) and acute */
  var LETTER = '[A-Za-záéíóúýüñÁÉÍÓÚÝÜÑãẽĩõũỹÃẼĨÕŨỸ' + TILDE + ACCENT + ']';
  var WORD = new RegExp(LETTER + '+(?:\'' + LETTER + '+)*', 'g');
  var ANY_LETTER = new RegExp(LETTER);
  var GN_ONLY = new RegExp('[ãẽĩõũỹÃẼĨÕŨỸýÝ]|[gG]' + TILDE + '|\'');
  C.mixed = function (src) {
    var t = C.plain(src);
    var out = [];
    var at = 0;
    function push(text, gn) {
      if (!text) return;
      var last = out[out.length - 1];
      var before = out[out.length - 2];
      /* two Guarani words with only a space between them are one piece (ã ẽ ĩ) */
      if (gn && last && before && before.gn && /^\s+$/.test(last.t)) { out.pop(); before.t += last.t + text; }
      else if (last && last.gn === gn) last.t += text;
      else out.push({ t: text, gn: gn, es: !gn });
    }
    t.replace(WORD, function (w, k) {
      if (!GN_ONLY.test(w)) return w;
      push(t.slice(at, k), false);
      push(w, true);
      at = k + w.length;
      return w;
    });
    push(t.slice(at), false);
    return out;
  };
  /* ---------- Spanish or Guarani: one rule for every screen ----------
     A question is asked in one language and answered in the other as often as not («Qué significa» has a Guarani word
     and four Spanish meanings), so a screen that prints one (the exam-style runner, the notebook, its review) gives the
     question, each option and each line of a result its own lang, and asks here which it is. C.langOf(text, item) →
     'es' or 'gn'. item is the question the text belongs to, when there is one. The rule, in order:
       1. what a mediation item prints is relayed in Spanish;
       2. the language of a line is that of its own words: not of what it quotes between « » (a Spanish line quotes
          Guarani), nor of a stage direction in brackets, nor of the speaker's name before a colon («Vendedor:»). A
          line with ¿ or ¡ is Spanish;
       3. its words vote. For Guarani: a word with a letter only Guarani writes (ã ẽ ĩ õ ũ ỹ, ý, g̃, a puso inside it),
          two votes, and a word the course writes in its Guarani fields and not, or hardly, in its Spanish ones, one.
          For Spanish: a small word Spanish cannot do without (el, de, que, con…), two votes, unless the course has
          it as a Guarani word of its own (y, «agua»; the suffix -me), and a word of the Spanish fields alone, one. A
          word both sides write (a loan) and a name (of a person, of a town: written with a capital inside a
          sentence, never without) vote for neither. «a» before a capital is the Spanish preposition («A Itauguá.»),
          two votes: Guarani writes its a- joined to the verb;
       4. a text whose words settle nothing (a name alone, «pihareve», a line that is only a blank) takes the
          language of the item's options together, when they lean one way by two votes or more: the options of one
          question are nearly always in one language;
       5. failing that, Spanish when the item's question is one Spanish question and nothing else (it opens with
          ¿, and holds no blank to fill and no Guarani of its own): «¿Adónde va la mujer?» answered with the names
          of four towns is answered in Spanish. A question that sets a scene in Spanish and asks for a Guarani
          word («… ¿Cómo se escribe en guaraní?») is not that: its options, right or misspelt, are Guarani;
       6. and failing that it is Guarani, as an answer of this course most often is.
     The word lists are counted once from the course data that is loaded (every level): the Guarani fields (a word,
     an example, a form, a tile, a passage, a line of a dialogue) and the Spanish ones (a gloss, a translation, a
     scene's name), so a unit written later brings its own words. A Spanish gloss now and then cites the Guarani it
     explains («casa, después de che»), and a Guarani field a Spanish note, so a word belongs to the side that writes
     it more than twice as often as the other. */
  var ES_SMALL = {};
  'el la las los lo le les un una de del al en es son soy sos se que qué cómo cuál quién quiénes dónde cuándo cuánto y con por para su sus no sí si me te tu vos yo nos esta este ellos ellas hola bien buen buenas gracias perdón mañana tarde noche hasta señor doña otro otra otras'.split(' ').forEach(function (w) { ES_SMALL[w] = 1; });
  var BRACKETS = /\([^()]*\)/g;
  var SPEAKER = /(^|\n)\s*(?:[A-ZÑÁÉÍÓÚ][^\s:]*\s?){1,2}:(?=\s|$)/g;
  var lexicon = null;
  function wordsOf(s) { return C.plain(s == null ? '' : String(s)).match(WORD) || []; }
  function lexiconOf() {
    if (lexicon) return lexicon;
    var gn = {}, es = {}, small = {}, cap = {}, low = {};
    /* a name: a word that some sentence writes with a capital after its first word, and none without */
    function cases(s) {
      var t = C.plain(s == null ? '' : String(s));
      t.replace(WORD, function (w, k) {
        var first = w.charAt(0);
        var key = w.toLowerCase();
        if (first === first.toLowerCase()) low[key] = 1;
        else if (!/(^|[.?!:«(\n¿¡…·\/]\s*|^\s*[¿¡"«(]*)$/.test(t.slice(0, k))) cap[key] = 1;
        return w;
      });
    }
    function addGn(s) {
      var t = String(s == null ? '' : s).replace(BRACKETS, ' ').replace(SPEAKER, '$1');
      cases(t);
      var ws = wordsOf(t);
      /* a small Spanish word that stands alone in a Guarani field is a Guarani word of its own (y, -me) */
      ws.forEach(function (w) { var k = w.toLowerCase(); if (ES_SMALL[k] && ws.length === 1) small[k] = 1; gn[k] = (gn[k] || 0) + 1; });
    }
    function addEs(s) {
      var t = String(s == null ? '' : s).replace(BRACKETS, ' ');
      cases(t);
      wordsOf(t).forEach(function (w) { var k = w.toLowerCase(); es[k] = (es[k] || 0) + 1; });
    }
    function pairs(list) { (Array.isArray(list) ? list : []).forEach(function (p) { if (Array.isArray(p)) { addGn(p[0]); addEs(p[1]); } }); }
    var c = all();
    Object.keys(c).forEach(function (lv) {
      var d = c[lv] || {};
      (d.units || []).forEach(function (u) {
        addGn(u.gn); addEs(u.es);
        (u.days || []).forEach(function (day) {
          if (!day || typeof day !== 'object') return;
          var g = day.grammar || {};
          (g.points || []).forEach(function (p) {
            addGn(p.form); addEs(p.gloss);
            (p.connect || []).forEach(function (x) { addGn(x.rule); });
            (p.examples || []).forEach(function (x) { addGn(x.gn); addEs(x.es); pairs(x.parts); });
            if (p.watch) { addGn(p.watch.bad); addGn(p.watch.good); }
          });
          ((g.compare || {}).forms || []).forEach(function (f) { addGn(f.form); addGn(f.gn); addEs(f.es); addEs(f.tag); });
          var w = day.words || {};
          addGn(w.gn); addEs(w.es);
          (w.words || []).forEach(function (x) { addGn(x.gn); addEs(x.es); pairs(x.parts); });
          ((w.sound || {}).pairs || []).forEach(function (p) { if (Array.isArray(p)) { addGn(p[0]); addEs(p[1]); addGn(p[2]); addEs(p[3]); } });
          var s = day.skill || {};
          addEs(s.es);
          if (s.kind === 'reading') addGn(s.passage);
          /* a dialogue's lines; the narrator's are Spanish at the first levels, and are left out */
          (Array.isArray(s.audio) ? s.audio : []).forEach(function (l) { if (Array.isArray(l) && String(l[0]).toUpperCase() !== 'N') addGn(l[1]); });
        });
      });
      Object.keys(d.items || {}).forEach(function (id) {
        var it = d.items[id] || {};
        if (it.kind === 'build') { (it.tiles || []).forEach(addGn); addGn(it.full); addEs(it.es); }
        else if (it.kind === 'spell') { addGn(it.answer); addEs(it.prompt); }
      });
    });
    lexicon = { gn: gn, es: es, small: small, cap: cap, low: low };
    return lexicon;
  }
  function tally(text) {
    var L = lexiconOf();
    var e = 0, g = 0;
    (C.norm(text).toLowerCase().match(WORD) || []).forEach(function (w) {
      var a = L.gn[w] || 0;
      var b = L.es[w] || 0;
      if (GN_ONLY.test(w)) g += 2;
      else if (ES_SMALL[w]) { if (!L.small[w]) e += 2; }
      else if (L.cap[w] && !L.low[w]) return;
      else if (b > 2 * a) e += 1;
      else if (a > 2 * b) g += 1;
    });
    return { e: e, g: g };
  }
  /* a line's own words: what it quotes, its stage directions and its speaker's name set aside (when anything is left) */
  function ownWords(t) {
    var out = t.replace(/«[^«»]*»/g, ' ').replace(BRACKETS, ' ').replace(SPEAKER, '$1');
    if (ANY_LETTER.test(out)) return out;
    out = t.replace(BRACKETS, ' ').replace(SPEAKER, '$1');
    return out;
  }
  /* «a» before a capital: the Spanish preposition in front of a name («A Itauguá.», «Va a Caacupé») */
  var A_NAME = /(^|[^A-Za-záéíóúýüñÁÉÍÓÚÝÜÑãẽĩõũỹÃẼĨÕŨỸ'])[Aa]\s+[A-ZÑÁÉÍÓÚ]/;
  C.langOf = function (text, item) {
    if (item && item.area === 'mediation') return 'es';
    var t = C.plain(text == null ? '' : String(text));
    var out = ownWords(t);
    if (/[¿¡]/.test(out)) return 'es';
    var v = tally(out);
    if (A_NAME.test(out)) v.e += 2;
    if (v.e !== v.g) return v.e > v.g ? 'es' : 'gn';
    /* a line that is nothing but a stage direction is Spanish */
    if (!ANY_LETTER.test(out) && /\([^()]*[A-Za-z][^()]*\)/.test(t)) return 'es';
    if (item && Array.isArray(item.options) && item.options.length) {
      var e = 0, g = 0;
      item.options.forEach(function (o) {
        var p = ownWords(C.plain(o));
        if (/[¿¡]/.test(p)) e += 2;
        var x = tally(p);
        e += x.e;
        g += x.g;
      });
      /* by two votes or more: one stray word among the options (a loan, a name the lists have on one side only) is
         not enough to call them all Spanish */
      if (Math.abs(e - g) >= 2) return e > g ? 'es' : 'gn';
    }
    /* nothing in the text or in its options says: the item's question does, when it is one Spanish question and
       nothing else (a Spanish question whose options are names: «¿Adónde va la mujer?» and four towns) */
    if (item && typeof item.q === 'string' && item.q !== text) {
      var q = C.plain(item.q).trim();
      if (/^¿[^¿?]*\?$/.test(q) && q.indexOf('(   )') < 0 && !/[«»]/.test(q) && !/guaran/i.test(q) && tally(q).g === 0) return 'es';
    }
    return 'gn';
  };
  /* The pieces of a question, each with its language (`lang`), for a screen that prints it. segs are C.rich's
     segments, or a screen's own made from them: every field of a segment is kept, its text is cut where the language
     turns. A question can open with a stage direction in Spanish and go on in Guarani, so each line takes its own
     language (a line that is all in brackets is a stage direction: Spanish); a Spanish line quotes Guarani between
     « », so what is inside a quote is Guarani unless it reads as Spanish by the rule above («¿dónde?»); and inside
     what is Spanish, a word that can only be Guarani is told apart (C.mixed). A line break comes back as a piece of
     its own ({ t: '\n', nl: true }); a blank and a glossed word are never cut. */
  C.tongues = function (segs, item) {
    var rows = [[]];
    (Array.isArray(segs) ? segs : []).forEach(function (g) {
      if (!g) return;
      if (g.blank) { rows[rows.length - 1].push(g); return; }
      String(g.t || '').split('\n').forEach(function (part, i) {
        if (i) rows.push([]);
        if (part) rows[rows.length - 1].push(Object.assign({}, g, { t: part }));
      });
    });
    var cut = [];
    var q = -1;
    var n = 0;
    rows.forEach(function (row, k) {
      var said = row.map(function (g) { return g.blank ? ' ' : g.t || ''; }).join('');
      var base = /^\s*\([^()]*\)\s*$/.test(said) ? 'es' : C.langOf(said, item);
      var par = false;
      row.forEach(function (g) {
        if (g.blank) { cut.push(Object.assign({}, g, { base: base, q: q })); return; }
        var piece = '';
        Array.from(g.t || '').forEach(function (ch) {
          if (ch === '«' && q < 0 && !par) { piece += ch; cut.push(Object.assign({}, g, { t: piece, base: base, q: -1 })); piece = ''; q = n++; return; }
          if (ch === '»' && q >= 0 && !par) { if (piece) cut.push(Object.assign({}, g, { t: piece, base: base, q: q })); piece = ch; q = -1; return; }
          /* a stage direction inside a line («(Llega un vecino.) Mba'éichapa?»): a piece of its own, in Spanish */
          if (ch === '(' && q < 0 && !par && base !== 'es') { if (piece) cut.push(Object.assign({}, g, { t: piece, base: base, q: -1 })); piece = ch; par = true; return; }
          if (ch === ')' && par) { cut.push(Object.assign({}, g, { t: piece + ch, base: 'es', q: -1 })); piece = ''; par = false; return; }
          piece += ch;
        });
        if (piece) cut.push(Object.assign({}, g, { t: piece, base: par ? 'es' : base, q: q }));
      });
      if (k < rows.length - 1) cut.push({ t: '\n', nl: true, blank: false, line: 'none', base: base, q: q });
    });
    var inside = {};
    cut.forEach(function (g) { if (g.q >= 0) inside[g.q] = (inside[g.q] || '') + (g.blank ? ' ' : g.t); });
    var out = [];
    cut.forEach(function (g) {
      var lang = g.q < 0 ? g.base : C.langOf(inside[g.q] || '');
      var one = Object.assign({}, g, { lang: lang });
      delete one.base;
      delete one.q;
      if (g.blank || g.ruby || g.nl || lang !== 'es') { out.push(one); return; }
      C.mixed(g.t).forEach(function (m) { out.push(Object.assign({}, one, { t: m.t, lang: m.gn ? 'gn' : 'es' })); });
    });
    return out;
  };

  /* ---------- how wide a text sets ----------
     The width of a text in ems, from the two typefaces' own advance widths at their heavy weights (in hundredths of an
     em: Andika 700 for Guarani, Nunito 800 for the interface when ui is true). A screen asks before it draws: does this
     word fit its button, at this size? If not it steps the size down or stacks the options, and the word stays whole
     (Compare's and Drill's options, the sound pairs, the words question, the week path's labels, Teach's button). A mark
     over a letter adds no width (ã as a, g̃ as g); kerning is left out; the lighter weights set a little narrower, so for
     them the figure errs on the safe side. */
  var EMS = [{
    a: [61, 59, 50, 62, 54, 39, 58, 60, 31, 33, 56, 31, 86, 61, 57, 60, 59, 49, 51, 43, 61, 54, 77, 58, 54, 52],
    A: [73, 68, 68, 73, 59, 59, 72, 74, 51, 50, 70, 55, 91, 75, 73, 62, 75, 67, 61, 62, 73, 72, 104, 67, 67, 61],
    n: 61,
    o: { ' ': 27, "'": 31, '-': 44, '.': 35, ',': 32, ':': 35, ';': 35, '!': 38, '¡': 38, '?': 53, '¿': 53, '(': 42, ')': 42, '«': 64, '»': 64, '·': 37, '…': 81, '/': 53, '–': 54, '—': 87, '"': 53, '+': 59, '=': 59, '~': 54, '→': 100 }
  }, {
    a: [56, 61, 48, 61, 55, 38, 62, 60, 27, 27, 56, 33, 89, 60, 59, 61, 61, 41, 49, 40, 59, 53, 86, 56, 53, 48],
    A: [75, 70, 68, 77, 60, 57, 74, 78, 30, 37, 69, 57, 88, 75, 80, 66, 80, 70, 64, 63, 74, 73, 112, 68, 63, 62],
    n: 60,
    o: { ' ': 28, "'": 26, '-': 44, '.': 26, ',': 26, ':': 26, ';': 26, '!': 26, '¡': 26, '?': 47, '¿': 47, '(': 38, ')': 38, '«': 52, '»': 52, '·': 26, '…': 78, '/': 33, '–': 50, '—': 100, '"': 48, '+': 60, '=': 60, '~': 60 }
  }];
  C.ems = function (s, ui) {
    var T = EMS[ui ? 1 : 0];
    var t = C.norm(s);
    if (t.normalize) t = t.normalize('NFD');
    var w = 0;
    for (var i = 0; i < t.length; i++) {
      var c = t.charCodeAt(i);
      if (c >= 0x300 && c <= 0x36f) continue;
      if (c >= 97 && c <= 122) w += T.a[c - 97];
      else if (c >= 65 && c <= 90) w += T.A[c - 65];
      else if (c >= 48 && c <= 57) w += T.n;
      else w += T.o[t[i]] != null ? T.o[t[i]] : 60;
    }
    return w / 100;
  };
  /* the widest word of a text, in ems: what must fit on one line for no word to be broken. A hyphen inside a word is a
     place a line may turn (Argentina-gua); one that leads a suffix (-kuéra) stays with it */
  C.wordEms = function (s, ui) {
    var m = 0;
    C.plain(s).split(/\s+/).forEach(function (w) {
      w.replace(/([^-])-(?=[^-])/g, '$1- ').split(' ').forEach(function (p) { m = Math.max(m, C.ems(p, ui)); });
    });
    return m;
  };

  /* ---------- the course ---------- */
  C.units = function () { return data().units || []; };
  C.unit = function (n) {
    var us = C.units();
    for (var i = 0; i < us.length; i++) if (us[i].n === n) return us[i];
    return null;
  };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function sid(u, d) { return prefix(LEVEL) + 'u' + pad(u) + (d === 't' ? 't' : 'd' + d); }
  C.sid = sid;
  /* every study session in order: for each unit, days 1 to 5, the review day and then its week test */
  C.sessions = function () {
    var list = [];
    C.units().forEach(function (u) {
      for (var d = 1; d <= 6; d++) {
        var day = (u.days || [])[d - 1] || null;
        list.push({ id: sid(u.n, d), unit: u.n, day: d, kind: d === 6 ? 'review' : 'study', ready: !!(day && day.grammar), title: day ? day.title : '' });
      }
      list.push({ id: sid(u.n, 't'), unit: u.n, day: 7, kind: 'test', ready: !!(u.test && u.test.length), title: 'Prueba de la semana' });
    });
    return list;
  };
  C.session = function (id) {
    var lv = C.levelOf(id);
    return C.withLevel(lv, function () {
      var list = C.sessions();
      for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
      return null;
    });
  };
  /* which unit and day an id names, at any level: { level, unit, day } (day 't' for the week test) */
  C.parse = function (id) {
    var m = /^([abc][12])u(\d+)(?:d(\d)|(t))/i.exec(id || '');
    return m ? { level: m[1].toUpperCase(), unit: +m[2], day: m[4] ? 't' : +m[3] } : null;
  };
  C.day = function (id) {
    var p = C.parse(id);
    if (!p || p.day === 't') return null;
    var us = dataOf(p.level).units || [];
    for (var i = 0; i < us.length; i++) if (us[i].n === p.unit) return us[i].days ? us[i].days[p.day - 1] || null : null;
    return null;
  };
  /* any question by its id, at any level: lesson items, week test items, exam items */
  C.item = function (id) {
    var c = all();
    var own = (dataOf(C.levelOf(id)).items || {})[id];
    if (own) return own;
    for (var k in c) if (c[k].items && c[k].items[id]) return c[k].items[id];
    return null;
  };
  /* ---------- the rule behind a question ----------
     C.ruleOf(id) → { sid, tp, form, more, day }: the Teach page a question came from, for «Ver la regla» (the
     notebook, its review), or null where there is no page to show. The content says which page: a grammar question
     (a day's compare check, a drill item, an exam-style item; a grammar item of a week test) carries `point`, the id
     of the point it drills ('a1u02d4.p1'; '' when no single page answers it), written with the question and checked
     by the build (tools/build-course.mjs; brief/CONTENT-BRIEF.md says how it is written). Nothing is guessed here:
     an id says the day and the step, not which of the day's two forms a question drills, and a matcher that read
     the forms' pieces off the words of the question opened the wrong page for one question in six.
     A question that names no point (a unit written before the field existed) is still placed as far as its id
     places it: one of a study day belongs to that day's pages, which of them is not known, so the answer is the
     day's first page with `day: true`, and the screens say «Ver las reglas del día» and name no form (the page
     itself offers the day's other form); one of a review day or of a week test, which has no pages of its own, gets
     none. more: the day has other pages (the screen offers them beside this one). Words questions, readings and
     listenings, the level exam and the placement check have no rule page. */
  C.ruleOf = function (id) {
    var it = C.item(id);
    var at = C.parse(id);
    if (!it || !at) return null;
    var step = it.step;
    if (!(step === 'compare' || step === 'drill' || step === 'exam' || (step === 'test' && C.area(it.area).key === 'grammar'))) return null;
    return C.withLevel(at.level, function () {
      function pointsOf(daySid) {
        var day = C.day(daySid);
        return day && day.grammar && Array.isArray(day.grammar.points) ? day.grammar.points.filter(function (p) { return p && typeof p === 'object'; }) : [];
      }
      if (typeof it.point === 'string') {
        /* the content's own word: this page, or (empty) none */
        var m = /^([abc][12]u\d+d\d)\.p\d+$/i.exec(it.point);
        var pts = m ? pointsOf(m[1]) : [];
        for (var k = 0; k < pts.length; k++) if (pts[k].id === it.point) return { sid: m[1], tp: k, form: C.plain(pts[k].form || ''), more: pts.length > 1, day: false };
        return null;
      }
      if (at.day === 't') return null;
      var own = sid(at.unit, at.day);
      var mine = pointsOf(own);
      if (!mine.length) return null;
      return { sid: own, tp: 0, form: C.plain(mine[0].form || ''), more: mine.length > 1, day: true };
    });
  };

  /* ---------- saying it yourself ----------
     The «Decir» round that ends a day's drill and the day's mission are made from the day's own teach examples: nothing
     is written for them. C.sayings(sid) → the examples to say aloud, SAY_N at most, [{ key, gn, es }] (key: the
     example's clip, as the teach page plays it; gn keeps its markup). Only an example that is one speaker's own words
     is taken: a dialogue, a line with its speaker's name in front («Who: …»), or a question with its answer after it
     on the same line («…? Héẽ, …»: two speakers too) is read on the teach page, not said.
     They are taken in turn from the day's points, each point's first one first, so every form of the day is said.
     The review day has no points of its own: its round is made of the week's, the last such example of up to SAY_N of
     the unit's study days (the first, the middle one and the last), so the week is said again from end to end.
     C.mission(sid, profile) → the one phrase to use outside the app that day, { sid, key, gn, es, w, place }, or
     null: the first saying that is one sentence and names nobody (a capital inside it, or a first word that its
     Spanish line begins with too, is a name or a town, and the learner has their own), else the one that comes
     nearest. It is an example, not a script: a lesson's sentence is not always true of the learner («Soy profesora»),
     so the screen offers it with «Por ejemplo» under `place`, the line that says where to use Guarani today, made
     from one of the places the goal screen asked for (profile.where, another one from day to day); `w` is that
     place as the «lo usé» log keeps it. With no such answer the line names no place.
     Where the rule's choice reads oddly as something to tell someone («Esta vaca tiene hambre»), the day's content
     names its own: `mission`, the clip key of one example of the unit («a1u04d3.p1.x1»; CONTENT-BRIEF.md). It writes
     no Guarani either: it points at an example the lessons already hold, and is taken when that example can be said. */
  var SAY_N = 3;
  var SAY_PLACE = {
    casa: { w: 'familia', line: 'Decile algo en guaraní a alguien en casa.' },
    trabajo: { w: 'trabajo', line: 'Decile algo en guaraní a alguien en el trabajo.' },
    calle: { w: 'calle', line: 'Decí algo en guaraní en la calle o en el mercado.' },
    whatsapp: { w: 'whatsapp', line: 'Mandá algo en guaraní por WhatsApp.' },
    campo: { w: 'campo', line: 'Decile algo en guaraní a alguien en el campo.' }
  };
  var SAY_ANYWHERE = { w: 'otro', line: 'Decile algo en guaraní a alguien hoy.' };
  function sayable(x) {
    var gn = x && typeof x.gn === 'string' ? C.plain(x.gn).trim() : '';
    var es = x && typeof x.es === 'string' ? C.plain(x.es).trim() : '';
    if (!gn || !es || /\n/.test(gn) || /\n/.test(es)) return false;
    /* «Who: text»: a speaker's name, of one word or two, in front of the line */
    if (/^[^\s:]+(?:\s[^\s:]+)?:\s/.test(gn)) return false;
    /* words after a question mark on the same line («…? Héẽ, …»): a question and its answer, two speakers again */
    return !/\?\s*\S/.test(gn);
  }
  /* a day's sayable examples, point by point */
  function sayingsOf(day) {
    var pts = day && day.grammar && Array.isArray(day.grammar.points) ? day.grammar.points : [];
    return pts.map(function (p) {
      return (p && Array.isArray(p.examples) ? p.examples : []).map(function (x, n) {
        return sayable(x) ? { key: (typeof x.clip === 'string' && x.clip) || (p.id ? p.id + '.x' + n : ''), gn: x.gn, es: x.es } : null;
      }).filter(Boolean);
    });
  }
  /* the example a clip key names («a1u04d3.p1.x1»: day, point, example), as a saying, when it is one of the unit `at`
     is in and can be said; else null */
  function sayingAt(key, at) {
    var m = typeof key === 'string' ? /^([a-z]\d+u\d+d\d+)\.p(\d+)\.x(\d+)$/.exec(key) : null;
    var from = m ? C.parse(m[1]) : null;
    if (!from || !at || from.level !== at.level || from.unit !== at.unit) return null;
    var day = C.day(m[1]);
    var p = day && day.grammar && Array.isArray(day.grammar.points) ? day.grammar.points.filter(function (x) { return x && x.id === m[1] + '.p' + m[2]; })[0] : null;
    var x = p && Array.isArray(p.examples) ? p.examples[+m[3]] : null;
    return x && sayable(x) ? { key: (typeof x.clip === 'string' && x.clip) || key, gn: x.gn, es: x.es } : null;
  }
  C.sayings = function (sid) {
    var at = C.parse(sid);
    var day = at && at.day !== 't' ? C.day(sid) : null;
    if (!day || !day.grammar) return [];
    var out = [];
    var by = sayingsOf(day);
    if (by.length) {
      for (var n = 0; out.length < SAY_N && by.some(function (l) { return l.length > n; }); n++) by.forEach(function (l) { if (l[n] && out.length < SAY_N) out.push(l[n]); });
      return out;
    }
    /* the review day: the week's study days that have something to say, each with its last such example */
    var days = [];
    C.withLevel(at.level, function () {
      C.sessions().forEach(function (s) {
        if (s.unit !== at.unit || s.kind !== 'study' || !s.ready) return;
        var all = [].concat.apply([], sayingsOf(C.day(s.id)));
        if (all.length) days.push(all[all.length - 1]);
      });
    });
    if (days.length <= SAY_N) return days;
    for (var k = 0; k < SAY_N; k++) out.push(days[Math.round((k * (days.length - 1)) / (SAY_N - 1))]);
    return out;
  };
  C.mission = function (sid, profile) {
    var list = C.sayings(sid);
    if (!list.length) return null;
    function first(t) { var m = /^[¿¡"«(]*([^\s.,;:!?»")]+)/.exec(t); return m ? m[1].toLowerCase() : ''; }
    function rank(x) {
      var t = C.plain(x.gn).trim();
      var named = /[A-ZÁÉÍÓÚÝÑÃẼĨÕŨỸ]/.test(t.slice(1)) || (!!first(t) && first(t) === first(C.plain(x.es).trim()));
      return (/[.?!…]\s+\S/.test(t) ? 1 : 0) + (named ? 2 : 0);
    }
    var pick = list[0];
    list.forEach(function (x) { if (rank(x) < rank(pick)) pick = x; });
    var at = C.parse(sid) || { unit: 0, day: 0 };
    /* the content's own choice (day.mission: an example's clip key), when it names an example of this unit that can be said */
    var named = sayingAt((C.day(sid) || {}).mission, at);
    if (named) pick = named;
    var places = (profile && Array.isArray(profile.where) ? profile.where : []).filter(function (k) { return !!SAY_PLACE[k]; });
    var where = places.length ? SAY_PLACE[places[(at.unit * DAYS_PER_UNIT + (+at.day || 0)) % places.length]] : SAY_ANYWHERE;
    return { sid: sid, key: pick.key, gn: pick.gn, es: pick.es, w: where.w, place: where.line };
  };

  /* ---------- progress ----------
     done[sessionId] = { g: grammar step 0-3 (teach read, drill done, exam-style done), ks, kw, k: words learnt, written,
     answered (k is the lesson done), r: reading or listening 0/1 }; a week test is done when tests[id] holds its result */
  C.complete = function (state, s) {
    if (!s) return false;
    if (s.kind === 'test') return !!(state.tests && state.tests[s.id]);
    var p = (state.done || {})[s.id] || {};
    return p.g >= 3 && p.k >= 1 && p.r >= 1;
  };
  /* how far a level has come: units with every session complete, stamps, and the level exam */
  C.progress = function (state, lv) {
    return C.withLevel(lv || LEVEL, function () {
      var us = C.units();
      var done = 0;
      var stamps = 0;
      var units = us.map(function (u) {
        var list = C.sessions().filter(function (s) { return s.unit === u.n; });
        var n = list.filter(function (s) { return C.complete(state, s); }).length;
        stamps += n;
        if (list.length && n === list.length) done++;
        return { n: u.n, es: u.es, gn: u.gn || '', of: list.length, done: n, full: list.length > 0 && n === list.length };
      });
      var ex = (state.exams || {})[lv || LEVEL] || null;
      return { level: lv || LEVEL, units: units, unitsDone: done, stamps: stamps, exam: ex, passed: !!(ex && ex.apto) };
    });
  };

  /* ---------- the plan ----------
     settings: { start: 'YYYY-MM-DD', target: 'YYYY-MM-DD' | null, pace: 'fit' | 'steady', minutes: 15 | 30 | 45, from? }
     no target:  one session a day, at the learner's own pace
     fit:        every session fits before the target, with the last week kept for review and the level exam; days double up when time is short
     steady:     one session a day, whatever the target
     from:       a plan made again part way through the level (the goal screen, reached from the week path's date chip
                 or from Progreso) starts today at the session the learner had reached: from is how many sessions were
                 already behind them. Those keep the days just before start, one a day, and only the rest is laid out
                 from start. A first plan has none (0): every session from start, as before.
     minutes:    the size of a day; a review sitting is a third of it (C.sitting)
     more:       the times more of the level was written after the plan was made: a short list of pairs [count, day].
                 count is how many sessions of the level were written before that arrival (the first pair's count is
                 what the plan was laid over), day the day this progress first met the larger course. The goal
                 screen writes none; the app adds a pair where it reads a save that says less course than it has
                 (gn-app.js, checked). A plan with none was laid over what is written now.
     The plan reckons with what is written. In a level written in part (C.written), only the written sessions take
     room: the room, the squeeze, C.fits, perDay and behind are reckoned over them. The sessions still to be written
     stay in the list (the map, «Semana 3 de 8» and the petals count them) and take none: they come one a day after
     the last written one. A level written whole is laid out over every session, as it always was, and so is one
     with nothing written, where there is nothing to reckon.
     The plan a learner made stays the plan they made when the course grows. Its own sessions are the first `count`
     written ones of the level (the first pair of `more`), and they are laid as on the day the plan was made: the
     room, the squeeze and `from` over them alone, so their days, the sessions a day and the days behind are what
     they were. What arrived later comes after the plan, one session a day: each arrival from the later of the day
     after the last day laid so far and the day of its pair. A new session is late only when its own day has
     passed, never because it did not exist. C.status says what grew (grown), for the screens to speak of it. */
  function dayNo(iso) {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || '');
    if (!m) return null;
    return Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / DAY);
  }
  function iso(n) {
    var d = new Date(n * DAY);
    return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
  }
  C.today = function (now) {
    var d = now ? new Date(now) : new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  };
  C.daysBetween = function (a, b) { var x = dayNo(a), y = dayNo(b); return x == null || y == null ? 0 : y - x; };
  C.addDays = function (a, n) { var x = dayNo(a); return x == null ? a : iso(x + n); };
  function targetOf(settings) { return settings ? settings.target || settings.exam || null : null; }
  /* how many sessions a plan made again leaves behind its start (0 for a first plan), never more than there are */
  function fromOf(settings, n) {
    var f = settings ? Math.floor(+settings.from || 0) : 0;
    return f > 0 ? Math.min(n, f) : 0;
  }
  /* A plan's `more`, read strictly (the one reader: the layout below and the app's reading of a save both use it):
     a list of at most 60 pairs [count, day]; each count a whole number, larger than the pair's before it and smaller
     than `written` (the level's written sessions in this copy: an arrival is of sessions that are here); each day a
     real date, not before the plan's start. A pair that does not fit is left out alone. → the pairs that stand */
  var MORE_MOST = 60;
  C.moreOk = function (more, start, written) {
    var out = [];
    var first = dayNo(start);
    (Array.isArray(more) ? more : []).forEach(function (p) {
      if (out.length >= MORE_MOST || !Array.isArray(p) || p.length !== 2) return;
      var count = p[0];
      var day = dayNo(p[1]);
      if (typeof count !== 'number' || Math.floor(count) !== count || count < 0 || !(count < written)) return;
      if (day == null || iso(day) !== p[1] || first == null || day < first) return;
      if (out.length && count <= out[out.length - 1][0]) return;
      out.push([count, p[1]]);
    });
    return out;
  };
  /* the plan laid out, with what it was reckoned over: rest, the sessions that take room from the start on (the
     plan's own: the written ones in a level written in part, else all of them; with `more`, the ones written when
     the plan was made), the days the first and the last of them fall on, and what arrived since (grown, or null) */
  function laid(settings) {
    var list = C.sessions();
    var n = list.length;
    var start = dayNo(settings && settings.start) || dayNo(C.today(C.now()));
    var target = dayNo(targetOf(settings));
    var from = fromOf(settings, n);
    /* the written sessions, in the list's order: where each stands in the list, and where in their own row */
    var written = [];
    var nth = {};
    list.forEach(function (s, k) { if (s.ready) { nth[k] = written.length; written.push(k); } });
    var ready = written.length;
    var more = settings ? C.moreOk(settings.more, iso(start), ready) : [];
    var grew = more.length > 0;
    var own = grew ? more[0][0] : ready;
    var part = ready > 0 && ready < n;
    /* a session of the plan's own takes room */
    var takes = function (s, k) { return grew ? s.ready && nth[k] < own : !part || s.ready; };
    var rest = 0;
    list.forEach(function (s, k) { if (k >= from && takes(s, k)) rest++; });
    var room = target != null ? target - start - EXAM_WEEK : rest;
    if (target != null && room < 1) room = Math.max(1, target - start);
    var squeeze = target != null && settings && settings.pace !== 'steady' && room < rest;
    var j = 0;
    var last = start - 1;
    var plan = list.map(function (s, k) {
      if (k < from) return Object.assign({}, s, { date: iso(start + k - from) });
      if (!takes(s, k)) return Object.assign({}, s, { date: null });
      last = squeeze ? start + Math.floor((j * room) / rest) : start + j;
      j++;
      return Object.assign({}, s, { date: iso(last) });
    });
    /* what arrived after the plan was made: each arrival one session a day, after everything laid so far and not
       before the day it arrived */
    var after = last;
    var units = [];
    more.forEach(function (pair, i) {
      var upto = i + 1 < more.length ? more[i + 1][0] : ready;
      var day = Math.max(after + 1, dayNo(pair[1]));
      for (var w = pair[0]; w < upto; w++) {
        var k = written[w];
        if (units.indexOf(list[k].unit) < 0) units.push(list[k].unit);
        if (k < from) continue;
        plan[k].date = iso(day);
        after = day;
        day++;
      }
    });
    var end = after;
    plan.forEach(function (s) { if (s.date == null) s.date = iso(++after); });
    /* grown: how many written sessions lie outside the plan's own, the units they belong to, whether each of those
       units arrived whole (all of it is written, and none of it was the plan's), and, against the days kept for
       review and the level exam, whether the plan's own sessions end before them (kept: a steady plan may not) and
       whether the last of the new ones still does (fits) */
    var grown = null;
    if (grew) {
      var whole = units.every(function (u) { return list.every(function (s, k) { return s.unit !== u || (s.ready && nth[k] >= own); }); });
      grown = { sessions: ready - own, units: units, whole: whole, fits: target == null || end < start + room, kept: target == null || last < start + room };
    }
    return { plan: plan, rest: rest, first: start, last: last, own: own, nth: nth, grown: grown };
  }
  C.plan = function (settings) { return laid(settings).plan; };
  /* how the plan stands today: the session to do next, how far ahead or behind, how many days are left; and what of
     the level was written after the plan was made (grown: see laid; null where nothing was) */
  C.status = function (state, now) {
    var lay = laid(state.plan || {});
    var plan = lay.plan;
    var today = C.today(now);
    var next = null;
    var at = -1;
    for (var i = 0; i < plan.length; i++) {
      if (plan[i].ready && !C.complete(state, plan[i])) { next = plan[i]; at = i; break; }
    }
    var dueToday = plan.filter(function (s) { return s.date <= today && s.ready && !C.complete(state, s); }).length;
    var perDay = 1;
    /* sessions a day, over the sessions that take room from the plan's start (all of them, for a first plan in a
       level written whole) and the days they are laid on: the plan's own, so the number does not move when the
       course grows. A session that arrived after the plan was made is laid one a day, and while such a session is
       the next one the plan asks for no more than that */
    if (lay.rest > 1 && !(next && lay.grown && lay.nth[at] >= lay.own)) perDay = Math.max(1, Math.round(lay.rest / Math.max(1, lay.last - lay.first + 1)));
    var target = targetOf(state.plan);
    var left = target ? C.daysBetween(today, target) : null;
    var stamps = plan.filter(function (s) { return C.complete(state, s); }).length;
    var behind = next && next.date < today ? C.daysBetween(next.date, today) : 0;
    return { plan: plan, next: next, dueToday: dueToday, perDay: perDay, daysLeft: left, stamps: stamps, today: today, behind: behind, target: target, grown: lay.grown };
  };
  /* can the whole level (what is left of it, for a plan made again; what is written of it, while it is written in
     part) be done one session a day before the target? */
  C.fits = function (settings) {
    var target = targetOf(settings);
    if (!target) return true;
    var room = C.daysBetween((settings && settings.start) || C.today(C.now()), target) - EXAM_WEEK;
    return room >= laid(settings).rest;
  };
  /* the sessions a learner has behind them at a level: those complete in a row from the first (what a plan made again
     starts after) */
  C.reached = function (state, lv) {
    return C.withLevel(lv || LEVEL, function () {
      var list = C.sessions();
      var k = 0;
      while (k < list.length && C.complete(state || {}, list[k])) k++;
      return k;
    });
  };

  /* ---------- the mistake notebook ----------
     an entry: { src: item id, wrong: what was chosen or typed, at: when, step: 0-2 (how many right in a row), due: 'YYYY-MM-DD' } */
  C.miss = function (list, m, now) {
    var today = C.today(now);
    var entry = { src: m.src, wrong: C.norm(m.wrong), at: now || Date.now(), step: 0, due: C.addDays(today, STEPS[0]) };
    return [entry].concat((list || []).filter(function (x) { return x.src !== m.src; }));
  };
  C.due = function (list, now) {
    var today = C.today(now);
    return (list || []).filter(function (x) { return !x.cleared && (x.due || '') <= today; });
  };
  /* the answer in a review: right moves it a step on (the third right in a row clears it), wrong sends it back to 1 day */
  C.reviewed = function (list, src, right, now) {
    var today = C.today(now);
    return (list || []).map(function (x) {
      if (x.src !== src) return x;
      if (!right) return Object.assign({}, x, { step: 0, due: C.addDays(today, STEPS[0]), at: now || Date.now(), last: 'wrong' });
      var step = (x.step || 0) + 1;
      if (step >= 3) return Object.assign({}, x, { step: 3, cleared: true, at: now || Date.now(), last: 'right' });
      return Object.assign({}, x, { step: step, due: C.addDays(today, STEPS[step]), at: now || Date.now(), last: 'right' });
    });
  };
  /* ---------- a review sitting ----------
     A day's review has a size: a third of the plan's minutes a day, at the notebook's own rate of 0.6 minutes a question
     (8, 16 or 25 questions for 15, 30 or 45 minutes; 16 with no plan). A learner back after two weeks is not met by every
     mistake at once: the oldest due go first and the rest stay due for the next days. What was answered in a review
     today counts against the day's size (an entry answered in a review carries `last`, and `at` says when).
     → { due: all that are due, size: the day's size, done: reviewed today, n: how many today's sitting still asks,
         items: those entries (in the notebook's order), more: one more sitting's entries once the day's is done (for a
         learner who asks for more), minutes: what the n take } */
  var REVIEW_RATE = 0.6;
  C.reviewMinutes = function (n) { return Math.max(1, Math.round((n || 0) * REVIEW_RATE)); };
  C.sittingSize = function (plan) {
    var m = plan && +plan.minutes > 0 ? +plan.minutes : 30;
    return Math.max(1, Math.floor(m / 3 / REVIEW_RATE));
  };
  C.sitting = function (list, plan, now) {
    var today = C.today(now);
    var due = C.due(list, now);
    var size = C.sittingSize(plan);
    var done = (list || []).filter(function (x) { return x && x.last && x.at && C.today(x.at) === today; }).length;
    var oldest = due.slice().sort(function (a, b) {
      return (a.due || '') < (b.due || '') ? -1 : (a.due || '') > (b.due || '') ? 1 : (a.at || 0) - (b.at || 0);
    });
    /* the oldest n of what is due, asked in the notebook's own order */
    function take(n) { var pick = oldest.slice(0, Math.max(0, n)); return due.filter(function (x) { return pick.indexOf(x) >= 0; }); }
    var items = take(size - done);
    return { due: due.length, size: size, done: done, n: items.length, items: items, more: items.length ? [] : take(size), minutes: C.reviewMinutes(items.length) };
  };

  /* ---------- the end-of-level exam ----------
     Five parts, as in the DELE: P1 lectura and P2 auditiva (scored by the app), P3 mediación (its Guarani-to-Spanish
     part scored by the app, its Spanish-to-Guarani part by the learner or a teacher), P4 escrita and P5 oral (rubric,
     self-assessed or teacher-marked). Two groups: C (comprensión: P1 + P2 + receptive mediation) and P (producción:
     P4 + P5 + productive mediation). Apto = at least 60 % in each group and no part under 40 %. Passing group C alone
     earns a Constancia de comprensión. The result is the app's constancia, never an official certificate. */
  C.PARTS = [
    { key: 'P1', es: 'Comprensión de lectura', short: 'Lectura', group: 'C', how: 'auto' },
    { key: 'P2', es: 'Comprensión auditiva', short: 'Escucha', group: 'C', how: 'auto' },
    { key: 'P3', es: 'Mediación', short: 'Mediación', group: 'CP', how: 'auto+rubric' },
    { key: 'P4', es: 'Expresión e interacción escritas', short: 'Escritura', group: 'P', how: 'rubric' },
    { key: 'P5', es: 'Expresión e interacción orales', short: 'Oral', group: 'P', how: 'rubric' }
  ];
  /* parts: { P1: { right, of }, P2: {…}, P3: { right, of, self, selfOf }, P4: { self, selfOf }, P5: { self, selfOf } } */
  C.examResult = function (parts, mode) {
    function pct(r, o) { return o > 0 ? r / o : 0; }
    var p = parts || {};
    var c = [p.P1, p.P2, p.P3 && { right: p.P3.right, of: p.P3.of }].filter(function (x) { return x && x.of; });
    var q = [p.P4 && { right: p.P4.self, of: p.P4.selfOf }, p.P5 && { right: p.P5.self, of: p.P5.selfOf }, p.P3 && p.P3.selfOf ? { right: p.P3.self, of: p.P3.selfOf } : null].filter(function (x) { return x && x.of; });
    function sum(list) { var r = 0, o = 0; list.forEach(function (x) { r += x.right || 0; o += x.of || 0; }); return pct(r, o); }
    var gC = sum(c);
    var gP = q.length ? sum(q) : null;
    var floor = c.concat(q).every(function (x) { return pct(x.right || 0, x.of) >= 0.4; });
    var comp = gC >= 0.6 && c.every(function (x) { return pct(x.right || 0, x.of) >= 0.4; });
    var apto = comp && gP != null && gP >= 0.6 && floor;
    return { groupC: gC, groupP: gP, apto: apto, comprension: comp, mode: mode || 'self' };
  };

  /* ---------- how long the level's exam takes ----------
     One reckoning for the exam tab's card and the exam's own briefing, from the exam file and the clips, so that every
     level says its own and the two screens say the same.
     C.examLimits(lv) → the minutes of each part's clock, { P1…P5 }: the file's, or the A1 specification's (notes G6
       §4.3) until the file gives its own; 0 where there is none yet.
     C.EXAM_PACE: how the listening part is paced with its audio, in ms (the exam's runner keeps to it): the time to
       read the options, the breath after each clip, the time to answer (`answerMore` with four options or more).
     C.examAudio(lv, alone) → where the listening part's clips stand (C.soundState over its questions): 'in', 'coming'
       (their sound file is on its way), or why the part is read from its transcript ('off', 'failed', 'none').
       `alone` is a board alone on the canvas, which shows the designed run: 'in'.
     C.examTimes(lv, alone) → { limit, audio, audios, parts, total }
       audios   how many audios the listening part has
       parts    what each part takes, { min, how }. how 'clock': up to its limit (the reading, the mediation, the
                writing, and the listening when it is read from its transcript). how 'audio': the listening with its
                clips: for each audio the time to read, the clip twice with a breath after each, and the time to
                answer, summed and rounded up to a whole minute. how 'coming': the clips are on their way, and no
                number is given (it would change under the learner's eyes). how 'task': the oral part, what its tasks
                allow, rounded up to a minute. min is 0 where there is no figure.
       total    the sum of the parts, rounded up to 5 minutes; 0 while a part has no figure.
     C.examSays(part) → the words for one part's time, in the pieces a screen may draw apart, { pre, min, unit, text }:
       «hasta 25 min», «unos 2 min», «cerca de 1 min» (never «unos 1»), «cargando el audio…» while the clips are on
       their way, «—» with no figure. */
  var EXAM_MIN_A1 = { P1: 25, P2: 20, P3: 10, P4: 15, P5: 11 };
  C.EXAM_PACE = { read: 5000, breath: 400, answer: 6000, answerMore: 8000 };
  function examFile(lv) {
    var X = window.__gnExtra || {};
    var e = X['exam-' + String(lv || LEVEL || 'A1').toLowerCase()] || (X.exams && X.exams[lv || LEVEL]) || null;
    return e && e.parts && typeof e.parts === 'object' ? e.parts : {};
  }
  function examTasks(P, k) { return P[k] && Array.isArray(P[k].tasks) ? P[k].tasks.filter(function (t) { return t && typeof t === 'object'; }) : []; }
  /* the listening part's questions, as the exam asks them, each with what is said in it */
  function examHeard(P) {
    var heard = [];
    examTasks(P, 'P2').forEach(function (t) {
      (Array.isArray(t.items) ? t.items : []).forEach(function (it) {
        if (!(it && it.kind === 'choice' && it.id && Array.isArray(it.options) && it.options.length >= 2 && Number.isInteger(it.answer) && it.answer >= 1 && it.answer <= it.options.length)) return;
        heard.push({ id: it.id, more: it.options.length > 3, said: Array.isArray(it.audio) && it.audio.length ? it.audio : Array.isArray(t.audio) && t.audio.length ? t.audio : [it.q] });
      });
    });
    return heard;
  }
  C.examLimits = function (lv) {
    var P = examFile(lv);
    var out = {};
    C.PARTS.forEach(function (p) { out[p.key] = P[p.key] && P[p.key].minutes > 0 ? P[p.key].minutes : (lv || LEVEL) === 'A1' ? EXAM_MIN_A1[p.key] : 0; });
    return out;
  };
  C.examAudio = function (lv, alone) {
    var heard = examHeard(examFile(lv));
    if (alone || !heard.length) return 'in';
    var all = heard.map(function (it) { return C.soundState(it.id); });
    if (all.indexOf('coming') >= 0) return 'coming';
    return all.indexOf('off') >= 0 ? 'off' : all.indexOf('failed') >= 0 ? 'failed' : all.indexOf('none') >= 0 ? 'none' : 'in';
  };
  C.examTimes = function (lv, alone) {
    var P = examFile(lv);
    var limit = C.examLimits(lv);
    var heard = examHeard(P);
    var audio = C.examAudio(lv, alone);
    var parts = {};
    C.PARTS.forEach(function (p) { parts[p.key] = { min: limit[p.key], how: 'clock' }; });
    if (heard.length && audio === 'in') {
      var snd = window.gnSound;
      var pace = C.EXAM_PACE;
      var ms = 0;
      heard.forEach(function (it) {
        var clip = snd && typeof snd.ms === 'function' ? snd.ms(it.id) || 0 : 0;
        /* alone on the canvas no clip may be loaded: the stand-in's length, 600 ms and 120 ms a letter for each line */
        if (!clip) { it.said.forEach(function (l) { clip += 600 + C.plain(Array.isArray(l) ? l[1] : l).length * 120; }); clip = clip || 3000; }
        ms += pace.read + 2 * (clip + pace.breath) + (it.more ? pace.answerMore : pace.answer);
      });
      parts.P2 = { min: Math.ceil(ms / 60000), how: 'audio' };
    } else if (heard.length && audio === 'coming') parts.P2 = { min: 0, how: 'coming' };
    var secs = 0;
    examTasks(P, 'P5').forEach(function (t) { if (t.es) secs += t.seconds > 0 ? t.seconds : 60; });
    parts.P5 = { min: Math.ceil(secs / 60), how: 'task' };
    var sum = 0;
    var whole = true;
    C.PARTS.forEach(function (p) { sum += parts[p.key].min; if (!(parts[p.key].min > 0)) whole = false; });
    return { limit: limit, audio: audio, audios: heard.length, parts: parts, total: whole ? Math.ceil(sum / 5) * 5 : 0 };
  };
  C.examSays = function (part) {
    if (part && part.how === 'coming') return { pre: '', min: '', unit: 'cargando el audio…', text: 'cargando el audio…' };
    if (!part || !(part.min > 0)) return { pre: '', min: '—', unit: '', text: '—' };
    var pre = part.how === 'audio' ? (part.min === 1 ? 'cerca de' : 'unos') : 'hasta';
    return { pre: pre, min: part.min, unit: 'min', text: pre + ' ' + part.min + ' min' };
  };

  /* ---------- placement ----------
     the result of the placement check: a two-part profile; the plan starts at the production level */
  /* the placement's waiver (the "prueba de dispensa", notes G6 §5): a learner who understands more than they speak (the
     placement put comprensión above producción) may take a unit's week test first; with 80 % or more, the comprehension
     lessons of that unit (each day's reading or listening, the r step) count as done */
  C.WAIVE = 0.8;
  C.waives = function (placement, score, of) {
    if (!placement || !(of > 0) || !(score / of >= C.WAIVE)) return false;
    return ORDER.indexOf(placement.comp) > ORDER.indexOf(placement.prod);
  };
  /* the sessions of a unit whose comprehension lesson the waiver marks done */
  C.waived = function (testId) {
    var at = C.parse(testId);
    if (!at) return [];
    return C.withLevel(at.level, function () {
      return C.sessions().filter(function (s) {
        var d = s.unit === at.unit && s.kind !== 'test' && s.ready ? C.day(s.id) : null;
        return !!(d && d.skill && (d.skill.kind === 'reading' || d.skill.kind === 'listening'));
      }).map(function (s) { return s.id; });
    });
  };
  C.placed = function (comp, prod) {
    var c = ORDER.indexOf(comp), p = ORDER.indexOf(prod);
    if (c < 0) c = 0;
    if (p < 0) p = 0;
    return { comp: ORDER[c], prod: ORDER[p], start: ORDER[Math.min(c, p)] };
  };

  /* ---------- the app's one memory ----------
     The prototype frame on the canvas and the installed app both keep this state and hand the same props to
     the screens: app (what to show), go (change screen), save (record progress), miss (a wrong answer). */
  C.now = function () { return window.__gnNow || Date.now(); };
  C.fresh = function () {
    return { screen: 'Goal', started: false, level: null, plans: {}, plan: null, cur: null, done: {}, tests: {}, exams: {}, mistakes: [], tp: 0, set: 'day', placement: null, typed: [], seen: [], seenLate: false, voice: true };
  };
  /* ---------- the days with study ----------
     seen: the days ('YYYY-MM-DD', oldest first) on which the learner did something the app records (a lesson step, a
     test, a part of the level exam, a review answer, a mistake, a word typed) or opened one of the practice sections
     (Leer, Escribir, Hablar). Opening the app is not study: nothing is written for it. One list for all levels, the
     last SEEN_KEEP days at most. sawDay gives the list with today in it (the same list when it already is). */
  var SEEN_KEEP = 800;
  function seenList(seen) {
    var out = [];
    (Array.isArray(seen) ? seen : []).forEach(function (d) { if (typeof d === 'string' && dayNo(d) != null && out.indexOf(d) < 0) out.push(d); });
    return out.sort();
  }
  C.sawDay = function (seen, now) {
    var today = C.today(now);
    if (Array.isArray(seen) && seen.indexOf(today) >= 0) return seen;
    return seenList(seen).concat([today]).sort().slice(-SEEN_KEEP);
  };
  /* What the days say, for the week path and Progreso. A day of return is a day with study after one or more days
     without (Opu'ã, se levantó). week: the last seven days, today last, each { date, kind }: 'study', 'back' (a day of
     return), 'missed', 'today' (today, nothing done yet) or 'none' (before the record began: the app does not know).
     count: days with study; returns: days of return; gap: days since the last day with study (0 when that is today, or
     when there is no record yet); away: that gap when it is two days or more, the moment the week path greets the
     learner back; back: today is a day of return. A day later than today (a clock set back) is left out. */
  C.days = function (seen, now) {
    var today = C.today(now);
    var list = seenList(seen).filter(function (d) { return d <= today; });
    var has = {};
    var back = {};
    var returns = 0;
    list.forEach(function (d, i) {
      has[d] = true;
      if (i > 0 && C.daysBetween(list[i - 1], d) >= 2) { back[d] = true; returns++; }
    });
    var first = list[0] || null;
    var last = list[list.length - 1] || null;
    var week = [];
    for (var n = 6; n >= 0; n--) {
      var d = C.addDays(today, -n);
      week.push({ date: d, kind: has[d] ? (back[d] ? 'back' : 'study') : n === 0 ? 'today' : !first || d < first ? 'none' : 'missed' });
    }
    var gap = last && !has[today] ? C.daysBetween(last, today) : 0;
    return { week: week, count: list.length, returns: returns, first: first, last: last, gap: gap, away: gap >= 2 ? gap : 0, back: !!back[today], today: !!has[today] };
  };
  /* Has the learner studied anything the state keeps (a lesson step, a test, a part of the level exam, a notebook
     entry, a word typed)? A state that has, and yet holds no day in `seen`, was saved before the app kept the days (or
     lost them): the host that reads it marks it `seenLate` (the installed app, where it checks a save: gn-app.js), and
     the count of days of such a learner begins later than the learner did. C.view then gives `days.since`, the first
     day on record, and the screen that shows the count says since when it runs (Progreso: «3 días con estudio desde
     el 16/11»). No earlier day is made up from the moments the state does carry (a notebook entry's `at`, a test's):
     each proves one day and not the days around it, and days put in from them would make the last seven days and the
     returns claim gaps nobody saw.
     Of the level exam, what is studied is a part handed in or a finished result. A sitting kept with nothing handed in
     (a part left under way, as it stands: LevelExam's draft) is neither, and no day is written for it: alone, it must
     not make a learner who has no day yet pass for one whose days were lost. Such a sitting counts only by the
     finished result it carries (`prev`, a second attempt). */
  C.studied = function (state) {
    var s = state || {};
    function some(bag) { return !!bag && typeof bag === 'object' && Object.keys(bag).length > 0; }
    function sat(bag) {
      return some(bag) && Object.keys(bag).some(function (lv) {
        var e = bag[lv];
        return !!e && typeof e === 'object' && !(e.partial === true && !(Array.isArray(e.done) && e.done.length > 0) && !e.prev);
      });
    }
    return some(s.done) || some(s.tests) || sat(s.exams) || (Array.isArray(s.mistakes) && s.mistakes.length > 0) || (Array.isArray(s.typed) && s.typed.length > 0);
  };
  /* words the learner has spelled right with the Guarani keyboard: kept for all levels at once, only ever growing */
  C.addTyped = function (had, add) {
    var out = Array.isArray(had) ? had.slice() : [];
    (Array.isArray(add) ? add : [add]).forEach(function (w) { var t = C.norm(w); if (t && out.indexOf(t) < 0) out.push(t); });
    return out;
  };
  /* ---------- «lo usé»: the log of Guarani used outside the app ----------
     Self-reported and never checked: where the learner says they used Guarani with someone (Progreso's chips), and the
     day's mission marked as done (Today's «Lo usé»). `used` in the state is { log: [entry…], more }, oldest first:
     an entry is { w: where ('familia', 'trabajo', 'calle', 'whatsapp', 'campo', 'otro'), d: the day ('YYYY-MM-DD'),
     s?: the session whose mission it was }; one entry for a day, a place and a mission, however often it is tapped.
     The log keeps its last USED_KEEP entries and `more` counts the older ones it dropped, so the total stays true.
     Until this log existed the state kept only the current week's chips, as exposure: { week: its Monday, with: [w…] }.
     C.usedLog(used, exposure) reads either: of such a week it knows the week and not the days, so its entries carry
     `week` in place of `d` (no day is made up for them; they count in their week and in the total).
     C.useAdd(used, { w, s?, off? }, now) → the log with today's entry added (off: today's entries of that place taken
     out again, a tap taken back; off with s: today's entry of that mission alone, under whatever place it was
     logged, which is how the day's page takes a «Lo usé» back: a chip of the same place marked on Progreso that
     day stays).
     C.usage(used, now) → { week: entries of this week (Monday to Sunday), total, today: the places marked today,
     sids: the sessions whose mission is marked, sidsToday: those of them marked today }. */
  var USED_KEEP = 400;
  var USED_W = /^[a-z]{1,16}$/;
  C.weekStart = function (isoDate) { var n = dayNo(isoDate); return n == null ? '' : iso(n - ((n + 3) % 7)); };
  C.usedLog = function (used, exposure) {
    var log = [];
    var seen = {};
    var more = 0;
    var from = used && typeof used === 'object' && Array.isArray(used.log) ? used.log : null;
    if (from) {
      more = Math.max(0, Math.floor(+used.more || 0));
      from.forEach(function (e) {
        if (!e || typeof e !== 'object' || typeof e.w !== 'string' || !USED_W.test(e.w)) return;
        var d = dayNo(e.d) != null ? e.d : null;
        var week = !d && dayNo(e.week) != null ? e.week : null;
        var s = typeof e.s === 'string' && C.parse(e.s) ? e.s : null;
        var id = (d || 'w' + week) + '|' + e.w + '|' + (s || '');
        if ((!d && !week) || seen[id]) return;
        seen[id] = true;
        var out = { w: e.w };
        if (d) out.d = d; else out.week = week;
        if (s) out.s = s;
        log.push(out);
      });
    } else if (exposure && typeof exposure === 'object' && dayNo(exposure.week) != null && Array.isArray(exposure.with)) {
      exposure.with.forEach(function (w) { if (typeof w === 'string' && USED_W.test(w) && !seen[w]) { seen[w] = true; log.push({ w: w, week: exposure.week }); } });
    }
    if (log.length > USED_KEEP) { more += log.length - USED_KEEP; log = log.slice(-USED_KEEP); }
    return { log: log, more: more };
  };
  C.useAdd = function (used, entry, now) {
    var u = C.usedLog(used);
    var today = C.today(now);
    var e = entry || {};
    var sid = typeof e.s === 'string' && C.parse(e.s) ? e.s : null;
    if (e.off && sid) return { log: u.log.filter(function (x) { return !(x.d === today && x.s === sid); }), more: u.more };
    if (typeof e.w !== 'string' || !USED_W.test(e.w)) return u;
    if (e.off) return { log: u.log.filter(function (x) { return !(x.d === today && x.w === e.w); }), more: u.more };
    var one = { w: e.w, d: today };
    if (sid) one.s = sid;
    return C.usedLog({ log: u.log.concat([one]), more: u.more });
  };
  C.usage = function (used, now) {
    var u = C.usedLog(used);
    var today = C.today(now);
    var week = C.weekStart(today);
    var out = { week: 0, total: u.more + u.log.length, today: [], sids: [], sidsToday: [] };
    u.log.forEach(function (e) {
      if ((e.d ? C.weekStart(e.d) : e.week) === week) out.week += 1;
      if (e.d === today && out.today.indexOf(e.w) < 0) out.today.push(e.w);
      if (e.s && out.sids.indexOf(e.s) < 0) out.sids.push(e.s);
      if (e.s && e.d === today && out.sidsToday.indexOf(e.s) < 0) out.sidsToday.push(e.s);
    });
    return out;
  };
  /* ---------- «¿Algo raro? Avisar» ----------
     The lessons still wait for a native teacher's review, and the first learners understand Guarani: an answer sheet
     lets them say that something looks wrong. The app has nowhere to send that to, so it hands the phone a short
     text for the learner to send to whoever gave them the app. C.reportText(id, answered) is that text: the build
     (the installed app's own, window.gnApp.version; the canvas has none), the question's id and what was answered,
     and a line left open for what the learner saw; with `short` it is one line, for a screen that must show it to be
     copied by hand. C.tell(text, title) hands a text over: the phone's share menu when there is one, else the
     clipboard. Called from the tap itself, which is what lets a browser open the share menu. → a promise of 'shared',
     'copied', 'manual' (neither worked: the screen shows the text) or 'cancelled' (the learner closed the share
     menu: nothing went out, and nothing is wrong). */
  C.build = function () {
    var kit = window.gnApp;
    return kit && typeof kit.version === 'string' && kit.version ? kit.version : "Epu'ã · lienzo de diseño";
  };
  C.reportText = function (id, answered, short) {
    if (short) return C.build() + ' · ' + id + (answered ? ' · respondí: ' + answered : '');
    return "Epu'ã: algo raro en una pregunta.\nVersión: " + C.build() + '\nPregunta: ' + id + (answered ? '\nRespondí: ' + answered : '') + '\nQué vi: ';
  };
  C.tell = function (text, title) {
    var nav = window.navigator || {};
    function copy() {
      var p = null;
      try { p = nav.clipboard && nav.clipboard.writeText ? nav.clipboard.writeText(text) : null; } catch (e) { p = null; }
      return p ? Promise.resolve(p).then(function () { return 'copied'; }, function () { return 'manual'; }) : Promise.resolve('manual');
    }
    var can = typeof nav.share === 'function';
    if (can && typeof nav.canShare === 'function') { try { can = nav.canShare({ title: title, text: text }) !== false; } catch (e) { can = false; } }
    if (!can) return copy();
    var p;
    try { p = nav.share({ title: title, text: text }); } catch (e) { p = Promise.reject(e); }
    return Promise.resolve(p).then(function () { return 'shared'; }, function (e) { return e && e.name === 'AbortError' ? 'cancelled' : copy(); });
  };
  /* the session a screen works on: the one picked on the week path, else the next one due. With nothing written left to
     do (every written week whole), it is the last day written, never the first: the path then stays on the last week
     done, and a lesson screen opened from Progreso still has a day to show (a week test has none) */
  C.current = function (state, status) {
    /* a sealed session looked at again (`peek`: the host's, never saved; see handlers.go) is the one in use while its
       screens are up, and the session picked (`cur`) stays where the learner stands */
    var p = state.peek ? C.session(state.peek) : null;
    if (p && p.ready && C.levelOf(p.id) === LEVEL) return p.id;
    var s = state.cur ? C.session(state.cur) : null;
    if (s && s.ready && C.levelOf(s.id) === LEVEL) return s.id;
    if (status.next) return status.next.id;
    var list = C.sessions().filter(function (x) { return x.ready; });
    var days = list.filter(function (x) { return x.kind !== 'test'; });
    return days.length ? days[days.length - 1].id : list.length ? list[list.length - 1].id : null;
  };
  /* ---------- sound by unit ----------
     Each unit's clips are one file (gn-sound-a1-u03.js, made by tools/make-sound.mjs), fetched next to gn-course.js when
     the unit is first in use, so the phone never holds every unit's sound at once; the placement check (gn-sound-pl.js),
     the level exam (gn-sound-a1-x.js) and the speaking game (gn-sound-sp.js) have files of their own, fetched when their
     screen opens. A file registers its clips in window.__gnClips, which gn-sound.js plays. Only files the index lists in
     window.__gnSoundFiles (gn-sound-index.js) are asked for: until the recordings exist there are none, and every sound
     control falls back to its silent stand-in. In the app the offline worker stores a file the first time it is fetched.
     A file that could not be fetched (no connection, and the phone does not hold it yet) is asked for again, once, the
     next time it is wanted from another screen (C.view counts the screens), and at once when the browser says the
     connection is back: never again and again from the screen it failed on. A unit's file is megabytes of a learner's
     data, so nothing is fetched before there is a plan (the goal screen of a first visit asks for none), and nothing
     ahead of its screen but what C.soundAhead names. While a file is on its way a control must not pass its clip off
     as one that does not exist: C.soundState tells the two apart. */
  var soundAsked = {};    /* file → 'coming', 'in', or the number of the screen it failed on */
  var soundSince = {};    /* file → when a control first waited for it, in ms (C.soundState) */
  /* how long a control waits for a file that is on its way before it falls back to its stand-in. The largest unit's
     file (unit 6's) is 0.77 MB as a host sends it: 15.5 s on a line of 400 kbit/s, the slowest one measured (README,
     «Sound»). 20 s covers a line down to about 310 kbit/s; past that the written stand-in serves the learner better
     than a longer wait
     (a file that cannot be fetched at all says so at once, without this wait) */
  var SOUND_LATE = 20000;
  var soundTurn = 0;      /* the screens the learner has moved through so far */
  var soundScreen;        /* the screen C.view was last asked for */
  C.soundFile = function (lv, unit) { return 'gn-sound-' + prefix(lv) + '-u' + pad(unit) + '.js'; };
  /* the files of the screens outside the units: 'pl' the placement check, 'x' the level's exam, 'sp' the speaking game */
  C.soundExtra = function (what, lv) { return what === 'x' ? 'gn-sound-' + prefix(lv || LEVEL) + '-x.js' : 'gn-sound-' + what + '.js'; };
  /* is there anything to fetch a sound file for? Not while the learner has turned the synthetic voice off and every
     voice of the course is one (the sound index says what made each): no clip of the file would play, and megabytes
     would be downloaded for nothing. Turned on again, the files are asked for as their screens come up */
  C.soundWanted = function () {
    var snd = window.gnSound;
    if (!snd || typeof snd.synthetic !== 'function' || snd.synthetic()) return true;
    var v = window.__gnSoundVoices || {};
    var names = Object.keys(v);
    return !names.length || names.some(function (k) { return !v[k] || v[k].kind !== 'synthetic'; });
  };
  C.needSoundFile = function (f) {
    var listed = window.__gnSoundFiles || [];
    if (!f || listed.indexOf(f) < 0 || typeof document === 'undefined' || !C.soundWanted()) return;
    var was = soundAsked[f];
    if (was === 'coming' || was === 'in' || was === soundTurn) return;
    soundAsked[f] = 'coming';
    delete soundSince[f];   /* a new request: a control that waits for it waits from now */
    var base = '';
    var tags = document.getElementsByTagName('script');
    for (var i = 0; i < tags.length; i++) { var src = tags[i].getAttribute('src') || ''; if (/(^|\/)gn-course\.js$/.test(src)) base = src.replace(/gn-course\.js$/, ''); }
    var el = document.createElement('script');
    el.async = true;
    el.src = base + f;
    /* the clips arrived: a screen that is open may want to draw its controls again */
    el.onload = function () { soundAsked[f] = 'in'; try { document.dispatchEvent(new CustomEvent('gnsound', { detail: { file: f } })); } catch (e) {} };
    /* it did not arrive: its controls fall back to their stand-ins and say that the audio could not be loaded (a
       screen that waited for it draws again), and the next screen that wants it asks once more */
    el.onerror = function () {
      soundAsked[f] = soundTurn;
      try { if (el.parentNode) el.parentNode.removeChild(el); } catch (e) {}
      try { document.dispatchEvent(new CustomEvent('gnsound', { detail: { file: f, failed: true } })); } catch (e) {}
    };
    (document.head || document.body || document.documentElement).appendChild(el);
  };
  C.needSound = function (lv, unit) { C.needSoundFile(C.soundFile(lv, unit)); };
  /* the connection is back: what could not be fetched is asked for again now, through C.needSoundFile as it then is
     (the app wraps it), so a screen that is open gets its clips without being left first */
  if (typeof window.addEventListener === 'function') {
    window.addEventListener('online', function () {
      Object.keys(soundAsked).forEach(function (f) { if (typeof soundAsked[f] === 'number') { delete soundAsked[f]; delete soundSince[f]; C.needSoundFile(f); } });
    });
  }
  /* the sound file a clip's key is in, as tools/sound-list.mjs files the keys: a unit's (a1u03d4.p1.x0), a level's exam
     (a1x.4, and its test tone, c.check), the placement check's (pl.3), the speaking game's (p2.1, s0); '' for no key */
  C.soundFileOf = function (key) {
    var k = String(key || '');
    var m = /^([abc][12])u(\d\d)/i.exec(k);
    if (m) return 'gn-sound-' + m[1].toLowerCase() + '-u' + m[2] + '.js';
    m = /^([abc][12])x\./i.exec(k);
    if (m) return C.soundExtra('x', m[1]);
    if (k === 'c.check') return C.soundExtra('x', LEVEL);
    if (/^pl\./.test(k)) return C.soundExtra('pl');
    if (/^(?:p\d+\.\d+|s\d+)$/.test(k)) return C.soundExtra('sp');
    return '';
  };
  /* What a sound control can count on for the clip under a key, in one word. A control asks this, not gnSound.has()
     alone, because «not here» has four meanings and each wants other words on the screen:
       'in'      the clip is here and can be played;
       'coming'  its sound file is on its way (a slow line, the first use of a unit, or, in the app, a file that waits
                 for the later screens): the control waits, with a look of its own (C.SOUND_WAIT) and «cargando el
                 audio…» where the tag «voz sintética» goes, and says «Cargando el audio…» in its own line when it
                 is tapped. It runs no stand-in, opens no transcript and no answers, shows nothing the clip was to
                 say, and no clock runs against the learner meanwhile. The screen is drawn again when the file is in
                 (`gnsound`), and also when it has failed or is late;
       'failed'  the file could not be fetched, or is not in SOUND_LATE ms after a control began to wait for it (it
                 may still arrive), or the browser cannot play the clip: the written stand-in, with words that say
                 the audio could not be loaded. A stand-in that has been shown stays for that item while the screen
                 is open, even if the clip arrives meanwhile (the board keeps that; nothing flips under the learner);
       'off'     the learner has turned the synthetic voice off (Progreso): the stand-in, with words that say so and
                 where to turn it on again;
       'none'    there is no clip under this key: nothing is recorded (the canvas alone, a level without sound, a
                 key without a recording), or the voice must not say it (sound/silent.json): the stand-in, and
                 «todavía no está grabado», which is true of a person's recording.
     A file nobody has asked for yet (a lesson of another unit, opened from Progreso) is asked for here, and so is one
     that could not be fetched on an earlier screen, once more (the rule of every sound file: above). */
  C.soundState = function (key) {
    var snd = window.gnSound;
    if (!key || !snd || typeof snd.has !== 'function' || typeof document === 'undefined') return 'none';
    if (snd.has(key)) return 'in';
    var f = C.soundFileOf(key);
    if (!f || (window.__gnSoundFiles || []).indexOf(f) < 0) return 'none';
    var clip = (window.__gnClips || {})[key];
    var voiceOff = typeof snd.synthetic === 'function' && !snd.synthetic();
    /* loaded, and not offered: the voice is off, or the browser cannot play it */
    if (clip) return voiceOff && (clip.kind || 'human') === 'synthetic' ? 'off' : 'failed';
    var was = soundAsked[f];
    if (was === 'in') return 'none';
    /* nothing is fetched while the voice is off and no other voice exists: every clip of the file is that voice's */
    if (!C.soundWanted()) return 'off';
    /* asked for here when nobody has asked yet, and once more when it could not be fetched on an earlier screen:
       C.needSoundFile keeps to one try a screen, so the screen it failed on goes on saying 'failed'. Without the second
       a file that only its controls ask for (another unit's: a mini exam's questions, the notebook's words) was never
       asked for again in the visit */
    if (was !== 'coming') C.needSoundFile(f);
    if (typeof soundAsked[f] === 'number') return 'failed';
    var now = Date.now();
    if (!soundSince[f]) {
      soundSince[f] = now;
      /* when the wait has been too long, the screen is told once, so that it draws its stand-in */
      try { setTimeout(function () { if (soundAsked[f] !== 'in') { try { document.dispatchEvent(new CustomEvent('gnsound', { detail: { file: f, late: true } })); } catch (e) {} } }, SOUND_LATE + 40); } catch (e) {}
    }
    return now - soundSince[f] >= SOUND_LATE ? 'failed' : 'coming';
  };
  /* What a control says while it has no clip to play, by the clip's state: the same words on every screen.
     C.soundNote(state, then) is the sentence; `then` is what the screen adds after a colon, a whole clause with its
     full stop («leé lo que se dice.»); without it the sentence ends there. A voice the learner turned off also says
     where it is turned on again. C.soundWhy(state) is the same reason as the opening of a status line the screen
     ends itself («Todavía no está grabado: se reproduce en silencio.»). */
  var SOUND_WORDS = { none: 'Este audio todavía no está grabado', failed: 'No se pudo cargar el audio', off: 'Apagaste la voz sintética' };
  var SOUND_SHORT = { none: 'Todavía no está grabado', failed: 'No se pudo cargar el audio', off: 'Apagaste la voz sintética' };
  var SOUND_BACK = 'la activás de nuevo en Progreso.';
  C.SOUND_COMING = 'Cargando el audio…';
  C.soundNote = function (state, then) {
    if (state === 'in') return '';
    if (state === 'coming') return C.SOUND_COMING;
    var words = SOUND_WORDS[state] || SOUND_WORDS.none;
    if (state === 'off') return words + ': ' + (then ? then + ' ' + SOUND_BACK.charAt(0).toUpperCase() + SOUND_BACK.slice(1) : SOUND_BACK);
    return words + (then ? ': ' + then : '.');
  };
  C.soundWhy = function (state) { return state === 'coming' ? C.SOUND_COMING : SOUND_SHORT[state] || SOUND_SHORT.none; };
  /* the look of a control that waits for its clip: a dashed grey edge on the screen's ground, its icon and its label
     in the muted ink (still 5.6:1 on that ground: the control takes a tap, it is not switched off). Quiet, and its
     own: not the pale indigo of a control at rest, not the gold of one that plays */
  C.SOUND_WAIT = { border: '2px dashed #9AA1B5', bg: '#F4F5F9', ink: '#5A6382' };
  /* The sound a learner with a plan should have on the phone ahead of time, for use without a connection: the file of
     the unit in use and of the unit after it, where they exist, and the speaking game's, which is small and is the
     practice a learner opens anywhere (the app's offline worker stores them: gn-app.js). Nothing else is fetched
     before a screen asks for it: the placement check's and the level exam's files come the first time their screen
     opens, a later unit's when the learner moves on to the unit before it. */
  C.soundAhead = function (state) {
    if (!state || !state.plan || !C.soundWanted()) return [];
    var listed = window.__gnSoundFiles || [];
    if (!listed.length) return [];
    return C.withLevel(state.level || 'A1', function () {
      var sid = C.current(state, C.status(state, C.now()));
      var at = sid ? C.parse(sid) : null;
      var files = at ? [C.soundFile(LEVEL, at.unit), C.soundFile(LEVEL, at.unit + 1)] : [];
      files.push(C.soundExtra('sp'));
      return files.filter(function (f) { return listed.indexOf(f) >= 0; });
    });
  };
  /* ---------- the synthetic voice, said so ----------
     Until a person records the course its clips are made by a voice model (sound/VOICE.md), and every screen that
     offers such a clip says so next to the control, with the same small tag: «voz sintética». C.synth(key) is the one
     question a screen asks for it: true when the clip under that key is a voice model's; a list of keys asks for a
     card of several controls, which carries one tag (true when any of them is). It is false for a person's recording,
     for a key that has no clip, on the canvas alone (no sound file is loaded there) and once the learner has turned
     that voice off (Progreso: gnSound then has no such clip), so the tag never stands beside a control that will stay
     silent. The pattern, two lines (brief/BRIEF-core.md §6 has the tag's markup):
       in renderVals      synth: C.synth(key),
       beside the control <sc-if value="{{ x.synth }}" hint-placeholder-val="{{ false }}"><span style="…">voz sintética</span></sc-if>
     A screen reader hears what the tag means once a visit, not at every tap: the first time a tag is on a screen, the
     document hears `gnvoice`, and the board that holds the screens (the prototype board, the app's shell) puts
     C.voiceNote() in a live region of its own. «On a screen» is taken from the page, not from the question: a board
     asks C.synth for controls it is not showing (the level exam's briefing asks for its listening part, the words
     lesson for the scene behind its sound step), so the tag carries the mark data-gn-voice and the note is said when
     such a mark is drawn. After VOICE_HOLD ms the region is emptied again (`gnvoice` once more): said once, the
     sentence does not stay in the page for a screen reader to come upon at the end of every later screen. */
  var voiceSaid = false;
  var voiceUntil = 0;     /* the note is in the live region until this moment */
  var voiceLook = 0;      /* a look at the page is due (a timer) */
  var VOICE_HOLD = 8000;
  C.VOICE_NOTE = 'Voz sintética: estos audios los hizo un programa, no una persona. Lo explicamos en Progreso.';
  function voiceTold() { try { document.dispatchEvent(new Event('gnvoice')); } catch (e) {} }
  function voiceSeen() {
    voiceLook = 0;
    if (voiceSaid) return;
    var drawn = false;
    try {
      var tags = document.querySelectorAll('[data-gn-voice]');
      for (var i = 0; i < tags.length && !drawn; i++) drawn = !tags[i].getClientRects || tags[i].getClientRects().length > 0;
    } catch (e) { drawn = false; }
    if (!drawn) return;
    voiceSaid = true;
    voiceUntil = Date.now() + VOICE_HOLD;
    voiceTold();
    try { setTimeout(function () { voiceUntil = 0; voiceTold(); }, VOICE_HOLD + 20); } catch (e) {}
  }
  C.synth = function (key) {
    var snd = window.gnSound;
    if (!snd || typeof snd.kind !== 'function') return false;
    var keys = Array.isArray(key) ? key : [key];
    for (var i = 0; i < keys.length; i++) {
      if (!keys[i] || snd.kind(keys[i]) !== 'synthetic') continue;
      /* a tag may be about to be drawn: look at the page once this drawing is done */
      if (!voiceSaid && !voiceLook) { try { voiceLook = setTimeout(voiceSeen, 60) || 1; } catch (e) { voiceLook = 0; } }
      return true;
    }
    return false;
  };
  /* has a tag been on a screen in this visit? (then the note has been said) */
  C.voiceSaid = function () { return voiceSaid; };
  /* what the live region of the board that holds the screens says now: the note for a moment after the first tag, else nothing */
  C.voiceNote = function () { return voiceSaid && Date.now() < voiceUntil ? C.VOICE_NOTE : ''; };
  /* is any voice of the course's sound a voice model's? The sound index says what made each (gn-sound-index.js): then
     Progreso offers the page that explains it, with the learner's switch */
  C.synthVoice = function () {
    var v = window.__gnSoundVoices || {};
    return Object.keys(v).some(function (k) { return !!v[k] && v[k].kind === 'synthetic'; });
  };
  /* Which line of a clip put together from lines is being said, `ms` into it. The clip's cues (gnSound.cues) are where
     each line ends, and the next one starts a quarter of a second later: the turn passes to it half-way through that
     silence. A screen that names the speaker keeps time by this, not by the lines' lengths in letters. */
  C.cueLine = function (cues, ms) {
    if (!Array.isArray(cues) || !cues.length) return -1;
    for (var k = 0; k < cues.length; k++) if (ms < cues[k] + 125) return k;
    return cues.length - 1;
  };
  var EXTRA_SOUND = { Placement: 'pl', PlacementResult: 'pl', LevelExam: 'x', ExamTab: 'x', Hablar: 'sp', HablarCompare: 'sp' };
  C.view = function (state) {
    C.setLevel(state.level || 'A1');
    var status = C.status(state, C.now());
    var sid = C.current(state, status);
    var session = null;
    status.plan.forEach(function (p) { if (p.id === sid) session = p; });
    var unitN = session ? session.unit : C.units().length ? C.units()[0].n : 1;
    /* another screen than last time: a sound file that could not be fetched may be asked for once more (needSoundFile) */
    if (state.screen !== soundScreen) { soundScreen = state.screen; soundTurn += 1; }
    /* the learner's switch for the synthetic voice (Progreso; `voice`, saved with the progress, on unless it says false):
       off, the player has no clip of that voice, so every screen shows its written stand-in and no tag */
    var voice = state.voice !== false;
    if (window.gnSound && typeof window.gnSound.synthetic === 'function') window.gnSound.synthetic(voice);
    /* the unit's sound, once there is a plan: a first visit that is still on the goal screen downloads none (a
       control that plays a clip asks for its file itself: C.soundState) */
    if (state.plan) C.needSound(LEVEL, unitN);
    /* the units the notebook will ask about, and the screens with sound of their own. A mistake of the level exam
       (a1x.4) or of the placement check (pl.3) is no unit's: its clip is in the exam's or the placement's file, which
       the notebook needs as well (pl. ids carry no level and are kept with A1, as levelOf has it) */
    (state.mistakes || []).forEach(function (m) {
      var at = C.parse(m.src);
      var x = at ? null : /^([abc][12])x\./i.exec(m.src || '');
      if (at) { if (at.level === LEVEL) C.needSound(LEVEL, at.unit); }
      else if (x) { if (x[1].toUpperCase() === LEVEL) C.needSoundFile(C.soundExtra('x', LEVEL)); }
      else if (/^pl\./.test(m.src || '') && C.levelOf(m.src) === LEVEL) C.needSoundFile(C.soundExtra('pl'));
    });
    if (EXTRA_SOUND[state.screen]) C.needSoundFile(C.soundExtra(EXTRA_SOUND[state.screen], LEVEL));
    /* the notebook shows this level's mistakes; the others wait for a return to their level */
    var mine = (state.mistakes || []).filter(function (m) { return C.levelOf(m.src) === LEVEL; });
    var sit = C.sitting(mine, state.plan, C.now());
    var days = C.days(state.seen, C.now());
    days.since = state.seenLate === true && days.first ? days.first : null;
    /* the week tests and mini exams left under way, each as C.runOk reads it back: one that no longer fits is not here */
    var runs = {};
    Object.keys(state.runs && typeof state.runs === 'object' ? state.runs : {}).forEach(function (id) {
      var run = C.runOk(state.runs[id], id, state.tests);
      if (run) runs[id] = run;
    });
    return {
      status: status,
      plan: state.plan,
      /* the other levels' plans, kept for a return to them (the level menu and the goal screen offer the way back) */
      plans: state.plans || {},
      sid: sid,
      session: session,
      unit: C.unit(unitN),
      day: C.day(sid),
      prog: (state.done || {})[sid] || {},
      done: state.done || {},
      tests: state.tests || {},
      /* by the test's id (a week test's session, a mini exam's own): { ids, a, i, left, at, p, r } */
      runs: runs,
      exams: state.exams || {},
      exam: (state.exams || {})[LEVEL] || null,
      /* The page of the rule on show. The page that is saved (`tp`) is the page of the session picked (`cur`), and of
         no other: it is given only while that session is the one in use, so the page of one rule never passes to
         another (the day that is next by the plan alone, with no session picked, starts its rule at the first form,
         whatever a save holds). A sealed day looked at again has a page of its own (`ptp`), which is the host's
         and is never saved. handlers.save keeps both */
      tp: state.peek && sid === state.peek ? state.ptp || 0 : state.cur === sid ? state.tp || 0 : 0,
      set: state.set || 'day',
      /* the screen that opened the one on show, for the two kinds of screen with more than one door (a practice section,
         the notebook's review: handlers.go keeps it); null on every other screen */
      opener: (PRACTICE[state.screen] || state.screen === 'Review') && state.opener ? state.opener : null,
      /* a rule looked up (C.ruleOf: «Ver la regla» in the notebook and its review, the notebook's «Reglas»): the Teach
         page to show, { sid, tp, from }, while the teach screen is up for it (handlers.save puts it, handlers.go takes
         it away). Like `opener`, it lives in the host's state while the app is open and is not a saved field: the
         session in use (`cur`) and its page (`tp`) stay where the learner left them */
      look: state.screen === 'Teach' && state.look && state.look.sid && C.day(state.look.sid) ? state.look : null,
      /* back on the week path from a sealed day of another week that was looked at again (handlers.go): the week of
         that day, for the path to open on as a week moved to with its arrows (0: the path opens as always). The
         host's, like `look`: after the app is closed the path opens on the learner's own week */
      wk: state.screen === 'Main' && state.wk ? state.wk : 0,
      mistakes: mine,
      /* the review that waits today (the tab bars' mark on Cuaderno, the week path's and the day's «para repasar»): n is
         what today's sitting asks, of the `due` that are due; size is a sitting, done what was reviewed today */
      review: { n: sit.n, due: sit.due, size: sit.size, done: sit.done, minutes: sit.minutes },
      /* the days with study: the last seven, the counts, whether the learner is back after days away (C.days), and
         `since`: the first day on record for a learner whose record began later than they did (seenLate), else null */
      seen: state.seen || [],
      days: days,
      typed: state.typed || [],
      /* the synthetic voice is on (the learner's switch: save({ voice: false }) turns it off) */
      voice: voice,
      placement: state.placement || null,
      /* what the goal screen asked (why, where, the two self-ratings) and the weekly "lo usé" log, kept as given */
      profile: state.profile || null,
      exposure: state.exposure || null,
      /* the «lo usé» log, counted (C.usage: this week, in all, the places marked today, the sessions whose mission is
         marked): from the log, or, for a state from before the log existed, from the week's chips it kept */
      used: C.usage(C.usedLog(state.used, state.exposure), C.now()),
      /* the last day sealed and the date it was sealed on, { id, on }, or null (handlers.save writes it) */
      sealed: state.sealed || null,
      level: LEVEL,
      meta: C.meta(LEVEL),
      levels: C.levels(),
      progress: C.progress(state, LEVEL)
    };
  };
  /* the practice sections outside the plan of days: they record nothing of their own, so opening one is what marks the
     day as a day with study */
  var PRACTICE = { Leer: 1, Escribir: 1, Hablar: 1 };
  /* The screens of a day: its page, its lessons, its week test, and the places a day leads to and comes back from
     (the review's row, the three practice sections of a sealed day). A sealed session opened again, from the week
     path or from the level's map, is looked at and not picked: save({ peek: id }) makes it the session in use while
     these screens are up (C.current), and the session picked (`cur`, which is saved) does not move. Looking back must
     not change where the learner stands: when it moved `cur` to a sealed day of week 1, the week path, Progreso and
     the map gave week 1 as the learner's own, also after the app was closed and opened again. `peek` lives in the
     host's state while the app is open and is not a saved field (as `look` and `opener`); `go` to any other screen
     drops it, and so does picking a session (save({ cur })) or changing level. The page of its rule is the host's
     as well (`ptp`, see the page of a rule in handlers.save): a look saves no page */
  var DAY_SCREENS = { Today: 1, Teach: 1, Compare: 1, Drill: 1, Exam: 1, Words: 1, Reading: 1, Listening: 1, WeekTest: 1, Review: 1, Leer: 1, Escribir: 1, Hablar: 1 };
  /* today added to the days with study, as a change to merge into the state (nothing when today is there already) */
  function sawToday(st, out) {
    var seen = C.sawDay(st.seen, C.now());
    if (seen !== st.seen) out.seen = seen;
    return out;
  }
  C.handlers = function (get, set) {
    return {
      go: function (to) {
        set(function (st) {
          var from = st.screen;
          /* A practice section closes to the screen that opened it. Its own ways out ask for Progreso, whose «Más
             práctica» was once its only door; the week path's closed card and a sealed day open it too, so the engine
             remembers the door (opener: kept while the app is open, never saved) and leads back through it. */
          if (PRACTICE[from] && to === 'Progress' && st.opener && !PRACTICE[st.opener]) to = st.opener;
          var out = { screen: to, started: st.started || to !== 'Goal' };
          if (PRACTICE[to] && from && !PRACTICE[from]) out.opener = from;
          /* The notebook's review has three doors as well (the notebook, the week path's row, the day's row). Its door
             is kept the same way, but its two ways out differ: «Volver al cuaderno» asks for the notebook and gets it,
             and its cross asks for the door by name (C.view gives `opener` while the review is up). */
          if (to === 'Review' && from && from !== 'Review' && !(from === 'Teach' && st.look)) out.opener = from;
          /* a rule looked up from the review (C.view: `look`) comes back to the review, whose own door stays the one
             it was opened by (above); the lookup ends with the teach screen */
          if (st.look && to !== 'Teach') out.look = null;
          /* a sealed day looked at again ends with the day's screens (DAY_SCREENS). Back on the week path, the path
             opens on that day's week, as a week moved to with the arrows (C.view: `wk`); any other screen forgets it */
          if (st.peek && !DAY_SCREENS[to]) {
            var looked = C.parse(st.peek);
            out.peek = null;
            out.ptp = 0;
            if (to === 'Main' && looked) out.wk = looked.unit;
          }
          if (st.wk && to !== 'Main') out.wk = 0;
          return PRACTICE[to] ? sawToday(st, out) : out;
        });
      },
      /* change level: this level's plan is put aside and the other level's comes back (or its goal screen, the first time) */
      level: function (lv) {
        set(function (st) {
          var was = st.level || 'A1';
          if (lv === was) return { screen: st.plan ? 'Main' : 'Goal', peek: null, ptp: 0, wk: 0 };
          var plans = Object.assign({}, st.plans || {});
          plans[was] = st.plan;
          var back = plans[lv] || null;
          return { level: lv, plans: plans, plan: back, cur: null, peek: null, ptp: 0, wk: 0, tp: 0, screen: back ? 'Main' : 'Goal' };
        });
      },
      save: function (patch) {
        set(function (st) {
          C.setLevel(st.level || 'A1');
          var out = {};
          Object.keys(patch).forEach(function (k) { if (k !== 'prog' && k !== 'result' && k !== 'typed' && k !== 'exam' && k !== 'run') out[k] = patch[k]; });
          /* a session picked is where the learner stands from now on: nothing is looked back at any more */
          if ('cur' in patch && !('peek' in patch) && st.peek) out.peek = null;
          /* The page of a rule. One page is saved (`tp`), and it is the page of the session picked (`cur`): the
             day's button «Seguir con la regla» goes by it, so it must never be another rule's.
             - A session picked: the page goes back to 0 when the pick names another session than before, or none
               (the goal screen's «Guardar el plan» and the week test's way back forget the pick). The same session
               picked again keeps its page, so the place in a rule holds through the week path, Progreso and a
               return to the app.
             - A sealed day looked at again (`peek`) starts its rule at the first form and pages in the host's
               state (`ptp`): its pages are not the picked session's, and nothing of them is saved.
             - A page turned while no session is picked (the plan's next day, reached through a door that picks
               nothing: Progreso's «Practicar» and a lesson's cross) is the page of the session in use, which
               becomes the session picked with it.
             - A page that comes with a set of questions and no session picked is no rule's page, and is not
               saved: the Examen tab opens a mini exam with `{ set, tp: 0 }`, and the rule left part way on the
               day picked is still there after it. */
          if ('peek' in patch) {
            out.ptp = 0;
            delete out.tp;
          } else if ('cur' in patch) {
            if (st.peek) out.ptp = 0;
            if (!('tp' in patch) && (patch.cur || null) !== (st.cur || null)) out.tp = 0;
          } else if ('tp' in patch && 'set' in patch) {
            delete out.tp;
          } else if ('tp' in patch) {
            var using = C.current(st, C.status(st, C.now()));
            if (st.peek && using === st.peek) { out.ptp = patch.tp; delete out.tp; }
            else if (patch.tp > 0 && using && st.cur !== using) out.cur = using;
          }
          /* words spelled are added to what is kept, never put in its place */
          if (patch.typed) out.typed = C.addTyped(st.typed, patch.typed);
          /* «lo usé»: an entry is added to the log (or today's is taken back), the log is never put in its place */
          if (patch.used) out.used = C.useAdd(st.used || C.usedLog(null, st.exposure), patch.used, C.now());
          /* the goal screen can set a new level: the old level's plan is kept for a return */
          if (patch.level && patch.level !== (st.level || 'A1')) {
            var plans = Object.assign({}, st.plans || {});
            plans[st.level || 'A1'] = st.plan;
            out.plans = plans;
            C.setLevel(patch.level);
          }
          var sid = patch.prog ? C.current(st, C.status(st, C.now())) : null;
          if (patch.prog && sid) {
            var done = Object.assign({}, st.done || {});
            var had = done[sid] || {};
            var next = Object.assign({}, had);
            /* steps only ever move forward: going back over a lesson never undoes it */
            Object.keys(patch.prog).forEach(function (k) { next[k] = Math.max(had[k] || 0, patch.prog[k]); });
            /* The words lesson leaves its scene for the first time (ks), so its writing begins here: from now on every
               word that writing writes is counted with the day (kn), and the day is marked for it (kb). The day's
               page says «3 escritas» of a count that is short of the day's list only where this mark stands: the
               words missing from it were then typed somewhere else before, and the lesson did not ask for them. A
               day whose writing began without the mark (with a build from before it, which may have written words
               without counting them) says the number only when it is the whole list. */
            if (patch.prog.ks >= 1 && !(had.ks || had.kw || had.k)) next.kb = 1;
            done[sid] = next;
            out.done = done;
            /* the step that seals the day (its three lessons are done now, and were not before): which day, and on
               what date, so that the day's screen and the week path know a day sealed today from one sealed earlier */
            var sealing = C.session(sid);
            if (sealing && sealing.kind !== 'test' && !C.complete(st, sealing) && C.complete({ done: done, tests: st.tests }, sealing)) out.sealed = { id: sid, on: C.today(C.now()) };
          }
          if (patch.result) {
            var tests = Object.assign({}, st.tests || {});
            tests[patch.result.id] = patch.result;
            out.tests = tests;
            /* the waiver: with the placement's profile and 80 % or more, the unit's comprehension lessons count as done */
            if (C.waives(st.placement, patch.result.score, patch.result.of)) {
              var credited = Object.assign({}, out.done || st.done || {});
              C.waived(patch.result.id).forEach(function (id) {
                var was2 = credited[id] || {};
                credited[id] = Object.assign({}, was2, { r: Math.max(was2.r || 0, 1) });
              });
              out.done = credited;
            }
          }
          /* a level exam result is kept per level; a better result never gives way to a worse one. A sitting given up
             before any part was handed in ({ level, drop: true }) leaves nothing of itself behind: the last finished
             result it carried goes back, or the sitting goes; a sitting with a part handed in is never dropped */
          var handedIn = false;
          if (patch.exam) {
            var exams = Object.assign({}, st.exams || {});
            var lv = patch.exam.level || st.level || 'A1';
            var had2 = exams[lv];
            var parts2 = had2 && had2.partial && Array.isArray(had2.done) ? had2.done.length : 0;
            if (patch.exam.drop) {
              if (had2 && had2.partial && !parts2) { if (had2.prev) exams[lv] = had2.prev; else delete exams[lv]; }
            } else {
              if (!had2 || !had2.apto || patch.exam.apto) exams[lv] = patch.exam;
              /* a part handed in, or the result: not the tab's «Otra vez», which only marks the result it already
                 has, nor a part kept as it stands while it is under way (the sitting has no more parts than it had).
                 The parts it had are the same sitting's: one begun again after its days ran out (another day in
                 `started`) starts from none, whatever the old one had handed in */
              var mine2 = parts2 && patch.exam.started && had2.started && patch.exam.started !== had2.started ? 0 : parts2;
              handedIn = (!had2 || had2.at !== patch.exam.at) && (!patch.exam.partial || (Array.isArray(patch.exam.done) ? patch.exam.done.length : 0) > mine2);
            }
            out.exams = exams;
          }
          /* a week test or a mini exam under way (C.runOk): { run: { id, ids, a, i, left, p, r } } keeps it as it stands now,
             { run: { id, drop: true } } gives it up, and the test's result takes it away in the same change. A run that
             does not fit (no such test, a test that has its result) is not kept, and what was kept stays */
          var runs = null;
          if (patch.result && st.runs && st.runs[patch.result.id]) { runs = Object.assign({}, st.runs); delete runs[patch.result.id]; }
          if (patch.run && typeof patch.run.id === 'string') {
            var rid = patch.run.id;
            var run = patch.run.drop ? null : C.runOk(Object.assign({}, patch.run, { at: C.now() }), rid, out.tests || st.tests);
            if (run || (patch.run.drop && (runs || st.runs || {})[rid])) {
              runs = runs || Object.assign({}, st.runs || {});
              if (run) runs[rid] = run; else delete runs[rid];
            }
          }
          if (runs) out.runs = runs;
          /* a lesson step, a test, words typed or a part of the level exam handed in: today is a day with study */
          if ((patch.prog && sid) || patch.result || patch.typed || handedIn) sawToday(st, out);
          return out;
        });
      },
      miss: function (m) { set(function (st) { return sawToday(st, { mistakes: C.miss(st.mistakes, m, C.now()) }); }); },
      reviewed: function (src, right) { set(function (st) { return sawToday(st, { mistakes: C.reviewed(st.mistakes, src, right, C.now()) }); }); }
    };
  };

  /* ---------- how long a day's three lessons take ----------
     Reckoned from the day's own content and never written by hand: a day gets its number when it is written, and a
     day that is not written has none. The seconds below are ASSUMED, not measured: nobody has timed learners yet
     (README.md says so, and notes/REVIEW-NEEDED.md asks a teacher to correct this table). Each kind of step has two
     figures, for a brisk learner who reads everything once and for a careful one; the estimate is the middle of the
     two, rounded to the nearest 5 minutes, and the screens say «unos».
                                brisk  careful */
  var SECONDS = {
    read:    [3, 2],         /* words read in a SECOND (the one rate here): an explanation, a comparison, a note, a text */
    example: [4, 8],         /* an example of a form: read, and heard */
    quick:   [10, 20],       /* the comparison's quick question */
    choice:  [15, 30],       /* a practice question with options */
    build:   [22, 40],       /* a practice question built from tiles */
    say:     [12, 25],       /* a phrase said aloud */
    exam:    [15, 45],       /* an exam-style question (the day's three have 2:30) */
    pair:    [5, 10],        /* a pair of sounds, heard and chosen */
    word:    [4, 8],         /* a word of the scene, tapped and read */
    recall:  [4, 8],         /* the same word asked back */
    key:     [0.6, 1.25],    /* a letter of a word to write, in each of its three passes (about half are typed) */
    pass:    [2.5, 4],       /* a look at the word before each pass */
    check:   [12, 25],       /* the words lesson's question */
    answer:  [15, 30],       /* the reading's or the listening's question, once its text is read or heard */
    line:    [2.5, 2.5]      /* a line of a listening's dialogue, as its clip says it (the clips run about 2.5 s a line) */
  };
  var PASSES = 3;            /* a word is written three times: copied, with hints, from memory */
  var HEARD = 2;             /* a clip is heard twice */
  /* the words of everything a learner reads in a piece of content (its ids and settings are not read); a word has a
     letter or a figure in it, so a dash or a dot standing alone is not one */
  var UNREAD = { id: 1, kind: 1, area: 1, point: 1, answer: 1, audio: 1, clip: 1, mark: 1, seconds: 1 };
  function wordsIn(x) {
    if (typeof x === 'string') return C.plain(x).split(/\s+/).filter(function (w) { return /[0-9]/.test(w) || w.toLowerCase() !== w.toUpperCase(); }).length;
    if (Array.isArray(x)) return x.reduce(function (n, v) { return n + wordsIn(v); }, 0);
    if (x && typeof x === 'object') return Object.keys(x).reduce(function (n, k) { return n + (UNREAD[k] ? 0 : wordsIn(x[k])); }, 0);
    return 0;
  }
  /* the seconds a written day takes: [brisk, careful] */
  function daySeconds(id) {
    var d = C.day(id);
    if (!d || !d.grammar) return null;
    var g = d.grammar;
    var w = d.words || {};
    var sk = d.skill || {};
    var list = w.words || [];
    var item = function (x) { return typeof x === 'string' ? C.item(x) : x; };
    var says = C.sayings ? C.sayings(id).length : 0;
    var letters = (w.spell || []).reduce(function (n, key) {
      var it = list.filter(function (x) { return x && x.id === key; })[0];
      return n + (it ? C.chars(C.plain(it.gn || '')).filter(function (ch) { return /[^\s.,;:!?¡¿-]/.test(ch); }).length : 0);
    }, 0);
    /* the listening is reckoned from the lines of its script and never from the length of its clip: the clip is in
       a sound file that comes in after the page, and a number on a screen must not depend on whether a file has
       loaded (a day read one figure before its sound was in and could read another after) */
    var lines = sk.kind === 'listening' ? ((sk.item && sk.item.script) || sk.audio || []).length : 0;
    return [0, 1].map(function (i) {
      var S = function (k) { return SECONDS[k][i]; };
      var t = 0;
      /* grammar: the forms with their examples, the comparison and its question, the practice, the phrases, the exam */
      (g.points || []).forEach(function (p) { t += wordsIn(p) / S('read') + (p.examples || []).length * S('example'); });
      if (g.compare) t += wordsIn(g.compare) / S('read') + S('quick');
      (g.drill || []).forEach(function (x) { var it = item(x); t += it && it.kind === 'choice' ? S('choice') : S('build'); });
      t += says * S('say') + (g.exam || []).length * S('exam');
      /* words: the sounds, the scene and its words asked back, the words written, the question */
      if (w.sound) t += wordsIn(w.sound) / S('read') + (w.sound.pairs || []).length * S('pair');
      t += list.length * (S('word') + S('recall'));
      t += PASSES * (letters * S('key') + (w.spell || []).length * S('pass'));
      if (w.check) t += S('check');
      /* the reading (a careful reader takes the seconds the page suggests) or the listening (its lines, heard twice) */
      if (sk.kind === 'reading') t += i === 1 && +sk.seconds > 0 ? +sk.seconds : (wordsIn(sk.passage || '') * 1.5 + wordsIn(sk.item || {}) * 0.5) / S('read') + S('answer');
      else if (sk.kind === 'listening') t += HEARD * lines * S('line') + (wordsIn(sk.item || {}) * 0.5) / S('read') + S('answer');
      return t;
    });
  }
  /* the seconds a written day's three lessons take, [brisk, careful], or null for a day that is not written (and
     for a week test, which says its own 20 minutes): what dayMinutes rounds. No screen says them; the checks reckon
     them again from the day's content and compare, so that a figure changed in the table shows */
  C.daySeconds = function (id) {
    return id ? C.withLevel(C.levelOf(id), function () { var x = C.session(id); return x && x.ready && x.kind !== 'test' ? daySeconds(id) : null; }) : null;
  };
  /* about how many minutes they take: a multiple of 5, or 0 where there are no seconds to reckon */
  C.dayMinutes = function (id) {
    var s = C.daySeconds(id);
    return s ? Math.max(5, Math.round((s[0] + s[1]) / 2 / 60 / 5) * 5) : 0;
  };
  /* what a day of a level asks, lessons only: the median of its written days' minutes (0 with none written) */
  C.levelMinutes = function (lv) {
    return C.withLevel(lv || LEVEL, function () {
      var all = C.sessions().filter(function (s) { return s.ready && s.kind !== 'test'; }).map(function (s) { return C.dayMinutes(s.id); }).filter(function (m) { return m > 0; }).sort(function (a, b) { return a - b; });
      if (!all.length) return 0;
      var mid = all.length >> 1;
      return all.length % 2 ? all[mid] : Math.round((all[mid - 1] + all[mid]) / 2 / 5) * 5;
    });
  };

  C.STEPS = STEPS;
  C.DAYS_PER_UNIT = DAYS_PER_UNIT;
  C.EXAM_WEEK = EXAM_WEEK;

  /* the area of an item, its Spanish name and the colours of its tag (week test results are kept by area) */
  var AREAS = {
    vocab: { key: 'vocab', es: 'Palabras', tagBg: '#FCE4EF', tagColor: '#A3134F' },
    grammar: { key: 'grammar', es: 'Gramática', tagBg: '#E8ECFB', tagColor: '#2F4FD0' },
    reading: { key: 'reading', es: 'Lectura', tagBg: '#FFF4D6', tagColor: '#1B2440' },
    listening: { key: 'listening', es: 'Escucha', tagBg: '#E0F3EF', tagColor: '#0B7A6B' },
    mediation: { key: 'mediation', es: 'Mediación', tagBg: '#EEF0F6', tagColor: '#1B2440' },
    sound: { key: 'sound', es: 'Sonido y letra', tagBg: '#FCE4EF', tagColor: '#A3134F' }
  };
  C.area = function (key) { return AREAS[key] || AREAS.grammar; };
  C.AREAS = ['vocab', 'grammar', 'reading', 'listening', 'mediation'];

  /* ---------- the mini exams ----------
     Each level has two (the Examen tab): the first after the first half of its units, the second after the second half.
     A mini exam needs no writing of its own: it is 20 of its units' week-test questions, by area as a week test (6
     Palabras, 8 Gramática, 3 Lectura, 3 Escucha), dealt in turn from each unit so that every unit gives as many (5 each
     for 4 units), and from each unit's questions of an area the ones spread evenly through its list. Always the same
     20: a result can be compared with the one before. It is ready once every one of its units has its week test
     written; the Examen tab opens it when the last of those tests is done, the exam-style runner asks it (set 'mini1',
     'mini2') and its result is kept with the tests, at tests[id] (a1m1, a1m2).
     → [{ n, id, units: [unit numbers], after: the last of them, ready, items: [item ids], seconds }] */
  var MINI_SHAPE = [['vocab', 6], ['grammar', 8], ['reading', 3], ['listening', 3]];
  var MINI_SECONDS = 1200;
  C.minis = function (lv) {
    return C.withLevel(lv || LEVEL, function () {
      var us = C.units();
      var mid = Math.max(1, Math.ceil(us.length / 2));
      return [1, 2].map(function (n) {
        var units = us.filter(function (u, k) { return n === 1 ? k < mid : k >= mid; });
        var ready = units.length > 0 && units.every(function (u) { return !!(u.test && u.test.length); });
        var items = [];
        if (ready) {
          var pools = units.map(function (u) {
            var by = {};
            u.test.forEach(function (id) { var it = C.item(id); if (it) { var a = C.area(it.area).key; (by[a] = by[a] || []).push(id); } });
            return by;
          });
          var turn = 0;
          MINI_SHAPE.forEach(function (shape) {
            var area = shape[0];
            var give = units.map(function () { return 0; });
            for (var c = 0, tries = 0; c < shape[1] && tries < shape[1] * units.length * 2; tries++) {
              var k = turn++ % units.length;
              if ((pools[k][area] || []).length > give[k]) { give[k]++; c++; }
            }
            units.forEach(function (u, k2) {
              var pool = pools[k2][area] || [];
              for (var i = 0; i < give[k2]; i++) items.push(pool[Math.min(pool.length - 1, Math.floor(((i + 0.5) * pool.length) / give[k2]))]);
            });
          });
        }
        return { n: n, id: prefix(LEVEL) + 'm' + n, units: units.map(function (u) { return u.n; }), after: units.length ? units[units.length - 1].n : 0, ready: ready && items.length > 0, items: items, seconds: MINI_SECONDS };
      });
    });
  };
  /* a mini exam by its id (a1m1) or by the runner's set name (mini1, at the current level), or null */
  C.mini = function (key) {
    var m = /^([abc][12])m([12])$/i.exec(key || '');
    var s = m ? null : /^mini([12])$/.exec(key || '');
    if (!m && !s) return null;
    return C.minis(m ? m[1].toUpperCase() : LEVEL)[+(m ? m[2] : s[1]) - 1] || null;
  };

  /* ---------- a week test or a mini exam left under way ----------
     The exam-style runner (Exam) asks a week test or a mini exam on one clock of twenty minutes. A phone call, the lock
     screen or a page the phone dropped must not throw the answers away, so the runner keeps the run as it stands
     (handlers.save, { run }) in state.runs, by the test's id (a1u03t, a1m1). Each run is
       { ids: the questions' ids in the order they are asked,
         a:   the answers so far, one per question: an option's number, the tile in each place, the word typed, or null,
         i:   the question reached (from 0),
         left: the seconds left on the clock,
         at:  when it was last kept,
         p:   how many times each question that is heard was played, one number per question (0 to C.RUN_PLAYS; 0
              for a question that is not heard), so that a page opened again does not give the plays back,
         r:   how each question that is heard came to be read, one mark per question: '' (it was not read), 'none',
              'failed' or 'off' (its line was opened to read because its clip was not recorded, could not be loaded,
              or the voice was off: the clip's state then, C.soundState) or 'read' (it was read with its clip in: the
              learner chose to read it, or the clip would not start) }.
     A run kept by a build from before `p` and `r` has neither: it reads as no play and no mark, but for one thing.
     That build printed a heard question's line in the question itself, so a heard question of such a run that was
     answered, or left behind, was read: it reads back as 'read'. The same holds for any run: a heard question that
     is answered or behind, with no play and no mark, can only have been read.
     A day's three questions are never kept. The test's result takes its run away in the same change, and so does
     giving the test up ({ run: { id, drop: true } }).
     C.TEST_SECONDS: the week test's clock (a mini exam says its own: C.minis).
     C.askable(it): a question the runner can ask; anything half-written is left out, so a unit still being written
     never breaks the screen.
     C.heard(it): a question that is heard: a choice with lines of `audio` (a week test's «Escucha», which a mini exam
     asks again). The runner plays its clip, under the item's id, at most C.RUN_PLAYS times.
     C.asked(id) → what the runner asks under that id, { test: it is a week test, ids, items, seconds }, or null (no
     such test, or nothing written to ask).
     C.runOk(run, id, tests) → the run as it is kept, or null when it is to be dropped: its test's questions are no
     longer the ones it holds, something in it does not fit (RUN, one check for each key: a key added later gets its
     check there, and one a run from before it does not have, what that check gives for nothing), or its test has a
     result that is not older than the run (a week test is taken once: any result). The app's shell reads a save back
     through it (gn-app.js, checked) and so does C.view: no screen is handed a run that does not fit. */
  var TEST_SECONDS = 1200;
  C.TEST_SECONDS = TEST_SECONDS;
  /* a typed answer is kept up to this many letters */
  var RUN_TEXT = 200;
  /* a question that is heard is played at most this many times, as in the placement check */
  var RUN_PLAYS = 2;
  C.RUN_PLAYS = RUN_PLAYS;
  /* the marks a heard question can carry in a run (`r`, above) */
  var RUN_READ = { '': 1, none: 1, failed: 1, off: 1, read: 1 };
  C.heard = function (it) {
    return !!(it && it.kind === 'choice' && Array.isArray(it.audio) && it.audio.some(function (l) { return Array.isArray(l) && l[1]; }));
  };
  C.askable = function (it) {
    if (!it || typeof it !== 'object') return false;
    if (it.kind === 'choice') return Array.isArray(it.options) && it.options.length > 1 && Number.isInteger(it.answer) && it.answer >= 1 && it.answer <= it.options.length;
    if (it.kind === 'build') return Array.isArray(it.tiles) && it.tiles.length > 1;
    if (it.kind === 'spell') return typeof it.answer === 'string' && it.answer.trim() !== '';
    return false;
  };
  C.asked = function (id) {
    if (typeof id !== 'string') return null;
    var mini = C.mini(id);
    var raw = null;
    var seconds = TEST_SECONDS;
    if (mini) {
      /* by its own id (a1m1): the runner's name for it (mini1) is no test's id */
      if (mini.id !== id || !mini.ready) return null;
      raw = mini.items;
      seconds = mini.seconds;
    } else {
      var s = C.session(id);
      if (!s || s.kind !== 'test') return null;
      raw = C.withLevel(C.levelOf(id), function () { var u = C.unit(s.unit); return u && Array.isArray(u.test) ? u.test : []; });
    }
    var items = raw.map(function (x) { return typeof x === 'string' ? C.item(x) : x; }).filter(C.askable);
    return items.length ? { test: !mini, ids: items.map(function (it) { return it.id; }), items: items, seconds: seconds } : null;
  };
  /* an answer as the runner holds it, read back: of a question already left ('whole': it was answered), of the one
     reached ('any': answered, half answered or not yet) or of one not reached ('none'). → the answer, or undefined
     when it does not fit */
  function runAnswer(it, a, how) {
    if (a === null || a === undefined) return how === 'whole' ? undefined : null;
    if (how === 'none') return undefined;
    if (it.kind === 'choice') return Number.isInteger(a) && a >= 1 && a <= it.options.length ? a : undefined;
    if (it.kind === 'build') {
      if (!Array.isArray(a) || a.length !== it.tiles.length) return undefined;
      var placed = {};
      var out = [];
      for (var k = 0; k < a.length; k++) {
        var t = a[k] === undefined ? null : a[k];
        if (t === null) { if (how === 'whole') return undefined; }
        else if (!Number.isInteger(t) || t < 0 || t >= it.tiles.length || placed[t]) return undefined;
        else placed[t] = true;
        out.push(t);
      }
      return out;
    }
    if (it.kind === 'spell') return typeof a === 'string' && (how !== 'whole' || a.trim() !== '') ? a.slice(0, RUN_TEXT) : undefined;
    return undefined;
  }
  /* the plays of a run, read back: one count per question, 0 for a question that is not heard; null when the list
     does not fit */
  function runPlays(v, t) {
    if (v === undefined) return t.items.map(function () { return 0; });
    if (!Array.isArray(v) || v.length !== t.items.length) return null;
    var out = [];
    for (var k = 0; k < v.length; k++) {
      var x = v[k] === undefined || v[k] === null ? 0 : v[k];
      if (!C.heard(t.items[k])) { out.push(0); continue; }
      if (!Number.isInteger(x) || x < 0 || x > RUN_PLAYS) return null;
      out.push(x);
    }
    return out;
  }
  /* what a run holds: for each key, its value read back (t: what C.asked gives for its test; run: the run as it
     came) or null when it does not fit */
  var RUN = {
    ids: function (v, t) { return Array.isArray(v) && v.length === t.ids.length && v.every(function (x, k) { return x === t.ids[k]; }) ? v.slice() : null; },
    a: function (v, t, run) {
      if (!Array.isArray(v) || v.length !== t.items.length) return null;
      var out = [];
      for (var k = 0; k < v.length; k++) {
        var x = runAnswer(t.items[k], v[k], k < run.i ? 'whole' : k > run.i ? 'none' : 'any');
        if (x === undefined) return null;
        out.push(x);
      }
      return out;
    },
    i: function (v, t) { return Number.isInteger(v) && v >= 0 && v < t.ids.length ? v : null; },
    left: function (v, t) { return Number.isInteger(v) && v >= 1 && v <= t.seconds ? v : null; },
    at: function (v) { return typeof v === 'number' && isFinite(v) && v > 0 ? v : null; },
    /* the plays: a run that has none (it was kept before plays were) reads as no play; a list that is not one number
       per question, or a number that is no count of plays, does not fit */
    p: function (v, t) { return runPlays(v, t); },
    /* the read marks, after the plays and the answers they are read against (the keys are checked in this order, so
       `a` and `i` fit by now): a run that has none reads as no mark; a list that is not one mark per question, or a
       mark this table does not know, does not fit. A heard question that is answered or behind, with no play and no
       mark, was read (see above) */
    r: function (v, t, run) {
      var plays = runPlays(run.p, t);
      if (!plays || (v !== undefined && (!Array.isArray(v) || v.length !== t.items.length))) return null;
      var out = [];
      for (var k = 0; k < t.items.length; k++) {
        var x = v === undefined || v[k] === undefined || v[k] === null ? '' : v[k];
        if (!C.heard(t.items[k])) { out.push(''); continue; }
        if (typeof x !== 'string' || !Object.prototype.hasOwnProperty.call(RUN_READ, x)) return null;
        var a = Array.isArray(run.a) ? run.a[k] : null;
        if (!x && !plays[k] && (k < run.i || (a !== null && a !== undefined))) x = 'read';
        out.push(x);
      }
      return out;
    }
  };
  C.runOk = function (run, id, tests) {
    var t = C.asked(id);
    if (!t || !run || typeof run !== 'object' || Array.isArray(run)) return null;
    var out = {};
    var keys = Object.keys(RUN);
    for (var k = 0; k < keys.length; k++) {
      var v = RUN[keys[k]](run[keys[k]], t, run);
      if (v === null || v === undefined) return null;
      out[keys[k]] = v;
    }
    var res = tests && typeof tests === 'object' ? tests[id] : null;
    if (res && (t.test || !(res.at < out.at))) return null;
    return out;
  };

  /* ---------- the level's ñandutí ----------
     Each level is a ñandutí (the lace rosette of Itauguá) that Kaguare, the southern tamandua, wears pinned to his
     black vest. Before the goal it is only its frame, quiet and unwoven: the radial threads (the warp) stretched inside
     the dashed outer circle, the petals white. Setting the goal weaves the first thread ("Tejé el primer hilo"): the
     hub, and with it the cross-thread ring the petal tips are tied to. Every unit finished fills one petal between two
     threads. Passing the level exam weaves the scalloped rim: the rosette is whole.
     The shapes come back as path strings for an SVG with viewBox "-24 -24 48 48", so every screen draws the same thing
     (the recipe in BRIEF-design.md §3): <path d={rimD}> (shown when rim), <path d={off}> (petals still to do),
     <path d={on}> (petals done), <path d={spokes}>, <circle r="4"> (the hub, filled when hub). n = the level's units,
     done = units finished.
     The drawing ("arasape", the Itauguá sun): one radial thread per unit, from under the hub to the frame (r 19.3); a
     cross-thread ring (r 15.4) that the petal tips are tied to, part of the first thread woven (while hub is false and
     no unit is done, spokes holds the radial threads alone); one petal per unit between two threads, a pointed lace
     leaf (r 6.8 to 14.8, 37 % of its sector wide) with a midrib along its axis; the rim, round scallops bulging out from
     the frame to r 21.3, about a dozen around: round(13 / n) per unit (two per unit up to 8 units, one from 9 up: 16 for
     8, 12 for 6 or 12, 10 for 10, 9 for the games' stage ring).
     The games (Hablar, Escribir) stroke only spokes and rimD around a white disc r 15 (stroke 2.5), so between r 16.25
     and the frame the spokes string must hold nothing but the radial threads (the ring sits under the disc) and the rim
     must stay a bold flower of one scallop per unit there, or the stamp turns into a cog.
     Two things the boards impose on the strings. The spokes path is stroked with no fill attribute, so nothing in it
     may enclose an area (a closed shape there would fill black): the threads are lines and the ring is a circle traced
     out and back in quarter arcs (the stroke of a path's self-overlap reads as one line). An open subpath inside a petal
     adds stroke only, never fill: that is how the midrib is drawn, in the petal's own stroke colour.
     Painted extent, stroke included: r 20.0 before the pass (the frame circle), r 22.0 whole for any unit count (the
     scallops all reach r 21.3), inside the brooch discs (the mascot's 9.4 / 0.42 = 22.4; the icon's 8.0 / 0.345 = 23.2,
     where the whole rosette is baked: Icon.dc.html, Rules.dc.html and brief/mascot carry these strings literally). */
  C.rosette = function (n, done, opts) {
    opts = opts || {};
    var N = Math.max(3, n || 8), D = Math.min(N, done || 0), TAU = 2 * Math.PI;
    var R_RING = 15.4;                           /* the cross-thread ring the petal tips are tied to (under the games' disc) */
    var R_EDGE = 19.3;                           /* the frame: the threads end there and the scallops meet there */
    var R_OUT = 21.3;                            /* how far the scallops reach at their middle */
    var R_BASE = 6.8, R_TIP = 14.8, X_W = 10.8;  /* the petal: base, tip and widest point along its axis */
    var L = R_TIP - R_BASE;                      /* the petal's length */
    var M = Math.max(1, Math.round(13 / N));     /* scallops per unit: about a dozen around, one per unit from 9 units up */
    var hw = Math.min(4.4, 2 * X_W * Math.sin(Math.PI / N) * 0.37); /* the petal's half-width: 37 % of the sector */
    function f(x) { return String(Math.round(x * 100) / 100); }
    function pt(r, a) { return f(r * Math.cos(a)) + ' ' + f(r * Math.sin(a)); }
    function ring(r) { /* a circle traced clockwise and back in quarter arcs: stroked, never filled */
      var p = f(r), m = f(-r), A = 'A' + p + ' ' + p + ' 0 0 ';
      return 'M' + p + ' 0' + A + '1 0 ' + p + A + '1 ' + m + ' 0' + A + '1 0 ' + m + A + '1 ' + p + ' 0' +
        A + '0 0 ' + m + A + '0 ' + m + ' 0' + A + '0 0 ' + p + A + '0 ' + p + ' 0';
    }
    var bare = opts.hub === false && D === 0;    /* nothing woven yet: the warp alone, without the cross-thread ring */
    var on = '', off = '', spokes = bare ? '' : ring(R_RING), rim = '';
    for (var k = 0; k < N; k++) {
      var a0 = -Math.PI / 2 + (k * TAU) / N, a1 = a0 + TAU / N, am = a0 + Math.PI / N;
      var ca = Math.cos(am), sa = Math.sin(am);
      var lp = function (x, y) { return f(x * ca - y * sa) + ' ' + f(x * sa + y * ca); }; /* petal coordinates: x out along its axis, y across */
      /* the petal: a pointed leaf along the sector's middle, then its midrib as an open subpath */
      var d = 'M' + lp(R_BASE, 0) +
        'C' + lp(R_BASE + 0.17 * L, hw * 0.6) + ' ' + lp(X_W - 0.22 * L, hw) + ' ' + lp(X_W, hw) +
        'C' + lp(X_W + 0.25 * L, hw) + ' ' + lp(R_TIP - 0.21 * L, hw * 0.38) + ' ' + lp(R_TIP, 0) +
        'C' + lp(R_TIP - 0.21 * L, -hw * 0.38) + ' ' + lp(X_W + 0.25 * L, -hw) + ' ' + lp(X_W, -hw) +
        'C' + lp(X_W - 0.22 * L, -hw) + ' ' + lp(R_BASE + 0.17 * L, -hw * 0.6) + ' ' + lp(R_BASE, 0) + 'Z' +
        'M' + pt(R_BASE + 0.25 * L, am) + 'L' + pt(R_BASE + 0.75 * L, am);
      if (k < D) on += d; else off += d;
      spokes += 'M' + pt(3.4, a0) + 'L' + pt(R_EDGE, a0); /* the radial thread, from under the hub to the frame */
      for (var j = 0; j < M; j++) { /* the rim: M round scallops per unit, from the frame out to R_OUT */
        var b0 = a0 + (j * (a1 - a0)) / M, b1 = a0 + ((j + 1) * (a1 - a0)) / M, half = (b1 - b0) / 2;
        var c = 2 * R_EDGE * Math.sin(half);                         /* the scallop's chord */
        var s = Math.min(R_OUT - R_EDGE * Math.cos(half), 0.36 * c); /* its height: to R_OUT, at most 0.36 of the chord */
        var sr = f((s * s + (c * c) / 4) / (2 * s));                 /* the arc's radius */
        rim += (k === 0 && j === 0 ? 'M' + pt(R_EDGE, b0) : '') + 'A' + sr + ' ' + sr + ' 0 0 1 ' + pt(R_EDGE, b1);
      }
    }
    return {
      view: '-24 -24 48 48',
      on: on || 'M0 0',
      off: off || 'M0 0',
      spokes: spokes,
      rimD: rim + 'Z',
      hub: opts.hub !== false,
      rim: !!opts.rim,
      count: N,
      done: D
    };
  };

  /* ---------- dates ----------
     Spanish from the browser (Intl knows it); Guarani from the table below, since browsers carry no Guarani calendar
     names. The table is filled by the build from the verified microcopy (content/microcopy.json); until then it is empty
     and dates show in Spanish only. */
  C.dateEs = function (isoDate, withYear) {
    var n = dayNo(isoDate);
    if (n == null) return '';
    var d = new Date(n * DAY);
    try {
      return new Intl.DateTimeFormat('es', withYear === false ? { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' } : { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
    } catch (e) {
      return isoDate;
    }
  };
  /* A day as it is said, for a line's accessible name: "16 de noviembre" ("16 de noviembre de 2026" with the year).
     A date in figures («16/11») fits a line that has no room, but it carries no year and a screen reader may say it
     as a fraction; the name of a line that prints one spells it out with this. '' for anything that is not a date. */
  var MONTHS_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  C.dayEs = function (isoDate, withYear) {
    var n = dayNo(isoDate);
    if (n == null) return '';
    var d = new Date(n * DAY);
    return d.getUTCDate() + ' de ' + MONTHS_ES[d.getUTCMonth()] + (withYear ? ' de ' + d.getUTCFullYear() : '');
  };
  C.dateGn = function (isoDate) {
    var t = window.__gnCalendar;
    var n = dayNo(isoDate);
    if (!t || n == null) return '';
    var d = new Date(n * DAY);
    var wd = t.days && t.days[d.getUTCDay()];
    var mo = t.months && t.months[d.getUTCMonth()];
    return wd && mo ? wd + ', ' + d.getUTCDate() + ' ' + mo : '';
  };
})();
