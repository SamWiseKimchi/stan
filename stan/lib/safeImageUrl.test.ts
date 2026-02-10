import { describe, it, expect } from 'vitest';
import { safeImageUrl } from './safeImageUrl';

describe('safeImageUrl', () => {
  it('returns https URL as-is', () => {
    const url = 'https://example.com/poster.jpg';
    expect(safeImageUrl(url)).toBe(url);
  });

  it('returns relative path as-is', () => {
    const url = '/assets/placeholder.png';
    expect(safeImageUrl(url)).toBe(url);
  });

  it('returns null for http URL', () => {
    expect(safeImageUrl('http://example.com/poster.jpg')).toBeNull();
  });

  it('returns null for javascript: URL', () => {
    expect(safeImageUrl('javascript:alert(1)')).toBeNull();
  });

  it('returns null for data: URL', () => {
    expect(safeImageUrl('data:text/html,<script>')).toBeNull();
  });

  it('returns null for null or undefined', () => {
    expect(safeImageUrl(null)).toBeNull();
    expect(safeImageUrl(undefined)).toBeNull();
  });

  it('returns null for empty string', () => {
    expect(safeImageUrl('')).toBeNull();
    expect(safeImageUrl('   ')).toBeNull();
  });

  it('returns trimmed https URL', () => {
    expect(safeImageUrl('  https://cdn.example.com/img.png  ')).toBe(
      'https://cdn.example.com/img.png'
    );
  });
});
