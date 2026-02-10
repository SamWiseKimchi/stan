import { describe, it, expect } from 'vitest';
import { filterAndSortEntries } from './filter';
import type { FeedEntry } from './types';

// provides a default image
const makeEntry = (
  overrides: Partial<FeedEntry> &
    Pick<FeedEntry, 'title' | 'programType' | 'releaseYear'>
): FeedEntry => ({
  ...overrides,
  images: overrides.images ?? {
    'Poster Art': { url: 'https://example.com/p.jpg' },
  },
});

describe('filterAndSortEntries', () => {
  it('filters by programType series', () => {
    const entries: FeedEntry[] = [
      makeEntry({ title: 'A', programType: 'series', releaseYear: 2015 }),
      makeEntry({ title: 'B', programType: 'movie', releaseYear: 2015 }),
    ];
    const result = filterAndSortEntries(entries, 'series');
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('A');
    expect(result[0].programType).toBe('series');
  });

  it('filters by programType movie', () => {
    const entries: FeedEntry[] = [
      makeEntry({ title: 'A', programType: 'series', releaseYear: 2015 }),
      makeEntry({ title: 'B', programType: 'movie', releaseYear: 2015 }),
    ];
    const result = filterAndSortEntries(entries, 'movie');
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('B');
    expect(result[0].programType).toBe('movie');
  });

  it('excludes entries with releaseYear < 2010', () => {
    const entries: FeedEntry[] = [
      makeEntry({ title: 'Old', programType: 'series', releaseYear: 2009 }),
      makeEntry({ title: 'New', programType: 'series', releaseYear: 2010 }),
    ];
    const result = filterAndSortEntries(entries, 'series');
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('New');
    expect(result[0].releaseYear).toBe(2010);
  });

  it('includes entries with releaseYear exactly 2010', () => {
    const entries: FeedEntry[] = [
      makeEntry({ title: 'Y2010', programType: 'series', releaseYear: 2010 }),
    ];
    const result = filterAndSortEntries(entries, 'series');
    expect(result).toHaveLength(1);
    expect(result[0].releaseYear).toBe(2010);
  });

  it('sorts by title ascending', () => {
    const entries: FeedEntry[] = [
      makeEntry({ title: 'Zebra', programType: 'series', releaseYear: 2012 }),
      makeEntry({ title: 'Alpha', programType: 'series', releaseYear: 2012 }),
      makeEntry({ title: 'Midi', programType: 'series', releaseYear: 2012 }),
    ];
    const result = filterAndSortEntries(entries, 'series');
    expect(result.map((e) => e.title)).toEqual(['Alpha', 'Midi', 'Zebra']);
  });

  it('returns at most 21 entries', () => {
    const entries: FeedEntry[] = Array.from({ length: 30 }, (_, i) =>
      makeEntry({
        title: `Series ${i}`,
        programType: 'series',
        releaseYear: 2010 + (i % 5),
      })
    );
    const result = filterAndSortEntries(entries, 'series');
    expect(result).toHaveLength(21);
  });

  it('returns empty array when no entries match', () => {
    const entries: FeedEntry[] = [
      makeEntry({ title: 'A', programType: 'movie', releaseYear: 2015 }),
    ];
    const result = filterAndSortEntries(entries, 'series');
    expect(result).toEqual([]);
  });

  it('returns empty array for empty input', () => {
    const result = filterAndSortEntries([], 'series');
    expect(result).toEqual([]);
  });
});
