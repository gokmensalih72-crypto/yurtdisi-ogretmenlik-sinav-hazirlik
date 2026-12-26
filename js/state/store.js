// Persistent client-side store using localStorage

const STORAGE_KEY = 'yd_ogretmenlik_2027_state_v1';

const DEFAULT_STATE = {
  theme: 'light',
  solved: {}, // { [questionId]: { isCorrect: boolean, attempts: number } }
  mistakes: [], // string[]
  bookmarks: [], // string[]
  masteredCards: [], // string[]
  examHistory: [], // { id, examKey, examLabel, dateISO, score, correct, wrong, blank, total, elapsedSec, byDomain }[]
  completedMockExams: {}, // { [examKey]: { bestScore, lastScore, correct, total, attempts, lastDateISO } }
  readLessons: [], // string[]
  eligibility: {}, // { [checkId]: boolean }
  streakDays: 0,
  lastStudyDate: null,
};

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function yesterdayKey() {
  const d = new Date(Date.now() - 86400000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

class Store {
  constructor() {
    this.state = this.load();
  }

  load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  }

  touchStudyDay() {
    const today = todayKey();
    if (this.state.lastStudyDate === today) return;
    if (this.state.lastStudyDate === yesterdayKey()) {
      this.state.streakDays = (this.state.streakDays || 0) + 1;
    } else {
      this.state.streakDays = 1;
    }
    this.state.lastStudyDate = today;
  }

  getTheme() {
    return this.state.theme;
  }

  setTheme(theme) {
    this.state.theme = theme === 'dark' ? 'dark' : 'light';
    this.save();
  }

  recordAnswer(questionId, isCorrect) {
    this.touchStudyDay();
    const prev = this.state.solved[questionId] || { attempts: 0, isCorrect: false };
    this.state.solved[questionId] = {
      isCorrect,
      attempts: prev.attempts + 1,
    };

    const mistakeSet = new Set(this.state.mistakes);
    if (isCorrect) {
      mistakeSet.delete(questionId);
    } else {
      mistakeSet.add(questionId);
    }
    this.state.mistakes = [...mistakeSet];
    this.save();
  }

  recordExamResult(summary, elapsedSec, examMeta = {}) {
    this.touchStudyDay();
    for (const id of summary.correctIds) {
      const prev = this.state.solved[id] || { attempts: 0 };
      this.state.solved[id] = { isCorrect: true, attempts: prev.attempts + 1 };
    }
    const mistakeSet = new Set(this.state.mistakes);
    for (const id of summary.correctIds) mistakeSet.delete(id);
    for (const id of summary.wrongIds) {
      const prev = this.state.solved[id] || { attempts: 0 };
      this.state.solved[id] = { isCorrect: false, attempts: prev.attempts + 1 };
      mistakeSet.add(id);
    }
    this.state.mistakes = [...mistakeSet];

    const nowISO = new Date().toISOString();
    const examKey = examMeta.examKey || 'karma';
    const examLabel = examMeta.examLabel || 'Karma Deneme Sınavı';

    this.state.examHistory.unshift({
      id: `exam-${Date.now()}`,
      examKey,
      examLabel,
      dateISO: nowISO,
      score: summary.score,
      correct: summary.correct,
      wrong: summary.wrong,
      blank: summary.blank,
      total: summary.total,
      elapsedSec,
      byDomain: summary.byDomain,
    });
    this.state.examHistory = this.state.examHistory.slice(0, 30);

    if (examKey && examKey !== 'karma') {
      const prev = this.state.completedMockExams[examKey] || { bestScore: 0, attempts: 0 };
      this.state.completedMockExams[examKey] = {
        bestScore: Math.max(prev.bestScore, summary.score),
        lastScore: summary.score,
        correct: summary.correct,
        total: summary.total,
        attempts: prev.attempts + 1,
        lastDateISO: nowISO,
      };
    }

    this.save();
  }

  toggleLessonRead(lessonId) {
    this.touchStudyDay();
    const set = new Set(this.state.readLessons || []);
    let read = false;
    if (set.has(lessonId)) {
      set.delete(lessonId);
    } else {
      set.add(lessonId);
      read = true;
    }
    this.state.readLessons = [...set];
    this.save();
    return read;
  }

  isLessonRead(lessonId) {
    return (this.state.readLessons || []).includes(lessonId);
  }

  toggleBookmark(questionId) {
    const set = new Set(this.state.bookmarks);
    let added = false;
    if (set.has(questionId)) {
      set.delete(questionId);
    } else {
      set.add(questionId);
      added = true;
    }
    this.state.bookmarks = [...set];
    this.save();
    return added;
  }

  isBookmarked(questionId) {
    return this.state.bookmarks.includes(questionId);
  }

  setCardMastered(cardId, mastered) {
    this.touchStudyDay();
    const set = new Set(this.state.masteredCards);
    if (mastered) set.add(cardId);
    else set.delete(cardId);
    this.state.masteredCards = [...set];
    this.save();
  }

  setEligibility(checkId, checked) {
    this.state.eligibility[checkId] = Boolean(checked);
    this.save();
  }

  resetProgress() {
    const theme = this.state.theme;
    this.state = { ...structuredClone(DEFAULT_STATE), theme };
    this.save();
  }
}

export const store = new Store();
