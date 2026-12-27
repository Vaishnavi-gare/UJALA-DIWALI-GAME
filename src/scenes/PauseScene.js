import { Scene } from 'phaser';
import { createButton } from '../ui/Buttons.js';
import { FONT_FAMILY, SCENES, TEXT_COLORS } from '../config.js';

export default class PauseScene extends Scene {
  constructor() {
    super(SCENES.pause);
  }

  create() {
    this.add.rectangle(640, 360, 1280, 720, 0x000000, 0.7).setInteractive();
    this.add
      .text(640, 190, 'Paused', {
        fontFamily: FONT_FAMILY,
        fontSize: '72px',
        color: TEXT_COLORS.gold,
      })
      .setOrigin(0.5);

    const resume = () => {
      this.scene.resume(SCENES.game);
      this.scene.stop();
    };

    createButton(this, 640, 320, 'Resume', resume);
    createButton(this, 640, 420, 'Restart', () => {
      this.scene.get(SCENES.game).scene.restart();
      this.scene.stop();
    });
    createButton(this, 640, 520, 'Main Menu', () => {
      this.scene.stop(SCENES.game);
      this.scene.start(SCENES.menu);
    });

    this.input.keyboard.on('keydown-P', resume);
    this.input.keyboard.on('keydown-ESC', resume);
  }
}