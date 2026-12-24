/**
 * User-facing interface strings.
 *
 * Kept out of components so the platform stays i18n-ready at no cost (D-026).
 * Strings are added here when a component needs one, never in advance.
 */
export const ui = {
	skipToContent: 'Skip to content',
	siteName: "3G'sO",
	/** Distinguishes the header and footer navigations for assistive technology. */
	primaryNavLabel: 'Primary',
	footerNavLabel: 'Footer',
	/** The footer's clock without JavaScript; the script appends ", HH:MM" (D-047). */
	madrid: 'Madrid',
	/** The fixed anatomy of a project page (D-045). */
	project: {
		role: 'Role',
		period: 'Period',
		status: 'Status',
		tech: 'Built with',
		/** Closes a period that has no end date. */
		ongoing: 'present',
		/** Prefix of a figure number: "Fig. 2". */
		figure: 'Fig.',
		/** Prefix of a rule's number: "Rule 1". */
		rule: 'Rule',
		rulesHeading: { text: 'The rules it keeps' },
		decisionsHeading: { text: 'What stayed, and what was crossed out', em: 'crossed out' },
		standingHeading: { text: 'Where it stands' },
		/** The date the standing figures were measured. */
		counted: 'Counted',
		allWork: { text: 'All work', em: 'work' },
		/** The close's contact line, followed by the public email. */
		questions: (title: string) => `Questions about ${title}? Write to `,
	},
	/** The control that pauses the Home's loops (D-053, amended). */
	motion: {
		pause: 'Pause motion',
		play: 'Play motion',
	},
	work: {
		description:
			'Two projects by Guillermo Guzmán González Ortiz: Pidio, a Madrid food app, and UniTogether, a bachelor’s thesis.',
		readCase: 'Read the case',
		/** The closing row, to /journey (D-057). */
		close: { text: 'The journey behind it', em: 'journey' },
	},
	connect: {
		description:
			'How to reach Guillermo Guzmán González Ortiz: email, LinkedIn, GitHub and a one-page CV. Also four languages and a few courses.',
		email: 'Email',
		cv: 'CV',
	},
	notFound: {
		code: '404',
		title: 'Page not found',
		description: 'This page does not exist. Continue from one of the destinations below.',
		body: 'The page you were looking for does not exist, or it has moved.',
		nextHeading: 'Continue from here',
	},
} as const;
