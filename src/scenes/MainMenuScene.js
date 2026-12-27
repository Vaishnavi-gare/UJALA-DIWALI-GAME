import MenuScene from './MenuScene.js';
import { getContinueId } from '../levels/index.js';
import { loadSave } from '../systems/SaveManager.js';
import { createButton } from '../ui/Buttons.js';
import { COLORS, FONT_FAMILY, GAME_HEIGHT, GAME_WIDTH, SCENES, TEXT_COLORS } from '../config.js';

const HOW_TO_PLAY = [
  'Collect every diya to grow your light',
  'Then reach the goal at the far right',
  'Move: Arrows or A / D    Run: Shift',
  'Jump: Space (press twice to double jump)',
  'Stomp enemies from above',
  'Pause: P    Sound: M',
].join('\n');

const CREDITS = [
  'UJALA – The Last Light of Diwali',
  '',
  'Built with Phaser 3, JavaScript and Vite',
  'Artwork drawn with code',
  '',
  'Happy Diwali!',
].join('\n');

export default class MainMenuScene extends MenuScene {
  create() {
    super.create();
    this.panel = null;

    const save = loadSave();
    const playLabel = Object.keys(save.levels).length ? 'Continue' : 'Start Game';
    createButton(this, 640, 295, playLabel, () => this.startLevel(getContinueId(save)), 300);
    createButton(this, 460, 385, 'How to Play', () => this.openPanel('How to Play', HOW_TO_PLAY), 300);
    createButton(this, 820, 385, 'Credits', () => this.openPanel('Credits', CREDITS), 300);

    createButton(this, 640, 475, 'Select Level', () => this.openLevels(), 300);

    this.input.keyboard.on('keydown-ESC', () => this.closePanel());
  }

  openLevels() {
    if (!this.panel) this.scene.start(SCENES.levelSelect);
  }

  startLevel(id) {
    if (this.panel) return;
    this.registry.set('level', id);
    this.scene.start(SCENES.game);
  }

  openPanel(title, body) {
    if (this.panel) return;

    const centerX = GAME_WIDTH / 2;
    const centerY = GAME_HEIGHT / 2;

    const shade = this.add
      .rectangle(centerX, centerY, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.7)
      .setInteractive();
    const box = this.add
      .rectangle(centerX, centerY, 760, 540, COLORS.midnight)
      .setStrokeStyle(5, COLORS.gold);
    const heading = this.add
      .text(centerX, 150, title, {
        fontFamily: FONT_FAMILY,
        fontSize: '52px',
        color: TEXT_COLORS.gold,
      })
      .setOrigin(0.5);
    const content = this.add
      .text(centerX, 355, body, {
        fontFamily: FONT_FAMILY,
        fontSize: '28px',
        color: TEXT_COLORS.white,
        align: 'center',
        lineSpacing: 10,
      })
      .setOrigin(0.5);
    const closeButton = createButton(this, centerX, 565, 'Close', () => this.closePanel(), 220, 64);

    this.panel = [shade, box, heading, content, closeButton];
    this.panel.forEach((item) => item.setDepth(10));
  }

  closePanel() {
    if (!this.panel) return;
    this.panel.forEach((item) => item.destroy());
    this.panel = null;
  }
}