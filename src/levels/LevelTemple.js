import { COLORS, FONT_FAMILY, GAME_HEIGHT, GAME_WIDTH, TEXT_COLORS } from '../config.js';

const GROUND_Y = 620;
const WIDTH = 4000;
const SANCTUM_X = 3750;

// Rows of carved stone arches
function drawArches(g, scroll, color, spacing, top) {
  const end = (WIDTH - GAME_WIDTH) * scroll + GAME_WIDTH;
  for (let x = 0; x < end + spacing; x += spacing) {
    g.fillStyle(color);
    g.fillRect(x, top, 44, GROUND_Y - top);
    g.fillRect(x - 10, top, 64, 18);
    g.fillRect(x, top - 40, spacing, 40);
    g.fillTriangle(x + 44, top, x + 100, top, x + 44, top + 60);
    g.fillTriangle(x + spacing, top, x + spacing - 56, top, x + spacing, top + 60);
  }
}

function drawTorch(scene, x) {
  scene.add.rectangle(x, 340, 8, 40, 0x6a4a2a);
  const glow = scene.add.circle(x, 310, 34, COLORS.saffron, 0.18);
  const flame = scene.add.ellipse(x, 312, 14, 26, COLORS.orange);
  scene.tweens.add({
    targets: [glow, flame],
    scaleX: 1.2,
    scaleY: 1.15,
    duration: 220 + (x % 200),
    yoyo: true,
    repeat: -1,
  });
}

function buildBackground(scene) {
  const sky = scene.add.graphics().setScrollFactor(0);
  sky.fillGradientStyle(0x0c0718, 0x0c0718, 0x2f2030, 0x2f2030, 1);
  sky.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  drawArches(scene.add.graphics().setScrollFactor(0.3), 0.3, 0x2a1d2c, 220, 220);
  drawArches(scene.add.graphics().setScrollFactor(0.65), 0.65, 0x4a343a, 330, 170);
  for (let x = 300; x < WIDTH; x += 560) drawTorch(scene, x);

  scene.add
    .text(2130, 480, 'Some walls are not\nwhat they seem...', {
      fontFamily: FONT_FAMILY,
      fontSize: '24px',
      color: TEXT_COLORS.gold,
      align: 'center',
    })
    .setOrigin(0.5);

  // Inner sanctum at the end
  const g = scene.add.graphics();
  g.fillStyle(0x6a4a45);
  g.fillRect(SANCTUM_X - 100, GROUND_Y - 160, 200, 160);
  g.fillTriangle(SANCTUM_X - 90, GROUND_Y - 160, SANCTUM_X, GROUND_Y - 320, SANCTUM_X + 90, GROUND_Y - 160);
  g.fillStyle(0x0c0718);
  g.fillRoundedRect(SANCTUM_X - 36, GROUND_Y - 110, 72, 110, { tl: 36, tr: 36, bl: 0, br: 0 });
}

// Lights the sanctum when the level is won
function restoreLight(scene) {
  const glow = scene.add.graphics().setDepth(0.5).setAlpha(0);
  glow.fillStyle(COLORS.flameLight);
  glow.fillRoundedRect(SANCTUM_X - 36, GROUND_Y - 110, 72, 110, { tl: 36, tr: 36, bl: 0, br: 0 });
  glow.fillStyle(COLORS.gold, 0.25);
  glow.fillCircle(SANCTUM_X, GROUND_Y - 200, 120);
  scene.tweens.add({ targets: glow, alpha: 1, duration: 2000 });
}

export const LEVEL_TEMPLE = {
  goalName: 'inner sanctum',
  winMessage: 'The temple lamps burn again.',
  darkness: 0.9,
  width: WIDTH,
  goalX: SANCTUM_X,
  playerStart: { x: 140, y: 500 },
  platformColor: 0x5a4448,
  buildBackground,
  restoreLight,
  checkpoints: [2000, 2950],
  // The blue gate, and the lamps as [x, y, number of dots]
  lampGate: {
    x: 1800,
    lamps: [
      [450, 465, 2],
      [1100, 265, 1],
      [1550, 455, 3],
    ],
  },
  // The golden gate, and its key hidden in the secret room
  doors: [3200],
  keys: [[2600, 590]],
  // [left, right, top, bottom] of the false wall
  secret: [2340, 2760, 435, 620],
  // [type, x, y]
  powerUps: [
    ['health', 1350, 590],
    ['life', 2450, 590],
    ['shield', 2900, 590],
    ['light', 3350, 590],
  ],
  // [centre x, centre y, width, height]
  platforms: [
    [2000, 670, 4000, 100],
    [450, 500, 170, 24],
    [770, 390, 150, 24],
    [1100, 300, 170, 24],
    [1550, 490, 170, 24],
    [2550, 420, 420, 30],
    [3400, 490, 150, 24],
    [3600, 380, 130, 24],
  ],
  items: {
    diyas: [
      [300, 590], [770, 348], [1280, 590], [2150, 590],
      [2550, 370], [2700, 590], [3050, 590], [3600, 338],
    ],
    coins: [
      [850, 590], [910, 590], [1100, 590], [1550, 448],
      [2420, 590], [2500, 590], [2660, 590], [3400, 448],
      [3500, 590],
    ],
    // [type, x, y, left limit, right limit]
    enemies: [
      ['shadow', 700, 598, 600, 1000],
      ['bat', 1400, 360, 1250, 1650],
      ['guard', 2150, 592, 2050, 2300],
      ['bat', 2950, 420, 2800, 3100],
      ['shadow', 3450, 598, 3300, 3600],
    ],
  },
};
