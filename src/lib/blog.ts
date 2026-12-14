import { getCollection, type CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Format a collection date the same way everywhere on the site. */
export const formatPostDate = (date: Date) => dateFormatter.format(date);

/** Newest posts first. */
export const getBlogPosts = async () =>
  (await getCollection("blog")).sort(
    (a, b) =>
      b.data.pubDate.valueOf() - a.data.pubDate.valueOf() ||
      a.data.title.localeCompare(b.data.title),
  );

/** A rough reading time based on 200 words per minute. */
export const getReadingTime = (body = "") => {
  const words = body.trim().split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.round(words / 200));
};
