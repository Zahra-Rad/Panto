# PANTOhealth — Train Stations

A small frontend app that visualizes German train stations on a Leaflet map. Data is loaded from the provided API; you can filter by city and click stations in the list to zoom and highlight them on the map.

## Features

- **Data fetching** — Loads stations from the API with loading and error states
- **Map** — All stations on a Leaflet map, centered on Germany; markers update when filtering
- **Stations list** — Name and city; updates with the city filter
- **City filter** — Dropdown to filter by city; affects both list and map; "All cities" shows everything
- **Interaction** — Clicking a station in the list zooms the map to that station and highlights its marker

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Leaflet + react-leaflet
- TanStack Query (React Query)
- Zustand
- Vitest + Testing Library

## Project structure

The codebase is organized for maintainability and future growth:

```
src/
  api/              # API layer (one file per resource)
    stations.ts
    index.ts
  components/       # UI components, grouped by feature
    stations/
    ui/             # Shared UI (e.g. icons)
    index.ts
  hooks/            # Shared React hooks
    useStationsQuery.ts
    useFilteredStations.ts
    index.ts
  store/            # Zustand stores (one file per slice)
    stations.ts
    index.ts
  types/            # Shared TypeScript types
    station.ts
    index.ts
  test/             # Test setup (Vitest, Testing Library)
    setup.ts
  App.tsx
  App.test.tsx
  main.tsx
  index.css
```

- **Adding a new feature:** Add `api/<feature>.ts`, optional `hooks/use<Feature>Query.ts` (or similar), `store/<feature>.ts` if needed, `components/<feature>/` with an `index.ts`, and extend `types/` as required.
- **Imports:** Prefer barrel imports from `./api`, `./store`, `./types`, `./components` so the app entry stays clean.

## Setup

```bash
npm install
```

## Scripts

| Command              | Description              |
| -------------------- | ------------------------ |
| `npm run dev`        | Start dev server         |
| `npm run build`      | Production build         |
| `npm run preview`    | Preview production build |
| `npm run test`       | Run tests once           |
| `npm run test:watch` | Run tests in watch mode  |
| `npm run lint`       | Run ESLint               |

## Deployment

The app is a standard Vite SPA. Deploy the `dist` folder to any static host:

- **Vercel:** Connect the repo and use default Vite settings (build: `npm run build`, output: `dist`).
- **Netlify:** Build command `npm run build`, publish directory `dist`.

No environment variables or server-side config are required.

## API

Stations data: [GitHub Gist](https://gist.github.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c)

Each station has: `id`, `name`, `city`, `lat`, `lng`.
