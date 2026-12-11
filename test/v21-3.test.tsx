// 0.21.3: logos and flags are React elements, drawn exactly as their SVG strings.
import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup as html } from 'react-dom/server';
import { brand, brands } from '../src/brand.js';
import { flag, flags } from '../src/flags.js';
import { Brand, Flag } from '../src/react';

/** Every element with its attributes sorted, so that only the drawing counts. */
const shape = (svg: string): string[] =>
	[...svg.matchAll(/<(\/?[a-zA-Z]+)([^>]*?)\/?>/g)]
		.filter(([, name = '']) => !name.startsWith('/'))
		.map(([, name, attributes = '']) => `${name} ${[...attributes.matchAll(/[\w:-]+="[^"]*"/g)].map(String).toSorted().join(' ')}`);

describe('React drawings', () => {
	test('a logo is its SVG string', () => {
		for (const name of brands) {
			const drawn = html(<Brand name={name} size={24} />);
			const id = /id="g-([^"]+)"/.exec(drawn)?.[1];
			expect(id).toBeString();
			expect(shape(drawn.slice(drawn.indexOf('<svg')))).toEqual(shape(brand(name, { size: 24, id })));
		}
	});

	test('a flag is its SVG string', () => {
		for (const code of flags) expect(shape(html(<Flag code={code} className="a" />))).toEqual(shape(flag(code, { className: 'a' })));
	});

	test('a label names the logo, whatever its characters', () => {
		const drawn = html(<Brand name="vexode" label={'A > "B"'} />);
		expect(drawn).toContain('role="img"');
		expect(drawn).toContain('aria-label="A &gt; &quot;B&quot;"');
		expect(drawn).not.toContain('aria-hidden');
	});
});
