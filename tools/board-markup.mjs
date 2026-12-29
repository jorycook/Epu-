// The one reading of a board's markup (what stands inside <x-dc>) that the board tools share: tools/smoke-boards.mjs
// asks it which holes print text and under which lang, tools/lint-board.mjs asks it for two of its rules, and
// check/lang-bench.mjs tries it against Chromium and the app's runtime.
//
// What it follows. The markup is read once, to HTML's rules for the pieces a board may hold: text (a "<" that starts
// no tag is text; a numbered character reference is read as its character); start tags with their attributes (names
// without regard to case; a value in double quotes, in single quotes or bare; a ">" inside a quoted value belongs to
// the value; of an attribute written twice the first counts); end tags; comments, ended as HTML ends them ("-->",
// "--!>", and "<!-->" or "<!--->" at once); the text of <style> and <script>, which is no markup and prints nothing,
// and that of <textarea>, which is text whatever it holds. Text holes are found text node by text node, with the
// expression the app's runtime uses (epua-app/src/yk-runtime.js, compileText): a hole cut in two by a tag or a
// comment is no hole, and neither is one in an attribute's value, in a comment or in style or script text.
//
// What it does not follow, it reports. HTML's tree building has some hundred rules by which a browser ends an
// element nobody closed, or moves what it reads somewhere else (a block inside <p>, a heading in a heading, content
// straight in a table, an HTML tag inside <svg> …). This reading does not copy them: it knows a CLOSED LIST of element
// names (HTML and SVG, below), each with the one rule HTML has for its start tag, and holds every tag to be closed by
// its own end tag. Inside that list, and with every element closed, a browser builds the elements exactly as the tags
// nest; whatever is outside it (another name, a tag left open, a slash that closes nothing, a start tag at which a
// browser would end an open element) is reported in a sentence that names the tag, and the board fails. So the
// reading is never silently of another mind than the browser, and a tag a board comes to use costs one word in the
// list: check/lang-bench.mjs then draws that name in Chromium in every place the list allows and says whether the
// rule holds. (A copy of HTML's rules instead could be trusted only with a bench as large as the standard's own.)
// Reported too is what makes the text of the page another than the text written here: a NUL character, which a
// browser drops, and a character reference where the reading goes by the letters (in a lang, in a loop's name).
//
// Language. A text node's language is that of the nearest element above it that has a lang attribute, and it is
// Guarani by the browser's own notion, :lang(gn): the value, in lower case, is "gn", or "gn" and then subtags of one
// to eight letters or digits, each after a dash ("gn-PY"). The value is not trimmed, and a bare lang or lang="" is
// «no language» and still the nearest. The tags for which the app's runtime draws no element carry no language
// (NO_ELEMENT below: the mark is lost on the page, and tools/lint-board.mjs refuses a lang there). A lang that is a
// hole has the string a run gives it, and is not Guarani where the run gives none (nearestLang below).
//
// Values. What the app prints for the value a run gives a text hole is printedText below: a string as it is, the
// strings of a list one after the other, nothing for an object in a list.

const isSpace = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\f' || c === '\r';
const isLetter = (c) => c !== undefined && ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z'));
/* HTML lower-cases the ASCII letters of a name and no others */
const lower = (s) => s.replace(/[A-Z]/g, (c) => c.toLowerCase());
const words = (s) => s.trim().split(/\s+/);

/* The HTML elements a board may use, by what a browser does at the start tag (a new name is one word here):
   plain    nothing, but that the element opens (the format's own tags are plain elements to a browser);
   block    it first ends a <p> that is open;
   heading  the same, and it ends a heading that the new one stands directly in;
   item     it ends an open <li>, unless a list stands between the two;
   gloss    it ends an open <rt>, <rp>, <p> or <li> that it stands directly in, inside a <ruby>;
   single   it ends an open element of the same name (<a> in <a>, <button> in <button>);
   void     the element never holds anything and has no end tag;
   rule     void, and it first ends a <p> that is open;
   raw      what follows, up to the end tag, is text that is no markup, and none of it is printed;
   field    what follows, up to the end tag, is the field's text, whatever it holds;
   svg      it opens SVG: inside it the names of SVG below count, and a tag closed in itself holds nothing. */
