# Quality Gates — Ship Nothing Below This Bar

Every video built with these skills passes these gates before handover. A gate is a yes/no check, not a feeling. If any gate fails, fix it — do not ship around it.

## Universal gates (every video, every type)

### Picture

- **Reels:** 1080x1920, 30 fps. **Long-form:** 1920x1080, 30 fps.
- **Encode:** H.264, `yuv420p`, AAC audio. Example:
  `ffmpeg -i in.mp4 -c:v libx264 -pix_fmt yuv420p -r 30 -c:a aac out.mp4`
- **No blank or frozen frames.** Scrub the timeline; every second must show a deliberate visual.
- **Text readable at phone size.** Check the export on a phone screen, not just a desktop monitor. If a caption needs squinting, it is too small.

### Audio

- **Voiceover and final mix at −14 LUFS** (accept within 2 LU on short clips). Measure with loudnorm in print mode first, then run loudnorm again with the measured values. A quiet voiceover is the usual reason a finished mix lands below target.
- **Music ducked ~18 dB under the voice** while anyone speaks, then rising in gaps.
- **No clicks at the head or tail.** Fade audio in and out with afade.
- **No room hum, no robotic denoise.** Highpass at 80 Hz for hum; tame sibilance by ear.

### Captions

- **Large type, high contrast, max 2 lines, max 6 words on screen at once.**
- **Exact script words, never a paraphrase.** Check every caption spelling against the script.
- **Captions never covered** by the logo bug, effects or lower thirds.

### Pacing

- **A new visual every 2–3 seconds.** A still frame longer than that loses the viewer.
- **A beat change on the music** where the brand system says so — cuts land on bar starts (see Beat Sync).
- **No single static shot past 10 seconds** in long-form. Cut the beat or add a pattern interrupt every 30–60 seconds (a new visual, a question, a number, a change of pace).

### Hook

- **The payoff is named in the first 2 seconds.** The strongest line or image goes first; the original opening moves later if it is slower.
- **Every hook is graded before recording** (hook-machine in YouTube Research Studio). A hook that does not earn the next beat is rewritten, not shipped.

### Polish — the watch-once test

- **Logo bug small, in the corner, out of the caption zone.** Pixel-square accent small, same rule.
- **Never ship a raw code-drawn look.** It visibly looks AI-made until polished: brand fonts and sizes, the content's own colours, one real detail from the user's own work (a real screenshot, a real number) before any extra effect.
- **Colours are chosen per content.** The default brand palette is the default for brand posts, never a mandate. Recolour only when the reference's colours clash with the content's own feeling.
- **Watch the finished video once, all the way through, and ask: does this look like a real video or a generic AI video?** If it looks generic, add one real detail before you add any effect.
- **Check the first frame, every cut, every caption spelling, and the last frame.**

## Per-type gates

### Long-form YouTube

- Chapters with timestamps in the video description; a chapter past 10 minutes is mandatory.
- One beat is one idea; each chapter gets its own mini hook.
- Script checked word by word against the finished video — fix any shot that does not match what is being said.
- Thumbnail: one idea, one face or object, tested at phone size. Title names the payoff.

### Motivational reel (30 seconds, 9:16)

- Hook-first: the strongest line in the first 1.5 seconds.
- Kinetic type, bold statements, beat-synced cuts — cuts on the beat, not near it.
- 8–10 beats for a 30-second reel, one idea per beat.
- Effect accents small on screen; the message is never hidden behind an effect.

### AI story reel (daily 30-second episode)

- Same character, same voice, same look as every other episode — the master prompt holds the look, characters, palette, pace and banned list.
- Character animation, not a template: animate the series' own characters, do not dress the episode in a motion-graphics template.
- Canvas 1080x1920, brush-wipe transitions, no mascot character from any kit.
- Story checked beat by beat: 8–10 beats, each with a start time, a visual and the words spoken over it.

### Recorded-footage edit

- Dead air trimmed first: pauses longer than 0.4 seconds cut, false starts removed, a breath kept before each new thought.
- Hook-first: the strongest line moved to the first 1.5 seconds; never cut a sentence in the middle — cut on pauses and breaths.
- Captions on every reel (most viewers watch with sound off), exact words.
- Face or subject stays in frame after the 9:16 crop; reframe when it drifts.
- Audio cleaned before the mix and the changes told to the user — never pretend a noisy take is clean.

## Quick verify commands

```bash
# Frame size, fps, codec
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,codec_name -of default=noprint_wrappers=1 out.mp4

# Loudness (integrated LUFS)
ffmpeg -i out.mp4 -vn -af loudnorm=print_format=json -f null - 2>&1 | grep -A 12 Parsed_loudnorm

# Duration
ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 out.mp4
```

## Where this is enforced

- `method/video-editing` — the edit pipeline checks every gate in its "Render and check" step.
- `method/motion-graphics` — the motion pipeline runs the polish checklist and the watch-once test on every render.
- Every one of the 14 skills has a "Good output looks like" bar in its `SKILL.md` that points back here.
