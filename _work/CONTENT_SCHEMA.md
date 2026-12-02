# Content schema for the LeeOr ECG study site

All site content lives in plain JavaScript data files under `ecg-site/data/` (classic scripts, no modules, no JSON fetch — the site runs from `file://`).

## Golden rules
1. **Source-faithful.** Every fact must come from the course transcripts in `_work/transcripts/<slug>/*.md` (verified transcriptions of the college slides, including the lecturer's handwriting). **No outside medical knowledge** — not even "obvious" facts. If the slides only name something, the content only names it. Thin is OK; invented is not.
2. **Every item cites its slide(s)** with `src: ['<slug>:p<N>']` or a range `'<slug>:p<N>-p<M>'`. Slugs and page counts:
   - `ecg1-basics` (42) — אק"ג 1 – יסודות
   - `ecg2-atrial` (45) — אק"ג 2 – הפרעות קצב עלייתיות
   - `ecg3-ventricular` (39) — אק"ג 3 – הפרעות קצב חדריות
   - `ecg4-pacemakers-blocks` (42) — אק"ג 4 – חסמים וקוצבים
   - `ecg5-electrolytes` (27) — אק"ג 5 – הפרעות אלקטרוליטריות (סיכום)
   - `cad6-coronary` (66) — מחלות לב כליליות CAD/AP/ACS
   - `hemodynamics-tests` (70) — המודינמיקה של הלב ובדיקות אבחון
3. **Uncertain handwriting** (`[?]` in transcripts) must never appear in content. Use it only if the meaning is unambiguous from context; otherwise leave it out.
4. **Hebrew**, clear and student-friendly, in correct logical order. Keep English medical terms as in the slides (e.g. "PR", "QRS", "Mobitz II", "Amiodarone"), usually as `עברית (English)`. Content is informational (third person / impersonal) — do not address the reader.
5. Mini-markup allowed inside strings: `**bold**`, `==highlight==`, `\n` for a line break. Nothing else (no HTML).
6. If the slides contradict each other or look wrong, keep the slide's statement and add a `notes` section item starting with `שימי לב:` describing the discrepancy (with both srcs). Do not resolve it with outside knowledge.

## File shape
```js
window.CONTENT = window.CONTENT || {};
(CONTENT.conditions = CONTENT.conditions || []).push(
  { /* entity */ },
  { /* entity */ }
);
```
Collections: `conditions`, `treatments`, `medications`, `tests`, `basics` (lessons), `glossary`, `quizBank`. `CONTENT.norms` is an object (only in content-basics.js).

## Entity (conditions / treatments / medications / tests)
```js
{
  id: 'afib',                          // stable kebab-case, unique across ALL files (use the registry IDs)
  nameHe: 'פרפור עליות',
  nameEn: 'Atrial Fibrillation (AF)',
  aka: ['AF', 'פרפור'],                // optional search synonyms (from slides)
  category: 'atrial',                  // see categories below
  summary: 'משפט-שניים שמסכמים מה זה, מתוך החומר.',
  ecg: { gen: 'afib', variants: ['controlled', 'rvr'], real: ['AFIB'] },   // conditions only, optional (see generator keys)
  criteria: {                          // conditions with an ECG pattern only: the course's 7 interpretation steps
    rhythm: 'לא סדיר', rate: '...', p: '...', pr: '...', qrs: '...', st: '...', qt: '...', other: '...'
  },                                   // include only the steps the slides speak about; each value is a string
  criteriaSrc: ['ecg2-atrial:p30'],
  drugClass: 'אנטי-אריתמי Class III',  // medications only (from slides)
  sections: [
    { kind: 'definition', title: 'מהו?', items: [ { t: 'טקסט', src: ['ecg2-atrial:p30'] } ] },
    ...
  ],
  teacherNotes: [ { t: 'הערה שהמרצה כתבה בכתב יד / הדגישה', src: ['ecg2-atrial:p31'] } ],
  related: { conditions: [], treatments: ['cardioversion'], medications: ['amiodarone'], tests: [] },
  quiz: [ { q: 'שאלה?', options: ['א', 'ב', 'ג', 'ד'], answer: 0, explain: 'הסבר קצר', src: ['ecg2-atrial:p30'] } ]
}
```
### Section kinds (use the ones that fit; titles are Hebrew and may be customised)
- conditions: `definition`, `mechanism`, `causes`, `types`, `symptoms`, `ecg`, `complications`, `diagnosis`, `treatment`, `nursing`, `notes`
- treatments: `definition`, `types`, `indications`, `contraindications`, `procedure`, `nursing-before`, `nursing-during`, `nursing-after`, `teaching`, `complications`, `notes`
- medications: `mechanism`, `indications`, `dosage`, `side-effects`, `contraindications`, `nursing`, `antidote`, `notes`
- tests: `definition`, `purpose`, `normal-values`, `findings`, `preparation`, `procedure`, `nursing-before`, `nursing-after`, `complications`, `notes`

### Categories
- conditions: `sinus`, `atrial`, `junctional`, `ventricular`, `blocks`, `pacemaker`, `electrolytes`, `coronary`, `other`
- treatments: `maneuver`, `electrical`, `pacing`, `device`, `ablation-surgical`, `reperfusion`, `resuscitation`, `supportive`, `nursing`, `other`
- medications: `antiarrhythmic`, `rate-control`, `anticoagulant`, `antiplatelet`, `thrombolytic`, `nitrate`, `analgesic`, `vasoactive`, `electrolyte`, `lipid`, `heart-failure`, `other`
- tests: `hemodynamics`, `ecg-monitoring`, `imaging`, `invasive`, `lab`, `other`

## Basics lessons (`CONTENT.basics`)
```js
{ id: 'paper', order: 2, title: 'נייר האק"ג', intro: '...', src: ['ecg1-basics:p5'],
  blocks: [
    { type: 'text', title: 'אופקית – זמן', items: [ { t: '...', src: [...] } ] },
    { type: 'table', title: '...', head: ['..', '..'], rows: [['..', '..']], src: [...] },
    { type: 'widget', widget: 'paper' },          // widgets: conduction | paper | waves | leads | rate | steps | calipers
    { type: 'exercise', q: '...', answer: '...', explain: '...', src: [...] },
    { type: 'note', t: 'הערת המרצה ...', src: [...] }
  ],
  quiz: [ ...same quiz shape... ] }
```
## Norms (`CONTENT.norms`, content-basics.js only)
Numeric definitions exactly as the course states them, used by the game. Example keys: `prMin`, `prMax`, `qrsMax`, `qtMin`, `qtMax`, `pMaxDur`, `bradyBelow`, `tachyAbove`, plus `src` per key: `{ prMin: { v: 0.12, src: ['ecg1-basics:p18'] }, ... }`.

## Glossary (`CONTENT.glossary`)
`{ he: 'דה-פולריזציה', en: 'Depolarization', def: '...', src: [...] }`

## Quiz bank (`CONTENT.quizBank`)
Mixed exam-style questions: `{ id, topic: '<entity id>', q, options, answer, explain, src }`.

## ECG generator keys (the site draws original ECG strips for these)
nsr, sinus-brady, sinus-tachy, sinus-arrhythmia, sinus-arrest, pac, svt (variant: onset), aflutter (2:1|3:1|4:1|variable), afib (controlled|rvr), junctional (junctional|accelerated), mat (wap|mat), pvc (single|bigeminy|trigeminy|couplet|multifocal), vt, torsades, vf (coarse|fine), asystole (p-only), idioventricular (ivr|aivr), avb1, avb2-mobitz1, avb2-mobitz2 (3:2|4:3|2:1), avb3 (junctional-escape|ventricular-escape), rbbb, lbbb, paced-v, paced-a, paced-av, pace-fail-capture, pace-fail-sense, pace-fail-pace, hyperk (mild|moderate|severe), hypok, hyperca, hypoca, hypomg, hypermg, stemi-inferior, stemi-anterior, stemi-anteroseptal, stemi-lateral, stemi-anterolateral, ischemia (st-depression|t-inversion), old-mi (inferior|anterior|lateral), st-elevation, st-depression, artifact
Use `ecg.gen` only when the course describes that ECG pattern for the condition.

## Real-ECG labels (`ecg.real`, optional)
Visually vetted real recordings exist ONLY for these labels. Use a label only when it is exactly the condition of the entity:
NORM (normal sinus rhythm), STACH (sinus tachycardia), SBRAD (sinus bradycardia), SARRH (sinus arrhythmia), PAC, PSVT, AFIB, AFLT (atrial flutter), PVC, BIGU (ventricular bigeminy), 3AVB (complete AV block), CLBBB (LBBB), PACE (paced rhythm), LNGQT (long QT), STEMI-INF (acute inferior MI, ST elevation II/III/aVF), STEMI-AS (acute anteroseptal MI, ST elevation V1–V3/V4), STEMI-ANT (acute anterior MI, ST elevation V2–V4), OLDMI-AS (old anteroseptal MI, Q/QS waves V1–V3), VT, VF, VFL (ventricular flutter), ASYS (asystole), NOD (junctional/nodal rhythm).

## Validation
Run `tools/tests/validate.sh ecg-site/data/<file>.js` — it must print `VALID`.
