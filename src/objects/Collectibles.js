import { COLORS } from '../config.js';

function makeTexture(scene, key, width, height, draw) {
  if (scene.textures.exists(key)) return;
  const g = scene.make.graphics({ add: false });
  draw(g);
  g.generateTexture(key, width, height);
  g.destroy();
}

export function createCollectibleTextures(scene) {
  makeTexture(scene, 'diya', 44, 48, (g) => {
    g.fillStyle(COLORS.orange);
    g.fillEllipse(22, 16, 16, 30);
    g.fillStyle(COLORS.flameLight);
    g.fillEllipse(22, 20, 8, 16);
    g.fillStyle(COLORS.clay);
    g.slice(22, 29, 20, 0, Math.PI, false);
    g.fillPath();
    g.fillStyle(COLORS.gold);
    g.fillRect(2, 28, 40, 3);
  });

  makeTexture(scene, 'lantern', 40, 52, (g) => {
    g.fillStyle(COLORS.gold);
    g.fillRect(19, 0, 2, 8);
    g.fillRect(11, 6, 18, 5);
    g.fillStyle(COLORS.magenta);
    g.fillEllipse(20, 26, 36, 32);
    g.fillStyle(COLORS.flameLight);
    g.fillEllipse(20, 26, 14, 24);
    g.fillStyle(COLORS.gold);
    g.fillRect(11, 41, 18, 5);
    g.fillRect(18, 46, 4, 6);
  });

  makeTexture(scene, 'coin', 28, 28, (g) => {
    g.fillStyle(0xb8860b);
    g.fillCircle(14, 14, 14);
    g.fillStyle(COLORS.gold);
    g.fillCircle(14, 14, 11);
    g.fillStyle(0xb8860b);
    g.fillRect(12, 7, 4, 14);
  });

  makeTexture(scene, 'collect-spark', 10, 10, (g) => {
    g.fillStyle(COLORS.white);
    g.fillCircle(5, 5, 5);
  });
}

export function createDiya(scene, group, x, y, texture = 'diya') {
  const glow = scene.add.circle(x, y, 32, COLORS.saffron, 0.25);
  const diya = group.create(x, y, texture);
  diya.setData('glow', glow);

  scene.tweens.add({
    targets: glow,
    scale: 1.3,
    alpha: 0.5,
    duration: 600,
    yoyo: true,
    repeat: -1,
  });

  return diya;
}

export function createCoin(scene, group, x, y) {
  const coin = group.create(x, y, 'coin');

  // Squashing the width makes the coin look like it spins
  scene.tweens.add({
    targets: coin,
    scaleX: 0.15,
    duration: 350,
    yoyo: true,
    repeat: -1,
  });

  return coin;
}