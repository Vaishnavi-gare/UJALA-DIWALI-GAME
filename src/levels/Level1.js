import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../config.js';
import { LEVEL_1_ITEMS } from './Level1Items.js';

const GROUND_Y = 620;

const GOAL_X = 3750;

export const LEVEL_1 = {
  id: 'village',
  name: 'The Forgotten Village',
  goalName: 'temple',
  winMessage: 'The village shines again.',
  showIntro: true,
  width: 4000,
  goalX: GOAL_X,
  platformColor: 0x5a321f,
  items: LEVEL_1_ITEMS,
  checkpoints: [1400, 2800],
  // [type, x, y]
  powerUps: [
    ['health', 1450, 590],
    ['life', 1880, 200],
    ['shield', 2160, 590],
    ['light', 2650, 590],
  ],
  // These point to the functions further down this file
  buildBackground: buildLevel1Background,
  restoreLight: lightVillage,
  playerStart: { x: 140, y: 500 },
  // [centre x, centre y, width, height]
  platforms: [
    [2000, 670, 4000, 100],
    [520, 510, 200, 24],
    [820, 400, 200, 24],
    [1180, 500, 240, 24],
    [1600, 480, 180, 24],
    [1880, 370, 180, 24],
    [2160, 280, 220, 24],
    [2600, 510, 260, 24],
    [2950, 410, 200, 24],
    [3280, 500, 220, 24],
  ],
};

// A layer with a smaller scroll value moves more slowly (parallax)
function createLayer(scene, scroll) {
  return scene.add.graphics().setScrollFactor(scroll);
}

function layerWidth(scroll) {
  return (LEVEL_1.width - GAME_WIDTH) * scroll + GAME_WIDTH;
}

function drawSky(scene) {
  const sky = createLayer(scene, 0);
  sky.fillGradientStyle(0x050210, 0x050210, 0x2a1650, 0x2a1650, 1);
  sky.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  for (let i = 0; i < 80; i += 1) {
    sky.fillStyle(COLORS.white, 0.3 + Math.random() * 0.6);
    sky.fillCircle(Math.random() * GAME_WIDTH, Math.random() * 400, 1.5);
  }

  sky.fillStyle(COLORS.flameLight, 0.12);
  sky.fillCircle(1100, 120, 75);
  sky.fillStyle(COLORS.flameLight, 0.9);
  sky.fillCircle(1100, 120, 46);
}

function drawDistantRoofs(scene) {
  const g = createLayer(scene, 0.25);
  g.fillStyle(0x180d38);

  for (let x = 0; x < layerWidth(0.25); x += 120) {
    const height = 170 + ((x / 120) % 3) * 45;
    g.fillRect(x, GROUND_Y - height, 112, height);
    g.fillTriangle(x - 6, GROUND_Y - height, x + 56, GROUND_Y - height - 50, x + 118, GROUND_Y - height);
  }
}

function drawDarkHouses(scene) {
  const g = createLayer(scene, 0.6);
  const walls = [0x3a2248, 0x43291f, 0x1f3048, 0x32204f];

  for (let i = 0, x = 60; x < layerWidth(0.6); i += 1, x += 300) {
    const height = 170 + (i % 3) * 25;
    const top = GROUND_Y - height;

    g.fillStyle(walls[i % walls.length]);
    g.fillRect(x, top, 190, height);
    g.fillStyle(0x3d0f1c);
    g.fillTriangle(x - 16, top, x + 95, top - 60, x + 206, top);
    g.fillStyle(0x0c0718);
    g.fillRect(x + 24, top + 45, 36, 40);
    g.fillRect(x + 130, top + 45, 36, 40);
    g.fillRoundedRect(x + 71, GROUND_Y - 80, 48, 80, { tl: 24, tr: 24, bl: 0, br: 0 });
  }
}

function drawTemple(g, x) {
  g.fillStyle(0x4a2a35);
  g.fillRect(x - 100, GROUND_Y - 150, 200, 150);
  g.fillTriangle(x - 75, GROUND_Y - 150, x, GROUND_Y - 330, x + 75, GROUND_Y - 150);
  g.fillStyle(0x8a7040);
  g.fillRect(x - 112, GROUND_Y - 158, 224, 12);
  g.fillCircle(x, GROUND_Y - 332, 10);
  g.fillStyle(0x0c0718);
  g.fillRoundedRect(x - 32, GROUND_Y - 95, 64, 95, { tl: 32, tr: 32, bl: 0, br: 0 });
}

export function buildLevel1Background(scene) {
  drawSky(scene);
  drawDistantRoofs(scene);
  drawDarkHouses(scene);

  const front = createLayer(scene, 1);
  drawTemple(front, GOAL_X);

  // Unlit diyas along the path
  front.fillStyle(0x6b341c);
  for (let x = 300; x < LEVEL_1.width - 400; x += 220) {
    front.slice(x, GROUND_Y - 14, 18, 0, Math.PI, false);
    front.fillPath();
  }
}

// Turns on the windows and the temple door when the level is won
function lightVillage(scene) {
  const { scrollX } = scene.cameras.main;

  const windows = scene.add.graphics().setScrollFactor(0.6).setDepth(0.5).setAlpha(0);
  windows.fillStyle(COLORS.gold);
  for (let i = 0, x = 60; x < layerWidth(0.6); i += 1, x += 300) {
    const top = GROUND_Y - (170 + (i % 3) * 25);
    [x + 24, x + 130].forEach((windowX) => {
      const screenX = windowX + 18 - scrollX * 0.6;
      if (Math.abs(screenX - (GOAL_X - scrollX)) > 130) {
        windows.fillRect(windowX, top + 45, 36, 40);
      }
    });
  }

  const door = scene.add.graphics().setDepth(0.6).setAlpha(0);
  door.fillStyle(0xffb347);
  door.fillRoundedRect(GOAL_X - 32, GROUND_Y - 95, 64, 95, { tl: 32, tr: 32, bl: 0, br: 0 });

  scene.tweens.add({ targets: [windows, door], alpha: 1, duration: 2000 });
}
