// The demo's font menu, in the bar of every page: Google Sans Flex (the design system's), the operating system's
// interface font (system-ui) or the browser's own sans-serif (the one set in its settings), to compare them on any
// screen. Not part of the design system: an app keeps one font.

import { onLang, t } from './i18n.js';

const KEY = 'xantoom-demo-font';
const STACKS = {
	system: 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
	browser: 'sans-serif',
};
const NAMES = { flex: () => 'Google Sans Flex', system: () => t('System font'), browser: () => t('Browser font') };

const stored = () => {
	try {
		const value = localStorage.getItem(KEY);
		return value in STACKS ? value : 'flex';
	} catch {
		return 'flex'; // Private window: the choice lasts for this visit.
	}
};

const apply = (font) => {
	if (font in STACKS) document.documentElement.style.setProperty('--x-font-sans', STACKS[font]);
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
	const items = Object.keys(NAMES).map((value) => {
		const item = document.createElement('button');
		item.type = 'button';
		item.className = 'x-menu-item';
		item.dataset.font = value;
		item.addEventListener('click', () => {
			font = value;
			apply(font);
			try {
				if (font === 'flex') localStorage.removeItem(KEY);
				else localStorage.setItem(KEY, font);
			} catch {
				// Private window.
			}
			label();
			menu.hidePopover();
		});
		return item;
	});
	menu.append(...items);

	function label() {
		button.setAttribute('aria-label', t('Font'));
		button.dataset.tip = t('Font');
		button.dataset.tipSub = NAMES[font]();
		for (const item of items) {
			item.textContent = NAMES[item.dataset.font]();
			if (item.dataset.font === font) item.setAttribute('aria-current', 'true');
			else item.removeAttribute('aria-current');
		}
	}
	label();
	onLang(label);
	// Before enhance(), which wires the menu with the rest of the page.
	end.prepend(button, menu);
}
