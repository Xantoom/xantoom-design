// The 0.21 additions: a dialog's title and actions stay in place while its content scrolls.
import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { Dialog } from '../src/react';
import { exited } from '../src/xantoom.js';

const noop = (): void => undefined;

describe('dialogs', () => {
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

	test('what a closed element holds waits for its own exit, never for an animation inside it', async () => {
		let end = (): void => undefined;
		const exit = { finished: new Promise<void>((resolve) => (end = resolve)) };
		const asked: unknown[] = [];
		const element = { getAnimations: (options: unknown) => (asked.push(options), [exit]) } as unknown as HTMLElement;
		let done = false;
		const waiting = exited(element).then(() => (done = true));
		await Bun.sleep(5);
		expect(done).toBe(false);
		end();
		await waiting;
		expect(asked).toEqual([{ subtree: false }]);
	});

	test('a dialog keeps its content, and its parent, until its exit ends', async () => {
		const source = await Bun.file(`${import.meta.dir}/../src/react/dialog.tsx`).text();
		expect(source).toMatch(/exited\(dialog\)\.then\(\(\) => \{[^}]*setShown\(false\);\s*onClose\(\);/);
	});

	test('a site bar folds its name, never the logo React wraps in a span', async () => {
		const css = await Bun.file(`${import.meta.dir}/../src/components/site.css`).text();
		expect(css).not.toContain('span:not(.x-tile)');
		expect(css).toContain('span:not(.x-tile, :has(> svg))');
	});
});