const RULES = {
  plain: 'span label sub sup b strong i em u small ruby sc-if sc-for dc-import helmet sc-helmet',
  block: 'div p section nav header footer main article aside figure figcaption ul ol',
  heading: 'h1 h2 h3 h4 h5 h6',
  item: 'li',
  gloss: 'rt rp',
  single: 'a button',
  void: 'br img input wbr link meta',
  rule: 'hr',
  raw: 'style script',
  field: 'textarea',
  svg: 'svg',
};
export const HTML = {};
for (const [rule, names] of Object.entries(RULES)) for (const name of words(names)) HTML[name] = rule;
/* the SVG elements a board may use inside <svg> (lower case, as the reading compares names), and the format's two
   tags that draw no element; an SVG element that takes HTML in again (foreignObject, title, desc) is not among them */
export const SVG = new Set(words('svg g path circle ellipse rect line polygon polyline defs lineargradient radialgradient stop clippath mask use text tspan sc-if sc-for'));
/* the tags for which the app's runtime draws no element (yk-runtime.js: compileIf and compileFor give a Fragment,
   compileImport the imported board, compileElement nothing for the rest): a lang on one of them marks nothing */
export const NO_ELEMENT = new Set(words('sc-if sc-for dc-import helmet sc-helmet script style link meta'));
/* of those, the ones whose content the runtime does not draw either */
const HIDES = new Set(words('dc-import helmet sc-helmet'));
/* the HTML start tags at which a browser leaves <svg> (the standard's list, «in foreign content») */
const LEAVES_SVG = new Set(words('b big blockquote body br center code dd div dl dt em embed h1 h2 h3 h4 h5 h6 head hr i img li listing menu meta nobr ol p pre ruby s small span strong strike sub sup table tt u ul var'));
/* the elements HTML calls special (the standard's list): a browser's search for an open <li> stops at one of them,
   unless it is an address, a div or a p */
const SPECIAL = new Set(words('address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input keygen li link listing main marquee menu meta nav noembed noframes noscript object ol p param plaintext pre script search section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp'));
/* the elements whose end tag HTML lets a writer leave out, and those a browser ends by itself where a gloss starts */
const MAY_STAY_OPEN = new Set(words('p li rt rp dd dt option optgroup rb rtc td th tr thead tbody tfoot colgroup caption'));
const ENDED_BY_GLOSS = new Set(words('dd dt li optgroup option p rb rp rt'));

/* a numbered character reference is its character, and the four names that give a brace are braces: no other
   reference can make or unmake a hole (a reference inside a hole leaves it no dotted path, which is reported) */
const BRACE = { lbrace: '{', lcub: '{', rbrace: '}', rcub: '}' };
const decode = (s) => (s.indexOf('&') < 0 ? s : s.replace(/&(?:#(?:[xX]([0-9a-fA-F]+)|([0-9]+));?|(lbrace|lcub|rbrace|rcub);)/g, (m, hex, dec, name) => {
  if (name) return BRACE[name];
  const code = hex ? parseInt(hex, 16) : parseInt(dec, 10);
  return code > 0 && code <= 0x10FFFF && !(code >= 0xD800 && code <= 0xDFFF) ? String.fromCodePoint(code) : '\uFFFD';
}));

/* a hole's expression: a literal prints itself (or nothing), a dotted path is looked up, anything else is reported */
const PATH = /^[A-Za-z_$][\w$]*(?:\.[\w$]+)*$/;
const isLiteral = (e) => /^(?:true|false|null|undefined|-?\d+(?:\.\d+)?)$/.test(e) || (e.length >= 2 && (e[0] === '"' || e[0] === "'") && e[e.length - 1] === e[0]);
const literal = (e) => (e === 'true' ? true : e === 'false' ? false : e === 'null' ? null : e === 'undefined' ? undefined : e[0] === '"' || e[0] === "'" ? e.slice(1, -1) : Number(e));
const lookup = (vals, path) => { let v = vals; for (const k of path.split('.')) { if (v == null) return undefined; v = v[k]; } return v; };

