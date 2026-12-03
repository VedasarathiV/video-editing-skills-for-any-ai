# Video Editing Skills for Any AI

![Video Editing Skills for Any AI](logo.svg)

**14 verified video-editing and motion-graphics skills for any AI agent — from research and scripting to code-drawn renders, beat-synced edits and 9:16 exports.**

Built by [DigiMartrix](https://digimartrix.com). These skills were developed for DigiMartrix's own video production — long-form YouTube videos, motivational reels, a daily 30-second AI story series, and edits of recorded footage — and packaged here so any AI agent can use them. They were verified on a Linux VM (ffmpeg 8.1.2, Node 24, Python 3.12) and on macOS for the Blender work.

> **No Antigravity. No Claude Code.** Everything here runs on your own tools: ffmpeg, a headless browser, Python, and the skills in this repo.

## What this is

- **14 skills**, each adapted from a real open-source repo, ranked by how useful it actually is — not by stars. Each folder has `SKILL.md` (the method), `README.md` (what it does, when to use it, its status) and `skill.yaml`.
- **2 method skills** (`method/`) that orchestrate the 14 into finished videos: `video-editing` (the edit pipeline) and `motion-graphics` (the motion pipeline).
- **2 helper scripts** (`scripts/`): a frame-capture renderer for code-drawn scenes and a beat-grid script for cutting on the beat.
- **Docs** (`docs/`): the stack overview, the install order, and an honest status sheet of what works where.

The skills were written for the DigiMartrix brand (black background, blue D and red/orange M, pixel squares). Swap the palette in your brand design file for your own — the methods do not depend on the colours.

## The 4 video jobs these skills serve

1. **Long-form YouTube videos** — research, script, voiceover-led edit with chapters.
2. **Motivational Instagram reels** — 30-second vertical reels, kinetic type, beat-synced cuts.
3. **AI story reels** — daily 30-second episodes from a script and characters.
4. **Recorded-footage edits** — trim, hook-first, captions, 9:16 crop, audio cleanup, music.

## The 14 skills (ranked by usefulness)

| # | Skill | What it does | Upstream | Status here |
|---|-------|--------------|----------|-------------|
| 1 | [ytb-edit-kit](01-ytb-edit-kit/) | Voiceover-led edit pipeline: design-system-first, shot lists, storyboard stills, self-check | [Mohcen56/ytb-edit-kit](https://github.com/Mohcen56/ytb-edit-kit) | Pipeline live; render via fallback renderer |
| 2 | [hyperframes](02-hyperframes/) | Write scenes as plain HTML, render to MP4 — the camera for the code timeline | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | CLI 0.10.10 live; render blocked in sandboxed Chrome, fallback works |
| 3 | [ytb-research](03-ytb-research/) | Research what works: outliers, hooks, scripts in the creator's voice (11 skills) | [Mohcen56/ytb-research-skills](https://github.com/Mohcen56/ytb-research-skills) | Live; YouTube API key only for channel stats |
| 4 | [video-shotcraft](04-video-shotcraft/) | 150 tuned launch-video shots from real product pages, storyboarded into an editable MP4 | [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | Shot library live; Remotion render blocked, fallback works |
| 5 | [librosa](05-librosa/) | Beat and tempo analysis for music — cut the edit on the beat | [librosa/librosa](https://github.com/librosa/librosa) | Live; librosa 1.0.1 verified |
| 6 | [grill-me](06-grill-me/) | Relentless interview that sharpens a plan and builds the brand system first; also the English-coaching method | [mattpocock/skills](https://github.com/mattpocock/skills) | Live, no install |
| 7 | [lemo-opuscar](07-lemo-opuscar/) | 99 film styles in 15 categories for code-drawn films | [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | Style files live; plugin not run |
| 8 | [prompt-packs](08-prompt-packs/) | Two prompt libraries as starting structures for code-drawn video (703 prompts + 18 full prompts with beat grids) | [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) · [joeseesun/opus-video-prompts](https://github.com/joeseesun/opus-video-prompts) | Live, read-only |
| 9 | [claude-animation-base](09-claude-animation-base/) | Hand-painted character animation kit (p5.js + p5.brush) for the AI series mascot | [JohnHeibel/ClaudeAnimationBase](https://github.com/JohnHeibel/ClaudeAnimationBase) | Kit readable; character render untested |
| 10 | [threejs](10-threejs/) | 3D scenes, cameras and lights in code, rendered to frames | [mrdoob/three.js](https://github.com/mrdoob/three.js) | Live; three r187 verified |
| 11 | [pixelfx](11-pixelfx/) | 244 pixel-art effects as sprite-sheet overlays | [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) | Live; sprite-sheet render untested |
| 12 | [react-postprocessing](12-react-postprocessing/) | Glow, bloom, vignette and film grain on Three.js scenes | [pmndrs/react-postprocessing](https://github.com/pmndrs/react-postprocessing) | Install path verified; no graded scene rendered yet |
| 13 | [react-three-rapier](13-react-three-rapier/) | Rapier physics in Three.js scenes: falling objects, collisions, dominoes | [pmndrs/react-three-rapier](https://github.com/pmndrs/react-three-rapier) | Install path verified; no physics scene rendered yet |
| 14 | [mcp-for-blender](14-mcp-for-blender/) | Drive Blender from an agent for CGI-grade 3D scenes | [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | Mac only — cannot run on a headless VM |

The top 4 run the whole pipeline: research what to make (`ytb-research`), write the code timeline, render it (`hyperframes`), edit it (`ytb-edit-kit`), with launch shots from `video-shotcraft`. Everything else is a library, an accent, or a special case. See [docs/overview.md](docs/overview.md).

## Install order

From the source workflow, in this order:

1. **Grill Me first.** It builds the brand system (guidelines + palette). Every video after it follows the brand without new decisions.
2. **YouTube research.** Research what works before you make anything.
3. **HyperFrames.** The motion-graphics and animation engine.
4. **Video-editing skill.** Test-edit a video end to end.

Full requirements and per-skill setup: [docs/install-order.md](docs/install-order.md).

## How to use a skill

Each skill folder is self-contained. An AI agent reads the folder's `SKILL.md` and follows it. Most skills need no install — the method is the skill. Where a tool is needed (ffmpeg, Node, Python, Chrome, librosa, Blender), the skill's README says so.

A typical video runs the pipeline in this order:

```
grill-me → ytb-research → prompt-packs / lemo-opuscar (the look)
→ hyperframes / three.js (the scenes) → librosa (the beat grid)
→ ytb-edit-kit / video-editing (the edit) → QC → export 1080x1920
```

## Method skills

- [`method/video-editing`](method/video-editing/) — the edit pipeline: plan, media prep, ffmpeg cuts, audio mix at −14 LUFS, QC checklist. Verified end to end.
- [`method/motion-graphics`](method/motion-graphics/) — the motion pipeline: pick a look from a reference, split scripts into beats, build scenes in code, render, polish to brand. Includes the brand-polish checklist and the fallback renderer.

## Helper scripts

- [`scripts/render_frames.js`](scripts/render_frames.js) — frame-capture renderer. Loads an HTML scene over `file://`, steps through time, screenshots each frame, encodes to MP4 with ffmpeg. Use it when HyperFrames or Remotion cannot render because headless Chrome refuses localhost pages. Needs `puppeteer-core`, a headless Chrome (`CHROME_PATH`), and ffmpeg. The scene must define `window.render(t)`.
- [`scripts/beat_grid.py`](scripts/beat_grid.py) — beat grid for a music track. Prints tempo, beat times, downbeats and a cut list (one cut per bar) as JSON. Needs a Python environment with librosa installed.

## Honest limits

- **HyperFrames and Remotion renders are blocked in some sandboxed Chrome builds** (localhost pages refused). The fallback renderer in `scripts/` is the workaround; on a normal machine the renders work directly.
- **Blender is Mac/desktop only.** No Blender, no display on a headless VM. Three.js is the fallback for 3D there.
- **No automated retention scorer and no automated thumbnail tester.** The hook-machine grades hooks, the pace rules cover retention by method, and thumbnails are checked at phone size by hand.
- **Video-model clips (Flow/Veo) need the user's own AI plan and credits.** The prompt structures in this repo are ready; the clips themselves are not generated here.
- **YouTube channel stats need a free YouTube API key.** Hooks, scripts and study work without it.

See [docs/vm-status.md](docs/vm-status.md) for the full per-skill status sheet.

## Credits

Every skill credits and links its upstream repo — see each skill's README. The adapted `SKILL.md` files in this repo are written in our own words; no upstream file is copied verbatim.

- **lemo-opuscar** — code is MIT; its `STYLE.md` prompts are **CC BY-NC 4.0**. This repo uses their structure only and writes the direction in its own words. Never copy a `STYLE.md` verbatim into commercial work.
- **opus-video-prompts** (joeseesun) — **no licence file found**. This repo uses its structure only, never its prompts verbatim.
- **awesome-opus5-5-videos** — MIT.
- **pixelfx** — MIT.
- **Claude Animation Base** — the kit is used with our own characters. **Clawd is Anthropic's mascot** and is never used for DigiMartrix work.
- All other upstream repos keep their own licences — check the linked repo.

## Licence

MIT for the original content in this repository (the adapted skill files, method skills, scripts, docs and logo). See [LICENSE](LICENSE). Upstream works linked or referenced here keep their own licences.
