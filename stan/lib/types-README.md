# types.ts

## What it does

Defines **Zod schemas** and **TypeScript types** for the feed API. All feed-related types are derived from these schemas so runtime shape and static types stay in sync.

- **`posterArtSchema`** – Poster image object (`url`, optional `width`/`height`). `url` must be a valid URL string.
- **`imagesSchema`** – Wraps optional `'Poster Art'` (to match the API's key).
- **`programTypeSchema`** – Enum `'series' | 'movie'`.
- **`feedEntrySchema`** – Single entry: `title`, optional `description`, `programType`, `images`, `releaseYear` (1900–2100).
- **`feedResponseSchema`** – Top-level response: `total` (non‑negative int) and `entries` (array of entries).

Exported types: `PosterArt`, `Images`, `ProgramType`, `FeedEntry`, `FeedResponse`. The entry/response schemas are also exported for use in validation.

## Why these choices

- **Zod for schemas** – One source of truth for both validation and types; `z.infer<>` keeps TypeScript in line with the validated shape and avoids duplicating structure.
- **`url: z.string().url()`** – Ensures poster URLs are valid URLs at parse time. Further safety (e.g. only `https`) is applied where the URL is used (see `safeImageUrl.ts`).
- **`releaseYear` range (1900–2100)** – Rejects obviously invalid years while still allowing the challenge's `releaseYear >= 2010` filter to be applied in `filter.ts`.
- **`'Poster Art'` as optional** – The API may omit it for some entries; optional keeps validation from failing and lets the UI fall back to a placeholder.
