import { z } from 'zod';

/**
 * title is a non-empty string
 * programType is 'series' or 'movie'
 * releaseYear is a number (e.g. 1900–2100)
 * images?.['Poster Art']?.url is a string (optional but validated when present)
 */

/** Poster Art image schema */
const posterArtSchema = z.object({
  url: z.string().url(),
  width: z.number().optional(),
  height: z.number().optional(),
});

export type PosterArt = z.infer<typeof posterArtSchema>;

/** Images object schema */
const imagesSchema = z.object({
  'Poster Art': posterArtSchema.optional(),
});

export type Images = z.infer<typeof imagesSchema>;

export const programTypeSchema = z.enum(['series', 'movie']);

export type ProgramType = z.infer<typeof programTypeSchema>;

/** Feed entry schema */
export const feedEntrySchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  programType: programTypeSchema,
  images: imagesSchema,
  releaseYear: z.number().int(),
});

export type FeedEntry = z.infer<typeof feedEntrySchema>;

/** Full feed response schema */
export const feedResponseSchema = z.object({
  total: z.number().int().nonnegative(),
  entries: z.array(feedEntrySchema),
});

export type FeedResponse = z.infer<typeof feedResponseSchema>;
