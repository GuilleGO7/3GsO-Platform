/**
 * Navigation structure: the destinations, with their address and their name
 * in each language (D-062). It is the only place that pairs two addresses;
 * the menu, the language control, hreflang and the sitemap all read it.
 *
 * Exactly four destinations plus the persistent Connect action (D-006).
 * No other destination exists in v1; introducing a fifth is an architectural
 * decision to be recorded in `12_Decision_Record.md`.
 *
 * Which of them exist is decided in src/lib/published.ts (D-055). It is apart
 * because astro.config.mjs reads this file too, outside Vite, where
 * import.meta.glob does not exist: only types may be imported here.
 */
import type { Both, Lang } from '../lib/lang';

export interface NavItem {
	href: string;
	label: string;
}

/*
 * Hrefs end in a slash because that is the address Cloudflare serves; the
 * bare path answers with a redirect.
 */

/** Home has no name: its link is the wordmark, which carries the full name (D-051). */
export const home = { href: { en: '/', es: '/es/' } };
export const work = {
	href: { en: '/work/', es: '/es/proyectos/' },
	label: { en: 'Work', es: 'Proyectos' },
};
/** Hidden (D-017), and with no Spanish yet: its page cannot be added without it. */
export const thinking = {
	href: { en: '/thinking/' },
	label: { en: 'Thinking' },
};
export const journey = {
	href: { en: '/journey/', es: '/es/trayectoria/' },
	label: { en: 'Journey', es: 'Trayectoria' },
};
/** An action rather than a peer destination (D-010), so it closes the menu. */
export const connect = {
	href: { en: '/connect/', es: '/es/contacto/' },
	label: { en: 'Connect', es: 'Contacto' },
};

/** With no slash at the end, which is how Cloudflare serves these two files. */
export const notFound: Both = { en: '/404', es: '/es/404' };

const bare = (path: string) => path.replace(/\/+$/, '');

/** The language of a page is the first part of its address. */
export const langOf = ({ pathname }: { pathname: string }): Lang =>
	`${pathname}/`.startsWith('/es/') ? 'es' : 'en';

/**
 * The addresses of a page in both languages, from either of them. What
 * follows a destination, such as a project's slug, is the same in both.
 */
export function pairOf(pathname: string): Both {
	const path = `${bare(pathname)}/`;
	const lang = langOf({ pathname: path });
	if (path === home.href[lang]) return home.href;
	for (const { href } of [work, journey, connect]) {
		if (!path.startsWith(href[lang])) continue;
		const rest = path.slice(href[lang].length);
		return { en: href.en + rest, es: href.es + rest };
	}
	throw new Error(`${pathname} has no address in the other language in src/data/nav.ts (D-062).`);
}

/**
 * Marks the destination a path belongs to, so `/work/a-project/` highlights
 * Work. A Home matches only itself, since every path of its language starts
 * with it.
 */
export function isCurrent(pathname: string, href: string): boolean {
	const path = bare(pathname);
	const target = bare(href);
	if (path === target) return true;
	const isHome = Object.values(home.href).some((address) => bare(address) === target);
	return !isHome && path.startsWith(`${target}/`);
}
