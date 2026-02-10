# feed.ts

## What it does

Handles **fetching and parsing** the feed JSON into a list of `FeedEntry[]`:

- **`fetchFeed(options?)`** – Calls `fetch(feedUrl, { signal })`, reads JSON, validates `data` with `safeValidateFeedResponse` and returns `data.entries`. On validation failure, throws an `Error` whose message includes the Zod error messages (no raw `ZodError`). Returns the entries array. Supports optional `signal` (for abort/timeout) and `feedUrl` (default: `/feed/sample.json`). Throws on non-OK response or parse/validation failure.

Abort and timeout are **not** implemented here; the caller (e.g. `useFilteredFeed`'s fetcher) owns the `AbortController` and timeout so the feed module stays focused on "get and validate" only.

## Why these choices

- **Validation in the feed layer** – Every response is validated before it's used, so the rest of the app can assume `FeedEntry[]` is well-typed and correctly shaped. No "trust the network" elsewhere.
- **`safeValidateFeedResponse` + custom Error** – We avoid throwing `ZodError` to the UI. Converting to a plain `Error` with a readable message keeps error handling simple and avoids leaking validation internals.
- **Optional `signal`** – Allows the SWR fetcher (or tests) to cancel the request and apply a timeout without the feed module knowing about timeouts. Keeps `fetchFeed` reusable in different contexts.
- **Default feed URL** – `/feed/sample.json` targets the file in `public/` so it works in dev and static export without environment-specific config.
