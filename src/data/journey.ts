/**
 * What /journey says besides its stages (D-056), which are entries in
 * src/content/journey/. AI has no dates, so it is not an entry: it is here.
 */
export const story = {
	heading: { text: 'Five years, from how systems work to who decides', em: 'who decides' },
	lead: 'Computer Science in Madrid and Milano, backend for a bank, and now cyber strategy. Most of it overlapped.',
	description:
		'Five years of work and study by Guillermo Guzmán González Ortiz, from Computer Science in Madrid and Milano to cyber strategy at Deloitte, drawn by date.',
	/** The map's accessible name. */
	map: 'Map of the stages, 2021 to today',
	/** Closes the dates of a stage that goes on. */
	present: 'present',
	ai: {
		title: 'AI',
		role: 'Own work',
		dates: 'Every day',
		summary:
			'I use it daily in my own work. The part worth learning is judgement: what to hand over, what to check, and what to keep for myself.',
		lesson: 'Where it adds value, and where it doesn’t.',
		drawing: 'ai',
	},
} as const;
