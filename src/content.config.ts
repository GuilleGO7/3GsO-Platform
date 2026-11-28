/**
 * Content collections and their schemas (docs/08_Project_Structure.md).
 *
 * Invalid content fails the build. That is the quality gate D-004 relies on:
 * a missing alt text or an over-long summary is a build error, not an audit
 * finding.
 *
 * Astro 7 requires an explicit loader per collection (D-031). A collection
 * whose directory is empty or absent builds with a warning, not an error
 * (measured 2026-11-28), so `thinking/` and `journey/` are created with their
 * first entry rather than in advance (D-021).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string().max(160),
			role: z.string(),
			period: z.object({
				start: z.coerce.date(),
				end: z.coerce.date().optional(),
			}),
			depth: z.enum(['brief', 'full']),
			featured: z.boolean(),
			order: z.number(),
			tech: z.array(z.string()),
			links: z.object({
				live: z.url().optional(),
				repo: z.url().optional(),
				doc: z.url().optional(),
			}),
			cover: image(),
			coverAlt: z.string(),
			ogImage: z.string().optional(),
			draft: z.boolean(),
			updated: z.coerce.date().optional(),
		}),
});

const thinking = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/thinking' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		publishDate: z.coerce.date(),
		updated: z.coerce.date().optional(),
		tags: z.array(z.string()),
		draft: z.boolean(),
	}),
});

const journey = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/journey' }),
	schema: z.object({
		title: z.string(),
		kind: z.enum(['education', 'experience', 'project', 'milestone', 'turning-point']),
		organization: z.string().optional(),
		start: z.coerce.date(),
		end: z.coerce.date().optional(),
		summary: z.string(),
		order: z.number(),
		/** Project slugs: the filenames in src/content/projects/. */
		relatedProjects: z.array(z.string()),
	}),
});

export const collections = { projects, thinking, journey };
