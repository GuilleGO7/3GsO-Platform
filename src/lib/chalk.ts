/**
 * Shared by everything drawn in red chalk: the marks over a screenshot
 * (Annotation.astro), the drawings beside one (ChalkDrawing.astro), and what
 * is drawn in CSS pixels (drawings/Drawing.astro, ChalkTick.astro).
 */

/**
 * The filter's values are in the source pixels of a screenshot, 1170 to the
 * 320 of a phone (ChalkFilter.astro). A path in CSS pixels is enlarged to
 * that scale, and its group reduced by it.
 */
export const CHALK_SCALE = 1170 / 320;
export const enlarge = (path: string) =>
	path.replace(/-?\d+(?:\.\d+)?/g, (n) => String(Math.round(Number(n) * CHALK_SCALE * 10) / 10));

/** How far a chalk filter's region reaches past its path, in source pixels; why 24 is enough: ChalkFilter.astro. */
export const PAD = 24;

/** A filter id that hashes what it draws (FNV-1a, 32 bits, in base 36), so two strokes never share one. */
export const chalkId = (kind: string, path: string) => {
	const text = kind + path;
	let h = 0x811c9dc5;
	for (let i = 0; i < text.length; i++) {
		h ^= text.charCodeAt(i);
		h = Math.imul(h, 0x01000193);
	}
	return `chalk-${kind}-${(h >>> 0).toString(36)}`;
};

/**
 * A chalk filter's region: the box around every point of an absolute path of
 * M, L and C, control points included, and PAD on each side of it.
 */
export const chalkRegion = (path: string) => {
	const numbers = path.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
	const xs = numbers.filter((_, i) => i % 2 === 0);
	const ys = numbers.filter((_, i) => i % 2 === 1);
	const x = Math.min(...xs) - PAD;
	const y = Math.min(...ys) - PAD;
	return { x, y, width: Math.max(...xs) + PAD - x, height: Math.max(...ys) + PAD - y };
};
