# HTML-to-Video Renderer

## The agent writes the code, HyperFrames is the camera

- HyperFrames is not a video generator. The agent writes the timeline as code, and HyperFrames renders that code frame by frame into a real MP4 on the local machine. Think of it as a web page that plays like a video.

- Requirements are Node.js 22+, FFmpeg, and Python 3.10+ for the edit kit. All three are verified on this VM.

- Output is comparatively similar but better on cloud. Local renders work for drafts and tests. For the best final quality, render on a cloud run or the user's Mac.

## Write a scene as HTML

- Run `npx hyperframes init my-video` to scaffold a project. Write each scene as plain HTML with no React and no build step.

- Keep each scene short. One idea per scene, one visual change every 2 to 3 seconds.

- Write the content's palette into every scene. The default brand palette is black, blue, red and orange with pixel-square accents — use it for brand posts, other colours when the content needs them. Never ship a raw HyperFrames look. It visibly looks AI-made until you polish it to the brand.

- Run three to four prompt iterations on the first scene. Three to four prompts usually give the better output, not one.

## Render the video

- Preview with `npx hyperframes preview`, then render with `npx hyperframes render`. The CLI needs Node 22+ and ffmpeg.

- Render can be blocked in sandboxed environments: some headless Chrome builds refuse to load localhost pages, and HyperFrames serves its project over localhost. If that happens, use the fallback renderer below.

- Use the fallback renderer when HyperFrames is blocked. Write the scene as an HTML file that defines window.render(t), then run `node scripts/render_frames.js scene.html --out out.mp4 --seconds 6 --fps 30 --width 1080 --height 1920`. It captures frames over file:// and encodes them with ffmpeg. Verified working at 1080x1920.

- Set TMPDIR to a directory with plenty of free space for any render. Renders fail on small tmpfs mounts for lack of space.

## Good output looks like

- A scene that renders clean at 1080x1920 (or 1920x1080 for long-form), no blank frames, text readable at phone size — watch the render once before handing it over, and check it against the [quality gates](../QUALITY.md).

- Point HyperFrames at your headless Chrome with `HYPERFRAMES_BROWSER_PATH=<path-to-chrome>`. If your environment blocks Chromium downloads, point it at a Chrome you already have.

## Websites

- Upstream sources for this skill are listed in [CREDITS.md](../CREDITS.md) at the repo root.

## Alternatives for better results

- When a scene needs real 3D, build it with the Three.js skill and cut it in as a shot.

- When a scene fights you for more than an hour, shoot the same beat with real footage or a real screenshot instead.
