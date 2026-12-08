// Build script: assemble tous les modules en un fichier HTML 100% autonome et vérifie la syntaxe JS.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const css = fs.readFileSync(path.join(ROOT, 'src/styles.css'), 'utf8');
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

const scripts = jsFiles.map(rel => {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  try {
    new Function(src);
  } catch (e) {
    console.error(`Syntax error in ${rel}:`, e);
    process.exit(1);
  }
  const safe = src.replace(/<\/script>/gi, '<\\/script>');
  return `<!-- === ${rel} === -->\n<script>\n${safe}\n</script>`;
}).join('\n\n');

const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>LettresPrépa Major — Les Arcanes de la Création (CPGE 2026-2027) · Parcours Duolingo Rouge</title>
  <meta name="description" content="Plateforme interactive style Duolingo Rouge pour majorer en Français-Philosophie CPGE sur le thème « Les arcanes de la création » : 24 unités, 144 leçons, 576 questions, Analyse Express chronométrée, résumés des œuvres, 18 études de livres, boîte à outils langue/style, atelier résumé officiel et 36 dissertations." />
  <meta name="theme-color" content="#E53935" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 72'%3E%3Cellipse cx='36' cy='40' rx='26' ry='25' fill='%23E53935'/%3E%3Cellipse cx='36' cy='49' rx='15' ry='12' fill='%23FFE5E5'/%3E%3Ccircle cx='26' cy='27' r='9.5' fill='%23fff'/%3E%3Ccircle cx='46' cy='27' r='9.5' fill='%23fff'/%3E%3Ccircle cx='26' cy='26' r='4.2' fill='%231e293b'/%3E%3Ccircle cx='46' cy='26' r='4.2' fill='%231e293b'/%3E%3Cpolygon points='36,32 31,37 41,37' fill='%23FF9600'/%3E%3C/svg%3E" />
  <script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"></script>
  <style>
${css}
  </style>
</head>
<body class="bg-[var(--background)] text-[var(--foreground)] antialiased m-0 p-0">
  <div id="app"></div>

${scripts}
<!-- BUILD_MARKER -->
</body>
</html>
`;

const distDir = path.join(ROOT, 'dist');
fs.mkdirSync(distDir, { recursive: true });
const outPath = path.join(distDir, 'lettresprepa_major.html');
fs.writeFileSync(outPath, html, 'utf8');

const extraTarget = process.argv[2];
if (extraTarget) {
  fs.mkdirSync(path.dirname(extraTarget), { recursive: true });
  fs.writeFileSync(extraTarget, html, 'utf8');
  console.log(`Synced standalone bundle to: ${extraTarget}`);
}

console.log(`Built ${outPath} (${(html.length / 1024).toFixed(1)} KB, ${jsFiles.length} JS modules verified)`);
