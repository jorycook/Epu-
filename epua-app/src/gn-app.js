/* Epu'ã app
 * Everything the installed app needs around the screens: fitting the 390 by 844 design to the phone,
 * saved progress (and a text code that moves it to another copy: Safari and the Home Screen app keep theirs apart),
 * the first-visit page that explains how to put the app on the Home Screen (an iPhone's Share menu, an Android phone's
 * own install question), the system's back gesture, what a screen reader and a keyboard need around the screens (the
 * page's title, where focus goes, what lies behind an open sheet, zoom), the screens that load after the first ones,
 * and the iPhone's audio and screen-lock quirks. The screens themselves are the design canvas's files (see
 * yk-runtime.js); the course, and the one memory every screen reads, are gn-course.js (window.gnCourse). */
(function () {
  'use strict';
  var W = 390;
  var H = 844;
  var TOP = 50;   /* the design keeps its top 50 px empty for the status bar */
  var GAP = 8;    /* what is left of that zone when the system draws the status bar itself */
  /* and its bottom 34 px for the home indicator: whatever the screen's shape, the design ends at the bottom edge of
     the screen, so that strip is always the phone's own and nothing of the design is cut off there (see fit) */
  var query = new URLSearchParams(location.search);
  var LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  /* test hooks, on a developer's machine only: the start state comes from the address, and nothing is saved */
  var TEST = LOCAL && query.has('gntest');
  var view = document.getElementById('gn-view');
  var stage = document.getElementById('gn-stage');
  var root = document.documentElement;
  var fluid = false;
  /* saved data is kept per copy of the app: two copies under one web address must not share or delete each other's */
  var HOME = location.pathname.replace(/[^/]*$/, '');
  var KEY = 'epua.v1:' + HOME;
  /* The page and this script are one build's. A browser can change builds between the two: a page loaded again at the
     instant a newer service worker takes charge is the page of the build before, and its scripts are this build's
     (seen with the builds of November 2026, about one reload in two inside that instant). Such a page may lack a
     script this build asks for (the page of 4 November 2026 loads no sound index: every clip «todavía no está
     grabado»), and nothing put it right before the app was opened again. So a page that does not carry this build's
     mark (build.mjs writes into both a hash of the page as built) is loaded once more, by the worker now in charge,
     before anything is read or drawn. Once only for a mark: a server that mixes two builds for longer does not have
     the page loaded for ever, and the app then starts as it used to. */
  var DOC = '%DOC%';
  var mixed = false;
  try {
    if (root.getAttribute('data-gn-doc') !== DOC && sessionStorage.getItem(KEY + '.doc') !== DOC) {
      sessionStorage.setItem(KEY + '.doc', DOC);
      mixed = true;
    }
  } catch (e) { mixed = false; }
  if (mixed) { location.reload(); return; }
  var C = window.gnCourse;
  /* the screens the shell can show, as the canvas's prototype board routes them (the build fills them in) */
  var SCREENS = '%SCREENS%'.split(',');

  /* the first screen appears once its typeface is in (so the text does not jump), or after a moment at the latest;
     until then the page shows its own first paint (index.html's #gn-splash). A start on a screen that is not in the
     first file (see "the screens that come later") also waits for that screen */
  var shown = false;
  var facesIn = false;
  var firstIn = true;
  function open() { if (!shown && facesIn && firstIn) { shown = true; root.classList.add('gn-ready'); } }
  function reveal() { facesIn = true; open(); }
  setTimeout(reveal, 900);
  /* something the screens are told through an event on the document, as the engine tells them of a sound file (gnsound) */
  function say(name) { try { document.dispatchEvent(new Event(name)); } catch (e) {} }

  /* ---------- the screens that come later ----------
     The first file (assets/screens.js) holds the shell, the install page and the screens a visit starts on; the others
     (assets/screens-more.js, nearly seven times its size) come in once the page has loaded, or at once when one of
     them is asked for sooner. Until they are in, the shell shows a waiting note in place of such a screen; if the
     file cannot be fetched it says so and offers to try again. */
  var MORE = './assets/screens-more.js';
  function allIn() { for (var i = 0; i < SCREENS.length; i++) if (!window.YK.has(SCREENS[i])) return false; return true; }
  var more = allIn() ? 'in' : 'no';   /* 'no': not asked for yet · 'coming' · 'in' · 'failed' */
  var moreWaits = [];
  var focusLater = false;   /* a screen was asked for before it was in: its heading takes the focus once it is drawn */
  function moreSettled() {
    say('gnscreens');
    var list = moreWaits;
    moreWaits = [];
    list.forEach(function (fn) { try { fn(); } catch (e) {} });
    /* the sound files that waited for the screens (see below) */
    var files = soundWaits;
    soundWaits = [];
    files.forEach(function (f) { try { needSound.call(C, f); } catch (e) {} });
    if (focusLater && more === 'in') { focusLater = false; setTimeout(function () { focusScreen(); syncHistory(); }, 60); }
  }
  function getMore() {
    if (more === 'in' || more === 'coming') return;
    more = 'coming';
    var tag = document.createElement('script');
    tag.src = MORE;
    tag.onload = function () { more = allIn() ? 'in' : 'failed'; moreSettled(); };
    tag.onerror = function () { more = 'failed'; if (tag.parentNode) tag.parentNode.removeChild(tag); moreSettled(); };
    document.head.appendChild(tag);
  }
  /* fn runs once the file is in, or has failed */
  function whenMore(fn) { if (more === 'in' || more === 'failed') fn(); else moreWaits.push(fn); }
  window.addEventListener('load', getMore);
  window.addEventListener('online', function () { if (more === 'failed') getMore(); });
  /* The screens first, then the sound they play. The engine asks for a unit's sound file as soon as a screen reads the
     course with a plan (gn-course.js, needSoundFile): with the very first screen, before the page has loaded. No
     screen of the first file plays a clip, and one unit's sound is larger than all the later screens together: on a
     first visit it kept the page loading, and the later screens waiting behind it, for seconds on a slow connection.
     So a sound file asked for before the later screens are in waits for them, or for word that they cannot be
     fetched, also when the learner asks for a screen of the later file meanwhile: letting the sound go at that
     moment was tried and measured (17 November, README «The app»): the sound shares the line with the screens, so
     it was in no sooner and the lesson was up 1 to 6 seconds later. A control asked for a clip of a file that waits
     here says that its audio is loading (the engine's C.soundState counts a file it has asked for, held here or
     not, as on its way). */
  var needSound = C.needSoundFile;
  var soundWaits = [];
  var soundSeen = [];   /* the sound files the screens have asked for in this visit (keepSound, below) */
  if (typeof needSound === 'function') {
    C.needSoundFile = function (f) {
      if (f && soundSeen.indexOf(f) < 0) soundSeen.push(f);
      if (more === 'in' || more === 'failed') needSound.call(C, f);
      else if (soundWaits.indexOf(f) < 0) soundWaits.push(f);
    };
  }

  /* ---------- saved progress ---------- */
  var canSave = false;
  try {
    localStorage.setItem(KEY + '.probe', '1');
    localStorage.removeItem(KEY + '.probe');
    canSave = true;
  } catch (e) { canSave = false; }

  /* what is saved, as text, and read back as an object (null when there is nothing, or nothing an object) */
  function load(text) {
    if (!canSave) return null;
    try {
      var s = JSON.parse(text || 'null');
      return s && typeof s === 'object' && !Array.isArray(s) ? s : null;
    } catch (e) { return null; }
  }
  /* The save says which form it is in (v) and, beside it, how much course the build that wrote it had (course: for
     each level with something written, the number of its written sessions; a mini exam is ready exactly when the
     last week test of its units is written, so the sessions count it too). A save from a later build is one with a
     higher form number, or with this form and more written sessions at some level than this build has: this build
     reads what it understands of it and never writes over it (later, below), and the shell asks the learner to open
     the app again. The rule for whoever changes what is saved: a build that starts to save something an older build
     of the same form would lose or misread raises the form number; a larger course fences itself, by its measure.
     The measure counts only between saves of the same form, so content withdrawn one day (the form number is raised
     then) locks nobody out.
     Form 1 is what the builds made up to 13 December 2026 wrote. This build reads a save and a progress code
     of form 1 whole and writes form 2; none of those builds takes its code. The two builds that were live on 17
     November 2026, and those made after them, keep off a save of form 2 when they study. The five that were live
     before that (4 to 17 November) know of no form but their own: a page of theirs left open writes form 1 over
     whatever is stored, without what it does not know. What this build does about that: see "a save an older build
     wrote over this build's" (COPY). */
  var SAVE_V = 2;
  var later = false;
  var COURSE = {};
  C.ORDER.forEach(function (lv) { var n = C.written(lv).sessions; if (n > 0) COURSE[lv] = n; });
  var COURSE_TEXT = JSON.stringify(COURSE);
  function fromLater(s) {
    if (!s || typeof s.v !== 'number') return false;
    if (s.v !== SAVE_V) return s.v > SAVE_V;
    var theirs = s.course && typeof s.course === 'object' && !Array.isArray(s.course) ? s.course : {};
    return Object.keys(theirs).some(function (lv) { return typeof theirs[lv] === 'number' && theirs[lv] > (Object.prototype.hasOwnProperty.call(COURSE, lv) ? COURSE[lv] : 0); });
  }
  /* a save of form 1 (and one that names no form: no build wrote such a save): see checked() for what is read
     differently from it */
  function formOne(s) { return !(s && typeof s.v === 'number' && s.v >= 2); }
  /* the form a save names (1 for one that names none) */
  function formOf(s) { return s && typeof s.v === 'number' && s.v >= 1 ? s.v : 1; }
  /* A copy opened again on a save that says more course than it has. The notice of a copy that keeps off a later
     build's save asks the learner to close the app and open it again: the newer build is then the one that opens.
     Where it is not (the save says more course than any build the learner can get: content was withdrawn without
     the form number raised, which build.mjs now refuses to build; or the save's measure is none that a build
     writes), that advice leads nowhere, and with study, erasing and pasting all refused the learner would be locked
     out for good. So a copy that keeps off a save notes it beside the save (FENCED: this build's name, form and
     measure), and the note goes when the copy opens on a save it can write. A copy that opens on a later save of its
     own form and finds its own note was opened again to no avail (stuck): its notice says so and offers to go on
     with this version (takeOver: the save as this build reads it is stored in its place, and the notice then offers
     to take that back), and erasing and pasting work there as everywhere, each with its own way back to the save
     as it was. Until one of these is chosen the copy still writes nothing. A save of a higher form number stays
     kept off, as ruled: what such a save holds may be read wrongly here. */
  var FENCED = KEY + '.fenced';
  var MINE = String(window.__gnBuild || 'development build') + ' ' + SAVE_V + ' ' + COURSE_TEXT;
  var stuck = false;
  function noted() { try { return localStorage.getItem(FENCED) === MINE; } catch (e) { return false; } }
  function note(on) { try { if (on) localStorage.setItem(FENCED, MINE); else if (localStorage.getItem(FENCED) != null) localStorage.removeItem(FENCED); } catch (e) {} }
  /* The mark of a progress (`born`, beside v and course in the save): a number that is new each time the whole
     progress of this copy is replaced by another one (erased for a fresh start, a progress code pasted over it), and
     that comes back with the old save when the replacing is taken back («Deshacer»). A save that was never replaced
     has none (0), so a save of form 1 has none. The mark is how a second tab tells «the other tab saved a bit more»
     from «everything this tab holds is of a progress that is gone» (replaced, below): each tab keeps the mark of the
     save as it last read or wrote it, and a save with another mark is another progress. A progress code carries no
     mark: the copy that takes it gives its progress a new one. */
  var born = 0;
  /* The form of the save as this tab last read or wrote it (0: nothing was stored; this build's form too when a
     save of a lower form was made whole from the copy: wholeAgain). The builds published before this one write
     form 1 and no mark, and their erasing and pasting ask only what the tab remembers of the save (a tab of theirs
     that was not told that this build saved erases or pastes over a save of form 2). So a save of a lower form
     found where this tab last read or wrote a higher one is another progress as well, whatever its mark, unless it
     goes on from the copy: see gone() and replaced(). */
  var formAt = 0;
  function markOf(s) { var n = s ? s.born : 0; return typeof n === 'number' && Math.floor(n) === n && n >= 1 && n <= 1e15 ? n : 0; }
  /* (the time, so that two marks made in one copy are never the same; one more than the last where the clock stood still) */
  function newMark() { return Math.min(1e15, Math.max(Date.now(), born + 1)); }
  /* The top-level fields of a save that this build does not know (a later build's, in the same form and with the
     same course) are kept as they are and written back with every save. A name that could reach an object's own
     workings is never carried; nor are the form number, the measure and the mark, which this build writes itself, nor
     doneMore, which is read from a save of form 1 and never written again (LATER, below). */
  var extras = '';
  function extrasOf(s) {
    var out = '';
    Object.keys(s || {}).forEach(function (k) {
      if (k === 'v' || k === 'course' || k === 'born' || k === 'doneMore' || FIELDS.indexOf(k) >= 0 || k === '__proto__' || k === 'constructor' || k === 'prototype') return;
      var text;
      try { text = JSON.stringify(s[k]); } catch (e) { text = undefined; }
      if (text !== undefined) out += ',' + JSON.stringify(k) + ':' + text;
    });
    return out;
  }

  /* What is read back is checked field by field against the course before a screen sees it: a level, a session or a
     question the course does not have, a broken entry or the data of some other version is left out, never thrown over.
     The fields are the state gnCourse.fresh() starts from (seen, the days with study, among them), and the two the
     screens add to it: profile (the goal screen's answers) and exposure (the progress screen's "lo usé" of the week).
     A save from before a field existed loads as before: the field starts empty. */
  function obj(x) { return x && typeof x === 'object' && !Array.isArray(x) ? x : null; }
  function dateOk(d) { return typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d) && C.addDays(d, 0) === d; }
  function whole(n, lo, hi) { return typeof n === 'number' && Math.floor(n) === n && n >= lo && n <= hi ? n : null; }
  function amount(n) { return typeof n === 'number' && isFinite(n) && n >= 0 ? n : null; }
  /* a moment, as Date.now() gives it */
  function when(n) { return typeof n === 'number' && isFinite(n) && n > 0 ? n : null; }
  function word(x, max) { return typeof x === 'string' && x && x.length <= (max || 40) ? x : null; }
  function words(x, most, max) {
    var out = [];
    (Array.isArray(x) ? x : []).forEach(function (w) { w = word(w, max); if (w && out.indexOf(w) < 0 && out.length < most) out.push(w); });
    return out;
  }
  /* an object whose values pass keep (keep gives the value to store, or null to leave it out) */
  function each(x, keep) {
    var out = {};
    Object.keys(obj(x) || {}).forEach(function (k) { var v = keep(x[k], k); if (v != null) out[k] = v; });
    return out;
  }
  function levelOk(x) { return typeof x === 'string' && C.ORDER.indexOf(x) >= 0 ? x : null; }
  /* a session of the syllabus (every day of all six levels exists, written or not); kind 'test' for the week tests */
  function sessionOk(id, test) {
    var s = typeof id === 'string' ? C.session(id) : null;
    return !!s && (s.kind === 'test') === !!test;
  }

  /* the plan: { start, target (or null: one session a day), pace, minutes }, as the goal screen makes it; lv: the
     level it is the plan of */
  var MINUTES = [15, 30, 45];
  function planOk(p, lv) {
    p = obj(p);
    if (!p || !dateOk(p.start)) return null;
    /* the engine also takes the target under its Yaoki name, exam */
    var target = p.target !== undefined ? p.target : p.exam;
    var out = { start: p.start, target: dateOk(target) ? target : null, pace: p.pace === 'steady' ? 'steady' : 'fit', minutes: MINUTES.indexOf(p.minutes) >= 0 ? p.minutes : 30 };
    /* a plan made again part way through the level: how many sessions were behind it (a first plan has none) */
    if (whole(p.from, 1, 2000) != null) out.from = p.from;
    /* the times more of the level was written after the plan was made (`more`: see "the course grew", below), read
       as the engine reads them: a pair that does not fit this copy's course is left out alone, and a list left
       empty is not kept */
    var more = C.moreOk(p.more, p.start, writtenHere(lv));
    if (more.length) out.more = more;
    return out;
  }
  /* the written sessions of a level in this copy (the save's own measure of it: COURSE) */
  function writtenHere(lv) { return Object.prototype.hasOwnProperty.call(COURSE, lv) ? COURSE[lv] : 0; }
  /* ---------- the course grew since a save was written ----------
     A plan is laid over what was written when it was made, and stays so when a build with more course opens it: its
     own sessions keep their days, and what arrived comes after them (gn-course.js, "the plan"). For that the plan
     remembers each arrival: `more`, a list of pairs [how many sessions of the level were written before it, the day
     this progress first met the larger course]. The arrival is noticed here, where a save is read: the save's
     measure of a level (`course`) is smaller than this copy's. The pair is in what the app holds from then on, and
     is written with the next thing it saves: opening the app and looking writes nothing, so until then the day is
     reckoned again at each opening, and can only be later. The goal screen makes a plan with no `more` (it is laid
     over everything written that day); nothing else takes a pair away.
     What a save says of its course (measureOf; null: nothing, and no arrival is reckoned from it):
     - a save of this form says it for each level, and a level it does not name had nothing written;
     - a state this build checked before names no measure (the app opened again on a code, on a fresh start or on
       what another tab stored; a save made whole from the copy; the test hook): what arrived was noticed when the
       save or the code itself was read;
     - a save of a higher form is not this build's to reckon from;
     - a save of form 1 names none. The builds that wrote form 1 had 7, 28 or 35 written sessions of A1 and none of
       another level (docs/ of their commits: check/flows-test.js lists them, SERVED and FORM1), and the save shows
       which it was at least. It names a field that only the builds with 35 sessions wrote (FORM1_LAST), or holds
       something of a session past the 28th: 35. It names a field that no build with fewer than 28 wrote
       (FORM1_MID), or holds something of a session past the 7th: 28. Else 7. So the measure is never more than
       the course that phone had: nobody is called late for a session that did not exist there. It is short of it
       only for a learner of the builds of 10 November who never left the first week (7 for 28): their later
       sessions then run from the day of the update, which is kind and loses nothing.
     The rule for whoever changes this: a build that does not know `more` would lay such a plan over everything
     again and drop the key at its next save. That is harmless only while no such build can write the save: the
     first build that knows a new key of the plan is also the first with more course (its saves are then kept from
     every build before it, by their measure), or the form number is raised. */
  var FORM1_LAST = ['used', 'sealed', 'runs', 'doneMore'];
  var FORM1_MID = ['seen', 'seenLate', 'voice'];
  function formOneCourse(from, s) {
    var names = function (keys) { return keys.some(function (k) { return Object.prototype.hasOwnProperty.call(from, k); }); };
    if (names(FORM1_LAST)) return 35;
    /* the furthest session of A1 that the save (as checked: s) holds anything of */
    var at = {};
    C.withLevel('A1', function () { C.sessions().forEach(function (x, k) { at[x.id] = k; }); });
    var far = -1;
    Object.keys(s.done).concat(Object.keys(s.tests), s.cur ? [s.cur] : []).forEach(function (id) { if (at[id] > far) far = at[id]; });
    if (far >= 28) return 35;
    return names(FORM1_MID) || far >= 7 ? 28 : 7;
  }
  function measureOf(from, lv, s) {
    if (formOne(from)) return lv === 'A1' ? formOneCourse(from, s) : 0;
    var course = from.v === SAVE_V ? obj(from.course) : null;
    if (!course) return null;
    return Object.prototype.hasOwnProperty.call(course, lv) ? whole(course[lv], 0, 1e6) : 0;
  }
  /* p, the plan of level lv as read from the save `from` (s: that save as checked so far): the arrival is added
     when the save's measure of the level is smaller than this copy's, unless the plan's last pair already says that
     count or a larger one. Its day is today, and never before the plan's start */
  function arrive(p, lv, from, s) {
    var here = writtenHere(lv);
    if (!p || !(here > 0)) return;
    var theirs = measureOf(from, lv, s);
    if (theirs == null || theirs >= here) return;
    var had = p.more || [];
    if (had.length && had[had.length - 1][0] >= theirs) return;
    var today = C.today(C.now());
    var more = C.moreOk(had.concat([[theirs, today < p.start ? p.start : today]]), p.start, here);
    if (more.length) p.more = more;
  }
  /* a study session's progress: g the grammar steps (0 to 3), ks kw k the words lesson, r the reading or listening;
     and where the words lesson stands inside its steps: kq, kc the recall round (prompts answered, of them right),
     kn the writing (how many words this lesson has written: the day's page counts them, «3 escritas», and on the
     review day, whose words were typed on their own days, the writing goes on from there). Counts of a scene's
     words: never more than a scene could hold, and kn never more than the day's own list. km: which prompts of the
     round were answered wrong, a bit for each of its first 30 (the words to look at again stay marked when a lesson
     is left in the round). A save from before they existed has none, and its lessons open as they did */
  var PROG = { g: 3, ks: 1, kw: 1, k: 1, r: 1, kq: 60, kc: 60, kn: 60, km: 1073741823 };
  /* say: the «Decir» round at the end of the drill, done (it seals nothing: a day from before the round is whole without it) */
  PROG.say = 1;
  /* kb: the words lesson left its scene under a build that counts every word its writing writes (the engine's save
     marks it then): on such a day kn is the whole of what the lesson wrote. A day without the mark may hold words
     that a build of form 1 wrote and did not count */
  PROG.kb = 1;
  function spellCount(id) { var d = C.day(id); var w = d && d.words; return w && Array.isArray(w.spell) ? w.spell.length : 0; }
  function progOk(p, id) {
    p = obj(p);
    if (!p || !sessionOk(id, false)) return null;
    var out = null;
    Object.keys(PROG).forEach(function (k) {
      var n = amount(p[k]);
      var most = k === 'kn' ? Math.min(PROG.kn, spellCount(id)) : PROG[k];
      if (n >= 1 && most >= 1) { out = out || {}; out[k] = Math.min(most, Math.floor(n)); }
    });
    return out;
  }
  /* Two steps of a day that a save of form 1 may hold beside `done` (LATER). The builds of form 1 that knew these
     steps wrote them twice: inside `done`, where every screen reads them, and beside it as `doneMore`
     ({ session: { say, kn } }), because the two builds published before them keep of `done` only the steps they know
     and carry what stands beside it untouched. A save of form 1 that such a build wrote last has them only in
     `doneMore`: they are put back from there whenever a save or a code of form 1 is read, for good (a learner may
     update months from now). The larger value counts: a step is never undone. A save of form 2 has no `doneMore`:
     no build that would drop a step writes over it, so nothing is saved twice any more. */
  var LATER = ['say', 'kn'];
  /* put back into `done` (already checked) what `more` holds of a day that is in it: each value checked as a step is */
  function laterBack(done, more) {
    Object.keys(obj(more) || {}).forEach(function (id) {
      var p = Object.prototype.hasOwnProperty.call(done, id) ? progOk(more[id], id) : null;
      if (p) LATER.forEach(function (k) { if (p[k] > (done[id][k] || 0)) done[id][k] = p[k]; });
    });
    return done;
  }
  /* a week test's result, or a mini exam's (a1m1: kept with the tests): the score, the time it took and the score by
     area. An area whose questions are heard also keeps how many of them were read (`read`, which the runner writes
     only when it is more than none: the week test's page says «sin audio» of them): a whole number from 0 to the
     area's `of`. A result from before it has none, which reads as none read; a `read` that does not fit is left out
     alone, and the area's score stays */
  function testOk(t, id) {
    t = obj(t);
    if (!t || !(sessionOk(id, true) || (typeof id === 'string' && C.mini && (C.mini(id) || {}).ready))) return null;
    var of = whole(t.of, 1, 1000);
    var score = whole(t.score, 0, 1000);
    if (of == null || score == null || score > of) return null;
    var areas = each(t.areas, function (x, a) {
      x = obj(x);
      var right = x && whole(x.right, 0, 1000);
      var all = x && whole(x.of, 1, 1000);
      if (!(C.area(a).key === a && right != null && all != null && right <= all)) return null;
      var out = { right: right, of: all };
      var read = whole(x.read, 0, all);
      if (read != null) out.read = read;
      return out;
    });
    return { id: id, score: score, of: of, used: whole(t.used, 0, 86400) || 0, areas: areas, at: when(t.at) || 0 };
  }
  /* a level exam: a result (or a sitting put aside, partial), with the answers it keeps to show them again.
     What it holds is kept as LevelExam wrote it; each field it reads is checked, and one that does not fit is left out */
  var PARTS = C.PARTS.map(function (p) { return p.key; });
  var EXAM_FIELDS = {
    mode: function (m) { return m === 'teacher' || m === 'self' ? m : null; },
    groupC: function (n) { return typeof n === 'number' && n >= 0 && n <= 1 ? n : null; },
    groupP: function (n) { return typeof n === 'number' && n >= 0 && n <= 1 ? n : null; },
    at: when,
    recheck: function (d) { return dateOk(d) ? d : null; },
    started: function (d) { return dateOk(d) ? d : null; },
    until: function (d) { return dateOk(d) ? d : null; },
    /* the listening part was read from its transcript (no clips yet): the result and the teacher's text say so */
    p2Read: function (b) { return b === true ? true : null; },
    /* the message of part 4 is handed in and its rating is under way: the part opens at that rating, never at the
       box again (LevelExam writes it at «Entregar», and no longer once the part is in `done`) */
    p4In: function (b) { return b === true ? true : null; },
    /* the parts handed in, P1 to P5 */
    done: function (list) { return Array.isArray(list) ? words(list, PARTS.length).filter(function (k) { return PARTS.indexOf(k) >= 0; }) : null; },
    /* each part's score: right of, or self of selfOf for the parts rated against the rubric */
    parts: function (x) {
      return obj(x) ? each(x, function (p, k) {
        p = obj(p);
        if (!p || PARTS.indexOf(k) < 0) return null;
        var q = {};
        ['right', 'of', 'self', 'selfOf'].forEach(function (f) { if (amount(p[f]) != null) q[f] = p[f]; });
        return Object.keys(q).length ? q : null;
      }) : null;
    },
    /* the options chosen, the facts picked in mediation, the texts written, the takes, the ratings, the time in each part */
    a: function (x) { return obj(x) ? each(x, function (n) { return whole(n, 1, 20); }) : null; },
    picks: function (x) { return obj(x) ? each(x, function (list) { return Array.isArray(list) ? list.filter(function (n) { return whole(n, 0, 50) != null; }) : null; }) : null; },
    text: function (x) { return obj(x) ? each(x, function (t) { return typeof t === 'string' ? C.norm(t).slice(0, 4000) : null; }) : null; },
    take: function (x) { return obj(x) ? each(x, amount) : null; },
    used: function (x) { return obj(x) ? each(x, amount) : null; },
    rate: function (x) {
      x = obj(x);
      var score = function (n) { return whole(n, 0, 3); };
      return x ? { P4: each(x.P4, score), P5: each(x.P5, score) } : null;
    },
  };
  function examOk(e, lv, inner) {
    e = obj(e);
    if (!e || (e.level !== undefined && e.level !== lv)) return null;
    var out = {};
    Object.keys(e).forEach(function (k) {
      if (k === 'prev') return;
      var v = EXAM_FIELDS[k] ? EXAM_FIELDS[k](e[k]) : e[k];
      if (v != null) out[k] = v;
    });
    out.level = lv;
    out.apto = e.apto === true;
    out.comprension = e.comprension === true;
    out.partial = e.partial === true;
    out.again = e.again === true;
    /* a sitting put aside carries the last finished result, so the tab can still show it */
    if (!inner && e.prev) out.prev = examOk(e.prev, lv, true);
    return out;
  }
  /* the questions of the extras (the level exam, the placement check), which the notebook can show again */
  var extraIds = null;
  function extraHas(src) {
    if (!extraIds) {
      extraIds = {};
      (function visit(v, depth) {
        if (!v || typeof v !== 'object' || depth > 8) return;
        if (Array.isArray(v)) { v.forEach(function (x) { visit(x, depth + 1); }); return; }
        if (typeof v.id === 'string' && ['choice', 'build', 'spell'].indexOf(v.kind) >= 0) extraIds[v.id] = true;
        Object.keys(v).forEach(function (k) { visit(v[k], depth + 1); });
      })(window.__gnExtra, 0);
    }
    return Object.prototype.hasOwnProperty.call(extraIds, src);
  }
  /* a mistake in the notebook: { src: the question's id, wrong: what was answered, at, step (right answers in a row),
     due: the day it comes back, cleared, last } */
  function mistakesOk(list) {
    var seen = {};
    return (Array.isArray(list) ? list : []).map(function (m) {
      m = obj(m);
      if (!m || typeof m.src !== 'string' || seen[m.src] || !(C.item(m.src) || extraHas(m.src))) return null;
      seen[m.src] = true;
      var out = { src: m.src, wrong: C.norm(typeof m.wrong === 'string' || typeof m.wrong === 'number' ? String(m.wrong) : '').slice(0, 300), at: when(m.at) || C.now(), step: whole(m.step, 0, 3) || 0, due: dateOk(m.due) ? m.due : C.today(C.now()) };
      if (m.cleared === true) out.cleared = true;
      if (m.last === 'right' || m.last === 'wrong') out.last = m.last;
      return out;
    }).filter(Boolean);
  }
  /* the placement check's profile: understanding and speaking, and the level the plan starts at */
  function placementOk(p) {
    p = obj(p);
    if (!p || !levelOk(p.comp) || !levelOk(p.prod)) return null;
    var placed = C.placed(p.comp, p.prod);
    var self = obj(p.self);
    return { comp: placed.comp, prod: placed.prod, start: placed.start, self: self && levelOk(self.comp) && levelOk(self.prod) ? { comp: self.comp, prod: self.prod } : null, measured: p.measured !== false, at: when(p.at) || 0 };
  }
  /* the goal screen's answers: up to two reasons, the work, the places, and the two self-ratings (0 to 4) */
  function profileOk(p) {
    p = obj(p);
    return p ? { why: words(p.why, 2), work: word(p.work), where: words(p.where, 8), understand: whole(p.understand, 0, 4), speak: whole(p.speak, 0, 4) } : null;
  }
  /* the week's "lo usé": the Monday of the week and where Guarani was used */
  function exposureOk(x) {
    x = obj(x);
    return x && dateOk(x.week) ? { week: x.week, with: words(x.with, 8) } : null;
  }
  /* the «lo usé» log (gnCourse.usedLog keeps what reads as an entry: a place, a real day, a session of the syllabus):
     { log: [{ w, d, s? }…], more }. A save from before the log existed has only the week's chips (exposure): they are
     taken over as that week's entries, so nothing a learner marked this week is lost.
     old: the save is of form 1. The two builds published before the log go on writing the week's chips into
     `exposure` and carry the log untouched, so a save of form 1 can hold a log and, in `exposure`, places marked in
     such a copy after the log began: each place of that week which the log does not hold for that week is counted
     once, as that week's entry. (A chip taken back in such a copy cannot be known, and stays counted.) A save of
     form 2 was never written by those builds: its log alone counts */
  function usedOk(x, exposure, old) {
    x = obj(x);
    var has = !!x && Array.isArray(x.log);
    var u = C.usedLog(has ? { log: x.log.filter(function (e) { e = obj(e); return !!e && (e.d === undefined || dateOk(e.d)) && (e.week === undefined || dateOk(e.week)) && (e.s === undefined || sessionOk(e.s, false)); }), more: whole(x.more, 0, 1e6) || 0 } : null, exposure);
    if (old && has && exposure) {
      var missing = exposure.with.filter(function (w) { return !u.log.some(function (e) { return e.w === w && (e.d ? C.weekStart(e.d) : e.week) === exposure.week; }); });
      if (missing.length) u = C.usedLog({ log: u.log.concat(missing.map(function (w) { return { w: w, week: exposure.week }; })), more: u.more });
    }
    return u;
  }
  /* the last day sealed and the date it was sealed on: a study or review day of the syllabus, a real date */
  function sealedOk(x) {
    x = obj(x);
    return x && sessionOk(x.id, false) && dateOk(x.on) ? { id: x.id, on: x.on } : null;
  }
  /* the days with study ('YYYY-MM-DD'): real dates, each once, oldest first, the last 800 at most (as the engine keeps them) */
  function seenOk(list) {
    var out = [];
    (Array.isArray(list) ? list : []).forEach(function (d) { if (dateOk(d) && out.indexOf(d) < 0) out.push(d); });
    return out.sort().slice(-800);
  }

  /* from: a save, a progress code, or a state this build checked before (which then names this build's form). What
     is read differently from a save of form 1 (formOne): `doneMore` is put back into `done` (LATER), the week's
     chips an older copy marked after the log began are counted (usedOk), and the page of a rule is not believed
     (`tp`, below) */
  function checked(from) {
    var old = formOne(from);
    var s = C.fresh();
    s.started = from.started === true;
    s.level = levelOk(from.level);
    s.plan = planOk(from.plan, levelOf(s));
    /* the plans of the other levels, kept for a return to them */
    s.plans = each(from.plans, function (p, lv) { return levelOk(lv) ? planOk(p, lv) : null; });
    s.cur = sessionOk(from.cur, false) || sessionOk(from.cur, true) ? from.cur : null;
    s.done = each(from.done, progOk);
    /* the later steps, also from beside `done` (a save of form 1 that one of the two oldest builds wrote last) */
    if (old) laterBack(s.done, from.doneMore);
    s.tests = each(from.tests, testOk);
    s.exams = each(from.exams, function (e, lv) { return levelOk(lv) ? examOk(e, lv, false) : null; });
    s.mistakes = mistakesOk(from.mistakes);
    /* The page of a rule belongs to the session picked (`cur`; gn-course.js, handlers.save). The builds of form 1
       published before that rule saved a page with no owner (a sealed day's rule read again left its page under
       whatever day was picked), and nothing in a save of form 1 says which kind wrote it: from such a save the page
       is always 0. The price is one rule that opens at its first form once, at the update */
    s.tp = old ? 0 : whole(from.tp, 0, 50) || 0;
    /* what the exam-style runner asks: a day's three questions, a week test, or a mini exam */
    s.set = from.set === 'test' || from.set === 'mini1' || from.set === 'mini2' ? from.set : 'day';
    s.placement = placementOk(from.placement);
    /* the words spelled with the Guarani keys, at every level: only ever more */
    s.typed = C.addTyped([], words(from.typed, 20000, 80));
    s.profile = profileOk(from.profile);
    s.exposure = exposureOk(from.exposure);
    s.used = usedOk(from.used, s.exposure, old);
    s.sealed = sealedOk(from.sealed);
    /* the days with study (a save from before the app kept them has none: the record starts today) */
    s.seen = seenOk(from.seen);
    /* …and when such a save already holds things studied, it is marked, for good: its count of days begins later than
       its learner did, and Progreso says since when it runs («3 días con estudio desde el 16/11») instead of passing
       for the whole count. A learner who starts with the record is never marked: the first thing studied puts its
       day in the record in the same change. */
    s.seenLate = from.seenLate === true || (!s.seen.length && C.studied(s));
    /* the synthetic voice's switch (Progreso): on unless the save says false, so a save from before the switch
       existed, or one that holds anything else there, loads with the voice on */
    s.voice = from.voice !== false;
    /* the week tests and mini exams left under way, by the test's id: each read back against the course and the
       results (gnCourse.runOk: every value checked); one that does not fit is dropped alone */
    s.runs = each(from.runs, function (r, id) { return C.runOk(r, id, s.tests); });
    /* A plan made again part way through a level starts at the session its learner had reached: `from` is how many
       sessions were behind them, and those keep the days before the plan's start. Never more of them than are done
       in a row from the level's first session: the app writes no plan that says more, and one that does (a save
       made by hand) dated sessions nobody did before the start, which the screens then counted as days behind */
    var behind = function (p, lv) {
      if (!p || p.from == null) return;
      var n = C.reached(s, lv);
      if (p.from > n) { if (n > 0) p.from = n; else delete p.from; }
    };
    behind(s.plan, s.level);
    Object.keys(s.plans).forEach(function (lv) { behind(s.plans[lv], lv); });
    /* more of a level is written here than the save knew of: each plan remembers it (see "the course grew") */
    arrive(s.plan, levelOf(s), from, s);
    Object.keys(s.plans).forEach(function (lv) { arrive(s.plans[lv], lv, from, s); });
    return s;
  }

  function start() {
    var s = null;
    try {
      var from;
      var screen = null;
      var opening = false;   /* the first start of this tab, from what is stored */
      if (restored) {
        /* the app opened again on a progress code (see importProgress), on a fresh start, or on what another tab put
           in this tab's progress's place (replaced): a state this build has checked already */
        from = Object.assign({}, restored, { v: SAVE_V });
        restored = null;
        ended = false;
      } else if (TEST) {
        /* ?gntest&screen=Main&level=A1&plan={…}&done={…}&m=[…] (and cur, tp, set, tests, exams, placement, typed,
           profile, exposure, seen, now, voice=off): any screen in any state, from the address. A screen other than Goal
           gets a plan starting today when the address gives none */
        var json = function (name, fallback) { try { var v = JSON.parse(query.get(name) || 'null'); return v == null ? fallback : v; } catch (e) { return fallback; } };
        if (query.get('now')) window.__gnNow = +query.get('now');
        screen = query.get('screen') || 'Goal';
        from = { v: SAVE_V, started: screen !== 'Goal', level: query.get('level') || null, plan: json('plan', null), plans: json('plans', {}), cur: query.get('cur') || null, done: json('done', {}), tests: json('tests', {}), exams: json('exams', {}), mistakes: json('m', []), tp: +(query.get('tp') || 0), set: query.get('set') || 'day', placement: json('placement', null), typed: json('typed', []), profile: json('profile', null), exposure: json('exposure', null), seen: json('seen', []), voice: query.get('voice') !== 'off' };
        if (from.started && !from.plan) from.plan = { start: C.today(C.now()), target: null, pace: 'fit', minutes: 30 };
        /* …and used (the «lo usé» log) and sealed (the day sealed last, and when) */
        from.used = json('used', undefined);
        from.sealed = json('sealed', null);
        /* …and runs (the tests left under way) */
        from.runs = json('runs', undefined);
      } else {
        var text = stored();
        from = load(text) || {};
        /* a save an older build wrote over this build's: made whole from the copy (wholeAgain) */
        var made = wholeAgain(load(text));
        if (made) older = holdsSomething(made.s);
        else if (!begun) stale(load(text));
        /* the first start of this tab: what it reads is where its own saving starts from (see remember) */
        if (!begun) {
          lastSaved = text; newer = null; later = fromLater(from); extras = made ? made.extras : extrasOf(from); born = made ? made.born : markOf(from); formAt = text == null ? 0 : made ? SAVE_V : formOf(from); opening = true;
          /* kept off a later save: noted beside it, and found there by the same build opened again (stuck, above) */
          stuck = later && from.v === SAVE_V && noted();
          note(later);
        }
      }
      s = made ? made.s : checked(from);
      /* a progress erased in an earlier visit, with nothing saved on the fresh start since: it can still be taken back */
      if (opening && !later) before = erasedBefore(s);
      /* the app opens on the week path once the goal is set, else on the goal screen: never in the middle of a lesson */
      s.screen = screen && SCREENS.indexOf(screen) >= 0 ? screen : s.started && s.plan ? 'Main' : 'Goal';
    } catch (e) {
      console.warn('[epua] the saved progress could not be read: starting afresh', e);
      s = C.fresh();
    }
    C.setLevel(s.level || 'A1');
    /* a start on a screen of the later file (the test hooks): fetch it now, and show the app once it is in */
    if (!begun && !window.YK.has(s.screen)) {
      firstIn = false;
      getMore();
      whenMore(function () { firstIn = true; open(); });
    }
    if (!begun) { begun = true; sent = fieldTexts(s); held = sent; }
    /* the player hears of the learner's switch before anything asks for sound (the engine says it again at every view) */
    try { if (window.gnSound && window.gnSound.synthetic) window.gnSound.synthetic(s.voice !== false); } catch (e) {}
    /* a learner with a plan: the sound to have ahead is stored for offline use from the start of the visit (remember
       asks again at each change: for a first visit, where the worker is not in charge yet, and for the next unit) */
    keepSound(s);
    return s;
  }
  var FIELDS = ['started', 'level', 'plans', 'plan', 'cur', 'done', 'tests', 'exams', 'mistakes', 'tp', 'set', 'placement', 'typed', 'profile', 'exposure', 'seen', 'seenLate', 'voice'];
  /* used: the «lo usé» log; sealed: the day sealed last and its date */
  FIELDS.push('used', 'sealed');
  /* runs: the week tests and mini exams left under way, by the test's id (gnCourse.runOk) */
  FIELDS.push('runs');
  /* each field as it is saved, in JSON (undefined: not saved) */
  function fieldTexts(s) {
    var out = {};
    FIELDS.forEach(function (k) {
      var v = s[k];
      /* a second sitting of the level exam that is still open is not a result yet: the last result is what is kept */
      if (k === 'exams' && obj(v)) v = each(v, function (e) { return e && e.again && !e.partial ? Object.assign({}, e, { again: false }) : e; });
      out[k] = v === undefined ? undefined : JSON.stringify(v);
    });
    return out;
  }
  /* the save as text: its form, its measure, the mark of the progress where it has one (mark), the fields, and what
     this build carries without knowing it (more: what another save carried, where the text is made of that one) */
  function textOf(parts, mark, more) {
    return '{"v":' + SAVE_V + ',"course":' + COURSE_TEXT + (mark ? ',"born":' + mark : '') + FIELDS.map(function (k) { return parts[k] === undefined ? '' : ',' + JSON.stringify(k) + ':' + parts[k]; }).join('') + (more === undefined ? extras : more) + '}';
  }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function readBack(text) { return checked(load(text) || {}); }

  /* Two tabs of the app (two Safari tabs, or the app and a tab) share what is saved. Each tab saves after every change,
     so what one tab has not saved yet is only its last change. When another tab has saved in the meantime, that change
     is added to what the other tab saved, never written over it: a session's steps keep the larger value, a mistake or a
     result the change touched replaces its own entry only, and of the words typed, the days with study and the «lo usé»
     log only what this tab added since it last read or wrote is added (and a «lo usé» entry it took back is taken
     out): what it merely still held is not its to add, the other tab may have taken it away. The tab then takes the
     merged state at its next quiet moment (the week path, the goal, a tab); in a lesson it keeps the lesson's place
     (level, plan, session) until then, and takes only the «lo usé» log at once, which a sealed day's page counts from.
     All of that is for two tabs on one progress. When the other tab put another progress in its place (it erased
     everything, started again after that, pasted a code, or took one of these back: the save then carries another
     mark, `born`), nothing this tab holds belongs to what is stored any more: see replaced(). And when the other
     tab is a later build of the app, which saves what this build would lose, this tab saves nothing from then on:
     see "a copy that saves nothing" there.
     A tab writes when something of what is saved changed, never because it was opened or looked at: a learner who
     opens the app in a second tab and only looks (the tabs, a day's page) leaves the save to the letter as it was.
     So a newer build opened beside a lesson under way does not, by a look, become the build that saved last, which
     would keep the tab with the lesson off the save. */
  var lastSaved = null;   /* the text of the save as this tab last read or wrote it */
  var sent = null;        /* the fields this tab last handed to remember(), as saved (JSON per field) */
  var newer = null;       /* the merged state the tab has not taken yet, or null */
  var begun = false;      /* start() has run once: later calls (a check reading the save back) change nothing here */
  var ended = false;      /* this tab's progress was replaced by another tab's: nothing of it is saved any more (replaced) */
  /* something was tapped, clicked or typed since this tab last opened on what is stored (remember asks: see "a copy
     that saves nothing") */
  var acted = false;
  ['pointerdown', 'keydown', 'click'].forEach(function (type) { document.addEventListener(type, function () { acted = true; }, true); });
  var watchers = [];
  function same(a, b) {
    for (var i = 0; i < FIELDS.length; i++) if (a[FIELDS[i]] !== b[FIELDS[i]]) return false;
    return true;
  }
  /* Two tabs and the level exam. A tab left inside a part keeps that part as it stands whenever it is hidden
     (LevelExam's draft), with the sitting as that tab last knew it; a tab left on the briefing starts a sitting of its
     own; a tab that gives its sitting up puts the last finished result back. None of these may take back what the
     other tab did meanwhile. examAhead(theirs, mine, old) says that what the other tab saved of a level's exam (theirs)
     stays, and what this tab now saves of it (mine) does not replace it:
     - never when the other tab has not touched that exam since this tab last looked (`old`, what this tab held
       before its change: every save of an exam carries its time, `at`): then this tab's change is the only one;
     - an exam passed stays beside anything that is not one (the engine's own rule for a save);
     - beside a sitting under way that this tab saves: a finished result stays, and a sitting that is further on
       (more parts handed in, or the same parts and the message of part 4 handed in). The one finished result that
       does not stay is the one this tab's sitting began from (its `prev`, by its time): the other tab gave the
       attempt up, which put that result back, and this tab's sitting goes on. A sitting that has run out of its
       days counts for nothing beside one that has not: this tab's stale one never replaces the other tab's new
       one, and the other tab's stale one never stays in the way of this tab's new one;
     - beside a finished result that this tab saves: one that came later, or a sitting with a part handed in that
       began after it (the result is then the earlier one, which a tab goes back to when it gives its own sitting
       up before any part is handed in).
     With equal standing this tab's save replaces the other's, as everywhere else: the last one to save. */
  function examAhead(theirs, mine, old) {
    theirs = obj(theirs); mine = obj(mine); old = obj(old);
    if (!theirs || !mine || (old && theirs.at === old.at)) return false;
    /* a finished result; how far an exam has come (a result: past every part); a sitting whose days have run out */
    var ended = function (e) { return e.partial !== true; };
    var reach = function (e) { return ended(e) ? PARTS.length + 1 : (Array.isArray(e.done) ? e.done.length : 0) + (e.p4In === true ? 0.5 : 0); };
    var over = function (e) { return !ended(e) && dateOk(e.until) && C.today(C.now()) > e.until; };
    if (ended(theirs) && theirs.apto === true && !(ended(mine) && mine.apto === true)) return true;
    if (ended(mine)) return (theirs.at || 0) > (mine.at || 0) && reach(theirs) >= 1;
    if (over(theirs) !== over(mine)) return over(mine);
    if (ended(theirs)) return !(obj(mine.prev) && mine.prev.at === theirs.at);
    return reach(theirs) > reach(mine);
  }
  /* The same for a week test or a mini exam left under way: a tab that is behind (it was left in the runner and is
     hidden again, or it rested on the test's first page and began the test anew) takes no answers back. The other
     tab's run of the same questions stays when it has reached a later question than the run this tab saves, or, when
     this tab takes its run away, than that run had reached. */
  function runAhead(theirs, mine, old) {
    theirs = obj(theirs); mine = obj(mine); old = obj(old);
    if (!theirs || !mine || (old && theirs.at === old.at)) return false;
    return Array.isArray(theirs.ids) && Array.isArray(mine.ids) && theirs.ids.join() === mine.ids.join() && whole(theirs.i, 0, 1e4) != null && whole(mine.i, 0, 1e4) != null && theirs.i > mine.i;
  }
  /* what s changed since the last call, applied to base (another tab's save) */
  function replay(base, s, now, was) {
    var out = {};
    FIELDS.forEach(function (k) { out[k] = base[k]; });
    var before = function (k) { try { return was[k] === undefined ? undefined : JSON.parse(was[k]); } catch (e) { return undefined; } };
    var changed = function (a, b) { return JSON.stringify(a) !== JSON.stringify(b); };
    FIELDS.forEach(function (k) {
      if (now[k] === was[k]) return;
      var mine = s[k];
      var old = before(k);
      if (k === 'done' || k === 'tests' || k === 'exams' || k === 'plans') {
        var merged = Object.assign({}, obj(base[k]) || {});
        Object.keys(obj(mine) || {}).forEach(function (id) {
          if (!changed(mine[id], (obj(old) || {})[id])) return;
          /* the level exam: what the other tab saved meanwhile stays when it is further on */
          if (k === 'exams' && examAhead(merged[id], mine[id], (obj(old) || {})[id])) return;
          if (k === 'done' && obj(merged[id]) && obj(mine[id])) {
            var both = Object.assign({}, merged[id]);
            Object.keys(mine[id]).forEach(function (p) { both[p] = Math.max(both[p] || 0, mine[id][p] || 0); });
            merged[id] = both;
          } else merged[id] = mine[id];
        });
        /* a sitting of the level exam this tab gave up before any part was handed in is gone from its save (the
           engine's save, { exam: { drop } }): it goes here too, unless a part was handed in elsewhere meanwhile */
        if (k === 'exams') Object.keys(obj(old) || {}).forEach(function (id) {
          if (!(id in (obj(mine) || {})) && obj(merged[id]) && merged[id].partial && !(Array.isArray(merged[id].done) && merged[id].done.length)) delete merged[id];
        });
        out[k] = merged;
      } else if (k === 'mistakes') {
        var list = (Array.isArray(base.mistakes) ? base.mistakes : []).slice();
        var had = {};
        (Array.isArray(old) ? old : []).forEach(function (m) { if (m && m.src) had[m.src] = JSON.stringify(m); });
        var fresh = [];
        (Array.isArray(mine) ? mine : []).forEach(function (m) {
          if (!m || !m.src || had[m.src] === JSON.stringify(m)) return;
          var at = -1;
          list.forEach(function (x, i) { if (x && x.src === m.src) at = i; });
          if (at >= 0) list[at] = m; else fresh.push(m);
        });
        out.mistakes = fresh.concat(list);
      } else if (k === 'typed') {
        /* the words this tab wrote since: added to the other tab's (one it merely still held is not written again) */
        var hadTyped = Array.isArray(old) ? old : [];
        out.typed = C.addTyped(base.typed, (Array.isArray(mine) ? mine : []).filter(function (w) { return hadTyped.indexOf(w) < 0; }));
      } else if (k === 'seen') {
        /* the days with study: the other tab's, and the ones this tab added since */
        var hadSeen = Array.isArray(old) ? old : [];
        out.seen = seenOk((Array.isArray(base.seen) ? base.seen : []).concat((Array.isArray(mine) ? mine : []).filter(function (d) { return hadSeen.indexOf(d) < 0; })));
      } else if (k === 'used') {
        /* «lo usé»: what this tab did to its log since, done to the other tab's log. The entries it added are added,
           the ones it took back (they were in its log before, and are not now) are taken out. An entry it merely
           still held is left as the other tab has it: gone, if the learner took it back there */
        var entry = function (e) { return JSON.stringify(e); };
        var mineLog = obj(mine) && Array.isArray(mine.log) ? mine.log : [];
        var nowLog = mineLog.map(entry);
        var oldLog = (obj(old) && Array.isArray(old.log) ? old.log : []).map(entry);
        var gone = oldLog.filter(function (t) { return nowLog.indexOf(t) < 0; });
        var added = mineLog.filter(function (e) { return oldLog.indexOf(entry(e)) < 0; });
        var theirs = (obj(base.used) && Array.isArray(base.used.log) ? base.used.log : []).filter(function (e) { return gone.indexOf(entry(e)) < 0; });
        out.used = usedOk({ log: theirs.concat(added), more: Math.max((obj(base.used) && base.used.more) || 0, (obj(mine) && mine.more) || 0) });
      } else if (k === 'runs') {
        /* the tests left under way: a run this tab changed replaces that run only, and one it took away (the test
           ended here, or was given up) is taken away; the other tab's other runs stay. And a run of the other tab
           that is further on than this tab's stays, whether this tab saves its own or takes it away (runAhead) */
        var runs = Object.assign({}, obj(base.runs) || {});
        Object.keys(obj(mine) || {}).forEach(function (id) { if (changed(mine[id], (obj(old) || {})[id]) && !runAhead(runs[id], mine[id], (obj(old) || {})[id])) runs[id] = mine[id]; });
        Object.keys(obj(old) || {}).forEach(function (id) { if (!(id in (obj(mine) || {})) && !runAhead(runs[id], old[id], old[id])) delete runs[id]; });
        out.runs = runs;
      } else out[k] = mine;
    });
    /* The page of a rule (`tp`) is the page of the session picked (`cur`): the two travel together. A tab that
       changed either of them since it last read or wrote writes both. Its page alone, put beside the day the other
       tab picked meanwhile, would be saved as the page of a rule nobody opened */
    if (now.cur !== was.cur || now.tp !== was.tp) { out.cur = s.cur; out.tp = s.tp; }
    return out;
  }
  /* What the offline copy stores of the course's sound, in the background, once the learner has a plan (see sw.js).
     Megabytes, so never the whole level behind the learner's back (a first session used to download all of it: 2.3 MB
     as sent, three quarters of everything fetched). The worker is told files, by name:
     - the files the screens have asked for in this visit (the engine fetched them, or is about to): the one the page
       fetched before the worker was in charge (the first unit's, on a first visit) is stored from the browser's own
       copy, so that unit plays offline too;
     - and, ahead of time, what gnCourse.soundAhead names: the file of the unit in use, of the unit after it, and of
       the speaking game, which is small and is the practice that should work anywhere. When the learner moves on to
       the next unit, the one after that follows. The level exam's and the placement check's files are fetched when
       their screen opens, and stored then.
     A browser that says the learner saves data (navigator.connection.saveData) is told only the first kind: nothing
     is fetched ahead, the file of a unit comes when the unit is opened. And nothing at all is fetched while the
     synthetic voice is turned off and no other voice exists (gnCourse.soundWanted). Progreso's «Voz sintética» says
     this in a learner's words, with what a unit's sound weighs (sound, below). */
  var filesKept = '';   /* the files last named to the worker */
  function savesData() {
    try { var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection; return !!(c && c.saveData); } catch (e) { return false; }
  }
  /* the bytes of each sound file, as the build found them (build.mjs fills this in) */
  var SOUND_BYTES = {};
  try { SOUND_BYTES = JSON.parse('%SOUND_BYTES%') || {}; } catch (e) { SOUND_BYTES = {}; }
  function keepSound(s) {
    if (!(s && s.plan && /^[abc][12]$/i.test(String(s.level || '')))) return;
    if (C.soundWanted && !C.soundWanted()) return;
    var files = soundSeen.slice();
    if (!savesData() && typeof C.soundAhead === 'function') {
      var ahead = [];
      try { ahead = C.soundAhead(s) || []; } catch (e) { ahead = []; }
      ahead.forEach(function (f) { if (files.indexOf(f) < 0) files.push(f); });
    }
    var named = files.join(' ');
    if (!named || named === filesKept) return;
    try {
      var sw = navigator.serviceWorker && navigator.serviceWorker.controller;
      if (!sw) return;
      sw.postMessage({ keepFiles: files });
      filesKept = named;
    } catch (e) {}
  }
  /* Ask the browser to keep what is saved: without that it may clear a site's data when the phone runs short of room.
     Asked once the learner has a plan to lose. Chrome and Safari answer by themselves; Firefox puts the question to the
     learner, so there it is asked once only. (It does not lift Safari's one-week rule for a page left in the browser:
     see "a page left in the browser" below.) */
  var askedToKeep = false;
  function keepForGood(s) {
    if (askedToKeep || TEST || !canSave || !(s.started && s.plan)) return;
    askedToKeep = true;
    try {
      var st = navigator.storage;
      if (!st || !st.persist || !st.persisted) return;
      if (/Gecko\/\d/.test(navigator.userAgent || '')) {
        if (localStorage.getItem(KEY + '.asked')) return;
        localStorage.setItem(KEY + '.asked', '1');
      }
      st.persisted().then(function (kept) { return kept || st.persist(); }).catch(function () {});
    } catch (e) {}
  }
  /* more than a place in the course differs between two states (each as fieldTexts gives it) */
  function moved(a, b) { return FIELDS.some(function (k) { return !PLACE[k] && a[k] !== b[k]; }); }
  /* the offer to take a paste or an erase back is withdrawn */
  function withdraw() { before = null; dropErased(); say('gnnotice'); }
  /* Another tab put another progress in the place of this tab's (the save carries another mark, `born`: the progress
     was erased there, started again after that, a code was pasted, or one of these was taken back). Everything this
     tab holds and shows is of a progress that is gone, on whatever screen it stands, in a lesson, a test or a part of
     the level exam as well: it saves nothing of it, not the change that brought it here either, and the app opens
     again on what is stored (the goal screen at its first question after an erase, the week path of the progress a
     code brought). Its own offer to take a paste back goes with the progress it was about; what an erase left beside
     the save is the erasing tab's to offer, and stays.
     A copy that saves nothing. The same end comes to a tab that finds a later build's save where its own was
     (fromLater: another tab runs a newer build, or one with more course, and saved). This tab keeps off that save from
     then on (later), so nothing it would do could be kept: it does not go on as if it could. It ends where it
     stands, in a lesson or a test as well, and opens again on what is stored, as far as this build understands it,
     where the shell's notice says that a newer version saved it. A day finished in such a tab used to say «¡Día 1
     completo! Quedó sellado en tu tarjeta.» of a day of which nothing was stored.
     And a copy that keeps off the save (one that was opened on a later build's save, or a tab ended this way) goes no
     further than a change it cannot save: its learner may look around (the tabs, a day's page, a rule's pages: a
     place in the course is kept while the tab is open and never saved), and the first thing that is more than a place
     (an answer that counts, a word written, a place marked, a plan made) opens the tab again on what is stored, with
     the notice. No screen of such a copy comes to say that a day is sealed or a result kept. (A change that no tap,
     click or key came before is none of the learner's, and is let be: the tab is not opened again in a row.)
     What is stored may also stop being a later build's (the learner took it over in a tab of this build, or put
     another progress in its place there): the tab that was kept off opens again on it, and saves as before. */
  /* ---------- a save an older build wrote over this build's ----------
     The five builds that were live from 4 to 17 November 2026 know of no form but their own. A page of one of them
     that is still open (a tab left in a lesson or on a tab's screen; such a page becomes the new build only when it
     is back on the week path) takes what this build saved and writes it again in form 1, with the fields it knows
     and nothing else: once by itself, the first time it hears of a save, and again at every change of its own. What
     form 1 cannot hold was lost then, without a word: the voice's switch, the days with study, the «lo usé» log, a
     test left under way, the later steps of a day, a mini exam's result, the notebook's entries on questions that
     build's course does not have. And the tab of this build, finding form 1 where it had written form 2, took that
     for another progress and ended where it stood (replaced).
     So this build stores its save twice: under KEY, and once more under COPY, a name those builds do not know. The
     copy is the save as a build of this form last wrote it, to the letter (put), and goes when the save does. A
     save of a lower form that goes on from the copy (goesOn) is the same progress, written by a build that could
     not hold all of it: wherever this build reads a save (the app opened, another tab's save heard, a change added
     to what another tab saved, a progress code made), it reads such a save made whole from the copy (wholeAgain,
     raise). What the older page did is kept (a step, a result, a mistake, a word, a place marked, another level or
     plan chosen there), what it could not hold is put back, and the tab goes on where it stands; the shell says
     once that an old version saved the progress and should be closed (older). Nothing is written for it: the next
     change this build saves is the whole again, in this form, and the copy with it.
     What goes on (goesOn). Such a page adds its change to what is stored at that moment (remember() in those
     builds); no screen of it takes a step of a day or a week test back, and none begins a plan again (but its goal
     screen, in the one visit in which the plan was made). So what it writes over a save of this build has, for
     every level the copy has a plan for, a plan begun the same day, and every step of a day and every week test
     that the copy has; and over a progress not begun yet (a fresh start, after «Borrar mi progreso» too) it writes
     that same fresh start, or it has added something to it. A save of a lower form that is not so is another
     progress, as before: a code pasted in such a page, the one way those builds have to put another progress
     there. The copy is then a copy of nothing that is stored, and is taken away where this build finds that out
     (stale): what was pasted is never made whole from the progress it replaced, however far it is studied on in
     that page.
     A later build's copy (a page of those five wrote over a later build's save) is that build's to read: this
     build keeps off such a save as it keeps off the later build's own (underLater), and leaves the copy alone.
     Left as it is. A code pasted in such a page that was begun the same day as the progress it replaces, and has
     every step and week test of it (the same learner's other copy of the app, further on), passes for the same
     progress: the voice's switch, the days with study, the places marked and the later steps stay, and the two
     notebooks and lists of words are joined. A save of such a page that crosses a save of this build's (the page
     read just before, and wrote just after: two tabs tapped within a millisecond or two) lacks what that save
     added; when that was a first step of a day or a week test's result, it is another progress, as before. And
     with no copy (the browser had no room for it) everything is as before. */
  var COPY = KEY + '.copy';
  /* a save of a lower form was made whole from the copy in this tab's life (the shell's notice) */
  var older = false;
  /* Store the save (null: take it away) and the copy with it. mine: the text is a save in this build's form (one
     put back as it was, by «Deshacer», may be of form 1: no copy of that). It throws as setItem does when the save
     itself cannot be stored, and the copy is then left as it was; a copy that cannot be stored is taken away, so
     that an old one never passes for the last save */
  function put(text, mine) {
    if (text == null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, text);
    try {
      if (text != null && mine) localStorage.setItem(COPY, text); else localStorage.removeItem(COPY);
    } catch (e) { try { localStorage.removeItem(COPY); } catch (e2) {} }
  }
  function copied() { try { return load(localStorage.getItem(COPY)); } catch (e) { return null; } }
  /* What is stored, to keep for a way back to it («Deshacer» after a paste or an erase): the text as it is; but a
     save an older build wrote over this build's, as this build would store it, whole. The way back then leads to
     the whole progress, and the copy comes back with it */
  function keptNow() {
    var text = stored();
    var made = text == null ? null : wholeAgain(load(text));
    return made ? textOf(fieldTexts(made.s), made.born, made.extras) : text;
  }
  /* the steps of a day that every build knows, and the fields of a save that those five builds know (a save as they
     write it holds these and no other) */
  var FIRST_STEPS = ['g', 'ks', 'kw', 'k', 'r'];
  var OLD_FIELDS = ['started', 'level', 'plans', 'plan', 'cur', 'done', 'tests', 'exams', 'mistakes', 'tp', 'set', 'placement', 'typed', 'profile', 'exposure'];
  /* the plan of a level in a state: the one in use, or the one put by when another level was chosen */
  function levelOf(st) { return st.level || 'A1'; }
  function planAt(st, lv) { return levelOf(st) === lv ? st.plan : st.plans[lv]; }
  /* t goes on from m (two states, checked): see above */
  function goesOn(t, m) {
    /* a progress not begun yet: the same one while the save holds, in the fields those builds know, just what the
       copy does (the fresh start as such a page writes it down, the goal screen's answers so far) */
    if (!m.started) {
      if (t.started) return false;
      var has = fieldTexts(t);
      var had = fieldTexts(m);
      return OLD_FIELDS.every(function (k) { return has[k] === had[k]; });
    }
    if (!t.started) return false;
    /* every plan the copy has, begun the same day */
    var plans = Object.assign({}, m.plans);
    plans[levelOf(m)] = m.plan;
    var samePlans = Object.keys(plans).every(function (lv) {
      var was = plans[lv];
      var now = planAt(t, lv);
      return !was || (!!now && now.start === was.start);
    });
    return samePlans && Object.keys(m.done).every(function (id) {
      var had = m.done[id];
      var has = t.done[id] || {};
      return FIRST_STEPS.every(function (p) { return (has[p] || 0) >= (had[p] || 0); });
    }) && Object.keys(m.tests).every(function (id) { return !sessionOk(id, true) || Object.prototype.hasOwnProperty.call(t.tests, id); });
  }
  /* t made whole from m. theirs: the save t was read from, as stored: a field it names is its writer's to say (the
     builds of form 1 published after those five save the log, the days with study, the tests under way), and one
     it does not name at all is the copy's */
  function raise(t, m, theirs) {
    var named = function (k) { return Object.prototype.hasOwnProperty.call(theirs, k); };
    var s = {};
    FIELDS.forEach(function (k) { s[k] = t[k]; });
    ['seen', 'seenLate', 'voice', 'sealed', 'runs'].forEach(function (k) { if (!named(k)) s[k] = m[k]; });
    /* the log, and each place of the week's chips that it does not hold for that week, counted once (usedOk) */
    if (!named('used')) s.used = usedOk(m.used, t.exposure, true);
    /* the page of a rule and the questions asked belong to the session picked: the copy's, while that is the same
       (a build of form 1 is not believed its page, and knows no mini exam) */
    if (t.cur === m.cur) { s.tp = m.tp; s.set = m.set; }
    /* a day's steps: each the larger of the two (a step is never undone), so the later steps are the copy's */
    s.done = Object.assign({}, t.done);
    Object.keys(m.done).forEach(function (id) {
      var both = Object.assign({}, s.done[id]);
      Object.keys(m.done[id]).forEach(function (p) { both[p] = Math.max(both[p] || 0, m.done[id][p] || 0); });
      s.done[id] = both;
    });
    /* a result that is not in the save (a mini exam's: those builds keep none), and one that is the same result
       (its time says so): as the copy has it, with how many of the heard questions were read */
    s.tests = Object.assign({}, t.tests);
    Object.keys(m.tests).forEach(function (id) { if (!s.tests[id] || s.tests[id].at === m.tests[id].at) s.tests[id] = m.tests[id]; });
    /* the level exam the same way; one that is not in the save comes back unless it was a sitting with no part
       handed in yet, which the older page may have given up */
    s.exams = Object.assign({}, t.exams);
    Object.keys(m.exams).forEach(function (lv) {
      var mine = m.exams[lv];
      var there = s.exams[lv];
      if (there ? there.at === mine.at : !(mine.partial && !(Array.isArray(mine.done) && mine.done.length))) s.exams[lv] = mine;
    });
    /* a plan made again part way through a level keeps how many sessions were behind it (the plan of a level is
       the one in use, or the one put by when another level was chosen: in that older page too) */
    var behind = function (p, was) {
      if (!p || !was) return p;
      var q = was.from != null && p.from == null && p.start === was.start && p.target === was.target ? Object.assign({}, p, { from: was.from }) : p;
      /* …and what the plan remembers of the course's growth (`more`) is the copy's to say, while it is the same
         plan (begun the same day): the older page wrote the plan down without it, and what checked() then reckons
         from a save of form 1 is an estimate that the copy does not need */
      if (p.start === was.start && JSON.stringify(q.more) !== JSON.stringify(was.more)) {
        q = Object.assign({}, q);
        if (was.more) q.more = was.more; else delete q.more;
      }
      return q;
    };
    s.plan = behind(t.plan, planAt(m, levelOf(t)));
    s.plans = each(t.plans, function (p, lv) { return behind(p, planAt(m, lv)); });
    /* the notebook: the copy's entries in their order, each as the save has it where it has it (the older page may
       have answered it since), and in front of them the mistakes made in the older page */
    var inCopy = {};
    var inSave = {};
    m.mistakes.forEach(function (x) { inCopy[x.src] = true; });
    t.mistakes.forEach(function (x) { inSave[x.src] = x; });
    s.mistakes = t.mistakes.filter(function (x) { return !inCopy[x.src]; }).concat(m.mistakes.map(function (x) { return inSave[x.src] || x; }));
    s.typed = C.addTyped(t.typed, m.typed);
    /* (read once more as a save of this form: a test under way whose result is in by now is dropped, and so on) */
    return checked(Object.assign(s, { v: SAVE_V }));
  }
  /* theirs (a save as stored), made whole from the copy: { s: the state, born and extras: the copy's mark and what
     it carries of a later build }, or null when it is no save of a lower form that goes on from the copy */
  function wholeAgain(theirs) {
    if (TEST || !canSave || !theirs || formOf(theirs) >= SAVE_V) return null;
    var kept = copied();
    if (!kept || formOf(kept) !== SAVE_V || fromLater(kept)) return null;
    try {
      var t = checked(theirs);
      var m = checked(kept);
      return goesOn(t, m) ? { s: raise(t, m, theirs), born: markOf(kept), extras: extrasOf(kept) } : null;
    } catch (e) { return null; }
  }
  /* theirs (a save as stored) is of a lower form and does not go on from this build's copy: the copy is of a
     progress that is stored no longer, and is taken away (see above). The one thing this build writes for what it
     reads; no page of an older build is told of it (they listen for the save alone) */
  function stale(theirs) {
    if (TEST || !canSave || !theirs || formOf(theirs) >= SAVE_V) return;
    var kept = copied();
    if (kept && !fromLater(kept)) { try { localStorage.removeItem(COPY); } catch (e) {} }
  }
  /* theirs is a save of a lower form with a later build's copy beside it: a later build's progress, as an older
     build's page wrote it down */
  function underLater(theirs) {
    if (TEST || !canSave || !theirs || formOf(theirs) >= SAVE_V) return false;
    var kept = copied();
    return !!kept && fromLater(kept);
  }
  /* what is stored is not this tab's progress any more: a later build's save (or what an older build's page made of
     one), a save with another mark, or a save of a lower form than this tab last read or wrote there (formAt,
     above). made: the save made whole from the copy (wholeAgain), which is then a save of this form with the
     copy's mark */
  function gone(theirs, made) {
    if (fromLater(theirs) || underLater(theirs)) return true;
    if (made) return made.born !== born;
    return markOf(theirs) !== born || (!!theirs && formOf(theirs) < formAt);
  }
  function replaced(text, theirs, made) {
    var s = null;
    try { s = made ? made.s : checked(theirs || {}); } catch (e) { s = checked({}); }
    lastSaved = text;
    born = made ? made.born : markOf(theirs);
    formAt = text == null ? 0 : made ? SAVE_V : formOf(theirs);
    extras = made ? made.extras : extrasOf(theirs);
    /* (another progress is none that an old version saved over: the notice of that goes with the progress it was
       about; and a fresh start has nothing to say it of) */
    older = !!made && holdsSomething(s);
    if (!made) stale(theirs);
    later = fromLater(theirs) || underLater(theirs);
    /* (a copy that was opened again to no avail stays one while what is stored is that kind of save) */
    stuck = stuck && later && formOf(theirs) === SAVE_V;
    newer = null;
    var parts = fieldTexts(s);
    sent = parts;
    held = parts;
    acted = false;
    before = null;
    try { window.__gnGoalDraft = null; } catch (e) {}
    restored = s;
    ended = true;
    say('gnnotice');
    /* the screen that saved may still be in its tap. While the install page is up there is no screen of a progress
       to take away: the app opens on what is stored when the learner goes on */
    setTimeout(function () { if (ended && !fluid) show('Shell'); }, 0);
  }
  /* The shell asks before a screen's change lands in the app's memory (Shell.dc.html: every change the engine's
     handlers make passes here first), so that a change which cannot be kept is never drawn, not for a moment: an
     answer that would seal a day in a copy that saves nothing never puts «¡Día 1 completo!» on a screen. false: the
     change is not taken, and the tab has ended (replaced): it opens again on what is stored. That is so for a copy
     that saves nothing, at the first change that is more than a place in the course after a tap; and for a tab
     that finds, where its own save was, a later build's save or another progress (a tab that was not told: the
     browser froze it, or it is the one tab that did not hear), at its first change of anything saved. */
  function takes(st, add) {
    if (ended) return false;
    if (TEST || !canSave || !begun) return true;
    var now = fieldTexts(Object.assign({}, st, add));
    var was = sent || now;
    if (later) {
      if (!moved(now, was) || !acted) return true;
      reopen(stored());
      return false;
    }
    if (same(now, was)) return true;
    var there = stored();
    if (there === lastSaved) return true;
    var theirs = load(there);
    var made = wholeAgain(theirs);
    if (!gone(theirs, made)) return true;
    replaced(there, theirs, made);
    return false;
  }
  /* this tab ends, and the app opens again on what is stored (text) */
  function reopen(text) {
    var theirs = load(text);
    replaced(text, theirs, wholeAgain(theirs));
  }
  function remember(s) {
    if (!s || ended) return;
    keepSound(s);
    keepForGood(s);
    var now = fieldTexts(s);
    /* what the screens hold, for a progress code where nothing is saved (the test hooks, a browser that keeps nothing) */
    held = now;
    /* A paste can be taken back while nothing was done on the pasted progress. The first change that is more than a
       place in the course (PLACE: the session picked, a lesson's page, whose questions are asked) withdraws the offer:
       «Deshacer» stores the old save again as it was, and would throw away whatever was studied since. */
    var was = sent || now;
    var studied = !!before && moved(now, was);
    if (TEST || !canSave) { if (studied) withdraw(); return; }
    if (later) {
      /* a copy that saves nothing (see replaced): a place in the course is let be, and the first change that is more
         opens the tab again on what is stored */
      if (!moved(now, was)) return;
      if (!acted) { sent = now; return; }
      reopen(stored());
      return;
    }
    sent = now;
    /* only a change of what is saved is written (a screen opened, a tab looked at: nothing) */
    if (same(now, was)) return;
    var there = stored();
    var out = s;
    var parts = now;
    var made = null;
    if (there !== lastSaved) {
      /* another tab saved since this one last read: a later build's save, or another progress in this one's place,
         ends this tab's (replaced), and this change is not saved; any other keeps the fields this build does not
         know. (made: an older build's page wrote over this build's save, which is read whole from the copy) */
      var theirs = load(there);
      made = wholeAgain(theirs);
      if (gone(theirs, made)) { replaced(there, theirs, made); return; }
      extras = made ? made.extras : extrasOf(theirs);
      if (made) said(made.s);
      /* the other tab studied on the progress this tab pasted or started afresh: no way back from it any more */
      if (before && !studied && moved(fieldTexts(made ? made.s : checked(theirs || {})), was)) withdraw();
    }
    if (studied) withdraw();
    if (newer || there !== lastSaved) {
      /* another tab saved since this one last did: add this change to what it saved */
      var base = newer && there === lastSaved ? newer : made ? made.s : readBack(there);
      out = replay(base, s, now, was);
      parts = fieldTexts(out);
      newer = same(parts, now) ? null : out;
    }
    var text = textOf(parts, born);
    if (text === there) { lastSaved = there; formAt = SAVE_V; return; }
    try { put(text, true); lastSaved = text; formAt = SAVE_V; } catch (e) { canSave = false; }
    if (newer) tell();
  }
  /* an older build's page saved over this build's save, and this tab made it whole (s): the shell's notice says so,
     once; not of a fresh start, where there is nothing that could have been lost */
  function said(s) { if (!older && holdsSomething(s)) { older = true; say('gnnotice'); } }
  function forget() {
    lastSaved = null;
    newer = null;
    extras = '';
    later = false;
    stuck = false;
    born = 0;
    formAt = 0;
    older = false;
    try { put(null); } catch (e) {}
  }
  /* What another tab saved, as this tab comes to know of it: the browser says so at once (the storage event), and a
     tab that was asleep meanwhile (a phone freezes the tabs behind) looks when it is shown again. Another progress
     in this one's place ends this tab's at once (replaced); so does a later build's save, which this tab keeps off
     from then on; and a tab that was kept off opens again on whatever is stored now. Anything else is kept, to take
     at the next quiet moment; and when it is more than a place in the course, on a progress this tab pasted or
     started afresh, the offer to take that back is withdrawn: «Deshacer» would throw away what was studied in the
     other tab. */
  function heard(text) {
    var theirs = load(text);
    /* (made: an older build's page wrote over this build's save, which is read whole from the copy) */
    var made = wholeAgain(theirs);
    if (later || gone(theirs, made)) { replaced(text, theirs, made); return; }
    lastSaved = text;
    formAt = made ? SAVE_V : formOf(theirs);
    extras = made ? made.extras : extrasOf(theirs);
    newer = made ? made.s : checked(theirs || {});
    if (made) said(made.s);
    if (before && sent && moved(fieldTexts(newer), sent)) withdraw();
    tell();
  }
  /* (what is stored now is what counts: the save the browser tells of may be written over already, by this tab too.
     An older build's page writes its form 1 a few milliseconds after it hears of a save, and a tab that saved again
     in between used to be told of a text that was no longer there) */
  window.addEventListener('storage', function (e) {
    if (TEST || !canSave || ended || e.key !== KEY || e.newValue == null) return;
    var text = stored();
    if (text == null || text === lastSaved) return;
    heard(text);
  });
  function look() {
    if (TEST || !canSave || !begun || ended) return;
    var text = stored();
    if (text != null && text !== lastSaved) heard(text);
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') look(); });
  window.addEventListener('pageshow', look);
  function tell() { watchers.slice().forEach(function (f) { try { f(); } catch (e) {} }); }
  /* the screens where the state can change under the learner's eyes without harm */
  var QUIET = { Main: 1, Goal: 1, Notebook: 1, ExamTab: 1, Progress: 1, Levels: 1 };
  /* the newer state for a screen to take now (or null): the fields as the other tab saved them, merged with this one's */
  function catchUp(screen) {
    if (!newer) return null;
    if (!QUIET[screen]) {
      /* On any other screen the tab keeps what it holds, but for the «lo usé» log: a sealed day's page says a count
         from it («Quedó anotado: esta semana 2, en total 2.»), and that count is of what is saved, a mark the other
         tab took back not among it. Taking the log is no change of this tab's own */
      var log = JSON.stringify(newer.used);
      if (!sent || log === undefined || log === sent.used) return null;
      sent = Object.assign({}, sent, { used: log });
      return { used: newer.used };
    }
    var next = {};
    FIELDS.forEach(function (k) { next[k] = newer[k]; });
    /* every one of these screens but the goal's is a learner's with a plan: if the other tab left this level without
       one (it erased the progress, or took a code that has none), the goal screen, where a start would open the app.
       Left on a tab's screen, this tab would go on as if there were a plan and write that over the fresh start */
    next.screen = !(next.started && next.plan) ? 'Goal' : screen;
    newer = null;
    /* what this tab now holds is what is saved: taking it is no change of its own */
    sent = fieldTexts(next);
    C.setLevel(next.level || 'A1');
    return next;
  }

  /* ---------- moving progress to another copy of the app ----------
     On an iPhone the app on the Home Screen keeps its own storage, apart from Safari's: what was done in one is not in
     the other. Progress moves as a text code instead: EPUA1: and, in base64, the save as remember() writes it (only the
     fields that hold something; the rest read back as a fresh start has them). importProgress reads a code with the
     checks start() uses, saves it and opens the app again on it; a code it cannot read, or one that holds nothing,
     changes nothing. The code says its form and its course as a save does: a code of form 1 is read whole, a code of
     a later build is refused (codeLater), and the builds of form 1 refuse a code of this one (they take v 1 only). */
  var CODE = 'EPUA1:';
  var held = null;       /* the fields the screens hold now, as remember() saves them (JSON per field) */
  var restored = null;   /* the state a code brought, for the next start() */
  /* what the last code replaced, kept until the app is opened again or something is studied on the new progress
     (remember withdraws it then): the paste is the one tap that throws progress away, so the shell offers to take it
     back (undoPaste) */
  var before = null;
  /* the fields that only say where the learner is in the course: a change of these is no study */
  var PLACE = { cur: 1, tp: 1, set: 1 };
  function toBase64(text) {
    var bytes = new TextEncoder().encode(text);
    var bin = '';
    for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  function fromBase64(b64) {
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  }
  /* what this copy holds: what is saved here (with what another tab of it saved), else what the screens hold */
  function holding() {
    var text = !TEST && canSave ? stored() : null;
    var from = text ? load(text) : null;
    if (!from && held) { try { from = JSON.parse(textOf(held, 0)); } catch (e) { from = null; } }
    /* (a save an older build wrote over this build's is held whole: wholeAgain) */
    var made = from ? wholeAgain(from) : null;
    return made ? made.s : checked(from || {});
  }
  /* a state with something to move: a fresh start, or answers that were all taken back, hold nothing. What a learner
     would lose by an erase counts, whatever else the state holds: the «lo usé» marks (the log, and the count of the
     entries it no longer keeps), a week test or a mini exam left under way (`runs`), and a sitting of the level exam
     with nothing handed in yet (a draft: it is in `exams`). The last day sealed (`sealed`) says nothing without its
     day in `done`, and is not asked */
  function holdsSomething(s) {
    var some = function (x) { return !!x && Object.keys(x).length > 0; };
    var p = s.profile;
    var x = s.exposure;
    var u = s.used;
    return !!(s.started || s.plan || some(s.plans) || some(s.done) || some(s.tests) || some(s.exams) || s.mistakes.length || s.placement || s.typed.length ||
      (p && (p.why.length || p.work || p.where.length || p.understand != null || p.speak != null)) || (x && x.with.length) ||
      (u && ((Array.isArray(u.log) && u.log.length) || u.more > 0)) || some(s.runs));
  }
  function exportProgress() {
    /* A copy that keeps off a later build's save gives that save whole, as it is stored, under the form and the
       measure it names (and without its mark, as every code): what this build understands of it is not the whole
       progress, and a code must not pass for it. The later build takes this code whole; a copy like this one says
       of it what it says of any later build's code (codeLater). */
    if (later && !TEST && canSave) {
      var all = load(stored());
      if (all && fromLater(all)) {
        var copy = {};
        Object.keys(all).forEach(function (k) { if (k !== 'born' && k !== '__proto__') copy[k] = all[k]; });
        try { return CODE + toBase64(JSON.stringify(copy)); } catch (e) { /* the usual code, then */ }
      }
    }
    var parts = fieldTexts(holding());
    var empty = fieldTexts(checked({}));
    var out = {};
    FIELDS.forEach(function (k) { if (parts[k] !== undefined && parts[k] !== empty[k]) out[k] = parts[k]; });
    /* (a code carries no mark of this copy's: where it is pasted it is a new progress) */
    return CODE + toBase64(textOf(out, 0));
  }
  /* the code in what was pasted: it may come inside a message, broken over lines, or in the address-safe alphabet */
  function readCode(code) {
    var m = /EPUA1:\s*([A-Za-z0-9+\/_=-][A-Za-z0-9+\/_=\s-]*)/.exec(String(code == null ? '' : code));
    if (!m) return null;
    /* the pieces it was broken into, joined again: all of them, or a few fewer when words follow the code */
    var pieces = m[1].trim().split(/\s+/);
    var counts = [];
    for (var n = pieces.length; n > 0 && n >= pieces.length - 8; n--) counts.push(n);
    if (counts.indexOf(1) < 0) counts.push(1);
    for (var i = 0; i < counts.length; i++) {
      try {
        var from = JSON.parse(fromBase64(pieces.slice(0, counts[i]).join('').replace(/-/g, '+').replace(/_/g, '/')));
        if (obj(from) && whole(from.v, 1, 1e6) != null) return from;
      } catch (e) { /* not this way */ }
    }
    return null;
  }
  /* the text holds a code that a later build of the app made (a higher form, or this form and more course): it is
     never taken, since this build would drop what it does not know of it; the screen that asked says why */
  function codeLater(code) { var from = readCode(code); return !!from && fromLater(from); }
  function importProgress(code) {
    /* a newer build's save is never written over, by a code either (but in a copy opened again to no avail: stuck) */
    if (later && !stuck) return false;
    var from = readCode(code);
    if (from && fromLater(from)) return false;
    var s = null;
    try { s = from ? checked(from) : null; } catch (e) { s = null; }
    if (!s || !holdsSomething(s)) return false;
    /* what the code replaces: the save as it is stored (or what the screens hold, where nothing is saved) */
    var had = holding();
    var was = { text: !TEST && canSave ? keptNow() : null, parts: fieldTexts(had), extras: extras, born: born, older: older };
    extras = extrasOf(from);
    var parts = fieldTexts(s);
    /* another progress in this copy: a new mark, by which every other tab of the app knows that the one it holds is gone */
    var mark = newMark();
    if (!TEST && canSave) {
      var text = textOf(parts, mark);
      try { put(text, true); } catch (e) { extras = was.extras; return false; }
      lastSaved = text;
      formAt = SAVE_V;
    }
    born = mark;
    /* (what is stored now is this build's: a copy that kept off the save before does so no longer; and the notice
       that an old version saved the progress was about the one replaced: «Deshacer» brings it back with it) */
    later = false; stuck = false; note(false);
    older = false;
    before = holdsSomething(had) ? was : null;
    /* (a progress erased before this paste is no longer what «Deshacer» leads back to) */
    dropErased();
    /* what this tab holds from now on is the code's progress, as saved */
    newer = null;
    sent = parts;
    held = parts;
    try { window.__gnGoalDraft = null; } catch (e) {}
    restored = s;
    /* the screen that asked is still in its tap: the app opens again just after, on the week path once there is a plan */
    setTimeout(function () { show('Shell'); }, 0);
    return true;
  }
  /* take the last paste back: the progress it replaced is stored again as it was, and the app opens again on it */
  function undoPaste() {
    var was = before;
    before = null;
    if (!was || later) return false;
    var mine = extras;
    extras = was.extras;
    var s = null;
    var old = was.text ? load(was.text) : null;
    try { s = checked(old || JSON.parse(textOf(was.parts, 0))); } catch (e) { s = null; }
    if (!s) { extras = mine; return false; }
    if (!TEST && canSave) {
      try {
        put(was.text, !!old && formOf(old) === SAVE_V);
      } catch (e) { extras = mine; return false; }
      lastSaved = was.text;
      formAt = was.text == null ? 0 : formOf(old);
      /* a later build's save stored again (it was taken over, erased or pasted over in a copy opened again to no
         avail): this copy keeps off it again, and its notice offers the same ways on as before */
      later = fromLater(old);
      stuck = later && formOf(old) === SAVE_V;
      note(later);
    }
    /* the old progress is back with its own mark (the old save says it; where nothing was stored, the mark this tab
       held then): to every other tab the one put in its place is gone in its turn */
    born = old ? markOf(old) : typeof was.born === 'number' ? was.born : 0;
    older = was.older === true && !later;
    dropErased();
    var parts = fieldTexts(s);
    newer = null;
    sent = parts;
    held = parts;
    /* (what is stored again is the old save, in whatever form it was: the next change writes it in the app's own) */
    try { window.__gnGoalDraft = null; } catch (e) {}
    restored = s;
    setTimeout(function () { show('Shell'); }, 0);
    return true;
  }

  /* ---------- erasing the progress ----------
     «Borrar mi progreso» (Progreso's «Acerca de», after it has offered the progress code and asked once more): this
     copy starts again as on a first visit, on the goal screen. What it held is kept as after a paste, so the shell
     can offer to take the erasing back («Deshacer»: undoPaste stores it again as it was). An empty save is written,
     the key is not removed: another tab of the app then takes the fresh start at its next quiet moment instead of
     writing what it holds over it. A newer build's save is never touched (false: nothing changed).
     A paste's offer ends when the app is closed: the pasted progress stays. An erase would leave nothing behind, and
     the fresh goal screen is one step from leaving the app. So what was erased is also kept in storage, beside the
     save (ERASED), for as long as the offer stands: until it is taken back, the notice is closed, or something is
     saved on the new start. The app opened again on the fresh start finds it there and offers the way back once
     more (start, above); found beside a save that has moved on, it is cleared away. */
  var ERASED = KEY + '.erased';
  function keepErased(was) {
    if (TEST || !canSave || was.text == null) return;
    try { localStorage.setItem(ERASED, JSON.stringify({ text: was.text, extras: was.extras })); } catch (e) {}
  }
  function dropErased() { if (!TEST && canSave) { try { localStorage.removeItem(ERASED); } catch (e) {} } }
  /* what an erase left in storage, as `before` holds it, while the save beside it is still the fresh start; anything
     else there (a text that does not read, a save that has moved on) is cleared away */
  function erasedBefore(now) {
    var kept = null;
    try { kept = load(localStorage.getItem(ERASED)); } catch (e) { kept = null; }
    if (!kept) return null;
    var had = typeof kept.text === 'string' ? load(kept.text) : null;
    var s = null;
    /* (a save of a higher form is never offered back; one of this form with more course is what a copy opened again
       to no avail erased, and comes back as it was: undoPaste) */
    try { s = had && formOf(had) <= SAVE_V && !holdsSomething(now) ? checked(had) : null; } catch (e) { s = null; }
    if (!s || !holdsSomething(s)) { dropErased(); return null; }
    return { text: kept.text, parts: fieldTexts(s), extras: typeof kept.extras === 'string' ? kept.extras : '', erased: true, at: 0 };
  }
  function erase() {
    if (later && !stuck) return false;
    var had = holding();
    /* at: when, for the shell (its notice comes up where the button that erased was, and is deaf to a second tap there) */
    var was = { text: !TEST && canSave ? keptNow() : null, parts: fieldTexts(had), extras: extras, born: born, older: older, erased: true, at: Date.now() };
    /* the progress goes; the voice's switch is a setting of the phone's owner, not something studied: it stays */
    var s = checked({ voice: had.voice });
    var parts = fieldTexts(s);
    extras = '';
    /* the fresh start is another progress: a new mark (see importProgress) */
    var mark = newMark();
    if (!TEST && canSave) {
      var text = textOf(parts, mark);
      try { put(text, true); } catch (e) { extras = was.extras; return false; }
      lastSaved = text;
      formAt = SAVE_V;
    }
    born = mark;
    later = false; stuck = false; note(false);
    older = false;
    before = holdsSomething(had) ? was : null;
    if (before) keepErased(was);
    newer = null;
    sent = parts;
    held = parts;
    try { window.__gnGoalDraft = null; } catch (e) {}
    restored = s;
    /* the sheet that asked is still in its tap: the app opens again just after, on the goal screen */
    setTimeout(function () { show('Shell'); }, 0);
    return true;
  }

  /* ---------- going on with this version ----------
     In a copy that was opened again to no avail on a save that says more course than it has (stuck, above): the save
     as this build reads it is stored in the later one's place, in this build's form and with its measure, under a
     new mark (to every other tab it is another progress), and the app opens again on it. What this build does not
     know of the later save is gone from what is stored; the save as it was is kept as after a paste, and the
     shell's notice offers to take the step back («Deshacer»: undoPaste stores it again, to the letter) until the app
     is closed or something is studied. */
  function takeOver() {
    if (!later || !stuck || TEST || !canSave) return false;
    var text = stored();
    var from = load(text);
    var s = null;
    try { s = from && fromLater(from) && formOf(from) === SAVE_V ? checked(from) : null; } catch (e) { s = null; }
    if (!s) return false;
    var parts = fieldTexts(s);
    var was = { text: text, parts: parts, extras: extras, born: born, took: true };
    extras = extrasOf(from);
    var mark = newMark();
    var out = textOf(parts, mark);
    try { put(out, true); } catch (e) { extras = was.extras; return false; }
    lastSaved = out;
    formAt = SAVE_V;
    born = mark;
    later = false; stuck = false; note(false);
    older = false;
    before = was;
    dropErased();
    newer = null;
    sent = parts;
    held = parts;
    try { window.__gnGoalDraft = null; } catch (e) {}
    restored = s;
    /* the notice that asked is still in its tap */
    setTimeout(function () { show('Shell'); }, 0);
    return true;
  }

  /* ---------- a page left in the browser ----------
     On an iPhone or an iPad, Safari deletes what a page saved once the page has not been opened for seven days of
     browser use (WebKit's documented rule; it is said of Safari only); the app on the Home Screen is exempt. The
     install page says so to whoever goes on in the browser. A learner who keeps the same tab open does not see that
     page again, so the week path (where there is a plan to lose) says it too, once a week at most: the tab remembers
     when it was last said. */
  var WEEK = 7 * 864e5;
  function toldAt() { try { return +sessionStorage.getItem(KEY + '.told') || 0; } catch (e) { return 0; } }
  function told() { try { sessionStorage.setItem(KEY + '.told', String(Date.now())); } catch (e) {} }
  function clearsSoon() {
    if (TEST || !canSave || later || !(iPhone || iPad) || standalone || browser !== 'Safari') return false;
    var at = toldAt();
    /* a tab that was never told starts its week now */
    if (!at) { told(); return false; }
    return Date.now() - at >= WEEK;
  }

  /* ---------- fit the design to the screen ---------- */
  /* where the 390 by 844 design goes in a vw by vh area, by Yaoki's rules */
  function placeOf(vw, vh) {
    var s = vw / W;
    var need = H * s;   /* the height the whole design takes at full width */
    var sx = s;
    var sy = s;
    var tx = 0;
    var ty = 0;
    var boxed = false;
    if (Math.abs(vh / need - 1) <= 0.02) {
      /* phones with a notch are all within half a percent of the design's shape: stretch to fill exactly */
      sy = vh / H;
    } else if (need > vh && (need - vh) / s <= TOP - GAP + 0.03 * H) {
      /* the screen is shorter by about a status bar, because the system keeps that strip for itself:
         leave out the design's own empty top zone instead of shrinking everything.
         When the strip is taller than the zone, the rest is taken up by a squeeze of at most 3%. */
      var crop = Math.min(TOP - GAP, (need - vh) / s);
      sy = vh / (H - crop);
      ty = -crop * sy;
    } else if (need > vh && vw <= 520) {
      /* a much shorter screen (an older phone, a browser with its bars): the design cannot keep the full width.
         Its empty top zone is left out here too, and the rest is as large as the height allows, centred */
      sx = sy = vh / (H - (TOP - GAP));
      tx = (vw - W * sx) / 2;
      ty = -(TOP - GAP) * sy;
    } else {
      /* any other shape (a tablet, a laptop window, a very tall screen): the whole design, in proportion, centred */
      sx = sy = Math.min(s, vh / H);
      tx = (vw - W * sx) / 2;
      ty = (vh - H * sy) / 2;
      boxed = true;
    }
    return { sx: sx, sy: sy, tx: tx, ty: ty, boxed: boxed };
  }
  /* The learner may pinch the page larger (see "zoom" below). While it is enlarged the browser reports a smaller
     window: the design keeps the place it had, and is fitted again once the page is back to its own size. */
  function zoomed() { var vv = window.visualViewport; return !!vv && Math.abs((vv.scale || 1) - 1) > 0.01; }
  var seen = null;   /* the area the design was last fitted to */
  function fit() {
    if (zoomed() && seen) return;
    var vw = view.clientWidth;
    var vh = Math.min(view.clientHeight, window.innerHeight || view.clientHeight);
    if (!vw || !vh) return;
    seen = [vw, vh];
    var sx, sy, tx, ty;
    var boxed = false;
    if (fluid) {
      /* the Add to Home Screen page: full width, as tall as the browser leaves */
      sx = sy = Math.min(vw / W, 1.25);
      stage.style.height = Math.round(vh / sx) + 'px';
      tx = (vw - W * sx) / 2;
      ty = 0;
    } else {
      stage.style.height = H + 'px';
      var at = placeOf(vw, vh);
      sx = at.sx; sy = at.sy; tx = at.tx; ty = at.ty; boxed = at.boxed;
    }
    stage.style.transform = 'translate(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px) scale(' + sx.toFixed(5) + ',' + sy.toFixed(5) + ')';
    root.classList.toggle('gn-boxed', boxed && vw > 520);
    /* a phone held sideways: the design is upright only, so say so instead of showing it tiny */
    var sideways = !fluid && boxed && vw > vh && vh < 560 && window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    root.classList.toggle('gn-sideways', !!sideways);
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', function () { setTimeout(fit, 60); setTimeout(fit, 400); });
  window.addEventListener('pageshow', fit);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
  if (window.ResizeObserver) new ResizeObserver(fit).observe(view);
  /* an iPhone can report the height of the screen late when the app opens from the Home Screen */
  setTimeout(fit, 120);
  setTimeout(fit, 600);

  /* ---------- iPhone audio and screen lock ---------- */
  /* Sound made with Web Audio is treated as a ring tone unless the page says it is playback:
     without this the silent switch mutes the listening questions (once there are recordings). */
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}

  /* keep the screen awake where the learner listens or works through a timed part without touching it:
     the listening lesson, the notebook review, the level exam and the speaking game */
  var AWAKE = { Listening: 1, Review: 1, LevelExam: 1, Hablar: 1 };
  var wantAwake = false;
  var lock = null;
  var asking = false;
  function syncLock() {
    if (!navigator.wakeLock || !navigator.wakeLock.request) return;
    if (wantAwake && !lock && !asking && document.visibilityState === 'visible') {
      asking = true;
      navigator.wakeLock.request('screen').then(function (l) {
        asking = false;
        lock = l;
        l.addEventListener('release', function () { if (lock === l) lock = null; });
        if (!wantAwake) syncLock();
      }).catch(function () { asking = false; });
    } else if (!wantAwake && lock) {
      var old = lock;
      lock = null;
      old.release().catch(function () {});
    }
  }
  document.addEventListener('visibilitychange', syncLock);

  /* ---------- a newer copy of the app ---------- */
  var screenNow = '';
  var updateReady = false;
  var restarting = false;
  var touched = false;
  document.addEventListener('pointerdown', function () { touched = true; mayPush = true; }, true);
  document.addEventListener('keydown', function () { touched = true; mayPush = true; }, true);
  /* Switch to a newer stored copy at a quiet moment only: on the week path or the goal screen, never in a
     lesson or an exam. Just after opening it may happen before anything was tapped; later it waits for the
     next return to the week path, and not at all if progress could not be saved across the restart. */
  function restartIfUpdated(justOpened) {
    if (!updateReady || restarting) return;
    if (screenNow !== 'Main' && screenNow !== 'Goal' && screenNow !== '') return;
    if (justOpened ? touched : !canSave) return;
    restarting = true;
    location.reload();
  }
  /* the strip the system draws for its status bar takes the page's theme colour: ink above the level exam's ink band */
  var INK = { LevelExam: 1 };
  var theme = document.querySelector('meta[name="theme-color"]');

  /* ---------- for a screen reader and a keyboard: the page's title, focus, an open sheet ---------- */
  /* each screen's name in the page's title, after the app's: what a screen reader says the page is */
  var APP_TITLE = document.title;
  var NAMES = { Goal: 'Tu meta', Placement: 'Prueba de ubicación', Main: 'Camino de la semana', Today: 'Lecciones del día', Levels: 'Niveles', Progress: 'Progreso', Teach: 'La regla', Compare: 'Comparar las formas', Drill: 'Práctica', Exam: 'Examen del día', Words: 'Palabras', Reading: 'Lectura', Listening: 'Escucha', WeekTest: 'Prueba de la semana', Notebook: 'Cuaderno', Review: 'Repaso del cuaderno', ExamTab: 'Examen', LevelExam: 'Examen de nivel', Leer: 'Leer', Escribir: 'Escribir', Hablar: 'Hablar' };
  /* the screen on show: the shell's host holds the screen's host */
  function screenEl() { return stage.querySelector('.sc-host .sc-host'); }
  function inView(el) { return !!el && el.getClientRects().length > 0; }
  /* focus on something that is no tab stop of its own (a heading, a sheet), without moving anything: a browser that
     does not know preventScroll would scroll a list to its heading, so every box round it is put back where it was */
  var focusMoved = false;   /* the app has moved the focus since the last tap */
  function focusOn(el) {
    if (!el) return;
    focusMoved = true;
    try {
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      var boxes = [];
      for (var p = el.parentElement; p && p !== document.body; p = p.parentElement) boxes.push([p, p.scrollTop, p.scrollLeft]);
      /* a heading that has the focus already takes it afresh, so a screen reader says it again */
      if (document.activeElement === el) el.blur();
      el.focus({ preventScroll: true });
      boxes.forEach(function (b) {
        if (b[0].scrollTop !== b[1]) b[0].scrollTop = b[1];
        if (b[0].scrollLeft !== b[2]) b[0].scrollLeft = b[2];
      });
    } catch (e) {}
  }
  /* a new screen: its heading takes the focus, so a screen reader says where the learner now is and the next Tab starts
     at the top of the screen (a tap used to leave the focus nowhere) */
  function focusScreen() {
    var el = screenEl();
    if (!el || openSheet) return;
    focusOn(el.querySelector('h1') || el.querySelector('h2') || el.firstElementChild || el);
  }
  /* A tap that takes its own control away and leads to another page of the same screen (a lesson's «Siguiente» to
     its next step) used to leave the focus nowhere: the heading of the screen takes it, as on a new screen, so a screen
     reader starts the new page from its top. Not when the screen says itself what the tap did, in a live region that
     was there before (an answer checked, an exam ended: moving the focus could cut that short); only where the screen
     shows an <h1> (a round of a game and a question page of an exam have none: there every tap would say the same
     thing again); and only if nothing else has taken the focus. */
  var liveWas = [];   /* the screen's live regions and what they said when the tap began */
  function liveNow() {
    var el = screenEl();
    var list = el ? el.querySelectorAll('[aria-live], [role="status"], [role="alert"]') : [];
    var out = [];
    for (var i = 0; i < list.length; i++) out.push([list[i], list[i].textContent || '']);
    return out;
  }
  function spoke() {
    for (var i = 0; i < liveWas.length; i++) {
      var now = liveWas[i][0].isConnected ? liveWas[i][0].textContent || '' : '';
      if (now.trim() && now !== liveWas[i][1]) return true;
    }
    return false;
  }
  function focusAfter(c) {
    if (focusMoved || !c || (c.isConnected && inView(c)) || spoke()) return;
    var el = screenEl();
    /* inside an open sheet the same holds for the sheet: a tap that turns it to another page (the licences, the
       question before the progress is erased) takes its own button away, and the sheet's heading takes the focus as it
       did when the sheet opened; left alone, the focus would lie on the page behind a modal sheet, and nothing would
       say that the sheet now asks something else */
    var head = openSheet ? openSheet.querySelector('h1, h2, h3') : el ? el.querySelector('h1') : null;
    var active = document.activeElement;
    if (head && inView(head) && (!active || active === document.body || active === head || !active.isConnected)) focusOn(head);
  }
  /* An open sheet (role="dialog" aria-modal="true"): what lies behind it is out of reach of a keyboard and a screen
     reader (inert), the sheet takes the focus, and when it closes the focus goes back to the control that opened it.
     The sheet's own scrim (the button just before it, which closes it) stays in reach. The shell hears `gnnotice`
     when a sheet opens or closes: its notice is not drawn over a sheet. */
  var CONTROL = 'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])';
  var openSheet = null;
  var opener = null;
  var behind = [];
  var lastTapped = null;
  function sheetNow() {
    var all = stage.querySelectorAll('[role="dialog"][aria-modal="true"]');
    return all.length ? all[all.length - 1] : null;
  }
  function scrimOf(sheet) {
    var x = sheet ? sheet.previousElementSibling : null;
    return x && (x.tagName === 'BUTTON' || x.tagName === 'A') ? x : null;
  }
  function syncSheet() {
    var sheet = sheetNow();
    if (sheet === openSheet) return;
    var flipped = !sheet !== !openSheet;
    behind.forEach(function (el) { el.removeAttribute('inert'); });
    behind = [];
    if (sheet) {
      if (!openSheet) {
        /* the control that opened it: the one in focus, when a control is (a keyboard, or a browser that gives a
           tapped button the focus); else the control tapped last. An iPhone leaves the focus where it was when a
           button is tapped: on the heading the app gave it to when the screen opened, which opened nothing. */
        var active = document.activeElement;
        opener = active && active !== document.body && stage.contains(active) && active.matches && active.matches(CONTROL) ? active : lastTapped;
      }
      var scrim = scrimOf(sheet);
      for (var x = sheet; x && x !== stage && x.parentElement; x = x.parentElement) {
        var around = x.parentElement.children;
        for (var i = 0; i < around.length; i++) {
          var el = around[i];
          if (el !== x && el !== scrim && !el.hasAttribute('inert')) { el.setAttribute('inert', ''); behind.push(el); }
        }
      }
      openSheet = sheet;
      focusOn(sheet.querySelector('h1, h2, h3') || sheet);
    } else {
      var back = opener;
      openSheet = null;
      opener = null;
      /* back to the control that opened the sheet, or, if that is gone, to the screen's heading */
      if (back && back.isConnected && inView(back) && !/^(INPUT|TEXTAREA)$/.test(back.tagName)) { focusMoved = true; try { back.focus({ preventScroll: true }); } catch (e) {} }
      else focusScreen();
    }
    if (flipped) say('gnnotice');
    syncHistory();
  }
  if (window.MutationObserver) new MutationObserver(syncSheet).observe(stage, { childList: true, subtree: true });

  /* ---------- the system's back ----------
     The phone's back gesture or key (Android), or the browser's back, does what the screen's own X or back arrow does:
     it closes an open sheet, steps back in the goal screen, leaves a lesson for the day and the day for the week path.
     From the week path it leaves the app, as it always did. For that the tab's history holds one entry for each step
     the app is away from the screen it opens on. An entry is added when a tap leads deeper, never after a back (a
     browser skips entries a page adds without a touch), and taken off when a tap leads back up: the history is never
     deeper than the app, so back from the week path leaves at the first press. The address does not change.
     When a back is answered without a step up (a control that asks first, as the level exam's X does; a sheet that
     stays open), the app is deeper than the history once more, and nothing may be added: the app then steps forward
     again onto the entry the back has just left, which adds nothing, so the next back is caught as well and never
     falls out of the app from inside a screen. */
  /* where each screen's way back leads when it shows no back control of its own */
  var UP = { Goal: 'Main', Placement: 'Goal', Today: 'Main', Levels: 'Main', Progress: 'Main', Notebook: 'Main', ExamTab: 'Main', WeekTest: 'Main',
    Teach: 'Today', Compare: 'Today', Drill: 'Today', Exam: 'Today', Words: 'Today', Reading: 'Today', Listening: 'Today',
    Review: 'Notebook', LevelExam: 'ExamTab', Leer: 'Progress', Escribir: 'Progress', Hablar: 'Progress' };
  var home = 'Main';      /* the screen the app opens on: the week path, or the goal screen until there is a plan */
  var route = null;       /* the shell's go(screen) */
  var mayPush = false;    /* there was a touch since the last back: an entry added now is one the browser honours */
  var popTo = -1;         /* the depth a step of the app's own (back, or forward again) is on its way to (-1: none is) */
  var histWas = 0;        /* the depth of the entry the page was last known to be on */
  var ahead = false;      /* the entry a back of the learner's has just left is still there, one step forward */
  var settled = false;    /* the first page of this visit is up */
  var stepWas = 1;        /* the goal screen's step when it was last looked at */
  var placedFrom = 0;     /* how many steps into the goal screen the placement check was opened */
  var installUp = false;  /* the install page is up because the week path's notice opened it (showInstall) */
  function depthOf(name) {
    var d = 0;
    for (var x = name; x && x !== home && UP[x] && d < 6; x = UP[x]) d += 1;
    return d;
  }
  /* The screen's own way back: the control it marks data-gn-back (the X or the arrow at the left of its header; in a
     round of Hablar, the round's own X, which is drawn another way). A screen that marks none is read by the design's
     recipe: the 44 px control with a negative left margin. A control inside a sheet is the sheet's, not the screen's. */
  function backControl() {
    var el = screenEl();
    if (!el) return null;
    var fit = function (c) { return inView(c) && !c.disabled && c.getAttribute('aria-disabled') !== 'true' && !c.closest('[role="dialog"]'); };
    var marked = el.querySelectorAll('[data-gn-back]');
    for (var k = 0; k < marked.length; k++) if (fit(marked[k])) return marked[k];
    var list = el.querySelectorAll('a, button');
    for (var i = 0; i < list.length; i++) if (parseFloat(list[i].style.marginLeft) < 0 && fit(list[i])) return list[i];
    return null;
  }
  /* the goal screen's step (1 to 3), read from the name of its step bar: its back arrow goes one step back */
  function stepNow() {
    var el = screenNow === 'Goal' ? screenEl() : null;
    var bar = el ? el.querySelector('[aria-label^="Paso "]') : null;
    var m = bar ? /^Paso (\d+) de \d+/.exec(bar.getAttribute('aria-label') || '') : null;
    return m ? Math.max(1, +m[1]) : 1;
  }
  /* The goal screen's way back, when it is a link, leaves the screen and names where it leads (a step back inside the
     screen is a button). That is its first step, and its third when it was opened on a plan that exists (the week
     path's date chip, Progreso's «Rearmar mi plan»): then it is the door back to the plan, not the last of three
     steps, and its back leads, as «Cancelar» does, to the screen that opened it. The screen is one step under the
     screen so named, whatever its step bar says: back from the door is one press, onto the week path or Progreso. */
  function goalLeavesFor() {
    if (screenNow !== 'Goal') return null;
    var own = backControl();
    var m = own && own.tagName === 'A' ? /^([A-Za-z]+)\.dc\.html?$/.exec(own.getAttribute('href') || '') : null;
    return m && m[1] !== 'Goal' && SCREENS.indexOf(m[1]) >= 0 ? m[1] : null;
  }
  function depthNow() {
    /* the install page opened from the week path is one step from it */
    if (installUp) return 1;
    if (!screenNow) return 0;
    var out = goalLeavesFor();
    var d = out ? depthOf(out) + 1 : depthOf(screenNow) + stepNow() - 1;
    /* the placement check opens from a step of the goal screen and closes back to that step: one deeper than it */
    if (screenNow === 'Placement') d += placedFrom;
    if (!d && backControl()) d = 1;
    return d + (sheetNow() ? 1 : 0);
  }
  function histDepth() {
    var st = null;
    try { st = history.state; } catch (e) {}
    return st && typeof st.gn === 'number' && st.gn > 0 ? st.gn : 0;
  }
  function syncHistory() {
    /* One step at a time, and nothing else until it has arrived: the history only says where it is once a step has
       landed, and a second step asked for before that would go an entry too far, out of the app. Nothing but its
       arrival ends the wait (no clock does), and several levels are taken one by one, each from where the history
       then says it is. */
    if (popTo >= 0) return;
    try {
      var want = depthNow();
      var have = histDepth();
      if (want > have && mayPush) {
        for (var i = have + 1; i <= want; i++) history.pushState({ gn: i }, '');
        histWas = want;
        ahead = false;
      } else if (want > have && ahead) {
        /* after a back that was answered without a step up: forward again, once, onto the entry it left (the one
           entry known to be there) */
        ahead = false;
        popTo = have + 1;
        history.forward();
      } else if (want < have) {
        popTo = have - 1;
        history.back();
      }
    } catch (e) {}
  }
  function goBack() {
    /* the install page the week path's notice opened: back to the week path, nothing chosen */
    if (installUp) { show('Shell'); return; }
    var sheet = sheetNow();
    if (sheet) {
      /* back closes a sheet by its scrim; a sheet with no scrim says itself which of its buttons back is (a pause's
         Continuar carries data-gn-back); one that says nothing asks for an answer, and back leaves it open */
      var out = scrimOf(sheet) || sheet.querySelector('[data-gn-back]');
      if (out && !out.disabled) out.click();
      return;
    }
    var own = backControl();
    if (own) { own.click(); return; }
    var up = screenNow !== home ? UP[screenNow] : null;
    if (up === 'Main' && home !== 'Main') up = home;
    if (up && route) route(up);
  }
  window.addEventListener('popstate', function () {
    var at = histDepth();
    /* the app's own step, landed where it was sent (a tap may meanwhile have led deeper again) */
    var own = popTo >= 0 && at === popTo;
    /* a step down: only that can be a back (a step up is the browser's forward, or a step forward of the app's own
       that a back of the learner's overtook) */
    var down = at < histWas;
    popTo = -1;
    histWas = at;
    /* a step down that is not the app's, onto an entry lower than the app is deep: the learner went back */
    if (!own && down && at < depthNow()) {
      mayPush = false;
      ahead = true;
      goBack();
      setTimeout(syncHistory, 120);
    } else syncHistory();
  });
  /* a page brought back as it was left (the browser kept it whole): nothing is on its way any more */
  window.addEventListener('pageshow', function (e) { if (e.persisted) { popTo = -1; histWas = histDepth(); syncHistory(); } });
  /* A page that starts on an entry which still says it is deep (a reload in a lesson, the same address opened again):
     the entry forgets its depth, and the app starts level on its first screen. The entries under it stay where they
     are (after such a reload, back from the week path takes a press for each of them before it leaves), but the depth
     the app counts from here on is made only of entries this page added itself: a step back of the app's own can
     never land on another page. */
  try { if (histDepth()) history.replaceState(null, ''); } catch (e) {}

  function onScreen(name, about) {
    var arrived = name !== screenNow;
    /* the placement check, opened from a step of the goal screen (its second: «Hacer la prueba») */
    if (arrived && name === 'Placement') placedFrom = screenNow === 'Goal' ? Math.max(0, stepWas - 1) : 0;
    screenNow = name;
    if (about && about.home) home = about.home;
    wantAwake = !!AWAKE[name];
    syncLock();
    if (theme && arrived) theme.setAttribute('content', INK[name] ? '#1B2440' : '#F4F5F9');
    if (arrived) {
      /* the exam-style questions are a day's, a week test's or a mini exam's (about.set, the shell's state) */
      var set = String((about && about.set) || '');
      var title = name !== 'Exam' ? NAMES[name] : set === 'test' ? NAMES.WeekTest : /^mini/.test(set) ? 'Mini examen' : NAMES.Exam;
      document.title = APP_TITLE + (title ? ' · ' + title : '');
      root.classList.toggle('gn-nozoom', !!NOZOOM[name]);
      /* not on the screen a visit opens with: nothing was tapped yet */
      focusLater = settled && !window.YK.has(name);
      if (settled) focusScreen();
      stepWas = stepNow();
    }
    syncHistory();
    if (arrived) restartIfUpdated(false);
  }

  /* Before the screen hears of a tap (a screen draws what the tap did as soon as its own handler returns, ahead of the
     listener below): the control tapped, for the way back from the sheet it may open (an iPhone does not give a tapped
     button the focus), and nothing has moved the focus since the tap yet (focusAfter) */
  var tapped = null;
  document.addEventListener('click', function (e) {
    focusMoved = false;
    var c = e.target && e.target.closest ? e.target.closest('a, button, input, textarea') : null;
    tapped = c && stage.contains(c) ? c : null;
    if (tapped) lastTapped = tapped;
    liveWas = tapped ? liveNow() : [];
  }, true);
  document.addEventListener('click', function (e) {
    /* a link to another screen file means nothing here: if a screen did not handle the tap, swallow it */
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (a && !e.defaultPrevented && /\.dc\.html?([?#].*)?$/.test(a.getAttribute('href') || '')) e.preventDefault();
    var c = tapped;
    /* once the screen has drawn what the tap did: the history as deep as the app, and, when the tap led to another
       step of the goal screen (a page of its own, with its own heading), the focus on that step's heading; when it
       took its own control away without leading to another screen or a sheet, the focus on the screen's heading */
    setTimeout(function () {
      syncHistory();
      var step = stepNow();
      if (step !== stepWas) { stepWas = step; focusScreen(); }
      else focusAfter(c);
    }, 0);
  });
  /* zoom: the learner may pinch any screen larger, the way the browser does it. The two games played with both thumbs
     (Escribir, Hablar) are the exception: two fingers down at once would zoom by accident (the page's nozoom class
     takes the pinch away in app.css; older iPhones tell the page of a pinch with gesturestart). A double tap never
     zooms: every screen answers a tap at once (touch-action: manipulation). */
  var NOZOOM = { Escribir: 1, Hablar: 1 };
  document.addEventListener('gesturestart', function (e) { if (NOZOOM[screenNow]) e.preventDefault(); });
  document.addEventListener('dblclick', function (e) { e.preventDefault(); });

  /* ---------- which page to open ---------- */
  /* opened from its own icon: an iPhone says so itself, an installed app elsewhere by the way it is displayed */
  var shownAs = function (mode) { return !!(window.matchMedia && window.matchMedia('(display-mode: ' + mode + ')').matches); };
  var standalone = navigator.standalone === true || shownAs('standalone') || shownAs('fullscreen') || shownAs('minimal-ui');
  var ua = navigator.userAgent || '';
  var iPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var iPhone = /iPhone|iPod/.test(ua);
  var android = /Android/.test(ua);
  /* A page opened inside another app (a link tapped in Instagram, Facebook or TikTok opens in that app's own
     browser): Android says so itself ("wv"); on an iPhone or an iPad such a page, unlike every browser there, does
     not name Safari. What it saves stays inside that app: neither the phone's browser nor the app on the Home Screen
     sees it, and the page cannot be installed from there. The install page says so. */
  var inApp = !standalone && (android ? /; wv\)/.test(ua) : (iPhone || iPad) && !/Safari\/|CriOS|FxiOS|EdgiOS/.test(ua));
  /* the browser the page is open in, by the name the learner knows it: on an iPhone or an iPad, Safari unless it says
     otherwise; on Android, Chrome unless it says otherwise (a page opened inside another app has no name) */
  var browser = inApp ? 'el navegador' : /CriOS/.test(ua) ? 'Chrome' : /FxiOS/.test(ua) ? 'Firefox' : /EdgiOS/.test(ua) ? 'Edge' : iPhone || iPad ? 'Safari'
    : !android ? 'el navegador' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /Firefox\//.test(ua) ? 'Firefox' : /EdgA\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Chrome\//.test(ua) ? 'Chrome' : 'el navegador';
  var skipInstall = TEST || (LOCAL && query.has('browser'));
  /* «Seguir en el navegador» is remembered for the visit (this tab) and, with its date, for a week: a learner who stays
     in the browser is not met by the install page at every visit, and is offered the Home Screen again a week later
     (a browser may empty what it keeps for a site left alone for a week: the icon is the safer home for progress) */
  var BROWSER_KEY = KEY + '.browser';
  var BROWSER_DAYS = 7;
  try { if (sessionStorage.getItem(BROWSER_KEY)) skipInstall = true; } catch (e) {}
  try {
    var chose = +localStorage.getItem(BROWSER_KEY);
    if (chose > 0 && Math.abs(C.now() - chose) < BROWSER_DAYS * 864e5) skipInstall = true;
  } catch (e) {}
  /* a phone or a tablet in its browser first gets the page that says how to put the app on the Home Screen */
  var wantInstall = ((iPhone || iPad || android) && !standalone && !skipInstall) || (LOCAL && query.has('install'));

  /* Android: the browser says when it can install the app (beforeinstallprompt). The page keeps that offer for the
     install page's own button, and so the browser's strip does not come up over the screens; appinstalled says the app
     is on the Home Screen. Where the offer never comes (Firefox, a browser inside another app), the install page shows
     the browser's menu steps instead. */
  var installOffer = null;
  var installed = false;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    installOffer = e;
    say('gninstall');
  });
  window.addEventListener('appinstalled', function () {
    installOffer = null;
    installed = true;
    say('gninstall');
  });
  /* the browser's own question, once per offer: 'accepted', 'dismissed', or 'steps' when there is no offer to put */
  function askInstall() {
    var offer = installOffer;
    installOffer = null;
    if (!offer || typeof offer.prompt !== 'function') { say('gninstall'); return Promise.resolve('steps'); }
    try {
      offer.prompt();
      return Promise.resolve(offer.userChoice).then(function (choice) {
        var yes = !!choice && choice.outcome === 'accepted';
        if (yes) installed = true;
        say('gninstall');
        return yes ? 'accepted' : 'dismissed';
      }, function () { say('gninstall'); return 'dismissed'; });
    } catch (x) {
      say('gninstall');
      return Promise.resolve('steps');
    }
  }

  function show(name, over) {
    fluid = name === 'Install';
    /* over: the install page opened from the week path (showInstall), one step from it for the system's back */
    installUp = fluid && !!over;
    root.classList.toggle('gn-fluid', fluid);
    preact.render(null, stage);
    /* the install page is no screen of the shell's: while it is up the page's title is the app's alone, and the shell
       names its screen afresh when it comes back */
    if (fluid) { screenNow = ''; document.title = APP_TITLE; root.classList.remove('gn-nozoom'); }
    fit();
    window.YK.mount(name, {}, stage);
  }

  /* whether this copy can be kept for offline use is only known once the browser has been asked (further down) */
  var offline = 'never';
  window.gnApp = {
    version: (window.__gnBuild || 'development build'),
    standalone: standalone,
    /* a masculine noun: the screens write "en este <device>" */
    device: iPad ? 'iPad' : iPhone ? 'iPhone' : android && /Mobile/.test(ua) ? 'celular' : 'dispositivo',
    browser: browser,
    android: android,
    /* the copy on the Home Screen keeps its progress apart from this page's: so it is on an iPhone and an iPad, and
       for a page opened inside another app (inApp); an Android phone's installed app and its browser share what is
       saved */
    apart: iPhone || iPad || inApp,
    inApp: inApp,
    /* Android's install: 'ready' while the browser's offer is in hand (askInstall puts its question), 'done' once the
       app is installed, else 'steps' (the browser's own menu); the document hears gninstall when that changes */
    installState: function () { return installed ? 'done' : installOffer ? 'ready' : 'steps'; },
    askInstall: askInstall,
    /* the height of the design as fitted to this screen, in the design's pixels (the install page is as tall as the browser leaves) */
    room: function () { return parseFloat(stage.style.height) || H; },
    /* the size the screens are drawn at in this window (1 is the design's own): in Safari on a small iPhone they come out
       much smaller than from the Home Screen, and the install page says so */
    appScale: function () {
      var vw = view.clientWidth;
      var vh = Math.min(view.clientHeight, window.innerHeight || view.clientHeight);
      if (zoomed() && seen) { vw = seen[0]; vh = seen[1]; }
      return vw && vh ? placeOf(vw, vh).sx : 1;
    },
    start: start,
    remember: remember,
    forget: forget,
    /* the sound of a level, for the page that explains the voice (Progreso): bytes, of every file a learner at that
       level can come to fetch (its units', its exam's, and the placement check's and the speaking game's, which
       belong to no level); unit, of one unit's file on average; saving, the browser says the learner saves data, so
       only the unit that is opened is fetched; kept, this copy stores sound for use without a connection: what was
       opened, and ahead of time the unit in use, the one after it and the speaking game (keepSound, above) */
    sound: function (lv) {
      var p = String(lv || '').toLowerCase();
      var bytes = 0;
      var units = [];
      Object.keys(SOUND_BYTES).forEach(function (f) {
        var n = +SOUND_BYTES[f] || 0;
        if (f.indexOf('gn-sound-' + p + '-') === 0 || /^gn-sound-(pl|sp)\.js$/.test(f)) bytes += n;
        if (f.indexOf('gn-sound-' + p + '-u') === 0) units.push(n);
      });
      var sum = units.reduce(function (a, b) { return a + b; }, 0);
      return { bytes: bytes, unit: units.length ? Math.round(sum / units.length) : 0, saving: savesData(), kept: offline !== 'never' && !savesData() };
    },
    /* the text of the app's licences (licenses.txt, which the build writes and the offline copy stores), for the page
       that explains the voice: a promise of the text */
    licences: function () {
      return fetch('./licenses.txt').then(function (r) { if (!r.ok) throw new Error('licenses.txt: ' + r.status); return r.text(); });
    },
    saving: function () { return canSave && !TEST; },
    /* the browser refuses to keep anything (outside the test hooks, which save nothing on purpose) */
    refused: function () { return !canSave && !TEST; },
    /* another tab saved: fn is called; catchUp(screen) then gives the state to take, at a quiet moment (or null) */
    watch: function (fn) { watchers.push(fn); return function () { watchers = watchers.filter(function (f) { return f !== fn; }); }; },
    catchUp: catchUp,
    /* the progress as a text code to paste in another copy of the app (Safari and the Home Screen app keep theirs apart),
       and the way back: true once the code's progress is saved and the app opens again on it, false for a code that does
       not read (nothing is changed then); whether this copy holds any progress to move */
    exportProgress: exportProgress,
    importProgress: importProgress,
    /* why a code was not taken, where it was a later build's: the screens then say so in place of «Ese código no sirve» */
    codeLater: codeLater,
    hasProgress: function () { return holdsSomething(holding()); },
    /* the last paste can still be taken back (until the app is opened again, keepPaste, or the first thing studied
       on the pasted progress: remember withdraws the offer then): undoPaste stores the progress it replaced again and
       opens the app on it */
    pasted: function () { return !!before; },
    /* an older build's page saved over this build's save, and this tab read it whole from the copy (see "a save an
       older build wrote over this build's"): the shell says so once, on the week path, until it is closed. The
       notice is of the progress it was about: an erase or a pasted code here ends it, the way back from those
       brings it back, and a fresh start is never told it */
    older: function () { return older && !later && !TEST; },
    undoPaste: undoPaste,
    /* the progress erased for a fresh start (true: done, the app opens again on the goal screen), and whether what
       can still be taken back (pasted, undoPaste) is an erasing and not a paste: the shell's notice says which */
    erase: erase,
    erased: function () { return !!(before && before.erased); },
    /* when the progress was erased in this visit (0: it was not, or in an earlier visit) */
    erasedAt: function () { return (before && before.erased && before.at) || 0; },
    keepPaste: function () { before = null; dropErased(); },
    /* a sheet is open on the screen: the shell does not draw its notice over it. The document hears gnnotice when
       that changes, and when the offer to take a paste back is withdrawn */
    sheetOpen: function () { return !!openSheet; },
    /* what is saved was written by a newer build of the app: this one shows what it understands and saves nothing,
       and refuses to erase or to take a code; opening the app again brings the newer build */
    later: function () { return later && !stuck; },
    /* …and this copy was opened again and is still the same build (see "a copy opened again on a save that says more
       course than it has"): it still saves nothing, but erasing and pasting work, and takeOver goes on with this
       version (true: done, the app opens again on the save as this build reads it; took: that step can still be
       taken back with undoPaste, and the shell's notice says so in its own words) */
    stuck: function () { return later && stuck; },
    takeOver: takeOver,
    took: function () { return !!(before && before.took); },
    /* asked by the shell before a change lands in the app's memory: false, the change is not taken (the tab ended) */
    takes: takes,
    /* an iPhone's browser deletes what a page saved when the page is not opened for a week: true when it is time to
       say so again on the week path; told() once it was said. showInstall opens the install page again, which says
       what to do about it (the steps to the Home Screen, and the code that takes the progress there): its heading takes
       the focus, and «Seguir en el navegador» leads back to the week path; so does the system's back, with nothing
       chosen (the page is one step from the week path, and the week path says its notice again) */
    clearsSoon: clearsSoon,
    told: told,
    showInstall: function () {
      /* the notice that asks is still in its tap */
      setTimeout(function () { show('Install', true); focusOn(stage.querySelector('h1')); syncHistory(); }, 0);
    },
    /* 'yes' once every file of the app is stored on the device, 'no' until then, 'never' where that cannot happen */
    offline: function () { return offline; },
    /* the screens of the later file: 'in', 'coming', 'no' (not asked for yet) or 'failed'; getScreens asks for them
       now (again, after a failure); the document hears gnscreens when that changes */
    screens: function () { return more; },
    getScreens: getMore,
    /* the learner asked for a screen of the later file before it was in: the sound that waited for that file is
       asked for now (see "the screens first, then the sound they play") */
    /* the shell says which screen is on show (about.home: the screen the app opens on; about.set: whose questions
       the exam-style screen is asking), and hands over its go(screen) for the system's back */
    onScreen: onScreen,
    route: function (fn) { route = fn; },
    useBrowser: function () {
      try { sessionStorage.setItem(BROWSER_KEY, '1'); } catch (e) {}
      try { localStorage.setItem(BROWSER_KEY, String(C.now())); } catch (e) {}
      /* the install page has just said what the browser does with a page left alone for a week */
      told();
      show('Shell');
    },
  };

  try {
    var first = wantInstall ? 'Install' : 'Shell';
    /* the first file of screens did not arrive: the page's own first paint stays up and says so (index.html), where
       an empty stage would say nothing a learner can read */
    if (window.YK.has(first)) show(first);
    else { firstIn = false; if (typeof window.__gnStuck === 'function') window.__gnStuck(); }
  } catch (e) {
    console.error('[epua] could not start', e);
    stage.textContent = 'Epu\'ã no pudo arrancar. Cerrá la app y abrila de nuevo.';
    reveal();
  }
  settled = true;
  /* the faces the first screen draws with: the interface's titles and body, and the Guarani text (Main's unit title is
     EpuaText 700), asked for together so the first screen does not change face as it appears */
  try {
    Promise.all(["800 16px 'Nunito'", "500 16px 'Nunito'", "700 16px 'EpuaText'", "400 16px 'EpuaText'"].map(function (f) { return document.fonts.load(f, 'Epu\'ã'); })).then(reveal, reveal);
  } catch (e) { reveal(); }

  /* ---------- offline copy ---------- */
  if ('serviceWorker' in navigator && !TEST && (location.protocol === 'https:' || (LOCAL && query.has('sw')))) {
    var hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      /* the very first install is not an update */
      if (hadController) {
        updateReady = true;
        if (performance.now() < 5000) restartIfUpdated(true);
      }
      hadController = true;
    });
    offline = 'no';
    navigator.serviceWorker.ready.then(function () { offline = 'yes'; }).catch(function () {});
    var registered = false;
    var register = function () {
      if (registered) return;
      registered = true;
      navigator.serviceWorker.register('./sw.js').then(function (reg) {
        /* look for a newer copy each time the app comes back to the front */
        document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') reg.update().catch(function () {}); });
      }).catch(function () {
        /* the browser refused (private browsing, for one): say nothing about offline use rather than promise it */
        if (offline === 'no') offline = 'never';
      });
    };
    /* the worker stores every file by asking for it at the address the page uses, so what the browser has just
       downloaded for the page is not downloaded again (see sw.js): it is registered once the page has all its files,
       the later screens included (or after a while, if those are slow to come) */
    var soon = function () { getMore(); whenMore(register); setTimeout(register, 15000); };
    if (document.readyState === 'complete') soon();
    else window.addEventListener('load', soon);
  }
})();
