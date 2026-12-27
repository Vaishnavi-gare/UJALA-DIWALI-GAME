import { Scene } from 'phaser';
import { COLORS, FONT_FAMILY, GAME_HEIGHT, GAME_WIDTH, SCENES, TEXT_COLORS } from '../config.js';

const GROUND_Y = 620;

export default class MenuScene extends Scene {
  constructor() {
    super(SCENES.menu);
  }

  create() {
    this.createParticleTexture();
    this.createSky();
    this.createFireworks();
    this.createVillage();
    this.createLanterns();
    this.createDiyas();
    this.createFireflies();
    this.createTitle();
  }

  createParticleTexture() {
    if (this.textures.exists('spark')) return;
    const g = this.make.graphics({ add: false });
    g.fillStyle(COLORS.white, 0.35);
    g.fillCircle(8, 8, 8);
    g.fillStyle(COLORS.white, 1);
    g.fillCircle(8, 8, 4);
    g.generateTexture('spark', 16, 16);
    g.destroy();
  }

  createSky() {
    const sky = this.add.graphics();
    sky.fillGradientStyle(0x070316, 0x070316, 0x4a1d6e, 0x4a1d6e, 1);
    sky.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    for (let i = 0; i < 90; i += 1) {
      const star = this.add.circle(
        Math.random() * GAME_WIDTH,
        Math.random() * 380,
        1 + Math.random() * 1.5,
        COLORS.white,
      );
      this.tweens.add({
        targets: star,
        alpha: 0.2,
        duration: 600 + Math.random() * 1400,
        yoyo: true,
        repeat: -1,
      });
    }

    this.add.circle(1140, 110, 80, COLORS.flameLight, 0.12);
    this.add.circle(1140, 110, 50, COLORS.flameLight);
  }

  createFireworks() {
    const fireworks = this.add.particles(0, 0, 'spark', {
      lifespan: 1300,
      speed: { min: 60, max: 210 },
      scale: { start: 0.8, end: 0 },
      gravityY: 110,
      blendMode: 'ADD',
      emitting: false,
    });
    const colors = [COLORS.gold, COLORS.orange, 0xff4fd8, 0x5ce1ff, 0x7dff9b];

    this.time.addEvent({
      delay: 900,
      loop: true,
      callback: () => {
        const x = 100 + Math.random() * (GAME_WIDTH - 200);
        const y = 60 + Math.random() * 240;
        fireworks.setParticleTint(colors[Math.floor(Math.random() * colors.length)]);
        fireworks.explode(50, x, y);
      },
    });
  }

  createVillage() {
    const g = this.add.graphics();

    // Distant houses
    g.fillStyle(0x1d1147);
    for (let x = 0; x < GAME_WIDTH; x += 110) {
      const height = 130 + ((x / 110) % 3) * 40;
      g.fillRect(x, GROUND_Y - height, 100, height);
      g.fillTriangle(x - 5, GROUND_Y - height, x + 50, GROUND_Y - height - 45, x + 105, GROUND_Y - height);
    }

    this.drawTemple(g);
    this.drawHouse(g, 40, 220, 200, 0x8a3b5e);
    this.drawHouse(g, 290, 180, 160, 0x9c5a2e);
    this.drawHouse(g, 810, 180, 170, 0x2f5d7c);
    this.drawHouse(g, 1030, 210, 210, 0x6b3a7d);

    // Ground
    g.fillStyle(0x24123a);
    g.fillRect(0, GROUND_Y, GAME_WIDTH, GAME_HEIGHT - GROUND_Y);
    g.fillStyle(COLORS.gold, 0.6);
    g.fillRect(0, GROUND_Y, GAME_WIDTH, 4);
  }

  drawTemple(g) {
    g.fillStyle(0xa8552f);
    g.fillRect(540, 490, 200, 130);
    g.fillStyle(0xc96a32);
    g.fillTriangle(565, 490, 640, 320, 715, 490);
    g.fillStyle(COLORS.gold);
    g.fillRect(530, 482, 220, 12);
    g.fillCircle(640, 318, 10);
    g.fillRect(638, 270, 4, 45);
    g.fillStyle(COLORS.red);
    g.fillTriangle(642, 270, 690, 283, 642, 296);
    g.fillStyle(0xffb347);
    g.fillRoundedRect(610, 530, 60, 90, { tl: 30, tr: 30, bl: 0, br: 0 });
  }

