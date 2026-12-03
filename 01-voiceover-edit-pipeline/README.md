# Voiceover Edit Pipeline

**Source:** See [CREDITS.md](../CREDITS.md) for the upstream source of this skill.

**Status here:** Pipeline live here; renders go through the fallback renderer (`scripts/render_frames.js`) where HyperFrames is blocked.

**Use it for:** The edit step for all four video jobs.

## What it does

Edit voiceover-led videos in code: a brand design system first, then a shot list with one shot per visual change, storyboard stills, and a self-check against the script word by word. Pace rule: something new on screen every 2 to 3 seconds.

## Setup

No install for the method itself. Needs Python 3.10+, ffmpeg, and HyperFrames (or the fallback renderer) for the render step. Transcription is skipped when you generated the voiceover yourself — you already know the timings.

See `SKILL.md` in this folder for the full method.
