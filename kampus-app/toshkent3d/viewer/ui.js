/* viewer/ui.js — P5.5: xarita (mini), qidiruv, kartochka
 *
 * Manba: out/qidiruv.json — pipeline/qidiruv_indeks.py quradi
 *   {n, turlar:[…], manbalar:[…], o:[[nom, tur_i, x, z, qavat, maydon, manba_i], …]}
 *
 * API (globalThis.UI):
 *   UI.yukle(malumot, opsiyalar)   — indeksni yuklaydi; opsiyalar.borish(x, z) — kamerani uchirish
 *   UI.qidir(matn, limit)          — reytingli qidiruv: [{nom, tur, x, z, qavat, maydon, manba, ball}]
 *   UI.tanla(indeks)               — natijani tanlaydi: kamera uchadi + kartochka
 *   UI.karta()                     — hozirgi kartochka ma'lumoti
 *   UI.xarita_stat()               — mini-xarita holati (nuqta soni, bbox, kamera nuqtasi)
 *   UI.natijalar()                 — oxirgi qidiruv natijalari (E2E uchun)
 *
 * Cheklov: bu yerda geometriya yo'q — faqat nuqta va matn; obyekt konturi emas.
 */
(function (root) {
  'use strict';
  var D = null, borish = null, qamrov = null, natija = [], tanlangan = -1, karta_ = null;
  var mm = null, mmc = null, quti = null, kirish = null, royxat = null, kartab = null;
  var xarita_stat = { nuqta: 0, bbox: null, kamera: null };

  function toza(s) {
    return String(s || '').toLowerCase()
      .replace(/[’‘ʻʼ'`]/g, '')
      .replace(/[^a-z0-9\u0400-\u04ff\u1200-\u137f ]+/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  function ball(nom, sozlar) {
    var n = toza(nom), b = 0;
    for (var i = 0; i < sozlar.length; i++) {
      var s = sozlar[i];
      if (!s) continue;
      if (n === s) b += 6;
      else if (n.indexOf(s) === 0) b += 4;
      else if (n.indexOf(s) > 0) b += 2;
      else return 0;             /* hamma so'z qatnashishi shart */
    }
    return b;
  }

  function qidir(matn, limit) {
    if (!D) return [];
    var sozlar = toza(matn).split(' ').filter(Boolean);
    if (!sozlar.length) { natija = []; chiz(); return []; }
    var t = [];
    for (var i = 0; i < D.o.length; i++) {
      var a = D.o[i];
      var b = ball(a[0], sozlar);
      if (b > 0) {
        var tur = D.turlar[a[1]] || '';
        if (tur === 'kampus') b += 0.6;
        else if (tur.indexOf('metro') >= 0) b += 0.4;
        /* tur nomi ham so'rovga javob beradi: «metro» → metro bekati, «maktab» → maktab */
        var tt = toza(tur);
        for (var k = 0; k < sozlar.length; k++) {
          if (sozlar[k] && tt.indexOf(sozlar[k]) >= 0) { b += 4.5; break; }
        }
        t.push({ i: i, nom: a[0], tur: tur, x: a[2], z: a[3], qavat: a[4],
                 maydon: a[5], manba: D.manbalar[a[6]] || '', ball: b });
      }
    }
    t.sort(function (p, q) { return q.ball - p.ball || p.nom.length - q.nom.length; });
    natija = t.slice(0, limit || 8);
    chiz();
    return natija;
  }

  function tanla(k) {
    if (!natija.length) return null;
    tanlangan = Math.max(0, Math.min(k, natija.length - 1));
    var n = natija[tanlangan];
    n.qamrovda = qamrov ? !!qamrov(n.x, n.z) : null;
    karta_ = n;
    if (borish) borish(n.x, n.z, n);
    karta_chiz();
    chiz();
    mini_chiz();
    return n;
  }

  function karta() { return karta_; }

  /* nom bo'yicha aniq topish — havoladan qayta tiklash uchun (P5.6) */
  function topish(nom) {
    if (!D || !nom) return null;
    var n = toza(nom);
    if (kirish) kirish.value = nom;          /* havola ochilganda maydon to'ldirilgan bo'ladi */
    for (var i = 0; i < D.o.length; i++) {
      if (toza(D.o[i][0]) === n) {
        qidir(nom, 8);
        for (var k = 0; k < natija.length; k++) if (natija[k].i === i) return tanla(k);
        natija = []; tanlangan = -1;
        var a = D.o[i], tur = D.turlar[a[1]] || '';
        karta_ = { i: i, nom: a[0], tur: tur, x: a[2], z: a[3], qavat: a[4], maydon: a[5],
                   manba: D.manbalar[a[6]] || '', ball: 9, qamrovda: qamrov ? !!qamrov(a[2], a[3]) : null };
        if (borish && karta_.qamrovda) borish(a[2], a[3], karta_);
        karta_chiz(); mini_chiz();
        return karta_;
      }
    }
    return null;
  }

  /* ---------- DOM ---------- */
  function qur() {
    quti = document.createElement('div');
    quti.id = 'ui';
    quti.className = 'panel';
    quti.style.cssText = 'top:56px;right:12px;padding:10px 12px;width:288px';
    quti.innerHTML =
      '<div style="font-size:12.5px;font-weight:600;margin-bottom:6px">Qidiruv (P5.5)</div>' +
      '<input id="ui-q" type="text" placeholder="Kampus, maktab, metro, maskan…" ' +
      'autocomplete="off" style="width:100%;font:inherit;font-size:12.5px;padding:6px 8px;' +
      'border:1px solid var(--line);border-radius:7px;background:#fff">' +
      '<div id="ui-r" style="margin-top:6px;max-height:124px;overflow:auto"></div>' +
      '<div id="ui-k" style="margin-top:8px;font-size:12px;color:var(--ink3)">' +
      'Obyekt tanlanmagan</div>' +
      '<div style="margin-top:8px;display:flex;gap:6px">' +
      '<button id="ui-havola" title="Joriy kamera va tanlov bilan havola (L)" style="flex:1;' +
      'font:inherit;font-size:11.5px;padding:5px 6px;border:1px solid var(--line);border-radius:6px;' +
      'background:#fff;cursor:pointer">Havola</button>' +
      '<button id="ui-json" title="Holatni JSON sifatida nusxalash" style="flex:1;font:inherit;' +
      'font-size:11.5px;padding:5px 6px;border:1px solid var(--line);border-radius:6px;background:#fff;' +
      'cursor:pointer">JSON</button></div>' +
      '<div id="ui-xabar" style="margin-top:5px;font-size:11px;color:var(--ink3);min-height:14px"></div>';
    document.getElementById('app').appendChild(quti);
    kirish = quti.querySelector('#ui-q');
    royxat = quti.querySelector('#ui-r');
    kartab = quti.querySelector('#ui-k');

    mm = document.createElement('canvas');
    mm.id = 'mm';
    mm.width = 190; mm.height = 190;
    mm.className = 'panel';
    mm.style.cssText = 'position:absolute;right:12px;bottom:12px;padding:0;width:190px;height:190px';
    document.getElementById('app').appendChild(mm);
    mmc = mm.getContext('2d');

    var bh = quti.querySelector('#ui-havola'), bj = quti.querySelector('#ui-json');
    var xabar = quti.querySelector('#ui-xabar');
    function nusxa(satr, matn) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(satr); xabar.textContent = matn;
        } else throw new Error('clipboard yo\'q');
      } catch (e) { xabar.textContent = 'Nusxalash imkoni yo\'q — konsolda: ' + satr.slice(0, 24) + '…'; }
      return satr;
    }
    bh.addEventListener('click', function () {
      var s2 = root.__T3D && root.__T3D.holat_havola ? root.__T3D.holat_havola() : null;
      if (!s2) { xabar.textContent = 'Havola qurilmadi'; return; }
      nusxa(s2, 'Havola nusxalandi · ' + s2.length + ' belgi');
      try { history.replaceState(null, '', s2); } catch (e) { /* file:// */ }
    });
    bj.addEventListener('click', function () {
      var s2 = root.__T3D && root.__T3D.holat_json ? root.__T3D.holat_json() : null;
      nusxa(s2 || '', 'JSON nusxalandi (' + (s2 ? s2.length : 0) + ' belgi)');
    });

    kirish.addEventListener('input', function () {
      tanlangan = -1;                 /* yangi so'rov → tanlov noldan boshlanadi */
      qidir(kirish.value);
    });
    kirish.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); tanla(0); }
      if (e.key === 'ArrowDown') { e.preventDefault(); tanla(tanlangan + 1); }
      if (e.key === 'Escape') { kirish.value = ''; qidir(''); }
    });
  }

  function satr(tag, matn, stil) {
    var el = document.createElement(tag);
    if (stil) el.style.cssText = stil;
    el.textContent = matn;
    return el;
  }

  function chiz() {
    if (!royxat) return;
    while (royxat.firstChild) royxat.removeChild(royxat.firstChild);
    natija.forEach(function (n, k) {
      var d = document.createElement('div');
      d.className = 'ui-natija';
      d.style.cssText = 'padding:5px 7px;border-radius:6px;cursor:pointer;font-size:12px;' +
        (k === tanlangan ? 'background:#e8f0fe' : '') +
        ';display:flex;justify-content:space-between;gap:8px';
      var chap = satr('span', n.nom, 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap');
      var ong = satr('span', String(n.tur || '').slice(0, 12), 'color:var(--ink3);flex:none');
      d.appendChild(chap);
      d.appendChild(ong);
      d.addEventListener('click', function () { tanla(k); });
      royxat.appendChild(d);
    });
  }

  function qator(matn, qiymat) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(matn + ': '));
    div.appendChild(satr('b', qiymat));
    return div;
  }

  function karta_chiz() {
    if (!kartab) return;
    while (kartab.firstChild) kartab.removeChild(kartab.firstChild);
    if (!karta_) { kartab.textContent = 'Obyekt tanlanmagan'; return; }
    var k = karta_;
    kartab.appendChild(satr('div', k.nom, 'color:var(--ink);font-weight:600;font-size:12.5px;margin-bottom:3px'));
    kartab.appendChild(qator('Tur', k.tur));
    kartab.appendChild(qator('Qavat', k.qavat == null ? '—' : k.qavat));
    kartab.appendChild(qator('Maydon', k.maydon == null ? '—' : Math.round(k.maydon).toLocaleString('ru-RU') + ' m²'));
    kartab.appendChild(qator('Koordinata', k.x.toFixed(0) + ', ' + k.z.toFixed(0)));
    kartab.appendChild(qator('3D qamrov', k.qamrovda ? 'bor' : "yo'q (faqat indeks)"));
    kartab.appendChild(satr('div', 'Manba: ' + k.manba, 'color:var(--ink3);font-size:11px;margin-top:3px'));
  }

  function mini_chiz() {
    if (!mmc || !D) return;
    var W = mm.width, H = mm.height;
    mmc.fillStyle = '#fbfcfd'; mmc.fillRect(0, 0, W, H);
    var bb = [1e9, 1e9, -1e9, -1e9];
    for (var i = 0; i < D.o.length; i++) {
      var a = D.o[i];
      if (a[2] < bb[0]) bb[0] = a[2];
      if (a[3] < bb[1]) bb[1] = a[3];
      if (a[2] > bb[2]) bb[2] = a[2];
      if (a[3] > bb[3]) bb[3] = a[3];
    }
    xarita_stat.bbox = bb.map(function (v) { return Math.round(v); });
    var pad = 6;
    var sx = (W - 2 * pad) / Math.max(1, bb[2] - bb[0]);
    var sy = (H - 2 * pad) / Math.max(1, bb[3] - bb[1]);
    var s = Math.min(sx, sy);
    function px(x) { return pad + (x - bb[0]) * s; }
    function py(z) { return pad + (z - bb[1]) * s; }
    var n = 0;
    for (var j = 0; j < D.o.length; j++) {
      var b = D.o[j], tur = D.turlar[b[1]] || '';
      if (tur === 'kampus') { mmc.fillStyle = '#1f6feb'; }
      else if (tur.indexOf('metro') >= 0) { mmc.fillStyle = '#b42318'; }
      else if (tur.indexOf('maktab') >= 0) { mmc.fillStyle = '#1a7f37'; }
      else continue;                                  /* maskanlar xaritada ko'rsatilmaydi */
      mmc.fillRect(px(b[2]) - 1, py(b[3]) - 1, 2, 2);
      n++;
    }
    xarita_stat.nuqta = n;
    if (karta_) {
      mmc.strokeStyle = '#0d1117'; mmc.lineWidth = 1.5;
      mmc.beginPath(); mmc.arc(px(karta_.x), py(karta_.z), 4.5, 0, Math.PI * 2); mmc.stroke();
    }
    var kam = root.__T3D && root.__T3D.kam;
    if (kam && kam.nis) {
      var kx = px(kam.nis[0]), ky = py(kam.nis[1]);
      xarita_stat.kamera = [Math.round(kam.nis[0]), Math.round(kam.nis[1])];
      mmc.fillStyle = '#9a6700';
      mmc.beginPath(); mmc.arc(kx, ky, 3.5, 0, Math.PI * 2); mmc.fill();
      var yaw = kam.yaw || 0;
      mmc.strokeStyle = '#9a6700'; mmc.lineWidth = 1.2;
      mmc.beginPath(); mmc.moveTo(kx, ky);
      mmc.lineTo(kx + Math.cos(yaw) * 13, ky + Math.sin(yaw) * 13); mmc.stroke();
    }
    mmc.fillStyle = '#63707e'; mmc.font = '9px sans-serif';
    mmc.fillText('kampus · maktab · metro', 6, H - 5);
  }

  function yukle(malumot, opsiyalar) {
    D = malumot;
    borish = opsiyalar && opsiyalar.borish;
    qamrov = opsiyalar && opsiyalar.qamrov;
    qur();
    mini_chiz();
    setInterval(mini_chiz, 700);
    return { n: D.o.length, turlar: D.turlar.length };
  }

  function stat() {
    return { n: D ? D.o.length : 0, turlar: D ? D.turlar.length : 0,
             natija: natija.length, tanlangan: tanlangan, karta: karta_ ? karta_.nom : null,
             xarita: xarita_stat };
  }

  var API = { yukle: yukle, qidir: qidir, tanla: tanla, karta: karta, topish: topish, stat: stat,
              natijalar: function () { return natija; }, xarita_stat: function () { return xarita_stat; },
              _toza: toza };
  root.UI = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof globalThis !== 'undefined' ? globalThis : this);
