/**
 * The ways to reach Guillermo, in order: /connect and the Connect branch of
 * the Home's tree list the same ones. The CV is there once it is published
 * (cv.ts).
 */
import { cv } from './cv';
import { links } from './links';
import { profile } from './profile';
import { ui } from './ui';
import type { Both } from '../lib/lang';

export const contact: readonly { label: string | Both; href: string }[] = [
	{ label: ui.connect.email, href: `mailto:${profile.email}` },
	...links,
	...(cv ? [{ label: ui.connect.cv, href: cv }] : []),
];
