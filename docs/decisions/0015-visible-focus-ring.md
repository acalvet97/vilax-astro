# 0015. Keyboard focus shows a visible ring

- Status: Accepted
- Date: 2026-12-29
- Decided by: Albert (Tech Lead)

## Context

The previous design had no focus outline: focus looked like hover (custom `hover` variant in `global.css`). The new
Foundations page "05 Bordes y foco" defines a focus ring and requires it on everything interactive.

## Decision

Every interactive element shows Figma's ring on `:focus-visible`: 2px, 4px offset, `color-focus` on light surfaces and
`color-focus-inverse` on dark ones. On fields and checkboxes the ring touches the border; FormRow uses its bottom
line instead. Hover and focus are separate states.

## Consequences

- The custom `hover` variant and the global `outline: none` are removed in phase 1.
- Removing the ring from an element without an equivalent indicator is a blocking finding.
