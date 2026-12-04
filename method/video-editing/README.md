# video-editing — The Edit Pipeline (Method Skill)

**Upstream:** Our own method skill. Orchestrates the 14 repo skills into finished edits.

**Status here:** Live here. Verified end to end (loudness −15 to −16 LUFS in tests, target −14): test reel, Episode 01 proof clip, recorded-footage edit, 63-second chunked voiceover.

## What it does

The edit pipeline for all four video jobs: plan the edit, prepare the media, cut and assemble with ffmpeg, mix the audio to −14 LUFS, render 1080x1920 H.264/AAC, and check the finished video against the brief before handover. Includes the recorded-footage pipeline (intake checklist, hook-first, captions, 9:16 crop, audio cleanup) and the long-form pipeline (chapters, retention editing, thumbnails).

## Setup

Needs ffmpeg, a TTS tool, and the beat-sync environment for beat grids. Helper script: `scripts/beat_grid.py`.

See `SKILL.md` in this folder for the full method.
