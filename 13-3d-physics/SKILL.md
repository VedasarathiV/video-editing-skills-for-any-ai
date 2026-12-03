# 3D Physics

## Add physics to a 3D scene

- Install with `npm install @react-three/fiber @react-three/rapier`. Build the scene with the Three.js skill first, then add physics to it.

- Use physics only when the shot needs it. Falling objects, collisions, dominoes and stacking all earn it. A static scene does not.

- Keep the physics simple. One collider per object, one gravity direction, and a short settle time before the shot starts.

- Check the physics in a still frame before you render. A single bad collision ruins the whole shot.

## Good output looks like

- No bad collision in the still, one collider per object, motion settled before the shot starts — then the scene passes the [quality gates](../QUALITY.md).

## Render the scene

- Render with the fallback renderer at `scripts/render_frames.js`. It loads the scene over file:// and encodes frames with ffmpeg.

- Set the viewport to 1080x1920 for reels and 1920x1080 for long-form. Render at 30 fps unless the brief says otherwise.

## Websites

- Upstream sources for this skill are listed in [CREDITS.md](../CREDITS.md) at the repo root.

## Alternatives for better results

- When the shot does not need real physics, fake the motion with a simple time-driven animation instead.

- When the scene needs a filmed look, add the 3d-glow-filters skill to the same render.
