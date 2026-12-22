// The 0.7 additions: tooltip pictures, and Select as a listbox of its own.
import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { PasswordInput, Select, SettingRow, Slider, Tooltip } from '../src/react';

const html = (node: React.ReactElement): string => renderToStaticMarkup(node);
const noop = (): void => undefined;
const source = (file: string): string => readFileSync(join(import.meta.dir, '..', file), 'utf8');

describe('tooltip pictures', () => {
	test('a picture or a cover is one more attribute on the trigger', () => {
		expect(html(<Tooltip content="France" img="/fr.svg"><span>FR</span></Tooltip>)).toBe('<span data-tip="France" data-tip-img="/fr.svg">FR</span>');
		expect(html(<Tooltip content="Dune" poster="/dune.jpg"><span>Dune</span></Tooltip>)).toContain('data-tip-poster="/dune.jpg"');
	});

	test('the script draws them and lets a tap show the tooltip of what is not a control', () => {
		const js = source('src/xantoom.js');
		expect(js).toContain('tipPoster ?? tipImg');
		expect(js).toMatch(/const TAP = 'a\[href\], button, input, select, textarea, label,/);
		expect(source('src/components/overlays.css')).toContain('& > img[data-poster]');
	});
});

describe('select', () => {
	const options = [
		{ value: 'place', label: 'Lieu', group: 'World' },
		{ value: 'event', label: 'Événement', detail: '12 elements', group: 'World' },
		{ value: 'note', label: 'Note', disabled: true, reason: 'Needs a plan' },
	] as const;

	test('a select-only combobox: named by its label, its value is what it shows', () => {
		const out = html(<Select label="Kind" value="event" onChange={noop} options={options} />);
		const id = /<label class="x-label" for="([^"]+)" id="\1-label">Kind<\/label>/.exec(out)?.[1];
		expect(id).toBeDefined();
		expect(out).toMatch(new RegExp(`id="${id}" class="x-select" role="combobox" aria-labelledby="${id}-label" aria-haspopup="listbox" aria-controls="[^"]+-list" aria-expanded="false"`));
		expect(out).toContain('<span class="x-select-value"');
		expect(out).toMatch(/class="x-menu" popover="auto"/);
		expect(out).toMatch(/role="listbox" tabindex="-1" aria-labelledby="[^"]+-label"/);
	});

	test('options carry the choice, their group, a second line, and a disabled one its reason', () => {
		const out = html(<Select label="Kind" value="event" onChange={noop} options={options} />);
		expect(out).toMatch(/<div role="group" aria-labelledby="([^"]+)"><div class="x-menu-label" id="\1">World<\/div>/);
		expect(out).toMatch(/role="option" aria-selected="true"[^>]*><span class="x-menu-text"><span>Événement<\/span><small>12 elements<\/small><\/span>/);
		expect(out).toMatch(/role="option" aria-selected="false" aria-disabled="true" data-tip="Needs a plan"/);
	});

	test('without a label it takes its name from aria-label, or from the SettingRow label by its id', () => {
		const alone = html(<Select aria-label="Sort" value="place" onChange={noop} options={options} variant="ghost" size="sm" bare />);
		const self = /<button type="button" id="([^"]+)"/.exec(alone)?.[1];
		expect(alone).toContain(`id="${self}" class="x-select" aria-label="Sort" role="combobox"`);
		expect(/<button[^>]*>/.exec(alone)?.[0]).not.toContain('aria-labelledby');
		expect(alone).toContain('data-variant="ghost" data-size="sm" data-bare=""');
		const row = html(<SettingRow label="Kind">{(control) => <Select {...control} value="place" onChange={noop} options={options} />}</SettingRow>);
		const id = /<label for="([^"]+)"/.exec(row)?.[1];
		expect(row).toContain(`id="${id}" class="x-select" role="combobox" aria-labelledby="${id}-label"`);
	});

	test('a long list gets its search only with a label for it', () => {
		const many = Array.from({ length: 12 }, (_, i) => ({ value: `v${i}`, label: `Option ${i}` }));
		expect(html(<Select aria-label="Pick" value="v0" onChange={noop} options={many} />)).not.toContain('type="search"');
		expect(html(<Select aria-label="Pick" value="v0" onChange={noop} options={many} search={{ label: 'Search', empty: 'None' }} />)).toContain('type="search" role="combobox" aria-label="Search"');
		expect(html(<Select aria-label="Pick" value="v0" onChange={noop} options={many.slice(0, 11)} search={{ label: 'Search', empty: 'None' }} />)).not.toContain('type="search"');
	});

	test('a name submits the choice with a form', () => {
		expect(html(<Select aria-label="Kind" name="kind" value="place" onChange={noop} options={options} />)).toContain('<input type="hidden" name="kind" value="place"/>');
	});
});

