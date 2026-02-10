import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchFeed } from './feed';

describe('fetchFeed', () => {
  const validFeedJson = {
    total: 2,
    entries: [
      {
        title: 'Show',
        programType: 'series',
        images: { 'Poster Art': { url: 'https://example.com/a.jpg' } },
        releaseYear: 2015,
      },
      {
        title: 'Film',
        programType: 'movie',
        images: { 'Poster Art': { url: 'https://example.com/b.jpg' } },
        releaseYear: 2018,
      },
    ],
  };

  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns validated entries on success', async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(validFeedJson),
    });

    const entries = await fetchFeed({
      feedUrl: 'https://example.com/feed.json',
    });
    expect(entries).toHaveLength(2);
    expect(entries[0].title).toBe('Show');
    expect(entries[1].title).toBe('Film');
  });

  it('throws on non-ok response', async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    });

    await expect(
      fetchFeed({ feedUrl: 'https://example.com/feed.json' })
    ).rejects.toThrow(/Feed request failed: 500/);
  });

  it('throws on invalid JSON shape', async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ invalid: 'shape' }),
    });

    await expect(
      fetchFeed({ feedUrl: 'https://example.com/feed.json' })
    ).rejects.toThrow();
  });

  it('throws on network error', async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
      new Error('Network error')
    );

    await expect(
      fetchFeed({ feedUrl: 'https://example.com/feed.json' })
    ).rejects.toThrow('Network error');
  });
});
