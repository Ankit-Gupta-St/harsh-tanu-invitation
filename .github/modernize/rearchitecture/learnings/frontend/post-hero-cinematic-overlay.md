# Post-Hero Cinematic Overlay

Use an isolated GSAP overlay after the existing Hero timeline when adding a cinematic video sequence without changing the Hero's layout or controls.

## What Happened
For the premium invitation intro, the local MP4 is landscape (1920×1080). A desktop frame that follows the video's metadata avoids aggressive cropping; on mobile, fullscreen `object-fit: contain` preserves the full clip. The existing music remains untouched while the overlay is shown. Origin: premium workspace, intro-video-sequence.

## Takeaway
Keep new media and end-card markup in a sibling overlay, trigger it from the existing timeline's completion callback, preload and wait for `loadeddata` before showing playback, and leave the established audio context running. Adapt the frame to actual video orientation rather than assuming portrait footage.

## History
- 2026-12-05 (premium/intro-video-sequence): initial
