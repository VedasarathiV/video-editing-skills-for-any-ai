# VM Status — What Works Here vs What Needs the User

Plain per-skill status, verified on our Linux VM (ffmpeg 8.1.2, Node v24.22.1, Python 3.12.3, librosa 1.0.1, TTS, headless Chrome). **LIVE HERE** means tested and working in this workspace. **BLOCKED HERE** means it cannot run on this VM and the fallback is what we use instead. **MAC ONLY** means it needs a desktop Mac. **NEEDS ACCOUNT** means it needs the user's account, key or credits.

## The 14 skills

### Plan Griller — LIVE HERE

- Works with no install. The method is the interview itself — no files needed.
- Test: grill round on an Episode 01 plan — four frontier questions with recommended answers.
- Fallback: none needed.

### YouTube Research Studio — PARTLY LIVE HERE

- Hook-machine, study, video-breakdown, script and bullseye work with no install.
- Test: 5 hooks generated for Episode 01, hook 1 picked.
- NEEDS ACCOUNT: `yt.py` (in the source library — see NOTICE.md) and channel stats need a free YouTube API key. Only when stats are needed.
- Fallback: hooks, scripts and study without stats. Web search for view counts when stats are missing.

### HTML-to-Video Renderer — CLI LIVE HERE, RENDER BLOCKED HERE

- CLI 0.10.11 installed and verified. Sample project scaffolds.
- Render BLOCKED HERE: the patched Chrome refuses to load localhost pages, and HyperFrames serves its project over localhost.
- Fallback: `scripts/render_frames.js`. Loads the scene over `file://` and encodes frames with ffmpeg. Verified at 1080x1920.
- Test: 6-second 1080x1920 proof clip, loudness −15.3 LUFS.

### Voiceover Edit Pipeline — PIPELINE LIVE HERE, RENDER VIA FALLBACK

- Workflow merged into the method/video-editing skill, not duplicated. Kept: design-system-first, shot kinds, storyboard-first, self-check, pace rule of a new visual every 2–3 seconds.
- Dropped: Whisper transcription. The voiceover is generated here, so the timings are already known.
- Render via the fallback renderer, same localhost block as HyperFrames.
- Test: test reel and Episode 01 proof clip both follow its shape.

### Film Style Library — METHOD LIVE HERE, PLUGIN NOT RUN HERE

- Style files are readable in the source library (see NOTICE.md). The plugin needs Claude Code, which is not used here.
- Test: an Episode 01 master prompt uses its Whiteboard Explainer style, adapted to 9:16 with the project's brand colours.
- Fallback: read the STYLE.md, adapt its structure, write the direction in your own words.
- Watch out: STYLE.md prompts are CC BY-NC 4.0. Never copy one verbatim into commercial work.

### 3D Scenes — LIVE HERE

- Three.js r187 installs and imports on this VM.
- Test: headless screenshot at 1080x1920, and the fallback renderer on a time-driven scene.
- Fallback: none needed. Render through the fallback renderer.

### Pixel Effects — METHOD LIVE HERE, RENDER UNTESTED

- Effects are copied per use from the effect catalog in the source library (see NOTICE.md). No install needed.
- Render of an effect as a sprite sheet is not yet tested here. The mechanism is standard: copy the effect code, render a sprite sheet, overlay with ffmpeg.
- Fallback: a real video clip instead of a pixel effect when the real thing fits better.

### Blender Scenes — MAC ONLY

- Cannot run on this VM. No Blender, no display.
- Fallback: Three.js for 3D scenes on this VM. Blender scenes only on a desktop with Blender installed.

### Video Prompt Library — METHOD LIVE HERE

- One skill covering two prompt libraries: 703 prompts in the first, 18 full prompts and 54 cases in the second — the prompt files live in the source libraries (see NOTICE.md). Read-only use. No install needed.
- Test: prompt structure and beat-grid structure used in the Episode 01 clip prompts.
- Watch out: one library has no licence file found. Use the structure, do not copy prompts verbatim.

### Hand-Painted Animation Kit — METHOD LIVE HERE, RENDER UNTESTED

- The method lives here; the kit files (ANIMATION_GUIDE.md, src/core.js) live in the source library (see NOTICE.md). Render needs Node.js, Google Chrome and ffmpeg, all present.
- Render of a character is not yet tested here. Canvas must change to 1080x1920, and watercolour fills are slow without a GPU.
- Fallback: fallback renderer with the 1080x1920 canvas change. Heavy fills saved for hero shots only.
- Watch out: the kit ships with a mascot character. Never use it for your own brand's work — design your own character.

### 3D Physics — LIVE HERE, SCENE UNTESTED

- Install path verified: `npm install @react-three/fiber @react-three/rapier`. No physics scene rendered yet.
- Fallback: time-driven fake motion when the shot does not need real physics.

### 3D Glow Filters — LIVE HERE, SCENE UNTESTED

- Install path verified: `npm install @react-three/postprocessing`. No graded scene rendered yet.
- Fallback: ffmpeg colour and grade filters when the scene is flat.

### Beat Sync — LIVE HERE

- librosa 1.0.1 in a Python venv.
- Test: beat detection on a 120 BPM click track, detected 117.5 BPM with beats at 0.5 second spacing. Helper script: `scripts/beat_grid.py`.

### Launch Shot Library — METHOD LIVE HERE, REMOTION RENDER BLOCKED

- Gallery and 150 shot recipes readable at https://vincentwei1021.github.io/video-shotcraft/. Shot lists work here.
- Remotion render hits the same localhost block as HyperFrames.
- Fallback: fallback renderer for the shots, real product screenshots for the frames.

## The two method skills

### video-editing — LIVE HERE

- Test 1: 6-second 1080x1920 test reel, loudness −16.4 LUFS.
- Test 2: 6-second 1080x1920 Episode 01 proof clip, loudness −15.3 LUFS.
- Test 3: recorded-footage edit — 14-second landscape raw with dead air and a slow intro, cut to a 7.3-second 1080x1920 hook-first reel.
- Test 4: 63-second long voiceover in 5 chunks.
- Two-pass loudnorm recipe verified: normalise the voiceover first, measure the mix, then normalise the mix.

### motion-graphics — LIVE HERE

- Test 1: Episode 01 proof — full prompt generation on a sample 30-second script (grill round, 5 hooks, 10 beats, master prompt, 10 clip prompts).
- Test 2: scene rendered to 90 frames and encoded to 1080x1920 MP4 with the fallback renderer.
- Test 3: the assembled Episode 01 proof clip.

## Shared tools — live here

- ffmpeg 8.1.2, Node v24.22.1, Python 3.12.3, TTS in Tamil, English and Telugu, headless Chrome with `file://` loads.
- Blocked here: localhost HTTP loads in headless Chrome, HyperFrames and Remotion renders, Chromium downloads, `/tmp` is a 512 MB tmpfs so renders must use a roomy TMPDIR.

## What still needs the user

- Google Flow and Veo clip generation. Needs the user's Google AI plan and credits.
- Blender scenes. Needs a desktop with Blender installed.
- YouTube API key. Free, only when channel stats or view counts are needed.
- ElevenLabs voiceover. Optional, needs the user's account. Any TTS covers the same job.