/* One tag, from its "<" to its ">", by HTML's rules for a tag's inside; null when the markup ends before the tag does. */
function readTag(src, at) {
  const n = src.length;
  const end = src[at + 1] === '/';
  let j = at + (end ? 2 : 1);
  const nameAt = j;
  while (j < n && !isSpace(src[j]) && src[j] !== '/' && src[j] !== '>') j++;
  const written = src.slice(nameAt, j);
  const attrs = new Map();
  let slash = false;
  for (;;) {
    while (j < n && isSpace(src[j])) j++;
    if (j >= n) return null;
    if (src[j] === '>') { j++; break; }
    /* a slash closes the tag in itself only straight before ">"; anywhere else HTML passes over it */
    if (src[j] === '/') { if (src[j + 1] === '>') { slash = true; j += 2; break; } j++; continue; }
    const from = j;
    if (src[j] === '=') j++;
    while (j < n && !isSpace(src[j]) && src[j] !== '/' && src[j] !== '>' && src[j] !== '=') j++;
    const name = lower(src.slice(from, j));
    while (j < n && isSpace(src[j])) j++;
    let value = '';
    if (src[j] === '=') {
      j++;
      while (j < n && isSpace(src[j])) j++;
      if (j >= n) return null;
      const q = src[j];
      if (q === '"' || q === "'") {
        const close = src.indexOf(q, j + 1);
        if (close < 0) return null;
        value = src.slice(j + 1, close);
        j = close + 1;
      } else if (q !== '>') {
        const vAt = j;
        while (j < n && !isSpace(src[j]) && src[j] !== '>') j++;
        value = src.slice(vAt, j);
      }
    }
    if (!attrs.has(name)) attrs.set(name, value);
  }
  return { name: lower(written), written, end, attrs, slash, at, to: j };
}

/* Where a comment that starts at `from - 4` ends (the place after it), or -1 when it never does. */
function commentEnd(src, from) {
  if (src[from] === '>') return from + 1;
  if (src[from] === '-' && src[from + 1] === '>') return from + 2;
  const re = /--!?>/g;
  re.lastIndex = from;
  const m = re.exec(src);
  return m ? m.index + m[0].length : -1;
}

/* The reading. Gives:
   holes    every hole that stands in a text node and is a dotted path, in order: { path, at, own, drawn, langs }.
            own: its first name is the item of a <sc-for> round it (or $index), so no run of the board's logic gives
            its value. drawn: false inside a tag whose content the runtime does not draw. langs: the lang marks above
            it, the nearest first (see nearestLang).
   reports  what the reading cannot follow as a browser would: { at, kind, tag, text }, text a whole sentence.
   lost     the tags that carry a lang and for which no element is drawn: { at, tag }.
   `at` is a place in the markup (lineOf gives its line). After a report the reading goes on as the writer seems to
   have meant it, so that one slip gives one report; what it then holds of the holes is not to be relied on. */
