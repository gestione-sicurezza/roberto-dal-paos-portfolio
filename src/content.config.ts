import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    excerpt: z.string().max(150),
    category: z.enum(["Normative", "Formazione", "Scadenze", "Piani Finanziati"]),
    image: z.string().optional(),
  }),
});

const servizi = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/servizi" }),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    image: z.string().optional(),
    description: z.string(),
    order: z.number(),
  }),
});

export const collections = { blog, servizi };
