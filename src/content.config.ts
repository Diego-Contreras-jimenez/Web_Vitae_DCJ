import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const optionalUrl = z
  .union([z.url(), z.literal('')])
  .optional()
  .transform((val) => (val ? val : undefined));

const releaseSchema = z.object({
  version: z.string(),
  date: z.string(),
  notes: z.string(),
  downloadUrl: optionalUrl,
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    translationKey: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.union([z.number(), z.string()]),
    role: z.string(),
    status: z.enum(['in-development', 'active', 'completed', 'archived']).default('active'),
    currentVersion: z.string().optional(),
    stack: z.array(z.string()).default([]),
    repoUrl: optionalUrl,
    releasesUrl: optionalUrl,
    demoUrl: optionalUrl,
    releases: z.array(releaseSchema).default([]),
    featured: z.boolean().default(false),
    translationKey: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects };
