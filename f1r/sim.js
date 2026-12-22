'use strict';
/* A pure-node model of several tabs of Epu'ã sharing one localStorage.
   Each tab runs the REAL engine of its build (assets/gn-course*.js, gn-extra.js) and the REAL save machinery of its
   build's assets/gn-app.js (the slice from "saved progress" to the next section), in its own vm context.
   What is modelled by hand: the shell component (Shell.dc.html: state, handlers, componentDidUpdate, catchUp), the
   storage events (queued per tab, delivered on demand) and the timers (queued, run on demand). No browser. */
const vm = require('vm');
const fs = require('fs');
const path = require('path');

const KEY = 'epua.v1:/';
const LIVE = '/tmp/claude-0/s/063964463969/scratchpad/live/builds';
const BUILDS = {
  land: '/home/user/epu-/epua-app/dist-land',
  docs: '/home/user/epu-/docs',
  f8b610e: LIVE + '/f8b610e', '322ec06': LIVE + '/322ec06', a55427c: LIVE + '/a55427c', b15a8cb: LIVE + '/b15a8cb', d0aaaa3: LIVE + '/d0aaaa3',
  '2d31297': LIVE + '/2d31297', '4f8da7e': LIVE + '/4f8da7e',
};
const BLIND = { f8b610e: 1, '322ec06': 1, a55427c: 1, b15a8cb: 1, d0aaaa3: 1 };

