import { saveLevelComplete } from './SaveManager.js';
import { createButton } from '../ui/Buttons.js';
import { COLORS, FONT_FAMILY, SCENES, TEXT_COLORS } from '../config.js';

const GOAL_X = 3750;
const GROUND_Y = 620;

export default class LevelGoal {
  constructor(scene, level) {
    this.scene = scene;
    this.level = level;
    this.isComplete = false;
    this.nextHintAt = 0;
  }

  update() {
    const { scene } = this;
    if (this.isComplete || scene.player.x < GOAL_X - 100) return;

    if (scene.diyaCount < scene.totalDiyas) {
      this.showHint();
      return;
    }
    this.complete();
  }

  showHint() {
    const { scene } = this;
    if (scene.time.now < this.nextHintAt) return;
    this.nextHintAt = scene.time.now + 2500;

    const hint = scene.add
      .text(640, 200, `Find all the diyas first (${scene.diyaCount} / ${scene.totalDiyas})`, {
        fontFamily: FONT_FAMILY,
        fontSize: '34px',
        color: TEXT_COLORS.white,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(10);
    scene.tweens.add({
      targets: hint,
      alpha: 0,
      delay: 1500,
      duration: 600,
      onComplete: () => hint.destroy(),
    });
  }

  complete() {
    const { scene } = this;
    this.isComplete = true;
    scene.physics.pause();
    scene.player.body.reset(scene.player.x, 565);
    scene.player.setAlpha(1).setFlipX(false);
    scene.player.playAction('victory');

    const save = saveLevelComplete(this.level.number, scene.score);

    if (this.level.restoreLight) this.level.restoreLight(scene);
    else this.lightVillage();

    this.lightPath();
    this.startFireworks();
    scene.time.delayedCall(3000, () => this.showPanel(save.bestScore));
  }

  lightVillage() {
    const { scene } = this;
    const { scrollX } = scene.cameras.main;

    const windows = scene.add.graphics().setScrollFactor(0.6).setDepth(0.5).setAlpha(0);
    windows.fillStyle(COLORS.gold);
    for (let i = 0, x = 60; x < 2912; i += 1, x += 300) {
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

  lightPath() {
    const { scene } = this;

    for (let x = 300, i = 0; x < 3600; x += 220, i += 1) {
      scene.time.delayedCall(i * 100, () => {
        scene.add.circle(x, GROUND_Y - 24, 22, COLORS.saffron, 0.3).setDepth(1.5);
        scene.add.ellipse(x, GROUND_Y - 26, 10, 22, COLORS.orange).setDepth(1.5);
      });
    }
  }

  startFireworks() {
    const { scene } = this;
    const fireworks = scene.add
      .particles(0, 0, 'collect-spark', {
        lifespan: 1200,
        speed: { min: 60, max: 220 },
        scale: { start: 1, end: 0 },
        gravityY: 120,
        blendMode: 'ADD',
        emitting: false,
      })
      .setScrollFactor(0)
      .setDepth(8);
    const colors = [COLORS.gold, COLORS.orange, 0xff4fd8, 0x5ce1ff];

    scene.time.addEvent({
      delay: 500,
      loop: true,
      callback: () => {
        fireworks.setParticleTint(colors[Math.floor(Math.random() * colors.length)]);
        fireworks.explode(45, 150 + Math.random() * 980, 100 + Math.random() * 220);
      },
    });
  }

  // One to three stars, based on coins collected and enemies stomped
  getStars() {
    const { diyas, coins, enemies } = this.level.items;
    const extra = this.scene.score - diyas.length * 100;
    const ratio = extra / (coins.length * 10 + enemies.length * 50);
    const count = ratio >= 0.85 ? 3 : ratio >= 0.5 ? 2 : 1;
    return '★'.repeat(count) + '☆'.repeat(3 - count);
  }

  showPanel(bestScore) {
    const { scene } = this;
    const style = { fontFamily: FONT_FAMILY, fontSize: '32px', color: TEXT_COLORS.white };
    const message = this.level.winMessage || 'The village shines again.';

    const shade = scene.add.rectangle(640, 360, 1280, 720, 0x000000, 0.45).setInteractive();
    const box = scene.add
      .rectangle(640, 360, 700, 480, COLORS.midnight, 0.95)
      .setStrokeStyle(5, COLORS.gold);
    const title = scene.add
      .text(640, 180, 'Level Complete!', { ...style, fontSize: '60px', color: TEXT_COLORS.gold })
      .setOrigin(0.5);
    const details = scene.add
      .text(640, 300, `${message}\n${this.getStars()}\nScore: ${scene.score}\nBest score: ${bestScore}`, {
        ...style,
        align: 'center',
        lineSpacing: 2,
      })
      .setOrigin(0.5);

    const items = [shade, box, title, details];

    if (this.level.number === 1) {
      items.push(
        createButton(scene, 475, 430, 'Play Again', () => scene.scene.restart(), 300),
        createButton(scene, 805, 430, 'Next Level', () => {
          scene.registry.set('level', 2);
          scene.scene.restart();
        }, 300),
      );
    } else {
      items.push(createButton(scene, 640, 430, 'Play Again', () => scene.scene.restart()));
    }

    items.push(createButton(scene, 640, 525, 'Main Menu', () => scene.scene.start(SCENES.menu)));
    items.forEach((item) => item.setScrollFactor(0).setDepth(20));
  }
}