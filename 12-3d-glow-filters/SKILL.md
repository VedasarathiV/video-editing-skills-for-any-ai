# 3D Glow Filters

## Add the filmed look

- Install with `npm install @react-three/postprocessing`. Use it with a Three.js scene built by the Three.js skill.

- Use Bloom for glow, Vignette for focus and Noise for grain. Keep the grade subtle so the brand stays readable.

- Add one effect at a time and check the still after each one. Two effects at once hide which one broke the image.

- Keep the content's palette after the grade. If Bloom washes a brand colour into white, lower the intensity until it reads again.

## Render the scene

- Render with the fallback renderer at `scripts/render_frames.js`. It loads the scene over file:// and encodes frames with ffmpeg.

- Set the viewport to 1080x1920 for reels and 1920x1080 for long-form. Render at 30 fps unless the brief says otherwise.

## Good output looks like

- A subtle grade — brand colours still read after Bloom, one effect added at a time with the still checked after each — then the scene passes the [quality gates](../QUALITY.md).

## Websites

- Upstream sources for this skill are listed in [CREDITS.md](../CREDITS.md) at the repo root.

## Alternatives for better results

- When the scene is flat colour with no light source, skip Bloom. It needs light to glow.

- When the grade feels heavy, remove an effect instead of adding one.
