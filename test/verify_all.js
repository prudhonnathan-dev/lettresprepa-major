// LettresPrépa Major — Suite de Tests Automatisés Complète
// Vérifie la syntaxe de tous les modules, le compteur CPGE officiel, les 10 résumés,
// les 20 unités / 120 leçons / 480 questions (7 types), les 12 chapitres, 36 dissertations, 3 épreuves et 48 flashcards.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const FE = require(path.join(ROOT, 'src/engine/french_engine.js'));
const COURSE = require(path.join(ROOT, 'src/data/course.js'));
const FICHES = require(path.join(ROOT, 'src/data/major_fiches.js'));
const RESUMES = require(path.join(ROOT, 'src/data/resumes.js'));
const CONCOURS = require(path.join(ROOT, 'src/data/concours.js'));
const PARCOURS = [
  ...require(path.join(ROOT, 'src/data/parcours_part1.js')),
  ...require(path.join(ROOT, 'src/data/parcours_part2.js')),
  ...require(path.join(ROOT, 'src/data/parcours_part3.js')),
  ...require(path.join(ROOT, 'src/data/parcours_part4.js')),
  ...require(path.join(ROOT, 'src/data/parcours_part5.js'))
];

let failures = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failures++;
  }
}

// 1. Syntax check on all JS files
const jsFiles = [
  'src/engine/french_engine.js',
  'src/data/course.js',
  'src/data/major_fiches.js',
  'src/data/resumes.js',
  'src/data/concours.js',
  'src/data/parcours_part1.js',
  'src/data/parcours_part2.js',
  'src/data/parcours_part3.js',
  'src/data/parcours_part4.js',
  'src/data/parcours_part5.js',
  'src/ui/lesson_player.js',
  'src/ui/resume_lab.js',
  'src/ui/app.js'
];
for (const rel of jsFiles) {
  const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  try {
    new Function(code);
  } catch (e) {
    assert(false, `Syntax error in ${rel}: ${e.message}`);
  }
}

// 2. Official CPGE Word Counter unit tests
const wcCases = [
  ["l'art", 2],
  ["aujourd'hui", 1],
  ["qu'aujourd'hui", 2],
  ["d'aujourd'hui", 2],
  ["c'est-à-dire", 4],
  ["chef-d'œuvre", 3],
  ["a-t-il", 2],
  ["crée-t-on", 2],
  ["peut-être", 2],
  ["au-delà", 2],
  ["500 £", 2],
  ["10 %", 2],
  ["XIXe siècle", 2],
  ["« Allons travailler. »", 2],
  ["Aujourd'hui, c'est-à-dire au XIXe siècle, crée-t-on un chef-d'œuvre ?", 14]
];
for (const [sample, expected] of wcCases) {
  const actual = FE.countWordsCPGE(sample).count;
  assert(actual === expected, `WordCount("${sample}") expected ${expected}, got ${actual}`);
}

// 3. Validate Course (12 chapters)
assert(COURSE.length === 12, `Expected 12 course chapters, got ${COURSE.length}`);
const chapterIds = new Set(COURSE.map(c => c.id));
for (const ch of COURSE) {
  assert(ch.title && ch.sections && ch.sections.length >= 2, `Chapter ${ch.id} incomplete`);
}

// 4. Validate 10 Résumés & calibrated model answers
assert(RESUMES.length === 10, `Expected 10 résumés, got ${RESUMES.length}`);
for (const r of RESUMES) {
  const ev = FE.evaluateResume(r.modelResume, r);
  assert(ev.wordStatus === 'ok', `Résumé ${r.id} model out of bounds: ${ev.wc.count} not in [${ev.bounds.min}, ${ev.bounds.max}]`);
  assert(ev.score >= 16, `Résumé ${r.id} model score too low: ${ev.score}/20 (${JSON.stringify(ev.issues)})`);
}

// 5. Validate 36 Dissertations + 3 Mock Exams
assert(CONCOURS.subjects.length === 36, `Expected 36 dissertation subjects, got ${CONCOURS.subjects.length}`);
for (const d of CONCOURS.subjects) {
  assert(d.plan && d.plan.length === 3, `Dissertation ${d.id} must have 3 parts`);
  assert(d.problematique && d.intro && d.intro.length > 150, `Dissertation ${d.id} missing intro/problematique`);
}
assert(CONCOURS.mockExams.length === 3, `Expected 3 mock exams, got ${CONCOURS.mockExams.length}`);
for (const ex of CONCOURS.mockExams) {
  assert(ex.questions.length === 10, `Mock exam ${ex.id} expected 10 questions`);
  ex.questions.forEach((q, idx) => {
    assert(q.answer >= 0 && q.answer < q.options.length, `Mock exam ${ex.id} Q${idx} invalid answer`);
  });
}

