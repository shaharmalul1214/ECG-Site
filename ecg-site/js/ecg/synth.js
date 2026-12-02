/* ECG synthesis engine.
   A "spec" (beat schedule) is turned into sampled voltages for any of the 12 leads.
   Units: seconds and millivolts. Standard paper: 25 mm/s, 10 mm/mV.
   Spec shape:
     { duration, beats:[Beat], pWaves:[P], spikes:[{t, ch:'A'|'V'}], continuous:[C], truth:{...} }
     Beat: { t (QRS onset), qrsd, kind:'n'|'v'|'paced'|'rbbb'|'lbbb', qt, tdur, tEnd, tCenter,
             shape (for 'v'), g:{st,tScale,tPeaked,uScale,rScale,pScale}, lead:{II:{st,tScale,qPath,rScale}}, noT }
     P:    { t (onset), dur, scale, morph:'n'|'inv'|'biph'|'notch'|'peak'|'flat'|'ect' }
     C:    { k:'flutter'|'fib'|'vf'|'wander'|'noise'|'tremor', ... } */
(function () {
  'use strict';
  const ECG = (window.ECG = window.ECG || {});
  const FS = 500;
  ECG.FS = FS;
  ECG.LEADS = ['I', 'II', 'III', 'aVR', 'aVL', 'aVF', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6'];

  // Normal conducted-beat morphology per lead (mV)
  const LEAD = {
    I:   { p: 0.10, q: -0.06, r: 0.75, s: -0.12, t: 0.24, u: 0.02 },
    II:  { p: 0.16, q: -0.08, r: 1.25, s: -0.22, t: 0.34, u: 0.03 },
    III: { p: 0.07, q: -0.04, r: 0.55, s: -0.18, t: 0.12, u: 0.01 },
    aVR: { p: -0.12, q: 0, r: 0.14, s: -0.95, t: -0.28, u: -0.02 },
    aVL: { p: 0.04, q: -0.05, r: 0.35, s: -0.25, t: 0.07, u: 0.01 },
    aVF: { p: 0.11, q: -0.06, r: 0.90, s: -0.18, t: 0.22, u: 0.02 },
    V1:  { p: 0.06, pNeg: -0.06, q: 0, r: 0.22, s: -1.05, t: -0.08, u: 0.02 },
    V2:  { p: 0.07, q: 0, r: 0.42, s: -1.45, t: 0.45, u: 0.05 },
    V3:  { p: 0.07, q: 0, r: 0.85, s: -0.95, t: 0.48, u: 0.05 },
    V4:  { p: 0.07, q: -0.04, r: 1.45, s: -0.50, t: 0.42, u: 0.04 },
    V5:  { p: 0.07, q: -0.07, r: 1.35, s: -0.25, t: 0.34, u: 0.03 },
    V6:  { p: 0.07, q: -0.07, r: 1.05, s: -0.12, t: 0.27, u: 0.02 },
  };
  ECG.LEAD_TEMPLATE = LEAD;

  // How continuous atrial / ventricular activity projects onto each lead
  const FLUTTER_F = { I: -0.25, II: -1, III: -1, aVR: 0.6, aVL: 0.3, aVF: -1, V1: 0.8, V2: 0.5, V3: 0.3, V4: 0.2, V5: 0.15, V6: 0.1 };
  const FIB_F = { I: 0.4, II: 1, III: 0.9, aVR: 0.7, aVL: 0.4, aVF: 1, V1: 1.5, V2: 1.2, V3: 0.8, V4: 0.6, V5: 0.5, V6: 0.4 };
  // Ventricular ectopic / paced beats: crude projection of a lead-II-defined shape
  const WIDE_F = { I: 0.5, II: 1, III: 0.6, aVR: -0.75, aVL: -0.1, aVF: 0.8, V1: -0.9, V2: -0.8, V3: -0.3, V4: 0.4, V5: 0.8, V6: 0.9 };

  const LI = {}; ECG.LEADS.forEach((l, i) => (LI[l] = i));

  /* ---------- primitive accumulation ---------- */
  function addGauss(y, c, s, a) {
    if (!a) return;
    const i0 = Math.max(0, Math.floor((c - 5 * s) * FS)), i1 = Math.min(y.length - 1, Math.ceil((c + 5 * s) * FS));
    for (let i = i0; i <= i1; i++) { const x = (i / FS - c) / s; y[i] += a * Math.exp(-0.5 * x * x); }
  }
  function addAGauss(y, c, sl, sr, a) {
    if (!a) return;
    const i0 = Math.max(0, Math.floor((c - 5 * sl) * FS)), i1 = Math.min(y.length - 1, Math.ceil((c + 5 * sr) * FS));
    for (let i = i0; i <= i1; i++) {
      const t = i / FS, s = t < c ? sl : sr, x = (t - c) / s;
      y[i] += a * Math.exp(-0.5 * x * x);
    }
  }
  // smooth plateau: rises around t0 (width r), falls around t1 (width f)
  function addPlateau(y, t0, t1, a, r, f) {
    if (!a) return;
    const i0 = Math.max(0, Math.floor((t0 - 8 * r) * FS)), i1 = Math.min(y.length - 1, Math.ceil((t1 + 8 * f) * FS));
    for (let i = i0; i <= i1; i++) {
      const t = i / FS;
      y[i] += a / (1 + Math.exp(-(t - t0) / r)) / (1 + Math.exp(-(t1 - t) / f));
    }
  }

  /* ---------- waves ---------- */
  function pWave(y, p, L) {
    const tp = LEAD[L];
    const base = tp.p * (p.scale == null ? 1 : p.scale);
    const d = p.dur || 0.09, c = p.t + d / 2, s = d / 5.2;
    switch (p.morph) {
      case 'inv': addGauss(y, c, s, -base * 0.9); break; // retrograde: polarity flipped in every lead
      case 'biph': addGauss(y, p.t + d * 0.3, d / 7, base * 0.8); addGauss(y, p.t + d * 0.72, d / 7, -base * 0.7); break;
      case 'notch': addGauss(y, p.t + d * 0.3, d / 7, base * 0.85); addGauss(y, p.t + d * 0.7, d / 7, base * 0.9); break;
      case 'peak': addGauss(y, c, d / 6.5, base * 1.8); break;
      case 'flat': addGauss(y, c, s * 1.15, base * 0.35); break;
      case 'ect': addGauss(y, p.t + d * 0.35, d / 6, base * 0.55); addGauss(y, p.t + d * 0.75, d / 7, -base * 0.35); break;
      default:
        if (L === 'V1' && tp.pNeg) { addGauss(y, p.t + d * 0.33, d / 6.5, tp.p * (p.scale == null ? 1 : p.scale)); addGauss(y, p.t + d * 0.72, d / 6.5, tp.pNeg * (p.scale == null ? 1 : p.scale)); }
        else addGauss(y, c, s, base);
    }
  }

  function tAndU(y, b, L, tAmp, uAmp, st) {
    const tau = b.tdur, tc = b.tCenter;
    if (!b.noT) {
      if (b.g && b.g.tPeaked) addGauss(y, tc, tau * 0.13, tAmp);           // tall, narrow, symmetric
      else addAGauss(y, tc, tau * 0.24, tau * 0.17, tAmp);
    }
    if (st) addPlateau(y, b.t + b.qrsd - 0.006, st > 0 ? tc + 0.15 * tau : tc - 0.35 * tau, st, 0.004, st > 0 ? 0.03 : 0.018);
    if (uAmp) addGauss(y, b.tEnd + 0.075, 0.038, uAmp);
  }

  function narrowBeat(y, b, L) {
    const tp = LEAD[L], g = b.g || {}, m = (b.lead && b.lead[L]) || {};
    const d = b.qrsd, t = b.t;
    const rS = (g.rScale == null ? 1 : g.rScale) * (m.rScale == null ? 1 : m.rScale);
    if (m.qPath) addGauss(y, t + 0.022, 0.012, -Math.max(m.qPath, 0.3 * Math.abs(tp.r)));
    else if (tp.q) addGauss(y, t + 0.10 * d, 0.07 * d, tp.q);
    addGauss(y, t + 0.42 * d, 0.11 * d, tp.r * rS * (m.qPath ? 0.6 : 1));
    addGauss(y, t + 0.72 * d, 0.09 * d, tp.s * (m.sScale == null ? 1 : m.sScale));
    const tS = (g.tScale == null ? 1 : g.tScale) * (m.tScale == null ? 1 : m.tScale);
    let tAmp = tp.t * tS;
    if (g.tPeaked) tAmp = Math.sign(tp.t || 1) * Math.max(Math.abs(tp.t) * 2.4, 0.55) * (g.tPeakScale || 1);
    const uAmp = tp.u * (g.uScale == null ? 1 : g.uScale);
    tAndU(y, b, L, tAmp, uAmp, (g.st || 0) + (m.st || 0));
  }

  // Wide ventricular complex (PVC / VT / idioventricular / escape). Shape defined for lead II.
  function wideBeat(y, b, L) {
    const sh = b.shape || {};
    const f = L === 'II' ? 1 : (sh.leadF && sh.leadF[L] != null ? sh.leadF[L] : WIDE_F[L]);
    const d = b.qrsd, t = b.t, pol = sh.pol || 1, a1 = (sh.a1 || 1.3) * f * pol;
    addGauss(y, t + (sh.c1 || 0.40) * d, (sh.w1 || 0.17) * d, a1);
    if (sh.notch) addGauss(y, t + 0.66 * d, 0.12 * d, a1 * sh.notch);
    addGauss(y, t + (sh.c2 == null ? 0.88 : sh.c2) * d, (sh.w2 == null ? 0.10 : sh.w2) * d, -a1 * (sh.a2 == null ? 0.25 : sh.a2));
    const tAmp = b.noT ? 0 : -pol * (sh.tA == null ? 0.42 : sh.tA) * f;
    const m = (b.lead && b.lead[L]) || {};
    tAndU(y, b, L, tAmp, 0, (b.g && b.g.st || 0) + (m.st || 0));
  }

  // Bundle-branch-block morphologies, lead-specific (12-lead capable)
  const BBB = {
    rbbb: {
      I: [[0.3, 0.12, 0.75], [0.74, 0.15, -0.32]], II: [[0.32, 0.12, 0.95], [0.74, 0.14, -0.28]], III: [[0.34, 0.12, 0.35], [0.74, 0.12, -0.15]],
      aVR: [[0.3, 0.12, -0.75], [0.76, 0.11, 0.30]], aVL: [[0.3, 0.12, 0.45], [0.74, 0.14, -0.22]], aVF: [[0.33, 0.12, 0.65], [0.74, 0.13, -0.2]],
      V1: [[0.16, 0.07, 0.22], [0.38, 0.08, -0.38], [0.72, 0.11, 0.85]], V2: [[0.16, 0.07, 0.3], [0.38, 0.08, -0.6], [0.72, 0.11, 0.6]],
      V3: [[0.25, 0.1, 0.7], [0.55, 0.1, -0.6], [0.8, 0.09, 0.25]], V4: [[0.3, 0.12, 1.2], [0.72, 0.14, -0.4]],
      V5: [[0.3, 0.12, 1.15], [0.74, 0.15, -0.35]], V6: [[0.3, 0.12, 0.95], [0.74, 0.15, -0.3]],
      T: { I: 0.22, II: 0.3, III: 0.1, aVR: -0.25, aVL: 0.08, aVF: 0.2, V1: -0.22, V2: -0.12, V3: 0.2, V4: 0.35, V5: 0.3, V6: 0.25 },
    },
    lbbb: {
      I: [[0.36, 0.15, 0.8], [0.68, 0.12, 0.75]], II: [[0.4, 0.16, 0.55], [0.68, 0.12, 0.45]], III: [[0.45, 0.18, -0.3]],
      aVR: [[0.5, 0.2, -0.75]], aVL: [[0.36, 0.15, 0.7], [0.68, 0.12, 0.7]], aVF: [[0.42, 0.17, 0.25]],
      V1: [[0.12, 0.06, 0.1], [0.55, 0.2, -1.55]], V2: [[0.12, 0.06, 0.15], [0.55, 0.2, -1.9]], V3: [[0.15, 0.07, 0.2], [0.55, 0.2, -1.5]],
      V4: [[0.4, 0.15, 0.6], [0.7, 0.13, -0.5]], V5: [[0.36, 0.15, 1.0], [0.68, 0.12, 0.95]], V6: [[0.36, 0.15, 0.9], [0.68, 0.12, 0.85]],
      T: { I: -0.25, II: -0.12, III: 0.12, aVR: 0.2, aVL: -0.25, aVF: 0.05, V1: 0.35, V2: 0.45, V3: 0.4, V4: 0.1, V5: -0.25, V6: -0.25 },
      ST: { V1: 0.12, V2: 0.15, V3: 0.12, I: -0.06, aVL: -0.06, V5: -0.08, V6: -0.08 },
    },
  };
  function bbbBeat(y, b, L) {
    const P = BBB[b.kind], d = b.qrsd, t = b.t;
    for (const w of P[L]) addGauss(y, t + w[0] * d, w[1] * d, w[2]);
    const m = (b.lead && b.lead[L]) || {};
    tAndU(y, b, L, P.T[L], 0, (P.ST ? P.ST[L] || 0 : 0) + (m.st || 0));
  }

  // Paced ventricular beat: wide, LBBB-like (RV apical pacing), negative in II/III/aVF
  const PACED = {
    I: [[0.4, 0.17, 0.75]], II: [[0.42, 0.18, -0.9]], III: [[0.42, 0.18, -1.2]], aVR: [[0.42, 0.18, 0.1]], aVL: [[0.4, 0.17, 0.95]],
    aVF: [[0.42, 0.18, -1.05]], V1: [[0.5, 0.2, -1.4]], V2: [[0.5, 0.2, -1.7]], V3: [[0.5, 0.2, -1.4]], V4: [[0.5, 0.19, -0.9]],
    V5: [[0.45, 0.18, -0.4], [0.75, 0.1, 0.3]], V6: [[0.45, 0.17, 0.3]],
    T: { I: -0.25, II: 0.35, III: 0.45, aVR: -0.05, aVL: -0.35, aVF: 0.4, V1: 0.4, V2: 0.5, V3: 0.45, V4: 0.35, V5: 0.15, V6: -0.1 },
  };
  function pacedBeat(y, b, L) {
    const d = b.qrsd, t = b.t;
    for (const w of PACED[L]) addGauss(y, t + w[0] * d, w[1] * d, w[2]);
    tAndU(y, b, L, b.noT ? 0 : PACED.T[L], 0, 0);
  }

  /* ---------- continuous activity ---------- */
  function sinBank(rng, n, fLo, fHi, mLo, mHi) {
    const bank = [];
    for (let k = 0; k < n; k++) bank.push({ f: rng.range(fLo, fHi), ph: rng.range(0, 6.283), fm: rng.range(mLo, mHi), phm: rng.range(0, 6.283), w: rng.range(0.6, 1.0) });
    return bank;
  }
  function addContinuous(y, c, L, leadIdx) {
    const t0 = c.t0 == null ? 0 : c.t0, t1 = c.t1 == null ? 1e9 : c.t1;
    const i0 = Math.max(0, Math.floor(t0 * FS)), i1 = Math.min(y.length - 1, Math.floor(t1 * FS));
    // smooth fade at boundaries of partial-strip activity
    const fade = t => (c.t0 == null ? 1 : U.clamp((t - t0) / 0.08, 0, 1)) * (c.t1 == null ? 1 : U.clamp((t1 - t) / 0.08, 0, 1));
    if (c.k === 'flutter') {
      const A = c.amp * FLUTTER_F[L], per = 60 / c.rate;
      for (let i = i0; i <= i1; i++) {
        const t = i / FS;
        let x = ((t - (c.phase || 0)) / per) % 1; if (x < 0) x += 1;
        // negative sawtooth: slow descent then sharp rise (smoothed corners)
        // descent over 80% of the cycle, sharp return over 20%, lightly rounded corners
        let v = x < 0.8 ? 0.5 - x / 0.8 : -0.5 + (x - 0.8) / 0.2;
        v = 0.85 * v + 0.15 * Math.tanh(4 * v);
        y[i] += A * v * fade(t);
      }
    } else if (c.k === 'fib' || c.k === 'vf') {
      const rng = U.rng((c.seed || 7) * 31 + leadIdx * 977);
      const bank = c.k === 'fib' ? sinBank(rng, 5, 4.5, 8.5, 0.15, 0.9) : sinBank(rng, 9, 2.4, 8.5, 0.25, 1.6);
      const F = c.k === 'fib' ? FIB_F[L] : (L === 'II' ? 1 : 0.6 + 0.6 * rng());
      const norm = 1 / bank.length * 1.6;
      for (let i = i0; i <= i1; i++) {
        const t = i / FS;
        let v = 0;
        for (const s of bank) {
          if (c.k === 'vf') {
            // chaotic: deep, independent amplitude envelopes + wandering phase per component
            const env = Math.pow(0.5 + 0.5 * Math.sin(2 * Math.PI * s.fm * t + s.phm), 2);
            v += 1.5 * s.w * env * Math.sin(2 * Math.PI * s.f * t + s.ph + 2.2 * Math.sin(2 * Math.PI * s.fm * 0.61 * t + s.phm * 1.7));
          } else {
            const env = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(2 * Math.PI * s.fm * t + s.phm));
            v += s.w * env * Math.sin(2 * Math.PI * s.f * t + s.ph);
          }
        }
        const decay = c.decay ? Math.exp(-c.decay * (t - t0)) : 1;
        y[i] += c.amp * F * v * norm * decay * fade(t);
      }
    } else if (c.k === 'wander') {
      const rng = U.rng((c.seed || 3) * 17 + leadIdx * 131);
      const f1 = rng.range(0.12, 0.3), f2 = rng.range(0.3, 0.6), p1 = rng.range(0, 6.28), p2 = rng.range(0, 6.28);
      for (let i = i0; i <= i1; i++) { const t = i / FS; y[i] += c.amp * (0.7 * Math.sin(2 * Math.PI * f1 * t + p1) + 0.3 * Math.sin(2 * Math.PI * f2 * t + p2)); }
    } else if (c.k === 'noise') {
      const rng = U.rng((c.seed || 5) * 13 + leadIdx * 7919);
      let prev = 0;
      for (let i = i0; i <= i1; i++) { prev = 0.6 * prev + 0.4 * rng.normal(); y[i] += c.amp * prev; }
    } else if (c.k === 'tremor') {
      // muscle / movement artifact: bursts of irregular high-frequency activity
      const rng = U.rng((c.seed || 11) * 23 + leadIdx * 101);
      const bank = sinBank(rng, 7, 8, 22, 0.3, 1.4);
      for (let i = i0; i <= i1; i++) {
        const t = i / FS;
        let v = 0;
        for (const s of bank) v += s.w * Math.sin(2 * Math.PI * s.f * t + s.ph) * (0.5 + 0.5 * Math.sin(2 * Math.PI * s.fm * t + s.phm));
        y[i] += c.amp * v / 3 * fade(t) * (0.6 + 0.4 * rng());
      }
    }
  }

  /* ---------- public: synthesize one lead ---------- */
  ECG.synth = function (spec, L) {
    L = L || 'II';
    if (spec.real) return ECG.realLead(spec, L);
    const n = Math.round(spec.duration * FS) + 1;
    const y = new Float32Array(n);
    for (const p of spec.pWaves || []) pWave(y, p, L);
    for (const b of spec.beats || []) {
      if (b.kind === 'v') wideBeat(y, b, L);
      else if (b.kind === 'paced') pacedBeat(y, b, L);
      else if (b.kind === 'rbbb' || b.kind === 'lbbb') bbbBeat(y, b, L);
      else narrowBeat(y, b, L);
    }
    for (const c of spec.continuous || []) addContinuous(y, c, L, LI[L]);
    return y;
  };

  /* ---------- beat timing helpers (used by generators) ---------- */
  // Bazett-style QT for a given RR: QT = QTc * sqrt(RR)
  ECG.qtFor = (rr, qtc) => U.clamp((qtc || 0.40) * Math.sqrt(U.clamp(rr, 0.25, 2.5)), 0.22, 0.62);

  // Build a beat object with consistent T-wave geometry.
  ECG.beat = function (t, o) {
    o = o || {};
    const rr = o.rr || 0.8;
    const qrsd = o.qrsd || 0.08;
    const qt = o.qt || ECG.qtFor(rr, o.qtc);
    let tdur = o.tdur || U.clamp(0.17 + 0.05 * (rr - 0.8), 0.11, 0.22);
    // ensure an ST segment of at least ~20 ms (or allow merge if forced)
    const maxT = (qt - qrsd - (o.minST == null ? 0.02 : o.minST)) / 1.066;
    if (tdur > maxT) tdur = Math.max(0.08, maxT);
    const tEnd = t + qt;
    return Object.assign({ t, qrsd, kind: 'n', qt, tdur, tEnd, tCenter: tEnd - 0.442 * tdur }, o.extra || {}, {
      g: o.g, lead: o.lead, shape: o.shape, label: o.label || 'N', noT: o.noT, kind: o.kind || 'n',
    });
  };
})();
