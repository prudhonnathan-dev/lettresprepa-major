// LettresPrépa Major — Atelier d'Analyse Express de Textes (Chronométré + Correction Chirurgicale)
// Tri Pertinent vs Non pertinent (Paraphrase, Contresens, Anachronisme, Hors-sujet, Confusion),
// Arbitrage de Problématique, Mini-synthèse auto-évaluée et Correction détaillée élément par élément.

(function (root) {
  'use strict';

  const DRAFT_KEY = 'lettresprepa_analyse_drafts_v1';
  const memoryComments = {};

  function loadComments() {
    try {
      const raw = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
      return { ...raw, ...memoryComments };
    } catch (e) {
      return { ...memoryComments };
    }
  }

  function saveComment(id, txt) {
    memoryComments[id] = txt;
    try {
      const all = loadComments();
      all[id] = txt;
      localStorage.setItem(DRAFT_KEY, JSON.stringify(all));
    } catch (e) {}
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function renderAnalyseView(container, ctx) {
    const FE = window.FrenchEngine;
    const LP = window.LessonPlayer;
    const LIST = window.ANALYSES_DATA || [];
    const st = ctx.analyseState;

    if (!st.selectedId && LIST[0]) st.selectedId = LIST[0].id;
    if (!st.filter) st.filter = 'ALL';
    if (!st.speedMode) st.speedMode = 'blitz'; // 'blitz' (180s) | 'kholle' (300s) | 'free' (0)
    if (!st.sessions) st.sessions = {};

    function stopTimer() {
      if (st.timerInterval) {
        clearInterval(st.timerInterval);
        st.timerInterval = null;
      }
    }

    function getDurationForMode(mode, item) {
      if (mode === 'blitz') return item.recommendedSec || 180;
      if (mode === 'kholle') return 300;
      return 0;
    }

    function ensureSession(ex) {
      if (!st.sessions[ex.id]) {
        const dur = getDurationForMode(st.speedMode, ex);
        st.sessions[ex.id] = {
          orderedItems: shuffleArray(ex.items),
          orderedProbs: shuffleArray(ex.problematiques.map((p, idx) => ({ ...p, _origIdx: idx }))),
          choices: {}, // itemId -> true (pertinent) | false (non pertinent)
          probChoice: null, // _origIdx
          submitted: false,
          corrFilter: 'ALL', // 'ALL' | 'PERT' | 'TRAP' | 'ERR'
          highlightSeg: null,
          durationSec: dur,
          remainingSec: dur,
          elapsedSec: 0,
          running: false
        };
      }
      return st.sessions[ex.id];
    }

    function resetSession(ex, autoStart) {
      stopTimer();
      const dur = getDurationForMode(st.speedMode, ex);
      st.sessions[ex.id] = {
        orderedItems: shuffleArray(ex.items),
        orderedProbs: shuffleArray(ex.problematiques.map((p, idx) => ({ ...p, _origIdx: idx }))),
        choices: {},
        probChoice: null,
        submitted: false,
        corrFilter: 'ALL',
        highlightSeg: null,
        durationSec: dur,
        remainingSec: dur,
        elapsedSec: 0,
        running: !!autoStart
      };
      if (autoStart) startTimer(ex);
    }

    function formatClock(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function startTimer(ex) {
      stopTimer();
      const sess = ensureSession(ex);
      if (sess.submitted) return;
      sess.running = true;
      st.timerInterval = setInterval(() => {
        if (!document.getElementById('analyse-lab-root')) {
          stopTimer();
          return;
        }
        sess.elapsedSec += 1;
        if (sess.durationSec > 0) {
          sess.remainingSec = Math.max(0, sess.remainingSec - 1);
          const clockEl = document.getElementById('al-clock-val');
          const barEl = document.getElementById('al-timer-fill');
          if (clockEl) {
            clockEl.textContent = formatClock(sess.remainingSec);
            clockEl.classList.toggle('is-warn', sess.remainingSec <= 45 && sess.remainingSec > 15);
            clockEl.classList.toggle('is-danger', sess.remainingSec <= 15);
          }
          if (barEl) {
            const pct = Math.round((sess.remainingSec / sess.durationSec) * 100);
            barEl.style.width = `${pct}%`;
          }
          if (sess.remainingSec === 0) {
            stopTimer();
            sess.running = false;
            submitAnalysis(ex, true);
          }
        } else {
          const clockEl = document.getElementById('al-clock-val');
          if (clockEl) clockEl.textContent = formatClock(sess.elapsedSec);
        }
      }, 1000);
    }

    function evaluateMiniComment(text, ex) {
      const wc = FE.countWordsCPGE(text);
      const norm = FE.stripAccents(text);
      const checks = (ex.miniCommentKeywords || []).map(grp => ({
        concept: grp.concept,
        hit: grp.words.some(w => norm.includes(FE.stripAccents(w)))
      }));
      const hits = checks.filter(c => c.hit).length;
      const total = checks.length;
      let pts = 0;
      let feedback = '';
      if (wc.count === 0) {
        pts = 0;
        feedback = 'Mini-synthèse non rédigée (bonus 0/4 — entraîne-toi à rédiger 3 lignes pour ancrer la formulation Major !).';
      } else if (wc.count < 10) {
        pts = 1;
        feedback = `Synthèse très brève (${wc.count} mots) : développe davantage le lien entre procédé et enjeu.`;
      } else {
        const ratio = total ? hits / total : 1;
        pts = Math.min(4, Math.max(1, Math.round(ratio * 4)));
        if (pts === 4) feedback = `Excellente synthèse analytique (${wc.count} mots) : toutes les articulations clés sont mobilisées !`;
        else if (pts >= 2) feedback = `Bonne base (${wc.count} mots, ${hits}/${total} notions clés repérées) : compare ta formulation avec le modèle Major ci-dessous.`;
        else feedback = `Attention à la paraphrase (${wc.count} mots, ${hits}/${total} notions clés) : nomme explicitement les concepts et procédés attendus.`;
      }
      return { wc, checks, hits, total, pts, feedback };
    }

    function computeScore(ex, sess, commentText) {
      let correctItems = 0;
      let pertinentFound = 0;
      let pertinentTotal = 0;
      let trapsAvoided = 0;
      let trapsTotal = 0;

      for (const it of ex.items) {
        const ans = sess.choices[it.id];
        if (it.pertinent) {
          pertinentTotal++;
          if (ans === true) { correctItems++; pertinentFound++; }
        } else {
          trapsTotal++;
          if (ans === false) { correctItems++; trapsAvoided++; }
        }
      }

      const itemsPts = Math.round((correctItems / Math.max(1, ex.items.length)) * 12 * 10) / 10;
      const probOk = sess.probChoice !== null && ex.problematiques[sess.probChoice] && ex.problematiques[sess.probChoice].correct;
      const probPts = probOk ? 4 : 0;
      const miniEval = evaluateMiniComment(commentText, ex);
      const total20 = Math.min(20, Math.round(itemsPts + probPts + miniEval.pts));

      return {
        correctItems,
        totalItems: ex.items.length,
        pertinentFound,
        pertinentTotal,
        trapsAvoided,
        trapsTotal,
        itemsPts,
        probOk,
        probPts,
        miniEval,
        total20
      };
    }

    function submitAnalysis(ex, autoTimeout) {
      stopTimer();
      const sess = ensureSession(ex);
      sess.running = false;
      sess.submitted = true;
      const comments = loadComments();
      const commentText = comments[ex.id] || '';
      const res = computeScore(ex, sess, commentText);
      if (res.total20 >= 14) FE.Sound.fanfare();
      else if (res.total20 >= 10) FE.Sound.correct();
      else FE.Sound.wrong();
      ctx.recordAnalyseResult(ex.id, res.total20, autoTimeout);
      paint();
      const hero = container.querySelector('.al-result-hero');
      if (hero && typeof hero.scrollIntoView === 'function') {
        hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function paint() {
      const comments = loadComments();
      const filtered = LIST.filter(x => {
        if (st.filter === 'ALL') return true;
        if (st.filter === 'Platon') return x.work.includes('Platon');
        if (st.filter === 'Zola') return x.work.includes('Zola');
        if (st.filter === 'Woolf') return x.work.includes('Woolf');
        if (st.filter === 'Culture') return x.concoursTag === 'Culture & Oral';
        return true;
      });

      const active = filtered.find(x => x.id === st.selectedId) || filtered[0] || LIST[0];
      if (!active) return;
      st.selectedId = active.id;

      const sess = ensureSession(active);
      const commentText = comments[active.id] || '';
      const judgedCount = Object.keys(sess.choices).length;
      const doneTotal = ctx.getAnalyseDoneCount();

      const filters = [
        { id: 'ALL', label: `Tous (${LIST.length})` },
        { id: 'Platon', label: 'Platon (4)' },
        { id: 'Zola', label: 'Zola (3)' },
        { id: 'Woolf', label: 'Woolf (3)' },
        { id: 'Culture', label: 'Oral & Culture (2)' }
      ];

      const listHtml = filtered.map(ex => {
        const best = ctx.getAnalyseBest(ex.id);
        const sel = ex.id === active.id;
        return `
          <button type="button" class="al-list-item ${sel ? 'active' : ''} ${best != null ? 'done' : ''}" data-alid="${ex.id}">
            <div class="al-li-top">
              <span class="al-badge" style="background:${ex.color}">${FE.escapeHtml(ex.work)}</span>
              ${best != null ? `<span class="al-score-tag">${best}/20 ✓</span>` : `<span class="al-time-tag">⚡ 3 min</span>`}
            </div>
            <div class="al-li-title">${FE.escapeHtml(ex.title)}</div>
          </button>
        `;
      }).join('');

      const segmentsHtml = active.segments.map(seg => `
        <p class="al-seg ${sess.highlightSeg === seg.id ? 'is-hl' : ''}" data-seg="${seg.id}">
          <span class="al-seg-num">[${seg.id}]</span>
          <span>${FE.formatProse(seg.text)}</span>
        </p>
      `).join('');

      const timerPct = sess.durationSec > 0
        ? Math.round((sess.remainingSec / sess.durationSec) * 100)
        : 100;
      const clockDisplay = sess.durationSec > 0 ? formatClock(sess.remainingSec) : formatClock(sess.elapsedSec);
      const clockClass = sess.durationSec > 0 && sess.remainingSec <= 15
        ? 'is-danger'
        : (sess.durationSec > 0 && sess.remainingSec <= 45 ? 'is-warn' : '');

      let workOrCorrectionHtml = '';

      if (!sess.submitted) {
        // ---- MODE ENTRAÎNEMENT ACTIF ----
        const itemsHtml = sess.orderedItems.map((it, idx) => {
          const val = sess.choices[it.id];
          return `
            <div class="al-audit-card ${val === true ? 'pick-yes' : val === false ? 'pick-no' : ''}" data-segref="${it.segRef}">
              <div class="al-audit-top">
                <span class="al-audit-idx">#${idx + 1}</span>
                <button type="button" class="al-seg-pill" data-hl-seg="${it.segRef}" title="Surligner le passage correspondant">Passage [${it.segRef}]</button>
              </div>
              <p class="al-audit-stmt">${FE.formatProse(it.statement)}</p>
              <div class="al-audit-btns">
                <button type="button" class="al-vote-btn vote-yes ${val === true ? 'active' : ''}" data-vote-id="${it.id}" data-vote-val="yes">✓ Pertinent</button>
                <button type="button" class="al-vote-btn vote-no ${val === false ? 'active' : ''}" data-vote-id="${it.id}" data-vote-val="no">✗ Non pertinent</button>
              </div>
            </div>
          `;
        }).join('');

        const probsHtml = sess.orderedProbs.map((p, idx) => `
          <button type="button" class="al-prob-opt ${sess.probChoice === p._origIdx ? 'selected' : ''}" data-prob-idx="${p._origIdx}">
            <span class="dl-opt-key">${idx + 1}</span>
            <span class="dl-opt-txt">${FE.formatProse(p.text)}</span>
          </button>
        `).join('');

        workOrCorrectionHtml = `
          <div class="al-step-card">
            <div class="al-step-head">
              <div>
                <span class="al-step-num">ÉTAPE 1 / 3</span>
                <h3>🔍 Trie les éléments : Pertinents ✓ vs Pièges Non Pertinents ✗</h3>
              </div>
              <span class="al-progress-pill">${judgedCount} / ${active.items.length} jugés</span>
            </div>
            <p class="al-step-sub">Attention aux <strong>paraphrases plates</strong>, <strong>contresens</strong>, <strong>anachronismes</strong>, <strong>confusions de locuteur</strong> et <strong>hors-sujet</strong> ! Clique sur « Passage [N] » pour localiser l'indice dans le texte.</p>
            <div class="al-audit-grid">${itemsHtml}</div>
          </div>

          <div class="al-step-card">
            <div class="al-step-head">
              <div>
                <span class="al-step-num">ÉTAPE 2 / 3</span>
                <h3>🎯 Choisis la Problématique de niveau Major (+4 pts)</h3>
              </div>
            </div>
            <div class="al-prob-list">${probsHtml}</div>
          </div>

          <div class="al-step-card">
            <div class="al-step-head">
              <div>
                <span class="al-step-num">ÉTAPE 3 / 3 · BONUS +4 PTS</span>
                <h3>✍️ Mini-Synthèse Analytique Express (3 à 5 lignes)</h3>
              </div>
              <span class="al-progress-pill" id="al-mini-wc">${FE.countWordsCPGE(commentText).count} mots</span>
            </div>
            <p class="al-step-sub">${FE.formatProse(active.miniCommentPrompt)}</p>
            <textarea id="al-mini-input" class="al-textarea" rows="4" placeholder="Formule en 3 à 5 lignes l'enjeu majeur et les procédés clés du texte (évite la paraphrase)…">${FE.escapeHtml(commentText)}</textarea>
          </div>

          <div class="al-submit-bar">
            <div class="al-submit-note">
              ${judgedCount < active.items.length
                ? `Il reste <strong>${active.items.length - judgedCount}</strong> élément(s) à juger (tu peux quand même soumettre tout de suite pour voir la correction complète).`
                : 'Tous les éléments sont jugés ! Clique pour lancer la correction chirurgicale.'}
            </div>
            <button type="button" class="duo-btn duo-btn-green" id="al-submit-btn">✅ CORRIGER MON ANALYSE (/20)</button>
          </div>
        `;
      } else {
        // ---- MODE CORRECTION CHIRURGICALE DÉTAILLÉE ----
        const res = computeScore(active, sess, commentText);
        const corrItems = sess.orderedItems.filter(it => {
          const ans = sess.choices[it.id];
          const isOk = (it.pertinent && ans === true) || (!it.pertinent && ans === false);
          if (sess.corrFilter === 'PERT') return it.pertinent;
          if (sess.corrFilter === 'TRAP') return !it.pertinent;
          if (sess.corrFilter === 'ERR') return !isOk;
          return true;
        });

        const corrCardsHtml = corrItems.map(it => {
          const ans = sess.choices[it.id];
          const isOk = (it.pertinent && ans === true) || (!it.pertinent && ans === false);
          let statusLabel = '';
          let statusCls = '';
          if (it.pertinent && ans === true) { statusLabel = '🎯 PERTINENT — BIEN REPÉRÉ'; statusCls = 'cs-ok'; }
          else if (!it.pertinent && ans === false) { statusLabel = '🛡️ PIÈGE NON PERTINENT — ÉVITÉ'; statusCls = 'cs-ok'; }
          else if (it.pertinent && ans !== true) { statusLabel = '⚠️ PERTINENT — MANQUÉ'; statusCls = 'cs-miss'; }
          else { statusLabel = '❌ NON PERTINENT — PIÈGE !'; statusCls = 'cs-ko'; }

          const userPickTxt = ans === true ? 'Pertinent ✓' : ans === false ? 'Non pertinent ✗' : 'Non répondu';
          return `
            <div class="al-corr-card ${isOk ? 'is-ok' : 'is-ko'} ${it.pertinent ? 'is-pert' : 'is-trap'}">
              <div class="al-corr-top">
                <span class="al-corr-status ${statusCls}">${statusLabel}</span>
                <span class="al-corr-cat ${it.pertinent ? 'cat-pert' : 'cat-trap'}">${FE.escapeHtml(it.category)}</span>
                <button type="button" class="al-seg-pill" data-hl-seg="${it.segRef}">Passage [${it.segRef}]</button>
              </div>
              <div class="al-corr-stmt">${FE.formatProse(it.statement)}</div>
              <div class="al-corr-meta">
                Ton choix : <strong>${userPickTxt}</strong> · Attendu : <strong class="${it.pertinent ? 'txt-pert' : 'txt-trap'}">${it.pertinent ? 'PERTINENT ✓' : 'NON PERTINENT ✗'}</strong>
              </div>
              <div class="al-corr-exp">${FE.formatProse(it.explanation)}</div>
            </div>
          `;
        }).join('');

        const probCorrHtml = active.problematiques.map((p, idx) => {
          const picked = sess.probChoice === idx;
          return `
            <div class="al-prob-corr ${p.correct ? 'is-good' : 'is-bad'} ${picked ? 'was-picked' : ''}">
              <div class="al-pc-head">
                <strong>${p.correct ? '✅ PROBLÉMATIQUE MAJOR' : '❌ PROBLÉMATIQUE À REJETER'}</strong>
                ${picked ? '<span class="al-picked-badge">Ton choix</span>' : ''}
              </div>
              <div class="al-pc-txt">${FE.formatProse(p.text)}</div>
              <div class="al-pc-exp">${FE.formatProse(p.explain)}</div>
            </div>
          `;
        }).join('');

        const nextIdx = (LIST.findIndex(x => x.id === active.id) + 1) % LIST.length;
        const nextEx = LIST[nextIdx];

        workOrCorrectionHtml = `
          <div class="al-result-hero">
            <div class="al-res-left">
              ${LP.mascotSvg(res.total20 >= 14 ? 'celebrate' : 'happy', 84)}
              <div>
                <div class="al-res-kicker">CORRECTION CHIRURGICALE · TEMPS : ${formatClock(sess.elapsedSec)}</div>
                <h2 class="al-res-score">Note : <span>${res.total20} / 20</span></h2>
                <p class="al-res-msg">${res.total20 >= 16 ? 'Œil de lynx niveau Major X-ENS ! Tu distingues brillamment l\'analyse fine des pièges.' : res.total20 >= 12 ? 'Solide analyse ! Examine les pièges manqués ci-dessous pour franchir le cap des 17/20.' : 'Prends 2 minutes pour lire chaque explication ci-dessous : c\'est ainsi qu\'on acquiert le réflexe du jury !'}</p>
              </div>
            </div>
            <div class="al-res-kpis">
              <div class="al-kpi"><span>Pertinents trouvés</span><strong>${res.pertinentFound}/${res.pertinentTotal}</strong></div>
              <div class="al-kpi"><span>Pièges évités</span><strong>${res.trapsAvoided}/${res.trapsTotal}</strong></div>
              <div class="al-kpi"><span>Problématique</span><strong>${res.probPts}/4</strong></div>
              <div class="al-kpi"><span>Synthèse</span><strong>${res.miniEval.pts}/4</strong></div>
            </div>
          </div>

          <div class="al-step-card">
            <div class="al-step-head">
              <div>
                <span class="al-step-num">AUDIT ÉLÉMENT PAR ÉLÉMENT</span>
                <h3>🔬 Pourquoi chaque élément est Pertinent ou Non Pertinent</h3>
              </div>
              <div class="sec-pills-row">
                <button type="button" class="sec-pill ${sess.corrFilter === 'ALL' ? 'active' : ''}" data-cfilt="ALL">Tous (${active.items.length})</button>
                <button type="button" class="sec-pill ${sess.corrFilter === 'PERT' ? 'active' : ''}" data-cfilt="PERT">✓ Pertinents (${res.pertinentTotal})</button>
                <button type="button" class="sec-pill ${sess.corrFilter === 'TRAP' ? 'active' : ''}" data-cfilt="TRAP">✗ Pièges (${res.trapsTotal})</button>
                <button type="button" class="sec-pill ${sess.corrFilter === 'ERR' ? 'active' : ''}" data-cfilt="ERR">⚠ Mes erreurs (${res.totalItems - res.correctItems})</button>
              </div>
            </div>
            <div class="al-corr-list">${corrCardsHtml || '<div class="empty-msg">Zéro erreur dans cette catégorie : chapeau ! ✨</div>'}</div>
          </div>

          <div class="al-step-card">
            <div class="al-step-head">
              <div>
                <span class="al-step-num">PROBLÉMATISATION</span>
                <h3>🎯 Arbitrage détaillé des 3 Problématiques</h3>
              </div>
            </div>
            <div class="al-prob-corr-list">${probCorrHtml}</div>
          </div>

          <div class="al-step-card al-model-card">
            <div class="al-step-head">
              <div>
                <span class="al-step-num">CORRIGÉ NIVEAU MAJOR</span>
                <h3>🏆 Plan Linéaire &amp; Synthèse Analytique Modèle</h3>
              </div>
            </div>
            <div class="al-mini-diag">
              <strong>Diagnostic de ta mini-synthèse (${res.miniEval.pts}/4) :</strong> ${FE.escapeHtml(res.miniEval.feedback)}
              <div class="rl-ideas-row" style="margin-top:8px">
                ${res.miniEval.checks.map(c => `<span class="rl-idea-pill ${c.hit ? 'hit' : 'miss'}">${c.hit ? '✓' : '○'} ${FE.escapeHtml(c.concept)}</span>`).join('')}
              </div>
            </div>
            <div class="al-model-plan">
              <h4>🗺️ Mouvements du texte (Plan d'explication)</h4>
              <ul>${active.modelPlan.map(p => `<li>${FE.formatProse(p)}</li>`).join('')}</ul>
            </div>
            <div class="al-model-synth">
              <h4>✍️ Synthèse rédigée niveau Major</h4>
              <p>${FE.formatProse(active.modelSynthesis)}</p>
            </div>
            <div class="al-corr-actions">
              <button type="button" class="duo-btn duo-btn-ghost" id="al-retry-btn">↺ Refaire en chrono</button>
              ${nextEx ? `<button type="button" class="duo-btn duo-btn-green" id="al-next-btn" data-alid="${nextEx.id}">Extrait suivant : ${FE.escapeHtml(nextEx.work)} →</button>` : ''}
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="view-head">
          <div>
            <h1>🔍 Analyse Express de Textes — Chrono &amp; Correction Chirurgicale</h1>
            <p class="view-sub">Entraîne ton œil de Major en 3 minutes : trie <strong>pertinent vs non pertinent</strong> (paraphrase, contresens, anachronisme), arbitre la problématique et lis une correction qui explique <em>chaque</em> élément · <strong>${doneTotal}/${LIST.length}</strong> analysés.</p>
          </div>
        </div>
        <div class="sec-pills-row">
          ${filters.map(f => `<button type="button" class="sec-pill ${st.filter === f.id ? 'active' : ''}" data-alfilt="${f.id}">${f.label}</button>`).join('')}
        </div>
        <div class="al-layout">
          <aside class="al-sidebar">${listHtml}</aside>
          <div class="al-main">
            <div class="al-chrono-bar">
              <div class="al-speed-pills">
                <button type="button" class="sec-pill ${st.speedMode === 'blitz' ? 'active' : ''}" data-speed="blitz">⚡ Blitz 3 min</button>
                <button type="button" class="sec-pill ${st.speedMode === 'kholle' ? 'active' : ''}" data-speed="kholle">⏱️ Khôlle 5 min</button>
                <button type="button" class="sec-pill ${st.speedMode === 'free' ? 'active' : ''}" data-speed="free">🕊️ Libre</button>
              </div>
              <div class="al-clock-group">
                <span class="al-clock ${clockClass}" id="al-clock-val">⏱ ${clockDisplay}</span>
                ${!sess.submitted ? `
                  <button type="button" class="duo-btn btn-sm-duo ${sess.running ? 'duo-btn-amber' : 'duo-btn-green'}" id="al-timer-toggle">
                    ${sess.running ? '⏸ Pause' : '▶ Chrono'}
                  </button>
                ` : ''}
                <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="al-reset-btn" title="Recommencer cet extrait">↺</button>
              </div>
            </div>
            ${sess.durationSec > 0 ? `<div class="al-timer-track"><div class="al-timer-fill" id="al-timer-fill" style="width:${timerPct}%"></div></div>` : ''}

            <article class="al-text-card" style="--alc:${active.color}">
              <div class="al-tc-top">
                <span class="al-badge" style="background:${active.color}">${FE.escapeHtml(active.badge)}</span>
                <span class="al-tc-tag">${FE.escapeHtml(active.concoursTag)}</span>
              </div>
              <h2>${FE.escapeHtml(active.title)}</h2>
              <p class="al-tc-ctx"><strong>Contexte :</strong> ${FE.formatProse(active.context)}</p>
              <div class="al-segments">${segmentsHtml}</div>
            </article>

            ${workOrCorrectionHtml}
          </div>
        </div>
      `;

      // Bindings
      container.querySelectorAll('[data-alfilt]').forEach(btn => {
        btn.addEventListener('click', () => {
          stopTimer();
          st.filter = btn.dataset.alfilt;
          paint();
        });
      });

      container.querySelectorAll('[data-alid]').forEach(btn => {
        btn.addEventListener('click', () => {
          stopTimer();
          st.selectedId = btn.dataset.alid;
          window.scrollTo({ top: 0, behavior: 'smooth' });
          paint();
        });
      });

      container.querySelectorAll('[data-speed]').forEach(btn => {
        btn.addEventListener('click', () => {
          st.speedMode = btn.dataset.speed;
          resetSession(active, false);
          paint();
        });
      });

      const toggleBtn = container.querySelector('#al-timer-toggle');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          if (sess.running) {
            stopTimer();
            sess.running = false;
            paint();
          } else {
            startTimer(active);
            paint();
          }
        });
      }

      const resetBtn = container.querySelector('#al-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          resetSession(active, false);
          paint();
        });
      }

      const retryBtn = container.querySelector('#al-retry-btn');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          resetSession(active, true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          paint();
        });
      }

      container.querySelectorAll('[data-hl-seg]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const segId = Number(btn.dataset.hlSeg);
          sess.highlightSeg = sess.highlightSeg === segId ? null : segId;
          paint();
        });
      });

      container.querySelectorAll('[data-seg]').forEach(p => {
        p.addEventListener('click', () => {
          const segId = Number(p.dataset.seg);
          sess.highlightSeg = sess.highlightSeg === segId ? null : segId;
          paint();
        });
      });

      container.querySelectorAll('[data-vote-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!sess.running && !sess.submitted && sess.elapsedSec === 0) {
            startTimer(active);
          }
          sess.choices[btn.dataset.voteId] = btn.dataset.voteVal === 'yes';
          FE.Sound.pop();
          paint();
        });
      });

      container.querySelectorAll('[data-prob-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!sess.running && !sess.submitted && sess.elapsedSec === 0) {
            startTimer(active);
          }
          sess.probChoice = Number(btn.dataset.probIdx);
          FE.Sound.pop();
          paint();
        });
      });

      const miniInput = container.querySelector('#al-mini-input');
      if (miniInput) {
        miniInput.addEventListener('input', () => {
          saveComment(active.id, miniInput.value);
          const wcEl = document.getElementById('al-mini-wc');
          if (wcEl) wcEl.textContent = `${FE.countWordsCPGE(miniInput.value).count} mots`;
        });
      }

      const submitBtn = container.querySelector('#al-submit-btn');
      if (submitBtn) {
        submitBtn.addEventListener('click', () => submitAnalysis(active, false));
      }

      container.querySelectorAll('[data-cfilt]').forEach(btn => {
        btn.addEventListener('click', () => {
          sess.corrFilter = btn.dataset.cfilt;
          paint();
        });
      });
    }

    paint();
    return { stopTimer };
  }

  root.AnalyseLab = { renderAnalyseView };
})(typeof globalThis !== 'undefined' ? globalThis : this);
