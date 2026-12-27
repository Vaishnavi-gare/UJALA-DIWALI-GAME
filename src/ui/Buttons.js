import { COLORS, FONT_FAMILY, TEXT_COLORS } from '../config.js';

export function createButton(scene, x, y, label, onClick, width = 320, height = 70) {
  const background = scene.add.graphics();

  const draw = (fillColor) => {
    background.clear();
    background.fillStyle(fillColor, 1);
    background.fillRoundedRect(-width / 2, -height / 2, width, height, 24);
    background.lineStyle(4, COLORS.gold, 1);
    background.strokeRoundedRect(-width / 2, -height / 2, width, height, 24);
  };

  draw(COLORS.deepPurple);

  const text = scene.add
    .text(0, 0, label, {
      fontFamily: FONT_FAMILY,
      fontSize: '30px',
      color: TEXT_COLORS.gold,
    })
    .setOrigin(0.5);

  const button = scene.add.container(x, y, [background, text]);
  button.setSize(width, height);
  button.setInteractive({ useHandCursor: true });

  const animateTo = (scale) => {
    scene.tweens.killTweensOf(button);
    scene.tweens.add({ targets: button, scale, duration: 120, ease: 'Sine.easeOut' });
  };

  let isPressed = false;

  button.on('pointerover', () => {
    draw(COLORS.magenta);
    animateTo(1.08);
  });

  button.on('pointerout', () => {
    isPressed = false;
    draw(COLORS.deepPurple);
    animateTo(1);
  });

  button.on('pointerdown', () => {
    isPressed = true;
    animateTo(0.95);
  });

  button.on('pointerup', () => {
    if (!isPressed) return;
    isPressed = false;
    animateTo(1.08);
    onClick();
  });

  return button;
}