import { FeedEntry, ProgramType } from './types';

const MIN_RELEASE_YEAR = 2010;
const MAX_ENTRIES = 21;

/**
 * Filters entries by programType and releaseYear >= 2010,
 * sorts by title ascending, returns first 21.
 */
export function filterAndSortEntries(
  entries: FeedEntry[],
  programType: ProgramType
): FeedEntry[] {
  return entries
    .filter(
      (entry) =>
        entry.releaseYear >= MIN_RELEASE_YEAR &&
        entry.programType === programType
    )
    .sort((a, b) => a.title.localeCompare(b.title))
    .slice(0, MAX_ENTRIES);
}
