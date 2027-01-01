# Punyalan UK Mini ERP — Remaining Pages Bundle

Drop the `src/` folder into the `ui` branch of `Alphamoon-enterprises/punyalan-uk-mini-erp`.
No locked files are overwritten by this archive.

## Locked / Untouched Files (Not Included Here)
- `src/pages/public/LandingPage.tsx` & `src/pages/public/PublicPages.css`
- `src/pages/DesignSystemPage.tsx` & `src/pages/DesignSystemPage.css`
- `src/components/SiteChrome.tsx`, `MinimalFooter.tsx`, `BrandLogo.tsx`
- Existing `src/styles/*.css`, `src/routes.ts`, `src/App.tsx`, `src/core/session.tsx`

## Out-of-Scope Stubs (Excluded)
Finance, Purchases, Vendors, Documents, Customers, Reports, Privacy, Terms, dark-mode toggles, and public contact details are intentionally omitted.

## Included Files
- `src/data/placeholders.json` — Backward-compatible with `DesignSystemPage.tsx` (`kpis`, `products`, `users`, `profile`, `orders`, `keshu` preserved, extended cleanly with 6 SKUs, 6 orders, `keshuQueue`, and `stockMovements`).
- `src/data/erpData.ts` — Shared TypeScript types, GBP/stock helpers, and pill maps.
- `src/data/erpStore.tsx` — `<ErpProvider>` + `useErp()` session state store so edits across Catalogues, Orders, Inventory, Keshu AI, Team, and Profile stay synced in memory.
- `src/components/ErpIcons.tsx` — Lightweight inline SVG icons + full-color Google G mark.
- `src/components/ErpShell.tsx` — Minimal desktop sidebar + mobile bottom tab bar + slide-over Keshu AI drawer.
- `src/styles/erp-pages.css` — Dedicated light-theme ERP styles (`#F7F6F9` canvas, `#FFFFFF` cards, `#1E1F21` charcoal ink, `#241436` deep purple + matte pastel accents).
- `src/pages/public/AuthPage.tsx` & `AuthPage.css` — Google-only sign-in card with default, loading, failed, and not-authorised states.
- `src/pages/public/WelcomePage.tsx` & `WelcomePage.css` — Post-sign-in handoff with assigned module tiles.
- `src/pages/erp/HomePage.tsx` — Minimal ERP dashboard with KPIs, recent orders, stock watchlist, and Keshu queue preview.
- `src/pages/erp/CataloguesPage.tsx` — Searchable SKU cards + table toggle, stock filters, Add/Edit SKU drawer, quick Draft creation.
- `src/pages/erp/OrdersPage.tsx` — Stage filters, desktop table / mobile cards, order detail drawer (`Draft -> Confirmed -> Picked -> Dispatched`), New Draft drawer with stock check, Draft-only delete.
- `src/pages/erp/InventoryPage.tsx` — Live stock meter, On hand / Reserved / Free table, Adjust stock drawer, movement log.
- `src/pages/erp/KeshuPage.tsx` — Instant read queries against live state, draft-first write proposals, Approval Queue with Create/Update/Delete diff cards, Decision Log.
- `src/pages/erp/TeamPage.tsx` — Google SSO User Cards, Invite Member drawer, scope editor, Pause/Activate/Restore controls.
- `src/pages/erp/ProfilePage.tsx` — Editable Display Name, assigned modules, low-stock alert & compact row switches, enforced Keshu approval badge, two-step Sign Out confirmation.

## Wiring Example (`src/App.tsx`)

Wrap your app root (or entire route switch) in **one** `<ErpProvider>` instance so changes made in Catalogues, Orders, Inventory, Keshu AI, Team, and Profile stay shared as you navigate between routes:

```tsx
import { ErpProvider } from './data/erpStore';
import { AuthPage } from './pages/public/AuthPage';
import { WelcomePage } from './pages/public/WelcomePage';
import { HomePage } from './pages/erp/HomePage';
import { CataloguesPage } from './pages/erp/CataloguesPage';
import { OrdersPage } from './pages/erp/OrdersPage';
import { InventoryPage } from './pages/erp/InventoryPage';
import { KeshuPage } from './pages/erp/KeshuPage';
import { TeamPage } from './pages/erp/TeamPage';
import { ProfilePage } from './pages/erp/ProfilePage';

// Inside App(): wrap the entire route switch once with <ErpProvider>...</ErpProvider>
```

| Hash Route | Component (inside single `<ErpProvider>`) |
| :--- | :--- |
| `#/auth` | `<AuthPage />` (pass `onGoogleSignIn` when real OAuth is ready; `showStatePreview` toggles error state previews) |
| `#/welcome` | `<WelcomePage />` |
| `#/home` | `<HomePage />` |
| `#/catalogues` | `<CataloguesPage />` |
| `#/orders` | `<OrdersPage />` |
| `#/inventory` | `<InventoryPage />` |
| `#/keshu` | `<KeshuPage />` |
| `#/team` | `<TeamPage />` |
| `#/profile` | `<ProfilePage />` |

## Build Checklist
1. Extract into the repo root so files land under `src/`.
2. If TypeScript raises `TS2732` on JSON imports, add `"resolveJsonModule": true` inside `compilerOptions` in `tsconfig.json` / `tsconfig.app.json`.
3. Run `npm run build` (`tsc -b && vite build`) and verify exit code `0`.
4. Commit and push to branch `ui`.
