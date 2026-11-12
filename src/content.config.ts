import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    excerpt: z.string(),
    cover: z.string().optional(),
    category: z.string().optional(), // NEW: e.g., "Networking", "IT Support"
    featured: z.boolean().default(false), // NEW: marks the hero post
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };