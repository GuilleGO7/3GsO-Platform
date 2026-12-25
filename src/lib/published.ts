/**
 * The one place that decides which destinations exist (D-055).
 *
 * A destination is published when its page file is in `src/pages/`. The menu
 * lists only those, and every internal link to a destination asks
 * `isPublished` first, so no link can lead to a 404 and adding a page needs
 * no change here.
 */
import { connect, journey, thinking, work } from '../data/nav';
import type { NavItem } from '../data/nav';
import { inLang } from './lang';
import type { Lang } from './lang';

/* Only the keys are read: at build time, no page is imported. */
const pages = import.meta.glob('../pages/**/*.astro');

/** Whether a root-relative path has a page of its own. Fragments and dynamic routes are not resolved. */
export function isPublished(href: string): boolean {
	const route = href.replace(/^\/+|\/+$/g, '') || 'index';
	return `../pages/${route}.astro` in pages || `../pages/${route}/index.astro` in pages;
}

/** The header, the footer and the 404 page list these, in this order. */
export const menu = (lang: Lang): NavItem[] =>
	[work, thinking, journey, connect]
		.filter(({ href }) => isPublished(href.en))
		.map((item) => inLang(item, lang));
