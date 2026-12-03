# motion-graphics — The Motion Pipeline (Method Skill)

**Upstream:** Our own method skill. Orchestrates the 14 repo skills into code-drawn motion graphics.

**Status here:** Live here. Verified: Episode 01 proof (grill round, 5 hooks, 10 beats, master prompt, 10 clip prompts), fallback render at 1080x1920.

## What it does

The motion pipeline for all four video jobs: pick the look from a reference (never a blank prompt), split scripts into beats, build scenes in code (HTML/canvas, Three.js, p5.js, HyperFrames), render, and polish to the brand. Includes the brand-polish checklist — a raw code-drawn look visibly looks AI-made until it is polished.

## Setup

Needs Node.js, ffmpeg, headless Chrome, and the fallback renderer in `scripts/render_frames.js`.

## Licence note

A downloaded reference is never used as-is: reverse-engineer its visual DNA and rebuild from scratch. Film Style Library STYLE.md prompts are CC BY-NC 4.0 — structure only, never verbatim.

See `SKILL.md` in this folder for the full method.