class Store {
  constructor() { this.map = new Map(); this.tabs = []; this.throwOn = null; this.log = []; }
  get(k) { return this.map.has(k) ? this.map.get(k) : null; }
  set(k, v, tab) {
    v = String(v);
    if (this.throwOn && this.throwOn(k, v, tab)) { const e = new Error('QuotaExceededError'); e.name = 'QuotaExceededError'; throw e; }
    const old = this.get(k);
    this.map.set(k, v);
    if (k.indexOf('.probe') < 0) this.log.push({ op: 'set', key: k, by: tab ? tab.name : '(hand)', len: v.length, form: (/^\{"v":(\d+)/.exec(v) || [])[1] });
    if (old !== v) this.tabs.forEach((t) => { if (t !== tab && !t.closed) t.pending.push({ key: k, oldValue: old, newValue: v }); });
  }
  remove(k, tab) {
    if (!this.map.has(k)) return;
    const old = this.get(k);
    this.map.delete(k);
    if (k.indexOf('.probe') < 0) this.log.push({ op: 'remove', key: k, by: tab ? tab.name : '(hand)' });
    this.tabs.forEach((t) => { if (t !== tab && !t.closed) t.pending.push({ key: k, oldValue: old, newValue: null }); });
  }
  save() { return this.get(KEY); }
  copy() { return this.get(KEY + '.copy'); }
  writes(from) { return this.log.slice(from || 0).filter((x) => x.key === KEY || x.key === KEY + '.copy'); }
}

function sliceOf(src, build) {
  const a = src.indexOf('/* ---------- saved progress ---------- */');
  let b = src.indexOf('/* ---------- a page left in the browser ----------');
  if (b < 0) b = src.indexOf('/* ---------- fit the design to the screen ---------- */');
  if (a < 0 || b < 0) throw new Error('no slice in ' + build);
  return src.slice(a, b);
}

class Tab {
  constructor(store, build, name, opts) {
    opts = opts || {};
    this.store = store; this.build = build; this.name = name || build; this.pending = []; this.timers = []; this.closed = false;
    this.events = []; this.shown = []; this.blind = !!BLIND[build]; this.modern = build === 'land' || build === 'docs';
    store.tabs.push(this);
    const self = this;
    const winL = {}; const docL = {};
    this.winL = winL; this.docL = docL;
    const session = new Map();
    const sandbox = {
      console: { log() {}, warn(...a) { self.warns = (self.warns || []).concat([a.map(String).join(' ')]); }, error(...a) { self.errors = (self.errors || []).concat([a.map(String).join(' ')]); } },
      URLSearchParams, TextEncoder, TextDecoder,
      btoa: (s) => Buffer.from(String(s), 'binary').toString('base64'),
      atob: (s) => Buffer.from(String(s), 'base64').toString('binary'),
      setTimeout: (fn, ms) => { self.timers.push({ fn, ms: ms || 0 }); return self.timers.length; },
      clearTimeout: () => {},
      location: { pathname: '/', search: opts.search || '', hostname: 'localhost', protocol: 'http:', reload() { self.reloads = (self.reloads || 0) + 1; } },
      navigator: { userAgent: 'node' },
      localStorage: { getItem: (k) => store.get(k), setItem: (k, v) => store.set(k, v, self), removeItem: (k) => store.remove(k, self) },
      sessionStorage: { getItem: (k) => (session.has(k) ? session.get(k) : null), setItem: (k, v) => { session.set(k, String(v)); }, removeItem: (k) => { session.delete(k); } },
    };
    sandbox.window = sandbox;
    sandbox.addEventListener = (type, fn) => { (winL[type] = winL[type] || []).push(fn); };
    sandbox.removeEventListener = () => {};
    sandbox.document = {
      documentElement: { classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } }, getAttribute() { return null; } },
      addEventListener: (type, fn) => { (docL[type] = docL[type] || []).push(fn); },
      removeEventListener: () => {},
      dispatchEvent: (ev) => { self.events.push(ev.type); (docL[ev.type] || []).slice().forEach((fn) => fn(ev)); },
      visibilityState: 'visible',
      getElementById: () => null, querySelector: () => null,
    };
    this.ctx = vm.createContext(sandbox);
    vm.runInContext('function Event(type){ this.type = type; }', this.ctx);
    if (opts.now) sandbox.__gnNow = opts.now;
    const dir = path.join(BUILDS[build], 'assets');
    ['gn-course-a1.js', 'gn-course-a2.js', 'gn-course-b1.js', 'gn-course-b2.js', 'gn-course-c1.js', 'gn-course-c2.js', 'gn-course.js', 'gn-spell.js', 'gn-extra.js'].forEach((f) => {
      const p = path.join(dir, f);
      if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), this.ctx, { filename: build + '/' + f });
    });
    sandbox.__gnBuild = build === 'land' ? "Epu'ã 0.1 · 2026-12-22 · f9edcd" : 'build ' + build;
    sandbox.YK = { has: () => true };
    sandbox.__show = (n) => { self.shown.push(n); self.remount = n; };
    const src = fs.readFileSync(path.join(dir, 'gn-app.js'), 'utf8');
    const prelude = `
      var query = new URLSearchParams(location.search);
      var LOCAL = true; var TEST = false;
      var root = document.documentElement; var fluid = false;
      var HOME = '/'; var KEY = 'epua.v1:/';
      var C = window.gnCourse;
      var SCREENS = ['Goal','Placement','Main','Today','Levels','Progress','Teach','Compare','Drill','Exam','Words','Reading','Listening','WeekTest','Notebook','Review','ExamTab','LevelExam','Leer','Escribir','Hablar'];
      var shown = false, facesIn = true, firstIn = true;
      function open() {} function reveal() {}
      function say(name) { try { document.dispatchEvent(new Event(name)); } catch (e) {} }
      function getMore() {} function whenMore(fn) { fn(); }
      var soundSeen = []; var iPhone = false, iPad = false, standalone = false, browser = 'el navegador'; var openSheet = null;
      function show(name) { window.__show(name); }
    `;
    const footer = `
      var kit = { start: start, remember: remember, forget: forget, catchUp: catchUp, exportProgress: exportProgress, importProgress: importProgress,
        watch: function (fn) { watchers.push(fn); return function () { watchers = watchers.filter(function (f) { return f !== fn; }); }; } };
      if (typeof takes === 'function') kit.takes = takes;
      if (typeof undoPaste === 'function') kit.undoPaste = undoPaste;
      if (typeof erase === 'function') kit.erase = erase;
      if (typeof takeOver === 'function') kit.takeOver = takeOver;
      if (typeof look === 'function') kit.look = look;
      kit.pasted = function () { return typeof before !== 'undefined' && !!before; };
      kit.older = function () { return typeof older !== 'undefined' && older && !later && !TEST; };
      kit.later = function () { return typeof later !== 'undefined' && later && !(typeof stuck !== 'undefined' && stuck); };
      kit.keepPaste = function () { before = null; if (typeof dropErased === 'function') dropErased(); };
      window.gnApp = kit;
      window.__peek = function (code) { return eval(code); };
    `;
    vm.runInContext('(function () { "use strict";' + prelude + sliceOf(src, build) + footer + '})();', this.ctx, { filename: build + '/gn-app.js(slice)' });
    this.win = sandbox;
    this.C = sandbox.gnCourse;
    this.kit = sandbox.gnApp;
    this.mount();
  }
  peek(code) { return this.win.__peek(code); }
  vars() {
    const names = ['lastSaved', 'formAt', 'born', 'extras', 'newer', 'sent', 'held', 'older', 'later', 'stuck', 'before', 'ended', 'acted', 'canSave', 'restored'];
    const out = {};
    names.forEach((n) => { try { out[n] = this.peek('typeof ' + n + ' === "undefined" ? "(none)" : ' + n); } catch (e) { out[n] = '(none)'; } });
    return out;
  }
  /* the shell component */
  mount() {
    if (this.unwatch) this.unwatch();
    this.state = Object.assign(this.kit.start(), { closed: {} });
    this.drawn = this.state;
    this.h = this.C.handlers(() => this.state, (fn) => this.set(fn));
    this.unwatch = this.kit.watch(() => this.catchUp());
    this.mounts = (this.mounts || 0) + 1;
  }
  set(fn) {
    const add = typeof fn === 'function' ? fn(this.state) : fn;
    if (this.modern) { if (add && this.kit.takes(this.state, add)) this.setState(add); } else this.setState(add);
  }
  setState(add) {
    this.state = Object.assign({}, this.state, add || {});
    this.dirty = true;
  }
  /* the redraw after the state changed, and componentDidUpdate */
  render() {
    let n = 0;
    while (this.dirty && n++ < 20) {
      this.dirty = false;
      const was = this.drawn; const s = this.state; this.drawn = s;
      if (this.blind || was !== s) this.kit.remember(s);
      this.catchUp();
    }
  }
  catchUp() {
    const next = this.kit.catchUp(this.state.screen);
    if (next) this.setState(next);
  }
  /* a tap: the capture listeners mark that the learner acted, then the action, the redraw, and the timers */
  tap(fn) {
    ['pointerdown', 'click'].forEach((t) => (this.docL[t] || []).forEach((f) => f({ type: t })));
    const r = fn ? fn(this) : undefined;
    this.render();
    this.tick();
    return r;
  }
  /* run the timers (show('Shell') after replaced/import/erase) and remount the shell where asked */
  tick() {
    let n = 0;
    while ((this.timers.length || this.remount) && n++ < 20) {
      const list = this.timers; this.timers = [];
      list.forEach((t) => { try { t.fn(); } catch (e) { this.errors = (this.errors || []).concat([String(e)]); } });
      if (this.remount) { this.remount = null; this.mount(); }
      this.render();
    }
  }
  /* deliver the storage events this tab has not had yet */
  hear(max) {
    let n = 0;
    while (this.pending.length && (max == null || n < max)) {
      const e = this.pending.shift(); n++;
      (this.winL.storage || []).slice().forEach((f) => f({ key: e.key, oldValue: e.oldValue, newValue: e.newValue }));
      this.render();
      this.tick();
    }
    return n;
  }
  /* a frozen tab loses its events */
  deaf() { this.pending = []; }
  /* shown again */
  show() {
    (this.docL.visibilitychange || []).slice().forEach((f) => f({ type: 'visibilitychange' }));
    (this.winL.pageshow || []).slice().forEach((f) => f({ type: 'pageshow' }));
    this.render(); this.tick();
  }
  close() { this.closed = true; this.pending = []; }
  note() {
    /* the shell's notice, as Shell.dc.html picks it (modern builds) */
    const k = this.kit; const s = this.state; const quiet = s.screen === 'Goal' || s.screen === 'Main'; const closed = s.closed || {};
    if (!quiet) return null;
    if (this.peek('later && stuck') && !closed.stuck) return 'stuck';
    if (k.later() && !closed.later) return 'later';
    if (k.pasted()) return this.peek('before && before.took') ? 'took' : this.peek('before && before.erased') ? 'erased' : 'pasted';
    if (!closed.older && k.older()) return 'older';
    return null;
  }
}

function everyone(store) { let n = 0; let again = true; while (again && n++ < 50) { again = false; store.tabs.forEach((t) => { if (!t.closed && t.pending.length) { t.hear(); again = true; } }); } }

module.exports = { Store, Tab, KEY, BUILDS, BLIND, everyone };
