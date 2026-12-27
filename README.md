# AgentStencil

Public website for [buberlo/agent-templates](https://github.com/buberlo/agent-templates): browse, search, and export reusable AI agent instruction templates.

**Phase 1** — static generation, no database, no accounts. All template content is read from the content repository at build time.

## Related projects

- [aaf-gate](https://github.com/buberlo/aaf-gate) — deterministic policy gate, kill switch, call limits, and tamper-evident audit for existing AI agent runtimes.
- **Warden** — local-first enterprise desktop workspace powered by [aaf-gate](https://github.com/buberlo/aaf-gate) and AgentStencil templates. The Warden source repository is private, so this README does not link to it.

## Local development

### Requirements

- Node.js 20+
- `git` (to shallow-clone the content repo)
- Python 3 (optional; used if `catalog.json` is missing in the content clone)

### Setup

```bash
npm install
cp .env.example .env.local   # optional overrides
npm run dev
```

`predev` / `prebuild` run `npm run fetch-content`, which clones or updates:

| Variable | Default |
|----------|---------|
| `CONTENT_REPO_URL` | `https://github.com/buberlo/agent-templates.git` |
| `CONTENT_REPO_REF` | `main` |
| `CONTENT_CACHE_DIR` | `.content-cache` (project root) |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` (set for canonical URLs / sitemap in production) |

### Scripts

| Command | Description |
|---------|-------------|
| `npm run fetch-content` | Clone/update content repo |
| `npm run dev` | Dev server |
| `npm run build` | Production build (SSG) |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Run unit tests |

## Machine-readable catalog

These public endpoints regenerate with each site build:

| Endpoint | Contents |
|----------|----------|
| `/llms.txt` | Plain-text site overview with catalog links, supported clients, and template summaries |
| `/api/templates.json` | Catalog timestamp, domains, template metadata, and relative `json_url` and `page_url` links |
| `/api/templates/<id>.json` | Template frontmatter, instructions, workflow, examples, resolved MCP tools, source link, and filenames and media types for all 22 exports |

Use an entry's `json_url` to fetch a template. Resolve relative URLs against the index's `site_url` or the origin that served the index. Template text retains its source language.

## Vercel deployment

1. Import this GitHub repository in Vercel.
2. Framework preset: **Next.js**.
3. Set environment variables:
   - `NEXT_PUBLIC_SITE_URL` → your production URL (e.g. `https://agent-templates.example.com`)
   - Optionally `CONTENT_REPO_REF` to pin a branch or tag.
4. Build command: `npm run build` (default). Install runs `prebuild` → content fetch on Vercel builders (git is available).

### Rebuild when content changes

The content repo should trigger a new deployment when `main` changes:

1. In Vercel: Project → Settings → Git → **Deploy Hooks** → create a hook URL.
2. In **agent-templates** GitHub repo: add secret `DEPLOY_HOOK_URL` and workflow from [`docs/content-repo-rebuild-hook.example.yml`](docs/content-repo-rebuild-hook.example.yml).

Do not commit the deploy hook URL into either repository.

## Locales

- **English (default):** `/`, `/catalog`, `/how-it-works`, `/templates/…`
- **German UI:** `/de`, `/de/catalog`, `/de/how-it-works`, `/de/templates/…`

Template bodies from the content repo stay in their source language (currently mostly German sections in the repository files). Only site chrome is translated via typed dictionaries in `lib/i18n/dictionaries/`.

## Grok Bot exports

Every template has a copyable Grok Bot setup message. Content authors can add the optional `grokbot_template_url` frontmatter field to enable **Add to Grok Bot**. Use the official published template link on HTTPS at `x.ai` or a subdomain of `x.ai`. The site uses supplied links and will never fabricate them. See [Grok Bot templates](docs/grok-bot-templates.md) for the publishing steps.

## Command-line interface

Run `npx agentstencil list` to find a template ID, then run
`npx agentstencil add <id> --target codex --dry-run` to preview its destination.
See the [CLI usage guide](packages/cli/README.md) for search, export targets, and MCP configuration.

## Architecture

- **`scripts/fetch-content.mjs`** — shallow clone of the content repository.
- **`lib/i18n/`** — UI locales (`en`, `de`) and path helpers (`/de` prefix).
- **`lib/content/`** — parse frontmatter, bilingual section headings (German/English), catalog + MCP loaders.
- **`lib/export/`** — platform exports (Hermes/OpenClaw `SKILL.md`, `CLAUDE.md`, `AGENTS.md`, Cursor `.mdc`, Grok Bot setup message, generic prompt, and 10 additional agent formats). Includes 22 export targets and seven MCP configuration formats. See [export targets](docs/export-targets.md) and the [CLI specification](docs/cli-spec.md).
- **Pages** — landing, catalog (client-side FlexSearch index), domain/category, template detail, MCP table.

## Roadmap

See [`docs/ROADMAP.md`](docs/ROADMAP.md) for phases 2 (GitHub login + Postgres favorites) and 3 (moderated experience reports + `npx agentstencil add`).

## License

This repository is licensed under the Apache License, Version 2.0 (`Apache-2.0`). See [LICENSE](LICENSE). Copyright 2026 Konrad Kern.

Template bodies remain in the [content repository](https://github.com/buberlo/agent-templates).