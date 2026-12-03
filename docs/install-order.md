# Install Order

Install in this order. Each step builds on the one before it.

## Requirements

- **ffmpeg 7+** (with ffprobe) — assembly, cuts, captions, loudnorm, final encode.
- **Node.js 22+** with npm — HyperFrames CLI, Three.js scenes, the fallback renderer.
- **Python 3.10+** — the edit-kit tools and the librosa beat grid.
- **Headless Chrome** — frame capture for code-drawn scenes. Point tools at it with `CHROME_PATH` or `HYPERFRAMES_BROWSER_PATH`.
- **librosa** (optional, for beat sync) — `pip install librosa`, ideally in its own virtual environment.
- **Blender 3.0+** (optional, desktop only) — only for the mcp-for-blender skill.

Verified on our Linux VM: ffmpeg 8.1.2, Node v24.22.1, Python 3.12.3, librosa 1.0.1.

## Step 1 — Grill Me first

Skill: `06-grill-me/`

It builds the brand system. Grill the brand before any video: 8 questions in 2 rounds (format, look, fonts, colours, then motion, captions, sound). Write the answers into a brand guidelines file and a colour palette file. Every video after it follows those files without new decisions.

No install needed. The method is the skill.

## Step 2 — YouTube research

Skill: `03-ytb-research/`

Research what works before you make anything: outliers, hooks, scripts in the creator's voice. The 11 skills live in the skill file and the repo docs — read the one you need and run its steps with your own tools.

A free YouTube API key is needed only for view counts and channel stats. Hooks, scripts and study work without it.

## Step 3 — HyperFrames

Skill: `02-hyperframes/`

The motion-graphics and animation engine. `npx hyperframes init my-video`, write scenes as plain HTML, preview, render. Needs Node 22+ and ffmpeg.

If headless Chrome in your environment refuses localhost pages, HyperFrames render is blocked — use the fallback renderer in `scripts/render_frames.js` instead. It loads the scene over `file://` and encodes frames with ffmpeg. The scene must define `window.render(t)`.

## Step 4 — Video-editing skill

Skills: `01-ytb-edit-kit/` and `method/video-editing/`

Test-edit a video end to end: design system, voiceover, shot list, storyboard stills, render, self-check. The edit-kit tools need Python 3.10+ and ffmpeg. Transcription is skipped when you generated the voiceover yourself — you already know the timings.

## Per-skill setup notes

| Skill | Setup |
|-------|-------|
| ytb-edit-kit | No install for the method. Python 3.10+, ffmpeg, HyperFrames or the fallback renderer. |
| hyperframes | `npx hyperframes init my-video`. Node 22+, ffmpeg, headless Chrome. |
| ytb-research | No install. Python 3.10+, ffmpeg. YouTube API key only for stats. |
| video-shotcraft | No install for the library. Node, ffmpeg, ffprobe, headless Chrome for page capture. |
| librosa | `pip install librosa` (own venv recommended). Helper: `scripts/beat_grid.py`. |
| grill-me | No install. |
| lemo-opuscar | No install for the method. Read STYLE.md files from the upstream repo. |
| prompt-packs | No install. Read the prompts from the upstream repos. |
| claude-animation-base | `git clone`, `npm install`. Node.js, Chrome, ffmpeg. Change the canvas to 1080x1920. |
| threejs | `npm install three`. Render with the fallback renderer. |
| pixelfx | No install. Copy the effect code you need. |
| react-postprocessing | `npm install @react-three/postprocessing` alongside a Three.js scene. |
| react-three-rapier | `npm install @react-three/fiber @react-three/rapier` alongside a Three.js scene. |
| mcp-for-blender | Desktop with Blender 3.0+, Python 3.10+, uv. `uvx mcp-for-blender setup`. |

## Render notes

- Set `TMPDIR` to a directory with plenty of free space for any render. Renders fail on small tmpfs mounts.
- Export reels as H.264, yuv420p, 30 fps, AAC audio, 1080x1920. Long-form is 1920x1080.
- Mix audio to −14 LUFS. Normalise the voiceover first, measure the mix, then normalise the mix.
