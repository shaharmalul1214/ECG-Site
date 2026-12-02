export const meta = {
  name: 'write-course-content-late-a',
  description: 'Write all study content from the verified slide transcripts: writer, completeness/Hebrew editor, fidelity auditor per owner, then a cross-file consistency pass',
  phases: [
    { title: 'Write', detail: 'one writer per owner file' },
    { title: 'Edit', detail: 'completeness + Hebrew editor' },
    { title: 'Audit', detail: 'strict fidelity auditor (last word)' },
    { title: 'Cross-file', detail: 'consistency, coverage, validation' },
  ],
}

const ROOT = '/Users/smalul/Desktop/LeeOr'
const OWNERS = [
 {
  "key": "cond-coronary-1",
  "file": "content-cond-coronary-1.js",
  "scope": "the registry \"conditions\" entries listed here, and ONLY these (10): angina (תעוקת חזה (Angina pectoris)); angina-new-onset (תעוקת חזה חדשה); angina-refractory (תעוקת חזה עקשנית (Refractory)); angina-stable (תעוקת חזה יציבה); angina-unstable (תעוקת חזה לא יציבה); angina-variant (תעוקת חזה וריאנטית (פרינצמטל)); silent-ischemia (איסכמיה שקטה); acs (תסמונת כלילית חריפה (ACS)); nstemi (NSTEMI – אוטם ללא עליית ST); stemi (STEMI – אוטם עם עליית ST). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"cond-coronary\" are written in parallel by other agents in content-cond-coronary-*.js; you may link to them in related."
 },
 {
  "key": "cond-other-1",
  "file": "content-cond-other-1.js",
  "scope": "the registry \"conditions\" entries listed here, and ONLY these (10): hypertensive-crisis (משבר יתר לחץ דם); hypertension (יתר לחץ דם (HTN)); hypotension (לחץ דם נמוך (Hypotension)); stroke (שבץ מוחי (CVA) / TIA); pulmonary-edema (בצקת ריאות); heart-failure (אי ספיקת לב (HF)); cardiomyopathy (קרדיומיופתיה (מורחבת לא איסכמית)); cardiac-tamponade (טמפונדה לבבית); pneumothorax (פנאומותורקס / חזה אוויר); valvular-disease (מחלות מסתמים). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"cond-other\" are written in parallel by other agents in content-cond-other-*.js; you may link to them in related."
 },
 {
  "key": "cond-coronary-3",
  "file": "content-cond-coronary-3.js",
  "scope": "the registry \"conditions\" entries listed here, and ONLY these (9): chest-pain (כאב / אי נוחות בבית החזה); atherosclerosis (טרשת עורקים); diabetes (סוכרת); dyslipidemia (דיסליפידמיה / כולסטרול גבוה); metabolic-syndrome (תסמונת מטבולית); smoking (עישון); pericarditis (פריקרדיטיס); dressler-syndrome (תסמונת Dressler); cardiogenic-shock (הלם קרדיוגני). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"cond-coronary\" are written in parallel by other agents in content-cond-coronary-*.js; you may link to them in related."
 },
 {
  "key": "tests-diag-2",
  "file": "content-tests-diag-2.js",
  "scope": "the registry \"tests\" entries listed here, and ONLY these (9): tee (אקו לב דרך הוושט (TEE)); radionuclide-imaging (הדמיה גרעינית (Nuclear cardiac imaging)); cardiac-ct (CT לב); mpi (הדמיית perfusion שריר הלב (MPI)); mra (MRA לב); muga (MUGA (סריקת חדרים מסונכרנת)); pet (PET לב); cardiac-catheterization (צנתור לב); left-heart-catheterization (צנתור שמאלי). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"tests\" are written in parallel by other agents in content-tests-diag-*.js; you may link to them in related."
 },
 {
  "key": "cond-atrial-1",
  "file": "content-cond-atrial-1.js",
  "scope": "the registry \"conditions\" entries listed here, and ONLY these (8): aflutter (רפרוף עליות (Atrial Flutter)); caf (פרפור עליות כרוני / קבוע (CAF)); paf (פרפור עליות פרוקסיזמלי (PAF)); raf (פרפור עליות מהיר (RAF)); afib (פרפור עליות); pac (פעימה עלייתית מוקדמת (PAC)); accessory-pathways (מסלולים עוקפים); svt (טכיקרדיה על-חדרית (SVT / AVNRT)). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"cond-atrial\" are written in parallel by other agents in content-cond-atrial-*.js; you may link to them in related."
 },
 {
  "key": "meds-coronary-1",
  "file": "content-meds-coronary-1.js",
  "scope": "the registry \"medications\" entries listed here, and ONLY these (8): nsaids (NSAIDs (נוגדי דלקת שאינם סטרואידים)); morphine (מורפין); analgesics (נוגדי כאב (Analgesics)); heparin (הפרין); thienopyridines (תיאנופירידינים (נוגדי טסיות)); gp-iib-iiia-inhibitors (מעכבי GP IIb/IIIa); aspirin (אספירין (חומצה אצטילסליצילית)); clopidogrel (קלופידוגרל (Plavix)). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"meds-coronary\" are written in parallel by other agents in content-meds-coronary-*.js; you may link to them in related."
 },
 {
  "key": "meds-rhythm-1",
  "file": "content-meds-rhythm-1.js",
  "scope": "the registry \"medications\" entries listed here, and ONLY these (8): adenosine (אדנוזין); antiarrhythmic-classes (תרופות להפרעות קצב (טבלת Class I-IV)); amiodarone (אמיודרון (פרוקור)); procainamide (פרוקאינאמיד (פרונסטיל)); sotalol (סוטלול); class-i-antiarrhythmics (Class I – מייצבי קרום); class-iii-antiarrhythmics (Class III – מאריכי רה-פולריזציה); dronedarone (דרונדרון). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"meds-rhythm\" are written in parallel by other agents in content-meds-rhythm-*.js; you may link to them in related."
 },
 {
  "key": "tests-diag-4",
  "file": "content-tests-diag-4.js",
  "scope": "the registry \"tests\" entries listed here, and ONLY these (8): homocysteine (הומוציסטאין); lipid-profile (שומנים בדם (כולסטרול, LDL, HDL, טריגליצרידים)); myoglobin (מיוגלובין); troponin (טרופונין T ו-I); renal-function (תפקודי כליות (BUN, קריאטינין)); chest-pain-assessment (אומדן כאב בחזה (אנמנזה)); age-related-cv-changes (שינויים לבביים-כלי דם הקשורים לגיל); sex-differences-cad (הבדלי מין במחלת לב). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"tests\" are written in parallel by other agents in content-tests-diag-*.js; you may link to them in related."
 },
 {
  "key": "tests-hemo-2",
  "file": "content-tests-hemo-2.js",
  "scope": "the registry \"tests\" entries listed here, and ONLY these (8): pulsus-paradoxus (פולסוס פרדוקסוס); beta-adrenergic-receptors (קולטני בטא אדרנרגיים (β1 / β2)); chronotropic-effect (השפעה כרונוטרופית); dromotropic-effect (השפעה דרומוטרופית); inotropic-effect (השפעה אינוטרופית); pulse-deficit (גירעון דופק); afterload (אפטרלואד (Afterload)); preload (פרילואד (Preload)). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"tests\" are written in parallel by other agents in content-tests-hemo-*.js; you may link to them in related."
 },
 {
  "key": "treat-rhythm-2",
  "file": "content-treat-rhythm-2.js",
  "scope": "the registry \"treatments\" entries listed here, and ONLY these (8): precordial-thump (חבטת בית חזה); nursing-care-arrhythmia (טיפול סיעודי במטופל עם הפרעות קצב); pacemaker-assessment (אומדן סיעודי של מטופל עם קוצב); pacemaker-patient-teaching (הדרכת מטופל ומשפחה (קוצב)); transcutaneous-pacing (קיצוב חיצוני (Transcutaneous pacing)); pacing-sensing (קיצוב (pacing) וחישה (sensing)); temporary-pacemaker (קוצב זמני (transvenous)); av-sequential-pacing (קיצוב עלייתי-חדרי (A-V Sequential)). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"treat-rhythm\" are written in parallel by other agents in content-treat-rhythm-*.js; you may link to them in related."
 },
 {
  "key": "glossary",
  "file": "content-glossary.js",
  "scope": "ONLY CONTENT.glossary (this file has no entities, so ignore the entity-specific instructions about sections, criteria, ecg and quiz). Collect the terms that the slides explicitly define or explain (e.g. in ecg1-basics, hemodynamics-tests and wherever the lecturer writes a definition): { he, en (only if the slide gives the English term), def (short, exactly what the slides say), src }. Sort alphabetically by he. Skip disease/drug/treatment names that already have their own registry entry unless the slide defines them as a term. File shape: window.CONTENT = window.CONTENT || {}; (CONTENT.glossary = CONTENT.glossary || []).push({...}, ...);"
 },
 {
  "key": "treat-coronary-1",
  "file": "content-treat-coronary-1.js",
  "scope": "the registry \"treatments\" entries listed here, and ONLY these (7): acs-immediate-care (טיפול מיידי באירוע כלילי חריף (ACS)); nursing-care-acs (טיפול סיעודי במטופל עם ACS); lifestyle-education-acs (הדרכה לאורח חיים ופעילות לאחר ACS / MI); nursing-problems-teaching (בעיות סיעודיות ותחומי הדרכה למטופל לבבי); nursing-before-catheterization (טיפול סיעודי לפני צנתור); nursing-after-catheterization (טיפול סיעודי אחרי צנתור והדרכה לשחרור); pci (צנתור טרנסלומינלי / PCI). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"treat-coronary\" are written in parallel by other agents in content-treat-coronary-*.js; you may link to them in related."
 },
 {
  "key": "treat-coronary-2",
  "file": "content-treat-coronary-2.js",
  "scope": "the registry \"treatments\" entries listed here, and ONLY these (6): thrombolysis (טיפול טרומבוליטי (המסת קריש)); cabg (ניתוח עוקף עורקים כליליים (CABG)); revascularization (פתיחת הסתימות (Revascularization / PCI)); lifestyle-modification (שינוי אורח חיים (גורמי סיכון)); oxygen-therapy (טיפול בחמצן); cardiac-rehabilitation (שיקום לב). Also cover any \"folded\" registry items whose target is one of these ids. The other entries of owner \"treat-coronary\" are written in parallel by other agents in content-treat-coronary-*.js; you may link to them in related."
 }
]

