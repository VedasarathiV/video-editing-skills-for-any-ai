# Stack Overview

14 verified video-editing and motion-graphics skills for any AI agent, plus 2 method skills that orchestrate them. Ranked by how useful each one actually is for making videos — not by stars.

## The 4 video jobs

1. **Long-form YouTube videos** — research, script, voiceover-led edit with chapters.
2. **Motivational Instagram reels** — 30-second vertical reels, kinetic type, beat-synced cuts.
3. **AI story reels** — daily 30-second episodes from a script and characters.
4. **Recorded-footage edits** — trim, hook-first, captions, 9:16 crop, audio cleanup, music.

## The workflow

```
grill-me → ytb-research → prompt-packs / lemo-opuscar (the look)
→ hyperframes / three.js (the scenes) → librosa (the beat grid)
→ ytb-edit-kit / video-editing (the edit) → QC → export 1080x1920
```

1. **Grill Me first.** It builds the brand system (guidelines + palette). Every video after it follows the brand without new decisions.
2. **YouTube research.** Research what works before you make anything: outliers, hooks, scripts in the creator's voice.
3. **HyperFrames.** The motion-graphics and animation engine. Plain HTML scenes render to MP4.
4. **Video-editing skill.** Test-edit a video end to end.

## The 14 skills at a glance

| # | Skill | Role in the pipeline |
|---|-------|----------------------|
| 1 | ytb-edit-kit | The edit pipeline — voiceover-led, design-system-first |
| 2 | hyperframes | The render engine — HTML scenes to MP4 |
| 3 | ytb-research | Research, hooks, outliers, scripts |
| 4 | video-shotcraft | Launch-video shot library (150 shots from real pages) |
| 5 | librosa | Beat sync — cut lists from the music |
| 6 | grill-me | Planning + brand system + English coaching |
| 7 | lemo-opuscar | Style library — 99 film styles |
| 8 | prompt-packs | Prompt sources — 703 + 18 prompts |
| 9 | claude-animation-base | Hand-painted character animation |
| 10 | threejs | 3D scenes in code |
| 11 | pixelfx | Pixel-art effect accents |
| 12 | react-postprocessing | Glow, bloom, vignette, film grain |
| 13 | react-three-rapier | Physics in 3D scenes |
| 14 | mcp-for-blender | CGI-grade 3D via Blender (desktop only) |

The top 4 run the whole pipeline: research what to make, write the code timeline, render it, edit it. Everything else is a library, an accent, or a special case. For English coaching, grill-me matters most. For beat sync, librosa matters most.

## The method skills

- **`method/video-editing`** — the edit pipeline: plan, media prep, ffmpeg cuts, audio mix at −14 LUFS, QC checklist. Verified end to end on this VM.
- **`method/motion-graphics`** — the motion pipeline: pick a look from a reference, split scripts into beats, build scenes in code, render, polish to brand. Includes the brand-polish checklist and the fallback renderer.

## Which skill serves which video

- **Long-form:** grill-me, ytb-research, hyperframes, ytb-edit-kit, lemo-opuscar, threejs, prompt-packs, librosa, video-shotcraft.
- **Motivational reel:** grill-me, ytb-research, hyperframes, ytb-edit-kit, lemo-opuscar, pixelfx, prompt-packs, librosa.
- **AI story reel:** grill-me, hyperframes, ytb-edit-kit, lemo-opuscar, threejs, claude-animation-base, prompt-packs, librosa.
- **Recorded-footage edit:** ytb-edit-kit, librosa, video-editing. Grill-me when the plan needs grilling.

## Rules that hold across every skill

- **Start from a reference, never a blank prompt.** Name the style before you build it.
- **Split scripts into beats.** One beat is one idea, 2–4 seconds in a reel. A 30-second episode has 8–10 beats.
- **A new visual every 2–3 seconds.** A still frame longer than that loses the viewer.
- **Never ship a raw code-drawn look.** It visibly looks AI-made until you polish it to the brand.
- **Run 3–4 prompt iterations on the first output.** Three to four prompts usually give the better output, not one.
- **A downloaded reference is never used as-is.** Reverse-engineer its visual DNA and rebuild from scratch.
- **Every post needs real assets.** Real screenshots, real numbers, real footage — never placeholders.
- **Colours are chosen per content.** The DigiMartrix palette (black, blue D, red/orange M, pixel squares) is the default for brand posts, never a mandate.

## Honest gaps

- **No automated retention scorer.** The pace rules cover retention by method; the hook-machine grades hooks, and the finished video is checked against the script word by word.
- **No automated thumbnail tester.** Thumbnails are made in Canva and checked at phone size by hand.
- **No dedicated chapter outliner.** The script skill structures chapters; the chapter list is written from it before editing.
- **No video-model clips in this repo.** Flow/Veo clips need the user's own AI plan and credits. The prompt structures are ready; the clips are not generated here.
