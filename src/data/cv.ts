/**
 * The published CV (D-049): its path once the PDF is in `public/cv/`, and
 * nothing until then. Every entry and link to it asks this first, so adding
 * the file makes them appear with no change in code.
 */

/* Only the keys are read; `?url` keeps the PDF itself out of the bundle. */
const files = import.meta.glob('/public/cv/*.pdf', { query: '?url' });
const path = '/cv/guillermo-guzman-gonzalez-ortiz-cv.pdf';

export const cv: string | undefined = `/public${path}` in files ? path : undefined;
