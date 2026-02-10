# safeImageUrl.ts

## What it does

**Sanitizes URLs** before they are used as image `src`:

- **`safeImageUrl(url)`** – Accepts `string | null | undefined`. Returns the URL only if it is safe to use in `<img src>`; otherwise returns `null`. Callers (e.g. `ProgramTile`) use the result or a placeholder so unsafe URLs never reach the DOM.

**Allowed:** relative paths (starting with `/`) and `https:` URLs.  
**Rejected:** `http:`, `javascript:`, `data:`, empty/invalid strings, and any other scheme. Invalid or non-URL strings also yield `null`.

## Why these choices

- **Defence at the point of use** – Feed validation (Zod) ensures the field is a valid URL string; it doesn't restrict scheme. Checking again when setting `img.src` ensures that even if the feed or validation changed, we never set a dangerous URL. This follows a "validate shape, then sanitize at use" approach.
- **Only `https` and relative** – `https` avoids mixed content and is the right default for external images. Relative paths support local assets (e.g. `/assets/placeholder.png`). Rejecting `http` avoids mixed content in production; rejecting `javascript:` and `data:` prevents script injection or huge data URLs.
- **Return `null` instead of throwing** – Callers can do `safeImageUrl(url) ?? PLACEHOLDER_SRC` and keep rendering. No need for try/catch; invalid URLs simply fall back to the placeholder.
- **Trimmed string for relative/URL check** – We trim before checking for `/` or parsing as URL so whitespace doesn't break valid inputs. Invalid URLs (e.g. not parseable) result in `null` via the `catch` block.
- **No allowlist of domains** – We only check scheme (and relative). An allowlist could be added later if we wanted to restrict which hosts can serve images; for this challenge, scheme-based checks are enough.
