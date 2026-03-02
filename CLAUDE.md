# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A static 404 page with a multi-stage physics-based animation. No build system, package manager, or external dependencies.

## Running

Open `index.html` directly in a browser. No server required.

## Architecture

### File Structure

- `index.html` — Markup and CSS only. Loads stage scripts via `<script>` tags (reverse order: stage3, stage2, stage1).
- `stage1.js` — Freefall physics animation (click-triggered). Calls `startStage2()` when complete.
- `stage2.js` — Night sky + torch scene. Calls `startStage3(overlay)` when complete.
- `stage3.js` — Placeholder. Receives a dark overlay div to fade out when ready.

### Stage Flow

Each stage is a self-contained JS file. Scripts are loaded in reverse order so each entry function is defined before it's called. Stages advance by calling the next stage's entry function.

**Stage 1** (`stage1.js`): Click-triggered freefall.

1. "404" and "don't click anywhere" rendered as individual `<span class="letter">` elements.
2. On click, each letter becomes a physics body. `requestAnimationFrame` loop applies gravity, floor/wall bouncing, friction, and AABB letter-to-letter collisions with mass-based resolution.
3. After settle (or 2s hard timeout), floor removed, letters fall off-screen. Background → dark (`body.dark`), letters removed, `startStage2()` called.

**Stage 2** (`stage2.js`): Night sky with torch and meteors.

1. Stars (50 dots) fade in with staggered delays. Crescent moon (SVG with mask) fades in.
2. Meteor showers begin after 1.5s — left-to-right with parallel quadratic arcs, each meteor has a gradient tail and spinning octagon head in a single SVG.
3. SVG torch follows cursor/touch with lerp smoothing. 3-layer animated flame with wind, movement-reactive skew/scale, motion blur, and spark particles.
4. After 10s: cursor tracking freezes (`frozen` flag), page zooms 300% toward flame center over 1.5s using `document.body` transform.
5. Flame blows out over 3s in 3 phases (wind gust → struggling → die-out). Torch holder stays visible; only flame/glow/sparks fade.
6. Screen fades to black via overlay div (1.2s).
7. While dark: zoom resets, all stage 2 elements removed (including `clearInterval(meteorInterval)`), `startStage3(overlay)` called.

**Stage 3** (`stage3.js`): Placeholder. Receives the dark overlay div — fade it out when stage 3 content is ready.

### Key Physics Constants (top of `stage1.js`)

| Constant | Value | Effect |
|---|---|---|
| `GRAVITY` | 1800 | Acceleration in px/s² |
| `BOUNCE_DAMPING` | 0.3 | Fraction of velocity retained after bounce |
| `BOUNCE_THRESHOLD` | 60 | Velocity (px/s) below which a letter is considered settled |
| `COLLISION_DAMPING` | 0.8 | Energy retained in letter-to-letter collisions |
| `HORIZONTAL_SCATTER` | 120 | Max random horizontal velocity on click |
| `MAX_SETTLE_WAIT` | 2000 | Hard timeout (ms) to force fall-through |

### Collision System Notes

- Mass is proportional to letter bounding box area (`w * h`), so big "404" letters are heavy and small hint letters are light.
- When both colliding letters are on the floor, resolution is forced horizontal to prevent small letters pushing big ones upward.
- Collisions stop running once settle is detected to prevent jitter from resetting the settle timer.

### Stage 2 Torch Notes

- Nested `<g>` elements: outer for CSS flicker animation, inner `#flameGroup` for JS movement transforms via `setAttribute`.
- SVG transform pivot pattern: `translate(50,105) skewX() scale() translate(-50,-105)` to keep flame anchored at base.
- Flame leans in direction of movement (inertia style), not against it.
- SVG motion blur filter (`#motionBlur`) with dynamic `stdDeviation` based on velocity.
- Page zoom uses `document.body` transform with `transformOrigin` set to flame center position (`torchY - 180 * 0.7`).
- Blowout kills CSS animations first (`style.animation = 'none'`), then drives flame via `requestAnimationFrame` loop with 3-phase animation.

### Stage 2 Meteor Notes

- Each meteor is a wrapper `<div>` containing a single SVG with a `<rect>` tail and `<g><polygon>` octagon head.
- `octPoints(r)` helper generates octagon vertex coordinates.
- All meteors share identical arc parameters (`arcHeight=15`, `baseSlope=-5`, `travelX=120`) for parallel trajectories.
- Wrapper rotates to match arc tangent angle; octagon spins independently via SVG `<g>` transform.
- Gradient IDs use `startX` value to avoid collisions between concurrent meteors.
- Spawned at random intervals via `setInterval`; occasionally doubled for shower effect.
