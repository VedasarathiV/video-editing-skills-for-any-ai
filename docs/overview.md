# Stack Overview

14 verified video-editing and motion-graphics skills for any AI agent, plus 2 method skills that orchestrate them. Ranked by how useful each one actually is for making videos — not by stars.

## The 4 video jobs

1. **Long-form YouTube videos** — research, script, voiceover-led edit with chapters.
2. **Motivational Instagram reels** — 30-second vertical reels, kinetic type, beat-synced cuts.
3. **AI story reels** — daily 30-second episodes from a script and characters.
4. **Recorded-footage edits** — trim, hook-first, captions, 9:16 crop, audio cleanup, music.

## The workflow

```
plan-griller → youtube-research-studio → video-prompt-library / film-style-library (the look)
→ html-to-video-renderer / three.js (the scenes) → beat-sync (the beat grid)
→ voiceover-edit-pipeline / video-editing (the edit) → QC → export 1080x1920
```

1. **Plan Griller first.** It builds the brand system (guidelines + palette). Every video after it follows the brand without new decisions.
2. **YouTube research.** Research what works before you make anything: outliers, hooks, scripts in the creator's voice.
3. **HTML-to-Video Renderer.** The motion-graphics and animation engine. Plain HTML scenes render to MP4.
4. **Video-editing skill.** Test-edit a video end to end.

## The 14 skills at a glance

| # | Skill | Role in the pipeline |
|---|-------|----------------------|
| 1 | voiceover-edit-pipeline | The edit pipeline — voiceover-led, design-system-first |
| 2 | html-to-video-renderer | The render engine — HTML scenes to MP4 |
| 3 | youtube-research-studio | Research, hooks, outliers, scripts |
| 4 | launch-shot-library | Launch-video shot library (150 shots from real pages) |
| 5 | beat-sync | Beat sync — cut lists from the music |
| 6 | plan-griller | Planning + brand system + English coaching |
| 7 | film-style-library | Style library — 99 film styles |
| 8 | video-prompt-library | Prompt sources — 703 + 18 prompts |
| 9 | hand-painted-animation-kit | Hand-painted character animation |
| 10 | 3d-scenes | 3D scenes in code |
| 11 | pixel-effects | Pixel-art effect accents |
| 12 | 3d-glow-filters | Glow, bloom, vignette, film grain |
| 13 | 3d-physics | Physics in 3D scenes |
| 14 | blender-scenes | CGI-grade 3D via Blender (desktop only) |

The top 4 run the whole pipeline: research what to make, write the code timeline, render it, edit it. Everything else is a library, an accent, or a special case. For English coaching, plan-griller matters most. For beat sync, beat-sync matters most.

## The method skills

- **`method/video-editing`** — the edit pipeline: plan, media prep, ffmpeg cuts, audio mix at −14 LUFS, QC checklist. Verified end to end on this VM.
- **`method/motion-graphics`** — the motion pipeline: pick a look from a reference, split scripts into beats, build scenes in code, render, polish to brand. Includes the brand-polish checklist and the fallback renderer.

## Which skill serves which video

- **Long-form:** plan-griller, youtube-research-studio, html-to-video-renderer, voiceover-edit-pipeline, film-style-library, 3d-scenes, video-prompt-library, beat-sync, launch-shot-library.
- **Motivational reel:** plan-griller, youtube-research-studio, html-to-video-renderer, voiceover-edit-pipeline, film-style-library, pixel-effects, video-prompt-library, beat-sync.
- **AI story reel:** plan-griller, html-to-video-renderer, voiceover-edit-pipeline, film-style-library, 3d-scenes, hand-painted-animation-kit, video-prompt-library, beat-sync.
- **Recorded-footage edit:** voiceover-edit-pipeline, beat-sync, video-editing. Plan-griller when the plan needs grilling.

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
