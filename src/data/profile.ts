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
	headline: string;
	/** Condensed narrative for Home. */
	shortBio: string;
	location: string;
	/** Public contact address, used only for the platform. */
	email: string;
	/** Site-level description for search results and link previews. */
	siteDescription: string;
}

export const profile: Profile = {
	name: 'Guillermo Guzmán González Ortiz',
	headline: 'Analyst in cybersecurity and regulatory compliance at Deloitte',
	shortBio:
		'Analyst in cybersecurity and regulatory compliance at Deloitte. Before that, technology consulting and software engineering at Accenture. Outside work I build products, most recently Pidio.',
	location: 'Madrid, Spain',
	email: 'guillermoguzmangonzalezortiz@gmail.com',
	/* The definition in docs/00_Project_Vision.md rather than new copy. */
	siteDescription: "3G'sO is the digital identity of Guillermo Guzmán González Ortiz.",
};
