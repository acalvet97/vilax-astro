# 0013. Broken internal links fail the build, except planned pages

- Status: Accepted
- Date: 2026-12-18
- Decided by: Tech lead

## Context

`src/integrations/link-check.ts` only warned about broken internal links, because the menus link many pages
that aren't built yet (services, about, legal, case studies). With ~100 expected warnings in every build, a new
broken link (a typo in a WordPress menu custom link, a wrong hard-coded path) went unnoticed. Making the check
fail was planned for launch only.

## Decision

- The link checker fails the build on any site-relative link that doesn't resolve to a generated page or file.
- Exception: the exact paths in `src/integrations/planned-pages.ts`, pages that are linked but not built yet.
  Exact paths, not prefixes, so a typo inside a planned section still fails.
- A listed path that now exists also fails the build, so the list shrinks as pages are built. It must be empty
  before launch.
- The English web development section uses `/en/web-development/` (production has the typo
  `/en/web-developement/`). The staging menu had both spellings; the old URLs get a 301 at migration.

## Consequences

- Building a page includes removing its paths from the list (docs/workflows.md → Add a page).
- Linking a page that isn't built yet means adding its paths to the list, in all locales.
- The mock build (CI `checks`) covers links in code and in the mock menus. Links that come from WordPress
  (real menus, post content) are checked only by builds against WordPress, such as the weekly
  `wordpress-contract` job: a bad menu link edited in WordPress fails that job and the next deploy build.
- Mock menus and WordPress menus must use the same paths, or one of the two builds fails.
