# useFilteredFeed.ts

## What it does

Exposes a **React hook** that loads the feed once and returns filtered entries for a given program type:

- **`useFilteredFeed(programType)`** – Uses SWR with a single cache key (`FEED_KEY = 'feed'`) to fetch the full feed. Returns `{ entries, error, isLoading, mutate }` where `entries` is the result of `filterAndSortEntries(allEntries, programType)`. Loading, error, and revalidation are handled by SWR.

The **fetcher** used by SWR: creates an `AbortController`, sets a 10s timeout, forwards SWR's `signal` so revalidation/unmount can cancel, calls `fetchFeed({ signal })`, and on `AbortError` throws a timeout message. Timeout and abort live here so `feed.ts` stays transport-agnostic.

## Why these choices

- **Single SWR key for the whole feed** – Series and Movies pages share one request. The feed is fetched once; filtering by `programType` is done in memory. That avoids duplicate network calls and keeps the UI simple (no per-page keys).
- **Timeout and abort in the hook's fetcher** – The feed module doesn't know about timeouts or SWR. The fetcher wires `fetchFeed` to a timeout and SWR's `signal`, so cancellation and "stale-while-revalidate" behave correctly without complicating `feed.ts`.
- **Derived `entries`** – We don't store filtered results in SWR; we store the raw list and derive filtered entries when rendering. That keeps the cache small and avoids multiple keys (e.g. `feed/series`, `feed/movies`). Filtering is cheap for 21 items.
- **`FEED_KEY` exported** – Lets other code (e.g. a retry button) call `mutate(FEED_KEY)` to revalidate without importing the hook.
- **`'use client'`** – The hook uses React state and SWR, so it must run on the client. Callers (e.g. FilteredFeedPage) are client components.
