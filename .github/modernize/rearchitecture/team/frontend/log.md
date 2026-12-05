## [intro-video-sequence] Add a local post-Hero cinematic intro
- Codebase discovery: the existing page uses a deferred GSAP timeline and localStorage-backed language/music controls; `assests/videos/intro.mp4` is a local H.264/AAC MP4 (1920×1080, 12.761 seconds).
- Wrong assumptions and corrections: the supplied clip is landscape, so the desktop frame adapts to its metadata rather than cropping it into portrait; mobile keeps the video fullscreen without cutting off its sides.
- Debugging dead-ends: Node.js and the Playwright Chromium binary are unavailable; static checks and HTTP delivery checks were used instead.
- Reusable pattern: attach a separate overlay to the existing hero timeline completion, keep its controls isolated, and never pause or recreate the page's audio context during visual transitions.
- Learnings consumed: []
