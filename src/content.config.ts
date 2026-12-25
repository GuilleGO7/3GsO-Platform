/**
 * Content collections and their schemas (docs/08_Project_Structure.md).
 *
 * Invalid content fails the build. That is the quality gate D-004 relies on:
 * a missing alt text or an over-long summary is a build error, not an audit
 * finding.
 *
 * Astro 7 requires an explicit loader per collection (D-031). A collection
 * whose directory is empty or absent builds with a warning, not an error
 * (measured 2026-11-28), so `thinking/` is created with its first entry
 * rather than in advance (D-021).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { stageDrawings } from './lib/journey';

/**
 * A value in each language (D-062). Every text is one, so an entry without
 * its Spanish fails here. A plain string is a fact or a product's name, the
 * same in both: a new field with words in it must be typed as a pair.
 */
const pair = <T extends z.ZodType>(one: T) => z.strictObject({ en: one, es: one });
const text = pair(z.string().min(1));

/**
 * A string with one emphasised fragment, set in italic: a headline, a
 * heading or a learning. `em` must occur inside `text`, in each language, so
 * a typo fails the build instead of losing the italic silently.
 */
const emphasised = pair(
	z
		.object({
			text: z.string().min(1),
			em: z.string().optional(),
		})
		.refine((value) => value.em === undefined || value.text.includes(value.em), {
			message: '`em` must occur inside `text`',
		}),
);

/** [x1, y1, x2, y2] in source-image pixels. */
const box = z.tuple([z.number(), z.number(), z.number(), z.number()]);

/*
 * A project page has a fixed anatomy (D-045). Both depths share the title
 * block, with the facts, and the close; a full-depth project adds the rules
 * it keeps, decisions, optionally three screens in use, and where it stands,
 * all from frontmatter. No project has a body, since it would be in one
 * language only (D-062, enforced in src/pages/work/[slug].astro). In the place of its
 * cover a brief project may open with a playable test, and then say where it
 * stands (D-058).
 *
 * The cover is Fig. 1; each rule's figure is numbered from Fig. 2, and the
 * screens in use follow the last rule's.
 */
