// Lists every spoken clip the course needs: the keys the screens ask the sound player for (window.gnSound.has / play),
// with the text to say, its Spanish, the voice, where it is used and a suggested recording order.
// Writes sound/<LEVEL>/manifest.json (what tools/make-sound.mjs, tools/make-tts.py and the studio page read) and
// sound/<LEVEL>/lista.csv (the same, for a spreadsheet). Usage: node tools/sound-list.mjs [A1]
//
// The keys are the screens' own (see brief/BRIEF-core.md): Teach plays <point id>.x<n> for example n of a point; Words
// and Spell play <session id>.w.<word id> for a word of the scene, and Words <session id>.s<n>a | b for the two words
// of sound pair n: one of the two, its target, the same every time, so the other word's row carries "unused": true
// (both are listed and recorded: a pair needs both voices if its words ever change; the recordings no screen plays
// today come last in the order); Listening, Review, Placement and LevelExam play the item's id (a1u01d1.r1, pl.3, a1x.4), and
// Listening also <id>.slow when a slower take exists; LevelExam plays c.check, a test tone, before its listening part;
// the week test and the mini exam (Exam) play a listening question's id (a1u01t.18), as Review does for a missed one:
// a week-test item that has `audio` lines is listed under its own id, in its unit's file, after the speaking game, so
// that no row that came before it changes its place in the order; it has no narrator's line (the screen prints the
// scene and the question);
// Hablar plays p<n>.0 | 1 for the two words of speaking pair n and s<n> for sign n. One recording serves every place the
// same text is said by the same voice: a later row with the same text carries "same": the first row's key, and is not
// recorded again. A dialogue (a listening script, an example with several speakers) is recorded one line at a time
// (<key>.l<n>, each line its own voice) and put together by make-sound.mjs into the clip the screen asks for
// (a row with "parts"). The reader and Escribir ask for no clips, and neither does a week-test question without
// `audio` lines.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const P = path.join(ROOT, 'project');
const LEVEL = (process.argv[2] || 'A1').toUpperCase();
const lv = LEVEL.toLowerCase();
const SLOW = LEVEL === 'A1' || LEVEL === 'A2';   /* the slower takes of the listening lessons (notes G4 §6: at A1–A2) */

const ctx = vm.createContext({ window: {} });
ctx.window.window = ctx.window;
for (const f of [`gn-course-${lv}.js`, 'gn-extra.js', 'gn-spell.js']) vm.runInContext(fs.readFileSync(path.join(P, f), 'utf8'), ctx);
const W = ctx.window;
const course = (W.__gnCourses || {})[LEVEL];
if (!course) { console.error(`no level ${LEVEL} in project/gn-course-${lv}.js`); process.exit(1); }
const X = W.__gnExtra || {};
/* which of the two words of a sound pair the Words step plays, 0 or 1: the screen's own rule (Words.dc.html target(),
   with gn-spell.js's stable shuffle), fixed by the pair's two words, the same every time */
const target = (p) => (W.gnSpell && W.gnSpell.shuffle ? W.gnSpell.shuffle([0, 1], p[0] + '|' + p[2])[0] : 0);

