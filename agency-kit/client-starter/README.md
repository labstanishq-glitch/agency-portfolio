# Valtrex Client Starter (Hostinger Static Export)

Lightweight Next.js (App Router) template for **Hostinger Shared Hosting** — no Node server required. Upload the `out/` folder to `public_html`.

## 5-minute customization

1. **Copy this folder** to a new directory (e.g. `clients/acme-co/`).
2. Edit **`src/lib/brand.ts`** — business name, tagline, colors (`accent`, `background`, etc.).
3. Edit **`src/lib/site.ts`** — email, phone, WhatsApp link, SEO title/description.
4. Edit **`src/lib/services.ts`** — service cards on the homepage.
5. Optional: copy `.env.example` → `.env.local` and set:
   - `NEXT_PUBLIC_CONTACT_WEBHOOK_URL` — Formspree or your webhook
   - `NEXT_PUBLIC_AI_PROXY_URL` — serverless proxy for Groq/Gemini (keys stay server-side)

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

## Included components

| Component | Purpose |
|-----------|---------|
| `Navbar` | Mobile-first nav + CTA |
| `Hero` | Above-the-fold headline & CTAs |
| `ServicesGrid` | Offer cards |
| `ContactForm` | Webhook or `mailto:` fallback |
| `WhatsAppFloatButton` | Fixed WhatsApp action |
| `ClientAIChat` | 3-step qualifier + AI proxy or rule-based fallback |

## AI assistant (static-safe)

Static export **cannot** run Next.js API routes on Hostinger. `ClientAIChat` always works offline with **rule-based recommendations**. For Groq or Gemini, deploy a small proxy (Vercel/Cloudflare Worker) and set `NEXT_PUBLIC_AI_PROXY_URL` to that HTTPS endpoint.

## Deploy from monorepo

From repository root:

```bash
./agency-kit/deploy-hostinger.sh agency-kit/client-starter
```

See script help for FTP/SFTP options.