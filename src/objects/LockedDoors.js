import { COLORS, FONT_FAMILY, TEXT_COLORS } from '../config.js';

export function createTextures(scene) {
  if (!scene.textures.exists('door')) {
    const g = scene.make.graphics({ add: false });
    g.fillStyle(0x5a2a14);
    g.fillRect(0, 0, 50, 620);
    g.fillStyle(COLORS.gold);
    g.fillRect(0, 0, 5, 620);
    g.fillRect(45, 0, 5, 620);
    for (let y = 20; y < 620; y += 60) g.fillRect(0, y, 50, 6);
    // Lock
    g.fillCircle(25, 550, 15);
    g.fillStyle(0x1b0f0a);
    g.fillCircle(25, 547, 5);
    g.fillRect(23, 548, 4, 11);
    g.generateTexture('door', 50, 620);
    g.destroy();
  }

  if (!scene.textures.exists('key')) {
    const g = scene.make.graphics({ add: false });
    g.lineStyle(6, COLORS.gold);
    g.strokeCircle(12, 14, 9);
    g.fillStyle(COLORS.gold);
    g.fillRect(20, 11, 24, 6);
    g.fillRect(32, 17, 5, 8);
    g.fillRect(40, 17, 4, 10);
    g.generateTexture('key', 46, 28);
    g.destroy();
  }
}

// Gates that block the way until the hero brings a key
export default class LockedDoors {
  constructor(scene, level) {
    if (!level.doors) return;
    createTextures(scene);
    this.scene = scene;
    this.count = 0;
    this.nextHintAt = 0;

    const doors = scene.physics.add.staticGroup();
    level.doors.forEach((x) => doors.create(x, 310, 'door').setDepth(2));

    const keys = scene.physics.add.staticGroup();
    level.keys.forEach(([x, y]) => keys.create(x, y, 'key').setDepth(2));

    this.text = scene.add
      .text(1250, 105, '', { fontFamily: FONT_FAMILY, fontSize: '28px', color: TEXT_COLORS.gold })
      .setOrigin(1, 0)
      .setScrollFactor(0);
    this.updateText();

    scene.physics.add.overlap(scene.player, keys, (player, key) => {
      this.say(key.x, key.y, 'Key found!');
      key.destroy();
      this.count += 1;
      this.updateText();
    });

    scene.physics.add.collider(scene.player, doors, (player, door) => this.tryOpen(door));
  }

  tryOpen(door) {
    if (this.count === 0) {
      if (this.scene.time.now < this.nextHintAt) return;
      this.nextHintAt = this.scene.time.now + 2000;
      this.say(door.x, 450, 'Locked! Find the key.');
      return;
    }

    this.count -= 1;
    this.updateText();
    this.say(door.x, 450, 'Gate opened!');
    door.body.enable = false;
    this.scene.tweens.add({ targets: door, y: -320, duration: 900, ease: 'Sine.easeIn' });
  }

  updateText() {
    this.text.setText(`Keys: ${this.count}`);
  }

  say(x, y, message) {
    const label = this.scene.add
      .text(x, y - 30, message, { fontFamily: FONT_FAMILY, fontSize: '28px', color: TEXT_COLORS.white })
      .setOrigin(0.5)
      .setDepth(9);
    this.scene.tweens.add({
      targets: label,
      y: y - 90,
      alpha: 0,
      duration: 1600,
      onComplete: () => label.destroy(),
    });
  }
}
