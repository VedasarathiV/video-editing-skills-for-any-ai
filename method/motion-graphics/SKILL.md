# Motion Graphics

- Always use the installed video skills for every video. Never build a video without them. The skills live in this repo. This skill, the video-editing skill, and the repo skills under it are the method. Follow them.

## Pick the look first

- Start from a reference, never from a blank prompt. Pick a Pinterest still, a reel, or a Lemo-Opuscar style whose picture matches the feeling you want.

- Go to Pinterest yourself and take what you need: photos, video templates, footages. Use a free Pinterest downloader site (FetchPins, TapDL, PinFlik, Seekin, DownloadPins — all free, no login): copy the pin link, paste it in, download the MP4. DownloadPins can also pull a whole public board as a ZIP. HARD RULE: never use a downloaded Pinterest video as-is. Always reverse-engineer its visual DNA and rebuild the motion graphics from scratch in your own words and style. Using the reference directly is NOT the correct way.

- Colours are chosen per content, naturally. There is NO rule that DigiMartrix colours must be used. Use whatever colours that particular thing needs. The DigiMartrix palette (black, blue D, red/orange M, pixel squares) is only the default for brand posts, never a mandate.

- Name the style in plain words before you build it. Write down its colours, its texture, its pace and its one signature move.

- Use Lemo-Opuscar as the style library. It holds 99 film styles in 15 categories, each with a STYLE.md directing prompt and a demo film. Read the style index at styles/README.md, then read the one STYLE.md you picked.

- Adapt every Lemo style from 1920x1080 to 1080x1920 for reels. Change the frame, keep the grammar. Write the new frame size into the style prompt so nothing drifts back to landscape.

- Never copy a Lemo STYLE.md word for word into commercial work. Its style prompts are CC BY-NC 4.0. Use the structure and the rules, then write the direction in your own words for DigiMartrix.

- Take prompts from the prompt-packs skill when you need a starting point. It holds 703 prompts in one repo and 18 full prompts with beat grids in the other. Copy the structure, swap in your topic, your brand and your colours.

## Which look per video type

- AI story series: character animation (Claude Animation Base), NOT Pinterest motion-graphics templates. The series has its own characters and story — animate them, don't dress it in template motion graphics.
- Motivational reels: motivational-style motion graphics (kinetic typography, bold statements). He shows the references for these.
- Long-form YouTube: ytb-research skill first (outlier hooks/structures), then ytb-edit-kit.
- His recorded personal videos: video-editing skill (trim, hook-first, captions, 9:16 crop, audio cleanup, music).
- Pinterest motion-graphics references are for tech/educational content and general reels, not for the AI series.

## Turn a script into beats

- Split the script into beats before you write any prompt. One beat is one idea and lasts 2 to 4 seconds in a reel, longer in long-form.

- Write one line per beat with its start time, its visual, and the words spoken over it. A 30 second episode has 8 to 10 beats.

- Build a master prompt once per series. It holds the look, the characters, the palette, the pace and the banned list. Every episode prompt starts from it, so the series stays consistent.

- Run three to four prompt iterations on the first output. Three to four prompts usually give the better output, not one.

- Study a reference reel with the ytb-research study skill before you write beats. Pull its hook, its structure and its pacing, then write your own version. Never lift its shots or its words.

- Grade every hook with the hook-machine idea. The hook must name the payoff in the first 2 seconds and earn the next beat.

## Build the scene in code

- Write the scene as code, not as a video prompt. HTML and canvas, Three.js, p5.js or a HyperFrames composition all work. The code is the video.

- Use Three.js for 3D scenes. Install it with `npm install three`, build the scene, the camera and the lights, and render frames with the fallback renderer at `scripts/render_frames.js`.

- Add physics with React Three Rapier when things should fall, collide or stack. Install `@react-three/fiber` and `@react-three/rapier` and keep the physics in the same scene as the render.

- Add the filmed look with React Postprocessing. Install `@react-three/postprocessing` and use Bloom for glow, Vignette for focus and Noise for grain. Keep the grade subtle so the brand stays readable.

- Add pixel-art accents with pixelfx. Pick an effect from its catalog, render it as a sprite sheet, and overlay it with ffmpeg. Fire, magic, lightning and impacts all read well at reel size.

