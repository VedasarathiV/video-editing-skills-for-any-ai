# Blender Scenes

## Use it only on the Mac

- Run Blender work on a real desktop with Blender installed, never on a headless VM. A headless VM has no Blender and no display.

- Install with `uvx mcp-for-blender setup` or the install script from mcp-for-blender.com. It needs Blender 3.0+, Python 3.10+ and uv.

- Keep the Blender scenes and the rendered frames in the project folder so the edit can use them.

## Build a 3D scene

- Use Blender Scenes only when the shot needs CGI-grade 3D that code cannot draw. Launch videos and hero shots earn it. Daily reels do not.

- Describe the scene in plain words and let the agent drive Blender. Check the render after each major change, not at the end.

## Good output looks like

- A CGI-grade shot that code could not draw, the render checked after each major change, scenes and frames kept in the project folder — then the shot passes the [quality gates](../QUALITY.md).

- Pull assets from Poly Haven, Sketchfab, Hyper3D and Hunyuan3D when the scene needs models. Use free assets with a licence you have checked.

- Keep every scene in the content's palette. The default brand palette is black, blue, red and orange with pixel-square accents — use it for brand posts, other colours when the content needs them.

## Websites

- Upstream sources for this skill are listed in [CREDITS.md](../CREDITS.md) at the repo root.

## Alternatives for better results

- When the shot does not need CGI-grade 3D, build it with the Three.js skill instead. It renders on this VM.

- When a launch video needs real product shots, use the launch-shot-library skill instead of a 3D scene.
