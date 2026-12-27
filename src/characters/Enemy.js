import { Physics } from 'phaser';

function makeTexture(scene, key, width, height, draw) {
  if (scene.textures.exists(key)) return;
  const g = scene.make.graphics({ add: false });
  draw(g);
  g.generateTexture(key, width, height);
  g.destroy();
}

function createEnemyTextures(scene) {
  makeTexture(scene, 'shadow', 48, 48, (g) => {
    g.fillStyle(0x05020d);
    g.fillCircle(24, 22, 20);
    g.fillTriangle(5, 26, 10, 48, 20, 36);
    g.fillTriangle(15, 36, 24, 48, 33, 36);
    g.fillTriangle(28, 36, 38, 48, 43, 26);
    g.lineStyle(2, 0x9d4edd);
    g.strokeCircle(24, 22, 20);
    g.fillStyle(0xff3366);
    g.fillCircle(17, 20, 4);
    g.fillCircle(31, 20, 4);
  });

  // Palace guard: a shadow with a golden helmet
  makeTexture(scene, 'guard', 48, 56, (g) => {
    g.fillStyle(0x2a0f3a);
    g.fillRoundedRect(6, 16, 36, 40, 10);
    g.fillStyle(0xffd166);
    g.fillTriangle(6, 20, 24, 0, 42, 20);
    g.fillRect(6, 34, 36, 5);
    g.fillStyle(0xff3366);
    g.fillCircle(17, 27, 4);
    g.fillCircle(31, 27, 4);
  });

  [2, 26].forEach((wingY, index) => {
    makeTexture(scene, `bat-${index}`, 56, 32, (g) => {
      g.fillStyle(0x6a2c91);
      g.fillTriangle(28, 14, 0, wingY, 16, 24);
      g.fillTriangle(28, 14, 56, wingY, 40, 24);
      g.fillCircle(28, 17, 10);
      g.fillTriangle(20, 11, 21, 1, 27, 9);
      g.fillTriangle(36, 11, 35, 1, 29, 9);
      g.fillStyle(0xffd166);
      g.fillCircle(24, 15, 2.5);
      g.fillCircle(32, 15, 2.5);
    });
  });
}

export default class Enemy extends Physics.Arcade.Sprite {
  constructor(scene, type, x, y, minX, maxX) {
    createEnemyTextures(scene);
    super(scene, x, y, type === 'bat' ? 'bat-0' : type);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.type = type;
    this.minX = minX;
    this.maxX = maxX;
    this.direction = 1;
    this.speed = { bat: 130, guard: 95 }[type] || 70;
    this.hits = type === 'guard' ? 2 : 1;
    this.safeUntil = 0;
    this.body.setAllowGravity(false);

    if (type === 'bat') {
      if (!scene.anims.exists('bat-fly')) {
        scene.anims.create({
          key: 'bat-fly',
          frames: [{ key: 'bat-0' }, { key: 'bat-1' }],
          frameRate: 8,
          repeat: -1,
        });
      }
      this.body.setSize(36, 22);
      this.play('bat-fly');
    } else if (type === 'guard') {
      this.body.setSize(34, 46);
      this.body.setOffset(7, 8);
    } else {
      this.body.setSize(36, 36);
      this.body.setOffset(6, 8);
    }
  }

  // Returns true if the enemy survives this stomp
  takeHit() {
    // One jump should only count once
    if (this.scene.time.now < this.safeUntil) return true;
    this.hits -= 1;
    if (this.hits <= 0) return false;
    this.safeUntil = this.scene.time.now + 400;
    this.setTint(0xff6b6b);
    return true;
  }

  patrol(time) {
    if (this.x <= this.minX) this.direction = 1;
    else if (this.x >= this.maxX) this.direction = -1;

    this.setVelocityX(this.direction * this.speed);
    this.setFlipX(this.direction < 0);

    // Bats fly up and down in a wave
    if (this.type === 'bat') this.setVelocityY(Math.cos(time / 300) * 130);
  }
}