const CONTEXT = `PROJECT: "הלב של לי אור" — an offline Hebrew/RTL study website about ECG, heart diseases, treatments and medications for לי אור, a nursing student. The site's teaching content must come ONLY from her college course: 7 slide decks (331 slides, many with the lecturer's handwriting), already transcribed and verified in ${ROOT}/_work/transcripts/<lecture>/pXXX-pYYY.md (each page has sections: מודפס / כתב יד / הדגשות / תרשים/טבלה / אק"ג בשקף / לא ודאי). Slide images: ${ROOT}/_work/pages/<lecture>/pNNN.png (3-digit page). Lectures: ecg1-basics (42), ecg2-atrial (45), ecg3-ventricular (39), ecg4-pacemakers-blocks (42), ecg5-electrolytes (27), cad6-coronary (66), hemodynamics-tests (70).

READ FIRST: ${ROOT}/_work/CONTENT_SCHEMA.md — the golden rules and the exact data shape (follow it exactly), and ${ROOT}/_work/registry.json — the curated ID registry (conditions / treatments / medications / tests / basics, each entry with id, names, category, owner, the slide pages that cover it, depth, notes; plus a "folded" list of items merged into other entries). Use the registry IDs. The site code that renders this content lives in ${ROOT}/ecg-site/js (app.js, pages/learn.js, pages/basics.js, pages/game.js) if you need to see how a field is shown.

NON-NEGOTIABLE
- Source-faithful: every statement must be supported by the cited slide page(s). No outside medical knowledge, not even "obvious" facts. Thin is fine; invented is not. Keep the slides' numbers, doses, drug names and English terms exactly.
- Every item / criteria set / teacher note / quiz question cites its page(s) in src (format '<lecture>:p<N>' or '<lecture>:p<N>-p<M>', real PDF page numbers as in the transcript file names).
- Handwriting marked uncertain ([?] / "לא ודאי") is used only if its meaning is unambiguous from context; never copy a [?] marker.
- Hebrew: natural, clear, student-friendly, logically ordered, short precise items rather than long paragraphs. Impersonal (do not address the reader) — except notes items that begin with "שימי לב:" (feminine), used for slide contradictions/discrepancies (cite both pages) and important exam hints. Do not mention לי אור or Shachar in content.
- Real-ECG labels (ecg.real) only from the schema's list and only when the label is exactly the condition. Generator keys (ecg.gen + variants) only from the schema's list and only when the course describes that ECG pattern for the condition.
- Never write these strings in a content file: fetch( · XMLHttpRequest · serviceWorker · </script .
- Validate with: cd ${ROOT} && bash tools/tests/validate.sh ecg-site/data/<your file>  → fix every ERROR until it prints VALID (warnings about related IDs that live in other owners' files are expected while those files are being written).`

