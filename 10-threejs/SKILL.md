# Three.js

## Build a 3D scene

- Install Three.js with `npm install three`. Version 187 is verified working on this VM.

- Build the scene, the camera and the lights in code. Keep the scene in the DigiMartrix palette. Black, blue, red and orange, with pixel-square accents.

- Drive the scene from time. Write a function that sets every object position from a single time value, so frames can be captured in order.

- Keep the camera fixed for reels unless the shot needs a move. A moving camera hides weak geometry.

## Render the scene

- Render frames with the fallback renderer at `scripts/render_frames.js`. It loads the scene over file:// and encodes frames with ffmpeg.

- Set the viewport to 1080x1920 for reels and 1920x1080 for long-form. Render at 30 fps unless the brief says otherwise.

- Check one frame as a still before you render the whole scene. Fix the framing, the lighting and the colours there, not after a full render.

- Add glow and grain after the render with the react-postprocessing skill when the scene needs a filmed look.

## Websites

- [Three.js docs](https://threejs.org/docs/) for the API, examples and the manual.

- [Three.js repo](https://github.com/mrdoob/three.js) for the source and the examples folder.

## Alternatives for better results

- When a scene needs physics, add the react-three-rapier skill to the same scene.

- When a 3D scene fights you for more than an hour, shoot the same beat with real footage or a real screenshot instead.
