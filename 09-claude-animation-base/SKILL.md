# Claude Animation Base

## Learn the rulebook first

- Clone the repo and read ANIMATION_GUIDE.md before you animate anything. It is a 36 KB rulebook. Handmade brush strokes, alive, one piece, no text, transitions always.

- Design your own character. Use the kit's engine, its brushes and its timeline. Never use Clawd himself for DigiMartrix work. He belongs to Anthropic.

- Pick the emotions your character needs from the 31 acted emotions. Use the 5 views for different shots. Keep the character consistent across episodes.

## Build and render

- Install with `git clone` and `npm install`. Render with `node render.mjs --clip --out=out/video.mp4`. It needs Node.js, Google Chrome and ffmpeg.

- Change the canvas in src/core.js to 1080x1920 before you animate. The default is 1920x1080 landscape.

- Use the brush-wipe transition between scenes. It is the kit's signature move and it keeps the hand-painted feel.

- Watercolour fills are slow without a GPU. Keep the fills simple for daily episodes and save the heavy fills for hero shots.

## Websites

- [Claude Animation Base repo](https://github.com/JohnHeibel/ClaudeAnimationBase) for the kit and the guide.

## Alternatives for better results

- When a painted character is too slow to render, use a Lemo-Opuscar style for the same episode instead.

- When the episode needs 3D, use the Three.js skill instead of the painted kit.
