import { saveLevelComplete } from './SaveManager.js';
import { createButton } from '../ui/Buttons.js';
import { getNextLevelId } from '../levels/index.js';
import { COLORS, FONT_FAMILY, SCENES, TEXT_COLORS } from '../config.js';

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
    if (this.isComplete || scene.player.x < this.level.goalX - 100) return;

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
      .text(640, 200, `Find all the ${scene.itemName.toLowerCase()} first (${scene.diyaCount} / ${scene.totalDiyas})`, {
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

    const save = saveLevelComplete(this.level.id, scene.score, this.getStars());

    this.level.restoreLight(scene);

    if (!this.level.water) this.lightPath();
    this.startFireworks();
    scene.time.delayedCall(3000, () => this.showPanel(save.levels[this.level.id].score));
  }

  lightPath() {
    const { scene } = this;

    for (let x = 300, i = 0; x < this.level.goalX - 150; x += 220, i += 1) {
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
    return count;
  }

  showPanel(bestScore) {
    const { scene } = this;
    const style = { fontFamily: FONT_FAMILY, fontSize: '32px', color: TEXT_COLORS.white };
    const stars = this.getStars();
    const starText = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    const diyas = `${scene.itemName}: ${scene.diyaCount} / ${scene.totalDiyas}`;

    const shade = scene.add.rectangle(640, 360, 1280, 720, 0x000000, 0.45).setInteractive();
    const box = scene.add
      .rectangle(640, 360, 700, 480, COLORS.midnight, 0.95)
      .setStrokeStyle(5, COLORS.gold);
    const title = scene.add
      .text(640, 180, 'Level Complete!', { ...style, fontSize: '60px', color: TEXT_COLORS.gold })
      .setOrigin(0.5);
    const details = scene.add
      .text(640, 300, `${this.level.winMessage}\n${starText}\n${diyas}\nScore: ${scene.score}   Best: ${bestScore}`, {
        ...style,
        align: 'center',
        lineSpacing: 2,
      })
      .setOrigin(0.5);

    const items = [shade, box, title, details];

    const nextId = getNextLevelId(this.level.id);
    const replay = () => scene.scene.restart();

    if (nextId) {
      items.push(
        createButton(scene, 475, 430, 'Replay', replay, 300),
        createButton(scene, 805, 430, 'Next Level', () => {
          scene.registry.set('level', nextId);
          scene.scene.restart();
        }, 300),
      );
    } else {
      items.push(createButton(scene, 640, 430, 'Replay', replay));
    }

    items.push(
      createButton(scene, 475, 525, 'Levels', () => scene.scene.start(SCENES.levelSelect), 300),
      createButton(scene, 805, 525, 'Main Menu', () => scene.scene.start(SCENES.menu), 300),
    );
    items.forEach((item) => item.setScrollFactor(0).setDepth(20));
  }
}