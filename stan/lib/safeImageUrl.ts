/**
 * Returns the URL only if it is safe to use as an image src (https or relative path).
 * Prevents javascript:, data:, http: (mixed content), and other schemes.
 * @returns The URL if safe, otherwise null (caller should use a placeholder).
 */
export function safeImageUrl(url: string | null | undefined): string | null {
  if (url == null || typeof url !== 'string' || url.trim() === '') {
    return null;
  }
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return trimmed;
    }
  } catch {
    return null;
  }
  return null;
}
