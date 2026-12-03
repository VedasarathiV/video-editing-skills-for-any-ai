#!/usr/bin/env node
// Frame-capture renderer. Loads a local HTML scene over file://, steps
// through time, screenshots each frame, and encodes the frames to MP4.
// Use this when HyperFrames or Remotion cannot render because headless
// Chrome in your environment refuses to load localhost HTTP pages.
// The scene must define window.render(t) where t is seconds, and must
// position everything from t. No CSS animations, no video elements.
// Usage:
//   node render_frames.js scene.html --out out.mp4 --seconds 6 --fps 30 --width 1080 --height 1920
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const puppeteer = require('puppeteer-core');

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

(async () => {
  const scene = path.resolve(process.argv[2]);
  const out = arg('--out', 'out.mp4');
  const seconds = parseFloat(arg('--seconds', '6'));
  const fps = parseInt(arg('--fps', '30'), 10);
  const width = parseInt(arg('--width', '1080'), 10);
  const height = parseInt(arg('--height', '1920'), 10);
  const framesDir = fs.mkdtempSync(path.join(os.tmpdir(), 'frames-'));
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || process.env.HYPERFRAMES_BROWSER_PATH || 'google-chrome',
    pipe: true,
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  await page.goto('file://' + scene, { waitUntil: 'load', timeout: 20000 });
  const total = Math.round(seconds * fps);
  for (let i = 0; i < total; i++) {
    const t = i / fps;
    await page.evaluate((tt) => window.render(tt), t);
    await page.screenshot({ path: path.join(framesDir, 'frame_' + String(i + 1).padStart(4, '0') + '.png') });
  }
  await browser.close();
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(fps), '-i', path.join(framesDir, 'frame_%04d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', String(fps), out], { stdio: 'inherit' });
  console.log('RENDERED', out, total, 'frames at', fps, 'fps');
})();
