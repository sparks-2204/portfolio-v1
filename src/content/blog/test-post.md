---
title: "Test Post"
description: "Sample test post"
pubDate: 2026-12-14
updatedDate: 2026-12-15
author: "Sai Puneeth Balaji"
tags:
  - test
---
<!-- 
Astro is a web framework for building fast, content-focused websites. It ships
almost no JavaScript by default, which makes it a natural fit for portfolios,
documentation, and blogs like this one.

## Why Astro

The core idea is simple: render as much as possible ahead of time, then add
interactivity only where it earns its cost.

- **Static by default.** Pages are generated at build time.
- **Markdown-first.** Content lives in files, not in a database.
- **Bring your own UI.** Astro works with React, Svelte, Vue, and plain HTML.

That last point matters. You can start with an `.astro` file and reach for a
component library later without rebuilding the project around it.

## Your first page

An Astro component looks like HTML with a short script at the top. Anything
between the fences runs on the server at build time:

```astro
---
const site = "my portfolio";
const links = ["work", "about", "contact"];
---

<h1>Hello from {site}</h1>
<ul>
  {links.map((link) => <li>{link}</li>)}
</ul>
```

Save that as `src/pages/index.astro` and the dev server picks it up
immediately. There is no separate router to configure.

> Files become routes. A page at `src/pages/blog/index.astro` is served at
> `/blog`, and a dynamic route like `[...slug].astro` can generate one page
> from every Markdown file.

## Content collections

For a blog, the important part is the content layer. A collection gives your
Markdown files a schema, so a missing title or a malformed date fails the build
instead of appearing broken on the site.

```ts
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
  }),
});
```

Once that is in place, adding a post means adding a file. The listing, the
archive, and the post page are all generated from the same data.

## Where to go next

1. Add a layout so every page shares the same header and footer.
2. Move repeated copy into a small data file.
3. Set up syntax highlighting and a few typographic styles for prose.

None of these steps are mandatory. Astro is happiest when the site stays as
small as the problem you are solving.

Happy building. -->


This is a sample blog post. Hello world, from me to everyone. 

I am gonna end this post with one of the quotes that I like, it is from the series ***Omniscient Reader's Viewpoint***

# May the Story bless you.