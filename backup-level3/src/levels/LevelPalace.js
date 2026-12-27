import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../config.js';

const GROUND_Y = 620;
const WIDTH = 4000;
const THRONE_X = 3750;

// Domed towers far away
function drawDomes(g) {
  const end = (WIDTH - GAME_WIDTH) * 0.25 + GAME_WIDTH;
  for (let i = 0, x = 80; x < end; i += 1, x += 260) {
    const top = GROUND_Y - 260 - (i % 2) * 60;
    g.fillStyle(0x6a4a7a);
    g.fillRect(x - 60, top, 120, GROUND_Y - top);
    g.fillCircle(x, top, 60);
    g.fillStyle(0xd9a441);
    g.fillRect(x - 2, top - 90, 4, 35);
    g.fillCircle(x, top - 92, 6);
  }
}

// Golden pillars joined by a beam
function drawPillars(g) {
  const end = (WIDTH - GAME_WIDTH) * 0.6 + GAME_WIDTH;
  g.fillStyle(0x8a6420);
  g.fillRect(0, 210, end, 22);
  for (let x = 60; x < end; x += 240) {
    g.fillStyle(0xb8862b);
    g.fillRect(x, 232, 36, GROUND_Y - 232);
    g.fillStyle(0xffd166);
    g.fillRect(x + 6, 232, 6, GROUND_Y - 232);
    g.fillRect(x - 12, 232, 60, 16);
    g.fillRect(x - 12, GROUND_Y - 20, 60, 20);
  }
}

function drawFountain(scene, x) {
  const g = scene.add.graphics();
  g.fillStyle(0xc9b8a0);
  g.fillRoundedRect(x - 60, GROUND_Y - 28, 120, 28, 8);
  g.fillRect(x - 8, GROUND_Y - 80, 16, 55);
  g.fillEllipse(x, GROUND_Y - 80, 60, 14);

  scene.add.particles(x, GROUND_Y - 86, 'collect-spark', {
    speedX: { min: -45, max: 45 },
    speedY: { min: -170, max: -120 },
    gravityY: 320,
    lifespan: 850,
    scale: { start: 0.6, end: 0.2 },
    tint: 0x7fd8ff,
    frequency: 40,
  });
}

function buildBackground(scene) {
  const sky = scene.add.graphics().setScrollFactor(0);
  sky.fillGradientStyle(0x14204f, 0x14204f, 0x9a5a8a, 0x9a5a8a, 1);
  sky.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  sky.fillStyle(COLORS.flameLight, 0.9);
  sky.fillCircle(1080, 110, 42);

  drawDomes(scene.add.graphics().setScrollFactor(0.25));
  drawPillars(scene.add.graphics().setScrollFactor(0.6));

  // Royal garden bushes and fountains
  const garden = scene.add.graphics();
  for (let x = 250; x < WIDTH - 450; x += 310) {
    garden.fillStyle(0x1f5a3a);
    garden.fillCircle(x, GROUND_Y - 8, 24);
    garden.fillCircle(x + 30, GROUND_Y - 4, 18);
    garden.fillStyle(0xff4fd8);
    garden.fillCircle(x, GROUND_Y - 22, 5);
  }
  [650, 2300, 3450].forEach((x) => drawFountain(scene, x));

  // Throne hall at the end
  garden.fillStyle(0xd9a441);
  garden.fillRect(THRONE_X - 110, GROUND_Y - 190, 220, 190);
  garden.fillCircle(THRONE_X, GROUND_Y - 190, 80);
  garden.fillStyle(0x3a1c1c);
  garden.fillRoundedRect(THRONE_X - 40, GROUND_Y - 120, 80, 120, { tl: 40, tr: 40, bl: 0, br: 0 });
}

// Lights the throne hall when the level is won
function restoreLight(scene) {
  const glow = scene.add.graphics().setDepth(0.5).setAlpha(0);
  glow.fillStyle(COLORS.flameLight);
  glow.fillRoundedRect(THRONE_X - 40, GROUND_Y - 120, 80, 120, { tl: 40, tr: 40, bl: 0, br: 0 });
  glow.fillStyle(COLORS.gold, 0.3);
  glow.fillCircle(THRONE_X, GROUND_Y - 250, 70);
  glow.fillStyle(COLORS.gold);
  glow.fillCircle(THRONE_X, GROUND_Y - 280, 14);
  scene.tweens.add({ targets: glow, alpha: 1, duration: 2000 });
}

export const LEVEL_PALACE = {
  goalName: 'throne hall',
  winMessage: 'The palace shines in gold.',
  darkness: 0.75,
  width: WIDTH,
  goalX: THRONE_X,
  playerStart: { x: 140, y: 500 },
  platformColor: 0x8a6420,
  buildBackground,
  restoreLight,
  checkpoints: [1400, 2250],
  // x position of each locked gate, and [x, y] of each key
  doors: [1900, 3150],
  keys: [[1000, 250], [2750, 230]],
  // [type, x, y]
  powerUps: [
    ['health', 1600, 590],
    ['life', 450, 250],
    ['shield', 2500, 590],
  ],
  // [centre x, centre y, width, height]
  platforms: [
    [2000, 670, 4000, 100],
    [480, 500, 150, 24],
    [740, 390, 140, 24],
    [1000, 290, 150, 24],
    [1300, 400, 130, 24],
    [1620, 480, 150, 24],
    [2200, 500, 140, 24],
    [2460, 390, 130, 24],
    [2750, 270, 150, 24],
    [3420, 500, 150, 24],
    [3600, 390, 130, 24],
  ],
  items: {
    diyas: [
      [480, 458], [740, 348], [1300, 358], [1620, 438],
      [2200, 458], [2460, 348], [3000, 590], [3600, 348],
    ],
    coins: [
      [300, 590], [360, 590], [1150, 590], [1210, 590],
      [2050, 590], [2110, 590], [2600, 590], [3300, 590],
      [3420, 458],
    ],
    // [type, x, y, left limit, right limit]
    enemies: [
      ['shadow', 900, 598, 780, 1100],
      ['bat', 1500, 330, 1350, 1750],
      ['guard', 1700, 592, 1550, 1830],
      ['bat', 2350, 300, 2200, 2600],
      ['guard', 2900, 592, 2650, 3050],
      ['guard', 3450, 592, 3280, 3580],
    ],
  },
};
