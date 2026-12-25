/**
 * The published CV, one PDF for each language (D-049, D-062): its path once
 * the file is in `public/cv/`, and nothing until then. Every entry and link to
 * it asks this first, so adding the file makes them appear with no change in
 * code.
 */
import type { Lang } from '../lib/lang';

/* Only the keys are read; `?url` keeps the PDF itself out of the bundle. */
const files = import.meta.glob('/public/cv/*.pdf', { query: '?url' });
const paths = {
	en: '/cv/guillermo-guzman-gonzalez-ortiz-cv.pdf',
	es: '/cv/guillermo-guzman-gonzalez-ortiz-cv-es.pdf',
};

export const cv = (lang: Lang): string | undefined =>
	`/public${paths[lang]}` in files ? paths[lang] : undefined;