function scopeText(o) { return `YOUR SCOPE (owner "${o.key}", file ecg-site/data/${o.file}): ${o.scope}` }

function writerPrompt(o) {
  return `${CONTEXT}

${scopeText(o)}

YOUR TASK — WRITE the file from scratch (it does not exist yet):
1. List your registry entries (and any "folded" items whose target is one of them).
2. For each entry, open EVERY transcript file that covers its pages (plus neighbouring pages when the topic continues), and look at the slide image whenever there is a table, diagram, ECG strip or dense handwriting.
3. Write complete, faithful entries: summary; sections (right kinds, Hebrew titles) holding everything the slides say — printed text, handwriting, highlights, table rows; teacherNotes = the lecturer's handwriting/emphasis (exam hints such as "שאלה במבחן", "לזכור בעל פה", circled or highlighted points); for conditions with an ECG pattern the 7-step criteria (rhythm, rate, p, pr, qrs, st, qt, other — only the steps the slides address) + criteriaSrc; ecg.gen/variants/real where justified; related links to registry IDs the slides connect (condition ↔ treatments ↔ medications ↔ tests); 2–5 quiz questions per entity (4 options, exactly one correct per the slides, plausible distractors from the course, explain + src), favouring teacher-emphasized points.
4. Build the file incrementally — create it with the file skeleton and the first entities, then add the rest in batches of 2–4 with Edit — and run the validator after each batch.
Return: entity ids written; registry entries you could not support (why); every slide contradiction or unclear handwriting you encountered (with pages).`
}

