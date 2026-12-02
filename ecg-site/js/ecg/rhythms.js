/* Condition generators. Each generator(rng, opts) returns a spec (see synth.js) whose
   `truth` holds the answers to the course's 7 interpretation steps for THAT random instance.
   Global: ECG.gen[key], ECG.genMeta[key], ECG.make(key, seed, opts), ECG.measure(spec) */
(function () {
  'use strict';
  const ECG = window.ECG;
  const G = (ECG.gen = {});
  const META = (ECG.genMeta = {});
  const T0 = -1.4; // events start before the visible window so the strip begins mid-rhythm

  function def(key, meta, fn) { META[key] = meta; G[key] = fn; }

  function newSpec(key, o) {
    return { key, variant: o.variant || null, duration: o.duration || 6, beats: [], pWaves: [], spikes: [], continuous: [], leads: o.leads || ['II'], truth: {} };
  }
  function addNoise(s, rng, level) {
    level = level == null ? 0.3 : level;
    s.continuous.push({ k: 'wander', amp: 0.012 + 0.05 * level, seed: rng.int(1, 1e6) });
    s.continuous.push({ k: 'noise', amp: 0.004 + 0.008 * level, seed: rng.int(1, 1e6) });
  }
  function sinusBeat(s, tp, pr, rr, o) {
    o = o || {};
    s.pWaves.push({ t: tp, dur: o.pdur || 0.09, scale: o.pScale, morph: o.pMorph || 'n', conducted: true });
    const b = ECG.beat(tp + pr, { rr, qrsd: o.qrsd || 0.08, qtc: o.qtc, g: o.g, lead: o.lead, label: o.label || 'N', kind: o.kind, minST: o.minST, tdur: o.tdur });
    b.pr = pr;
    s.beats.push(b);
    return b;
  }
  function earlyStart(rng, rr) { let t = 0.15 + rng.range(0, 0.35); while (t > T0) t -= rr; return t; }
  function median(a) { const b = a.slice().sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : null; }

  /* ---------- measurement from the schedule (used for truth + tests) ---------- */
  ECG.measure = function (s) {
    const vis = s.beats.filter(b => b.t >= 0.05 && b.t <= s.duration - 0.15).sort((a, b) => a.t - b.t);
    const rr = [];
    for (let i = 1; i < vis.length; i++) rr.push(vis[i].t - vis[i - 1].t);
    const mean = rr.length ? rr.reduce((a, b) => a + b, 0) / rr.length : null;
    const maxDev = rr.length ? Math.max.apply(null, rr.map(r => Math.abs(r - mean) / mean)) : 0;
    const regular = rr.length >= 2 ? maxDev < 0.1 : null;
    const win = Math.min(6, s.duration);
    const inWin = s.beats.filter(b => b.t >= 0 && b.t < win).length;
    // one rate basis for both chambers: mean interval over the same visible span
    const rate = !vis.length ? 0 : (mean ? Math.round(60 / mean) : Math.round(inWin * 60 / win));
    let atrialRate = null;
    if (vis.length >= 2 && vis.every(b => b.pr != null)) {
      // AV-linked rhythm: take the P waves that belong to the visible span (same beats, same count)
      const lo = Math.max(0, vis[0].t - 0.25), hi = vis[vis.length - 1].t;
      const ps = s.pWaves.map(p => p.t).filter(t => t >= lo && t <= hi).sort((a, b) => a - b);
      if (ps.length >= 2) atrialRate = Math.round(60 / ((ps[ps.length - 1] - ps[0]) / (ps.length - 1)));
    } else {
      const ps = s.pWaves.filter(p => p.t >= 0 && p.t <= s.duration).sort((a, b) => a.t - b.t);
      if (ps.length >= 2) { let d = 0; for (let i = 1; i < ps.length; i++) d += ps[i].t - ps[i - 1].t; atrialRate = Math.round(60 / (d / (ps.length - 1))); }
    }
    const fl = s.continuous.find(c => c.k === 'flutter');
    if (fl) atrialRate = fl.rate;
    const prs = vis.filter(b => b.pr).map(b => b.pr);
    return {
      regular, rate, atrialRate, rr, beats: vis.length,
      prMs: prs.length ? Math.round(1000 * median(prs)) : null,
      prMin: prs.length ? Math.round(1000 * Math.min.apply(null, prs)) : null,
      prMax: prs.length ? Math.round(1000 * Math.max.apply(null, prs)) : null,
      qrsMs: vis.length ? Math.round(1000 * median(vis.map(b => b.qrsd))) : null,
      qtMs: vis.length ? Math.round(1000 * median(vis.map(b => b.qt))) : null,
    };
  };

  // Fill truth: measured numbers + the categorical answers given by the generator.
  function finish(s, t) {
    const m = ECG.measure(s);
    s.truth = Object.assign({
      rhythm: m.regular == null ? 'none' : (m.regular ? 'regular' : 'irregular'),
      rate: m.rate, atrialRate: m.atrialRate, prMs: m.prMs, qrsMs: m.qrsMs, qtMs: m.qtMs,
      st: 'iso', t: 'normal', qt: 'normal', u: false,
    }, t);
    return s;
  }

  /* ---------- generic sinus-family builder ---------- */
  function sinusRun(s, rng, o) {
    const rr0 = 60 / o.hr;
    let tp = T0 + rng.range(0, rr0);
    while (tp < s.duration + 0.3) {
      let rr = rr0 * (1 + (o.jitter == null ? 0.015 : o.jitter) * rng.normal());
      if (o.resp) rr = rr0 * (1 + o.resp * Math.sin(2 * Math.PI * tp / o.respPeriod + o.respPhase));
      sinusBeat(s, tp, o.pr, rr, o);
      tp += rr;
    }
  }
  const sinusTruth = extra => Object.assign({ p: 'normal', pr: 'normal', qrs: 'narrow' }, extra);

  def('nsr', { he: 'קצב סינוס תקין', en: 'Normal Sinus Rhythm', cat: 'sinus' }, function (rng, o) {
    const s = newSpec('nsr', o);
    sinusRun(s, rng, { hr: rng.range(62, 98), pr: rng.range(0.13, 0.19), qrsd: rng.range(0.07, 0.09) });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth());
  });

  def('sinus-brady', { he: 'ברדיקרדיה סינוסית', en: 'Sinus Bradycardia', cat: 'sinus' }, function (rng, o) {
    const s = newSpec('sinus-brady', o);
    sinusRun(s, rng, { hr: rng.range(36, 55), pr: rng.range(0.14, 0.19), qrsd: rng.range(0.07, 0.09) });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth());
  });

  def('sinus-tachy', { he: 'טכיקרדיה סינוסית', en: 'Sinus Tachycardia', cat: 'sinus' }, function (rng, o) {
    const s = newSpec('sinus-tachy', o);
    sinusRun(s, rng, { hr: rng.range(108, 148), pr: rng.range(0.12, 0.16), qrsd: rng.range(0.07, 0.085) });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth());
  });

  def('sinus-arrhythmia', { he: 'הפרעת קצב סינוסית (סינוס ארריתמיה)', en: 'Sinus Arrhythmia', cat: 'sinus' }, function (rng, o) {
    const s = newSpec('sinus-arrhythmia', o);
    sinusRun(s, rng, { hr: rng.range(62, 85), pr: rng.range(0.13, 0.18), qrsd: 0.08, resp: rng.range(0.16, 0.24), respPeriod: rng.range(3.2, 4.6), respPhase: rng.range(0, 6.28) });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth({ rhythm: 'irregular' }));
  });

  def('sinus-arrest', { he: 'דום סינוס (Sinus arrest/pause)', en: 'Sinus Arrest / Pause', cat: 'sinus' }, function (rng, o) {
    const s = newSpec('sinus-arrest', o);
    const hr = rng.range(65, 85), rr0 = 60 / hr, pr = rng.range(0.14, 0.18);
    const pauseAt = rng.range(1.6, 2.6), pause = rng.range(2.0, 2.8);
    let tp = T0 + rng.range(0, rr0), paused = false;
    while (tp < s.duration + 0.3) {
      sinusBeat(s, tp, pr, rr0, {});
      tp += rr0 * (1 + 0.015 * rng.normal());
      if (!paused && tp > pauseAt) { tp += pause - rr0; paused = true; }
    }
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth({ rhythm: 'irregular', features: ['pause'] }));
  });

  /* ---------- atrial ---------- */
  def('pac', { he: 'פעימה עלייתית מוקדמת (PAC)', en: 'Premature Atrial Contraction', cat: 'atrial' }, function (rng, o) {
    const s = newSpec('pac', o);
    const hr = rng.range(64, 88), rr0 = 60 / hr, pr = rng.range(0.14, 0.18);
    const nPac = rng.chance(0.5) ? 1 : 2;
    const slots = rng.shuffle([2, 3, 4, 5, 6]).slice(0, nPac).sort();
    let tp = T0 + rng.range(0, rr0), visIdx = 0, k = 0;
    while (tp < s.duration + 0.3) {
      if (tp > 0.3) visIdx++;
      if (slots.indexOf(visIdx) >= 0 && k < nPac) {
        // premature ectopic P with different shape, then non-compensatory pause
        const prev = s.beats[s.beats.length - 1];
        const tpac = prev.t - pr + rr0 * rng.range(0.55, 0.7);
        const b = sinusBeat(s, tpac, rng.range(0.13, 0.17), rr0 * 0.6, { pMorph: rng.pick(['ect', 'peak', 'biph']), label: 'A' });
        b.premature = true;
        k++;
        tp = tpac + rr0 * rng.range(1.0, 1.08);
        continue;
      }
      sinusBeat(s, tp, pr, rr0, {});
      tp += rr0 * (1 + 0.012 * rng.normal());
    }
    addNoise(s, rng, o.noise);
    return finish(s, { rhythm: 'irregular', p: 'premature', pr: 'normal', qrs: 'narrow', features: ['premature-atrial'] });
  });

  def('svt', { he: 'טכיקרדיה על-חדרית (SVT/PSVT)', en: 'Supraventricular Tachycardia', cat: 'atrial' }, function (rng, o) {
    const s = newSpec('svt', o);
    const hr = rng.range(165, 230), rr = 60 / hr, qrsd = rng.range(0.06, 0.08);
    const onset = o.variant === 'onset' || (o.variant == null && rng.chance(0.25));
    let t = T0;
    if (onset) {
      const rr0 = 60 / rng.range(70, 85), pr = 0.15;
      let tp = T0 + 0.2;
      while (tp + pr < 2.2) { sinusBeat(s, tp, pr, rr0, {}); tp += rr0; }
      t = s.beats[s.beats.length - 1].t + rr0 * 0.55; // triggered by a premature beat
      s.variant = 'onset';
    }
    while (t < s.duration + 0.3) {
      const b = ECG.beat(t, { rr, qrsd, qtc: 0.38, label: 'S', minST: 0.0 });
      s.beats.push(b);
      t += rr * (1 + 0.004 * rng.normal());
    }
    addNoise(s, rng, o.noise);
    // SVT is regular and has no measurable P/PR (course p022); the sudden-onset transition is a single interval
    return finish(s, { rhythm: 'regular', p: 'absent', pr: 'none', prMs: null, prMin: null, prMax: null, qrs: 'narrow', features: onset ? ['sudden-onset'] : [] });
  });

  def('aflutter', { he: 'רפרוף עליות (Atrial Flutter)', en: 'Atrial Flutter', cat: 'atrial' }, function (rng, o) {
    const s = newSpec('aflutter', o);
    const arate = rng.range(285, 315), per = 60 / arate;
    const variant = o.variant || rng.pick(['2:1', '3:1', '4:1', '4:1', 'variable']);
    s.variant = variant;
    const phase = rng.range(0, per);
    s.continuous.push({ k: 'flutter', rate: arate, amp: rng.range(0.24, 0.32) * (variant === '2:1' ? 1.3 : 1), phase });
    const fr = rng.range(0.22, 0.28);
    let k = Math.ceil((T0 - phase) / per);
    while (true) {
      const tF = phase + k * per;
      if (tF + fr > s.duration + 0.3) break;
      const ratio = variant === 'variable' ? rng.pick([2, 3, 4, 4]) : parseInt(variant, 10);
      const b = ECG.beat(tF + fr, { rr: ratio * per, qrsd: rng.range(0.07, 0.085), label: 'N', qtc: 0.4 });
      b.g = { tScale: 0.6 };
      s.beats.push(b);
      k += ratio;
    }
    addNoise(s, rng, (o.noise || 0.2) * 0.6);
    return finish(s, { rhythm: variant === 'variable' ? 'irregular' : 'regular', p: 'flutter', pr: 'none', qrs: 'narrow', features: ['sawtooth'], ratio: variant });
  });

  def('afib', { he: 'פרפור עליות (Atrial Fibrillation)', en: 'Atrial Fibrillation', cat: 'atrial' }, function (rng, o) {
    const s = newSpec('afib', o);
    const variant = o.variant || rng.pick(['controlled', 'rvr', 'controlled']);
    s.variant = variant;
    const hr = variant === 'rvr' ? rng.range(120, 160) : rng.range(70, 100), mean = 60 / hr;
    s.continuous.push({ k: 'fib', amp: rng.range(0.07, 0.16), seed: rng.int(1, 1e6) });
    let t = T0 + rng.range(0, mean), prevRR = mean;
    while (t < s.duration + 0.3) {
      let rr = mean * (1 + 0.28 * rng.normal());
      rr = U.clamp(rr, mean * 0.55, mean * 1.7);
      if (Math.abs(rr - prevRR) / mean < 0.12) rr += (rng.chance(0.5) ? 1 : -1) * mean * 0.18; // keep it irregularly irregular
      rr = Math.max(rr, 0.32);
      const b = ECG.beat(t, { rr: (rr + prevRR) / 2, qrsd: rng.range(0.07, 0.09), label: 'N' });
      s.beats.push(b);
      prevRR = rr;
      t += rr;
    }
    addNoise(s, rng, (o.noise || 0.2) * 0.5);
    return finish(s, { rhythm: 'irregular', p: 'fib', pr: 'none', qrs: 'narrow', features: ['irregularly-irregular'] });
  });

  def('junctional', { he: 'קצב צמתי (Junctional)', en: 'Junctional Rhythm', cat: 'junctional' }, function (rng, o) {
    const s = newSpec('junctional', o);
    const variant = o.variant || rng.pick(['junctional', 'junctional', 'accelerated']);
    s.variant = variant;
    const hr = variant === 'accelerated' ? rng.range(65, 95) : rng.range(42, 58), rr0 = 60 / hr;
    const pPos = rng.pick(['before', 'absent', 'after']);
    let t = T0 + rng.range(0, rr0);
    while (t < s.duration + 0.3) {
      const b = ECG.beat(t, { rr: rr0, qrsd: rng.range(0.07, 0.09), label: 'J' });
      s.beats.push(b);
      if (pPos === 'before') { const pr = 0.08; s.pWaves.push({ t: t - pr, dur: 0.07, morph: 'inv', scale: 0.8, conducted: true }); b.pr = pr; }
      if (pPos === 'after') s.pWaves.push({ t: t + b.qrsd + 0.03, dur: 0.07, morph: 'inv', scale: 0.7, conducted: false, retro: true });
      t += rr0 * (1 + 0.01 * rng.normal());
    }
    addNoise(s, rng, o.noise);
    return finish(s, { p: pPos === 'absent' ? 'absent' : 'inverted', pr: pPos === 'before' ? 'short' : 'none', qrs: 'narrow', pPos });
  });

  def('mat', { he: 'קוצב נודד / MAT', en: 'Wandering Atrial Pacemaker / MAT', cat: 'atrial' }, function (rng, o) {
    const s = newSpec('mat', o);
    const variant = o.variant || rng.pick(['wap', 'mat']);
    s.variant = variant;
    const hr = variant === 'mat' ? rng.range(105, 130) : rng.range(65, 95), rr0 = 60 / hr;
    const morphs = ['n', 'ect', 'peak', 'biph', 'flat', 'inv'];
    let tp = T0 + rng.range(0, rr0);
    while (tp < s.duration + 0.3) {
      const rr = rr0 * (1 + 0.14 * rng.normal());
      sinusBeat(s, tp, rng.range(0.11, 0.2), rr, { pMorph: rng.pick(morphs) });
      tp += Math.max(rr, 0.4);
    }
    addNoise(s, rng, o.noise);
    return finish(s, { rhythm: 'irregular', p: 'varying', pr: 'variable', qrs: 'narrow' });
  });

  /* ---------- ventricular ---------- */
  function vShape(rng, pol) {
    return { pol: pol || (rng.chance(0.6) ? 1 : -1), a1: rng.range(1.0, 1.35), w1: rng.range(0.15, 0.2), notch: rng.chance(0.4) ? rng.range(0.25, 0.5) : 0, a2: rng.range(0.15, 0.35), tA: rng.range(0.35, 0.5), c1: rng.range(0.36, 0.46) };
  }

  def('pvc', { he: 'פעימה חדרית מוקדמת (PVC)', en: 'Premature Ventricular Contraction', cat: 'ventricular' }, function (rng, o) {
    const s = newSpec('pvc', o);
    const variant = o.variant || rng.pick(['single', 'single', 'bigeminy', 'trigeminy', 'couplet', 'multifocal']);
    s.variant = variant;
    const hr = rng.range(66, 86), rr0 = 60 / hr, pr = rng.range(0.14, 0.18);
    const shapes = [vShape(rng), vShape(rng)];
    if (variant === 'multifocal') shapes[1].pol = -shapes[0].pol;
    let tp = T0 + rng.range(0, rr0), i = 0, nv = 0;
    const off = Math.ceil((0.35 - pr - tp) / rr0); // index of the first beat whose QRS is visible
    let pattern;
    if (variant === 'bigeminy') pattern = k => k >= 1 && k % 2 === 1;
    else if (variant === 'trigeminy') pattern = k => k >= 1 && k % 3 === 2;
    else if (variant === 'couplet') { const at = off + rng.int(1, 3); pattern = k => k === at || k === at + 1; }
    else if (variant === 'multifocal') { const a = off + rng.int(1, 2), b = a + rng.int(2, 3); pattern = k => k === a || k === b; }
    else { const at = off + rng.int(1, 4); pattern = k => k === at; }
    while (tp < s.duration + 0.3) {
      const prev = s.beats[s.beats.length - 1];
      if (prev && pattern(i)) {
        const coupling = rr0 * rng.range(0.52, 0.62);
        const tv = prev.t + (variant === 'couplet' && prev.label === 'V' ? rr0 * 0.55 : coupling);
        const sh = variant === 'multifocal' ? shapes[nv % 2] : shapes[0];
        const b = ECG.beat(tv, { rr: rr0, qrsd: rng.range(0.14, 0.17), kind: 'v', shape: sh, label: 'V', minST: 0 });
        b.premature = true;
        s.beats.push(b);
        nv++;
        // the sinus P hidden in the PVC is not conducted; the sinus node keeps its schedule -> compensatory pause
        tp += rr0;
        i++;
        continue;
      }
      sinusBeat(s, tp, pr, rr0, {});
      tp += rr0 * (1 + 0.01 * rng.normal());
      i++;
    }
    addNoise(s, rng, o.noise);
    return finish(s, { rhythm: 'irregular', p: 'normal-except-premature', pr: 'normal', qrs: 'mixed', features: ['premature-wide', 'compensatory-pause'] });
  });

  def('vt', { he: 'טכיקרדיה חדרית (VT)', en: 'Ventricular Tachycardia', cat: 'ventricular' }, function (rng, o) {
    const s = newSpec('vt', o);
    const hr = rng.range(150, 210), rr = 60 / hr, sh = vShape(rng);
    sh.a1 = rng.range(1.1, 1.45); // keep complexes inside the strip panel
    let t = T0 + rng.range(0, rr);
    while (t < s.duration + 0.3) {
      s.beats.push(ECG.beat(t, { rr, qrsd: rng.range(0.15, 0.18), kind: 'v', shape: sh, label: 'V', qtc: 0.42, minST: 0 }));
      t += rr * (1 + 0.006 * rng.normal());
    }
    addNoise(s, rng, o.noise);
    return finish(s, { p: 'absent', pr: 'none', qrs: 'wide', st: 'na', t: 'na', qt: 'na' });
  });

  def('torsades', { he: 'טורסד דה פוינט (Torsades de Pointes)', en: 'Torsades de Pointes', cat: 'ventricular' }, function (rng, o) {
    const s = newSpec('torsades', o);
    const rate = rng.range(210, 260), per = 60 / rate, mod = rng.range(1.6, 2.4), ph = rng.range(0, mod);
    let t = 0.05 + rng.range(0, per);
    while (t < s.duration + 0.3) {
      const c = Math.cos(Math.PI * (t + ph) / mod);
      const amp = 0.2 + 1.05 * Math.abs(c); // waxes and wanes around baseline, kept inside the panel
      const b = ECG.beat(t, { rr: per, qrsd: rng.range(0.13, 0.16), kind: 'v', label: 'V', noT: true, shape: { pol: c >= 0 ? 1 : -1, a1: amp, w1: 0.22, a2: 0.55, c1: 0.4 } });
      s.beats.push(b);
      t += per * (1 + 0.1 * rng.normal());
    }
    addNoise(s, rng, (o.noise || 0.2) * 0.5);
    return finish(s, { p: 'absent', pr: 'none', qrs: 'wide', st: 'na', t: 'na', qt: 'na', features: ['twisting'] });
  });

  def('vf', { he: 'פרפור חדרים (VF)', en: 'Ventricular Fibrillation', cat: 'ventricular' }, function (rng, o) {
    const s = newSpec('vf', o);
    const variant = o.variant || rng.pick(['coarse', 'coarse', 'fine']);
    s.variant = variant;
    s.continuous.push({ k: 'vf', amp: variant === 'coarse' ? rng.range(0.7, 1.1) : rng.range(0.16, 0.3), seed: rng.int(1, 1e6) });
    addNoise(s, rng, 0.1);
    return finish(s, { rhythm: 'chaotic', rate: 0, p: 'absent', pr: 'none', qrs: 'none', st: 'na', t: 'na', qt: 'na' });
  });

  def('asystole', { he: 'אסיסטולה', en: 'Asystole', cat: 'ventricular' }, function (rng, o) {
    const s = newSpec('asystole', o);
    const withP = o.variant === 'p-only' || (o.variant == null && rng.chance(0.25));
    if (withP) {
      s.variant = 'p-only';
      const rr = 60 / rng.range(40, 60);
      for (let t = T0 + rng.range(0, rr); t < s.duration + 0.3; t += rr) s.pWaves.push({ t, dur: 0.09, conducted: false });
    }
    s.continuous.push({ k: 'wander', amp: rng.range(0.02, 0.05), seed: rng.int(1, 1e6) });
    s.continuous.push({ k: 'noise', amp: 0.006, seed: rng.int(1, 1e6) });
    return finish(s, { rhythm: 'none', rate: 0, p: withP ? 'p-only' : 'absent', pr: 'none', qrs: 'none', st: 'na', t: 'na', qt: 'na' });
  });

  def('idioventricular', { he: 'קצב אידיו-ונטריקולרי', en: 'Idioventricular Rhythm', cat: 'ventricular' }, function (rng, o) {
    const s = newSpec('idioventricular', o);
    const variant = o.variant || rng.pick(['ivr', 'ivr', 'aivr']);
    s.variant = variant;
    // course (ecg3 p028) describes this key as slow; keep the aivr variant in the slow range
    const hr = variant === 'aivr' ? rng.range(40, 55) : rng.range(28, 38), rr = 60 / hr, sh = vShape(rng);
    sh.tA = rng.range(0.7, 0.9); // broad, tall, discordant T after each QRS (course p028)
    let t = earlyStart(rng, rr);
    while (t < s.duration + 0.3) {
      s.beats.push(ECG.beat(t, { rr, qrsd: rng.range(0.15, 0.19), kind: 'v', shape: sh, label: 'E', tdur: 0.22 }));
      t += rr * (1 + 0.01 * rng.normal());
    }
    addNoise(s, rng, o.noise);
    return finish(s, { p: 'absent', pr: 'none', qrs: 'wide' });
  });

  /* ---------- AV blocks ---------- */
  def('avb1', { he: 'חסם AV דרגה ראשונה', en: '1st Degree AV Block', cat: 'blocks' }, function (rng, o) {
    const s = newSpec('avb1', o);
    sinusRun(s, rng, { hr: rng.range(58, 88), pr: rng.range(0.25, 0.36), qrsd: rng.range(0.07, 0.09) });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth({ pr: 'prolonged' }));
  });

  def('avb2-mobitz1', { he: 'חסם AV דרגה שנייה – מוביץ 1 (Wenckebach)', en: '2nd Degree AV Block – Mobitz I (Wenckebach)', cat: 'blocks' }, function (rng, o) {
    const s = newSpec('avb2-mobitz1', o);
    const arr = 60 / rng.range(72, 95), cyc = rng.pick([3, 4, 4, 5]), pr0 = rng.range(0.16, 0.2);
    const inc = [0, 0.12, 0.07, 0.045, 0.03];
    s.variant = cyc + ':' + (cyc - 1);
    let tp = T0 + rng.range(0, arr), k = rng.int(0, cyc - 1), pr = pr0;
    while (tp < s.duration + 0.3) {
      if (k === cyc - 1) {
        s.pWaves.push({ t: tp, dur: 0.09, conducted: false, blocked: true });
        k = 0; pr = pr0;
      } else {
        pr = pr0 + inc.slice(0, k + 1).reduce((a, b) => a + b, 0);
        sinusBeat(s, tp, pr, arr, {});
        k++;
      }
      tp += arr * (1 + 0.008 * rng.normal());
    }
    addNoise(s, rng, o.noise);
    return finish(s, { rhythm: 'irregular', p: 'more-than-qrs', pr: 'progressive', qrs: 'narrow', features: ['grouped-beating'] });
  });

  def('avb2-mobitz2', { he: 'חסם AV דרגה שנייה – מוביץ 2', en: '2nd Degree AV Block – Mobitz II', cat: 'blocks' }, function (rng, o) {
    const s = newSpec('avb2-mobitz2', o);
    const arr = 60 / rng.range(70, 95), pr = rng.range(0.15, 0.2);
    // Mobitz II ratios per course (ecg4 p009): P:QRS 2:1, 3:1, 4:1, 5:1 (constant PR, dropped P's)
    const variant = o.variant || rng.pick(['2:1', '3:1', '4:1']);
    s.variant = variant;
    const parts = variant.split(':').map(Number), nP = parts[0], nQ = parts[1] || 1;
    const qrsd = rng.chance(0.5) ? rng.range(0.075, 0.09) : rng.range(0.13, 0.145);
    let tp = T0 + rng.range(0, arr), k = rng.int(0, nP - 1);
    while (tp < s.duration + 0.3) {
      if (k >= nQ) s.pWaves.push({ t: tp, dur: 0.09, conducted: false, blocked: true });
      else sinusBeat(s, tp, pr, arr * nP / nQ, { qrsd });
      k = (k + 1) % nP;
      tp += arr * (1 + 0.006 * rng.normal());
    }
    addNoise(s, rng, o.noise);
    return finish(s, { rhythm: nQ === 1 ? 'regular' : 'irregular', p: 'more-than-qrs', pr: 'constant-with-drops', qrs: qrsd >= 0.12 ? 'wide' : 'narrow' });
  });

  def('avb3', { he: 'חסם AV מלא (דרגה שלישית)', en: '3rd Degree (Complete) AV Block', cat: 'blocks' }, function (rng, o) {
    const s = newSpec('avb3', o);
    // course: complete AV block QRS is wide (ecg4 p011); the narrow junctional escape is only an explicit option
    const variant = o.variant || 'ventricular-escape';
    s.variant = variant;
    const arr = 60 / rng.range(70, 100);
    for (let tp = T0 + rng.range(0, arr); tp < s.duration + 0.3; tp += arr * (1 + 0.006 * rng.normal())) s.pWaves.push({ t: tp, dur: 0.09, conducted: false });
    const vrr = 60 / (variant === 'junctional-escape' ? rng.range(40, 52) : rng.range(28, 38));
    const sh = vShape(rng);
    for (let t = earlyStart(rng, vrr); t < s.duration + 0.3; t += vrr * (1 + 0.005 * rng.normal())) {
      s.beats.push(variant === 'junctional-escape'
        ? ECG.beat(t, { rr: vrr, qrsd: rng.range(0.07, 0.09), label: 'J' })
        : ECG.beat(t, { rr: vrr, qrsd: rng.range(0.15, 0.18), kind: 'v', shape: sh, label: 'E' }));
    }
    addNoise(s, rng, o.noise);
    return finish(s, { p: 'dissociated', pr: 'variable', qrs: variant === 'junctional-escape' ? 'narrow' : 'wide' });
  });

  /* ---------- bundle branch blocks (12-lead) ---------- */
  ['rbbb', 'lbbb'].forEach(function (kind) {
    def(kind, { he: kind === 'rbbb' ? 'חסם בצרור הימני (RBBB)' : 'חסם בצרור השמאלי (LBBB)', en: kind === 'rbbb' ? 'Right Bundle Branch Block' : 'Left Bundle Branch Block', cat: 'blocks', twelve: true }, function (rng, o) {
      const s = newSpec(kind, Object.assign({ duration: 10, leads: ECG.LEADS }, o));
      sinusRun(s, rng, { hr: rng.range(62, 90), pr: rng.range(0.14, 0.18), qrsd: rng.range(0.13, 0.15), kind });
      addNoise(s, rng, o.noise);
      return finish(s, sinusTruth({ qrs: 'wide', st: kind === 'lbbb' ? 'secondary' : 'iso', features: [kind] }));
    });
  });

  /* ---------- pacemaker ---------- */
  function pacedV(s, t, rr, o) {
    s.spikes.push({ t: t - 0.004, ch: 'V' });
    const b = ECG.beat(t, { rr, qrsd: (o && o.qrsd) || 0.15, kind: 'paced', label: 'P' });
    s.beats.push(b);
    return b;
  }
  def('paced-v', { he: 'קצב קוצב חדרי', en: 'Ventricular Paced Rhythm', cat: 'pacemaker' }, function (rng, o) {
    const s = newSpec('paced-v', o);
    const rr = 60 / rng.pick([60, 65, 70, 72, 75, 80]);
    for (let t = T0 + rng.range(0, rr); t < s.duration + 0.3; t += rr) pacedV(s, t, rr);
    addNoise(s, rng, o.noise);
    return finish(s, { p: 'absent', pr: 'none', qrs: 'wide', features: ['spike-before-qrs'], paced: 'V' });
  });
  def('paced-a', { he: 'קצב קוצב עלייתי', en: 'Atrial Paced Rhythm', cat: 'pacemaker' }, function (rng, o) {
    const s = newSpec('paced-a', o);
    const rr = 60 / rng.pick([60, 70, 75, 80]), pr = rng.range(0.16, 0.2);
    for (let tp = T0 + rng.range(0, rr); tp < s.duration + 0.3; tp += rr) {
      s.spikes.push({ t: tp - 0.01, ch: 'A' });
      sinusBeat(s, tp, pr, rr, { pScale: 0.9 });
    }
    addNoise(s, rng, o.noise);
    return finish(s, { p: 'paced', pr: 'normal', qrs: 'narrow', features: ['spike-before-p'], paced: 'A' });
  });
  def('paced-av', { he: 'קוצב דו-חדרי (DDD)', en: 'Dual-Chamber (AV) Paced Rhythm', cat: 'pacemaker' }, function (rng, o) {
    const s = newSpec('paced-av', o);
    const rr = 60 / rng.pick([60, 70, 75]), av = rng.range(0.16, 0.2);
    for (let tp = T0 + rng.range(0, rr); tp < s.duration + 0.3; tp += rr) {
      s.spikes.push({ t: tp - 0.01, ch: 'A' });
      s.pWaves.push({ t: tp, dur: 0.09, scale: 0.9, conducted: true });
      const b = pacedV(s, tp + av, rr);
      b.pr = av;
    }
    addNoise(s, rng, o.noise);
    return finish(s, { p: 'paced', pr: 'normal', qrs: 'wide', features: ['two-spikes'], paced: 'AV' });
  });
  def('pace-fail-capture', { he: 'כשל בלכידה (Failure to capture)', en: 'Pacemaker Failure to Capture', cat: 'pacemaker' }, function (rng, o) {
    const s = newSpec('pace-fail-capture', o);
    const rr = 60 / rng.pick([60, 70, 72]);
    const nVis = Math.floor((s.duration - 0.6) / rr);
    const fails = rng.shuffle(Array.from({ length: Math.max(1, nVis - 2) }, (_, k) => k + 2)).slice(0, rng.int(1, 2));
    let i = 0;
    for (let t = T0 + rng.range(0, rr); t < s.duration + 0.3; t += rr, i++) {
      const vis = t > 0.3 ? Math.floor((t - 0.3) / rr) + 1 : 0;
      if (fails.indexOf(vis) >= 0) s.spikes.push({ t: t - 0.004, ch: 'V', noCapture: true });
      else pacedV(s, t, rr);
    }
    addNoise(s, rng, o.noise);
    return finish(s, { rhythm: 'irregular', p: 'absent', pr: 'none', qrs: 'wide', features: ['spike-without-qrs'], paced: 'V' });
  });
  def('pace-fail-sense', { he: 'כשל בחישה (Failure to sense / Undersensing)', en: 'Pacemaker Failure to Sense', cat: 'pacemaker' }, function (rng, o) {
    const s = newSpec('pace-fail-sense', o);
    sinusRun(s, rng, { hr: rng.range(68, 82), pr: rng.range(0.14, 0.18), qrsd: 0.08 });
    const prr = 60 / rng.pick([55, 60, 65]);
    const intrinsic = s.beats.slice();
    s.beats = [];
    let ii = 0;
    for (let t = T0 + rng.range(0, prr); t < s.duration + 0.3 || ii < intrinsic.length; t += prr) {
      // admit intrinsic beats that occur before this spike unless the ventricle is refractory from a paced beat
      while (ii < intrinsic.length && intrinsic[ii].t < t) {
        const b = intrinsic[ii++], last = s.beats[s.beats.length - 1];
        if (!last || b.t - last.t > last.qt) s.beats.push(b);
        else { const p = s.pWaves.find(q => Math.abs(q.t + b.pr - b.t) < 1e-6); if (p) p.conducted = false; }
      }
      if (t >= s.duration + 0.3) continue;
      // the pacemaker fires regardless of intrinsic beats (undersensing); captures only if not refractory
      const last = s.beats[s.beats.length - 1];
      if (last && t - last.t < last.qt + 0.03) s.spikes.push({ t, ch: 'V', noCapture: true, inappropriate: true });
      else pacedV(s, t + 0.004, prr);
    }
    addNoise(s, rng, o.noise);
    return finish(s, { rhythm: 'irregular', p: 'normal', pr: 'normal', qrs: 'mixed', features: ['spikes-ignore-intrinsic'], paced: 'V' });
  });
  def('pace-fail-pace', { he: 'כשל בהפעלה / אין קיצוב (Loss of pacing)', en: 'Pacemaker Failure to Pace (no output)', cat: 'pacemaker' }, function (rng, o) {
    const s = newSpec('pace-fail-pace', o);
    const rr = 60 / rng.pick([60, 70, 72]);
    const gapAt = rng.range(1.8, 2.8), gap = rr * rng.range(2.1, 2.6);
    let t = T0 + rng.range(0, rr), gapped = false;
    while (t < s.duration + 0.3) {
      pacedV(s, t, rr);
      t += rr;
      if (!gapped && t > gapAt) { t += gap - rr; gapped = true; }
    }
    addNoise(s, rng, o.noise);
    return finish(s, { rhythm: 'irregular', p: 'absent', pr: 'none', qrs: 'wide', features: ['pause-without-spike'], paced: 'V' });
  });

  /* ---------- electrolytes ---------- */
  def('hyperk', { he: 'היפרקלמיה', en: 'Hyperkalemia', cat: 'electrolytes' }, function (rng, o) {
    const s = newSpec('hyperk', o);
    const variant = o.variant || rng.pick(['mild', 'moderate', 'severe']);
    s.variant = variant;
    const hr = rng.range(60, 85);
    if (variant === 'mild') sinusRun(s, rng, { hr, pr: rng.range(0.15, 0.19), qrsd: 0.085, g: { tPeaked: true, tPeakScale: rng.range(1.0, 1.3) } });
    else if (variant === 'moderate') sinusRun(s, rng, { hr, pr: rng.range(0.22, 0.26), qrsd: rng.range(0.12, 0.13), pMorph: 'flat', g: { tPeaked: true, tPeakScale: rng.range(1.1, 1.4) } });
    else {
      // pre-terminal "sine wave": very wide QRS merging into the T wave (up-down-up continuous waveform)
      const rr = 60 / rng.range(70, 95);
      for (let t = T0 + rng.range(0, rr); t < s.duration + 0.3; t += rr) {
        const d = 0.24, half = rr / 2, sig = rr / 6.2;
        const b = ECG.beat(t, { rr, qrsd: d, kind: 'v', label: 'N', minST: 0, tdur: 0.2, qt: rr * 0.9, noT: true,
          shape: { pol: 1, a1: rng.range(0.7, 0.9), c1: (sig * 0.9) / d, w1: sig / d, a2: 1.0, c2: (sig * 0.9 + half) / d, w2: sig / d } });
        s.beats.push(b);
      }
    }
    addNoise(s, rng, o.noise);
    const t = variant === 'severe'
      ? { p: 'absent', pr: 'none', qrs: 'wide', t: 'peaked', features: ['sine-wave'] }
      : { p: variant === 'moderate' ? 'flat' : 'normal', pr: variant === 'moderate' ? 'prolonged' : 'normal', qrs: variant === 'moderate' ? 'wide' : 'narrow', t: 'peaked', features: ['peaked-t'] };
    return finish(s, t);
  });
  def('hypok', { he: 'היפוקלמיה', en: 'Hypokalemia', cat: 'electrolytes' }, function (rng, o) {
    const s = newSpec('hypok', o);
    sinusRun(s, rng, { hr: rng.range(62, 90), pr: rng.range(0.15, 0.2), qrsd: 0.08, qtc: rng.range(0.47, 0.5), g: { tScale: rng.range(0.15, 0.35), uScale: rng.range(5, 7), st: -rng.range(0.07, 0.12) } });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth({ st: 'depressed', t: 'flat', u: true, qt: 'long', features: ['u-wave'] }));
  });
  def('hyperca', { he: 'היפרקלצמיה', en: 'Hypercalcemia', cat: 'electrolytes' }, function (rng, o) {
    const s = newSpec('hyperca', o);
    sinusRun(s, rng, { hr: rng.range(60, 85), pr: rng.range(0.14, 0.18), qrsd: 0.085, qtc: rng.range(0.30, 0.33), minST: 0, tdur: 0.16 });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth({ qt: 'short', features: ['short-st'] }));
  });
  def('hypoca', { he: 'היפוקלצמיה', en: 'Hypocalcemia', cat: 'electrolytes' }, function (rng, o) {
    const s = newSpec('hypoca', o);
    sinusRun(s, rng, { hr: rng.range(60, 82), pr: rng.range(0.14, 0.18), qrsd: 0.08, qtc: rng.range(0.52, 0.58), tdur: 0.17 });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth({ qt: 'long', features: ['long-st'] }));
  });
  def('hypomg', { he: 'היפומגנזמיה', en: 'Hypomagnesemia', cat: 'electrolytes' }, function (rng, o) {
    const s = newSpec('hypomg', o);
    sinusRun(s, rng, { hr: rng.range(62, 88), pr: rng.range(0.15, 0.2), qrsd: 0.085, qtc: rng.range(0.5, 0.55), g: { tScale: rng.range(0.35, 0.5), uScale: rng.range(3, 4.5), st: -0.04 } });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth({ qt: 'long', t: 'flat', u: true, st: 'depressed' }));
  });
  def('hypermg', { he: 'היפרמגנזמיה', en: 'Hypermagnesemia', cat: 'electrolytes' }, function (rng, o) {
    const s = newSpec('hypermg', o);
    sinusRun(s, rng, { hr: rng.range(48, 62), pr: rng.range(0.22, 0.28), qrsd: rng.range(0.12, 0.135), g: { tScale: 1.3 } });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth({ pr: 'prolonged', qrs: 'wide' }));
  });

  /* ---------- coronary (12-lead) ---------- */
  const TERR = {
    inferior:    { up: ['II', 'III', 'aVF'], down: ['I', 'aVL'] },
    anterior:    { up: ['V1', 'V2', 'V3', 'V4'], down: ['III', 'aVF'] },
    anteroseptal:{ up: ['V1', 'V2', 'V3'], down: [] },
    lateral:     { up: ['I', 'aVL', 'V5', 'V6'], down: ['III', 'aVF'] },
    anterolateral: { up: ['I', 'aVL', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6'], down: ['III', 'aVF'] }, // course: V1-V4 + I, aVL, V5, V6
  };
  ECG.TERRITORIES = TERR;
  function twelve(key, o) { return newSpec(key, Object.assign({ duration: 10, leads: ECG.LEADS }, o)); }

  Object.keys(TERR).forEach(function (terr) {
    def('stemi-' + terr, { he: 'אוטם עם עליית ST – ' + ({ inferior: 'תחתון', anterior: 'קדמי', anteroseptal: 'קדמי-מחיצתי', lateral: 'צדי', anterolateral: 'קדמי-צדי' })[terr], en: 'STEMI – ' + terr, cat: 'coronary', twelve: true }, function (rng, o) {
      const s = twelve('stemi-' + terr, o);
      const lead = {};
      TERR[terr].up.forEach(L => (lead[L] = { st: rng.range(0.2, 0.38) * (L === 'V1' ? 0.6 : 1), tScale: rng.range(1.4, 1.9), sScale: 0.4 }));
      TERR[terr].down.forEach(L => (lead[L] = { st: -rng.range(0.08, 0.16), tScale: 0.5 }));
      if (o.variant === 'q-waves' || (o.variant == null && rng.chance(0.3))) { s.variant = 'q-waves'; TERR[terr].up.forEach(L => (lead[L].qPath = 0.35)); }
      sinusRun(s, rng, { hr: rng.range(65, 100), pr: rng.range(0.14, 0.18), qrsd: 0.085, lead });
      addNoise(s, rng, o.noise);
      return finish(s, sinusTruth({ st: 'elevated', territory: terr, stUp: TERR[terr].up, stDown: TERR[terr].down }));
    });
  });

  def('ischemia', { he: 'איסכמיה – ירידת ST / היפוך T', en: 'Ischemia (ST depression / T inversion)', cat: 'coronary', twelve: true }, function (rng, o) {
    const s = twelve('ischemia', o);
    const variant = o.variant || rng.pick(['st-depression', 't-inversion']);
    s.variant = variant;
    const leads = rng.pick([['V4', 'V5', 'V6', 'I', 'II'], ['V2', 'V3', 'V4', 'V5'], ['II', 'III', 'aVF', 'V5', 'V6']]);
    const lead = {};
    leads.forEach(L => (lead[L] = variant === 'st-depression' ? { st: -rng.range(0.12, 0.22), tScale: 0.4 } : { tScale: -rng.range(1.2, 1.8) }));
    sinusRun(s, rng, { hr: rng.range(65, 100), pr: rng.range(0.14, 0.18), qrsd: 0.085, lead });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth(variant === 'st-depression' ? { st: 'depressed', leads } : { t: 'inverted', leads }));
  });

  def('old-mi', { he: 'אוטם ישן – גלי Q פתולוגיים', en: 'Old MI – pathological Q waves', cat: 'coronary', twelve: true }, function (rng, o) {
    const s = twelve('old-mi', o);
    const terr = o.variant || rng.pick(['inferior', 'anterior', 'lateral']);
    s.variant = terr;
    const lead = {};
    // old MI: ST back to baseline and T upright (course ecg/cad6 p026 stage e, p059); inverted T is ischemia, not old MI
    TERR[terr].up.forEach(L => (lead[L] = { qPath: 0.4, tScale: rng.range(0.6, 1.0) }));
    sinusRun(s, rng, { hr: rng.range(60, 90), pr: rng.range(0.14, 0.18), qrsd: 0.09, lead });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth({ territory: terr, features: ['q-waves'] }));
  });

  // Rhythm-strip (lead II) versions for ST changes
  def('st-elevation', { he: 'עליית ST (במוניטור)', en: 'ST Elevation (rhythm strip)', cat: 'coronary' }, function (rng, o) {
    const s = newSpec('st-elevation', o);
    sinusRun(s, rng, { hr: rng.range(65, 100), pr: rng.range(0.14, 0.18), qrsd: 0.085, g: { st: rng.range(0.2, 0.35), tScale: 1.6 }, lead: { II: { sScale: 0.4 } } });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth({ st: 'elevated' }));
  });
  def('st-depression', { he: 'ירידת ST (במוניטור)', en: 'ST Depression (rhythm strip)', cat: 'coronary' }, function (rng, o) {
    const s = newSpec('st-depression', o);
    sinusRun(s, rng, { hr: rng.range(70, 110), pr: rng.range(0.14, 0.18), qrsd: 0.085, g: { st: -rng.range(0.16, 0.26), tScale: 0.5 } });
    addNoise(s, rng, o.noise);
    return finish(s, sinusTruth({ st: 'depressed' }));
  });

  /* ---------- artifact ---------- */
  def('artifact', { he: 'ארטיפקט (הפרעה חיצונית)', en: 'Artifact', cat: 'basics' }, function (rng, o) {
    const s = newSpec('artifact', o);
    sinusRun(s, rng, { hr: rng.range(65, 90), pr: rng.range(0.14, 0.18), qrsd: 0.08 });
    const a = rng.range(0.8, 2.0);
    // course (ecg1 p022): baseline drift is one of the artifact patterns
    s.continuous.push({ k: 'wander', amp: rng.range(0.2, 0.3), seed: rng.int(1, 1e6) });
    s.continuous.push({ k: 'tremor', amp: rng.range(0.25, 0.45), seed: rng.int(1, 1e6), t0: a, t1: a + rng.range(2, 3.2) });
    addNoise(s, rng, 0.6);
    return finish(s, sinusTruth({ features: ['artifact'] }));
  });

  /* ---------- public helper ---------- */
  ECG.make = function (key, seed, opts) {
    const fn = G[key];
    if (!fn) throw new Error('unknown generator ' + key);
    const rng = U.rng(seed);
    const o = Object.assign({}, opts || {});
    const s = fn(rng, o);
    s.seed = seed;
    s.meta = META[key];
    return s;
  };
})();
