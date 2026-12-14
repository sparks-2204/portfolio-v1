import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { site } from "./data/site";

/**
 * Blog posts live in `src/content/blog/`.
 *
 * Add a `.md` file there and it is picked up automatically at the next build:
 * a listing card on the homepage, an archive entry at `/blog`, and its own
 * page at `/blog/<file-name>`. No code changes are needed to publish.
 */
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z
    .object({
      title: z.string().trim().min(1),
      description: z.string().trim().min(1),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().trim().min(1).default(site.name),
      // Tags are optional. Accept an omitted key, a blank value, or a single
      // string so a minimal frontmatter block can never break a post.
      tags: z
        .preprocess(
          (value) => {
            if (value === undefined || value === null || value === "") return [];
            if (typeof value === "string") return [value];
            return value;
          },
          z.array(z.string().trim().min(1)),
        )
        .default([]),
    })
    .refine((data) => !data.updatedDate || data.updatedDate >= data.pubDate, {
      message: "updatedDate cannot be earlier than pubDate",
      path: ["updatedDate"],
    }),
});

export const collections = { blog };
