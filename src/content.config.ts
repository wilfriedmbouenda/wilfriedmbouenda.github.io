import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog: content/blog/<slug>/index.md (or .mdx). The folder name is the stable URL slug.
const blog = defineCollection({
  loader: glob({
    pattern: '*/index.{md,mdx}',
    base: './content/blog',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().default('Wilfried Mbouenda'),
      category: z.string(),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      draft: z.boolean().default(true), // safe default: new posts stay private
      cover: image().optional(),
      coverAlt: z.string().optional(),
      note: z.string().optional(),
      featuredIn: z.array(z.object({ name: z.string(), issue: z.string().optional(), url: z.string().url().optional() })).default([]),
      origin: z.object({
        platform: z.string(),
        url: z.string().url(),
        publication: z.string().optional(),
        relation: z.enum(['first','also']).default('first'),
      }).optional(),
    }),
});

// Experience: one file per role. Dates are free text so "[Start]" placeholders are possible.
const experience = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/experience' }),
  schema: ({ image }) => z.object({
    employer: z.string(),
    logo: image().optional(), // company logo, shown small in grey; drop the file in content/experience/logos/
    industry: z.string().optional(), // groups roles on the Experience page
    role: z.string(),
    start: z.string().optional(),
    end: z.string().optional(), // leave empty for the current role
    current: z.boolean().default(false),
    location: z.string().optional(),
    technologies: z.array(z.string()).default([]),
    lesson: z.string().optional(),
    order: z.number(), // 1 = most recent
    placeholder: z.boolean().default(false),
  }),
});

// Speaking: one file per engagement. Only real engagements; nothing is invented.
const speaking = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/speaking' }),
  schema: ({ image }) => z.object({
    event: z.string(),
    logo: image().optional(), // conference logo, shown small in grey next to the event name
    title: z.string().optional(),
    date: z.string().optional(),
    location: z.string().optional(),
    slides: z.string().url().optional(),
    video: z.string().url().optional(),
    abstract: z.string().optional(), // two or three sentences about the talk
    format: z.enum(['talk', 'workshop']).default('talk'), // shown as a small tag next to the event
    featured: z.boolean().default(false), // the one talk shown in the hero
  }),
});

export const collections = { blog, experience, speaking };
