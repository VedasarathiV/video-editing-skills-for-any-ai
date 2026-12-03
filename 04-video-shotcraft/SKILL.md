# video-shotcraft

## Pick the shots

- Open the gallery at https://vincentwei1021.github.io/video-shotcraft/ and watch the shots before you pick them. The library holds 124 recipe cards and 150+ shots across 10 categories.

- Capture the real product pages first. DigiMartrix pages, GitHub pages, the real app. Shotcraft frames are drawn from your own screenshots, never from a video model.

- Pick shots that fit the product. Hero, feature, flow, comparison and close-up shots cover most launch videos.

- Storyboard the film before you animate. One line per shot with its start time, its visual and its purpose.

## Animate and cut

- Use the shot library here. Open the gallery, pick the shots, capture the real product pages with the headless Chrome wrapper, and build the shots with our own tools. The repo is a Claude Code skill, and we do not use Claude Code here. The gallery and the recipe cards are the usable parts. It needs Node and npm, ffmpeg and ffprobe, and the Chrome wrapper for page capture.

- Animate with Remotion. Cut to the beat with the librosa skill, and add sound design last.

- Remotion renders over localhost, which some sandboxed Chrome builds block. Render the shots with the fallback renderer at `scripts/render_frames.js`.

- Hand back an editable MP4. Keep the shot list and the screenshots in the project folder so the film can be re-cut.

## Websites

- [video-shotcraft gallery](https://vincentwei1021.github.io/video-shotcraft/) for the 150 shots with live previews.

- [video-shotcraft repo](https://github.com/Vincentwei1021/video-shotcraft) for the skill and the recipes.

## Alternatives for better results

- When the product has no page worth capturing, use real app screenshots from the user's Mac instead.

- When a launch video needs a 3D hero shot, build it with the Three.js skill and cut it in as one shot.
