// What extras.js and the React components both need, written once and bundled into each.

/** The page's language, unless the app gives a locale; undefined (the runtime's own) where there is no page. */
export const pageLocale = (locale) => locale ?? (typeof document === 'undefined' ? undefined : document.documentElement.lang || undefined);

/** The decimal and grouping marks of a locale, to read back what it writes. */
export function separators(locale) {
	// From a number that has both: a whole one writes no decimal mark.
	const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
	const mark = (type, fallback) => parts.find((part) => part.type === type)?.value ?? fallback;
	return { decimal: mark('decimal', '.'), group: mark('group', ',') };
}

/**
 * Reads a typed number as `format` writes it: its signs (%, €, a unit) and spaces are ignored, and "60" in a percentage
 * is 0.6. NaN when it is not a number.
 */
export function numberReader(locale, format) {
	const { decimal, group } = separators(locale);
	const signs = new Intl.NumberFormat(locale, format)
		.formatToParts(-1)
		.filter((part) => ['currency', 'literal', 'percentSign', 'unit'].includes(part.type))
		.map((part) => part.value.trim())
		.filter(Boolean);
	const scale = format?.style === 'percent' ? 100 : 1;
	return (text) => {
		let plain = text;
		for (const sign of [group, ...signs]) plain = plain.replaceAll(sign, '');
		plain = plain.replaceAll(/[\s؜‎‏]/g, '').replace('−', '-').replace(decimal, '.').replace(',', '.');
		// Rounded past the noise of the division: 0.07, never 0.07000000000000001.
		return plain === '' ? Number.NaN : Number((Number(plain) / scale).toPrecision(15));
	};
}

/** Whether a file input's accept list (".srt", "video/*", "image/png") takes `file`. */
export function accepts(accept, file) {
	const types = (accept ?? '').toLowerCase().split(',').map((a) => a.trim()).filter(Boolean);
	const name = file.name.toLowerCase();
	const type = file.type.toLowerCase();
	return types.length === 0 || types.some((a) => (a.startsWith('.') ? name.endsWith(a) : a.endsWith('/*') ? type.startsWith(a.slice(0, -1)) : type === a));
}

/** Lower case without accents, so "eve" finds "Événement". */
export const fold = (text) => text.normalize('NFD').replaceAll(/\p{M}/gu, '').toLowerCase();
