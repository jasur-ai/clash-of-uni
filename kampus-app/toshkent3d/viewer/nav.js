/* TOSHKENT-3D — P5.3: navigatsiya grafigi (Dijkstra) — sof kod, WebGL/DOM yo'q.
 *
 * Format (out/nav_graf.bin, pipeline/navigatsiya.py yozadi):
 *   'NAV1' | n u32 | m u32 | 2m u32 | zaxira u32
 *   n × (f32 x, f32 y)
 *   (n+1) × u32  boshlanish (CSR)
 *   2m × u32     qo'shni tugun
 *   2m × f32     og'irlik (metr)
 *   2m × u32     qirra indeksi
 *
 * HALOL CHEGARA: bu faqat GEOMETRIK eng qisqa yo'l. Tirbandlik, bir tomonlama
 * harakat, piyoda taqiqlari, qavatlar (yer osti o'tishlari) hisobga olinmaydi.
 * Grafik faqat Overture'da chizilgan yo'llardan qurilgan.
 */
'use strict';

(function () {
  function oqi(buf) {
    const dv = new DataView(buf);
    const m = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
    if (m !== 'NAV1') throw new Error('nav_graf.bin formati notanish: ' + m);
    const n = dv.getUint32(4, true), qirra = dv.getUint32(8, true), m2 = dv.getUint32(12, true);
    let o = 20;                     /* magic(4) + 4×u32 = 20 bayt sarlavha */
    const xy = new Float32Array(n * 2);
    for (let i = 0; i < n * 2; i++) { xy[i] = dv.getFloat32(o, true); o += 4; }
    const bs = new Uint32Array(n + 1);
    for (let i = 0; i <= n; i++) { bs[i] = dv.getUint32(o, true); o += 4; }
    const to = new Uint32Array(m2);
    for (let i = 0; i < m2; i++) { to[i] = dv.getUint32(o, true); o += 4; }
    const og = new Float32Array(m2);
    for (let i = 0; i < m2; i++) { og[i] = dv.getFloat32(o, true); o += 4; }
    const qi = new Uint32Array(m2);
    for (let i = 0; i < m2; i++) { qi[i] = dv.getUint32(o, true); o += 4; }
    return { n, qirra, bs, to, og, qi, xy, bayt: o };
  }

  /* Ikkilik uyum (min-heap) — massiv ustida, obyekt ajratmasdan */
  function uyum() {
    const d = [], v = [];
    return {
      size() { return d.length; },
      push(masofa, tugun) {
        d.push(masofa); v.push(tugun);
        let i = d.length - 1;
        while (i > 0) {
          const p = (i - 1) >> 1;
          if (d[p] <= d[i]) break;
          [d[p], d[i]] = [d[i], d[p]];
          [v[p], v[i]] = [v[i], v[p]];
          i = p;
        }
      },
      pop() {
        const engD = d[0], engV = v[0];
        const oxirgiD = d.pop(), oxirgiV = v.pop();
        if (d.length) {
          d[0] = oxirgiD; v[0] = oxirgiV;
          let i = 0;
          for (;;) {
            const l = 2 * i + 1, r = l + 1;
            let kichik = i;
            if (l < d.length && d[l] < d[kichik]) kichik = l;
            if (r < d.length && d[r] < d[kichik]) kichik = r;
            if (kichik === i) break;
            [d[kichik], d[i]] = [d[i], d[kichik]];
            [v[kichik], v[i]] = [v[i], v[kichik]];
            i = kichik;
          }
        }
        return { masofa: engD, tugun: engV };
      },
    };
  }

  /* Dijkstra: manbadan barcha tugunlarga eng qisqa masofa (metr). */
  function dijkstra(g, manba) {
    const n = g.n;
    const masofa = new Float64Array(n).fill(Infinity);
    const oldingi = new Int32Array(n).fill(-1);
    const oldingiYoy = new Int32Array(n).fill(-1);
    masofa[manba] = 0;
    const h = uyum();
    h.push(0, manba);
    while (h.size()) {
      const { masofa: d, tugun: u } = h.pop();
      if (d > masofa[u] + 1e-9) continue;
      for (let k = g.bs[u]; k < g.bs[u + 1]; k++) {
        const v = g.to[k];
        const nd = d + g.og[k];
        if (nd < masofa[v] - 1e-9) {
          masofa[v] = nd;
          oldingi[v] = u;
          oldingiYoy[v] = k;
          h.push(nd, v);
        }
      }
    }
    return { masofa, oldingi, oldingiYoy };
  }

  /* Marshrut: masofa (metr) + tugunlar zanjiri. Yo'q bo'lsa null. */
  function marshrut(g, manba, nishon) {
    const r = dijkstra(g, manba);
    if (!isFinite(r.masofa[nishon])) return null;
    const zanjir = [];
    let v = nishon;
    while (v !== -1) { zanjir.push(v); v = r.oldingi[v]; }
    zanjir.reverse();
    return { masofa: r.masofa[nishon], tugunlar: zanjir };
  }

  /* Marshrut tugunlarini metr koordinatalariga aylantiradi (chizish uchun). */
  function nuqtalar(g, tugunlar) {
    const out = [];
    for (const t of tugunlar) out.push([g.xy[t * 2], g.xy[t * 2 + 1]]);
    return out;
  }

  const NAV = { oqi, dijkstra, marshrut, nuqtalar, uyum };
  if (typeof module === 'object' && module.exports) module.exports = NAV;
  if (typeof globalThis === 'object') globalThis.NAV = NAV;
})();
