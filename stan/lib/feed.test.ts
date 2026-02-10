import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchFeed } from './feed';

describe('fetchFeed', () => {
  const validFeedJson = {
    total: 2,
    entries: [
      {
        title: 'Beep',
        programType: 'series',
        images: { 'Poster Art': { url: 'https://test.com/a.jpg' } },
        releaseYear: 2015,
      },
      {
        title: 'Bar',
        programType: 'movie',
        images: { 'Poster Art': { url: 'https://test.com/b.jpg' } },
        releaseYear: 2018,
      },
      {
        title: 'Foo',
        description: 'include description',
        programType: 'movie',
        images: {},
        releaseYear: 2011,
      },
      {
        title: 'doopety boop',
        description: 'include description',
        programType: 'movie',
        images: {},
        releaseYear: 2009,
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
      feedUrl: 'https://test.com/feed.json',
    });
    expect(entries).toHaveLength(4);
    expect(entries[0].title).toBe('Beep');
    expect(entries[1].title).toBe('Bar');
    expect(entries[2].title).toBe('Foo');
    expect(entries[3].title).toBe('doopety boop');
  });

  it('throws on non-ok response', async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    });

    await expect(
      fetchFeed({ feedUrl: 'https://test.com/feed.json' })
    ).rejects.toThrow(/Feed request failed: 500/);
  });

  it('throws on invalid JSON shape', async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          invalid: 'this is the wrong shape, should fail validation',
        }),
    });

    await expect(
      fetchFeed({ feedUrl: 'https://test.com/feed.json' })
    ).rejects.toThrow();
  });

  it('throws on network error', async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
      new Error('Network error')
    );

    await expect(
      fetchFeed({ feedUrl: 'https://test.com/feed.json' })
    ).rejects.toThrow('Network error');
  });
});
