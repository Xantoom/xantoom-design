// WCAG 2.2 AA contrast for the signature and every theme, in both modes.
import { describe, expect, test } from 'bun:test';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { type Color, contrast, flatten, mix, type Token } from '../scripts/tokens.ts';

const ROOT = join(import.meta.dir, '..');
const load = async (file: string): Promise<Map<string, Token>> =>
	new Map(flatten(await Bun.file(join(ROOT, file)).json()).map((t) => [t.name, t]));

const base = await load('tokens/xantoom.tokens.json');
const MODES = ['light', 'dark'] as const;
type Mode = (typeof MODES)[number];

const color = (tokens: Map<string, Token>, name: string, mode: Mode): Color => {
	const token = tokens.get(name);
	if (token === undefined) throw new Error(`missing ${name}`);
	return (mode === 'dark' && token.dark !== undefined ? token.dark : token.value) as Color;
};

const SURFACES = ['--x-bg', '--x-surface', '--x-raised'];
const TEXT = 4.5;
const NON_TEXT = 3;

/** The text, the edges and the tones on the grounds of `base`: the signature's, or a theme's own. */
const legible = (name: string, base: Map<string, Token>): void => describe(name, () => {
	for (const mode of MODES) {
		for (const name of ['--x-fg', '--x-fg-muted', '--x-fg-faint', '--x-success', '--x-warning', '--x-danger', '--x-info'])
			test(`${name} is text-legible on every surface (${mode})`, () => {
				for (const surface of SURFACES)
					expect(contrast(color(base, name, mode), color(base, surface, mode))).toBeGreaterThanOrEqual(TEXT);
			});
		test(`control borders reach 3:1 on every surface (${mode})`, () => {
			for (const surface of SURFACES)
				expect(contrast(color(base, '--x-control-border', mode), color(base, surface, mode))).toBeGreaterThanOrEqual(NON_TEXT);
		});
		test(`chart series are legible on every surface and under their ink (${mode})`, () => {
			for (let n = 1; n <= 6; n++) {
				const series = color(base, `--x-series-${n}`, mode);
				for (const surface of SURFACES) expect(contrast(series, color(base, surface, mode))).toBeGreaterThanOrEqual(TEXT);
				expect(contrast(color(base, '--x-on-series', mode), series)).toBeGreaterThanOrEqual(TEXT);
			}
		});
		test(`badge text is legible on its own tint, for every tone and series (${mode})`, () => {
			// .x-badge: a 14 % tint of the tone, the text 75 % tone and 25 % foreground.
			const tones = ['--x-fg-muted', '--x-success', '--x-warning', '--x-danger', '--x-info'];
			for (let n = 1; n <= 6; n++) tones.push(`--x-series-${n}`);
			for (const name of tones) {
				const tone = color(base, name, mode);
				const text = mix(tone, color(base, '--x-fg', mode), 0.75);
				for (const surface of SURFACES)
					expect(contrast(text, mix(tone, color(base, surface, mode), 0.14))).toBeGreaterThanOrEqual(TEXT);
			}
		});
		test(`a menu item's second line is legible on the hover tint (${mode})`, () => {
			// .x-menu-text > small, [data-detail] and .x-command-detail: --x-fg-muted on --x-hover (6 % of the foreground).
			for (const surface of SURFACES) {
				const tint = mix(color(base, '--x-fg', mode), color(base, surface, mode), 0.06);
				expect(contrast(color(base, '--x-fg-muted', mode), tint)).toBeGreaterThanOrEqual(TEXT);
			}
		});
		test(`the live mark reads (${mode})`, () => {
			expect(contrast(color(base, '--x-on-live', mode), color(base, '--x-live', mode))).toBeGreaterThanOrEqual(TEXT);
		});
		test(`text on a danger fill is legible (${mode})`, () => {
			expect(contrast(color(base, '--x-on-danger', mode), color(base, '--x-danger', mode))).toBeGreaterThanOrEqual(TEXT);
		});
	}
});

legible('signature', base);

const themes = readdirSync(join(ROOT, 'tokens/themes')).filter((f) => f.endsWith('.tokens.json'));

for (const file of themes) {
	const theme = await load(`tokens/themes/${file}`);
	const whole = new Map([...base, ...theme]);
	legible(`${file}, its grounds`, whole);
	describe(file, () => {
		for (const mode of MODES) {
			test(`on-fill reads on every fill stop and the solid fill (${mode})`, () => {
				for (const stop of ['--x-fill-1', '--x-fill-2', '--x-fill-3', '--x-fill-solid'])
					expect(contrast(color(theme, '--x-on-fill', mode), color(theme, stop, mode))).toBeGreaterThanOrEqual(TEXT);
			});
			test(`on-accent reads on the accent (${mode})`, () => {
				expect(contrast(color(base, '--x-on-accent', mode), color(theme, '--x-accent', mode))).toBeGreaterThanOrEqual(TEXT);
			});
			test(`the accent is text-legible on every surface (${mode})`, () => {
				for (const surface of SURFACES)
					expect(contrast(color(theme, '--x-accent', mode), color(whole, surface, mode))).toBeGreaterThanOrEqual(TEXT);
			});
		}
		test('sets every theme token', () => {
			for (const name of ['--x-brand-1', '--x-brand-2', '--x-brand-3', '--x-fill-solid', '--x-on-fill', '--x-accent', '--x-shape-radius', '--x-shape-density', '--x-shape-picture-ratio'])
				expect(theme.has(name)).toBe(true);
		});
		test('fills with the logo\'s colours, the same in light and dark, the solid one among them', () => {
			const fills = ['--x-fill-1', '--x-fill-2', '--x-fill-3', '--x-fill-solid'].map((name) => theme.get(name));
			for (const fill of fills) expect(JSON.stringify(fill?.dark ?? fill?.value)).toBe(JSON.stringify(fill?.value));
			const stops = fills.slice(0, 3).map((fill) => JSON.stringify(fill?.value));
			expect(stops).toContain(JSON.stringify(fills[3]?.value));
		});
		test('keeps the shared density', () => {
			// Every app has one rhythm: a denser theme looked like a zoom when switching apps.
			expect(theme.get('--x-shape-density')?.value).toBe(1);
		});
	});
}
