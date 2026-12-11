// What a person types and picks in the React fields, and what a form sends.
import { describe, expect, test } from 'bun:test';
import { one, render, text } from './browser';
import { type ReactElement, useState } from 'react';
import { Button, ColorPicker, Combobox, FacetFilter, NumberField, Select, Slider } from 'xantoom-design/react';

const COUNTRIES = [
	{ value: 'fr', label: 'France' },
	{ value: 'de', label: 'Germany', disabled: true },
	{ value: 'es', label: 'Spain' },
];
const sent = (): Record<string, unknown> => Object.fromEntries(new FormData(one<HTMLFormElement>('form')));

function Country({ onClear = false, first = 'fr' as string | null }): ReactElement {
	const [value, setValue] = useState(first);
	return (
		<form>
			<Combobox label="Country" name="country" value={value} onChange={setValue} onClear={onClear ? () => setValue(null) : undefined} options={COUNTRIES} empty="None" />
		</form>
	);
}

describe('Combobox', () => {
	test('a form receives the value, not the label', async () => {
		await render(<Country />);
		expect(sent()).toEqual({ country: 'fr' });
	});

	test('typing filters, Enter picks', async () => {
		const user = await render(<Country />);
		await user.clear(one('[role=combobox]'));
		await user.type(one('[role=combobox]'), 'spa{Enter}');
		expect(one<HTMLInputElement>('[role=combobox]').value).toBe('Spain');
		expect(sent()).toEqual({ country: 'es' });
	});

	test('the arrow keys pass over a disabled option', async () => {
		const user = await render(<Country />);
		await user.click(one('[role=combobox]'));
		await user.keyboard('{ArrowDown}{Enter}');
		expect(sent()).toEqual({ country: 'es' });
	});

	test('what was picked keeps its name once a remote search answers something else', async () => {
		function Remote(): ReactElement {
			const [value, setValue] = useState<string | null>(null);
			const [found, setFound] = useState<typeof COUNTRIES>([]);
			return <Combobox label="Country" value={value} onChange={setValue} onQuery={(q) => setFound(q ? COUNTRIES.filter((c) => c.label.toLowerCase().includes(q)) : [])} options={found} empty="None" />;
		}
		const user = await render(<Remote />);
		await user.type(one('[role=combobox]'), 'spain{Enter}');
		expect(one<HTMLInputElement>('[role=combobox]').value).toBe('Spain');
	});

	test('emptied and left, it clears the choice when the app allows it', async () => {
		const user = await render(<Country onClear />);
		await user.clear(one('[role=combobox]'));
		await user.tab();
		expect(one<HTMLInputElement>('[role=combobox]').value).toBe('');
		const strict = await render(<Country />);
		await strict.clear(one('[role=combobox]'));
		await strict.tab();
		expect(one<HTMLInputElement>('[role=combobox]').value).toBe('France');
	});
});

describe('Select', () => {
	function Plan(): ReactElement {
		const [value, setValue] = useState('');
		return (
			<form>
				<Select label="Plan" name="plan" required placeholder="Choose a plan" value={value} onChange={setValue} options={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} />
			</form>
		);
	}

	test('required: the form refuses it until a choice is made, and says it is required', async () => {
		const user = await render(<Plan />);
		const button = one('.x-select');
		expect(button.textContent).toBe('Choose a plan');
		expect(button.getAttribute('aria-required')).toBe('true');
		expect(document.querySelectorAll('.x-field [required]')).toHaveLength(1);
		expect(one<HTMLFormElement>('form').checkValidity()).toBe(false);
		await user.click(button);
		await user.click(text('[role=option]', 'Pro'));
		expect(one<HTMLFormElement>('form').checkValidity()).toBe(true);
		expect(sent()).toEqual({ plan: 'pro' });
	});

	test('typing the first letters goes to an option', async () => {
		const user = await render(<Plan />);
		await user.click(one('.x-select'));
		await user.keyboard('pr{Enter}');
		expect(sent()).toEqual({ plan: 'pro' });
	});
});

