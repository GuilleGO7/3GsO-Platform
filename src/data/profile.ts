/**
 * Identity copy: the single source for who Guillermo is, across Home and
 * Journey (docs/08_Project_Structure.md, D-007).
 *
 * The long bio is not here yet. docs/08 lists it as part of this singleton;
 * it arrives with Journey in Phase 4, written for that page rather than in
 * advance of it.
 */
export interface Profile {
	name: string;
	/**
	 * The Home's sentence (D-050, D-054), one entry per line as it is set
	 * from --bp-lg; below, it wraps as running text. Joined with spaces.
	 */
	sentence: readonly string[];
	/** The word of the sentence in the accent, underlined in chalk. */
	sentenceEmphasis: string;
	/** Condensed narrative for Home. */
	bio: string;
	/** One line on AI, under the bio. */
	ai: string;
	location: string;
	/** Public contact address, used only for the platform. */
	email: string;
	/** Site-level description for search results and link previews. */
	siteDescription: string;
}

export const profile: Profile = {
	name: 'Guillermo Guzmán González Ortiz',
	sentence: [
		'I know how systems',
		'work inside, and',
		'use it to decide',
		'what is worth',
		'building.',
	],
	sentenceEmphasis: 'worth',
	bio: 'I work on cyber strategy at Deloitte, helping a financial institution decide how it governs security: who owns what, which gaps to close first, and how to get there. Before that, I built backend services for a bank at Accenture. Outside work, I’m building Pidio on my own.',
	ai: 'AI is part of my everyday work now, and I’m learning where it adds value and where it doesn’t.',
	location: 'Madrid, Spain',
	email: 'guillermoguzmangonzalezortiz@gmail.com',
	/* The definition in docs/00_Project_Vision.md rather than new copy. */
	siteDescription: "3G'sO is the digital identity of Guillermo Guzmán González Ortiz.",
};
