// Build script: assemble tous les modules en un fichier HTML 100% autonome et vérifie la syntaxe JS.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const css = fs.readFileSync(path.join(ROOT, 'src/styles.css'), 'utf8');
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
  <meta name="description" content="Plateforme interactive style Duolingo Rouge pour majorer en Français-Philosophie CPGE sur le thème « Les arcanes de la création » : 20 unités, 120 leçons, 480 questions, cours complet, atelier résumé officiel et 36 sujets de concours." />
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