describe('NumberField', () => {
	const Amount = ({ first, format, step }: { first: number; format?: Intl.NumberFormatOptions; step?: number }): ReactElement => {
		const [value, setValue] = useState(first);
		return (
			<>
				<NumberField aria-label="Amount" value={value} onChange={setValue} format={format} step={step} />
				<output>{value}</output>
			</>
		);
	};
	const retype = async (user: Awaited<ReturnType<typeof render>>, words: string): Promise<string | null> => {
		await user.clear(one('[role=spinbutton]'));
		await user.type(one('[role=spinbutton]'), `${words}{Enter}`);
		return one('output').textContent;
	};

	test('a percentage is read back as it is shown', async () => {
		const user = await render(<Amount first={0.5} step={0.01} format={{ style: 'percent' }} />);
		expect(one<HTMLInputElement>('[role=spinbutton]').value).toBe('50%');
		expect(await retype(user, '60%')).toBe('0.6');
		expect(await retype(user, '65')).toBe('0.65');
	});

	test('a price too, with or without its sign', async () => {
		const user = await render(<Amount first={12} step={0.01} format={{ style: 'currency', currency: 'EUR' }} />);
		expect(await retype(user, '€1,234.50')).toBe('1234.5');
		expect(await retype(user, '-3.5')).toBe('-3.5');
		expect(await retype(user, 'abc')).toBe('-3.5');
	});

	test('it writes numbers in the language of the page', async () => {
		await render(<Amount first={1234.5} step={0.1} />, 'fr');
		expect(one<HTMLInputElement>('[role=spinbutton]').value.replaceAll(/\s/g, ' ')).toBe('1 234,5');
	});
});

describe('Slider', () => {
	test('one change is one commit, and no change is none', async () => {
		const commits: number[] = [];
		function Volume(): ReactElement {
			const [value, setValue] = useState(20);
			return <Slider label="Volume" value={value} onChange={setValue} onCommit={() => commits.push(value)} neutral={50} reset="Reset" />;
		}
		const user = await render(<Volume />);
		const range = one<HTMLInputElement>('input[type=range]');
		await user.click(range);
		await user.tab();
		expect(commits).toHaveLength(0);
		const { act } = await import('react');
		const slide = async (to: string): Promise<void> => {
			await act(async () => {
				Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(range, to);
				range.dispatchEvent(new Event('input', { bubbles: true }));
			});
		};
		await slide('30');
		await act(async () => range.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })));
		await act(async () => {
			range.focus();
			range.blur();
		});
		expect(commits).toHaveLength(1);
		await user.click(one('button'));
		expect(commits).toHaveLength(2);
	});
});

describe('Button', () => {
	test('busy, it submits nothing, without the script', async () => {
		let sends = 0;
		const form = (busy: boolean): ReactElement => (
			<form
				onSubmit={(event) => {
					event.preventDefault();
					sends += 1;
				}}
			>
				<Button type="submit" busy={busy}>
					Save
				</Button>
			</form>
		);
		let user = await render(form(true));
		await user.click(one('button'));
		expect(sends).toBe(0);
		user = await render(form(false));
		await user.click(one('button'));
		expect(sends).toBe(1);
	});
});

describe('FacetFilter', () => {
	test('the search ignores accents and case', async () => {
		const options = ['Événement', 'Lieu', 'Objet', 'Personnage', 'Carte', 'Langue', 'Peuple'].map((label) => ({ value: label, label }));
		const user = await render(<FacetFilter label="Type" options={options} selected={[]} onChange={() => undefined} search={{ label: 'Search', clearLabel: 'Clear', noMatch: 'None' }} />);
		await user.click(text('button', 'Type'));
		await user.type(one('[type=search]'), 'evene');
		expect([...document.querySelectorAll('.x-facet label')].map((l) => l.textContent)).toEqual(['Événement']);
	});
});

describe('ColorPicker', () => {
	test('reads its percentages in the language of the page', async () => {
		await render(<ColorPicker value="#ff0000" onChange={() => undefined} labels={{ plane: 'Plane', hue: 'Hue', hex: 'Hex' }} />);
		expect(one('[role=slider]').getAttribute('aria-valuetext')).toBe('100%, 100%');
	});
});
