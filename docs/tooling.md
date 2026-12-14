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
| Editor | VS Code or Cursor + the Astro extension (`astro-build.astro-vscode`, recommended in `.vscode/extensions.json`) | Astro syntax, types and diagnostics |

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

### Claude Code skills

Figma work in Claude Code uses the Figma plugin skills (`figma-use` before editing Figma, `figma-design-to-code`
before reading a design for implementation). Project skills will be listed here once they exist.
