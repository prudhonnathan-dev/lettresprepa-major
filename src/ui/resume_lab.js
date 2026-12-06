// LettresPrépa Major — Atelier Résumé CPGE Interactif (10 textes CCINP & Centrale + Compteur Officiel Libre)

(function (root) {
  'use strict';

  const STORAGE_KEY = 'lettresprepa_resumes_drafts_v1';
  const memoryDrafts = {};

  function loadDrafts() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return { ...saved, ...memoryDrafts };
    } catch (e) {
      return { ...memoryDrafts };
    }
  }
  function saveDraft(id, text) {
    memoryDrafts[id] = text;
    try {
      const d = loadDrafts();
      d[id] = text;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
    } catch (e) {}
  }

  function renderResumeView(container, ctx) {
    const FE = window.FrenchEngine;
    const RESUMES = window.RESUMES_DATA || [];
    const state = ctx.resumeState;

    if (!state.selectedId) state.selectedId = RESUMES[0] ? RESUMES[0].id : 'free';
    if (!state.filter) state.filter = 'ALL';

    const drafts = loadDrafts();

    function stopTimer() {
      if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
      }
    }

    function formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function renderTokenInspector(text) {
      const wc = FE.countWordsCPGE(text);
      if (!wc.count) {
        return `<div class="rl-inspect-empty">Tape ou colle un texte pour inspecter le décompte mot par mot selon la norme Centrale / CCINP.</div>`;
      }
      const pills = wc.tokens.map((t, i) => `
        <span class="wc-tok wc-tok-${t.kind}" title="Type : ${t.kind}"><span class="wc-tok-idx">${i + 1}</span>${FE.escapeHtml(t.text)}</span>
      `).join('');
      const rules = wc.rulesTriggered.length
        ? `<ul class="rl-rules-list">${wc.rulesTriggered.map(r => `<li>${FE.escapeHtml(r)}</li>`).join('')}</ul>`
        : '';
      return `
        <div class="rl-inspect-box">
          <div class="rl-inspect-head">
            <span>🔍 Décomposition officielle : <strong>${wc.count} mots</strong></span>
            <span class="rl-legend">
              <i class="leg-dot leg-mot"></i>Mot
              <i class="leg-dot leg-elision"></i>Élision (2)
              <i class="leg-dot leg-exception"></i>Exception (1)
              <i class="leg-dot leg-nombre"></i>Nombre/Symbole
            </span>
          </div>
          <div class="wc-breakdown-pills">${pills}</div>
          ${rules}
        </div>
      `;
    }

    function paint() {
      const drafts = loadDrafts();
      const filtered = RESUMES.filter(r => state.filter === 'ALL' || r.concours === state.filter);
      const isFree = state.selectedId === 'free';
      const active = isFree ? null : (RESUMES.find(r => r.id === state.selectedId) || RESUMES[0]);
      const currentText = isFree
        ? (drafts['free'] || '')
        : (drafts[active.id] || '');

      const target = isFree ? (state.freeTarget || 100) : active.targetWords;
      const bounds = FE.getWordBounds(target, 10);
      const wc = FE.countWordsCPGE(currentText);
      const pctBar = Math.min(130, Math.round((wc.count / bounds.max) * 100));
      let gaugeStatus = 'idle';
      if (wc.count > 0) {
        if (wc.count < bounds.min) gaugeStatus = 'under';
        else if (wc.count > bounds.max) gaugeStatus = 'over';
        else gaugeStatus = 'ok';
      }

      const listHtml = filtered.map(r => {
        const done = ctx.isResumeDone(r.id);
        const sel = !isFree && active && r.id === active.id;
        return `
          <button type="button" class="rl-item ${sel ? 'active' : ''} ${done ? 'done' : ''}" data-rid="${r.id}">
            <div class="rl-item-top">
              <span class="rl-pill ${r.concours === 'CCINP' ? 'pill-ccinp' : 'pill-centrale'}">${FE.escapeHtml(r.concours)} · ${r.targetWords} mots</span>
              ${done ? '<span class="rl-done-mark">✓ Fait</span>' : ''}
            </div>
            <div class="rl-item-title">${FE.escapeHtml(r.title)}</div>
            <div class="rl-item-axis">${FE.escapeHtml(r.themeAxis)}</div>
          </button>
        `;
      }).join('');

      let mainArea = '';
      if (isFree) {
        mainArea = `
          <div class="rl-free-card">
            <div class="rl-free-head">
              <div>
                <h3>🔢 Compteur Officiel CPGE Libre (Centrale / CCINP)</h3>
                <p>Colle n'importe quel résumé de DS ou de khôlle pour vérifier instantanément ton décompte mot par mot, repérer les formules interdites (« l'auteur dit que ») et contrôler la fourchette ±10 %.</p>
              </div>
              <div class="rl-target-switch">
                <button type="button" class="duo-btn btn-sm-duo ${target === 100 ? 'duo-btn-green' : 'duo-btn-ghost'}" data-freetarget="100">CCINP (100 ±10%)</button>
                <button type="button" class="duo-btn btn-sm-duo ${target === 200 ? 'duo-btn-blue' : 'duo-btn-ghost'}" data-freetarget="200">Centrale (200 ±10%)</button>
                <button type="button" class="duo-btn btn-sm-duo ${target === 150 ? 'duo-btn-amber' : 'duo-btn-ghost'}" data-freetarget="150">PT (150 ±10%)</button>
              </div>
            </div>
            <div class="rl-gauge-wrap">
              <div class="rl-gauge-top">
                <span class="rl-gauge-num status-${gaugeStatus}"><strong>${wc.count}</strong> / ${target} mots</span>
                <span class="rl-gauge-bounds">Fourchette officielle : <strong>[${bounds.min} ; ${bounds.max}]</strong></span>
              </div>
              <div class="rl-gauge-track">
                <div class="rl-gauge-zone" style="left:${Math.round((bounds.min / bounds.max) * 100)}%;width:${Math.round(((bounds.max - bounds.min) / bounds.max) * 100)}%"></div>
                <div class="rl-gauge-fill status-${gaugeStatus}" style="width:${Math.min(100, pctBar)}%"></div>
              </div>
            </div>
            <textarea id="rl-editor" class="rl-textarea" rows="8" placeholder="Colle ou rédige ton résumé ici… (exemple à tester : Aujourd'hui, c'est-à-dire au XIXe siècle, crée-t-on un chef-d'œuvre ?)">${FE.escapeHtml(currentText)}</textarea>
            <div class="rl-actions-row">
              <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="rl-sample-btn">✨ Tester phrase piège</button>
              <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="rl-clear-btn">Effacer</button>
            </div>
            ${renderTokenInspector(currentText)}
          </div>
        `;
      } else {
        const srcWc = FE.countWordsCPGE(active.sourceText).count;
        const modelWc = FE.countWordsCPGE(active.modelResume).count;
        const evalReport = state.showReport ? FE.evaluateResume(currentText, active) : null;

        const planHtml = state.showPlan ? `
          <div class="rl-helper-box">
            <h4>🧭 Architecture logique du texte source</h4>
            <ol>${active.plan.map(p => `<li>${FE.formatProse(p)}</li>`).join('')}</ol>
            <h4>⚠️ Pièges spécifiques du sujet</h4>
            <ul>${active.traps.map(t => `<li>${FE.formatProse(t)}</li>`).join('')}</ul>
          </div>
        ` : '';

        const reportHtml = evalReport ? `
          <div class="rl-report-box">
            <div class="rl-report-head">
              <div>
                <h4>📋 Diagnostic automatique de ton résumé</h4>
                <p>Note indicative pédagogique (vérifie aussi la fluidité stylistique face au corrigé Major)</p>
              </div>
              <div class="rl-score-badge ${evalReport.score >= 15 ? 'sc-hi' : evalReport.score >= 11 ? 'sc-mid' : 'sc-lo'}">${evalReport.score}/20</div>
            </div>
            ${evalReport.strengths.length ? `<div class="rl-sec-ok"><strong>✓ Points forts :</strong><ul>${evalReport.strengths.map(s => `<li>${FE.escapeHtml(s)}</li>`).join('')}</ul></div>` : ''}
            ${evalReport.issues.length ? `<div class="rl-sec-ko"><strong>⚠ Points à corriger :</strong><ul>${evalReport.issues.map(i => `<li><strong>${FE.escapeHtml(i.title)}</strong> — ${FE.escapeHtml(i.detail)}</li>`).join('')}</ul></div>` : ''}
            <div class="rl-ideas-grid">
              <div class="rl-ideas-head">Couverture des articulations majeures du texte :</div>
              ${evalReport.ideaChecks.map(ic => `
                <div class="rl-idea-pill ${ic.matched ? 'hit' : 'miss'}">${ic.matched ? '✓' : '○'} ${FE.escapeHtml(ic.label)}</div>
              `).join('')}
            </div>
          </div>
        ` : '';

        const modelHtml = state.showModel ? `
          <div class="rl-model-card">
            <div class="rl-model-head">
              <strong>👑 Corrigé Major calibré (${modelWc} mots · cible ${active.targetWords} ±10 %)</strong>
              <span class="rl-pill pill-ok">✓ Dans [${bounds.min} ; ${bounds.max}]</span>
            </div>
            <div class="rl-model-body">${FE.formatProse(active.modelResume)}</div>
          </div>
        ` : '';

        const timeVal = state.timerRemaining != null ? state.timerRemaining : active.recommendedMin * 60;

        mainArea = `
          <div class="rl-workspace">
            <div class="rl-source-pane">
              <div class="rl-pane-head">
                <div>
                  <span class="rl-pill ${active.concours === 'CCINP' ? 'pill-ccinp' : 'pill-centrale'}">${FE.escapeHtml(active.concours)} · Résumé en ${active.targetWords} mots ±10 % [${bounds.min}–${bounds.max}]</span>
                  <h3 class="rl-src-title">${FE.escapeHtml(active.title)}</h3>
                  <div class="rl-src-meta">${FE.escapeHtml(active.authorLabel)} · <strong>${srcWc} mots</strong> · <em>${FE.escapeHtml(active.enonciation)}</em></div>
                </div>
              </div>
              <div class="rl-src-text">${active.sourceText.split('\n\n').map((p, idx) => `<p><span class="rl-pnum">§${idx + 1}</span>${FE.escapeHtml(p)}</p>`).join('')}</div>
              <div class="rl-src-tools">
                <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="rl-toggle-plan">${state.showPlan ? 'Masquer le plan' : '🧭 Aide : Plan logique & Pièges'}</button>
              </div>
              ${planHtml}
            </div>

            <div class="rl-editor-pane">
              <div class="rl-ed-head">
                <h4>✍️ Ton Résumé</h4>
                <div class="rl-timer">
                  <span class="rl-timer-val" id="rl-timer-val">⏱️ ${formatTime(timeVal)}</span>
                  <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="rl-timer-toggle">${state.timerInterval ? '⏸' : '▶'}</button>
                  <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="rl-timer-reset">↺</button>
                </div>
              </div>

              <div class="rl-gauge-wrap">
                <div class="rl-gauge-top">
                  <span class="rl-gauge-num status-${gaugeStatus}" id="rl-gauge-num"><strong>${wc.count}</strong> / ${target} mots</span>
                  <span class="rl-gauge-bounds">Tolérance officielle : <strong>[${bounds.min} ; ${bounds.max}]</strong></span>
                </div>
                <div class="rl-gauge-track">
                  <div class="rl-gauge-zone" style="left:${Math.round((bounds.min / bounds.max) * 100)}%;width:${Math.round(((bounds.max - bounds.min) / bounds.max) * 100)}%"></div>
                  <div class="rl-gauge-fill status-${gaugeStatus}" id="rl-gauge-fill" style="width:${Math.min(100, pctBar)}%"></div>
                </div>
              </div>

              <textarea id="rl-editor" class="rl-textarea" rows="11" placeholder="Rédige ton résumé ici en adoptant la voix interne du texte (jamais « l'auteur dit que »)…">${FE.escapeHtml(currentText)}</textarea>

              <div class="rl-actions-row">
                <button type="button" class="duo-btn duo-btn-green btn-sm-duo" id="rl-eval-btn">✅ CORRIGER MON RÉSUMÉ</button>
                <button type="button" class="duo-btn duo-btn-blue btn-sm-duo" id="rl-inspect-btn">${state.showInspect ? 'Masquer décompte' : '🔍 Décompte mot à mot'}</button>
                <button type="button" class="duo-btn duo-btn-amber btn-sm-duo" id="rl-model-btn">${state.showModel ? 'Masquer corrigé' : '👑 Voir Corrigé Major'}</button>
              </div>

              ${reportHtml}
              ${state.showInspect ? renderTokenInspector(currentText) : ''}
              ${modelHtml}
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="view-head">
          <div>
            <h1>✂️ Atelier Résumé CPGE — Norme Officielle Centrale &amp; CCINP</h1>
            <p class="view-sub">10 textes d'entraînement authentiques sur « Les arcanes de la création » + compteur mot à mot officiel ±10 %, détecteur de fautes d'énonciation et corrigés calibrés.</p>
          </div>
          <div class="rl-top-pills">
            <button type="button" class="duo-btn btn-sm-duo ${!isFree && state.filter === 'ALL' ? 'duo-btn-green' : 'duo-btn-ghost'}" data-rfilter="ALL">Tous (10)</button>
            <button type="button" class="duo-btn btn-sm-duo ${!isFree && state.filter === 'CCINP' ? 'duo-btn-green' : 'duo-btn-ghost'}" data-rfilter="CCINP">CCINP · 100 mots (5)</button>
            <button type="button" class="duo-btn btn-sm-duo ${!isFree && state.filter === 'Centrale-Supélec' ? 'duo-btn-blue' : 'duo-btn-ghost'}" data-rfilter="Centrale-Supélec">Centrale · 200 mots (5)</button>
            <button type="button" class="duo-btn btn-sm-duo ${isFree ? 'duo-btn-amber' : 'duo-btn-ghost'}" id="rl-open-free">🔢 Compteur Libre</button>
          </div>
        </div>
        ${!isFree ? `<div class="rl-strip">${listHtml}</div>` : ''}
        ${mainArea}
      `;

      // Bindings
      container.querySelectorAll('[data-rfilter]').forEach(btn => {
        btn.addEventListener('click', () => {
          stopTimer();
          state.filter = btn.dataset.rfilter;
          const first = RESUMES.find(r => state.filter === 'ALL' || r.concours === state.filter);
          if (first) state.selectedId = first.id;
          state.showReport = false;
          state.showModel = false;
          state.showPlan = false;
          state.timerRemaining = null;
          paint();
        });
      });

      container.querySelector('#rl-open-free').addEventListener('click', () => {
        stopTimer();
        state.selectedId = 'free';
        paint();
      });

      container.querySelectorAll('[data-rid]').forEach(btn => {
        btn.addEventListener('click', () => {
          stopTimer();
          state.selectedId = btn.dataset.rid;
          state.showReport = false;
          state.showModel = false;
          state.showPlan = false;
          state.timerRemaining = null;
          paint();
        });
      });

      container.querySelectorAll('[data-freetarget]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.freeTarget = Number(btn.dataset.freetarget);
          paint();
        });
      });

      const editor = container.querySelector('#rl-editor');
      if (editor) {
        editor.addEventListener('input', () => {
          const id = isFree ? 'free' : active.id;
          saveDraft(id, editor.value);
          if (isFree) {
            paint();
            const ed2 = container.querySelector('#rl-editor');
            if (ed2) { ed2.focus(); ed2.selectionStart = ed2.selectionEnd = ed2.value.length; }
          } else {
            const wcNow = FE.countWordsCPGE(editor.value);
            const st = wcNow.count === 0 ? 'idle' : wcNow.count < bounds.min ? 'under' : wcNow.count > bounds.max ? 'over' : 'ok';
            const numEl = container.querySelector('#rl-gauge-num');
            const fillEl = container.querySelector('#rl-gauge-fill');
            if (numEl) {
              numEl.className = `rl-gauge-num status-${st}`;
              numEl.innerHTML = `<strong>${wcNow.count}</strong> / ${target} mots`;
            }
            if (fillEl) {
              fillEl.className = `rl-gauge-fill status-${st}`;
              fillEl.style.width = `${Math.min(100, Math.round((wcNow.count / bounds.max) * 100))}%`;
            }
          }
        });
      }

      const sampleBtn = container.querySelector('#rl-sample-btn');
      if (sampleBtn) {
        sampleBtn.addEventListener('click', () => {
          saveDraft('free', "Aujourd'hui, c'est-à-dire au XXIe siècle, crée-t-on encore un chef-d'œuvre sans 500 £ ni lieu à soi ?");
          paint();
        });
      }
      const clearBtn = container.querySelector('#rl-clear-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          saveDraft('free', '');
          paint();
        });
      }

      const planBtn = container.querySelector('#rl-toggle-plan');
      if (planBtn) planBtn.addEventListener('click', () => { state.showPlan = !state.showPlan; paint(); });

      const evalBtn = container.querySelector('#rl-eval-btn');
      if (evalBtn) {
        evalBtn.addEventListener('click', () => {
          state.showReport = true;
          const ev = FE.evaluateResume(editor.value, active);
          if (ev.wordStatus === 'ok' && ev.score >= 13) {
            ctx.markResumeDone(active.id);
          }
          paint();
        });
      }

      const inspectBtn = container.querySelector('#rl-inspect-btn');
      if (inspectBtn) inspectBtn.addEventListener('click', () => { state.showInspect = !state.showInspect; paint(); });

      const modelBtn = container.querySelector('#rl-model-btn');
      if (modelBtn) modelBtn.addEventListener('click', () => { state.showModel = !state.showModel; paint(); });

      const tToggle = container.querySelector('#rl-timer-toggle');
      if (tToggle) {
        tToggle.addEventListener('click', () => {
          if (state.timerInterval) {
            stopTimer();
            paint();
          } else {
            if (state.timerRemaining == null) state.timerRemaining = active.recommendedMin * 60;
            state.timerInterval = setInterval(() => {
              state.timerRemaining = Math.max(0, state.timerRemaining - 1);
              const el = document.getElementById('rl-timer-val');
              if (el) el.textContent = `⏱️ ${formatTime(state.timerRemaining)}`;
              if (state.timerRemaining === 0) stopTimer();
            }, 1000);
            paint();
          }
        });
      }
      const tReset = container.querySelector('#rl-timer-reset');
      if (tReset) {
        tReset.addEventListener('click', () => {
          stopTimer();
          state.timerRemaining = active.recommendedMin * 60;
          paint();
        });
      }
    }

    paint();
  }

  root.ResumeLab = { renderResumeView };
})(typeof globalThis !== 'undefined' ? globalThis : this);
