import { z } from 'zod';
import { FeedResponse, feedResponseSchema } from './types';

/**
 * Safe validation - returns a result object instead of throwing.
 * Used for gracefully handling errors without throwing
 */
export function safeValidateFeedResponse(
  data: unknown
):
  | { success: true; data: FeedResponse }
  | { success: false; error: z.ZodError } {
  const result = feedResponseSchema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }
  return { success: false, error: result.error };
}
