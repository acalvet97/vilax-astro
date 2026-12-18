# Decision records

One file per architectural or product decision that shapes the code, so agents and people know why things
are the way they are and don't undo them by accident.

## When to write one

- A choice between real alternatives that is hard or costly to reverse (stack, data flow, hosting, content model).
- A rule that looks arbitrary without its context (e.g. "no captcha", "no fluid type").
- Changing or reverting an existing decision: write a new record and mark the old one `Superseded by NNNN`.

Small implementation details go in the code or the relevant doc, not here.

## Format

File name: `NNNN-short-title.md` (next free number, kebab-case title). Template:

```md
# NNNN. Title

- Status: Proposed | Accepted | Superseded by NNNN
- Date: YYYY-MM-DD
- Decided by: <person or role>

## Context
What problem or constraint led to the decision.

## Decision
What was decided, stated as a rule.

## Consequences
What follows from it: trade-offs, what it rules out, what must be kept in sync.
```

Records 0001–0009 were backfilled on 2026-12-14 from decisions made earlier in the project.

## Index

- [0001](0001-static-astro-headless-wordpress.md) Static Astro site with a headless WordPress
- [0002](0002-wordpress-scope.md) WordPress manages only the blog, authors, case studies and menus
- [0003](0003-figma-source-of-truth.md) Figma is the visual source of truth
- [0004](0004-build-time-data-and-failure-policy.md) Build-time data, mocks and failure policy
- [0005](0005-contact-form-astro-action.md) Contact form as an Astro Action, without captcha
- [0006](0006-no-fluid-typography.md) No fluid typography
- [0007](0007-menus-per-language-custom-links.md) Menus per language with custom links, no WPML sync
- [0008](0008-remix-icons-only.md) Remix Icon only
- [0009](0009-author-photos-gravatar.md) Author photos from Gravatar
- [0010](0010-header-follows-figma.md) The header follows the Figma Header
- [0011](0011-project-skills-thin-over-docs.md) Project skills are thin procedures over the docs
- [0012](0012-token-lint-eslint.md) Token rules are enforced by ESLint
- [0013](0013-link-checker-fails-with-planned-pages.md) Broken internal links fail the build, except planned pages
