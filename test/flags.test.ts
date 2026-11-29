// xantoom-design/flags: every flag a decorative x-flag, drawn at its own ratio and cropped to 3:2 by the CSS.
import { describe, expect, test } from 'bun:test';
import { flag, flagDrawing, flags } from '../src/flags.js';

describe('flags', () => {
	test('each code gives a decorative x-flag with its own drawing', () => {
		expect(flags.length).toBeGreaterThan(0);
		for (const code of flags) {
			const svg = flag(code);
			expect(svg).toStartWith('<svg class="x-flag" ');
			expect(svg).toContain('aria-hidden="true"');
			expect(svg).toContain('preserveAspectRatio="xMidYMid slice"');
			expect(svg).toContain(flagDrawing(code).body);
		}
	});

	test('an unknown code throws', () => {
		expect(() => flag('xx' as never)).toThrow();
	});

	test('className adds to x-flag', () => {
		expect(flag('fr', { className: 'big' })).toStartWith('<svg class="x-flag big" ');
	});
});
