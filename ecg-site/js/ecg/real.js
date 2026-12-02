/* Real (open-license) ECG recordings: decoding + spec adapter so they render with the same paper.
   Data: window.REAL_ECGS = [{ id, labels, title, source, license, record, fs, duration, mainLead, scale, leads: { II: base64 int16 LE, ... } }] */
(function () {
  'use strict';
  const ECG = window.ECG;
  const cache = {};
  function decode(b64, scale) {
    const bin = atob(b64), n = bin.length >> 1, out = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let v = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8);
      if (v & 0x8000) v -= 0x10000;
      out[i] = v * scale;
    }
    return out;
  }
  window.ECG_REAL = {
    spec: function (rec) {
      const n = Object.keys(rec.leads).length;
      return { key: 'real:' + rec.id, real: rec, duration: rec.duration, leads: n >= 12 ? ECG.LEADS : [rec.mainLead], beats: [], pWaves: [], spikes: [], continuous: [], truth: {} };
    },
  };
  ECG.realLead = function (spec, L) {
    const rec = spec.real, k = rec.id + ':' + L;
    if (!cache[k]) {
      const src = rec.leads[L] || rec.leads[rec.mainLead];
      const y = decode(src, rec.scale || 0.005);
      y.fs = rec.fs;
      cache[k] = y;
    }
    return cache[k];
  };
})();
