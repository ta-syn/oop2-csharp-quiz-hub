/* ============================================================
   OOP2 C# — Last-Minute Revision Center Controller (pages/revision.html)
   4 Lecture Summaries, Syntax Cheat Sheets, Confused Concepts,
   Exam Reminders & Interactive Rapid Revision Flashcards.
   ============================================================ */

(function () {
  let activeTab = 'summaries'; // 'summaries' | 'syntax' | 'traps' | 'flashcards'
  let cards = [];
  let cardIdx = 0;
  let flipped = false;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderContent() {
    const root = document.getElementById('revisionContent');
    if (!root || !window.REVISION_DATA) return;
    const data = window.REVISION_DATA;
    const bi = window.OOP2Lang.bi;

    document.querySelectorAll('[data-rev-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.revTab === activeTab);
    });

    if (activeTab === 'summaries') {
      root.innerHTML = `
        <div class="revision-grid">
          ${data.lectureSummaries.map((lec) => `
            <div class="card">
              <div class="card-header">
                <div>
                  <span class="badge badge-blue">${lec.week}</span>
                  <span class="badge badge-neutral" style="margin-left:6px;">${lec.slides}</span>
                  <h2 class="card-title" style="margin-top:8px;">${window.OOP2Code.escapeHtml(bi(lec.title))}</h2>
                </div>
              </div>
              <ul class="styled-list">
                ${bi(lec.points).map((pt) => `<li>${window.OOP2Code.escapeHtml(pt)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeTab === 'syntax') {
      root.innerHTML = `
        <div class="revision-grid">
          ${data.syntaxCheatSheet.map((item) => `
            <div class="card">
              <div class="card-header">
                <div class="card-title">${window.OOP2Code.escapeHtml(item.label)}</div>
                <span class="badge badge-cyan">C#</span>
              </div>
              ${window.OOP2Code.renderCodeWindow(item.code, item.label + '.cs')}
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeTab === 'traps') {
      root.innerHTML = `
        <h2 style="font-size:1.15rem;margin-bottom:12px;">Frequently Confused Concepts</h2>
        <div class="revision-grid" style="margin-bottom:24px;">
          ${data.confusedConcepts.map((c) => `
            <div class="card">
              <div class="card-header">
                <div class="card-title">${window.OOP2Code.escapeHtml(c.pair)}</div>
                <span class="badge badge-violet">Compare</span>
              </div>
              <p style="font-size:0.9rem;color:var(--text-secondary);">${window.OOP2Code.escapeHtml(bi(c))}</p>
            </div>
          `).join('')}
        </div>

        <h2 style="font-size:1.15rem;margin-bottom:12px;">High-Yield Exam Reminders</h2>
        <div class="reminders-grid">
          <div class="card">
            <div class="card-header"><div class="card-title">MCQ Reminders</div><span class="badge badge-violet">MCQ</span></div>
            <ul class="styled-list">
              ${bi(data.examReminders.mcq).map((x) => `<li>${window.OOP2Code.escapeHtml(x)}</li>`).join('')}
            </ul>
          </div>
          <div class="card">
            <div class="card-header"><div class="card-title">Output Tracing Tips</div><span class="badge badge-emerald">Output</span></div>
            <ul class="styled-list">
              ${bi(data.examReminders.output).map((x) => `<li>${window.OOP2Code.escapeHtml(x)}</li>`).join('')}
            </ul>
          </div>
          <div class="card">
            <div class="card-header"><div class="card-title">Error Tracing Traps</div><span class="badge badge-rose">Error</span></div>
            <ul class="styled-list">
              ${bi(data.examReminders.error).map((x) => `<li>${window.OOP2Code.escapeHtml(x)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    } else if (activeTab === 'flashcards') {
      const card = cards[cardIdx] || cards[0];
      root.innerHTML = `
        <div style="max-width:760px;margin:0 auto;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
            <span class="badge badge-amber">⚡ Rapid Revision Flashcard ${cardIdx + 1} / ${cards.length}</span>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-secondary btn-sm" id="fcShuffleBtn">🔀 Shuffle</button>
              <button type="button" class="btn btn-secondary btn-sm" id="fcFlipBtn">${flipped ? 'Show Question' : 'Reveal Answer'}</button>
            </div>
          </div>

          <div class="flashcard-stage" id="flashcardStage" role="button" tabindex="0" aria-label="Flip flashcard">
            <span class="badge ${flipped ? 'badge-emerald' : 'badge-blue'}" style="margin-bottom:16px;">
              ${flipped ? 'ANSWER' : 'QUESTION (Click or Press Space to Flip)'}
            </span>
            <h2 style="font-size:1.35rem;line-height:1.45;max-width:620px;">
              ${window.OOP2Code.escapeHtml(flipped ? bi(card.a) : bi(card.q))}
            </h2>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;">
            <button type="button" class="btn btn-secondary" id="fcPrevBtn" ${cardIdx === 0 ? 'disabled' : ''}>← Previous Card</button>
            <span style="font-size:0.82rem;color:var(--text-muted);">Space = Flip · ← / → = Navigate</span>
            <button type="button" class="btn btn-primary" id="fcNextBtn" ${cardIdx >= cards.length - 1 ? 'disabled' : ''}>Next Card →</button>
          </div>
        </div>
      `;

      const toggleFlip = () => { flipped = !flipped; renderContent(); };
      document.getElementById('flashcardStage').addEventListener('click', toggleFlip);
      document.getElementById('fcFlipBtn').addEventListener('click', toggleFlip);
      document.getElementById('fcShuffleBtn').addEventListener('click', () => {
        cards = shuffle(cards);
        cardIdx = 0;
        flipped = false;
        renderContent();
      });
      document.getElementById('fcPrevBtn').addEventListener('click', () => {
        if (cardIdx > 0) { cardIdx--; flipped = false; renderContent(); }
      });
      document.getElementById('fcNextBtn').addEventListener('click', () => {
        if (cardIdx < cards.length - 1) { cardIdx++; flipped = false; renderContent(); }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.OOP2Nav.init('navRevision', 'All 4 Lecture Summaries, Cheat Sheets & Rapid Flashcards');
    cards = (window.REVISION_DATA && window.REVISION_DATA.flashcards) ? window.REVISION_DATA.flashcards.slice() : [];

    document.querySelectorAll('[data-rev-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.revTab;
        renderContent();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (activeTab !== 'flashcards') return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space' || (e.key === 'Enter' && e.target.id === 'flashcardStage')) { e.preventDefault(); flipped = !flipped; renderContent(); }
      else if (e.key === 'ArrowRight' && cardIdx < cards.length - 1) { cardIdx++; flipped = false; renderContent(); }
      else if (e.key === 'ArrowLeft' && cardIdx > 0) { cardIdx--; flipped = false; renderContent(); }
    });

    renderContent();
    window.addEventListener('oop2:lang-changed', renderContent);
  });
})();
