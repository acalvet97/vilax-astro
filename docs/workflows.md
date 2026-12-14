# Workflows

How to work on this project with the project owner (Albert, Tech Lead at VILAX).

## Collaboration

- The owner writes in Spanish (sometimes Catalan): **reply in the language of the message**. Code and code
  comments in English.
- **Explain the purpose of any non-obvious command or new file before running/creating it.** Every step is
  reviewed, and a tool call may be stopped to ask "¿para qué es esto?".
- Keep it simple, no unnecessary dependencies.
- Don't build pages that have no Figma design (e.g. the author page waits for its design).
- WordPress content-model decisions belong to the owner (see `docs/content-model.md`).

## Git

- One branch per feature or fix, created from an up-to-date `main`
  (`feature/<name>`, `fix/<name>`, `chore/<name>`, `docs/<name>`).
- Commit and push only when the owner asks; then open a pull request into `main` with `gh pr create`.
- **The owner reviews and merges PRs on GitHub**: don't merge unless asked. Never commit directly to `main`.

## Verifying

- Verify against the real staging (GraphQL) and report concrete results.
- If you patch code temporarily to test something, back it up, restore it, and say so.
- Headless browsers can't take screenshots in this environment: ask the owner to check visuals.

## WordPress changes

- Adding a field to a GraphQL query before it exists in WordPress breaks `npm run dev` with real data: ask
  the owner to create/import the ACF group first, then verify on staging.
- When an ACF group changes, keep its JSON copy in `wordpress/acf-json/` up to date.
- When the mu-plugin changes, bump its version and ask the owner to re-upload it (PHP isn't installed
  locally, so it can't be tested here).