- Use Claude Animation Base for hand-painted characters. Clone it, read ANIMATION_GUIDE.md first, design your own character, and change the canvas in src/core.js to 1080x1920 before you animate. Never use Clawd himself for DigiMartrix work. He belongs to Anthropic.

- Use video-shotcraft for launch videos. Capture the real product pages, pick shots from its 150 shot library, storyboard the film, and animate with Remotion. Its gallery shows every shot before you commit.

## Render the video

- Render code-drawn scenes with HyperFrames when the scene is HTML. Run `npx hyperframes init my-video`, write index.html, preview it, then run `npx hyperframes render`.

- HyperFrames render can be blocked in sandboxed environments where headless Chrome refuses localhost pages. If it is blocked, use the fallback renderer below.

- Use the fallback renderer when HyperFrames is blocked. Write the scene as an HTML file that defines window.render(t), then run `node scripts/render_frames.js scene.html --out out.mp4 --seconds 6 --fps 30 --width 1080 --height 1920`. It captures frames over file:// and encodes them with ffmpeg. Verified working at 1080x1920.

- Remotion scenes hit the same localhost block. Render them with the fallback renderer.

- Encode the final file with ffmpeg at 1080x1920 for reels and 1920x1080 for long-form. Use H.264, yuv420p, 30 fps and AAC audio.

- Add the voiceover after the picture locks. Generate it with your TTS tool and mix it to minus 14 LUFS with the video-editing skill.

## Polish to the brand

- Never ship a raw HyperFrames look. It visibly looks AI-made until you polish it to the brand. Run this polish checklist on every render before handover.

- Colours are per content, naturally — no mandatory DigiMartrix palette. Use whatever colours that particular video needs. Recolour only when the reference's colours clash with the content's own feeling, not to force the brand palette.

- Set the type to the brand fonts and sizes from the brand guidelines file. Captions stay large, high contrast, and never more than six words on screen.

- Check the pacing against the brand. A new visual every 2 to 3 seconds, a beat change on the music where the brand system says so.

- Add the logo bug in the corner and the pixel-square accent. Keep both small and out of the caption zone.

- Watch the finished render once and ask if it looks like a DigiMartrix video or a generic AI video. If it looks generic, add one real detail from the user's own work before you add any effect.

- Output is comparatively similar but better on cloud. Local renders work for drafts and tests. For the best final quality, render on a cloud run or the user's Mac.

## Use 3D where it earns its place

- Reach for Blender only when the shot needs CGI-grade 3D that code cannot draw. MCP for Blender lets an agent drive Blender, but it needs Blender and uv on a real desktop.

- Run Blender work on a real desktop with Blender installed, never on a headless VM. A headless VM has no Blender and no display. Keep the Blender scenes and the rendered frames in the project folder so the edit can use them.

- Colours in 3D scenes are per content, naturally — same rule as everywhere else. No mandatory DigiMartrix palette; use whatever colours that scene needs.

## Make long-form the same way

- Build long-form videos from the same beats, only more of them. A 10 minute video is about 150 beats. Group them into chapters and give each chapter its own mini hook.

- Use the ytb-edit-kit shape for long videos. Design system first, then voiceover, then word timings, then shots, then storyboard stills, then render, then self-check.

- Use ytb-research before you write a long script. Find the outlier videos in the niche, pull their hooks and structures, and write the script in the user's own voice.

## Websites

- [Lemo-Opuscar gallery](https://lemomo-ai.github.io/lemo-opuscar/) for browsing all 99 styles with demos.

- [video-shotcraft gallery](https://vincentwei1021.github.io/video-shotcraft/) for the 150 shot recipes with live previews.

- [HyperFrames docs](https://hyperframes.heygen.com/introduction) for the HTML to MP4 engine.

- [pixelfx gallery](https://patch-gg.github.io/pixelfx/) for the 244 pixel-art effects with live playback.

- [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) and [opus-video-prompts](https://github.com/joeseesun/opus-video-prompts) for prompt sources.

## Alternatives for better results

- When a code-drawn scene fights you for more than an hour, shoot the same beat with real footage or a real screenshot instead.

- When the style feels generic, add one real detail from the user's own work before you add any effect.

- When a long video drags, cut a beat rather than adding music. Pace comes from the edit, not the soundtrack.
