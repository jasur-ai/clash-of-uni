/* TOSHKENT-3D — P4.7: PBR material registri + dispose siyosati.
 *
 * Nima uchun kerak: kvadrant sahnalari LRU bilan bo'shatiladi (P4.2), lekin
 * tekstura/material GPU resurslari alohida hisoblanmasdi. Bu modul:
 *   · materiallarni NOM bo'yicha birlashtiradi (bir xil material — bitta nusxa),
 *   · refcount bilan ishlaydi: oxirgi foydalanuvchi qo'yib yuborsa — dispose,
 *   · tekstura byudjeti oshsa — LRU tartibida bo'shatadi,
 *   · statistikani beradi (aktiv / yaratilgan / bo'shatilgan / xotira).
 *
 * PBR parametrlari hozircha saqlanadi va shaderga uzatiladi; to'liq BRDF
 * (GGX) keyingi ish — bu yerda HALOL chegarasi: parametrlar + dispose.
 */
(function () {
  'use strict';

  let gl = null;
  let byudjet = 64 * 1048576;          /* tekstura byudjeti, bayt */
  const royxat = new Map();            /* nom → material */
  const stat = { yaratilgan: 0, boshatilgan: 0, xotira_bayt: 0, tekstura: 0,
                 xato: 0, siyosat: 0 };
  let sanoq = 0;

  function belgila(g) { gl = g; return gl; }

  function kalit(nom, p) {
    p = p || {};
    return [nom, p.albedo || '—', p.metallik == null ? 0.0 : p.metallik,
            p.dagallik == null ? 0.8 : p.dagallik, p.tiniqlik == null ? 1.0 : p.tiniqlik].join('|');
  }

  function material(nom, p) {
    p = p || {};
    const k = kalit(nom, p);
    let m = royxat.get(k);
    if (m) return m;
    m = {
      nom: nom, kalit: k,
      albedo: p.albedo || '#cccccc',
      metallik: p.metallik == null ? 0.0 : p.metallik,
      dagallik: p.dagallik == null ? 0.8 : p.dagallik,
      tiniqlik: p.tiniqlik == null ? 1.0 : p.tiniqlik,
      tekstura: null, tekstura_bayt: 0,
      refs: 0, oxirgi: sanoq, oz_tekstura: false, ozod: false
    };
    royxat.set(k, m);
    stat.yaratilgan++;
    return m;
  }

  function ol(nom, p) {
    const m = material(nom, p);
    m.refs++;
    m.oxirgi = ++sanoq;
    return m;
  }

  function tekstura(m, tex, bayt) {
    if (!m || m.ozod) return null;
    if (m.tekstura && m.tekstura !== tex) ichki_ozod(m);   /* eskisini bo'shatamiz */
    m.tekstura = tex;
    m.tekstura_bayt = bayt || 0;
    m.oz_tekstura = true;                                  /* egalik bizda */
    hisob();
    return m;
  }

  function ichki_ozod(m) {
    if (m.tekstura && m.oz_tekstura) {
      try {
        if (gl && gl.deleteTexture) gl.deleteTexture(m.tekstura);
        stat.tekstura--;
      } catch (e) { stat.xato++; }
    }
    m.tekstura = null;
    m.tekstura_bayt = 0;
    m.ozod = true;
  }

  function ber(m) {
    if (!m) return false;
    if (m.refs > 0) m.refs--;
    if (m.refs === 0 && !m.ozod) {
      ichki_ozod(m);
      royxat.delete(m.kalit);
      stat.boshatilgan++;
      hisob();
      return true;
    }
    hisob();
    return false;
  }

  function hisob() {
    stat.xotira_bayt = 0;
    stat.tekstura = 0;
    for (const m of royxat.values()) {
      if (m.tekstura) { stat.tekstura++; stat.xotira_bayt += m.tekstura_bayt; }
    }
  }

  function siyosat(o) {
    if (o && typeof o.byudjet_bayt === 'number') byudjet = Math.max(0, o.byudjet_bayt);
    return byudjet;
  }

  /* LRU: byudjet oshsa, refs === 0 bo'lgan eng eski materiallar bo'shatiladi */
  function tozala(chegara) {
    hisob();
    const b = typeof chegara === 'number' ? chegara : byudjet;
    if (stat.xotira_bayt <= b) return 0;
    const nomzod = [...royxat.values()].filter((m) => m.refs === 0 && m.tekstura)
      .sort((a, c) => a.oxirgi - c.oxirgi);
    let n = 0;
    for (const m of nomzod) {
      if (stat.xotira_bayt <= b) break;
      ichki_ozod(m);
      royxat.delete(m.kalit);
      stat.boshatilgan++;
      stat.siyosat++;
      n++;
      hisob();
    }
    return n;
  }

  function boshatHammasi() {
    let n = 0;
    for (const m of [...royxat.values()]) {
      ichki_ozod(m);
      royxat.delete(m.kalit);
      stat.boshatilgan++;
      n++;
    }
    hisob();
    return n;
  }

  function statistika() {
    hisob();
    let aktiv = 0;
    for (const m of royxat.values()) if (m.refs > 0) aktiv++;
    return { ...stat, aktiv, jami: royxat.size, byudjet_bayt: byudjet };
  }

  const MAT = { belgila, material, ol, ber, tekstura, siyosat, tozala,
                boshatHammasi, stat: statistika, xom: () => royxat };
  if (typeof module === 'object' && module.exports) module.exports = MAT;
  if (typeof globalThis === 'object') globalThis.MAT = MAT;
})();
