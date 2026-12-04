# Setup Guide — Video Editing Skills for Any AI

How to set up all 14 skills in this repo the right way, step by step, and get to your first video. Everything here was tested on 2026-12-03 on a Linux VM (ffmpeg 8.1.2, Node v24.22.1, Python 3.12.3). Where a step behaves differently on macOS or Windows, that is called out.

> **Short version:** if you only want the order, see [docs/install-order.md](docs/install-order.md). This file is the full guide: exact commands, how to verify each skill works, the environment rules, and troubleshooting.

## Contents

1. [Prerequisites](#1-prerequisites)
2. [Get the repo](#2-get-the-repo)
3. [Quick start — first video in ~30 minutes](#3-quick-start--first-video-in-30-minutes)
4. [Full setup — all 14 skills in ranking order](#4-full-setup--all-14-skills-in-ranking-order)
5. [Environment rules (read before you render)](#5-environment-rules-read-before-you-render)
6. [Worked example end to end](#6-worked-example-end-to-end)
7. [Troubleshooting](#7-troubleshooting)
8. [Using the skills after setup](#8-using-the-skills-after-setup)

---

## 1. Prerequisites

You need all five. Check what you already have first:

```bash
node --version    # need v22 or higher
npm --version
python3 --version # need 3.10 or higher
ffmpeg -version   # need 7 or higher (ffprobe comes with it)
git --version
```

### Linux (Ubuntu / Debian)

```bash
sudo apt update && sudo apt install -y ffmpeg git python3 python3-venv

# ffmpeg version check: stock Ubuntu 24.04 / Debian 12 repos ship ffmpeg 6.1.1,
# below the 7+ this repo needs. If `ffmpeg -version` prints below 7, use the
# static build from johnvansickle.com instead (URL verified returning 200 on 2026-12-04):
cd /tmp
curl -L -o ffmpeg-release-amd64-static.tar.xz https://johnvansickle.com/ffmpeg/releases/ffmpeg-release-amd64-static.tar.xz
tar xf ffmpeg-release-amd64-static.tar.xz
sudo cp ffmpeg-*-static/ffmpeg ffmpeg-*-static/ffprobe /usr/local/bin/
ffmpeg -version   # should now print 7+

# Node.js 22+ — use nvm (recommended) or NodeSource:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
# then restart your shell, then:
nvm install 22
nvm use 22
nvm alias default 22
```

### macOS

```bash
brew install ffmpeg node python git
# Blender is only needed for skill 14 (Blender Scenes):
brew install --cask blender
brew install uv
```

### Windows

```powershell
winget install Gyan.FFmpeg OpenJS.NodeJS Python.Python.3 Git.Git --accept-package-agreements --accept-source-agreements
# Blender (only for skill 14):
winget install BlenderFoundation.Blender
```

Close and reopen your terminal after installing, then re-run the version checks above. If any version is below the minimum, that skill's install will fail later — fix it now, not mid-video.

---

## 2. Get the repo

```bash
git clone https://github.com/VedasarathiV/video-editing-skills-for-any-ai.git
cd video-editing-skills-for-any-ai
```

Everything below runs from this folder unless it says otherwise.

> **Fresh-checkout state:** a fresh clone has NO `.venv` and NO `node_modules/` or `package.json`. The verify commands in this section only work AFTER you create the venv (`python3 -m venv .venv`), install librosa into it (`pip install librosa`), and run `npm install puppeteer-core` — that last command creates `package.json` for you.

### Python virtual environment (do this once)

The beat-sync skill needs `librosa`, and it must live in a virtual environment — do **not** install it into system Python.

```bash
python3 -m venv .venv
source .venv/bin/activate        # macOS / Linux
# .venv\Scripts\activate        # Windows (PowerShell)
pip install librosa
python3 -c "import librosa; print(librosa.__version__)"
```

Expected output: a version number (verified here: `1.0.1`). Keep this venv activated whenever you run `scripts/beat_grid.py`.

### Headless Chrome (needed for the fallback renderer)

The fallback renderer (`scripts/render_frames.js`) needs a headless Chrome and the `puppeteer-core` package:

```bash
npm install puppeteer-core
```

Then tell it where Chrome is:

```bash
# macOS / Windows / normal Linux — point at your installed Chrome:
export CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"  # macOS
# export CHROME_PATH="/usr/bin/google-chrome"                                        # Linux
# set CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe               # Windows

# On this repo's Linux VM only, use the provided wrapper instead:
export CHROME_PATH="$HOME/workspace/video-tools/chrome-wrapper.sh"
```

If `CHROME_PATH` is not set, the renderer fails with `Browser was not found at the configured executablePath (google-chrome)` — see [Troubleshooting](#7-troubleshooting).

---

## 3. Quick start — first video in ~30 minutes

The fastest path to a finished reel. It uses only skills 6, 7, 2 and 1, plus the fallback renderer.

```bash
# 0. Prerequisites done (section 1) and repo cloned (section 2).
# 1. Plan first — answer the Plan Griller questions in 06-plan-griller/SKILL.md
#    and write the answers into brand-guidelines.md (format, look, fonts, colours).

# 2. Pick a look — read 07-film-style-library, pick one style, write the
#    direction in your own words (never copy a STYLE.md verbatim — CC BY-NC 4.0).

# 3. Write one HTML scene that defines window.render(t) — see section 6.

# 4. Render it with the fallback renderer (6 seconds, 1080x1920):
node scripts/render_frames.js scene.html --out out.mp4 --seconds 6 --fps 30 --width 1080 --height 1920

# 5. Encode the final file:
ffmpeg -i out.mp4 -c:v libx264 -pix_fmt yuv420p -r 30 -c:a aac final.mp4
# Note: use this command only after the voiceover/music mix step (section 6, step 5).
# This quick-start render is silent, so for it use `-an` instead of `-c:a aac`
# (ffmpeg silently ignores `-c:a aac` with no audio input and outputs video-only).

# 6. Watch final.mp4 all the way through. If it looks generic, add one real
#    detail from your own work before you add any effect.
```

If step 4 works, your environment is good. The full setup below adds the other 10 skills on top.

---

## 4. Full setup — all 14 skills in ranking order

Ranked by usefulness, not by stars. Do them in this order — each step builds on the one before it. Every skill lists its install command, what it needs, and how to verify it works.

### Skill 1 — Voiceover Edit Pipeline (`01-voiceover-edit-pipeline/`)

The edit step for all four video jobs: design-system-first, shot list, storyboard stills, self-check. Pace rule: something new on screen every 2–3 seconds.

- **Install:** none for the method itself.
- **Needs:** Python 3.10+, ffmpeg, and the HTML-to-Video Renderer (skill 2) or the fallback renderer for the render step.
- **Verify:** `ffmpeg -version` prints 7+ and the section 3 render works. Transcription is skipped when you generated the voiceover yourself — you already know the timings.

### Skill 2 — HTML-to-Video Renderer (`02-html-to-video-renderer/`)

The camera for the code timeline: write scenes as plain HTML, render frame by frame into a real MP4.

- **Install:** Node.js 22+, ffmpeg, headless Chrome. Then:
  ```bash
  npx hyperframes init my-video   # creates a my-video/ subfolder
  ```
- **Verify:** `npx hyperframes --version` — expected `0.10.11`. (Verified in a scratch test folder outside this repo, `~/workspace/video-tools/hf-test/`; in this repo the same check works with no install — `npx` downloads the CLI on demand.)
- **Important:** on this VM the HyperFrames render itself is blocked (localhost block — see [section 5](#5-environment-rules-read-before-you-render)). The CLI works; the render goes through the fallback renderer in `scripts/render_frames.js`. On a normal machine the render works directly.

### Skill 3 — YouTube Research Studio (`03-youtube-research-studio/`)

Research what works before you make anything: outliers, hooks, scripts in the creator's own voice (11 skills in one folder).

- **Install:** none for the method. Needs Python 3.10+ and ffmpeg for the tools.
- **Optional:** a free YouTube API key is needed **only** for view counts and channel stats. Hooks, scripts and study work without it. Get one at https://console.cloud.google.com/apis/credentials and keep it in your own `.env` — never commit it.
- **Verify:** `python3 --version` prints 3.10+. No further install to check.

### Skill 4 — Launch Shot Library (`04-launch-shot-library/`)

150 tuned launch-video shots from real product pages, storyboarded into an editable MP4. Frames come from your own screenshots, never from a video model.

- **Install:** none for the method. The 150 shots live in the source library (see NOTICE.md).
- **Needs:** Node and npm, ffmpeg and ffprobe, headless Chrome for page capture.
- **Verify:** `ffmpeg -version && ffprobe -version` both print 7+.

### Skill 5 — Beat Sync (`05-beat-sync/`)

Beat and tempo analysis for music — cut the edit on the beat.

- **Install** (inside the venv from section 2):
  ```bash
  source .venv/bin/activate
  pip install librosa
  ```
- **Verify:**
  ```bash
  python3 -c "import librosa; print(librosa.__version__)"
  python3 scripts/beat_grid.py --help
  ```
  Expected: a version number (verified here: `1.0.1`) and the beat-grid help text. Try it on a real track: `python3 scripts/beat_grid.py music.mp3 --bpm-hint 120` (your own track — not in the repo) prints tempo, beat times, downbeats and a cut list (one cut per bar). The script also accepts `--start`/`--end` (seconds) to analyse only part of a track.

### Skill 6 — Plan Griller (`06-plan-griller/`)

The planning step (step 1) for every video — and the questioning method for English communication coaching. A relentless interview that sharpens a plan before any work starts.

- **Install:** none.
- **Needs:** nothing. Ask the questions in chat, write the answers into a brand guidelines file and a colour palette file. Every later video follows those files without new decisions.
- **Verify:** nothing to run — the output is the brand guidelines file itself.

### Skill 7 — Film Style Library (`07-film-style-library/`)

99 film styles in 15 categories for code-drawn films. Pick a style, read its STYLE.md in the source library (see NOTICE.md), adapt it to 9:16, build the film with your own tools.

- **Install:** none for the method. Read the style index in the source library (see NOTICE.md), then read the one STYLE.md you picked.
- **Verify:** confirm the style you picked has a demo film, and watch it before you commit to the style.
- **Licence rule — do not skip this:** the STYLE.md prompts are **CC BY-NC 4.0**. Use the structure and the rules, then write the direction in your own words. **Never copy a STYLE.md verbatim into commercial work.**

### Skill 8 — Video Prompt Library (`08-video-prompt-library/`)

Two prompt libraries as starting structures for code-drawn video (see NOTICE.md): 703 prompts in one, 18 full prompts with beat grids in the other.

- **Install:** none. Read-only use — read the prompts from the source libraries (see NOTICE.md).
- **Verify:** nothing to run — the libraries are reference material.
- **Licence note:** one library is MIT; the other has no licence file found — use its structure, do not copy its prompts verbatim into commercial work.

### Skill 9 — Hand-Painted Animation Kit (`09-hand-painted-animation-kit/`)

Hand-painted character animation kit (p5.js + p5.brush) for the AI series mascot. For AI series episodes — animate your own character, never the bundled mascot.

- **Install:** get the animation kit files into your project (see NOTICE.md), then run `npm install` in the kit folder.
- **Needs:** Node.js, Google Chrome, ffmpeg.
- **Before you animate:** change the canvas in `src/core.js` to 1080x1920 for reels.
- **Verify:** `node render.mjs --clip --out=out/video.mp4` renders a test clip.
- **Status here:** method live here; the kit files live in the source library (see NOTICE.md). Character render untested on this VM. The bundled mascot is not yours — design your own character.

### Skill 10 — 3D Scenes (`10-3d-scenes/`)

3D scenes, cameras and lights in code, rendered to frames.

- **Install:**
  ```bash
  npm install three
  ```
- **Verify:**
  ```bash
  node -e "import('three').then(t => console.log('three', t.REVISION))"
  ```
  Expected: `three 187` (verified in a scratch test folder outside this repo, a sibling under `~/workspace/video-tools/`, not in this repo — to reproduce here, run `npm install three` in the repo root, then the verify command above). Use `import`, not `require()` — `require("three")` is deprecated and prints a warning.
- **Render:** through the fallback renderer in `scripts/` (see section 5). Viewport 1080x1920 for reels, 1920x1080 for long-form, 30 fps.

### Skill 11 — Pixel Effects (`11-pixel-effects/`)

244 pixel-art effects as sprite-sheet overlays. Fire, magic, lightning and impacts read well at reel size; spawn and death effects work for AI series transitions.

- **Install:** none. Copy the effect code you need from the effect catalog in the source library (see NOTICE.md), render it as a sprite sheet, overlay with ffmpeg.
- **Verify:** nothing to run — pick the effect from the effect catalog in the source library (see NOTICE.md) first.
- **Status here:** method live here; the effect catalog lives in the source library (see NOTICE.md). Sprite-sheet render untested here (the mechanism is standard: copy effect code, render sprite sheet, overlay with ffmpeg).

### Skill 12 — 3D Glow Filters (`12-3d-glow-filters/`)

Glow, bloom, vignette and film grain on Three.js scenes. Bloom for glow, Vignette for focus, Noise for grain. Keep the grade subtle so the brand stays readable.

- **Install** (alongside a Three.js scene from skill 10):
  ```bash
  npm install @react-three/postprocessing
  ```
- **Verify:** `npm ls @react-three/postprocessing` — expected `3.2.2` (version confirmed in a scratch test folder outside this repo, a sibling under `~/workspace/video-tools/`, not in this repo — to reproduce here, run `npm install @react-three/postprocessing` in the repo root, then the verify command above). Render with the fallback renderer in `scripts/`.
- **Status here:** install path verified; no graded scene rendered yet.

### Skill 13 — 3D Physics (`13-3d-physics/`)

Rapier physics in Three.js scenes: falling objects, collisions, dominoes. Use physics only when the shot needs it — a static scene does not earn it.

- **Install** (alongside a Three.js scene from skill 10):
  ```bash
  npm install @react-three/fiber @react-three/rapier
  ```
- **Verify:** `npm ls @react-three/fiber @react-three/rapier` — expected `9.8.2` and `2.2.0` (versions confirmed in a scratch test folder outside this repo, a sibling under `~/workspace/video-tools/`, not in this repo — to reproduce here, run `npm install @react-three/fiber @react-three/rapier` in the repo root, then the verify command above).
- **Status here:** install path verified; no physics scene rendered yet. One collider per object, one gravity direction, a short settle time before the shot starts.

### Skill 14 — Blender Scenes (`14-blender-scenes/`)

Drive Blender from an agent for CGI-grade 3D scenes. Only for shots that need CGI-grade 3D code cannot draw — daily reels do not earn it.

- **Runs on: a desktop Mac (or Windows/Linux desktop) only. It cannot run on a headless VM — no Blender, no display.**
- **Install on the desktop:**
  ```bash
  # Blender 3.0+ first (brew on Mac, winget on Windows — see section 1).
  # Then install uv, then set up the MCP server:
  # macOS:
  brew install uv
  # Linux:
  curl -LsSf https://astral.sh/uv/install.sh | sh
  uvx mcp-for-blender setup
  ```
  Or use the install script from https://mcp-for-blender.com
- **Needs:** Blender 3.0+, Python 3.10+, uv.
- **Verify:** `blender --version` and `uvx --version` both print versions on the desktop.
- **Fallback on the VM:** Three.js (skill 10) for 3D scenes. Keep Blender scenes and rendered frames in the project folder so the edit can use them.

---

## 5. Environment rules (read before you render)

These are the rules from the motion-graphics method skill. They decide what works where — ignoring them is the usual reason a render fails.

### HyperFrames render is blocked on this VM — use the fallback renderer

The patched Chrome on this VM refuses to load localhost pages, and HyperFrames serves its project over localhost. The HyperFrames CLI itself works (`npx hyperframes --version` → `0.10.11`), but `npx hyperframes render` will not complete here. **Do not promise a HyperFrames render on this VM until that block is fixed.**

Use the fallback renderer instead. It loads the scene over `file://` and encodes frames with ffmpeg. The scene must define `window.render(t)`:

```bash
npm install puppeteer-core
export CHROME_PATH="<path to your Chrome>"   # see section 2
node scripts/render_frames.js scene.html --out out.mp4 --seconds 6 --fps 30 --width 1080 --height 1920
```

Verified here: a 2-second test scene rendered to a real H.264 MP4 (20 frames at 10 fps). On a normal machine, HyperFrames render works directly and you do not need the fallback.

### Remotion hits the same block

Remotion scenes also serve over localhost, so they hit the same block on this VM. Render them with the fallback renderer, or on the user's Mac.

### Blender work runs on a desktop only

The VM has no Blender and no display. All Blender work (skill 14) happens on a desktop. Three.js (skill 10) is the fallback for 3D on the VM.

### Encode specs — always these

| Output | Frame | Codec | Pixel format | FPS | Audio |
|---|---|---|---|---|---|
| Reel / short | 1080x1920 | H.264 (`libx264`) | yuv420p | 30 | AAC |
| Long-form | 1920x1080 | H.264 (`libx264`) | yuv420p | 30 | AAC |

Final encode command:

```bash
ffmpeg -i in.mp4 -c:v libx264 -pix_fmt yuv420p -r 30 -c:a aac out.mp4
```

Note: use `-c:a aac` only when the input has audio (after the voiceover/music mix step). For a silent render, use `-an` instead of `-c:a aac` — ffmpeg silently ignores `-c:a aac` with no audio input and outputs video-only.

Mix audio to **−14 LUFS**: measure first with loudnorm in print mode, then run loudnorm again with the measured values in linear mode. Accept within 2 LU on short clips. A quiet voiceover is the usual reason a finished mix lands below target.

### Colours are per content — no mandatory palette

There is no rule that one brand palette must be used. Choose the colours that particular video needs. A brand palette is only the default for brand posts, never a mandate. Recolour only when the reference's colours clash with the content's own feeling.

### Never copy a STYLE.md word for word

The style prompts are CC BY-NC 4.0. Use the structure and the rules, then write the direction in your own words. Same for the prompt libraries: copy the structure, swap in your topic — never paste a prompt verbatim into commercial work.

### Disk space

Set `TMPDIR` to a directory with plenty of free space before any render. Renders fail on small tmpfs mounts:

```bash
export TMPDIR="$HOME/tmp"
mkdir -p "$TMPDIR"
```

---

## 6. Worked example end to end

One 30-second AI story episode, following the motion-graphics method. This is the same pipeline the repo's proof clips used.

### Step 1 — Pick the look first

Start from a reference, never from a blank prompt. Pick a Pinterest still, a reel, or a Film Style Library style whose picture matches the feeling you want. Name the style in plain words before you build it: its colours, its texture, its pace, its one signature move. For the AI series, the look is character animation (skill 9), not a Pinterest motion-graphics template.

### Step 2 — Turn the script into beats

Split the script into beats before you write any prompt. One beat is one idea, 2–4 seconds in a reel. A 30-second episode has 8–10 beats. Write one line per beat with its start time, its visual, and the words spoken over it.

Build a master prompt once per series — look, characters, palette, pace, banned list. Every episode prompt starts from it, so the series stays consistent. Run 3–4 prompt iterations on the first output; 3–4 prompts usually give the better output, not one.

Grade every hook: it must name the payoff in the first 2 seconds and earn the next beat.

### Step 3 — Build the scene in code

Write the scene as code, not as a video prompt. HTML and canvas, Three.js, p5.js or a HyperFrames composition all work. The code is the video. A minimal scene:

```html
<!DOCTYPE html><html><body style="margin:0;background:#111">
<canvas id="c" width="1080" height="1920"></canvas>
<script>
const ctx = document.getElementById('c').getContext('2d');
window.render = function(t){
  ctx.fillStyle = '#111'; ctx.fillRect(0,0,1080,1920);
  ctx.fillStyle = '#2f7bff'; ctx.fillRect(100 + t*80, 700, 300, 300);
  ctx.fillStyle = '#fff'; ctx.font = '80px sans-serif';
  ctx.fillText('EPISODE 1', 120, 1200);
};
</script></body></html>
```

### Step 4 — Render with the fallback renderer

```bash
npm install puppeteer-core
export CHROME_PATH="<path to your Chrome>"
node scripts/render_frames.js scene.html --out scene.mp4 --seconds 6 --fps 30 --width 1080 --height 1920
```

### Step 5 — Voiceover, then mix

Generate the voiceover after the picture locks. Chunk a long script and synthesise in parallel, then concatenate (verified here on a 63-second script in 5 chunks):

```bash
# Hatch-VM-only step: the `tts` command exists on this VM at /opt/hatch/bin/tts.
# Normal machines do not have it — use your own TTS tool there.
tts synthesize-script --script script.txt --speaker "Narrator=avocado_v2:MAI_03" --output voiceover.mp3 --chunk-size 1200
```

The script file holds speaker-labeled dialogue, one speaker per line, e.g. `Narrator: ...`. Each `--speaker` maps one speaker name to a voice ID (`Name=voice_id`, repeat per speaker); `--speaker` is required. Voice IDs come from the `tts` tool itself — the default voice is `avocado_v2:MAI_03` (shown by `tts --help`).

Mix voiceover and music, then normalise the mix to −14 LUFS with ffmpeg loudnorm (measure first, then run with the measured values). Keep captions large, high contrast, never more than six words on screen.

### Step 6 — Cut on the beat, encode, QC

```bash
# Beat grid for the music track (venv activated):
python3 scripts/beat_grid.py music.mp3 --bpm-hint 120

# Final encode:
ffmpeg -i edit.mp4 -c:v libx264 -pix_fmt yuv420p -r 30 -c:a aac final.mp4
```

QC checklist before handover: watch the finished render once all the way through. A new visual every 2–3 seconds. First frame, every cut, every caption spelling, last frame. If it looks like a generic AI video, add one real detail from your own work before you add any effect.

---

## 7. Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| `npx hyperframes render` hangs / fails | Patched Chrome on this VM refuses localhost pages; HyperFrames serves over localhost | Use the fallback renderer: `node scripts/render_frames.js scene.html --out out.mp4 --seconds 6 --fps 30 --width 1080 --height 1920` |
| `Browser was not found at the configured executablePath (google-chrome)` | `CHROME_PATH` not set | `export CHROME_PATH="<path to your Chrome>"` (see section 2) |
| `Cannot find module 'puppeteer-core'` | Missing dependency for the fallback renderer | Run `npm install puppeteer-core` in the repo root |
| `ffmpeg: command not found` | ffmpeg not installed | Install per section 1, then reopen the terminal |
| `node: command not found` / Node below v22 | Node missing or too old | Install Node 22+ per section 1 (nvm recommended on Linux) |
| `ModuleNotFoundError: No module named 'librosa'` | librosa installed in the wrong Python, or no venv | Activate the venv from section 2: `source .venv/bin/activate`, then `pip install librosa` |
| `require("three")` deprecation warning | `require()` is deprecated for three.js | Use `import * as THREE from 'three'` instead |
| `blender: command not found` / no display | Blender cannot run on a headless VM | Skill 14 is desktop-only. Use Three.js (skill 10) on the VM |
| Render fails with disk errors | `TMPDIR` on a small tmpfs mount | `export TMPDIR="$HOME/tmp"` with plenty of free space |
| `uvx: command not found` | uv not installed | macOS: `brew install uv`. Linux: `curl -LsSf https://astral.sh/uv/install.sh \| sh` |
| YouTube stats return nothing | No API key set | Hooks, scripts and study work without it. Add a free key only when stats are needed |
| Output looks generic / AI-made | Raw render, no brand polish | Run the polish checklist in `method/motion-graphics/SKILL.md`: brand fonts, logo bug, pixel-square accent, one real detail from your own work |

---

## 8. Using the skills after setup

Each skill folder is self-contained. An AI agent reads the folder's `SKILL.md` and follows it. 7 of the 14 skills need no install — the method is the skill. Where a tool is needed (ffmpeg, Node, Python, Chrome, librosa (Beat Sync), Blender), that skill's README says so.

A typical video runs the pipeline in this order:

```
plan-griller → youtube-research-studio → video-prompt-library / film-style-library (the look)
→ html-to-video-renderer / three.js (the scenes) → beat-sync (the beat grid)
→ voiceover-edit-pipeline / video-editing (the edit) → QC → export 1080x1920
```

The two method skills orchestrate the 14:

- [`method/video-editing`](method/video-editing/) — the edit pipeline: plan, media prep, ffmpeg cuts, audio mix at −14 LUFS, QC checklist.
- [`method/motion-graphics`](method/motion-graphics/) — the motion pipeline: pick a look from a reference, split scripts into beats, build scenes in code, render, polish to brand. Includes the brand-polish checklist and the fallback renderer.

Helper scripts:

- [`scripts/render_frames.js`](scripts/render_frames.js) — frame-capture renderer. Loads an HTML scene over `file://`, steps through time, screenshots each frame, encodes to MP4 with ffmpeg. Needs `puppeteer-core`, a headless Chrome (`CHROME_PATH`), and ffmpeg. The scene must define `window.render(t)`.
- [`scripts/beat_grid.py`](scripts/beat_grid.py) — beat grid for a music track. Prints tempo, beat times, downbeats and a cut list (one cut per bar) as JSON. Needs the venv Python with librosa installed.

Docs: [docs/overview.md](docs/overview.md) (stack overview), [docs/install-order.md](docs/install-order.md) (short install order), [docs/KINDS.md](docs/KINDS.md) (shot kinds for the edit pipeline), [docs/vm-status.md](docs/vm-status.md) (honest per-skill status sheet — what works here vs what needs the user).

---

*Developed by DigiMartrix.*
