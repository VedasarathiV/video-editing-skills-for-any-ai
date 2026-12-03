# claude-animation-base — Hand-Painted Character Animation

**Upstream:** https://github.com/JohnHeibel/ClaudeAnimationBase

**Status here:** Kit readable here; character render untested, canvas must change to 1080x1920.

**Use it for:** AI series episodes — the hand-painted mascot and characters.

## What it does

A p5.js plus p5.brush starter kit for hand-painted animation. ANIMATION_GUIDE.md is a 36 KB rulebook: handmade brush strokes, alive, one piece, no text, transitions always. 5 character views, 31 acted emotions, hats and dances, headless renderer.

## Setup

`git clone`, `npm install`, `node render.mjs --clip --out=out/video.mp4`. Needs Node.js, Google Chrome and ffmpeg. Change the canvas in `src/core.js` to 1080x1920 before you animate.

## Licence note

Clawd is Anthropic's mascot. Use the kit's engine, brushes and timeline with your own character — never use Clawd himself for your own brand's work.

See `SKILL.md` in this folder for the full method.
