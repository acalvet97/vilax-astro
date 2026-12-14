# 0005. Contact form as an Astro Action, without captcha

- Status: Accepted
- Date: 2026-11 (backfilled 2026-12-14)
- Decided by: Albert (Tech Lead)

## Context

The contact form is the only feature that needs server code. Hosting is not decided, and anti-spam services
add scripts, cookies and friction.

## Decision

- Pages stay static; the form posts to the `contact` Astro Action (`src/actions/`).
- The `@astrojs/vercel` adapter runs the Action for now. Moving to Cloudflare means swapping the adapter.
- Spam protection: honeypot + server validation only. No captcha until spam shows up.
- The email provider is not chosen: `src/lib/contact/notify.ts` prints to the terminal in dev and fails in
  production (the form then shows the email address).

## Consequences

- `astro preview` doesn't work with the Vercel adapter (see `docs/gotchas.md`).
- Before launch: choose the email provider and the hosting.
- If spam appears, revisit the captcha decision with a new record.
