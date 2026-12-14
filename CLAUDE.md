# CLAUDE.md — VILAX website (Astro + headless WordPress)

Shared agent instructions live in AGENTS.md (imported below) and project knowledge in `docs/` (listed in
AGENTS.md → Documentation). This file only adds what is specific to Claude Code.

@AGENTS.md

## Quick reference

| What | Where |
|---|---|
| Production (reference) | https://www.vilax.es |
| Headless WordPress (staging) | https://vilaxheadless.staging.vilax.es (GraphQL: `/graphql`) |
| Figma | file `lGA43mUhbfRsDzOPQpNZfS` ("VILAX WEB ASTRO"), https://www.figma.com/design/lGA43mUhbfRsDzOPQpNZfS/VILAX-WEB-ASTRO; map in `docs/design-system.md` |
| Repo | github.com/acalvet97/vilax-astro (private), default branch `main` |
| Status and next steps | `docs/roadmap.md` |
| Known problems | `docs/gotchas.md` |

## Tools

MCP servers to install: `docs/tooling.md`.

- **Figma MCP**: load the `figma-use` skill before `use_figma`, and `figma-design-to-code` before
  `get_design_context`. Node IDs are in `docs/design-system.md`.
- **Astro Docs MCP**: check Astro 7 APIs there before using them.

## Memory

Project knowledge (rules, decisions, status, Figma IDs) goes in the repo docs, where every developer and agent
can read it, not in Claude's memory (which is personal to each developer). Use memory only for how the
current developer likes to work and for short-lived reminders between sessions.
