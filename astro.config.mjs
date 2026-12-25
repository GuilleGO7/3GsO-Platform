// @ts-check
import { rename, rmdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { langOf, notFound, pairOf } from './src/data/nav.ts';

/** The main address (D-061). Canonicals, the sitemap and the social tags read it from here. */
const site = 'https://guillermo.pidio.app';

/** @param {string} pathname */
const isNotFound = (pathname) => Object.values(notFound).includes(pathname.replace(/\/+$/, ''));

/**
 * The two languages of the built site (D-062).
 *
 * Every page must exist in both, or the build fails. And the Spanish 404 has
 * to be at es/404.html, where Cloudflare looks for it: Astro writes only the
 * root's one that way, and puts this one in a folder.
 *
 * @type {import('astro').AstroIntegration}
 */
const languages = {
	name: 'languages',
	hooks: {
		'astro:build:done': async ({ dir, pages }) => {
			const built = pages.map(({ pathname }) => `/${pathname}`);
			for (const pathname of built) {
				if (isNotFound(pathname)) continue;
				const pair = pairOf(pathname);
				const other = langOf({ pathname }) === 'es' ? pair.en : pair.es;
				if (!built.includes(other)) {
					throw new Error(`${pathname} is built, but ${other} is not: a page is in both languages (D-062).`);
				}
			}
			await rename(new URL('es/404/index.html', dir), new URL('es/404.html', dir));
			await rmdir(new URL('es/404/', dir));
		},
	},
};

// https://astro.build/config
export default defineConfig({
	site,
	output: 'static',
	integrations: [
		languages,
		sitemap({
			filter: (page) => !isNotFound(new URL(page).pathname),
			/* Each page with its address in both languages, as its hreflang says. */
			serialize: (item) => {
				const { en, es } = pairOf(new URL(item.url).pathname);
				const links = [
					{ lang: 'en', url: site + en },
					{ lang: 'es', url: site + es },
					{ lang: 'x-default', url: site + en },
				];
				return { ...item, links };
			},
		}),
	],
});
