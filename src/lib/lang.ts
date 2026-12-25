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
type In<T> = T extends { en: infer E }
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
