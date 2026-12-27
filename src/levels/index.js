import { LEVEL_1 } from './Level1.js';
import { LEVEL_2 } from './Level2.js';
import { LEVEL_STREETS } from './LevelStreets.js';
import { LEVEL_PALACE } from './LevelPalace.js';
import { LEVEL_RIVER } from './LevelRiver.js';
import { LEVEL_TEMPLE } from './LevelTemple.js';
import { LEVEL_5 } from './Level5.js';

// The ten levels in story order. A level without "config" is not built yet.
// To add one: create its file, then put it here as "config".
export const LEVELS = [
  { id: 'village', name: 'The Diwali Village', config: LEVEL_1 },
  { id: 'streets', name: 'The Festival Streets', config: LEVEL_STREETS },
  { id: 'palace', name: 'The Royal Palace', config: LEVEL_PALACE },
  { id: 'forest', name: 'The Magical Forest', config: LEVEL_2 },
  { id: 'mountain', name: 'Mountain of Lights', config: LEVEL_5 },
  { id: 'river', name: 'The Sacred River', config: LEVEL_RIVER },
  { id: 'temple', name: 'The Forgotten Temple', config: LEVEL_TEMPLE },
  { id: 'city', name: 'City of Fireworks' },
  { id: 'fortress', name: 'The Darkness Fortress' },
  { id: 'light', name: 'The Last Light' },
].map((level, index) => ({ ...level, number: index + 1 }));

const BUILT = LEVELS.filter((level) => level.config);

export function getLevel(id) {
  const level = BUILT.find((item) => item.id === id) || BUILT[0];
  return { ...level.config, id: level.id, name: level.name, number: level.number };
}

export function getNextLevelId(id) {
  const index = BUILT.findIndex((item) => item.id === id);
  return BUILT[index + 1]?.id ?? null;
}

// Open when it has been completed, or when the built level before it has
export function isUnlocked(id, save) {
  const index = BUILT.findIndex((item) => item.id === id);
  if (index < 0) return false;
  return index === 0 || Boolean(save.levels[id] || save.levels[BUILT[index - 1].id]);
}

// Where the Play button goes: the first open level not yet completed
export function getContinueId(save) {
  const next = BUILT.find((item) => !save.levels[item.id] && isUnlocked(item.id, save));
  return next ? next.id : BUILT[0].id;
}
