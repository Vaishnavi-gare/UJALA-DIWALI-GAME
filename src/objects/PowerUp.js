import { COLORS, FONT_FAMILY, PLAYER_SETTINGS, TEXT_COLORS } from '../config.js';

// [type, x, y]
const POSITIONS = [
  ['health', 1450, 590],
  ['life', 1880, 200],
  ['shield', 2160, 590],
  ['light', 2650, 590],
];

const SHIELD_TIME = 8000;

const ICONS = {
  health: (g) => {
    g.fillStyle(0xff3d6e);
    g.fillCircle(13, 15, 9);
    g.fillCircle(27, 15, 9);
    g.fillTriangle(5, 19, 35, 19, 20, 36);
  },
  life: (g) => {
    g.fillStyle(0x2fbf71);
    g.fillCircle(20, 20, 18);
    g.fillStyle(COLORS.white);
    g.fillRect(16, 9, 8, 22);
    g.fillRect(9, 16, 22, 8);
  },
  shield: (g) => {
    g.fillStyle(0x4cc9f0);
    g.fillRoundedRect(6, 4, 28, 20, 4);
    g.fillTriangle(6, 22, 34, 22, 20, 38);
    g.fillStyle(COLORS.white);
    g.fillRect(18, 9, 4, 20);
  },
  light: (g) => {
    const points = [];
    for (let i = 0; i < 10; i += 1) {
      const radius = i % 2 === 0 ? 19 : 8;
      const angle = (Math.PI * i) / 5 - Math.PI / 2;
      points.push({ x: 20 + Math.cos(angle) * radius, y: 20 + Math.sin(angle) * radius });
    }
    g.fillStyle(COLORS.gold);
    g.fillPoints(points, true);
  },
};

export default class PowerUps {
  constructor(scene) {
    this.scene = scene;
    this.shieldUntil = 0;
    this.group = scene.physics.add.staticGroup();

    POSITIONS.forEach(([type, x, y]) => this.create(type, x, y));

    this.aura = scene.add
      .circle(0, 0, 65, 0x4cc9f0, 0.2)
      .setStrokeStyle(4, 0x4cc9f0)
      .setDepth(3)
      .setVisible(false);

    scene.physics.add.overlap(scene.player, this.group, (player, item) => this.collect(item));
  }

  create(type, x, y) {
    const key = `power-${type}`;
    if (!this.scene.textures.exists(key)) {
      const g = this.scene.make.graphics({ add: false });
      ICONS[type](g);
      g.generateTexture(key, 40, 40);
      g.destroy();
    }

    const item = this.group.create(x, y, key);
    item.setData('type', type);
    this.scene.tweens.add({
      targets: item,
      y: y - 10,
      duration: 700,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  collect(item) {
    const { scene } = this;
    const { health } = scene;
    const type = item.getData('type');

    // Keep the heart for later if health is already full
    if (type === 'health' && health.health >= PLAYER_SETTINGS.maxHealth) return;

    const { x, y } = item;
    scene.tweens.killTweensOf(item);
    item.destroy();
    let message = '';

    if (type === 'health') {
      health.health += 1;
      message = 'Health restored!';
    } else if (type === 'life') {
      health.lives += 1;
      message = 'Extra life!';
    } else if (type === 'shield') {
      this.shieldUntil = scene.time.now + SHIELD_TIME;
      health.invincibleUntil = this.shieldUntil;
      message = 'Protected for 8 seconds!';
    } else {
      this.releaseLight();
      message = 'Magical light!';
    }

    health.updateHud();
    this.showMessage(x, y, message);
  }

  releaseLight() {
    const { scene } = this;
    scene.cameras.main.flash(500, 255, 220, 120);

    [...scene.enemies.getChildren()]
      .filter((enemy) => Math.abs(enemy.x - scene.player.x) < 700)
      .forEach((enemy) => {
        const { x, y } = enemy;
        enemy.destroy();
        scene.showReward(x, y, 50, COLORS.gold);
      });
  }

  showMessage(x, y, message) {
    const label = this.scene.add
      .text(x, y - 40, message, {
        fontFamily: FONT_FAMILY,
        fontSize: '26px',
        color: TEXT_COLORS.white,
      })
      .setOrigin(0.5)
      .setDepth(5);
    this.scene.tweens.add({
      targets: label,
      y: y - 120,
      alpha: 0,
      duration: 1500,
      onComplete: () => label.destroy(),
    });
  }

  update() {
    const active = this.scene.time.now < this.shieldUntil;
    this.aura.setVisible(active);
    if (active) this.aura.setPosition(this.scene.player.x, this.scene.player.y);
  }
}