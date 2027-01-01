/* TOSHKENT-3D — renderer yadrosi (P4.1) + kvadrant streaming (P4.2).
 *
 * P4.1: WebGL2, CDN/kutubxona yo'q, DPR ≤ 2, GLB'ni o'zi o'qiydi,
 *       normallar fragmentda dFdx/dFdy (GLB'da normal yo'q).
 * P4.2: 45 kvadrant sahna alohida boshqariladi —
 *       · frustum culling: ko'rinmaydigan sahna umuman chizilmaydi;
 *       · lazy upload: GPU buferi faqat sahna birinchi marta ko'ringanda yaratiladi;
 *       · LRU eviction: bufer byudjeti (default 96 MB, ?budget= bilan) oshsa,
 *         eng uzoq ishlatilmagan sahna buferlari bo'shatiladi (dispose).
 *
 * HALOL CHEGARA: bitta GLB fayl ichida 45 sahna bor, shuning uchun tarmoq
 * darajasida bo'laklab yuklash IMKONSIZ — bu P4.2 ning hozirgi ko'lami: GPU
 * xotirasi va draw call darajasidagi streaming. Tarmoq darajasi (har kvadrant
 * alohida fayl + HTTP range) P8 CDN bosqichida, alohida fayllar chiqarilgach.
 */
'use strict';

const QS = new URLSearchParams(location.search);
/* Xavfsizlik: URL paramlari bilan faqat shu sayt (same-origin) faylini yuklash mumkin.
   Tashqi domen yoki boshqa protokol (javascript:, data:, https://evil) rad etiladi. */
function mahalliyUrl(v, def) {
  if (typeof v !== 'string' || !v) return def;
  let u;
  try { u = new URL(v, location.href); } catch (e) { return def; }
  if (u.origin !== location.origin) return def;
  return u.href;
}
const URL_GLB = mahalliyUrl(QS.get('glb'), '../out/toshkent_kvadrant.glb');
const URL_LOD0 = mahalliyUrl(QS.get('glb0'), '../out/toshkent_massa_lod0.glb');
const LOD_MAJBUR = QS.get('lod') === '0' ? 'lod0' : (QS.get('lod') === '2' ? 'lod2' : null);
const INST_ON = QS.get('inst') !== '0';                 /* P4.4: instansiya (1 draw) */
const INST_MAX = Math.max(0, Number(QS.get('instn') || 0)) || Infinity;
const URL_INST = mahalliyUrl(QS.get('instf'), '../out/instans_bin.bin');
const IMP_ON = QS.get('imp') === '1';                    /* P4.5: 300 m+ impostor — standart HOLATDA O'CHIQ */
const IMP_MASOFA = Math.max(50, Number(QS.get('impm') || 300));   /* chegara, metr */
const URL_IMPA = mahalliyUrl(QS.get('impf'), '../out/toshkent_kv_impostor.png');
const URL_IMPJ = mahalliyUrl(QS.get('impj'), '../data/curated/impostor_kv_xulosa.json');
const YOL_ON = QS.get('yol') !== '0';                    /* P3.9: yo'l tarmog'i */
const URL_YOL = mahalliyUrl(QS.get('yolf'), '../out/roads.glb');
const NAV_ON = QS.get('nav') !== '0';                    /* P5.3: navigatsiya grafigi */
const DARAXT_ON = QS.get('daraxt') !== '0';              /* P3.10: yashillik */
const MAT_BYUDJET = (+QS.get('matbudget') || 64) * 1048576;   /* P4.7: tekstura byudjeti */
const URL_DARAXT = mahalliyUrl(QS.get('daraxtf'), '../out/daraxtlar.bin');
const URL_NAV = mahalliyUrl(QS.get('navf'), '../out/nav_graf.bin');
/* P5.4: kampus binolari (M1–M7) */
const KAMPUS_ON = QS.get('kampus') !== '0';
const URL_KAMPUS = mahalliyUrl(QS.get('kampusf'), '../out/kampuslar.bin');
/* P5.5: xarita + qidiruv + kartochka */
const UI_ON = QS.get('ui') !== '0';
const URL_QIDIRUV = mahalliyUrl(QS.get('qidiruvf'), '../out/qidiruv.json');
/* P5.6: holat havolasi — ?h=H1.… (yoki #h=H1.…) */
const HOLAT_KOD = QS.get('h') || (location.hash.indexOf('#h=') === 0
  ? decodeURIComponent(location.hash.slice(3)) : null);
const HUD_ON = QS.get('hud') !== '0';                   /* P6.3: vizual regressiyada HUD o'chiriladi */
const SOYA_ON = QS.get('soya') !== '0';                   /* P4.6: keshlangan soya xaritasi */
const SOYA_N = Math.max(512, Number(QS.get('soyan') || 1536));
const YER_ON = QS.get('yer') !== '0';                    /* soya tushadigan yer tekisligi */
let BENCH_N = Math.max(0, Number(QS.get('bench') || 0));   /* kadr vaqti o'lchovi */
const DPR_CAP = 2;
const BUF_MB = Math.max(1, Number(QS.get('budget') || 96));   /* GPU bufer byudjeti */
const BYUDJET = BUF_MB * 1048576;

const canvas = document.getElementById('q');
const $ = (id) => document.getElementById(id);
const holat = {
  fps: 0, p95: 0, draw: 0, tri: 0, vtx: 0, dpr: 1, w: 0, h: 0,
  gpu: '—', bayt: 0, mesh: 0, sahna: 0, tayyor: false, xato: null, kadr: 0,
  korinadi: 0, culled: 0, bufer_bayt: 0, bufer_mb: 0, upload: 0, evict: 0,
  byudjet_mb: BUF_MB, yuklash_ms: 0, olcham: [0, 0, 0], bosh_masofa: 2600,
  tri_chizilgan: 0, lod: 'lod2', lod_almash: 0, lod0_holat: 'kutmoqda', lod0_bayt: 0,
  lod0_draw: 0, inst_soni: 0, inst_draw: 0, inst_tri: 0, inst_holat: 'kutmoqda', inst_bayt: 0,
  imp_soni: 0, imp_draw: 0, imp_holat: IMP_ON ? 'kutmoqda' : "o'chiq", imp_bayt: 0, imp_geo: 0,
  nav_holat: NAV_ON ? 'kutmoqda' : "o'chiq", nav_tugun: 0, nav_qirra: 0, nav_bayt: 0,
  nav_marshrut_m: 0, nav_tugun_soni: 0, nav_vaqt: 0, nav_draw: 0,
  daraxt_holat: DARAXT_ON ? 'kutmoqda' : "o'chiq", daraxt_soni: 0, daraxt_draw: 0,
  daraxt_tri: 0, daraxt_bayt: 0, daraxt_turlar: null,
  mat_aktiv: 0, mat_tekstura: 0, mat_bayt: 0, mat_bosh: 0, mat_siyosat: 0,
  yol_holat: YOL_ON ? 'kutmoqda' : "o'chiq", yol_draw: 0, yol_seg: 0, yol_bayt: 0, yol_km: 0,
  soya_holat: SOYA_ON ? 'kutmoqda' : "o'chiq", soya_n: 0, soya_qurish: 0, soya_ms: 0,
  soya_texel: 0, soya_vram: 0, soya_draw: 0, soya_tri: 0, bench: null,
  kam_rejim: 'orbit', kam_x: 0, kam_y: 0, kam_z: 1.7, kam_yurgan: 0, kol_stat: null,
  kol_holat: "kutmoqda", kol_soni: 0, kol_bayt: 0, kol_hujayra: 0,
  ui_holat: UI_ON ? 'kutmoqda' : "o'chiq", ui_obyekt: 0, ui_turlar: 0,
  kampus_holat: KAMPUS_ON ? 'kutmoqda' : "o'chiq", kampus_bino: 0, kampus_draw: 0,
  kampus_tri: 0, kampus_bayt: 0, kampus_qurilgan: 0, kampus_soni: 0,
};

function xato(matn) {
  holat.xato = matn;
  const e = $('xato');
  e.style.display = 'block';
  e.textContent = matn;
  console.error(matn);
}

/* ---------- GLB o'qish ---------- */
function glb_och(buf) {
  const dv = new DataView(buf);
  if (dv.getUint32(0, true) !== 0x46546c67) throw new Error('GLB magic emas');
  const uzun = dv.getUint32(8, true);
  let o = 12, json = null, bin = null;
  while (o < uzun) {
    const cl = dv.getUint32(o, true), ct = dv.getUint32(o + 4, true);
    const b = new Uint8Array(buf, o + 8, cl);
    if (ct === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(b));
    else if (ct === 0x004e4942) bin = b;
    o += 8 + cl + ((4 - (cl % 4)) % 4);
  }
  if (!json || !bin) throw new Error('GLB chunk yetishmaydi');
  return { json, bin };
}

const TEK = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
const OLCH = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

function acc_korin(J, bin, i) {
  const a = J.accessors[i], bv = J.bufferViews[a.bufferView];
  const n = OLCH[a.type], T = TEK[a.componentType];
  const off = (bv.byteOffset || 0) + (a.byteOffset || 0);
  const bayt = a.count * n * T.BYTES_PER_ELEMENT;
  const xom = bin.slice(off, off + bayt);
  return { d: new T(xom.buffer, xom.byteOffset, a.count * n), n, T, norm: !!a.normalized, count: a.count, bayt };
}

/* ---------- WebGL2 ---------- */
const gl = canvas.getContext('webgl2', {
  antialias: QS.get('aa') !== '0', alpha: false, depth: true,
  preserveDrawingBuffer: QS.get('pdb') === '1', powerPreference: 'high-performance',
});
if (!gl) throw new Error('WebGL2 yo\'q');

const VS = `#version 300 es
in vec3 aPos;
in vec4 aCol;
uniform mat4 uVP;
out vec4 vCol;
out vec3 vPos;
void main(){
  vCol = aCol;
  vPos = aPos;
  gl_Position = uVP * vec4(aPos, 1.0);
}`;

