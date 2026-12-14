# Scroll implementation

## Recommendation

Use **ten short video files, one per chapter**, and move the playhead with the scroll. Keep the 90-second film with sound as a separate video behind a "Watch the film" button.

| Option | Verdict |
|---|---|
| One 90 s video | Simple, but everything depends on one large file |
| **Ten chapter videos** | **Recommended.** Only chapter 1 is needed to open the page; the rest load ahead as the visitor scrolls |
| 2,700 images on Canvas | Smooth seeking, but at roughly 80 KB a frame it is over 200 MB. Too heavy, especially on phones |

Sizes and smoothness here are estimates. Test one finished chapter on a mid-range Android phone and an iPhone before encoding the rest.

## Scroll length

About **10 screens** for 90 seconds. On a 900 px screen that is 9,000 px, or about 3.3 px per frame, so a typical 100 px wheel notch moves about one second.

That is roughly three times the current hero, and the rest of the site sits below it. So:

- show a **Skip the journey** link from the first screen;
- show a small ten-step chapter marker that can be clicked;
- if testing shows people leaving early, cut the web version to 45 to 60 seconds and keep 90 for the film.

## Encoding

Frequent keyframes are what make scrubbing smooth. Start with one every 6 frames.

```bash
# desktop, one per chapter
ffmpeg -i ch01.mov -an -vf "scale=1920:1080,fps=30" -c:v libx264 -profile:v high -pix_fmt yuv420p \
  -crf 23 -preset slow -g 6 -keyint_min 6 -sc_threshold 0 -bf 0 -movflags +faststart ch01-1080.mp4

# phone, centre crop to 9:16
ffmpeg -i ch01.mov -an -vf "crop=ih*9/16:ih,scale=720:1280,fps=30" -c:v libx264 -pix_fmt yuv420p \
  -crf 26 -preset slow -g 6 -keyint_min 6 -sc_threshold 0 -bf 0 -movflags +faststart ch01-m.mp4

# first frame as poster
ffmpeg -i ch01.mov -frames:v 1 -q:v 2 ch01.jpg
```

Check the total size before adding these to Git. If the set is large, host it on a CDN or blob storage. The host must support byte-range requests, or seeking fails.

## Playback

1. One sticky full-screen stage inside a tall section, driven by the existing Lenis and ScrollTrigger setup.
2. Scroll progress gives a global frame from 0 to 2,699. The chapter table turns that into a file and a local time.
3. On each animation frame, ease the current time toward the target and set `video.currentTime`. Do not send a new seek while `video.seeking` is true.
4. Keep the current chapter and one on each side mounted. Leave the outgoing frame visible until the incoming video has fired `seeked`, which avoids black flashes at joins.
5. Use `muted playsInline preload="auto"`. Some iPhones need a short muted `play()` then `pause()` after the first touch before seeking shows frames.

```ts
// global frame -> chapter and local time
const FPS = 30;
const LENGTHS = [10, 15, 12, 12, 10, 8, 6, 10, 5, 2];

export function locate(progress: number) {
  const frame = Math.round(Math.min(Math.max(progress, 0), 1) * 2699);
  let start = 0;
  for (const [chapter, seconds] of LENGTHS.entries()) {
    const count = seconds * FPS;
    if (frame < start + count) return { chapter, time: (frame - start + 0.5) / FPS };
    start += count;
  }
  return { chapter: 9, time: 59.5 / FPS };
}
```

The half-frame offset avoids landing on the boundary between two frames.

## Changes in this codebase

Only the first section changes.

- Add `src/components/sections/JourneySection.tsx` and swap it for `HeroSection` in `src/app/page.tsx`. Keep `id="welcome"`, which the nav and text animation use.
- Remove `welcome` from `STAGES` in `src/three/readiness.ts`. Otherwise the loader waits for a 3D scene that no longer exists.
- Have the loader wait for chapter 1's first frame, with the existing timeout as the fallback.
- Remove preloads for models used only by the old hero. Check each one is not shared with another section first.
- The old hero ended in cloud to meet the next section. The last film frame needs its own dissolve into ivory.
- `TextMotion` animates the `h1` as the loader lifts. Keep the `h1` on the opening frame and put chapter text in separate elements.

## Without motion or video

Chapter text is real HTML, always in the page. With reduced motion, data saver or failed video, show the ten posters with their text in a normal vertical layout, with no pinned scrolling.

## Going back to the 3D hero

The current hero is saved as the Git tag `hero-3d-v1` (commit `fe99592`), with a second copy in `.claude/revert/hero-3d-v1/`.

```bash
git checkout hero-3d-v1 -- src/components/sections/HeroSection.tsx src/three/scenes/HeroScene.tsx src/three/readiness.ts
```

Then point `src/app/page.tsx` back to `HeroSection`, and restore its model preloads and any loader changes. Restoring `page.tsx` from the tag also works, but would undo later edits to that file.
