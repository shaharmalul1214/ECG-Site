/* SVG rendering of ECG strips on standard paper (25 mm/s, 10 mm/mV).
   ECG.strip(spec, opts) -> HTMLElement   (single lead rhythm strip, optional overlays + calipers)
   ECG.twelve(spec, opts) -> HTMLElement  (3x4 layout + lead II rhythm strip)
   ECG.loveStrip(opts) -> HTMLElement     (easter egg: heart-shaped complexes)
   All drawing is in millimetres (SVG user units); the element is scaled by pxPerMm. */
(function () {
  'use strict';
  const ECG = window.ECG;
  const SPEED = 25, GAIN = 10; // mm/s, mm/mV
  let uid = 0;

  const OVERLAY_STYLE = {
    p:   { fill: 'rgba(37,99,235,0.16)', stroke: '#2563eb', label: 'P' },
    qrs: { fill: 'rgba(234,88,12,0.18)', stroke: '#ea580c', label: 'QRS' },
    st:  { fill: 'rgba(22,163,74,0.16)', stroke: '#16a34a', label: 'ST' },
    t:   { fill: 'rgba(13,148,136,0.16)', stroke: '#0d9488', label: 'T' },
    pr:  { stroke: '#7c3aed', label: 'PR' },
    qt:  { stroke: '#dc2626', label: 'QT' },
    rr:  { stroke: '#0f172a', label: 'R-R' },
  };
  ECG.OVERLAY_STYLE = OVERLAY_STYLE;

  function gridDefs(id, theme) {
    const small = theme === 'monitor' ? '#0f3d2a' : '#f5cfcb', big = theme === 'monitor' ? '#17603f' : '#e7958d';
    return '<defs>' +
      '<pattern id="gs' + id + '" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1" fill="none" stroke="' + small + '" stroke-width="0.07"/></pattern>' +
      '<pattern id="gb' + id + '" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="url(#gs' + id + ')"/><path d="M5 0H0V5" fill="none" stroke="' + big + '" stroke-width="0.16"/></pattern>' +
      '</defs>';
  }

  // Polyline path for samples y (mV) starting at time tFrom, mapped at x0 (mm) and baseline yb (mm).
  function tracePath(y, fs, tFrom, tTo, x0, yb, clipMv) {
    const i0 = Math.max(0, Math.floor(tFrom * fs)), i1 = Math.min(y.length - 1, Math.ceil(tTo * fs));
    let d = '';
    const lim = clipMv || 4;
    for (let i = i0; i <= i1; i++) {
      const v = U.clamp(y[i], -lim, lim);
      const x = x0 + (i / fs - tFrom) * SPEED, yy = yb - v * GAIN;
      d += (i === i0 ? 'M' : 'L') + x.toFixed(2) + ' ' + yy.toFixed(2);
    }
    return d;
  }
  function calPulse(x, yb) {
    // 1 mV x 0.2 s calibration pulse
    return '<path class="cal" d="M' + x + ' ' + yb + 'h1v-10h5v10h1" fill="none" stroke="currentColor" stroke-width="0.25"/>';
  }
  function spikesSvg(spec, tFrom, tTo, x0, yb) {
    let out = '';
    for (const sp of spec.spikes || []) {
      if (sp.t < tFrom || sp.t > tTo) continue;
      const x = x0 + (sp.t - tFrom) * SPEED;
      const h = sp.ch === 'A' ? 9 : 14;
      out += '<path d="M' + x.toFixed(2) + ' ' + yb + 'V' + (yb - h) + '" stroke="currentColor" stroke-width="0.22"/>';
    }
    return out;
  }

  function labelText(x, y, txt, color, size) {
    return '<text x="' + x.toFixed(2) + '" y="' + y.toFixed(2) + '" fill="' + color + '" font-size="' + (size || 2.6) + '" font-weight="700" text-anchor="middle" direction="ltr">' + U.esc(txt) + '</text>';
  }

  function overlaysSvg(spec, ov, tFrom, tTo, x0, yTop, yBot, focusIdx) {
    if (!ov || spec.real) return '';
    const X = t => x0 + (t - tFrom) * SPEED;
    let out = '';
    const inWin = t => t >= tFrom - 0.05 && t <= tTo;
    const H = yBot - yTop;
    if (ov.p) for (const p of spec.pWaves || []) {
      if (!inWin(p.t)) continue;
      const st = OVERLAY_STYLE.p;
      out += '<rect x="' + X(p.t).toFixed(2) + '" y="' + yTop + '" width="' + ((p.dur || 0.09) * SPEED).toFixed(2) + '" height="' + H + '" fill="' + st.fill + '"/>';
      out += labelText(X(p.t + (p.dur || 0.09) / 2), yTop + 3, 'P', st.stroke);
      if (ov.marks && p.conducted === false && !p.retro && spec.beats.length) out += '<circle cx="' + X(p.t + 0.045).toFixed(2) + '" cy="' + (yTop + 6.5) + '" r="1.6" fill="none" stroke="#dc2626" stroke-width="0.35"/>';
    }
    const beats = (spec.beats || []).filter(b => inWin(b.t));
    beats.forEach(function (b) {
      if (ov.qrs) {
        const st = OVERLAY_STYLE.qrs;
        out += '<rect x="' + X(b.t).toFixed(2) + '" y="' + yTop + '" width="' + (b.qrsd * SPEED).toFixed(2) + '" height="' + H + '" fill="' + st.fill + '"/>';
      }
      const tOn = b.tCenter - 0.624 * b.tdur;
      if (ov.st && !b.noT && b.kind === 'n' && tOn > b.t + b.qrsd) {
        out += '<rect x="' + X(b.t + b.qrsd).toFixed(2) + '" y="' + yTop + '" width="' + ((tOn - b.t - b.qrsd) * SPEED).toFixed(2) + '" height="' + H + '" fill="' + OVERLAY_STYLE.st.fill + '"/>';
      }
      if (ov.t && !b.noT) {
        out += '<rect x="' + X(tOn).toFixed(2) + '" y="' + yTop + '" width="' + ((b.tEnd - tOn) * SPEED).toFixed(2) + '" height="' + H + '" fill="' + OVERLAY_STYLE.t.fill + '"/>';
      }
      if (ov.marks && b.premature) out += labelText(X(b.t + b.qrsd / 2), yTop + 3, b.label === 'V' ? 'PVC' : 'PAC', '#b91c1c', 2.4);
    });
    if (ov.marks) for (const sp of spec.spikes || []) {
      if (!inWin(sp.t)) continue;
      if (sp.noCapture) out += labelText(X(sp.t), yTop + 3, sp.inappropriate ? '!' : '✕', '#b91c1c', 3);
    }
    // measurement brackets on one representative beat
    const fb = beats[focusIdx == null ? Math.min(1, beats.length - 1) : focusIdx];
    const bracket = function (t1, t2, y, st, txt) {
      if (t2 <= t1) return '';
      return '<path d="M' + X(t1).toFixed(2) + ' ' + (y - 1) + 'v2M' + X(t1).toFixed(2) + ' ' + y + 'H' + X(t2).toFixed(2) + 'M' + X(t2).toFixed(2) + ' ' + (y - 1) + 'v2" stroke="' + st.stroke + '" stroke-width="0.3" fill="none"/>' +
        labelText((X(t1) + X(t2)) / 2, y - 1.2, txt, st.stroke, 2.3);
    };
    if (fb) {
      if (ov.pr && fb.pr) out += bracket(fb.t - fb.pr, fb.t, yBot - 6, OVERLAY_STYLE.pr, 'PR ' + U.fmt(fb.pr, 2) + 's');
      if (ov.qrs) out += bracket(fb.t, fb.t + fb.qrsd, yBot - 2.5, OVERLAY_STYLE.qrs, 'QRS ' + U.fmt(fb.qrsd, 2) + 's');
      if (ov.qt && !fb.noT) out += bracket(fb.t, fb.tEnd, yBot - 9.5, OVERLAY_STYLE.qt, 'QT ' + U.fmt(fb.qt, 2) + 's');
    }
    if (ov.rr && beats.length > 1) {
      for (let i = 1; i < beats.length; i++) {
        const a = beats[i - 1].t + 0.42 * beats[i - 1].qrsd, b2 = beats[i].t + 0.42 * beats[i].qrsd;
        if (b2 > tTo) break;
        out += bracket(a, b2, yTop + 7 + (i % 2) * 3.2, OVERLAY_STYLE.rr, U.fmt(b2 - a, 2) + 's');
      }
    }
    return out;
  }

  function leadSamples(spec, L) {
    const y = ECG.synth(spec, L);
    return { y, fs: y.fs || (spec.real ? spec.real.fs : ECG.FS) };
  }

  // natural size in px + fluid CSS limits (strips fill their box; calipers use getScreenCTM so scaling is safe)
  function sizeAttr(wMm, hMm, px, o) {
    const w = wMm * px;
    const maxS = (o && o.maxScale) || 1.6;
    return ' width="' + w.toFixed(1) + '" height="' + (hMm * px).toFixed(1) + '" style="max-width:' + (w * maxS).toFixed(0) + 'px;min-width:' + Math.min(w * 0.6, 520).toFixed(0) + 'px"';
  }

  /* ---------- single-lead strip ---------- */
  ECG.strip = function (spec, o) {
    o = o || {};
    const id = ++uid;
    const L = o.lead || 'II';
    const dur = o.duration || spec.duration;
    const left = o.calibration === false ? 2 : 10;
    let hMm = o.heightMm || 32;
    const wMm = left + dur * SPEED + 2;
    let yb = o.baselineMm || hMm * 0.62;
    let clip = hMm * 0.62 / GAIN + 0.6;
    const px = o.pxPerMm || 4;
    const { y, fs } = leadSamples(spec, L);
    if (spec.real && !o.baselineMm) {
      // real recordings: fit the paper height to the signal instead of clipping it
      let hi = 0, lo = 0;
      for (let i = 0, n = Math.min(y.length, Math.ceil(dur * fs)); i < n; i++) { if (y[i] > hi) hi = y[i]; if (y[i] < lo) lo = y[i]; }
      hi = Math.min(hi, 4); lo = Math.max(lo, -4);
      const top = Math.max(hi * GAIN, 11) + 3, bot = -lo * GAIN + 3;
      hMm = Math.max(o.heightMm || 32, Math.ceil(top + bot));
      yb = top + (hMm - top - bot) / 2;
      clip = 4;
    } else if (!o.baselineMm && !o.heightMm) {
      // generated strips keep the classic paper unless a complex would be cut off; then the paper grows (up to 48 mm)
      let hi = 0, lo = 0;
      for (let i = 0, n = Math.min(y.length, Math.ceil(dur * fs)); i < n; i++) { if (y[i] > hi) hi = y[i]; if (y[i] < lo) lo = y[i]; }
      const top = Math.max(yb, hi * GAIN + 2), bot = Math.max(hMm - yb, -lo * GAIN + 2);
      if (top > yb || bot > hMm - yb) {
        const need = top + bot;
        hMm = Math.min(48, Math.ceil(need));
        yb = need <= hMm ? top + (hMm - need) / 2 : hMm * top / need;
        clip = 4;
      }
    }
    const theme = o.theme || 'paper';
    let svg = '<svg xmlns="http://www.w3.org/2000/svg" class="ecg-svg ' + theme + '" viewBox="0 0 ' + wMm + ' ' + hMm + '"' + sizeAttr(wMm, hMm, px, o) + ' role="img" aria-label="' + U.esc(o.aria || 'רצועת אק״ג') + '">' +
      gridDefs(id, theme) + '<rect width="' + wMm + '" height="' + hMm + '" fill="url(#gb' + id + ')"/>';
    svg += '<g class="ov">' + overlaysSvg(spec, o.overlays, 0, dur, left, 1, hMm - 1, o.focusBeat) + '</g>';
    if (o.calibration !== false) svg += calPulse(1.5, yb);
    svg += '<path class="trace" d="' + tracePath(y, fs, 0, dur, left, yb, clip) + '" fill="none" stroke="currentColor" stroke-width="' + (o.stroke || 0.27) + '" stroke-linejoin="round" stroke-linecap="round"/>';
    svg += spikesSvg(spec, 0, dur, left, yb);
    const anyOv = o.overlays && Object.keys(o.overlays).some(k => o.overlays[k]);
    if (o.showLead !== false) svg += '<text x="' + (left + 1) + '" y="' + (anyOv ? hMm - 1.6 : 4) + '" font-size="3" font-weight="700" fill="currentColor" direction="ltr">' + L + '</text>';
    svg += '<g class="cal-layer"></g></svg>';
    const wrap = U.h('div.ecg-strip', { dir: 'ltr' });
    wrap.innerHTML = svg;
    wrap._spec = spec; wrap._o = o; wrap._left = left; wrap._px = px;
    if (o.calipers) attachCalipers(wrap, left, hMm);
    return wrap;
  };

  /* ---------- calipers: drag to measure time (and optionally rate) ---------- */
  function attachCalipers(wrap, left, hMm) {
    const svg = wrap.querySelector('svg');
    const layer = svg.querySelector('.cal-layer');
    const readout = U.h('div.caliper-readout', { 'aria-live': 'polite' }, 'גררי על הרצועה כדי למדוד מרווח זמן');
    wrap.appendChild(readout);
    let a = null;
    const toMm = function (ev) {
      const pt = svg.createSVGPoint();
      pt.x = ev.clientX; pt.y = ev.clientY;
      return pt.matrixTransform(svg.getScreenCTM().inverse());
    };
    const draw = function (x1, x2) {
      const lo = Math.min(x1, x2), hi = Math.max(x1, x2);
      layer.innerHTML = '<rect x="' + lo + '" y="0" width="' + (hi - lo) + '" height="' + hMm + '" fill="rgba(124,58,237,0.10)"/>' +
        '<path d="M' + lo + ' 0V' + hMm + 'M' + hi + ' 0V' + hMm + '" stroke="#7c3aed" stroke-width="0.25" stroke-dasharray="1 0.6"/>';
      const dt = (hi - lo) / SPEED, small = (hi - lo), big = small / 5;
      const rate = dt > 0.2 ? Math.round(60 / dt) : null;
      readout.innerHTML = '<b>' + U.fmt(dt, 2) + ' שניות</b> · <bdi dir="ltr">' + Math.round(dt * 1000) + ' ms</bdi> · ' + U.fmt(small, 1) + ' קוביות קטנות (' + U.fmt(big, 1) + ' גדולות)' +
        (rate ? ' · אם זה מרווח R-R: <b>' + rate + ' לדקה</b>' : '');
    };
    svg.addEventListener('pointerdown', function (ev) {
      const p = toMm(ev);
      a = Math.max(left, p.x);
      svg.setPointerCapture(ev.pointerId);
      draw(a, a);
    });
    svg.addEventListener('pointermove', function (ev) { if (a != null) draw(a, Math.max(left, toMm(ev).x)); });
    const end = function () { a = null; };
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);
    svg.style.touchAction = 'pan-y';
    svg.style.cursor = 'crosshair';
  }

  /* ---------- 12-lead ---------- */
  ECG.twelve = function (spec, o) {
    o = o || {};
    const id = ++uid;
    const px = o.pxPerMm || 3.6;
    const colW = 2.5 * SPEED, left = 10, rowH = 30, rows = 4;
    const wMm = left + 4 * colW + 2, hMm = rows * rowH + 2;
    const theme = o.theme || 'paper';
    const layout = [['I', 'aVR', 'V1', 'V4'], ['II', 'aVL', 'V2', 'V5'], ['III', 'aVF', 'V3', 'V6']];
    const cache = {};
    const get = L => cache[L] || (cache[L] = leadSamples(spec, L));
    let svg = '<svg xmlns="http://www.w3.org/2000/svg" class="ecg-svg ' + theme + '" viewBox="0 0 ' + wMm + ' ' + hMm + '"' + sizeAttr(wMm, hMm, px, o) + ' role="img" aria-label="אק״ג 12 לידים">' +
      gridDefs(id, theme) + '<rect width="' + wMm + '" height="' + hMm + '" fill="url(#gb' + id + ')"/>';
    layout.forEach(function (row, r) {
      const yb = r * rowH + rowH * 0.6 + 1;
      svg += calPulse(1.5, yb);
      row.forEach(function (L, c) {
        const { y, fs } = get(L);
        const t0 = c * 2.5, x0 = left + c * colW;
        svg += '<path d="' + tracePath(y, fs, t0, t0 + 2.5, x0, yb, spec.real ? 2.8 : 1.9) + '" fill="none" stroke="currentColor" stroke-width="0.24" stroke-linejoin="round"/>';
        svg += spikesSvg(spec, t0, t0 + 2.5, x0, yb);
        if (c > 0) svg += '<path d="M' + x0 + ' ' + (yb - 3) + 'v6" stroke="currentColor" stroke-width="0.25"/>';
        const hl = o.highlight && o.highlight[L];
        if (hl) svg += '<rect x="' + (x0 + 0.5) + '" y="' + (r * rowH + 1.5) + '" width="' + (colW - 1) + '" height="' + (rowH - 1) + '" rx="1.5" fill="none" stroke="' + (hl === 'down' ? '#2563eb' : '#dc2626') + '" stroke-width="0.5"/>';
        svg += '<text x="' + (x0 + 1.5) + '" y="' + (r * rowH + 5) + '" font-size="3" font-weight="700" fill="currentColor" direction="ltr">' + L + '</text>';
      });
    });
    const yb = 3 * rowH + rowH * 0.6 + 1;
    const { y: y2, fs: fs2 } = get('II');
    svg += calPulse(1.5, yb);
    svg += '<path d="' + tracePath(y2, fs2, 0, 10, left, yb, spec.real ? 2.8 : 1.9) + '" fill="none" stroke="currentColor" stroke-width="0.24" stroke-linejoin="round"/>';
    svg += spikesSvg(spec, 0, 10, left, yb);
    svg += '<text x="' + (left + 1.5) + '" y="' + (3 * rowH + 5) + '" font-size="3" font-weight="700" fill="currentColor" direction="ltr">II</text>';
    svg += '</svg>';
    const wrap = U.h('div.ecg-strip.ecg-12', { dir: 'ltr' });
    wrap.innerHTML = svg;
    return wrap;
  };

  /* ---------- easter egg: a "heartbeat" whose complexes are little hearts ---------- */
  ECG.loveStrip = function (o) {
    o = o || {};
    const id = ++uid, px = o.pxPerMm || 4, dur = o.duration || 6, left = 10, hMm = 32, yb = 20;
    const wMm = left + dur * SPEED + 2;
    const rr = 60 / (o.hr || 96);
    let d = 'M' + left + ' ' + yb;
    for (let t = 0.35; t < dur - 0.4; t += rr) {
      const x = left + t * SPEED;
      // small P bump, then a heart drawn with the pen, then T bump
      d += 'L' + (x - 4) + ' ' + yb + 'q1 -1.6 2 0' + 'L' + x + ' ' + yb;
      const s = 4.2; // heart size (mm)
      d += 'l0.6 1.6' +                                   // little q dip
        'C' + (x + 0.6) + ' ' + (yb - 6) + ' ' + (x - s) + ' ' + (yb - 8) + ' ' + (x - s * 0.55) + ' ' + (yb - 12) +
        'C' + (x - s * 0.2) + ' ' + (yb - 14.6) + ' ' + (x + 0.9) + ' ' + (yb - 13.2) + ' ' + (x + 1.2) + ' ' + (yb - 11.2) +
        'C' + (x + 1.5) + ' ' + (yb - 13.2) + ' ' + (x + 2.6 + s * 0.2) + ' ' + (yb - 14.6) + ' ' + (x + 2.9 + s * 0.55) + ' ' + (yb - 12) +
        'C' + (x + 3 + s) + ' ' + (yb - 8) + ' ' + (x + 1.8) + ' ' + (yb - 6) + ' ' + (x + 1.8) + ' ' + (yb + 1.6) +
        'l0.6 -1.6';
      d += 'L' + (x + 6) + ' ' + yb + 'q2.2 -3.2 4.4 0';
    }
    d += 'L' + (wMm - 2) + ' ' + yb;
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" class="ecg-svg paper love" viewBox="0 0 ' + wMm + ' ' + hMm + '"' + sizeAttr(wMm, hMm, px, o) + ' role="img" aria-label="רצועת אק״ג מיוחדת מאוד">' +
      gridDefs(id, 'paper') + '<rect width="' + wMm + '" height="' + hMm + '" fill="url(#gb' + id + ')"/>' + calPulse(1.5, yb) +
      '<path class="trace" d="' + d + '" fill="none" stroke="#e11d48" stroke-width="0.32" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<text x="' + (left + 1) + '" y="4" font-size="3" font-weight="700" fill="currentColor" direction="ltr">II ♥</text></svg>';
    const wrap = U.h('div.ecg-strip', { dir: 'ltr' });
    wrap.innerHTML = svg;
    return wrap;
  };

  /* ---------- small animated monitor line (header / home) ---------- */
  ECG.monitorLine = function (seed) {
    const spec = ECG.make('nsr', seed || 7, { duration: 4, noise: 0 });
    const el = ECG.strip(spec, { pxPerMm: 2.2, heightMm: 22, calibration: false, showLead: false, theme: 'monitor', stroke: 0.4 });
    el.classList.add('monitor-line');
    return el;
  };
})();
