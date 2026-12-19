/* ============================================================
   OOP2 C# — Complete Learning Center Controller (learn.html)
   All 16 slide-sequence lessons with bilingual explanations,
   line-by-line code walkthroughs, exam notes & knowledge check.
   ============================================================ */

(function () {
  let currentLessonId = null;

  function getLessonFromUrlOrState() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('topic');
    const lessons = window.LESSONS_DATA || [];
    if (q && lessons.some((l) => l.id === q)) return q;
    const saved = window.OOP2Progress.getState().lastLessonId;
    if (saved && lessons.some((l) => l.id === saved)) return saved;
    return lessons[0] ? lessons[0].id : null;
  }

  function renderCurriculum() {
    const panel = document.getElementById('curriculumPanel');
    if (!panel) return;
    const lessons = window.LESSONS_DATA || [];
    const state = window.OOP2Progress.getState();
    const bi = window.OOP2Lang.bi;

    const weeks = ['Week 06', 'Week 10-11', 'Week 12', 'Week 13'];
    panel.innerHTML = weeks.map((w) => {
      const group = lessons.filter((l) => l.week === w);
      return `
        <div class="curriculum-deck-group">
          <div class="curriculum-deck-title">${w} (${group.length})</div>
          ${group.map((l) => {
            const done = state.completedLessons.includes(l.id);
            return `
              <button type="button" class="curriculum-topic-btn ${l.id === currentLessonId ? 'active' : ''}" data-lesson-id="${l.id}">
                <span class="topic-check-dot ${done ? 'done' : ''}">${done ? '✓' : ''}</span>
                <span>${window.OOP2Code.escapeHtml(bi(l.title))}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    panel.querySelectorAll('.curriculum-topic-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectLesson(btn.dataset.lessonId);
      });
    });
  }

  function selectLesson(id) {
    currentLessonId = id;
    window.OOP2Progress.setLastLesson(id);
    const url = new URL(window.location.href);
    url.searchParams.set('topic', id);
    window.history.replaceState({}, '', url);
    renderCurriculum();
    renderLessonArticle();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderLessonArticle() {
    const container = document.getElementById('lessonArticle');
    if (!container) return;
    const lessons = window.LESSONS_DATA || [];
    const idx = lessons.findIndex((l) => l.id === currentLessonId);
    const lesson = lessons[idx] || lessons[0];
    if (!lesson) return;

    const state = window.OOP2Progress.getState();
    const isDone = state.completedLessons.includes(lesson.id);
    const bi = window.OOP2Lang.bi;
    const t = window.OOP2Lang.t;
    const prev = idx > 0 ? lessons[idx - 1] : null;
    const next = idx < lessons.length - 1 ? lessons[idx + 1] : null;

    const suppHtml = lesson.supplementaryNote ? `
      <div class="callout amber">
        <div class="callout-title">⚠ ${t('supplementaryTag')}</div>
        <div>${window.OOP2Code.escapeHtml(bi(lesson.supplementaryNote))}</div>
      </div>
    ` : '';

    const techHtml = (lesson.technicalDetails || []).map((item) => `
      <li><strong>${window.OOP2Code.escapeHtml(item.term)}:</strong> ${window.OOP2Code.escapeHtml(bi(item))}</li>
    `).join('');

    const walkthroughHtml = (lesson.codeExample.walkthrough || []).map((w) => `
      <div class="walkthrough-row">
        <div class="walkthrough-code">${window.OOP2Code.escapeHtml(w.line)}</div>
        <div>
          <div style="margin-bottom:4px;"><strong>EN:</strong> ${window.OOP2Code.escapeHtml(w.en)}</div>
          <div style="color:var(--text-secondary);"><strong>বাংলা:</strong> ${window.OOP2Code.escapeHtml(w.bn)}</div>
        </div>
      </div>
    `).join('');

    const kc = lesson.knowledgeCheck;
    const kcOptionsHtml = kc.options.map((opt, i) => `
      <button type="button" class="kc-option" data-kc-idx="${i}">
        <strong>${String.fromCharCode(65 + i)}.</strong> ${window.OOP2Code.escapeHtml(opt)}
      </button>
    `).join('');

    container.innerHTML = `
      <!-- Header -->
      <div class="lesson-header-card">
        <div class="lesson-meta-row">
          <span class="badge badge-blue">${lesson.weekLabel}</span>
          <span class="badge badge-cyan">Slides ${lesson.slides}</span>
          <span class="badge badge-neutral">Lesson ${idx + 1} / ${lessons.length}</span>
          ${isDone ? `<span class="badge badge-emerald">✓ ${t('completedBadge')}</span>` : ''}
        </div>
        <h1 class="lesson-title">${window.OOP2Code.escapeHtml(bi(lesson.title))}</h1>
        <p style="color:var(--text-secondary);margin-bottom:16px;">${window.OOP2Code.escapeHtml(bi(lesson.intro))}</p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="button" class="btn ${isDone ? 'btn-success' : 'btn-primary'}" id="toggleLessonDoneBtn">
            ${isDone ? '✓ ' + t('completedBadge') : t('markComplete')}
          </button>
          <a href="mcq.html?week=${encodeURIComponent(lesson.week)}" class="btn btn-secondary">Practice ${lesson.week} MCQs →</a>
        </div>
      </div>

      ${suppHtml}

      <!-- 2 & 3. English & Bangla Explanations -->
      <section class="lesson-section">
        <h2 class="lesson-section-title">1. Concept Explanation (English & বাংলা)</h2>
        <div class="bilingual-grid">
          <div class="lang-box">
            <div class="lang-box-label">English Explanation</div>
            <p style="font-size:0.93rem;">${window.OOP2Code.escapeHtml(lesson.enExplanation)}</p>
          </div>
          <div class="lang-box bn">
            <div class="lang-box-label">বাংলা ব্যাখ্যা</div>
            <p style="font-size:0.94rem;">${window.OOP2Code.escapeHtml(lesson.bnExplanation)}</p>
          </div>
        </div>
      </section>

      <!-- 4. Technical Details -->
      <section class="lesson-section">
        <h2 class="lesson-section-title">2. Technical Details, Syntax & Rules</h2>
        <ul class="styled-list">${techHtml}</ul>
      </section>

      <!-- 5. C# Code Example + Line-by-Line Walkthrough + Output -->
      <section class="lesson-section">
        <h2 class="lesson-section-title">3. Verified C# Code Example & Line-by-Line Walkthrough</h2>
        ${window.OOP2Code.renderCodeWindow(lesson.codeExample.code, lesson.codeExample.filename)}
        <h3 style="font-size:0.95rem;margin:16px 0 8px;">Line-by-Line Explanation (English & বাংলা)</h3>
        <div class="line-walkthrough-list">${walkthroughHtml}</div>
        <h3 style="font-size:0.95rem;margin:16px 0 6px;">Expected Output</h3>
        <div class="output-console">${window.OOP2Code.escapeHtml(lesson.codeExample.expectedOutput)}</div>
        <p style="font-size:0.88rem;color:var(--text-secondary);margin-top:6px;">
          <strong>How output is produced:</strong> ${window.OOP2Code.escapeHtml(bi(lesson.codeExample.outputExplanation))}
        </p>
      </section>

      <!-- 6. Practical Understanding -->
      <section class="lesson-section">
        <h2 class="lesson-section-title">4. Practical Real-World Understanding</h2>
        <div class="callout violet">
          <div>${window.OOP2Code.escapeHtml(bi(lesson.practicalUnderstanding))}</div>
        </div>
      </section>

      <!-- 7. Exam Preparation Notes -->
      <section class="lesson-section">
        <h2 class="lesson-section-title">5. Exam Preparation Notes</h2>
        <div class="exam-notes-grid">
          <div class="exam-note-box">
            <h4>Key Definitions</h4>
            <p style="font-size:0.87rem;color:var(--text-secondary);">${window.OOP2Code.escapeHtml(bi(lesson.examNotes.definitions))}</p>
          </div>
          <div class="exam-note-box">
            <h4>Must-Know C# Syntax</h4>
            <p style="font-size:0.85rem;font-family:var(--font-mono);color:var(--accent-cyan);">${window.OOP2Code.escapeHtml(bi(lesson.examNotes.syntax))}</p>
          </div>
          <div class="exam-note-box">
            <h4>Common Exam Mistakes</h4>
            <p style="font-size:0.87rem;color:var(--text-secondary);">${window.OOP2Code.escapeHtml(bi(lesson.examNotes.commonMistakes))}</p>
          </div>
          <div class="exam-note-box">
            <h4>Frequently Confused Concepts</h4>
            <p style="font-size:0.87rem;color:var(--text-secondary);">${window.OOP2Code.escapeHtml(bi(lesson.examNotes.confusedConcepts))}</p>
          </div>
        </div>
        <div class="callout" style="margin-top:14px;">
          <div class="callout-title">Likely Quiz Questions (MCQ / Code / Output / Error)</div>
          <div>${window.OOP2Code.escapeHtml(bi(lesson.examNotes.likelyQuestions))}</div>
        </div>
      </section>

      <!-- 8. Interactive Knowledge Check -->
      <section class="lesson-section">
        <h2 class="lesson-section-title">6. Quick Knowledge Check</h2>
        <p style="font-weight:600;margin-bottom:10px;">${window.OOP2Code.escapeHtml(bi(kc.question))}</p>
        <div class="kc-options" id="kcOptionsBox">${kcOptionsHtml}</div>
        <div id="kcFeedback"></div>
      </section>

      <!-- 9. Revision Summary -->
      <section class="lesson-section">
        <h2 class="lesson-section-title">7. Concise Revision Summary</h2>
        <div class="bilingual-grid">
          <div class="lang-box">
            <div class="lang-box-label">English Quick Note</div>
            <p style="font-size:0.9rem;">${window.OOP2Code.escapeHtml(lesson.revisionSummary.en)}</p>
          </div>
          <div class="lang-box bn">
            <div class="lang-box-label">বাংলা কুইক নোট</div>
            <p style="font-size:0.9rem;">${window.OOP2Code.escapeHtml(lesson.revisionSummary.bn)}</p>
          </div>
        </div>
      </section>

      <!-- Prev / Next Navigation -->
      <div class="lesson-footer-nav">
        <button type="button" class="btn btn-secondary" id="prevLessonBtn" ${prev ? '' : 'disabled'}>
          ← ${t('prevLesson')}
        </button>
        <button type="button" class="btn btn-primary" id="nextLessonBtn" ${next ? '' : 'disabled'}>
          ${t('nextLesson')} →
        </button>
      </div>
    `;

    document.getElementById('toggleLessonDoneBtn').addEventListener('click', () => {
      const done = window.OOP2Progress.toggleLessonComplete(lesson.id, lesson.title.en);
      window.OOP2Nav.showToast(done ? 'Lesson marked as completed!' : 'Lesson marked incomplete.', done ? 'success' : 'info');
      renderCurriculum();
      renderLessonArticle();
    });

    if (prev) document.getElementById('prevLessonBtn').addEventListener('click', () => selectLesson(prev.id));
    if (next) document.getElementById('nextLessonBtn').addEventListener('click', () => selectLesson(next.id));

    container.querySelectorAll('.kc-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.kcIdx);
        const correct = chosen === kc.correctIndex;
        window.OOP2Progress.recordKnowledgeCheck(lesson.id, correct);
        container.querySelectorAll('.kc-option').forEach((b, i) => {
          b.disabled = true;
          if (i === kc.correctIndex) b.classList.add('correct');
          else if (i === chosen && !correct) b.classList.add('wrong');
        });
        document.getElementById('kcFeedback').innerHTML = `
          <div class="callout ${correct ? 'emerald' : 'rose'}">
            <div class="callout-title">${correct ? '✓ Correct!' : '✕ Not quite right'}</div>
            <div>${window.OOP2Code.escapeHtml(bi(kc.explanation))}</div>
          </div>
        `;
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.OOP2Nav.init('navLearn', '16 Complete Slide-Sequence Lessons (EN + বাংলা)');
    currentLessonId = getLessonFromUrlOrState();
    renderCurriculum();
    renderLessonArticle();
    window.addEventListener('oop2:lang-changed', () => {
      renderCurriculum();
      renderLessonArticle();
    });
  });
})();
