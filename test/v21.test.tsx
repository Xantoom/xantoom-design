// The 0.21 additions: a dialog's title and actions stay in place while its content scrolls.
import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { Dialog } from '../src/react';

const noop = (): void => undefined;

describe('0.21', () => {
	test('the children scroll between the title and the actions, in every dialog', () => {
		for (const variant of [undefined, 'sheet', 'alert'] as const) {
			const out = renderToStaticMarkup(
				<Dialog open onClose={noop} title="Role" variant={variant} actions={<button>Save</button>}>
					<p>Long</p>
				</Dialog>,
			);
			expect(out).toContain('<div class="x-dialog-body"><p>Long</p></div><div class="x-dialog-actions">');
		}
	});

	test('a question without content has no empty body', () => {
		const out = renderToStaticMarkup(<Dialog open onClose={noop} title="Delete?" actions={<button>Delete</button>} />);
		expect(out).not.toContain('x-dialog-body');
	});

	test('a click outside asks closedby each time, so a form can refuse it once edited', async () => {
		const script = await Bun.file(`${import.meta.dir}/../src/xantoom.js`).text();
		expect(script).toMatch(/outside\(e\) && dialog\.getAttribute\('closedby'\) === 'any'/);
	});
});
