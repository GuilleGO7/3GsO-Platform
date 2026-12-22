/**
 * What UniTogether's content entry cannot own (src/content/projects/): the
 * text and label of its row on the Home, and the words inside its drawn
 * cards (D-054) and inside the three screens of its test (D-058), which
 * belong to the interface shown, not to the project.
 */
const activity = {
	label: 'Activities',
	title: 'Python workshop',
	places: 24,
	open: 'Sign up',
} as const;

const report = {
	label: 'Report a problem',
	name: 'Your name',
	nobody: 'nobody',
} as const;

export const unitogether = {
	label: 'Bachelor’s thesis · Full stack · 2026',
	text: 'A web platform for Computer Science students at Complutense: shared notes, activities, and a place to report a problem without being named.',
	/** Three drawn cards on the Home, exposed as one image with one label. */
	cards: {
		alt: 'Three small drawings of the app: notes passing between students, an activity filling its 24 places, and a report sent without a name.',
		notes: { label: 'Shared notes' },
		activity: { ...activity, full: 'Full · 24 of 24' },
		report: {
			...report,
			message: 'The lift in the main hall is out of order.',
			anonymous: 'Send anonymously',
			from: 'From',
		},
	},
	/** The three screens of the test: each is used, not only looked at. */
	screens: {
		subject: {
			label: 'Subjects',
			title: 'Linear Algebra',
			/** Example ratings out of 5; the visitor's makes one more. */
			ratings: [2, 3, 3, 4, 4, 5],
			caption: 'average difficulty, out of 5',
			question: 'How hard was it, from 1 to 5?',
		},
		activity: {
			...activity,
			left: '1 place left of 24',
			full: 'Full, and one of them is yours',
			cancel: 'Cancel my place',
		},
		report: {
			...report,
			title: 'The lift in the main hall is out of order',
			status: { label: 'Status', value: 'Open' },
			sender: 'Sent by',
			saved: 'What gets saved',
			savedNoAuthor: 'What gets saved: no author',
			anonymous: 'Send without my name',
		},
		/** With none, one, two and all three tasks done. */
		tally: [
			{ text: '0 of 3 done' },
			{ text: '1 of 3 done' },
			{ text: '2 of 3 done' },
			{ text: 'Three out of three. So did they.', em: 'So did they.' },
		],
		examples: 'The figures in these three screens are examples.',
	},
} as const;