  drawHouse(g, x, width, height, wallColor) {
    const top = GROUND_Y - height;

    g.fillStyle(wallColor);
    g.fillRect(x, top, width, height);
    g.fillStyle(COLORS.red);
    g.fillTriangle(x - 18, top, x + width / 2, top - 60, x + width + 18, top);

    // Glowing windows
    [x + 22, x + width - 58].forEach((windowX) => {
      g.fillStyle(COLORS.gold);
      g.fillRect(windowX, top + 50, 36, 40);
      g.lineStyle(4, 0x4a1c1c);
      g.strokeRect(windowX, top + 50, 36, 40);
      g.lineBetween(windowX + 18, top + 50, windowX + 18, top + 90);
    });

    // Door
    g.fillStyle(0x4a1c1c);
    g.fillRoundedRect(x + width / 2 - 24, GROUND_Y - 80, 48, 80, { tl: 24, tr: 24, bl: 0, br: 0 });

    // Marigold garland
    for (let i = 0; i <= 12; i += 1) {
      g.fillStyle(i % 2 === 0 ? COLORS.saffron : COLORS.gold);
      g.fillCircle(x + (width * i) / 12, top + 10 + Math.sin((Math.PI * i) / 12) * 18, 7);
    }
  }

  createLanterns() {
    [90, 320, 960, 1220].forEach((x, index) => {
      const string = this.add.rectangle(0, 40, 2, 80, COLORS.gold);
      const glow = this.add.circle(0, 105, 45, COLORS.saffron, 0.2);
      const body = this.add.ellipse(0, 105, 44, 54, index % 2 === 0 ? COLORS.magenta : COLORS.orange);
      const cap = this.add.rectangle(0, 78, 26, 8, COLORS.gold);
      const tassel = this.add.rectangle(0, 144, 6, 24, COLORS.gold);
      const lantern = this.add.container(x, -5, [string, glow, body, cap, tassel]).setAngle(-6);

      this.tweens.add({
        targets: lantern,
        angle: 6,
        duration: 1600 + index * 200,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    });
  }

  createDiyas() {
    for (let x = 80; x <= 1200; x += 140) {
      const glow = this.add.circle(x, 650, 28, COLORS.saffron, 0.25);
      const flame = this.add.ellipse(x, 650, 14, 28, COLORS.orange);
      const bowl = this.add.graphics();
      bowl.fillStyle(COLORS.clay);
      bowl.slice(x, 664, 30, 0, Math.PI, false);
      bowl.fillPath();

      this.tweens.add({
        targets: [glow, flame],
        scaleX: 1.2,
        scaleY: 1.15,
        duration: 250 + Math.random() * 300,
        yoyo: true,
        repeat: -1,
      });
    }
  }

  createFireflies() {
    this.add.particles(0, 0, 'spark', {
      x: { min: 0, max: GAME_WIDTH },
      y: { min: 300, max: GAME_HEIGHT },
      lifespan: 4000,
      speedX: { min: -15, max: 15 },
      speedY: { min: -35, max: -10 },
      scale: { start: 0.5, end: 0 },
      tint: COLORS.gold,
      frequency: 180,
      blendMode: 'ADD',
    });
  }

  createTitle() {
    this.add
      .text(GAME_WIDTH / 2, 125, 'UJALA', {
        fontFamily: FONT_FAMILY,
        fontSize: '120px',
        color: TEXT_COLORS.gold,
        stroke: TEXT_COLORS.magenta,
        strokeThickness: 10,
      })
      .setOrigin(0.5);

    this.add
      .text(GAME_WIDTH / 2, 215, 'The Last Light of Diwali', {
        fontFamily: FONT_FAMILY,
        fontSize: '36px',
        color: TEXT_COLORS.white,
      })
      .setOrigin(0.5);
  }
}