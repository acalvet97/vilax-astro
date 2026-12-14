# 0009. Author photos from Gravatar

- Status: Accepted
- Date: 2026-11 (backfilled 2026-12-14)
- Decided by: Albert (Tech Lead)

## Context

Article bylines show the author's photo. WordPress has no native profile photo field, and an extra ACF image
field means one more upload per author and language.

## Decision

The author photo is the Gravatar of the user's email (`avatar { url foundAvatar }`). Astro downloads and
optimizes it at build time (`image.remotePatterns` for `**.gravatar.com`), so visitors never request
gravatar.com.

## Consequences

- Authors without a Gravatar get a byline without a photo.
- The ACF "Perfil de autor" group only holds job title and LinkedIn URL.
