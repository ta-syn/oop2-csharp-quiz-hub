/* ============================================================
   OOP2 C# — MCQ Practice Engine (pages/mcq.html)
   Modes: Mixed, Slide-wise, Topic-wise, Random, Incorrect, Revision (Bookmarks)
   ============================================================ */

(function () {
  let mode = 'mixed';
  let weekFilter = 'ALL';
  let topicFilter = 'ALL';
  let diffFilter = 'ALL';
  let queue = [];
  let currentIndex = 0;
  let selectedOption = null;
  let submitted = false;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQueue() {
    const all = window.MCQ_DATA || [];
    const state = window.OOP2Progress.getState();
    let list = all.slice();

    if (mode === 'incorrect') {
      list = list.filter((q) => state.mcq.incorrectIds.includes(q.id));
    } else if (mode === 'revision') {
      list = list.filter((q) => state.mcq.bookmarks.includes(q.id));
    }
    if (weekFilter !== 'ALL') {
      list = list.filter((q) => q.week === weekFilter);
    }
    if (topicFilter !== 'ALL') {
      list = list.filter((q) => q.topic === topicFilter);
    }
    if (diffFilter !== 'ALL') {
      list = list.filter((q) => q.difficulty === diffFilter);
    }
    if (mode === 'random') {
      list = shuffle(list);
    }

    queue = list;
    currentIndex = 0;
    selectedOption = null;
    submitted = false;
    renderMcq();
  }

  function populateFilters() {
    const all = window.MCQ_DATA || [];
    const topics = Array.from(new Set(all.map((q) => q.topic)));
    const topicSel = document.getElementById('mcqTopicFilter');
    if (topicSel) {
      topicSel.innerHTML = '<option value="ALL">All Topics</option>' +
        topics.map((tp) => `<option value="${window.OOP2Code.escapeHtml(tp)}">${window.OOP2Code.escapeHtml(tp)}</option>`).join('');
    }
  }

  function renderMcq() {
    const stage = document.getElementById('mcqStage');
    const statsBar = document.getElementById('mcqStatsBar');
    if (!stage || !statsBar) return;

    const state = window.OOP2Progress.getState();
    const sum = window.OOP2Progress.getSummary();
    const bi = window.OOP2Lang.bi;
    const t = window.OOP2Lang.t;

    statsBar.innerHTML = `
      <span class="badge badge-violet">Answered: ${sum.mcqAnswered}/${sum.totalMcq}</span>
      <span class="badge badge-emerald">Correct: ${sum.mcqCorrect} (${sum.mcqAccuracy}%)</span>
      <span class="badge badge-rose">Incorrect: ${sum.incorrectCount}</span>
      <span class="badge badge-amber">Bookmarked: ${sum.bookmarksCount}</span>
    `;

    if (!queue.length) {
      stage.innerHTML = `
        <div class="card empty-state">
          <h3>No questions match this filter</h3>
          <p style="margin-bottom:16px;">Try switching mode to Mixed or clearing your Week/Topic/Difficulty filters.</p>
          <button type="button" class="btn btn-primary" id="resetMcqFiltersBtn">Show All Questions</button>
        </div>
      `;
      document.getElementById('resetMcqFiltersBtn').addEventListener('click', () => {
        mode = 'mixed'; weekFilter = 'ALL'; topicFilter = 'ALL'; diffFilter = 'ALL';
        syncFilterUI();
        buildQueue();
      });
      return;
    }

    const q = queue[currentIndex];
    const isBookmarked = state.mcq.bookmarks.includes(q.id);
    const diffBadge = q.difficulty === 'Easy' ? 'badge-emerald' : q.difficulty === 'Medium' ? 'badge-amber' : 'badge-rose';

    const optionsHtml = q.options.map((opt, idx) => {
      let cls = 'mcq-option-btn';
      if (submitted) {
        if (idx === q.correctIndex) cls += ' correct';
        else if (idx === selectedOption && idx !== q.correctIndex) cls += ' wrong';
      } else if (idx === selectedOption) {
        cls += ' selected';
      }
      return `
        <button type="button" class="${cls}" data-opt="${idx}" ${submitted ? 'disabled' : ''}>
          <span class="mcq-option-letter">${String.fromCharCode(65 + idx)}</span>
          <span>${window.OOP2Code.escapeHtml(opt)}</span>
        </button>
      `;
    }).join('');

    const feedbackHtml = submitted ? `
      <div class="callout ${selectedOption === q.correctIndex ? 'emerald' : 'rose'}" style="margin-top:16px;">
        <div class="callout-title">
          ${selectedOption === q.correctIndex ? '✓ Correct Answer!' : '✕ Incorrect — Correct answer is ' + String.fromCharCode(65 + q.correctIndex)}
        </div>
        <div style="margin-bottom:6px;"><strong>EN:</strong> ${window.OOP2Code.escapeHtml(q.explanation.en)}</div>
        <div><strong>বাংলা:</strong> ${window.OOP2Code.escapeHtml(q.explanation.bn)}</div>
      </div>
    ` : '';

    stage.innerHTML = `
      <div class="card">
        <div class="card-header" style="flex-wrap:wrap;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <span class="badge badge-blue">Q ${currentIndex + 1} / ${queue.length}</span>
            <span class="badge badge-cyan">${q.week}</span>
            <span class="badge badge-neutral">${window.OOP2Code.escapeHtml(q.topic)}</span>
            <span class="badge ${diffBadge}">${q.difficulty}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="bookmarkMcqBtn">
            ${isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}
          </button>
        </div>

        <h2 style="font-size:1.12rem;line-height:1.5;margin-top:4px;">${window.OOP2Code.escapeHtml(bi(q.question))}</h2>

        <div class="mcq-options-grid">${optionsHtml}</div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;">
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-secondary" id="prevMcqBtn" ${currentIndex === 0 ? 'disabled' : ''}>← ${t('prevQuestion')}</button>
            <button type="button" class="btn btn-secondary" id="nextMcqBtn" ${currentIndex >= queue.length - 1 ? 'disabled' : ''}>${t('nextQuestion')} →</button>
          </div>
          <div style="display:flex;gap:8px;">
            ${!submitted ? `<button type="button" class="btn btn-primary" id="submitMcqBtn" ${selectedOption === null ? 'disabled' : ''}>${t('submitAnswer')}</button>`
              : `<button type="button" class="btn btn-secondary" id="retryOneMcqBtn">${t('retry')}</button>`}
          </div>
        </div>

        ${feedbackHtml}
      </div>
    `;

    stage.querySelectorAll('.mcq-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedOption = Number(btn.dataset.opt);
        renderMcq();
      });
    });

    document.getElementById('bookmarkMcqBtn').addEventListener('click', () => {
      const bm = window.OOP2Progress.toggleMcqBookmark(q.id);
      window.OOP2Nav.showToast(bm ? 'Question bookmarked for Revision!' : 'Bookmark removed.', 'info');
      renderMcq();
    });

    const subBtn = document.getElementById('submitMcqBtn');
    if (subBtn) {
      subBtn.addEventListener('click', () => {
        if (selectedOption === null) return;
        submitted = true;
        const ok = selectedOption === q.correctIndex;
        window.OOP2Progress.recordMcqAnswer(q.id, selectedOption, ok, `${q.week}: ${q.topic}`);
        renderMcq();
      });
    }

    const retryBtn = document.getElementById('retryOneMcqBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        selectedOption = null;
        submitted = false;
        renderMcq();
      });
    }

    document.getElementById('prevMcqBtn').addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        selectedOption = null;
        submitted = false;
        renderMcq();
      }
    });

    document.getElementById('nextMcqBtn').addEventListener('click', () => {
      if (currentIndex < queue.length - 1) {
        currentIndex++;
        selectedOption = null;
        submitted = false;
        renderMcq();
      }
    });
  }

  function syncFilterUI() {
    document.querySelectorAll('[data-mcq-mode]').forEach((b) => b.classList.toggle('active', b.dataset.mcqMode === mode));
    const w = document.getElementById('mcqWeekFilter'); if (w) w.value = weekFilter;
    const tp = document.getElementById('mcqTopicFilter'); if (tp) tp.value = topicFilter;
    const df = document.getElementById('mcqDiffFilter'); if (df) df.value = diffFilter;
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.OOP2Nav.init('navMcq', '40 Verified Bilingual MCQs · 6 Practice Modes');
    populateFilters();

    const params = new URLSearchParams(window.location.search);
    if (params.get('week')) weekFilter = params.get('week');
    if (params.get('mode')) mode = params.get('mode');
    syncFilterUI();

    document.querySelectorAll('[data-mcq-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mcqMode;
        syncFilterUI();
        buildQueue();
      });
    });

    document.getElementById('mcqWeekFilter').addEventListener('change', (e) => { weekFilter = e.target.value; buildQueue(); });
    document.getElementById('mcqTopicFilter').addEventListener('change', (e) => { topicFilter = e.target.value; buildQueue(); });
    document.getElementById('mcqDiffFilter').addEventListener('change', (e) => { diffFilter = e.target.value; buildQueue(); });

    buildQueue();
    window.addEventListener('oop2:lang-changed', renderMcq);
  });
})();
