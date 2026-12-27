// A false wall that fades away when the hero walks into it
export default class SecretRoom {
  constructor(scene, level) {
    this.scene = scene;
    if (!level.secret) return;
    const [left, right, top, bottom] = level.secret;
    this.area = { left, right, top };

    this.wall = scene.add.graphics().setDepth(3.5);
    this.wall.fillStyle(0x4a3a3a);
    this.wall.fillRect(left, top, right - left, bottom - top);
    this.wall.lineStyle(2, 0x2a1f22);
    for (let y = top, row = 0; y < bottom; y += 31, row += 1) {
      this.wall.lineBetween(left, y, right, y);
      for (let x = left + (row % 2) * 30; x < right; x += 60) {
        this.wall.lineBetween(x, y, x, Math.min(y + 31, bottom));
      }
    }
  }

  update() {
    if (!this.wall) return;
    const { x, y } = this.scene.player;
    const { left, right, top } = this.area;
    const inside = x > left && x < right && y > top;
    const target = inside ? 0.12 : 1;
    this.wall.alpha += (target - this.wall.alpha) * 0.15;
  }
}
