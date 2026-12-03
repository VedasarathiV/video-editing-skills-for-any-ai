# 3D Scenes

**Source:** See [CREDITS.md](../CREDITS.md) for the upstream source of this skill.

**Status here:** Live here. Three.js r187 installs and imports; headless render verified.

**Use it for:** 3D scenes for AI series episodes, long-form segments and launch videos.

## What it does

The JavaScript 3D library: build 3D scenes, cameras and lights in the browser and render frames. Drive the scene from a single time value so frames can be captured in order.

## Setup

`npm install three`. Render frames with the fallback renderer in `scripts/`. Viewport 1080x1920 for reels, 1920x1080 for long-form, 30 fps.

See `SKILL.md` in this folder for the full method.
