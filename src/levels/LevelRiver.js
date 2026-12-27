import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../config.js';

const GROUND_Y = 620;
const WATER_Y = 645;
const WIDTH = 4000;
const SHRINE_X = 3750;

// [left edge, right edge, boat speed]
const WATER = [
  [600, 950, 80],
  [1550, 1950, 100],
  [2300, 2700, 120],
  [3100, 3500, 130],
];

// The solid banks are everything between the stretches of water
function banks() {
  const edges = [0, ...WATER.flatMap(([left, right]) => [left, right]), WIDTH];
  const list = [];
  for (let i = 0; i < edges.length; i += 2) {
    const width = edges[i + 1] - edges[i];
    list.push([edges[i] + width / 2, 670, width, 100]);
  }
  return list;
}

// Temples and stone steps across the river
function drawGhats(g) {
  const end = (WIDTH - GAME_WIDTH) * 0.5 + GAME_WIDTH;
  for (let i = 0, x = 60; x < end; i += 1, x += 280) {
    const top = 380 - (i % 3) * 30;
    g.fillStyle(0x5a3050);
    g.fillRect(x, top, 130, 500 - top);
    g.fillTriangle(x + 20, top, x + 65, top - 110, x + 110, top);
    g.fillStyle(0xffd166);
    g.fillRoundedRect(x + 48, top + 40, 34, 50, { tl: 17, tr: 17, bl: 0, br: 0 });
  }
  for (let step = 0; step < 5; step += 1) {
    g.fillStyle(step % 2 ? 0x8a5a5a : 0x74484e);
    g.fillRect(0, 490 + step * 18, end, 18);
  }
}

function addRipples(scene, y, color, alpha, shift, duration, depth) {
  const g = scene.add.graphics().setDepth(depth);
  g.fillStyle(color, alpha);
  for (let x = -100; x < WIDTH + 100; x += 90) g.fillEllipse(x + (y % 40), y, 46, 5);
  scene.tweens.add({ targets: g, x: shift, duration, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
}

function floatingDiya(scene, x, y) {
  const glow = scene.add.circle(x, y, 18, COLORS.saffron, 0.35).setDepth(2.6);
  const flame = scene.add.ellipse(x, y - 5, 8, 16, COLORS.flameLight).setDepth(2.6);
  const bowl = scene.add.ellipse(x, y + 5, 26, 10, COLORS.clay).setDepth(2.6);
  scene.tweens.add({
    targets: [glow, flame, bowl],
    y: '+=6',
    x: '+=20',
    duration: 1400 + (x % 500),
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut',
  });
}

function buildBackground(scene) {
  const sky = scene.add.graphics().setScrollFactor(0);
  sky.fillGradientStyle(0x1a1040, 0x1a1040, 0xe0784a, 0xe0784a, 1);
  sky.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  sky.fillStyle(COLORS.flameLight, 0.9);
  sky.fillCircle(1000, 150, 48);

  drawGhats(scene.add.graphics().setScrollFactor(0.5));

  // River behind the banks, then moving ripples and floating diyas in front
  const river = scene.add.graphics();
  river.fillGradientStyle(0x2a6f97, 0x2a6f97, 0x0b2f4a, 0x0b2f4a, 1);
  river.fillRect(0, 570, WIDTH, GAME_HEIGHT - 570);
  addRipples(scene, 585, 0xffd166, 0.35, 40, 2200, 0);
  addRipples(scene, 605, 0x9fdcff, 0.4, -50, 2600, 0);

  WATER.forEach(([left, right]) => {
    const front = scene.add.graphics().setDepth(2.5);
    front.fillStyle(0x1b5a80, 0.75);
    front.fillRect(left, WATER_Y + 10, right - left, GAME_HEIGHT - WATER_Y - 10);
    floatingDiya(scene, left + 80, WATER_Y + 30);
    floatingDiya(scene, right - 110, WATER_Y + 45);
  });
  addRipples(scene, 700, 0x9fdcff, 0.3, 60, 1800, 2.55);

  // River shrine at the end
  const shrine = scene.add.graphics();
  shrine.fillStyle(0xc96a32);
  shrine.fillRect(SHRINE_X - 70, GROUND_Y - 140, 140, 140);
  shrine.fillTriangle(SHRINE_X - 90, GROUND_Y - 140, SHRINE_X, GROUND_Y - 280, SHRINE_X + 90, GROUND_Y - 140);
  shrine.fillStyle(0x3a1c1c);
  shrine.fillRoundedRect(SHRINE_X - 28, GROUND_Y - 90, 56, 90, { tl: 28, tr: 28, bl: 0, br: 0 });
}

// Fills the river with diyas when the level is won
function restoreLight(scene) {
  WATER.forEach(([left, right]) => {
    for (let i = 0, x = left + 40; x < right - 40; i += 1, x += 70) {
      scene.time.delayedCall(i * 150, () => floatingDiya(scene, x, 665 + (i % 3) * 15));
    }
  });
}

export const LEVEL_RIVER = {
  goalName: 'river shrine',
  winMessage: 'A thousand diyas float again.',
  darkness: 0.7,
  width: WIDTH,
  goalX: SHRINE_X,
  playerStart: { x: 140, y: 500 },
  platformColor: 0x74484e,
  buildBackground,
  restoreLight,
  water: WATER,
  checkpoints: [1400, 2800],
  // [type, x, y]
  powerUps: [
    ['health', 1300, 590],
    ['life', 2500, 250],
    ['shield', 2900, 590],
  ],
  // [centre x, centre y, width, height]
  platforms: [
    ...banks(),
    [350, 500, 140, 24],
    [1150, 500, 150, 24],
    [1400, 390, 140, 24],
    [2100, 480, 150, 24],
    [2500, 390, 130, 24],
    [2950, 450, 140, 24],
  ],
  items: {
    diyas: [
      [350, 458], [775, 540], [1400, 348], [1750, 540],
      [2100, 438], [2500, 348], [2950, 408], [3300, 540],
    ],
    coins: [
      [250, 590], [450, 590], [700, 570], [850, 570],
      [1150, 458], [1650, 570], [1850, 570], [2500, 570],
      [3200, 570], [3400, 570], [3600, 590],
    ],
    // [type, x, y, left limit, right limit]
    enemies: [
      ['shadow', 1200, 598, 1050, 1350],
      ['bat', 1750, 400, 1600, 1900],
      ['shadow', 2050, 598, 2000, 2150],
      ['bat', 2500, 470, 2350, 2650],
      ['guard', 2950, 592, 2870, 3050],
      ['bat', 3300, 420, 3150, 3450],
    ],
  },
};
