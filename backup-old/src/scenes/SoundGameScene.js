import GameScene from './GameScene.js';
import { playMusicNote, sounds, toggleMute } from '../systems/AudioManager.js';
import Darkness from '../systems/Darkness.js';
import { createButton } from '../ui/Buttons.js';
import { SCENES } from '../config.js';

const INTRO = [
  'It is Diwali night,\nbut the village is dark.',
  'The shadows have stolen the light\nand scattered the magical diyas.',
  'You are its last hope.\nEvery diya you find makes your light grow.',
];

const ENDING = [
  'The sacred tree glows once more\nand the shadows fade away.',
  'You brought the light home.\n\nHappy Diwali!',
];

// Adds story, sound, pause and darkness to the normal game screen
export default class SoundGameScene extends GameScene {
  create() {
    super.create();

    this.darkness = new Darkness(this);
    this.lastJumps = 0;
    this.lastLife = this.lifeValue();
    this.lastShield = 0;
    this.soundFinished = false;
    this.music = this.time.addEvent({ delay: 450, loop: true, callback: playMusicNote });
    this.input.keyboard.on('keydown-M', toggleMute);

    this.input.keyboard.on('keydown-P', () => this.pauseGame());
    this.input.keyboard.on('keydown-ESC', () => this.pauseGame());
    createButton(this, 270, 45, 'Pause', () => this.pauseGame(), 150, 52)
      .setScrollFactor(0)
      .setDepth(10);

    this.events.on('resume', this.afterPause, this);
    this.events.once('shutdown', () => this.events.off('resume', this.afterPause, this));

    if (this.level.number === 1 && !this.registry.get('introSeen')) {
      this.time.delayedCall(50, () => this.showIntro());
    }
  }

  showIntro() {
    this.registry.set('introSeen', true);
    this.pausedAt = this.game.loop.time;
    this.scene.launch('StoryScene', { pages: INTRO });
    this.scene.pause();
  }

  pauseGame() {
    if (this.health.isOver || this.goal.isComplete) return;
    this.pausedAt = this.game.loop.time;
    this.scene.launch(SCENES.pause);
    this.scene.pause();
  }

  // Stops the shield from running out while the game is paused
  afterPause() {
    const pausedFor = this.game.loop.time - this.pausedAt;
    if (this.powerUps.shieldUntil > this.pausedAt) this.powerUps.shieldUntil += pausedFor;
    if (this.health.invincibleUntil > this.pausedAt) this.health.invincibleUntil += pausedFor;
    this.lastShield = this.powerUps.shieldUntil;
    this.input.keyboard.resetKeys();
  }

  lifeValue() {
    return this.health.lives * 10 + this.health.health;
  }

  showReward(x, y, points, color) {
    super.showReward(x, y, points, color);
    if (points === 100) sounds.diya();
    else if (points === 50) sounds.stomp();
    else sounds.coin();
  }

  update(time) {
    super.update(time);

    this.darkness.update();
    if (this.goal.isComplete) this.darkness.lift();

    if (this.controller.jumpsUsed > this.lastJumps && this.player.body.velocity.y < 0) sounds.jump();
    this.lastJumps = this.controller.jumpsUsed;

    const life = this.lifeValue();
    if (life < this.lastLife) sounds.hurt();
    else if (life > this.lastLife) sounds.power();
    this.lastLife = life;

    if (this.powerUps.shieldUntil > this.lastShield) sounds.power();
    this.lastShield = this.powerUps.shieldUntil;

    if (!this.soundFinished && (this.goal.isComplete || this.health.isOver)) {
      this.soundFinished = true;
      this.music.remove();
      if (this.goal.isComplete) {
        sounds.win();
        if (this.level.number === 2) {
          this.time.delayedCall(3500, () => this.scene.launch('StoryScene', { pages: ENDING }));
        }
      }
    }
  }
}