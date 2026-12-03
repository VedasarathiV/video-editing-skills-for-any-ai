# Launch Shot Library

## Pick the shots

- Open the shot gallery (link in CREDITS.md) and watch the shots before you pick them. The upstream library holds 124 recipe cards and 150+ shots across 10 categories — the method lives here, the files live in the upstream repo.

- Capture the real product pages first. The brand's own pages, GitHub pages, the real app. Shotcraft frames are drawn from your own screenshots, never from a video model.

- Pick shots that fit the product. Hero, feature, flow, comparison and close-up shots cover most launch videos.

- Storyboard the film before you animate. One line per shot with its start time, its visual and its purpose.

## Animate and cut

- Use the shot library here. Open the gallery, pick the shots, capture the real product pages with the headless Chrome wrapper, and build the shots with our own tools. The repo is a Claude Code skill, and we do not use Claude Code here. The gallery and the recipe cards are the usable parts. It needs Node and npm, ffmpeg and ffprobe, and the Chrome wrapper for page capture.

- Animate with Remotion. Cut to the beat with the beat-sync skill, and add sound design last.

- Remotion renders over localhost, which some sandboxed Chrome builds block. Render the shots with the fallback renderer at `scripts/render_frames.js`.

- Hand back an editable MP4. Keep the shot list and the screenshots in the project folder so the film can be re-cut.

## Good output looks like

- An editable MP4 where every frame comes from real product screenshots, the shot list and screenshots are kept in the project folder, and the film passes the [quality gates](../QUALITY.md) (hook in the first 2 seconds, a new visual every 2–3 seconds, captions, −14 LUFS audio).

## Websites

- Upstream sources for this skill are listed in [CREDITS.md](../CREDITS.md) at the repo root.

## Alternatives for better results

- When the product has no page worth capturing, use real app screenshots from the user's Mac instead.

- When a launch video needs a 3D hero shot, build it with the Three.js skill and cut it in as one shot.
