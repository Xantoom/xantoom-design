// What every page type shares: the design system's script, the theme switch, the language menu and the app's logo.
// Each page is an app's screen in that app's theme (data-x-theme on <html>); this file stands for the app's own shell.

import { enhance } from '../dist/xantoom.js';
import { brand } from '../dist/brand.js';
import { themeCycle } from '../dist/theme.js';
import { initialLang, setLang, t } from './i18n.js';

enhance();

for (const slot of document.querySelectorAll('[data-brand]')) slot.outerHTML = brand(slot.dataset.brand, { size: 30 });

const mode = document.getElementById('mode');
if (mode) themeCycle(mode);

const button = document.getElementById('ui-lang-button');
const menu = document.getElementById('ui-lang');
const names = { en: 'English', fr: 'Français' };
const show = async (lang) => {
	await setLang(lang);
	if (button) {
		button.setAttribute('aria-label', t('Language'));
		button.dataset.tip = t('Language');
		button.dataset.tipSub = names[lang];
	}
	for (const item of menu?.querySelectorAll('[data-lang]') ?? []) {
		if (item.dataset.lang === lang) item.setAttribute('aria-current', 'true');
		else item.removeAttribute('aria-current');
	}
	document.dispatchEvent(new CustomEvent('demo:lang', { detail: lang }));
};
for (const item of menu?.querySelectorAll('[data-lang]') ?? [])
	item.addEventListener('click', () => {
		void show(item.dataset.lang);
		menu.hidePopover();
	});
// Another page changed it: the showcase, around this one in miniature. (The theme follows on its own.)
addEventListener('storage', (event) => {
	if (event.key === 'xantoom-demo-lang') void show(initialLang());
});
if (window.top !== window) document.documentElement.style.scrollbarWidth = 'none';
await show(initialLang());
