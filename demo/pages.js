// What every page shares: the design system's script, the theme switch and the language menu.
// The pages belong to no app: their home picks the app whose theme they wear, kept in localStorage.

import { enhance } from '../dist/xantoom.js';
import { themeCycle } from '../dist/theme.js';
import { initialLang, setLang, t } from './i18n.js';

enhance();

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
	if (event.key === 'xantoom-demo-app') document.documentElement.dataset.xTheme = event.newValue ?? 'xantoom';
	if (event.key === 'xantoom-demo-app') document.documentElement.dataset.xTheme = event.newValue ?? 'xantoom';
});
if (window.top !== window) document.documentElement.style.scrollbarWidth = 'none';
await show(initialLang());
