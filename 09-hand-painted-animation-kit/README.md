# Hand-Painted Animation Kit

**Status here:** Method live here; the kit files live in the source library (see NOTICE.md). Character render untested, canvas must change to 1080x1920.

**Use it for:** AI series episodes — the hand-painted mascot and characters.

## What it does

A p5.js plus p5.brush starter kit for hand-painted animation. ANIMATION_GUIDE.md is a 36 KB rulebook: handmade brush strokes, alive, one piece, no text, transitions always. 5 character views, 31 acted emotions, hats and dances, headless renderer.

## Setup

Get the kit files first (see NOTICE.md), then `git clone`, `npm install`, `node render.mjs --clip --out=out/video.mp4` (untested, path to confirm — render.mjs is inside the kit folder from the source library). Needs Node.js, Google Chrome and ffmpeg. Change the canvas in `src/core.js` to 1080x1920 before you animate.

## Licence note

The kit ships with a mascot character. Use the kit's engine, brushes and timeline with your own character — never use the mascot for your own brand's work.

See `SKILL.md` in this folder for the full method.
