<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Valtrex Agency OS layout

| Path | Purpose |
|------|---------|
| `/` (root) | Live Valtrex site — **Vercel**, dynamic Next.js, do not static-export |
| `/agency-kit/client-starter/` | Copy-paste **Hostinger static** client template (`output: 'export'`) |
| `/agency-kit/deploy-hostinger.sh` | Build `out/` and zip / optional FTP deploy |

## Build boundaries

- Root `npm run build` **excludes** `agency-kit/**` via `tsconfig.json` and ESLint ignores. Do not remove those exclusions.
- Client projects: `cd agency-kit/client-starter && npm install && npm run build` (produces `out/`).

## Conventions

- Root: follow `.cursorrules` (mobile-first conversion UI, strict TS, component architecture).
- Client starter: customize `src/lib/brand.ts`, `src/lib/site.ts`, and `src/lib/services.ts` before first deploy.

## Static client AI chat

- `ClientAIChat` uses local rules when no proxy is configured.
- Optional: set `NEXT_PUBLIC_AI_PROXY_URL` to a serverless endpoint (Groq/Gemini) — never commit API keys into the static `out/` bundle.

## Hostinger MCP (connected)

| Item | Value |
|------|--------|
| MCP namespace | `user-hostinger` (also `plugin-hostinger-cursor-plugin-*` for docs/skills) |
| Plan | Unlimited Web Hosting (active) |
| Hosting username | `u434407098` |
| Order ID | `1010436270` |

**Agent behavior:** When deployment or domain work is requested for client projects, use Hostinger MCP first—static sites (`agency-kit` export / `out/`), Node.js builds on shared hosting, parked domains, subdomains, and DNS. Load `deploy-to-hosting`, `connect-domain`, or `troubleshoot-website` skills from the Hostinger plugin when the task is multi-step.

- Primary site on this account today: **calitribeandaman.com** (`website_type: nodejs`). Portfolio domains include **valtrexstudios.com** (registrar) and **calitribeandaman.com**.
- Do not use Hostinger MCP to replace root **Vercel** deploys for valtrexstudios.com unless the user explicitly moves that property.
- Prefer `user-hostinger` execute tools if plugin hosting endpoints time out; keep destructive actions behind user confirmation per plugin rules.