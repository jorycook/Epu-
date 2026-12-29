// The forms the reading of a board's markup (tools/board-markup.mjs) is tried with, and what each is for. This file
// holds the forms only: what Chromium makes of each, what the app's runtime draws and what the check must answer are
// drawn by check/lang-bench.mjs and kept in check/lang-bench.json, never typed here.
//
// A form is a piece of markup as it could stand inside a board's <x-dc>. Its text holes are a, b, c, d unless it says
// otherwise (`vals`, the values a run gives its holes): x is a true condition, xs a list of two items, lg a hole that
// gives "gn", col a colour. A hole's value is a mark that names the hole («V:a;»), so that the page can be asked where
// each one was printed.
//   kind    valid: HTML a browser reads with no error (an end tag that HTML lets a writer leave out is valid HTML);
//           slip: an error a writer makes and a browser repairs; hostile: nobody writes it by mistake.
//   follow  the check must follow this form, hole by hole, and may not refuse it: valid markup of the kind the boards
//           use. Every other form it may answer or report, but it may never answer otherwise than the app draws.
//   group   (the forms added with the bench) the kind of the checker's report that the form belongs to, T1 to T16, a
//           fault and its valid twin («twin») under the same; «list» for the names the check's lists hold or do not;
//           «value» for what the app prints for a value that is no string (a list's strings one after the other,
//           nothing for an object in a list), where the hole stands plainly. T10 was no piece of markup but the state
//           of the boards (the line that names a day is drawn through a loop's own holes, which the static check
//           leaves out, so that nothing it said of the boards depended on its reading): the form under T10 shows that
//           line, and the pages themselves are checked by part M of check/flows-test.js.
const IF = 'value="{{ x }}" hint-placeholder-val="{{ true }}"';
const FOR = 'list="{{ xs }}" as="it" hint-placeholder-count="2"';

