#!/usr/bin/env node
/* P4.4 — instans meshi birlik testlari */
'use strict';
const I = require('./instans.js');
let jami = 0, otgan = 0;
const t = (n, ok, iz) => { jami++; if (ok) { otgan++; console.log('PASS  ' + n + (iz ? '  ' + iz : '')); } else console.log('FAIL  ' + n + '  ' + (iz || '')); };

const m = I.ustun_mesh();
t('mesh indekslari vertex chegarasida', Math.max(...m.idx) < m.vtx, 'max idx ' + Math.max(...m.idx) + ' < vtx ' + m.vtx);
t('uchburchak soni 24', m.tri === 24, m.tri + ' tri');
t('har uchburchak 3 indeks', m.idx.length === m.tri * 3);
t('rang har vertexda (4 kanal)', m.col.length === m.vtx * 4);
t('mesh balandligi 1.0–1.3 (birlik)', (() => { let z = -1e9; for (let i = 2; i < m.pos.length; i += 3) z = Math.max(z, m.pos[i]); return z > 1.0 && z < 1.3; })());

/* o'qish: 3 ta yozuv */
const buf = new ArrayBuffer(3 * 5 * 4);
new Float32Array(buf).set([1, 2, 5, 1.1, 0.5, -3, 4, 6, 0.9, 1.2, 0, 0, 4.5, 1, 0]);
const o = I.oqi(buf);
t('oqi: instance soni 3', o.soni === 3, o.soni + '');
t('oqi: bayt 60', o.bayt === 60, o.bayt + '');
let xato = false;
try { I.oqi(new ArrayBuffer(12)); } catch (e) { xato = true; }
t('oqi: noto\'g\'ri uzunlikda xato beradi', xato);

console.log('\nInstans birlik testlari: ' + otgan + '/' + jami + ' PASS');
process.exit(otgan === jami ? 0 : 1);
