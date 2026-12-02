// Schema validation for site content files (loaded after shim + engine + content files).
var errs = [], warns = [];
function E(m) { errs.push(m); } function W(m) { warns.push(m); }
var LECT = { 'ecg1-basics': 42, 'ecg2-atrial': 45, 'ecg3-ventricular': 39, 'ecg4-pacemakers-blocks': 42, 'ecg5-electrolytes': 27, 'cad6-coronary': 66, 'hemodynamics-tests': 70 };
var CATS = {
  conditions: ['sinus', 'atrial', 'junctional', 'ventricular', 'blocks', 'pacemaker', 'electrolytes', 'coronary', 'other'],
  treatments: ['maneuver', 'electrical', 'pacing', 'device', 'ablation-surgical', 'reperfusion', 'resuscitation', 'supportive', 'nursing', 'other'],
  medications: ['antiarrhythmic', 'rate-control', 'anticoagulant', 'antiplatelet', 'thrombolytic', 'nitrate', 'analgesic', 'vasoactive', 'electrolyte', 'lipid', 'heart-failure', 'other'],
  tests: ['hemodynamics', 'ecg-monitoring', 'imaging', 'invasive', 'lab', 'other'],
};
var REAL = 'NORM STACH SBRAD SARRH PAC PSVT AFIB AFLT PVC BIGU 3AVB CLBBB PACE LNGQT STEMI-INF STEMI-AS STEMI-ANT OLDMI-AS VT VF VFL ASYS NOD'.split(' ');
function checkSrc(src, where) {
  if (!Array.isArray(src) || !src.length) { E(where + ': missing src'); return; }
  src.forEach(function (s) {
    var m = /^([a-z0-9-]+):p(\d{1,3})(?:-p(\d{1,3}))?$/.exec(s);
    if (!m) { E(where + ': bad src "' + s + '"'); return; }
    if (!LECT[m[1]]) { E(where + ': unknown lecture "' + m[1] + '"'); return; }
    var a = +m[2], b = m[3] ? +m[3] : a;
    if (a < 1 || b > LECT[m[1]] || b < a) E(where + ': page out of range "' + s + '"');
  });
}
function checkText(t, where) {
  if (typeof t !== 'string' || !t.trim()) { E(where + ': empty text'); return; }
  if (/\[\?/.test(t)) E(where + ': contains uncertain marker [?]: ' + t.slice(0, 60));
  if (/<[a-z\/][^>]*>/i.test(t)) E(where + ': contains HTML: ' + t.slice(0, 60));
}
function checkQuiz(q, where) {
  (q || []).forEach(function (x, i) {
    var w = where + ' quiz#' + i;
    checkText(x.q, w + '.q');
    if (!Array.isArray(x.options) || x.options.length < 2 || x.options.length > 5) E(w + ': options must be 2-5');
    else x.options.forEach(function (o, j) { checkText(o, w + '.opt' + j); });
    if (!(x.answer >= 0 && x.answer < (x.options || []).length)) E(w + ': bad answer index');
    if (x.options && new Set(x.options).size !== x.options.length) E(w + ': duplicate options');
    checkText(x.explain, w + '.explain');
    checkSrc(x.src, w);
  });
}
var C = window.CONTENT || {};
var ids = {};
['conditions', 'treatments', 'medications', 'tests'].forEach(function (col) {
  (C[col] || []).forEach(function (e, i) {
    var w = col + '[' + (e && e.id || i) + ']';
    if (!e || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.id || '')) { E(w + ': bad id'); return; }
    if (ids[e.id]) E(w + ': duplicate id (also in ' + ids[e.id] + ')'); ids[e.id] = col;
    checkText(e.nameHe, w + '.nameHe');
    if (CATS[col].indexOf(e.category) < 0) E(w + ': bad category "' + e.category + '"');
    if (e.summary != null) checkText(e.summary, w + '.summary');
    if (!Array.isArray(e.sections) || !e.sections.length) E(w + ': no sections');
    (e.sections || []).forEach(function (s, k) {
      var ws = w + '.sections[' + k + ']';
      if (!s.kind) E(ws + ': missing kind');
      checkText(s.title, ws + '.title');
      if (!Array.isArray(s.items) || !s.items.length) E(ws + ': no items');
      (s.items || []).forEach(function (it, j) { checkText(it && it.t, ws + '.item' + j); checkSrc(it && it.src, ws + '.item' + j); });
    });
    (e.teacherNotes || []).forEach(function (n, j) { checkText(n.t, w + '.note' + j); checkSrc(n.src, w + '.note' + j); });
    if (e.criteria) {
      Object.keys(e.criteria).forEach(function (k) {
        if (['rhythm', 'rate', 'p', 'pr', 'qrs', 'st', 'qt', 'other'].indexOf(k) < 0) E(w + ': unknown criteria key ' + k);
        checkText(e.criteria[k], w + '.criteria.' + k);
      });
      checkSrc(e.criteriaSrc, w + '.criteriaSrc');
    }
    if (e.ecg) {
      if (e.ecg.gen && !ECG.gen[e.ecg.gen]) E(w + ': unknown generator "' + e.ecg.gen + '"');
      (e.ecg.real || []).forEach(function (r) { if (REAL.indexOf(r) < 0) E(w + ': unknown real label ' + r); });
    }
    checkQuiz(e.quiz, w);
  });
});
(C.basics || []).forEach(function (l, i) {
  var w = 'basics[' + (l.id || i) + ']';
  if (!l.id) E(w + ': no id');
  checkText(l.title, w + '.title');
  (l.blocks || []).forEach(function (b, k) {
    var wb = w + '.block' + k;
    if (b.type === 'text') (b.items || []).forEach(function (it, j) { checkText(it.t, wb + '.item' + j); checkSrc(it.src, wb + '.item' + j); });
    else if (b.type === 'table') { checkSrc(b.src, wb); (b.rows || []).forEach(function (r) { r.forEach(function (c) { if (typeof c !== 'string') E(wb + ': non-string cell'); }); }); }
    else if (b.type === 'exercise') { checkText(b.q, wb + '.q'); checkText(b.answer, wb + '.answer'); checkSrc(b.src, wb); }
    else if (b.type === 'note') { checkText(b.t, wb + '.t'); checkSrc(b.src, wb); }
    else if (b.type === 'widget') { if (['conduction', 'paper', 'waves', 'leads', 'rate', 'steps', 'calipers'].indexOf(b.widget) < 0) E(wb + ': unknown widget ' + b.widget); }
    else E(wb + ': unknown block type ' + b.type);
  });
  checkQuiz(l.quiz, w);
});
(C.glossary || []).forEach(function (g, i) { checkText(g.he, 'glossary' + i + '.he'); checkText(g.def, 'glossary' + i + '.def'); checkSrc(g.src, 'glossary' + i); });
checkQuiz(C.quizBank, 'quizBank');
// cross references (only meaningful when all files are loaded)
var all = {}; ['conditions', 'treatments', 'medications', 'tests'].forEach(function (c) { (C[c] || []).forEach(function (e) { all[e.id] = c; }); });
['conditions', 'treatments', 'medications', 'tests'].forEach(function (col) {
  (C[col] || []).forEach(function (e) {
    var r = e.related || {};
    Object.keys(r).forEach(function (k) { (r[k] || []).forEach(function (id) { if (all[id] !== k) W(col + '[' + e.id + '].related.' + k + ': "' + id + '" not found (as ' + k + ')'); }); });
  });
});
var counts = ['conditions', 'treatments', 'medications', 'tests', 'basics', 'glossary', 'quizBank'].map(function (c) { return c + '=' + ((C[c] || []).length); }).join(' ');
print(counts);
if (warns.length) print('WARNINGS (' + warns.length + '):\n  ' + warns.slice(0, 80).join('\n  '));
if (errs.length) { print('ERRORS (' + errs.length + '):\n  ' + errs.slice(0, 120).join('\n  ')); print('INVALID'); } else print('VALID');
