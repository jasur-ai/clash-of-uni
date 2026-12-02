/* CI-integratsiya smoke (scripts/integ.js) — WebGL o'rniga stub renderer bilan
   butun o'yin skriptini yurgizadi: top-level xatolar, TDZ/tartib buzilishi,
   async sahna qurilishi (district lazy-load, roads.bin, roofProps) shu yerda tutiladi.
   Chiqish kodi: 0 = toza (xato yo'q), 1 = xatolar topildi.
   Yurgizish: node scripts/integ.js   (avval: python3 tsue3d/build_v2.py) */
/* KAMPUS integratsiya stub-haydovchi: built kampus-app/index.html dagi skriptlarni
   Node'da yurgizadi — WebGL o'rniga stub renderer. Maqsad: top-level xatolarni tutish
   (v0.28 dagi qora ekran kabi TDZ/tartib xatolari). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '..', 'kampus-app');
const html = fs.readFileSync(path.join(APP, 'index.html'), 'utf8');

const errors = [];
const warns = [];
function log(tag, e) { const s = (e && e.stack) || String(e); errors.push(tag + ': ' + s); }

function make2D(canvas) {
  const grad = { addColorStop() {} };
  return {
    canvas, fillStyle: '', strokeStyle: '', lineWidth: 1, lineCap: 'round', lineJoin: 'round',
    font: '', textAlign: '', textBaseline: '', globalAlpha: 1, globalCompositeOperation: 'source-over',
    shadowColor: '', shadowBlur: 0, imageSmoothingEnabled: true,
    save() {}, restore() {}, translate() {}, rotate() {}, scale() {}, setTransform() {}, resetTransform() {},
    clearRect() {}, fillRect() {}, strokeRect() {}, fillText() {}, strokeText() {},
    measureText(t) { return { width: String(t || '').length * 8 }; },
    beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, quadraticCurveTo() {}, bezierCurveTo() {},
    arc() {}, ellipse() {}, rect() {}, roundRect() {}, arcTo() {},
    fill() {}, stroke() {}, clip() {}, drawImage() {},
    createLinearGradient() { return grad; }, createRadialGradient() { return grad; }, createPattern() { return {}; },
    getImageData(x, y, w, h) { return { data: new Uint8ClampedArray(Math.max(4, w * h * 4)), width: w, height: h }; },
    putImageData() {},
  };
}
function makeEl(tag) {
  const el = {
    tagName: String(tag || 'div').toUpperCase(), children: [], style: {}, dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    setAttribute() {}, getAttribute() { return null; }, removeAttribute() {},
    appendChild(c) { el.children.push(c); return c; }, removeChild() { return null; }, remove() {},
    addEventListener() {}, removeEventListener() {}, setPointerCapture() {}, releasePointerCapture() {},
    getContext(t) { if (t === '2d') return make2D(el); return null; },
    getBoundingClientRect() { return { left: 0, top: 0, right: 1280, bottom: 800, width: 1280, height: 800, x: 0, y: 0 }; },
    querySelector() { return makeEl('div'); },
    querySelectorAll() { return { forEach() {}, length: 0, item() { return null; } }; },
    insertAdjacentHTML() {}, focus() {}, blur() {}, click() {}, scrollIntoView() {},
    width: 300, height: 150, value: '', checked: false, disabled: false, textContent: '', innerHTML: '',
  };
  return el;
}

const rafQueue = [];
const sandbox = {};
sandbox.window = sandbox;
sandbox.self = sandbox;
sandbox.globalThis = sandbox;
sandbox.console = {
  log: (...a) => { if (process.env.VERBOSE) console.log('[log]', ...a); },
  warn: (...a) => { warns.push(a.join(' ')); if (process.env.VERBOSE) console.log('[warn]', ...a); },
  error: (...a) => { errors.push('[console.error] ' + a.join(' ')); },
  info: () => {}, debug: () => {},
};
sandbox.navigator = { maxTouchPoints: 0, userAgent: 'node-harness', language: 'uz', platform: 'Linux' };
sandbox.innerWidth = 1280; sandbox.innerHeight = 800; sandbox.devicePixelRatio = 1;
sandbox.MutationObserver = class { constructor(cb) {} observe() {} disconnect() {} takeRecords() { return []; } };
sandbox.ResizeObserver = class { constructor(cb) {} observe() {} unobserve() {} disconnect() {} };
sandbox.addEventListener = () => {};
sandbox.removeEventListener = () => {};
sandbox.dispatchEvent = () => true;
sandbox.location = { protocol: 'https:', host: 'harness', href: 'https://harness/', pathname: '/' };
sandbox.localStorage = { getItem: () => null, setItem() {}, removeItem() {}, clear() {} };
sandbox.atob = s => Buffer.from(s, 'base64').toString('binary');
sandbox.btoa = s => Buffer.from(s, 'binary').toString('base64');
sandbox.requestAnimationFrame = cb => { rafQueue.push(cb); return rafQueue.length; };
sandbox.cancelAnimationFrame = () => {};
sandbox.Image = function Image() { return makeEl('img'); };
sandbox.fetch = async (url) => {
  const p = String(url).split('?')[0];
  const file = path.join(APP, p);
  if (p.startsWith('data/') || p === 'assets/avatar.glb') {
    if (fs.existsSync(file)) {
      const buf = fs.readFileSync(file);
      return {
        ok: true, status: 200, url: p,
        arrayBuffer: async () => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength),
        text: async () => buf.toString('utf8'),
        json: async () => JSON.parse(buf.toString('utf8')),
        blob: async () => buf,
      };
    }
    return { ok: false, status: 404, url: p, arrayBuffer: async () => { throw new Error('HTTP 404 ' + p); }, text: async () => '404', json: async () => { throw new Error('HTTP 404'); } };
  }
  throw new Error('offline harness: ' + p);
};
sandbox.document = {
  readyState: 'complete', hidden: false, visibilityState: 'visible',
  body: makeEl('body'), head: makeEl('head'), documentElement: makeEl('html'),
  createElement: t => makeEl(t), createElementNS: (ns, t) => makeEl(t),
  getElementById: id => makeEl('canvas'),
  querySelector: s => makeEl('div'),
  querySelectorAll: s => ({ forEach() {}, length: 0, item() { return null; } }),
  addEventListener() {}, removeEventListener() {},
};
sandbox.setTimeout = (cb, ms) => setTimeout(cb, ms);
sandbox.setInterval = (cb, ms) => setInterval(cb, ms);
sandbox.clearTimeout = clearTimeout; sandbox.clearInterval = clearInterval;
sandbox.performance = performance;
vm.createContext(sandbox);

/* skript bloklarini ajratamiz */
const blocks = [];
for (const m of html.matchAll(/<script>/g)) {
  const j = html.indexOf('</script>', m.index + 8);
  blocks.push(html.slice(m.index + 8, j));
}
console.log('script bloklari:', blocks.length);

