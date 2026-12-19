/* ============================================================
   OOP2 C# — Mixed Mock Examination System (pages/mock-exam.html)
   Combines ALL 4 Categories: MCQ + Code Writing + Output Tracing + Error Tracing
   Countdown timer, question palette, mark for review, auto-scoring +
   honest self-evaluation rubric for open-ended C# code, and Results Dashboard.
   ============================================================ */

(function () {
  let phase = 'setup'; // 'setup' | 'running' | 'review-code' | 'results'
  let durationMin = 20;
  let totalCount = 12;
  let items = [];
  let currentIdx = 0;
  let answers = {};      // { idx: value }
  let flagged = new Set();
  let codeRubric = {};   // { idx: 0 | 0.5 | 1 }
  let remainingSec = 0;
  let startedSec = 0;
  let timerHandle = null;
  let lastResultObj = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalizeOut(s) {
    return String(s || '').replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').trim();
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function buildExamItems(count) {
    const mcqs = shuffle(window.MCQ_DATA || []);
    const outs = shuffle(window.OUTPUT_TRACING_DATA || []);
    const errs = shuffle(window.ERROR_TRACING_DATA || []);
    const codes = shuffle(window.CODE_WRITING_DATA || []);

    // Balanced distribution across all 4 categories
    const nCode = 2;
    const nOut = count >= 16 ? 4 : 3;
    const nErr = count >= 16 ? 4 : 3;
    const nMcq = Math.max(4, count - nCode - nOut - nErr);

    const list = [
      ...mcqs.slice(0, nMcq).map((q) => ({ type: 'mcq', data: q })),
      ...outs.slice(0, nOut).map((o) => ({ type: 'output', data: o })),
      ...errs.slice(0, nErr).map((e) => ({ type: 'error', data: e })),
      ...codes.slice(0, nCode).map((c) => ({ type: 'code', data: c }))
    ];
    return list;
  }

  function startExam() {
    items = buildExamItems(totalCount);
    currentIdx = 0;
    answers = {};
    flagged = new Set();
    codeRubric = {};
    startedSec = durationMin * 60;
    remainingSec = startedSec;
    phase = 'running';

    stopTimer();
    timerHandle = setInterval(() => {
      remainingSec--;
      const el = document.getElementById('examTimerDisplay');
      if (el) {
        el.textContent = formatTime(Math.max(0, remainingSec));
        el.classList.toggle('warning', remainingSec <= 120);
      }
      if (remainingSec <= 0) {
        stopTimer();
        window.OOP2Nav.showToast('Time is up! Submitting your mock exam.', 'info');
        proceedToGrading();
      }
    }, 1000);

    render();
  }

  function isAnswered(idx) {
    const val = answers[idx];
    if (val === undefined || val === null) return false;
    if (typeof val === 'string') return val.trim().length > 0;
    return true;
  }

  function proceedToGrading() {
    stopTimer();
    const hasCode = items.some((it) => it.type === 'code');
    if (hasCode) {
      items.forEach((it, idx) => {
        if (it.type === 'code' && codeRubric[idx] === undefined) {
          codeRubric[idx] = isAnswered(idx) ? 0.5 : 0;
        }
      });
      phase = 'review-code';
      render();
    } else {
      finalizeResults();
    }
  }

  function computeResults() {
    const breakdown = {
      mcq: { earned: 0, total: 0 },
      output: { earned: 0, total: 0 },
      error: { earned: 0, total: 0 },
      code: { earned: 0, total: 0 }
    };
    const weakMap = {};

    items.forEach((it, idx) => {
      breakdown[it.type].total++;
      let earned = 0;
      if (it.type === 'mcq') {
        if (answers[idx] === it.data.correctIndex) earned = 1;
        else weakMap[it.data.topic] = (weakMap[it.data.topic] || 0) + 1;
      } else if (it.type === 'output') {
        if (normalizeOut(answers[idx]) === normalizeOut(it.data.expectedOutput)) earned = 1;
        else weakMap[it.data.topic] = (weakMap[it.data.topic] || 0) + 1;
      } else if (it.type === 'error') {
        if (Number(answers[idx]) === it.data.bugLine) earned = 1;
        else weakMap[it.data.category + ' (' + it.data.week + ')'] = (weakMap[it.data.category + ' (' + it.data.week + ')'] || 0) + 1;
      } else if (it.type === 'code') {
        earned = Number(codeRubric[idx] || 0);
        if (earned < 1) weakMap[it.data.topic] = (weakMap[it.data.topic] || 0) + 1;
      }
      breakdown[it.type].earned += earned;
    });

    const totalEarned = breakdown.mcq.earned + breakdown.output.earned + breakdown.error.earned + breakdown.code.earned;
    const maxScore = items.length;
    const pct = maxScore ? Math.round((totalEarned / maxScore) * 100) : 0;
    const weakTopics = Object.entries(weakMap).sort((a, b) => b[1] - a[1]);

    return {
      date: new Date().toISOString(),
      score: Number(totalEarned.toFixed(1)),
      maxScore,
      pct,
      durationUsedSec: Math.max(1, startedSec - remainingSec),
      breakdown,
      weakTopics
    };
  }

  function finalizeResults() {
    const res = computeResults();
    window.OOP2Progress.recordMockExam({
      date: res.date,
      score: res.score,
      maxScore: res.maxScore,
      pct: res.pct,
      durationUsedSec: res.durationUsedSec,
      breakdown: res.breakdown
    });
    phase = 'results';
    render(res);
  }

  function renderSetup(root) {
    const history = window.OOP2Progress.getState().mockExams || [];
    const histHtml = history.length ? `
      <div class="card" style="margin-top:20px;">
        <div class="card-header">
          <div class="card-title">Recent Mock Exam History</div>
          <span class="badge badge-blue">${history.length} attempt${history.length > 1 ? 's' : ''}</span>
        </div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>Date</th><th>Score</th><th>Accuracy</th><th>Time Used</th></tr></thead>
            <tbody>
              ${history.slice(0, 6).map((h) => `
                <tr>
                  <td>${new Date(h.date).toLocaleString()}</td>
                  <td><strong>${h.score} / ${h.maxScore}</strong></td>
                  <td><span class="badge ${h.pct >= 75 ? 'badge-emerald' : h.pct >= 50 ? 'badge-amber' : 'badge-rose'}">${h.pct}%</span></td>
                  <td>${formatTime(h.durationUsedSec || 0)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    ` : '';

    root.innerHTML = `
      <div class="card" style="max-width:860px;margin:0 auto;">
        <div class="card-header">
          <div>
            <span class="badge badge-violet" style="margin-bottom:8px;">Full 4-Category Quiz Simulation</span>
            <h1 style="font-size:1.55rem;">OOP2 C# Mixed Mock Examination</h1>
            <p style="color:var(--text-secondary);font-size:0.92rem;margin-top:4px;">
              Simulates your university quiz by combining MCQ, Output Tracing, Error Tracing, and C# Code Writing under a real countdown timer.
            </p>
          </div>
        </div>

        <div class="revision-grid" style="margin:18px 0;">
          <div class="lang-box">
            <div class="lang-box-label">Exam Duration</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
              ${[15, 20, 30, 40].map((m) => `
                <button type="button" class="pill ${durationMin === m ? 'active' : ''}" data-dur="${m}">${m} min</button>
              `).join('')}
            </div>
          </div>
          <div class="lang-box">
            <div class="lang-box-label">Question Count</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
              ${[12, 16, 20].map((c) => `
                <button type="button" class="pill ${totalCount === c ? 'active' : ''}" data-cnt="${c}">${c} Questions</button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="callout" style="margin-bottom:18px;">
          <div class="callout-title">Balanced Exam Composition</div>
          <div>
            Includes <strong>MCQ</strong> (auto-graded), <strong>Output Tracing</strong> (auto-graded), <strong>Error Tracing</strong> (auto-graded clickable line), and <strong>C# Code Writing</strong> (honest self-evaluation rubric against verified solution after timer ends).
          </div>
        </div>

        <button type="button" class="btn btn-gradient btn-lg" id="startMockExamBtn" style="width:100%;">
          ⏱ Start Timed Mock Exam (${totalCount} Questions · ${durationMin} min)
        </button>
      </div>
      ${histHtml}
    `;

    root.querySelectorAll('[data-dur]').forEach((b) => {
      b.addEventListener('click', () => { durationMin = Number(b.dataset.dur); render(); });
    });
    root.querySelectorAll('[data-cnt]').forEach((b) => {
      b.addEventListener('click', () => { totalCount = Number(b.dataset.cnt); render(); });
    });
    document.getElementById('startMockExamBtn').addEventListener('click', startExam);
  }

  function renderRunning(root) {
    const it = items[currentIdx];
    const bi = window.OOP2Lang.bi;
    const answeredCount = items.filter((_, i) => isAnswered(i)).length;

    let bodyHtml = '';
    if (it.type === 'mcq') {
      const q = it.data;
      bodyHtml = `
        <span class="badge badge-violet" style="margin-bottom:10px;">MCQ · ${q.week} · ${q.difficulty}</span>
        <h2 style="font-size:1.12rem;margin-bottom:12px;">${window.OOP2Code.escapeHtml(bi(q.question))}</h2>
        <div class="mcq-options-grid">
          ${q.options.map((opt, idx) => `
            <button type="button" class="mcq-option-btn ${answers[currentIdx] === idx ? 'selected' : ''}" data-exam-mcq="${idx}">
              <span class="mcq-option-letter">${String.fromCharCode(65 + idx)}</span>
              <span>${window.OOP2Code.escapeHtml(opt)}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else if (it.type === 'output') {
      const o = it.data;
      bodyHtml = `
        <span class="badge badge-emerald" style="margin-bottom:10px;">Output Tracing · ${o.week} · ${o.difficulty}</span>
        <h2 style="font-size:1.12rem;margin-bottom:12px;">${window.OOP2Code.escapeHtml(bi(o.title))}</h2>
        ${window.OOP2Code.renderCodeWindow(o.code, o.id + '.cs', { hideCopy: true })}
        <label style="display:block;font-weight:700;font-size:0.86rem;margin:14px 0 6px;">Write exact expected console output:</label>
        <textarea id="examOutputInput" class="trace-textarea" placeholder="Exact console output..." spellcheck="false"></textarea>
      `;
    } else if (it.type === 'error') {
      const e = it.data;
      bodyHtml = `
        <span class="badge badge-rose" style="margin-bottom:10px;">Error Tracing · ${e.week} · ${e.category}</span>
        <h2 style="font-size:1.12rem;margin-bottom:8px;">${window.OOP2Code.escapeHtml(bi(e.title))}</h2>
        <p style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:12px;">
          Click the exact line containing the error. ${answers[currentIdx] ? `<strong>Selected: Line ${answers[currentIdx]}</strong>` : ''}
        </p>
        <div id="examErrorCodeBox">
          ${window.OOP2Code.renderCodeWindow(e.code, e.id + '.cs', { clickableLines: true, hideCopy: true })}
        </div>
      `;
    } else if (it.type === 'code') {
      const c = it.data;
      bodyHtml = `
        <span class="badge badge-cyan" style="margin-bottom:10px;">C# Code Writing · ${c.week} · ${c.difficulty}</span>
        <h2 style="font-size:1.12rem;margin-bottom:8px;">${window.OOP2Code.escapeHtml(bi(c.title))}</h2>
        <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:10px;">${window.OOP2Code.escapeHtml(bi(c.statement))}</p>
        <ul class="styled-list" style="margin-bottom:12px;">
          ${c.requirements.map((r) => `<li>${window.OOP2Code.escapeHtml(r)}</li>`).join('')}
        </ul>
        <textarea id="examCodeInput" class="trace-textarea" style="min-height:210px;color:#f1f5f9;" spellcheck="false" placeholder="Write your C# code here..."></textarea>
      `;
    }

    const paletteHtml = items.map((item, idx) => {
      const cls = [
        'palette-btn',
        idx === currentIdx ? 'current' : '',
        flagged.has(idx) ? 'flagged' : (isAnswered(idx) ? 'answered' : '')
      ].filter(Boolean).join(' ');
      return `<button type="button" class="${cls}" data-jump="${idx}">${idx + 1}</button>`;
    }).join('');

    root.innerHTML = `
      <div class="exam-topbar">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <strong>Question ${currentIdx + 1} / ${items.length}</strong>
          <span class="badge badge-neutral">Answered: ${answeredCount}/${items.length}</span>
          <span class="badge badge-amber">Flagged: ${flagged.size}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="exam-timer ${remainingSec <= 120 ? 'warning' : ''}" id="examTimerDisplay">${formatTime(remainingSec)}</div>
          <button type="button" class="btn btn-danger btn-sm" id="finishExamBtn">Submit Exam</button>
        </div>
      </div>

      <div class="exam-layout">
        <div class="card">
          ${bodyHtml}
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:20px;padding-top:16px;border-top:1px solid var(--border-subtle);">
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-secondary" id="examPrevBtn" ${currentIdx === 0 ? 'disabled' : ''}>← Previous</button>
              <button type="button" class="btn btn-secondary" id="examNextBtn" ${currentIdx >= items.length - 1 ? 'disabled' : ''}>Next →</button>
            </div>
            <button type="button" class="btn ${flagged.has(currentIdx) ? 'btn-primary' : 'btn-secondary'}" id="examFlagBtn">
              ${flagged.has(currentIdx) ? '⚑ Marked for Review' : '⚐ Mark for Review'}
            </button>
          </div>
        </div>

        <div class="card">
          <div class="card-title" style="font-size:0.95rem;">Question Palette</div>
          <div style="font-size:0.75rem;color:var(--text-muted);margin-top:4px;">Green = Answered · Amber = Flagged</div>
          <div class="palette-grid">${paletteHtml}</div>
          <button type="button" class="btn btn-primary" id="paletteSubmitBtn" style="width:100%;margin-top:16px;">
            Finish & Grade Exam
          </button>
        </div>
      </div>
    `;

    // Bind current item inputs
    if (it.type === 'mcq') {
      root.querySelectorAll('[data-exam-mcq]').forEach((btn) => {
        btn.addEventListener('click', () => {
          answers[currentIdx] = Number(btn.dataset.examMcq);
          render();
        });
      });
    } else if (it.type === 'output') {
      const ta = document.getElementById('examOutputInput');
      ta.value = answers[currentIdx] || '';
      ta.addEventListener('input', () => { answers[currentIdx] = ta.value; });
    } else if (it.type === 'error') {
      const box = document.getElementById('examErrorCodeBox');
      box.querySelectorAll('.clickable-code-line').forEach((row) => {
        const ln = Number(row.dataset.line);
        if (ln === answers[currentIdx]) row.classList.add('selected-bug');
        row.addEventListener('click', () => {
          answers[currentIdx] = ln;
          render();
        });
      });
    } else if (it.type === 'code') {
      const ta = document.getElementById('examCodeInput');
      ta.value = answers[currentIdx] !== undefined ? answers[currentIdx] : it.data.starterCode;
      if (answers[currentIdx] === undefined) answers[currentIdx] = ta.value;
      ta.addEventListener('input', () => { answers[currentIdx] = ta.value; });
    }

    document.getElementById('examPrevBtn').addEventListener('click', () => { if (currentIdx > 0) { currentIdx--; render(); } });
    document.getElementById('examNextBtn').addEventListener('click', () => { if (currentIdx < items.length - 1) { currentIdx++; render(); } });
    document.getElementById('examFlagBtn').addEventListener('click', () => {
      if (flagged.has(currentIdx)) flagged.delete(currentIdx); else flagged.add(currentIdx);
      render();
    });
    root.querySelectorAll('[data-jump]').forEach((b) => {
      b.addEventListener('click', () => { currentIdx = Number(b.dataset.jump); render(); });
    });

    const openConfirm = () => {
      const modal = document.getElementById('examSubmitModal');
      if (modal) {
        document.getElementById('examSubmitSummaryText').textContent =
          `You have answered ${answeredCount} of ${items.length} questions (${flagged.size} marked for review). Submit now?`;
        modal.classList.add('open');
      } else {
        proceedToGrading();
      }
    };
    document.getElementById('finishExamBtn').addEventListener('click', openConfirm);
    document.getElementById('paletteSubmitBtn').addEventListener('click', openConfirm);
  }

  function renderCodeRubric(root) {
    const codeItems = items.map((it, idx) => ({ it, idx })).filter((x) => x.it.type === 'code');
    const bi = window.OOP2Lang.bi;

    root.innerHTML = `
      <div class="card" style="max-width:960px;margin:0 auto;">
        <div class="card-header">
          <div>
            <span class="badge badge-cyan" style="margin-bottom:6px;">Honest Self-Evaluation Step</span>
            <h2 style="font-size:1.35rem;">Grade Your C# Code Writing Answers Against Verified Solutions</h2>
            <p style="color:var(--text-secondary);font-size:0.88rem;margin-top:4px;">
              Objective questions (MCQ, Output Tracing, Error Tracing) are already auto-graded. Compare your written C# code below and select an honest rubric score.
            </p>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:20px;margin-top:16px;">
          ${codeItems.map(({ it, idx }) => `
            <div class="lang-box">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                <strong>Q${idx + 1}: ${window.OOP2Code.escapeHtml(bi(it.data.title))}</strong>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="pill ${codeRubric[idx] === 0 ? 'active' : ''}" data-rubric="${idx}:0">0% (Not solved)</button>
                  <button type="button" class="pill ${codeRubric[idx] === 0.5 ? 'active' : ''}" data-rubric="${idx}:0.5">50% (Partial)</button>
                  <button type="button" class="pill ${codeRubric[idx] === 1 ? 'active' : ''}" data-rubric="${idx}:1">100% (Correct)</button>
                </div>
              </div>
              <div class="bilingual-grid">
                <div>
                  <div class="lang-box-label">Your Submitted Code</div>
                  ${window.OOP2Code.renderCodeWindow(answers[idx] || '// (No code written)', 'YourCode.cs', { hideCopy: true })}
                </div>
                <div>
                  <div class="lang-box-label">Verified C# Solution</div>
                  ${window.OOP2Code.renderCodeWindow(it.data.solution, 'Solution.cs')}
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <button type="button" class="btn btn-gradient btn-lg" id="finalizeExamBtn" style="width:100%;margin-top:20px;">
          View Complete Results Dashboard →
        </button>
      </div>
    `;

    root.querySelectorAll('[data-rubric]').forEach((b) => {
      b.addEventListener('click', () => {
        const [idxStr, scoreStr] = b.dataset.rubric.split(':');
        codeRubric[Number(idxStr)] = Number(scoreStr);
        render();
      });
    });

    document.getElementById('finalizeExamBtn').addEventListener('click', finalizeResults);
  }

  function renderResults(root, res) {
    const r = res || computeResults();
    const bd = r.breakdown;
    const catPct = (c) => c.total ? Math.round((c.earned / c.total) * 100) : 0;

    root.innerHTML = `
      <div class="card" style="margin-bottom:20px;">
        <div class="card-header" style="flex-wrap:wrap;">
          <div>
            <span class="badge ${r.pct >= 75 ? 'badge-emerald' : r.pct >= 50 ? 'badge-amber' : 'badge-rose'}" style="margin-bottom:8px;">
              ${r.pct >= 80 ? 'Exam Ready!' : r.pct >= 60 ? 'Solid Progress — Review Weak Spots' : 'Focused Revision Recommended'}
            </span>
            <h1 style="font-size:1.75rem;">Mock Exam Score: ${r.score} / ${r.maxScore} (${r.pct}%)</h1>
            <p style="color:var(--text-secondary);font-size:0.9rem;">Time Used: ${formatTime(r.durationUsedSec)} · Saved to your Dashboard analytics</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="retakeExamBtn">Take Another Mock Exam</button>
            <a href="revision.html" class="btn btn-secondary">Open Revision Center →</a>
          </div>
        </div>

        <div class="analytics-grid" style="margin:18px 0 0;">
          <div class="stat-card">
            <div class="stat-label">MCQ</div>
            <div class="stat-value" style="color:var(--accent-violet);">${bd.mcq.earned}/${bd.mcq.total}</div>
            <div class="stat-foot">${catPct(bd.mcq)}% accuracy</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Output Tracing</div>
            <div class="stat-value" style="color:var(--accent-emerald);">${bd.output.earned}/${bd.output.total}</div>
            <div class="stat-foot">${catPct(bd.output)}% accuracy</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Error Tracing</div>
            <div class="stat-value" style="color:var(--accent-rose);">${bd.error.earned}/${bd.error.total}</div>
            <div class="stat-foot">${catPct(bd.error)}% accuracy</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Code Writing (Rubric)</div>
            <div class="stat-value" style="color:var(--accent-cyan);">${bd.code.earned}/${bd.code.total}</div>
            <div class="stat-foot">${catPct(bd.code)}% self-verified</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">Weak Topics & Recommended Revision</div>
        </div>
        ${r.weakTopics.length ? `
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${r.weakTopics.map(([topic, cnt]) => `
              <div class="weak-topic-item">
                <strong>${window.OOP2Code.escapeHtml(topic)}</strong>
                <span class="badge badge-rose">${cnt} missed</span>
              </div>
            `).join('')}
          </div>
        ` : '<div class="callout emerald">Zero weak spots detected on this mock exam! Great job!</div>'}
      </div>
    `;

    document.getElementById('retakeExamBtn').addEventListener('click', () => {
      phase = 'setup';
      render();
    });
  }

  function render(resultObj) {
    const root = document.getElementById('mockExamRoot');
    if (!root) return;
    if (phase === 'setup') renderSetup(root);
    else if (phase === 'running') renderRunning(root);
    else if (phase === 'review-code') renderCodeRubric(root);
    else {
      if (resultObj) lastResultObj = resultObj;
      renderResults(root, lastResultObj);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.OOP2Nav.init('navMock', 'Timed 4-Category Quiz Simulation & Results Dashboard');

    const modal = document.getElementById('examSubmitModal');
    if (modal) {
      document.getElementById('cancelExamSubmitBtn').addEventListener('click', () => modal.classList.remove('open'));
      document.getElementById('closeExamSubmitBtn').addEventListener('click', () => modal.classList.remove('open'));
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
      document.getElementById('confirmExamSubmitBtn').addEventListener('click', () => {
        modal.classList.remove('open');
        proceedToGrading();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') modal.classList.remove('open');
      });
    }

    window.addEventListener('beforeunload', (e) => {
      if (phase === 'running') {
        e.preventDefault();
        e.returnValue = '';
      }
    });

    render();
    window.addEventListener('oop2:lang-changed', () => render());
  });
})();
