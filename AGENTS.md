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