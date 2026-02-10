import { describe, it, expect } from 'vitest';
import { safeValidateFeedResponse } from './validation';

const validEntry = {
  title: 'Test Series',
  programType: 'series' as const,
  images: { 'Poster Art': { url: 'https://example.com/poster.jpg' } },
  releaseYear: 2015,
};

describe('safeValidateFeedResponse', () => {
  describe('valid data', () => {
    it('returns success for full entry with all fields', () => {
      const entry = {
        title: 'Full Entry',
        description: 'Optional description',
        programType: 'movie' as const,
        images: {
          'Poster Art': {
            url: 'https://example.com/poster.jpg',
            width: 680,
            height: 1000,
          },
        },
        releaseYear: 2020,
      };
      const data = { total: 1, entries: [entry] };
      const result = safeValidateFeedResponse(data);
      expect(result.success).toBe(true);
      if (result.success) expect(result.data).toEqual(data);
    });

    it('returns success for minimal entry (no description, empty images)', () => {
      const entry = {
        title: 'Minimal',
        programType: 'series' as const,
        images: {},
        releaseYear: 2010,
      };
      const data = { total: 1, entries: [entry] };
      const result = safeValidateFeedResponse(data);
      expect(result.success).toBe(true);
      if (result.success) expect(result.data).toEqual(data);
    });

    it('returns success for entry with Poster Art url only (no width/height)', () => {
      const entry = {
        title: 'Poster Only',
        programType: 'movie' as const,
        images: { 'Poster Art': { url: 'https://cdn.example.com/img.png' } },
        releaseYear: 2018,
      };
      const data = { total: 1, entries: [entry] };
      const result = safeValidateFeedResponse(data);
      expect(result.success).toBe(true);
      if (result.success) expect(result.data).toEqual(data);
    });

    it('returns success for empty feed (total 0, entries [])', () => {
      const data = { total: 0, entries: [] };
      const result = safeValidateFeedResponse(data);
      expect(result.success).toBe(true);
      if (result.success) expect(result.data).toEqual(data);
    });

    it('returns success for multiple valid entries', () => {
      const data = {
        total: 2,
        entries: [validEntry, { ...validEntry, title: 'Other', releaseYear: 2016 }],
      };
      const result = safeValidateFeedResponse(data);
      expect(result.success).toBe(true);
      if (result.success) expect(result.data.entries).toHaveLength(2);
    });
  });

  describe('invalid top-level (FeedResponse)', () => {
    it('returns error when total is missing', () => {
      const result = safeValidateFeedResponse({ entries: [validEntry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.includes('total'))).toBe(true);
      }
    });

    it('returns error when entries is missing', () => {
      const result = safeValidateFeedResponse({ total: 1 });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.includes('entries'))).toBe(true);
      }
    });

    it('returns error when both total and entries are missing', () => {
      const result = safeValidateFeedResponse({});
      expect(result.success).toBe(false);
      if (!result.success) expect(result.error).toBeDefined();
    });

    it('returns error when total is not a number', () => {
      const result = safeValidateFeedResponse({ total: '10', entries: [] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'total')).toBe(true);
      }
    });

    it('returns error when total is negative', () => {
      const result = safeValidateFeedResponse({ total: -1, entries: [] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'total')).toBe(true);
      }
    });

    it('returns error when entries is not an array', () => {
      const result = safeValidateFeedResponse({ total: 1, entries: 'not-array' });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries')).toBe(true);
      }
    });

    it('returns error for completely wrong shape (invalid key)', () => {
      const result = safeValidateFeedResponse({ invalid: 'data' });
      expect(result.success).toBe(false);
      if (!result.success) expect(result.error).toBeDefined();
    });
  });

  describe('invalid entry – missing or wrong attributes', () => {
    it('returns error when entry title is missing', () => {
      const entry = {
        programType: 'series' as const,
        images: {},
        releaseYear: 2015,
      };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries.0.title')).toBe(true);
      }
    });

    it('returns error when entry title is empty string', () => {
      const entry = { ...validEntry, title: '' };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries.0.title')).toBe(true);
      }
    });

    it('returns error when entry programType is missing', () => {
      const entry = {
        title: 'No Type',
        images: {},
        releaseYear: 2015,
      };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries.0.programType')).toBe(
          true
        );
      }
    });

    it('returns error when entry programType is invalid', () => {
      const entry = {
        title: 'Bad Type',
        programType: 'documentary',
        images: {},
        releaseYear: 2015,
      };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries.0.programType')).toBe(
          true
        );
      }
    });

    it('returns error when entry releaseYear is missing', () => {
      const entry = {
        title: 'No Year',
        programType: 'series' as const,
        images: {},
      };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries.0.releaseYear')).toBe(
          true
        );
      }
    });

    it('returns error when entry releaseYear is not a number', () => {
      const entry = { ...validEntry, releaseYear: '2015' };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries.0.releaseYear')).toBe(
          true
        );
      }
    });

    it('returns error when entry releaseYear is not an integer', () => {
      const entry = { ...validEntry, releaseYear: 2015.5 };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries.0.releaseYear')).toBe(
          true
        );
      }
    });

    it('returns error when entry images is missing', () => {
      const entry = {
        title: 'No Images',
        programType: 'movie' as const,
        releaseYear: 2020,
      };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries.0.images')).toBe(true);
      }
    });

    it('returns error when entry images is not an object', () => {
      const entry = { ...validEntry, images: 'https://poster.jpg' };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries.0.images')).toBe(true);
      }
    });

    it('returns error when Poster Art url is not a valid URL', () => {
      const entry = {
        ...validEntry,
        images: { 'Poster Art': { url: 'not-a-url' } },
      };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        const hasUrlIssue = result.error.issues.some(
          (i) => i.path.join('.') === "entries.0.images.Poster Art.url"
        );
        expect(hasUrlIssue).toBe(true);
      }
    });

    it('returns error when description is wrong type (number)', () => {
      const entry = { ...validEntry, description: 123 };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries.0.description')).toBe(
          true
        );
      }
    });
  });

  describe('invalid entry – multiple missing attributes', () => {
    it('returns error when entry is missing title and programType', () => {
      const entry = { images: {}, releaseYear: 2015 };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        const paths = result.error.issues.map((i) => i.path.join('.'));
        expect(paths).toContain('entries.0.title');
        expect(paths).toContain('entries.0.programType');
      }
    });

    it('returns error when entry is missing title, programType, and releaseYear', () => {
      const entry = { images: {} };
      const result = safeValidateFeedResponse({ total: 1, entries: [entry] });
      expect(result.success).toBe(false);
      if (!result.success) {
        const paths = result.error.issues.map((i) => i.path.join('.'));
        expect(paths).toContain('entries.0.title');
        expect(paths).toContain('entries.0.programType');
        expect(paths).toContain('entries.0.releaseYear');
      }
    });

    it('returns error when first entry is valid but second has missing title', () => {
      const entries = [
        validEntry,
        { programType: 'movie' as const, images: {}, releaseYear: 2020 },
      ];
      const result = safeValidateFeedResponse({ total: 2, entries });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.join('.') === 'entries.1.title')).toBe(true);
      }
    });

    it('returns error when first entry has invalid programType and second has missing releaseYear', () => {
      const entries = [
        { title: 'A', programType: 'other', images: {}, releaseYear: 2015 },
        { title: 'B', programType: 'series' as const, images: {} },
      ];
      const result = safeValidateFeedResponse({ total: 2, entries });
      expect(result.success).toBe(false);
      if (!result.success) {
        const paths = result.error.issues.map((i) => i.path.join('.'));
        expect(paths.some((p) => p === 'entries.0.programType')).toBe(true);
        expect(paths.some((p) => p === 'entries.1.releaseYear')).toBe(true);
      }
    });
  });
});
