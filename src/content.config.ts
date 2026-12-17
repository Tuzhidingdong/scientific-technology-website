import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const guides = defineCollection({
  loader: glob({ base: "./src/content/guides", pattern: "**/*.md" }),
  schema: z.object({
    routeSlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().min(12),
    description: z.string().min(40).max(180),
    category: z.enum(["computational", "manuscript"]),
    categoryLabel: z.string().optional(),
    lang: z.enum(["en", "zh"]),
    publishedAt: z.string(),
    updatedAt: z.string().optional(),
    readingMinutes: z.number().int().positive().optional(),
    status: z.enum(["published", "draft"]).default("published"),
    readingTime: z.string().optional(),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    sources: z.array(z.object({
      label: z.string(),
      url: z.string().url(),
    })).default([]),
    related: z.array(z.string()).default([]),
    faqs: z.array(z.object({
      question: z.string().min(8),
      answer: z.string().min(20),
    })).default([]),
  }),
});

export const collections = { guides };
