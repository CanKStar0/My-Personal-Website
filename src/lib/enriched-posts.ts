import rawEnrichedPosts from "@/data/enriched-posts.json";
import type { BlogPost } from "@/lib/blog";
import { parseBilingualPostsArray } from "@/lib/generated-posts";

const validatedEnriched = parseBilingualPostsArray(rawEnrichedPosts, "enriched-posts");

export const enrichedPostsBySlugTr: Record<string, BlogPost> = Object.fromEntries(
  validatedEnriched.map((entry) => [entry.tr.slug, entry.tr]),
);

export const enrichedPostsBySlugEn: Record<string, BlogPost> = Object.fromEntries(
  validatedEnriched.map((entry) => [entry.en.slug, entry.en]),
);