function editorPrompt(o, prev) {
  return `${CONTEXT}

${scopeText(o)}

YOUR TASK — you are the second-pass EDITOR for ecg-site/data/${o.file}, just written by another agent. Its report:
---
${String(prev || '').slice(0, 5000)}
---
1. COMPLETENESS: for every entry in your scope, open the transcript pages listed in the registry (and the slide images where useful) and check that every relevant fact, table row, handwritten note and highlight is present, in the right section, with the right src. Add what is missing (faithfully). Check that no registry entry in your scope is missing from the file and that folded items are covered.
2. QUALITY: clear natural Hebrew, correct grammar and terminology, logical order inside sections, overlong items split, consistent section kinds/titles, good summaries, criteria complete per the slides, sensible ecg.gen/variants/real, related links, quizzes with exactly one defensible answer and useful explanations.
3. Do not add anything the slides don't support. Validate until VALID.
Return a short report of what you added/changed and any remaining doubts.`
}

const AUDIT_SCHEMA = {
  type: 'object',
  properties: {
    entities: { type: 'integer' },
    items_checked: { type: 'integer' },
    fixed: { type: 'array', items: { type: 'string' } },
    removed: { type: 'array', items: { type: 'string' }, description: 'claims removed as unsupported, with their (wrong) src' },
    discrepancies: { type: 'array', items: { type: 'string' }, description: 'slide contradictions / errors in the source noted with שימי לב (pages)' },
    unclear_handwriting: { type: 'array', items: { type: 'string' }, description: 'handwriting left out because it was unreadable (pages)' },
    valid: { type: 'boolean', description: 'validator printed VALID at the end' },
    doubts: { type: 'array', items: { type: 'string' } },
  },
  required: ['entities', 'items_checked', 'fixed', 'removed', 'discrepancies', 'unclear_handwriting', 'valid', 'doubts'],
}

