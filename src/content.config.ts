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

/**
 * A string with one emphasised fragment, set in italic: a headline, a
 * heading or a learning. `em` must occur inside `text`, so a typo fails the
 * build instead of losing the italic silently.
 */
const emphasised = z
	.object({
		text: z.string(),
		em: z.string().optional(),
	})
	.refine((value) => value.em === undefined || value.text.includes(value.em), {
		message: '`em` must occur inside `text`',
	});

/*
 * A project page has a fixed anatomy (D-045). Both depths share the title
 * block, the facts row and the close; a full-depth project adds figures,
 * decisions and where it stands, all from frontmatter, and has no body
 * (enforced in src/pages/work/[slug].astro). A brief project renders its
 * body as short prose between the facts and the close.
 *
 * The cover is Fig. 1; `figures` are numbered from Fig. 2.
 */
const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: ({ image }) => {
		const shared = {
			title: z.string(),
			/** Search results and link previews. */
			summary: z.string().max(160),
			/** The title that states the result. */
			headline: emphasised,
			lead: z.string(),
			role: z.string(),
			period: z.object({
				start: z.coerce.date(),
				end: z.coerce.date().optional(),
			}),
			status: z.string(),
			/** Display names, shown as "Built with". */
			tech: z.array(z.string()).min(1),
			featured: z.boolean(),
			order: z.number(),
			links: z.object({
				live: z.url().optional(),
				repo: z.url().optional(),
				doc: z.url().optional(),
			}),
			cover: image(),
			coverAlt: z.string(),
			coverCaption: z.string(),
			/**
			 * A drawn mark on the cover (D-053): a loop around `box` and, where
			 * there is room, a leader along the empty row at `leaderY` to a
			 * label. Source-image pixels; the image itself is never edited.
			 */
			coverMark: z
				.object({
					box: z.tuple([z.number(), z.number(), z.number(), z.number()]),
					leaderY: z.number(),
					label: z.string(),
				})
				.optional(),
			ogImage: z.string().optional(),
			draft: z.boolean(),
			updated: z.coerce.date().optional(),
		};

		const brief = z.object({ ...shared, depth: z.literal('brief') });

		const full = z.object({
			...shared,
			depth: z.literal('full'),
			figures: z
				.array(
					z.object({
						image: image(),
						alt: z.string(),
						caption: z.string(),
						/** The margin note beside the figures. */
						note: z.string(),
						/**
						 * What the note points at (D-053): [x1, y1, x2, y2] in
						 * source-image pixels. An arrow runs from the note to
						 * the left of this box. First figure only, the one whose
						 * note sits level with it.
						 */
						pointer: z.tuple([z.number(), z.number(), z.number(), z.number()]).optional(),
					}),
				)
				.min(1),
			decisions: z
				.array(
					z.object({
						title: z.string(),
						reason: z.string(),
						/** Figure numbers this decision can be seen in. */
						figures: z.array(z.number().int().positive()).optional(),
						ruledOut: z.object({
							label: z.string(),
							alternative: z.string(),
						}),
					}),
				)
				.min(1),
			standing: z.object({
				/** When the figures were measured (D-041). */
				measured: z.coerce.date(),
				figures: z.array(z.object({ label: z.string(), value: z.string() })).min(1),
				built: z.string(),
				learning: emphasised,
				next: z.string(),
			}),
		});

		return z.discriminatedUnion('depth', [brief, full]).superRefine((project, ctx) => {
			if (project.depth !== 'full') return;
			/* The cover is Fig. 1, so the last figure is Fig. figures.length + 1. */
			const last = project.figures.length + 1;
			project.figures.forEach((figure, index) => {
				if (index > 0 && figure.pointer) {
					ctx.addIssue({
						code: 'custom',
						path: ['figures', index, 'pointer'],
						message: 'Only the first figure can carry a pointer',
					});
				}
			});
			project.decisions.forEach((decision, index) => {
				for (const n of decision.figures ?? []) {
					if (n > last) {
						ctx.addIssue({
							code: 'custom',
							path: ['decisions', index, 'figures'],
							message: `Fig. ${n} does not exist; the last figure is Fig. ${last}`,
						});
					}
				}
			});
		});
	},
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
