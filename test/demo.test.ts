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

	test('links the favicon with its hash', async () => {
		const hash = new Bun.CryptoHasher('sha256').update(await read('demo/favicon.svg')).digest('hex').slice(0, 8);
		expect(html).toContain(`favicon.svg?v=${hash}`);
	});

	test('translates every catalogue placeholder it uses', async () => {
		const { fr } = (await import('../demo/i18n.js')) as { fr: Record<string, string> };
		for (const [en, text] of Object.entries(fr)) expect([en, [...text.matchAll(/\{\w+\}/g)].join()]).toEqual([en, [...en.matchAll(/\{\w+\}/g)].join()]);
	});

	test('has a French text for every English one of the page', async () => {
		const { fr } = (await import('../demo/i18n.js')) as { fr: Record<string, string> };
		// Names, codes and token names stay as they are in every language.
		const KEEP = /^(x-|sunken$|stage$|xantoom\.dev$|Vixion$|Vixely$|Vexode$|Vixeeny$|LTR$|RTL$|fill$|brand$|accent$|bg$|surface$|raised$|success$|warning$|danger$|info$|Aster$|Nyx$|Orin$|Vale$|Ilse$|Teo$|Mira$|Kai$|ASS$|SRT$|VTT$|FR$|MA$|YB$|LF$|HM$|Deutsch$|Italiano$|Español$|English$|Français$|Mila Arnaud$|Yanis Benali$|Léa Fontaine$|Hugo Marchal$|[\w-]+\.(mp4|webm|srt)$)/;
		const ATTRS = ['aria-label', 'placeholder', 'data-tip', 'data-tip-sub', 'data-label-system', 'data-label-light', 'data-label-dark', 'data-close-label', 'title', 'alt'];
		const found = new Set<string>();
		let skip = 0;
		await new HTMLRewriter()
			.on('script, style, code, kbd, svg, [translate="no"], [lang]:not(html)', { element: (e) => { skip++; e.onEndTag(() => { skip--; }); } })
			.on('body *', {
				element: (e) => { if (!skip) for (const a of ATTRS) { const v = e.getAttribute(a); if (v) found.add(v.replace(/\s+/g, ' ').trim()); } },
				text: (t) => { const v = t.text.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); if (!skip && v) found.add(v); },
			})
			.transform(new Response(html + (await read('demo/404.html'))))
			.text();
		const missing = [...found].filter((v) => /[a-z]{2}/i.test(v) && !KEEP.test(v) && !(v in fr));
		expect(missing).toEqual([]);
	});

	test('uses every class of the component reference', () => {
		const classes = new Set(reference.match(/(?<![\w-])x-[a-z0-9]+(?:-[a-z0-9]+)*/g));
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
