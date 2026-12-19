/* ============================================================
   OOP2 C# — Code Writing Lab Controller (pages/code-writing.html)
   IDE Editor, Progressive Hints, Honest Manual Validation Mode,
   and Optional Judge0 CE Cloud Compiler Integration (No hardcoded keys).
   ============================================================ */

(function () {
  let currentId = null;
  let hintLevel = 0;
  let solutionVisible = false;
  let weekFilter = 'ALL';
  let diffFilter = 'ALL';

  function getFiltered() {
    return (window.CODE_WRITING_DATA || []).filter((ex) => {
      if (weekFilter !== 'ALL' && ex.week !== weekFilter) return false;
      if (diffFilter !== 'ALL' && ex.difficulty !== diffFilter) return false;
      return true;
    });
  }

  function updateGutter() {
    const ta = document.getElementById('codeEditorArea');
    const gutter = document.getElementById('codeGutter');
    if (!ta || !gutter) return;
    const lines = ta.value.split('\n').length;
    gutter.innerHTML = Array.from({ length: Math.max(lines, 12) }, (_, i) => i + 1).join('<br>');
  }

  function renderSidebarList() {
    const listEl = document.getElementById('cwSidebarList');
    if (!listEl) return;
    const state = window.OOP2Progress.getState();
    const bi = window.OOP2Lang.bi;
    const items = getFiltered();

    if (!items.length) {
      listEl.innerHTML = '<div class="empty-state" style="padding:16px;">No exercises match filter.</div>';
      return;
    }

    if (!items.some((x) => x.id === currentId)) {
      currentId = items[0].id;
    }

    listEl.innerHTML = items.map((ex) => {
      const done = state.codeWriting.completed.includes(ex.id);
      return `
        <button type="button" class="exercise-item-btn ${ex.id === currentId ? 'active' : ''}" data-cw-id="${ex.id}">
          <span class="exercise-item-title">${done ? '✓ ' : ''}${window.OOP2Code.escapeHtml(bi(ex.title))}</span>
          <span class="exercise-item-meta">
            <span>${ex.week}</span>
            <span>${ex.difficulty}</span>
          </span>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll('.exercise-item-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentId = btn.dataset.cwId;
        hintLevel = 0;
        solutionVisible = false;
        renderSidebarList();
        renderWorkspace();
      });
    });
  }

  async function runCodeAction(ex) {
    const ta = document.getElementById('codeEditorArea');
    const outPane = document.getElementById('ideOutputText');
    const errPane = document.getElementById('ideErrorText');
    const code = ta.value;
    window.OOP2Progress.saveCodeDraft(ex.id, code);

    const cfg = window.OOP2Progress.getState().judge0 || {};
    const hasJudge0 = Boolean(cfg.endpoint && cfg.apiKey);

    if (hasJudge0) {
      outPane.textContent = 'Submitting C# code to Judge0 CE...';
      errPane.textContent = '';
      try {
        const url = cfg.endpoint.replace(/\/$/, '') + '/submissions?base64_encoded=false&wait=true';
        const host = new URL(cfg.endpoint).hostname;
        const resp = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-RapidAPI-Key': cfg.apiKey,
            'X-RapidAPI-Host': host
          },
          body: JSON.stringify({ source_code: code, language_id: 51 })
        });
        const data = await resp.json();
        outPane.textContent = data.stdout || '(No stdout returned)';
        errPane.textContent = data.compile_output || data.stderr || (data.status ? 'Status: ' + data.status.description : 'Done');
        return;
      } catch (err) {
        errPane.textContent = 'Judge0 request failed (' + err.message + '). Falling back to Honest Manual Validation Mode.';
      }
    }

    // Honest Manual Validation Mode (explicitly does NOT pretend JS compiles C#)
    const missing = (ex.requiredKeywords || []).filter((kw) => !code.includes(kw));
    const openBraces = (code.match(/\{/g) || []).length;
    const closeBraces = (code.match(/\}/g) || []).length;
    const issues = [];
    if (!code.trim()) issues.push('Editor is empty.');
    if (openBraces !== closeBraces) issues.push(`Unbalanced curly braces: { = ${openBraces}, } = ${closeBraces}`);
    if (missing.length) issues.push('Missing expected C# constructs: ' + missing.join(', '));

    outPane.textContent =
      '[HONEST MANUAL VALIDATION MODE — Browser JS does not natively compile C#]\n' +
      `Expected Behavior: ${ex.expectedBehavior}\n` +
      `Required Constructs Matched: ${ex.requiredKeywords.length - missing.length}/${ex.requiredKeywords.length}\n` +
      'To execute real C# (.NET/Mono), configure your Judge0 CE key in "Compiler Settings".';

    if (issues.length) {
      errPane.style.color = '#fb7185';
      errPane.textContent = issues.join('\n');
    } else {
      errPane.style.color = '#34d399';
      errPane.textContent = '✓ Static checklist passed (braces balanced & all key C# constructs present). Compare with Solution & click "Mark Completed" when verified!';
    }
  }

  function renderWorkspace() {
    const ws = document.getElementById('cwWorkspace');
    if (!ws) return;
    const ex = (window.CODE_WRITING_DATA || []).find((x) => x.id === currentId);
    if (!ex) return;

    const state = window.OOP2Progress.getState();
    const savedCode = state.codeWriting.drafts[ex.id] !== undefined ? state.codeWriting.drafts[ex.id] : ex.starterCode;
    const isDone = state.codeWriting.completed.includes(ex.id);
    const hasJudge0 = Boolean(state.judge0 && state.judge0.endpoint && state.judge0.apiKey);
    const bi = window.OOP2Lang.bi;
    const t = window.OOP2Lang.t;

    const hintsHtml = hintLevel > 0 ? `
      <div class="callout amber" style="margin-top:12px;">
        <div class="callout-title">💡 Hint ${hintLevel} / ${ex.hints.length}</div>
        <ul class="styled-list">${ex.hints.slice(0, hintLevel).map((h) => `<li>${window.OOP2Code.escapeHtml(h)}</li>`).join('')}</ul>
      </div>
    ` : '';

    const solHtml = solutionVisible ? `
      <div class="card" style="margin-top:18px;">
        <div class="card-header">
          <div class="card-title">Complete Verified C# Solution</div>
          <span class="badge badge-emerald">Line-by-Line EN & বাংলা</span>
        </div>
        ${window.OOP2Code.renderCodeWindow(ex.solution, ex.id + '_Solution.cs')}
        <div class="line-walkthrough-list">
          ${(ex.walkthrough || []).map((w) => `
            <div class="walkthrough-row">
              <div class="walkthrough-code">${window.OOP2Code.escapeHtml(w.line)}</div>
              <div>
                <div style="margin-bottom:4px;"><strong>EN:</strong> ${window.OOP2Code.escapeHtml(w.en)}</div>
                <div style="color:var(--text-secondary);"><strong>বাংলা:</strong> ${window.OOP2Code.escapeHtml(w.bn)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    ws.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header" style="flex-wrap:wrap;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <span class="badge badge-cyan">${ex.week}</span>
            <span class="badge badge-neutral">${window.OOP2Code.escapeHtml(ex.topic)}</span>
            <span class="badge ${ex.difficulty === 'Beginner' ? 'badge-emerald' : ex.difficulty === 'Intermediate' ? 'badge-amber' : 'badge-rose'}">${ex.difficulty}</span>
            ${isDone ? '<span class="badge badge-emerald">✓ Completed</span>' : ''}
          </div>
          <a href="learn.html?topic=${encodeURIComponent(ex.relatedLesson)}" class="btn btn-secondary btn-sm">Review Lesson →</a>
        </div>

        <h2 style="font-size:1.22rem;margin-bottom:10px;">${window.OOP2Code.escapeHtml(bi(ex.title))}</h2>

        <div class="bilingual-grid" style="margin-bottom:14px;">
          <div class="lang-box">
            <div class="lang-box-label">English Problem Statement</div>
            <p style="font-size:0.9rem;">${window.OOP2Code.formatInlineCode(ex.statement.en)}</p>
          </div>
          <div class="lang-box bn">
            <div class="lang-box-label">বাংলায় সমস্যা বিবরণ</div>
            <p style="font-size:0.9rem;">${window.OOP2Code.formatInlineCode(ex.statement.bn)}</p>
          </div>
        </div>

        <div style="margin-bottom:10px;">
          <strong style="font-size:0.86rem;">Requirements:</strong>
          <ul class="styled-list" style="margin-top:6px;">
            ${ex.requirements.map((r) => `<li>${window.OOP2Code.formatInlineCode(r)}</li>`).join('')}
          </ul>
        </div>
        <div style="font-size:0.86rem;color:var(--accent-emerald);"><strong>Expected Behavior:</strong> ${window.OOP2Code.escapeHtml(ex.expectedBehavior)}</div>
      </div>

      <!-- IDE Code Editor -->
      <div class="ide-shell">
        <div class="ide-toolbar">
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="code-dots"><span class="code-dot r"></span><span class="code-dot y"></span><span class="code-dot g"></span></div>
            <span class="code-lang-label">${ex.id}.cs</span>
            <span class="badge ${hasJudge0 ? 'badge-emerald' : 'badge-amber'}">
              ${hasJudge0 ? 'Judge0 CE Connected' : 'Honest Manual Validation Mode'}
            </span>
          </div>
          <div class="ide-toolbar-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="cwCopyBtn">${t('copyCode')}</button>
            <button type="button" class="btn btn-secondary btn-sm" id="cwResetBtn">${t('resetCode')}</button>
            <button type="button" class="btn btn-secondary btn-sm" id="cwClearBtn">${t('clearEditor')}</button>
            <button type="button" class="btn btn-secondary btn-sm" id="cwCompilerCfgBtn">⚙ Compiler Settings</button>
            <button type="button" class="btn btn-primary btn-sm" id="cwRunBtn">▶ ${t('runCode')}</button>
          </div>
        </div>

        <div class="ide-editor-body">
          <div class="ide-gutter" id="codeGutter"></div>
          <textarea id="codeEditorArea" class="ide-textarea" spellcheck="false" aria-label="C# Code Editor"></textarea>
        </div>

        <div class="ide-console-grid">
          <div class="ide-console-pane">
            <div class="ide-pane-title">Output / Validation Panel</div>
            <pre id="ideOutputText" style="white-space:pre-wrap;color:#cbd5e1;">Click "Run / Validate" to check your C# solution.</pre>
          </div>
          <div class="ide-console-pane">
            <div class="ide-pane-title">Diagnostics / Errors</div>
            <pre id="ideErrorText" style="white-space:pre-wrap;color:#94a3b8;">Ready.</pre>
          </div>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:14px;">
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn-secondary" id="cwHintBtn" ${hintLevel >= ex.hints.length ? 'disabled' : ''}>
            💡 ${t('hint')} (${hintLevel}/${ex.hints.length})
          </button>
          <button type="button" class="btn btn-secondary" id="cwRevealBtn">
            ${solutionVisible ? 'Hide Solution' : t('revealSolution')}
          </button>
        </div>
        <button type="button" class="btn btn-success" id="cwCompleteBtn">
          ${isDone ? '✓ Marked Completed' : 'Mark Exercise Completed'}
        </button>
      </div>

      ${hintsHtml}
      ${solHtml}
    `;

    const ta = document.getElementById('codeEditorArea');
    ta.value = savedCode;
    updateGutter();

    ta.addEventListener('input', () => {
      updateGutter();
      window.OOP2Progress.saveCodeDraft(ex.id, ta.value);
    });
    ta.addEventListener('scroll', () => {
      document.getElementById('codeGutter').scrollTop = ta.scrollTop;
    });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = ta.selectionStart;
        const end = ta.selectionEnd;
        ta.value = ta.value.substring(0, start) + '    ' + ta.value.substring(end);
        ta.selectionStart = ta.selectionEnd = start + 4;
        updateGutter();
        window.OOP2Progress.saveCodeDraft(ex.id, ta.value);
      }
    });

    document.getElementById('cwCopyBtn').addEventListener('click', () => {
      const done = () => window.OOP2Nav.showToast('Code copied to clipboard!', 'success');
      const fallback = () => {
        ta.select();
        try {
          if (document.execCommand('copy')) done();
          else window.OOP2Nav.showToast('Could not copy automatically. Please copy manually.', 'error');
        } catch (e) {
          window.OOP2Nav.showToast('Could not copy automatically. Please copy manually.', 'error');
        }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ta.value).then(done).catch(fallback);
      } else {
        fallback();
      }
    });
    document.getElementById('cwResetBtn').addEventListener('click', () => {
      ta.value = ex.starterCode;
      updateGutter();
      window.OOP2Progress.saveCodeDraft(ex.id, ta.value);
    });
    document.getElementById('cwClearBtn').addEventListener('click', () => {
      ta.value = '';
      updateGutter();
      window.OOP2Progress.saveCodeDraft(ex.id, '');
    });
    document.getElementById('cwRunBtn').addEventListener('click', () => runCodeAction(ex));
    document.getElementById('cwHintBtn').addEventListener('click', () => {
      if (hintLevel < ex.hints.length) { hintLevel++; renderWorkspace(); }
    });
    document.getElementById('cwRevealBtn').addEventListener('click', () => {
      solutionVisible = !solutionVisible;
      renderWorkspace();
    });
    document.getElementById('cwCompleteBtn').addEventListener('click', () => {
      window.OOP2Progress.markCodeWritingComplete(ex.id, ex.title.en, 100);
      window.OOP2Nav.showToast('Exercise marked completed!', 'success');
      renderSidebarList();
      renderWorkspace();
    });
    document.getElementById('cwCompilerCfgBtn').addEventListener('click', openJudge0Modal);
  }

  function openJudge0Modal() {
    const m = document.getElementById('judge0Modal');
    if (!m) return;
    const cfg = window.OOP2Progress.getState().judge0 || {};
    document.getElementById('judge0EndpointInput').value = cfg.endpoint || '';
    document.getElementById('judge0KeyInput').value = cfg.apiKey || '';
    m.classList.add('open');
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.OOP2Nav.init('navCode', '12 C# Coding Challenges · IDE Editor & Honest Validation');
    const params = new URLSearchParams(window.location.search);
    if (params.get('id')) currentId = params.get('id');

    document.getElementById('cwWeekFilter').addEventListener('change', (e) => { weekFilter = e.target.value; renderSidebarList(); renderWorkspace(); });
    document.getElementById('cwDiffFilter').addEventListener('change', (e) => { diffFilter = e.target.value; renderSidebarList(); renderWorkspace(); });

    const m = document.getElementById('judge0Modal');
    if (m) {
      document.getElementById('closeJudge0Btn').addEventListener('click', () => m.classList.remove('open'));
      m.addEventListener('click', (e) => { if (e.target === m) m.classList.remove('open'); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') m.classList.remove('open'); });
      const form = document.getElementById('judge0Form');
      const saveHandler = (e) => {
        if (e) e.preventDefault();
        window.OOP2Progress.saveJudge0Config(
          document.getElementById('judge0EndpointInput').value,
          document.getElementById('judge0KeyInput').value
        );
        m.classList.remove('open');
        window.OOP2Nav.showToast('Compiler settings saved in localStorage.', 'success');
        renderWorkspace();
      };
      if (form) form.addEventListener('submit', saveHandler);
      else document.getElementById('saveJudge0Btn').addEventListener('click', saveHandler);
    }

    renderSidebarList();
    renderWorkspace();
    window.addEventListener('oop2:lang-changed', () => { renderSidebarList(); renderWorkspace(); });
  });
})();