describe('avatar', () => {
	test('a decorative avatar is hidden, so the name beside it is read once', async () => {
		const { Avatar } = await import('../src/react');
		const out = html(<Avatar name="Mila Arnaud" seed="u-1" decorative />);
		expect(out).toContain('aria-hidden="true"');
		expect(out).not.toContain('role="img"');
		expect(html(<Avatar name="Mila Arnaud" />)).toContain('role="img" aria-label="Mila Arnaud"');
	});
});

describe('bare controls', () => {
	test('a number and a switch without a label render only the control, named by what they are given', async () => {
		const { NumberField, Switch } = await import('../src/react');
		const number = html(<NumberField id="keep" aria-describedby="keep-d" value={30} onChange={noop} min={1} max={365} unit="days" className="w-44" />);
		expect(number.startsWith('<div class="x-number w-44"')).toBe(true);
		expect(number).toContain('id="keep" aria-describedby="keep-d"');
		expect(number).not.toContain('x-field');
		expect(html(<Switch aria-label="Chat" checked onChange={noop} />)).toMatch(/^<input aria-label="Chat" type="checkbox"[^>]* role="switch" class="x-switch" checked=""\/>$/);
		expect(html(<Switch label="Chat" checked onChange={noop} />)).toContain('<label class="x-check">');
	});
});

describe('dialogs and tooltips', () => {
	test('a dialog closed by its own cleanup (StrictMode) does not report a close', () => {
		const dialog = source('src/react/dialog.tsx');
		expect(dialog).toContain('dropped.current = true;');
		expect(dialog).toMatch(/if \(dropped\.current\) \{\s*dropped\.current = false;\s*return;/);
	});

	test('a focused trigger shows its tooltip after the frame, not inside another popover show', () => {
		expect(source('src/xantoom.js')).toMatch(/focusin[\s\S]{0,200}requestAnimationFrame/);
	});
});

describe('tooltips, pickers and search', () => {
	test('a tooltip that would repeat the words on screen does not show', () => {
		expect(source('src/xantoom.js')).toContain('normalize(host.innerText) === normalize(text) && !isCut(host)) return hideTip();');
	});

	test('ColorPicker is the picker alone, and ColorField uses it', () => {
		const pickers = source('src/react/pickers.tsx');
		expect(pickers).toContain('export function ColorPicker(');
		expect(pickers).toContain('<ColorPicker value={value} onChange={onChange} labels={labels} />');
	});

	test('a Select search shows its label as a placeholder', () => {
		expect(source('src/react/pickers.tsx')).toMatch(/aria-label=\{search\.label\}\s*placeholder=\{search\.label\}/);
	});
});

describe('slider and password', () => {
	test('a Slider fills from its neutral value and names its value', () => {
		const out = html(<Slider label="Warmth" value={20} min={-100} max={100} neutral={0} format={(v) => `+${v}`} onChange={noop} />);
		expect(out).toContain('class="x-slider"');
		expect(out).toContain('--_low:50%;--_high:60%');
		expect(out).toContain('aria-valuetext="+20"');
	});

	test('a PasswordInput is the input and its show button', () => {
		const out = html(<PasswordInput labels={{ show: 'Show', hide: 'Hide' }} />);
		expect(out).toContain('class="x-password"');
		expect(out).toContain('type="password"');
		expect(out).toContain('aria-pressed="false"');
	});
});

describe('closed dialog', () => {
	test('a closed Dialog names no missing title or description', async () => {
		const { Dialog } = await import('../src/react');
		const closed = renderToStaticMarkup(<Dialog open={false} onClose={() => {}} title="Rename" description="Why" variant="alert" />);
		expect(closed).not.toContain('aria-labelledby');
		expect(closed).not.toContain('aria-describedby');
		const shown = renderToStaticMarkup(<Dialog open onClose={() => {}} title="Rename" />);
		expect(shown).toMatch(/aria-labelledby="([^"]+)"[\s\S]*<h1 id="\1"/);
	});
});