function injectRendererStub() {
  try {
    vm.runInContext(`
      THREE.WebGLRenderer = class {
        constructor() { this.shadowMap = {}; this.capabilities = { getMaxAnisotropy: () => 4, isWebGL2: true }; }
        setPixelRatio() {} setSize() {} setClearColor() {} render() {} dispose() {}
        setAnimationLoop() {} getContext() { return {} }
      };
    `, sandbox, { filename: 'renderer-stub.js' });
    console.log('renderer stub ok');
  } catch (e) { log('renderer-stub', e); }
}

for (let i = 0; i < blocks.length; i++) {
  const b = blocks[i];
  if (b.includes('serviceWorker')) { console.log('skip: sw registratsiyasi (block', i + ')'); continue; }
  if (i === 1) injectRendererStub();   // three (0) yuklandi — WebGL stub qo'yiladi
  try {
    vm.runInContext(b, sandbox, { filename: 'block-' + i + '.js' });
    console.log('OK block', i, '(' + b.length + ' bayt)');
  } catch (e) {
    log('block ' + i, e);
    if (i <= 1) { console.error('KRITIK blok yiqildi:', i); break; }
  }
}

(async () => {
  let t = 1000;
  for (let f = 0; f < 12; f++) {
    const q = rafQueue.splice(0, rafQueue.length);
    t += 16.7;
    for (const cb of q) { try { cb(t); } catch (e) { log('frame ' + f, e); } }
  }
  console.log('frames 12 ta yurgizildi');
  await new Promise(r => setTimeout(r, 2600));
  t = 1600;
  for (let f = 0; f < 4; f++) {
    const q = rafQueue.splice(0, rafQueue.length);
    t += 16.7;
    for (const cb of q) { try { cb(t); } catch (e) { log('frame-post ' + f, e); } }
  }
  /* async district feth'lari tugashini kutamiz */
  await new Promise(r => setTimeout(r, 1500));
  process.on('unhandledRejection', (r) => log('unhandledRejection', r));
  const diag = vm.runInContext(`({
    CITY_LIGHT_N: window.CITY_LIGHT_N,
    ROOF_PROPS_N: window.ROOF_PROPS_N,
    TREE_N: window.TREE_N,
    BENCH_N: window.BENCH_N,
    KIOSK_N: window.KIOSK_N,
    BUSH_N: window.BUSH_N,
    STREET_LAMP_N: window.STREET_LAMP_N,
    ROAD_PATCHES: window.ROAD_PATCHES,
    SEASON: window.SEASON,
    phase: window.DAYNIGHT && window.DAYNIGHT.phase,
    SNOW_visible: window.SNOW && window.SNOW.visible,
    propsCutT: window.EXTRA_TREES_CUT_ROADS,
    propsCutL: window.EXTRA_LAMPS_CUT_ROADS,
    benchCut: window.BENCH_CUT_ROADS,
    kioskCut: window.KIOSK_CUT_ROADS,
    LANES: window.LANES,
    TREES: Array.isArray(window.TREES) ? window.TREES.length : null,
    SNOW_LEVEL: window.SNOW_LEVEL,
    TOUR_N: window.TOUR_N,
  })`, sandbox);
  console.log('diag:', JSON.stringify(diag));
  console.log('\n================= INTEGRATSIYA HISOBOTI =================');
  console.log('xato soni:', errors.length);
  for (const e of errors.slice(0, 8)) console.log('\n-----\n' + String(e).split('\n').slice(0, 7).join('\n'));
  console.log('======================================================');
  process.exit(errors.length ? 1 : 0);
})().catch(e => { console.error('HARNESS CRASH:', e); process.exit(2); });
