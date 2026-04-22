const PROGRESS_KEY = "interview_progress";

const defaultProgress = {
  lastStudied: null,
  streak: 0,
  quizHistory: [],
};

export const getProgress = () => {
  try {
    const stored = localStorage.getItem(PROGRESS_KEY);
    return stored ? JSON.parse(stored) : defaultProgress;
  } catch {
    return defaultProgress;
  }
};

export const updateStreak = () => {
  const progress = getProgress();
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

  let { streak, lastStudied } = progress;

  if (lastStudied === today) return progress;
  if (lastStudied === yesterday) streak += 1;
  else streak = 1;

  const updated = { ...progress, streak, lastStudied: today };
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated));
  return updated;
};

export const saveQuizResult = (score, total) => {
  const progress = getProgress();
  const result = { date: new Date().toISOString().split("T")[0], score, total };
  const updated = {
    ...progress,
    quizHistory: [...(progress.quizHistory || []), result].slice(-30),
  };
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated));
  return updated;
};
