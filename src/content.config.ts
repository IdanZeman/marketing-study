import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/lessons' }),
  schema: z.object({
    lesson: z.number(),
    title: z.string(),
    short: z.string().optional(),        // short label for nav / cards
    duration: z.string().optional(),
    deck: z.string().optional(),
    tags: z.array(z.string()).default([]),
    // one-line "what you'll learn"
    goal: z.string().optional(),
  }),
});

export const collections = { lessons };
