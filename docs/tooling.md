# Tooling

What to install and which accesses to ask for before working on the project, and why. Keep this file up to
date when a tool or MCP server is added or removed.

## Local tools

| Tool | Version | Why |
|---|---|---|
| Node.js | ≥ 22.23.4 (`engines` in `package.json`) | Astro 7 build and dev server |
| npm | bundled with Node | Dependencies (`package-lock.json` is committed: use `npm install`, not another package manager) |
| Git | any recent | Version control |
| GitHub CLI (`gh`) | any recent, logged in (`gh auth login`) | Opening pull requests from the terminal (agents use it) |
| Editor | VS Code or Cursor + the Astro and ESLint extensions (`astro-build.astro-vscode`, `dbaeumer.vscode-eslint`, recommended in `.vscode/extensions.json`) | Astro syntax, types and diagnostics; token lint errors inline |

Not needed locally: PHP (the WordPress mu-plugin is uploaded by the tech lead) and a local WordPress (the site
reads the staging WordPress, or mock data).

## Accesses

Ask the tech lead for:

| Access | Why |
|---|---|
| GitHub repo `acalvet97/vilax-astro` (collaborator) | Clone, push branches, open pull requests |
| Figma file "VILAX WEB ASTRO" (`lGA43mUhbfRsDzOPQpNZfS`) | Designs and component library (view for developers, edit for designers) |
| WordPress staging (https://vilaxheadless.staging.vilax.es/wp-admin/) | Only if you edit content or need to check fields; not needed to run the site |

The `.env` file only needs `WP_GRAPHQL_URL` (public endpoint, in `.env.example`); no secrets are needed today.

## AI agents

Any agent that reads `AGENTS.md` works (Claude Code reads it through `CLAUDE.md`; Cursor and others read it
directly).

### MCP servers

The repo ships shared MCP configs with the servers that work the same on every OS:

- `.mcp.json` (Claude Code): Astro Docs. Claude Code asks you to approve it the first time you open the project.
- `.cursor/mcp.json` (Cursor): Astro Docs and Figma. Enable them in Cursor → Settings → MCP.

| Server | Status | Why | How to get it |
|---|---|---|---|
| **Astro Docs** | Required | Up-to-date Astro 7 docs, instead of the model's memory | Shared config (both agents). If you added it yourself before, remove your own copy (`claude mcp remove astro-docs -s user`) so it doesn't load twice |
| **Figma** (official, `https://mcp.figma.com/mcp`) | Required | Read designs, screenshots and the component library; compare implementation with Figma | Cursor: shared config. Claude Code: claude.ai connector "Figma" (Settings → Connectors). Log in with a Figma account that can open the file |
| **Playwright** (browser) | Required for visual checks | Opens pages in a browser: screenshots at mobile and desktop widths, compare with Figma | Per developer (the command differs per OS). Windows: `claude mcp add playwright -s user -- cmd /c npx -y @playwright/mcp@latest`. macOS/Linux: `claude mcp add playwright -s user -- npx -y @playwright/mcp@latest`. Cursor: Settings → MCP → add command `npx -y @playwright/mcp@latest` |
| WordPress (authenticated GraphQL) | Later | Drafts and field discovery (public introspection is disabled) | When draft previews or the migration need it: application password in `.env` |
| Linear | Maybe later | Tasks and acceptance criteria, if the team adopts it | — |
| Hosting (Vercel or Cloudflare) | Later | Deploys and logs, once hosting is decided | — |

Playwright writes screenshots, page snapshots and console logs to `.playwright-mcp/` in the project
(git-ignored; it can only write inside the project). Verified on Windows on 2026-12-14.

Not needed: the Claude Code GitHub plugin (the `gh` CLI covers pull requests; disable the plugin if it shows a
connection error).

After adding or approving a server, start a new agent session so it loads.

### Shared permissions (Claude Code)

`.claude/settings.json` pre-approves what agents run all the time, so they don't ask each time:

- The validation commands: `npm run lint` (and `npx eslint`), `astro check` and `astro build`, with or without
  `WP_USE_MOCKS=true`.
- `astro dev status` and `astro dev logs`, and `npm ci`.
- Read-only `git` and `gh pr` commands.
- The Astro Docs and Playwright MCP servers, and the read-only Figma tools.

Writing to Figma (`use_figma`), committing, pushing and starting a dev server still ask. The rules apply once you
trust the folder. Personal additions go in `.claude/settings.local.json` (git-ignored): its rules are added to the
shared ones, not swapped for them. Cursor doesn't read this file.

### Hooks (Claude Code)

The same file runs two hooks (Node scripts in `.claude/hooks/`), so Claude finds and fixes errors in its own
turn instead of leaving them for CI:

- **After each Edit/Write** of a lintable file in `src/` (`lint-edited.mjs`): the token lint on that file. Errors
  go back to Claude.
- **When Claude finishes a turn** (`check-on-stop.mjs`): if the uncommitted code in `src/` or `astro.config.mjs`
  changed since its last run, `astro check` and the mock build (link checker included), with
  `WP_USE_MOCKS=true`. A failure goes back to Claude to fix; if the same failure comes back, Claude stops and
  you see a message. The last result is cached in `node_modules/.cache/vilax-hooks/`; a turn that doesn't touch
  the code costs nothing. It writes `dist/` (same as any build) and works while your dev server runs.

Both skip quietly if something is missing (no `node_modules`, no git) and never block work. Review or disable them
with `/hooks`; to turn them off for yourself only, set `"disableAllHooks": true` in `.claude/settings.local.json`.
Cursor doesn't run them: run the validation commands yourself.

### Smoke test

Before your first task, check that your agent can reach every tool. Start `npm run dev`, open a new agent
session in the project, and ask it to run these four checks (read-only: nothing is written to Figma or GitHub):

| # | Check | Ask the agent to… | Passes when |
|---|---|---|---|
| 1 | Figma | Take a screenshot of the Button component (node `2124:27`) in file `lGA43mUhbfRsDzOPQpNZfS` | It shows the Button variants |
| 2 | Astro Docs | Search the Astro docs MCP for "content loaders" and summarize the answer | The Astro Docs MCP returns a successful search result, and the agent summarizes it with at least one source URL returned by the tool. |
| 3 | Playwright | Open `http://localhost:4321/` at 375px wide and take a screenshot | The home page renders; the file is in `.playwright-mcp/` |
| 4 | GitHub | Run `gh auth status` and `gh pr list --repo acalvet97/vilax-astro` | It shows your logged-in account and the PR list (empty is fine) |

Prompt you can paste: 
"Run the smoke test in docs/tooling.md. For each check, report:
- PASS or FAIL.
- Tool used.
- Evidence of successful execution.
- Recommended resolution if it fails.
Do not mark a check as passed based on existing knowledge. Execute the actual tool. Do not modify project code, Figma or GitHub."

If a check fails: Figma → log in to the connector with an account that can open the file; Astro Docs or
Playwright → the server isn't loaded (see the table above, then start a new session); Playwright can't connect
→ the dev server isn't running or uses another port (`npx astro dev status`); GitHub → `gh auth login` and ask
the tech lead for collaborator access. Ask the tech lead if it still fails.

### Project skills

Procedures for the most common tasks, in `.claude/skills/<name>/SKILL.md`. Claude Code and Cursor both load
skills from that folder: the agent picks one when the request matches, or you call it by name (`/vilax-…` in
Claude Code, `/` menu or by name in Cursor). Skills follow the docs; they don't replace them (decision 0011).

| Skill | Use it to |
|---|---|
| `vilax-visual-review` | Compare a page or component with its Figma frame and get findings by severity, with evidence and fixes |
| `vilax-implement-figma` | Build an approved Figma frame, section or component with the design system, then validate and fix deviations (up to 3 review cycles) |
| `vilax-create-page` | Create an Astro-owned page in es/ca/en: slugs, copy, template, route files, SEO and hreflang, validated as a whole |
| `vilax-review-pr` | Review a PR or branch against the decision records, conventions and acceptance criteria, on the PR's own revision |

Test cases for the skills (trigger, gate and functional checks): `.claude/skills/EVALS.md`. Skills for
components and WordPress fields are deferred: the workflows in `docs/workflows.md` cover them for now.

Figma work in Claude Code also uses the Figma plugin skills (`figma-use` before editing Figma,
`figma-design-to-code` before reading a design for implementation).
