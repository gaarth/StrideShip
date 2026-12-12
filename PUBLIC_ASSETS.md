# Public assets in git

Site images and media live under `public/` and are committed so `git pull` on any machine includes them.

| Path | Used for |
|------|----------|
| `public/images/landing/*` | Home + exports hero stills |
| `public/images/desks/*` | Solutions pages |
| `public/images/footer-harbour.webp` | Footer |
| `public/logos/connectors/*` | Ecosystem / connector tiles |
| `public/assets/hero.mp4` | Legacy section hero video (if mounted) |
| `public/assets/hero-scrub.mp4` + `hero-frames/` | Optional scroll-scrub (~118MB total) |
| `public/brand-logo*.svg`, favicons | Nav / branding |

`screenshots/` is reference only (competitor/inspiration), not required at runtime.

After clone: `npm install` → `npm run dev`.

Create `.env.local` (not in git) with at least:

```bash
RESEND_API_KEY=re_...   # required for demo/exports email on Vercel and locally
```

Match the same variable in **Vercel → Project → Environment Variables** for production forms.