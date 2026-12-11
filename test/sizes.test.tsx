// The 0.15 additions: compact and large text fields, answers (dd) wrapped without a lone last word, and (0.15.1)
// legible second lines in menus and the command palette's own placeholder colour.
import { describe, expect, test } from 'bun:test';
import { join } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { TextField } from '../src/react';

const ROOT = join(import.meta.dir, '..');
const read = (path: string): Promise<string> => Bun.file(join(ROOT, path)).text();

describe('sizes', () => {
	test('a text field takes a compact or large size', async () => {
		const forms = await read('src/components/forms.css');
		expect(forms).toContain('.x-input[data-size="sm"] {');
		expect(forms).toContain('.x-input[data-size="lg"] {');
		const out = renderToStaticMarkup(<TextField label="Scale" data-size="sm" />);
		expect(out).toContain('class="x-input" data-size="sm"');
	});

	test('answers in a description list wrap like paragraphs', async () => {
		expect(await read('src/base.css')).toContain(':where(p, li, dd, figcaption, blockquote) {\n\ttext-wrap: pretty;');
	});

	test('the second line of a menu item is muted, not faint', async () => {
		const overlays = await read('src/components/overlays.css');
		expect(overlays).toMatch(/& > small \{\n\t\t\tcolor: var\(--x-fg-muted\);/);
		expect(overlays).toMatch(/& > \[data-detail\] \{[^}]*color: var\(--x-fg-muted\);/);
	});

	test('the command palette sets its placeholder colour', async () => {
		expect(await read('src/components/extras.css')).toMatch(/& > input::placeholder \{\n\t\tcolor: var\(--x-fg-faint\);/);
	});
});