// 6. Validate Major Fiches
assert(FICHES.flashcards.length === 48, `Expected 48 flashcards, got ${FICHES.flashcards.length}`);
assert(FICHES.concoursSpecs.length === 6, `Expected 6 concours specs`);
assert(FICHES.lexique.length === 30, `Expected 30 lexique entries`);
assert(FICHES.traps.length === 15, `Expected 15 jury traps`);
assert(FICHES.leagues.length === 6, `Expected 6 leagues`);

// 7. Validate all 20 Units · 120 Lessons · 20 Chests · 480 Questions
assert(PARCOURS.length === 20, `Expected 20 units, got ${PARCOURS.length}`);
const seenUnits = new Set();
const seenNodes = new Set();
let lessonCount = 0;
let chestCount = 0;
let questionCount = 0;
const typeCounts = {};

for (const u of PARCOURS) {
  assert(!seenUnits.has(u.id), `Duplicate unit id ${u.id}`);
  seenUnits.add(u.id);
  assert(chapterIds.has(u.chapterId), `Unit ${u.id} points to unknown chapterId ${u.chapterId}`);

  for (const n of u.nodes) {
    assert(!seenNodes.has(n.id), `Duplicate node id ${n.id}`);
    seenNodes.add(n.id);

    if (n.type === 'chest') {
      chestCount++;
      continue;
    }

    assert(n.type === 'lesson', `Unknown node type ${n.type} in ${n.id}`);
    lessonCount++;
    assert(Array.isArray(n.questions) && n.questions.length === 4, `Node ${n.id} expected 4 questions`);

    n.questions.forEach((q, qi) => {
      questionCount++;
      typeCounts[q.type] = (typeCounts[q.type] || 0) + 1;
      assert(q.prompt && q.explain, `${n.id} Q${qi} missing prompt or explain`);

      if (q.type === 'mcq') {
        assert(Array.isArray(q.options) && q.options.length >= 2, `${n.id} Q${qi} invalid options`);
        assert(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${n.id} Q${qi} invalid mcq answer`);
      } else if (q.type === 'pairs') {
        assert(Array.isArray(q.pairs) && q.pairs.length >= 3, `${n.id} Q${qi} pairs too short`);
      } else if (q.type === 'fill') {
        assert(Array.isArray(q.choices) && q.choices.includes(q.answer), `${n.id} Q${qi} fill answer not in choices`);
      } else if (q.type === 'order') {
        assert(Array.isArray(q.answer) && q.answer.length >= 3, `${n.id} Q${qi} order too short`);
      } else if (q.type === 'spot_error') {
        assert(Array.isArray(q.lines) && q.lines.length >= 3, `${n.id} Q${qi} spot_error lines too short`);
        assert(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.lines.length, `${n.id} Q${qi} invalid spot_error answer`);
      } else if (q.type === 'word_count') {
        const actual = FE.countWordsCPGE(q.sample).count;
        assert(actual === q.answer, `${n.id} Q${qi} word_count mismatch: answer=${q.answer} actual=${actual} ("${q.sample}")`);
        assert(Array.isArray(q.options) && q.options.includes(q.answer), `${n.id} Q${qi} word_count answer not in options`);
      } else if (q.type === 'mini_redact') {
        assert(q.modelAnswer, `${n.id} Q${qi} mini_redact missing modelAnswer`);
        const ev = FE.evaluateMiniRedact(q.modelAnswer, q);
        assert(ev.ok, `${n.id} Q${qi} mini_redact modelAnswer failed check (${ev.wc.count} words): ${ev.errors.join('; ')}`);
      } else {
        assert(false, `Unknown question type ${q.type} in ${n.id}`);
      }
    });
  }
}

assert(lessonCount === 120, `Expected 120 lessons, got ${lessonCount}`);
assert(chestCount === 20, `Expected 20 chests, got ${chestCount}`);
assert(questionCount === 480, `Expected 480 questions, got ${questionCount}`);

console.log('=== VERIFICATION SUMMARY ===');
console.log(`Modules verified : ${jsFiles.length}`);
console.log(`Parcours         : ${PARCOURS.length} unités · ${lessonCount} leçons · ${chestCount} coffres · ${questionCount} questions`);
console.log(`Types questions  :`, typeCounts);
console.log(`Cours            : ${COURSE.length} chapitres`);
console.log(`Résumés CPGE     : ${RESUMES.length} sujets (tous calibrés ±10 %)`);
console.log(`Banque Concours  : ${CONCOURS.subjects.length} dissertations · ${CONCOURS.mockExams.length} épreuves blanches (30 questions)`);
console.log(`Fiches Major     : ${FICHES.flashcards.length} flashcards · ${FICHES.lexique.length} termes · ${FICHES.traps.length} pièges`);

if (failures > 0) {
  console.error(`\n❌ ${failures} failure(s) detected.`);
  process.exit(1);
} else {
  console.log('\n✅ ALL CHECKS PASSED (0 errors)!');
}
