# YouTube Research Studio

## Research a video the PDF way

- Research a video before you script. Paste the YouTube link and run the research skill on it, then save the findings in a new file and call it YouTube ideas.

- Pull the transcript, break the video down, and save the thumbnail and the frames in the project folder.

- Check the outlier score and the views per hour. An outlier with high views per hour is the video to learn from.

- Build the ideas table in Canva (or a local markdown file). Title, thumbnail, description, video link and a full breakdown doc. The PDF used a Canva plugin inside Antigravity. We do not use Antigravity. The Canva connector here does the same job.

## Research before you make anything

- Research what works before you write a script. Use outlier-pulse to find videos doing far better than their channel average, and breakout-detector to find rising topics.

- Study a reference reel with the study skill. Pull its hook, its structure and its pacing, then write your own version. Never lift its shots or its words.

- Break a reference video down with video-breakdown. Find why it worked, beat by beat, and keep only the lessons that fit our brand.

- Analyse a channel with channel-analysis before you copy its format. Check what its audience actually watches, not what it posts most.

## Write hooks and scripts

- Grade every hook with hook-machine. The hook must name the payoff in the first 2 seconds and earn the next beat.

- Write the script with the script skill, in the user's own voice. Short sentences, plain words, one idea per beat.

- Find the bullseye with bullseye. One topic, one audience, one promise per video.

- Check the script with script_check.py (in the source library — see NOTICE.md) before you record. Fix the pacing and the length there, not in the edit.

## Good output looks like

- Every hook names the payoff in the first 2 seconds, the script passes the script check (script_check.py, in the source library — see NOTICE.md), and each video has one topic, one audience and one promise — then the video passes the [quality gates](../QUALITY.md).

## Set up the tools

- Use the method here. The 11 skills live in the source library (see NOTICE.md); this file summarises the 9 used most. No install is needed here. We do not use Claude Code or Antigravity. Read the skill you need from the repo, then run its steps with our own tools. It needs Python 3.10+ and ffmpeg.

- A free YouTube API key is needed for view counts and channel stats. Ask the user for it only when stats are needed.

- Skip the Canva plugin parts. Use Canva for the "YouTube ideas" table, or local markdown files instead.

## Alternatives for better results

- When you already know the topic cold, skip the research and go straight to the hook.

- When a reference video is in another language, study its structure and pacing, not its words.
