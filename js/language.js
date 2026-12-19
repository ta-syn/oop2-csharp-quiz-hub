/* ============================================================
   OOP2 C# — Global Language Controller (English & বাংলা)
   C# keywords and code are NEVER translated.
   ============================================================ */

(function () {
  const UI_STRINGS = {
    en: {
      brandTitle: 'OOP2 C# Hub',
      brandSub: 'Quiz Prep Platform',
      navOverview: 'Overview',
      navDashboard: 'Dashboard',
      navLearn: 'Learning Center',
      navPractice: 'Core Practice Labs',
      navMcq: 'MCQ Practice',
      navCode: 'Code Writing Lab',
      navOutput: 'Output Tracing',
      navError: 'Error Tracing',
      navExamRev: 'Exam & Revision',
      navMock: 'Mock Exam',
      navRevision: 'Revision Center',
      overallReadiness: 'Quiz Readiness',
      resetProgress: 'Reset Progress',
      searchPlaceholder: 'Search topics, C# syntax, questions...',
      searchBtn: 'Search...',
      heroEyebrow: '4 Lectures · 16 Topics · 76+ Interactive Drills',
      heroTitle: 'OOP2 C# — Your Complete Quiz Preparation Hub',
      heroDesc: 'Master Abstraction, Nullable Types, var vs dynamic, Windows Forms, ADO.NET CRUD, and Layered Architecture with bilingual explanations and exam-grade labs.',
      startLearning: 'Start Learning',
      startMockExam: 'Start Mock Exam',
      quickRevision: 'Quick Revision',
      totalTopics: 'Total Topics',
      completedLessons: 'Completed Lessons',
      remainingLessons: 'Remaining Lessons',
      overallProgress: 'Overall Progress',
      mcqPerformance: 'MCQ Performance',
      codeWritingProg: 'Code Writing',
      outputTracingProg: 'Output Tracing',
      errorTracingProg: 'Error Tracing',
      corePracticeTitle: 'Four Core Practice Systems',
      startPractice: 'Start Practice',
      continueLearning: 'Continue Learning',
      recommendedTopic: 'Recommended Next Topic',
      weakTopics: 'Weak Topics to Review',
      recentActivity: 'Recent Activity',
      noActivityYet: 'No activity recorded yet. Start a lesson or practice lab to track your real progress!',
      noWeakTopics: 'No weak topics detected yet. Complete MCQs or tracing labs to surface areas that need attention.',
      lectureRoadmap: '4-Lecture Slide Roadmap',
      markComplete: 'Mark Lesson Complete',
      completedBadge: 'Completed',
      prevLesson: 'Previous Lesson',
      nextLesson: 'Next Lesson',
      submitAnswer: 'Submit Answer',
      nextQuestion: 'Next Question',
      prevQuestion: 'Previous',
      hint: 'Show Hint',
      revealSolution: 'Reveal Solution',
      retry: 'Retry',
      copyCode: 'Copy Code',
      copied: 'Copied!',
      resetCode: 'Reset Code',
      clearEditor: 'Clear',
      runCode: 'Run / Validate',
      supplementaryTag: 'Supplementary Knowledge (Beyond Slide Text)',
      searchModalTitle: 'Global Search · OOP2 C#',
      searchModalPlaceholder: 'Search lessons, C# keywords, controls, ADO.NET, layers...',
      searchNoResults: 'No matching topics or questions found.',
      resetModalTitle: 'Reset All Study Progress?',
      resetModalBody: 'This will clear completed lessons, MCQ scores, bookmarks, tracing results, code drafts, and mock exam history. Your theme and language preferences will be kept.',
      cancelBtn: 'Cancel',
      confirmResetBtn: 'Yes, Reset Everything',
      exportProgress: 'Export',
      importProgress: 'Import',
      backupExported: 'Progress backup downloaded!',
      backupImported: 'Progress imported successfully!',
      backupFailed: 'Invalid backup JSON file.'
    },
    bn: {
      brandTitle: 'OOP2 C# হাব',
      brandSub: 'কুইজ প্রস্তুতি প্ল্যাটফর্ম',
      navOverview: 'মূল অংশ',
      navDashboard: 'ড্যাশবোর্ড',
      navLearn: 'লার্নিং সেন্টার',
      navPractice: 'চারটি মূল প্র্যাকটিস ল্যাব',
      navMcq: 'MCQ প্র্যাকটিস',
      navCode: 'কোড রাইটিং ল্যাব',
      navOutput: 'আউটপুট ট্রেসিং',
      navError: 'এরর ট্রেসিং',
      navExamRev: 'পরীক্ষা ও রিভিশন',
      navMock: 'মক এক্সাম',
      navRevision: 'রিভিশন সেন্টার',
      overallReadiness: 'কুইজ প্রস্তুতি',
      resetProgress: 'প্রোগ্রেস রিসেট',
      searchPlaceholder: 'টপিক, C# সিনট্যাক্স বা প্রশ্ন খুঁজুন...',
      searchBtn: 'খুঁজুন...',
      heroEyebrow: '৪টি লেকচার · ১৬টি টপিক · ৭৬+ প্র্যাকটিস প্রশ্ন',
      heroTitle: 'OOP2 C# — আপনার সম্পূর্ণ কুইজ প্রস্তুতি হাব',
      heroDesc: 'Abstraction, Nullable Types, var বনাম dynamic, Windows Forms, ADO.NET CRUD এবং Layered Architecture শিখুন সহজ বাংলা ও ইংরেজি ব্যাখ্যা এবং রিয়েল এক্সাম ল্যাবের মাধ্যমে।',
      startLearning: 'পড়া শুরু করুন',
      startMockExam: 'মক এক্সাম দিন',
      quickRevision: 'দ্রুত রিভিশন',
      totalTopics: 'মোট টপিক',
      completedLessons: 'সম্পন্ন লেসন',
      remainingLessons: 'বাকি লেসন',
      overallProgress: 'মোট অগ্রগতি',
      mcqPerformance: 'MCQ পারফরম্যান্স',
      codeWritingProg: 'কোড রাইটিং',
      outputTracingProg: 'আউটপুট ট্রেসিং',
      errorTracingProg: 'এরর ট্রেসিং',
      corePracticeTitle: 'চারটি মূল প্র্যাকটিস সিস্টেম',
      startPractice: 'প্র্যাকটিস শুরু করুন',
      continueLearning: 'পড়া চালিয়ে যান',
      recommendedTopic: 'পরবর্তী প্রস্তাবিত টপিক',
      weakTopics: 'দুর্বল টপিকসমূহ',
      recentActivity: 'সাম্প্রতিক কার্যক্রম',
      noActivityYet: 'এখনো কোনো কার্যক্রম নেই। রিয়েল প্রোগ্রেস দেখতে একটি লেসন বা প্র্যাকটিস ল্যাব শুরু করুন!',
      noWeakTopics: 'এখনো কোনো দুর্বল টপিক পাওয়া যায়নি। MCQ বা ট্রেসিং ল্যাব প্র্যাকটিস করলে দুর্বল জায়গাগুলো এখানে দেখাবে।',
      lectureRoadmap: '৪টি লেকচার স্লাইড রোডম্যাপ',
      markComplete: 'লেসন সম্পন্ন চিহ্নিত করুন',
      completedBadge: 'সম্পন্ন',
      prevLesson: 'আগের লেসন',
      nextLesson: 'পরের লেসন',
      submitAnswer: 'উত্তর জমা দিন',
      nextQuestion: 'পরের প্রশ্ন',
      prevQuestion: 'আগের প্রশ্ন',
      hint: 'হিন্ট দেখুন',
      revealSolution: 'সমাধান দেখুন',
      retry: 'আবার চেষ্টা করুন',
      copyCode: 'কোড কপি',
      copied: 'কপি হয়েছে!',
      resetCode: 'কোড রিসেট',
      clearEditor: 'মুছুন',
      runCode: 'রান / যাচাই করুন',
      supplementaryTag: 'অতিরিক্ত জ্ঞান (স্লাইডের বাইরের ব্যাখ্যা)',
      searchModalTitle: 'গ্লোবাল সার্চ · OOP2 C#',
      searchModalPlaceholder: 'লেসন, C# কিওয়ার্ড, কন্ট্রোল, ADO.NET, লেয়ার খুঁজুন...',
      searchNoResults: 'কোনো মিল পাওয়া যায়নি।',
      resetModalTitle: 'সব স্টাডি প্রোগ্রেস রিসেট করবেন?',
      resetModalBody: 'এটি আপনার সম্পন্ন লেসন, MCQ স্কোর, বুকমার্ক, ট্রেসিং রেজাল্ট, কোড ড্রাফট এবং মক এক্সাম হিস্ট্রি মুছে ফেলবে। আপনার থিম ও ভাষার পছন্দ অক্ষত থাকবে।',
      cancelBtn: 'বাতিল করুন',
      confirmResetBtn: 'হ্যাঁ, সব রিসেট করুন',
      exportProgress: 'এক্সপোর্ট',
      importProgress: 'ইমপোর্ট',
      backupExported: 'প্রোগ্রেস ব্যাকআপ ডাউনলোড হয়েছে!',
      backupImported: 'প্রোগ্রেস সফলভাবে ইমপোর্ট হয়েছে!',
      backupFailed: 'সঠিক ব্যাকআপ JSON ফাইল নয়।'
    }
  };

  let memoryLang = null;

  function getLang() {
    if (memoryLang === 'bn' || memoryLang === 'en') return memoryLang;
    const s = window.OOP2Progress ? window.OOP2Progress.getState() : { lang: 'en' };
    return s.lang === 'bn' ? 'bn' : 'en';
  }

  function setLang(lang) {
    const next = lang === 'bn' ? 'bn' : 'en';
    memoryLang = next;
    if (window.OOP2Progress) window.OOP2Progress.setLang(next);
    document.documentElement.setAttribute('lang', next);
    updateLangButtons(next);
    applyStaticI18n(next);
    window.dispatchEvent(new CustomEvent('oop2:lang-changed', { detail: next }));
  }

  function updateLangButtons(lang) {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function t(key) {
    const lang = getLang();
    return (UI_STRINGS[lang] && UI_STRINGS[lang][key]) || UI_STRINGS.en[key] || key;
  }

  function bi(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    const lang = getLang();
    return obj[lang] || obj.en || '';
  }

  function applyStaticI18n(lang) {
    const dict = UI_STRINGS[lang] || UI_STRINGS.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (dict[k]) el.setAttribute('placeholder', dict[k]);
    });
  }

  window.OOP2Lang = {
    get: getLang,
    set: setLang,
    t,
    bi,
    applyStatic: () => applyStaticI18n(getLang()),
    updateButtons: () => updateLangButtons(getLang())
  };

  // Sync html[lang] immediately on load so Bangla typography/a11y apply on refresh
  document.documentElement.setAttribute('lang', getLang());
})();
