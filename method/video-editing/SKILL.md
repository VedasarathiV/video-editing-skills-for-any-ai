# Video Editing

- Always use the installed video skills for every edit. Never edit a video without them. The skills live in this repo. This skill, the motion-graphics skill, and the repo skills under it are the method. Follow them.

## Plan the edit first

- Ask what the video is for before you touch any clip. The four jobs are long-form YouTube, a motivational Instagram reel, an AI story reel, and an edit of footage the user recorded himself.

- Write a shot list before you render anything. One line per shot with its start time, what is on screen, and what the viewer should feel.

- Keep every video in the DigiMartrix look. Black background, blue D and red or orange M, pixel squares, clean type. Never copy another creator's layout.

- Work in 1080x1920 for reels and 1920x1080 for long-form YouTube. Decide the frame before you build anything, because every later step depends on it.

- Build a design system once and reuse it. Colours, fonts, caption style, lower thirds and sound choices live in one file per account, so every video after the first follows them without new decisions.

## Prepare the media

- Generate the voiceover with your text-to-speech tool from the approved script. Keep one voice per series so the audience recognises it.

- For a long script, chunk the voiceover with your TTS tool: write the script as speaker-labelled lines in a text file, synthesise the chunks in parallel and concatenate them. (In our setup this is `tts synthesize-script --script script.txt --output voiceover.mp3 --chunk-size 1200`; verified on a 63-second script in 5 chunks.)

- Get the beat grid before you cut anything to music. Run `python scripts/beat_grid.py music.mp3 --bpm-hint 120` and place cuts on the bar starts it returns.

- Use only royalty-free music. Mixkit tracks are free for commercial use. Never use a song whose licence you have not checked.

- Collect the real assets first. Screenshots of the real product, the real terminal, the real document. Never use a placeholder card where the real thing should be.

## Cut and assemble with ffmpeg

- Trim dead air from recorded footage first. Cut pauses longer than 0.4 seconds and remove false starts, but keep a breath before each new thought.

- Put the hook first in every reel. The strongest line or image goes in the first 1.5 seconds. Move the original opening later if it is slower.

- Crop recorded footage to vertical with `ffmpeg -i in.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" -c:a copy out.mp4`. Check the face or the subject stays in frame after the crop.

- Join clips with the concat demuxer. Write one line per clip into a text file, then run `ffmpeg -f concat -safe 0 -i list.txt -c copy joined.mp4`.

- Add captions with drawtext or an SRT file burned in with the subtitles filter. Keep captions to two lines, large type, high contrast, and never more than six words on screen at once.

- Overlay a logo bug in the corner with the overlay filter. Keep it small and out of the caption zone.

- Fade audio in and out at the head and tail with afade so nothing starts or ends with a click.

## Mix the audio

- Duck the music under the voice. Keep the voice at full level and the music around 18 dB lower while anyone speaks, then let the music rise in gaps.

- Normalise the voiceover to minus 14 LUFS before you mix it. Measure it first with loudnorm in print mode, then run loudnorm again with the measured values and linear mode on. A quiet voiceover is the usual reason a finished mix lands below target.

- Normalise the finished mix the same way. Measure the mix, then run loudnorm with the measured values. If the mix is peak limited and still lands below target, lower the music or the voice peak first and measure again. Accept within 2 LU on short clips.

- Clean recorded audio before you mix it. Remove room hum with a highpass filter at 80 Hz and tame harsh sibilance by ear. Never denoise so hard that the voice sounds robotic.

## Render and check

- Render reels as H.264, yuv420p, 30 fps, AAC audio. Run `ffmpeg -i in.mp4 -c:v libx264 -pix_fmt yuv420p -r 30 -c:a aac out.mp4` for the final file.

- Watch the finished video once all the way through before you hand it over. Check the first frame, every cut, every caption spelling, and the last frame.

- Check loudness, length, frame size and file size against the brief. A reel must be 1080x1920 and under the platform limit. A long-form video must have chapters if it runs past 10 minutes.

