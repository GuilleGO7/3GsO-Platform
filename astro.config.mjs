// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// The main address (D-061). Canonicals, the sitemap and the social tags read it from here.
	site: 'https://guillermo.pidio.app',
	output: 'static',
	integrations: [sitemap()],
});
