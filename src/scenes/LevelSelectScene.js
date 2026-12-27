import { Scene } from 'phaser';
import { isUnlocked, LEVELS } from '../levels/index.js';
import { loadSave } from '../systems/SaveManager.js';
import { createButton } from '../ui/Buttons.js';
import { drawThumbnail } from '../ui/Thumbnails.js';
import { COLORS, FONT_FAMILY, SCENES, TEXT_COLORS } from '../config.js';

export default class LevelSelectScene extends Scene {
  constructor() {
    super(SCENES.levelSelect);
  }

  create() {
    const save = loadSave();
    const done = LEVELS.filter((level) => save.levels[level.id]).length;

    const sky = this.add.graphics();
    sky.fillGradientStyle(0x070316, 0x070316, 0x3b1d6e, 0x3b1d6e, 1);
    sky.fillRect(0, 0, 1280, 720);

    this.addText(640, 55, 'Choose a Level', 52, TEXT_COLORS.gold);
    this.addText(640, 108, `Completed: ${done} / ${LEVELS.length}`, 26, TEXT_COLORS.white);

    // Two rows of five cards
    LEVELS.forEach((level, index) => {
      const x = 160 + (index % 5) * 240;
      const y = 260 + Math.floor(index / 5) * 250;
      this.createCard(x, y, level, save);
    });

    const back = () => this.scene.start(SCENES.menu);
    createButton(this, 640, 665, 'Back', back, 240, 60);
    this.input.keyboard.on('keydown-ESC', back);
  }

  addText(x, y, text, size, color) {
    return this.add
      .text(x, y, text, {
        fontFamily: FONT_FAMILY,
        fontSize: `${size}px`,
        color,
        align: 'center',
        wordWrap: { width: 800 },
      })
      .setOrigin(0.5);
  }

  createCard(x, y, level, save) {
    const open = isUnlocked(level.id, save);
    const result = save.levels[level.id];

    const card = this.add.rectangle(x, y, 216, 230, COLORS.midnight).setStrokeStyle(3, COLORS.gold);
    drawThumbnail(this, x, y - 49, level.id);
    this.addText(x, y + 28, `Level ${level.number}`, 22, TEXT_COLORS.gold);
    this.addText(x, y + 58, level.name, 18, TEXT_COLORS.white);

    if (result) {
      const stars = '★'.repeat(result.stars) + '☆'.repeat(3 - result.stars);
      this.addText(x, y + 90, `✓ ${stars}`, 24, TEXT_COLORS.gold);
    }

    if (!open) {
      this.add.rectangle(x, y - 49, 200, 110, 0x000000, 0.65);
      this.drawLock(x, y - 49);
      const reason = level.config ? 'Locked' : 'Coming soon';
      this.addText(x, y + 90, reason, 18, '#a99fc4');
      return;
    }

    card.setInteractive({ useHandCursor: true });
    card.on('pointerover', () => card.setFillStyle(COLORS.deepPurple));
    card.on('pointerout', () => card.setFillStyle(COLORS.midnight));
    card.on('pointerup', () => {
      this.registry.set('level', level.id);
      this.scene.start(SCENES.game);
    });
  }

  drawLock(x, y) {
    const g = this.add.graphics({ x, y });
    g.lineStyle(6, COLORS.gold);
    g.beginPath();
    g.arc(0, -6, 13, Math.PI, 0);
    g.strokePath();
    g.fillStyle(COLORS.gold);
    g.fillRoundedRect(-20, -6, 40, 30, 6);
    g.fillStyle(COLORS.midnight);
    g.fillCircle(0, 8, 5);
  }
}