const FS = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec4 vCol;
in vec3 vPos;
uniform vec3 uQuyosh;
uniform vec3 uOsmon;
uniform vec3 uYer;
uniform float uTomK;
uniform mat4 uSoyaMat;
uniform sampler2D uSoyaTex;
uniform float uSoyaOn;
uniform float uSoyaTexel;
uniform float uSoyaDbg;
uniform float uSoyaPcf;
out vec4 outColor;
float soya_koef(){
  if (uSoyaOn < 0.5) return 1.0;
  vec4 q = uSoyaMat * vec4(vPos, 1.0);
  vec3 u = q.xyz / q.w * 0.5 + 0.5;              /* -1..1 → 0..1 */
  if (u.x <= 0.0 || u.x >= 1.0 || u.y <= 0.0 || u.y >= 1.0 || u.z >= 1.0) return 1.0;
  float bias = 0.0018 + 0.0035 * (1.0 - abs(dot(normalize(cross(dFdx(vPos), dFdy(vPos))), normalize(uQuyosh))));
  if (uSoyaPcf < 0.5) {                       /* tejamkor: 1 namuna */
    float d1 = texture(uSoyaTex, u.xy).r;
    return (u.z - bias <= d1) ? 1.0 : 0.0;
  }
  float sum = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      float d = texture(uSoyaTex, u.xy + vec2(float(i), float(j)) * uSoyaTexel).r;
      sum += (u.z - bias <= d) ? 1.0 : 0.0;
    }
  }
  return sum / 9.0;
}
void main(){
  vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
  float yum = abs(n.z) > 0.72 ? 1.0 : 0.0;
  float ndl = max(dot(n, normalize(uQuyosh)), 0.0);
  float sk = soya_koef();                          /* P4.6: 0 = soya, 1 = yorug' */
  vec3 yorug = uOsmon * (0.62 + 0.38 * n.z) + uYer * max(-n.z, 0.0) * 0.16;
  vec3 rang = vCol.rgb * (yorug + ndl * 0.52 * mix(0.35, 1.0, sk));
  rang = mix(rang, rang * 1.08 + 0.055, yum * uTomK);
  if (uSoyaDbg > 0.5) { outColor = vec4(vec3(sk), 1.0); return; }   /* diagnostika: soya koeffitsienti */
  outColor = vec4(rang, 1.0);
}`;

function shader(tur, src) {
  const s = gl.createShader(tur);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}
let prog = gl.createProgram();
gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
gl.linkProgram(prog);
if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
gl.useProgram(prog);

const FS2 = `#version 300 es
precision highp float;
in vec4 vCol;
in vec3 vPos;
out vec4 outColor;
void main(){
  vec3 n = normalize(vec3(0.0, 0.0, 1.0));
  outColor = vec4(vCol.rgb * 0.95, 1.0);
}`;
const prog2 = gl.createProgram();
gl.attachShader(prog2, shader(gl.VERTEX_SHADER, VS));
gl.attachShader(prog2, shader(gl.FRAGMENT_SHADER, FS2));
gl.linkProgram(prog2);
const DERIVSIZ = QS.get('derivsiz') === '1';
const FAOL = DERIVSIZ ? prog2 : prog;
gl.useProgram(FAOL);
if (QS.get('cullsiz') === '1') gl.disable(gl.CULL_FACE);
if (QS.get('chuqurliksiz') === '1') gl.disable(gl.DEPTH_TEST);

const loc = {
  aPos: gl.getAttribLocation(FAOL, 'aPos'),
  aCol: gl.getAttribLocation(FAOL, 'aCol'),
  uVP: gl.getUniformLocation(FAOL, 'uVP'),
  uQuyosh: gl.getUniformLocation(FAOL, 'uQuyosh'),
  uOsmon: gl.getUniformLocation(FAOL, 'uOsmon'),
  uYer: gl.getUniformLocation(FAOL, 'uYer'),
  uTomK: gl.getUniformLocation(FAOL, 'uTomK'),
  uSoyaMat: gl.getUniformLocation(FAOL, 'uSoyaMat'),
  uSoyaTex: gl.getUniformLocation(FAOL, 'uSoyaTex'),
  uSoyaOn: gl.getUniformLocation(FAOL, 'uSoyaOn'),
  uSoyaTexel: gl.getUniformLocation(FAOL, 'uSoyaTexel'),
  uSoyaDbg: gl.getUniformLocation(FAOL, 'uSoyaDbg'),
  uSoyaPcf: gl.getUniformLocation(FAOL, 'uSoyaPcf'),
};
if (loc.uSoyaOn) gl.uniform1f(loc.uSoyaOn, 0.0);
gl.uniform3f(loc.uQuyosh, -0.48, 0.62, 0.62);
gl.uniform3f(loc.uOsmon, 0.78, 0.84, 0.92);
gl.uniform3f(loc.uYer, 0.62, 0.58, 0.53);
gl.uniform1f(loc.uTomK, 1.0);
gl.enable(gl.DEPTH_TEST);
gl.enable(gl.CULL_FACE);
gl.cullFace(gl.BACK);

/* ---------- P4.4: instans programmasi va buferlari ---------- */
const VS_INST = `#version 300 es
in vec3 aPos;
in vec4 aCol;
in vec4 aInst;          /* x, y, balandlik, masshtab */
in float aRot;
uniform mat4 uVP;
uniform float uInstOn;  /* 1 = per-instance atribut, 0 = uniform (naive) */
uniform vec4 uInst;
uniform float uRot;
out vec4 vCol;
out vec3 vPos;
void main(){
  vec4 I = mix(uInst, aInst, uInstOn);
  float R = mix(uRot, aRot, uInstOn);
  float c = cos(R), s = sin(R);
  vec3 p = aPos * vec3(I.w, I.w, I.z);
  p = vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
  p += vec3(I.x, I.y, 0.0);
  vCol = aCol; vPos = p;
  gl_Position = uVP * vec4(p, 1.0);
}`;
const FS_INST = `#version 300 es
precision highp float;
in vec4 vCol;
in vec3 vPos;
uniform vec3 uQuyosh;
out vec4 outColor;
void main(){
  vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
  float ndl = max(dot(n, normalize(uQuyosh)), 0.0);
  outColor = vec4(vCol.rgb * (0.70 + 0.45 * ndl), 1.0);
}`;
let progI = gl.createProgram();
gl.attachShader(progI, shader(gl.VERTEX_SHADER, VS_INST));
gl.attachShader(progI, shader(gl.FRAGMENT_SHADER, FS_INST));
gl.linkProgram(progI);
if (!gl.getProgramParameter(progI, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(progI));
const locI = {
  aPos: gl.getAttribLocation(progI, 'aPos'), aCol: gl.getAttribLocation(progI, 'aCol'),
  aInst: gl.getAttribLocation(progI, 'aInst'), aRot: gl.getAttribLocation(progI, 'aRot'),
  uVP: gl.getUniformLocation(progI, 'uVP'), uInstOn: gl.getUniformLocation(progI, 'uInstOn'),
  uInst: gl.getUniformLocation(progI, 'uInst'), uRot: gl.getUniformLocation(progI, 'uRot'),
  uQuyosh: gl.getUniformLocation(progI, 'uQuyosh'),
};
let instPartiya = null;

async function instans_yukla() {
  try {
    const r = await fetch(URL_INST);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = await r.arrayBuffer();
    const o = INSTANS.oqi(buf);
    const mesh = INSTANS.ustun_mesh();

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.pos, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locI.aPos);
    gl.vertexAttribPointer(locI.aPos, 3, gl.FLOAT, false, 0, 0);
    const cb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cb);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.col, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locI.aCol);
    gl.vertexAttribPointer(locI.aCol, 4, gl.UNSIGNED_BYTE, true, 0, 0);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.idx, gl.STATIC_DRAW);
    const nb = gl.createBuffer();                     /* per-instance: 5 float */
    gl.bindBuffer(gl.ARRAY_BUFFER, nb);
    gl.bufferData(gl.ARRAY_BUFFER, o.d, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locI.aInst);
    gl.vertexAttribPointer(locI.aInst, 4, gl.FLOAT, false, 20, 0);
    gl.vertexAttribDivisor(locI.aInst, 1);
    gl.enableVertexAttribArray(locI.aRot);
    gl.vertexAttribPointer(locI.aRot, 1, gl.FLOAT, false, 20, 16);
    gl.vertexAttribDivisor(locI.aRot, 1);
    gl.bindVertexArray(null);

    instPartiya = { vao, soni: mesh.idx.length, tri: mesh.tri, n: Math.min(o.soni, INST_MAX),
                    d: o.d, bayt: mesh.pos.byteLength + mesh.col.byteLength + mesh.idx.byteLength + o.bayt };
    holat.inst_soni = o.soni;
    holat.inst_holat = 'tayyor';
    holat.inst_bayt = instPartiya.bayt;
  } catch (e) {
    holat.inst_holat = 'xato: ' + e.message;
  }
}

const debug = gl.getExtension('WEBGL_debug_renderer_info');
holat.gpu = debug ? String(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)).slice(0, 46) : 'yashirin';

/* ---------- matritsalar ---------- */
function persp(fov, asp, yaqin, uzoq) {
  const f = 1 / Math.tan(fov / 2), nf = 1 / (yaqin - uzoq);
  return new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (uzoq + yaqin) * nf, -1, 0, 0, 2 * uzoq * yaqin * nf, 0]);
}
function qarash(ko, nis, yuq) {
  const z = norm([ko[0] - nis[0], ko[1] - nis[1], ko[2] - nis[2]]);
  const x = norm(kross(yuq, z));
  const y = kross(z, x);
  return new Float32Array([
    x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0,
    -dot(x, ko), -dot(y, ko), -dot(z, ko), 1]);
}
function kopaytir(a, b) {
  const o = new Float32Array(16);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    let s = 0;
    for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k];
    o[i * 4 + j] = s;
  }
  return o;
}
const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const kross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/* frustum tekisliklari (Gribb–Hartmann), VP dan */
function tekispliklar(m) {
  const p = (a, b, c, d) => {
    const l = Math.hypot(a, b, c) || 1;
    return [a / l, b / l, c / l, d / l];
  };
  return [
    p(m[3] + m[0], m[7] + m[4], m[11] + m[8], m[15] + m[12]),   /* chap */
    p(m[3] - m[0], m[7] - m[4], m[11] - m[8], m[15] - m[12]),   /* o'ng */
    p(m[3] + m[1], m[7] + m[5], m[11] + m[9], m[15] + m[13]),   /* past */
    p(m[3] - m[1], m[7] - m[5], m[11] - m[9], m[15] - m[13]),   /* yuqori */
    p(m[3] + m[2], m[7] + m[6], m[11] + m[10], m[15] + m[14]),  /* yaqin */
    p(m[3] - m[2], m[7] - m[6], m[11] - m[10], m[15] - m[14]),  /* uzoq */
  ];
}

/* AABB ni frustumga tekshirish: to'liq tashqarida bo'lsa — ko'rinmaydi */
function ichkarida(t, b) {
  for (const pl of t) {
    const px = pl[0] > 0 ? b[3] : b[0];
    const py = pl[1] > 0 ? b[4] : b[1];
    const pz = pl[2] > 0 ? b[5] : b[2];
    if (pl[0] * px + pl[1] * py + pl[2] * pz + pl[3] < 0) return false;
  }
  return true;
}

/* ---------- kamera ---------- */
/* P5.1: 1-shaxs / erkin kamera — viewer/kamera.js, kolliziya — viewer/kolliziya.js (P5.2) */
const KAM = (typeof KAMERA !== 'undefined') ? KAMERA.yarat({ z: 1.7 }) : null;
const TUGMA = Object.create(null);
let KOLB = null;          // yuklangan kolliziya to'plami
let YURISH_ON = false;    // false = orbital ko'rinish (avvalgi xatti-harakat)
const KAM_URL = mahalliyUrl(QS.get('kolf'), '../out/kolliziya.bin');
async function kolliziya_yukla() {
  if (typeof KOL === 'undefined' || !KAM) { holat.kol_holat = "yo'q"; return; }
  try {
    const r = await fetch(KAM_URL);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const b = await r.arrayBuffer();
    const m = KOL.yukle(b);
    KOLB = KOL;
    holat.kol_holat = 'tayyor';
    holat.kol_soni = m.soni;
    holat.kol_bayt = m.bayt;
    holat.kol_hujayra = m.xesh_hujayra;
  } catch (e) {
    holat.kol_holat = 'xato: ' + e.message;
  }
}
function yurish_yoq() {
  YURISH_ON = !YURISH_ON;
  if (YURISH_ON && KAM) {
    /* orbital kameradan turgan joyga tushamiz */
    KAM.x = kam.nis[0]; KAM.y = kam.nis[1];
    KAMERA.teleport(KAM, KAM.x, KAM.y, undefined, KOLB);
    KAM.yaw = kam.yaw; KAM.pitch = 0.02;   /* orbital balandlik burchagi 1-shaxsga ko'chirilmaydi */
  }
  holat.kam_rejim = YURISH_ON ? KAM.rejim : 'orbit';
  const e = $('m-yur');
  if (e) e.textContent = YURISH_ON ? (KAM.rejim === 'birinchi' ? '1-shaxs' : 'erkin') : 'orbit';
  return holat.kam_rejim;
}
const kam = { yaw: -Math.PI / 2 - 0.22, pitch: 0.88, dist: 2600, ko: [0, 0, 0], nis: [0, 0, 0] };
function kamera_yangi() {
  if (YURISH_ON && KAM) {
    const o = KAMERA.korinish(KAM);
    kam.ko = [o.ko[0] - o.qara[0], o.ko[1] - o.qara[1], o.ko[2] - o.qara[2]];
    kam.nis = o.ko.slice();
    kam.dist = 1.0;
    return;
  }
  const p = Math.min(Math.max(kam.pitch, 0.25), 1.45);
  const cx = Math.cos(kam.yaw), sx = Math.sin(kam.yaw);
  const cp = Math.cos(p), sp = Math.sin(p);
  kam.ko = [kam.dist * cp * cx, kam.dist * cp * sx, kam.dist * sp];
}

/* ---------- yuklash (P4.2: bitta fetch, lazy GPU upload) ---------- */
let J = null, BIN = null;
let sahnalar = [];
let markaz = [0, 0, 0];
let sanoq = 0;

async function yukla() {
  const t0 = performance.now();
  const r = await fetch(URL_GLB);
  if (!r.ok) throw new Error('GLB yuklanmadi: HTTP ' + r.status);
  const buf = await r.arrayBuffer();
  holat.bayt = buf.byteLength;
  const { json, bin } = glb_och(buf);
  J = json; BIN = bin;
  window.__DBG_J = J; window.__DBG_BIN = BIN; window.__acc_korin = acc_korin;

  let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  sahnalar = (json.scenes || []).map((s) => {
    const node = json.nodes[s.nodes[0]];
    const prim = json.meshes[node.mesh].primitives[0];
    const pos = json.accessors[prim.attributes.POSITION];
    const ex = s.extras || {};
    const bb = ex.bbox && ex.bbox.length === 4 ? ex.bbox : [pos.min[0], pos.min[1], pos.max[0], pos.max[1]];
    const bbox = [bb[0], bb[1], bb[2], bb[3], Math.min(0, pos.min[2]), pos.max[2]];
    for (let k = 0; k < 3; k++) {
      mn[k] = Math.min(mn[k], bbox[k === 2 ? 2 : k === 0 ? 0 : 1]);
    }
    return {
      nom: s.name, mesh: node.mesh, prim, bbox, J: json, BIN: bin,
      tri: json.accessors[prim.indices].count / 3,
      vtx: pos.count,
      partiya: null, oxirgi: -1, bayt: 0,
    };
  });
  mx = [-1e9, -1e9, -1e9];
  for (const s of sahnalar) {
    mn[0] = Math.min(mn[0], s.bbox[0]); mn[1] = Math.min(mn[1], s.bbox[1]);
    mx[0] = Math.max(mx[0], s.bbox[2]); mx[1] = Math.max(mx[1], s.bbox[3]);
    mx[2] = Math.max(mx[2], s.bbox[5]);
  }

  const FAQAT = QS.get('faqat');
  if (FAQAT !== null && FAQAT !== undefined && FAQAT !== '') {
    const i = Number(FAQAT) | 0;
    sahnalar = [sahnalar[i]];
    const b = sahnalar[0].bbox;
    mn = [b[0], b[1], 0]; mx = [b[2], b[3], b[5]];
  }
  holat.sahna = sahnalar.length;
  holat.mesh = sahnalar.length;
  holat.tri = sahnalar.reduce((a, s) => a + s.tri, 0);
  holat.vtx = sahnalar.reduce((a, s) => a + s.vtx, 0);
  holat.sahna_bbox = [Math.round(mn[0]), Math.round(mn[1]), Math.round(mx[0]), Math.round(mx[1])];
  markaz = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, 0];
  kam.nis = markaz.slice();
  const diag = Math.hypot(mx[0] - mn[0], mx[1] - mn[1]);
  kam.dist = Math.min(Math.max(0.60 * diag / Math.tan(0.36), 900), 9000);
  holat.bosh_masofa = kam.dist;
  holat.olcham = [mx[0] - mn[0], mx[1] - mn[1], mx[2]].map((v) => Math.round(v));
  holat.yuklash_ms = Math.round(performance.now() - t0);
  try { if (!yerPartiya) yer_qur(); } catch (e) { holat.soya_holat = 'yer xato: ' + e.message; }
  holat.tayyor = true;
}

/* ---------- P4.5: impostor qatlami (300 m+) ---------- */
const VS_IMP = `#version 300 es
in vec3 aPos;
in vec2 aUV;
uniform mat4 uVP;
out vec2 vUV;
void main(){ vUV = aUV; gl_Position = uVP * vec4(aPos, 1.0); }`;
const FS_IMP = `#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D uTex;
out vec4 outColor;
void main(){ outColor = vec4(texture(uTex, vUV).rgb, 1.0); }`;
const progImp = gl.createProgram();
gl.attachShader(progImp, shader(gl.VERTEX_SHADER, VS_IMP));
gl.attachShader(progImp, shader(gl.FRAGMENT_SHADER, FS_IMP));
gl.linkProgram(progImp);
if (!gl.getProgramParameter(progImp, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(progImp));
const locImp = {
  aPos: gl.getAttribLocation(progImp, 'aPos'), aUV: gl.getAttribLocation(progImp, 'aUV'),
  uVP: gl.getUniformLocation(progImp, 'uVP'), uTex: gl.getUniformLocation(progImp, 'uTex'),
};
let impPartiya = null;

async function impostor_yukla() {
  try {
    const [rj, ri] = await Promise.all([fetch(URL_IMPJ), fetch(URL_IMPA)]);
    if (!rj.ok || !ri.ok) throw new Error('HTTP ' + rj.status + '/' + ri.status);
    const meta = await rj.json();
    const blob = await ri.blob();
    const bmp = await createImageBitmap(blob);
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    /* P4.7: tekstura material registriga o'tadi — egasi MAT, dispose siyosati shu yerda */
    if (window.MAT) {
      MAT.belgila(gl);
      const mimp = MAT.ol('impostor', { albedo: '#ffffff', dagallik: 1.0, metallik: 0.0 });
      MAT.tekstura(mimp, tex, (bmp.width * bmp.height * 4) | 0);
      holat.mat_impostor = mimp.kalit;
    }

    /* 4 rakurs × N sahna: statik to'rtburchaklar (world space) */
    const N = meta.sahnalar;
    const pos = [], uv = [], idx = [];
    const W = meta.olcham[0], H = meta.olcham[1];
    const katak = meta.katak;
    for (let k = 0; k < meta.rakurslar; k++) {
      for (let i = 0; i < N; i++) {
        const j = meta.joylar[i * meta.rakurslar + k];
        /* Gorizontal "plitka": kvadrant bbox'i ustiga prerender tekstura.
           Rakurs tanlovi faqat teksturani almashtiradi (geometriya bir xil). */
        const b = j.bbox;
        const z0 = 0.5;
        const v0 = pos.length / 3;
        pos.push(b[0], b[1], z0, b[2], b[1], z0, b[2], b[3], z0, b[0], b[3], z0);
        const u0 = (j.tile % meta.cols) * katak[0] / W, u1 = u0 + katak[0] / W;
        const v1 = Math.floor(j.tile / meta.cols) * katak[1] / H;
        const v0v = v1, v1v = v1 + katak[1] / H;
        uv.push(u0, v1v, u1, v1v, u1, v0v, u0, v0v);
        idx.push(v0, v0 + 1, v0 + 2, v0, v0 + 2, v0 + 3);
      }
    }
    /* indeks buferi dinamik: har kadrda faqat uzoq sahnalar chiziladi */
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locImp.aPos);
    gl.vertexAttribPointer(locImp.aPos, 3, gl.FLOAT, false, 0, 0);
    const tb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, tb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locImp.aUV);
    gl.vertexAttribPointer(locImp.aUV, 2, gl.FLOAT, false, 0, 0);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx.length), gl.DYNAMIC_DRAW);
    gl.bindVertexArray(null);

    impPartiya = { vao, ib, tex, meta, idx: new Uint16Array(idx.length), N,
                   bayt: pos.length * 4 + uv.length * 4 + idx.length * 2 };
    holat.imp_holat = 'tayyor';
    holat.imp_soni = N;
    holat.imp_bayt = impPartiya.bayt + (bmp.width * bmp.height * 4);
  } catch (e) {
    holat.imp_holat = 'xato: ' + e.message;
  }
}

/* ---------- P5.3: navigatsiya grafigi va marshrut ---------- */
let navG = null, navRoute = null;      /* navRoute = {vao, soni, bayt} */
let navTasmaOn = true;                 /* o'lchov uchun A/B ko'rinish bayrog'i */
let daraxtKorinadi = true;             /* P3.10: o'lchov uchun A/B */
let progMarshrut = null, locMarshrut = null;

function marshrut_program() {
  if (progMarshrut) return;
  const VS_M = `#version 300 es
