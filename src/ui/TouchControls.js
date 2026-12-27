import { COLORS, FONT_FAMILY, TEXT_COLORS } from '../config.js';

export function createTouchControls(scene) {
  const state = { left: false, right: false, run: false, jumpQueued: false };

  // Show on touch screens, or on a computer with ?touch in the address
  const forced = window.location.search.includes('touch');
  if (!scene.sys.game.device.input.touch && !forced) return state;

  // Allow several fingers at once
  const { manager } = scene.input;
  if (manager.pointersTotal < 4) scene.input.addPointer(4 - manager.pointersTotal);

  const releases = [];

  const addButton = (x, label, onPress, onRelease = () => {}) => {
    const circle = scene.add
      .circle(x, 660, 55, COLORS.deepPurple, 0.6)
      .setStrokeStyle(4, COLORS.gold)
      .setScrollFactor(0)
      .setDepth(15)
      .setInteractive();
    scene.add
      .text(x, 660, label, { fontFamily: FONT_FAMILY, fontSize: '30px', color: TEXT_COLORS.gold })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(16);

    const press = () => {
      circle.setFillStyle(COLORS.magenta, 0.8);
      onPress();
    };
    const release = () => {
      circle.setFillStyle(COLORS.deepPurple, 0.6);
      onRelease();
    };

    circle.on('pointerdown', press);
    circle.on('pointerover', (pointer) => {
      if (pointer.isDown) press();
    });
    circle.on('pointerup', release);
    circle.on('pointerout', release);
    releases.push(release);
  };

  addButton(90, '◀', () => (state.left = true), () => (state.left = false));
  addButton(230, '▶', () => (state.right = true), () => (state.right = false));
  addButton(1050, 'Run', () => (state.run = true), () => (state.run = false));
  addButton(1190, 'Jump', () => (state.jumpQueued = true));

  // Stop buttons from staying pressed after a pause
  const releaseAll = () => {
    releases.forEach((release) => release());
    state.jumpQueued = false;
  };
  scene.events.on('pause', releaseAll);
  scene.events.once('shutdown', () => scene.events.off('pause', releaseAll));

  return state;
}