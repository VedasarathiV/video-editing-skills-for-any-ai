# Beat Sync

**Source:** See [CREDITS.md](../CREDITS.md) for the upstream source of this skill.

**Status here:** Live here. librosa 1.0.1 verified; beat detection tested on a 120 BPM click track (detected 117.5 BPM, beats at 0.5 s spacing).

**Use it for:** Any video with music, all four jobs.

## What it does

Python audio and music analysis: tempo, beat tracking, downbeats, energy per bar. The helper script `scripts/beat_grid.py` prints the tempo, beat times, downbeats and a cut list with one cut per bar, so the edit cuts on the beat.

## Setup

Needs a Python environment with librosa installed (`pip install librosa`) — librosa is the audio-analysis tool this skill (Beat Sync) uses. Run `python scripts/beat_grid.py music.mp3 --bpm-hint 120`.

See `SKILL.md` in this folder for the full method.