function auditPrompt(o, prev) {
  return `${CONTEXT}

${scopeText(o)}

YOUR TASK — you are the strict FIDELITY AUDITOR for ecg-site/data/${o.file}; you have the last word before it ships. Editor's report:
---
${String(prev || '').slice(0, 4000)}
---
Go through EVERY summary, section item, criteria value, teacher note, quiz question/option/answer/explanation and norm. For each one, open the cited transcript page(s) — and the slide image when the fact sits in a table, diagram or handwriting — and verify that the page really says it. Then:
- wrong or missing src → point it at the page that actually supports the statement;
- unsupported / outside-knowledge / over-generalised statements → rephrase to exactly what the slide says, or remove;
- numbers, doses, ranges, drug names → must match the slide exactly;
- quiz → the marked answer must be correct per the slides and the distractors must be clearly wrong per the slides;
- contradictions between slides → keep both with a "שימי לב:" notes item citing both pages;
- [?] / unreadable handwriting → removed unless unambiguous;
- ecg.gen / variants / real → must not contradict how the course describes the condition.
Validate until VALID and return the structured report.`
}

async function retry(fn, label) {
  for (let i = 0; i < 3; i++) {
    const r = await fn(i)
    if (r) return r
    log(`${label}: attempt ${i + 1} returned nothing, retrying`)
  }
  return null
}

const done = await pipeline(
  OWNERS,
  o => retry(i => agent(writerPrompt(o) + (i ? '\n(NOTE: a previous attempt may have left a partial file — read it first and continue from it.)' : ''), { label: `write:${o.key}`, phase: 'Write' }), `write:${o.key}`),
  (w, o) => retry(() => agent(editorPrompt(o, w), { label: `edit:${o.key}`, phase: 'Edit' }), `edit:${o.key}`),
  (e, o) => retry(() => agent(auditPrompt(o, e), { label: `audit:${o.key}`, phase: 'Audit', schema: AUDIT_SCHEMA }), `audit:${o.key}`).then(a => ({ owner: o.key, file: o.file, audit: a })),
)

return { owners: done }

phase('Cross-file')
const cross = await retry(() => agent(`${CONTEXT}

YOUR TASK — CROSS-FILE PASS. All content files are now written and audited: ${OWNERS.map(o => 'ecg-site/data/' + o.file).join(', ')} (ignore content-stub.js).
1. Run cd ${ROOT} && bash tools/tests/validate.sh ${OWNERS.map(o => 'ecg-site/data/' + o.file).join(' ')} and fix every ERROR and every related-link WARNING (point links at the right existing IDs or remove them).
2. Coverage: every registry ID must exist in exactly one file (merge duplicates; report anything missing).
3. Consistency: where two files state the same fact (e.g. a drug's dose in a medication entry and in a condition's treatment section; criteria repeated in a lesson), make them agree with the slides (check the slides; do not invent).
4. related links should be reciprocal where the slides connect the entities.
5. Re-run the validator on all files until it prints VALID.
Return: a short report + the full list of "שימי לב" discrepancy notes across all files (text + pages), for the user.`, { label: 'cross-file', phase: 'Cross-file' }), 'cross-file')

return { owners: done, cross }
