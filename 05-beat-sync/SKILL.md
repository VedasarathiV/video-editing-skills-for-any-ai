# Beat Sync

## Get the beat grid

- Run `python scripts/beat_grid.py music.mp3 --bpm-hint 120` on the music track. It prints the tempo, the beat times, the downbeats and a cut list with one cut per bar.

- Place cuts on the bar starts it returns. Cut on the beat for energy, cut on the downbeat for a new section.

- Pass a bpm hint when you know the tempo. It keeps the tracker honest on sparse tracks.

- Check the first four beats by ear before you cut a whole video. A wrong grid ruins every cut after it.

## Use the grid in the edit

- Build the edit from the cut list. One shot per bar for a fast reel, one shot per two bars for a calm one.

- When the music has no clear beat, cut on the voiceover pauses instead of forcing a beat grid.

- The helper script lives in `scripts/beat_grid.py` in this repo. It needs a Python environment with librosa installed (`pip install librosa`) — librosa is the audio-analysis tool this skill (Beat Sync) uses.

## Good output looks like

- Cuts landing on bar starts, no cut drifting off the beat by the end of the track, and the first four beats checked by ear before the full cut — then the edit passes the [quality gates](../QUALITY.md) for pacing and audio.

## Websites

- Upstream sources for this skill are listed in [CREDITS.md](../CREDITS.md) at the repo root.

## Alternatives for better results

- When the track is a simple click or metronome, read the tempo from the file name instead of analysing it.

- When the beat grid looks noisy, analyse a longer stretch of the track and use the middle bars.
