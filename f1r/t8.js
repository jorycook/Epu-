const { Store, Tab, KEY, NOW, DAYMS, form1, rich, plan } = require('./lib.js');
const N0 = new Tab(new Store(), 'land', 'x', { now: NOW });
const O0 = new Tab(new Store(), 'd0aaaa3', 'o', { now: NOW });
const F0 = new Tab(new Store(), 'f8b610e', 'f', { now: NOW });
const C = N0.C;
const keys = Object.keys(C).filter((k) => /area/i.test(k));
console.log('area fns', keys, 'AREAS', JSON.stringify(C.AREAS || null).slice(0, 300));
const cand = ['grammar', 'vocab', 'words', 'listening', 'reading', 'sound', 'culture', 'writing', 'use', 'lexis', 'comp', 'oral', 'escucha', 'lectura', 'gramatica', 'vocabulario', 'sonidos'];
console.log('new:', cand.filter((a) => C.area(a).key === a).join(' '), '| d0aaaa3:', cand.filter((a) => O0.C.area(a).key === a).join(' '), '| f8b610e:', cand.filter((a) => F0.C.area(a).key === a).join(' '));
// norm differences old vs new over a wide sample
const sample = ["mba'éichapa", 'Mbaʼéichapa', 'CHE', 'ñandu', 'g̃uahẽ', "ko'ẽ", 'che róga', 'avañeʼẽ', 'tembi’u', 'ka`a', 'kaʻa', "ka´a", 'G̃UAHẼ', 'gũahẽ', 'ỹ', 'Ỹ', 'ã', 'Ã', 'ẽ', 'ĩ', 'õ', 'ũ', 'ñ', 'Ñ', ' che ', 'che  róga', 'che-róga', 'pa?', '¿mba\'e?', 'ko’ẽ', 'ko‘ẽ', 'koʼẽ', 'ko\u02BCe\u0303', 'ko\u2019e\u0303', 'g\u0303', 'G\u0303', '\u00e3', 'a\u0303', 'é', 'e\u0301', 'ỹ', 'y\u0303', 'nde.', 'nde,', 'Nde!', '1', 'a1'];
for (const [name, t] of [['d0aaaa3', O0], ['f8b610e', F0]]) {
  const diff = sample.filter((w) => t.C.norm(w) !== C.norm(w));
  console.log(name, 'norm differs for', diff.length, 'of', sample.length, diff.map((w) => JSON.stringify(w) + ': old ' + JSON.stringify(t.C.norm(w)) + ' new ' + JSON.stringify(C.norm(w))).join(' ; '));
  const typedNew = C.addTyped([], sample);
  const typedOld = t.C.addTyped([], typedNew);
  const back = C.addTyped(typedOld, typedNew);
  console.log('   typed: new', typedNew.length, 'old reads', typedOld.length, 'union', back.length, back.length !== typedNew.length ? 'GROWS: ' + back.filter((w) => typedNew.indexOf(w) < 0).join(',') : 'same count', JSON.stringify(back) === JSON.stringify(typedNew) ? 'same order' : 'ORDER/CONTENT DIFFERS');
}
console.log(String(C.norm)); console.log(String(O0.C.norm)); console.log(String(F0.C.norm));
console.log('reviewed old:', String(O0.C.reviewed).slice(0, 700));
console.log('miss old:', String(O0.C.miss).slice(0, 400));