in vec3 aPos;
uniform mat4 uVP;
void main(){
  vec4 p = uVP * vec4(aPos, 1.0);
  p.z -= 0.0011 * p.w;                 /* yo'llardan ham ustun turadi */
  gl_Position = p;
}`;
  const FS_M = `#version 300 es
precision highp float;
out vec4 outColor;
void main(){ outColor = vec4(0.93, 0.36, 0.10, 1.0); }`;
  progMarshrut = gl.createProgram();
  gl.attachShader(progMarshrut, shader(gl.VERTEX_SHADER, VS_M));
  gl.attachShader(progMarshrut, shader(gl.FRAGMENT_SHADER, FS_M));
  gl.linkProgram(progMarshrut);
  locMarshrut = { aPos: gl.getAttribLocation(progMarshrut, 'aPos'),
                  uVP: gl.getUniformLocation(progMarshrut, 'uVP') };
}

async function nav_yukla() {
  try {
    const r = await fetch(URL_NAV);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = await r.arrayBuffer();
    navG = NAV.oqi(buf);
    holat.nav_holat = 'tayyor';
    holat.nav_tugun = navG.n;
    holat.nav_qirra = navG.qirra;
    holat.nav_bayt = navG.bayt;
  } catch (e) {
    holat.nav_holat = 'xato: ' + e.message;
  }
}

/* Marshrutni hisoblaydi va tasma sifatida chiziladigan geometriya yasaydi. */
function marshrut_hisobla(manba, nishon, kenglik) {
  if (!navG) return null;
  const t0 = performance.now();
  const m = NAV.marshrut(navG, manba | 0, nishon | 0);
  const ms = performance.now() - t0;
  holat.nav_vaqt = Number(ms.toFixed(2));
  if (!m) { holat.nav_marshrut_m = 0; holat.nav_tugun_soni = 0; return null; }
  holat.nav_marshrut_m = Number(m.masofa.toFixed(1));
  holat.nav_tugun_soni = m.tugunlar.length;
  const pts = NAV.nuqtalar(navG, m.tugunlar);
  /* P5.3: marshrut bbox'i — kamera va tekshiruv uchun */
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const q of pts) {
    if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0];
    if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1];
  }
  holat.nav_bbox = [x0, y0, x1, y1];
  holat.nav_markaz = [(x0 + x1) / 2, (y0 + y1) / 2];
  holat.nav_diag = Math.hypot(x1 - x0, y1 - y0);
  const yarim = (kenglik || 5.0) / 2.0;
  const pos = [], idx = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const a = pts[Math.max(0, i - 1)], b2 = pts[Math.min(pts.length - 1, i + 1)];
    let dx = b2[0] - a[0], dy = b2[1] - a[1];
    const L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L * yarim, ny = dx / L * yarim;
    pos.push(p[0] + nx, p[1] + ny, 1.2, p[0] - nx, p[1] - ny, 1.2);
  }
  for (let i = 0; i < pts.length - 1; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  marshrut_program();
  if (navRoute && navRoute.vao) gl.deleteVertexArray(navRoute.vao);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(locMarshrut.aPos);
  gl.vertexAttribPointer(locMarshrut.aPos, 3, gl.FLOAT, false, 0, 0);
  const ib = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.STATIC_DRAW);
  gl.bindVertexArray(null);
  navRoute = { vao, soni: idx.length, tur: gl.UNSIGNED_INT, bayt: pos.length * 4 + idx.length * 4 };
  return m;
}

/* ---------- P3.10: yashillik (daraxtlar, instans bilan) ---------- */
let progDaraxt = null, locDaraxt = null, daraxtPartiya = null;

function daraxt_program() {
  if (progDaraxt) return;
  const VS_D = `#version 300 es
