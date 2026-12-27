# 🪔 UJALA – The Last Light of Diwali

A 2D platformer where shadows have stolen the village's light on Diwali night.
Collect the magical diyas to grow your light and bring the festival back.

**Play online:** https://magenta-clafoutis-611e6a.netlify.app

## What makes it different
Light is the core mechanic. The village starts dark, and every diya
you collect widens what you can see.

## Features
- Level selection with saved stars and best scores
- Two playable levels (village and forest), with eight more planned
- Story intro and ending
- Three-star rating
- Double jump, enemies, power-ups and checkpoints
- Artwork, sound and music created in code
- Pause menu and touch controls

## Controls
| Action | Key |
|---|---|
| Move | Arrow keys or A / D |
| Run | Shift |
| Jump / double jump | Space, W or Up |
| Pause | P or Esc |
| Sound on/off | M |

## Run locally
Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Project structure
```
src/
  characters/  player and enemies
  levels/      level layouts
  objects/     collectibles and power-ups
  scenes/      menu, game, pause and story
  systems/     health, saving, audio, darkness, level goal
  ui/          buttons and touch controls
```

## Built with
Phaser 3, JavaScript and Vite. Developed with help from an AI assistant.