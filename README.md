# Punyalan ERP (UK Mini-ERP)

Initial staging target: `https://erp-mini.pages.dev/`

## Included Views
- `/` — Landing page
- `/login` — Google + optional biometrics sign-in (responsive split/stacked layout)
- `/welcome` — Post-auth welcome handoff
- `/app` — Mobile-first UK ERP Dashboard (Overview, Sales Order Creator with 20%/5%/0% VAT, CRM, Accounts & VAT ledger)
- `*` — Editorial 404 with interactive peekaboo mascot

## Build & Cloudflare Pages
- Build command: `npm run build` (`tsc && vite build`)
- Output directory: `dist`
- SPA fallback: `public/_redirects`
