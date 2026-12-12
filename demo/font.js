// The demo's font switch, in the bar of every page: Google Sans Flex (the design system's) or the system's own, to
// compare the two on any screen. Not part of the design system: an app keeps one font.

import { onLang, t } from './i18n.js';

const KEY = 'xantoom-demo-font';
const SYSTEM = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji"';

const stored = () => {
	try {
		return localStorage.getItem(KEY);
	} catch {
		return null; // Private window: the choice lasts for this visit.
	}
};

const apply = (system) => {
	if (system) document.documentElement.style.setProperty('--x-font-sans', SYSTEM);
	else document.documentElement.style.removeProperty('--x-font-sans');
};

/** Applies the stored choice and adds the switch at the start of the bar's end. */
export function fontSwitch() {
	let system = stored() === 'system';
	apply(system);
	const end = document.querySelector('.x-site-header [data-end]');
	if (!end) return;
	const button = document.createElement('button');
	button.type = 'button';
	button.className = 'x-button';
	Object.assign(button.dataset, { variant: 'ghost', icon: '' });
	button.setAttribute('translate', 'no');
	button.textContent = 'Aa';
	const label = () => {
		button.setAttribute('aria-label', t('Font'));
		button.dataset.tip = t('Font');
		button.dataset.tipSub = system ? t('The system’s own') : 'Google Sans Flex';
	};
	button.addEventListener('click', () => {
		system = !system;
		apply(system);
		try {
			if (system) localStorage.setItem(KEY, 'system');
			else localStorage.removeItem(KEY);
		} catch {
			// Private window.
		}
		label();
	});
	label();
	onLang(label);
	end.prepend(button);
}
