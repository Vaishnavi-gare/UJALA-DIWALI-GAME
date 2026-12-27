# 🪔 UJALA – The Last Light of Diwali

A 2D platformer where shadows have stolen the village's light on Diwali night. Collect magical diyas to grow your light and bring the festival back.

**Play online:** https://magenta-clafoutis-611e6a.netlify.app

## What Makes It Different
Light is the core mechanic. The village starts dark, and every diya you collect widens what you can see.

## Features
- Level selection with saved stars and best scores
- 10 planned levels with unique environments, backgrounds, and challenges
- Currently 2 playable levels (Village and Forest)
- Story intro and ending
- Three-star rating system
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

## Run Locally

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Project Structure

```text
src/
  characters/  player and enemies
  levels/      level layouts
  objects/     collectibles and power-ups
  scenes/      menu, game, pause and story
  systems/     health, saving, audio, darkness, level goal
  ui/          buttons and touch controls
```

## Built With
Phaser 3, JavaScript and Vite.

Developed with help from an AI assistant.