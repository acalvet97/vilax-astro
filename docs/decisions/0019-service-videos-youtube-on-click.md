# 0019. Service videos play from YouTube, loaded on click

- Status: Accepted
- Date: 2026-12-30
- Decided by: Developer (roadmap phase 3)

## Context

The service pages have a video section (Figma "ServiceVideo"). Production embeds these videos from the VILAX YouTube
channel, with a different video per language. Self-hosting them would need the files and pay for the traffic; a normal
YouTube embed loads the player, and lets YouTube track, on every visit.

## Decision

The videos stay on YouTube. The page loads only our own cover image; the play button replaces it with the player from
`www.youtube-nocookie.com` (`src/scripts/video-embed.ts`). Each language has its own video ID in `src/content/services/`.

## Consequences

- Nothing is requested from YouTube until the visitor presses play.
- After that YouTube can store data in the browser: the cookie policy has to mention it.
- A future Content Security Policy has to allow `www.youtube-nocookie.com` in `frame-src`.
- Without JavaScript the video doesn't play.
