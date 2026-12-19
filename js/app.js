/* ============================================================
   OOP2 C# — Main Dashboard Controller (index.html)
   All analytics reflect real localStorage progress.
   ============================================================ */

(function () {
  function formatTimeAgo(iso) {
    const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (diffSec < 60) return 'Just now';
    if (diffSec < 3600) return Math.floor(diffSec / 60) + 'm ago';
    if (diffSec < 86400) return Math.floor(diffSec / 3600) + 'h ago';
    return Math.floor(diffSec / 86400) + 'd ago';
  }

  function renderDashboard() {
    const root = document.getElementById('dashboardRoot');
    if (!root) return;

    const state = window.OOP2Progress.getState();
    const sum = window.OOP2Progress.getSummary();
    const t = window.OOP2Lang.t;
    const bi = window.OOP2Lang.bi;
    const lessons = window.LESSONS_DATA || [];

    const lastLesson = lessons.find((l) => l.id === state.lastLessonId) || lessons[0];
    const nextUnfinished = lessons.find((l) => !state.completedLessons.includes(l.id)) || lessons[0];

    // Compute real weak topics from incorrect MCQs & failed Output/Error tracing
    const weakMap = {};
    (state.mcq.incorrectIds || []).forEach((id) => {
      const q = (window.MCQ_DATA || []).find((m) => m.id === id);
      if (q) weakMap[q.topic] = (weakMap[q.topic] || 0) + 1;
    });
    Object.entries(state.outputTracing.results || {}).forEach(([id, r]) => {
      if (!r.correct) {
        const o = (window.OUTPUT_TRACING_DATA || []).find((x) => x.id === id);
        if (o) weakMap[o.topic] = (weakMap[o.topic] || 0) + 1;
      }
    });
    Object.entries(state.errorTracing.results || {}).forEach(([id, r]) => {
      if (!r.correct) {
        const e = (window.ERROR_TRACING_DATA || []).find((x) => x.id === id);
        if (e) weakMap[e.category + ' (' + e.week + ')'] = (weakMap[e.category + ' (' + e.week + ')'] || 0) + 1;
      }
    });
    const weakTopics = Object.entries(weakMap).sort((a, b) => b[1] - a[1]).slice(0, 5);

    // Group lectures for Roadmap
    const weeks = ['Week 06', 'Week 10-11', 'Week 12', 'Week 13'];
    const weekTitles = {
      'Week 06': { en: 'Abstraction, Nullable, var & dynamic', bn: 'Abstraction, Nullable, var এবং dynamic' },
      'Week 10-11': { en: 'Windows Forms, Controls & Events', bn: 'Windows Forms, কন্ট্রোল ও ইভেন্ট' },
      'Week 12': { en: 'Database Concept, ADO.NET & CRUD', bn: 'ডাটাবেজ কনসেপ্ট, ADO.NET ও CRUD' },
      'Week 13': { en: 'Layered Architecture & Term Project', bn: 'Layered Architecture ও টার্ম প্রজেক্ট' }
    };

    const roadmapHtml = weeks.map((w) => {
      const wLessons = lessons.filter((l) => l.week === w);
      const done = wLessons.filter((l) => state.completedLessons.includes(l.id)).length;
      const pct = wLessons.length ? Math.round((done / wLessons.length) * 100) : 0;
      const firstId = wLessons[0] ? wLessons[0].id : '';
      return `
        <a class="lecture-roadmap-item" href="pages/learn.html?topic=${encodeURIComponent(firstId)}">
          <div style="flex:1;min-width:0;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
              <span class="badge badge-blue">${w}</span>
              <strong style="font-size:0.92rem;">${bi(weekTitles[w])}</strong>
            </div>
            <div class="progress-track" style="height:6px;margin-top:6px;">
              <div class="progress-fill ${pct === 100 ? 'emerald' : ''}" style="width:${pct}%"></div>
            </div>
          </div>
          <div style="text-align:right;flex-shrink:0;">
            <div style="font-weight:700;font-size:0.88rem;">${done}/${wLessons.length}</div>
            <div style="font-size:0.72rem;color:var(--text-muted);">${pct}%</div>
          </div>
        </a>
      `;
    }).join('');

    const activityHtml = (state.activity || []).length
      ? state.activity.slice(0, 6).map((a) => {
          const color = a.type === 'lesson' ? 'var(--accent-blue)'
            : a.type === 'mcq' ? 'var(--accent-violet)'
            : a.type === 'code' ? 'var(--accent-cyan)'
            : a.type === 'output' ? 'var(--accent-emerald)'
            : a.type === 'error' ? 'var(--accent-rose)'
            : 'var(--accent-amber)';
          return `
            <div class="activity-item">
              <span class="activity-dot" style="background:${color};"></span>
              <div style="min-width:0;">
                <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${window.OOP2Code.escapeHtml(a.title)}</div>
                <div style="font-size:0.75rem;color:var(--text-muted);">${window.OOP2Code.escapeHtml(a.detail)}</div>
              </div>
              <span class="activity-time">${formatTimeAgo(a.timestamp)}</span>
            </div>
          `;
        }).join('')
      : `<div class="empty-state" style="padding:22px 12px;font-size:0.86rem;">${t('noActivityYet')}</div>`;

    const weakHtml = weakTopics.length
      ? weakTopics.map(([topic, count]) => `
          <div class="weak-topic-item">
            <span style="font-weight:600;">${window.OOP2Code.escapeHtml(topic)}</span>
            <span class="badge badge-rose">${count} miss${count > 1 ? 'es' : ''}</span>
          </div>
        `).join('')
      : `<div class="empty-state" style="padding:20px 10px;font-size:0.86rem;">${t('noWeakTopics')}</div>`;

    root.innerHTML = `
      <!-- Hero Banner -->
      <section class="hero-banner">
        <div>
          <div class="hero-eyebrow">${t('heroEyebrow')}</div>
          <h1 class="hero-title">${t('heroTitle')}</h1>
          <p class="hero-desc">${t('heroDesc')}</p>
          <div class="hero-actions">
            <a href="pages/learn.html?topic=${encodeURIComponent(nextUnfinished.id)}" class="btn btn-gradient btn-lg">
              ${t('startLearning')} →
            </a>
            <a href="pages/mock-exam.html" class="btn btn-secondary btn-lg">
              ${t('startMockExam')}
            </a>
            <a href="pages/revision.html" class="btn btn-ghost btn-lg">
              ⚡ ${t('quickRevision')}
            </a>
          </div>
        </div>
        <div class="hero-readiness-card">
          <div class="readiness-ring-row">
            <div class="readiness-circle" style="--pct:${sum.overallPct}%">
              <span class="readiness-pct">${sum.overallPct}%</span>
            </div>
            <div>
              <div style="font-weight:800;font-size:1.02rem;">${t('overallProgress')}</div>
              <div style="font-size:0.82rem;color:var(--text-secondary);">
                ${sum.completedLessons}/${sum.totalLessons} ${t('completedLessons')}
              </div>
            </div>
          </div>
          <div class="readiness-meta-grid">
            <div class="readiness-mini-stat">
              <span class="readiness-mini-val" style="color:var(--accent-violet);">${sum.mcqAccuracy}%</span>
              <span class="readiness-mini-lbl">${t('mcqPerformance')} (${sum.mcqCorrect}/${sum.mcqAnswered})</span>
            </div>
            <div class="readiness-mini-stat">
              <span class="readiness-mini-val" style="color:var(--accent-cyan);">${sum.mockExamsCount}</span>
              <span class="readiness-mini-lbl">Mock Exams Taken</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Learning Analytics -->
      <section class="analytics-grid">
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-label">${t('totalTopics')}</span>
            <span class="stat-icon blue">📚</span>
          </div>
          <div class="stat-value">${sum.totalLessons}</div>
          <div class="stat-foot">${sum.completedLessons} done · ${sum.remainingLessons} remaining</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-label">${t('mcqPerformance')}</span>
            <span class="stat-icon violet">✓</span>
          </div>
          <div class="stat-value">${sum.mcqCorrect}/${sum.totalMcq}</div>
          <div class="stat-foot">Accuracy: ${sum.mcqAccuracy}% · ${sum.bookmarksCount} bookmarked</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-label">${t('codeWritingProg')}</span>
            <span class="stat-icon cyan">&lt;/&gt;</span>
          </div>
          <div class="stat-value">${sum.codeDone}/${sum.totalCode}</div>
          <div class="stat-foot">C# IDE Lab exercises completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-top">
            <span class="stat-label">Tracing Labs</span>
            <span class="stat-icon emerald">⚡</span>
          </div>
          <div class="stat-value">${sum.outDone + sum.errDone}/${sum.totalOutput + sum.totalError}</div>
          <div class="stat-foot">Output: ${sum.outDone}/${sum.totalOutput} · Error: ${sum.errDone}/${sum.totalError}</div>
        </div>
      </section>

      <!-- Four Core Practice Systems -->
      <div class="section-heading-row">
        <h2 class="section-heading">${t('corePracticeTitle')}</h2>
        <span class="badge badge-cyan">4 Dedicated Exam Labs</span>
      </div>
      <section class="practice-cards-grid">
        <div class="practice-card" style="--card-accent: var(--accent-violet);">
          <div class="practice-card-icon" style="background:var(--accent-violet-soft);color:var(--accent-violet);">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
          </div>
          <h3>1. ${t('navMcq')}</h3>
          <p>${window.OOP2Lang.get() === 'bn' ? '৪টি সপ্তাহের ৪০টি যাচাইকৃত MCQ, ৬টি মোড, ডিফিকাল্টি ফিল্টার, বুকমার্ক ও বাংলা-ইংরেজি ব্যাখ্যা।' : '40 verified MCQs across all 4 weeks with 6 modes, difficulty filters, bookmarks, and bilingual explanations.'}</p>
          <div>
            <div class="practice-progress-meta"><span>Mastered</span><span>${sum.mcqCorrect}/${sum.totalMcq}</span></div>
            <div class="progress-track"><div class="progress-fill violet" style="width:${Math.round((sum.mcqCorrect / sum.totalMcq) * 100)}%"></div></div>
          </div>
          <a href="pages/mcq.html" class="btn btn-primary" style="width:100%;">${t('startPractice')}</a>
        </div>

        <div class="practice-card" style="--card-accent: var(--accent-cyan);">
          <div class="practice-card-icon" style="background:var(--accent-cyan-soft);color:var(--accent-cyan);">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          </div>
          <h3>2. ${t('navCode')}</h3>
          <p>${window.OOP2Lang.get() === 'bn' ? 'IDE-স্টাইল এডিটরে ১২টি C# কোডিং চ্যালেঞ্জ, ধাপে ধাপে হিন্ট, Judge0 অপশন ও রুব্রিক যাচাই।' : '12 hands-on C# coding challenges in an IDE-style editor with progressive hints, Judge0 option, and rubric validation.'}</p>
          <div>
            <div class="practice-progress-meta"><span>Completed</span><span>${sum.codeDone}/${sum.totalCode}</span></div>
            <div class="progress-track"><div class="progress-fill cyan" style="width:${Math.round((sum.codeDone / sum.totalCode) * 100)}%"></div></div>
          </div>
          <a href="pages/code-writing.html" class="btn btn-primary" style="width:100%;">${t('startPractice')}</a>
        </div>

        <div class="practice-card" style="--card-accent: var(--accent-emerald);">
          <div class="practice-card-icon" style="background:var(--accent-emerald-soft);color:var(--accent-emerald);">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
          </div>
          <h3>3. ${t('navOutput')}</h3>
          <p>${window.OOP2Lang.get() === 'bn' ? '১২টি যাচাইকৃত C# আউটপুট ট্রেসিং অনুশীলন, ভেরিয়েবল টেবিল এবং ধাপে ধাপে এক্সিকিউশন ট্রেস।' : '12 verified C# output-tracing drills with exact output checks, variable tables, and step-by-step execution traces.'}</p>
          <div>
            <div class="practice-progress-meta"><span>Solved</span><span>${sum.outDone}/${sum.totalOutput}</span></div>
            <div class="progress-track"><div class="progress-fill emerald" style="width:${Math.round((sum.outDone / sum.totalOutput) * 100)}%"></div></div>
          </div>
          <a href="pages/output-tracing.html" class="btn btn-primary" style="width:100%;">${t('startPractice')}</a>
        </div>

        <div class="practice-card" style="--card-accent: var(--accent-rose);">
          <div class="practice-card-icon" style="background:var(--accent-rose-soft);color:var(--accent-rose);">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <h3>4. ${t('navError')}</h3>
          <p>${window.OOP2Lang.get() === 'bn' ? '১২টি বাগযুক্ত C# প্রোগ্রাম—ভুল লাইনে ক্লিক করে কম্পাইল, রানটাইম বা আর্কিটেকচারাল এরর ধরুন।' : '12 buggy C# programs—click the exact faulty line, diagnose compile/runtime/architecture errors, and verify the fix.'}</p>
          <div>
            <div class="practice-progress-meta"><span>Fixed</span><span>${sum.errDone}/${sum.totalError}</span></div>
            <div class="progress-track"><div class="progress-fill amber" style="width:${Math.round((sum.errDone / sum.totalError) * 100)}%"></div></div>
          </div>
          <a href="pages/error-tracing.html" class="btn btn-primary" style="width:100%;">${t('startPractice')}</a>
        </div>
      </section>

      <!-- Lower Section: Roadmap, Continue, Weak Topics, Activity -->
      <section class="dashboard-lower-grid">
        <div class="stack-col">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">${t('lectureRoadmap')}</div>
                <div class="card-subtitle">All 4 PowerPoint lecture decks in original sequence</div>
              </div>
              <a href="pages/learn.html" class="btn btn-secondary btn-sm">Open All 16</a>
            </div>
            <div class="lecture-roadmap-list">${roadmapHtml}</div>
          </div>

          <div class="card">
            <div class="card-header">
              <div class="card-title">${t('recentActivity')}</div>
            </div>
            <div class="activity-list">${activityHtml}</div>
          </div>
        </div>

        <div class="stack-col">
          <div class="card">
            <div class="card-header">
              <div class="card-title">${t('continueLearning')}</div>
              <span class="badge badge-blue">${lastLesson.week}</span>
            </div>
            <div style="font-weight:700;font-size:1rem;margin-bottom:6px;">${bi(lastLesson.title)}</div>
            <p style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:14px;">${bi(lastLesson.intro)}</p>
            <a href="pages/learn.html?topic=${encodeURIComponent(lastLesson.id)}" class="btn btn-primary" style="width:100%;">
              Resume Lesson →
            </a>
          </div>

          <div class="card">
            <div class="card-header">
              <div class="card-title">${t('recommendedTopic')}</div>
              <span class="badge badge-emerald">${nextUnfinished.week}</span>
            </div>
            <div style="font-weight:700;font-size:0.96rem;margin-bottom:10px;">${bi(nextUnfinished.title)}</div>
            <a href="pages/learn.html?topic=${encodeURIComponent(nextUnfinished.id)}" class="btn btn-secondary btn-sm">
              Study This Next →
            </a>
          </div>

          <div class="card">
            <div class="card-header">
              <div class="card-title">${t('weakTopics')}</div>
              ${sum.incorrectCount ? `<a href="pages/mcq.html?mode=incorrect" class="btn btn-danger btn-sm">Retry (${sum.incorrectCount})</a>` : ''}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">${weakHtml}</div>
          </div>

          <div class="quick-action-grid">
            <a href="pages/revision.html" class="quick-action-tile">
              <span class="badge badge-amber" style="width:fit-content;">⚡ Rapid</span>
              <strong>${t('quickRevision')}</strong>
              <span style="font-size:0.78rem;color:var(--text-secondary);">All 4 slide cheat sheets & flashcards</span>
            </a>
            <a href="pages/mock-exam.html" class="quick-action-tile">
              <span class="badge badge-violet" style="width:fit-content;">⏱ Timed</span>
              <strong>${t('startMockExam')}</strong>
              <span style="font-size:0.78rem;color:var(--text-secondary);">Mixed 4-category quiz simulation</span>
            </a>
          </div>
        </div>
      </section>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.OOP2Nav.init('navDashboard', 'OOP2 C# · Complete Quiz Preparation Hub');
    renderDashboard();
    window.addEventListener('oop2:lang-changed', renderDashboard);
    window.addEventListener('oop2:progress-updated', renderDashboard);
  });
})();
