/**
 * The Home's own strings (D-054). Identity copy is in profile.ts, Pidio's in
 * its content entry, UniTogether's in its entry and in unitogether.ts.
 */
export const home = {
	/** The leaves of the Journey branch: plain text, no dates. The stages themselves are on /journey. */
	journey: [
		{ place: 'Deloitte', role: 'Cyber Strategy & Governance' },
		{ place: 'Accenture', role: 'Technology Consulting' },
		{ place: 'Complutense, Madrid', role: 'Computer Science Engineering' },
		{ place: 'Unimi, Milano', role: 'Exchange year' },
	],
	selected: 'Selected work',
	/** The two screens the phone alternates, and the mark on the second. */
	search: {
		caption: 'Where to eat',
		alt: 'Pidio’s search screen in light mode, filtered to the Chamberí neighbourhood, led by Jingping E Hijo with a 9.3 score.',
	},
	dish: {
		caption: 'What to order',
		alt: 'Pidio’s restaurant page for La Vaca Argentina in light mode: under What do I order here, dish number one, Provolone a la parrilla y Chorizo criollo, rated 10.',
		/* The "10" badge of dish number one, in pixels of the 1170 × 2402 screenshot; the leader runs along the empty row below. */
		mark: {
			box: [894, 1290, 1062, 1410] as [number, number, number, number],
			leaderY: 1597,
			label: 'Dish No. 1 · rated 10',
		},
	},
} as const;
