# 0006. No fluid typography

- Status: Accepted
- Date: 2026-11 (backfilled 2026-12-14)
- Decided by: Albert (Tech Lead)

## Context

Production uses `clamp()` for font sizes. Figma defines text styles with fixed Desktop/Mobile values
(variable modes).

## Decision

Use only the project `t-*` text style utilities, which follow the Figma values. No fluid type (`clamp()`)
in code.

## Consequences

- Type sizes jump at the breakpoint instead of scaling smoothly, as in Figma.
- If fluid type is wanted later, it is defined in Figma first (0003) and recorded in a new decision.
