# Video Editing Skills for Any AI

<p align="center"><img src="intro-banner.gif" width="100%" alt="Video Editing Skills for Any AI"></p>

<p align="center"><a href="README.md#the-14-skills-ranked-by-usefulness"><img src="https://img.shields.io/badge/skills-14-2E7CF6" alt="14 skills"></a> <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-22c55e" alt="MIT licence"></a> <a href="SETUP.md"><img src="https://img.shields.io/badge/setup-full_guide-2E7CF6" alt="Setup guide"></a></p>

**14 verified video-editing and motion-graphics skills for any AI agent — from research and scripting to code-drawn renders, beat-synced edits and 9:16 exports.**

These skills were built for real video production — long-form YouTube videos, motivational reels, a daily 30-second AI story series, and edits of recorded footage — and verified on a Linux VM (ffmpeg 8.1.2, Node 24, Python 3.12) and on macOS for the Blender work. An AI agent reads a skill folder and follows it. 7 of the 14 skills need no install — the method is the skill.

*Developed by DigiMartrix.*

> **No Antigravity. No Claude Code.** Everything here runs on your own tools: ffmpeg, a headless browser, Python, and the skills in this repo.

## Start here

- **First video in about 30 minutes** — follow the [full setup guide](SETUP.md): prerequisites with exact versions, all 14 skills in ranking order with install and verify commands, environment rules, a worked example, and troubleshooting.
- **Shipping a video?** Check it against the [quality gates](QUALITY.md) — resolution and encode specs, −14 LUFS audio, captions, pacing, hook rule and the watch-once test, per video type.

## Install

7 of the 14 skills need no install at all — the method is the skill. You only install the tools, then clone the repo.

**1. Prerequisites** — Node 22+, Python 3.10+, ffmpeg 7+, git:

```bash
# Linux
sudo apt update && sudo apt install -y ffmpeg git python3 python3-venv
# Node 22+ via nvm (restart your shell after installing nvm, then):
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
nvm install 22
nvm use 22

# macOS
brew install ffmpeg node python git

# Windows (PowerShell)
winget install Gyan.FFmpeg OpenJS.NodeJS Python.Python.3 Git.Git
```

**2. Clone the repo** — this installs the skills themselves:

```bash
git clone https://github.com/VedasarathiV/video-editing-skills-for-any-ai.git
cd video-editing-skills-for-any-ai
```

**3. Tools the skills need:**

```bash
# Beat Sync — librosa, in a virtual environment (never into system Python)
python3 -m venv .venv
source .venv/bin/activate   # macOS / Linux
# .venv\Scripts\activate    # Windows (PowerShell)
pip install librosa

# Fallback renderer — headless Chrome driver
npm install puppeteer-core
export CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"  # macOS
# export CHROME_PATH="/usr/bin/google-chrome"  # Linux
# set CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe   # Windows
```

**4. Per-skill installs** — only if you use that skill:

```bash
npx hyperframes init my-video                         # Skill 2 — HTML-to-Video Renderer
pip install librosa                                     # Skill 5 — Beat Sync (in the .venv — see §3)
# Skill 9 — Hand-Painted Animation Kit: get the kit files first (see NOTICE.md),
# then run npm install inside the kit folder
npm install three                                      # Skill 10 — 3D Scenes
npm install @react-three/postprocessing                # Skill 12 — 3D Glow Filters
npm install @react-three/fiber @react-three/rapier     # Skill 13 — 3D Physics
brew install --cask blender                            # Skill 14 — Blender Scenes (macOS)
brew install uv                                        # Skill 14 — Blender Scenes (macOS)
# winget install BlenderFoundation.Blender             # Skill 14 — Blender Scenes (Windows)
uvx mcp-for-blender setup                              # Skill 14 — Blender Scenes (desktop only)
```

**Verify it works:**