/* ---------- the 150 forms of the independent check of the tool, as its checker wrote them ---------- */
const CHECKER = [
  // ---- the commit's own claims (1 to 5)
  ['c1-nearest', 'claims', 'valid', '<div lang="gn">{{ a }}<span lang="es">{{ b }}</span>{{ c }}</div>{{ d }}'],
  ['c1-lang-is-hole', 'claims', 'valid', '<div lang="gn">{{ a }}<span lang="{{ lg }}">{{ b }}</span></div>'],
  ['c2-own-name-inside', 'claims', 'valid', '<div lang="gn"><div>{{ a }}</div>{{ b }}</div><p>{{ c }}</p>'],
  ['c3-void-inside-gn', 'claims', 'valid', '<div lang="gn"><input lang="es"><br><img src="x.png" alt="">{{ a }}</div>{{ b }}'],
  ['c3-void-with-gn', 'claims', 'valid', '<input lang="gn">{{ a }}<br lang="gn">{{ b }}'],
  ['c3-void-with-slash', 'claims', 'valid', '<div lang="gn"><br /><input type="text" /><img src="x.png" alt="" />{{ a }}</div>{{ b }}'],
  ['c3-svg-self-closed', 'claims', 'valid', '<svg lang="gn" viewBox="0 0 10 10"><path d="M0 0h1" /><text>{{ a }}</text></svg>{{ b }}<svg viewBox="0 0 1 1"><g lang="gn" /><text>{{ c }}</text></svg>'],
  ['c4-comment', 'claims', 'valid', '<!-- <div lang="gn"> -->{{ a }}<div lang="gn"><!-- </div> -->{{ b }}</div>{{ c }}'],
  ['c5-left-open', 'claims', 'slip', '<div lang="gn"><span>{{ a }}</div>{{ b }}'],
  ['c5-end-too-many', 'claims', 'slip', '<div lang="gn">{{ a }}</div></div>{{ b }}'],
  // ---- implied end tags
  ['p-in-p-left-open', 'implied', 'slip', '<p lang="gn">mba\'e<p>{{ a }}</p>{{ b }}'],
  ['p-in-p-both-closed', 'implied', 'slip', '<p lang="gn">mba\'e<p>{{ a }}</p></p>{{ b }}'],
  ['div-in-p', 'implied', 'slip', '<p lang="gn">{{ a }}<div>{{ b }}</div>{{ c }}</p>{{ d }}'],
  ['ul-in-p', 'implied', 'slip', '<p lang="gn">{{ a }}<ul><li>{{ b }}</li></ul>{{ c }}</p>{{ d }}'],
  ['div-in-span-in-p', 'implied', 'slip', '<p><span lang="gn">{{ a }}<div>{{ b }}</div>{{ c }}</span></p>{{ d }}'],
  ['div-in-strong-in-p', 'implied', 'slip', '<p><strong lang="gn">{{ a }}<div>{{ b }}</div>{{ c }}</strong></p>{{ d }}'],
  ['figure-in-p', 'implied', 'slip', '<p lang="gn">{{ a }}<figure><figcaption>{{ b }}</figcaption></figure>{{ c }}</p>'],
  ['h2-in-p', 'implied', 'slip', '<p lang="gn">{{ a }}<h2>{{ b }}</h2>{{ c }}</p>'],
  ['li-after-li', 'implied', 'valid', '<ul><li lang="gn">{{ a }}<li>{{ b }}</ul>{{ c }}'],
  ['li-closed (control)', 'implied', 'valid', '<ul><li lang="gn">{{ a }}</li><li>{{ b }}</li></ul>{{ c }}'],
  ['td-after-td', 'implied', 'valid', '<table><tr><td lang="gn">{{ a }}<td>{{ b }}</table>{{ c }}'],
  ['option-after-option', 'implied', 'valid', '<select><option lang="gn">{{ a }}<option>{{ b }}</select>{{ c }}'],
  ['dd-after-dt', 'implied', 'valid', '<dl><dt lang="gn">{{ a }}<dd>{{ b }}</dl>{{ c }}'],
  ['rt-left-open', 'implied', 'valid', '<ruby lang="gn">{{ a }}<rt lang="es">{{ b }}</ruby>{{ c }}'],
  ['p-left-open-in-div', 'implied', 'valid', '<div lang="gn"><p>{{ a }}</div>{{ b }}'],
  ['h2-in-h1', 'implied', 'slip', '<h1 lang="gn">{{ a }}<h2>{{ b }}</h2>{{ c }}</h1>{{ d }}'],
  ['a-in-a', 'implied', 'slip', '<a href="#" lang="gn">{{ a }}<a href="#">{{ b }}</a>{{ c }}</a>{{ d }}'],
  ['button-in-button', 'implied', 'slip', '<button lang="gn">{{ a }}<button>{{ b }}</button>{{ c }}</button>{{ d }}'],
  ['button-in-a (the brief names it)', 'implied', 'slip', '<a href="#" lang="gn">{{ a }}<button>{{ b }}</button>{{ c }}</a>{{ d }}'],
  ['form-in-form', 'implied', 'hostile', '<form lang="gn">{{ a }}<form>{{ b }}</form>{{ c }}</form>{{ d }}'],
  ['text-in-table', 'implied', 'slip', '<table lang="gn">{{ a }}<tr><td>{{ b }}</td></tr></table>{{ c }}'],
  ['div-in-table', 'implied', 'slip', '<table lang="gn"><tr><td>x</td></tr><div>{{ a }}</div></table>{{ b }}'],
  ['tr-at-the-top', 'implied', 'slip', '<tr lang="gn"><td>{{ a }}</td></tr>{{ b }}'],
  ['body-tag', 'implied', 'hostile', '<body lang="gn">{{ a }}</body>{{ b }}'],
  // ---- end tags with no start tag
  ['stray-span-end', 'stray', 'slip', '<div lang="gn">{{ a }}</span>{{ b }}</div>{{ c }}'],
  ['stray-p-end', 'stray', 'slip', '<div lang="gn">{{ a }}</p>{{ b }}</div>{{ c }}'],
  ['stray-br-end', 'stray', 'slip', '<div lang="gn">{{ a }}</br>{{ b }}</div>{{ c }}'],
  ['stray-end-first', 'stray', 'slip', '</div><div lang="gn">{{ a }}</div>{{ b }}'],
  ['void-with-end-tag', 'stray', 'slip', '<div lang="gn"><input></input>{{ a }}</div>{{ b }}'],
  ['end-tag-pops-two', 'stray', 'slip', '<section lang="gn"><div><span>{{ a }}</div>{{ b }}</span>{{ c }}</section>{{ d }}'],
  ['b-i-crossed', 'stray', 'slip', '<b lang="gn">{{ a }}<i>{{ b }}</b>{{ c }}</i>{{ d }}'],
  // ---- attributes
  ['gt-in-value-before-lang-gn', 'attributes', 'valid', '<div title="a > b" lang="gn">{{ a }}</div>{{ b }}'],
  ['gt-in-value-before-lang-es', 'attributes', 'valid', '<div lang="gn">{{ a }}<span title="a > b" lang="es">{{ b }}</span>{{ c }}</div>'],
  ['gt-in-value-after-lang', 'attributes', 'valid', '<div lang="gn">{{ a }}<span lang="es" title="a > b">{{ b }}</span>{{ c }}</div>'],
  ['arrow-in-aria-label-before-lang-es', 'attributes', 'valid', '<div lang="gn">{{ a }}<button aria-label="A1 -> A2" lang="es">{{ b }}</button>{{ c }}</div>'],
  ['lt-tag-in-value-before-lang-es', 'attributes', 'valid', '<div lang="gn">{{ a }}<span title="<b>" lang="es">{{ b }}</span>{{ c }}</div>'],
  ['end-tag-in-value', 'attributes', 'valid', '<div lang="gn"><span title="</div>">{{ a }}</span></div>{{ b }}'],
  ['slash-gt-in-value', 'attributes', 'valid', '<div lang="gn"><span lang="es" title="1/2 />">{{ a }}</span></div>{{ b }}'],
  ['value-holds-lang-gn', 'attributes', 'hostile', '<div title="say lang=gn here">{{ a }}</div><div data-note=\'x lang="gn"\'>{{ b }}</div>'],
  ['value-holds-lang-es', 'attributes', 'hostile', '<div lang="gn"><span title="en lang=es">{{ a }}</span></div>'],
  ['upper-case-gn', 'attributes', 'slip', '<DIV LANG="gn">{{ a }}</DIV>{{ b }}'],
  ['upper-case-es-in-gn', 'attributes', 'slip', '<div lang="gn">{{ a }}<SPAN LANG="es">{{ b }}</SPAN></div>'],
  ['capital-Lang-es-in-gn', 'attributes', 'slip', '<div lang="gn"><span Lang="es">{{ a }}</span></div>'],
  ['upper-case-tags-only', 'attributes', 'slip', '<DIV lang="gn"><Span lang="es">{{ a }}</SPAN>{{ b }}</div>{{ c }}'],
  ['single-quotes', 'attributes', 'valid', "<div lang='gn'>{{ a }}</div>{{ b }}"],
  ['no-quotes', 'attributes', 'valid', '<div lang=gn>{{ a }}</div>{{ b }}'],
  ['spaces-round-equals', 'attributes', 'valid', '<div lang = "gn" >{{ a }}</div>{{ b }}'],
  ['newlines-in-tag', 'attributes', 'valid', '<div\n  lang="gn"\n>{{ a }}</div\n>{{ b }}'],
  ['lang-GN', 'attributes', 'valid', '<div lang="GN">{{ a }}</div>'],
  ['lang-gn-PY', 'attributes', 'valid', '<div lang="gn-PY">{{ a }}</div>'],
  ['lang-empty-in-gn', 'attributes', 'valid', '<div lang="gn">{{ a }}<span lang="">{{ b }}</span></div>'],
  ['lang-with-spaces', 'attributes', 'slip', '<div lang=" gn ">{{ a }}</div><div lang="gn ">{{ b }}</div>'],
  ['lang-with-no-value-in-gn', 'attributes', 'slip', '<div lang>{{ a }}</div><div lang="gn"><span lang>{{ b }}</span></div>'],
  ['xml-lang-in-html', 'attributes', 'slip', '<div xml:lang="gn">{{ a }}</div><div lang="gn"><span xml:lang="es">{{ b }}</span></div>'],
  ['xml-lang-in-svg', 'attributes', 'valid', '<svg viewBox="0 0 1 1"><text xml:lang="gn">{{ a }}</text></svg><svg lang="gn" viewBox="0 0 1 1"><text xml:lang="es">{{ b }}</text></svg>'],
  ['no-space-before-lang-es', 'attributes', 'slip', '<div lang="gn">{{ a }}<span class="x"lang="es">{{ b }}</span></div>'],
  ['no-space-before-lang-gn', 'attributes', 'slip', '<span class="x"lang="gn">{{ a }}</span>'],
  ['slash-before-lang-es', 'attributes', 'hostile', '<div lang="gn">{{ a }}<span class="x"/lang="es">{{ b }}</span></div>'],
  ['lang-twice', 'attributes', 'slip', '<div lang="es" lang="gn">{{ a }}</div><div lang="gn" lang="es">{{ b }}</div>'],
  ['unquoted-with-quote-in-it', 'attributes', 'hostile', '<div lang=gn"x>{{ a }}</div>'],
  ['lang-by-entity', 'attributes', 'hostile', '<div lang="g&#110;">{{ a }}</div><div lang="gn"><span lang="&#101;s">{{ b }}</span></div>'],
  ['data-lang-hreflang', 'attributes', 'valid', '<div data-lang="gn" hreflang="gn">{{ a }}</div>'],
  ['lang-after-hole-in-style', 'attributes', 'valid', '<div style="color: {{ col }}" lang="gn">{{ a }}</div>{{ b }}'],
  ['hole-in-value-after-gt', 'attributes', 'valid', '<div lang="gn" title="a > {{ a }}">x</div>'],
  // ---- comments, bogus comments, CDATA
  ['comment-closed-at-once', 'comments', 'hostile', '<!--><div lang="es">{{ a }}</div><!-- x -->{{ b }}'],
  ['comment-closed-by-bang', 'comments', 'hostile', '<!-- a --!><p>{{ a }}</p><!-- b -->{{ b }}'],
  ['comment-three-dashes', 'comments', 'hostile', '<!---><p>{{ a }}</p><!-- b -->{{ b }}'],
  ['comment-never-ends', 'comments', 'slip', '<div lang="gn">{{ a }}</div><!-- nota <div>{{ b }}</div>{{ c }}'],
  ['comment-with-gt-then-hole', 'comments', 'valid', '<!-- a > {{ a }} -->{{ b }}'],
  ['comment-in-comment', 'comments', 'slip', '<!-- x <!-- y --> {{ a }} -->{{ b }}'],
  ['processing-instruction', 'comments', 'hostile', '<?php echo \'<div lang="gn">\'; ?>{{ a }}<? \'</div>\' ?>{{ b }}'],
  ['doctype-inside', 'comments', 'hostile', '<!DOCTYPE html><div lang="gn">{{ a }}</div>{{ b }}'],
  ['cdata-in-html', 'comments', 'hostile', '<![CDATA[<div lang="gn">]]>{{ a }}<![CDATA[</div>]]>{{ b }}'],
  ['cdata-in-svg-holds-tags', 'comments', 'hostile', '<svg viewBox="0 0 1 1"><text lang="es"><![CDATA[<tspan lang="gn">]]>{{ a }}<![CDATA[</tspan>]]></text></svg>'],
  ['cdata-in-svg-holds-end-tag', 'comments', 'hostile', '<svg viewBox="0 0 1 1"><text lang="gn"><![CDATA[a </text> b]]>{{ a }}</text></svg>{{ b }}'],
  ['comment-start-in-value', 'comments', 'hostile', '<div title="<!--" lang="es">{{ a }}</div><div title="-->">{{ b }}</div>'],
  ['comment-start-in-style', 'comments', 'hostile', '<style>/* <!-- */</style>{{ a }}<style>/* --> */</style>{{ b }}'],
  // ---- svg and math
  ['html-tag-inside-svg', 'svg-math', 'slip', '<svg lang="gn" viewBox="0 0 1 1"><text>{{ a }}</text><span>{{ b }}</span></svg>{{ c }}'],
  ['div-inside-svg', 'svg-math', 'slip', '<svg lang="gn" viewBox="0 0 1 1"><div>{{ a }}</div></svg>{{ b }}'],
  ['foreignObject', 'svg-math', 'valid', '<svg lang="gn" viewBox="0 0 1 1"><foreignObject width="10" height="10"><div>{{ a }}</div></foreignObject></svg>{{ b }}'],
  ['foreignObject-self-closed-div', 'svg-math', 'slip', '<svg lang="gn" viewBox="0 0 1 1"><foreignObject><div lang="es" />{{ a }}</foreignObject></svg>'],
  ['tspan-self-closed', 'svg-math', 'valid', '<svg viewBox="0 0 1 1"><text lang="gn">{{ a }}<tspan lang="es" />{{ b }}</text></svg>{{ c }}'],
  ['path-not-closed', 'svg-math', 'slip', '<svg viewBox="0 0 1 1" lang="gn"><path d="M0 0"><text>{{ a }}</text></svg>{{ b }}'],
  ['shape-outside-svg-self-closed', 'svg-math', 'slip', '<div lang="gn">{{ a }}<circle lang="es" r="1" />{{ b }}</div>{{ c }}'],
  ['svg-root-self-closed', 'svg-math', 'valid', '<svg lang="gn" />{{ a }}'],
  ['svg-title-desc', 'svg-math', 'valid', '<svg viewBox="0 0 1 1" lang="gn"><title>{{ a }}</title><desc><p>{{ b }}</p></desc></svg>{{ c }}'],
  ['svg-lower-case-foreignobject', 'svg-math', 'slip', '<svg viewBox="0 0 1 1"><foreignobject lang="gn"><p>{{ a }}</p></foreignobject></svg>{{ b }}'],
  ['math', 'svg-math', 'valid', '<math lang="gn"><mi>{{ a }}</mi><mspace width="1em" /><mtext>{{ b }}</mtext></math>{{ c }}'],
  ['math-self-closed-with-lang', 'svg-math', 'valid', '<math><mrow lang="gn" /><mi>{{ a }}</mi></math>'],
  ['div-inside-math', 'svg-math', 'slip', '<math lang="gn"><mi>{{ a }}</mi><div>{{ b }}</div></math>{{ c }}'],
  // ---- a tag closed in itself that is no void element
  ['self-closed-div-gn', 'self-closed', 'slip', '<div lang="gn" />{{ a }}'],
  ['self-closed-p-gn', 'self-closed', 'slip', '<p lang="gn" />{{ a }}'],
  ['self-closed-span-es-in-gn', 'self-closed', 'slip', '<div lang="gn">{{ a }}<span lang="es" />{{ b }}</div>{{ c }}'],
  ['self-closed-rule-in-gn', 'self-closed', 'slip', '<div lang="gn">{{ a }}<div class="rule" />{{ b }}</div>{{ c }}'],
  ['self-closed-rule-in-es-in-gn', 'self-closed', 'slip', '<div lang="gn">{{ a }}<div lang="es">nota<div class="rule" /></div>{{ b }}</div>{{ c }}'],
  ['self-closed-span-in-es-in-gn', 'self-closed', 'slip', '<p lang="gn">{{ a }}<span lang="es">nota <span class="dot" /></span>{{ b }}</p>{{ c }}'],
  // ---- template, script, style, elements whose content is text
  ['template-gn', 'text-content', 'valid', '<template lang="gn">{{ a }}</template>{{ b }}'],
  ['template-inside-gn', 'text-content', 'valid', '<div lang="gn"><template>{{ a }}</template>{{ b }}</div>'],
  ['script-with-lt', 'text-content', 'valid', '<script>if (a<b && c>d) { x = 1; }</script><div lang="gn">{{ a }}</div>{{ b }}'],
  ['script-with-hole', 'text-content', 'valid', '<script>var s = "{{ a }}";</script>{{ b }}'],
  ['style-with-lt', 'text-content', 'valid', '<style>@media (400px<width) { .a>.b { color: red } }</style><div lang="gn">{{ a }}</div>{{ b }}'],
  ['style-with-hole', 'text-content', 'valid', '<style>.x::after { content: "{{ a }}" }</style>{{ b }}'],
  ['style-comment-holds-tags', 'text-content', 'valid', '<style>/* <div lang="gn"> */</style>{{ a }}<style>/* </div> */</style>{{ b }}'],
  ['textarea-holds-tags', 'text-content', 'slip', '<textarea lang="es"><span lang="gn">{{ a }}</span></textarea>{{ b }}'],
  ['textarea-gn', 'text-content', 'valid', '<textarea lang="gn">{{ a }}</textarea>{{ b }}'],
  ['title-holds-tags', 'text-content', 'hostile', '<title><span lang="gn">{{ a }}</span></title>'],
  ['xmp', 'text-content', 'hostile', '<xmp><div lang="gn">{{ a }}</div></xmp>{{ b }}'],
  ['plaintext', 'text-content', 'hostile', '<div lang="gn">{{ a }}<plaintext>{{ b }}</div>{{ c }}'],
  ['noscript', 'text-content', 'hostile', '<noscript><div lang="gn">{{ a }}</div></noscript>{{ b }}'],
  ['span-in-select', 'text-content', 'hostile', '<select lang="es"><span lang="gn">{{ a }}</span></select>'],
  // ---- the format's own tags
  ['lang-on-sc-if', 'custom', 'slip', `<sc-if ${IF} lang="gn">{{ a }}</sc-if>{{ b }}`],
  ['lang-on-sc-for', 'custom', 'slip', `<sc-for ${FOR} lang="gn"><span>{{ it.t }}</span>{{ a }}</sc-for>{{ b }}`],
  ['lang-es-on-sc-if-in-gn', 'custom', 'slip', `<div lang="gn"><sc-if ${IF} lang="es">{{ a }}</sc-if></div>`],
  ['sc-if-self-closed', 'custom', 'slip', `<div lang="gn">{{ a }}<sc-if ${IF} />{{ b }}</div>{{ c }}`],
  ['sc-if-self-closed-in-es-in-gn', 'custom', 'slip', `<div lang="gn">{{ a }}<sc-if ${IF}><sc-if ${IF} lang="es" /></sc-if>{{ b }}</div>`],
  ['sc-for-self-closed', 'custom', 'slip', `<div lang="gn">{{ a }}<sc-for ${FOR} />{{ b }}</div>{{ c }}`],
  ['dc-import-self-closed', 'custom', 'slip', '<div lang="gn">{{ a }}<dc-import name="Zz" hint-size="10px,10px" />{{ b }}</div>{{ c }}'],
  ['dc-import-with-text', 'custom', 'slip', '<dc-import name="Zz" hint-size="10px,10px">{{ a }}</dc-import>{{ b }}'],
  ['sc-if-left-open', 'custom', 'slip', `<div lang="gn"><sc-if ${IF}>{{ a }}</div>{{ b }}`],
  ['helmet', 'custom', 'valid', '<helmet><style>.a > .b { color: red }</style></helmet><div lang="gn">{{ a }}</div>{{ b }}'],
  // ---- a hole cut by markup
  ['hole-cut-by-tags', 'holes', 'slip', '<div>{{ a<b>.t</b> }}</div>{{ <i>b</i> }}'],
  ['hole-cut-by-comment', 'holes', 'slip', '<div>{{ a<!-- x --> }}</div>'],
  ['hole-cut-by-stray-end-tag', 'holes', 'slip', '<div>{{ a</span>.t }}</div>'],
  ['hole-by-entities', 'holes', 'hostile', '<div>{{ a&#46;t }}</div><div>&#123;&#123; b &#125;&#125;</div>'],
  ['hole-not-a-dotted-path', 'holes', 'slip', '<div>{{ a[0] }}</div><div>{{ (b) }}</div><div>{{ c.0 }}</div>'],
  ['hole-made-by-taking-gn-out', 'holes', 'hostile', '{{ <span lang="gn">x</span> a }}<span lang="gn">{{ a }}</span>'],
  // ---- a raw < or > in the text (the tool's holesOf takes out everything from a < to the next >)
  ['lt-in-text-before-hole', 'raw-lt-gt', 'slip', '<p>si 2 < 3: {{ a }}</p>{{ b }}'],
  ['lt-in-text-then-gt-in-text', 'raw-lt-gt', 'slip', '<p>2 < 3</p><p>{{ a }}</p><p>{{ b }}</p><p>3 > 2</p>{{ c }}'],
  ['ascii-arrows', 'raw-lt-gt', 'slip', '<span><-</span> {{ a }} <span>-></span>{{ b }}'],
  ['lt-gt-as-entities (control)', 'raw-lt-gt', 'valid', '<p>2 &lt; 3</p><p>{{ a }}</p><p>3 &gt; 2</p>{{ b }}'],
  ['gt-in-text-only (control)', 'raw-lt-gt', 'valid', '<p>{{ a }} > {{ b }}</p>'],
  ['lt-in-style-then-gt-in-text', 'raw-lt-gt', 'valid', '<helmet><style>@media (width <= 390px) { .a { color: red } }</style></helmet><p>{{ a }}</p><p>A1 > A2</p>{{ b }}'],
  ['lt-in-text-then-gt-in-value', 'raw-lt-gt', 'slip', '<p>2 < 3</p>{{ a }}<span title="x > y">z</span>{{ b }}'],
  ['lt-inside-gn-then-gt-outside (control)', 'raw-lt-gt', 'slip', '<span lang="gn">a < b</span>{{ a }} c > d'],
  ['lt-outside-then-gn-element', 'raw-lt-gt', 'slip', 'a < b {{ a }}<span lang="gn">c</span>{{ b }}'],
  // ---- other names
  ['tag-name-with-colon', 'names', 'hostile', '<x:y lang="gn">{{ a }}</x:y>{{ b }}'],
  ['keygen (void for the parser)', 'names', 'hostile', '<div lang="gn"><keygen lang="es">{{ a }}</div>{{ b }}'],
  ['image (made img by the parser)', 'names', 'hostile', '<div lang="gn"><image lang="es">{{ a }}</div>{{ b }}'],
  ['text-with-lt-letter', 'names', 'slip', '<div lang="gn">si a<b y c>d: {{ a }}</div>{{ b }}'],
  ['text-with-lt-digit', 'names', 'valid', '<div lang="gn">te <3 {{ a }}</div>{{ b }}'],
];
/* the values his four forms with holes that are no plain a, b, c, d need */
const CHECKER_VALS = {
  'hole-cut-by-tags': { a: { t: 'V:a.t;' }, b: 'V:b;' },
  'hole-cut-by-stray-end-tag': { a: { t: 'V:a.t;' } },
  'hole-by-entities': { a: { t: 'V:a.t;' }, b: 'V:b;' },
  'hole-not-a-dotted-path': { a: ['V:a[0];'], b: 'V:(b);', c: ['V:c.0;'] },
};
const FOLLOW = new Set([
  'c1-nearest', 'c1-lang-is-hole', 'c2-own-name-inside', 'c3-void-inside-gn', 'c3-void-with-gn', 'c3-void-with-slash', 'c3-svg-self-closed', 'c4-comment',
  'li-closed (control)',
  'gt-in-value-before-lang-gn', 'gt-in-value-before-lang-es', 'gt-in-value-after-lang', 'arrow-in-aria-label-before-lang-es', 'lt-tag-in-value-before-lang-es', 'end-tag-in-value', 'slash-gt-in-value',
  'single-quotes', 'no-quotes', 'spaces-round-equals', 'newlines-in-tag', 'lang-GN', 'lang-gn-PY', 'lang-empty-in-gn', 'data-lang-hreflang', 'lang-after-hole-in-style', 'hole-in-value-after-gt',
  'comment-with-gt-then-hole', 'tspan-self-closed', 'svg-root-self-closed',
  'script-with-lt', 'script-with-hole', 'style-with-lt', 'style-with-hole', 'style-comment-holds-tags', 'textarea-gn', 'helmet',
  'lt-gt-as-entities (control)', 'gt-in-text-only (control)', 'lt-in-style-then-gt-in-text', 'text-with-lt-digit',
]);

