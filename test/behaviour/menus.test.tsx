// Menus, submenus, context menus and the tree, from the keyboard and the pointer.
import { describe, expect, test } from 'bun:test';
import { isOpen, one, page, render, text, wait } from './browser';
import { Button, Menu, MenuItem, Tabs } from 'xantoom-design/react';
import { enhance } from 'xantoom-design/js';

const focused = (): string | undefined => document.activeElement?.textContent?.trim();

describe('Menu', () => {
	let ran: string[] = [];
	const actions = (
		<>
			<MenuItem onSelect={() => ran.push('rename')}>Rename</MenuItem>
			<MenuItem
				items={
					<>
						<MenuItem onSelect={() => ran.push('pdf')}>PDF</MenuItem>
						<MenuItem onSelect={() => ran.push('text')}>Plain text</MenuItem>
					</>
				}
			>
				Export
			</MenuItem>
			<MenuItem disabled>Erase</MenuItem>
			<MenuItem onSelect={() => ran.push('event')}>Événement</MenuItem>
		</>
	);
	const menu = (
		<Menu label="Actions" trigger={(props) => <Button {...props}>Open</Button>}>
			{actions}
		</Menu>
	);

	test('letters go to a name, accents ignored, the same one to the next', async () => {
		const user = await render(menu);
		await user.click(text('button', 'Open'));
		expect(focused()).toBe('Rename');
		await user.keyboard('e');
		expect(focused()).toBe('Export');
		await wait(750);
		await user.keyboard('e');
		expect(focused()).toBe('Événement');
	});

	test('the right arrow goes into a submenu, the left one back to its item, a choice closes everything', async () => {
		ran = [];
		const user = await render(menu);
		await user.click(text('button', 'Open'));
		await user.keyboard('{ArrowDown}{ArrowRight}');
		expect(focused()).toBe('PDF');
		await user.keyboard('{ArrowLeft}');
		expect(focused()).toBe('Export');
		expect(isOpen(one('[aria-label="Actions"]'))).toBe(true);
		await user.keyboard('{ArrowRight}{ArrowDown}{Enter}');
		await wait(0);
		expect(ran).toEqual(['text']);
		expect(isOpen(one('[aria-label="Actions"]'))).toBe(false);
		expect(focused()).toBe('Open');
	});

	test('Escape closes the submenu first', async () => {
		const user = await render(menu);
		await user.click(text('button', 'Open'));
		await user.keyboard('{ArrowDown}{ArrowRight}{Escape}');
		expect(isOpen(one('[aria-label="Actions"]'))).toBe(true);
		expect(focused()).toBe('Export');
	});

	test('the pointer resting on an item opens its submenu, another item closes it', async () => {
		const user = await render(menu);
		await user.click(text('button', 'Open'));
		await user.hover(text('[role=menuitem]', 'Export'));
		await wait(220);
		const sub = text('[role=menuitem]', 'PDF').closest('.x-menu');
		expect(isOpen(sub)).toBe(true);
		await user.hover(text('[role=menuitem]', 'Rename'));
		await wait(220);
		expect(isOpen(sub)).toBe(false);
	});

});

describe('Tabs', () => {
	test('the script leaves React’s tabs alone', async () => {
		const user = await render(<Tabs label="Views" tabs={[{ id: 'a', label: 'One', panel: 'First' }, { id: 'b', label: 'Two', panel: 'Second' }]} />);
		enhance(document);
		await user.click(text('[role=tab]', 'One'));
		await user.keyboard('{ArrowRight}');
		expect(focused()).toBe('Two');
		expect(document.querySelectorAll('[role=tabpanel]:not([hidden])')).toHaveLength(1);
		expect(one('[role=tabpanel]:not([hidden])').textContent).toBe('Second');
	});

	test('plain tabs: the arrow keys move and show', async () => {
		const user = await page(`<div class="x-tabs"><div class="x-tablist" role="tablist"><button class="x-tab" role="tab" id="t1" aria-selected="true">One</button>
			<button class="x-tab" role="tab" id="t2" aria-selected="false">Two</button></div><div role="tabpanel" aria-labelledby="t1">First</div><div role="tabpanel" aria-labelledby="t2" hidden>Second</div></div>`);
		enhance(document);
		await user.click(one('#t1'));
		await user.keyboard('{ArrowRight}');
		expect(focused()).toBe('Two');
		expect(one('[role=tabpanel]:not([hidden])').textContent).toBe('Second');
	});
});