/* ---------- text ---------- */
const PUSO = /[’‘ʼ´`ʹʻ]/g;
const norm = (s) => String(s == null ? '' : s).normalize('NFC').replace(PUSO, "'");
const plain = (s) => norm(s).replace(/\[([^|\]]*)\|[^\]]*\]/g, '$1').replace(/[{}_^]/g, '').replace(/\s+/g, ' ').trim();
/* the same text said the same way: case and spacing aside, but punctuation kept (a question is said differently) */
const sameText = (s) => plain(s).toLowerCase();
/* who says a line written "Name: text" (the speakers the A1 content names; an unknown name is the woman's voice) */
const MEN = /^(juan|vicente|moisés|moises|santiago|casimiro|tito|jacinto|genaro|tomás|tomas|josé|jose|hombre|vendedor|ñandejára|don\b|profesor|señor|tío|abuelo|papá|hermano|hijo)/i;
const WOMEN = /^(rosa|ana|maría|maria|sara|teresa|karina|susana|tania|samanta|ramona|mujer|ña\b|profesora|señora|tía|abuela|mamá|hermana|hija|vecina)/i;
const voiceOfName = (name) => (/^narrador|^narradora/i.test(name) ? 'N' : MEN.test(name) ? 'M' : WOMEN.test(name) ? 'F' : 'F');
const CODE = { N: 'N', F: 'F', M: 'M', NARRADOR: 'N', MUJER: 'F', HOMBRE: 'M' };
/* "Who: text" → [who, text], or null for a line that names no speaker. Who is a name or a role: one word, or two when
   the first is a title (ña Ramona, don Tito). A sentence that merely has a colon in it is not a speaker and a line:
   «Vicente ndoúi ko ka'aru: oky.» is one sentence, and read as «Vicente ndoúi ko ka'aru» saying «oky» it gave a clip
   of the last word alone, in the man's voice (two Teach examples of unit 2 day 5 played so until 17 November).
   A name is letters of any alphabet: \w knows only a to z, and with it «Moisés: …» named no speaker, so the dialogue
   examples of unit 5 were one line in the woman's voice with both names read aloud (found on 22 November, before
   any such clip was made) */
const TITLE = /^(?:ña|don|doña|karai|kuñakarai|señor|señora|tío|tía|profesor|profesora)$/i;
function spokenBy(t) {
  const m = /^([^:]{1,24}):\s+([\s\S]*)$/.exec(t);
  if (!m) return null;
  const who = m[1].trim().split(/\s+/);
  if (who.length > 2 || (who.length === 2 && !TITLE.test(who[0])) || !who.every((w) => /^\p{L}+$/u.test(w))) return null;
  return [who.join(' '), m[2].trim()];
}
/* a script line as the content writes it: [code, text, es] or "Who: text" */
function lineOf(l) {
  if (Array.isArray(l)) {
    const code = String(l[0] == null ? '' : l[0]).trim();
    return { voice: CODE[code.toUpperCase()] || voiceOfName(code), text: plain(l[1]), es: plain(l[2] == null ? '' : l[2]) };
  }
  const t = plain(l);
  const m = spokenBy(t);
  return m ? { voice: voiceOfName(m[0]), text: m[1], es: '' } : { voice: 'F', text: t, es: '' };
}
/* a speaker's line of a listening script that is Spanish (a price, a greeting in Spanish): an opening ¿ or ¡, or one of
   Spanish's small words, and none of Guarani's marks. An ñ is no sign of Spanish here: until 22 November it was read
   as one, and «Pyhare añeno.» would have gone to the Spanish voice without a word (unit 5's writer saw it and wrote
   the line another way). A Spanish line this misses is not lost: tools/make-tts.py stops on a word that is not
   Guarani spelling and names it */
const looksSpanish = (t) => /[¿¡]|\b(el|la|los|las|de|del|que|qué|un|una|en|es|y|con|por|para|cómo|dónde)\b/i.test(t) && !/[ãẽĩõũỹ'g̃]/.test(t);

/* ---------- the list ---------- */
const rows = [];
const byText = {};     /* voice|text → the key of the first row that says it */
let order = 0;
function add(row) {
  if (row.parts || row.tone) { rows.push(row); return row; }
  const id = row.voice + '|' + (row.slow ? 'slow|' : '') + sameText(row.text);
  if (byText[id]) row.same = byText[id];
  else { byText[id] = row.key; row.order = ++order; }
  rows.push(row);
  return row;
}
const unitFile = (n) => `gn-sound-${lv}-u${String(n).padStart(2, '0')}.js`;
/* a dialogue or a single line: the rows of its lines, and the clip the screen plays, put together from them */
function script(key, lines, where, file, voiceEs) {
  const keys = [];
  const parsed = lines.map(lineOf).filter((l) => l.text);
  parsed.forEach((l, n) => {
    const k = `${key}.l${n}`;
    const lang = l.voice === 'N' || (voiceEs && looksSpanish(l.text)) ? 'es' : 'gn';
    const r = add({ key: k, voice: l.voice, text: l.text, es: l.es, lang, where: `${where} · línea ${n + 1} de ${parsed.length}`, file });
    keys.push(r.same || k);
  });
  add({ key, parts: keys, voice: [...new Set(parsed.map((l) => l.voice))].join('+'), text: parsed.map((l) => l.text).join(' / '), es: parsed.map((l) => l.es).filter(Boolean).join(' / '), where, file });
  return parsed;
}

for (const u of course.units) {
  const file = unitFile(u.n);
  (u.days || []).forEach((d, i) => {
    if (!d || !d.grammar) return;
    const day = i + 1;
    const sid = `${lv}u${String(u.n).padStart(2, '0')}d${day}`;
    const at = `U${u.n} D${day}`;
    /* the examples of each grammar point (Teach): one clip each; an example with several speakers is lines */
    (d.grammar.points || []).forEach((p, pi) => {
      (p.examples || []).forEach((x, n) => {
        const key = x.clip || `${p.id}.x${n}`;
        const gn = norm(x.gn);
        const lines = gn.split('\n').map((s) => s.trim()).filter(Boolean);
        const spoken = lines.length > 1 && lines.every((s) => !!spokenBy(plain(s)));
        if (spoken) script(key, lines, `${at} · punto ${pi + 1}, ejemplo ${n + 1} (diálogo)`, file);
        else {
          const m = spokenBy(plain(gn));
          add({ key, voice: m ? voiceOfName(m[0]) : 'F', text: m ? m[1] : plain(gn), es: plain(x.es), lang: 'gn', where: `${at} · punto ${pi + 1}, ejemplo ${n + 1}`, file });
        }
      });
    });
    /* the words of the scene (Words, and Spell's dictation) */
    const w = d.words || {};
    (w.words || []).forEach((x, n) => add({ key: `${sid}.w.${x.id}`, voice: 'F', text: plain(x.gn), es: plain(x.es), lang: 'gn', where: `${at} · palabra ${n + 1} de la escena «${plain(w.es)}»`, file }));
    /* the sound step's minimal pairs: the two words of each pair, counted as Words counts them (the pairs it can show).
       Words plays one word of a pair, its target; the other word is listed too (a pair needs both voices if its words,
       and so its target, ever change) and marked "unused": no screen asks for its key today */
    ((w.sound && w.sound.pairs) || []).filter((p) => Array.isArray(p) && p.length >= 4 && p[0] && p[2]).forEach((p, n) => {
      const played = target(p);
      add({ key: `${sid}.s${n}a`, voice: 'F', text: plain(p[0]), es: plain(p[1]), lang: 'gn', where: `${at} · par ${n + 1}, palabra a (${plain(w.sound.focus)})`, file, ...(played === 0 ? {} : { unused: true }) });
      add({ key: `${sid}.s${n}b`, voice: 'F', text: plain(p[2]), es: plain(p[3]), lang: 'gn', where: `${at} · par ${n + 1}, palabra b (${plain(w.sound.focus)})`, file, ...(played === 1 ? {} : { unused: true }) });
    });
    /* the listening lesson: its script line by line, and the slower take of the Guarani lines */
    const sk = d.skill;
    if (sk && sk.kind === 'listening' && sk.item) {
      const key = sk.item.clip || sk.item.id;
      const lines = Array.isArray(sk.audio) && sk.audio.length ? sk.audio : sk.item.script || [];
      const parsed = script(key, lines, `${at} · escucha «${plain(sk.es)}»`, file, true);
      if (SLOW && parsed.length) {
        const keys = parsed.map((l, n) => {
          if (l.voice === 'N') return byText['N|' + sameText(l.text)] || `${key}.l${n}`;   /* the narrator's Spanish is not said again */
          const k = `${key}.l${n}.slow`;
          const r = add({ key: k, voice: l.voice, text: l.text, es: l.es, lang: 'gn', slow: true, where: `${at} · escucha «${plain(sk.es)}» · línea ${n + 1} de ${parsed.length}, versión lenta`, file });
          return r.same || k;
        });
        add({ key: `${key}.slow`, parts: keys, slow: true, voice: [...new Set(parsed.map((l) => l.voice))].join('+'), text: parsed.map((l) => l.text).join(' / '), es: '', where: `${at} · escucha «${plain(sk.es)}», versión lenta`, file });
      }
    }
  });
}
/* the placement check's listening items */
((X.placement && X.placement.items) || []).forEach((it, n) => {
  if (!it || !Array.isArray(it.audio) || !it.audio.length) return;
  script(it.clip || it.id, it.audio, `Ubicación · pregunta ${n + 1}`, 'gn-sound-pl.js', true);
});
/* the level exam's listening part, and its test tone */
const exam = X[`exam-${lv}`];
const xfile = `gn-sound-${lv}-x.js`;
if (exam && exam.parts && exam.parts.P2) {
  let n = 0;
  (exam.parts.P2.tasks || []).forEach((t) => (t.items || []).forEach((it) => {
    n++;
    if (Array.isArray(it.audio) && it.audio.length) script(it.id, it.audio, `Examen ${LEVEL} · escucha ${n}`, xfile, true);
  }));
  add({ key: 'c.check', tone: true, voice: '-', text: '(tono de prueba: lo hace make-sound.mjs)', es: '', where: `Examen ${LEVEL} · prueba de sonido antes de la escucha`, file: xfile });
}
/* the speaking game: the two words of each pair, and the signs */
if (LEVEL === 'A1' && X.speaking) {
  (X.speaking.pairs || []).forEach((p, k) => {
    if (!Array.isArray(p) || p.length < 4) return;
    add({ key: `p${k}.0`, voice: 'F', text: plain(p[0]), es: plain(p[1]), lang: 'gn', where: `Hablá · par ${k + 1}, palabra a (${p[4] || ''})`.replace(' ()', ''), file: 'gn-sound-sp.js' });
    add({ key: `p${k}.1`, voice: 'F', text: plain(p[2]), es: plain(p[3]), lang: 'gn', where: `Hablá · par ${k + 1}, palabra b (${p[4] || ''})`.replace(' ()', ''), file: 'gn-sound-sp.js' });
  });
  (X.speaking.phrases || []).forEach((p, i) => add({ key: `s${i}`, voice: 'F', text: plain(p.gn), es: plain(p.es), lang: 'gn', where: `Hablá · cartel ${i + 1}`, file: 'gn-sound-sp.js' }));
}
/* the week tests' listening questions: each item that has `audio` lines, under its own id (what the runner and the
   notebook's review ask the player for, and where the engine looks for it: the unit's file). They stand here, after
   everything else that is said at normal speed, and not inside the units' loop above, so that the rows listed before
   them keep their recordings and their order: only the slower takes and the idle words, which come last, move later.
   The question's number is its place among the unit's twenty */
for (const u of course.units) {
  (u.test || []).forEach((id, n) => {
    const it = typeof id === 'string' ? course.items[id] : id;
    if (!it || !Array.isArray(it.audio) || !it.audio.length) return;
    script(it.clip || it.id, it.audio, `U${u.n} · prueba de la semana · pregunta ${n + 1}`, unitFile(u.n), true);
  });
}
/* the slower takes come last in the recording order */
rows.filter((r) => r.slow && r.order).sort((a, b) => a.order - b.order).forEach((r) => { r.order = ++order; });
/* and after them the recordings no screen plays today: an unused key's own recording, unless a key in use shares it
   (a row in use whose "same" names it). Their place of use says so, for the speaker and the spreadsheet */
const shared = new Set(rows.filter((r) => r.same && !r.unused).map((r) => r.same));
const idle = rows.filter((r) => r.unused && r.order && !shared.has(r.key)).sort((a, b) => a.order - b.order);
idle.forEach((r) => { r.order = ++order; r.where += ' · hoy no suena: la lección reproduce la otra palabra del par'; });
const recorded = rows.filter((r) => r.order);
const slowN = recorded.filter((r) => r.slow).length;
const byVoice = {};
recorded.forEach((r) => { byVoice[r.voice] = (byVoice[r.voice] || 0) + 1; });

/* ---------- the files ---------- */
const OUT = path.join(ROOT, 'sound', LEVEL);
fs.mkdirSync(OUT, { recursive: true });
const files = [...new Set(rows.map((r) => r.file))];
const manifest = {
  level: LEVEL,
  made: new Date().toISOString().slice(0, 10),
  about: 'Every clip the course needs: key (what the screens ask gn-sound.js for), voice (F the woman, the main voice; M the man; N the narrator, in Spanish), text, es, lang, where, file (the unit file make-sound.mjs puts it in), order (the suggested recording order; none for a row with "same", said already under that key, for a row with "parts", put together from those keys, and for the tone; the slower takes come after the rest, and the recordings no screen plays today last of all), unused (true on a key no screen asks for today: of the two words of a sound pair the Words step plays one, always the same, and the other word is the unused one. It stays in the list, and is recorded, because a pair needs both voices if its words, and with them the word that plays, ever change; its recording comes last in the order unless a key in use shares it through "same"). Rights: the recordings a person makes of this list in the studio (docs/estudio) are released under CC BY 4.0, with the speaker credited (notes/G4-resources-licensing.md §6). The synthetic voice\'s clips are not: the list in their folder (sound/' + LEVEL + '/voz/manifest.json) says under what they are.',
  voices: { F: 'mujer, voz principal: palabras, ejemplos, pares y carteles', M: 'hombre: sus líneas de los diálogos', N: 'narrador en castellano: consignas y números de las opciones' },
  files,
  count: { rows: rows.length, toRecord: recorded.length, slow: slowN, byVoice, composed: rows.filter((r) => r.parts).length, same: rows.filter((r) => r.same).length, unused: rows.filter((r) => r.unused).length, toRecordUnused: idle.length },
  clips: rows,
};
/* the list keeps its date while nothing else in it changes: made again from the same course it is the same file, byte for
   byte, and so are the files made from it (sound/A1/voz/manifest.json, which tools/make-tts.py copies it into, with
   the last sentence of `about`, the rights, replaced by the synthetic clips' own) */
const listFile = path.join(OUT, 'manifest.json');
let unchanged = false;
if (fs.existsSync(listFile)) {
  try {
    const old = JSON.parse(fs.readFileSync(listFile, 'utf8'));
    if (old.made && JSON.stringify({ ...old, made: '' }) === JSON.stringify({ ...manifest, made: '' })) { manifest.made = old.made; unchanged = true; }
  } catch (e) { unchanged = false; }
}
fs.writeFileSync(listFile, JSON.stringify(manifest, null, 1) + '\n');
const cell = (v) => { const s = String(v == null ? '' : v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const csv = [['orden', 'clave', 'voz', 'texto', 'castellano', 'idioma', 'uso', 'archivo', 'igual_que', 'partes', 'sin_uso'].join(',')];
rows.forEach((r) => csv.push([r.order || '', r.key, r.voice, r.text, r.es, r.lang || '', r.where, r.file, r.same || '', r.parts ? r.parts.join(' ') : '', r.unused ? 'sí' : ''].map(cell).join(',')));
fs.writeFileSync(path.join(OUT, 'lista.csv'), '﻿' + csv.join('\n') + '\n');
console.log(`${LEVEL}: ${rows.length} rows; ${recorded.length} clips to record (${Object.entries(byVoice).map(([v, n]) => `${v} ${n}`).join(', ')}; ${slowN} of them slower takes; ${idle.length} of them, last in the order, for the ${manifest.count.unused} keys no screen plays today), ${manifest.count.same} said already, ${manifest.count.composed} put together from lines, 1 tone; files: ${files.join(', ')}`);
console.log(`written: ${path.relative(ROOT, listFile)}, ${path.relative(ROOT, path.join(OUT, 'lista.csv'))}${unchanged ? ` (the list is what it was on ${manifest.made}: nothing in it changed)` : ''}`);
