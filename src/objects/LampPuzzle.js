import { createTextures } from './LockedDoors.js';
import { COLORS, FONT_FAMILY, TEXT_COLORS } from '../config.js';

// Light the lamps in order (one dot, two dots, three dots) to open the gate
export default class LampPuzzle {
  constructor(scene, level) {
    this.scene = scene;
    this.lamps = [];
    if (!level.lampGate) return;
    createTextures(scene);

    const { x: gateX, lamps } = level.lampGate;
    this.gate = scene.physics.add.staticImage(gateX, 310, 'door').setDepth(2).setTint(0x9a8aff);
    scene.physics.add.collider(scene.player, this.gate, () => this.hint());

    this.lit = 0;
    this.nextHintAt = 0;
    this.lamps = lamps.map(([x, y, order]) => {
      scene.add.rectangle(x, y + 12, 30, 22, 0x8a7040).setDepth(2);
      const flame = scene.add.ellipse(x, y - 8, 14, 24, 0x555066).setDepth(2);
      for (let i = 0; i < order; i += 1) {
        scene.add.circle(x + (i - (order - 1) / 2) * 12, y - 34, 4, COLORS.white).setDepth(2);
      }
      return { x, y, order, flame, touching: false };
    });

    this.text = scene.add
      .text(1250, 145, '', { fontFamily: FONT_FAMILY, fontSize: '28px', color: TEXT_COLORS.gold })
      .setOrigin(1, 0)
      .setScrollFactor(0);
    this.updateText();
  }

  update() {
    const { player } = this.scene;
    this.lamps.forEach((lamp) => {
      const touching = Math.abs(player.x - lamp.x) < 34 && Math.abs(player.y - lamp.y) < 60;
      // React only at the moment the hero arrives
      if (touching && !lamp.touching) this.touch(lamp);
      lamp.touching = touching;
    });
  }

  touch(lamp) {
    if (this.lit === this.lamps.length || lamp.order <= this.lit) return;

    if (lamp.order !== this.lit + 1) {
      this.lit = 0;
      this.lamps.forEach((item) => item.flame.setFillStyle(0x555066));
      this.say(lamp.x, lamp.y, 'Wrong order! Start with one dot.');
    } else {
      this.lit += 1;
      lamp.flame.setFillStyle(COLORS.orange);
      if (this.lit === this.lamps.length) {
        this.say(lamp.x, lamp.y, 'The blue gate is open!');
        this.gate.body.enable = false;
        this.scene.tweens.add({ targets: this.gate, y: -320, duration: 900 });
      }
    }
    this.updateText();
  }

  hint() {
    if (this.scene.time.now < this.nextHintAt) return;
    this.nextHintAt = this.scene.time.now + 2500;
    this.say(this.gate.x, 470, 'Light the lamps: 1 dot, 2 dots, 3 dots');
  }

  updateText() {
    this.text.setText(`Lamps: ${this.lit} / ${this.lamps.length}`);
  }

  say(x, y, message) {
    const label = this.scene.add
      .text(x, y - 50, message, { fontFamily: FONT_FAMILY, fontSize: '26px', color: TEXT_COLORS.white })
      .setOrigin(0.5)
      .setDepth(9);
    this.scene.tweens.add({
      targets: label,
      y: y - 110,
      alpha: 0,
      delay: 600,
      duration: 1500,
      onComplete: () => label.destroy(),
    });
  }
}
