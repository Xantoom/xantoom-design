// The demo shows everything the design system offers, at the current version.
import { describe, expect, test } from 'bun:test';
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const ROOT = join(import.meta.dir, '..');
const read = (path: string): Promise<string> => Bun.file(join(ROOT, path)).text();
const html = await read('demo/components.html');
const reactSource = (await Promise.all(readdirSync(join(ROOT, 'src/react')).map((f) => read(`src/react/${f}`)))).join('\n');
const SKILL = 'skills/xantoom-design';
const families = readdirSync(join(ROOT, SKILL, 'references/components')).map((f) => `${SKILL}/references/components/${f}`);
// Every other page of the demo: the showcase's home and the page types.
const PAGE_TYPES = readdirSync(join(ROOT, 'demo')).filter((f) => f.endsWith('.html') && f !== 'components.html');
const reference = (await Promise.all([`${SKILL}/references/components.md`, ...families].map(read))).join('\n');
const { version } = (await Bun.file(join(ROOT, 'package.json')).json()) as { version: string };

describe('demo', () => {
	test('shows the current version', () => {
		expect(html).toContain(`id="version" translate="no">${version}<`);
	});

	test('links the favicon with its hash', async () => {
		const hash = new Bun.CryptoHasher('sha256').update(await read('demo/favicon.svg')).digest('hex').slice(0, 8);
		expect(html).toContain(`favicon.svg?v=${hash}`);
	});

	test('the home shows every page', async () => {
		const home = await read('demo/index.html');
		expect(PAGE_TYPES.filter((name) => name !== 'index.html' && !home.includes(`src="./${name}"`))).toEqual([]);
	});

	test('translates every catalogue placeholder it uses', async () => {
		const { fr } = (await import('../demo/fr.js')) as { fr: Record<string, string> };
		for (const [en, text] of Object.entries(fr)) expect([en, [...text.matchAll(/\{\w+\}/g)].join()]).toEqual([en, [...en.matchAll(/\{\w+\}/g)].join()]);
	});

	test('has a French text for every English one of the pages', async () => {
		const { fr } = (await import('../demo/fr.js')) as { fr: Record<string, string> };
		// Names, codes and token names stay as they are in every language.
		const KEEP = /^(x-|sunken$|stage$|xantoom\.dev$|Vixion$|Vixely$|Vexode$|Vixeeny$|LTR$|RTL$|fill$|brand$|accent$|bg$|fg$|surface$|raised$|success$|warning$|danger$|info$|Aster$|Nyx$|Orin$|Vale$|Ilse$|Teo$|Mira$|Kai$|ASS$|SRT$|VTT$|MKV$|Opus$|FR$|MA$|YB$|LF$|HM$|Deutsch$|Italiano$|Español$|English$|Français$|Mila Arnaud$|Yanis Benali$|Léa Fontaine$|Hugo Marchal$|km [\d.]+$|[\w-]+\.(mp4|webm|srt|css)$)/;
		const ATTRS = ['aria-label', 'placeholder', 'data-tip', 'data-tip-sub', 'data-label-system', 'data-label-light', 'data-label-dark', 'data-close-label', 'title', 'alt'];
		const found = new Set<string>();
		let skip = 0;
		await new HTMLRewriter()
			.on('script, style, code, kbd, svg, [translate="no"], [lang]:not(html)', { element: (e) => { skip++; e.onEndTag(() => { skip--; }); } })
			.on('body *', {
				element: (e) => { if (!skip) for (const a of ATTRS) { const v = e.getAttribute(a); if (v) found.add(v.replace(/\s+/g, ' ').trim()); } },
				text: (t) => { const v = t.text.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); if (!skip && v) found.add(v); },
			})
			.transform(new Response(html + (await Promise.all(PAGE_TYPES.map((name) => read(`demo/${name}`)))).join('')))
			.text();
		const missing = [...found].filter((v) => /[a-z]{2}/i.test(v) && !KEEP.test(v) && !(v in fr));
		expect(missing).toEqual([]);
	});

	test('the catalogue shows every class of the component reference', async () => {
		const classes = new Set(reference.match(/(?<![\w-])x-[a-z0-9]+(?:-[a-z0-9]+)*/g));
		// A utility shows nothing by itself: the reference is enough. A custom property (--x-…) is not a class, and a
		// class React draws counts when React renders it.
		const utilities = await read('src/utilities.css');
		const missing = [...classes].filter(
			(c) =>
				!reference.includes(`--${c}`) && !utilities.includes(`.${c}`) && !new RegExp(`[\\s"'.]${c}[\\s"']`).test(html) && !reactSource.includes(`'${c}`) && !reactSource.includes(`"${c}`),
		);
		expect(missing).toEqual([]);
	});

	test('fills every React slot of the catalogue', async () => {
		const react = await read('demo/react.tsx');
		const slots = [...html.matchAll(/data-react="(\w+)"/g)].map(([, name]) => name ?? '');
		expect(slots.length).toBeGreaterThan(0);
		expect(slots.filter((name) => !react.includes(`${name}: <`))).toEqual([]);
	});

	test('the reference names every React export', async () => {
		const names = [...(await read('src/react/index.ts')).matchAll(/export \{([^}]*)\}/g)]
			.flatMap((m) => (m[1] ?? '').split(','))
			.map((n) => n.trim())
			.filter((n) => n !== '' && !n.startsWith('type '));
		expect(names.filter((n) => !new RegExp(`\\b${n}\\b`).test(reference))).toEqual([]);
	});
});

