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

| Server | Status | Why | How to add |
|---|---|---|---|
| **Figma** (official) | Required | Read designs, screenshots and the component library; compare implementation with Figma | Claude: claude.ai connector "Figma", or `claude mcp add --transport http figma https://mcp.figma.com/mcp`. Cursor: Settings → MCP, same URL. Log in with a Figma account that can open the file |
| **Astro Docs** | Required | Up-to-date Astro 7 docs, instead of the model's memory | Claude: `claude mcp add --transport http astro-docs https://mcp.docs.astro.build/mcp`. Cursor: Settings → MCP, same URL |
| Browser (Playwright MCP) | Planned | Screenshots of pages at mobile and desktop for visual checks | To be tested (harness Step 3) |
| GitHub | Optional | `gh` CLI already covers pull requests | — |
| Linear | Maybe later | Tasks and acceptance criteria, if the team adopts it | — |
| Hosting (Vercel or Cloudflare) | Later | Deploys and logs, once hosting is decided | — |

After adding a server, start a new agent session so it loads.

### Claude Code skills

Figma work in Claude Code uses the Figma plugin skills (`figma-use` before editing Figma, `figma-design-to-code`
before reading a design for implementation). Project skills will be listed here once they exist.
