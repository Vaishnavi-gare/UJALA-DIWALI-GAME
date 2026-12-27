import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../config.js';

const GROUND_Y = 620;
const WIDTH = 4000;
const TREE_X = 3750;

function drawTrees(scene, scroll, color, spacing, height) {
  const g = scene.add.graphics().setScrollFactor(scroll);
  const end = (WIDTH - GAME_WIDTH) * scroll + GAME_WIDTH;

  for (let i = 0, x = 40; x < end + spacing; i += 1, x += spacing) {
    const top = GROUND_Y - height - (i % 3) * 40;
    g.fillStyle(color);
    g.fillRect(x - 14, top, 28, GROUND_Y - top);
    g.fillCircle(x, top, 70);
    g.fillCircle(x - 50, top + 35, 48);
    g.fillCircle(x + 50, top + 35, 48);
  }
}

function buildBackground(scene) {
  const sky = scene.add.graphics().setScrollFactor(0);
  sky.fillGradientStyle(0x020b12, 0x020b12, 0x0f3b3a, 0x0f3b3a, 1);
  sky.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  sky.fillStyle(COLORS.flameLight, 0.15);
  sky.fillCircle(1080, 120, 80);
  sky.fillStyle(COLORS.flameLight, 0.9);
  sky.fillCircle(1080, 120, 44);

  drawTrees(scene, 0.25, 0x0b2a2b, 170, 260);
  drawTrees(scene, 0.6, 0x071c1e, 290, 200);

  const front = scene.add.graphics();

  // Sacred tree at the end of the level
  front.fillStyle(0x3b2418);
  front.fillRect(TREE_X - 35, GROUND_Y - 230, 70, 230);
  front.fillStyle(0x123524);
  front.fillCircle(TREE_X, GROUND_Y - 290, 110);
  front.fillCircle(TREE_X - 100, GROUND_Y - 230, 70);
  front.fillCircle(TREE_X + 100, GROUND_Y - 230, 70);

  // Unlit diyas along the path
  front.fillStyle(0x6b341c);
  for (let x = 300; x < WIDTH - 400; x += 220) {
    front.slice(x, GROUND_Y - 14, 18, 0, Math.PI, false);
    front.fillPath();
  }

  scene.add.particles(0, 0, 'collect-spark', {
    x: { min: 0, max: WIDTH },
    y: { min: 250, max: 610 },
    lifespan: 3500,
    speedX: { min: -20, max: 20 },
    speedY: { min: -20, max: 10 },
    scale: { start: 0.6, end: 0 },
    tint: 0xb8ff6a,
    frequency: 60,
    blendMode: 'ADD',
  });
}

function restoreLight(scene) {
  const lights = scene.add.graphics().setDepth(0.5).setAlpha(0);
  const spots = [
    [0, -340], [-60, -290], [60, -290], [0, -250],
    [-120, -230], [120, -230], [-60, -200], [60, -200],
  ];

  spots.forEach(([dx, dy]) => {
    lights.fillStyle(COLORS.gold, 0.25);
    lights.fillCircle(TREE_X + dx, GROUND_Y + dy, 24);
    lights.fillStyle(COLORS.gold, 1);
    lights.fillCircle(TREE_X + dx, GROUND_Y + dy, 9);
  });

  scene.tweens.add({ targets: lights, alpha: 1, duration: 2000 });
}

export const LEVEL_2 = {
  id: 'forest',
  name: 'The Enchanted Forest',
  goalName: 'sacred tree',
  winMessage: 'The forest glows again.',
  showEnding: true,
  width: WIDTH,
  goalX: TREE_X,
  checkpoints: [1400, 2800],
  // [type, x, y]
  powerUps: [
    ['health', 1450, 590],
    ['life', 1880, 200],
    ['shield', 2160, 590],
    ['light', 2650, 590],
  ],
  playerStart: { x: 140, y: 500 },
  platformColor: 0x2f4a2a,
  buildBackground,
  restoreLight,
  // [centre x, centre y, width, height]
  platforms: [
    [2000, 670, 4000, 100],
    [460, 510, 200, 24],
    [740, 390, 180, 24],
    [1020, 280, 200, 24],
    [1600, 480, 200, 24],
    [1880, 370, 200, 24],
    [2400, 500, 180, 24],
    [2660, 390, 180, 24],
    [2920, 290, 180, 24],
    [3250, 430, 220, 24],
  ],
  items: {
    diyas: [
      [460, 468], [740, 348], [1020, 238], [1600, 438],
      [1880, 328], [2660, 348], [2920, 248], [3250, 388],
    ],
    coins: [
      [300, 590], [360, 590], [420, 590],
      [1200, 590], [1260, 590], [1320, 590],
      [2060, 590], [2120, 590], [2400, 458],
      [3450, 590], [3510, 590],
    ],
    // [type, x, y, left limit, right limit]
    enemies: [
      ['shadow', 900, 598, 750, 1150],
      ['bat', 1200, 450, 1100, 1300],
      ['bat', 2150, 300, 2000, 2350],
      ['shadow', 2300, 598, 2150, 2550],
      ['shadow', 3100, 598, 2950, 3350],
      ['bat', 3450, 470, 3300, 3600],
    ],
  },
};