```bash
node --version && python3 --version && ffmpeg -version
python -c "import librosa; print(librosa.__version__)"   # in the venv — expected 1.0.1
npx hyperframes --version                                # expected 0.10.11
npm ls @react-three/postprocessing                     # expected 3.2.2
npm ls @react-three/fiber @react-three/rapier         # expected 9.8.2 / 2.2.0
```

Full guide with troubleshooting: [SETUP.md](SETUP.md).

▶️ **Watch the intro (11 seconds):** press play below.

https://github.com/user-attachments/assets/b69b27df-19f6-432b-9599-9162984fb176

## What this is

- **14 skills**, each a complete method — tested where the VM allows; see docs/vm-status.md for what is untested, ranked by how useful it actually is — not by stars. Each folder has `SKILL.md` (the method), `README.md` (what it does, when to use it, its status) and `skill.yaml`.
- **2 method skills** (`method/`) that orchestrate the 14 into finished videos: `video-editing` (the edit pipeline) and `motion-graphics` (the motion pipeline).
- **2 helper scripts** (`scripts/`): a frame-capture renderer for code-drawn scenes and a beat-grid script for cutting on the beat.
- **Docs** (`docs/`): the stack overview, the install order, the skill kinds index ([KINDS.md](docs/KINDS.md)), and an honest status sheet of what works where.

The skills work with any brand palette. Set your colours in your brand design file — the methods do not depend on any particular colours.

## The 4 video jobs these skills serve

1. **Long-form YouTube videos** — research, script, voiceover-led edit with chapters.
2. **Motivational Instagram reels** — 30-second vertical reels, kinetic type, beat-synced cuts.
3. **AI story reels** — daily 30-second episodes from a script and characters.
4. **Recorded-footage edits** — trim, hook-first, captions, 9:16 crop, audio cleanup, music.

## The 14 skills (ranked by usefulness)

| # | Skill | What it does | Status |
|---|-------|--------------|--------|
| 1 | [Voiceover Edit Pipeline](01-voiceover-edit-pipeline/) | Voiceover-led edit pipeline: design-system-first, shot lists, storyboard stills, self-check | Pipeline live; render via fallback renderer |
| 2 | [HTML-to-Video Renderer](02-html-to-video-renderer/) | Write scenes as plain HTML, render to MP4 — the camera for the code timeline | CLI 0.10.11 live; render blocked in sandboxed Chrome, fallback works |
| 3 | [YouTube Research Studio](03-youtube-research-studio/) | Research what works: outliers, hooks, scripts in the creator's voice (11 skills) | Live; YouTube API key only for channel stats |
| 4 | [Launch Shot Library](04-launch-shot-library/) | 150 tuned launch-video shots from real product pages, storyboarded into an editable MP4 | Method live; 150-shot source library — see NOTICE.md; Remotion render blocked, fallback works |
| 5 | [Beat Sync](05-beat-sync/) | Beat and tempo analysis for music — cut the edit on the beat | Live; librosa 1.0.1 verified |
| 6 | [Plan Griller](06-plan-griller/) | Relentless interview that sharpens a plan and builds the brand system first; also the English-coaching method | Live, no install |
| 7 | [Film Style Library](07-film-style-library/) | 99 film styles in 15 categories for code-drawn films | Method live; 99 style files in the source library — see NOTICE.md; plugin not run |
| 8 | [Video Prompt Library](08-video-prompt-library/) | Two prompt libraries as starting structures for code-drawn video (703 prompts + 18 full prompts with beat grids) | Method live; prompts in the source libraries — see NOTICE.md |
| 9 | [Hand-Painted Animation Kit](09-hand-painted-animation-kit/) | Hand-painted character animation kit (p5.js + p5.brush) for the AI series characters | Method live; kit files in the source library — see NOTICE.md; character render untested |
| 10 | [3D Scenes](10-3d-scenes/) | 3D scenes, cameras and lights in code, rendered to frames | Live; Three.js r187 verified |
| 11 | [Pixel Effects](11-pixel-effects/) | 244 pixel-art effects as sprite-sheet overlays | Method live; effect catalog in the source library — see NOTICE.md; sprite-sheet render untested |
| 12 | [3D Glow Filters](12-3d-glow-filters/) | Glow, bloom, vignette and film grain on Three.js scenes | Install path verified; no graded scene rendered yet |
| 13 | [3D Physics](13-3d-physics/) | Rapier physics in Three.js scenes: falling objects, collisions, dominoes | Install path verified; no physics scene rendered yet |
| 14 | [Blender Scenes](14-blender-scenes/) | Drive Blender from an agent for CGI-grade 3D scenes | Desktop only (Mac/Windows/Linux) — cannot run on a headless VM |

