import { Input } from 'phaser';
import { PLAYER_SETTINGS } from '../config.js';
import { createTouchControls } from '../ui/TouchControls.js';

export default class PlayerController {
  constructor(scene, player) {
    this.player = player;
    this.keys = scene.input.keyboard.addKeys('LEFT,RIGHT,UP,A,D,W,SPACE,SHIFT');
    this.touch = createTouchControls(scene);
    this.jumpsUsed = 0;
    this.wasOnGround = true;
    this.landUntil = 0;
  }

  update(time) {
    const { player, keys, touch } = this;
    const { body } = player;
    const onGround = (body.blocked.down || body.touching.down) && body.velocity.y >= 0;

    // Left and right
    const left = keys.LEFT.isDown || keys.A.isDown || touch.left;
    const right = keys.RIGHT.isDown || keys.D.isDown || touch.right;
    const direction = Number(right) - Number(left);
    const running = keys.SHIFT.isDown || touch.run;
    const speed = running ? PLAYER_SETTINGS.runSpeed : PLAYER_SETTINGS.walkSpeed;

    player.setVelocityX(direction * speed);
    if (direction !== 0) player.setFlipX(direction < 0);

    // Jump and double jump
    if (onGround) this.jumpsUsed = 0;
    else if (this.jumpsUsed === 0) this.jumpsUsed = 1;

    const keyJump = [keys.SPACE, keys.W, keys.UP]
      .map((key) => Input.Keyboard.JustDown(key))
      .some(Boolean);
    const jumpPressed = keyJump || touch.jumpQueued;
    touch.jumpQueued = false;

    if (jumpPressed && this.jumpsUsed < 2) {
      const power = this.jumpsUsed === 0 ? PLAYER_SETTINGS.jumpSpeed : PLAYER_SETTINGS.doubleJumpSpeed;
      player.setVelocityY(-power);
      this.jumpsUsed += 1;
    }

    // Animation
    if (onGround && !this.wasOnGround) this.landUntil = time + 150;
    this.wasOnGround = onGround;

    if (!onGround) player.playAction(body.velocity.y < 0 ? 'jump' : 'fall');
    else if (direction !== 0) player.playAction(running ? 'run' : 'walk');
    else if (time < this.landUntil) player.playAction('land');
    else player.playAction('idle');
  }
}