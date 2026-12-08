// LettresPrépa Major — Modules UI : Résumés Intégraux des Œuvres, Culture & 18 Études de Livres,
// Simulateur de Khôlle/Oral CPGE et Boîte à Outils Réussite en Français (Figures, Connecteurs, Orthographe).

(function (root) {
  'use strict';

  function renderWorksSummaries(ui, S, FE) {
    const WORKS = window.WORKS_SUMMARIES || [];
    const active = WORKS.find(w => w.id === ui.activeWorkId) || WORKS[0];
    if (!active) return '<div class="empty-msg">Aucun résumé d\'œuvre disponible.</div>';
    ui.activeWorkId = active.id;

    const q = FE.stripAccents(ui.workQuery || '');
    const visibleParts = active.parts.filter(p => {
      if (!q) return true;
      return FE.stripAccents(`${p.num} ${p.title} ${p.place} ${p.summary} ${p.quote} ${p.enjeu}`).includes(q);
    });

    const totalPartsAll = WORKS.reduce((acc, w) => acc + w.parts.length, 0);
    const readCountAll = Object.keys(S.readWorkParts || {}).length;

    const tabsHtml = WORKS.map(w => {
      const doneInWork = w.parts.filter((_, idx) => !!S.readWorkParts[`${w.id}_${idx}`]).length;
      return `
        <button type="button" class="ws-work-tab ${w.id === active.id ? 'active' : ''}" data-wsid="${w.id}" style="--wc:${w.color}">
          <span class="ws-wt-ico">${w.icon}</span>
          <div class="ws-wt-txt">
            <strong>${FE.escapeHtml(w.title.split('·')[0].trim())}</strong>
            <span>${w.parts.length} étapes · ${doneInWork}/${w.parts.length} lues</span>
          </div>
        </button>
      `;
    }).join('');

    const partsHtml = visibleParts.map((p) => {
      const origIdx = active.parts.indexOf(p);
      const key = `${active.id}_${origIdx}`;
      const isRead = !!(S.readWorkParts && S.readWorkParts[key]);
      return `
        <article class="ws-part-card ${isRead ? 'is-read' : ''}" style="--wc:${active.color}">
          <div class="ws-part-head">
            <div>
              <span class="ws-part-num" style="background:${active.color}">${FE.escapeHtml(p.num)}</span>
              <span class="ws-part-place">📍 ${FE.escapeHtml(p.place)}</span>
            </div>
            <button type="button" class="ws-read-btn ${isRead ? 'done' : ''}" data-wsread="${key}">
              ${isRead ? '✓ Lu' : '○ Marquer lu (+5 XP)'}
            </button>
          </div>
          <h3>${FE.escapeHtml(p.title)}</h3>
          <p class="ws-part-sum">${FE.formatProse(p.summary)}</p>
          <blockquote class="ws-part-quote">${FE.formatProse(p.quote)}</blockquote>
          <div class="ws-part-enjeu"><strong>🎯 Enjeu « Arcanes de la création » :</strong> ${FE.formatProse(p.enjeu)}</div>
        </article>
      `;
    }).join('');

    return `
      <div class="ws-top-bar">
        <div class="ws-work-tabs">${tabsHtml}</div>
        <div class="ws-search-row">
          <span class="ws-prog-badge">📚 Progression lecture : <strong>${readCountAll} / ${totalPartsAll}</strong> chapitres &amp; étapes</span>
          <input type="search" id="ws-search" class="duo-input" placeholder="🔍 Filtrer dans cette œuvre (ex. Bennecourt, Judith, aimant…)" value="${FE.escapeHtml(ui.workQuery || '')}" />
        </div>
      </div>

      <div class="ws-hero" style="--wc:${active.color}">
        <div class="ws-hero-meta">${active.icon} ${FE.escapeHtml(active.edition)} · ${FE.escapeHtml(active.date)}</div>
        <h2>${FE.escapeHtml(active.title)}</h2>
        <p class="ws-hero-pitch">${FE.formatProse(active.pitch)}</p>
        <div class="ws-hero-arc"><strong>🧭 Fil conducteur intégral :</strong> ${FE.escapeHtml(active.arc)}</div>
        <div class="ws-hero-acts">
          <button type="button" class="duo-btn duo-btn-white btn-sm-duo" data-wsquiz="${active.id}">🎯 QUIZ ÉCLAIR SUR CETTE ŒUVRE (${active.quickQuiz.length} Q · +20 XP)</button>
        </div>
      </div>

      <section class="ws-chars-card">
        <h3>👥 Personnages &amp; Figures clés de l'œuvre</h3>
        <div class="ws-chars-grid">
          ${active.characters.map(c => `
            <div class="ws-char-item">
              <strong>${FE.escapeHtml(c.name)}</strong>
              <p>${FE.formatProse(c.role)}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <div class="ws-parts-stack">
        ${partsHtml || '<div class="empty-msg">Aucun chapitre ne correspond à cette recherche.</div>'}
      </div>
    `;
  }

  function renderCultureView(ui, S, FE) {
    const CULTURE = window.CULTURE_BOOKS_DATA || { books: [], cultureQuiz: [], kholleSubjects: [] };
    const readBooksCount = Object.keys(S.readBooks || {}).length;

    const subTabs = `
      <div class="subtabs-row">
        <button type="button" class="duo-btn btn-sm-duo ${ui.cultureTab === 'books' ? 'duo-btn-green' : 'duo-btn-ghost'}" data-cultab="books">📖 18 Études de Livres (${readBooksCount}/18)</button>
        <button type="button" class="duo-btn btn-sm-duo ${ui.cultureTab === 'quiz' ? 'duo-btn-blue' : 'duo-btn-ghost'}" data-cultab="quiz">🧠 Quiz Culture (16 Q)</button>
        <button type="button" class="duo-btn btn-sm-duo ${ui.cultureTab === 'kholle' ? 'duo-btn-amber' : 'duo-btn-ghost'}" data-cultab="kholle">🎙️ Simulateur Khôlle / Oral</button>
      </div>
    `;

    if (ui.cultureTab === 'quiz') {
      return `
        <div class="view-head">
          <div>
            <h1>🧠 Quiz Culture Littéraire &amp; Philosophique</h1>
            <p class="view-sub">Ancre durablement les 18 ouvrages de culture générale (Balzac, Aristote, Kant, Nietzsche, Valéry, Proust, Wilde, Bourdieu, Benjamin…) avec le moteur Duolingo.</p>
          </div>
          ${subTabs}
        </div>
        <div class="cult-quiz-hero">
          <div>
            <span class="al-step-num">ENTRAÎNEMENT ACTIF · 16 QUESTIONS</span>
            <h2>Défi Culture Générale &amp; Études de Livres</h2>
            <p>Deux séries de 8 questions ciblées (ou le défi intégral de 16 questions) pour maîtriser les citations, concepts et ponts exacts avec Platon, Zola et Woolf — sans jamais confondre un auteur avec un autre !</p>
            <div class="cult-quiz-btns">
              <button type="button" class="duo-btn duo-btn-green" id="cult-launch-s1">🎯 SÉRIE 1 : ANTIQUITÉ &amp; XIXe (8 Q · +30 XP)</button>
              <button type="button" class="duo-btn duo-btn-blue" id="cult-launch-s2">🎯 SÉRIE 2 : XXe &amp; SCIENCES HUMAINES (8 Q · +30 XP)</button>
              <button type="button" class="duo-btn duo-btn-amber" id="cult-launch-all">🏆 MARATHON INTEGRAL (16 Q · +60 XP)</button>
            </div>
          </div>
        </div>
        <div class="cult-mini-grid">
          ${CULTURE.books.map(b => `
            <button type="button" class="cult-mini-pill" data-jump-book="${b.id}">
              <strong>${FE.escapeHtml(b.author)}</strong>
              <span>${FE.escapeHtml(b.title)} (${FE.escapeHtml(b.year)})</span>
            </button>
          `).join('')}
        </div>
      `;
    }

    if (ui.cultureTab === 'kholle') {
      const khList = CULTURE.kholleSubjects || [];
      const curKh = khList.find(k => k.id === ui.activeKholleId) || khList[0];
      if (curKh) ui.activeKholleId = curKh.id;
      const ks = ui.kholleState;
      const m = Math.floor(ks.remainingSec / 60);
      const s = ks.remainingSec % 60;
      const g = ks.grid;
      const totalOral = g.pb + g.maitrise + g.liens + g.oral + g.entretien;

      return `
        <div class="view-head">
          <div>
            <h1>🎙️ Simulateur de Khôlle &amp; Oral de Français CPGE</h1>
            <p class="view-sub">Tire au sort l'un des 18 sujets d'oral (X-ENS, Centrale, Mines, Khôlle MPSI), lance le chrono 20 min prépa / 10 min exposé et auto-évalue ta prestation sur /20.</p>
          </div>
          ${subTabs}
        </div>

        <div class="kh-layout">
          <div class="kh-main-card">
            <div class="kh-top-controls">
              <button type="button" class="duo-btn duo-btn-green btn-sm-duo" id="kh-random">🎲 TIRER UN SUJET ALÉATOIRE</button>
              <select id="kh-select" class="duo-input kh-select">
                ${khList.map((k, idx) => `<option value="${k.id}" ${curKh && k.id === curKh.id ? 'selected' : ''}>#${idx + 1} [${k.bank}] ${k.prompt.slice(0, 62)}…</option>`).join('')}
              </select>
            </div>

            ${curKh ? `
              <div class="kh-subject-box">
                <div class="kh-badges">
                  <span class="al-badge" style="background:#E53935">${FE.escapeHtml(curKh.bank)}</span>
                  <span class="ds-meta-pill">${FE.escapeHtml(curKh.type)}</span>
                </div>
                <h2 class="kh-prompt">${FE.formatProse(curKh.prompt)}</h2>
              </div>
            ` : ''}

            <div class="kh-timer-panel">
              <div class="kh-presets">
                <button type="button" class="sec-pill ${ks.preset === 1200 ? 'active' : ''}" data-khpreset="1200">📝 Prépa 20 min</button>
                <button type="button" class="sec-pill ${ks.preset === 600 ? 'active' : ''}" data-khpreset="600">🎤 Exposé 10 min</button>
                <button type="button" class="sec-pill ${ks.preset === 180 ? 'active' : ''}" data-khpreset="180">⚡ Flash 3 min</button>
              </div>
              <div class="kh-clock-row">
                <span class="al-clock" id="kh-clock-val">⏱ ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}</span>
                <button type="button" class="duo-btn btn-sm-duo ${ks.running ? 'duo-btn-amber' : 'duo-btn-blue'}" id="kh-timer-toggle">${ks.running ? '⏸ Pause' : '▶ Démarrer'}</button>
                <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="kh-timer-reset">↺ Reset</button>
              </div>
            </div>

            ${curKh ? `
              <div class="kh-guide-box">
                <div class="ds-intro-head">
                  <h4>🗺️ Pistes de plan niveau Major (à consulter après ta préparation)</h4>
                  <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="kh-toggle-guide">${ks.showGuide ? 'Masquer le corrigé' : 'Afficher les pistes Major'}</button>
                </div>
                ${ks.showGuide
                  ? `<ul class="kh-guide-list">${curKh.guide.map(pt => `<li>${FE.formatProse(pt)}</li>`).join('')}</ul>`
                  : `<p class="muted">Prépare ton accroche, ta problématique et tes 3 axes à l'oral avant d'ouvrir les pistes du jury !</p>`}
              </div>
            ` : ''}
          </div>

          <aside class="kh-grid-card">
            <h3>📋 Grille d'auto-évaluation Jury</h3>
            <p class="muted" style="font-size:13px;margin-bottom:14px">Évalue honnêtement ton passage à voix haute pour mesurer ton niveau réel.</p>
            <div class="kh-sliders">
              <label class="kh-slider-row">
                <span>Problématisation &amp; enjeu <strong>${g.pb} / 4</strong></span>
                <input type="range" min="0" max="4" value="${g.pb}" data-khgrid="pb" />
              </label>
              <label class="kh-slider-row">
                <span>Précision des exemples &amp; citations <strong>${g.maitrise} / 5</strong></span>
                <input type="range" min="0" max="5" value="${g.maitrise}" data-khgrid="maitrise" />
              </label>
              <label class="kh-slider-row">
                <span>Dialogue Platon × Zola × Woolf <strong>${g.liens} / 5</strong></span>
                <input type="range" min="0" max="5" value="${g.liens}" data-khgrid="liens" />
              </label>
              <label class="kh-slider-row">
                <span>Voix, posture &amp; langue soutenue <strong>${g.oral} / 3</strong></span>
                <input type="range" min="0" max="3" value="${g.oral}" data-khgrid="oral" />
              </label>
              <label class="kh-slider-row">
                <span>Souplesse en entretien / ouverture <strong>${g.entretien} / 3</strong></span>
                <input type="range" min="0" max="3" value="${g.entretien}" data-khgrid="entretien" />
              </label>
            </div>
            <div class="kh-total-box">
              <span>Note estimée de khôlle</span>
              <strong>${totalOral} / 20</strong>
            </div>
            <button type="button" class="duo-btn duo-btn-green btn-full-duo" id="kh-validate-oral">✅ VALIDER MA KHÔLLE (+30 XP)</button>
          </aside>
        </div>
      `;
    }

    // Default tab: 18 Études de livres majeurs
    const cats = ['ALL', 'Antiquité', 'XIXe siècle', 'XXe siècle', 'Philosophie & Essais'];
    const q = FE.stripAccents(ui.bookQuery || '');
    const filtered = CULTURE.books.filter(b => {
      if (ui.bookCat !== 'ALL' && b.category !== ui.bookCat) return false;
      if (q) {
        const hay = FE.stripAccents(`${b.author} ${b.title} ${b.summary} ${b.thesis} ${b.tags.join(' ')} ${b.bridges}`);
        return hay.includes(q);
      }
      return true;
    });

    const active = filtered.find(b => b.id === ui.activeBookId) || filtered[0] || CULTURE.books[0];
    if (active) ui.activeBookId = active.id;

    const catPills = cats.map(c => {
      const cnt = c === 'ALL' ? CULTURE.books.length : CULTURE.books.filter(x => x.category === c).length;
      return `<button type="button" class="sec-pill ${ui.bookCat === c ? 'active' : ''}" data-bcat="${FE.escapeHtml(c)}">${c === 'ALL' ? `Tous (${cnt})` : `${c} (${cnt})`}</button>`;
    }).join('');

    const listHtml = filtered.map(b => {
      const done = !!(S.readBooks && S.readBooks[b.id]);
      return `
        <button type="button" class="ds-list-item ${active && b.id === active.id ? 'active' : ''} ${done ? 'done' : ''}" data-bkid="${b.id}">
          <div class="ds-li-top">
            <span class="ds-bank-badge" style="background:${b.color}">${FE.escapeHtml(b.category)}</span>
            <span class="ds-axis-lbl">${FE.escapeHtml(b.year)}</span>
            ${done ? '<span class="rl-done-mark">✓</span>' : ''}
          </div>
          <div class="ds-li-title">${FE.escapeHtml(b.author)} — <em>${FE.escapeHtml(b.title)}</em></div>
        </button>
      `;
    }).join('');

    const isDone = active && !!(S.readBooks && S.readBooks[active.id]);
    const detailHtml = active ? `
      <div class="ds-detail">
        <div class="ds-detail-head">
          <div class="ds-badges">
            <span class="ds-bank-badge" style="background:${active.color}">${FE.escapeHtml(active.category)}</span>
            <span class="ds-meta-pill">${FE.escapeHtml(active.genre)}</span>
            <span class="ds-meta-pill">${FE.escapeHtml(active.year)}</span>
          </div>
          <h2>${FE.escapeHtml(active.author)} — <em>${FE.escapeHtml(active.title)}</em></h2>
          <div class="ds-kw-row" style="margin-top:8px">${active.tags.map(t => `<span class="ds-kw">${FE.escapeHtml(t)}</span>`).join('')}</div>
        </div>

        <div class="ds-card">
          <h4>📖 Résumé &amp; Anatomie de l'œuvre</h4>
          <p>${FE.formatProse(active.summary)}</p>
        </div>

        <div class="ds-card ds-card-pb">
          <h4>💡 Thèse centrale à retenir</h4>
          <p>${FE.formatProse(active.thesis)}</p>
        </div>

        <blockquote class="ch-quote">${FE.formatProse(active.quote)}</blockquote>

        <div class="ds-card">
          <h4>🔗 Ponts directs avec le programme (Platon × Zola × Woolf)</h4>
          <p>${FE.formatProse(active.bridges)}</p>
        </div>

        <div class="ds-card bk-hook-card">
          <h4>✍️ Prêt-à-placer en copie (Accroche / Transition / Ouverture)</h4>
          <p>${FE.formatProse(active.hookExample)}</p>
        </div>

        <div class="ds-card ds-card-trap">
          <h4>🚨 Piège à éviter avec cette référence</h4>
          <p>${FE.formatProse(active.trap)}</p>
        </div>

        <div class="ds-footer-act">
          <button type="button" class="duo-btn ${isDone ? 'duo-btn-ghost' : 'duo-btn-green'}" id="bk-mark-read">
            ${isDone ? '✓ Livre intégré à ma culture (cliquer pour retirer)' : '✅ INTÉGRER CE LIVRE À MA CULTURE (+15 XP)'}
          </button>
        </div>
      </div>
    ` : '';

    return `
      <div class="view-head">
        <div>
          <h1>📚 Culture Générale &amp; 18 Études de Livres Majeurs</h1>
          <p class="view-sub">Élargis ta culture littéraire et philosophique (accroches X-ENS/Mines, ouvertures de conclusion, oraux) · <strong>${readBooksCount}/18</strong> intégrés.</p>
        </div>
        ${subTabs}
      </div>
      <div class="concours-toolbar">
        <div class="sec-pills-row">${catPills}</div>
        <input type="search" id="book-search" class="duo-input" placeholder="🔍 Chercher un auteur, livre ou concept (Frenhofer, catharsis, aura…)" value="${FE.escapeHtml(ui.bookQuery || '')}" />
      </div>
      <div class="ds-layout">
        <aside class="ds-list">${listHtml || '<div class="empty-msg">Aucun ouvrage trouvé.</div>'}</aside>
        <div class="ds-main">${detailHtml}</div>
      </div>
    `;
  }

  function renderToolkitSubtab(tabId, ui, FE) {
    const TK = window.FRENCH_TOOLKIT || { figures: [], connectors: [], styleUpgrades: [], grammarTraps: [], toolkitQuiz: [] };

    if (tabId === 'figures') {
      const fams = ['ALL', ...Array.from(new Set(TK.figures.map(f => f.family)))];
      const q = FE.stripAccents(ui.figQuery || '');
      const items = TK.figures.filter(f => {
        if (ui.figFamily !== 'ALL' && f.family !== ui.figFamily) return false;
        if (q) return FE.stripAccents(`${f.name} ${f.family} ${f.def} ${f.example} ${f.effect}`).includes(q);
        return true;
      });

      return `
        <div class="tk-toolbar">
          <div class="sec-pills-row">
            ${fams.map(fm => `<button type="button" class="sec-pill ${ui.figFamily === fm ? 'active' : ''}" data-figfam="${FE.escapeHtml(fm)}">${fm === 'ALL' ? `Toutes (${TK.figures.length})` : FE.escapeHtml(fm)}</button>`).join('')}
          </div>
          <input type="search" id="fig-search" class="duo-input" placeholder="🔍 Filtrer les figures (chiasme, oxymore, litote, hypotypose…)" value="${FE.escapeHtml(ui.figQuery || '')}" />
        </div>
        <div class="tk-banner-tip">
          <strong>🏆 Règle d'or CPGE :</strong> Nommer une figure sans expliquer son effet de sens rapporte <strong>0 point</strong>. Chaque carte ci-dessous te donne l'effet analytique exact à rédiger !
        </div>
        <div class="fig-grid">
          ${items.map(f => `
            <div class="fig-card">
              <div class="fig-head">
                <strong>${FE.escapeHtml(f.name)}</strong>
                <span class="fig-fam">${FE.escapeHtml(f.family)}</span>
              </div>
              <p class="fig-def">${FE.formatProse(f.def)}</p>
              <div class="fig-ex"><strong>Exemple :</strong> ${FE.formatProse(f.example)}</div>
              <div class="fig-eff"><strong>💡 Effet à commenter :</strong> ${FE.formatProse(f.effect)}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (tabId === 'connectors') {
      return `
        <div class="tk-section-head">
          <h2>🔗 Banque des Connecteurs Logiques d'Élite</h2>
          <p class="muted">Structure tes transitions dialectiques, concessions et introductions de citations sans jamais répéter « de plus » ou « en effet ».</p>
        </div>
        <div class="conn-grid">
          ${TK.connectors.map(c => `
            <div class="conn-card">
              <h3>${FE.escapeHtml(c.role)}</h3>
              <ul>${c.items.map(it => `<li>${FE.formatProse(it)}</li>`).join('')}</ul>
            </div>
          `).join('')}
        </div>

        <div class="tk-section-head" style="margin-top:26px">
          <h2>✨ 12 Upgrades de Style : Passe de 11/20 à 18/20</h2>
          <p class="muted">Élimine les verbes pauvres et tournures orales pour adopter immédiatement la prose analytique des Majors.</p>
        </div>
        <div class="traps-grid">
          ${TK.styleUpgrades.map(u => `
            <div class="trap-card">
              <div class="trap-wrong"><strong>❌ À bannir :</strong> ${FE.escapeHtml(u.weak)}</div>
              <div class="trap-right"><strong>✅ Version Major :</strong> ${FE.escapeHtml(u.strong)}</div>
              <p class="muted" style="font-size:12.5px;margin:8px 0 0">${FE.escapeHtml(u.why)}</p>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (tabId === 'grammar') {
      return `
        <div class="tk-quiz-callout">
          <div>
            <h3>✍️ Zéro Faute Éliminatoire en Copie CPGE</h3>
            <p>Aux concours scientifiques, une copie truffée de fautes de syntaxe (« malgré que », « pallier à », « après que + subjonctif ») perd jusqu'à <strong>3 points</strong>. Maîtrise ces 20 règles puis teste-toi en chrono !</p>
          </div>
          <button type="button" class="duo-btn duo-btn-green" id="tk-launch-quiz">🎯 LANCER LE QUIZ LANGUE &amp; STYLE (16 Q · +50 XP)</button>
        </div>
        <div class="traps-grid">
          ${TK.grammarTraps.map((g, i) => `
            <div class="trap-card">
              <div class="trap-head">
                <span class="trap-num">RÈGLE #${i + 1}</span>
                <span class="trap-impact">Langue CPGE</span>
              </div>
              <h3>${FE.escapeHtml(g.rule)}</h3>
              <div class="trap-wrong"><strong>❌ Faute :</strong> ${FE.escapeHtml(g.wrong)}</div>
              <div class="trap-right"><strong>✅ Correct :</strong> ${FE.escapeHtml(g.right)}</div>
              <p class="muted" style="font-size:12.5px;margin:8px 0 0"><strong>💡 Astuce :</strong> ${FE.escapeHtml(g.tip)}</p>
            </div>
          `).join('')}
        </div>
      `;
    }

    return '';
  }

  root.CultureWorksUI = {
    renderWorksSummaries,
    renderCultureView,
    renderToolkitSubtab
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
