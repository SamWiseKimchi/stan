import type { FeedEntry } from './types';
import { safeValidateFeedResponse } from './validation';

/** Served from Next.js public folder */
export const DEFAULT_FEED_URL = '/feed/sample.json';

export interface FetchFeedOptions {
  signal?: AbortSignal;
  feedUrl?: string;
}

/**
 * Parses and validates raw JSON into feed entries. Useful for testing or when you already have the response body.
 * @throws Error when validation fails (message includes Zod error details)
 */
export function parseFeedResponse(data: unknown): FeedEntry[] {
  const result = safeValidateFeedResponse(data);
  if (result.success) {
    return result.data.entries;
  }
  const message = result.error.errors.map((e) => e.message).join('; ');
  throw new Error(`Invalid feed data: ${message}`);
}

/**
 * Fetches the feed JSON, validates it, and returns the entries array.
 * Abort and timeout are not applied here; pass a signal from the caller (e.g. a hook) to control cancellation.
 */
export async function fetchFeed(
  options?: FetchFeedOptions
): Promise<FeedEntry[]> {
  const { signal, feedUrl = DEFAULT_FEED_URL } = options ?? {};

  const res = await fetch(feedUrl, { signal });

  if (!res.ok) {
    throw new Error(`Feed request failed: ${res.status} ${res.statusText}`);
  }

  const data: unknown = await res.json();
  return parseFeedResponse(data);
}
