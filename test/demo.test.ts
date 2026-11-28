// The demo shows everything the design system offers, at the current version.
import { describe, expect, test } from 'bun:test';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dir, '..');
const read = (path: string): Promise<string> => Bun.file(join(ROOT, path)).text();
const html = await read('demo/index.html');
const react = await read('demo/react.tsx');
const reactSource = (await Promise.all(readdirSync(join(ROOT, 'src/react')).map((f) => read(`src/react/${f}`)))).join('\n');
const reference = await read('skills/xantoom-design/references/components.md');
const { version } = (await Bun.file(join(ROOT, 'package.json')).json()) as { version: string };

// Exports the demo does not render on their own: the page has its toast region already, and Popover and Menu
// provide CloseProvider themselves.
const NOT_RENDERED = new Set(['Toaster', 'CloseProvider']);

describe('demo', () => {
	test('shows the current version', () => {
		expect(html).toContain(`id="version">${version}<`);
		expect(html).toContain(`Version ${version}:`);
	});

	test('uses every class of the component reference', () => {
		const classes = new Set(reference.match(/\bx-[a-z0-9]+(?:-[a-z0-9]+)*/g));
		// A custom property (--x-…) is not a class; a class React draws counts when React renders it.
		const missing = [...classes].filter(
			(c) => !reference.includes(`--${c}`) && !new RegExp(`[\\s"'.]${c}[\\s"']`).test(html) && !reactSource.includes(`'${c}`) && !reactSource.includes(`"${c}`),
		);
		expect(missing).toEqual([]);
	});

	test('renders every React export', async () => {
		const index = await read('src/react/index.ts');
		const names = [...index.matchAll(/export \{([^}]*)\}/g)]
			.flatMap((m) => (m[1] ?? '').split(','))
			.map((n) => n.trim())
			.filter((n) => n !== '' && !n.startsWith('type '));
		const missing = names.filter((n) => !NOT_RENDERED.has(n) && !new RegExp(`\\b${n}\\b`).test(react.replace(/^import[\s\S]*?from 'xantoom-design\/react';/m, '')));
		expect(missing).toEqual([]);
	});
});