The top 4 run the whole pipeline: research what to make (`youtube-research-studio`), write the code timeline, render it (`html-to-video-renderer`), edit it (`voiceover-edit-pipeline`), with launch shots from `launch-shot-library`. Everything else is a library, an accent, or a special case. See [docs/overview.md](docs/overview.md).

## Install order

From the source workflow, in this order:

1. **Plan Griller first.** It builds the brand system (guidelines + palette). Every video after it follows the brand without new decisions.
2. **YouTube research.** Research what works before you make anything.
3. **HTML-to-Video Renderer.** The motion-graphics and animation engine.
4. **Video-editing skill.** Test-edit a video end to end.

Full requirements and per-skill setup: [docs/install-order.md](docs/install-order.md).

## How to use a skill

Each skill folder is self-contained. An AI agent reads the folder's `SKILL.md` and follows it. 7 of the 14 skills need no install — the method is the skill. Where a tool is needed (ffmpeg, Node, Python, Chrome, librosa (Beat Sync), Blender), the skill's README says so.

A typical video runs the pipeline in this order:

```
plan-griller → youtube-research-studio → video-prompt-library / film-style-library (the look)
→ html-to-video-renderer / three.js (the scenes) → beat-sync (the beat grid)
→ voiceover-edit-pipeline / video-editing (the edit) → QC → export 1080x1920
```

## Method skills

- [`method/video-editing`](method/video-editing/) — the edit pipeline: plan, media prep, ffmpeg cuts, audio mix at −14 LUFS, QC checklist. Verified end to end.
- [`method/motion-graphics`](method/motion-graphics/) — the motion pipeline: pick a look from a reference, split scripts into beats, build scenes in code, render, polish to brand. Includes the brand-polish checklist and the fallback renderer.

## Helper scripts

- [`scripts/render_frames.js`](scripts/render_frames.js) — frame-capture renderer. Loads an HTML scene over `file://`, steps through time, screenshots each frame, encodes to MP4 with ffmpeg. Use it when HyperFrames or Remotion cannot render because headless Chrome refuses localhost pages. Needs `puppeteer-core`, a headless Chrome (`CHROME_PATH`), and ffmpeg. The scene must define `window.render(t)`.
- [`scripts/beat_grid.py`](scripts/beat_grid.py) — beat grid for a music track. Prints tempo, beat times, downbeats and a cut list (one cut per bar) as JSON. Needs a Python environment with librosa installed (the audio-analysis tool Beat Sync uses).

## Honest limits

- **HyperFrames and Remotion renders are blocked in some sandboxed Chrome builds** (localhost pages refused). The fallback renderer in `scripts/` is the workaround; on a normal machine the renders work directly.
- **Blender is Mac/desktop only.** No Blender, no display on a headless VM. Three.js is the fallback for 3D there.
- **No automated retention scorer and no automated thumbnail tester.** The hook-machine grades hooks, the pace rules cover retention by method, and thumbnails are checked at phone size by hand.
- **Video-model clips (Flow/Veo) need the user's own AI plan and credits.** The prompt structures in this repo are ready; the clips themselves are not generated here.
- **YouTube channel stats need a free YouTube API key.** Hooks, scripts and study work without it.

See [docs/vm-status.md](docs/vm-status.md) for the full per-skill status sheet.

## Licence

MIT for the original content in this repository (the skill files, method skills, scripts, docs and logo). See [LICENSE](LICENSE).
