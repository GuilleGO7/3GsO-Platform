/**
 * UniTogether, on the Home and on /work (D-050, amended). It has no page and
 * no screenshot in this version, so it is a singleton rather than an entry of
 * the projects collection, whose schema requires both.
 */
export const unitogether = {
	/** The section's id on the Home, where the tree links to. */
	id: 'unitogether',
	title: 'UniTogether',
	label: 'Bachelor’s thesis · Full stack · 2026',
	text: 'A web platform for Computer Science students at Complutense: shared notes, activities, and a place to report a problem without being named.',
	/** On /work, where it has a drawing instead of the cards (D-057). */
	index: {
		headline: 'Shared notes, activities, and a report sent without a name',
		note: 'Bachelor’s thesis, full stack, 2026. For Computer Science students at Complutense.',
	},
	/** Three drawn cards on the Home, exposed as one image with one label. */
	cards: {
		alt: 'Three small drawings of the app: notes passing between students, an activity filling its 24 places, and a report sent without a name.',
		notes: { label: 'Shared notes' },
		activity: {
			label: 'Activities',
			title: 'Python workshop',
			places: 24,
			open: 'Sign up',
			full: 'Full · 24 of 24',
		},
		report: {
			label: 'Report a problem',
			message: 'The lift in the main hall is out of order.',
			anonymous: 'Send anonymously',
			from: 'From',
			name: 'Your name',
			nobody: 'nobody',
		},
	},
} as const;
