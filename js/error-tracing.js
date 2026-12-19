/* ============================================================
   OOP2 C# — Error Tracing Lab Controller (pages/error-tracing.html)
   Interactive clickable C# code lines, bug diagnosis, verified fixes,
   EN/BN explanations & prevention tips.
   ============================================================ */

(function () {
  let currentId = null;
  let weekFilter = 'ALL';
  let diffFilter = 'ALL';
  let selectedLine = null;
  let submitted = false;
  let showHint = false;
  let revealed = false;
  let noteText = '';

  function getFiltered() {
    return (window.ERROR_TRACING_DATA || []).filter((ex) => {
      if (weekFilter !== 'ALL' && ex.week !== weekFilter) return false;
      if (diffFilter !== 'ALL' && ex.difficulty !== diffFilter) return false;
      return true;
    });
  }

  function renderSidebar() {
    const listEl = document.getElementById('etSidebarList');
    if (!listEl) return;
    const state = window.OOP2Progress.getState();
    const bi = window.OOP2Lang.bi;
    const items = getFiltered();

    if (!items.length) {
      listEl.innerHTML = '<div class="empty-state" style="padding:16px;">No error tracing exercises match filter.</div>';
      return;
    }

    if (!items.some((x) => x.id === currentId)) {
      currentId = items[0].id;
    }

    listEl.innerHTML = items.map((ex) => {
      const res = state.errorTracing.results[ex.id];
      const mark = res ? (res.correct ? '✓ ' : '• ') : '';
      return `
        <button type="button" class="exercise-item-btn ${ex.id === currentId ? 'active' : ''}" data-et-id="${ex.id}">
          <span class="exercise-item-title">${mark}${window.OOP2Code.escapeHtml(bi(ex.title))}</span>
          <span class="exercise-item-meta">
            <span>${ex.week}</span>
            <span>${ex.difficulty}</span>
          </span>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll('.exercise-item-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentId = btn.dataset.etId;
        selectedLine = null;
        submitted = false;
        showHint = false;
        revealed = false;
        noteText = '';
        renderSidebar();
        renderWorkspace();
      });
    });
  }

  function applyLineHighlights(ex) {
    document.querySelectorAll('#etCodeBox .clickable-code-line').forEach((row) => {
      const ln = Number(row.dataset.line);
      row.classList.remove('selected-bug', 'actual-bug', 'correct-pick');
      if (submitted || revealed) {
        if (ln === ex.bugLine && selectedLine === ex.bugLine) {
          row.classList.add('correct-pick');
        } else if (ln === ex.bugLine) {
          row.classList.add('actual-bug');
        } else if (ln === selectedLine) {
          row.classList.add('selected-bug');
        }
      } else if (ln === selectedLine) {
        row.classList.add('selected-bug');
      }
    });
  }

  function renderWorkspace() {
    const ws = document.getElementById('etWorkspace');
    if (!ws) return;
    const ex = (window.ERROR_TRACING_DATA || []).find((x) => x.id === currentId);
    if (!ex) {
      ws.innerHTML = '<div class="card empty-state">Select a debugging exercise from the list.</div>';
      return;
    }

    const state = window.OOP2Progress.getState();
    const prevRes = state.errorTracing.results[ex.id];
    const bi = window.OOP2Lang.bi;
    const t = window.OOP2Lang.t;
    const isCorrect = submitted && selectedLine === ex.bugLine;
    const diffBadge = ex.difficulty === 'Easy' ? 'badge-emerald' : ex.difficulty === 'Medium' ? 'badge-amber' : 'badge-rose';

    const hintHtml = showHint ? `
      <div class="callout amber" style="margin-top:14px;">
        <div class="callout-title">💡 ${t('hint')}</div>
        <div>${window.OOP2Code.escapeHtml(bi(ex.hint))}</div>
      </div>
    ` : '';

    const feedbackHtml = submitted ? `
      <div class="callout ${isCorrect ? 'emerald' : 'rose'}" style="margin-top:14px;">
        <div class="callout-title">
          ${isCorrect
            ? `✓ Spot on! Line ${ex.bugLine} contains the ${ex.category}.`
            : `✕ You picked Line ${selectedLine}, but the fault is on Line ${ex.bugLine} (${ex.category}).`}
        </div>
        <div>${window.OOP2Code.escapeHtml(bi(ex.whyWrong))}</div>
      </div>
    ` : '';

    const solutionHtml = (submitted || revealed) ? `
      <div class="card" style="margin-top:18px;">
        <div class="card-header" style="flex-wrap:wrap;">
          <div class="card-title">Verified Diagnosis & Corrected C# Code</div>
          <span class="badge badge-rose">Bug on Line ${ex.bugLine} · ${ex.category}</span>
        </div>

        <div class="bilingual-grid" style="margin-bottom:14px;">
          <div class="lang-box">
            <div class="lang-box-label">Why It Is Incorrect (English)</div>
            <p style="font-size:0.9rem;">${window.OOP2Code.escapeHtml(ex.whyWrong.en)}</p>
          </div>
          <div class="lang-box bn">
            <div class="lang-box-label">কেন ভুল (বাংলা ব্যাখ্যা)</div>
            <p style="font-size:0.9rem;">${window.OOP2Code.escapeHtml(ex.whyWrong.bn)}</p>
          </div>
        </div>

        <div style="margin-bottom:12px;">
          <div style="font-size:0.82rem;font-weight:700;margin-bottom:6px;">Key Correct Syntax</div>
          <div class="output-console" style="color:#38bdf8;">${window.OOP2Code.escapeHtml(ex.correctSyntax)}</div>
        </div>

        <div style="margin-bottom:14px;">
          <div style="font-size:0.82rem;font-weight:700;margin-bottom:6px;">Corrected Code</div>
          ${window.OOP2Code.renderCodeWindow(ex.correctedCode, ex.id + '_Fixed.cs')}
        </div>

        <div class="callout emerald">
          <div class="callout-title">🛡 How to Avoid This Error in Exams</div>
          <div>${window.OOP2Code.escapeHtml(bi(ex.avoidTip))}</div>
        </div>
      </div>
    ` : '';

    ws.innerHTML = `
      <div class="card">
        <div class="card-header" style="flex-wrap:wrap;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <span class="badge badge-rose">${ex.week}</span>
            <span class="badge badge-violet">${window.OOP2Code.escapeHtml(ex.category)}</span>
            <span class="badge ${diffBadge}">${ex.difficulty}</span>
            ${prevRes && prevRes.correct ? '<span class="badge badge-emerald">✓ Fixed</span>' : ''}
          </div>
          <span class="badge badge-amber">
            ${selectedLine ? `Selected: Line ${selectedLine}` : 'Click the buggy line below'}
          </span>
        </div>

        <h2 style="font-size:1.2rem;margin-bottom:8px;">${window.OOP2Code.escapeHtml(bi(ex.title))}</h2>
        <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:14px;">
          Click directly on the line of C# code that causes the compilation, runtime, SQL, or architectural error, then submit your diagnosis.
        </p>

        <div id="etCodeBox">
          ${window.OOP2Code.renderCodeWindow(ex.code, ex.id + '_Buggy.cs', { clickableLines: true })}
        </div>

        <div style="margin-top:14px;">
          <label for="etNoteInput" style="display:block;font-size:0.84rem;font-weight:600;color:var(--text-secondary);margin-bottom:6px;">
            Optional: Write why this line fails & how you would fix it (self-check note)
          </label>
          <input type="text" id="etNoteInput" class="text-input" style="width:100%;" placeholder="e.g., Cannot instantiate abstract class directly; inherit and instantiate subclass..." />
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:14px;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn btn-primary" id="etSubmitBtn" ${!selectedLine || submitted ? 'disabled' : ''}>
              ${t('submitAnswer')}
            </button>
            <button type="button" class="btn btn-secondary" id="etHintBtn">💡 ${t('hint')}</button>
            <button type="button" class="btn btn-secondary" id="etRevealBtn">${revealed ? 'Hide Solution' : t('revealSolution')}</button>
          </div>
          <button type="button" class="btn btn-ghost" id="etRetryBtn">↺ ${t('retry')}</button>
        </div>

        ${hintHtml}
        ${feedbackHtml}
      </div>

      ${solutionHtml}
    `;

    applyLineHighlights(ex);

    const noteInp = document.getElementById('etNoteInput');
    if (noteInp) {
      noteInp.value = noteText;
      noteInp.addEventListener('input', () => { noteText = noteInp.value; });
    }

    ws.querySelectorAll('#etCodeBox .clickable-code-line').forEach((row) => {
      row.addEventListener('click', () => {
        if (submitted) return;
        selectedLine = Number(row.dataset.line);
        renderWorkspace();
      });
    });

    document.getElementById('etSubmitBtn').addEventListener('click', () => {
      if (!selectedLine) return;
      submitted = true;
      const ok = selectedLine === ex.bugLine;
      window.OOP2Progress.recordErrorTracing(ex.id, ok, selectedLine, ex.title.en);
      window.OOP2Nav.showToast(ok ? 'Bug found! Great debugging.' : `Bug is on Line ${ex.bugLine}. Review the fix below.`, ok ? 'success' : 'error');
      renderSidebar();
      renderWorkspace();
    });

    document.getElementById('etHintBtn').addEventListener('click', () => {
      showHint = !showHint;
      renderWorkspace();
    });

    document.getElementById('etRevealBtn').addEventListener('click', () => {
      revealed = !revealed;
      renderWorkspace();
    });

    document.getElementById('etRetryBtn').addEventListener('click', () => {
      selectedLine = null;
      submitted = false;
      revealed = false;
      showHint = false;
      noteText = '';
      renderWorkspace();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.OOP2Nav.init('navError', '12 Buggy C# Programs · Clickable Line Debugging Lab');
    const params = new URLSearchParams(window.location.search);
    if (params.get('id')) currentId = params.get('id');

    document.getElementById('etWeekFilter').addEventListener('change', (e) => { weekFilter = e.target.value; renderSidebar(); renderWorkspace(); });
    document.getElementById('etDiffFilter').addEventListener('change', (e) => { diffFilter = e.target.value; renderSidebar(); renderWorkspace(); });

    renderSidebar();
    renderWorkspace();
    window.addEventListener('oop2:lang-changed', () => { renderSidebar(); renderWorkspace(); });
  });
})();
