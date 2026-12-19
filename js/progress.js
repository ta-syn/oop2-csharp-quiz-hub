/* ============================================================
   OOP2 C# — Progress Tracking & localStorage Persistence
   ============================================================ */

(function () {
  const STORAGE_KEY = 'oop2_csharp_platform_state_v1';

  const DEFAULT_STATE = {
    theme: 'dark',
    lang: 'en',
    lastLessonId: 'w06-abstraction',
    completedLessons: [],
    knowledgeChecks: {}, // { lessonId: true/false }
    mcq: {
      answered: {},      // { id: { selected, correct, attempts } }
      bookmarks: [],
      incorrectIds: []
    },
    codeWriting: {
      completed: [],     // [id, ...]
      drafts: {},        // { id: "code..." }
      selfScores: {}     // { id: scorePercent }
    },
    outputTracing: {
      results: {}        // { id: { correct, attempts, lastAnswer } }
    },
    errorTracing: {
      results: {}        // { id: { correct, attempts, selectedLine } }
    },
    mockExams: [],       // [{ date, score, maxScore, pct, durationUsedSec, breakdown }]
    activity: [],        // [{ type, title, detail, timestamp }]
    judge0: {
      endpoint: '',
      apiKey: ''
    }
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...clone(DEFAULT_STATE),
        ...parsed,
        mcq: { ...clone(DEFAULT_STATE.mcq), ...(parsed.mcq || {}) },
        codeWriting: { ...clone(DEFAULT_STATE.codeWriting), ...(parsed.codeWriting || {}) },
        outputTracing: { ...clone(DEFAULT_STATE.outputTracing), ...(parsed.outputTracing || {}) },
        errorTracing: { ...clone(DEFAULT_STATE.errorTracing), ...(parsed.errorTracing || {}) },
        judge0: { ...clone(DEFAULT_STATE.judge0), ...(parsed.judge0 || {}) }
      };
    } catch (e) {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(new CustomEvent('oop2:progress-updated', { detail: state }));
    } catch (e) {
      console.error('Failed to save progress:', e);
    }
  }

  function logActivity(state, type, title, detail) {
    state.activity = state.activity || [];
    state.activity.unshift({
      type,
      title,
      detail,
      timestamp: new Date().toISOString()
    });
    if (state.activity.length > 25) {
      state.activity = state.activity.slice(0, 25);
    }
  }

  const Progress = {
    getState() {
      return loadState();
    },

    setTheme(theme) {
      const s = loadState();
      s.theme = theme;
      saveState(s);
    },

    setLang(lang) {
      const s = loadState();
      s.lang = lang;
      saveState(s);
    },

    setLastLesson(lessonId) {
      const s = loadState();
      s.lastLessonId = lessonId;
      saveState(s);
    },

    toggleLessonComplete(lessonId, title) {
      const s = loadState();
      const idx = s.completedLessons.indexOf(lessonId);
      let completed;
      if (idx === -1) {
        s.completedLessons.push(lessonId);
        completed = true;
        logActivity(s, 'lesson', title || lessonId, 'Completed lesson');
      } else {
        s.completedLessons.splice(idx, 1);
        completed = false;
      }
      saveState(s);
      return completed;
    },

    recordKnowledgeCheck(lessonId, isCorrect) {
      const s = loadState();
      s.knowledgeChecks[lessonId] = isCorrect;
      saveState(s);
    },

    recordMcqAnswer(id, selectedIdx, isCorrect, topicLabel) {
      const s = loadState();
      const prev = s.mcq.answered[id] || { attempts: 0 };
      s.mcq.answered[id] = {
        selected: selectedIdx,
        correct: isCorrect,
        attempts: (prev.attempts || 0) + 1
      };
      const incIdx = s.mcq.incorrectIds.indexOf(id);
      if (!isCorrect && incIdx === -1) {
        s.mcq.incorrectIds.push(id);
      } else if (isCorrect && incIdx !== -1) {
        s.mcq.incorrectIds.splice(incIdx, 1);
      }
      logActivity(s, 'mcq', topicLabel || id, isCorrect ? 'Answered correctly' : 'Needs review');
      saveState(s);
    },

    toggleMcqBookmark(id) {
      const s = loadState();
      const idx = s.mcq.bookmarks.indexOf(id);
      let bookmarked;
      if (idx === -1) {
        s.mcq.bookmarks.push(id);
        bookmarked = true;
      } else {
        s.mcq.bookmarks.splice(idx, 1);
        bookmarked = false;
      }
      saveState(s);
      return bookmarked;
    },

    saveCodeDraft(id, code) {
      const s = loadState();
      s.codeWriting.drafts[id] = code;
      saveState(s);
    },

    markCodeWritingComplete(id, title, scorePct) {
      const s = loadState();
      if (!s.codeWriting.completed.includes(id)) {
        s.codeWriting.completed.push(id);
      }
      if (typeof scorePct === 'number') {
        s.codeWriting.selfScores[id] = scorePct;
      }
      logActivity(s, 'code', title || id, `Completed (${scorePct ?? 100}%)`);
      saveState(s);
    },

    recordOutputTracing(id, isCorrect, lastAnswer, title) {
      const s = loadState();
      const prev = s.outputTracing.results[id] || { attempts: 0 };
      s.outputTracing.results[id] = {
        correct: isCorrect,
        attempts: (prev.attempts || 0) + 1,
        lastAnswer
      };
      logActivity(s, 'output', title || id, isCorrect ? 'Exact output matched' : 'Output mismatch');
      saveState(s);
    },

    recordErrorTracing(id, isCorrect, selectedLine, title) {
      const s = loadState();
      const prev = s.errorTracing.results[id] || { attempts: 0 };
      s.errorTracing.results[id] = {
        correct: isCorrect,
        attempts: (prev.attempts || 0) + 1,
        selectedLine
      };
      logActivity(s, 'error', title || id, isCorrect ? 'Bug identified' : 'Try again');
      saveState(s);
    },

    recordMockExam(examResult) {
      const s = loadState();
      s.mockExams.unshift(examResult);
      if (s.mockExams.length > 15) s.mockExams = s.mockExams.slice(0, 15);
      logActivity(s, 'exam', 'Mixed Mock Exam', `Scored ${examResult.pct}%`);
      saveState(s);
    },

    saveJudge0Config(endpoint, apiKey) {
      const s = loadState();
      s.judge0 = { endpoint: (endpoint || '').trim(), apiKey: (apiKey || '').trim() };
      saveState(s);
    },

    exportState() {
      const s = loadState();
      // Never include personal Judge0 API credentials in exported backups
      const safe = { ...s, judge0: { endpoint: '', apiKey: '' } };
      return JSON.stringify(safe, null, 2);
    },

    importState(rawJson) {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Invalid backup format');
      }
      const cur = loadState();
      const merged = {
        ...clone(DEFAULT_STATE),
        theme: parsed.theme === 'light' ? 'light' : (parsed.theme === 'dark' ? 'dark' : cur.theme),
        lang: parsed.lang === 'bn' ? 'bn' : (parsed.lang === 'en' ? 'en' : cur.lang),
        lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : cur.lastLessonId,
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons.filter((x) => typeof x === 'string') : [],
        knowledgeChecks: parsed.knowledgeChecks && typeof parsed.knowledgeChecks === 'object' ? parsed.knowledgeChecks : {},
        mcq: { ...clone(DEFAULT_STATE.mcq), ...(parsed.mcq && typeof parsed.mcq === 'object' ? parsed.mcq : {}) },
        codeWriting: { ...clone(DEFAULT_STATE.codeWriting), ...(parsed.codeWriting && typeof parsed.codeWriting === 'object' ? parsed.codeWriting : {}) },
        outputTracing: { ...clone(DEFAULT_STATE.outputTracing), ...(parsed.outputTracing && typeof parsed.outputTracing === 'object' ? parsed.outputTracing : {}) },
        errorTracing: { ...clone(DEFAULT_STATE.errorTracing), ...(parsed.errorTracing && typeof parsed.errorTracing === 'object' ? parsed.errorTracing : {}) },
        mockExams: Array.isArray(parsed.mockExams) ? parsed.mockExams.slice(0, 15) : [],
        activity: Array.isArray(parsed.activity) ? parsed.activity.slice(0, 25) : [],
        judge0: cur.judge0
      };
      saveState(merged);
      return merged;
    },

    resetAll() {
      const cur = loadState();
      const fresh = clone(DEFAULT_STATE);
      fresh.theme = cur.theme;
      fresh.lang = cur.lang;
      saveState(fresh);
      return fresh;
    },

    getSummary() {
      const s = loadState();
      const totalLessons = (window.LESSONS_DATA || []).length || 16;
      const totalMcq = (window.MCQ_DATA || []).length || 40;
      const totalCode = (window.CODE_WRITING_DATA || []).length || 12;
      const totalOutput = (window.OUTPUT_TRACING_DATA || []).length || 12;
      const totalError = (window.ERROR_TRACING_DATA || []).length || 12;

      const completedLessons = s.completedLessons.length;
      const mcqEntries = Object.values(s.mcq.answered);
      const mcqAnswered = mcqEntries.length;
      const mcqCorrect = mcqEntries.filter((x) => x.correct).length;
      const mcqAccuracy = mcqAnswered ? Math.round((mcqCorrect / mcqAnswered) * 100) : 0;

      const codeDone = s.codeWriting.completed.length;
      const outEntries = Object.values(s.outputTracing.results);
      const outDone = outEntries.filter((x) => x.correct).length;
      const errEntries = Object.values(s.errorTracing.results);
      const errDone = errEntries.filter((x) => x.correct).length;

      const overallNum = completedLessons + mcqCorrect + codeDone + outDone + errDone;
      const overallDen = totalLessons + totalMcq + totalCode + totalOutput + totalError;
      const overallPct = overallDen ? Math.round((overallNum / overallDen) * 100) : 0;

      return {
        totalLessons,
        completedLessons,
        remainingLessons: Math.max(0, totalLessons - completedLessons),
        totalMcq,
        mcqAnswered,
        mcqCorrect,
        mcqAccuracy,
        totalCode,
        codeDone,
        totalOutput,
        outDone,
        outAttempted: outEntries.length,
        totalError,
        errDone,
        errAttempted: errEntries.length,
        overallPct,
        bookmarksCount: s.mcq.bookmarks.length,
        incorrectCount: s.mcq.incorrectIds.length,
        mockExamsCount: s.mockExams.length
      };
    }
  };

  window.OOP2Progress = Progress;
})();
