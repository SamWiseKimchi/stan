# validation.ts

## What it does

Provides **runtime validation** of the feed response using the schemas from `types.ts`:

- **`safeValidateFeedResponse(data)`** – Same validation via `safeParse`. Returns `{ success: true, data }` or `{ success: false, error }` so callers can handle invalid data without try/catch.

## Why these choices

- **Safe variant as the main path** – `feed.ts` uses `safeValidateFeedResponse` so we can turn Zod errors into a single `Error` with a clear message instead of throwing `ZodError` into the UI. That keeps error handling consistent and avoids depending on Zod in the UI layer.
- **No transformation** – Validation only checks shape and types; it doesn't change data. Filtering (e.g. year, programType) and limiting (e.g. first 21) live in `filter.ts` so validation stays a single responsibility.
