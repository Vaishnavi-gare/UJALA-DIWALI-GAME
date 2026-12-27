import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../config.js';

const GROUND_Y = 620;
const WIDTH = 4000;
const SHRINE_X = 3750;

// A row of snow-capped mountains. A smaller scroll value moves more slowly.
function drawMountains(scene, scroll, color, spacing, height) {
  const g = scene.add.graphics().setScrollFactor(scroll);
  const end = (WIDTH - GAME_WIDTH) * scroll + GAME_WIDTH;

  for (let i = 0, x = 0; x < end + spacing; i += 1, x += spacing) {
    const peak = GROUND_Y - height - (i % 3) * 50;
    g.fillStyle(color);
    g.fillTriangle(x - spacing, GROUND_Y, x, peak, x + spacing, GROUND_Y);

    // Snow cap: the top quarter of the same triangle
    const capY = peak + (GROUND_Y - peak) / 4;
    g.fillStyle(0xe8f1ff);
    g.fillTriangle(x - spacing / 4, capY, x, peak, x + spacing / 4, capY);
  }
}

function drawPine(g, x, size) {
  g.fillStyle(0x3b2418);
  g.fillRect(x - 6, GROUND_Y - 30, 12, 30);
  [0, 1, 2].forEach((tier) => {
    const base = GROUND_Y - 25 - tier * size * 0.6;
    const half = size * (0.8 - tier * 0.18);
    g.fillStyle(0x17483f);
    g.fillTriangle(x - half, base, x, base - size, x + half, base);
    g.fillStyle(0xe8f1ff);
    g.fillTriangle(x - half * 0.35, base - size * 0.65, x, base - size, x + half * 0.35, base - size * 0.65);
  });
}

function buildBackground(scene) {
  const sky = scene.add.graphics().setScrollFactor(0);
  sky.fillGradientStyle(0x0a1640, 0x0a1640, 0x5a86c0, 0x5a86c0, 1);
  sky.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  sky.fillStyle(COLORS.white, 0.15);
  sky.fillCircle(1080, 120, 80);
  sky.fillStyle(COLORS.white, 0.95);
  sky.fillCircle(1080, 120, 44);

  drawMountains(scene, 0.2, 0x2c3f73, 330, 330);
  drawMountains(scene, 0.5, 0x47619a, 260, 190);

  const front = scene.add.graphics();
  for (let x = 250; x < WIDTH - 450; x += 430) drawPine(front, x, 60);

  // Mountain shrine at the end of the level
  front.fillStyle(0x7a4a3a);
  front.fillRect(SHRINE_X - 80, GROUND_Y - 130, 160, 130);
  front.fillStyle(0xe8f1ff);
  front.fillTriangle(SHRINE_X - 105, GROUND_Y - 130, SHRINE_X, GROUND_Y - 260, SHRINE_X + 105, GROUND_Y - 130);
  front.fillStyle(0x0c0718);
  front.fillRoundedRect(SHRINE_X - 28, GROUND_Y - 85, 56, 85, { tl: 28, tr: 28, bl: 0, br: 0 });

  // Falling snow
  scene.add.particles(0, 0, 'collect-spark', {
    x: { min: 0, max: WIDTH },
    y: -10,
    lifespan: 7000,
    speedX: { min: -40, max: -10 },
    speedY: { min: 80, max: 130 },
    scale: { min: 0.2, max: 0.6 },
    alpha: 0.8,
    frequency: 25,
    advance: 7000,
  });
}

// Lights the shrine when the level is won
function restoreLight(scene) {
  const light = scene.add.graphics().setDepth(0.5).setAlpha(0);
  light.fillStyle(COLORS.gold, 0.25);
  light.fillCircle(SHRINE_X, GROUND_Y - 270, 70);
  light.fillStyle(COLORS.flameLight);
  light.fillCircle(SHRINE_X, GROUND_Y - 270, 16);
  light.fillRoundedRect(SHRINE_X - 28, GROUND_Y - 85, 56, 85, { tl: 28, tr: 28, bl: 0, br: 0 });
  scene.tweens.add({ targets: light, alpha: 1, duration: 2000 });
}

export const LEVEL_5 = {
  goalName: 'mountain shrine',
  winMessage: 'The mountain shines again.',
  width: WIDTH,
  goalX: SHRINE_X,
  playerStart: { x: 140, y: 500 },
  platformColor: 0x6f8fc4,
  buildBackground,
  restoreLight,
  checkpoints: [1400, 2800],
  // [type, x, y]
  powerUps: [
    ['health', 1500, 590],
    ['life', 2100, 180],
    ['shield', 2550, 590],
    ['light', 3150, 590],
  ],
  // [centre x, centre y, width, height]
  platforms: [
    [2000, 670, 4000, 100],
    [450, 500, 170, 24],
    [700, 390, 150, 24],
    [960, 290, 150, 24],
    [1250, 390, 150, 24],
    [1750, 490, 160, 24],
    [2000, 370, 140, 24],
    [2250, 260, 140, 24],
    [2750, 490, 160, 24],
    [2990, 380, 140, 24],
    [3230, 280, 160, 24],
  ],
  items: {
    diyas: [
      [450, 458], [960, 248], [1250, 348], [1750, 448],
      [2250, 218], [2750, 448], [2990, 338], [3230, 238],
    ],
    coins: [
      [300, 590], [360, 590], [700, 348],
      [1100, 590], [1160, 590], [2000, 328],
      [2350, 590], [2410, 590], [3450, 590], [3510, 590],
    ],
    // [type, x, y, left limit, right limit]
    enemies: [
      ['shadow', 850, 598, 700, 1050],
      ['bat', 1450, 330, 1350, 1650],
      ['shadow', 1950, 598, 1800, 2200],
      ['bat', 2500, 380, 2350, 2650],
      ['shadow', 3000, 598, 2900, 3300],
      ['bat', 3450, 420, 3300, 3600],
    ],
  },
};
