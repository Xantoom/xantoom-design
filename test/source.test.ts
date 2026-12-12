// Rules the sources must keep (cheap guards for whoever edits them next).
import { describe, expect, test } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dir, '..');
const SRC = join(ROOT, 'src');
const sources = readdirSync(SRC, { recursive: true, encoding: 'utf8' })
	.filter((f) => f.endsWith('.css') && f !== 'tokens.css')
	.map((f) => ({ file: f, lines: readFileSync(join(SRC, f), 'utf8').split('\n') }));

/** Lines matching `pattern`, as `file:line`, skipping comments. */
const offenders = (pattern: RegExp, allow: (line: string) => boolean = () => false): string[] =>
	sources.flatMap(({ file, lines }) =>
		lines
			.map((line, i) => ({ line, at: `${file}:${i + 1}` }))
			.filter(({ line }) => !/^\s*(\/\*|\*)/.test(line) && pattern.test(line) && !allow(line))
			.map(({ at }) => at),
	);

describe('sources', () => {
	test('React components never write HTML strings (a page that requires Trusted Types refuses them)', () => {
		const files = readdirSync(join(SRC, 'react'));
		expect(files.filter((f) => /dangerouslySetInnerHTML=|\.(inner|outer)HTML|insertAdjacentHTML/.test(readFileSync(join(SRC, 'react', f), 'utf8')))).toEqual([]);
	});

	test('use logical properties (physical ones only where they must not flip)', () => {
		const physical = /^\s*(margin|padding|border)-(left|right|top|bottom)\b|^\s*(left|right|top|bottom):|text-align:\s*(left|right)/;
		// Safe-area insets are physical: the notch does not move in right-to-left.
		expect(offenders(physical, (line) => line.includes('safe-area-inset-left') || line.includes('safe-area-inset-right'))).toEqual([]);
	});

	test('never transition `all`', () => {
		expect(offenders(/transition(-property)?:\s*all\b/)).toEqual([]);
	});

	test('hold no raw colour outside the tokens (keywords and data-URI icons aside)', () => {
		expect(offenders(/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i, (line) => line.includes('data:image'))).toEqual([]);
	});

	test('give light-dark() colours only (anything else is invalid: a shadow in it renders none)', () => {
		const tokens = readFileSync(join(SRC, 'tokens.css'), 'utf8');
		expect(tokens.match(/light-dark\(\s*[^#\s][^,]*,/g) ?? []).toEqual([]);
		expect(offenders(/light-dark\(\s*\d/)).toEqual([]);
	});

	test('round corners by role alone: the four radii, round, or none', () => {
		// xs for marks, sm for controls, md for blocks, lg for windows; 999px and 50% for what is round by nature; 25% for an app tile.
		const allowed = /^(var\(--x-radius-(xs|sm|md|lg)\)|999px|50%|25%|inherit|0)$/;
		expect(offenders(/\bborder(-[a-z]+)*-radius:/, (line) => allowed.test(line.replace(/^.*radius:\s*/, '').replace(/;.*$/, '').trim()))).toEqual([]);
	});

	test('time transitions and one-off animations with the duration tokens (a loop, such as a spinner, keeps its own)', () => {
		// A loop's own pace is in seconds (a spinner, slowed under reduced motion); everything else is a token.
		expect(offenders(/\b(transition(-duration)?\s*:[^;]*\b\d*\.?\d+m?s\b|animation-duration\s*:\s*\d+ms)/)).toEqual([]);
	});

	test('fade what cannot be used with --x-disabled alone', () => {
		const files = sources.filter(({ file }) => file.endsWith('.css'));
		const raw = files.flatMap(({ file, lines }) =>
			lines.flatMap((line, i) => {
				if (!/opacity:\s*0?\.\d/.test(line)) return [];
				const before = lines.slice(Math.max(0, i - 4), i).join(' ');
				return /disabled/.test(before) ? [`${file}:${i + 1}`] : [];
			}),
		);
		expect(raw).toEqual([]);
	});

	test('never put :is() or :where() after a scrollbar pseudo-element (Chromium parses it but never matches)', () => {
		expect(offenders(/::-webkit-scrollbar[\w-]*:(is|where)\(/)).toEqual([]);
	});

	test('keep !important for `hidden` alone', () => {
		expect(offenders(/!important/, (line) => line.includes('display: none !important'))).toEqual([]);
	});
});

describe('tailwind bridge', () => {
	test('points only at variables the design system defines', () => {
		const defined = new Set(
			sources
				.flatMap(({ lines }) => lines)
				.concat(readFileSync(join(SRC, 'tokens.css'), 'utf8').split('\n'))
				.flatMap((line) => [...line.matchAll(/(--x-[\w-]+)\s*:/g)].map((m) => m[1])),
		);
		const used = [...readFileSync(join(SRC, 'tailwind.css'), 'utf8').matchAll(/var\((--x-[\w-]+)\)/g)].map((m) => m[1]);
		expect(used.filter((name) => !defined.has(name))).toEqual([]);
	});
});
