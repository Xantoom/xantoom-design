// Pure tests for `xantoom-design visual` argument parsing and report formatting.
import { describe, expect, test } from 'bun:test';
import { DEFAULT_THEMES, DEFAULT_VIEWPORTS, formatReport, parseArgs, parseViewports } from '../scripts/visual.ts';

describe('visual', () => {
	test('parses viewport specifications', () => {
		expect(parseViewports('phone=360x800,wide=1440x900')).toEqual([
			{ name: 'phone', width: 360, height: 800 },
			{ name: 'wide', width: 1440, height: 900 },
		]);
		expect(parseViewports('768x1024')).toEqual([{ name: '768x1024', width: 768, height: 1024 }]);
		expect(() => parseViewports('bad')).toThrow();
		expect(() => parseViewports('tiny=50x50')).toThrow();
	});

	test('parses CLI arguments with defaults and flags', () => {
		const defaults = parseArgs(['http://localhost:4318/demo/']);
		expect('help' in defaults).toBe(false);
		if (!('help' in defaults)) {
			expect(defaults.url).toBe('http://localhost:4318/demo/');
			expect(defaults.viewports).toEqual([...DEFAULT_VIEWPORTS]);
			expect(defaults.themes).toEqual([...DEFAULT_THEMES]);
			expect(defaults.full).toBe(false);
			expect(defaults.json).toBe(false);
		}

		const custom = parseArgs([
			'http://localhost:5173/',
			'--out',
			'/tmp/shots',
			'--viewports',
			'mobile=390x844',
			'--themes',
			'dark',
			'--full',
			'--json',
			'--baseline',
			'/tmp/base',
			'--session',
			's1',
		]);
		expect('help' in custom).toBe(false);
		if (!('help' in custom)) {
			expect(custom.outDir).toBe('/tmp/shots');
			expect(custom.viewports).toEqual([{ name: 'mobile', width: 390, height: 844 }]);
			expect(custom.themes).toEqual(['dark']);
			expect(custom.full).toBe(true);
			expect(custom.json).toBe(true);
			expect(custom.baselineDir).toBe('/tmp/base');
			expect(custom.session).toBe('s1');
		}

		expect(parseArgs(['--help'])).toEqual({ help: true });
		expect(() => parseArgs([])).toThrow();
		expect(() => parseArgs(['http://localhost:3000', '--unknown'])).toThrow();
	});

	test('formats clean and failing reports', () => {
		const text = formatReport({
			url: 'http://localhost:4318/demo/',
			outDir: '/tmp/v',
			elapsedMs: 420,
			ok: false,
			pageErrors: ['TypeError: boom'],
			states: [
				{
					name: 'phone-light',
					viewport: { name: 'phone', width: 360, height: 800 },
					theme: 'light',
					screenshot: '/tmp/v/phone-light.png',
					metrics: { vw: 360, scrollW: 360, overflowX: false, offender: null, fonts: 'loaded', brokenImages: 0 },
				},
				{
					name: 'phone-dark',
					viewport: { name: 'phone', width: 360, height: 800 },
					theme: 'dark',
					screenshot: '/tmp/v/phone-dark.png',
					metrics: { vw: 360, scrollW: 412, overflowX: true, offender: 'div.wide-card', fonts: 'loaded', brokenImages: 1 },
				},
			],
		});
		expect(text).toContain('phone-light (360x800, light): OK');
		expect(text).toContain('overflowX 412px > 360px (div.wide-card)');
		expect(text).toContain('1 broken image(s)');
		expect(text).toContain('TypeError: boom');
	});
});
