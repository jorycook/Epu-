import fs from 'node:fs';
import vm from 'node:vm';
const P = '/home/user/epu-gG/project';
const win = { document: { addEventListener() {}, getElementsByTagName: () => [], querySelector: () => null, createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, documentElement: { appendChild() {} }, fonts: { ready: Promise.resolve() } }, navigator: { userAgent: 'node' }, addEventListener() {}, setTimeout: () => 0, clearTimeout() {}, console, Intl, Date, Math, JSON };
win.window = win; win.self = win;
const ctx = vm.createContext(win);
for (const f of ['gn-sound.js', 'gn-course-a1.js', 'gn-course.js']) vm.runInContext(fs.readFileSync(P + '/' + f, 'utf8'), ctx, { filename: f });
const C = win.gnCourse;
for (const [t, px] of [['Empezar', 15], ['Empezar', 14], ['Empezar', 13], ['Repasar 3', 13], ['Repasar 12', 13], ['Repasar 25', 13], ['Repasar 3', 12], ['Misión', 13], ['Misión', 12], ['Antes', 11], ['Misión de hoy', 11], ['Una frase del día 6', 14], ['Una frase del día 6 de la semana 1', 14], ['Una frase del día 6 de la semana 1', 13], ['Una frase del día 6 de la semana 1', 12], ['Día 6 de la semana 1', 14], ['Frase del día 6, semana 1', 14], ['Frase del día 6', 13], ['Día 6', 13], ['Día 6, semana 1', 13], ['Día 6 · semana 1', 13], ['Una frase del día 6', 13], ['del día 6', 13], ['Frase del día 6', 12], ['Día 6 · sem. 1', 13], ['Antes de empezar · 15 min', 11], ['Misión de hoy · semana 1', 11], ['MISIÓN DE HOY', 11]]) console.log(px + 'px', JSON.stringify(t), (C.ems(t, true) * px).toFixed(1));