- Keep the project folder with the script, the voiceover, the music, the shot list and the final MP4. Name the final file with the date, the account and the episode number.

## Edit footage the user recorded

### Intake checklist

- Ask for these five things before you start. The raw file itself. The desired final length. The caption style. The music preference. The one line the video must land.

- Check the raw file first. Note its frame size, its length, its audio level and whether the face stays in frame. Tell him what you found before you cut anything.

- If anything is missing, ask once and wait. Never guess the length, the captions or the music.

### Talking-head pipeline

- Step 1, trim. Cut dead air at the head and the tail. Cut pauses longer than 0.4 seconds and remove false starts, but keep a breath before each new thought.

- Step 2, hook-first. Find the strongest line and put it first, inside the first 1.5 seconds. Move the original opening later if it is slower. Never cut a sentence in the middle. Cut on pauses and breaths so the speech still sounds natural.

- Step 3, captions. Add captions to every recorded reel. Most viewers watch with the sound off, so the captions carry the message. Keep captions to two lines, large type, high contrast, and never more than six words on screen at once. Use the speaker's exact words, never a paraphrase.

- Step 4, crop and reframe. Crop to vertical with `ffmpeg -i in.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" -c:a copy out.mp4`. Check the face stays in frame after the crop. Reframe with a different crop centre when the face drifts.

- Step 5, audio cleanup. Remove room hum with a highpass filter at 80 Hz. Tame harsh sibilance by ear. Never denoise so hard that the voice sounds robotic. If the recording is noisy, clean it first and tell him what you changed. Never pretend a noisy take is clean.

- Step 6, music. Add a low bed under the voice, ducked around 18 dB while anyone speaks. Use only royalty-free music.

- Step 7, export and check. Render 1080x1920, H.264, AAC. Watch it once all the way through. Check the first frame, every cut, every caption spelling, and the last frame.

## Edit long-form YouTube videos

- Shape the script into beats before you edit. One beat is one idea, and a new visual arrives every 2 to 3 seconds.

- Structure the script into chapters first. One chapter is one idea, and each chapter gets its own mini hook. Write the chapter list with timestamps before you edit, and put the same timestamps in the video description.

- Chunk the long voiceover with your TTS tool. It splits the script, synthesises the chunks in parallel and concatenates them. (Verified in our setup on a 63-second script in 5 chunks.)

- Build the edit in this order. Design system, voiceover, word timings, shot list, storyboard stills, render, self-check.

- Use the ytb-edit-kit shape for long videos. One shot per visual change, kinds from its KINDS.md, word screens, real app screens with markers, versus cards, bars and gauges, flow diagrams, maps, re-created chats and terminals.

- Edit for retention. Open with the payoff, not the intro. Cut any beat that does not earn the next one. Add a pattern interrupt every 30 to 60 seconds, a new visual, a question, a number, a change of pace. Never let a single static shot run past 10 seconds.

- Make the thumbnail (Canva or your design tool) and the title with the hook-machine. The thumbnail carries one idea and one face or object. The title names the payoff. Test the thumbnail at phone size before you publish.

- Check the finished video against the script word by word. Fix any shot that does not match what is being said.

## Websites

- [video-shotcraft gallery](https://vincentwei1021.github.io/video-shotcraft/) for 150 tuned launch-video shots to copy as shot lists.

- [HyperFrames docs](https://hyperframes.heygen.com/introduction) for the HTML to MP4 render engine and its skills.

- [ytb-edit-kit](https://github.com/Mohcen56/ytb-edit-kit) for the voiceover-led edit pipeline and its shot kinds.

- [ytb-research-skills](https://github.com/Mohcen56/ytb-research-skills) for hooks, outliers and script checks before you edit.

## Alternatives for better results

- When a scene needs real 3D, build it with the motion-graphics skill instead of faking depth with zooms.

- When the music has no clear beat, cut on the voiceover pauses instead of forcing a beat grid.

- When a reel feels flat, add one real screenshot or one real number before you add any effect.
