// LettresPrépa Major — Moteur Linguistique, Compteur Officiel CPGE, Analyseur de Résumé & Synthé Audio Duolingo

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.FrenchEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // Exceptions lexicalisées qui comptent pour 1 seul mot malgré une apostrophe interne
  const SINGLE_WORD_APOSTROPHE = new Set([
    "aujourd'hui",
    "prud'homme",
    "prud'hommes",
    "prud'homal",
    "prud'homale",
    "prud'homaux",
    "presqu'île",
    "presqu'îles",
    "quelqu'un",
    "quelqu'une",
    "quelqu'uns",
    "quelqu'unes",
    "entr'acte",
    "entr'actes"
  ]);

  // Expressions interdites en résumé CPGE (rupture du pacte d'énonciation)
  const FORBIDDEN_RESUME_PATTERNS = [
    { re: /\bl['’]auteur\b/i, label: "« l'auteur »", tip: "En résumé CPGE, parle à la place de l'auteur sans jamais le nommer : adopte directement son système d'énonciation." },
    { re: /\bce texte\b/i, label: "« ce texte »", tip: "Interdit en résumé ! Ne commente pas le texte de l'extérieur, résume-le de l'intérieur." },
    { re: /\bdans cet extrait\b/i, label: "« dans cet extrait »", tip: "Bannis toute formule métatextuelle : entre immédiatement dans l'argumentation." },
    { re: /\bselon l['’]écrivain\b|\bselon le philosophe\b|\bselon lui\b|\bselon elle\b/i, label: "« selon l'auteur / selon lui »", tip: "Supprime la mise à distance : reprends la thèse directement au présent d'énonciation." },
    { re: /\bil explique que\b|\bil montre que\b|\bil affirme que\b|\bil souligne que\b|\bil démontre que\b|\belle explique que\b|\belle montre que\b|\belle affirme que\b/i, label: "« il/elle explique/montre que »", tip: "Évite le discours rapporté indirect qui gaspille des mots et rompt l'énonciation interne." },
    { re: /\bnous voyons que\b|\bon constate que l['’]auteur\b/i, label: "commentaire externe", tip: "Reste strictement dans la voix du texte source." },
    { re: /\bje pense que\b|\bà mon avis\b|\bpersonnellement\b/i, label: "opinion personnelle", tip: "Aucune opinion personnelle n'est autorisée en résumé : fidélité absolue à la pensée du texte." }
  ];

  // Normalise les apostrophes typographiques et espaces
  function normalizeText(text) {
    return String(text || '')
      .replace(/[\u2018\u2019\u02BC]/g, "'")
      .replace(/[\u2013\u2014]/g, ' — ')
      .replace(/\u00A0/g, ' ')
      .trim();
  }

  /**
   * Décompte officiel des mots pour les concours CPGE (Centrale-Supélec & CCINP).
   * Règles implémentées :
   * 1. Chaque unité séparée par une espace compte pour 1 mot (hors ponctuation pure).
   * 2. Élisions (apostrophe) : l'art = 2 mots (l' + art), d'une = 2, qu'il = 2,
   *    SAUF exceptions soudées reconnues (aujourd'hui = 1, quelqu'un = 1, presqu'île = 1).
   * 3. Traits d'union : chaque élément lexical séparé par un trait d'union compte pour 1 mot
   *    (c'est-à-dire = 4 : c' / est / à / dire ; chef-d'œuvre = 3 : chef / d' / œuvre ; peut-être = 2),
   *    SAUF le -t- euphonique (a-t-il = 2 : a / il ; crée-t-on = 2 : crée / on).
   * 4. Nombres et pourcentages : 500 = 1 mot ; % = 1 mot ; XIXe = 1 mot.
   * 5. Ponctuation seule (.,;:!?«»()[]…) = 0 mot.
   */
  function countWordsCPGE(rawText) {
    const text = normalizeText(rawText);
    if (!text) {
      return { count: 0, tokens: [], rulesTriggered: [] };
    }

    const tokens = [];
    const rulesTriggered = [];
    const ruleSet = new Set();

    function noteRule(code, msg) {
      if (!ruleSet.has(code)) {
        ruleSet.add(code);
        rulesTriggered.push(msg);
      }
    }

    // Découpage en blocs séparés par espaces
    const rawChunks = text.split(/\s+/);

    for (let chunk of rawChunks) {
      // Retire ponctuation de début et de fin (sauf % ou £ ou € collés qu'on gère)
      chunk = chunk.replace(/^[.,;:!?«»""()[\]{}…—–/\\*]+|[.,;:!?«»""()[\]{}…—–/\\*]+$/g, '');
      if (!chunk) continue;

      // Symbole isolé (ex: %, €, £)
      if (/^[%€£$]$/.test(chunk)) {
        tokens.push({ text: chunk, kind: 'symbole' });
        noteRule('sym', 'Les symboles autonomes (%, £, €) comptent pour 1 mot.');
        continue;
      }

      // Nombre suivi immédiatement d'un symbole (ex: 10% ou 500£)
      const numSym = chunk.match(/^(\d+(?:[.,]\d+)?)([%€£$])$/);
      if (numSym) {
        tokens.push({ text: numSym[1], kind: 'nombre' });
        tokens.push({ text: numSym[2], kind: 'symbole' });
        noteRule('numsym', 'Un nombre suivi d\'un symbole (500 £, 10 %) compte pour 2 mots.');
        continue;
      }

      // Vérifie si le bloc entier (en minuscules) est une exception soudée à apostrophe
      const low = chunk.toLowerCase();
      if (SINGLE_WORD_APOSTROPHE.has(low)) {
        tokens.push({ text: chunk, kind: 'exception' });
        noteRule('exc', `« ${chunk} » est une locution soudée reconnue : 1 seul mot.`);
        continue;
      }

      // Découpage sur les traits d'union
      const hyphenParts = chunk.split('-').filter(Boolean);
      if (hyphenParts.length > 1) {
        noteRule('hyphen', 'Chaque élément séparé par un trait d\'union compte pour 1 mot (sauf le -t- euphonique).');
      }

      for (let i = 0; i < hyphenParts.length; i++) {
        let part = hyphenParts[i].replace(/^[.,;:!?«»""()[\]{}…]+|[.,;:!?«»""()[\]{}…]+$/g, '');
        if (!part) continue;

        // Détection du -t- euphonique entre deux éléments (ex: a-t-il, crée-t-elle, va-t-on)
        if (
          hyphenParts.length >= 3 &&
          i > 0 &&
          i < hyphenParts.length - 1 &&
          part.toLowerCase() === 't' &&
          /^(il|ils|elle|elles|on)$/i.test(hyphenParts[i + 1])
        ) {
          noteRule('euphonique', 'Le « -t- » euphonique (ex. « a-t-il ») ne compte pas comme un mot.');
          continue;
        }

        // Exception soudée à l'intérieur d'un composé
        if (SINGLE_WORD_APOSTROPHE.has(part.toLowerCase())) {
          tokens.push({ text: part, kind: 'exception' });
          continue;
        }

        // Gestion des apostrophes internes (élisions : l'art, d'une, qu'on, c'est, qu'aujourd'hui)
        if (part.includes("'")) {
          const firstApo = part.indexOf("'");
          const prefix = part.slice(0, firstApo);
          const rest = part.slice(firstApo + 1);
          if (prefix && rest && SINGLE_WORD_APOSTROPHE.has(rest.toLowerCase())) {
            noteRule('elision', 'L\'apostrophe d\'élision (l\', d\', qu\', c\', s\', n\') sépare 2 mots distincts.');
            noteRule('exc', `« ${rest} » est une locution soudée reconnue : 1 seul mot.`);
            tokens.push({ text: prefix + "'", kind: 'elision' });
            tokens.push({ text: rest, kind: 'exception' });
            continue;
          }
          const apoParts = part.split("'");
          const validApo = apoParts.filter(p => p.length > 0);
          if (validApo.length >= 2) {
            noteRule('elision', 'L\'apostrophe d\'élision (l\', d\', qu\', c\', s\', n\') sépare 2 mots distincts.');
            for (let k = 0; k < validApo.length; k++) {
              const seg = k < validApo.length - 1 ? validApo[k] + "'" : validApo[k];
              tokens.push({ text: seg, kind: k < validApo.length - 1 ? 'elision' : 'mot' });
            }
          } else if (validApo.length === 1) {
            tokens.push({ text: validApo[0], kind: 'mot' });
          }
          continue;
        }

        // Mot standard ou nombre
        if (/[A-Za-zÀ-ÖØ-öø-ÿ0-9]/.test(part)) {
          tokens.push({ text: part, kind: /^\d/.test(part) ? 'nombre' : 'mot' });
        }
      }
    }

    return {
      count: tokens.length,
      tokens,
      rulesTriggered
    };
  }

  /**
   * Calcule la fourchette officielle ±10% (arrondie à l'entier).
   */
  function getWordBounds(target, tolerancePct) {
    const tol = Math.round(target * ((tolerancePct || 10) / 100));
    return {
      target,
      min: target - tol,
      max: target + tol,
      tol
    };
  }

  /**
   * Normalise une chaîne pour comparaison souple (accents, casse, ponctuation).
   */
  function stripAccents(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Analyse complète d'un résumé rédigé par l'étudiant par rapport à un sujet donné.
   */
  function evaluateResume(userText, exercise) {
    const wc = countWordsCPGE(userText);
    const bounds = getWordBounds(exercise.targetWords, exercise.tolerancePct || 10);
    const issues = [];
    const strengths = [];

    // 1. Calibration des mots
    let wordStatus = 'ok';
    if (wc.count === 0) {
      wordStatus = 'empty';
    } else if (wc.count < bounds.min) {
      wordStatus = 'under';
      issues.push({
        severity: 'error',
        title: `Trop court (${wc.count} mots, minimum ${bounds.min})`,
        detail: `Il manque au moins ${bounds.min - wc.count} mots pour entrer dans la fourchette officielle [${bounds.min} ; ${bounds.max}]. Aux concours (Centrale / CCINP), un dépassement de la marge de ±10 % entraîne un malus automatique.`
      });
    } else if (wc.count > bounds.max) {
      wordStatus = 'over';
      issues.push({
        severity: 'error',
        title: `Trop long (${wc.count} mots, maximum ${bounds.max})`,
        detail: `Tu dépasses de ${wc.count - bounds.max} mot(s) la limite haute (${bounds.max}). Condense les relatives, remplace les périphrases par un substantif précis et supprime les exemples illustratifs.`
      });
    } else {
      strengths.push(`Calibration parfaite : ${wc.count} mots (dans la fourchette [${bounds.min} ; ${bounds.max}]).`);
    }

    // 2. Détection des ruptures d'énonciation
    const enonciationErrors = [];
    for (const pat of FORBIDDEN_RESUME_PATTERNS) {
      if (pat.re.test(userText)) {
        enonciationErrors.push(pat);
        issues.push({
          severity: 'error',
          title: `Formule interdite détectée : ${pat.label}`,
          detail: pat.tip
        });
      }
    }
    if (wc.count > 0 && enonciationErrors.length === 0) {
      strengths.push("Respect du système d'énonciation : aucune formule externe (« l'auteur dit que… ») détectée.");
    }

    // 3. Détection de recopie servile (n-grammes de 6 mots identiques au texte source)
    const plagiarized = [];
    if (exercise.sourceText && wc.count >= 6) {
      const srcNorm = stripAccents(exercise.sourceText);
      const userWords = stripAccents(userText).split(' ').filter(Boolean);
      const seen = new Set();
      for (let i = 0; i <= userWords.length - 6; i++) {
        const gram = userWords.slice(i, i + 6).join(' ');
        if (srcNorm.includes(gram) && !seen.has(gram)) {
          seen.add(gram);
          plagiarized.push(gram);
        }
      }
      if (plagiarized.length > 0) {
        issues.push({
          severity: 'warn',
          title: `Risque de collage / recopie (${plagiarized.length} séquence${plagiarized.length > 1 ? 's' : ''})`,
          detail: `Séquence proche du texte source : « ${plagiarized[0]}… ». Reformule avec tes propres tournures syntaxiques (seuls les termes techniques irremplaçables peuvent être repris).`
        });
      } else if (wc.count >= 25) {
        strengths.push('Bonne reformulation : aucune longue séquence recopiée mot à mot du texte source.');
      }
    }

    // 4. Vérification des guillemets (en général à éviter en résumé sauf mot-concept isolé)
    const quoteMatches = userText.match(/[«"][^»"]{15,}[»"]/g);
    if (quoteMatches) {
      issues.push({
        severity: 'warn',
        title: 'Citation trop longue entre guillemets',
        detail: 'En résumé de texte, on ne cite jamais une phrase du texte source : on reformule intégralement.'
      });
    }

    // 5. Couverture des idées-forces du texte
    const normUser = stripAccents(userText);
    const ideaChecks = (exercise.keyIdeas || []).map(idea => {
      const matched = (idea.keywords || []).some(kw => normUser.includes(stripAccents(kw)));
      return {
        label: idea.label,
        matched
      };
    });
    const matchedCount = ideaChecks.filter(x => x.matched).length;
    const totalIdeas = ideaChecks.length;

    if (totalIdeas > 0 && wc.count > 0) {
      if (matchedCount === totalIdeas) {
        strengths.push(`Toutes les articulations majeures (${matchedCount}/${totalIdeas}) semblent présentes.`);
      } else {
        issues.push({
          severity: 'info',
          title: `Articulations conceptuelles repérées : ${matchedCount}/${totalIdeas}`,
          detail: 'Vérifie dans la liste ci-dessous si certaines étapes logiques du texte n\'ont pas été omises (ou reformulées avec un autre lexique).'
        });
      }
    }

    // Score indicatif sur 20 (outil pédagogique)
    let score = 0;
    if (wc.count > 0) {
      score = 6; // base de rédaction
      if (wordStatus === 'ok') score += 5;
      else if (Math.abs(wc.count - bounds.target) <= bounds.tol + 8) score += 2;

      if (enonciationErrors.length === 0) score += 3;
      if (plagiarized.length === 0) score += 2;
      if (totalIdeas > 0) score += Math.round((matchedCount / totalIdeas) * 4);
      score = Math.max(2, Math.min(20, score));
    }

    return {
      wc,
      bounds,
      wordStatus,
      issues,
      strengths,
      ideaChecks,
      score
    };
  }

  /**
   * Vérifie une micro-rédaction dans le lecteur de leçons Duolingo.
   */
  function evaluateMiniRedact(userText, q) {
    const wc = countWordsCPGE(userText);
    const norm = stripAccents(userText);
    const errors = [];

    if (wc.count === 0) {
      return { ok: false, wc, errors: ['Écris ta proposition avant de valider.'] };
    }
    if (q.maxWords && wc.count > q.maxWords) {
      errors.push(`Trop long : ${wc.count} mots (maximum autorisé : ${q.maxWords} mots).`);
    }
    if (q.minWords && wc.count < q.minWords) {
      errors.push(`Trop court : ${wc.count} mots (minimum attendu : ${q.minWords} mots).`);
    }
    if (q.forbidExternal) {
      for (const pat of FORBIDDEN_RESUME_PATTERNS) {
        if (pat.re.test(userText)) {
          errors.push(`Formule interdite en résumé détectée : ${pat.label}.`);
          break;
        }
      }
    }
    if (q.requiredGroups && q.requiredGroups.length) {
      const missing = [];
      for (const grp of q.requiredGroups) {
        const hit = grp.words.some(w => norm.includes(stripAccents(w)));
        if (!hit) missing.push(grp.concept);
      }
      if (missing.length > 0) {
        errors.push(`Notion(s) clé(s) à faire apparaître : ${missing.join(', ')}.`);
      }
    }

    return {
      ok: errors.length === 0,
      wc,
      errors
    };
  }

  // ---- SYNTHÉTISEUR AUDIO DUOLINGO (100% Web Audio API, zéro dépendance) ----
  let audioCtx = null;
  let soundEnabled = true;

  function ensureAudio() {
    if (!soundEnabled || typeof window === 'undefined') return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try { audioCtx = new Ctx(); } catch (e) { return null; }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, startOffset, type, gainVal) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + (startOffset || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.12, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const Sound = {
    isEnabled() { return soundEnabled; },
    setEnabled(v) { soundEnabled = !!v; },
    correct() {
      playTone(587.33, 0.13, 0, 'triangle', 0.13);     // D5
      playTone(880.0, 0.22, 0.09, 'triangle', 0.15);   // A5
    },
    wrong() {
      playTone(233.08, 0.16, 0, 'sawtooth', 0.07);     // Bb3
      playTone(196.0, 0.24, 0.12, 'sawtooth', 0.07);   // G3
    },
    fanfare() {
      playTone(523.25, 0.14, 0, 'triangle', 0.14);     // C5
      playTone(659.25, 0.14, 0.11, 'triangle', 0.14);  // E5
      playTone(783.99, 0.16, 0.22, 'triangle', 0.14);  // G5
      playTone(1046.5, 0.35, 0.34, 'triangle', 0.16);  // C6
    },
    pop() {
      playTone(440, 0.06, 0, 'sine', 0.06);
    }
  };

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatProse(text) {
    if (!text) return '';
    return escapeHtml(text)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code class="inline-term">$1</code>')
      .replace(/\n/g, '<br/>');
  }

  return {
    countWordsCPGE,
    getWordBounds,
    evaluateResume,
    evaluateMiniRedact,
    stripAccents,
    escapeHtml,
    formatProse,
    Sound
  };
});
