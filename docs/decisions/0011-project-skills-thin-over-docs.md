# 0011. Project skills are thin procedures over the docs

- Status: Accepted
- Date: 2026-12-14
- Decided by: Tech lead

## Context

The docs (AGENTS.md, `docs/`) hold the project's rules, but agents still had to work out the procedure for the
most common, highest-risk tasks every time: implementing a Figma design, checking it visually, creating a
multilingual page and reviewing a pull request. Skills package those procedures. Two agents are used (Claude
Code and Cursor), and a rule copied into a skill would drift from the doc it came from.

## Decision

- Four project skills in `.claude/skills/` (loaded by Claude Code and Cursor): `vilax-visual-review`,
  `vilax-implement-figma`, `vilax-create-page`, `vilax-review-pr`.
- A skill holds a procedure, its checkpoints and its output format. Rules stay in `docs/` and the skill links to
  them by section. Shared definitions (severity, evidence, tolerances, viewports) live in `docs/workflows.md` →
  "Findings and visual review".
- The top-level workflow owns final validation: `vilax-implement-figma` runs standalone (implement, validate,
  review) or delegated (implement only, when `vilax-create-page` calls it for a section).
- Self-correction is bounded: at most 3 visual review cycles, then the agent reports what is left and asks.
- Approval is asked only for missing or unapproved designs, ambiguous criteria, new URL slugs, blocking Figma
  gaps, architectural changes and new dependencies.
- Reviews run on the PR's own revision (a temporary worktree when the local checkout differs), never on
  whatever is checked out.
- Skills for components and WordPress fields are deferred: add one when the workflow in `docs/workflows.md`
  proves insufficient in practice (repeated mistakes or repeated explanations).

## Consequences

- Changing a rule means editing the doc only; changing a procedure means editing the skill, in the same branch.
- Skill test cases live in `.claude/skills/EVALS.md` and are rerun when a skill changes.
- The 3-cycle budget is a starting value, to be adjusted from real results.
