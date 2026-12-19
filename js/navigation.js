/* ============================================================
   OOP2 C# — Shared Shell, Navigation, Search Modal & Toasts
   ============================================================ */

(function () {
  function isSubPage() {
    return window.location.pathname.includes('/pages/');
  }

  function route(rel) {
    return isSubPage() ? '../' + rel : rel;
  }

  function getActivePage() {
    const p = window.location.pathname;
    if (p.endsWith('learn.html')) return 'learn';
    if (p.endsWith('mcq.html')) return 'mcq';
    if (p.endsWith('code-writing.html')) return 'code';
    if (p.endsWith('output-tracing.html')) return 'output';
    if (p.endsWith('error-tracing.html')) return 'error';
    if (p.endsWith('mock-exam.html')) return 'mock';
    if (p.endsWith('revision.html')) return 'revision';
    return 'dashboard';
  }

  const ICONS = {
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    mcq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    output: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    mock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    revision: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
  };

  function renderSidebar() {
    const sidebar = document.getElementById('appSidebar');
    if (!sidebar) return;
    const active = getActivePage();
    const sum = window.OOP2Progress.getSummary();
    const t = window.OOP2Lang.t;

    sidebar.innerHTML = `
      <div class="sidebar-brand">
        <a href="${route('index.html')}" style="display:flex;align-items:center;gap:12px;">
          <img class="brand-logo" src="${route('assets/logo.png')}" alt="OOP2 C# Hub Logo" width="38" height="38" />
          <div class="brand-text">
            <span class="brand-title" data-i18n="brandTitle">${t('brandTitle')}</span>
            <span class="brand-sub" data-i18n="brandSub">${t('brandSub')}</span>
          </div>
        </a>
      </div>
      <nav class="sidebar-nav" aria-label="Main Navigation">
        <div class="nav-section-label" data-i18n="navOverview">${t('navOverview')}</div>
        <a class="nav-link ${active === 'dashboard' ? 'active' : ''}" href="${route('index.html')}">
          ${ICONS.dashboard}<span data-i18n="navDashboard">${t('navDashboard')}</span>
        </a>
        <a class="nav-link ${active === 'learn' ? 'active' : ''}" href="${route('pages/learn.html')}">
          ${ICONS.learn}<span data-i18n="navLearn">${t('navLearn')}</span>
          <span class="nav-badge">${sum.completedLessons}/${sum.totalLessons}</span>
        </a>

        <div class="nav-section-label" data-i18n="navPractice">${t('navPractice')}</div>
        <a class="nav-link ${active === 'mcq' ? 'active' : ''}" href="${route('pages/mcq.html')}">
          ${ICONS.mcq}<span data-i18n="navMcq">${t('navMcq')}</span>
          <span class="nav-badge">${sum.mcqCorrect}/${sum.totalMcq}</span>
        </a>
        <a class="nav-link ${active === 'code' ? 'active' : ''}" href="${route('pages/code-writing.html')}">
          ${ICONS.code}<span data-i18n="navCode">${t('navCode')}</span>
          <span class="nav-badge">${sum.codeDone}/${sum.totalCode}</span>
        </a>
        <a class="nav-link ${active === 'output' ? 'active' : ''}" href="${route('pages/output-tracing.html')}">
          ${ICONS.output}<span data-i18n="navOutput">${t('navOutput')}</span>
          <span class="nav-badge">${sum.outDone}/${sum.totalOutput}</span>
        </a>
        <a class="nav-link ${active === 'error' ? 'active' : ''}" href="${route('pages/error-tracing.html')}">
          ${ICONS.error}<span data-i18n="navError">${t('navError')}</span>
          <span class="nav-badge">${sum.errDone}/${sum.totalError}</span>
        </a>

        <div class="nav-section-label" data-i18n="navExamRev">${t('navExamRev')}</div>
        <a class="nav-link ${active === 'mock' ? 'active' : ''}" href="${route('pages/mock-exam.html')}">
          ${ICONS.mock}<span data-i18n="navMock">${t('navMock')}</span>
        </a>
        <a class="nav-link ${active === 'revision' ? 'active' : ''}" href="${route('pages/revision.html')}">
          ${ICONS.revision}<span data-i18n="navRevision">${t('navRevision')}</span>
        </a>
      </nav>
      <div class="sidebar-footer">
        <div class="sidebar-progress-box">
          <div class="sidebar-progress-top">
            <span data-i18n="overallReadiness">${t('overallReadiness')}</span>
            <span id="sidebarOverallPct">${sum.overallPct}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" id="sidebarOverallBar" style="width:${sum.overallPct}%"></div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="exportProgressBtn" title="Export progress backup JSON">
            <span data-i18n="exportProgress">${t('exportProgress')}</span>
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="importProgressBtn" title="Import progress backup JSON">
            <span data-i18n="importProgress">${t('importProgress')}</span>
          </button>
        </div>
        <input type="file" id="importProgressFile" accept="application/json,.json" style="display:none;" />
        <button type="button" class="btn btn-danger btn-sm" id="openResetModalBtn" style="width:100%;">
          <span data-i18n="resetProgress">${t('resetProgress')}</span>
        </button>
      </div>
    `;

    const exportBtn = document.getElementById('exportProgressBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const json = window.OOP2Progress.exportState();
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `oop2-progress-backup-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(window.OOP2Lang.t('backupExported'), 'success');
      });
    }

    const importBtn = document.getElementById('importProgressBtn');
    const importFile = document.getElementById('importProgressFile');
    if (importBtn && importFile) {
      importBtn.addEventListener('click', () => importFile.click());
      importFile.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            window.OOP2Progress.importState(String(reader.result || ''));
            showToast(window.OOP2Lang.t('backupImported'), 'success');
            setTimeout(() => window.location.reload(), 450);
          } catch (err) {
            showToast(window.OOP2Lang.t('backupFailed'), 'error');
          }
        };
        reader.readAsText(file);
        importFile.value = '';
      });
    }

    const resetBtn = document.getElementById('openResetModalBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', openResetModal);
    }
  }

  function renderTopbar(pageTitleKey, subtitleText) {
    const topbar = document.getElementById('appTopbar');
    if (!topbar) return;
    const t = window.OOP2Lang.t;
    const lang = window.OOP2Lang.get();

    topbar.innerHTML = `
      <div class="topbar-left">
        <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle Menu">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <div class="topbar-title-group">
          <div class="topbar-page-title" data-i18n="${pageTitleKey}">${t(pageTitleKey)}</div>
          <div class="topbar-breadcrumb">${subtitleText || 'CSC 2210 · Object Oriented Programming 2 (C#)'}</div>
        </div>
      </div>
      <div class="topbar-actions">
        <button type="button" class="search-trigger" id="globalSearchTrigger">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span data-i18n="searchBtn">${t('searchBtn')}</span>
          <span class="search-kbd">⌘K</span>
        </button>
        <div class="lang-toggle" role="group" aria-label="Language switch">
          <button type="button" class="lang-btn ${lang === 'en' ? 'active' : ''}" data-lang="en" aria-pressed="${lang === 'en'}">EN</button>
          <button type="button" class="lang-btn ${lang === 'bn' ? 'active' : ''}" data-lang="bn" aria-pressed="${lang === 'bn'}">বাংলা</button>
        </div>
        <button type="button" class="icon-btn" id="themeToggleBtn" aria-label="Toggle theme"></button>
      </div>
    `;

    window.OOP2Theme.init();

    document.getElementById('themeToggleBtn').addEventListener('click', window.OOP2Theme.toggle);
    topbar.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => window.OOP2Lang.set(btn.dataset.lang));
    });
    const mobileBtn = document.getElementById('mobileMenuBtn');
    mobileBtn.setAttribute('aria-expanded', 'false');
    mobileBtn.addEventListener('click', () => {
      const open = document.getElementById('appSidebar').classList.toggle('open');
      document.getElementById('sidebarOverlay').classList.toggle('open', open);
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    document.getElementById('globalSearchTrigger').addEventListener('click', openSearchModal);
  }

  function injectGlobalModals() {
    if (document.getElementById('globalSearchModal')) return;
    const t = window.OOP2Lang.t;
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="modal-backdrop" id="globalSearchModal" role="dialog" aria-modal="true">
        <div class="modal-box">
          <div class="modal-header">
            <strong data-i18n="searchModalTitle">${t('searchModalTitle')}</strong>
            <button type="button" class="btn btn-ghost btn-sm" id="closeSearchModalBtn">✕</button>
          </div>
          <div class="modal-body">
            <input type="text" id="globalSearchInput" class="text-input" style="width:100%;" data-i18n-placeholder="searchModalPlaceholder" placeholder="${t('searchModalPlaceholder')}" />
            <div class="search-results-list" id="globalSearchResults"></div>
          </div>
        </div>
      </div>

      <div class="modal-backdrop" id="resetConfirmModal" role="dialog" aria-modal="true">
        <div class="modal-box" style="max-width:440px;">
          <div class="modal-header">
            <strong data-i18n="resetModalTitle">${t('resetModalTitle')}</strong>
            <button type="button" class="btn btn-ghost btn-sm" id="closeResetModalBtn">✕</button>
          </div>
          <div class="modal-body">
            <p data-i18n="resetModalBody" style="color:var(--text-secondary);font-size:0.92rem;">
              ${t('resetModalBody')}
            </p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="cancelResetBtn" data-i18n="cancelBtn">${t('cancelBtn')}</button>
            <button type="button" class="btn btn-danger" id="confirmResetBtn" data-i18n="confirmResetBtn">${t('confirmResetBtn')}</button>
          </div>
        </div>
      </div>

      <div class="toast-container" id="toastContainer"></div>
    `;
    document.body.appendChild(wrap);

    const searchModal = document.getElementById('globalSearchModal');
    const resetModal = document.getElementById('resetConfirmModal');

    document.getElementById('closeSearchModalBtn').addEventListener('click', () => searchModal.classList.remove('open'));
    searchModal.addEventListener('click', (e) => { if (e.target === searchModal) searchModal.classList.remove('open'); });

    document.getElementById('closeResetModalBtn').addEventListener('click', () => resetModal.classList.remove('open'));
    document.getElementById('cancelResetBtn').addEventListener('click', () => resetModal.classList.remove('open'));
    resetModal.addEventListener('click', (e) => { if (e.target === resetModal) resetModal.classList.remove('open'); });
    document.getElementById('confirmResetBtn').addEventListener('click', () => {
      window.OOP2Progress.resetAll();
      resetModal.classList.remove('open');
      showToast('All study progress has been reset.', 'success');
      setTimeout(() => window.location.reload(), 350);
    });

    document.getElementById('globalSearchInput').addEventListener('input', (e) => {
      runGlobalSearch(e.target.value);
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === 'Escape') {
        searchModal.classList.remove('open');
        resetModal.classList.remove('open');
        closeMobileSidebar();
      }
    });
  }

  function openSearchModal() {
    const m = document.getElementById('globalSearchModal');
    if (!m) return;
    m.classList.add('open');
    const inp = document.getElementById('globalSearchInput');
    inp.value = '';
    runGlobalSearch('');
    setTimeout(() => inp.focus(), 40);
  }

  function openResetModal() {
    const m = document.getElementById('resetConfirmModal');
    if (m) m.classList.add('open');
  }

  function runGlobalSearch(query) {
    const container = document.getElementById('globalSearchResults');
    if (!container) return;
    const q = (query || '').trim().toLowerCase();
    const bi = window.OOP2Lang.bi;
    const results = [];

    (window.LESSONS_DATA || []).forEach((l) => {
      const hay = `${l.title.en} ${l.title.bn} ${l.weekLabel} ${l.intro.en}`.toLowerCase();
      if (!q || hay.includes(q)) {
        results.push({
          type: 'Lesson',
          badge: 'badge-blue',
          title: bi(l.title),
          sub: `${l.weekLabel} · Slides ${l.slides}`,
          href: route(`pages/learn.html?topic=${encodeURIComponent(l.id)}`)
        });
      }
    });

    if (q) {
      (window.MCQ_DATA || []).forEach((m) => {
        if (`${m.question.en} ${m.question.bn} ${m.topic}`.toLowerCase().includes(q)) {
          results.push({
            type: 'MCQ',
            badge: 'badge-violet',
            title: bi(m.question).slice(0, 78) + '...',
            sub: `${m.week} · ${m.difficulty}`,
            href: route(`pages/mcq.html?week=${encodeURIComponent(m.week)}`)
          });
        }
      });

      (window.CODE_WRITING_DATA || []).forEach((c) => {
        if (`${c.title.en} ${c.title.bn} ${c.topic}`.toLowerCase().includes(q)) {
          results.push({
            type: 'Code Lab',
            badge: 'badge-cyan',
            title: bi(c.title),
            sub: `${c.week} · ${c.difficulty}`,
            href: route(`pages/code-writing.html?id=${encodeURIComponent(c.id)}`)
          });
        }
      });

      (window.OUTPUT_TRACING_DATA || []).forEach((o) => {
        if (`${o.title.en} ${o.title.bn} ${o.topic}`.toLowerCase().includes(q)) {
          results.push({
            type: 'Output Trace',
            badge: 'badge-emerald',
            title: bi(o.title),
            sub: `${o.week} · ${o.difficulty}`,
            href: route(`pages/output-tracing.html?id=${encodeURIComponent(o.id)}`)
          });
        }
      });

      (window.ERROR_TRACING_DATA || []).forEach((er) => {
        if (`${er.title.en} ${er.title.bn} ${er.category}`.toLowerCase().includes(q)) {
          results.push({
            type: 'Error Trace',
            badge: 'badge-rose',
            title: bi(er.title),
            sub: `${er.week} · ${er.category}`,
            href: route(`pages/error-tracing.html?id=${encodeURIComponent(er.id)}`)
          });
        }
      });
    }

    const slice = results.slice(0, 14);
    if (!slice.length) {
      container.innerHTML = `<div class="empty-state" style="padding:20px;">${window.OOP2Lang.t('searchNoResults')}</div>`;
      return;
    }

    container.innerHTML = slice.map((r) => `
      <a class="search-result-item" href="${r.href}">
        <div>
          <div style="font-weight:600;font-size:0.9rem;">${window.OOP2Code.escapeHtml(r.title)}</div>
          <div style="font-size:0.76rem;color:var(--text-muted);">${window.OOP2Code.escapeHtml(r.sub)}</div>
        </div>
        <span class="badge ${r.badge}">${r.type}</span>
      </a>
    `).join('');
  }

  function showToast(msg, type = 'info') {
    const c = document.getElementById('toastContainer');
    if (!c) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function closeMobileSidebar() {
    const sb = document.getElementById('appSidebar');
    const ov = document.getElementById('sidebarOverlay');
    const mb = document.getElementById('mobileMenuBtn');
    if (sb) sb.classList.remove('open');
    if (ov) ov.classList.remove('open');
    if (mb) mb.setAttribute('aria-expanded', 'false');
  }

  function injectPreloader() {
    if (document.getElementById('appPreloader')) return;
    const pre = document.createElement('div');
    pre.id = 'appPreloader';
    pre.className = 'app-preloader';
    pre.setAttribute('aria-label', 'Loading OOP2 C# Hub');
    pre.innerHTML = `
      <div class="preloader-logo-wrap">
        <div class="preloader-ring"></div>
        <img class="preloader-logo" src="${route('assets/logo.png')}" alt="OOP2 C# Hub" width="64" height="64" />
      </div>
      <div class="preloader-title">OOP2 C# Hub</div>
      <div class="preloader-sub">Preparing your study workspace...</div>
      <div class="preloader-bar"><div class="preloader-bar-fill"></div></div>
    `;
    document.body.prepend(pre);

    const dismiss = () => {
      if (!pre.parentNode) return;
      pre.classList.add('hide');
      setTimeout(() => pre.remove(), 460);
    };

    const start = Date.now();
    let isRepeat = false;
    try {
      isRepeat = sessionStorage.getItem('oop2_seen_loader') === '1';
      sessionStorage.setItem('oop2_seen_loader', '1');
    } catch (e) { /* ignore storage restrictions */ }

    const minShowMs = isRepeat ? 140 : 420;
    const onReady = () => {
      const wait = Math.max(0, minShowMs - (Date.now() - start));
      setTimeout(dismiss, wait);
    };

    if (document.readyState === 'complete') {
      onReady();
    } else {
      window.addEventListener('load', onReady, { once: true });
      setTimeout(dismiss, 1400);
    }
  }

  function setupSmoothPageLinks() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      e.preventDefault();
      document.body.classList.add('page-leaving');
      setTimeout(() => {
        window.location.href = link.href;
      }, 150);
    });
    window.addEventListener('pageshow', () => {
      document.body.classList.remove('page-leaving');
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    const isSecure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if (!isSecure) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(route('sw.js')).catch(() => {});
    }, { once: true });
  }

  function initShell(pageTitleKey, subtitleText) {
    injectPreloader();
    injectGlobalModals();
    renderSidebar();
    renderTopbar(pageTitleKey, subtitleText);
    setupSmoothPageLinks();
    registerServiceWorker();

    const overlay = document.getElementById('sidebarOverlay');
    if (overlay) {
      overlay.addEventListener('click', closeMobileSidebar);
    }

    window.addEventListener('oop2:progress-updated', () => {
      renderSidebar();
    });
    window.addEventListener('oop2:lang-changed', () => {
      renderSidebar();
      window.OOP2Lang.applyStatic();
    });
  }

  window.OOP2Nav = {
    init: initShell,
    route,
    showToast
  };
})();
