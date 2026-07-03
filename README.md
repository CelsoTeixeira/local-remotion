# Local Remotion Motion Lab

This is a tiny Remotion project for learning how programmatic video works.

## Run it

```console
npm install
npm run dev
```

Remotion Studio opens a local preview where you can scrub the timeline, inspect frames, and render the video.

## Render it

```console
npm run render
```

That writes the `MotionLab` composition to `out/motion-lab.mp4`.

## Where to look

- `src/Root.tsx` registers the renderable video composition.
- `src/Composition.tsx` contains the video scene and animation logic.
- `remotion.config.ts` contains project-level render/config settings.

## The Remotion mental model

Remotion turns a React component into a video by rendering it for every frame.

- `useCurrentFrame()` gives the current frame number.
- `useVideoConfig()` gives metadata like FPS, width, height, and duration.
- `interpolate()` maps frame ranges to visual values like opacity, position, and progress.
- `spring()` creates physical-feeling motion.
- `Sequence` offsets a child section on the timeline.

In other words, motion is just deterministic React output over time. If frame 42 always produces the same JSX and styles, Remotion can preview it, seek to it, and render it.
