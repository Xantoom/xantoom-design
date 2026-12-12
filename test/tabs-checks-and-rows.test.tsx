// The 0.12 additions: Tabs, Checks, series badges, VirtualRows fit and narrow, scrolling sheets.
import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { Checks, Dialog, Tabs, VirtualRows } from '../src/react';

const html = (node: React.ReactElement): string => renderToStaticMarkup(node);
const noop = (): void => undefined;
const css = async (path: string): Promise<string> => Bun.file(new URL(`../src/components/${path}`, import.meta.url)).text();

describe('tabs, checks and rows', () => {
	test('tabs: one tab stop, the shown panel only', () => {
		const out = html(<Tabs label="Account" tabs={[{ id: 'a', label: 'A', panel: <p>first</p> }, { id: 'b', label: 'B', panel: <p>second</p> }]} value="b" onChange={noop} />);
		expect(out).toContain('role="tablist" aria-label="Account"');
		expect(out.match(/role="tab"[^>]*tabindex="0"/g)?.length).toBe(1);
		expect(out).toMatch(/aria-selected="true"[^>]*>B</);
		expect(out).toContain('second');
		expect(out).not.toContain('first');
	});

	test('checks: ticked boxes in a fieldset, the hint tied to it', () => {
		const out = html(<Checks legend="Plans" hint="None: all" value={['pro']} onChange={noop} options={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} />);
		const id = /<p class="x-hint" id="([^"]+)"/.exec(out)?.[1];
		expect(out).toContain(`<fieldset class="x-fieldset" aria-describedby="${id}"><legend>Plans</legend>`);
		expect(out).toContain('<input type="checkbox" class="x-checkbox" checked=""/>Pro');
		expect(out).toContain('<input type="checkbox" class="x-checkbox"/>Free');
	});

	test('a series badge takes the series colour; a sheet scrolls its body', async () => {
		expect(await css('content.css')).toMatch(/&\[data-series\] \{\s*--_tone: var\(--x-accent\);/);
		const out = html(<Dialog open={false} onClose={noop} variant="sheet" title="Filters" />);
		expect(out).toContain('data-variant="sheet"');
		expect(await css('overlays.css')).toContain('.x-dialog-body {');
		// The sheet's children keep their height, but not the body, which must shrink to scroll.
		expect(await css('overlays.css')).toContain('& > :not(.x-dialog-body) {');
	});

	test('rows: fit and a narrow layout', () => {
		const out = html(<VirtualRows count={3} rowHeight={40} label="Rows" fit columns="1fr 1fr" narrow={{ columns: '1fr' }} header={(narrow) => (narrow ? 'small' : 'wide')} render={() => null} />);
		expect(out).toContain('data-fit=""');
		// Before it is measured, the list is wide.
		expect(out).toContain('wide');
		expect(out).toContain('--x-columns:1fr 1fr');
	});
});
