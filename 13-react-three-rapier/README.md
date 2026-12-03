# react-three-rapier — Physics for 3D Scenes

**Upstream:** https://github.com/pmndrs/react-three-rapier

**Status here:** Install path verified here; no physics scene rendered yet.

**Use it for:** Physics shots in launch videos and long-form segments.

## What it does

Rapier physics in React for react-three-fiber scenes: falling objects, collisions, dominoes, stacking. Use physics only when the shot needs it — a static scene does not earn it.

## Setup

`npm install @react-three/fiber @react-three/rapier`. Build the scene with the three.js skill first, then add physics. One collider per object, one gravity direction, a short settle time before the shot starts.

See `SKILL.md` in this folder for the full method.