in vec3 aPos;
in vec4 aD;                 /* x, y, balandlik, tur */
uniform mat4 uVP;
uniform float uKenglik;
out float vTur;
out vec3 vPos;
void main(){
  float bal = aD.z;
  vec3 p = vec3(aPos.x * bal * uKenglik, aPos.y * bal * uKenglik, aPos.z * bal);
  p += vec3(aD.x, aD.y, 0.0);
  vTur = aD.w; vPos = p;
  gl_Position = uVP * vec4(p, 1.0);
}`;
  const FS_D = `#version 300 es
precision highp float;
in float vTur;
in vec3 vPos;
uniform vec3 uQuyosh;
out vec4 outColor;
void main(){
  /* tur palitrasi: chinor, qayrag'och, terak, buta */
  vec3 c;
  if (vTur < 0.5)      c = vec3(0.36, 0.55, 0.24);
  else if (vTur < 1.5) c = vec3(0.29, 0.48, 0.21);
  else if (vTur < 2.5) c = vec3(0.41, 0.60, 0.27);
  else                 c = vec3(0.45, 0.58, 0.33);
  float h = vPos.z;
  c *= mix(0.82, 1.12, clamp(h / 14.0, 0.0, 1.0));   /* pastda quyuqroq */
  float ndl = max(uQuyosh.z, 0.25);
  outColor = vec4(c * (0.80 + 0.35 * ndl), 1.0);
}`;
  progDaraxt = gl.createProgram();
  gl.attachShader(progDaraxt, shader(gl.VERTEX_SHADER, VS_D));
  gl.attachShader(progDaraxt, shader(gl.FRAGMENT_SHADER, FS_D));
  gl.linkProgram(progDaraxt);
  if (!gl.getProgramParameter(progDaraxt, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(progDaraxt));
  locDaraxt = { aPos: gl.getAttribLocation(progDaraxt, 'aPos'),
                aD: gl.getAttribLocation(progDaraxt, 'aD'),
                uVP: gl.getUniformLocation(progDaraxt, 'uVP'),
                uKenglik: gl.getUniformLocation(progDaraxt, 'uKenglik'),
                uQuyosh: gl.getUniformLocation(progDaraxt, 'uQuyosh') };
}

/* ---------- P5.4: kampus binolari (M1–M7) — instans kub bilan ---------- */
let progKampus = null, locKampus = null, kampusPartiya = null;
let kampusKorinadi = true;      /* P5.4: A/B o'lchov uchun ko'rinish bayrog'i */

function kampus_program() {
  if (progKampus) return;
  const VS_K = `#version 300 es
in vec3 aPos;              /* birlik kub 0..1 */
in vec4 aA;                /* cx, cy, w, d */
in vec4 aB;                /* h, modul, kampus, qavat */
uniform mat4 uVP;
out float vModul;
out vec3 vPos;
out vec3 vNormal;
void main(){
  vec3 p = vec3(aA.x - aA.z * 0.5 + aPos.x * aA.z,
                aA.y - aA.w * 0.5 + aPos.y * aA.w,
                aPos.z * aB.x);
  vModul = aB.y;
  vPos = p;
  vNormal = vec3(aPos.x * 2.0 - 1.0, aPos.y * 2.0 - 1.0, aPos.z);  /* taxminiy */
  gl_Position = uVP * vec4(p, 1.0);
}`;
  const FS_K = `#version 300 es
