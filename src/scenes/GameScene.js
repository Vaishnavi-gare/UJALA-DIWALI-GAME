import { Scene } from 'phaser';
import Cart from '../objects/Cart.js';
import LockedDoors from '../objects/LockedDoors.js';
import Boats from '../objects/Boats.js';
import LampPuzzle from '../objects/LampPuzzle.js';
import SecretRoom from '../objects/SecretRoom.js';
import Enemy from '../characters/Enemy.js';
import Player from '../characters/Player.js';
import PlayerController from '../characters/PlayerController.js';
import { getLevel } from '../levels/index.js';
import { createCoin, createCollectibleTextures, createDiya } from '../objects/Collectibles.js';
import PowerUps from '../objects/PowerUp.js';
import LevelGoal from '../systems/LevelGoal.js';
import PlayerHealth from '../systems/PlayerHealth.js';
import { createButton } from '../ui/Buttons.js';
import { COLORS, FONT_FAMILY, GAME_HEIGHT, SCENES, TEXT_COLORS } from '../config.js';

export default class GameScene extends Scene {
  constructor() {
    super(SCENES.game);
  }

  create() {
    const level = getLevel(this.registry.get('level'));
    this.level = level;

    createCollectibleTextures(this);
    level.buildBackground(this);

    const platforms = level.platforms.map(([x, y, width, height]) => {
      const platform = this.add
        .rectangle(x, y, width, height, level.platformColor)
        .setStrokeStyle(3, COLORS.gold, 0.8)
        .setDepth(1);
      this.physics.add.existing(platform, true);
      return platform;
    });

    this.physics.world.setBounds(0, 0, level.width, GAME_HEIGHT);

    this.score = 0;
    this.diyaCount = 0;
    this.totalDiyas = level.items.diyas.length;

    const diyas = this.physics.add.staticGroup();
    const coins = this.physics.add.staticGroup();
    this.itemName = level.itemName || 'Diyas';
    level.items.diyas.forEach(([x, y]) => createDiya(this, diyas, x, y, level.itemTexture));
    level.items.coins.forEach(([x, y]) => createCoin(this, coins, x, y));
    diyas.setDepth(2);
    coins.setDepth(2);

    this.player = new Player(this, level.playerStart.x, level.playerStart.y).setScale(1.2);
    this.physics.add.collider(this.player, platforms);
    this.controller = new PlayerController(this, this.player);
    this.health = new PlayerHealth(this, this.player, level.playerStart);
    this.player.setDepth(3);

    this.enemies = this.add.group();
    level.items.enemies.forEach((data) => {
      this.enemies.add(new Enemy(this, ...data).setDepth(2));
    });

    this.carts = (level.carts || []).map((data) => new Cart(this, ...data));
    this.physics.add.overlap(this.player, this.carts, (player, cart) => this.health.damage(cart.x));

    this.doors = new LockedDoors(this, level);

    this.boats = new Boats(this, level);

    this.puzzle = new LampPuzzle(this, level);
    this.secret = new SecretRoom(this, level);

    this.sparks = this.add.particles(0, 0, 'collect-spark', {
      speed: { min: 60, max: 180 },
      lifespan: 500,
      scale: { start: 1, end: 0 },
      blendMode: 'ADD',
      emitting: false,
    });
    this.sparks.setDepth(5);

    this.powerUps = new PowerUps(this);
    this.powerUps.group.setDepth(2);
    this.goal = new LevelGoal(this, level);

    this.physics.add.overlap(this.player, diyas, (player, diya) => this.collectDiya(diya));
    this.physics.add.overlap(this.player, coins, (player, coin) => this.collectCoin(coin));
    this.physics.add.overlap(this.player, this.enemies, (player, enemy) => this.hitEnemy(enemy));

    this.cameras.main.setBounds(0, 0, level.width, GAME_HEIGHT);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

    this.createHud(level);
  }

  createHud(level) {
    const style = { fontFamily: FONT_FAMILY, fontSize: '28px', color: TEXT_COLORS.gold };

    this.add
      .text(640, 40, `Level ${level.number}: ${level.name}`, style)
      .setOrigin(0.5)
      .setScrollFactor(0);
    this.scoreText = this.add.text(1250, 25, '', style).setOrigin(1, 0).setScrollFactor(0);
    this.diyaText = this.add.text(1250, 65, '', style).setOrigin(1, 0).setScrollFactor(0);
    this.updateHud();

    createButton(this, 100, 45, 'Menu', () => this.scene.start(SCENES.menu), 150, 52).setScrollFactor(0);
  }

  updateHud() {
    this.scoreText.setText(`Score: ${this.score}`);
    this.diyaText.setText(`${this.itemName}: ${this.diyaCount} / ${this.totalDiyas}`);
  }

  hitEnemy(enemy) {
    // Just stomped: still touching must not hurt the hero
    if (this.time.now < enemy.safeUntil) return;

    const { body } = this.player;
    const stomped = body.velocity.y > 50 && body.bottom < enemy.body.center.y;

    if (!stomped) {
      this.health.damage(enemy.x);
      return;
    }

    // Strong enemies need more than one stomp
    this.player.setVelocityY(-350);
    if (enemy.takeHit()) return;

    const { x, y } = enemy;
    enemy.destroy();
    this.showReward(x, y, 50, 0x9d4edd);
  }

  collectDiya(diya) {
    const { x, y } = diya;
    diya.getData('glow').destroy();
    diya.destroy();

    this.diyaCount += 1;
    this.showReward(x, y, 100, COLORS.orange);

    const light = this.add.circle(x, y, 20, COLORS.saffron, 0.15);
    this.tweens.add({ targets: light, scale: 7, duration: 900, ease: 'Sine.easeOut' });

    if (this.diyaCount === this.totalDiyas) {
      const message = this.add
        .text(640, 140, `All ${this.itemName.toLowerCase()} found! Go to the ${this.level.goalName}.`, {
          fontFamily: FONT_FAMILY,
          fontSize: '40px',
          color: TEXT_COLORS.white,
        })
        .setOrigin(0.5)
        .setScrollFactor(0)
        .setDepth(10);
      this.tweens.add({ targets: message, alpha: 0, delay: 3000, duration: 800 });
    }
  }

  collectCoin(coin) {
    const { x, y } = coin;
    this.tweens.killTweensOf(coin);
    coin.destroy();
    this.showReward(x, y, 10, COLORS.gold);
  }

  showReward(x, y, points, color) {
    this.score += points;
    this.updateHud();

    this.sparks.setParticleTint(color);
    this.sparks.explode(20, x, y);

    const label = this.add
      .text(x, y - 20, `+${points}`, {
        fontFamily: FONT_FAMILY,
        fontSize: '26px',
        color: TEXT_COLORS.gold,
      })
      .setOrigin(0.5)
      .setDepth(5);
    this.tweens.add({
      targets: label,
      y: y - 80,
      alpha: 0,
      duration: 700,
      onComplete: () => label.destroy(),
    });
  }

  update(time) {
    if (this.health.isOver || this.goal.isComplete) return;

    this.enemies.getChildren().forEach((enemy) => enemy.patrol(time));
    this.carts.forEach((cart) => cart.patrol());
    this.boats.update();
    this.puzzle.update();
    this.secret.update();
    this.health.checkCheckpoints();
    if (!this.health.isStunned()) this.controller.update(time);
    this.powerUps.update();
    this.goal.update();
  }
}