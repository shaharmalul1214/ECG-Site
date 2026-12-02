// Invariants for every ECG generator across many seeds.
var fails = 0, checks = 0;
function check(cond, msg) { checks++; if (!cond) { fails++; if (fails < 60) print('FAIL: ' + msg); } }
var EXPECT = {
  'nsr': { rate: [60, 100], rhythm: 'regular', pr: [120, 200], qrs: [60, 100] },
  'sinus-brady': { rate: [30, 59], rhythm: 'regular', pr: [120, 200] },
  'sinus-tachy': { rate: [101, 160], rhythm: 'regular', pr: [120, 200] },
  'sinus-arrhythmia': { rate: [50, 100], rhythm: 'irregular' },
  'sinus-arrest': { rhythm: 'irregular' },
  'pac': { rhythm: 'irregular' },
  'svt': { rate: [150, 250] },
  'aflutter': { atrial: [250, 350] },
  'afib': { rhythm: 'irregular' },
  'junctional': { rate: [40, 100], rhythm: 'regular' },
  'mat': { rhythm: 'irregular' },
  'pvc': { rhythm: 'irregular' },
  'vt': { rate: [140, 250], rhythm: 'regular', qrs: [120, 220] },
  'torsades': { qrs: [120, 220] },
  'idioventricular': { rhythm: 'regular', qrs: [120, 220] },
  'avb1': { pr: [201, 400], rhythm: 'regular' },
  'avb2-mobitz1': { rhythm: 'irregular' },
  'avb3': { rate: [20, 60], rhythm: 'regular' },
  'paced-v': { rate: [55, 85], rhythm: 'regular' },
  'hyperca': { },
  'hypoca': { },
};
var keys = Object.keys(ECG.gen);
print('generators: ' + keys.length + ' -> ' + keys.join(', '));
keys.forEach(function (key) {
  var stats = { rate: [1e9, -1e9] };
  for (var seed = 1; seed <= 40; seed++) {
    var s;
    try { s = ECG.make(key, seed * 7919); } catch (e) { check(false, key + ' seed ' + seed + ' threw ' + e); continue; }
    var leads = s.leads.length > 1 ? s.leads : ['II'];
    leads.forEach(function (L) {
      var y = ECG.synth(s, L), bad = 0, mx = 0;
      for (var i = 0; i < y.length; i++) { if (!isFinite(y[i])) bad++; mx = Math.max(mx, Math.abs(y[i])); }
      check(bad === 0, key + '/' + L + ' seed ' + seed + ' NaN samples');
      check(mx < 4, key + '/' + L + ' seed ' + seed + ' amplitude ' + mx.toFixed(2));
      if (['vf', 'asystole'].indexOf(key) < 0) check(mx > 0.25, key + '/' + L + ' seed ' + seed + ' too flat ' + mx.toFixed(2));
    });
    var t = s.truth, m = ECG.measure(s), e = EXPECT[key] || {};
    ['rhythm', 'p', 'pr', 'qrs', 'st', 't', 'qt'].forEach(function (f) { check(t[f] != null, key + ' truth.' + f + ' missing'); });
    // svt onset: the one-interval sinus-to-SVT transition is measured irregular; truth describes the sustained SVT
    // (regularity is undefined when fewer than 3 QRS are visible, e.g. slow 3:1 / 4:1 Mobitz II)
    if ((t.rhythm === 'regular' || t.rhythm === 'irregular') && s.variant !== 'onset' && m.regular != null) check(m.regular === (t.rhythm === 'regular'), key + ' seed ' + seed + ' truth rhythm ' + t.rhythm + ' but measured regular=' + m.regular + ' rr=' + m.rr.map(function (x) { return x.toFixed(2); }).join(','));
    if (e.rate && s.variant !== 'onset') check(m.rate >= e.rate[0] && m.rate <= e.rate[1], key + ' seed ' + seed + ' rate ' + m.rate);
    if (e.rhythm) check(t.rhythm === e.rhythm, key + ' seed ' + seed + ' expected ' + e.rhythm + ' got ' + t.rhythm);
    // SVT onset: the sinus-to-SVT transition is one irregular interval; the truth is the sustained regular SVT
    if (key === 'svt') check(t.rhythm === 'regular' && t.prMs == null, 'svt seed ' + seed + ' should be regular with no PR, got ' + t.rhythm + '/' + t.prMs);
    if (e.pr) check(m.prMs >= e.pr[0] && m.prMs <= e.pr[1], key + ' seed ' + seed + ' PR ' + m.prMs);
    if (e.qrs) check(m.qrsMs >= e.qrs[0] && m.qrsMs <= e.qrs[1], key + ' seed ' + seed + ' QRS ' + m.qrsMs);
    if (e.atrial) check(m.atrialRate >= e.atrial[0] && m.atrialRate <= e.atrial[1], key + ' seed ' + seed + ' atrial ' + m.atrialRate);
    check(m.beats > 0 || ['vf', 'asystole'].indexOf(key) >= 0, key + ' seed ' + seed + ' no visible beats');
    if (t.pr === 'prolonged') check(m.prMs > 200, key + ' seed ' + seed + ' PR prolonged but ' + m.prMs);
    if (t.pr === 'normal' && m.prMs != null) check(m.prMs >= 120 && m.prMs <= 200, key + ' seed ' + seed + ' PR normal but ' + m.prMs);
    if (t.pr === 'progressive') check(m.prMax - m.prMin >= 80, key + ' seed ' + seed + ' PR not progressive ' + m.prMin + '-' + m.prMax);
    if (t.qrs === 'narrow') check(m.qrsMs < 120, key + ' seed ' + seed + ' narrow but ' + m.qrsMs);
    if (t.qrs === 'wide') check(m.qrsMs >= 120, key + ' seed ' + seed + ' wide but ' + m.qrsMs);
    if (t.qt === 'long') check(m.qtMs / Math.sqrt(60 / Math.max(m.rate, 1)) > 450, key + ' seed ' + seed + ' QT long but QTc ' + Math.round(m.qtMs / Math.sqrt(60 / m.rate)));
    if (t.qt === 'short') check(m.qtMs / Math.sqrt(60 / Math.max(m.rate, 1)) < 360, key + ' seed ' + seed + ' QT short but QTc ' + Math.round(m.qtMs / Math.sqrt(60 / m.rate)));
    stats.rate[0] = Math.min(stats.rate[0], m.rate); stats.rate[1] = Math.max(stats.rate[1], m.rate);
  }
  print('  ' + key + ': rate ' + stats.rate[0] + '-' + stats.rate[1]);
});
print((fails ? 'FAILED ' : 'OK ') + (checks - fails) + '/' + checks + ' checks');
