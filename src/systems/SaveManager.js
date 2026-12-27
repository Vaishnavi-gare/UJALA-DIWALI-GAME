const SAVE_KEY = 'ujala-save';

// Turns a save from the two-level version into the new shape
function upgrade(old) {
  const done = new Set(Array.isArray(old.completed) ? old.completed : []);
  const ids = [done.has(1) && 'village', done.has(2) && 'forest'].filter(Boolean);
  // The old save had one best score, so it is only kept if we know its level
  const score = ids.length === 1 ? Number(old.bestScore) || 0 : 0;
  return Object.fromEntries(ids.map((id) => [id, { score, stars: 1 }]));
}

export function loadSave() {
  try {
    const data = JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
    if (data.version !== 2) return { version: 2, levels: upgrade(data) };

    const levels = {};
    Object.entries(data.levels || {}).forEach(([id, result]) => {
      levels[id] = {
        score: Number(result?.score) || 0,
        stars: Math.min(3, Math.max(1, Number(result?.stars) || 1)),
      };
    });
    return { version: 2, levels };
  } catch {
    // Damaged or blocked storage: start fresh
    return { version: 2, levels: {} };
  }
}

// Keeps the best score and the most stars for each level
export function saveLevelComplete(id, score, stars) {
  const data = loadSave();
  const old = data.levels[id] || { score: 0, stars: 0 };
  data.levels[id] = { score: Math.max(old.score, score), stars: Math.max(old.stars, stars) };

  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('Progress could not be saved', error);
  }
  return data;
}
