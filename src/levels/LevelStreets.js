import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../config.js';

const GROUND_Y = 620;
const WIDTH = 4000;
const GATE_X = 3750;
const WALLS = [0xc96a32, 0x1f8a80, 0xb03a6e, 0x6b4fa0, 0xc99a2e];
const LANTERNS = [0xff8500, 0xb5179e, 0x5ce1ff, 0xffd166];

// A row of bright shops with striped awnings
function drawShops(g) {
  const end = (WIDTH - GAME_WIDTH) * 0.6 + GAME_WIDTH;

  for (let i = 0, x = 20; x < end; i += 1, x += 250) {
    const height = 250 + (i % 3) * 40;
    const top = GROUND_Y - height;
    g.fillStyle(WALLS[i % WALLS.length]);
    g.fillRect(x, top, 220, height);
    g.fillStyle(COLORS.gold);
    g.fillRect(x - 6, top - 10, 232, 12);

    [x + 30, x + 140].forEach((windowX) => {
      g.fillStyle(COLORS.flameLight);
      g.fillRoundedRect(windowX, top + 40, 50, 60, { tl: 25, tr: 25, bl: 0, br: 0 });
    });

    g.fillStyle(0x3a1c33);
    g.fillRect(x + 30, GROUND_Y - 90, 160, 90);
    for (let s = 0; s < 8; s += 1) {
      g.fillStyle(s % 2 ? COLORS.white : COLORS.red);
      g.fillTriangle(x + 10 + s * 25, GROUND_Y - 110, x + 35 + s * 25, GROUND_Y - 110, x + 22 + s * 25, GROUND_Y - 82);
    }
  }
}

function buildBackground(scene) {
  const sky = scene.add.graphics().setScrollFactor(0);
  sky.fillGradientStyle(0x2d0f45, 0x2d0f45, 0xc2487a, 0xc2487a, 1);
  sky.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  drawShops(scene.add.graphics().setScrollFactor(0.6));

  // Strings of small lanterns across the street
  const lights = scene.add.graphics().setScrollFactor(0.8);
  for (let x = 0, n = 0; x < WIDTH; x += 320) {
    lights.lineStyle(2, COLORS.gold);
    lights.lineBetween(x, 110, x + 160, 150);
    lights.lineBetween(x + 160, 150, x + 320, 110);
    for (let i = 1; i < 6; i += 1, n += 1) {
      const lx = x + i * 53;
      const ly = 110 + 40 * (1 - Math.abs(i * 53 - 160) / 160) + 14;
      lights.fillStyle(LANTERNS[n % LANTERNS.length]);
      lights.fillEllipse(lx, ly, 18, 24);
    }
  }

  // Festival gate at the end of the street
  const gate = scene.add.graphics();
  gate.fillStyle(0x8a3b2e);
  gate.fillRect(GATE_X - 110, GROUND_Y - 220, 36, 220);
  gate.fillRect(GATE_X + 74, GROUND_Y - 220, 36, 220);
  gate.fillRect(GATE_X - 130, GROUND_Y - 260, 260, 44);
  for (let i = 0; i <= 12; i += 1) {
    gate.fillStyle(i % 2 ? COLORS.gold : COLORS.saffron);
    gate.fillCircle(GATE_X - 120 + i * 20, GROUND_Y - 214 + Math.sin((Math.PI * i) / 12) * 24, 9);
  }
}

// Fireworks of light on the gate when the level is won
function restoreLight(scene) {
  const glow = scene.add.graphics().setDepth(0.5).setAlpha(0);
  for (let i = 0; i <= 8; i += 1) {
    const x = GATE_X - 120 + i * 30;
    glow.fillStyle(COLORS.gold, 0.3);
    glow.fillCircle(x, GROUND_Y - 272, 20);
    glow.fillStyle(COLORS.flameLight);
    glow.fillCircle(x, GROUND_Y - 272, 7);
  }
  scene.tweens.add({ targets: glow, alpha: 1, duration: 2000 });
}

export const LEVEL_STREETS = {
  goalName: 'festival gate',
  winMessage: 'The streets sparkle again.',
  itemName: 'Lanterns',
  itemTexture: 'lantern',
  darkness: 0.7,
  width: WIDTH,
  goalX: GATE_X,
  playerStart: { x: 140, y: 500 },
  platformColor: 0x7a3b55,
  buildBackground,
  restoreLight,
  checkpoints: [1400, 2800],
  // [type, x, y]
  powerUps: [
    ['health', 1500, 590],
    ['life', 2150, 180],
    ['shield', 2900, 590],
  ],
  // [start x, left limit, right limit, speed]
  carts: [
    [1100, 700, 1150, 110],
    [2000, 1750, 2250, 140],
    [2500, 2350, 2700, 120],
    [3400, 3100, 3550, 160],
  ],
  // [centre x, centre y, width, height]
  platforms: [
    [2000, 670, 4000, 100],
    [500, 500, 190, 24],
    [780, 390, 170, 24],
    [1600, 490, 180, 24],
    [1860, 380, 170, 24],
    [2130, 270, 170, 24],
    [2600, 480, 200, 24],
    [3050, 420, 180, 24],
    [3300, 310, 170, 24],
  ],
  items: {
    // The main collectibles (lanterns on this level)
    diyas: [
      [500, 458], [780, 348], [1250, 570], [1600, 448],
      [2130, 228], [2600, 438], [3050, 378], [3300, 268],
    ],
    coins: [
      [300, 590], [360, 590], [900, 590], [960, 590],
      [1860, 338], [2000, 510], [2400, 590], [2460, 590],
      [3600, 590],
    ],
    // [type, x, y, left limit, right limit]
    enemies: [
      ['bat', 1000, 320, 880, 1250],
      ['bat', 2350, 370, 2250, 2500],
      ['shadow', 2950, 598, 2850, 3050],
    ],
  },
};
