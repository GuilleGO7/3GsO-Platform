/**
 * The two languages of the site (D-062).
 *
 * A text is a pair, `{ en, es }`, wherever it lives: in src/data/ or in a
 * content entry. A fact is a plain value, written once. A component asks for
 * its language and gets the same object with a text in the place of each
 * pair, so nothing below it knows that there are two.
 */
export type Lang = 'en' | 'es';
export type Both<T = string> = { en: T; es: T };

/** A value with each pair replaced by what it holds. */
export type In<T> = T extends { en: infer E }
	? E | (T extends { es: infer S } ? S : never)
	: T extends Date | ((...args: never[]) => unknown)
		? T
		: T extends object
			? { [K in keyof T]: In<T[K]> }
			: T;

const isPair = (value: object): value is Both<unknown> => 'en' in value || 'es' in value;

/**
 * `value` in one language. A pair with one side missing or empty is an error
 * in both languages: the build fails, and never falls back to the other.
 */
export function inLang<T>(value: T, lang: Lang, path = ''): In<T> {
	if (typeof value !== 'object' || value === null || value instanceof Date) return value as In<T>;
	if (isPair(value)) {
		for (const side of ['en', 'es'] as const) {
			if (value[side] === undefined || value[side] === '') {
				throw new Error(`${path || 'A text'} has no "${side}" (D-062).`);
			}
		}
		return value[lang] as In<T>;
	}
	let changed = false;
	const entries = Object.entries(value).map(([key, child]) => {
		const picked = inLang(child, lang, path ? `${path}.${key}` : key);
		changed ||= picked !== child;
		return [key, picked] as const;
	});
	/* What holds no text, such as an image, is passed on as it is. */
	if (!changed) return value as In<T>;
	return (
		Array.isArray(value) ? entries.map(([, picked]) => picked) : Object.fromEntries(entries)
	) as In<T>;
}

/**
 * Checks a file of texts as it is loaded, so a string written in one language
 * only fails the build, although `astro build` does not check types. `facts`
 * names the keys whose strings are not texts, such as an address. An
 * emphasised fragment, `em`, must occur inside its `text` in each language.
 */
export function texts<const T extends object>(
	all: T,
	path: string,
	facts: readonly string[] = [],
): T {
	for (const lang of ['en', 'es'] as const) {
		const { text, em } = inLang(all, lang, path) as { text?: unknown; em?: unknown };
		if (typeof text === 'string' && typeof em === 'string' && !text.includes(em)) {
			throw new Error(`${path}.em does not occur inside its text in "${lang}".`);
		}
	}
	if (isPair(all)) return all;
	for (const [key, child] of Object.entries(all)) {
		if (typeof child === 'string' && !facts.includes(key)) {
			throw new Error(`${path}.${key} is in one language only (D-062).`);
		}
		if (typeof child === 'object') texts(child, `${path}.${key}`, facts);
	}
	return all;
}

/**
 * English names that stay in English on a Spanish page and that a Spanish
 * voice would misread. Names of companies, and words such as Full stack or
 * Software, are not here: a Spanish voice reads them well enough.
 */
const ENGLISH_NAMES: readonly string[] = [
	'Cyber Strategy & Governance',
	'Product manager',
	'Football Scouting App',
	'Business for All',
	'Fintech Course',
	'AI Specialist (Basic)',
];

/** The `lang` of the element that holds a name, where it is not the page's. */
export const spoken = (name: string, lang: Lang): Lang | undefined =>
	lang !== 'en' && ENGLISH_NAMES.includes(name) ? 'en' : undefined;
