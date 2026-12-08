// LettresPrépa Major — Application Complète Style Duolingo Rouge (« Les arcanes de la création » 2026-2027)
// Shell 3 colonnes : Parcours 24 Unités (144 Leçons / 576 Questions), Analyse Express Chronométrée (12 textes),
// Cours 12 Chapitres + Résumés Intégraux des Œuvres (30 étapes), Atelier Résumé CPGE, Culture & 18 Études de Livres + Khôlle,
// 36 Dissertations + 3 Épreuves Blanches, 60 Flashcards & Boîte à Outils Français (Figures, Style, Orthographe), PWA Téléchargeable.

(function () {
  'use strict';

  const FE = window.FrenchEngine;
  const LP = window.LessonPlayer;
  const RL = window.ResumeLab;
  const AL = window.AnalyseLab;
  const CW = window.CultureWorksUI;
  const COURSE = window.COURSE_DATA || [];
  const WORKS = window.WORKS_SUMMARIES || [];
  const ANALYSES = window.ANALYSES_DATA || [];
  const CULTURE = window.CULTURE_BOOKS_DATA || { books: [], cultureQuiz: [], kholleSubjects: [] };
  const TOOLKIT = window.FRENCH_TOOLKIT || { figures: [], connectors: [], styleUpgrades: [], grammarTraps: [], toolkitQuiz: [] };
  const FICHES = window.MAJOR_FICHES || { flashcards: [], concoursSpecs: [], lexique: [], traps: [], leagues: [] };
  const CONCOURS = window.CONCOURS_DATA || { subjects: [], mockExams: [] };
  const RESUMES = window.RESUMES_DATA || [];
  const PARCOURS = [
    ...(window.PARCOURS_PART1 || []),
    ...(window.PARCOURS_PART2 || []),
    ...(window.PARCOURS_PART3 || []),
    ...(window.PARCOURS_PART4 || []),
    ...(window.PARCOURS_PART5 || []),
    ...(window.PARCOURS_PART6 || [])
  ];

  // ---- PWA INSTALL PROMPT & SERVICE WORKER ----
  let deferredInstallPrompt = null;
  let isAppInstalled = typeof window !== 'undefined' && (
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true
  );
  if (typeof window !== 'undefined') {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (typeof render === 'function' && ui && ui.showDownloadModal) render();
    });
    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      isAppInstalled = true;
    });
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  const STORE_KEY = 'lettresprepa_major_state_v1';
  const MAX_HEARTS = 5;
  const HEART_REGEN_MS = 15 * 60 * 1000;

  const CONCOURS_COLORS = {
    'X-ENS': '#D97706',
    'Mines-Ponts': '#B71C1C',
    'Centrale-Supélec': '#1CB0F6',
    'CCINP': '#E53935',
    'e3a-Polytech': '#0099E5',
    'Banque PT': '#D81B60'
  };

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function defaultState() {
    return {
      xp: 0,
      gems: 150,
      hearts: MAX_HEARTS,
      heartUpdatedAt: Date.now(),
      infiniteHearts: false,
      streak: 1,
      lastActiveDay: todayStr(),
      activeDays: [todayStr()],
      streakFreezes: 1,
      boostUntil: 0,
      soundOn: true,
      themeMode: 'auto', // 'auto' | 'light' | 'dark'
      completedNodes: {},
      openedChests: {},
      unlockedUnits: { u1: true },
      mistakes: [],
      doneResumes: {},
      doneDisserts: {},
      doneAnalyses: {},
      readBooks: {},
      readWorkParts: {},
      masteredCards: {},
      daily: {
        day: todayStr(),
        xp: 0,
        lessons: 0,
        perfect: 0,
        claimed: {}
      }
    };
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (!raw) return defaultState();
      const s = { ...defaultState(), ...raw };
      s.completedNodes = s.completedNodes || {};
      s.openedChests = s.openedChests || {};
      s.unlockedUnits = { u1: true, ...(s.unlockedUnits || {}) };
      s.mistakes = Array.isArray(s.mistakes) ? s.mistakes : [];
      s.doneResumes = s.doneResumes || {};
      s.doneDisserts = s.doneDisserts || {};
      s.doneAnalyses = s.doneAnalyses || {};
      s.readBooks = s.readBooks || {};
      s.readWorkParts = s.readWorkParts || {};
      s.masteredCards = s.masteredCards || {};
      s.activeDays = Array.isArray(s.activeDays) ? s.activeDays : [todayStr()];
      if (!s.daily || s.daily.day !== todayStr()) {
        s.daily = { day: todayStr(), xp: 0, lessons: 0, perfect: 0, claimed: {} };
      }
      return s;
    } catch (e) {
      return defaultState();
    }
  }

  const S = loadState();
  FE.Sound.setEnabled(S.soundOn !== false);

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) {}
  }

  function applyTheme() {
    const html = document.documentElement;
    html.classList.remove('theme-dark', 'theme-light');
    if (S.themeMode === 'dark') html.classList.add('theme-dark');
    else if (S.themeMode === 'light') html.classList.add('theme-light');
  }
  applyTheme();

  function syncHearts() {
    if (S.infiniteHearts || S.hearts >= MAX_HEARTS) return;
    const elapsed = Date.now() - (S.heartUpdatedAt || Date.now());
    const gained = Math.floor(elapsed / HEART_REGEN_MS);
    if (gained > 0) {
      S.hearts = Math.min(MAX_HEARTS, S.hearts + gained);
      S.heartUpdatedAt = S.hearts >= MAX_HEARTS ? Date.now() : (S.heartUpdatedAt + gained * HEART_REGEN_MS);
      saveState();
    }
  }

  function touchStreak() {
    const td = todayStr();
    if (S.lastActiveDay !== td) {
      const prev = new Date(S.lastActiveDay + 'T00:00:00');
      const now = new Date(td + 'T00:00:00');
      const diffDays = Math.round((now - prev) / 86400000);
      if (diffDays === 1) {
        S.streak += 1;
      } else if (diffDays > 1 && S.streakFreezes > 0) {
        S.streakFreezes -= 1;
      } else if (diffDays > 1) {
        S.streak = 1;
      }
      S.lastActiveDay = td;
    }
    if (!S.activeDays.includes(td)) S.activeDays.push(td);
    if (S.activeDays.length > 30) S.activeDays = S.activeDays.slice(-30);
  }

  function isBoostActive() {
    return S.boostUntil && Date.now() < S.boostUntil;
  }

  function awardXP(xp, gems, opts) {
    touchStreak();
    S.xp += xp;
    S.gems += gems || 0;
    if (S.daily.day !== todayStr()) {
      S.daily = { day: todayStr(), xp: 0, lessons: 0, perfect: 0, claimed: {} };
    }
    S.daily.xp += xp;
    if (opts && opts.lesson) S.daily.lessons += 1;
    if (opts && opts.perfect) S.daily.perfect += 1;
    saveState();
  }

  function getLeague(xp) {
    const list = FICHES.leagues || [];
    let cur = list[0] || { name: 'Ligue Sup', icon: '🌱', minXp: 0, color: '#E53935' };
    let next = null;
    for (let i = 0; i < list.length; i++) {
      if (xp >= list[i].minXp) {
        cur = list[i];
        next = list[i + 1] || null;
      }
    }
    return { cur, next };
  }

  // ---- COMPUTE PARCOURS UNLOCKS & STATS ----
  function getAllLessonNodes() {
    const out = [];
    for (const u of PARCOURS) {
      for (const n of u.nodes) {
        if (n.type === 'lesson') out.push({ unit: u, node: n });
      }
    }
    return out;
  }

  function getTotalQuestionsCount() {
    return getAllLessonNodes().reduce((acc, x) => acc + (x.node.questions ? x.node.questions.length : 0), 0);
  }

  function isUnitUnlocked(unitIdx) {
    const u = PARCOURS[unitIdx];
    if (!u) return false;
    if (unitIdx === 0 || S.unlockedUnits[u.id]) return true;
    const prev = PARCOURS[unitIdx - 1];
    if (!prev) return true;
    return prev.nodes.filter(n => n.type === 'lesson').every(n => !!S.completedNodes[n.id]);
  }

  function getUnitProgress(u) {
    const lessons = u.nodes.filter(n => n.type === 'lesson');
    const done = lessons.filter(n => !!S.completedNodes[n.id]).length;
    return { done, total: lessons.length };
  }

  function getNodeStatus(u, unitIdx, nodeIdx) {
    const node = u.nodes[nodeIdx];
    const unitOpen = isUnitUnlocked(unitIdx);
    if (!unitOpen) return 'locked';
    if (node.type === 'chest') {
      if (S.openedChests[node.id]) return 'done';
      // Coffre débloqué dès que toutes les leçons précédentes de l'unité sont terminées
      const prevLessonsDone = u.nodes.slice(0, nodeIdx).filter(n => n.type === 'lesson').every(n => !!S.completedNodes[n.id]);
      return prevLessonsDone ? 'active' : 'locked';
    }
    if (S.completedNodes[node.id]) return 'done';
    const prevLessonsDone = u.nodes.slice(0, nodeIdx).filter(n => n.type === 'lesson').every(n => !!S.completedNodes[n.id]);
    return prevLessonsDone ? 'active' : 'locked';
  }

  // ---- UI STATE ----
  const ui = {
    view: 'parcours', // 'parcours' | 'analyse' | 'course' | 'resume' | 'culture' | 'concours' | 'fiches' | 'shop'
    sectionFilter: 0, // 0 = all, 1..7
    selectedPopover: null, // { unitId, nodeId }
    courseTab: 'chapters', // 'chapters' | 'works'
    courseCat: 'ALL',
    courseQuery: '',
    activeChapterId: COURSE[0] ? COURSE[0].id : null,
    activeWorkId: WORKS[0] ? WORKS[0].id : null,
    workQuery: '',
    analyseState: { selectedId: ANALYSES[0] ? ANALYSES[0].id : null, filter: 'ALL', speedMode: 'blitz', sessions: {} },
    analyseController: null,
    resumeState: { selectedId: RESUMES[0] ? RESUMES[0].id : 'free', filter: 'ALL', freeTarget: 100 },
    cultureTab: 'books', // 'books' | 'quiz' | 'kholle'
    bookCat: 'ALL',
    bookQuery: '',
    activeBookId: CULTURE.books[0] ? CULTURE.books[0].id : null,
    activeKholleId: CULTURE.kholleSubjects[0] ? CULTURE.kholleSubjects[0].id : null,
    kholleState: {
      preset: 1200,
      remainingSec: 1200,
      running: false,
      interval: null,
      showGuide: false,
      grid: { pb: 3, maitrise: 4, liens: 4, oral: 2, entretien: 2 }
    },
    concoursTab: 'dissert', // 'dissert' | 'exams'
    concoursFilter: 'ALL',
    concoursQuery: '',
    activeDissertId: CONCOURS.subjects[0] ? CONCOURS.subjects[0].id : null,
    showDissertIntro: false,
    examSession: null, // { exam, idx, answers, remainingSec, interval, done }
    fichesTab: 'cards', // 'cards' | 'figures' | 'connectors' | 'grammar' | 'traps' | 'lexique' | 'specs'
    figFamily: 'ALL',
    figQuery: '',
    cardTag: 'ALL',
    cardIdx: 0,
    cardFlipped: false,
    cardOrder: null,
    lexQuery: '',
    showDownloadModal: false,
    showMobileMore: false,
    toast: null
  };

  function downloadIconSvg(size) {
    const s = size || 20;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>`;
  }

  function stopKholleTimer() {
    if (ui.kholleState && ui.kholleState.interval) {
      clearInterval(ui.kholleState.interval);
      ui.kholleState.interval = null;
      ui.kholleState.running = false;
    }
  }

  function stopAnalyseTimer() {
    if (ui.analyseController && typeof ui.analyseController.stopTimer === 'function') {
      ui.analyseController.stopTimer();
    }
    if (ui.analyseState && ui.analyseState.timerInterval) {
      clearInterval(ui.analyseState.timerInterval);
      ui.analyseState.timerInterval = null;
    }
  }

  function triggerBlobDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 300);
  }

  async function downloadOfflineHtmlApp() {
    // Sur GitHub Pages (http/https), tente d'abord de télécharger le bundle autonome dist/lettresprepa_major.html
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        const resp = await fetch('./dist/lettresprepa_major.html', { cache: 'no-cache' });
        if (resp.ok) {
          const text = await resp.text();
          if (text && text.length > 50000 && text.includes('BUILD_MARKER')) {
            triggerBlobDownload('LettresPrepa_Major_HorsLigne.html', text, 'text/html;charset=utf-8');
            showToast('📥 Application hors-ligne téléchargée (LettresPrepa_Major_HorsLigne.html) !', 'green');
            return;
          }
        }
      } catch (e) {}
    }
    // Fallback universel : sérialisation propre du document courant (sans modal ni toast ouvert)
    try {
      const clone = document.documentElement.cloneNode(true);
      clone.querySelectorAll('#download-app-modal, #mobile-more-sheet, #duo-toast, .dl-overlay').forEach(el => el.remove());
      const appNode = clone.querySelector('#app');
      if (appNode) appNode.innerHTML = '';
      const htmlStr = '<!DOCTYPE html>\n' + clone.outerHTML;
      triggerBlobDownload('LettresPrepa_Major_HorsLigne.html', htmlStr, 'text/html;charset=utf-8');
      showToast('📥 Application hors-ligne téléchargée !', 'green');
    } catch (e) {
      showToast('Impossible de générer le fichier sur ce navigateur.', 'amber');
    }
  }

  function launchCustomQuiz(title, questions, xpReward, gemsReward, accent) {
    if (!questions || !questions.length) return;
    LP.launchLesson({
      title,
      accent: accent || '#E53935',
      mode: 'practice',
      questions,
      xpReward: xpReward || 25,
      gemsReward: gemsReward || 15,
      nodeId: 'custom_' + Date.now(),
      helpers: lessonHelpers(),
      onComplete: (res) => {
        awardXP(res.xp, res.gems, { lesson: true, perfect: res.perfect });
        showToast(`🏆 « ${title} » terminé ! +${res.xp} XP · +${res.gems} 💎`, 'green');
        render();
      },
      onExit: () => render()
    });
  }

  function showToast(msg, tone) {
    ui.toast = { msg, tone: tone || 'green' };
    render();
    setTimeout(() => {
      if (ui.toast && ui.toast.msg === msg) {
        ui.toast = null;
        const el = document.getElementById('duo-toast');
        if (el) el.remove();
      }
    }, 3000);
  }

  function lessonHelpers() {
    return {
      getHearts: () => { syncHearts(); return S.hearts; },
      loseHeart: () => {
        if (S.infiniteHearts) return;
        S.hearts = Math.max(0, S.hearts - 1);
        S.heartUpdatedAt = Date.now();
        saveState();
      },
      isInfiniteHearts: () => !!S.infiniteHearts,
      isBoostActive,
      getGems: () => S.gems,
      refillHeartsWithGems: () => {
        if (S.gems < 200) return false;
        S.gems -= 200;
        S.hearts = MAX_HEARTS;
        S.heartUpdatedAt = Date.now();
        saveState();
        return true;
      },
      enableInfiniteHearts: () => {
        S.infiniteHearts = true;
        saveState();
      },
      onSoundToggle: (v) => { S.soundOn = v; saveState(); },
      recordMistake: (entry) => {
        if (!S.mistakes.some(m => m.uid === entry.uid)) {
          S.mistakes.unshift(entry);
          if (S.mistakes.length > 60) S.mistakes = S.mistakes.slice(0, 60);
          saveState();
        }
      },
      clearMistake: (uid) => {
        S.mistakes = S.mistakes.filter(m => m.uid !== uid);
        saveState();
      },
      launchHeartPractice
    };
  }

  function launchLessonNode(u, node) {
    syncHearts();
    if (!S.infiniteHearts && S.hearts <= 0) {
      showToast('Plus de cœurs ! Lance un Entraînement Cœur gratuit dans le panneau droit ❤️', 'amber');
      return;
    }
    const alreadyDone = !!S.completedNodes[node.id];
    LP.launchLesson({
      title: `${u.num}. ${node.title}`,
      subtitle: u.title,
      accent: u.color,
      mode: 'lesson',
      questions: node.questions,
      xpReward: alreadyDone ? 10 : (node.xp || 20),
      gemsReward: alreadyDone ? 5 : 12,
      nodeId: node.id,
      unitId: u.id,
      helpers: lessonHelpers(),
      onComplete: (res) => {
        S.completedNodes[node.id] = true;
        // Débloque l'unité suivante si toute l'unité est complétée
        const uIdx = PARCOURS.findIndex(x => x.id === u.id);
        if (uIdx >= 0 && uIdx + 1 < PARCOURS.length) {
          const allDone = u.nodes.filter(n => n.type === 'lesson').every(n => !!S.completedNodes[n.id]);
          if (allDone) S.unlockedUnits[PARCOURS[uIdx + 1].id] = true;
        }
        awardXP(res.xp, res.gems, { lesson: true, perfect: res.perfect });
        ui.selectedPopover = null;
        showToast(`+${res.xp} XP · +${res.gems} 💎 — « ${node.title} » validée !`, 'green');
        render();
      },
      onExit: () => render()
    });
  }

  function launchSkipTest(u) {
    const pool = [];
    for (const n of u.nodes) {
      if (n.type === 'lesson' && n.questions && n.questions.length) {
        pool.push(n.questions[0]);
      }
    }
    const questions = pool.slice(0, 5);
    LP.launchLesson({
      title: `Test de saut — Unité ${u.num} : ${u.title}`,
      mode: 'skip',
      questions,
      xpReward: 40,
      gemsReward: 25,
      nodeId: `skip_${u.id}`,
      unitId: u.id,
      helpers: lessonHelpers(),
      onComplete: (res) => {
        const idx = PARCOURS.findIndex(x => x.id === u.id);
        for (let i = 0; i <= idx; i++) S.unlockedUnits[PARCOURS[i].id] = true;
        awardXP(res.xp, res.gems, { lesson: true, perfect: res.perfect });
        showToast(`🔓 Unité ${u.num} débloquée ! (+${res.xp} XP)`, 'green');
        render();
      },
      onExit: () => render()
    });
  }

  function launchHeartPractice() {
    const allQ = [];
    for (const { unit, node } of getAllLessonNodes()) {
      if (S.unlockedUnits[unit.id] || unit.num <= 2) {
        for (const q of (node.questions || [])) {
          if (q.type !== 'mini_redact') allQ.push(q);
        }
      }
    }
    const picked = allQ.sort(() => Math.random() - 0.5).slice(0, 5);
    LP.launchLesson({
      title: 'Entraînement Cœur — Recharge gratuite',
      mode: 'hearts',
      questions: picked,
      xpReward: 15,
      gemsReward: 5,
      nodeId: 'hearts_practice',
      helpers: lessonHelpers(),
      onComplete: (res) => {
        S.hearts = Math.min(MAX_HEARTS, S.hearts + (res.perfect ? 2 : 1));
        S.heartUpdatedAt = Date.now();
        awardXP(res.xp, res.gems, { lesson: true, perfect: res.perfect });
        showToast(`❤️ +${res.perfect ? 2 : 1} cœur(s) restauré(s) !`, 'green');
        render();
      },
      onExit: () => render()
    });
  }

  function launchMistakesReview() {
    if (!S.mistakes.length) {
      showToast('Aucune erreur enregistrée : zéro faute ! ✨', 'green');
      return;
    }
    const picked = S.mistakes.slice(0, 6).map(m => ({ ...m.question, _uid: m.uid }));
    LP.launchLesson({
      title: `Salle de révision (${picked.length} erreur${picked.length > 1 ? 's' : ''})`,
      mode: 'mistakes',
      questions: picked,
      xpReward: 25,
      gemsReward: 15,
      nodeId: 'mistakes_review',
      helpers: lessonHelpers(),
      onComplete: (res) => {
        awardXP(res.xp, res.gems, { lesson: true, perfect: res.perfect });
        showToast(`🔁 Révision terminée ! +${res.xp} XP`, 'green');
        render();
      },
      onExit: () => render()
    });
  }

  // ---- SVG ICONS POUR LES NŒUDS DU PARCOURS ----
  function nodeIconSvg(icon, status) {
    if (status === 'done' && icon !== 'chest' && icon !== 'crown') {
      return `<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    }
    const map = {
      star: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`,
      book: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
      puzzle: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4c-1.1 0-2 .9-2 2v3.8h1.5c1.5 0 2.7 1.2 2.7 2.7s-1.2 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.5 1.2-2.7 2.7-2.7s2.7 1.2 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z"/></svg>`,
      bug: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
      pen: `<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
      scale: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="21"/><line x1="4" y1="7" x2="20" y2="7"/><path d="M4 7l-2 7h6l-2-7z"/><path d="M20 7l-2 7h6l-2-7z"/></svg>`,
      chest: `<span style="font-size:28px;line-height:1">${status === 'done' ? '✨' : '🎁'}</span>`,
      crown: `<span style="font-size:27px;line-height:1">👑</span>`
    };
    return map[icon] || map.star;
  }

  // ===========================================================================
  // VUE 1 : PARCOURS DUOLINGO (20 UNITÉS · 120 LEÇONS · 20 COFFRES · 480 Q)
  // ===========================================================================
  function renderParcours() {
    const allLessons = getAllLessonNodes();
    const doneLessons = allLessons.filter(x => !!S.completedNodes[x.node.id]).length;
    const totalLessons = allLessons.length;
    const totalQ = getTotalQuestionsCount();
    const globalPct = Math.round((doneLessons / Math.max(1, totalLessons)) * 100);

    const sections = [
      { id: 0, label: `Tout (${PARCOURS.length})` },
      { id: 1, label: '1 · Thème & Ion' },
      { id: 2, label: '2 · Rép. X' },
      { id: 3, label: '3 · Zola' },
      { id: 4, label: '4 · Woolf' },
      { id: 5, label: '5 · Méthode' },
      { id: 6, label: '6 · X-ENS' },
      { id: 7, label: '7 · Analyse, Culture & Style' }
    ];

    const secBar = sections.map(sec => `
      <button type="button" class="sec-pill ${ui.sectionFilter === sec.id ? 'active' : ''}" data-sec="${sec.id}">${sec.label}</button>
    `).join('');

    const visibleUnits = PARCOURS.filter(u => ui.sectionFilter === 0 || u.section === ui.sectionFilter);
    const OFFSETS = [0, -56, -80, -34, 34, 72, 22];

    let lastSectionRendered = null;
    let firstActiveFound = false;

    const unitsHtml = visibleUnits.map(u => {
      const unitIdx = PARCOURS.findIndex(x => x.id === u.id);
      const unlocked = isUnitUnlocked(unitIdx);
      const prog = getUnitProgress(u);

      let sectionDivider = '';
      if (u.section !== lastSectionRendered) {
        lastSectionRendered = u.section;
        sectionDivider = `
          <div class="path-sec-divider">
            <span>${FE.escapeHtml(u.sectionTitle)}</span>
          </div>
        `;
      }

      const nodesHtml = u.nodes.map((node, nIdx) => {
        const status = getNodeStatus(u, unitIdx, nIdx);
        const offset = OFFSETS[nIdx % OFFSETS.length];
        const isFirstActive = status === 'active' && node.type === 'lesson' && !firstActiveFound;
        if (isFirstActive) firstActiveFound = true;
        const isPopOpen = ui.selectedPopover && ui.selectedPopover.unitId === u.id && ui.selectedPopover.nodeId === node.id;

        const kindLabels = {
          concept: 'Concepts & Repères',
          quote: 'Textes & Citations',
          error: 'Chasse aux Contresens',
          method: 'Méthode & Rédaction',
          compare: 'Croisements Triangulaires',
          boss: 'Épreuve Boss Unité'
        };

        let popoverHtml = '';
        if (isPopOpen && node.type === 'lesson') {
          const isDone = status === 'done';
          popoverHtml = `
            <div class="node-popover" style="--nc:${u.color};--ncd:${u.colorDark}">
              <div class="np-arrow"></div>
              <div class="np-kicker">${FE.escapeHtml(kindLabels[node.kind] || 'Leçon')} · ${(node.questions || []).length} questions</div>
              <div class="np-title">${FE.escapeHtml(node.title)}</div>
              <button type="button" class="duo-btn duo-btn-white btn-full-duo" data-launch-u="${u.id}" data-launch-n="${node.id}">
                ${isDone ? `RÉVISER (+10 XP)` : `COMMENCER (+${node.xp || 20} XP)`}
              </button>
            </div>
          `;
        }

        const mascotAside = nIdx === 2 ? `
          <div class="path-mascot-side ${offset < 0 ? 'side-right' : 'side-left'}">
            ${LP.mascotSvg(prog.done === prog.total ? 'celebrate' : 'happy', 74)}
            <div class="pm-caption">${prog.done === prog.total ? 'Unité maîtrisée !' : `Unité ${u.num} · ${prog.done}/${prog.total}`}</div>
          </div>
        ` : '';

        return `
          <div class="path-node-row">
            ${mascotAside}
            <div class="path-node-wrap" style="transform:translateX(${offset}px)">
              ${isFirstActive ? `<div class="start-bubble" style="--nc:${u.color}">COMMENCER</div>` : ''}
              ${status === 'active' && node.type === 'lesson' ? `<div class="node-ring" style="--nc:${u.color}"></div>` : ''}
              <button type="button"
                class="path-node pn-${status} pn-type-${node.type} ${node.icon === 'crown' ? 'pn-boss' : ''}"
                style="--nc:${u.color};--ncd:${u.colorDark}"
                data-node-u="${u.id}" data-node-id="${node.id}" data-node-status="${status}"
                title="${FE.escapeHtml(node.title)}">
                ${nodeIconSvg(node.icon, status)}
              </button>
              <div class="pn-label">${FE.escapeHtml(node.title)}</div>
              ${popoverHtml}
            </div>
          </div>
        `;
      }).join('');

      return `
        ${sectionDivider}
        <section class="unit-block ${unlocked ? '' : 'unit-locked'}" id="unit-${u.id}">
          <header class="unit-banner" style="--uc:${u.color};--ucd:${u.colorDark}">
            <div class="ub-left">
              <div class="ub-kicker">UNITÉ ${u.num} · ${prog.done}/${prog.total} LEÇONS</div>
              <h2 class="ub-title">${FE.escapeHtml(u.title)}</h2>
              <p class="ub-sub">${FE.escapeHtml(u.subtitle)}</p>
            </div>
            <div class="ub-actions">
              <button type="button" class="ub-guide-btn" data-open-ch="${u.chapterId}">📖 GUIDE</button>
              ${!unlocked ? `<button type="button" class="ub-skip-btn" data-skip-u="${u.id}">🔓 SAUTER ICI</button>` : ''}
            </div>
          </header>
          <div class="path-winding">
            ${nodesHtml}
          </div>
        </section>
      `;
    }).join('');

    return `
      <div class="parcours-top-card">
        <div class="ptc-row">
          <div>
            <div class="ptc-kicker">PROGRAMME CPGE 2026-2027 · LES ARCANES DE LA CRÉATION</div>
            <h1 class="ptc-title">Parcours Major Français-Philosophie</h1>
            <p class="ptc-sub"><strong>${PARCOURS.length} Unités · ${totalLessons} Leçons · ${totalQ} Questions</strong> · Platon (<em>Ion</em> &amp; <em>République X</em>), Zola (<em>L'Œuvre</em>), Woolf (<em>Un lieu à soi</em>), Analyse Express, Culture &amp; Langue.</p>
          </div>
          <div class="ptc-pct">
            <div class="ptc-pct-val">${globalPct}%</div>
            <div class="ptc-pct-lbl">${doneLessons}/${totalLessons}</div>
          </div>
        </div>
        <div class="ptc-bar"><div class="ptc-bar-fill" style="width:${Math.max(2, globalPct)}%"></div></div>
        <div class="sec-pills-row">${secBar}</div>
      </div>
      <div class="units-stack">${unitsHtml}</div>
    `;
  }

  // ===========================================================================
  // VUE 2 : COURS COMPLET (12 CHAPITRES) + RÉSUMÉS INTÉGRAUX DES ŒUVRES
  // ===========================================================================
  function renderCourse() {
    const courseSubTabs = `
      <div class="subtabs-row">
        <button type="button" class="duo-btn btn-sm-duo ${ui.courseTab === 'chapters' ? 'duo-btn-green' : 'duo-btn-ghost'}" data-coursetab="chapters">📖 12 Chapitres du Cours</button>
        <button type="button" class="duo-btn btn-sm-duo ${ui.courseTab === 'works' ? 'duo-btn-blue' : 'duo-btn-ghost'}" data-coursetab="works">📚 Résumés des Œuvres (30 chapitres/étapes)</button>
      </div>
    `;

    if (ui.courseTab === 'works') {
      return `
        <div class="view-head">
          <div>
            <h1>📚 Résumés Intégraux des 4 Textes au Programme</h1>
            <p class="view-sub">Platon (<em>Ion</em> · 6 étapes &amp; <em>République X</em> 595a–608b · 6 étapes), Émile Zola (<em>L'Œuvre</em> · les 12 chapitres), Virginia Woolf (<em>Un lieu à soi</em> · les 6 chapitres) + personnages &amp; quiz éclair.</p>
          </div>
          ${courseSubTabs}
        </div>
        ${CW.renderWorksSummaries(ui, S, FE)}
      `;
    }

    const cats = ['ALL', ...Array.from(new Set(COURSE.map(c => c.category)))];
    const q = FE.stripAccents(ui.courseQuery || '');
    const filtered = COURSE.filter(c => {
      if (ui.courseCat !== 'ALL' && c.category !== ui.courseCat) return false;
      if (q) {
        const hay = FE.stripAccents(`${c.title} ${c.subtitle} ${c.summary} ${c.category}`);
        return hay.includes(q);
      }
      return true;
    });
    const active = filtered.find(c => c.id === ui.activeChapterId) || filtered[0] || COURSE[0];
    if (active) ui.activeChapterId = active.id;

    const catPills = cats.map(c => `
      <button type="button" class="sec-pill ${ui.courseCat === c ? 'active' : ''}" data-ccat="${FE.escapeHtml(c)}">${c === 'ALL' ? 'Tous (12)' : FE.escapeHtml(c)}</button>
    `).join('');

    const navList = filtered.map(c => `
      <button type="button" class="ch-nav-item ${active && c.id === active.id ? 'active' : ''}" data-chid="${c.id}" style="--cc:${c.color}">
        <span class="ch-nav-num">${c.num}</span>
        <div class="ch-nav-txt">
          <div class="ch-nav-cat">${FE.escapeHtml(c.category)}</div>
          <div class="ch-nav-title">${FE.escapeHtml(c.title)}</div>
        </div>
      </button>
    `).join('');

    const sectionsHtml = active ? active.sections.map(sec => {
      const bodyHtml = sec.body ? `<div class="ch-body">${FE.formatProse(sec.body)}</div>` : '';
      const tableHtml = sec.table ? `
        <div class="ch-table-wrap">
          <table class="ch-table">
            <thead><tr>${sec.table.headers.map(h => `<th>${FE.escapeHtml(h)}</th>`).join('')}</tr></thead>
            <tbody>
              ${sec.table.rows.map(row => `<tr>${row.map(cell => `<td>${FE.formatProse(cell)}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      ` : '';
      const quoteHtml = sec.quote ? `<blockquote class="ch-quote">${FE.formatProse(sec.quote)}</blockquote>` : '';
      const tipHtml = sec.tip ? `<div class="ch-callout ch-tip"><strong>💡 Réflexe Major :</strong> ${FE.formatProse(sec.tip)}</div>` : '';
      const trapHtml = sec.trap ? `<div class="ch-callout ch-trap"><strong>🚨 Piège du Jury :</strong> ${FE.formatProse(sec.trap)}</div>` : '';
      return `
        <article class="ch-sec">
          <h3>${FE.escapeHtml(sec.heading)}</h3>
          ${bodyHtml}
          ${tableHtml}
          ${quoteHtml}
          ${tipHtml}
          ${trapHtml}
        </article>
      `;
    }).join('') : '';

    const activeIdx = COURSE.findIndex(c => active && c.id === active.id);
    const prevCh = activeIdx > 0 ? COURSE[activeIdx - 1] : null;
    const nextCh = activeIdx >= 0 && activeIdx < COURSE.length - 1 ? COURSE[activeIdx + 1] : null;
    const matchingUnit = PARCOURS.find(u => active && u.chapterId === active.id);

    return `
      <div class="view-head">
        <div>
          <h1>📖 Cours Complet CPGE — Les Arcanes de la Création</h1>
          <p class="view-sub">12 chapitres exhaustifs + onglet <strong>Résumés Intégraux des Œuvres</strong> (chapitre par chapitre).</p>
        </div>
        ${courseSubTabs}
      </div>
      <div class="concours-toolbar">
        <div class="sec-pills-row">${catPills}</div>
        <input type="search" id="course-search" class="duo-input" placeholder="🔍 Rechercher un chapitre, concept, personnage…" value="${FE.escapeHtml(ui.courseQuery)}" />
      </div>
      <div class="course-layout">
        <aside class="ch-sidebar">${navList || '<div class="empty-msg">Aucun chapitre trouvé.</div>'}</aside>
        <div class="ch-reader">
          ${active ? `
            <div class="ch-hero" style="--cc:${active.color}">
              <div class="ch-hero-meta">CHAPITRE ${active.num} · ${FE.escapeHtml(active.badge)} · ⏱ ${FE.escapeHtml(active.readTime)}</div>
              <h2>${FE.escapeHtml(active.title)}</h2>
              <p>${FE.escapeHtml(active.subtitle)}</p>
              <div class="ch-summary-box">${FE.formatProse(active.summary)}</div>
            </div>
            ${sectionsHtml}
            <div class="ch-footer-nav">
              <div>${prevCh ? `<button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" data-chid="${prevCh.id}">← Ch. ${prevCh.num}</button>` : ''}</div>
              ${matchingUnit ? `<button type="button" class="duo-btn duo-btn-green btn-sm-duo" data-goto-unit="${matchingUnit.id}">🎯 Pratiquer l'Unité ${matchingUnit.num}</button>` : ''}
              <div>${nextCh ? `<button type="button" class="duo-btn duo-btn-blue btn-sm-duo" data-chid="${nextCh.id}">Ch. ${nextCh.num} →</button>` : ''}</div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // ===========================================================================
  // VUE 4 : BANQUE CONCOURS (36 DISSERTATIONS + 3 ÉPREUVES BLANCHES)
  // ===========================================================================
  function renderConcours() {
    const subTabs = `
      <div class="subtabs-row">
        <button type="button" class="duo-btn btn-sm-duo ${ui.concoursTab === 'dissert' ? 'duo-btn-green' : 'duo-btn-ghost'}" data-ctab="dissert">📝 36 Sujets de Dissertation Corrigés</button>
        <button type="button" class="duo-btn btn-sm-duo ${ui.concoursTab === 'exams' ? 'duo-btn-amber' : 'duo-btn-ghost'}" data-ctab="exams">⏱️ 3 Épreuves Blanches Chronométrées (/20)</button>
      </div>
    `;

    if (ui.concoursTab === 'exams') {
      return `
        <div class="view-head">
          <div>
            <h1>🏆 Concours &amp; Annales — Épreuves Blanches</h1>
            <p class="view-sub">Entraîne-toi en conditions chrono (15 min · note sur 20) sur des questions calibrées CCINP, Centrale, Mines-Ponts et X-ENS.</p>
          </div>
          ${subTabs}
        </div>
        ${renderMockExamsArea()}
      `;
    }

    const banks = ['ALL', 'X-ENS', 'Mines-Ponts', 'Centrale-Supélec', 'CCINP', 'e3a-Polytech', 'Banque PT'];
    const q = FE.stripAccents(ui.concoursQuery || '');
    const filtered = CONCOURS.subjects.filter(s => {
      if (ui.concoursFilter !== 'ALL' && s.concours !== ui.concoursFilter) return false;
      if (q) {
        const hay = FE.stripAccents(`${s.title} ${s.axis} ${s.concours} ${s.problematique} ${s.keywords.join(' ')}`);
        return hay.includes(q);
      }
      return true;
    });

    const active = filtered.find(s => s.id === ui.activeDissertId) || filtered[0] || CONCOURS.subjects[0];
    if (active) ui.activeDissertId = active.id;

    const bankPills = banks.map(b => {
      const cnt = b === 'ALL' ? CONCOURS.subjects.length : CONCOURS.subjects.filter(x => x.concours === b).length;
      return `<button type="button" class="sec-pill ${ui.concoursFilter === b ? 'active' : ''}" data-cbank="${b}">${b === 'ALL' ? `Tous (${cnt})` : `${b} (${cnt})`}</button>`;
    }).join('');

    const listHtml = filtered.map(s => {
      const done = !!S.doneDisserts[s.id];
      const col = CONCOURS_COLORS[s.concours] || '#E53935';
      return `
        <button type="button" class="ds-list-item ${active && s.id === active.id ? 'active' : ''} ${done ? 'done' : ''}" data-dsid="${s.id}">
          <div class="ds-li-top">
            <span class="ds-bank-badge" style="background:${col}">${FE.escapeHtml(s.concours)}</span>
            <span class="ds-axis-lbl">${FE.escapeHtml(s.axis)}</span>
            ${done ? '<span class="rl-done-mark">✓</span>' : ''}
          </div>
          <div class="ds-li-title">${FE.escapeHtml(s.title)}</div>
        </button>
      `;
    }).join('');

    const doneCount = Object.keys(S.doneDisserts).length;
    let detailHtml = '';
    if (active) {
      const col = CONCOURS_COLORS[active.concours] || '#E53935';
      const isDone = !!S.doneDisserts[active.id];
      detailHtml = `
        <div class="ds-detail">
          <div class="ds-detail-head">
            <div class="ds-badges">
              <span class="ds-bank-badge" style="background:${col}">${FE.escapeHtml(active.concours)}</span>
              <span class="ds-meta-pill">${FE.escapeHtml(active.axis)}</span>
              <span class="ds-meta-pill">Calibre : ${FE.escapeHtml(active.difficulty)}</span>
            </div>
            <h2>${FE.escapeHtml(active.title)}</h2>
            <p class="ds-src">${FE.escapeHtml(active.source)}</p>
          </div>

          <div class="ds-grid-2">
            <div class="ds-card">
              <h4>🔎 Termes clés à analyser</h4>
              <div class="ds-kw-row">${active.keywords.map(k => `<span class="ds-kw">${FE.escapeHtml(k)}</span>`).join('')}</div>
            </div>
            <div class="ds-card ds-card-trap">
              <h4>🚨 Piège du jury à déjouer</h4>
              <p>${FE.formatProse(active.trap)}</p>
            </div>
          </div>

          <div class="ds-card ds-card-pb">
            <h4>🎯 Problématique de Major</h4>
            <p>${FE.formatProse(active.problematique)}</p>
          </div>

          <div class="ds-card">
            <h4>🗺️ Plan dialectique croisé (Platon × Zola × Woolf dans chaque partie)</h4>
            <div class="ds-plan">
              ${active.plan.map(part => `
                <div class="ds-part">
                  <div class="ds-part-title">${FE.escapeHtml(part.title)}</div>
                  <ul>${part.subs.map(sub => `<li>${FE.formatProse(sub)}</li>`).join('')}</ul>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="ds-card">
            <div class="ds-intro-head">
              <h4>✍️ Introduction complète rédigée (modèle 4 temps)</h4>
              <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="ds-toggle-intro">${ui.showDissertIntro ? 'Masquer l\'introduction' : 'Afficher l\'introduction modèle'}</button>
            </div>
            ${ui.showDissertIntro ? `<div class="ds-intro-body">${FE.formatProse(active.intro)}</div>` : `<p class="muted">Essaie d'abord d'esquisser ton amorce et ton annonce de plan au brouillon, puis compare avec le modèle Major !</p>`}
          </div>

          <div class="ds-card">
            <h4>📌 Repères &amp; citations incontournables</h4>
            <div class="ds-kw-row">${active.citations.map(c => `<span class="ds-cite-pill">${FE.escapeHtml(c)}</span>`).join('')}</div>
          </div>

          <div class="ds-footer-act">
            <button type="button" class="duo-btn ${isDone ? 'duo-btn-ghost' : 'duo-btn-green'}" id="ds-mark-done">
              ${isDone ? '✓ Sujet travaillé (cliquer pour retirer)' : '✅ MARQUER CE SUJET COMME TRAVAILLÉ (+25 XP)'}
            </button>
          </div>
        </div>
      `;
    }

    return `
      <div class="view-head">
        <div>
          <h1>🏆 Banque Concours — 36 Sujets de Dissertation Corrigés</h1>
          <p class="view-sub">Sujets calibrés X-ENS, Mines-Ponts, Centrale-Supélec, CCINP, e3a &amp; PT · <strong>${doneCount}/36</strong> travaillés.</p>
        </div>
        ${subTabs}
      </div>
      <div class="concours-toolbar">
        <div class="sec-pills-row">${bankPills}</div>
        <input type="search" id="concours-search" class="duo-input" placeholder="🔍 Filtrer par mot-clé (miroir, argent, Dieu, doute…)" value="${FE.escapeHtml(ui.concoursQuery)}" />
      </div>
      <div class="ds-layout">
        <aside class="ds-list">${listHtml || '<div class="empty-msg">Aucun sujet trouvé.</div>'}</aside>
        <div class="ds-main">${detailHtml}</div>
      </div>
    `;
  }

  function renderMockExamsArea() {
    const sess = ui.examSession;
    if (!sess) {
      return `
        <div class="exams-grid">
          ${CONCOURS.mockExams.map(ex => `
            <div class="exam-card">
              <div class="exam-badge">${FE.escapeHtml(ex.badge)}</div>
              <h3>${FE.escapeHtml(ex.title)}</h3>
              <p>${FE.escapeHtml(ex.desc)}</p>
              <button type="button" class="duo-btn duo-btn-amber btn-full-duo" data-start-exam="${ex.id}">⏱️ LANCER L'ÉPREUVE CHRONOMÉTRÉE</button>
            </div>
          `).join('')}
        </div>
      `;
    }

    const ex = sess.exam;
    if (sess.done) {
      let scorePts = 0;
      const review = ex.questions.map((q, idx) => {
        const chosen = sess.answers[idx];
        const ok = chosen === q.answer;
        if (ok) scorePts += 2;
        return `
          <div class="ex-rev-item ${ok ? 'ok' : 'ko'}">
            <div class="ex-rev-head"><strong>Q${idx + 1}.</strong> ${FE.formatProse(q.prompt)}</div>
            <div class="ex-rev-ans">
              Ta réponse : <strong>${chosen != null ? FE.escapeHtml(q.options[chosen]) : 'Aucune'}</strong>
              ${!ok ? ` · Bonne réponse : <strong class="txt-ok">${FE.escapeHtml(q.options[q.answer])}</strong>` : ' ✓'}
            </div>
            <div class="ex-rev-exp">${FE.formatProse(q.explain)}</div>
          </div>
        `;
      }).join('');
      return `
        <div class="exam-result-card">
          <div class="ex-res-top">
            ${LP.mascotSvg(scorePts >= 14 ? 'celebrate' : 'happy', 84)}
            <div>
              <div class="ex-res-kicker">${FE.escapeHtml(ex.title)}</div>
              <h2>Note finale : <span class="${scorePts >= 14 ? 'txt-ok' : 'txt-amber'}">${scorePts} / 20</span></h2>
              <p>${scorePts >= 16 ? 'Niveau Major X-ENS ! Précision remarquable.' : scorePts >= 12 ? 'Solide admissibilité ! Consolide les nuances ci-dessous.' : 'Revois les chapitres correspondants et relance le sprint !'}</p>
            </div>
            <button type="button" class="duo-btn duo-btn-green" id="ex-back-list">← Retour aux épreuves</button>
          </div>
          <div class="ex-rev-list">${review}</div>
        </div>
      `;
    }

    const q = ex.questions[sess.idx];
    const m = Math.floor(sess.remainingSec / 60);
    const s = sess.remainingSec % 60;
    const chosen = sess.answers[sess.idx];

    return `
      <div class="exam-runner">
        <div class="ex-run-top">
          <div><strong>${FE.escapeHtml(ex.title)}</strong> · Question ${sess.idx + 1} / ${ex.questions.length}</div>
          <div class="ex-clock" id="ex-clock">⏱ ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}</div>
          <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="ex-quit">Quitter</button>
        </div>
        <div class="ex-q-prompt">${FE.formatProse(q.prompt)}</div>
        <div class="dl-mcq-grid">
          ${q.options.map((opt, idx) => `
            <button type="button" class="dl-opt ${chosen === idx ? 'selected' : ''}" data-ex-opt="${idx}">
              <span class="dl-opt-key">${idx + 1}</span>
              <span class="dl-opt-txt">${FE.formatProse(opt)}</span>
            </button>
          `).join('')}
        </div>
        <div class="ex-run-foot">
          <button type="button" class="duo-btn duo-btn-ghost" id="ex-prev" ${sess.idx === 0 ? 'disabled' : ''}>← Précédente</button>
          ${sess.idx < ex.questions.length - 1
            ? `<button type="button" class="duo-btn duo-btn-blue" id="ex-next">Suivante →</button>`
            : `<button type="button" class="duo-btn duo-btn-green" id="ex-submit">✅ RENDRE MA COPIE (/20)</button>`}
        </div>
      </div>
    `;
  }

  // ===========================================================================
  // VUE 5 : FICHES MAJOR, 60 FLASHCARDS 3D & BOÎTE À OUTILS FRANÇAIS
  // ===========================================================================
  function renderFiches() {
    const tabs = [
      { id: 'cards', label: `🃏 ${FICHES.flashcards.length} Flashcards 3D` },
      { id: 'figures', label: `🎭 ${TOOLKIT.figures.length} Figures de Style` },
      { id: 'connectors', label: '🔗 Connecteurs & Style' },
      { id: 'grammar', label: `✍️ Orthographe (${TOOLKIT.grammarTraps.length})` },
      { id: 'traps', label: '🚨 Top 15 Pièges' },
      { id: 'lexique', label: '📚 Lexique (30)' },
      { id: 'specs', label: '📊 Les 6 Concours' }
    ];
    const tabBar = tabs.map(t => `
      <button type="button" class="duo-btn btn-sm-duo ${ui.fichesTab === t.id ? 'duo-btn-green' : 'duo-btn-ghost'}" data-ftab="${t.id}">${t.label}</button>
    `).join('');

    let body = '';

    if (ui.fichesTab === 'cards') {
      const tags = ['ALL', ...Array.from(new Set(FICHES.flashcards.map(c => c.tag)))];
      const baseList = FICHES.flashcards.filter(c => ui.cardTag === 'ALL' || c.tag === ui.cardTag);
      const list = ui.cardOrder && ui.cardOrder.tag === ui.cardTag ? ui.cardOrder.items : baseList;
      const idx = Math.max(0, Math.min(ui.cardIdx, Math.max(0, list.length - 1)));
      const card = list[idx];
      const masteredTotal = Object.keys(S.masteredCards).length;

      body = `
        <div class="fc-toolbar">
          <div class="sec-pills-row">
            ${tags.map(tg => `<button type="button" class="sec-pill ${ui.cardTag === tg ? 'active' : ''}" data-ctag="${FE.escapeHtml(tg)}">${tg === 'ALL' ? `Toutes (${FICHES.flashcards.length})` : FE.escapeHtml(tg)}</button>`).join('')}
          </div>
          <div class="fc-meta-bar">
            <span>✅ Maîtrisées : <strong>${masteredTotal} / ${FICHES.flashcards.length}</strong></span>
            <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="fc-shuffle">🔀 Mélanger</button>
          </div>
        </div>
        ${card ? `
          <div class="fc-stage">
            <div class="fc-card-3d ${ui.cardFlipped ? 'flipped' : ''}" id="fc-card-flip" style="--fcc:${card.color}">
              <div class="fc-face fc-front">
                <div class="fc-face-top">
                  <span class="fc-tag" style="background:${card.color}">${FE.escapeHtml(card.tag)}</span>
                  <span class="fc-counter">${idx + 1} / ${list.length}${S.masteredCards[card.id] ? ' · ✅ Maîtrisée' : ''}</span>
                </div>
                <div class="fc-q">${FE.formatProse(card.front)}</div>
                <div class="fc-hint">👆 Clique sur la carte pour retourner</div>
              </div>
              <div class="fc-face fc-back">
                <div class="fc-face-top">
                  <span class="fc-tag" style="background:${card.color}">${FE.escapeHtml(card.tag)} · RÉPONSE</span>
                  <span class="fc-counter">${idx + 1} / ${list.length}</span>
                </div>
                <div class="fc-a">${FE.formatProse(card.back)}</div>
                <div class="fc-hint">👆 Clique pour revoir la question</div>
              </div>
            </div>
            <div class="fc-controls">
              <button type="button" class="duo-btn duo-btn-ghost" id="fc-prev">← Précédente</button>
              <button type="button" class="duo-btn duo-btn-amber" id="fc-review">🔁 À revoir</button>
              <button type="button" class="duo-btn duo-btn-green" id="fc-master">✅ Maîtrisée (+5 XP)</button>
              <button type="button" class="duo-btn duo-btn-blue" id="fc-next">Suivante →</button>
            </div>
          </div>
        ` : ''}
      `;
    } else if (ui.fichesTab === 'figures' || ui.fichesTab === 'connectors' || ui.fichesTab === 'grammar') {
      body = CW.renderToolkitSubtab(ui.fichesTab, ui, FE);
    } else if (ui.fichesTab === 'traps') {
      body = `
        <div class="traps-grid">
          ${FICHES.traps.map(t => `
            <div class="trap-card">
              <div class="trap-head">
                <span class="trap-num">PIÈGE #${t.num}</span>
                <span class="trap-impact">${FE.escapeHtml(t.impact)}</span>
              </div>
              <h3>${FE.escapeHtml(t.title)}</h3>
              <div class="trap-wrong"><strong>❌ Erreur fréquente :</strong> ${FE.escapeHtml(t.wrong)}</div>
              <div class="trap-right"><strong>✅ Version Major :</strong> ${FE.escapeHtml(t.right)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (ui.fichesTab === 'lexique') {
      const q = FE.stripAccents(ui.lexQuery || '');
      const items = FICHES.lexique.filter(it => !q || FE.stripAccents(`${it.term} ${it.origin} ${it.def}`).includes(q));
      body = `
        <div class="lex-bar">
          <input type="search" id="lex-search" class="duo-input" placeholder="🔍 Filtrer le lexique (technè, mimèsis, fêlure, androgyne…)" value="${FE.escapeHtml(ui.lexQuery)}" />
        </div>
        <div class="lex-grid">
          ${items.map(it => `
            <div class="lex-card">
              <div class="lex-top">
                <strong>${FE.escapeHtml(it.term)}</strong>
                <span class="lex-orig">${FE.escapeHtml(it.origin)}</span>
              </div>
              <p>${FE.escapeHtml(it.def)}</p>
            </div>
          `).join('')}
        </div>
      `;
    } else if (ui.fichesTab === 'specs') {
      body = `
        <div class="ch-table-wrap">
          <table class="ch-table">
            <thead>
              <tr><th>Concours</th><th>Durée</th><th>Format</th><th>Calibration</th><th>Coeff.</th><th>Stratégie Major</th></tr>
            </thead>
            <tbody>
              ${FICHES.concoursSpecs.map(sp => `
                <tr>
                  <td><strong>${FE.escapeHtml(sp.concours)}</strong></td>
                  <td>${FE.escapeHtml(sp.duree)}</td>
                  <td>${FE.escapeHtml(sp.epreuve)}</td>
                  <td>${FE.escapeHtml(sp.longueur)}</td>
                  <td><strong>${FE.escapeHtml(sp.coeff)}</strong></td>
                  <td>${FE.escapeHtml(sp.conseil)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="view-head">
        <div>
          <h1>⚡ Fiches Major &amp; Boîte à Outils Réussite en Français</h1>
          <p class="view-sub">${FICHES.flashcards.length} Flashcards 3D, ${TOOLKIT.figures.length} Figures de style avec effets analytiques, Connecteurs d'élite, Top 20 Orthographe/Syntaxe CPGE + Quiz, Lexique et Pièges du Jury.</p>
        </div>
      </div>
      <div class="subtabs-row" style="margin-bottom:16px">${tabBar}</div>
      ${body}
    `;
  }

  // ===========================================================================
  // VUE 6 : BOUTIQUE, LIGUES & PROFIL
  // ===========================================================================
  function renderShop() {
    const { cur, next } = getLeague(S.xp);
    const boostMin = isBoostActive() ? Math.ceil((S.boostUntil - Date.now()) / 60000) : 0;

    // Classement motivant dans la ligue
    const peers = [
      { name: 'Camille (MP* Louis-le-Grand)', xp: Math.max(cur.minXp + 420, S.xp + 140) },
      { name: 'Yanis (MPSI Henri-IV)', xp: Math.max(cur.minXp + 210, S.xp + 45) },
      { name: 'Toi (MPSI — Objectif Major)', xp: S.xp, isUser: true },
      { name: 'Inès (MPSI Le Parc)', xp: Math.max(0, S.xp - 65) },
      { name: 'Théo (PCSI Stanislas)', xp: Math.max(0, S.xp - 150) }
    ].sort((a, b) => b.xp - a.xp);

    return `
      <div class="view-head">
        <div>
          <h1>💎 Boutique Gemmes, Ligues Prépa &amp; Réglages</h1>
          <p class="view-sub">Tu disposes actuellement de <strong>${S.gems} 💎</strong>, <strong>${S.xp} XP</strong> et d'une série de <strong>${S.streak} jour(s) 🔥</strong>.</p>
        </div>
      </div>

      <div class="shop-grid">
        <div class="shop-card">
          <div class="shop-ico">❤️</div>
          <h3>Recharger 5 Cœurs</h3>
          <p>Récupère immédiatement tes 5 vies pour continuer le Parcours sans attendre.</p>
          <button type="button" class="duo-btn duo-btn-blue btn-full-duo" id="shop-hearts" ${S.gems < 200 || S.hearts >= MAX_HEARTS ? 'disabled' : ''}>
            ${S.hearts >= MAX_HEARTS ? 'VIES AU MAX (5/5)' : 'ACHETER · 200 💎'}
          </button>
        </div>

        <div class="shop-card">
          <div class="shop-ico">⚡</div>
          <h3>Boost XP ×2 (15 min)</h3>
          <p>Double tous les XP gagnés pendant 15 minutes pour grimper de Ligue à toute vitesse.</p>
          <button type="button" class="duo-btn duo-btn-amber btn-full-duo" id="shop-boost" ${S.gems < 120 || isBoostActive() ? 'disabled' : ''}>
            ${isBoostActive() ? `ACTIF (${boostMin} min)` : 'ACTIVER · 120 💎'}
          </button>
        </div>

        <div class="shop-card">
          <div class="shop-ico">🧊</div>
          <h3>Gel de Série (Stock : ${S.streakFreezes})</h3>
          <p>Protège automatiquement ta flamme 🔥 si tu manques une journée de DS de maths.</p>
          <button type="button" class="duo-btn duo-btn-blue btn-full-duo" id="shop-freeze" ${S.gems < 150 ? 'disabled' : ''}>ACHETER · 150 💎</button>
        </div>

        <div class="shop-card">
          <div class="shop-ico">∞</div>
          <h3>Mode Vies Infinies (Gratuit DS)</h3>
          <p>Active ou désactive les vies illimitées à tout moment pour réviser intensivement avant un DS.</p>
          <button type="button" class="duo-btn ${S.infiniteHearts ? 'duo-btn-green' : 'duo-btn-ghost'} btn-full-duo" id="shop-inf">
            ${S.infiniteHearts ? '✓ VIES INFINIES ACTIVES' : 'ACTIVER VIES INFINIES'}
          </button>
        </div>
      </div>

      <div class="leagues-panel">
        <div class="lp-head">
          <div>
            <h2>${cur.icon} ${FE.escapeHtml(cur.name)}</h2>
            <p>${next ? `Encore <strong>${next.minXp - S.xp} XP</strong> pour atteindre <strong>${next.icon} ${FE.escapeHtml(next.name)}</strong> !` : '👑 Palier ultime atteint : Ligue Major Ulm / X !'}</p>
          </div>
          <div class="lp-badges">
            ${FICHES.leagues.map(l => `<span class="lp-tier ${S.xp >= l.minXp ? 'unlocked' : ''}" title="${FE.escapeHtml(l.name)} (${l.minXp} XP)">${l.icon}</span>`).join('')}
          </div>
        </div>
        <div class="lb-list">
          ${peers.map((p, i) => `
            <div class="lb-row ${p.isUser ? 'is-user' : ''}">
              <span class="lb-rank">#${i + 1}</span>
              <span class="lb-name">${FE.escapeHtml(p.name)}</span>
              <span class="lb-xp">${p.xp} XP</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="prefs-card">
        <h3>⚙️ Préférences</h3>
        <div class="prefs-row">
          <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="pref-sound">${S.soundOn ? '🔊 Sons Duolingo : ACTIVÉS' : '🔇 Sons Duolingo : COUPÉS'}</button>
          <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="pref-theme">🎨 Thème : ${S.themeMode === 'dark' ? 'Sombre' : S.themeMode === 'light' ? 'Clair' : 'Automatique'}</button>
          <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="pref-unlock-all">🔓 Tout débloquer (mode libre)</button>
          <button type="button" class="duo-btn duo-btn-red btn-sm-duo" id="pref-reset">↺ Réinitialiser la progression</button>
        </div>
      </div>
    `;
  }

  // ===========================================================================
  // RAIL DROIT STYLE DUOLINGO (STATS, QUÊTES DU JOUR, LIGUE, RÉVISION)
  // ===========================================================================
  function renderRightRail() {
    syncHearts();
    const { cur, next } = getLeague(S.xp);
    const quests = [
      { id: 'q_xp', title: 'Gagner 50 XP aujourd\'hui', cur: Math.min(50, S.daily.xp), goal: 50, reward: 20 },
      { id: 'q_les', title: 'Terminer 2 leçons du Parcours', cur: Math.min(2, S.daily.lessons), goal: 2, reward: 25 },
      { id: 'q_perf', title: 'Réussir 1 leçon Sans-Faute ✨', cur: Math.min(1, S.daily.perfect), goal: 1, reward: 30 }
    ];

    const daysLabels = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
    const todayDow = (new Date().getDay() + 6) % 7;

    return `
      <aside class="duo-right-rail">
        <div class="rr-top-stats">
          <button type="button" class="rr-stat stat-fire" data-nav="shop" title="Série quotidienne">
            <span>🔥</span><strong>${S.streak}</strong>
          </button>
          <button type="button" class="rr-stat stat-gem" data-nav="shop" title="Gemmes">
            <span>💎</span><strong>${S.gems}</strong>
          </button>
          <button type="button" class="rr-stat stat-heart" data-nav="shop" title="Vies restantes">
            <span>❤️</span><strong>${S.infiniteHearts ? '∞' : S.hearts}</strong>
          </button>
        </div>

        ${isBoostActive() ? `<div class="rr-boost-banner">⚡ BOOST XP ×2 ACTIF (${Math.ceil((S.boostUntil - Date.now()) / 60000)} min)</div>` : ''}

        <div class="rr-card">
          <div class="rr-card-head">
            <h3>🔥 Série de ${S.streak} jour${S.streak > 1 ? 's' : ''}</h3>
            <span class="rr-mini-pill">🧊 ${S.streakFreezes} gel</span>
          </div>
          <div class="rr-week">
            ${daysLabels.map((lbl, idx) => `
              <div class="rr-day ${idx === todayDow ? 'today active' : idx < todayDow && idx >= todayDow - S.streak + 1 ? 'active' : ''}">
                <span class="rr-day-dot">${idx <= todayDow && idx >= todayDow - S.streak + 1 ? '🔥' : ''}</span>
                <span class="rr-day-lbl">${lbl}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="rr-card">
          <div class="rr-card-head">
            <h3>🎯 Quêtes du jour</h3>
            <span class="rr-xp-tot">${S.daily.xp} XP</span>
          </div>
          <div class="rr-quests">
            ${quests.map(q => {
              const pct = Math.round((q.cur / q.goal) * 100);
              const done = q.cur >= q.goal;
              const claimed = !!S.daily.claimed[q.id];
              return `
                <div class="rr-quest">
                  <div class="rr-q-row">
                    <span>${FE.escapeHtml(q.title)}</span>
                    <strong>${q.cur}/${q.goal}</strong>
                  </div>
                  <div class="rr-q-bar"><div class="rr-q-fill" style="width:${pct}%"></div></div>
                  ${done && !claimed ? `<button type="button" class="duo-btn duo-btn-amber btn-sm-duo btn-full-duo" data-claim-q="${q.id}" data-claim-rew="${q.reward}">🎁 RÉCLAMER +${q.reward} 💎</button>` : ''}
                  ${claimed ? `<div class="rr-claimed">✓ Récompense réclamée</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="rr-card">
          <div class="rr-card-head">
            <h3>${cur.icon} ${FE.escapeHtml(cur.name)}</h3>
            <button type="button" class="rr-link" data-nav="shop">Voir</button>
          </div>
          <p class="rr-small">${next ? `Plus que <strong>${next.minXp - S.xp} XP</strong> avant ${FE.escapeHtml(next.name)}.` : 'Tu domines la Ligue ultime ! 👑'}</p>
        </div>

        <div class="rr-card">
          <div class="rr-card-head">
            <h3>🔁 Salle de révision</h3>
            <span class="rr-mini-pill">${S.mistakes.length} erreur${S.mistakes.length > 1 ? 's' : ''}</span>
          </div>
          <div class="rr-btn-stack">
            <button type="button" class="duo-btn duo-btn-blue btn-sm-duo btn-full-duo" id="rr-review-mistakes">🔁 RÉVISER MES ERREURS (${S.mistakes.length})</button>
            <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo btn-full-duo" id="rr-heart-practice">❤️ ENTRAÎNEMENT CŒUR GRATUIT</button>
          </div>
        </div>

        <div class="rr-card">
          <div class="rr-card-head"><h3>⚡ Raccourcis DS / Khôlle</h3></div>
          <div class="rr-quick-links">
            <button type="button" class="rr-ql" id="ql-analyse">🔍 Analyse Express (3 min)</button>
            <button type="button" class="rr-ql" id="ql-works">📚 Résumés des 4 Œuvres</button>
            <button type="button" class="rr-ql" id="ql-counter">🔢 Compteur officiel CPGE</button>
            <button type="button" class="rr-ql" id="ql-cards">🃏 ${FICHES.flashcards.length} Flashcards Citations</button>
            <button type="button" class="rr-ql rr-ql-dl" data-open-download="1">${downloadIconSvg(16)} Télécharger l'application</button>
          </div>
        </div>
      </aside>
    `;
  }

  function renderDownloadModal() {
    if (!ui.showDownloadModal) return '';
    return `
      <div class="dl-modal-backdrop" id="download-app-modal" role="dialog" aria-modal="true" aria-label="Télécharger l'application LettresPrépa Major">
        <div class="dl-modal-card">
          <div class="dl-modal-head">
            <div class="dl-modal-brand">
              ${LP.mascotSvg('celebrate', 46)}
              <div>
                <span class="al-step-num">APPLICATION &amp; MODE HORS-LIGNE</span>
                <h2>Télécharger LettresPrépa Major</h2>
              </div>
            </div>
            <button type="button" class="dl-modal-close" id="dl-modal-close" aria-label="Fermer">✕</button>
          </div>

          <div class="dl-opt-grid">
            <div class="dl-opt-box">
              <div class="dl-opt-ico">📱</div>
              <h3>1. Installer l'App (PWA — Mobile &amp; PC)</h3>
              <p>Ajoute l'icône <strong>LettresPrépa</strong> sur ton écran d'accueil ou bureau pour un lancement plein écran, rapide et hors-connexion.</p>
              ${deferredInstallPrompt
                ? `<button type="button" class="duo-btn duo-btn-green btn-full-duo" id="dl-pwa-install">${downloadIconSvg(18)} INSTALLER L'APP EN 1 CLIC</button>`
                : isAppInstalled
                  ? `<div class="dl-installed-pill">✅ Application déjà installée sur cet appareil !</div>`
                  : `<div class="dl-steps-mini">
                      <div><strong>Android / Chrome / Edge :</strong> Menu ⋮ → <em>« Installer l'application »</em> ou <em>« Ajouter à l'écran d'accueil »</em></div>
                      <div><strong>iPhone / iPad (Safari) :</strong> Icône Partager ⬆️ → <em>« Sur l'écran d'accueil »</em></div>
                    </div>`}
            </div>

            <div class="dl-opt-box">
              <div class="dl-opt-ico">💾</div>
              <h3>2. Version 100 % Hors-Ligne (.HTML)</h3>
              <p>Télécharge le fichier unique autonome (tout le parcours, les 12 analyses, les résumés, les 18 études de livres et le compteur CPGE) — fonctionne sans Internet en étude ou dans le train !</p>
              <button type="button" class="duo-btn duo-btn-blue btn-full-duo" id="dl-offline-html">${downloadIconSvg(18)} TÉLÉCHARGER HORS-LIGNE (.HTML)</button>
            </div>
          </div>

          <div class="dl-backup-bar">
            <div>
              <strong>🔄 Transférer ma progression (PC ↔ Téléphone)</strong>
              <p class="muted" style="margin:2px 0 0;font-size:12.5px">Exporte tes XP (${S.xp}), ta série (${S.streak} j), tes leçons et analyses en JSON ou recharge une sauvegarde.</p>
            </div>
            <div class="dl-backup-acts">
              <button type="button" class="duo-btn duo-btn-ghost btn-sm-duo" id="dl-export-json">📤 Exporter (.json)</button>
              <label class="duo-btn duo-btn-ghost btn-sm-duo" style="cursor:pointer">
                📥 Importer (.json)
                <input type="file" id="dl-import-json" accept="application/json" style="display:none" />
              </label>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderMobileMoreSheet() {
    if (!ui.showMobileMore) return '';
    return `
      <div class="dl-modal-backdrop" id="mobile-more-sheet" role="dialog" aria-modal="true" aria-label="Plus de sections">
        <div class="mm-sheet-card">
          <div class="mm-sheet-head">
            <strong>⚡ Toutes les sections Major</strong>
            <button type="button" class="dl-modal-close" id="mm-close" aria-label="Fermer">✕</button>
          </div>
          <div class="mm-sheet-grid">
            <button type="button" class="mm-tile ${ui.view === 'concours' ? 'active' : ''}" data-nav="concours"><span>🏆</span><strong>Concours (36)</strong><small>Disserts &amp; Épreuves</small></button>
            <button type="button" class="mm-tile ${ui.view === 'fiches' ? 'active' : ''}" data-nav="fiches"><span>⚡</span><strong>Fiches &amp; Outils</strong><small>60 Cartes, Style, Langue</small></button>
            <button type="button" class="mm-tile ${ui.view === 'shop' ? 'active' : ''}" data-nav="shop"><span>💎</span><strong>Ligues &amp; Boutique</strong><small>Vies, Boosts, Thème</small></button>
            <button type="button" class="mm-tile mm-tile-dl" data-open-download="1"><span>${downloadIconSvg(24)}</span><strong>Télécharger l'App</strong><small>PWA &amp; Hors-ligne</small></button>
          </div>
        </div>
      </div>
    `;
  }

  // ===========================================================================
  // RENDER GLOBAL & EVENT DELEGATION
  // ===========================================================================
  function render() {
    syncHearts();
    const app = document.getElementById('app');
    if (!app) return;

    const wideViews = ui.view === 'analyse' || ui.view === 'course' || ui.view === 'resume' || ui.view === 'culture' || ui.view === 'concours' || ui.view === 'fiches';
    const navItems = [
      { id: 'parcours', ico: '🗺️', lbl: `PARCOURS (${PARCOURS.length})` },
      { id: 'analyse', ico: '🔍', lbl: 'ANALYSE EXPRESS' },
      { id: 'course', ico: '📖', lbl: 'COURS & ŒUVRES' },
      { id: 'resume', ico: '✂️', lbl: 'RÉSUMÉ CPGE' },
      { id: 'culture', ico: '📚', lbl: 'CULTURE & ORAL' },
      { id: 'concours', ico: '🏆', lbl: 'CONCOURS (36)' },
      { id: 'fiches', ico: '⚡', lbl: 'FICHES & OUTILS' },
      { id: 'shop', ico: '💎', lbl: 'LIGUES & BOUTIQUE' }
    ];

    const mobilePrimary = [
      { id: 'parcours', ico: '🗺️', lbl: 'Parcours' },
      { id: 'analyse', ico: '🔍', lbl: 'Analyse' },
      { id: 'course', ico: '📖', lbl: 'Cours' },
      { id: 'resume', ico: '✂️', lbl: 'Résumé' },
      { id: 'culture', ico: '📚', lbl: 'Culture' }
    ];
    const inMoreSection = ui.view === 'concours' || ui.view === 'fiches' || ui.view === 'shop';

    let centerHtml = '';
    if (ui.view === 'parcours') centerHtml = renderParcours();
    else if (ui.view === 'analyse') centerHtml = `<div id="analyse-lab-root"></div>`;
    else if (ui.view === 'course') centerHtml = renderCourse();
    else if (ui.view === 'resume') centerHtml = `<div id="resume-lab-root"></div>`;
    else if (ui.view === 'culture') centerHtml = CW.renderCultureView(ui, S, FE);
    else if (ui.view === 'concours') centerHtml = renderConcours();
    else if (ui.view === 'fiches') centerHtml = renderFiches();
    else if (ui.view === 'shop') centerHtml = renderShop();

    app.innerHTML = `
      <div class="duo-shell ${wideViews ? 'wide-center' : ''}">
        <aside class="duo-left-sidebar">
          <button type="button" class="duo-brand" data-nav="parcours">
            ${LP.mascotSvg('happy', 38)}
            <div>
              <div class="duo-brand-wordmark">LettresPrépa</div>
              <div class="duo-brand-sub">MAJOR MPSI · 2026-2027</div>
            </div>
          </button>
          <nav class="duo-left-nav">
            ${navItems.map(it => `
              <button type="button" class="duo-nav-item ${ui.view === it.id ? 'active' : ''}" data-nav="${it.id}">
                <span class="dni-ico">${it.ico}</span>
                <span class="dni-lbl">${it.lbl}</span>
              </button>
            `).join('')}
          </nav>
          <div class="duo-sidebar-dl">
            <button type="button" class="duo-dl-btn" id="btn-download-sidebar" data-open-download="1" title="Télécharger ou installer LettresPrépa Major">
              <span class="duo-dl-ico">${downloadIconSvg(18)}</span>
              <span>TÉLÉCHARGER L'APP</span>
            </button>
          </div>
          <div class="duo-sidebar-foot">
            <div class="dsf-badge">🏛️ Les arcanes de la création</div>
            <div class="dsf-cnt">Platon · Zola · Virginia Woolf</div>
          </div>
        </aside>

        <header class="duo-mobile-top">
          <button type="button" class="dmt-brand" data-nav="parcours">${LP.mascotSvg('happy', 30)} <span>LettresPrépa</span></button>
          <div class="dmt-stats">
            <button type="button" class="dmt-pill dmt-dl-btn" id="btn-download-mobile" data-open-download="1" title="Télécharger l'application" aria-label="Télécharger l'application">${downloadIconSvg(17)}</button>
            <button type="button" class="dmt-pill" data-nav="shop">🔥 ${S.streak}</button>
            <button type="button" class="dmt-pill" data-nav="shop">💎 ${S.gems}</button>
            <button type="button" class="dmt-pill" data-nav="shop">❤️ ${S.infiniteHearts ? '∞' : S.hearts}</button>
          </div>
        </header>

        <main class="duo-center-col">
          <div class="duo-center-inner ${wideViews ? 'wide-inner' : ''}">
            ${centerHtml}
          </div>
        </main>

        ${wideViews ? '' : renderRightRail()}

        <nav class="duo-mobile-bottom">
          ${mobilePrimary.map(it => `
            <button type="button" class="dmb-item ${ui.view === it.id ? 'active' : ''}" data-nav="${it.id}">
              <span class="dmb-ico">${it.ico}</span>
              <span class="dmb-lbl">${it.lbl}</span>
            </button>
          `).join('')}
          <button type="button" class="dmb-item ${inMoreSection || ui.showMobileMore ? 'active' : ''}" id="btn-mobile-more">
            <span class="dmb-ico">⚡</span>
            <span class="dmb-lbl">Plus</span>
          </button>
        </nav>

        ${renderDownloadModal()}
        ${renderMobileMoreSheet()}
        ${ui.toast ? `<div id="duo-toast" class="duo-toast toast-${ui.toast.tone}">${FE.escapeHtml(ui.toast.msg)}</div>` : ''}
      </div>
    `;

    // Mount Analyse Express Lab when in analyse view
    if (ui.view === 'analyse') {
      const mount = document.getElementById('analyse-lab-root');
      if (mount && AL) {
        ui.analyseController = AL.renderAnalyseView(mount, {
          analyseState: ui.analyseState,
          getAnalyseBest: (id) => (S.doneAnalyses && S.doneAnalyses[id] != null ? S.doneAnalyses[id] : null),
          getAnalyseDoneCount: () => Object.keys(S.doneAnalyses || {}).length,
          recordAnalyseResult: (id, score20, autoTimeout) => {
            const prev = S.doneAnalyses[id];
            if (prev == null || score20 > prev) S.doneAnalyses[id] = score20;
            const xpGain = Math.max(15, score20 * 2);
            const gemsGain = score20 >= 14 ? 20 : 10;
            awardXP(xpGain, gemsGain, { lesson: true, perfect: score20 >= 18 });
            showToast(`${autoTimeout ? '⏰ Temps écoulé ! ' : ''}Analyse notée ${score20}/20 · +${xpGain} XP · +${gemsGain} 💎`, score20 >= 12 ? 'green' : 'amber');
          }
        });
      }
    }

    // Mount Résumé Lab when in resume view
    if (ui.view === 'resume') {
      const mount = document.getElementById('resume-lab-root');
      if (mount) {
        RL.renderResumeView(mount, {
          resumeState: ui.resumeState,
          isResumeDone: (id) => !!S.doneResumes[id],
          markResumeDone: (id) => {
            if (!S.doneResumes[id]) {
              S.doneResumes[id] = true;
              awardXP(40, 20, { lesson: true });
              showToast('✅ Résumé validé ! +40 XP · +20 💎', 'green');
            }
          }
        });
      }
    }

    bindGlobalEvents(app);
  }

  function stopExamTimer() {
    if (ui.examSession && ui.examSession.interval) {
      clearInterval(ui.examSession.interval);
      ui.examSession.interval = null;
    }
  }

  function bindGlobalEvents(app) {
    // Navigation
    app.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        stopExamTimer();
        stopAnalyseTimer();
        stopKholleTimer();
        ui.view = btn.dataset.nav;
        ui.selectedPopover = null;
        ui.showMobileMore = false;
        window.scrollTo({ top: 0, behavior: 'instant' });
        render();
      });
    });

    // Download App Modal & Mobile More Drawer
    app.querySelectorAll('[data-open-download]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        ui.showMobileMore = false;
        ui.showDownloadModal = true;
        render();
      });
    });

    const mobMore = app.querySelector('#btn-mobile-more');
    if (mobMore) {
      mobMore.addEventListener('click', (e) => {
        e.stopPropagation();
        ui.showMobileMore = !ui.showMobileMore;
        render();
      });
    }

    const mmClose = app.querySelector('#mm-close');
    if (mmClose) mmClose.addEventListener('click', () => { ui.showMobileMore = false; render(); });
    const mmBg = app.querySelector('#mobile-more-sheet');
    if (mmBg) {
      mmBg.addEventListener('click', (e) => {
        if (e.target === mmBg) { ui.showMobileMore = false; render(); }
      });
    }

    const dlClose = app.querySelector('#dl-modal-close');
    if (dlClose) dlClose.addEventListener('click', () => { ui.showDownloadModal = false; render(); });
    const dlBg = app.querySelector('#download-app-modal');
    if (dlBg) {
      dlBg.addEventListener('click', (e) => {
        if (e.target === dlBg) { ui.showDownloadModal = false; render(); }
      });
    }

    const pwaInstallBtn = app.querySelector('#dl-pwa-install');
    if (pwaInstallBtn) {
      pwaInstallBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        try {
          deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          if (choice && choice.outcome === 'accepted') {
            isAppInstalled = true;
            showToast('📱 LettresPrépa Major installé sur ton appareil !', 'green');
          }
          deferredInstallPrompt = null;
          render();
        } catch (e) {}
      });
    }

    const offlineBtn = app.querySelector('#dl-offline-html');
    if (offlineBtn) offlineBtn.addEventListener('click', downloadOfflineHtmlApp);

    const exportBtn = app.querySelector('#dl-export-json');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        triggerBlobDownload(`lettresprepa_sauvegarde_${todayStr()}.json`, JSON.stringify(S, null, 2), 'application/json;charset=utf-8');
        showToast('📤 Sauvegarde JSON exportée !', 'green');
      });
    }

    const importInput = app.querySelector('#dl-import-json');
    if (importInput) {
      importInput.addEventListener('change', () => {
        const file = importInput.files && importInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            if (typeof parsed.xp !== 'number') throw new Error('Invalid');
            Object.assign(S, defaultState(), parsed);
            saveState();
            applyTheme();
            ui.showDownloadModal = false;
            showToast('📥 Progression restaurée avec succès !', 'green');
            render();
          } catch (e) {
            showToast('Fichier de sauvegarde invalide.', 'amber');
          }
        };
        reader.readAsText(file);
      });
    }

    // Right rail actions
    app.querySelectorAll('[data-claim-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.claimQ;
        const rew = Number(btn.dataset.claimRew || 20);
        if (!S.daily.claimed[id]) {
          S.daily.claimed[id] = true;
          S.gems += rew;
          saveState();
          FE.Sound.fanfare();
          showToast(`🎁 Quête réclamée : +${rew} 💎 !`, 'green');
          render();
        }
      });
    });

    const revErr = app.querySelector('#rr-review-mistakes');
    if (revErr) revErr.addEventListener('click', launchMistakesReview);
    const hpBtn = app.querySelector('#rr-heart-practice');
    if (hpBtn) hpBtn.addEventListener('click', launchHeartPractice);

    const qlAnalyse = app.querySelector('#ql-analyse');
    if (qlAnalyse) qlAnalyse.addEventListener('click', () => { ui.view = 'analyse'; render(); });
    const qlWorks = app.querySelector('#ql-works');
    if (qlWorks) qlWorks.addEventListener('click', () => { ui.view = 'course'; ui.courseTab = 'works'; render(); });
    const qlCounter = app.querySelector('#ql-counter');
    if (qlCounter) qlCounter.addEventListener('click', () => { ui.view = 'resume'; ui.resumeState.selectedId = 'free'; render(); });
    const qlCards = app.querySelector('#ql-cards');
    if (qlCards) qlCards.addEventListener('click', () => { ui.view = 'fiches'; ui.fichesTab = 'cards'; render(); });

    // PARCOURS events
    if (ui.view === 'parcours') {
      app.querySelectorAll('[data-sec]').forEach(btn => {
        btn.addEventListener('click', () => {
          ui.sectionFilter = Number(btn.dataset.sec);
          ui.selectedPopover = null;
          render();
        });
      });

      app.querySelectorAll('[data-open-ch]').forEach(btn => {
        btn.addEventListener('click', () => {
          ui.activeChapterId = btn.dataset.openCh;
          ui.courseTab = 'chapters';
          ui.courseCat = 'ALL';
          ui.courseQuery = '';
          ui.view = 'course';
          window.scrollTo({ top: 0, behavior: 'instant' });
          render();
        });
      });

      app.querySelectorAll('[data-skip-u]').forEach(btn => {
        btn.addEventListener('click', () => {
          const u = PARCOURS.find(x => x.id === btn.dataset.skipU);
          if (u) launchSkipTest(u);
        });
      });

      app.querySelectorAll('[data-node-id]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const u = PARCOURS.find(x => x.id === btn.dataset.nodeU);
          if (!u) return;
          const node = u.nodes.find(n => n.id === btn.dataset.nodeId);
          if (!node) return;
          const st = btn.dataset.nodeStatus;
          if (st === 'locked') {
            showToast('Termine la leçon précédente (ou utilise 🔓 SAUTER ICI) pour débloquer ce niveau !', 'amber');
            return;
          }
          if (node.type === 'chest') {
            if (S.openedChests[node.id]) {
              showToast('Coffre déjà ouvert ✨', 'green');
              return;
            }
            S.openedChests[node.id] = true;
            awardXP(node.xp || 25, node.gems || 20, {});
            FE.Sound.fanfare();
            showToast(`🎁 Coffre ouvert : +${node.xp || 25} XP & +${node.gems || 20} 💎 !`, 'green');
            render();
            return;
          }
          if (ui.selectedPopover && ui.selectedPopover.nodeId === node.id) {
            ui.selectedPopover = null;
          } else {
            ui.selectedPopover = { unitId: u.id, nodeId: node.id };
          }
          render();
        });
      });

      app.querySelectorAll('[data-launch-n]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const u = PARCOURS.find(x => x.id === btn.dataset.launchU);
          if (!u) return;
          const node = u.nodes.find(n => n.id === btn.dataset.launchN);
          if (node) launchLessonNode(u, node);
        });
      });
    }

    // COURSE & WORKS SUMMARIES events
    if (ui.view === 'course') {
      app.querySelectorAll('[data-coursetab]').forEach(btn => {
        btn.addEventListener('click', () => { ui.courseTab = btn.dataset.coursetab; render(); });
      });
      app.querySelectorAll('[data-ccat]').forEach(btn => {
        btn.addEventListener('click', () => { ui.courseCat = btn.dataset.ccat; render(); });
      });
      app.querySelectorAll('[data-chid]').forEach(btn => {
        btn.addEventListener('click', () => { ui.activeChapterId = btn.dataset.chid; window.scrollTo({ top: 0, behavior: 'smooth' }); render(); });
      });
      app.querySelectorAll('[data-goto-unit]').forEach(btn => {
        btn.addEventListener('click', () => {
          const u = PARCOURS.find(x => x.id === btn.dataset.gotoUnit);
          ui.view = 'parcours';
          ui.sectionFilter = u ? u.section : 0;
          render();
        });
      });
      const cs = app.querySelector('#course-search');
      if (cs) {
        cs.addEventListener('input', () => {
          ui.courseQuery = cs.value;
          render();
          const cs2 = document.getElementById('course-search');
          if (cs2) { cs2.focus(); cs2.selectionStart = cs2.selectionEnd = cs2.value.length; }
        });
      }

      // Works summaries bindings
      app.querySelectorAll('[data-wsid]').forEach(btn => {
        btn.addEventListener('click', () => { ui.activeWorkId = btn.dataset.wsid; ui.workQuery = ''; render(); });
      });
      app.querySelectorAll('[data-wsread]').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.wsread;
          if (S.readWorkParts[key]) {
            delete S.readWorkParts[key];
            saveState();
          } else {
            S.readWorkParts[key] = true;
            awardXP(5, 2, {});
            FE.Sound.correct();
          }
          render();
        });
      });
      app.querySelectorAll('[data-wsquiz]').forEach(btn => {
        btn.addEventListener('click', () => {
          const w = WORKS.find(x => x.id === btn.dataset.wsquiz);
          if (w && w.quickQuiz) {
            launchCustomQuiz(`Quiz Éclair — ${w.title.split('·')[0].trim()}`, w.quickQuiz, 20, 12, w.color);
          }
        });
      });
      const wsSearch = app.querySelector('#ws-search');
      if (wsSearch) {
        wsSearch.addEventListener('input', () => {
          ui.workQuery = wsSearch.value;
          render();
          const ws2 = document.getElementById('ws-search');
          if (ws2) { ws2.focus(); ws2.selectionStart = ws2.selectionEnd = ws2.value.length; }
        });
      }
    }

    // CULTURE, 18 LIVRES & SIMULATEUR KHÔLLE events
    if (ui.view === 'culture') {
      app.querySelectorAll('[data-cultab]').forEach(btn => {
        btn.addEventListener('click', () => {
          stopKholleTimer();
          ui.cultureTab = btn.dataset.cultab;
          render();
        });
      });
      app.querySelectorAll('[data-bcat]').forEach(btn => {
        btn.addEventListener('click', () => { ui.bookCat = btn.dataset.bcat; render(); });
      });
      app.querySelectorAll('[data-bkid]').forEach(btn => {
        btn.addEventListener('click', () => { ui.activeBookId = btn.dataset.bkid; render(); });
      });
      app.querySelectorAll('[data-jump-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          ui.activeBookId = btn.dataset.jumpBook;
          ui.bookCat = 'ALL';
          ui.bookQuery = '';
          ui.cultureTab = 'books';
          window.scrollTo({ top: 0, behavior: 'smooth' });
          render();
        });
      });
      const bSearch = app.querySelector('#book-search');
      if (bSearch) {
        bSearch.addEventListener('input', () => {
          ui.bookQuery = bSearch.value;
          render();
          const b2 = document.getElementById('book-search');
          if (b2) { b2.focus(); b2.selectionStart = b2.selectionEnd = b2.value.length; }
        });
      }
      const markBook = app.querySelector('#bk-mark-read');
      if (markBook) {
        markBook.addEventListener('click', () => {
          const id = ui.activeBookId;
          if (S.readBooks[id]) {
            delete S.readBooks[id];
            saveState();
          } else {
            S.readBooks[id] = true;
            awardXP(15, 8, {});
            FE.Sound.correct();
            showToast('📖 Livre intégré à ta culture ! +15 XP · +8 💎', 'green');
          }
          render();
        });
      }

      // Culture quizzes
      const cS1 = app.querySelector('#cult-launch-s1');
      if (cS1) cS1.addEventListener('click', () => launchCustomQuiz('Culture Générale — Antiquité & XIXe', CULTURE.cultureQuiz.slice(0, 8), 30, 15, '#E53935'));
      const cS2 = app.querySelector('#cult-launch-s2');
      if (cS2) cS2.addEventListener('click', () => launchCustomQuiz('Culture Générale — XXe & Sciences Humaines', CULTURE.cultureQuiz.slice(8, 16), 30, 15, '#1CB0F6'));
      const cAll = app.querySelector('#cult-launch-all');
      if (cAll) cAll.addEventListener('click', () => launchCustomQuiz('Marathon Culture Générale (16 Q)', CULTURE.cultureQuiz, 60, 30, '#D81B60'));

      // Khôlle simulator bindings
      const khRand = app.querySelector('#kh-random');
      if (khRand) {
        khRand.addEventListener('click', () => {
          stopKholleTimer();
          const list = CULTURE.kholleSubjects || [];
          const pick = list[Math.floor(Math.random() * list.length)];
          if (pick) {
            ui.activeKholleId = pick.id;
            ui.kholleState.showGuide = false;
            ui.kholleState.remainingSec = ui.kholleState.preset;
            FE.Sound.pop();
            render();
          }
        });
      }
      const khSel = app.querySelector('#kh-select');
      if (khSel) {
        khSel.addEventListener('change', () => {
          stopKholleTimer();
          ui.activeKholleId = khSel.value;
          ui.kholleState.showGuide = false;
          ui.kholleState.remainingSec = ui.kholleState.preset;
          render();
        });
      }
      app.querySelectorAll('[data-khpreset]').forEach(btn => {
        btn.addEventListener('click', () => {
          stopKholleTimer();
          const sec = Number(btn.dataset.khpreset);
          ui.kholleState.preset = sec;
          ui.kholleState.remainingSec = sec;
          render();
        });
      });
      const khToggle = app.querySelector('#kh-timer-toggle');
      if (khToggle) {
        khToggle.addEventListener('click', () => {
          if (ui.kholleState.running) {
            stopKholleTimer();
            render();
          } else {
            ui.kholleState.running = true;
            ui.kholleState.interval = setInterval(() => {
              ui.kholleState.remainingSec = Math.max(0, ui.kholleState.remainingSec - 1);
              const el = document.getElementById('kh-clock-val');
              if (el) {
                const m = Math.floor(ui.kholleState.remainingSec / 60);
                const s = ui.kholleState.remainingSec % 60;
                el.textContent = `⏱ ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
              }
              if (ui.kholleState.remainingSec === 0) {
                stopKholleTimer();
                FE.Sound.fanfare();
                showToast('⏰ Temps de khôlle écoulé ! Consulte les pistes Major et évalue-toi.', 'amber');
                render();
              }
            }, 1000);
            render();
          }
        });
      }
      const khReset = app.querySelector('#kh-timer-reset');
      if (khReset) {
        khReset.addEventListener('click', () => {
          stopKholleTimer();
          ui.kholleState.remainingSec = ui.kholleState.preset;
          render();
        });
      }
      const khGuide = app.querySelector('#kh-toggle-guide');
      if (khGuide) {
        khGuide.addEventListener('click', () => { ui.kholleState.showGuide = !ui.kholleState.showGuide; render(); });
      }
      app.querySelectorAll('[data-khgrid]').forEach(inp => {
        inp.addEventListener('input', () => {
          ui.kholleState.grid[inp.dataset.khgrid] = Number(inp.value);
          render();
        });
      });
      const khVal = app.querySelector('#kh-validate-oral');
      if (khVal) {
        khVal.addEventListener('click', () => {
          stopKholleTimer();
          const g = ui.kholleState.grid;
          const tot = g.pb + g.maitrise + g.liens + g.oral + g.entretien;
          awardXP(30, 15, { lesson: true });
          FE.Sound.fanfare();
          showToast(`🎙️ Khôlle validée (${tot}/20) ! +30 XP · +15 💎`, 'green');
          render();
        });
      }
    }

    // CONCOURS events
    if (ui.view === 'concours') {
      app.querySelectorAll('[data-ctab]').forEach(btn => {
        btn.addEventListener('click', () => { stopExamTimer(); ui.examSession = null; ui.concoursTab = btn.dataset.ctab; render(); });
      });
      app.querySelectorAll('[data-cbank]').forEach(btn => {
        btn.addEventListener('click', () => { ui.concoursFilter = btn.dataset.cbank; render(); });
      });
      app.querySelectorAll('[data-dsid]').forEach(btn => {
        btn.addEventListener('click', () => { ui.activeDissertId = btn.dataset.dsid; ui.showDissertIntro = false; render(); });
      });
      const csearch = app.querySelector('#concours-search');
      if (csearch) {
        csearch.addEventListener('input', () => {
          ui.concoursQuery = csearch.value;
          render();
          const cs2 = document.getElementById('concours-search');
          if (cs2) { cs2.focus(); cs2.selectionStart = cs2.selectionEnd = cs2.value.length; }
        });
      }
      const toggleIntro = app.querySelector('#ds-toggle-intro');
      if (toggleIntro) toggleIntro.addEventListener('click', () => { ui.showDissertIntro = !ui.showDissertIntro; render(); });

      const markDone = app.querySelector('#ds-mark-done');
      if (markDone) {
        markDone.addEventListener('click', () => {
          const id = ui.activeDissertId;
          if (S.doneDisserts[id]) {
            delete S.doneDisserts[id];
            saveState();
          } else {
            S.doneDisserts[id] = true;
            awardXP(25, 10, {});
            showToast('✅ Sujet marqué travaillé ! +25 XP · +10 💎', 'green');
          }
          render();
        });
      }

      // Mock Exams bindings
      app.querySelectorAll('[data-start-exam]').forEach(btn => {
        btn.addEventListener('click', () => {
          const exam = CONCOURS.mockExams.find(x => x.id === btn.dataset.startExam);
          if (!exam) return;
          stopExamTimer();
          ui.examSession = {
            exam,
            idx: 0,
            answers: {},
            remainingSec: exam.durationSec,
            done: false,
            interval: setInterval(() => {
              if (!ui.examSession || ui.examSession.done) { stopExamTimer(); return; }
              ui.examSession.remainingSec = Math.max(0, ui.examSession.remainingSec - 1);
              const el = document.getElementById('ex-clock');
              if (el) {
                const m = Math.floor(ui.examSession.remainingSec / 60);
                const s = ui.examSession.remainingSec % 60;
                el.textContent = `⏱ ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
              }
              if (ui.examSession.remainingSec === 0) {
                stopExamTimer();
                ui.examSession.done = true;
                render();
              }
            }, 1000)
          };
          render();
        });
      });

      app.querySelectorAll('[data-ex-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!ui.examSession) return;
          ui.examSession.answers[ui.examSession.idx] = Number(btn.dataset.exOpt);
          FE.Sound.pop();
          render();
        });
      });
      const exPrev = app.querySelector('#ex-prev');
      if (exPrev) exPrev.addEventListener('click', () => { ui.examSession.idx = Math.max(0, ui.examSession.idx - 1); render(); });
      const exNext = app.querySelector('#ex-next');
      if (exNext) exNext.addEventListener('click', () => { ui.examSession.idx++; render(); });
      const exQuit = app.querySelector('#ex-quit');
      if (exQuit) exQuit.addEventListener('click', () => { stopExamTimer(); ui.examSession = null; render(); });
      const exBack = app.querySelector('#ex-back-list');
      if (exBack) exBack.addEventListener('click', () => { stopExamTimer(); ui.examSession = null; render(); });
      const exSubmit = app.querySelector('#ex-submit');
      if (exSubmit) {
        exSubmit.addEventListener('click', () => {
          stopExamTimer();
          ui.examSession.done = true;
          let pts = 0;
          ui.examSession.exam.questions.forEach((q, idx) => { if (ui.examSession.answers[idx] === q.answer) pts += 2; });
          awardXP(pts * 3, Math.max(10, pts), {});
          FE.Sound.fanfare();
          showToast(`🏆 Copie notée ${pts}/20 ! (+${pts * 3} XP)`, 'green');
          render();
        });
      }
    }

    // FICHES, FLASHCARDS & BOÎTE À OUTILS events
    if (ui.view === 'fiches') {
      app.querySelectorAll('[data-ftab]').forEach(btn => {
        btn.addEventListener('click', () => { ui.fichesTab = btn.dataset.ftab; render(); });
      });
      app.querySelectorAll('[data-figfam]').forEach(btn => {
        btn.addEventListener('click', () => { ui.figFamily = btn.dataset.figfam; render(); });
      });
      const figS = app.querySelector('#fig-search');
      if (figS) {
        figS.addEventListener('input', () => {
          ui.figQuery = figS.value;
          render();
          const s2 = document.getElementById('fig-search');
          if (s2) { s2.focus(); s2.selectionStart = s2.selectionEnd = s2.value.length; }
        });
      }
      const tkQuiz = app.querySelector('#tk-launch-quiz');
      if (tkQuiz) {
        tkQuiz.addEventListener('click', () => launchCustomQuiz('Quiz Langue, Syntaxe & Figures de Style (16 Q)', TOOLKIT.toolkitQuiz, 50, 25, '#B71C1C'));
      }

      app.querySelectorAll('[data-ctag]').forEach(btn => {
        btn.addEventListener('click', () => {
          ui.cardTag = btn.dataset.ctag;
          ui.cardIdx = 0;
          ui.cardFlipped = false;
          ui.cardOrder = null;
          render();
        });
      });
      const flip = app.querySelector('#fc-card-flip');
      if (flip) flip.addEventListener('click', () => { ui.cardFlipped = !ui.cardFlipped; FE.Sound.pop(); render(); });
      const getCardList = () => {
        const base = FICHES.flashcards.filter(c => ui.cardTag === 'ALL' || c.tag === ui.cardTag);
        return ui.cardOrder && ui.cardOrder.tag === ui.cardTag ? ui.cardOrder.items : base;
      };
      const fcPrev = app.querySelector('#fc-prev');
      if (fcPrev) fcPrev.addEventListener('click', () => { const l = getCardList(); ui.cardIdx = (ui.cardIdx - 1 + l.length) % l.length; ui.cardFlipped = false; render(); });
      const fcNext = app.querySelector('#fc-next');
      if (fcNext) fcNext.addEventListener('click', () => { const l = getCardList(); ui.cardIdx = (ui.cardIdx + 1) % l.length; ui.cardFlipped = false; render(); });
      const fcShuffle = app.querySelector('#fc-shuffle');
      if (fcShuffle) fcShuffle.addEventListener('click', () => {
        const base = FICHES.flashcards.filter(c => ui.cardTag === 'ALL' || c.tag === ui.cardTag);
        ui.cardOrder = { tag: ui.cardTag, items: base.slice().sort(() => Math.random() - 0.5) };
        ui.cardIdx = 0;
        ui.cardFlipped = false;
        render();
      });
      const fcMaster = app.querySelector('#fc-master');
      if (fcMaster) fcMaster.addEventListener('click', () => {
        const l = getCardList();
        const card = l[ui.cardIdx];
        if (card) {
          if (!S.masteredCards[card.id]) {
            S.masteredCards[card.id] = true;
            awardXP(5, 2, {});
          }
          FE.Sound.correct();
          ui.cardIdx = (ui.cardIdx + 1) % l.length;
          ui.cardFlipped = false;
          render();
        }
      });
      const fcRev = app.querySelector('#fc-review');
      if (fcRev) fcRev.addEventListener('click', () => {
        const l = getCardList();
        const card = l[ui.cardIdx];
        if (card) {
          delete S.masteredCards[card.id];
          saveState();
          ui.cardIdx = (ui.cardIdx + 1) % l.length;
          ui.cardFlipped = false;
          render();
        }
      });
      const lexS = app.querySelector('#lex-search');
      if (lexS) {
        lexS.addEventListener('input', () => {
          ui.lexQuery = lexS.value;
          render();
          const s2 = document.getElementById('lex-search');
          if (s2) { s2.focus(); s2.selectionStart = s2.selectionEnd = s2.value.length; }
        });
      }
    }

    // SHOP & PREFS events
    if (ui.view === 'shop') {
      const shH = app.querySelector('#shop-hearts');
      if (shH) shH.addEventListener('click', () => {
        if (S.gems >= 200 && S.hearts < MAX_HEARTS) {
          S.gems -= 200; S.hearts = MAX_HEARTS; S.heartUpdatedAt = Date.now(); saveState();
          showToast('❤️ 5 cœurs rechargés !', 'green'); render();
        }
      });
      const shB = app.querySelector('#shop-boost');
      if (shB) shB.addEventListener('click', () => {
        if (S.gems >= 120 && !isBoostActive()) {
          S.gems -= 120; S.boostUntil = Date.now() + 15 * 60 * 1000; saveState();
          FE.Sound.fanfare();
          showToast('⚡ Boost XP ×2 activé pour 15 minutes !', 'green'); render();
        }
      });
      const shF = app.querySelector('#shop-freeze');
      if (shF) shF.addEventListener('click', () => {
        if (S.gems >= 150) {
          S.gems -= 150; S.streakFreezes += 1; saveState();
          showToast('🧊 Gel de série ajouté à ton stock !', 'green'); render();
        }
      });
      const shI = app.querySelector('#shop-inf');
      if (shI) shI.addEventListener('click', () => {
        S.infiniteHearts = !S.infiniteHearts; saveState();
        showToast(S.infiniteHearts ? '∞ Mode Vies Infinies activé !' : 'Mode 5 Vies classique réactivé.', 'green');
        render();
      });
      const pS = app.querySelector('#pref-sound');
      if (pS) pS.addEventListener('click', () => {
        S.soundOn = !S.soundOn; FE.Sound.setEnabled(S.soundOn); saveState(); render();
      });
      const pT = app.querySelector('#pref-theme');
      if (pT) pT.addEventListener('click', () => {
        S.themeMode = S.themeMode === 'auto' ? 'dark' : S.themeMode === 'dark' ? 'light' : 'auto';
        applyTheme(); saveState(); render();
      });
      const pU = app.querySelector('#pref-unlock-all');
      if (pU) pU.addEventListener('click', () => {
        PARCOURS.forEach(u => { S.unlockedUnits[u.id] = true; });
        saveState();
        showToast(`🔓 Les ${PARCOURS.length} unités sont débloquées en accès libre !`, 'green');
        render();
      });
      const pR = app.querySelector('#pref-reset');
      if (pR) pR.addEventListener('click', () => {
        if (confirm('Réinitialiser toute ta progression LettresPrépa Major ?')) {
          localStorage.removeItem(STORE_KEY);
          location.reload();
        }
      });
    }
  }

  // Ferme le popover si clic hors nœud
  document.addEventListener('click', () => {
    if (ui.selectedPopover) {
      ui.selectedPopover = null;
      render();
    }
  });

  // Ferme le modal téléchargement / drawer sur Échap
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (ui.showDownloadModal || ui.showMobileMore)) {
      ui.showDownloadModal = false;
      ui.showMobileMore = false;
      render();
    }
  });

  render();
})();