describe('skill', () => {
	const files = [...new Bun.Glob('**/*.md').scanSync(join(ROOT, SKILL))];

	test('every link leads to a file, and to a heading when it names one', async () => {
		const broken: string[] = [];
		for (const file of files)
			for (const [, link] of (await read(`${SKILL}/${file}`)).matchAll(/\]\((?!https?:)([^)\s]+)\)/g)) {
				const [path = '', heading] = (link ?? '').split('#');
				const target = path === '' ? file : join(dirname(file), path);
				const found = Bun.file(join(ROOT, SKILL, target));
				const slugs = (await found.exists()) ? [...(await found.text()).matchAll(/^#+ (.+)$/gm)].map((m) => (m[1] ?? '').toLowerCase().replaceAll(/[^\w\s-]/g, '').replaceAll(' ', '-')) : undefined;
				if (slugs === undefined || (heading !== undefined && !slugs.includes(heading))) broken.push(`${file}: ${link}`);
			}
		expect(broken).toEqual([]);
	});

	test('the entry point leads to every reference', async () => {
		const seen = new Set<string>();
		const follow = async (file: string): Promise<void> => {
			if (seen.has(file)) return;
			seen.add(file);
			for (const [, link] of (await read(`${SKILL}/${file}`)).matchAll(/\]\((?!https?:)([^)\s#]+)/g)) await follow(join(dirname(file), link ?? ''));
		};
		await follow('SKILL.md');
		expect(files.filter((file) => !seen.has(file))).toEqual([]);
	});

	test('names only classes the stylesheets have', async () => {
		const css = (await Promise.all(['src', 'src/components'].flatMap((dir) => readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.css')).map((f) => read(`${dir}/${f}`))))).join('\n');
		const unknown = new Set<string>();
		for (const file of files)
			for (const [name] of (await read(`${SKILL}/${file}`)).matchAll(/(?<![\w-])x-[a-z]+(?:-[a-z]+)*(?![\w-]*[:*])/g))
				if (!css.includes(`.${name}`) && !['x-default', 'x-lint-ignore'].includes(name)) unknown.add(`${file}: ${name}`);
		expect([...unknown]).toEqual([]);
	});

	test('follows its own punctuation', async () => {
		for (const file of files) expect([file, /[^`] — /.test(await read(`${SKILL}/${file}`))]).toEqual([file, false]);
	});
});
