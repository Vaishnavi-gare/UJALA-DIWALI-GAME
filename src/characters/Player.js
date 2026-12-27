import { Physics } from 'phaser';

const WIDTH = 64;
const HEIGHT = 96;
const SKIN = 0xc98a5b;
const KURTA = 0xc1121f;
const KURTA_DARK = 0x850c16;
const GOLD = 0xffd166;
const CREAM = 0xfff1d0;

// Draws one pose of the hero (facing right)
function drawHero(g, pose) {
  const {
    bob = 0, lean = 0, footL = 0, footR = 0, liftL = 0, liftR = 0,
    handX = 0, handY = 62, face = 'normal',
  } = pose;
  const top = bob;

  const leg = (hipX, foot, lift) => {
    g.lineStyle(9, CREAM);
    g.lineBetween(hipX + lean / 2, 68 + top, hipX + foot, 88 - lift);
    g.fillStyle(0x8a4b12);
    g.fillEllipse(hipX + foot + 3, 90 - lift, 16, 8);
  };

  const arm = (shoulderX, handPosition, color) => {
    g.lineStyle(8, color);
    g.lineBetween(shoulderX + lean, 46 + top, handPosition + lean, handY + top);
    g.fillStyle(SKIN);
    g.fillCircle(handPosition + lean, handY + top, 5);
  };

  arm(24, 24 - handX, KURTA_DARK);
  leg(27, footL, liftL);
  leg(37, footR, liftR);

  g.fillStyle(KURTA);
  g.fillRoundedRect(19 + lean, 40 + top, 26, 33, 8);
  g.fillStyle(GOLD);
  g.fillRect(19 + lean, 67 + top, 26, 5);
  g.lineStyle(5, GOLD);
  g.lineBetween(22 + lean, 43 + top, 43 + lean, 62 + top);

  g.fillStyle(SKIN);
  g.fillCircle(32 + lean, 28 + top, 14);
  g.fillStyle(0xff9f1c);
  g.fillEllipse(31 + lean, 17 + top, 34, 18);
  g.fillStyle(0xb5179e);
  g.fillCircle(41 + lean, 16 + top, 4);

  g.fillStyle(0x1b0f0a);
  if (face === 'hurt') {
    g.lineStyle(2, 0x1b0f0a);
    g.lineBetween(34 + lean, 25 + top, 39 + lean, 29 + top);
    g.lineBetween(39 + lean, 25 + top, 34 + lean, 29 + top);
    g.fillCircle(40 + lean, 36 + top, 3);
  } else {
    g.fillCircle(37 + lean, 27 + top, 2.5);
    g.fillCircle(44 + lean, 27 + top, 2);
    g.fillRect(36 + lean, 35 + top, face === 'happy' ? 9 : 6, face === 'happy' ? 4 : 2);
  }

  arm(38, 40 + handX, KURTA);
}

const ANIMATIONS = {
  idle: { frameRate: 3, repeat: -1, poses: [{}, { bob: 2 }] },
  walk: {
    frameRate: 8,
    repeat: -1,
    poses: [
      { footL: -8, footR: 8, handX: -6 },
      { bob: -2, liftL: 6 },
      { footL: 8, footR: -8, handX: 6 },
      { bob: -2, liftR: 6 },
    ],
  },
  run: {
    frameRate: 13,
    repeat: -1,
    poses: [
      { lean: 5, footL: -15, footR: 14, liftL: 8, handX: -12, handY: 56 },
      { lean: 5, bob: -4, liftL: 14 },
      { lean: 5, footL: 14, footR: -15, liftR: 8, handX: 12, handY: 56 },
      { lean: 5, bob: -4, liftR: 14 },
    ],
  },
  jump: { frameRate: 1, repeat: 0, poses: [{ footL: -8, liftL: 16, liftR: 6, handX: 8, handY: 32 }] },
  fall: { frameRate: 1, repeat: 0, poses: [{ footL: -9, footR: 9, liftL: 6, liftR: 6, handX: 16, handY: 42 }] },
  land: { frameRate: 8, repeat: 0, poses: [{ bob: 8, footL: -10, footR: 10, handX: 10 }, {}] },
  hurt: {
    frameRate: 8,
    repeat: 3,
    poses: [
      { lean: -6, handX: 14, handY: 40, face: 'hurt' },
      { lean: -3, bob: 3, handX: 10, handY: 48, face: 'hurt' },
    ],
  },
  victory: {
    frameRate: 5,
    repeat: -1,
    poses: [
      { handX: 18, handY: 24, face: 'happy' },
      { bob: -6, handX: 14, handY: 16, liftL: 5, liftR: 5, face: 'happy' },
    ],
  },
};

export function createPlayerAnimations(scene) {
  Object.entries(ANIMATIONS).forEach(([name, { poses, frameRate, repeat }]) => {
    const key = `hero-${name}`;

    const frames = poses.map((pose, index) => {
      const textureKey = `${key}-${index}`;
      if (!scene.textures.exists(textureKey)) {
        const g = scene.make.graphics({ add: false });
        drawHero(g, pose);
        g.generateTexture(textureKey, WIDTH, HEIGHT);
        g.destroy();
      }
      return { key: textureKey };
    });

    if (!scene.anims.exists(key)) {
      scene.anims.create({ key, frames, frameRate, repeat });
    }
  });
}

export default class Player extends Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    createPlayerAnimations(scene);
    super(scene, x, y, 'hero-idle-0');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);
    this.body.setSize(32, 80);
    this.body.setOffset(16, 14);
    this.playAction('idle');
  }

  playAction(name) {
    this.play(`hero-${name}`, true);
  }
}