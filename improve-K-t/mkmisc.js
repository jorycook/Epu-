// a copy of the built app with several independent things broken, each in a different feature
'use strict';
const fs = require('fs');
const path = require('path');
const name = process.argv[2];
const which = (process.argv[3] || '').split(',').filter(Boolean);
const src = path.join(__dirname, 'app');
const dst = path.join(__dirname, 'broken', name);
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
const BREAKS = {
  M1: ['gn-course.js', "if (patch.result && st.runs && st.runs[patch.result.id]) { runs = Object.assign({}, st.runs); delete runs[patch.result.id]; }", "/* broken: the result leaves the run where it is */"],
  M2: ['gn-app.js', "} else if (k === 'runs') {", "} else if (k === 'runs-broken') {"],
  M3: ['screens-more.js', "return { i: run.i, answers: run.a.map((x) => (Array.isArray(x) ? x.slice() : x)), t: run.left, done: false, resumed: true };", "return { i: run.i, answers: run.a.map((x) => (Array.isArray(x) ? x.slice() : x)), t: this.setOf(props).seconds, done: false, resumed: true };"],
  M4: ['screens-more.js', "resumedOn: !!s.resumed && running && !none,", "resumedOn: false,"],
  M5: ['gn-course.js', "total: whole ? Math.ceil(sum / 5) * 5 : 0", "total: whole ? sum : 0"],
  M6: ['screens-more.js', "if (over || !sound || far >= (snd.ms(key) || standIn) - 250) return;", "return;"],
  M7: ['gn-app.js', "s.runs = each(from.runs, function (r, id) { return C.runOk(r, id, s.tests); });", "s.runs = obj(from.runs) || {};"],
  M8: ['screens-more.js', "if (this.props.go && this.props.save && id && !this.state.done && !this.finished) this.props.save({ run: { id, drop: true } });", "/* broken: giving up leaves the run */"],
  M11: ['gn-course.js', "if (res && (t.test || !(res.at < out.at))) return null;", "if (res) return null;"],
  /* the week test's first page says the question behind, not the one reached */
  M12: ['screens-more.js', "goingLine: run ? 'Vas por la pregunta ' + (run.i + 1) + ' de '", "goingLine: run ? 'Vas por la pregunta ' + run.i + ' de '"],
  /* the pause sheet over the hand-in sheet and the quit sheet */
  M13: ['screens-more.js', "return !!(s.quit || s.confirm || (s.view === 'reading' && s.sheet));", "return false;"],
  /* the band says that the clock waited in a plain cell, not a status line */
  M14: ['screens-more.js', "if (why === 'aside' && !this.state.done && !this.state.waited) this.setState({ waited: true });", "/* broken: the band never says that the clock waited */"],
  /* the late tick guard of the runner */
  M15: ['screens-more.js', "else if (now - this.last > LATE) { this.ends += now - this.last; this.late = true; }", "else if (false) { this.ends += now - this.last; this.late = true; }"],
};
for (const k of which) {
  const [file, old, neu] = BREAKS[k];
  const f = path.join(dst, 'assets', file);
  const text = fs.readFileSync(f, 'utf8');
  const n = text.split(old).length - 1;
  if (n !== 1) { console.error(k + ': expected one place, found ' + n + ' for «' + old.slice(0, 70) + '»'); process.exit(2); }
  fs.writeFileSync(f, text.replace(old, () => neu));
}
console.log('broken copy', name, 'with', which.join(' '));
