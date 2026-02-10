# Stan Web Coding Challenge

A Next.js app for the Stan streaming challenge: Home, Series, and Movies pages with a shared JSON feed, filtering, and loading/error states.

## Tech stack

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **SWR** for feed fetching and caching
- **Zod** for feed response validation
- **Vitest** + **@testing-library/react** for tests
- **Prettier** + **ESLint** (no third-party CSS frameworks)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app reads the feed from `/feed/sample.json` (see `public/feed/sample.json`).

## Scripts

| Script                  | Description                                   |
| ----------------------- | --------------------------------------------- |
| `npm run dev`           | Start dev server                              |
| `npm run build`         | Static export to `out/`, then copy to `dist/` |
| `npm run test`          | Run Vitest (watch)                            |
| `npm run test -- --run` | Run Vitest once                               |
| `npm run lint`          | ESLint                                        |
| `npm run format`        | Prettier format                               |
| `npm run format:check`  | Prettier check only                           |

## Project structure

- **`app/`** – Routes: `page.tsx` (Home), `series/page.tsx`, `movies/page.tsx`, `layout.tsx`.
- **`components/layout/`** – Header, Footer, ContentSection (shared shell).
- **`components/home/`** – TileCard (Home page tiles linking to Series/Movies).
- **`components/content/`** – FilteredFeedPage, ProgramGrid, ProgramTile, FeedState (loading/error/empty).
- **`lib/`** – Feed and filtering logic, validation, SWR hook, safe image URL helper.
- **`public/`** – Static assets and `feed/sample.json`.

## Data flow

1. **Feed** – `fetchFeed()` in `lib/feed.ts` fetches the JSON, then `safeValidateFeedResponse()` (Zod) validates shape and types. Invalid data is rejected.
2. **Filtering** – `filterAndSortEntries()` in `lib/filter.ts`: filter by `programType` and `releaseYear >= 2010`, sort by `title`, take first 21.
3. **SWR** – `useFilteredFeed(programType)` in `lib/useFilteredFeed.ts` fetches once (key `'feed'`), caches, and returns filtered entries for Series or Movies. Same request is shared across both pages.
4. **UI** – FilteredFeedPage uses the hook and renders FeedState (loading/error/empty) or ProgramGrid of ProgramTiles. Poster URLs are passed through `safeImageUrl()` before use in `<img src>`.

## Build output

The deployable output is in **`dist/`** with **`index.html`** as the entry. The build script runs `next build` (static export to `out/`), then copies `out/` to `dist/` and removes `out/`. Serve `dist/` as static files.

## Tests

Run: `npm run test`.

## Security & data validation

- **Feed data:** All feed JSON is validated with Zod (`safeValidateFeedResponse`) before use; invalid shape or types are rejected.
- **Image URLs:** Poster URLs from the feed are passed through `safeImageUrl()` before use in `<img src>`. Only `https:` and relative paths (`/...`) are allowed; `javascript:`, `data:`, `http:`, and other schemes are rejected and the placeholder image is used instead.
- **XSS:** User and feed content is rendered as text only (no `dangerouslySetInnerHTML`). React's default escaping applies.
- **External links:** Footer links that open in new tabs use `rel="noopener noreferrer"`.

## Large data & performance

If the feed grows large, these optimisations can help:

- **Network** – Serve the feed with gzip/brotli. If the backend supports it, request only what’s needed (e.g. filter/sort/limit on the server, or pagination) to shrink payload and parse time.
- **Parsing & validation** – For very large JSON: use a streaming parser (e.g. streaming-json) so you don’t hold the whole string in memory and can validate or process entries as they arrive; or move fetch + parse + Zod validation to a Web Worker to keep the main thread responsive.
- **Filtering** – Keep filtering in one pass where possible. If the full list is huge, consider a partial sort (e.g. only maintain “top 21”) instead of sorting the entire array, or run filtering in a worker. Memoize the filtered result (e.g. `useMemo` in the hook by `programType`) so re-renders don’t re-run filter/sort on the full dataset.
- **Rendering** – Wrap `ProgramTile` in `React.memo` so tiles don’t re-render when the parent re-renders with unchanged entries. If the list grows beyond a small set (e.g. infinite scroll), use a virtual list (e.g. react-window, TanStack Virtual) so only visible items are in the DOM.
- **Images** – Next.js `Image` already lazy-loads and uses `sizes`; add `priority` only for above-the-fold tiles. Ensure poster assets are appropriately sized so large originals aren’t fetched.
- **Code splitting** – Lazy-load the feed-dependent UI (e.g. `dynamic()` for the Series/Movies content) so the initial bundle is smaller and feed parsing runs when the user navigates there.
- **SWR** - prefect using SWR and server components using SWRConfig
