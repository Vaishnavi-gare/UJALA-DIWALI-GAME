import { AUTO, Game, Scale } from 'phaser';
import './style.css';
import { COLORS, GAME_HEIGHT, GAME_WIDTH, PHYSICS } from './config.js';
import MainMenuScene from './scenes/MainMenuScene.js';
import SoundGameScene from './scenes/SoundGameScene.js';
import PauseScene from './scenes/PauseScene.js';
import StoryScene from './scenes/StoryScene.js';
import LevelSelectScene from './scenes/LevelSelectScene.js';

document.querySelector('#loading-text')?.remove();

const game = new Game({
  type: AUTO,
  parent: 'game-container',
  backgroundColor: COLORS.midnight,
  scale: {
    mode: Scale.FIT,
    autoCenter: Scale.CENTER_BOTH,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
  },
  physics: {
    default: 'arcade',
    arcade: { gravity: { y: PHYSICS.gravityY }, debug: false },
  },
  scene: [MainMenuScene, SoundGameScene, PauseScene, StoryScene, LevelSelectScene],
});

// Prevent duplicate games when Vite reloads this file
if (import.meta.hot) {
  import.meta.hot.dispose(() => game.destroy(true));
}