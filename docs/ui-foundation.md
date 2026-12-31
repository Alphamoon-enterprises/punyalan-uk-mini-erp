# UI foundation and mock-data strategy

## Confirmed frontend stack

- React
- Vite
- TypeScript (strict mode)
- Tailwind CSS
- shadcn/ui as the component design system
- Lucide React icons

## UI-first development mode

The application is intentionally usable without authentication during the UI/UX phase. Do not add login guards, authentication redirects, session checks or protected-route redirects yet. Authentication and production access enforcement are a later integration milestone.

Development-only sample identity and role labels are presentation fixtures, not security controls.

## Mock data architecture

- Keep synthetic sample records in `src/data/mock-data.json`.
- UI components consume data through interfaces in `src/services/data-provider.ts`.
- Components must not import JSON fixtures directly.
- Keep money in integer minor units (pence) and format it for display.
- Keep dates in ISO format in fixtures and format them for the interface.
- Clearly distinguish illustrative sample data from live business records.

When the backend is ready, implement a live provider with the same `DataProvider` contract and switch providers through configuration. The UI should not need to know whether data came from JSON or an API.

## Current UI foundation

- Responsive application shell and grouped navigation
- Dashboard overview cards
- Recent sales-order table
- Actionable alert list
- Quick actions
- Light/dark theme toggle
- Floating Keshu AI chat panel
- Responsive mobile navigation

Navigation destinations currently use UI placeholders where a module page has not yet been implemented. They are not presented as completed business workflows.

## Local development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Next UI milestone

Implement the complete public website, app landing page, invited-crew welcome experience and remaining PWA module pages using the same design tokens and mock-data provider boundary.
