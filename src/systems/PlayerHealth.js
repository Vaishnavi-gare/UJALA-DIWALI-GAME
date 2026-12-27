import { createButton } from '../ui/Buttons.js';
import { COLORS, FONT_FAMILY, PLAYER_SETTINGS, SCENES, TEXT_COLORS } from '../config.js';

export default class PlayerHealth {
  constructor(scene, player, start) {
    this.scene = scene;
    this.player = player;
    this.spawn = { ...start };
    this.health = PLAYER_SETTINGS.maxHealth;
    this.lives = PLAYER_SETTINGS.startingLives;
    this.invincibleUntil = 0;
    this.stunUntil = 0;
    this.isOver = false;

    this.hudText = scene.add
      .text(30, 85, '', { fontFamily: FONT_FAMILY, fontSize: '30px', color: '#ff5c7a' })
      .setScrollFactor(0);
    this.updateHud();

    this.checkpoints = scene.level.checkpoints.map((x) => {
      scene.add.rectangle(x, 585, 8, 70, 0x8a7040);
      const lamp = scene.add.circle(x, 545, 14, 0x555066);
      return { x, lamp, reached: false };
    });
  }

  updateHud() {
    const hearts = '♥'.repeat(this.health) + '♡'.repeat(PLAYER_SETTINGS.maxHealth - this.health);
    this.hudText.setText(`${hearts}   Lives: ${this.lives}`);
  }

  isStunned() {
    return this.scene.time.now < this.stunUntil;
  }

  checkCheckpoints() {
    this.checkpoints.forEach((point) => {
      if (point.reached || this.player.x < point.x) return;
      point.reached = true;
      point.lamp.setFillStyle(COLORS.gold);
      this.spawn = { x: point.x, y: 500 };

      const label = this.scene.add
        .text(point.x, 505, 'Checkpoint!', {
          fontFamily: FONT_FAMILY,
          fontSize: '24px',
          color: TEXT_COLORS.gold,
        })
        .setOrigin(0.5);
      this.scene.tweens.add({ targets: label, y: 440, alpha: 0, duration: 1500 });
    });
  }

  damage(fromX) {
    const now = this.scene.time.now;
    if (this.isOver || now < this.invincibleUntil) return;

    this.health -= 1;
    this.invincibleUntil = now + 1500;
    this.scene.cameras.main.shake(200, 0.008);

    if (this.health <= 0) {
      this.loseLife();
      return;
    }

    this.updateHud();
    this.stunUntil = now + 300;
    this.player.setVelocity(this.player.x < fromX ? -220 : 220, -260);
    this.player.playAction('hurt');
    this.blink();
  }

  // Falling in water costs a heart and returns the hero to the bank
  drown(bankX) {
    if (this.isOver) return;
    const now = this.scene.time.now;
    if (now >= this.invincibleUntil) this.health -= 1;

    if (this.health <= 0) {
      this.loseLife();
      return;
    }

    this.updateHud();
    this.player.body.reset(bankX, 500);
    this.invincibleUntil = Math.max(this.invincibleUntil, now + 1500);
    this.blink();
  }

  loseLife() {
    this.lives -= 1;

    if (this.lives <= 0) {
      this.health = 0;
      this.updateHud();
      this.showGameOver();
      return;
    }

    this.health = PLAYER_SETTINGS.maxHealth;
    this.updateHud();
    this.player.body.reset(this.spawn.x, this.spawn.y);
    this.invincibleUntil = this.scene.time.now + 2000;
    this.blink();
  }

  blink() {
    this.scene.tweens.killTweensOf(this.player);
    this.player.setAlpha(1);
    this.scene.tweens.add({
      targets: this.player,
      alpha: 0.3,
      duration: 125,
      yoyo: true,
      repeat: 5,
    });
  }

  showGameOver() {
    const { scene } = this;
    this.isOver = true;
    scene.physics.pause();
    this.player.playAction('hurt');

    const shade = scene.add.rectangle(640, 360, 1280, 720, 0x000000, 0.75);
    const title = scene.add
      .text(640, 230, 'Game Over', {
        fontFamily: FONT_FAMILY,
        fontSize: '80px',
        color: TEXT_COLORS.gold,
      })
      .setOrigin(0.5);
    const retry = createButton(scene, 640, 380, 'Retry', () => scene.scene.restart());
    const menu = createButton(scene, 640, 480, 'Main Menu', () => scene.scene.start(SCENES.menu));

    [shade, title, retry, menu].forEach((item) => item.setScrollFactor(0).setDepth(20));
  }
}