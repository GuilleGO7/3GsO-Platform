/**
 * The ways to reach Guillermo, in order: /connect and the Connect branch of
 * the Home's tree list the same ones. The CV is there once it is published
 * (cv.ts), in the language of the page.
 */
import { cv } from './cv';
import { links } from './links';
import { profile } from './profile';
import { ui } from './ui';
import type { Both, Lang } from '../lib/lang';

export function contact(lang: Lang): { label: string | Both; href: string }[] {
	const pdf = cv(lang);
	return [
		{ label: ui.connect.email, href: `mailto:${profile.email}` },
		...links,
		...(pdf ? [{ label: ui.connect.cv, href: pdf }] : []),
	];
}
