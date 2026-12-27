import { Physics } from 'phaser';

function createCartTexture(scene) {
  if (scene.textures.exists('cart')) return;
  const g = scene.make.graphics({ add: false });

  // Sweets and flowers piled on top
  [0xff9f1c, 0xffd166, 0xff4fd8, 0x7dff9b, 0xff9f1c].forEach((color, i) => {
    g.fillStyle(color);
    g.fillCircle(18 + i * 16, 16 - (i % 2) * 5, 10);
  });
  g.fillStyle(0x8a4b12);
  g.fillRoundedRect(4, 20, 92, 26, 5);
  g.fillStyle(0xffd166);
  g.fillRect(4, 28, 92, 4);
  [24, 76].forEach((x) => {
    g.fillStyle(0x1b0f0a);
    g.fillCircle(x, 48, 14);
    g.fillStyle(0xffd166);
    g.fillCircle(x, 48, 5);
  });

  g.generateTexture('cart', 100, 64);
  g.destroy();
}

// A cart that rolls back and forth. Jump over it!
export default class Cart extends Physics.Arcade.Sprite {
  constructor(scene, x, minX, maxX, speed) {
    createCartTexture(scene);
    super(scene, x, 588, 'cart');

    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setDepth(2);
    this.body.setAllowGravity(false);
    this.body.setSize(84, 44);
    this.body.setOffset(8, 18);

    this.minX = minX;
    this.maxX = maxX;
    this.speed = speed;
    this.direction = -1;
  }

  patrol() {
    if (this.x <= this.minX) this.direction = 1;
    else if (this.x >= this.maxX) this.direction = -1;
    this.setVelocityX(this.direction * this.speed);
  }
}