const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: ({ image }) => {
		const shared = {
			/** The product's name. */
			title: z.string(),
			/** Search results and link previews. */
			summary: pair(z.string().min(1).max(160)),
			/** The title that states the result. */
			headline: emphasised,
			lead: text,
			role: text,
			period: z.object({
				start: z.coerce.date(),
				end: z.coerce.date().optional(),
			}),
			status: text,
			/** Display names, shown as "Built with". */
			tech: z.array(z.string()).min(1),
			featured: z.boolean(),
			order: z.number(),
			links: z.object({
				live: z.url().optional(),
				repo: z.url().optional(),
				doc: z.url().optional(),
			}),
			/** The product's own icon, beside its name on /journey and /work. */
			icon: image().optional(),
			/** On /work: the drawing over its name, and the line under its headline. */
			drawing: z.enum(stageDrawings).optional(),
			note: text,
			/**
			 * A drawn mark on the cover (D-053): a loop around `box` and, where
			 * there is room, a leader along the empty row at `leaderY` to a
			 * label. Source-image pixels; the image itself is never edited.
			 */
			coverMark: z
				.object({
					box: z.tuple([z.number(), z.number(), z.number(), z.number()]),
					leaderY: z.number(),
					label: text,
				})
				.optional(),
			/** Social preview, root-relative: a 1200 × 630 PNG that shows the title (D-059). */
			ogImage: z.string().optional(),
			draft: z.boolean(),
			updated: z.coerce.date().optional(),
		};

		const cover = {
			cover: image(),
			coverAlt: text,
			coverCaption: text,
		};
		const figures = z.array(z.object({ label: text, value: z.string() })).min(1);
		const titled = z.object({ title: text, text });

		const brief = z.object({
			...shared,
			depth: z.literal('brief'),
			cover: cover.cover.optional(),
			coverAlt: cover.coverAlt.optional(),
			coverCaption: cover.coverCaption.optional(),
			/** A usability test the visitor takes, instead of a cover (D-058). */
			test: z
				.object({
					/** Whose three screens: each set is a component of its own. */
					screens: z.enum(['unitogether']),
					heading: emphasised,
					lead: text,
					/** Under each screen, in order. */
					tasks: z.array(titled).length(3),
					/** What the test showed, each beside its drawing. */
					findings: z.object({
						heading: emphasised,
						lead: text,
						items: z
							.array(titled.extend({ drawing: z.enum(['large-type', 'broken-page']) }))
							.length(2),
					}),
				})
				.optional(),
			standing: z
				.object({
					/** When the figures were measured (D-041). */
					measured: z.coerce.date(),
					figures,
					halves: z.array(titled).length(2),
				})
				.optional(),
		});

		const full = z.object({
			...shared,
			...cover,
			depth: z.literal('full'),
			/** The lead under "The rules it keeps" (D-045, amended 2026-12-14). */
			rulesLead: text,
			/**
			 * The rules the product keeps, each beside the screen that shows
			 * it. Rendered "Rule n · Fig. n + 1 — label", numbered by position.
			 */
			rules: z
				.array(
					z.object({
						/** The screen's name, after the rule and figure numbers. */
						label: text,
						/** The rule itself, the item heading. */
						rule: text,
						/** Why, and where it can be seen on screen. */
						why: text,
						image: image(),
						alt: text,
						caption: text,
						/** The margin note beside the phone, joined to the ring. */
						note: text,
						/**
						 * A chalk ring around `box` (D-053); from --bp-lg a line
						 * along the empty row at `leaderY` joins it to the note.
						 */
						ring: z.object({ box, leaderY: z.number() }),
						/** A short chalk line under `box`. */
						underline: box.optional(),
						/**
						 * A chalk drawing in the gap beside the phone, from --bp-lg
						 * (D-045, amended 2026-12-15), and the label under it. Both
						 * are decorative: the rule's text already says it.
						 */
						drawing: z
							.object({ kind: z.enum(['podium', 'camera']), label: text })
							.optional(),
					}),
				)
				.min(1),
			decisions: z
				.array(
					z.object({
						title: text,
						reason: text,
						/** Figure numbers this decision can be seen in. */
						figures: z.array(z.number().int().positive()).optional(),
						ruledOut: z.object({
							label: text,
							alternative: text,
						}),
					}),
				)
				.min(1),
			/**
			 * Three screens of the product in use, between the decisions and
			 * where it stands (D-045, amended 2026-12-21). Their figures are
			 * numbered after the rules'.
			 */
			inUse: z
				.object({
					heading: emphasised,
					screens: z
						.array(
							z.object({
								/** The screen's name, after the figure number. */
								label: text,
								title: text,
								text,
								image: image(),
								alt: text,
							}),
						)
						.length(3),
				})
				.optional(),
			standing: z.object({
				/** When the figures were measured (D-041). */
				measured: z.coerce.date(),
				figures,
				built: text,
				learning: emphasised,
				next: text,
			}),
		});

		return z.discriminatedUnion('depth', [brief, full]).superRefine((project, ctx) => {
			if (project.depth === 'brief') {
				/* One opening, whole: a cover with its text, or a test. */
				const parts = [project.cover, project.coverAlt, project.coverCaption].filter(Boolean).length;
				if (parts !== (project.test ? 0 : 3)) {
					ctx.addIssue({
						code: 'custom',
						path: ['cover'],
						message: 'A brief project opens with a cover, its alt text and its caption, or with a test',
					});
				}
				return;
			}
			/* The cover is Fig. 1, then the rules' figures, then the screens in use. */
			const last = 1 + project.rules.length + (project.inUse?.screens.length ?? 0);
			/*
			 * A box inside out, or before the image's origin, is a typo: fail
			 * the build. The image's size is not known here (image() resolves
			 * later), so the far edges are checked by eye against the image.
			 */
			const valid = ([x1, y1, x2, y2]: number[]) => x1 >= 0 && y1 >= 0 && x1 < x2 && y1 < y2;
			project.rules.forEach((rule, index) => {
				const boxes: [string, number[] | undefined][] = [
					['ring', rule.ring.box],
					['underline', rule.underline],
				];
				for (const [name, value] of boxes) {
					if (value && !valid(value)) {
						ctx.addIssue({
							code: 'custom',
							path: ['rules', index, name],
							message: 'A box is [x1, y1, x2, y2], with x1 < x2 and y1 < y2, from 0',
						});
					}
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

/*
 * A stage of /journey (D-056). The map's lines and the dates on show are both
 * derived from `start` and `end` (src/lib/journey.ts), so neither is typed by
 * hand. Dates are months: the day is always the 1st, and `end` is the last
 * month included.
 */
const journey = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/journey' }),
	schema: z
		.object({
			title: text,
			kind: z.enum(['education', 'experience', 'project', 'milestone', 'turning-point']),
			role: text,
			start: z.coerce.date(),
			/** Absent while the stage goes on: its line then reaches today. */
			end: z.coerce.date().optional(),
			/** How the dates are shown. The map always uses the months. */
			precision: z.enum(['month', 'year']).default('month'),
			summary: text,
			lesson: text,
			/** The drawing beside it (src/components/drawings/). */
			drawing: z.enum(stageDrawings),
			/**
			 * Its line's lane on the map: 0 is the trunk, positive lanes run
			 * above it and negative ones branch from it, downwards.
			 */
			lane: z.number().int(),
			/** On the way: a stretch of the line, a branch of the fork, or its end. */
			place: z.enum(['way', 'fork', 'close']),
			/** Project slugs: the filenames in src/content/projects/. */
			relatedProjects: z.array(z.string()),
		})
		.refine((stage) => !stage.end || stage.end >= stage.start, {
			message: '`end` must not come before `start`',
		}),
});

export const collections = { projects, thinking, journey };
