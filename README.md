# Mini Car Catalogue

A small Next.js practice project for browsing a catalogue of cars. Built with the App Router, TypeScript and Tailwind CSS, using [dummyjson.com](https://dummyjson.com/docs/products) as a practice data source.

It exists to practise the core Next.js rendering strategies (SSG, SSR, ISR, CSR) by applying each one to a page where it actually makes sense, rather than using one strategy everywhere.

## Setup

1. Clone the repository and install dependencies:
   ```bash
   git clone <repo-url>
   cd mini-car-catalogue
   npm install
   ```
2. Run the dev server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

No environment variables are required — the practice API base URL (`https://dummyjson.com`) is a plain constant in `lib/constants.ts`.

### Other scripts

```bash
npm run build   # production build — also shows which pages are static/dynamic
npm start       # run the production build
npm run lint    # eslint
```

> Caching behaves differently in dev than in production. To see ISR/SSR/SSG behave as intended, run `npm run build && npm start` rather than judging it from `npm run dev`.

## Pages

| Page | What it does | Rendering strategy |
|---|---|---|
| `/about` | Static text about the project | SSG — plain static page, no data fetching |
| `/` | A few featured cars | ISR — `fetch(..., { next: { revalidate: 60 } })`, plus a "Refresh cars" button (Server Action + `revalidatePath('/')`) to force an immediate refresh |
| `/cars` | Full car list | SSR — `fetch(..., { cache: 'no-store' })`, always fresh on every request |
| `/cars/[id]` | Car details, images, favourite toggle | SSG — pre-rendered per car via `generateStaticParams`, with a per-car `<title>` via `generateMetadata` |
| `/favourites` | Cars you've saved, on this device | CSR — `'use client'`, reads/writes `localStorage` via `useState`/`useEffect` |
| `/cars/new` | "Add car" form with image upload | CSR — client-side preview + validation, then a `POST` to a Route Handler (`app/api/upload/route.ts`) which re-validates and saves the file to `public/uploads` |

Also included: a shared navbar layout (`next/link`), `next/image` for all car images, and `loading.tsx` / `error.tsx` / `not-found.tsx` boundaries.

## Features

- **Featured cars (ISR) + manual refresh** — the home page revalidates every 60 seconds on its own, or immediately via the "Refresh cars" button (a Server Action calling `revalidatePath('/')`).
- **Favourites (CSR + localStorage)** — saving a car writes it to `localStorage` on your device; no account or database involved, so favourites don't sync across devices/browsers.
- **Add car + image upload** — client-side preview and validation (JPG/PNG/WebP, ≤2MB) for instant feedback, then the same checks are re-enforced server-side in the Route Handler before the file is saved — the client checks are UX only, never a security boundary on their own. The new car isn't added to the catalogue (no database), but the upload itself is real.
- **Dark mode** — a toggle in the navbar switches a `dark` class on `<html>`; Tailwind's `dark:` variants handle the rest. It's session-only (no persistence) by design, to keep things simple.

## Screenshots

> Add your own screenshots here before submitting, e.g.:
>
> `![Home page](./docs/screenshots/home.png)`
> `![Cars list](./docs/screenshots/cars.png)`
> `![Car detail](./docs/screenshots/car-detail.png)`
> `![Favourites](./docs/screenshots/favourites.png)`
> `![Add car form](./docs/screenshots/add-car.png)`
> `![Dark mode](./docs/screenshots/dark-mode.png)`

## SSR vs SSG vs ISR vs CSR

**SSG (Static Site Generation)** — the page is rendered to HTML once, at build time. Every visitor gets the same pre-built file; it's the fastest option, but the content is only as fresh as the last build.

**SSR (Server-Side Rendering)** — the page is rendered on the server fresh for every single request. Content is always up to date, at the cost of a server round-trip on every visit.

**ISR (Incremental Static Regeneration)** — a middle ground: the page is served like SSG (pre-built, fast), but Next.js automatically re-generates it in the background after a set time period (`revalidate`), so it refreshes periodically without needing a full rebuild.

**CSR (Client-Side Rendering)** — the server sends a near-empty shell; the browser's JavaScript then fetches data and renders the page client-side, after the initial load. Needed whenever a page depends on something that only exists in the browser (`localStorage`, live interactivity, instant client-side validation).

### Which one, and why

- `/about` → **SSG**. The content is static text that never changes, so there's no reason to re-render it per request.
- `/` → **ISR**. "Featured cars" should look fresh-ish without hitting the API on every single visit — a 60-second revalidation window is a good trade-off, and the manual refresh button covers the "I want it fresh right now" case.
- `/cars` → **SSR**. The full list should reflect the latest catalogue state on every visit, so `cache: 'no-store'` forces a fresh fetch each time.
- `/cars/[id]` → **SSG**. Each car's id is known ahead of time (`generateStaticParams`), so every car detail page can be pre-built — fast, and car data doesn't change frequently enough to justify SSR here.
- `/favourites` → **CSR**. Favourites live in `localStorage`, which only exists in the browser — there's nothing to render on the server for this page.
- `/cars/new` → **CSR**. The form needs instant client-side feedback (image preview, validation messages) before anything is submitted — that interactivity can only happen in the browser.

### When do you need `'use client'`?

Whenever a component needs something that only exists in the browser: state that changes from user interaction (`useState`), effects that run after mount (`useEffect`), event handlers (`onClick`, `onChange`), or browser-only APIs like `localStorage`, `window`, or `URL.createObjectURL`. Everything else defaults to a Server Component, which is cheaper (no JS shipped to the client) and can `fetch` data directly. In this project: `FavouriteButton`, `ThemeToggle`, `/favourites`, `/cars/new`, and `/error.tsx` (error boundaries must be Client Components) all use it; the rest of the pages don't need it.

## Bonus

- [x] Dark mode
- [ ] Search on `/cars` via URL (`?search=`)
- [ ] Deploy to Vercel (note: `public/uploads` isn't writable on Vercel's filesystem — a real deployment would need an external service like Cloudinary for uploads)
