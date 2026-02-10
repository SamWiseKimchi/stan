'use client';

import useSWR from 'swr';
import { fetchFeed } from './feed';
import { filterAndSortEntries } from './filter';
import type { FeedEntry } from './types';
import type { ProgramType } from './types';

export const FEED_KEY = 'feed';

const TIMEOUT_MS = 10_000;

async function feedFetcher(
  _key: string,
  { signal: swrSignal }: { signal?: AbortSignal } = {}
): Promise<FeedEntry[]> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);
  swrSignal?.addEventListener('abort', () => controller.abort());

  try {
    return await fetchFeed({ signal: controller.signal });
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error(`Feed request timed out after ${TIMEOUT_MS}ms`);
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Fetches the feed with SWR and returns entries filtered and sorted for the given program type.
 * Same key everywhere so series and movies pages share one request; filtering is done in memory.
 */
export function useFilteredFeed(programType: ProgramType) {
  const { data: allEntries, error, isLoading, mutate } = useSWR(
    FEED_KEY,
    feedFetcher
  );

  const entries =
    allEntries === undefined
      ? undefined
      : filterAndSortEntries(allEntries, programType);

  return { entries, error, isLoading, mutate };
}
