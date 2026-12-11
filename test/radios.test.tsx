// The 0.20 additions: a list of choices with what each one does, and the recessed grounds in Tailwind.
import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { Radios } from '../src/react';

const noop = (): void => undefined;

describe('radios', () => {
	const out = renderToStaticMarkup(
		<Radios
			legend="Encoding"
			hideLegend
			value="copy"
			onChange={noop}
			options={[
				{ value: 'copy', label: 'Original', detail: 'MKV', description: 'Nothing is encoded again.' },
				{ value: 'encode', label: 'Convert' },
				{ value: 'sound', label: 'Sound only', description: 'The sound in a file.', disabled: true, reason: 'This video has no sound.' },
			]}
		/>,
	);
	const rows = out.match(/<label[^]*?<\/label>/g) ?? [];

	test('each radio is named by its label alone, the rest describes it', () => {
		const id = rows[0]?.match(/aria-labelledby="([^"]+)"/)?.[1];
		expect(rows[0]).toContain(`<span id="${id}">Original</span>`);
		const about = rows[0]?.match(/aria-describedby="([^"]+)"/)?.[1]?.split(' ') ?? [];
		expect(about).toHaveLength(2);
		for (const part of about) expect(rows[0]).toContain(`id="${part}"`);
		expect(rows[1]).not.toContain('aria-describedby');
		expect(rows[1]).not.toContain('<small');
	});

	test('a locked choice says why in place of what it does', () => {
		expect(rows[2]).toContain('data-locked');
		expect(rows[2]).toContain('This video has no sound.');
		expect(rows[2]).not.toContain('The sound in a file.');
		expect(rows[0]).not.toContain('data-locked');
	});

	test('one group, one choice, its legend kept for assistive technology', () => {
		expect(new Set(out.match(/ name="[^"]+"/g)).size).toBe(1);
		expect(out.match(/checked=""/g)).toHaveLength(1);
		expect(out).toContain('<legend class="x-visually-hidden">Encoding</legend>');
	});

	test('Tailwind has the recessed grounds', async () => {
		const css = await Bun.file(`${import.meta.dir}/../src/tailwind.css`).text();
		for (const name of ['stage', 'sunken', 'sunken-strong']) expect(css).toContain(`--color-${name}: var(--x-${name});`);
	});
});
