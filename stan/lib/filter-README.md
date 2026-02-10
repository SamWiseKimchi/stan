# filter.ts

## What it does

Implements the **challenge filtering and sorting** rules in one pure function:

- **`filterAndSortEntries(entries, programType)`** – Filters by `programType` and `releaseYear >= 2010`, sorts by `title` ascending (locale-aware), then returns the first 21 entries.

## Why these choices

- **Pure function** – Same inputs always give the same output; no side effects or I/O. Easy to unit test and reason about; can be called from any context (e.g. SWR hook, tests).
- **Filter then sort then slice** – Order matches the spec: restrict by type and year, then sort, then take 21. Doing sort before slice would be wasteful if we ever had a lot of entries; as written it's clear and correct for the current data size.
- **`localeCompare` for title** – Gives correct alphabetical order across locales (e.g. accented characters). We don't pass a locale so the runtime default is used; the spec only required "ascending alphanumeric."
- **Constants for 2010 and 21** – The numbers are specified by the challenge; naming them makes the code self-documenting and keeps a single place to change if requirements change.
- **No validation inside filter** – Input is assumed to be validated `FeedEntry[]` from the feed layer. Filter only applies business rules, which keeps it simple and avoids duplicating validation.
