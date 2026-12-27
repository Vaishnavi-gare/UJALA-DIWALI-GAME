const KEY = 'darkness';
const WIDTH = 2600;
const HEIGHT = 1500;

// The hero carries a circle of light that grows with every diya
export default class Darkness {
  constructor(scene) {
    this.scene = scene;
    this.isLifted = false;
    this.createTexture();
    this.raiseHud();
    this.shadow = scene.add.image(0, 0, KEY).setScrollFactor(0).setDepth(6);
    // A level can ask for weaker darkness (1 is full strength)
    this.shadow.setAlpha(scene.level.darkness ?? 1);
    this.update();
  }

  createTexture() {
    const { textures } = this.scene;
    if (textures.exists(KEY)) return;

    const texture = textures.createCanvas(KEY, WIDTH, HEIGHT);
    const context = texture.getContext();
    const gradient = context.createRadialGradient(
      WIDTH / 2, HEIGHT / 2, 170,
      WIDTH / 2, HEIGHT / 2, 390,
    );
    gradient.addColorStop(0, 'rgba(3, 1, 12, 0)');
    gradient.addColorStop(1, 'rgba(3, 1, 12, 0.76)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, WIDTH, HEIGHT);
    texture.refresh();
  }

  // Keep the score, hearts and buttons above the darkness
  raiseHud() {
    this.scene.children.list
      .filter((item) => item.scrollFactorX === 0 && item.depth === 0)
      .filter((item) => item.type === 'Text' || item.type === 'Container')
      .forEach((item) => item.setDepth(10));
  }

  update() {
    const { player, cameras, diyaCount } = this.scene;
    const camera = cameras.main;
    this.shadow.setPosition(player.x - camera.scrollX, player.y - camera.scrollY);

    // Grow smoothly towards the new size
    const target = 1 + diyaCount * 0.15;
    this.shadow.setScale(this.shadow.scaleX + (target - this.shadow.scaleX) * 0.05);
  }

  lift() {
    if (this.isLifted) return;
    this.isLifted = true;
    this.scene.tweens.add({ targets: this.shadow, alpha: 0, duration: 2000 });
  }
}