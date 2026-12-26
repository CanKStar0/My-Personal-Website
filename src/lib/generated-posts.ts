import { z } from "zod";
import rawGeneratedPosts from "@/data/generated-posts.json";
import type { BlogPost } from "@/lib/blog";

const CodeSnippetSchema = z.object({
  language: z.string().min(1),
  code: z.string().min(1),
  filename: z.string().optional(),
});

const ComparisonTableSchema = z.object({
  caption: z.string().optional(),
  headers: z.array(z.string().min(1)).min(2),
  rows: z.array(z.array(z.string())).min(1),
});

const BlogSectionSchema = z.object({
  title: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).min(1),
  items: z.array(z.string().min(1)).optional(),
  comparisonTable: ComparisonTableSchema.optional(),
  codeSnippet: CodeSnippetSchema.optional(),
  callout: z
    .object({
      type: z.enum(["tip", "info", "warning"]).optional(),
      title: z.string().optional(),
      text: z.string().min(1),
    })
    .optional(),
});

const BlogPostSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(10).max(120),
  description: z.string().min(30).max(240),
  publishedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}(?:T.+)?$/)
    .transform((val) => val.slice(0, 10)),
  modifiedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}(?:T.+)?$/)
    .transform((val) => val.slice(0, 10)),
  category: z.string().min(2),
  readingTime: z.string().min(2),
  serviceHref: z.string().startsWith("/"),
  serviceAnchor: z.string().min(5),
  keywords: z.array(z.string().min(2)).optional(),
  directAnswer: z.string().min(30).optional(),
  keyTakeaways: z.array(z.string().min(10)).optional(),
  sourcesCited: z
    .array(
      z.union([
        z
          .object({
            name: z.string().min(2),
            url: z.string().url(),
            description: z.string().optional(),
          }),
        z.string().min(2).transform((raw) => {
          const urlMatch = raw.match(/https?:\/\/[^\s)]+/i);
          return {
            name: raw,
            url: urlMatch ? urlMatch[0] : "https://canpolatkaya.com",
          };
        }),
      ]),
    )
    .optional(),
  sections: z.array(BlogSectionSchema).min(2),
  faqs: z
    .array(
      z.object({
        question: z.string().min(10),
        answer: z.string().min(20),
      }),
    )
    .optional(),
});

const BilingualGeneratedEntrySchema = z.object({
  tr: BlogPostSchema,
  en: BlogPostSchema,
});

export function parseBilingualPostsArray(
  raw: unknown,
  label = "generated-posts",
): Array<{ tr: BlogPost; en: BlogPost }> {
  if (!Array.isArray(raw)) {
    console.error(`[${label}] JSON root is not an array`);
    return [];
  }
  const validEntries: Array<{ tr: BlogPost; en: BlogPost }> = [];
  for (let i = 0; i < raw.length; i++) {
    const parsed = BilingualGeneratedEntrySchema.safeParse(raw[i]);
    if (parsed.success) {
      validEntries.push(parsed.data);
    } else {
      console.error(`[${label}] Entry #${i} skipped:`, parsed.error.flatten());
    }
  }
  return validEntries;
}

const validatedEntries = parseBilingualPostsArray(rawGeneratedPosts, "generated-posts");

export const generatedPostsTr: BlogPost[] = validatedEntries.map((entry) => entry.tr);
export const generatedPostsEn: BlogPost[] = validatedEntries.map((entry) => entry.en);
export const generatedSlugPairs: [string, string][] = validatedEntries.map((entry) => [
  entry.tr.slug,
  entry.en.slug,
]);
