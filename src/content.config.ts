import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    summary: z.string(),
    icon: z.string().default("lucide:wrench"),
    order: z.number().default(100),
    startingPrice: z.string().optional(),
    bullets: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/testimonials" }),
  schema: z.object({
    name: z.string(),
    location: z.string().optional(),
    rating: z.number().min(1).max(5).default(5),
    quote: z.string(),
    project: z.string().optional(),
  }),
});

export const collections = { services, testimonials };
