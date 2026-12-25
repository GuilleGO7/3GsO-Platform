/**
 * What /connect says (D-057): its lead, the ways to reach Guillermo after
 * the email, his languages and his courses. The Home's tree lists the same
 * ways from contact.ts.
 */
import { cv } from './cv';
import { links } from './links';
import { profile } from './profile';
import { ui } from './ui';
import { texts } from '../lib/lang';
import type { Both, Lang } from '../lib/lang';

const say = texts(
	{
		lead: { en: 'An email is the quickest way.', es: 'Lo más rápido es un email.' },
		linkedIn: { en: 'My profile', es: 'Mi perfil' },
		cv: { en: 'One page, in English, PDF', es: 'Una página, en español, PDF' },
		gitHub: { en: 'My code', es: 'Mi código' },
	},
	'connect',
);
export const { lead } = say;

/**
 * The email in the pieces it may break into, below --bp-md: a line each. They
 * must spell the address of profile.ts, or the build fails.
 */
export const emailParts = ['guillermoguzman', 'gonzalezortiz', '@gmail.com'] as const;
if (emailParts.join('') !== profile.email) {
	throw new Error('The pieces of the email in src/data/connect.ts do not spell profile.email.');
}

const profileLink = (name: string) => {
	const link = links.find((item) => item.label === name);
	if (!link) throw new Error(`/connect needs ${name} in src/data/links.ts (D-057).`);
	return link;
};

interface Way {
	label: string | Both;
	href: string;
	note: Both;
	drawing?: 'cv';
}

/** The CV, in the language of the page, is between the two profiles once it is published (cv.ts). */
export function ways(lang: Lang): Way[] {
	const pdf = cv(lang);
	return [
		{ ...profileLink('LinkedIn'), note: say.linkedIn },
		...(pdf ? [{ label: ui.connect.cv, href: pdf, note: say.cv, drawing: 'cv' as const }] : []),
		{ ...profileLink('GitHub'), note: say.gitHub },
	];
}

export const languages = texts(
	{
		heading: { en: 'Four languages', es: 'Cuatro idiomas' },
		/** `lang` is the greeting's own language, for a screen reader's voice. */
		items: [
			{
				greeting: 'Hola',
				lang: 'es',
				name: { en: 'Spanish', es: 'Español' },
				level: { en: 'Native', es: 'Nativo' },
			},
			{
				greeting: 'Hello',
				lang: 'en',
				name: { en: 'English', es: 'Inglés' },
				level: { en: 'B2, ISE II', es: 'B2, ISE II' },
			},
			{
				greeting: 'Bonjour',
				lang: 'fr',
				name: { en: 'French', es: 'Francés' },
				level: { en: 'B2, DELF', es: 'B2, DELF' },
			},
			{
				greeting: 'Ciao',
				lang: 'it',
				name: { en: 'Italian', es: 'Italiano' },
				level: { en: 'Functional', es: 'Funcional' },
			},
		],
	},
	'languages',
	['greeting', 'lang'],
);

export const courses = texts(
	{
		heading: { en: 'Courses', es: 'Cursos' },
		items: [
			{
				name: { en: 'Business for All', es: 'Business for All' },
				by: 'Harvard Business Publishing',
			},
			{
				name: { en: 'Fintech Course', es: 'Fintech Course' },
				by: 'University of Chicago',
			},
			{
				name: { en: 'AI Specialist (Basic)', es: 'AI Specialist (Basic)' },
				by: 'Racks Academy',
			},
			{
				name: { en: 'AI & Productivity', es: 'IA y Productividad' },
				by: 'Google',
			},
			{
				name: { en: 'Excel, beginner to advanced', es: 'Excel, de principiante a avanzado' },
				by: 'Udemy',
			},
		],
	},
	'courses',
	['by'],
);
