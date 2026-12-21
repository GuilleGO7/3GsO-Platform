/**
 * Navigation structure, and the one place that decides which destinations
 * exist (D-055).
 *
 * Exactly four destinations plus the persistent Connect action (D-006).
 * No other destination exists in v1; introducing a fifth is an architectural
 * decision to be recorded in `12_Decision_Record.md`.
 *
 * A destination is published when its page file is in `src/pages/`. The menu
 * lists only those, and every internal link to a destination asks
 * `isPublished` first, so no link can lead to a 404 and adding a page needs
 * no change here.
 *
 * Home is not listed: its link is the wordmark, which wraps the wordmark and
 * the full name (D-051).
 */
export interface NavItem {
	href: string;
	label: string;
}

/* Only the keys are read: at build time, no page is imported. */
const pages = import.meta.glob('../pages/**/*.astro');

/** Whether a root-relative path has a page of its own. Fragments and dynamic routes are not resolved. */
export function isPublished(href: string): boolean {
	const route = href.replace(/^\/+|\/+$/g, '') || 'index';
	return `../pages/${route}.astro` in pages || `../pages/${route}/index.astro` in pages;
}

/*
 * Hrefs end in a slash because that is the address Cloudflare serves; the
 * bare path answers with a redirect.
 */
export const work: NavItem = { href: '/work/', label: 'Work' };
export const thinking: NavItem = { href: '/thinking/', label: 'Thinking' };
export const journey: NavItem = { href: '/journey/', label: 'Journey' };
/** An action rather than a peer destination (D-010), so it closes the menu. */
export const connect: NavItem = { href: '/connect/', label: 'Connect' };

/** The header, the footer and the 404 page list these, in this order. */
export const menu: readonly NavItem[] = [work, thinking, journey, connect].filter((item) =>
	isPublished(item.href),
);

/**
 * Marks the destination a path belongs to, so `/work/a-project/` highlights
 * Work. Home matches only itself, since every path starts with `/`.
 */
export function isCurrent(pathname: string, href: string): boolean {
	const bare = (path: string) => path.replace(/\/+$/, '');
	const path = bare(pathname);
	const target = bare(href);
	if (target === '') return path === '';
	return path === target || path.startsWith(`${target}/`);
}
