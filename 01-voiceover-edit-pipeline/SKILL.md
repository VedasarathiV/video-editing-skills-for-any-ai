# Voiceover Edit Pipeline

## Edit from the voiceover only

- Work from the voiceover only. The voiceover is the only thing the user records, or that TTS generates here. Everything else is built from it.

- Set up the folders first. audio/ holds the voiceover. assets/ holds GIFs and b-roll. build/ holds the full timeline and the rendered MP4.

- Ask questions before you touch anything. Ask a few questions first, with option choices and a best guess first, and wait for the answers. Never guess.

- If no brand design system exists, stop and build one first with the plan-griller skill. Never edit without a brand system.

- Read the brand design file before any visual or edit. On-screen text uses the creator's exact script words, never a paraphrase.

## Build the edit in order

- Start a video with the edit kit's new-video tool — the edit-kit tools live in the source library (see NOTICE.md). Put the voiceover in audio/voice.mp3.

- Transcribe with the source library's transcribe tool, then tighten pauses and loudness with its tighten tool — the edit-kit tools live in the source library (see NOTICE.md). For our work, skip transcription when we generated the voiceover ourselves. We already know the timings.

- Write shots.py with one shot per visual change. Use the kinds from [docs/KINDS.md](../docs/KINDS.md). Word screens, real app screens with markers, b-roll, GIFs and memes, versus cards, bars and gauges, flow diagrams, maps, re-created chats and terminals.

- Build with the edit kit's build tool — the edit-kit tools live in the source library (see NOTICE.md). Check the storyboard stills first, then render with `npx hyperframes check && npx hyperframes render`.

## Keep the design system

- Build brand/design.json once and reuse it. Colours, fonts, caption style, lower thirds and sound choices live there. Every video after the first follows it without new decisions.

- Keep the brand look in the design system. The default brand look is a black background, blue D and red or orange M, pixel squares, clean type — colours are chosen per content, never forced.

- Pace the edit so something new arrives on screen every 2 to 3 seconds. A still frame longer than that loses the viewer.

## Render and check

- If HyperFrames render is blocked in your environment (headless Chrome refusing localhost pages), render the shots with the fallback renderer at `../scripts/render_frames.js`. We do not use Antigravity: the agent writes the code timeline, the fallback renderer is the camera.

- Check the finished video against the script word by word with the source library's final-check tool — the edit-kit tools live in the source library (see NOTICE.md). Fix any shot that does not match what is being said.

## Good output looks like

- Every shot matches the script word for word, a new visual every 2–3 seconds, captions exact — and the video passes the [quality gates](../QUALITY.md) before handover.

## Fix with timestamped notes, then copy styles

- Version 1 is never perfect. Take exact notes with timestamps. Because the edit is code, only the noted shots change.

- Copy an editing style with exactly 3 videos. Watch the three videos frame by frame and copy their pacing, fonts, colours, zooms and sound effects. Measure the style, for example cuts every 7 seconds, on camera 4 seconds out of 10.

- Save every note as a dated rule in the brand design file. A dated rule stops the same mistake from coming back.

## Alternatives for better results

- When the video is a short reel, skip the storyboard stills and cut straight from the shot list.

- When the voiceover is short, write the shots from the script timings instead of transcribing.
