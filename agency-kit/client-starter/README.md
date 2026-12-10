# Valtrex Client Starter (Hostinger Static Export)

Lightweight Next.js (App Router) template for **Hostinger Shared Hosting** — no Node server required. Upload the `out/` folder to `public_html`.

## Clone for a new client

From the Valtrex monorepo root:

```bash
cp -R agency-kit/client-starter clients/acme-co
cd clients/acme-co
npm install
```

Keep each client in its own folder so branding, env, and deploy settings stay isolated.

## Customize (≈5 minutes)

| File | What to change |
|------|----------------|
| **`src/lib/brand.ts`** | `name`, `tagline`, colors (`accent`, `background`, etc.) |
| **`src/lib/site.ts`** | SEO `title` / `description`, `email`, `phone`, `whatsapp`, `aiAssistantName` |
| **`src/lib/services.ts`** | Homepage service cards (`title`, `description`, icons) |

Optional env — copy **`.env.example`** → **`.env.local`**:

```bash
cp .env.example .env.local
```

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_CONTACT_WEBHOOK_URL` | Formspree or your lead webhook |
| `NEXT_PUBLIC_AI_PROXY_URL` | Override AI proxy (default: Valtrex universal endpoint below) |

## Develop

```bash
npm install
npm run dev
```

## Production build (static)

```bash
npm run build
```

Output: **`out/`** (upload contents to Hostinger `public_html`).

Configured in `next.config.ts`:

- `output: 'export'`
- `images: { unoptimized: true }`
- `trailingSlash: true` (friendly for static hosts)

## Deploy to Hostinger

### Option A — Zip upload (no extra tools)

From monorepo root:

```bash
./agency-kit/deploy-hostinger.sh clients/acme-co
```

Then in **hPanel → File Manager → `public_html`**:

1. Upload **`clients/acme-co/.deploy/hostinger-deploy.zip`**
2. **Extract** so `index.html` lives directly in `public_html` (not inside a subfolder)

### Option B — Automated SFTP/FTP (`lftp`)

```bash
brew install lftp   # once on your Mac
cp .env.deploy.example .env.deploy
# Edit .env.deploy with Hostinger FTP credentials from hPanel → FTP Accounts
```

Example **`.env.deploy`**:

```env
MODE=sftp
SFTP_HOST=ftp.clientdomain.com
SFTP_USER=u123456789
SFTP_PASS=your-password
SFTP_REMOTE_DIR=public_html
```

Deploy:

```bash
./agency-kit/deploy-hostinger.sh clients/acme-co
```

The script auto-loads **`clients/acme-co/.env.deploy`** when present.

## Included components

| Component | Purpose |
|-----------|---------|
| `Navbar` | Mobile-first nav + CTA |
| `Hero` | Above-the-fold headline & CTAs |
| `ServicesGrid` | Offer cards |
| `ContactForm` | Webhook or `mailto:` fallback |
| `WhatsAppFloatButton` | Fixed WhatsApp action |
| `ClientAIChat` | 3-step qualifier + Valtrex AI proxy or rule-based fallback |

## AI assistant (static-safe)

Static export **cannot** run API routes on Hostinger. `ClientAIChat` posts to the **Valtrex universal client proxy**:

`https://valtrexstudios.com/api/client-chat`

The proxy uses **Gemini** (`GEMINI_API_KEY`) or **Groq** on Vercel when configured; otherwise it returns the same rule-based recommendations as the client fallback — so the widget **never hard-fails**.

Override only if needed:

```env
NEXT_PUBLIC_AI_PROXY_URL=https://valtrexstudios.com/api/client-chat
```

On Vercel (main site), optional hardening:

- `CLIENT_CHAT_ALLOWED_ORIGINS` — comma-separated client site origins (e.g. `https://client.com,https://www.client.com`). Omit to allow any origin.

Payload shape sent by `ClientAIChat`:

```json
{
  "messages": [{ "role": "user", "content": "Project: …\nGoal: …\nTimeline: …" }],
  "clientConfig": {
    "businessName": "…",
    "services": ["…"],
    "contactInfo": { "email", "phone", "whatsapp" },
    "tone": "professional, helpful, on-brand"
  },
  "answers": { "projectType", "goal", "timeline" }
}
```