export function readMarkup(src) {
  const n = src.length;
  const stack = [];
  const holes = [];
  const reports = [];
  const lost = [];
  const say = (at, kind, tag, text) => { reports.push({ at, kind, tag, text }); };
  const isOwn = (path) => { const first = path.split('.')[0]; return first === '$index' || stack.some((e) => e.as === first); };
  /* (a browser drops a NUL from a text, so that «{» NUL «{ a }}» is a hole on the page, and reads it elsewhere as
     another character) */
  if (src.indexOf('\0') >= 0) say(src.indexOf('\0'), 'nul', '', 'a NUL character (U+0000): a browser drops it from a text and reads it as another character elsewhere, so the text on the page is not the text written here');

  /* a lang as it is written on a tag: its text, and for a hole how a run gives its value (nearestLang) */
  const mark = (written, at, tag) => {
    const text = decode(written);
    if (/&[#A-Za-z0-9]/.test(text)) say(at, 'lang-reference', tag, `lang="${written}" on <${tag}> holds a character reference: the check reads a lang as its letters are written`);
    if (text.indexOf('{{') < 0) return { text };
    /* as the runtime reads an attribute's value (getter): one hole alone gives its own value, holes inside a string give a string */
    const whole = /^\s*\{\{([\s\S]+?)\}\}\s*$/.exec(text);
    const parts = whole ? ['', whole[1], ''] : text.split(/\{\{([\s\S]+?)\}\}/g);
    const exprs = parts.filter((p, k) => k & 1).map((e) => e.trim());
    if (!exprs.every((e) => isLiteral(e) || PATH.test(e))) {
      say(at, 'lang-hole', tag, `lang="${written}" on <${tag}>: the check follows a lang that is written out, or whose holes are dotted paths`);
      return { text, run: false };
    }
    return { text, run: !exprs.some((e) => !isLiteral(e) && isOwn(e)), whole: !!whole, parts };
  };

  const textNode = (raw, at) => {
    const up = stack[stack.length - 1];
    if (up && up.name === 'dc-import' && !up.told && raw.trim()) { up.told = true; say(at, 'import', up.written, `<${up.written}> holds text: the app's runtime draws the imported board only, not what stands inside the tag`); }
    if (raw.indexOf('{') < 0 && raw.indexOf('&') < 0) return;
    const text = decode(raw);
    if (text.indexOf('{{') < 0) return;
    const drawn = !stack.some((e) => e.hides);
    let langs = null;
    for (const m of text.matchAll(/\{\{([\s\S]+?)\}\}/g)) {
      const expr = m[1].trim();
      if (isLiteral(expr)) continue;
      const where = text === raw ? at + m.index : at;
      if (!PATH.test(expr)) {
        /* (also where nothing is drawn: a character reference inside it can make a dotted path of it on the page) */
        say(where, 'hole', m[0], `${m[0].replace(/\s+/g, ' ')} is no dotted path: the check does not look such a hole up (tools/lint-board.mjs refuses it)`);
        continue;
      }
      if (!langs) langs = stack.filter((e) => e.lang).map((e) => e.lang).reverse();
      holes.push({ path: expr, at: where, own: isOwn(expr), drawn, langs });
    }
  };

  /* is a <p> open that a block's start tag would end? (a <button> between the two keeps it open) */
  const pOpen = () => { for (let k = stack.length - 1; k >= 0; k--) { if (stack[k].name === 'p') return true; if (stack[k].name === 'button') return false; } return false; };

  /* the place after a raw element's text: its end tag is "</name" and then a space, a slash or ">" */
  const rawEnd = (name, from) => { const re = new RegExp('</' + name + '(?=[\\t\\n\\f\\r />])', 'gi'); re.lastIndex = from; const m = re.exec(src); return m ? m.index : -1; };

  /* a start tag; gives the place to read on from */
  const startTag = (t) => {
    const up = stack[stack.length - 1];
    const inSvg = !!(up && up.foreign);
    const w = t.written;
    if (up && up.name === 'dc-import' && !up.told) { up.told = true; say(t.at, 'import', up.written, `<${up.written}> holds <${w}>: the app's runtime draws the imported board only, not what stands inside the tag`); }
    if (t.attrs.has('xml:lang')) say(t.at, 'xml-lang', w, `xml:lang on <${w}>: the check reads lang only. The app's runtime writes xml:lang as an attribute that says nothing, and a browser that reads the markup itself takes it, inside <svg>, before lang: say the language with lang`);
    for (const name of t.attrs.keys()) {
      if (!/^[a-z_:][a-z0-9_:.-]*$/.test(name)) say(t.at, 'attr-name', w, `an attribute named ${name} on <${w}>: the app's runtime writes an attribute by its name, and a browser refuses a name that is not made of letters, digits, "-", "_", ":" and "." (it then draws nothing of the board)`);
    }
    if (!inSvg && t.attrs.has('text')) say(t.at, 'attr-text', w, `text="…" on <${w}>: where an element has a property of that name (a link has), the app's runtime sets it, and the attribute's value becomes the element's text: the check does not follow that`);
    let rule = 'svg';
    if (inSvg) {
      if (!SVG.has(t.name)) {
        if (LEAVES_SVG.has(t.name)) say(t.at, 'svg-html', w, `<${w}> inside <svg>: a browser ends the <svg> at this HTML tag, and what follows stands outside it`);
        else say(t.at, 'svg-unknown', w, `the check does not know <${w}> inside <svg>, so it cannot say what a browser builds at it (the names it knows there are listed in tools/board-markup.mjs: a new one is one word)`);
      }
    } else {
      rule = HTML[t.name];
      if (!rule) {
        say(t.at, 'unknown', w, `the check does not know <${w}>, so it cannot say what a browser builds at it (the tags it knows are listed in tools/board-markup.mjs, each with its rule: a new one is one word)`);
        rule = 'plain';
      }
      if ((rule === 'block' || rule === 'heading' || rule === 'item' || rule === 'rule') && pOpen()) say(t.at, 'ends-p', w, `<${w}> inside <p>: a browser ends the <p> at this tag, and what follows it stands outside the <p>`);
      if (rule === 'heading' && up && HTML[up.name] === 'heading') say(t.at, 'heading', w, `<${w}> directly inside <${up.written}>: a browser ends the <${up.written}> at this tag`);
      if (rule === 'item') {
        for (let k = stack.length - 1; k >= 0; k--) {
          const e = stack[k];
          if (e.name === 'li') { say(t.at, 'item', w, `<${w}> inside an open <${e.written}> with no list between the two: a browser ends the open <${e.written}> at this tag`); break; }
          if (SPECIAL.has(e.name) && e.name !== 'address' && e.name !== 'div' && e.name !== 'p') break;
        }
      }
      if (rule === 'gloss' && up && ENDED_BY_GLOSS.has(up.name) && stack.some((e) => e.name === 'ruby')) say(t.at, 'gloss', w, `<${w}> directly inside <${up.written}>, in a <ruby>: a browser ends the <${up.written}> at this tag`);
      if (rule === 'single' && stack.some((e) => e.name === t.name)) say(t.at, 'single', w, `<${w}> inside <${t.name}>: a browser ends the outer one at this tag`);
    }
    if (t.name === 'sc-for' && /&[#A-Za-z0-9]/.test(decode(t.attrs.get('as') || ''))) say(t.at, 'as-reference', w, `as="${t.attrs.get('as')}" on <${w}> holds a character reference: the check reads the name of a loop's item as its letters are written`);
    let lang = null;
    if (t.attrs.has('lang')) {
      lang = mark(t.attrs.get('lang'), t.at, w);
      if (NO_ELEMENT.has(t.name)) { lang.lost = true; lost.push({ at: t.at, tag: w }); }
    }
    const foreign = inSvg || rule === 'svg';
    /* (a void HTML tag met inside <svg> is reported above, and held to be what its writer meant) */
    const holdsNothing = HTML[t.name] === 'void' || HTML[t.name] === 'rule';
    if (t.slash && !foreign && !holdsNothing) {
      say(t.at, 'slash', w, `<${w} … />: the slash closes nothing on <${w}> (it does inside <svg>, and a tag that never holds anything, like <br>, needs none): a browser leaves the <${w}> open, and it takes in what follows`);
      return t.to;
    }
    if (t.slash || holdsNothing) return t.to;
    const entry = { name: t.name, written: w, at: t.at, foreign, as: t.name === 'sc-for' ? decode(t.attrs.get('as') || '') || 'item' : null, lang, hides: HIDES.has(t.name), told: false };
    if (!foreign && (rule === 'raw' || rule === 'field')) {
      const endAt = rawEnd(t.name, t.to);
      const inside = src.slice(t.to, endAt < 0 ? n : endAt);
      if (rule === 'raw' && t.name === 'script' && inside.indexOf('<!--') >= 0) say(t.at, 'script-comment', w, `"<!--" inside <${w}>: HTML then reads the script's end by rules of its own, which the check does not follow`);
      if (rule === 'field') { stack.push(entry); textNode(inside, t.to); stack.pop(); }
      const close = endAt < 0 ? null : readTag(src, endAt);
      if (!close) { say(t.at, 'open', w, `<${w}> is not closed: all that follows it is its text`); return n; }
      return close.to;
    }
    stack.push(entry);
    return t.to;
  };

  const notClosed = (e) => say(e.at, 'open', e.written, `<${e.written}> is not closed${MAY_STAY_OPEN.has(e.name) && !e.foreign ? ` (HTML lets the end tag of <${e.name}> be left out; the brief does not)` : ': a browser ends it where it sees fit'}`);

  const endTag = (t) => {
    let k = stack.length - 1;
    while (k >= 0 && stack[k].name !== t.name) k--;
    if (k < 0) { say(t.at, 'stray', t.written, `</${t.written}> closes nothing: no <${t.name}> is open there`); return; }
    for (let j = stack.length - 1; j > k; j--) notClosed(stack[j]);
    stack.length = k;
  };

  let i = 0;
  let textAt = 0;
  const endText = (upTo) => { if (upTo > textAt) textNode(src.slice(textAt, upTo), textAt); };
  while (i < n) {
    const lt = src.indexOf('<', i);
    if (lt < 0) break;
    const c = src[lt + 1];
    if (isLetter(c) || (c === '/' && isLetter(src[lt + 2]))) {
      const t = readTag(src, lt);
      endText(lt);
      if (!t) { say(lt, 'tag-open', '', `a tag that is never ended: ${src.slice(lt, lt + 40).replace(/\s+/g, ' ')} …`); i = textAt = n; break; }
      if (t.end) { endTag(t); i = textAt = t.to; } else i = textAt = startTag(t);
    } else if (src.startsWith('<!--', lt)) {
      endText(lt);
      const end = commentEnd(src, lt + 4);
      if (end < 0) say(lt, 'comment-open', '', 'a comment that is never ended: all that follows it is comment');
      i = textAt = end < 0 ? n : end;
    } else if (c === '!' || c === '?' || c === '/') {
      /* <!DOCTYPE …>, <![CDATA[, <!x, <?x, </3, </>: HTML makes a comment of it up to the next ">", or drops it */
      endText(lt);
      const gt = src.indexOf('>', lt);
      say(lt, 'not-markup', '', `${src.slice(lt, Math.min(lt + 24, gt < 0 ? n : gt + 1)).replace(/\s+/g, ' ')} is no tag and no comment: a browser makes a comment of it up to the next ">", or drops it`);
      i = textAt = gt < 0 ? n : gt + 1;
    } else i = lt + 1;
  }
  endText(n);
  for (let k = stack.length - 1; k >= 0; k--) notClosed(stack[k]);
  reports.sort((a, b) => a.at - b.at);
  return { holes, reports, lost };
}

/* The lang the page has for a text node under these marks (the nearest first), with the values a run gives the
   holes: a string (the nearest element's lang), undefined (no element above it has one), or null where the run cannot
   say: the check then holds the text for not Guarani. A mark on a tag that draws no element is passed over.
   The run cannot say where the nearest lang is a hole on a loop's own item (no run of the board's logic gives an
   item's value), and where it is one hole to which the run gives no string. What the page has then is no matter of
   the markup: for a value that is undefined Preact writes no lang at all when it first draws the element (the next
   lang above decides) and lang="" when the value was a string before; for null it writes lang="" on an HTML element
   and no lang inside <svg>. Holes inside a longer value («gn-{{ r }}») make a string as the runtime makes it. */
export function nearestLang(langs, vals) {
  for (const m of langs) {
    if (m.lost) continue;
    if (!('run' in m)) return m.text;
    if (!m.run) return null;
    const value = (e) => (isLiteral(e.trim()) ? literal(e.trim()) : lookup(vals, e.trim()));
    if (!m.whole) return m.parts.map((p, k) => { if (!(k & 1)) return p; const v = value(p); return v == null ? '' : v; }).join('');
    const v = value(m.parts[1]);
    return typeof v === 'string' ? v : null;
  }
  return undefined;
}
/* Guarani as a browser has it (Chromium's :lang(gn), tried value by value in check/lang-bench.mjs): "gn-" and
   "gn--PY" are not, and neither is a subtag of nine letters */
export const isGuarani = (lang) => typeof lang === 'string' && /^gn(?:-[a-z0-9]{1,8})*$/.test(lower(lang));
/* is this hole printed outside Guarani, in a run that gives these values? */
export const outsideGuarani = (hole, vals) => !isGuarani(nearestLang(hole.langs, vals));
/* What the check answers for a piece of markup, with the values a run gives its holes: `report`, what it cannot
   follow (each a kind and the tag), and `holes`, for every hole that prints text whether it is printed «outside»
   Guarani somewhere or «inside» it everywhere. A hole that is in neither is printed nowhere. Where `report` is not
   empty the board fails, and `holes` is only what the reading held as it went on. `unsaid` names the holes that are
   «outside» for no other reason than that the run cannot say their lang (nearestLang). */
export function verdict(markup, vals) {
  const read = readMarkup(markup);
  const holes = {};
  const said = {};
  for (const h of read.holes) {
    if (!h.drawn || h.own) continue;
    const lang = nearestLang(h.langs, vals);
    if (isGuarani(lang)) { if (!(h.path in holes)) holes[h.path] = 'inside'; continue; }
    holes[h.path] = 'outside';
    if (lang !== null) said[h.path] = true;
  }
  return { report: read.reports.map((r) => r.kind + (r.tag ? ' <' + r.tag + '>' : '')), holes, unsaid: Object.keys(holes).filter((k) => holes[k] === 'outside' && !said[k]), read };
}
/* the line of a place in a text (1 for its first line) */
export const lineOf = (text, at) => text.slice(0, at).split('\n').length;

/* The text the app prints for the value a run gives a text hole (yk-runtime.js, compileText, and Preact for what
   that hands it as it is): nothing for undefined, null, true and false; for a list its strings and numbers one after
   the other with nothing between them, those of a list inside it too, and nothing for whatever else it holds (an
   object, as the pieces of gnCourse.mixed are, prints nothing); for every other value what String() makes of it.
   An element built in script (a vnode), alone or in a list, is not followed: every string it holds is taken to be
   printed, each on a line of its own, so that the check errs to the loud side. check/lang-bench.mjs tries this
   against the page, value by value. (The function stands alone, so that it can be handed to a page as it is.) */
export function printedText(value) {
  const isVNode = (v) => v != null && typeof v === 'object' && v.constructor === undefined && 'props' in v && 'type' in v;
  const strings = (v, depth) => {
    if (typeof v === 'string' || typeof v === 'number' || typeof v === 'bigint') return String(v) + '\n';
    if (v == null || typeof v !== 'object' || depth > 12) return '';
    return (Array.isArray(v) ? v : Object.keys(isVNode(v) ? v.props || {} : v).map((k) => (isVNode(v) ? v.props : v)[k])).map((x) => strings(x, depth + 1)).join('');
  };
  const child = (v) => {
    if (v == null || typeof v === 'boolean' || typeof v === 'function') return '';
    if (typeof v === 'string' || typeof v === 'number' || typeof v === 'bigint' || v.constructor === String) return String(v);
    if (Array.isArray(v)) return v.map(child).join('');
    return isVNode(v) ? '\n' + strings(v, 0) : '';
  };
  if (value === undefined || value === null || typeof value === 'boolean') return '';
  if (Array.isArray(value) || isVNode(value)) return child(value);
  try { return String(value); } catch (e) { return ''; }
}

/* ---------- the reading held to the page ----------
   check/lang-bench.mjs draws a form (a piece of markup, with values for its holes) in Chromium and gives what it saw:
     chromium  the holes of the elements Chromium builds from the markup, in order: [path, the nearest lang above it as
               it is written or null, and «own» for a loop's own hole, «not drawn» for one the runtime does not draw];
     app       the places at which the app's runtime printed each hole's value: [path, the nearest lang above it or
               null, what the page's own :lang(gn) says of the place].
   This gives what the reading answers for the form (`expect`: «report», with `why`, or every hole that prints text as
   «inside» or «outside»), and in `faults` every one of these four rules that the answer breaks:
   1. The reading is never of another mind than the page: either it reports the form as markup it cannot follow, or it
      answers every hole as the browser has it on the page the app draws. One answer may differ, and only to the loud
      side (`cannot_say`): «outside» where the nearest lang is a hole and the run cannot say its value (nearestLang).
      The page shows a hole by the mark its value holds («V:» and the hole's path, then «;»), so the answers compared
      are those of the holes whose value prints that mark, by printedText: a value of which the check holds that it
      prints nothing must print nothing on the page, and one that it holds to be printed must be there.
   2. A form marked `follow` (valid markup of the kind the boards use) is not reported.
   3. Where it does not report, the reading holds the elements as Chromium builds them: the same holes in the same
      order, each under the same nearest lang.
   4. Where it does not report, its notion of Guarani is the browser's: the page's :lang(gn) says the same of every
      place as isGuarani says of the nearest lang. (Not everywhere is the nearest lang the browser's language: on an
      element of MathML, Chromium's :lang() takes no lang at all. Such tags are not in the lists, and are reported.)
   check/lang-bench.json keeps the forms with what was seen and what was answered, and tools/smoke-boards.mjs holds
   the reading to it with this same function, without a browser. */
/* the holes of a reading, written as check/lang-bench.mjs writes those of Chromium's elements */
export const holesAsSeen = (read) => read.holes.map((h) => { const note = [h.own ? 'own' : '', h.drawn ? '' : 'not drawn'].filter(Boolean).join(', '); const lang = h.langs.length ? h.langs[0].text : null; return note ? [h.path, lang, note] : [h.path, lang]; });
export function heldToThePage(form, defaults) {
  const vals = Object.assign({}, defaults, form.vals || {});
  const v = verdict(form.markup, vals);
  const reported = v.report.length > 0;
  const sorted = (o) => { const out = {}; Object.keys(o).sort().forEach((k) => { out[k] = o[k]; }); return out; };
  const show = (o) => (Object.keys(o).length ? Object.keys(o).map((k) => k + ' ' + o[k]).join(', ') : 'no hole printed');
  const tool = sorted(v.holes);
  const page = {};
  for (const [path, , gn] of form.app) { if (!gn) page[path] = 'outside'; else if (!(path in page)) page[path] = 'inside'; }
  const marked = (k) => printedText(lookup(vals, k)).includes('V:' + k + ';');
  const differs = [...new Set([...Object.keys(tool), ...Object.keys(page)])].sort().filter((k) => (marked(k) ? tool[k] : undefined) !== page[k]);
  const cannotSay = differs.filter((k) => tool[k] === 'outside' && page[k] === 'inside' && v.unsaid.includes(k));
  const faults = [];
  if (!reported && differs.length > cannotSay.length) faults.push(`rule 1: the reading answers «${show(tool)}»${Object.keys(tool).some((k) => !marked(k)) ? ' (and holds that the value of ' + Object.keys(tool).filter((k) => !marked(k)).join(', ') + ' prints no mark)' : ''}, on the page the app draws it is «${show(sorted(page))}», and nothing is reported`);
  if (form.follow && reported) faults.push(`rule 2: a form the check must follow is reported (${v.report.join('; ')})`);
  const mine = holesAsSeen(v.read);
  if (!reported && JSON.stringify(mine) !== JSON.stringify(form.chromium)) faults.push(`rule 3: the reading holds ${JSON.stringify(mine)}, Chromium builds ${JSON.stringify(form.chromium)}`);
  const odd = form.app.filter(([, lang, gn]) => isGuarani(lang) !== gn);
  if (!reported && odd.length) faults.push(`rule 4: the page's :lang(gn) says otherwise than the check of ${odd.map(([path, lang]) => path + ' under lang=' + JSON.stringify(lang)).join(', ')}`);
  const out = { expect: reported ? 'report' : tool, faults, asWritten: differs.length === cannotSay.length };
  if (reported) out.why = v.report;
  if (!reported && cannotSay.length) out.cannot_say = cannotSay;
  return out;
}
