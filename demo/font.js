// The demo's font menu, in the bar of every page: Geist (the design system's), a few other free fonts, the
// operating system's interface font (system-ui) or the browser's own sans-serif (the one set in its settings), to
// compare them on any screen. Not part of the design system: an app keeps one font.

import { onLang, t } from './i18n.js';

const KEY = 'xantoom-demo-font';
const ui = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji"';
// Free for commercial use (SIL Open Font License), self-hosted from Fontsource, each loaded only once chosen. The
// paths are written out whole: the public site's build swaps each for its asset.
const FONTS = {
	geist: { name: () => 'Geist' },
	// x-lint-ignore old-font: one of the fonts the menu compares
	flex: { name: () => 'Google Sans Flex', family: `"Google Sans Flex Variable", ${ui}`, css: '../node_modules/@fontsource-variable/google-sans-flex/rond.css' },
	// x-lint-ignore old-font: one of the fonts the menu compares
	inter: { name: () => 'Inter', family: `"Inter Variable", ${ui}`, css: '../node_modules/@fontsource-variable/inter/wght.css' },
	plex: { name: () => 'IBM Plex Sans', family: `"IBM Plex Sans Variable", ${ui}`, css: '../node_modules/@fontsource-variable/ibm-plex-sans/wght.css' },
	figtree: { name: () => 'Figtree', family: `"Figtree Variable", ${ui}`, css: '../node_modules/@fontsource-variable/figtree/wght.css' },
	manrope: { name: () => 'Manrope', family: `"Manrope Variable", ${ui}`, css: '../node_modules/@fontsource-variable/manrope/wght.css' },
	atkinson: { name: () => 'Atkinson Hyperlegible Next', family: `"Atkinson Hyperlegible Next Variable", ${ui}`, css: '../node_modules/@fontsource-variable/atkinson-hyperlegible-next/wght.css' },
	system: { name: () => t('System font'), family: ui },
	browser: { name: () => t('Browser font'), family: 'sans-serif' },
};

const stored = () => {
	try {
		const value = localStorage.getItem(KEY);
		return value in FONTS ? value : 'geist';
	} catch {
		return 'geist'; // Private window: the choice lasts for this visit.
	}
};

const loaded = new Set();
const apply = (font) => {
	const { family, css } = FONTS[font];
	if (css && !loaded.has(css)) {
		loaded.add(css);
		document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: css }));
	}
	if (family) document.documentElement.style.setProperty('--x-font-sans', family);
	else document.documentElement.style.removeProperty('--x-font-sans');
};

/** Applies the stored choice and adds the menu at the start of the bar's end. */
export function fontSwitch() {
	let font = stored();
	apply(font);
	const end = document.querySelector('.x-site-header [data-end]');
	if (!end) return;

	const button = document.createElement('button');
	button.type = 'button';
	button.className = 'x-button';
	Object.assign(button.dataset, { variant: 'ghost', icon: '' });
	button.setAttribute('translate', 'no');
	button.setAttribute('popovertarget', 'ui-font');
	button.textContent = 'Aa';

	const menu = document.createElement('div');
	menu.className = 'x-menu';
	menu.id = 'ui-font';
	menu.popover = 'auto';
	menu.setAttribute('translate', 'no');
	const items = Object.keys(FONTS).map((value) => {
		const item = document.createElement('button');
		item.type = 'button';
		item.className = 'x-menu-item';
		item.dataset.font = value;
		item.addEventListener('click', () => {
			font = value;
			apply(font);
			try {
				if (font === 'geist') localStorage.removeItem(KEY);
				else localStorage.setItem(KEY, font);
			} catch {
				// Private window.
			}
			label();
			menu.hidePopover();
		});
		return item;
	});
	// The fonts first, then what the device already has, apart.
	const separator = Object.assign(document.createElement('hr'), { className: 'x-menu-separator' });
	menu.append(...items);
	menu.insertBefore(separator, items.find((item) => item.dataset.font === 'system'));

	function label() {
		button.setAttribute('aria-label', t('Font'));
		button.dataset.tip = t('Font');
		button.dataset.tipSub = FONTS[font].name();
		for (const item of items) {
			item.textContent = FONTS[item.dataset.font].name();
			if (item.dataset.font === font) item.setAttribute('aria-current', 'true');
			else item.removeAttribute('aria-current');
		}
	}
	label();
	onLang(label);
	// Before enhance(), which wires the menu with the rest of the page.
	end.prepend(button, menu);
}
