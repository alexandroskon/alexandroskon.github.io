import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

// ─── Projects ──────────────────────────────────────────────────────────────

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    /** Card image (projects list) — also the top image when there are no slides. */
    img: z.string().optional(),
    /** Set to false to use `img` only as the projects-list thumbnail, not at the top of the page. */
    img_on_page: z.boolean().optional(),
    /** Project status, shown as a badge on the card and next to the page title. */
    status: z.enum(['ongoing', 'planned', 'paused', 'completed']).optional(),
    /** Optional custom text for the status badge (default: 'In development', 'Planned', …). */
    status_label: z.string().optional(),
    /** File names (without .mdx) of the projects this one builds on — draws the lineage chart. */
    builds_on: z.array(z.string()).optional(),
    /** Shorter label for the lineage chart (default: the title). */
    short_title: z.string().optional(),
    /** Images for a slider at the top of the project page (replaces the single top image). */
    slides: z
      .array(z.object({ src: z.string(), caption: z.string().optional(), alt: z.string().optional() }))
      .optional(),
    /** Slider shape, e.g. '16/9' (default), '4/3', '3/2'. */
    slides_aspect: z.string().optional(),
    /** 'cover' (fill the frame, default) or 'contain' (show whole image — good for figures). */
    slides_fit: z.enum(['cover', 'contain']).optional(),
    /** Advance the slider automatically every N seconds. */
    slides_autoplay: z.number().optional(),
    /** Alt text for image. */
    img_alt: z.string().optional(),
    /** External URL (e.g. GitHub repo). */
    url: z.string().url().optional(),
    /** GitHub repo in format owner/repo — auto-links to repo. */
    github: z.string().optional(),
    /** GitHub repo path (owner/repo) for fetching live star count. */
    github_stars: z.string().optional(),
    /** Sort order (lower = shown first). */
    importance: z.number().optional().default(999),
    /** Badge label shown on card (e.g. 'open source'). */
    category: z.string().optional(),
    /** Show redirect to external url instead of project page. */
    redirect: z.string().url().optional(),
    /** Hide from the projects list, search and sitemap (the page still works by its URL). */
    hidden: z.boolean().optional().default(false),
    /** Citation keys from papers.bib to show as References at the bottom of the project page. */
    related_publications: z.array(z.string()).optional(),
  }),
});

// ─── Announcements ─────────────────────────────────────────────────────────

const announcements = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/announcements' }),
  schema: z.object({
    date: z.coerce.date(),
    /** Pin this announcement to the top. */
    pinned: z.boolean().optional().default(false),
    /** Hide from the announcements list. */
    hidden: z.boolean().optional().default(false),
  }),
});

export const collections = { projects, announcements };
