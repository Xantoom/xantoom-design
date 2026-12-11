// The 0.16 addition: one language menu for every app, the language icon on its button.
import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { LanguageMenu, LanguagesIcon } from '../src/react';

const languages = [
	{ code: 'en', name: 'English', flag: 'gb' },
	{ code: 'fr', name: 'Français', flag: 'fr' },
] as const;

describe('language menu', () => {
	test('the language menu opens from the language icon, named by the app and naming the current language', () => {
		const out = renderToStaticMarkup(<LanguageMenu label="Langue" languages={languages} value="fr" onChange={() => undefined} />);
		expect(out).toContain('aria-label="Langue"');
		expect(out).toContain('aria-haspopup="menu"');
		expect(out).toContain('data-tip-sub="Français"');
		expect(out).toContain(renderToStaticMarkup(<LanguagesIcon />));
		const button = out.match(/<button[^>]*aria-haspopup[^>]*>([^]*?)<\/button>/)?.[1] ?? '';
		expect(button).not.toContain('x-flag');
	});

	test('each language shows its flag and its own name in its own language, the current one checked', () => {
		const out = renderToStaticMarkup(<LanguageMenu label="Language" languages={languages} value="fr" onChange={() => undefined} />);
		expect(out).toContain('<span lang="fr">Français</span>');
		expect(out).toContain('<span lang="en">English</span>');
		expect(out.match(/class="x-flag"/g)?.length).toBe(2);
		expect(out).toMatch(/aria-checked="true"[^>]*>[^]*?lang="fr"/);
	});
});
