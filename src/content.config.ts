import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const optionalUrl = z
  .union([z.url(), z.literal(''), z.null()])
  .optional()
  .transform((val) => (val ? val : undefined));

const optionalDate = z
  .union([z.literal(''), z.null(), z.coerce.date()])
  .optional()
  .transform((val) => (val instanceof Date ? val : undefined));

const optionalString = z
  .union([z.string(), z.null()])
  .optional()
  .transform((val) => {
    const trimmed = val?.trim();
    return trimmed ? trimmed : undefined;
  });

const stringList = z
  .union([z.array(z.string()), z.null()])
  .optional()
  .transform((val) => val ?? []);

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
    updatedDate: optionalDate,
    tags: stringList,
    translationKey: optionalString,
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
    currentVersion: optionalString,
    stack: stringList,
    repoUrl: optionalUrl,
    releasesUrl: optionalUrl,
    demoUrl: optionalUrl,
    releases: z
      .union([z.array(releaseSchema), z.null()])
      .optional()
      .transform((val) => val ?? []),
    featured: z.boolean().default(false),
    translationKey: optionalString,
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects };
