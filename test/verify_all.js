// LettresPrépa Major — Suite de Tests Automatisés Complète
// Vérifie la syntaxe de tous les 20 modules JS, le compteur CPGE officiel, les 10 résumés,
// les 12 Analyses Express (96 items Pertinent/Non pertinent), les 4 résumés d'œuvres (30 étapes),
// les 18 études de livres + 16 Q culture + 18 sujets khôlle, les 24 figures + 20 fautes + 16 Q langue,
// les 24 unités / 144 leçons / 24 coffres / 576 questions, 12 chapitres, 36 dissertations, 3 épreuves et 60 flashcards.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const FE = require(path.join(ROOT, 'src/engine/french_engine.js'));
const COURSE = require(path.join(ROOT, 'src/data/course.js'));
const WORKS = require(path.join(ROOT, 'src/data/works_summaries.js'));
const ANALYSES = require(path.join(ROOT, 'src/data/analyses.js'));
const CULTURE = require(path.join(ROOT, 'src/data/culture_books.js'));
const TOOLKIT = require(path.join(ROOT, 'src/data/french_toolkit.js'));
const FICHES = require(path.join(ROOT, 'src/data/major_fiches.js'));
const RESUMES = require(path.join(ROOT, 'src/data/resumes.js'));
const CONCOURS = require(path.join(ROOT, 'src/data/concours.js'));
const PARCOURS = [
  ...require(path.join(ROOT, 'src/data/parcours_part1.js')),
  ...require(path.join(ROOT, 'src/data/parcours_part2.js')),
  ...require(path.join(ROOT, 'src/data/parcours_part3.js')),
  ...require(path.join(ROOT, 'src/data/parcours_part4.js')),
  ...require(path.join(ROOT, 'src/data/parcours_part5.js')),
  ...require(path.join(ROOT, 'src/data/parcours_part6.js'))
];

let failures = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failures++;
  }
}

// 1. Syntax check on all 20 JS files
const jsFiles = [
  'src/engine/french_engine.js',
  'src/data/course.js',
  'src/data/works_summaries.js',
  'src/data/analyses.js',
  'src/data/culture_books.js',
  'src/data/french_toolkit.js',
  'src/data/major_fiches.js',
  'src/data/resumes.js',
  'src/data/concours.js',
  'src/data/parcours_part1.js',
  'src/data/parcours_part2.js',
  'src/data/parcours_part3.js',
  'src/data/parcours_part4.js',
  'src/data/parcours_part5.js',
  'src/data/parcours_part6.js',
  'src/ui/lesson_player.js',
  'src/ui/resume_lab.js',
  'src/ui/analyse_lab.js',
  'src/ui/culture_and_works.js',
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

// 3. Validate Course (12 chapters) & Complete Works Summaries (4 works · 30 parts · 18 quiz Q)
assert(COURSE.length === 12, `Expected 12 course chapters, got ${COURSE.length}`);
const chapterIds = new Set(COURSE.map(c => c.id));
for (const ch of COURSE) {
  assert(ch.title && ch.sections && ch.sections.length >= 2, `Chapter ${ch.id} incomplete`);
}

assert(WORKS.length === 4, `Expected 4 works summaries, got ${WORKS.length}`);
let totalWorkParts = 0;
let totalWorkQuizQ = 0;
for (const w of WORKS) {
  assert(w.title && w.pitch && w.arc && Array.isArray(w.parts) && w.parts.length >= 6, `Work ${w.id} incomplete`);
  totalWorkParts += w.parts.length;
  for (const p of w.parts) {
    assert(p.num && p.title && p.summary && p.quote && p.enjeu, `Work ${w.id} part "${p.num}" missing fields`);
  }
  assert(Array.isArray(w.quickQuiz) && w.quickQuiz.length >= 4, `Work ${w.id} quickQuiz too short`);
  w.quickQuiz.forEach((q, idx) => {
    totalWorkQuizQ++;
    assert(q.answer >= 0 && q.answer < q.options.length && q.explain, `Work ${w.id} quiz Q${idx} invalid`);
  });
}
assert(totalWorkParts === 30, `Expected 30 total work parts (6+6+12+6), got ${totalWorkParts}`);

// 4. Validate 12 Timed Text Analyses (96 pertinent/non-pertinent items)
assert(ANALYSES.length === 12, `Expected 12 analyses, got ${ANALYSES.length}`);
let totalAnalyseItems = 0;
for (const a of ANALYSES) {
  assert(a.segments && a.segments.length >= 3, `Analyse ${a.id} needs >= 3 segments`);
  assert(a.items && a.items.length === 8, `Analyse ${a.id} expected 8 items, got ${a.items ? a.items.length : 0}`);
  let pertCnt = 0;
  let trapCnt = 0;
  for (const it of a.items) {
    totalAnalyseItems++;
    assert(typeof it.pertinent === 'boolean' && it.statement && it.explanation && it.category, `Analyse ${a.id} item ${it.id} incomplete`);
    assert(a.segments.some(s => s.id === it.segRef), `Analyse ${a.id} item ${it.id} invalid segRef ${it.segRef}`);
    if (it.pertinent) pertCnt++;
    else trapCnt++;
  }
  assert(pertCnt >= 3 && trapCnt >= 3, `Analyse ${a.id} should mix >=3 pertinent and >=3 traps (got ${pertCnt}/${trapCnt})`);
  assert(a.problematiques && a.problematiques.length === 3, `Analyse ${a.id} needs 3 problematiques`);
  const goodProbs = a.problematiques.filter(p => p.correct).length;
  assert(goodProbs === 1, `Analyse ${a.id} must have exactly 1 correct problematique, got ${goodProbs}`);
  assert(a.modelPlan && a.modelPlan.length >= 3 && a.modelSynthesis && a.modelSynthesis.length > 100, `Analyse ${a.id} missing model answer`);
}
assert(totalAnalyseItems === 96, `Expected 96 analyse items, got ${totalAnalyseItems}`);

// 5. Validate Culture Books (18 studies + 16 culture quiz + 18 kholle subjects)
assert(CULTURE.books.length === 18, `Expected 18 culture books, got ${CULTURE.books.length}`);
for (const b of CULTURE.books) {
  assert(b.author && b.title && b.summary && b.thesis && b.quote && b.bridges && b.hookExample && b.trap, `Book ${b.id} incomplete`);
}
assert(CULTURE.cultureQuiz.length === 16, `Expected 16 culture quiz questions, got ${CULTURE.cultureQuiz.length}`);
CULTURE.cultureQuiz.forEach((q, idx) => {
  assert(q.answer >= 0 && q.answer < q.options.length && q.explain, `CultureQuiz Q${idx} invalid`);
});
assert(CULTURE.kholleSubjects.length === 18, `Expected 18 kholle subjects, got ${CULTURE.kholleSubjects.length}`);
for (const k of CULTURE.kholleSubjects) {
  assert(k.prompt && Array.isArray(k.guide) && k.guide.length >= 3, `Kholle ${k.id} incomplete`);
}

// 6. Validate French Toolkit (24 figures + 8 connectors + 12 upgrades + 20 grammar traps + 16 quiz)
assert(TOOLKIT.figures.length === 24, `Expected 24 figures of style, got ${TOOLKIT.figures.length}`);
assert(TOOLKIT.connectors.length === 8, `Expected 8 connector groups, got ${TOOLKIT.connectors.length}`);
assert(TOOLKIT.styleUpgrades.length === 12, `Expected 12 style upgrades, got ${TOOLKIT.styleUpgrades.length}`);
assert(TOOLKIT.grammarTraps.length === 20, `Expected 20 grammar traps, got ${TOOLKIT.grammarTraps.length}`);
assert(TOOLKIT.toolkitQuiz.length === 16, `Expected 16 toolkit quiz questions, got ${TOOLKIT.toolkitQuiz.length}`);
TOOLKIT.toolkitQuiz.forEach((q, idx) => {
  assert(q.answer >= 0 && q.answer < q.options.length && q.explain, `ToolkitQuiz Q${idx} invalid`);
});

// 7. Validate 10 Résumés & calibrated model answers
assert(RESUMES.length === 10, `Expected 10 résumés, got ${RESUMES.length}`);
for (const r of RESUMES) {
  const ev = FE.evaluateResume(r.modelResume, r);
  assert(ev.wordStatus === 'ok', `Résumé ${r.id} model out of bounds: ${ev.wc.count} not in [${ev.bounds.min}, ${ev.bounds.max}]`);
  assert(ev.score >= 16, `Résumé ${r.id} model score too low: ${ev.score}/20 (${JSON.stringify(ev.issues)})`);
}

// 8. Validate 36 Dissertations + 3 Mock Exams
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

// 9. Validate Major Fiches (60 flashcards)
assert(FICHES.flashcards.length === 60, `Expected 60 flashcards, got ${FICHES.flashcards.length}`);
assert(FICHES.concoursSpecs.length === 6, `Expected 6 concours specs`);
assert(FICHES.lexique.length === 30, `Expected 30 lexique entries`);
assert(FICHES.traps.length === 15, `Expected 15 jury traps`);
assert(FICHES.leagues.length === 6, `Expected 6 leagues`);

// 10. Validate PWA manifest & icons exist
assert(fs.existsSync(path.join(ROOT, 'manifest.webmanifest')), 'Missing manifest.webmanifest');
assert(fs.existsSync(path.join(ROOT, 'sw.js')), 'Missing sw.js');
assert(fs.existsSync(path.join(ROOT, 'icons/icon-192.png')), 'Missing icons/icon-192.png');
assert(fs.existsSync(path.join(ROOT, 'icons/icon-512.png')), 'Missing icons/icon-512.png');

// 11. Validate all 24 Units · 144 Lessons · 24 Chests · 576 Questions
assert(PARCOURS.length === 24, `Expected 24 units, got ${PARCOURS.length}`);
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

assert(lessonCount === 144, `Expected 144 lessons, got ${lessonCount}`);
assert(chestCount === 24, `Expected 24 chests, got ${chestCount}`);
assert(questionCount === 576, `Expected 576 questions, got ${questionCount}`);

console.log('=== VERIFICATION SUMMARY ===');
console.log(`Modules verified   : ${jsFiles.length}`);
console.log(`Parcours           : ${PARCOURS.length} unités · ${lessonCount} leçons · ${chestCount} coffres · ${questionCount} questions`);
console.log(`Types questions    :`, typeCounts);
console.log(`Analyse Express    : ${ANALYSES.length} extraits chrono · ${totalAnalyseItems} éléments pertinents/pièges expliqués`);
console.log(`Cours & Œuvres     : ${COURSE.length} chapitres · ${WORKS.length} œuvres (${totalWorkParts} chapitres/étapes · ${totalWorkQuizQ} Q quiz)`);
console.log(`Culture & Oral     : ${CULTURE.books.length} études de livres · ${CULTURE.cultureQuiz.length} Q culture · ${CULTURE.kholleSubjects.length} sujets khôlle`);
console.log(`Boîte à Outils     : ${TOOLKIT.figures.length} figures · ${TOOLKIT.grammarTraps.length} fautes CPGE · ${TOOLKIT.toolkitQuiz.length} Q langue`);
console.log(`Résumés CPGE       : ${RESUMES.length} sujets (tous calibrés ±10 %)`);
console.log(`Banque Concours    : ${CONCOURS.subjects.length} dissertations · ${CONCOURS.mockExams.length} épreuves blanches (30 Q)`);
console.log(`Fiches Major       : ${FICHES.flashcards.length} flashcards · ${FICHES.lexique.length} termes · ${FICHES.traps.length} pièges`);

if (failures > 0) {
  console.error(`\n❌ ${failures} failure(s) detected.`);
  process.exit(1);
} else {
  console.log('\n✅ ALL CHECKS PASSED (0 errors)!');
}
