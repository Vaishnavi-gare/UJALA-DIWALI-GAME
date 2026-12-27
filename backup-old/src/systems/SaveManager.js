const SAVE_KEY = 'ujala-save';

const DEFAULT_SAVE = {
  highestUnlocked: 1,
  completed: [],
  bestScore: 0,
};

export function loadSave() {
  try {
    const data = JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
    return {
      highestUnlocked: Number(data.highestUnlocked) || DEFAULT_SAVE.highestUnlocked,
      completed: Array.isArray(data.completed) ? data.completed : [],
      bestScore: Number(data.bestScore) || DEFAULT_SAVE.bestScore,
    };
  } catch {
    // Damaged or blocked storage: start fresh
    return { ...DEFAULT_SAVE, completed: [] };
  }
}

export function saveLevelComplete(level, score) {
  const data = loadSave();
  data.highestUnlocked = Math.max(data.highestUnlocked, level + 1);
  data.bestScore = Math.max(data.bestScore, score);
  if (!data.completed.includes(level)) data.completed.push(level);

  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Progress could not be saved', error);
  }
  return data;
}