/* ---------- the forms added with the bench: every kind of the checker's report, a fault beside a valid twin ---------- */
const F = { follow: true };
const ADDED = [
  // ---- T1: a "<" or a ">" that is text
  ['lt-at-the-end', 'T1', 'slip', '<p lang="gn">{{ a }}</p>{{ b }} <'],
  ['lt-before-a-space-and-before-equals', 'T1', 'slip', '<p>a < b, c <= d: {{ a }}</p><p lang="gn">{{ b }} > {{ c }}</p>'],
  ['lt-before-a-letter-makes-a-tag', 'T1', 'slip', '<p>a <b {{ a }}</p>{{ b }}'],
  ['lt-and-gt-as-references (twin)', 'T1', 'valid', '<p lang="gn">a &lt; b &gt; c {{ a }}</p><p>{{ b }} &#62; &#x3C; {{ c }}</p>', F],
  ['css-ranges-in-the-helmet-then-gt-in-a-text (twin)', 'T1', 'valid', '<helmet><style>@media (width >= 400px) { .a > .b { color: red } } @media (width < 390px) { .a { color: blue } }</style></helmet><p lang="gn">{{ a }}</p><p>3 > 2 {{ b }}</p>', F],
  // ---- T2: a start tag at which a browser ends an open <p>
  ['section-in-p', 'T2', 'slip', '<p lang="gn">{{ a }}<section>{{ b }}</section>{{ c }}</p>{{ d }}'],
  ['hr-in-p', 'T2', 'slip', '<p lang="gn">{{ a }}<hr>{{ b }}</p>{{ c }}'],
  ['div-in-a-condition-in-p', 'T2', 'slip', `<p lang="gn">{{ a }}<sc-if ${IF}><div>{{ b }}</div></sc-if>{{ c }}</p>{{ d }}`],
  ['div-in-button-in-p (a browser keeps the p)', 'T2', 'slip', '<p lang="gn">{{ a }}<button><div>{{ b }}</div></button>{{ c }}</p>{{ d }}'],
  ['span-and-svg-in-p (twin)', 'T2', 'valid', '<p lang="gn">{{ a }}<span>{{ b }}</span><svg viewBox="0 0 1 1"><path d="M0 0h1" /></svg>{{ c }}</p>{{ d }}', F],
  ['p-beside-div (twin)', 'T2', 'valid', '<div><p lang="gn">{{ a }}</p><div>{{ b }}</div></div>', F],
  // ---- T3: lang on a tag for which the app draws no element
  ['lang-on-dc-import', 'T3', 'slip', '<dc-import name="Zz" hint-size="10px,10px" lang="gn"></dc-import>{{ a }}'],
  ['lang-on-helmet', 'T3', 'slip', '<helmet lang="gn"><style>.a { color: red }</style></helmet>{{ a }}'],
  ['lang-on-a-loop-that-holds-a-span', 'T3', 'slip', `<sc-for ${FOR} lang="gn"><span>{{ a }}</span></sc-for>{{ b }}`],
  ['lang-on-the-span-inside-a-condition (twin)', 'T3', 'valid', `<sc-if ${IF}><span lang="gn">{{ a }}</span></sc-if>{{ b }}`, F],
  // ---- T4: a slash that closes nothing
  ['style-closed-in-itself', 'T4', 'slip', '<style />{{ a }}<style>.a { color: red }</style>{{ b }}'],
  ['textarea-closed-in-itself', 'T4', 'slip', '<div lang="gn"><textarea />{{ a }}</div>{{ b }}'],
  ['label-es-closed-in-itself-in-gn', 'T4', 'slip', '<div lang="gn">{{ a }}<label lang="es" />{{ b }}</div>{{ c }}'],
  ['condition-closed-in-itself-inside-svg (there the slash closes)', 'T4', 'valid', `<svg viewBox="0 0 1 1" lang="gn"><sc-if ${IF} /><text>{{ a }}</text></svg>{{ b }}`],
  ['void-tags-with-a-slash (twin)', 'T4', 'valid', '<div lang="gn">{{ a }}<br /><hr /><img src="x.png" alt="" /><input type="text" lang="es" /><wbr />{{ b }}</div>{{ c }}', F],
  ['rule-closed-by-its-end-tag-in-es-in-gn (twin)', 'T4', 'valid', '<div lang="gn">{{ a }}<div lang="es">nota<div class="rule"></div></div>{{ b }}</div>{{ c }}', F],
  ['svg-shapes-closed-in-themselves (twin)', 'T4', 'valid', '<span lang="gn"><svg viewBox="0 0 24 24"><g><path d="M1 1h2" /><circle cx="1" cy="1" r="1" /><ellipse rx="1" ry="2" /></g><rect width="1" height="1" /><polygon points="0,0 1,1 1,0" /><polyline points="0,0 1,1" /><line x1="0" y1="0" x2="1" y2="1" /></svg>{{ a }}</span>{{ b }}', F],
  // ---- T5: a ">" inside an attribute's value
  ['gt-in-a-single-quoted-value-before-lang-es', 'T5', 'valid', `<div lang="gn">{{ a }}<span title='a > b "c"' lang="es">{{ b }}</span>{{ c }}</div>`, F],
  ['gt-in-a-bare-value-ends-the-tag', 'T5', 'slip', '<div lang="gn">{{ a }}<span title=a>b lang="es">{{ b }}</span></div>'],
  ['a-quote-that-is-never-closed', 'T5', 'slip', '<div lang="gn">{{ a }}<span title="a>{{ b }}</span></div>{{ c }}'],
  // ---- T6: how lang is read on a tag
  ['equals-sign-starts-a-name', 'T6', 'hostile', '<div =lang="gn">{{ a }}</div><div lang="gn"><span =lang="es">{{ b }}</span></div>'],
  ['bare-lang-before-another-attribute', 'T6', 'slip', '<div lang="gn"><span lang class="x">{{ a }}</span></div><div lang class="x">{{ b }}</div>'],
  ['bare-value-that-ends-in-a-slash', 'T6', 'slip', '<div lang=gn/>{{ a }}</div>{{ b }}'],
  ['bare-gn-and-then-a-slash', 'T6', 'slip', '<div lang=gn />{{ a }}</div>{{ b }}'],
  ['lang-values-that-are-not-guarani', 'T6', 'slip', '<div lang="gn ">{{ a }}</div><div lang=" gn">{{ b }}</div><div lang="gn_PY">{{ c }}</div><div lang="gnx">{{ d }}</div>'],
  ['lang-with-a-line-break-in-its-value', 'T6', 'slip', '<div lang="gn\n">{{ a }}</div>'],
  ['lang-gn-with-subtags-no-browser-takes', 'T6', 'hostile', '<div lang="gn-">{{ a }}</div><div lang="gn--PY">{{ b }}</div><div lang="gn-PY-">{{ c }}</div><div lang="gn-123456789">{{ d }}</div>'],
  ['lang-gn-with-a-star-or-a-letter-that-is-not-ascii', 'T6', 'hostile', '<div lang="gn-*">{{ a }}</div><div lang="gn-ñ">{{ b }}</div><div lang="gn-PY x">{{ c }}</div><div lang="*-gn">{{ d }}</div>'],
  ['lang-gn-with-subtags (twin)', 'T6', 'valid', '<div lang="gn-x">{{ a }}</div><div lang="gn-Latn-PY">{{ b }}</div><div lang="gn-12345678">{{ c }}</div><div lang="gn-PY-x-private">{{ d }}</div>', F],
  ['attribute-names-with-signs', 'T6', 'hostile', `<div lang="gn" a"b="1" {{="2" @click="3">{{ a }}</div>{{ b }}`],
  ['attribute-named-text-on-a-link', 'T6', 'hostile', '<a href="#" lang="es" text="{{ a }}"></a><span lang="gn">{{ b }}</span>'],
  ['attributes-named-children-key-and-ref', 'T6', 'hostile', '<div lang="gn" children="{{ a }}" key="{{ b }}">{{ c }}</div><div ref="{{ a }}">{{ d }}</div>'],
  ['lang-by-brace-references', 'T6', 'hostile', '<div lang="&lbrace;&lbrace; lg &rbrace;&rbrace;">{{ a }}</div>{{ b }}'],
  ['lang-by-a-named-reference', 'T6', 'hostile', '<div lang="gn&shy;">{{ a }}</div><div lang="&gscr;n">{{ b }}</div>'],
  ['lang-values-that-are-guarani (twin)', 'T6', 'valid', '<div lang="gn">{{ a }}</div><div lang="Gn">{{ b }}</div><div lang="gn-PY">{{ c }}</div><div lang="GN-py">{{ d }}</div>', F],
  ['tabs-and-line-breaks-between-attributes (twin)', 'T6', 'valid', '<div\tclass="x"\n\tlang="gn"\n>{{ a }}</div\t>{{ b }}', F],
  ['the-letters-lang-inside-other-values (twin)', 'T6', 'valid', `<div lang="gn"><span title="lang=es" data-x='lang="es"'>{{ a }}</span></div><div title="lang=gn">{{ b }}</div>`, F],
  // ---- T7: a start tag at which a browser ends an open element of its kind, or leaves <svg>
  ['h3-in-span-in-h2 (a browser keeps the h2)', 'T7', 'slip', '<h2 lang="gn">{{ a }}<span><h3>{{ b }}</h3></span>{{ c }}</h2>{{ d }}'],
  ['a-in-span-in-a', 'T7', 'slip', '<a href="#" lang="gn">{{ a }}<span><a href="#">{{ b }}</a></span>{{ c }}</a>{{ d }}'],
  ['a-in-button-in-a', 'T7', 'slip', '<a href="#" lang="gn">{{ a }}<button><a href="#">{{ b }}</a></button>{{ c }}</a>{{ d }}'],
  ['button-in-span-in-button', 'T7', 'slip', '<button lang="gn">{{ a }}<span><button>{{ b }}</button></span>{{ c }}</button>{{ d }}'],
  ['li-in-span-in-li', 'T7', 'slip', '<ul><li lang="gn">{{ a }}<span><li>{{ b }}</li></span>{{ c }}</li></ul>{{ d }}'],
  ['li-in-div-in-li', 'T7', 'slip', '<ul><li lang="gn">{{ a }}<div><li>{{ b }}</li></div>{{ c }}</li></ul>{{ d }}'],
  ['rt-in-rt', 'T7', 'slip', '<ruby lang="gn">{{ a }}<rt lang="es">{{ b }}<rt>{{ c }}</rt></rt></ruby>{{ d }}'],
  ['rt-in-span-in-rt (a browser keeps the rt)', 'T7', 'slip', '<ruby><rt lang="gn">{{ a }}<span><rt>{{ b }}</rt></span>{{ c }}</rt></ruby>{{ d }}'],
  ['html-tag-in-g-in-svg', 'T7', 'slip', '<svg viewBox="0 0 1 1" lang="gn"><g><text>{{ a }}</text><div>{{ b }}</div></g></svg>{{ c }}'],
  ['p-end-tag-inside-svg', 'T7', 'slip', '<svg viewBox="0 0 1 1" lang="gn"><text>{{ a }}</p>{{ b }}</text></svg>{{ c }}'],
  ['table-with-every-tag-closed', 'T7', 'valid', '<table lang="gn"><tr><td>{{ a }}</td></tr></table>{{ b }}'],
  ['select-with-every-tag-closed', 'T7', 'valid', '<select lang="gn"><option>{{ a }}</option></select>{{ b }}'],
  ['a-beside-a-and-button-beside-button (twin)', 'T7', 'valid', '<div lang="gn"><a href="#">{{ a }}</a><a href="#">{{ b }}</a><button>{{ c }}</button><button>{{ d }}</button></div>', F],
  ['headings-one-after-the-other (twin)', 'T7', 'valid', '<div><h1 lang="gn">{{ a }}</h1><h2>{{ b }}</h2><h3 lang="gn">{{ c }}</h3></div>', F],
  ['button-and-a-that-hold-a-div (twin)', 'T7', 'valid', '<button lang="gn"><div>{{ a }}</div></button><a href="#" lang="gn"><div>{{ b }}</div></a>{{ c }}', F],
  ['list-in-a-list-and-items-from-a-loop (twin)', 'T7', 'valid', `<ul><li lang="gn">{{ a }}<ul><li lang="es">{{ b }}</li></ul>{{ c }}</li><sc-for ${FOR}><li>{{ it.t }}</li></sc-for></ul>{{ d }}`, F],
  ['ruby-with-its-gloss (twin)', 'T7', 'valid', `<sc-if ${IF}><ruby lang="gn">{{ a }}<span>{{ b }}</span><rt lang="es">{{ c }}</rt></ruby></sc-if>{{ d }}`, F],
  // ---- T8: what is a hole
  ['hole-with-a-named-reference-inside', 'T8', 'hostile', '<div lang="gn">{{ a&period;t }}</div>{{ b }}', { vals: { a: { t: 'V:a.t;' } } }],
  ['holes-with-no-name-or-three-braces', 'T8', 'slip', '<div lang="gn">{{}} {{{ a }}} {{ b }}</div>'],
  ['hole-named-like-a-loop-item-outside-its-loop', 'T8', 'slip', `<sc-for ${FOR}><span lang="gn">{{ it.t }}</span></sc-for><span>{{ it.t }}</span>`, { vals: { it: { t: 'V:it.t;' } } }],
  ['loop-item-named-like-a-top-level-hole', 'T8', 'slip', '<sc-for list="{{ ws }}" as="a" hint-placeholder-count="2"><span>{{ a.t }}</span></sc-for><span lang="gn">{{ a.t }}</span>', { vals: { ws: [{ t: 'L1' }], a: { t: 'V:a.t;' } } }],
  ['loop-with-no-as', 'T8', 'slip', '<sc-for list="{{ ws }}" hint-placeholder-count="2"><span lang="gn">{{ item.t }}</span>{{ a }}</sc-for>', { vals: { ws: [{ t: 'L1' }, { t: 'L2' }] } }],
  ['literals-print-themselves (twin)', 'T8', 'valid', `<div>{{ 'texto' }}{{ 3 }}{{ true }}{{ null }}</div><div lang="gn">{{ a }}</div>{{ b }}`, F],
  ['hole-on-several-lines (twin)', 'T8', 'valid', '<div lang="gn">{{\n  a\n}}</div>{{\tb }}', F],
  ['nul-character-between-two-braces', 'T8', 'hostile', '<div lang="gn">{{ a }}</div><span>{\u0000{ b }}</span>'],
  ['nul-character-inside-a-hole', 'T8', 'hostile', '<div lang="gn">{{ a }}</div><span>{{ b\u0000 }}</span>{{ c }}'],
  ['loop-item-named-by-a-character-reference', 'T8', 'hostile', '<sc-for list="{{ xs }}" as="&fjlig;" hint-placeholder-count="2"><span lang="gn">{{ fj.t }}</span></sc-for>{{ a }}'],
  ['loop-item-named-by-a-numbered-reference (twin)', 'T8', 'valid', '<sc-for list="{{ xs }}" as="&#105;t" hint-placeholder-count="2"><span lang="gn">{{ it.t }}</span></sc-for>{{ a }}'],
  ['hole-path-with-a-number (twin)', 'T8', 'valid', '<div lang="gn">{{ ws.0.t }}</div>{{ ws.1.t }}', { follow: true, vals: { ws: [{ t: 'V:ws.0.t;' }, { t: 'V:ws.1.t;' }] } }],
  ['index-and-items-in-a-loop (twin)', 'T8', 'valid', `<sc-for ${FOR}><span lang="gn">{{ $index }}{{ it.t }}</span>{{ a }}</sc-for>{{ $index }}{{ b }}`, F],
  // ---- T9: where a comment ends, and what is no comment
  ['comment-with-two-dashes-inside', 'T9', 'slip', '<!-- a -- b -->{{ a }}<div lang="gn"><!-- c --- d -->{{ b }}</div>'],
  ['comment-ended-by-bang-then-more', 'T9', 'hostile', '<!-- a --!>{{ a }}<span lang="gn">{{ b }}</span> -->{{ c }}'],
  ['comment-opened-inside-a-comment', 'T9', 'slip', '<!-- a <!-- b -->{{ a }}<span lang="gn">{{ b }}</span>'],
  ['comment-with-three-dashes-at-its-end', 'T9', 'slip', '<div lang="gn"><!-- a --->{{ a }}</div>{{ b }}'],
  ['dash-bang-is-no-end', 'T9', 'hostile', '<!-- a -!> {{ a }} --> {{ b }}'],
  ['end-tag-with-no-name', 'T9', 'slip', '<div lang="gn">{{ a }}</>{{ b }}</div>{{ c }}'],
  ['end-tag-that-starts-with-a-digit', 'T9', 'hostile', '<div lang="gn">{{ a }}</3 {{ b }}>{{ c }}</div>'],
  ['bang-that-starts-no-comment', 'T9', 'hostile', '<div lang="gn">{{ a }}<!x {{ b }}>{{ c }}</div>'],
  ['comments-inside-gn-and-an-empty-one (twin)', 'T9', 'valid', `<div lang="gn"><!-- nota: "ñe'ẽ" -->{{ a }}<!-- otra --></div><!---->{{ b }}`, F],
  // ---- T10: the line that names a day in preparation, as the boards draw it: its pieces are a loop's own holes
  ['the-line-of-a-day-in-preparation (twin)', 'T10', 'valid', '<div style="font-size: 13px"><sc-for list="{{ segs }}" as="tx" hint-placeholder-count="1"><sc-if value="{{ tx.gn }}" hint-placeholder-val="{{ false }}"><span lang="gn">{{ tx.t }}</span></sc-if><sc-if value="{{ tx.es }}" hint-placeholder-val="{{ true }}">{{ tx.t }}</sc-if></sc-for></div><span lang="gn">{{ a }}</span>{{ b }}', { follow: true, vals: { segs: [{ t: 'L1 ', es: true }, { t: 'L2', gn: true }] } }],
  ['the-line-as-one-string', 'T10', 'valid', '<div style="font-size: 13px">{{ a }}</div><span lang="gn">{{ b }}</span>', F],
  // ---- T11: tags that do not pair
  ['condition-closed-in-itself', 'T11', 'slip', `<div lang="gn"><sc-if ${IF} />{{ a }}</div>{{ b }}`],
  ['import-closed-in-itself', 'T11', 'slip', '<div lang="gn"><dc-import name="Zz" hint-size="10px,10px" />{{ a }}</div>{{ b }}'],
  ['p-end-tag-with-no-p-open', 'T11', 'slip', '<div lang="gn">{{ a }}</p>{{ b }}</div>{{ c }}'],
  ['two-end-tags-swapped', 'T11', 'slip', '<div lang="gn"><span lang="es">{{ a }}</div></span>{{ b }}'],
  ['every-tag-closed-in-order (twin)', 'T11', 'valid', '<section><header><nav lang="gn"><a href="#">{{ a }}</a></nav></header><main><article><figure><figcaption lang="gn">{{ b }}</figcaption></figure></article><aside>{{ c }}</aside></main><footer lang="gn">{{ d }}</footer></section>', F],
  // ---- T12: an end tag that HTML lets a writer leave out
  ['p-left-open-before-a-p', 'T12', 'valid', '<div><p lang="gn">{{ a }}<p>{{ b }}</div>{{ c }}'],
  ['rp-and-rt-left-open', 'T12', 'valid', '<ruby lang="es">{{ a }}<rp>(<rt lang="gn">{{ b }}<rp>)</ruby>{{ c }}'],
  ['li-p-rt-rp-all-closed (twin)', 'T12', 'valid', '<ul><li lang="gn"><p>{{ a }}</p></li><li><ruby>{{ b }}<rp>(</rp><rt lang="gn">{{ c }}</rt><rp>)</rp></ruby></li></ul>{{ d }}', F],
  // ---- T13: the text of style, script and textarea
  ['style-end-tag-in-capitals-with-a-space', 'T13', 'valid', '<style>.a > .b { color: red }</STYLE ><div lang="gn">{{ a }}</div>{{ b }}', F],
  ['style-holds-what-looks-like-its-end-tag', 'T13', 'valid', '<style>.a::after { content: "</styles>{{ a }}" }</style><div lang="gn">{{ b }}</div>{{ c }}', F],
  ['script-holds-a-comment-opener', 'T13', 'hostile', '<script>var s = "<!--";</script><div lang="gn">{{ a }}</div>{{ b }}'],
  ['script-holds-a-script-in-a-comment', 'T13', 'hostile', '<script><!-- <script> </script> -->{{ a }}</script><div lang="gn">{{ b }}</div>'],
  ['style-that-is-never-closed', 'T13', 'slip', '<div lang="gn">{{ a }}</div><style>.a { color: red }{{ b }}'],
  ['textareas-empty-and-with-text-that-looks-like-tags (twin)', 'T13', 'valid', '<div lang="gn"><textarea rows="2" lang="es"></textarea>{{ a }}</div><textarea>a < b </div> {{ b }}</TEXTAREA>{{ c }}', F],
  // ---- T14: a Guarani element that must be seen as one
  ['gn-div-closed-in-itself-takes-in-what-follows', 'T14', 'slip', '<div lang="gn" />{{ a }}'],
  ['gn-element-with-every-kind-of-attribute', 'T14', 'valid', `<DIV CLASS="a" Title='x > y' data-n=3 hidden LANG="gn" style="color: {{ col }}">{{ a }}</DIV>{{ b }}`, F],
  // ---- T15: a lang that is a hole
  ['lang-hole-that-gives-es-inside-gn', 'T15', 'valid', '<div lang="gn">{{ a }}<span lang="{{ le }}">{{ b }}</span>{{ c }}</div>', { follow: true, vals: { le: 'es' } }],
  ['lang-holes-that-give-gn', 'T15', 'valid', '<span lang="{{ lg }}">{{ a }}</span><span lang="{{ r.lang }}">{{ b }}</span>{{ c }}', { follow: true, vals: { r: { lang: 'gn-PY' } } }],
  ['lang-hole-that-gives-null-inside-gn', 'T15', 'valid', '<div lang="gn"><span lang="{{ r.lang }}">{{ a }}</span>{{ b }}</div>', { follow: true, vals: { r: { lang: null } } }],
  ['lang-hole-that-gives-nothing', 'T15', 'valid', '<div lang="gn"><span lang="{{ r.none }}">{{ a }}</span></div><span lang="{{ r.none }}">{{ b }}</span>', { follow: true, vals: { r: {} } }],
  ['lang-hole-that-gives-false-or-a-number', 'T15', 'slip', '<div lang="gn"><span lang="{{ r.no }}">{{ a }}</span><span lang="{{ r.n }}">{{ b }}</span></div>', { vals: { r: { no: false, n: 5 } } }],
  ['lang-hole-inside-a-written-string', 'T15', 'valid', '<span lang="g{{ r.n }}">{{ a }}</span><span lang="{{ r.g }}-PY">{{ b }}</span><span lang="{{ r.none }}gn">{{ c }}</span>', { vals: { r: { n: 'n', g: 'gn' } } }],
  ['lang-hole-that-is-a-literal', 'T15', 'valid', `<span lang="{{ 'gn' }}">{{ a }}</span>{{ b }}`],
  ['lang-hole-that-gives-a-list', 'T15', 'slip', '<span lang="{{ r.l }}">{{ a }}</span>', { vals: { r: { l: ['gn'] } } }],
  ['lang-hole-inside-svg-that-gives-null', 'T15', 'slip', '<svg viewBox="0 0 1 1" lang="gn"><text lang="{{ r.lang }}">{{ a }}</text><text lang="{{ r.no }}">{{ b }}</text></svg>', { vals: { r: { lang: null, no: false } } }],
  ['lang-of-two-holes-and-nothing-else', 'T15', 'slip', '<div lang="gn"><span lang="{{ r.g }}{{ r.n }}">{{ a }}</span></div>', { vals: { r: { g: 'e', n: 's' } } }],
  ['lang-hole-that-is-no-dotted-path', 'T15', 'slip', '<span lang="{{ ls[0] }}">{{ a }}</span>', { vals: { ls: ['gn'] } }],
  ['lang-hole-on-a-loop-item-that-is-gn (the run cannot say)', 'T15', 'valid', '<sc-for list="{{ ws }}" as="w" hint-placeholder-count="2"><span lang="{{ w.lang }}">{{ a }}</span></sc-for>', { follow: true, vals: { ws: [{ lang: 'gn' }, { lang: 'gn' }] } }],
  ['lang-hole-on-a-loop-item-that-is-es', 'T15', 'valid', '<sc-for list="{{ ws }}" as="w" hint-placeholder-count="2"><span lang="{{ w.lang }}">{{ a }}</span></sc-for>', { follow: true, vals: { ws: [{ lang: 'es' }, { lang: 'gn' }] } }],
  ['lang-hole-on-a-loop-item-named-like-a-top-level-value', 'T15', 'slip', '<sc-for list="{{ ws }}" as="w" hint-placeholder-count="1"><span lang="{{ w.lang }}">{{ a }}</span></sc-for><span lang="{{ w.lang }}">{{ b }}</span>', { vals: { ws: [{ lang: 'es' }], w: { lang: 'gn' } } }],
  ['gn-element-inside-a-loop-item-lang', 'T15', 'valid', '<sc-for list="{{ ws }}" as="w" hint-placeholder-count="2"><span lang="{{ w.lang }}"><b lang="gn">{{ a }}</b>{{ w.t }}</span></sc-for>{{ b }}', { follow: true, vals: { ws: [{ lang: 'es', t: 'L1' }] } }],
  // ---- T16: what is never printed
  ['holes-in-attribute-values-only', 'T16', 'valid', '<div lang="es" title="{{ a }}" aria-label="x {{ b }}"><input value="{{ c }}" placeholder="{{ d }}"></div>', F],
  ['helmet-holds-a-hole', 'T16', 'slip', '<helmet>{{ a }}<style>.a { color: red }</style></helmet><div lang="gn">{{ b }}</div>'],
  ['helmet-holds-a-hole-that-a-reference-makes', 'T16', 'hostile', '<helmet>{{ a&Tab;}}</helmet><div lang="gn">{{ b }}</div>'],
  ['dc-import-holds-a-tag', 'T16', 'slip', '<dc-import name="Zz" hint-size="10px,10px"><span lang="gn">{{ a }}</span></dc-import>{{ b }}'],
  ['dc-import-empty-or-with-a-line-break (twin)', 'T16', 'valid', '<div lang="gn"><dc-import name="Zz" hint-size="10px,10px"></dc-import>{{ a }}</div><dc-import name="Zz" view="x" hint-size="10px,10px">\n</dc-import>{{ b }}', F],
  ['comment-never-closed-holds-a-hole', 'T16', 'slip', '<div lang="gn">{{ a }}</div><!-- nota {{ b }}'],
  ['two-holes-with-a-comment-between (twin)', 'T16', 'valid', '<div lang="gn">{{ a }}<!-- x -->{{ b }}</div>{{ c }}', F],
  // ---- the closed list: a name it does not hold is reported, the names it holds are followed
  ['a-tag-of-one-s-own', 'list', 'valid', '<x-card lang="gn">{{ a }}</x-card>{{ b }}'],
  ['details-and-summary', 'list', 'valid', '<details lang="gn"><summary>{{ a }}</summary>{{ b }}</details>{{ c }}'],
  ['pre', 'list', 'valid', '<pre lang="gn">\n{{ a }}</pre>{{ b }}'],
  ['svg-name-the-list-does-not-hold', 'list', 'valid', '<svg viewBox="0 0 1 1" lang="gn"><a href="#"><text>{{ a }}</text></a></svg>{{ b }}'],
  ['style-inside-svg', 'list', 'valid', '<svg viewBox="0 0 1 1" lang="gn"><style>.a { fill: red }</style><text>{{ a }}</text></svg>{{ b }}'],
  ['svg-names-the-list-holds (twin)', 'list', 'valid', '<svg viewBox="0 0 10 10" lang="gn"><defs><linearGradient id="g"><stop offset="0" stop-color="red" /></linearGradient><radialGradient id="r"><stop offset="1" /></radialGradient><clipPath id="c"><rect width="1" height="1" /></clipPath><mask id="m"><circle r="1" /></mask></defs><g><use href="#c" /><text><tspan lang="es">{{ a }}</tspan>{{ b }}</text></g><svg viewBox="0 0 1 1"><path d="M0 0" /></svg></svg>{{ c }}', F],
  ['condition-and-loop-inside-svg (twin)', 'list', 'valid', `<svg viewBox="0 0 1 1" lang="gn"><sc-if ${IF}><path d="M0 0" /><text>{{ a }}</text></sc-if><sc-for ${FOR}><circle r="1" /></sc-for></svg>{{ b }}`, F],
  ['html-names-the-list-holds (twin)', 'list', 'valid', '<main><article lang="gn"><h4>{{ a }}</h4><h5><em>{{ b }}</em> <i>x</i> <u>y</u> <sub>1</sub><sup>2</sup></h5><h6><label><small><strong><b>{{ c }}</b></strong></small></label></h6><ol><li>z</li></ol></article><aside><footer>{{ d }}</footer></aside></main>', F],
  // ---- what the app prints for a value that is no string (the hole itself stands plainly, and is followed)
  ['text-hole-given-a-list-of-strings', 'value', 'slip', '<span lang="es">{{ a }}</span><span lang="gn">{{ b }}</span>', { follow: true, vals: { a: ['x ', 'V:a;', ' y'], b: ['V:b;'] } }],
  ['text-hole-given-lists-inside-a-list', 'value', 'slip', '<p>{{ a }}</p><p lang="gn">{{ b }}</p>', { follow: true, vals: { a: [['x', ['V:a;']], 5, null, true], b: [[], [['V:b;']]] } }],
  ['text-hole-given-a-list-whose-strings-make-one-word', 'value', 'slip', '<p>{{ a }}</p><p lang="gn">{{ b }}</p>', { follow: true, vals: { a: ['V:', 'a;'], b: ['V', ':b', ';'] } }],
  ['text-hole-given-the-pieces-of-a-title (objects in a list print nothing)', 'value', 'slip', '<p>{{ a }}</p><p>{{ b }}</p>', { follow: true, vals: { a: [{ t: 'V:a;', gn: true }, { t: ' y', es: true }] } }],
  ['text-hole-given-an-object (it prints as [object Object])', 'value', 'slip', '<p>{{ a }}</p><p>{{ b }}</p>', { follow: true, vals: { a: { t: 'V:a;' } } }],
  ['text-hole-given-a-number-true-or-nothing', 'value', 'valid', '<p>{{ a }}{{ c }}{{ d }}</p><p>{{ b }}</p>', { follow: true, vals: { a: 5, c: true, d: null } }],
];