precision highp float;
in float vModul;
in vec3 vPos;
in vec3 vNormal;
uniform vec3 uQuyosh;
out vec4 outColor;
void main(){
  /* modul palitrasi: M1 o'quv, M2 lab, M3 yotoqxona, M4 oshxona, M5 sport, M6 kutubxona, M7 ma'muriy */
  vec3 c;
  if (vModul < 1.5)      c = vec3(0.78, 0.74, 0.66);
  else if (vModul < 2.5) c = vec3(0.60, 0.68, 0.76);
  else if (vModul < 3.5) c = vec3(0.80, 0.62, 0.50);
  else if (vModul < 4.5) c = vec3(0.86, 0.72, 0.44);
  else if (vModul < 5.5) c = vec3(0.42, 0.62, 0.46);
  else if (vModul < 6.5) c = vec3(0.62, 0.54, 0.76);
  else                   c = vec3(0.72, 0.70, 0.72);
  /* devor/ustki farqi: ustki yorug'roq */
  float ustki = step(0.999, vNormal.z);
  c *= mix(0.86, 1.10, ustki);
  float nz = max(uQuyosh.z, 0.3);
  outColor = vec4(c * (0.74 + 0.34 * nz), 1.0);
}`;
  progKampus = gl.createProgram();
  gl.attachShader(progKampus, shader(gl.VERTEX_SHADER, VS_K));
  gl.attachShader(progKampus, shader(gl.FRAGMENT_SHADER, FS_K));
  gl.linkProgram(progKampus);
  if (!gl.getProgramParameter(progKampus, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(progKampus));
  locKampus = { aPos: gl.getAttribLocation(progKampus, 'aPos'),
                aA: gl.getAttribLocation(progKampus, 'aA'),
                aB: gl.getAttribLocation(progKampus, 'aB'),
                uVP: gl.getUniformLocation(progKampus, 'uVP'),
                uQuyosh: gl.getUniformLocation(progKampus, 'uQuyosh') };
}

/* ---------- P5.6: holatni saqlash va ulashish ---------- */
function holat_hozir() {
  const rejim = YURISH_ON && KAM ? KAM.rejim : 'orbit';
  let k;
  if (rejim === 'orbit') {
    k = { yaw: kam.yaw, pitch: kam.pitch, dist: kam.dist, nx: kam.nis[0], nz: kam.nis[1] };
  } else {
    k = { x: KAM.x, y: KAM.y, yaw: KAM.yaw, pitch: KAM.pitch };
  }
  let o = null;
  if (typeof UI !== 'undefined' && UI.karta) {
    const kart = UI.karta();
    if (kart) o = { nom: kart.nom, x: kart.x, z: kart.z };
  }
  return { r: rejim, k, o, l: LOD_MAJBUR };
}

function holat_qolla(kod) {
  if (typeof HOLAT === 'undefined') return { ok: false, xato: 'holat.js yuklanmagan' };
  const h = HOLAT.och(kod);
  if (!h) return { ok: false, xato: 'kod buzuq yoki versiya mos emas' };
  const km = HOLAT.kamerasini_ol(h);
  /* 1) avval obyekt tanlanadi (u kamerani o'zi uchirib yuboradi), 2) keyin kamera tiklanadi */
  let tanlandi = null;
  if (h.o && typeof UI !== 'undefined' && UI.topish) tanlandi = UI.topish(h.o.nom);
  if (km.rejim === 'orbit') {
    if (YURISH_ON) yurish_yoq();
    kam.yaw = km.kam.yaw; kam.pitch = km.kam.pitch; kam.dist = km.kam.dist;
    kam.nis = [km.kam.nx, km.kam.nz, 0];
    holat.kam_rejim = 'orbit';
  } else {
    if (!YURISH_ON) yurish_yoq();
    if (KAM) {
      KAMERA.rejim(KAM, km.rejim);
      KAMERA.teleport(KAM, km.kam.x, km.kam.y, undefined, KOLB);
      KAM.yaw = km.kam.yaw; KAM.pitch = km.kam.pitch;
    }
    holat.kam_rejim = km.rejim;
  }
  holat.holat_kod = kod;
  holat.holat_qollandi = { rejim: km.rejim, tanlangan: tanlandi ? tanlandi.nom : null };
  return { ok: true, rejim: km.rejim, tanlangan: tanlandi ? tanlandi.nom : null };
}

/* Havoladagi holat faqat sahna VA UI tayyor bo'lganda qo'llanadi
 * (sahna yuklanishi kamerani markazga qaytaradi — undan keyin tiklash kerak) */
function holat_kutish(urinish) {
  if (!HOLAT_KOD || holat.holat_kod) return;
  const u = urinish || 0;
  if (holat.tayyor && (holat.ui_holat === 'tayyor' || !UI_ON)) {
    holat_qolla(HOLAT_KOD);
    return;
  }
  if (u > 600) { holat.holat_xato = "holat qo'llanmadi: sahna/UI tayyor bo'lmadi"; return; }
  setTimeout(() => holat_kutish(u + 1), 100);
}

function holat_havola() {
  if (typeof HOLAT === 'undefined') return null;
  return HOLAT.havola(location.href, holat_hozir());
}

/* ---------- P5.5: xarita + qidiruv + kartochka ---------- */
async function ui_yukla() {
  try {
    const r = await fetch(URL_QIDIRUV);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    /* bbox yuklash tugagach to'ladi — shuning uchun har chaqiriqda o'qiladi */
    const bb = () => holat.sahna_bbox;
    const ichida = (x, z) => {
      const b = bb();
      return !!b && x >= b[0] && x <= b[2] && z >= b[1] && z <= b[3];
    };
    const m = UI.yukle(d, {
      /* obyekt 3D bilan qoplangan hudud ichidami? (faqat indeks bo'lishi mumkin) */
      qamrov: ichida,
      borish: (x, z) => {
        /* 3D qamrovi yo'q obyektga kamera uchmaydi (bo'sh maydon ko'rsatilmaydi) */
        if (!ichida(x, z)) return;
        /* orbit: obyekt ustiga; yurish rejimida: yoniga teleport */
        if (YURISH_ON && KAM) {
          KAMERA.teleport(KAM, x + 40, z + 40, undefined, KOLB);
          KAM.yaw = Math.atan2(0 - (x + 40), 0 - (z + 40)) + Math.PI / 2;
        } else {
          kam.nis = [x, z, 0];
          kam.dist = 420;
          kam.pitch = 0.62;
        }
      },
    });
    holat.ui_holat = 'tayyor';
    holat.ui_obyekt = m.n;
    if (HOLAT_KOD) holat_kutish();
    holat.ui_qamrov = holat.sahna_bbox;
    holat.ui_turlar = m.turlar;
  } catch (e) {
    holat.ui_holat = 'xato: ' + e.message;
  }
}

async function kampus_yukla() {
  try {
    kampus_program();
    const r = await fetch(URL_KAMPUS);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = await r.arrayBuffer();
    const o = KAMPUS.oqi(buf);
    const st = KAMPUS.stat(o.d);
    const mesh = KAMPUS.mesh();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const pb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pb);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.pos, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locKampus.aPos);
    gl.vertexAttribPointer(locKampus.aPos, 3, gl.FLOAT, false, 0, 0);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.idx, gl.STATIC_DRAW);
    /* instans: 8 float → aA (cx,cy,w,d) va aB (h,modul,kampus,qavat) */
    const ab = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ab);
    gl.bufferData(gl.ARRAY_BUFFER, o.d, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locKampus.aA);
    gl.vertexAttribPointer(locKampus.aA, 4, gl.FLOAT, false, 32, 0);
    gl.vertexAttribDivisor(locKampus.aA, 1);
    gl.enableVertexAttribArray(locKampus.aB);
    gl.vertexAttribPointer(locKampus.aB, 4, gl.FLOAT, false, 32, 16);
    gl.vertexAttribDivisor(locKampus.aB, 1);
    gl.bindVertexArray(null);
    kampusPartiya = { vao, soni: mesh.idx.length, tri: mesh.tri, n: o.n, st,
                      bayt: mesh.pos.byteLength + mesh.idx.byteLength + o.d.byteLength };
    holat.kampus_holat = 'tayyor';
    holat.kampus_bino = o.n;
    holat.kampus_soni = st.kampus;
    holat.kampus_qurilgan = st.qurilgan_m2;
    holat.kampus_bayt = kampusPartiya.bayt;
  } catch (e) {
    holat.kampus_holat = 'xato: ' + e.message;
  }
}

async function daraxt_yukla() {
  try {
    daraxt_program();
    const r = await fetch(URL_DARAXT);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = await r.arrayBuffer();
    const o = DARAXT.oqi(buf);
    const mesh = DARAXT.mesh();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.pos, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locDaraxt.aPos);
    gl.vertexAttribPointer(locDaraxt.aPos, 3, gl.FLOAT, false, 0, 0);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.idx, gl.STATIC_DRAW);
    const nb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, nb);
    gl.bufferData(gl.ARRAY_BUFFER, o.d, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locDaraxt.aD);
    gl.vertexAttribPointer(locDaraxt.aD, 4, gl.FLOAT, false, 16, 0);
    gl.vertexAttribDivisor(locDaraxt.aD, 1);
    gl.bindVertexArray(null);
    daraxtPartiya = { vao, soni: mesh.idx.length, tri: mesh.tri, n: o.n,
                      bayt: mesh.pos.byteLength + mesh.idx.byteLength + o.bayt };
    holat.daraxt_soni = o.n;
    holat.daraxt_bayt = daraxtPartiya.bayt;
    holat.daraxt_turlar = o.turlar;
    holat.daraxt_holat = 'tayyor';
  } catch (e) {
    holat.daraxt_holat = 'xato: ' + e.message;
  }
}

/* ---------- P3.9: yo'l tarmog'i (mode=LINES, bitta draw call) ---------- */
const VS_YOL = `#version 300 es
in vec3 aPos;
in vec4 aCol;
uniform mat4 uVP;
out vec4 vCol;
void main(){
  vCol = aCol;
  vec4 p = uVP * vec4(aPos, 1.0);
  /* chuqurlik bias: 0,5–1 m balandlik 700 m masofada 24-bit bufer aniqligidan past —
     shuning uchun NDC da kichik siljish beramiz (z-fighting yo'qoladi) */
  p.z -= 0.0007 * p.w;
  gl_Position = p;
}`;
const FS_YOL = `#version 300 es
precision highp float;
in vec4 vCol;
out vec4 outColor;
void main(){ outColor = vec4(vCol.rgb, 1.0); }`;
const progYol = gl.createProgram();
gl.attachShader(progYol, shader(gl.VERTEX_SHADER, VS_YOL));
gl.attachShader(progYol, shader(gl.FRAGMENT_SHADER, FS_YOL));
gl.linkProgram(progYol);
if (!gl.getProgramParameter(progYol, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(progYol));
const locYol = { aPos: gl.getAttribLocation(progYol, 'aPos'),
                 aCol: gl.getAttribLocation(progYol, 'aCol'),
                 uVP: gl.getUniformLocation(progYol, 'uVP') };
let yolPartiya = null;

async function yol_yukla() {
  try {
    const r = await fetch(URL_YOL);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = await r.arrayBuffer();
    const { json, bin } = glb_och(buf);
    const prim = json.meshes[0].primitives[0];
    const P = acc_korin(json, bin, prim.attributes.POSITION);
    const C = acc_korin(json, bin, prim.attributes.COLOR_0);
    const I = acc_korin(json, bin, prim.indices);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const pb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pb);
    gl.bufferData(gl.ARRAY_BUFFER, P.d, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locYol.aPos);
    gl.vertexAttribPointer(locYol.aPos, 3, gl.FLOAT, false, 0, 0);
    const cb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cb);
    gl.bufferData(gl.ARRAY_BUFFER, C.d, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(locYol.aCol);
    gl.vertexAttribPointer(locYol.aCol, 4, gl.UNSIGNED_BYTE, true, 0, 0);
    const ib = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I.d, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    const extras = (json.scenes && json.scenes[0].extras) || {};
    const guruh = extras.guruh || {};
    const seg = Object.values(guruh).reduce((a, b) => a + b, 0);
    const chiziq = I.count / 3;
    yolPartiya = { vao, soni: I.count, seg, chiziq,
                   tur: I.T === Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT,
                   bayt: P.d.byteLength + C.d.byteLength + I.d.byteLength };
    holat.yol_holat = 'tayyor';
    holat.yol_seg = seg;
    holat.yol_bayt = yolPartiya.bayt;
    holat.yol_km = extras.uzun_km || 0;     /* km — pipeline hisobidan (GLB extras) */
  } catch (e) {
    holat.yol_holat = 'xato: ' + e.message;
  }
}

/* ---------- P4.6: soya xaritasi (keshlangan) ---------- */
const VS_SOY = `#version 300 es
in vec3 aPos;
uniform mat4 uSoyaMat;
void main(){ gl_Position = uSoyaMat * vec4(aPos, 1.0); }`;
const FS_SOY = `#version 300 es
precision highp float;
out vec4 outColor;
void main(){ outColor = vec4(1.0); }`;
const progSoy = gl.createProgram();
gl.bindAttribLocation(progSoy, 0, 'aPos');
gl.attachShader(progSoy, shader(gl.VERTEX_SHADER, VS_SOY));
gl.attachShader(progSoy, shader(gl.FRAGMENT_SHADER, FS_SOY));
gl.linkProgram(progSoy);
if (!gl.getProgramParameter(progSoy, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(progSoy));
const locSoy = { uSoyaMat: gl.getUniformLocation(progSoy, 'uSoyaMat') };

let soyaXarita = null;      /* { tex, fbo, N, mat, bbox, texel } */
/* lat/lon → eng yaqin tugun (massa_3d bilan bir proyeksiya) */
window.__T3D_TUGUN = (lat, lon) => {
  if (!navG) return null;
  const lon0 = 69.2535, lat0 = 41.299;
  const x = (lon - lon0) * 111320.0 * Math.cos(lat0 * Math.PI / 180);
  const y = (lat - lat0) * 110574.0;
  let eng = -1, engD = Infinity;
  for (let i = 0; i < navG.n; i++) {
    const d = (navG.xy[i * 2] - x) ** 2 + (navG.xy[i * 2 + 1] - y) ** 2;
    if (d < engD) { engD = d; eng = i; }
  }
  return { tugun: eng, masofa: Math.sqrt(engD) };
};
window.__NAVG = () => navG;
window.__MATERIAL = () => (window.MAT ? MAT.stat() : null);
window.__DARAXT = () => ({ holat: holat.daraxt_holat, soni: holat.daraxt_soni,
  draw: holat.daraxt_draw, tri: holat.daraxt_tri, bayt: holat.daraxt_bayt,
  turlar: holat.daraxt_turlar });
window.__T3D_DARAXT = (on) => { daraxtKorinadi = !!on; return daraxtKorinadi; };
window.__T3D_TASMA = (on) => { navTasmaOn = !!on; return navTasmaOn; };
window.__T3D_MARSHRUT = (a, b, kenglik) => {
  const m = marshrut_hisobla(a, b, kenglik);
  return m ? { masofa: m.masofa, tugun: m.tugunlar.length, vaqt: holat.nav_vaqt } : null;
};
window.__T3D_BENCHLA = (n) => { bench.frames.length = 0; bench.n = 0; bench.kutilmoqda.length = 0; BENCH_N = Math.max(1, n | 0); holat.bench = null; return BENCH_N; };
window.__SOYA = () => ({ xarita: soyaXarita, cache: soyaCache,
  holat: { holat: holat.soya_holat, qurish: holat.soya_qurish, ms: holat.soya_ms,
           draw: holat.soya_draw, tri: holat.soya_tri, texel: holat.soya_texel } });
const soyaCache = { bbox: null, qurish: 0, jami_ms: 0, oxirgi_ms: 0 };

function soya_qur() {
  const N = SOYA.soya_olcham(SOYA_N, gl.getParameter(gl.MAX_TEXTURE_SIZE));
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, N, N);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0);
  const hol = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  if (hol !== gl.FRAMEBUFFER_COMPLETE) throw new Error('soya FBO to\'liq emas: ' + hol);
  soyaXarita = { tex, fbo, N, mat: null, bbox: null, texel: 0 };
  holat.soya_n = N;
  holat.soya_vram = N * N * 4;
  holat.soya_holat = 'tayyor';
  return soyaXarita;
}

/* Ko'rinadigan sahnalar bbox'i (shahar chegarasi bilan) — xarita shu sohaga moslanadi */
function soya_bbox(faolRo, t) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = 0;
  for (const s of faolRo) {
    x0 = Math.min(x0, s.bbox[0]); y0 = Math.min(y0, s.bbox[1]);
    x1 = Math.max(x1, s.bbox[2]); y1 = Math.max(y1, s.bbox[3]);
    z1 = Math.max(z1, s.bbox[5] || 80);
  }
  if (!Number.isFinite(x0)) return null;
  return [x0, y0, x1, y1, 0, Math.max(60, z1)];
}

function soya_chiz(royxat) {
  const t0 = performance.now();
  const s = soyaXarita;
  gl.bindFramebuffer(gl.FRAMEBUFFER, s.fbo);
  gl.viewport(0, 0, s.N, s.N);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.useProgram(progSoy);
  gl.uniformMatrix4fv(locSoy.uSoyaMat, false, s.mat);
  gl.enable(gl.DEPTH_TEST);
  gl.disable(gl.CULL_FACE);              /* soya uchun ikki tomon ham to'siq */
  let n = 0, tri = 0;
  for (const it of royxat) {
    const p = partiya_ol(it.s);
    gl.bindVertexArray(p.vao);
    gl.drawElements(gl.TRIANGLES, p.soni, p.tur, 0);
    n++; tri += it.s.tri;
  }
  gl.bindVertexArray(null);
  gl.enable(gl.CULL_FACE);
  gl.finish();                            /* qurish narxini aniq o'lchash uchun */
  const ms = performance.now() - t0;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.useProgram(FAOL);
  soyaCache.qurish++;
  soyaCache.jami_ms += ms;
  soyaCache.oxirgi_ms = ms;
  holat.soya_qurish = soyaCache.qurish;
  holat.soya_ms = Number(ms.toFixed(2));
  holat.soya_draw = n;
  holat.soya_tri = tri;
  return ms;
}

/* P4.3: LOD0 faylini faqat kerak bo'lganda (uzoq ko'rinishga yaqinlashganda) yuklaydi */
let sahnalar0 = null;
let lod0_ketyapti = false;
async function lod0_yukla() {
  if (sahnalar0 || lod0_ketyapti) return;
  lod0_ketyapti = true;
  holat.lod0_holat = 'yuklanmoqda';
  try {
    const r = await fetch(URL_LOD0);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const buf = await r.arrayBuffer();
    const { json, bin } = glb_och(buf);
    const out = [];
    for (const s of (json.scenes || [])) {
      const node = json.nodes[s.nodes[0]];
      const prim = json.meshes[node.mesh].primitives[0];
      const pos = json.accessors[prim.attributes.POSITION];
      const ex = s.extras || {};
      const bb = ex.bbox && ex.bbox.length === 4 ? ex.bbox : [pos.min[0], pos.min[1], pos.max[0], pos.max[1]];
      out.push({
        nom: s.name, mesh: node.mesh, prim, J: json, BIN: bin,
        bbox: [bb[0], bb[1], bb[2], bb[3], Math.min(0, pos.min[2]), pos.max[2]],
        tri: json.accessors[prim.indices].count / 3, vtx: pos.count,
        partiya: null, oxirgi: -1, bayt: 0, lod0: true,
      });
    }
    sahnalar0 = out;
    holat.lod0_bayt = buf.byteLength;
    holat.lod0_holat = 'tayyor';
  } catch (e) {
    holat.lod0_holat = 'xato: ' + e.message;
  } finally {
    lod0_ketyapti = false;
  }
}

/* P4.6: yer tekisligi — soya tushadigan yuza (shahar bbox'i, z=0) */
let yerPartiya = null;
function yer_qur() {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const s of sahnalar) {
    x0 = Math.min(x0, s.bbox[0]); y0 = Math.min(y0, s.bbox[1]);
    x1 = Math.max(x1, s.bbox[2]); y1 = Math.max(y1, s.bbox[3]);
  }
  if (!Number.isFinite(x0)) return null;
  const m = 60;                                  /* chekka: ufqqa cho'ziladi */
  const pos = new Float32Array([x0 - m, y0 - m, 0, x1 + m, y0 - m, 0, x1 + m, y1 + m, 0,
                                x0 - m, y0 - m, 0, x1 + m, y1 + m, 0, x0 - m, y1 + m, 0]);
  const col = new Float32Array(6 * 4);
  for (let i = 0; i < 6; i++) { col[i * 4] = 0.70; col[i * 4 + 1] = 0.74; col[i * 4 + 2] = 0.72; col[i * 4 + 3] = 1; }
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const pb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pb);
  gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(loc.aPos);
  gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 0, 0);
  const cb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, cb);
  gl.bufferData(gl.ARRAY_BUFFER, col, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(loc.aCol);
  gl.vertexAttribPointer(loc.aCol, 4, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  yerPartiya = { vao, bayt: pos.byteLength + col.byteLength, chizildi: 0 };
  return yerPartiya;
}

/* P4.2: sahna buferlarini faqat kerak bo'lganda yaratadi */
function partiya_ol(s) {
  s.oxirgi = sanoq;
  if (s.partiya) return s.partiya;
  const pos = acc_korin(s.J, s.BIN, s.prim.attributes.POSITION);
  const col = acc_korin(s.J, s.BIN, s.prim.attributes.COLOR_0);
  const idx = acc_korin(s.J, s.BIN, s.prim.indices);

  /* P4.2a: buferlar VAO ICHIDA yaratiladi va to'ldiriladi. Sabab o'lchandi:
     ELEMENT_ARRAY_BUFFER'ni VAO bog'lanmagan holatda (standart VAO'da) to'ldirish
     SwiftShader'da chizishni buzadi — sahnada uzun "nayza" uchburchaklar paydo bo'ladi.
     Ayni ma'lumotni VAO ichida qayta yuklash nuqsonni yo'q qiladi. */
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vb);
  gl.bufferData(gl.ARRAY_BUFFER, pos.d, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(loc.aPos);
  gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 0, 0);
  const cb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, cb);
  gl.bufferData(gl.ARRAY_BUFFER, col.d, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(loc.aCol);
  gl.vertexAttribPointer(loc.aCol, 4, col.T === Float32Array ? gl.FLOAT : gl.UNSIGNED_BYTE, col.norm, 0, 0);
  const ib = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx.d, gl.STATIC_DRAW);
  gl.bindVertexArray(null);

  const bayt = pos.bayt + col.bayt + idx.bayt;
  s.partiya = { vao, vb, cb, ib, soni: idx.count, tur: idx.T === Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, bayt };
  s.bayt = bayt;
  holat.bufer_bayt += bayt;
  holat.bufer_mb = +(holat.bufer_bayt / 1048576).toFixed(2);
  holat.upload++;
  return s.partiya;
}

/* P4.2: LRU — byudjet oshsa eng uzoq ishlatilmagan buferlar bo'shatiladi */
function lru_tozala() {
  if (holat.bufer_bayt <= BYUDJET) return;
  const nomzod = sahnalar.filter((s) => s.partiya && s.oxirgi !== sanoq)
    .sort((a, b) => a.oxirgi - b.oxirgi);
  for (const s of nomzod) {
    if (holat.bufer_bayt <= BYUDJET) break;
    gl.deleteVertexArray(s.partiya.vao);
    gl.deleteBuffer(s.partiya.vb);
    gl.deleteBuffer(s.partiya.cb);
    gl.deleteBuffer(s.partiya.ib);
    holat.bufer_bayt -= s.partiya.bayt;
    s.partiya = null;
    s.bayt = 0;
    holat.evict++;
  }
  holat.bufer_mb = +(holat.bufer_bayt / 1048576).toFixed(2);
}

/* ---------- o'lchov ---------- */
const kadrlar = [];
function olchov(dt) {
  kadrlar.push(dt);
  if (kadrlar.length > 140) kadrlar.shift();
  const s = kadrlar.slice().sort((a, b) => a - b);
  /* o'rtacha emas, mediana: bitta uzun stall (bufer yuklash/kompilyatsiya) FPS ni buzmasin */
  holat.p50 = +s[Math.floor(s.length * 0.5)].toFixed(2);
  holat.fps = Math.round(1000 / (holat.p50 || 16.7));
  if (window.MAT) {                    /* P4.7: tekstura byudjeti siyosati */
    if (MAT.tozala(MAT_BYUDJET)) holat.mat_siyosat++;
    const ms = MAT.stat();
    holat.mat_aktiv = ms.aktiv;
    holat.mat_tekstura = ms.tekstura;
    holat.mat_bayt = ms.xotira_bayt;
    holat.mat_bosh = ms.boshatilgan;
  }
  holat.p95 = +s[Math.floor(s.length * 0.95)].toFixed(2);
}

function hud() {
  const f = (v) => (v >= 1000 ? v.toLocaleString('ru-RU').replace(/,/g, ' ') : v);
  $('m-fps').textContent = holat.fps + ' fps';
  $('m-fps').className = holat.fps >= 50 ? 'ok' : holat.fps >= 30 ? 'warn' : 'bad';
  $('m-p95').textContent = holat.p95 + ' ms';
  $('m-p95').className = holat.p95 <= 16.7 ? 'ok' : holat.p95 <= 33 ? 'warn' : 'bad';
  $('m-dc').textContent = holat.draw + ' / ' + holat.sahna;
  $('m-dc').className = holat.draw <= holat.sahna ? 'ok' : 'bad';
  $('m-tri').textContent = f(holat.tri);
  $('m-vtx').textContent = f(holat.vtx);
  $('m-dpr').textContent = holat.dpr.toFixed(2);
  $('m-res').textContent = holat.w + '×' + holat.h;
  $('m-gpu').textContent = holat.gpu;
  $('m-bayt').textContent = (holat.bayt / 1048576).toFixed(2)
    + (holat.lod0_bayt ? ' + ' + (holat.lod0_bayt / 1048576).toFixed(2) : '')
    + ' MB · ' + holat.mesh + ' mesh'
    + (holat.lod === 'lod0' ? ' + LOD0' : '');
  const h = performance.memory ? performance.memory.usedJSHeapSize / 1048576 : null;
  $('m-heap').textContent = h ? h.toFixed(1) + ' MB' : '—';
  $('m-cull').textContent = holat.culled + ' / ' + holat.sahna;
  $('m-korin').textContent = holat.draw + ' / ' + holat.sahna;
  $('m-buf').textContent = holat.bufer_mb.toFixed(2) + ' / ' + holat.byudjet_mb + ' MB';
  $('m-buf').className = holat.bufer_mb <= holat.byudjet_mb ? 'ok' : 'bad';
  $('m-evic').textContent = holat.evict + ' (upload ' + holat.upload + ')';
  $('m-mat').textContent = holat.mat_aktiv + ' aktiv · ' + holat.mat_tekstura + ' tekstura · '
    + (holat.mat_bayt / 1048576).toFixed(2) + ' MB (dispose ' + holat.mat_bosh + ')';
  $('m-mat').className = holat.mat_bayt <= MAT_BYUDJET ? 'ok' : 'bad';
  /* P5.1/P5.2 */
  const _yk = $('m-yur');
  if (_yk) {
    _yk.textContent = YURISH_ON
      ? (KAM.rejim === 'birinchi' ? '1-shaxs' : 'erkin') + ' · ' + (KAM.yurgan || 0).toFixed(0) + ' m'
      : 'orbit';
    _yk.className = YURISH_ON ? 'ok' : '';
  }
  const _kp = $('m-kamp');
  if (_kp) {
    _kp.textContent = holat.kampus_holat === 'tayyor'
      ? holat.kampus_soni + ' kampus · ' + holat.kampus_bino + ' bino · '
        + holat.kampus_qurilgan + ' m² · draw ' + holat.kampus_draw
      : holat.kampus_holat;
    _kp.className = holat.kampus_holat === 'tayyor' ? 'ok' : '';
  }
  const _kk = $('m-kol');
  if (_kk) {
    _kk.textContent = holat.kol_holat === 'tayyor'
      ? holat.kol_soni + ' bino · ' + (holat.kol_bayt / 1024).toFixed(0) + ' KB'
        + (holat.kol_stat ? ' · urilish ' + holat.kol_stat.urilish : '')
      : holat.kol_holat;
    _kk.className = holat.kol_holat === 'tayyor' ? 'ok' : '';
  }
  $('m-nav').textContent = holat.nav_holat === 'tayyor'
    ? holat.nav_tugun + ' tugun · ' + holat.nav_qirra + ' qirra'
      + (holat.nav_marshrut_m ? ' · marshrut ' + holat.nav_marshrut_m + ' m / '
         + holat.nav_vaqt + ' ms' : '')
    : holat.nav_holat;
  $('m-nav').className = holat.nav_holat === 'tayyor' ? 'ok' : 'warn';
  $('m-daraxt').textContent = holat.daraxt_holat === 'tayyor'
    ? holat.daraxt_soni.toLocaleString('ru-RU') + ' · draw ' + holat.daraxt_draw
      + ' · ' + (holat.daraxt_tri / 1000).toFixed(0) + 'k tri'
      + ' · ' + (holat.daraxt_bayt / 1048576).toFixed(2) + ' MB'
    : holat.daraxt_holat;
  $('m-daraxt').className = holat.daraxt_holat === 'tayyor' ? 'ok' : 'warn';
  $('m-yol').textContent = holat.yol_holat === 'tayyor'
    ? holat.yol_seg + ' segment · draw ' + holat.yol_draw + ' · ' + (holat.yol_bayt / 1024).toFixed(0) + ' KB'
    : holat.yol_holat;
  $('m-yol').className = holat.yol_holat === 'tayyor' ? 'ok' : 'warn';
  $('m-soya').textContent = holat.soya_holat === 'tayyor'
    ? holat.soya_n + '² · ' + holat.soya_texel + ' m/tekstel · ' + holat.soya_qurish + ' qurish'
    : holat.soya_holat;
  $('m-soya').className = holat.soya_holat === 'tayyor' ? 'ok' : 'warn';
  $('m-imp').textContent = holat.imp_holat === 'tayyor'
    ? holat.imp_geo + ' sahna · draw ' + holat.imp_draw + ' · ' + (holat.imp_bayt / 1048576).toFixed(1) + ' MB'
    : holat.imp_holat;
  $('m-imp').className = holat.imp_holat === 'tayyor' ? 'ok' : 'warn';
  $('m-inst').textContent = holat.inst_holat === 'tayyor'
    ? holat.inst_soni + ' · draw ' + holat.inst_draw + (INST_ON ? '' : ' (naive)')
    : holat.inst_holat;
  $('m-inst').className = holat.inst_holat !== 'tayyor' ? 'warn'
    : (INST_ON ? 'ok' : 'bad');
  $('m-lod').textContent = (holat.lod === 'lod0' ? 'LOD0' : 'LOD2')
    + (LOD_MAJBUR ? ' · majbur' : ' · avto');
  $('m-lod').className = holat.lod === 'lod0' ? 'warn' : 'ok';
  $('m-lodalm').textContent = holat.lod_almash;
  $('m-lod0').textContent = holat.lod0_holat + (holat.lod0_bayt ?
    ' · ' + (holat.lod0_bayt / 1048576).toFixed(2) + ' MB' : '');
  window.__METRICS = JSON.parse(JSON.stringify(holat));
}

/* ---------- o'lcham / DPR ---------- */
function olchamla() {
  const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
  holat.dpr = dpr;
  const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
  }
  holat.w = w;
  holat.h = h;
}
window.addEventListener('resize', olchamla);

/* ---------- sikl ---------- */
const TQ = gl.getExtension('EXT_disjoint_timer_query_webgl2');
const bench = { frames: [], n: 0, usul: TQ ? 'timer_query' : 'readpixels', kutilmoqda: [], faol: null };
let tBoshl = performance.now();
let oxirgi = performance.now();
let orbit = false;
let hudTick = 0;

function kadr(hozir) {
  const dt = hozir - oxirgi;
  oxirgi = hozir;
  if (window.__T3D && window.__T3D.pauza) {   /* o'lchov/skrinshot uchun to'xtatish */
    requestAnimationFrame(kadr);
    return;
  }
  if (orbit && !YURISH_ON) kam.yaw += 0.00022 * dt;
  if (YURISH_ON && KAM) {
    KAMERA.yur(KAM, Math.min(dt, 100) / 1000, TUGMA, KOLB);
    holat.kam_x = KAM.x; holat.kam_y = KAM.y; holat.kam_z = KAM.z;
    holat.kam_yurgan = KAM.yurgan;
    holat.kol_stat = (KOLB && KOLB.stat) ? KOLB.stat() : null;
  }
  olchamla();
  kamera_yangi();
  sanoq++;

  tBoshl = performance.now();
  if (BENCH_N && bench.n + bench.frames.length < BENCH_N && TQ && !bench.zaxira) {
    bench.faol = gl.createQuery();
    gl.beginQuery(TQ.TIME_ELAPSED_EXT, bench.faol);
  }
  gl.clearColor(0.902, 0.929, 0.953, 1);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

  /* P5.1: 1-shaxsda yaqin tekislik 20 m juda katta — ko'cha sathida hamma narsa kesiladi;
     yurish rejimida 0,5 m, uzoq 12 km (chuqurlik aniqligi uchun) */
  const P = YURISH_ON
    ? persp(0.85, canvas.width / canvas.height, 0.5, 12000)
    : persp(0.72, canvas.width / canvas.height, 20, 26000);
  const V = qarash(kam.ko.map((v, i) => v + kam.nis[i]), kam.nis, [0, 0, 1]);
  const VP = kopaytir(P, V);
  gl.uniformMatrix4fv(loc.uVP, false, VP);
  const t = tekispliklar(VP);

  /* P4.3: LOD tanlash — gisterezisli, sof funksiya (viewer/lod.js) */
  const yangi = LOD.tanla(kam.dist, holat.lod, { majbur: LOD_MAJBUR });
  if (yangi !== holat.lod) { holat.lod = yangi; holat.lod_almash++; }
  if (!sahnalar0 && !lod0_ketyapti && (holat.lod === 'lod0' || kam.dist > LOD.L0 * 0.9)) lod0_yukla();
  const faol = (holat.lod === 'lod0' && sahnalar0) ? sahnalar0 : sahnalar;
  if (faol !== sahnalar && holat.lod !== 'lod0') holat.lod = 'lod2';

  /* P4.5: kamera rakursiga eng yaqin impostor to'plami va 300 m+ sahnalar */
  let impToqim = 0, impUzoq = 0;
  if (IMP_ON && impPartiya && holat.imp_holat === 'tayyor') {
    let eng = 1e9;
    for (let k = 0; k < impPartiya.meta.rakurslar; k++) {
      let d = Math.abs(((kam.yaw - impPartiya.meta.yaw_rad[k]) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
      if (d < eng) { eng = d; impToqim = k; }
    }
  }
  const impKorin = new Set();

  const chizRoyxat = [];
  let dc = 0, culled = 0, tri = 0, vtx = 0;
  for (const s of faol) {
    if (!ichkarida(t, s.bbox)) { culled++; continue; }
    if (IMP_ON && impPartiya && holat.imp_holat === 'tayyor') {
      const cx = (s.bbox[0] + s.bbox[2]) / 2, cy = (s.bbox[1] + s.bbox[3]) / 2;
      const d = Math.hypot(kam.ko[0] - cx, kam.ko[1] - cy);
      if (d > IMP_MASOFA) {                       /* uzoq: geometriya o'rniga impastor */
        impKorin.add(sahnalar.indexOf(s));
        impUzoq++;
        continue;
      }
    }
    chizRoyxat.push({ s, p: partiya_ol(s) });
    dc++; tri += s.tri; vtx += s.vtx;
  }

  /* P4.6: soya xaritasi — ko'rinadigan to'plam bbox'iga moslanadi, keshlanadi */
  holat.soya_draw = 0;
  holat.soya_tri = 0;
  if (SOYA_ON && chizRoyxat.length) {
    try {
      if (!soyaXarita) soya_qur();
      const bb = soya_bbox(chizRoyxat.map((it) => it.s));
      if (QS.get('soyav') === '1') soyaCache.bbox = null;   /* o'lchov: har kadr qayta qurish */
      if (bb && SOYA.soya_kerak(soyaCache.bbox, bb)) {
        const olch = SOYA.soya_matritsa(bb, [-0.48, 0.62, 0.62], soyaXarita.N, soyaXarita.N);
        soyaXarita.mat = olch.mat;
        soyaXarita.texel = olch.texel;
        soyaCache.bbox = bb;
        holat.soya_texel = Number(olch.texel.toFixed(2));
        soya_chiz(chizRoyxat);
        gl.useProgram(FAOL);
        gl.uniformMatrix4fv(loc.uVP, false, VP);
      }
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, soyaXarita.tex);
      gl.uniform1i(loc.uSoyaTex, 1);
      gl.uniformMatrix4fv(loc.uSoyaMat, false, soyaXarita.mat);
      gl.uniform1f(loc.uSoyaTexel, 1.0 / soyaXarita.N);
      gl.uniform1f(loc.uSoyaOn, 1.0);
      if (loc.uSoyaDbg) gl.uniform1f(loc.uSoyaDbg, QS.get('soyadbg') === '1' ? 1 : 0);
      if (loc.uSoyaPcf) gl.uniform1f(loc.uSoyaPcf, QS.get('soyapcf') === '0' ? 0 : 1);
      holat.soya_holat = 'tayyor';
    } catch (e) {
      holat.soya_holat = 'xato: ' + e.message;
      if (loc.uSoyaOn) gl.uniform1f(loc.uSoyaOn, 0.0);
    }
  } else if (loc.uSoyaOn) {
    gl.uniform1f(loc.uSoyaOn, 0.0);
  }

  /* yer tekisligi (soya tushadigan yuza) — birinchi chiziladi */
  if (YER_ON && yerPartiya) {
    gl.bindVertexArray(yerPartiya.vao);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    dc++; yerPartiya.chizildi = 1;
  }

  /* P5.3: marshrut tasmasi (agar hisoblangan bo'lsa) */
  holat.nav_draw = 0;
  if (navRoute && navTasmaOn) {
    gl.useProgram(progMarshrut);
    gl.uniformMatrix4fv(locMarshrut.uVP, false, VP);
    gl.bindVertexArray(navRoute.vao);
    gl.drawElements(gl.TRIANGLES, navRoute.soni, navRoute.tur, 0);
    gl.bindVertexArray(null);
    holat.nav_draw = 1;
    gl.useProgram(FAOL);
    if (loc.uVP) gl.uniformMatrix4fv(loc.uVP, false, VP);
  }

  /* P3.10: daraxtlar — bitta instans draw */
  holat.daraxt_draw = 0;
  if (DARAXT_ON && daraxtKorinadi && daraxtPartiya && holat.daraxt_holat === 'tayyor') {
    gl.useProgram(progDaraxt);
    gl.uniformMatrix4fv(locDaraxt.uVP, false, VP);
    gl.uniform1f(locDaraxt.uKenglik, 1.0);
    if (locDaraxt.uQuyosh) gl.uniform3f(locDaraxt.uQuyosh, 0.35, 0.55, 0.76);
    gl.disable(gl.CULL_FACE);
    gl.bindVertexArray(daraxtPartiya.vao);
    gl.drawElementsInstanced(gl.TRIANGLES, daraxtPartiya.soni, gl.UNSIGNED_SHORT, 0,
                             daraxtPartiya.n);
    gl.bindVertexArray(null);
    gl.enable(gl.CULL_FACE);
    holat.daraxt_draw = 1;
    holat.daraxt_tri = daraxtPartiya.tri * daraxtPartiya.n;
  }

  /* P5.4: kampus binolari — bitta instans draw */
  holat.kampus_draw = 0;
  if (KAMPUS_ON && kampusKorinadi && kampusPartiya && holat.kampus_holat === 'tayyor') {
    gl.useProgram(progKampus);
    gl.uniformMatrix4fv(locKampus.uVP, false, VP);
    gl.uniform3fv(locKampus.uQuyosh, [0.4, 0.5, 0.77]);
    gl.disable(gl.CULL_FACE);      /* kub indekslari ikki tomonga ham chizilsin (devor ko'rinsin) */
    gl.bindVertexArray(kampusPartiya.vao);
    gl.drawElementsInstanced(gl.TRIANGLES, kampusPartiya.soni, gl.UNSIGNED_SHORT, 0,
                             kampusPartiya.n);
    gl.bindVertexArray(null);
    gl.enable(gl.CULL_FACE);
    holat.kampus_draw = 1;
    holat.kampus_tri = kampusPartiya.tri * kampusPartiya.n;
  }
  /* asosiy programmani qaytarish — daraxt/kampus chizilgan-chizilmaganidan qat'i nazar */
  gl.useProgram(FAOL);
  if (loc.uVP) gl.uniformMatrix4fv(loc.uVP, false, VP);

  /* P3.9: yo'llar — bitta draw call (LINES) */
  holat.yol_draw = 0;
  if (YOL_ON && yolPartiya) {
    gl.useProgram(progYol);
    gl.uniformMatrix4fv(locYol.uVP, false, VP);
    gl.bindVertexArray(yolPartiya.vao);
    if (QS.get('yoldbg') === '1') gl.disable(gl.DEPTH_TEST);
    gl.drawElements(gl.TRIANGLES, yolPartiya.soni, yolPartiya.tur, 0);
    if (QS.get('yoldbg') === '1') gl.enable(gl.DEPTH_TEST);
    gl.bindVertexArray(null);
    holat.yol_draw = 1;
    holat.yol_tri = yolPartiya.soni / 3;
    gl.useProgram(FAOL);
    if (loc.uVP) gl.uniformMatrix4fv(loc.uVP, false, VP);
  }

  gl.bindVertexArray(null);
  for (const it of chizRoyxat) {
    gl.bindVertexArray(it.p.vao);
    gl.drawElements(gl.TRIANGLES, it.p.soni, it.p.tur, 0);
  }
  gl.bindVertexArray(null);

  /* P4.5: uzoq sahnalar uchun bitta draw call impastor */
  holat.imp_draw = 0;
  holat.imp_geo = impUzoq;
  if (impUzoq > 0 && impPartiya) {
    const M = impPartiya;
    let k = 0;
    const tag = M.meta.rakurslar;
    for (const si of impKorin) {
      const baza = (impToqim * M.N + si) * 4;
      M.idx[k++] = baza; M.idx[k++] = baza + 1; M.idx[k++] = baza + 2;
      M.idx[k++] = baza; M.idx[k++] = baza + 2; M.idx[k++] = baza + 3;
    }
    gl.useProgram(progImp);
    gl.uniformMatrix4fv(locImp.uVP, false, VP);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, M.tex);
    gl.uniform1i(locImp.uTex, 0);
    gl.bindVertexArray(M.vao);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, M.ib);
    gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, M.idx.subarray(0, k));
    gl.drawElements(gl.TRIANGLES, k, gl.UNSIGNED_SHORT, 0);
    gl.bindVertexArray(null);
    holat.imp_draw = 1;
    gl.useProgram(FAOL);
    if (loc.uVP) gl.uniformMatrix4fv(loc.uVP, false, VP);
  }

  /* P4.4: instans qatlami — bitta draw call (yoki naive rejimda N ta) */
  holat.inst_draw = 0;
  holat.inst_tri = 0;
  if (instPartiya && holat.inst_holat === 'tayyor') {
    gl.useProgram(progI);
    gl.uniformMatrix4fv(locI.uVP, false, VP);
    gl.uniform3f(locI.uQuyosh, -0.48, 0.62, 0.62);
    gl.bindVertexArray(instPartiya.vao);
    if (INST_ON) {
      gl.uniform1f(locI.uInstOn, 1.0);
      gl.drawElementsInstanced(gl.TRIANGLES, instPartiya.soni, gl.UNSIGNED_SHORT, 0, instPartiya.n);
      holat.inst_draw = 1;
      holat.inst_tri = instPartiya.tri * instPartiya.n;
    } else {
      gl.uniform1f(locI.uInstOn, 0.0);
      gl.vertexAttribDivisor(locI.aInst, 0);        /* naive: atributni o'chirib, uniform bilan */
      gl.vertexAttribDivisor(locI.aRot, 0);
      const d = instPartiya.d;
      for (let i = 0; i < instPartiya.n; i++) {
        gl.uniform4f(locI.uInst, d[i * 5], d[i * 5 + 1], d[i * 5 + 2], d[i * 5 + 3]);
        gl.uniform1f(locI.uRot, d[i * 5 + 4]);
        gl.drawElements(gl.TRIANGLES, instPartiya.soni, gl.UNSIGNED_SHORT, 0);
      }
      gl.vertexAttribDivisor(locI.aInst, 1);
      gl.vertexAttribDivisor(locI.aRot, 1);
      holat.inst_draw = instPartiya.n;
      holat.inst_tri = instPartiya.tri * instPartiya.n;
    }
    gl.bindVertexArray(null);
    gl.useProgram(FAOL);
    if (loc.uVP) gl.uniformMatrix4fv(loc.uVP, false, VP);
  }
  lru_tozala();

  holat.draw = dc;
  holat.culled = culled;
  holat.sahna = faol.length;
  holat.tri = tri;
  holat.vtx = vtx;
  holat.lod0_draw = holat.lod === 'lod0' && sahnalar0 ? dc : 0;
  holat.korinadi = faol.length - culled;
  olchov(dt);
  hudTick += dt;
  if (hudTick > 180) { hud(); hudTick = 0; }
  holat.kadr++;
  if (BENCH_N && TQ && bench.faol && !bench.zaxira) {
    gl.endQuery(TQ.TIME_ELAPSED_EXT);
    bench.kutilmoqda.push(bench.faol);
    bench.faol = null;
  } else if (BENCH_N && (!TQ || bench.zaxira) && bench.n < BENCH_N) {
    /* zaxira: 1 piksel o'qish — GPU tugashini kutadi */
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, bench.px || (bench.px = new Uint8Array(4)));
    bench.frames.push(performance.now() - tBoshl);
    bench.n++;
  }
  if (BENCH_N && TQ) {
    const disjoint = gl.getParameter(TQ.GPU_DISJOINT_EXT);
    for (let i = bench.kutilmoqda.length - 1; i >= 0; i--) {
      const q = bench.kutilmoqda[i];
      const tayyor = gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE);
      if (!tayyor && bench.kutilmoqda.length < 64) continue;   /* hali tugamagan */
      if (tayyor && !disjoint) bench.frames.push(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6);
      gl.deleteQuery(q);                                        /* disjoint bo'lsa ham o'chiramiz */
      bench.kutilmoqda.splice(i, 1);
    }
    /* timer query ishlamasa (disjoint/bo'sh) — zaxira: readPixels to'sig'i */
    if (!bench.frames.length && holat.kadr > 40 && !bench.zaxira) {
      bench.zaxira = true;
      bench.usul = 'readpixels';
    }
    bench.n = bench.frames.length;
  }
  if (BENCH_N && bench.frames.length >= BENCH_N && !holat.bench) {
    const f = bench.frames.slice().sort((a, b) => a - b);
    holat.bench = {
      soni: f.length, usul: bench.usul,
      p50: Number(f[Math.floor(f.length * 0.5)].toFixed(3)),
      p95: Number(f[Math.min(f.length - 1, Math.floor(f.length * 0.95))].toFixed(3)),
      ortacha: Number((f.reduce((a, b) => a + b, 0) / f.length).toFixed(3)),
    };
  }
  requestAnimationFrame(kadr);
}

/* ---------- boshqaruv ---------- */
canvas.__sur = null;
canvas.addEventListener('pointerdown', (e) => {
  canvas.__sur = { x: e.clientX, y: e.clientY, yaw: kam.yaw, pitch: kam.pitch };
  canvas.classList.add('ulash');
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  const s = canvas.__sur;
  if (!s) return;
  if (YURISH_ON && KAM) {
    KAMERA.burish(KAM, -(e.clientX - s.x) * 0.0035, -(e.clientY - s.y) * 0.0028);
    return;
  }
  kam.yaw = s.yaw - (e.clientX - s.x) * 0.0045;
  kam.pitch = Math.min(Math.max(s.pitch + (e.clientY - s.y) * 0.0035, 0.25), 1.45);
});
canvas.addEventListener('pointerup', (e) => {
  canvas.__sur = null;
  canvas.classList.remove('ulash');
  try { canvas.releasePointerCapture(e.pointerId); } catch (_) { /* bo'shatildi */ }
});
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  kam.dist = Math.min(Math.max(kam.dist * (1 + Math.sign(e.deltaY) * 0.09), 120), 16000);
}, { passive: false });
const _tugma_nomi = (e) => {
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (k === 'Shift') return 'yugur';
  if (k === ' ' || k === 'Spacebar') return 'yuqori';
  if (k === 'Control') return 'past';
  return k;
};
window.addEventListener('keyup', (e) => { TUGMA[_tugma_nomi(e)] = false; });
window.addEventListener('blur', () => { for (const k in TUGMA) TUGMA[k] = false; });
window.addEventListener('keydown', (e) => {
  const nom = _tugma_nomi(e);
  if ('wasd'.indexOf(nom) >= 0 || nom === 'yugur' || nom === 'yuqori' || nom === 'past') {
    if (YURISH_ON) { TUGMA[nom] = true; e.preventDefault(); }
  }
  if (nom === 'v') {
    /* V: orbit → 1-shaxs → erkin → orbit */
    if (!YURISH_ON) yurish_yoq();
    else if (KAM.rejim === 'birinchi') { KAMERA.rejim(KAM, 'erkin'); KAM.z = Math.max(KAM.z, 30); $('m-yur').textContent = 'erkin'; }
    else { yurish_yoq(); }
    holat.kam_rejim = YURISH_ON ? KAM.rejim : 'orbit';
  }
  if (e.key === 't' || e.key === 'T') gl.uniform1f(loc.uTomK, gl.getUniform1f(loc.uTomK) > 0.5 ? 0 : 1);
  if (e.key === 'F3') $('hud').style.display = $('hud').style.display === 'none' ? '' : 'none';
});
$('b-orbit').addEventListener('click', (e) => {
  orbit = !orbit;
  e.target.classList.toggle('on', orbit);
});
$('b-reset').addEventListener('click', () => {
  kam.yaw = -Math.PI / 2 - 0.22; kam.pitch = 0.88; kam.dist = holat.bosh_masofa || 2600;
  kam.nis = markaz.slice();
});

/* tekshiruv skripti uchun API (P4.2 o'lchovlari) */
window.__T3D = {
  kam,
  holat,
  lod_tanla: (m, joriy, opts) => LOD.tanla(m, joriy || holat.lod, opts || {}),
  lod0_holat: () => holat.lod0_holat,
  lod0_yukla,
  markazga: () => { kam.nis = markaz.slice(); },
  qarash: (yaw, pitch, dist, nx, ny) => {
    kam.yaw = yaw; kam.pitch = pitch; kam.dist = dist;
    if (nx !== undefined) kam.nis = [nx, ny, 0];
  },
  /* P5.1/P5.2: yurish kamerasi va kolliziya */
  yurish: (on) => { if (on === undefined) return yurish_yoq(); if (!!on !== YURISH_ON) yurish_yoq(); return holat.kam_rejim; },
  kamera: () => (KAM ? { ...KAM, rejim: KAM.rejim } : null),
  teleport: (x, y, rejim) => {
    if (!KAM) return null;
    if (!YURISH_ON) yurish_yoq();
    if (rejim) KAMERA.rejim(KAM, rejim);
    KAMERA.teleport(KAM, x, y, rejim === 'erkin' ? 40 : undefined, KOLB);
    holat.kam_rejim = KAM.rejim;
    return { x: KAM.x, y: KAM.y, z: KAM.z, rejim: KAM.rejim };
  },
  burish: (dYaw, dPitch) => { if (KAM) KAMERA.burish(KAM, dYaw, dPitch); return KAM && KAM.yaw; },
  kolliziya: () => KOLB ? KOLB.stat() : null,
  holat: () => holat_hozir(),
  holat_kod: () => (typeof HOLAT === 'undefined' ? null : HOLAT.kodla(holat_hozir())),
  holat_json: () => (typeof HOLAT === 'undefined' ? null : HOLAT.jsonla(holat_hozir())),
  holat_qolla,
  holat_havola,
  holat_kodi: HOLAT_KOD,
  ui: () => (typeof UI === 'undefined' ? null : UI.stat()),
  qidir: (matn) => (typeof UI === 'undefined' ? [] : UI.qidir(matn)),
  tanla: (i) => (typeof UI === 'undefined' ? null : UI.tanla(i)),
  karta: () => (typeof UI === 'undefined' ? null : UI.karta()),
  xarita: () => (typeof UI === 'undefined' ? null : UI.xarita_stat()),
  kampus: () => (kampusPartiya ? { ...kampusPartiya.st, draw: holat.kampus_draw,
                                    tri: holat.kampus_tri, bayt: holat.kampus_bayt } : null),
  kampus_korinish: (on) => { kampusKorinadi = !!on; return kampusKorinadi; },
  kam_obj: () => KAM,
  kolmod: () => KOLB,
  /* P5.3: kamerani hisoblangan marshrutga qaratadi */
  marshrutga_qara: (yaw, pitch, koeff) => {
    if (!holat.nav_markaz) return null;
    const d = Math.max(120, (holat.nav_diag || 400) * (koeff || 1.1));
    kam.yaw = yaw === undefined ? -Math.PI / 2 - 0.6 : yaw;
    kam.pitch = pitch === undefined ? 0.72 : pitch;
    kam.dist = d;
    kam.nis = [holat.nav_markaz[0], holat.nav_markaz[1], 0];
    return { markaz: holat.nav_markaz, dist: d, diag: holat.nav_diag };
  },
};

/* ---------- ishga tushirish ---------- */
kolliziya_yukla();
if (!HUD_ON) {                       /* HUD dinamik raqamlar bilan — bazis kadrni buzadi */
  const h = document.getElementById('hud');
  if (h) h.style.display = 'none';
  const t = document.getElementById('tag');
  if (t) t.style.display = 'none';
}
if (KAMPUS_ON) kampus_yukla();
if (UI_ON && typeof UI !== 'undefined') ui_yukla();
if (HOLAT_KOD) holat_kutish();
olchamla();
kamera_yangi();
gl.clearColor(0.902, 0.929, 0.953, 1);
gl.clear(gl.COLOR_BUFFER_BIT);
yukla().then(() => {
  instans_yukla();
  if (IMP_ON) impostor_yukla();   /* fayl (?impj) faqat imp=1 da so'raladi — 404 bo'lmasin */
  if (YOL_ON) yol_yukla();
  if (NAV_ON) nav_yukla();
  if (DARAXT_ON) daraxt_yukla();
  hud();
  requestAnimationFrame(kadr);
}).catch((e) => xato('Yuklash xatosi: ' + e.message));

window.__DBG_J = J; window.__DBG_BIN = BIN;
window.__acc_korin = acc_korin;
window.__HOLAT = holat;
window.__KAM = kam;
