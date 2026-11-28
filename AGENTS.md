This is a **Next.js (App Router) + TypeScript** mobile-first web app (Blitzpark). There is no React Native or Expo.

## Next.js has changed — do not trust your training data

Read the version of `next` in `package.json` and check the bundled docs in `node_modules/next/dist/docs/` before using an API you are unsure about.

## Commands

```bash
npm run dev        # dev server on http://localhost:3000
npm run build      # production build (must pass before declaring work done)
npm run typecheck  # tsc --noEmit
```

## Conventions

- Routes live in `src/app/<ruta>/page.tsx` (Spanish route names). Non-route code goes in `src/components`, `src/lib`, `src/services`, `src/store`, `src/constants`, `src/data`.
- Screens are client components (`"use client"`). Flow state lives in the Zustand store (`src/store/useBlitzparkStore.ts`), persisted to sessionStorage and rehydrated in `PhoneFrame`.
- The map is Leaflet via `react-leaflet`, loaded with `next/dynamic` and `ssr: false` (`src/components/map/Map.tsx`). Never import Leaflet from a server component.
- Styles are plain CSS in `src/app/globals.css` with CSS variables. Design for a 375–430 px wide viewport first, with touch targets of at least 48 px.
- UI text is in Spanish. The product English labels (BOOK NOW!, You've arrived!, Watch out!, Checkout?) stay as they are.
- No real payments, credentials or API keys. Everything external is mocked.
