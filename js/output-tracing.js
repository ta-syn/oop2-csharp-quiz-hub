/* ============================================================
   OOP2 C# — Output Tracing Lab Controller (pages/output-tracing.html)
   Predict exact C# output, line-trimmed/exact check, step-by-step trace,
   variable table, EN/BN explanations & common mistakes.
   ============================================================ */

(function () {
  let currentId = null;
  let weekFilter = 'ALL';
  let diffFilter = 'ALL';
  let showHint = false;
  let revealed = false;
  let lastEval = null; // { ok, userOut }
  let draftOut = '';

  function getFiltered() {
    return (window.OUTPUT_TRACING_DATA || []).filter((ex) => {
      if (weekFilter !== 'ALL' && ex.week !== weekFilter) return false;
      if (diffFilter !== 'ALL' && ex.difficulty !== diffFilter) return false;
      return true;
    });
  }

  function normalizeOutput(str) {
    return String(str || '')
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map((line) => line.trimEnd())
      .join('\n')
      .trim();
  }

  function renderSidebar() {
    const listEl = document.getElementById('otSidebarList');
    if (!listEl) return;
    const state = window.OOP2Progress.getState();
    const bi = window.OOP2Lang.bi;
    const items = getFiltered();

    if (!items.length) {
      listEl.innerHTML = '<div class="empty-state" style="padding:16px;">No output tracing exercises match filter.</div>';
      return;
    }

    if (!items.some((x) => x.id === currentId)) {
      currentId = items[0].id;
    }

    listEl.innerHTML = items.map((ex) => {
      const res = state.outputTracing.results[ex.id];
      const mark = res ? (res.correct ? '✓ ' : '• ') : '';
      return `
        <button type="button" class="exercise-item-btn ${ex.id === currentId ? 'active' : ''}" data-ot-id="${ex.id}">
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
        currentId = btn.dataset.otId;
        showHint = false;
        revealed = false;
        lastEval = null;
        draftOut = '';
        renderSidebar();
        renderWorkspace();
      });
    });
  }

  function renderWorkspace() {
    const ws = document.getElementById('otWorkspace');
    if (!ws) return;
    const ex = (window.OUTPUT_TRACING_DATA || []).find((x) => x.id === currentId);
    if (!ex) {
      ws.innerHTML = '<div class="card empty-state">Select an exercise from the list.</div>';
      return;
    }

    const state = window.OOP2Progress.getState();
    const prevRes = state.outputTracing.results[ex.id];
    const bi = window.OOP2Lang.bi;
    const t = window.OOP2Lang.t;
    const diffBadge = ex.difficulty === 'Easy' ? 'badge-emerald' : ex.difficulty === 'Medium' ? 'badge-amber' : 'badge-rose';

    const hintHtml = showHint ? `
      <div class="callout amber" style="margin-top:14px;">
        <div class="callout-title">💡 ${t('hint')}</div>
        <div>${window.OOP2Code.escapeHtml(bi(ex.hint))}</div>
      </div>
    ` : '';

    const evalHtml = lastEval ? `
      <div class="callout ${lastEval.ok ? 'emerald' : 'rose'}" style="margin-top:14px;">
        <div class="callout-title">
          ${lastEval.ok ? '✓ Exact Output Matched!' : '✕ Output Mismatch — Check capitalization, spacing, and newlines'}
        </div>
        ${!lastEval.ok ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:12px;margin-top:8px;">
            <div>
              <div style="font-size:0.76rem;color:var(--text-muted);margin-bottom:4px;">Your Predicted Output</div>
              <div class="output-console" style="color:#fb7185;">${window.OOP2Code.escapeHtml(lastEval.userOut || '(empty)')}</div>
            </div>
            <div>
              <div style="font-size:0.76rem;color:var(--text-muted);margin-bottom:4px;">Expected Output</div>
              <div class="output-console">${window.OOP2Code.escapeHtml(ex.expectedOutput)}</div>
            </div>
          </div>
        ` : `<div class="output-console">${window.OOP2Code.escapeHtml(ex.expectedOutput)}</div>`}
      </div>
    ` : '';

    const traceHtml = (revealed || (lastEval && lastEval.ok)) ? `
      <div class="card" style="margin-top:18px;">
        <div class="card-header">
          <div class="card-title">Step-by-Step Execution Trace & Variable Table</div>
          <span class="badge badge-emerald">Verified C# Output</span>
        </div>

        <div style="margin-bottom:14px;">
          <div style="font-size:0.8rem;font-weight:700;text-transform:uppercase;color:var(--text-muted);margin-bottom:6px;">Exact Expected Output</div>
          <div class="output-console">${window.OOP2Code.escapeHtml(ex.expectedOutput)}</div>
        </div>

        <div style="margin-bottom:16px;">
          <div style="font-size:0.84rem;font-weight:700;margin-bottom:6px;">Execution Steps</div>
          <ol style="padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:0.9rem;">
            ${ex.steps.map((s) => `<li>${window.OOP2Code.escapeHtml(s)}</li>`).join('')}
          </ol>
        </div>

        <div style="margin-bottom:16px;overflow-x:auto;">
          <div style="font-size:0.84rem;font-weight:700;margin-bottom:6px;">Variable State Table</div>
          <table class="data-table">
            <thead><tr><th>Variable / Expression</th><th>State / Value</th></tr></thead>
            <tbody>
              ${ex.variables.map((v) => `
                <tr>
                  <td><code>${window.OOP2Code.escapeHtml(v.name)}</code></td>
                  <td><code>${window.OOP2Code.escapeHtml(v.value)}</code></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="bilingual-grid" style="margin-bottom:14px;">
          <div class="lang-box">
            <div class="lang-box-label">English Explanation</div>
            <p style="font-size:0.9rem;">${window.OOP2Code.escapeHtml(ex.explanation.en)}</p>
          </div>
          <div class="lang-box bn">
            <div class="lang-box-label">বাংলা ব্যাখ্যা</div>
            <p style="font-size:0.9rem;">${window.OOP2Code.escapeHtml(ex.explanation.bn)}</p>
          </div>
        </div>

        <div class="callout amber">
          <div class="callout-title">⚠ Common Exam Mistake</div>
          <div>${window.OOP2Code.escapeHtml(bi(ex.commonMistakes))}</div>
        </div>
      </div>
    ` : '';

    ws.innerHTML = `
      <div class="card">
        <div class="card-header" style="flex-wrap:wrap;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <span class="badge badge-emerald">${ex.week}</span>
            <span class="badge badge-neutral">${window.OOP2Code.escapeHtml(ex.topic)}</span>
            <span class="badge ${diffBadge}">${ex.difficulty}</span>
            ${prevRes && prevRes.correct ? '<span class="badge badge-emerald">✓ Solved</span>' : ''}
          </div>
          <span style="font-size:0.8rem;color:var(--text-muted);">Case-sensitive · Match line breaks</span>
        </div>

        <h2 style="font-size:1.2rem;margin-bottom:12px;">${window.OOP2Code.escapeHtml(bi(ex.title))}</h2>

        ${window.OOP2Code.renderCodeWindow(ex.code, ex.id + '_Trace.cs')}

        <div style="margin-top:16px;">
          <label for="otAnswerInput" style="display:block;font-weight:700;font-size:0.88rem;margin-bottom:8px;">
            Predict the exact console output:
          </label>
          <textarea id="otAnswerInput" class="trace-textarea" placeholder="Type exact console output line by line..." spellcheck="false"></textarea>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:14px;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn btn-primary" id="otCheckBtn">${t('submitAnswer')}</button>
            <button type="button" class="btn btn-secondary" id="otHintBtn">💡 ${t('hint')}</button>
            <button type="button" class="btn btn-secondary" id="otRevealBtn">${revealed ? 'Hide Trace' : 'Reveal Answer & Trace'}</button>
          </div>
          <button type="button" class="btn btn-ghost" id="otRetryBtn">↺ ${t('retry')}</button>
        </div>

        ${hintHtml}
        ${evalHtml}
      </div>

      ${traceHtml}
    `;

    const inp = document.getElementById('otAnswerInput');
    inp.value = lastEval ? lastEval.userOut : draftOut;
    inp.addEventListener('input', () => { draftOut = inp.value; });

    document.getElementById('otCheckBtn').addEventListener('click', () => {
      const userOut = inp.value;
      draftOut = userOut;
      const ok = normalizeOutput(userOut) === normalizeOutput(ex.expectedOutput);
      lastEval = { ok, userOut };
      if (ok) revealed = true;
      window.OOP2Progress.recordOutputTracing(ex.id, ok, userOut, ex.title.en);
      window.OOP2Nav.showToast(ok ? 'Exact output matched!' : 'Not quite — compare carefully or check the trace.', ok ? 'success' : 'error');
      renderSidebar();
      renderWorkspace();
    });

    document.getElementById('otHintBtn').addEventListener('click', () => {
      showHint = !showHint;
      renderWorkspace();
    });

    document.getElementById('otRevealBtn').addEventListener('click', () => {
      revealed = !revealed;
      renderWorkspace();
    });

    document.getElementById('otRetryBtn').addEventListener('click', () => {
      lastEval = null;
      draftOut = '';
      revealed = false;
      showHint = false;
      renderWorkspace();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.OOP2Nav.init('navOutput', '12 Verified Output Tracing Drills · Step-by-Step Traces');
    const params = new URLSearchParams(window.location.search);
    if (params.get('id')) currentId = params.get('id');

    document.getElementById('otWeekFilter').addEventListener('change', (e) => { weekFilter = e.target.value; renderSidebar(); renderWorkspace(); });
    document.getElementById('otDiffFilter').addEventListener('change', (e) => { diffFilter = e.target.value; renderSidebar(); renderWorkspace(); });

    renderSidebar();
    renderWorkspace();
    window.addEventListener('oop2:lang-changed', () => { renderSidebar(); renderWorkspace(); });
  });
})();
