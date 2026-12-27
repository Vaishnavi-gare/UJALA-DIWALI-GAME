const BOAT_WIDTH = 150;

function createBoatTexture(scene) {
  if (scene.textures.exists('boat')) return;
  const g = scene.make.graphics({ add: false });
  g.fillStyle(0x8a4b12);
  g.fillPoints([{ x: 0, y: 0 }, { x: 150, y: 0 }, { x: 122, y: 40 }, { x: 28, y: 40 }], true);
  g.fillStyle(0xffd166);
  g.fillRect(0, 0, 150, 6);
  [40, 75, 110].forEach((x) => {
    g.fillStyle(0xff9f1c);
    g.fillCircle(x, 20, 7);
  });
  g.generateTexture('boat', BOAT_WIDTH, 40);
  g.destroy();
}

// Boats that ferry the hero across the water, and the splash if he misses
export default class Boats {
  constructor(scene, level) {
    this.scene = scene;
    this.water = level.water || [];
    this.boats = [];
    if (!level.water) return;
    createBoatTexture(scene);

    // One boat for each stretch of water
    this.water.forEach(([left, right, speed]) => {
      const boat = scene.physics.add.image(left + BOAT_WIDTH / 2, 640, 'boat').setDepth(2);
      boat.body.setAllowGravity(false);
      boat.body.setImmovable(true);
      // Only the deck is solid, so the hero can stand on it
      boat.body.checkCollision.down = false;
      boat.body.checkCollision.left = false;
      boat.body.checkCollision.right = false;
      boat.setVelocityX(speed);
      scene.physics.add.collider(scene.player, boat);
      this.boats.push({ boat, speed, min: left + BOAT_WIDTH / 2, max: right - BOAT_WIDTH / 2 });
    });
  }

  update() {
    this.boats.forEach(({ boat, speed, min, max }) => {
      if (boat.x <= min) boat.setVelocityX(speed);
      else if (boat.x >= max) boat.setVelocityX(-speed);
    });

    const { player, health } = this.scene;
    if (!this.water.length || player.body.bottom < 695) return;

    const gap = this.water.find(([left, right]) => player.x > left - 40 && player.x < right + 40);
    if (!gap) return;
    this.scene.sparks.setParticleTint(0x7fd8ff);
    this.scene.sparks.explode(30, player.x, 660);
    health.drown(gap[0] - 70);
  }
}
