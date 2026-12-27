export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;

// Colours for shapes (Phaser number format)
export const COLORS = {
  midnight: 0x140a2e,
  deepPurple: 0x2d1b69,
  midnightBlue: 0x16235a,
  gold: 0xffd166,
  saffron: 0xff9f1c,
  orange: 0xff8500,
  magenta: 0xb5179e,
  red: 0xc1121f,
  clay: 0xc1440e,
  flameLight: 0xfff3b0,
  white: 0xffffff,
};

// Colours for text (CSS format)
export const TEXT_COLORS = {
  gold: '#ffd166',
  white: '#ffffff',
  magenta: '#b5179e',
  dark: '#140a2e',
};

export const FONT_FAMILY = 'Georgia, serif';

export const PHYSICS = {
  gravityY: 1000,
};

export const PLAYER_SETTINGS = {
  walkSpeed: 200,
  runSpeed: 320,
  jumpSpeed: 520,
  doubleJumpSpeed: 450,
  maxHealth: 3,
  startingLives: 3,
};

// Names of the game's screens
export const SCENES = {
  boot: 'BootScene',
  preload: 'PreloadScene',
  menu: 'MenuScene',
  levelSelect: 'LevelSelectScene',
  game: 'GameScene',
  hud: 'HudScene',
  pause: 'PauseScene',
  settings: 'SettingsScene',
  end: 'EndScene',
};