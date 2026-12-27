import { Scene } from 'phaser';
import { createButton } from '../ui/Buttons.js';
import { FONT_FAMILY, SCENES, TEXT_COLORS } from '../config.js';

// Shows story pages on top of the game
export default class StoryScene extends Scene {
  constructor() {
    super('StoryScene');
  }

  create({ pages }) {
    let page = 0;

    this.add.rectangle(640, 360, 1280, 720, 0x05020f, 0.96).setInteractive();
    const story = this.add
      .text(640, 300, pages[page], {
        fontFamily: FONT_FAMILY,
        fontSize: '40px',
        color: TEXT_COLORS.gold,
        align: 'center',
        lineSpacing: 18,
      })
      .setOrigin(0.5);

    const next = () => {
      page += 1;
      if (page < pages.length) {
        story.setText(pages[page]);
        return;
      }
      this.scene.resume(SCENES.game);
      this.scene.stop();
    };

    createButton(this, 640, 560, 'Continue', next);
    this.input.keyboard.on('keydown-ENTER', next);
  }
}