/* the values every form's holes have, unless the form gives its own */
export const VALS = { a: 'V:a;', b: 'V:b;', c: 'V:c;', d: 'V:d;', x: true, xs: [{ t: 'L1' }, { t: 'L2' }], lg: 'gn', col: 'red' };
export const FORMS = [
  ...CHECKER.map(([id, group, kind, markup]) => Object.assign({ id, by: 'checker', group, kind, markup }, FOLLOW.has(id) ? { follow: true } : {}, CHECKER_VALS[id] ? { vals: CHECKER_VALS[id] } : {})),
  ...ADDED.map(([id, t, kind, markup, more]) => Object.assign({ id, by: 'bench', group: t, kind, markup }, more || {})),
];

/* ---------- every name of the check's list, in every place the list lets it stand ----------
   Not kept in check/lang-bench.json: check/lang-bench.mjs makes these forms from the lists of tools/board-markup.mjs
   each time it runs and tries each in Chromium, so that a name added to a list is tried at once. Each form puts one
   element (written with its end tag, left open, or closed in itself) inside one element that is marked Guarani, with a
   hole before it, in it, after it and after the whole. */
export function matrix(HTML, SVG) {
  const ATTRS = { a: ' href="#"', 'sc-if': ' ' + IF, 'sc-for': ' ' + FOR, 'dc-import': ' name="Zz" hint-size="10px,10px"', svg: ' viewBox="0 0 1 1"', img: ' src="x.png" alt=""', link: ' rel="stylesheet" href="x.css"', input: ' type="text"' };
  const open = (n, lang) => `<${n}${ATTRS[n] || ''}${lang ? ' lang="gn"' : ''}>`;
  /* the places: one for every element of the list that can hold something */
  const places = [];
  for (const [n, rule] of Object.entries(HTML)) {
    if (rule === 'void' || rule === 'rule' || rule === 'raw' || rule === 'field') continue;
    if (n === 'sc-if' || n === 'sc-for' || n === 'dc-import' || n === 'helmet' || n === 'sc-helmet') places.push([n + ' in div', `<div lang="gn">${open(n)}`, `</${n}></div>`]);
    else if (rule === 'item') places.push([n, `<ul>${open(n, true)}`, `</${n}></ul>`]);
    else if (rule === 'gloss') places.push([n, `<ruby>${open(n, true)}`, `</${n}></ruby>`]);
    else places.push([n, open(n, true), `</${n}>`]);
  }
  for (const n of ['p', 'h2', 'a', 'button', 'li', 'rt', 'ruby']) {
    const [, o, c] = n === 'li' ? ['', '<ul><li>', '</li></ul>'] : n === 'rt' ? ['', '<ruby><rt>', '</rt></ruby>'] : ['', open(n), `</${n}>`];
    places.push(['span in ' + n, o + '<span lang="gn">', '</span>' + c]);
  }
  places.push(['button in p', '<p><button lang="gn">', '</button></p>']);
  places.push(['div in li', '<ul><li><div lang="gn">', '</div></li></ul>']);
  places.push(['ul in li', '<ul><li><ul lang="gn">', '</ul></li></ul>']);
  for (const n of SVG) {
    if (n === 'svg') continue;
    if (n === 'sc-if' || n === 'sc-for') places.push([n + ' in svg', `<svg viewBox="0 0 1 1" lang="gn">${open(n)}`, `</${n}></svg>`]);
    else places.push([n + ' in svg', `<svg viewBox="0 0 1 1">${open(n, true)}`, `</${n}></svg>`]);
  }
  places.push(['svg', '<svg viewBox="0 0 1 1" lang="gn">', '</svg>']);
  places.push(['svg in p', '<p lang="gn"><svg viewBox="0 0 1 1">', '</svg></p>']);
  const names = [...new Set([...Object.keys(HTML), ...SVG])];
  const forms = [];
  for (const [place, o, c] of places) {
    for (const n of names) {
      const tag = `<${n}${ATTRS[n] || ''}`;
      forms.push({ id: `${n}, closed, in ${place}`, markup: `${o}{{ a }}${tag}>{{ b }}</${n}>{{ c }}${c}{{ d }}` });
      forms.push({ id: `${n}, left open, in ${place}`, markup: `${o}{{ a }}${tag}>{{ b }}${c}{{ d }}` });
      forms.push({ id: `${n}, closed in itself, in ${place}`, markup: `${o}{{ a }}${tag} />{{ b }}${c}{{ d }}` });
    }
  }
  return forms;
}
