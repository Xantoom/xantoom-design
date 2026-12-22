// The demo in French and English. The design system holds no words: this stands for an app's own catalogue.
// English is the source; the French (fr.js) is fetched only when the page switches to it.

/** @type {Record<string, string>} */
let fr = {};
let frLoaded = false;

/** @type {'en' | 'fr'} */
let lang = 'en';
const listeners = new Set();

/** The current language. */
export const currentLang = () => lang;

/** English text in the current language; `{name}` placeholders are filled from `vars`. */
export function t(text, vars) {
	const key = text.replace(/\s+/g, ' ').trim();
	let out = lang === 'fr' ? (fr[key] ?? text) : text;
	for (const [k, v] of Object.entries(vars ?? {})) out = out.replace(`{${k}}`, String(v));
	return out;
}

/** Calls `fn` on each language change; returns the unsubscribe function. */
export function onLang(fn) {
	listeners.add(fn);
	return () => listeners.delete(fn);
}

const ATTRS = ['aria-label', 'placeholder', 'data-tip', 'data-tip-sub', 'data-label-system', 'data-label-light', 'data-label-dark', 'data-close-label', 'title', 'alt', 'aria-valuetext', 'data-copied'];
const SKIP = 'script, style, code, kbd, [translate="no"], [data-react]';
const texts = new WeakMap();
const attrs = new WeakMap();
const titles = new WeakMap();

/** Translates the static page (the React parts translate themselves). */
function translatePage() {
	const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
	for (let node = walker.currentNode; node; node = walker.nextNode()) {
		if (node instanceof Element) {
			// A sample in its own language (the Languages section) stays as it is.
			if (node.closest(SKIP) || (node.hasAttribute('lang') && node !== document.documentElement)) continue;
			let saved = attrs.get(node);
			for (const name of ATTRS) {
				if (!node.hasAttribute(name)) continue;
				if (!saved) attrs.set(node, (saved = {}));
				saved[name] ??= node.getAttribute(name);
				node.setAttribute(name, t(saved[name]));
			}
		} else if (node.parentElement && !node.parentElement.closest(`${SKIP}, [lang]:not(html)`) && /\S/.test(node.data)) {
			if (!texts.has(node)) texts.set(node, node.data);
			const source = texts.get(node);
			const [, lead, , trail] = /^(\s*)([\s\S]*?)(\s*)$/.exec(source) ?? [];
			const out = t(source);
			if (out !== source) node.data = `${lead ?? ''}${out}${trail ?? ''}`;
			else node.data = source;
		}
	}
}

/** Switches the page to `next` (fetching the French the first time), remembers it, and tells the listeners. */
export async function setLang(next) {
	if (next === 'fr' && !frLoaded) {
		fr = (await import('./fr.js')).fr;
		frLoaded = true;
	}
	lang = next;
	document.documentElement.lang = next;
	try {
		localStorage.setItem('xantoom-demo-lang', next);
	} catch {
		// Private window: the choice lasts for this visit.
	}
	translatePage();
	document.title = t(titles.get(document) ?? (titles.set(document, document.title), document.title));
	for (const fn of listeners) fn(next);
}

/** The stored choice, else the browser's languages. */
export function initialLang() {
	let stored = null;
	try {
		stored = localStorage.getItem('xantoom-demo-lang');
	} catch {
		// Private window.
	}
	if (stored === 'fr' || stored === 'en') return stored;
	return navigator.languages.some((l) => l.toLowerCase().startsWith('fr')) ? 'fr' : 'en';
}
