#!/usr/bin/env python3
"""Beat grid for a music track. Prints tempo and beat times as JSON.

Usage:
  python beat_grid.py music.mp3 [--bpm-hint 120] [--start 0] [--end 30]

Output is JSON with tempo_bpm, beat_times (seconds), downbeats (every 4th
beat, useful as bar starts) and a suggested cut list (one cut per bar).
Requires a Python environment with librosa installed (pip install librosa).
"""
import argparse
import json
import sys

import librosa
import numpy as np


def main() -> int:
    parser = argparse.ArgumentParser(description="Beat grid for a music track")
    parser.add_argument("audio", help="Audio file (mp3, wav, m4a)")
    parser.add_argument("--bpm-hint", type=float, default=None,
                        help="Expected BPM, used as a hint only")
    parser.add_argument("--start", type=float, default=0.0,
                        help="Analyse from this second")
    parser.add_argument("--end", type=float, default=None,
                        help="Analyse up to this second")
    args = parser.parse_args()

    y, sr = librosa.load(args.audio, sr=22050, offset=args.start,
                         duration=(args.end - args.start) if args.end else None)
    kwargs = {}
    if args.bpm_hint:
        kwargs["start_bpm"] = args.bpm_hint
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr, **kwargs)
    tempo = float(np.atleast_1d(tempo)[0])
    times = librosa.frames_to_time(beats, sr=sr) + args.start
    times = [round(float(t), 3) for t in times]
    downbeats = times[::4]
    bars = []
    for i in range(len(downbeats) - 1):
        bars.append({"bar": i + 1, "start": downbeats[i], "end": downbeats[i + 1]})
    result = {
        "file": args.audio,
        "tempo_bpm": round(tempo, 1),
        "beat_count": len(times),
        "beat_times": times,
        "downbeats": downbeats,
        "cut_on_bars": bars,
    }
    print(json.dumps(result, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
