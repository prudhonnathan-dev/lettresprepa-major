// LettresPrépa Major — Lecteur de Leçons Interactif Style Duolingo
// 7 types de questions (mcq, pairs, fill, order, spot_error, word_count, mini_redact)
// Vies, Combo, Révision d'erreurs, Raccourcis clavier, Décomposition CPGE & Sons WebAudio.

(function (root) {
  'use strict';

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const PRAISE = [
    'Impeccable !',
    'Réflexe de Major !',
    'Précision chirurgicale !',
    'Niveau Ulm / X !',
    'Brillant !',
    'Exactement !'
  ];

  function mascotSvg(mood, size) {
    mood = mood || 'happy';
    size = size || 64;
    // Minerve — chouette d'Athéna rouge carmin Duolingo (#E53935) avec petite plume dorée
    const eyeExpr = mood === 'sad'
      ? `<path d="M22 28 Q26 24 30 28" stroke="#1e293b" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M42 28 Q46 24 50 28" stroke="#1e293b" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
      : mood === 'celebrate'
        ? `<path d="M21 27 Q26 21 31 27" stroke="#1e293b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M41 27 Q46 21 51 27" stroke="#1e293b" stroke-width="3" fill="none" stroke-linecap="round"/>`
        : `<circle cx="26" cy="26" r="4.2" fill="#0f172a"/><circle cx="27.5" cy="24.5" r="1.4" fill="#fff"/><circle cx="46" cy="26" r="4.2" fill="#0f172a"/><circle cx="47.5" cy="24.5" r="1.4" fill="#fff"/>`;
    const mouth = mood === 'sad'
      ? `<path d="M31 41 Q36 37 41 41" stroke="#c2410c" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : `<polygon points="36,32 31,37 41,37" fill="#FF9600"/><path d="M32 38 Q36 42 40 38" stroke="#d97706" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const crown = mood === 'celebrate'
      ? `<polygon points="24,11 29,4 36,9 43,4 48,11" fill="#FFC800" stroke="#E5A400" stroke-width="1.5" stroke-linejoin="round"/>`
      : '';
    const quill = `<path d="M58 46 Q67 34 64 22 Q57 29 55 43 Z" fill="#FFC800" stroke="#D97706" stroke-width="1.2"/><line x1="56" y1="45" x2="63" y2="25" stroke="#B45309" stroke-width="1.2"/>`;
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 72 72" fill="none" aria-hidden="true" class="minerve-svg minerve-${mood}">
        ${crown}
        <ellipse cx="36" cy="40" rx="25" ry="24" fill="#E53935"/>
        <path d="M13 34 C13 18 23 10 36 10 C49 10 59 18 59 34 C59 22 49 16 36 16 C23 16 13 22 13 34Z" fill="#FF6B6B"/>
        <polygon points="15,18 23,12 25,22" fill="#B71C1C"/>
        <polygon points="57,18 49,12 47,22" fill="#B71C1C"/>
        <ellipse cx="36" cy="49" rx="15" ry="12" fill="#FFE5E5"/>
        <circle cx="26" cy="27" r="9.5" fill="#ffffff"/>
        <circle cx="46" cy="27" r="9.5" fill="#ffffff"/>
        ${eyeExpr}
        ${mouth}
        ${quill}
        <ellipse cx="26" cy="63" rx="6" ry="3.2" fill="#FF9600"/>
        <ellipse cx="46" cy="63" rx="6" ry="3.2" fill="#FF9600"/>
      </svg>
    `;
  }

  function launchLesson(config) {
    const H = config.helpers;
    const FE = window.FrenchEngine;

    const old = document.getElementById('duo-lesson-overlay');
    if (old) old.remove();

    const mode = config.mode || 'lesson'; // 'lesson' | 'skip' | 'hearts' | 'mistakes'
    const usesHearts = (mode === 'lesson' || mode === 'skip') && !H.isInfiniteHearts();
    const origQuestions = (config.questions || []).map((q, idx) => ({ ...q, _uid: `${config.nodeId || mode}_${idx}` }));
    if (!origQuestions.length) return;

    const queue = origQuestions.slice();
    const totalUnique = origQuestions.length;
    let completedCount = 0;
    let attempts = 0;
    let correctAttempts = 0;
    let combo = 0;
    let maxCombo = 0;
    let mistakesInSession = 0;
    let phase = 'answering'; // 'answering' | 'checked_ok' | 'checked_ko' | 'out_of_hearts' | 'done'
    let feedbackInfo = null;
    let currentState = null;
    let keyListener = null;

    const overlay = document.createElement('div');
    overlay.id = 'duo-lesson-overlay';
    overlay.className = 'duo-lesson-overlay';
    document.body.appendChild(overlay);
    document.body.classList.add('duo-modal-open');

    function cleanup() {
      if (keyListener) document.removeEventListener('keydown', keyListener);
      document.body.classList.remove('duo-modal-open');
      overlay.remove();
    }

    function initQuestionState(q) {
      if (q.type === 'mcq') {
        return { selected: null };
      }
      if (q.type === 'pairs') {
        const left = q.pairs.map((p, idx) => ({ id: idx, txt: p[0], matched: false }));
        const right = shuffle(q.pairs.map((p, idx) => ({ id: idx, txt: p[1], matched: false })));
        return { left, right, selLeft: null, selRight: null, wrongPair: null };
      }
      if (q.type === 'fill') {
        return { selected: null, choices: shuffle(q.choices) };
      }
      if (q.type === 'order') {
        const pool = shuffle([...q.answer, ...(q.distractors || [])]).map((txt, idx) => ({ id: idx, txt, used: false }));
        return { pool, picked: [] };
      }
      if (q.type === 'spot_error') {
        return { selectedLine: null };
      }
      if (q.type === 'word_count') {
        return { selected: null };
      }
      if (q.type === 'mini_redact') {
        return { text: q.starter || '', showHint: false, lastEval: null };
      }
      return {};
    }

    currentState = initQuestionState(queue[0]);

    function renderHeader() {
      const pct = Math.min(100, Math.round((completedCount / totalUnique) * 100));
      const hearts = H.getHearts();
      const inf = H.isInfiniteHearts();
      const soundOn = FE.Sound.isEnabled();
      const heartDisplay = mode === 'hearts'
        ? `<span class="dl-mode-pill">❤️ Entraînement Cœur</span>`
        : mode === 'mistakes'
          ? `<span class="dl-mode-pill">🔁 Révision Erreurs</span>`
          : `<div class="dl-hearts ${hearts <= 1 && !inf ? 'dl-hearts-low' : ''}" id="dl-hearts-box" title="Vies restantes">
              <span class="dl-heart-ico">❤️</span>
              <span class="dl-heart-num">${inf ? '∞' : hearts}</span>
            </div>`;
      return `
        <header class="dl-top">
          <button class="dl-close" id="dl-close-btn" type="button" aria-label="Quitter la leçon">✕</button>
          <div class="dl-progress-wrap">
            <div class="dl-progress-track">
              <div class="dl-progress-fill" style="width:${Math.max(5, pct)}%">
                <div class="dl-progress-shine"></div>
              </div>
            </div>
            ${combo >= 2 ? `<div class="dl-combo-pill">🔥 ${combo} D'AFFILÉE !</div>` : ''}
          </div>
          <button class="dl-sound-btn" id="dl-sound-btn" type="button" title="${soundOn ? 'Couper les sons' : 'Activer les sons'}">${soundOn ? '🔊' : '🔇'}</button>
          ${heartDisplay}
        </header>
      `;
    }

    function isReadyToCheck(q) {
      if (q.type === 'mcq') return currentState.selected !== null;
      if (q.type === 'pairs') return currentState.left.every(x => x.matched);
      if (q.type === 'fill') return currentState.selected !== null;
      if (q.type === 'order') return currentState.picked.length > 0;
      if (q.type === 'spot_error') return currentState.selectedLine !== null;
      if (q.type === 'word_count') return currentState.selected !== null;
      if (q.type === 'mini_redact') return currentState.text.trim().length >= 8;
      return false;
    }

    function renderWordBreakdown(sample) {
      const res = FE.countWordsCPGE(sample);
      const pills = res.tokens.map((t, i) => `
        <span class="wc-tok wc-tok-${t.kind}"><span class="wc-tok-idx">${i + 1}</span>${FE.escapeHtml(t.text)}</span>
      `).join('');
      return `
        <div class="wc-breakdown">
          <div class="wc-breakdown-head">Décompte officiel CPGE : <strong>${res.count} mots</strong></div>
          <div class="wc-breakdown-pills">${pills}</div>
        </div>
      `;
    }

    function renderQuestionBody(q) {
      const typeLabels = {
        mcq: 'CHOIX MULTIPLE',
        pairs: 'ASSOCIE LES PAIRES',
        fill: 'COMPLÈTE LA CITATION / FORMULE',
        order: 'CONSTRUIS LA FORMULATION',
        spot_error: 'CHASSE AU CONTRESENS',
        word_count: 'DÉCOMPTE OFFICIEL CPGE',
        mini_redact: 'ATELIER MICRO-RÉDACTION'
      };
      const badge = `<div class="dl-q-kicker ${q.type === 'mini_redact' ? 'dl-kicker-redact' : ''}"><span class="dl-q-dot"></span>${typeLabels[q.type] || 'EXERCICE'}</div>`;
      const promptHtml = `
        <div class="dl-prompt-row">
          <div class="dl-prompt-mascot">${mascotSvg(phase === 'checked_ok' ? 'celebrate' : phase === 'checked_ko' ? 'sad' : 'happy', 56)}</div>
          <div class="dl-prompt-bubble">
            ${badge}
            <h2 class="dl-prompt-title">${FE.formatProse(q.prompt)}</h2>
          </div>
        </div>
      `;

      const locked = phase !== 'answering';

      if (q.type === 'mcq') {
        const excerptHtml = q.excerpt
          ? `<blockquote class="dl-excerpt">${FE.formatProse(q.excerpt)}</blockquote>`
          : '';
        const opts = q.options.map((opt, idx) => {
          let cls = 'dl-opt';
          if (currentState.selected === idx) cls += ' selected';
          if (locked) {
            if (idx === q.answer) cls += ' is-correct';
            else if (currentState.selected === idx) cls += ' is-wrong';
          }
          return `
            <button type="button" class="${cls}" data-mcq="${idx}" ${locked ? 'disabled' : ''}>
              <span class="dl-opt-key">${idx + 1}</span>
              <span class="dl-opt-txt">${FE.formatProse(opt)}</span>
            </button>
          `;
        }).join('');
        return `${promptHtml}${excerptHtml}<div class="dl-mcq-grid">${opts}</div>`;
      }

      if (q.type === 'pairs') {
        const leftCol = currentState.left.map(item => {
          let cls = 'dl-pair-btn';
          if (item.matched) cls += ' matched';
          else if (currentState.selLeft === item.id) cls += ' selected';
          if (currentState.wrongPair && currentState.wrongPair.l === item.id) cls += ' wrong-flash';
          return `<button type="button" class="${cls}" data-pl="${item.id}" ${item.matched || locked ? 'disabled' : ''}>${FE.formatProse(item.txt)}</button>`;
        }).join('');
        const rightCol = currentState.right.map(item => {
          let cls = 'dl-pair-btn';
          if (item.matched) cls += ' matched';
          else if (currentState.selRight === item.id) cls += ' selected';
          if (currentState.wrongPair && currentState.wrongPair.r === item.id) cls += ' wrong-flash';
          return `<button type="button" class="${cls}" data-pr="${item.id}" ${item.matched || locked ? 'disabled' : ''}>${FE.formatProse(item.txt)}</button>`;
        }).join('');
        return `
          ${promptHtml}
          <div class="dl-pairs-grid">
            <div class="dl-pairs-col">${leftCol}</div>
            <div class="dl-pairs-col">${rightCol}</div>
          </div>
          <p class="dl-pairs-hint">Clique un élément à gauche puis son correspondant à droite.</p>
        `;
      }

      if (q.type === 'fill') {
        const slotTxt = currentState.selected !== null ? FE.escapeHtml(currentState.selected) : '________';
        const slotCls = currentState.selected !== null ? 'dl-fill-slot filled' : 'dl-fill-slot';
        const refTag = q.ref ? `<div class="dl-quote-ref">— ${FE.escapeHtml(q.ref)}</div>` : '';
        const choices = currentState.choices.map((ch, idx) => {
          let cls = 'dl-chip-choice';
          if (currentState.selected === ch) cls += ' selected';
          if (locked) {
            if (ch === q.answer) cls += ' is-correct';
            else if (currentState.selected === ch) cls += ' is-wrong';
          }
          return `<button type="button" class="${cls}" data-fill="${idx}" ${locked ? 'disabled' : ''}>${FE.escapeHtml(ch)}</button>`;
        }).join('');
        return `
          ${promptHtml}
          <div class="dl-quote-card">
            <div class="dl-quote-body">${FE.formatProse(q.textBefore)}<span class="${slotCls}">${slotTxt}</span>${FE.formatProse(q.textAfter)}</div>
            ${refTag}
          </div>
          <div class="dl-chip-row">${choices}</div>
        `;
      }

      if (q.type === 'order') {
        const pickedHtml = currentState.picked.length
          ? currentState.picked.map((tok, idx) => `
              <button type="button" class="dl-tile dl-tile-picked" data-unpick="${idx}" ${locked ? 'disabled' : ''}>${FE.escapeHtml(tok.txt)}</button>
            `).join('')
          : `<span class="dl-order-placeholder">Clique les blocs ci-dessous dans l'ordre exact…</span>`;
        const poolHtml = currentState.pool.map(tok => `
          <button type="button" class="dl-tile ${tok.used ? 'used' : ''}" data-pick="${tok.id}" ${tok.used || locked ? 'disabled' : ''}>${FE.escapeHtml(tok.txt)}</button>
        `).join('');
        return `
          ${promptHtml}
          <div class="dl-order-zone">${pickedHtml}</div>
          <div class="dl-tile-bank">${poolHtml}</div>
        `;
      }

      if (q.type === 'spot_error') {
        const lines = q.lines.map((ln, idx) => {
          let cls = 'dl-copy-line';
          if (currentState.selectedLine === idx) cls += ' selected';
          if (locked) {
            if (idx === q.answer) cls += ' is-correct';
            else if (currentState.selectedLine === idx) cls += ' is-wrong';
          }
          return `
            <button type="button" class="${cls}" data-line="${idx}" ${locked ? 'disabled' : ''}>
              <span class="dl-copy-num">${idx + 1}</span>
              <span class="dl-copy-txt">${FE.formatProse(ln)}</span>
            </button>
          `;
        }).join('');
        return `
          ${promptHtml}
          <div class="dl-copy-sheet">
            <div class="dl-copy-sheet-head">📄 Extrait de copie CPGE — clique sur la phrase fautive</div>
            ${lines}
          </div>
        `;
      }

      if (q.type === 'word_count') {
        const opts = q.options.map((num, idx) => {
          let cls = 'dl-wc-btn';
          if (currentState.selected === num) cls += ' selected';
          if (locked) {
            if (num === q.answer) cls += ' is-correct';
            else if (currentState.selected === num) cls += ' is-wrong';
          }
          return `
            <button type="button" class="${cls}" data-wc="${num}" ${locked ? 'disabled' : ''}>
              <span class="dl-wc-key">${idx + 1}</span>
              <span class="dl-wc-val">${num}</span>
              <span class="dl-wc-lbl">mots</span>
            </button>
          `;
        }).join('');
        const breakdown = locked ? renderWordBreakdown(q.sample) : '';
        return `
          ${promptHtml}
          <div class="dl-wc-sample">« ${FE.escapeHtml(q.sample)} »</div>
          <div class="dl-wc-grid">${opts}</div>
          ${breakdown}
        `;
      }

      if (q.type === 'mini_redact') {
        const wc = FE.countWordsCPGE(currentState.text);
        const inRange = (!q.minWords || wc.count >= q.minWords) && (!q.maxWords || wc.count <= q.maxWords);
        const rangeLabel = `${q.minWords || 1}–${q.maxWords || 40} mots`;
        const wcCls = wc.count === 0 ? '' : inRange ? 'wc-ok' : 'wc-bad';
        const hintHtml = currentState.showHint
          ? `<div class="dl-hint-box">💡 <strong>Notions attendues :</strong> ${(q.requiredGroups || []).map(g => FE.escapeHtml(g.concept)).join(' · ')}${q.forbidExternal ? ' · <strong>Attention :</strong> énonciation interne (jamais « l\'auteur dit que »).' : ''}</div>`
          : '';
        const modelHtml = locked && q.modelAnswer
          ? `<div class="dl-model-box"><strong>✨ Proposition Major (${FE.countWordsCPGE(q.modelAnswer).count} mots) :</strong><p>${FE.escapeHtml(q.modelAnswer)}</p></div>`
          : '';
        return `
          ${promptHtml}
          <div class="dl-source-box">${FE.formatProse(q.sourceExcerpt)}</div>
          <div class="dl-redact-wrap">
            <div class="dl-redact-bar">
              <span class="dl-redact-wc ${wcCls}" id="dl-redact-wc">🔢 <strong>${wc.count}</strong> mots <span class="muted">(cible : ${rangeLabel})</span></span>
              ${!locked ? `<button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="dl-hint-btn">💡 Indice</button>` : ''}
            </div>
            <textarea id="dl-redact-ta" class="dl-redact-ta" rows="4" placeholder="Rédige ici ta formulation concise et précise…" ${locked ? 'disabled' : ''}>${FE.escapeHtml(currentState.text)}</textarea>
          </div>
          ${hintHtml}
          ${modelHtml}
        `;
      }

      return promptHtml;
    }

    function renderFooter(q) {
      if (phase === 'answering') {
        const ready = isReadyToCheck(q);
        return `
          <footer class="dl-foot">
            <div class="dl-foot-inner">
              <button type="button" class="duo-btn duo-btn-ghost" id="dl-skip-q-btn">PASSER</button>
              <button type="button" class="duo-btn duo-btn-green" id="dl-check-btn" ${ready ? '' : 'disabled'}>VÉRIFIER</button>
            </div>
          </footer>
        `;
      }
      if (phase === 'checked_ok') {
        return `
          <footer class="dl-foot dl-foot-ok">
            <div class="dl-foot-inner">
              <div class="dl-fb">
                <div class="dl-fb-ico ok">✓</div>
                <div class="dl-fb-body">
                  <div class="dl-fb-title">${FE.escapeHtml(feedbackInfo.title)}</div>
                  <div class="dl-fb-txt">${FE.formatProse(feedbackInfo.explain)}</div>
                </div>
              </div>
              <button type="button" class="duo-btn duo-btn-green" id="dl-next-btn">CONTINUER</button>
            </div>
          </footer>
        `;
      }
      if (phase === 'checked_ko') {
        return `
          <footer class="dl-foot dl-foot-ko">
            <div class="dl-foot-inner">
              <div class="dl-fb">
                <div class="dl-fb-ico ko">✕</div>
                <div class="dl-fb-body">
                  <div class="dl-fb-title">${FE.escapeHtml(feedbackInfo.title)}</div>
                  ${feedbackInfo.correctLabel ? `<div class="dl-fb-ans"><strong>Bonne réponse :</strong> ${FE.formatProse(feedbackInfo.correctLabel)}</div>` : ''}
                  <div class="dl-fb-txt">${FE.formatProse(feedbackInfo.explain)}</div>
                </div>
              </div>
              <button type="button" class="duo-btn duo-btn-red" id="dl-next-btn">COMPRIS</button>
            </div>
          </footer>
        `;
      }
      return '';
    }

    function renderOutOfHearts() {
      const gems = H.getGems();
      return `
        <div class="dl-center-modal">
          <div class="dl-ooh-card">
            ${mascotSvg('sad', 96)}
            <h2>Tu n'as plus de cœurs !</h2>
            <p>Pas de panique : recharge tes vies gratuitement en t'entraînant, utilise tes gemmes, ou active les Vies Infinies pour réviser sans frein avant un DS !</p>
            <div class="dl-ooh-actions">
              <button type="button" class="duo-btn duo-btn-green btn-full-duo" id="ooh-practice">❤️ ENTRAÎNEMENT CŒUR GRATUIT (+2 ❤️)</button>
              <button type="button" class="duo-btn duo-btn-blue btn-full-duo" id="ooh-refill" ${gems < 200 ? 'disabled' : ''}>💎 RECHARGER 5 CŒURS (200 💎 · tu as ${gems} 💎)</button>
              <button type="button" class="duo-btn duo-btn-amber btn-full-duo" id="ooh-inf">∞ ACTIVER VIES INFINIES (VEILLE DE DS)</button>
              <button type="button" class="duo-btn duo-btn-ghost btn-full-duo" id="ooh-quit">REVENIR AU PARCOURS</button>
            </div>
          </div>
        </div>
      `;
    }

    function renderDone() {
      const acc = attempts > 0 ? Math.round((correctAttempts / attempts) * 100) : 100;
      const mult = H.isBoostActive() ? 2 : 1;
      const baseXp = config.xpReward || 20;
      const bonusXp = mistakesInSession === 0 ? 10 : 0;
      const earnedXp = (baseXp + bonusXp) * mult;
      const earnedGems = config.gemsReward || (mistakesInSession === 0 ? 15 : 8);

      return `
        <div class="dl-center-modal">
          <div class="dl-done-card">
            ${mascotSvg('celebrate', 108)}
            <h2 class="dl-done-title">${mode === 'hearts' ? 'Cœurs restaurés !' : mode === 'mistakes' ? 'Erreurs corrigées !' : 'Leçon terminée !'}</h2>
            <p class="dl-done-sub">${FE.escapeHtml(config.title)}${mult === 2 ? ' · ⚡ Boost XP ×2 actif !' : ''}</p>
            <div class="dl-done-stats">
              <div class="dl-stat-box stat-xp">
                <div class="dl-stat-k">XP GAGNÉS</div>
                <div class="dl-stat-v">+${earnedXp} XP</div>
              </div>
              <div class="dl-stat-box stat-acc">
                <div class="dl-stat-k">PRÉCISION</div>
                <div class="dl-stat-v">${acc} %</div>
              </div>
              <div class="dl-stat-box stat-gems">
                <div class="dl-stat-k">GEMMES</div>
                <div class="dl-stat-v">+${earnedGems} 💎</div>
              </div>
            </div>
            ${mistakesInSession === 0 ? `<div class="dl-perfect-pill">✨ SANS-FAUTE MAJOR (+${10 * mult} XP BONUS) !</div>` : `<div class="dl-combo-rec">🔥 Meilleure série : ${maxCombo} d'affilée</div>`}
            <button type="button" class="duo-btn duo-btn-green btn-full-duo" id="dl-finish-btn">CONTINUER</button>
          </div>
        </div>
      `;
    }

    function checkCurrentQuestion(skipped) {
      const q = queue[0];
      attempts++;
      let ok = false;
      let correctLabel = '';
      let extraExplain = q.explain || '';

      if (!skipped) {
        if (q.type === 'mcq') {
          ok = currentState.selected === q.answer;
          correctLabel = q.options[q.answer];
        } else if (q.type === 'pairs') {
          ok = currentState.left.every(x => x.matched);
        } else if (q.type === 'fill') {
          ok = currentState.selected === q.answer;
          correctLabel = q.answer;
        } else if (q.type === 'order') {
          const pickedTexts = currentState.picked.map(t => t.txt);
          ok = pickedTexts.length === q.answer.length && pickedTexts.every((v, i) => v === q.answer[i]);
          correctLabel = q.answer.join(' ');
        } else if (q.type === 'spot_error') {
          ok = currentState.selectedLine === q.answer;
          correctLabel = `Phrase ${q.answer + 1} : ${q.lines[q.answer]}`;
        } else if (q.type === 'word_count') {
          ok = currentState.selected === q.answer;
          correctLabel = `${q.answer} mots`;
        } else if (q.type === 'mini_redact') {
          const ev = FE.evaluateMiniRedact(currentState.text, q);
          currentState.lastEval = ev;
          ok = ev.ok;
          if (!ok) {
            correctLabel = ev.errors.join(' ');
          }
        }
      } else {
        if (q.type === 'mcq') correctLabel = q.options[q.answer];
        else if (q.type === 'fill') correctLabel = q.answer;
        else if (q.type === 'order') correctLabel = q.answer.join(' ');
        else if (q.type === 'spot_error') correctLabel = `Phrase ${q.answer + 1}`;
        else if (q.type === 'word_count') correctLabel = `${q.answer} mots`;
        else if (q.type === 'mini_redact') correctLabel = q.modelAnswer || '';
      }

      if (ok) {
        FE.Sound.correct();
        correctAttempts++;
        combo++;
        if (combo > maxCombo) maxCombo = combo;
        if (mode === 'mistakes') H.clearMistake(q._uid);
        phase = 'checked_ok';
        feedbackInfo = {
          title: PRAISE[(correctAttempts - 1) % PRAISE.length],
          explain: extraExplain
        };
      } else {
        FE.Sound.wrong();
        combo = 0;
        mistakesInSession++;
        H.recordMistake({
          uid: q._uid,
          unitId: config.unitId,
          lessonTitle: config.title,
          question: q
        });
        if (usesHearts) {
          H.loseHeart();
        }
        phase = 'checked_ko';
        feedbackInfo = {
          title: skipped ? 'Question passée (elle reviendra en fin de leçon)' : 'Pas tout à fait !',
          correctLabel,
          explain: extraExplain
        };
      }

      render();
    }

    function advanceQuestion() {
      const finishedQ = queue.shift();
      if (phase === 'checked_ok') {
        completedCount++;
      } else if (phase === 'checked_ko') {
        if (usesHearts && H.getHearts() <= 0) {
          phase = 'out_of_hearts';
          render();
          return;
        }
        // Remet la question ratée à la fin de la file (signature Duolingo !)
        if (!finishedQ._retried) {
          queue.push({ ...finishedQ, _retried: true });
        } else {
          completedCount++;
        }
      }

      if (queue.length === 0) {
        FE.Sound.fanfare();
        phase = 'done';
        render();
        return;
      }

      phase = 'answering';
      feedbackInfo = null;
      currentState = initQuestionState(queue[0]);
      render();
    }

    function bindEvents() {
      const closeBtn = overlay.querySelector('#dl-close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          cleanup();
          if (config.onExit) config.onExit();
        });
      }

      const soundBtn = overlay.querySelector('#dl-sound-btn');
      if (soundBtn) {
        soundBtn.addEventListener('click', () => {
          FE.Sound.setEnabled(!FE.Sound.isEnabled());
          if (H.onSoundToggle) H.onSoundToggle(FE.Sound.isEnabled());
          render();
        });
      }

      if (phase === 'out_of_hearts') {
        overlay.querySelector('#ooh-practice').addEventListener('click', () => {
          cleanup();
          if (H.launchHeartPractice) H.launchHeartPractice();
        });
        const refillBtn = overlay.querySelector('#ooh-refill');
        if (refillBtn) {
          refillBtn.addEventListener('click', () => {
            if (H.refillHeartsWithGems()) {
              phase = 'answering';
              currentState = initQuestionState(queue[0]);
              render();
            }
          });
        }
        overlay.querySelector('#ooh-inf').addEventListener('click', () => {
          H.enableInfiniteHearts();
          phase = 'answering';
          currentState = initQuestionState(queue[0]);
          render();
        });
        overlay.querySelector('#ooh-quit').addEventListener('click', () => {
          cleanup();
          if (config.onExit) config.onExit();
        });
        return;
      }

      if (phase === 'done') {
        overlay.querySelector('#dl-finish-btn').addEventListener('click', () => {
          const mult = H.isBoostActive() ? 2 : 1;
          const baseXp = config.xpReward || 20;
          const bonusXp = mistakesInSession === 0 ? 10 : 0;
          const earnedXp = (baseXp + bonusXp) * mult;
          const earnedGems = config.gemsReward || (mistakesInSession === 0 ? 15 : 8);
          cleanup();
          if (config.onComplete) {
            config.onComplete({
              xp: earnedXp,
              gems: earnedGems,
              perfect: mistakesInSession === 0,
              accuracy: attempts > 0 ? Math.round((correctAttempts / attempts) * 100) : 100
            });
          }
        });
        return;
      }

      const q = queue[0];

      if (phase === 'answering') {
        if (q.type === 'mcq') {
          overlay.querySelectorAll('[data-mcq]').forEach(btn => {
            btn.addEventListener('click', () => {
              FE.Sound.pop();
              currentState.selected = Number(btn.dataset.mcq);
              render();
            });
          });
        }

        if (q.type === 'pairs') {
          function tryMatch() {
            if (currentState.selLeft === null || currentState.selRight === null) return;
            if (currentState.selLeft === currentState.selRight) {
              FE.Sound.pop();
              const l = currentState.left.find(x => x.id === currentState.selLeft);
              const r = currentState.right.find(x => x.id === currentState.selRight);
              if (l) l.matched = true;
              if (r) r.matched = true;
              currentState.selLeft = null;
              currentState.selRight = null;
              currentState.wrongPair = null;
              if (currentState.left.every(x => x.matched)) {
                checkCurrentQuestion(false);
                return;
              }
              render();
            } else {
              FE.Sound.wrong();
              currentState.wrongPair = { l: currentState.selLeft, r: currentState.selRight };
              currentState.selLeft = null;
              currentState.selRight = null;
              render();
              setTimeout(() => {
                if (currentState && currentState.wrongPair) {
                  currentState.wrongPair = null;
                  render();
                }
              }, 420);
            }
          }
          overlay.querySelectorAll('[data-pl]').forEach(btn => {
            btn.addEventListener('click', () => {
              currentState.selLeft = Number(btn.dataset.pl);
              tryMatch();
              if (phase === 'answering') render();
            });
          });
          overlay.querySelectorAll('[data-pr]').forEach(btn => {
            btn.addEventListener('click', () => {
              currentState.selRight = Number(btn.dataset.pr);
              tryMatch();
              if (phase === 'answering') render();
            });
          });
        }

        if (q.type === 'fill') {
          overlay.querySelectorAll('[data-fill]').forEach(btn => {
            btn.addEventListener('click', () => {
              FE.Sound.pop();
              currentState.selected = currentState.choices[Number(btn.dataset.fill)];
              render();
            });
          });
        }

        if (q.type === 'order') {
          overlay.querySelectorAll('[data-pick]').forEach(btn => {
            btn.addEventListener('click', () => {
              FE.Sound.pop();
              const id = Number(btn.dataset.pick);
              const tok = currentState.pool.find(t => t.id === id);
              if (tok && !tok.used) {
                tok.used = true;
                currentState.picked.push(tok);
                render();
              }
            });
          });
          overlay.querySelectorAll('[data-unpick]').forEach(btn => {
            btn.addEventListener('click', () => {
              FE.Sound.pop();
              const idx = Number(btn.dataset.unpick);
              const removed = currentState.picked.splice(idx, 1)[0];
              if (removed) {
                const orig = currentState.pool.find(t => t.id === removed.id);
                if (orig) orig.used = false;
              }
              render();
            });
          });
        }

        if (q.type === 'spot_error') {
          overlay.querySelectorAll('[data-line]').forEach(btn => {
            btn.addEventListener('click', () => {
              FE.Sound.pop();
              currentState.selectedLine = Number(btn.dataset.line);
              render();
            });
          });
        }

        if (q.type === 'word_count') {
          overlay.querySelectorAll('[data-wc]').forEach(btn => {
            btn.addEventListener('click', () => {
              FE.Sound.pop();
              currentState.selected = Number(btn.dataset.wc);
              render();
            });
          });
        }

        if (q.type === 'mini_redact') {
          const ta = overlay.querySelector('#dl-redact-ta');
          const wcEl = overlay.querySelector('#dl-redact-wc');
          const checkBtn = overlay.querySelector('#dl-check-btn');
          if (ta) {
            ta.addEventListener('input', () => {
              currentState.text = ta.value;
              const wc = FE.countWordsCPGE(currentState.text);
              const inRange = (!q.minWords || wc.count >= q.minWords) && (!q.maxWords || wc.count <= q.maxWords);
              const rangeLabel = `${q.minWords || 1}–${q.maxWords || 40} mots`;
              if (wcEl) {
                wcEl.className = `dl-redact-wc ${wc.count === 0 ? '' : inRange ? 'wc-ok' : 'wc-bad'}`;
                wcEl.innerHTML = `🔢 <strong>${wc.count}</strong> mots <span class="muted">(cible : ${rangeLabel})</span>`;
              }
              if (checkBtn) checkBtn.disabled = currentState.text.trim().length < 8;
            });
          }
          const hintBtn = overlay.querySelector('#dl-hint-btn');
          if (hintBtn) {
            hintBtn.addEventListener('click', () => {
              currentState.showHint = !currentState.showHint;
              render();
            });
          }
        }

        const checkBtn = overlay.querySelector('#dl-check-btn');
        if (checkBtn) checkBtn.addEventListener('click', () => checkCurrentQuestion(false));
        const skipBtn = overlay.querySelector('#dl-skip-q-btn');
        if (skipBtn) skipBtn.addEventListener('click', () => checkCurrentQuestion(true));
      } else {
        const nextBtn = overlay.querySelector('#dl-next-btn');
        if (nextBtn) nextBtn.addEventListener('click', advanceQuestion);
      }
    }

    function render() {
      if (phase === 'out_of_hearts') {
        overlay.innerHTML = `${renderHeader()}${renderOutOfHearts()}`;
      } else if (phase === 'done') {
        overlay.innerHTML = `${renderDone()}`;
      } else {
        const q = queue[0];
        overlay.innerHTML = `
          ${renderHeader()}
          <main class="dl-body">
            <div class="dl-body-inner">
              ${renderQuestionBody(q)}
            </div>
          </main>
          ${renderFooter(q)}
        `;
      }
      bindEvents();
    }

    keyListener = function (e) {
      if (e.key === 'Escape') {
        cleanup();
        if (config.onExit) config.onExit();
        return;
      }
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT') {
        if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && phase === 'answering' && isReadyToCheck(queue[0])) {
          e.preventDefault();
          checkCurrentQuestion(false);
        }
        return;
      }
      if (phase === 'answering') {
        const q = queue[0];
        if ((q.type === 'mcq' || q.type === 'word_count' || q.type === 'spot_error') && /^[1-4]$/.test(e.key)) {
          const idx = Number(e.key) - 1;
          if (q.type === 'mcq' && idx < q.options.length) {
            currentState.selected = idx;
            FE.Sound.pop();
            render();
          } else if (q.type === 'word_count' && idx < q.options.length) {
            currentState.selected = q.options[idx];
            FE.Sound.pop();
            render();
          } else if (q.type === 'spot_error' && idx < q.lines.length) {
            currentState.selectedLine = idx;
            FE.Sound.pop();
            render();
          }
        } else if (e.key === 'Enter' && isReadyToCheck(q)) {
          e.preventDefault();
          checkCurrentQuestion(false);
        }
      } else if ((phase === 'checked_ok' || phase === 'checked_ko') && e.key === 'Enter') {
        e.preventDefault();
        advanceQuestion();
      } else if (phase === 'done' && e.key === 'Enter') {
        e.preventDefault();
        const btn = overlay.querySelector('#dl-finish-btn');
        if (btn) btn.click();
      }
    };
    document.addEventListener('keydown', keyListener);

    render();
  }

  root.LessonPlayer = {
    launchLesson,
    mascotSvg
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
