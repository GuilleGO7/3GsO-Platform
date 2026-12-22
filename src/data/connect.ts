/**
 * What /connect says (D-057): its lead, the ways to reach Guillermo after
 * the email, his languages and his courses. The Home's tree lists the same
 * ways from contact.ts.
 */
import { cv } from './cv';
import { links } from './links';
import { profile } from './profile';
import { ui } from './ui';

export const lead = 'An email is the quickest way.';

/**
 * The email in the pieces it may break into, below --bp-md: a line each. They
 * must spell the address of profile.ts, or the build fails.
 */
export const emailParts = ['guillermoguzman', 'gonzalezortiz', '@gmail.com'] as const;
if (emailParts.join('') !== profile.email) {
	throw new Error('The pieces of the email in src/data/connect.ts do not spell profile.email.');
}

const profileLink = (label: string) => {
	const link = links.find((item) => item.label === label);
	if (!link) throw new Error(`/connect needs ${label} in src/data/links.ts (D-057).`);
	return link;
};

/** The CV is between the two profiles once it is published (cv.ts). */
export const ways: readonly { label: string; href: string; note: string; drawing?: 'cv' }[] = [
	{ ...profileLink('LinkedIn'), note: 'My profile' },
	...(cv
		? [{ label: ui.connect.cv, href: cv, note: 'One page, in English, PDF', drawing: 'cv' as const }]
		: []),
	{ ...profileLink('GitHub'), note: 'My code' },
];

export const languages = {
	heading: 'Four languages',
	/** `lang` is the greeting's own language, for a screen reader's voice. */
	items: [
		{ greeting: 'Hola', lang: 'es', name: 'Spanish', level: 'Native' },
		{ greeting: 'Hello', lang: 'en', name: 'English', level: 'B2, ISE II' },
		{ greeting: 'Bonjour', lang: 'fr', name: 'French', level: 'B2, DELF' },
		{ greeting: 'Ciao', lang: 'it', name: 'Italian', level: 'Functional' },
	],
} as const;

export const courses = {
	heading: 'Courses',
	items: [
		{ name: 'Business for All', by: 'Harvard Business Publishing' },
		{ name: 'Fintech Course', by: 'University of Chicago' },
		{ name: 'AI Specialist (Basic)', by: 'Racks Academy' },
		{ name: 'AI & Productivity', by: 'Google' },
		{ name: 'Excel, beginner to advanced', by: 'Udemy' },
	],
} as const;
