# HTML-to-Video Renderer

**Source:** See [CREDITS.md](../CREDITS.md) for the upstream source of this skill.

**Status here:** CLI 0.10.10 live here; render blocked in sandboxed Chrome (localhost block) — the fallback renderer in `scripts/` works instead.

**Use it for:** The render step for all four video jobs. The camera for the code timeline.

## What it does

Write each scene as plain HTML with no React and no build step, then render it frame by frame into a real MP4. This is not a video generator — the agent writes the timeline, HyperFrames is the camera.

## Setup

Needs Node.js 22+ and ffmpeg. `npx hyperframes init my-video`, write scenes, `npx hyperframes preview`, then `npx hyperframes render`. Point it at your headless Chrome with `HYPERFRAMES_BROWSER_PATH`.

## Licence note

Polish every render to your brand. A raw HyperFrames look visibly looks AI-made.

See `SKILL.md` in this folder for the full method.
