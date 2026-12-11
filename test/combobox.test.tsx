// The 0.14 additions: a combobox searched by the app, icons in its options, and a label for screen readers only.
import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { Combobox } from '../src/react';

const noop = (): void => undefined;

describe('combobox', () => {
	test('combobox: a hidden label stays in the markup for assistive technology', () => {
		const out = renderToStaticMarkup(
			<Combobox label="Link a page" hideLabel value={null} onChange={noop} onQuery={noop} options={[]} empty="None" />,
		);
		expect(out).toContain('class="x-label x-visually-hidden"');
		expect(out).toContain('>Link a page</label>');
		expect(out).toContain('role="combobox"');
	});

	test('combobox: options show their icon', () => {
		const out = renderToStaticMarkup(
			<Combobox
				label="Place"
				value={null}
				onChange={noop}
				onQuery={noop}
				options={[{ value: 'a', label: 'Aster', icon: <svg data-icon="" /> }]}
				empty="None"
			/>,
		);
		expect(out).toContain('<svg data-icon=""></svg>Aster');
	});
});
