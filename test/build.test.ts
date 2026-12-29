import { describe, expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { THEMES } from '../scripts/build.ts';
import { brand, brands } from '../src/brand.js';

const ROOT = join(import.meta.dir, '..');

describe('dist/ output', () => {
	test('base.css maps Catppuccin tokens onto standard shadcn/ui + Tailwind v4 variables', async () => {
		const css = await Bun.file(join(ROOT, 'dist/base.css')).text();
		for (const token of [
			'--background:',
			'--foreground:',
			'--card:',
			'--popover:',
			'--primary:',
			'--primary-foreground:',
			'--secondary:',
			'--muted:',
			'--muted-foreground:',
			'--accent:',
			'--destructive:',
			'--border:',
			'--input:',
			'--ring:',
			'--sidebar:',
			'--sidebar-primary:',
			'--radius:',
			'@theme inline',
			'@custom-variant dark',
		]) {
			expect(css).toContain(token);
		}
	});

	test('every theme generates a standalone stylesheet and an entry in all.css', async () => {
		const all = await Bun.file(join(ROOT, 'dist/themes/all.css')).text();
		for (const name of THEMES) {
			const file = join(ROOT, `dist/themes/${name}.css`);
			expect(existsSync(file)).toBe(true);
			const css = await Bun.file(file).text();
			expect(css).toContain('--primary:');
			expect(css).toContain('--radius:');
			expect(all).toContain(`[data-x-theme="${name}"]`);
		}
	});

	test('theme-head.js stays tiny for inline <head> usage', async () => {
		const bytes = await Bun.file(join(ROOT, 'dist/theme-head.js')).bytes();
		expect(bytes.length).toBeGreaterThan(100);
		expect(bytes.length).toBeLessThan(1024);
	});

	test('brand module renders every SVG with unique gradient IDs', () => {
		expect(brands.length).toBeGreaterThanOrEqual(4);
		for (const name of brands) {
			const a = brand(name, { size: 20, id: 'a' });
			const b = brand(name, { size: 20, id: 'b' });
			expect(a).toContain('<svg');
			expect(a).not.toBe(b);
		}
	});

	test('shadcn registry JSON items are built with embedded source content', async () => {
		const manifest = (await Bun.file(join(ROOT, 'dist/r/registry.json')).json()) as {
			items: { name: string }[];
		};
		expect(manifest.items.length).toBeGreaterThanOrEqual(5);
		for (const item of manifest.items) {
			const built = (await Bun.file(join(ROOT, `dist/r/${item.name}.json`)).json()) as {
				name: string;
				files: { content: string }[];
			};
			expect(built.name).toBe(item.name);
			expect(built.files[0]?.content.length).toBeGreaterThan(50);
		}
	});
});
