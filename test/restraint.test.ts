// Guards against the patterns the design system dropped in 0.8.0 (decoration in place of hierarchy).
import { describe, expect, test } from 'bun:test';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dir, '..');
const files = ['src/base.css', 'src/layout.css', 'src/utilities.css', 'src/motion.css', ...readdirSync(join(ROOT, 'src/components')).map((f) => `src/components/${f}`)];
const sources = await Promise.all(files.map(async (file) => ({ file, css: await Bun.file(join(ROOT, file)).text() })));
const find = (pattern: RegExp): string[] =>
	sources.flatMap(({ file, css }) => css.split('\n').flatMap((line, i) => (pattern.test(line) ? [`${file}:${i + 1}: ${line.trim()}`] : [])));

describe('restraint', () => {
	test('no coloured stripe on one side of a box', () => {
		expect(find(/border-inline-(start|end)\s*:\s*[2-9]px solid (?!transparent)/)).toEqual([]);
		// The same stripe drawn as an inset shadow on a side, or as a side border turned to the accent.
		expect(find(/inset -?[1-9]px 0 0/)).toEqual([]);
		expect(find(/border-inline-(start|end)(-color)?\s*:.*--x-accent/)).toEqual([]);
	});

	test('only layers over the page keep the wheel at their ends', () => {
		// overscroll-behavior: contain on a box in the page stops the page scrolling while the pointer is over it.
		const trapped = find(/overscroll-behavior:\s*(contain|none)/).filter((line) => !/src\/components\/(overlays|extras)\.css/.test(line));
		expect(trapped).toEqual([]);
	});

	test('a gradient fill starts under its border', () => {
		// From the padding box, a gradient repeats into a transparent border: a 1px seam of its other end.
		const seams = sources.flatMap(({ file, css }) =>
			css
				.split(/[{}]/)
				.filter((run) => /background-image:[^;]*(?:--x-fill\)|--_image)/.test(run) && /border(?:-color)?:[^;]*(?:transparent|var\(--_edge\))/.test(run))
				.filter((run) => !run.includes('background-origin: border-box'))
				.map((run) => `${file}: ${run.trim().slice(0, 60)}`),
		);
		expect(seams).toEqual([]);
	});

	test('type sizes come from the six steps', () => {
		expect(find(/--x-text-(lg|2xl|4xl)\b/)).toEqual([]);
	});

	test('spaces between elements come from the seven steps', () => {
		// 8 and 12 appear only as the old data-gap names in layout.css.
		expect(find(/--x-space-(5|8|12|24)\)/)).toEqual([]);
	});

	test('a card has an edge or a shadow, not both', () => {
		const card = sources.find((s) => s.file.endsWith('content.css'))?.css.match(/^\.x-card \{[\s\S]*?^\}/m)?.[0] ?? '';
		expect(card).toContain('border:');
		expect(card).not.toContain('box-shadow');
	});

	test('grid items keep their own height unless asked', () => {
		const grid = sources.find((s) => s.file.endsWith('layout.css'))?.css.match(/^\.x-grid \{[\s\S]*?^\}/m)?.[0] ?? '';
		expect(grid).toContain('align-items: start');
	});

	test('every flag has one 3:2 shape', () => {
		const flag = sources.find((s) => s.file.endsWith('content.css'))?.css.match(/^\.x-flag\.x-flag \{[\s\S]*?^\}/m)?.[0] ?? '';
		expect(flag).toContain('aspect-ratio: 3 / 2;');
	});

	test('everything clickable shows a pointer, nothing turns it back', async () => {
		// A clickable element never gets the arrow back, and a disabled one says so with not-allowed.
		expect(find(/cursor:\s*(default|auto)/)).toEqual([]);
		const reset = await Bun.file(join(ROOT, 'src/reset.css')).text();
		// The file input's own button sets its own cursor in every browser: the reset restates it.
		expect(reset).toMatch(/::file-selector-button,[^{]*\{\s*cursor: pointer;/);
	});
});
