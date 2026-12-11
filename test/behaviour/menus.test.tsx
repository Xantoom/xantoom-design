// Menus, submenus, context menus and the tree, from the keyboard and the pointer.
import { describe, expect, test } from 'bun:test';
import { isOpen, one, page, render, text, wait } from './browser';
import { type ReactElement, useState } from 'react';
import { Button, ContextMenu, Menu, MenuItem, Tabs, Tree, type TreeMove, type TreeNode } from 'xantoom-design/react';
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

	test('a right click opens the menu of what is under it, a field keeps the browser’s', async () => {
		ran = [];
		await render(
			<ContextMenu label="Page" items={actions}>
				<div id="row">
					A page <input />
				</div>
			</ContextMenu>,
		);
		const press = (target: Element): boolean => target.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: 40, clientY: 60 }));
		expect(press(one('input'))).toBe(true);
		expect(isOpen(one('[aria-label="Page"]'))).toBe(false);
		expect(press(one('#row'))).toBe(false);
		expect(isOpen(one('[aria-label="Page"]'))).toBe(true);
		expect(focused()).toBe('Rename');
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

describe('Tree', () => {
	const PAGES: TreeNode[] = [
		{ id: 'places', label: 'Places', children: [{ id: 'port', label: 'Port' }, { id: 'tower', label: 'Tower' }] },
		{ id: 'people', label: 'People', actions: <button type="button">More</button> },
		{ id: 'notes', label: 'Notes', folder: true },
	];
	let moves: [string, TreeMove][] = [];
	let names: [string, string][] = [];
	let opened: string[] = [];
	const Pages = (): ReactElement => {
		const [expanded, setExpanded] = useState(['places']);
		return (
			<Tree
				label="Pages"
				nodes={PAGES}
				expanded={expanded}
				onExpandedChange={(ids) => {
					opened = ids;
					setExpanded(ids);
				}}
				onMove={(id, to) => moves.push([id, to])}
				onRename={(id, name) => names.push([id, name])}
				renameLabel="Name"
			/>
		);
	};
	const item = (name: string): HTMLElement => text('.x-tree-row > span', name).closest('li') as HTMLElement;

	test('each row is named by its label alone', async () => {
		await render(<Pages />);
		expect(document.getElementById(item('People').getAttribute('aria-labelledby') ?? '')?.textContent).toBe('People');
	});

	test('letters go to a name; a folder not loaded yet says it opens', async () => {
		const user = await render(<Pages />);
		await user.click(item('Port').querySelector('.x-tree-row') as Element);
		await user.keyboard('n');
		expect(document.activeElement).toBe(item('Notes'));
		await user.keyboard('{ArrowRight}');
		expect(opened).toEqual(['places', 'notes']);
	});

	test('F2 renames, Enter keeps, Escape gives up', async () => {
		names = [];
		const user = await render(<Pages />);
		await user.click(item('Port').querySelector('.x-tree-row') as Element);
		await user.keyboard('{F2}');
		expect(document.activeElement).toBe(one('input'));
		await user.keyboard('Harbour{Enter}');
		expect(names).toEqual([['port', 'Harbour']]);
		expect(document.activeElement).toBe(item('Port'));
		await user.keyboard('{F2}Nothing{Escape}');
		expect(names).toHaveLength(1);
	});

	test('Alt and the arrows move a row', async () => {
		moves = [];
		const user = await render(<Pages />);
		await user.click(item('Tower').querySelector('.x-tree-row') as Element);
		await user.keyboard('{Alt>}{ArrowUp}{ArrowRight}{ArrowLeft}{/Alt}');
		expect(moves).toEqual([
			['tower', { parent: 'places', after: null }],
			['tower', { parent: 'port', after: null }],
			['tower', { parent: null, after: 'places' }],
		]);
	});

	test('dragged: after a row, into one, never into itself', async () => {
		moves = [];
		await render(<Pages />);
		const { act } = await import('react');
		const row = (name: string): HTMLElement => item(name).querySelector('.x-tree-row') as HTMLElement;
		const drag = async (type: string, on: HTMLElement, y = 0): Promise<void> => {
			on.getBoundingClientRect = () => ({ top: 0, height: 100, left: 0, right: 0, bottom: 100, width: 0, x: 0, y: 0 }) as DOMRect;
			const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientY: y });
			Object.defineProperty(event, 'dataTransfer', { value: { setData: () => undefined, types: [] } });
			await act(async () => on.dispatchEvent(event));
		};
		for (const [from, to, y] of [['People', 'Port', 90], ['People', 'Tower', 50], ['Places', 'Port', 50], ['People', 'Port', 5]] as const) {
			await drag('dragstart', row(from));
			await drag('dragover', row(to), y);
			await drag('drop', row(to), y);
			await drag('dragend', row(from));
		}
		expect(moves).toEqual([
			['people', { parent: 'places', after: 'port' }],
			['people', { parent: 'tower', after: null }],
			['people', { parent: 'places', after: null }],
		]);
	});

	test('a button in a row is not a press of the row', async () => {
		let selected = '';
		const user = await render(<Tree label="Pages" nodes={PAGES} onSelect={(id) => (selected = id)} />);
		await user.click(text('button', 'More'));
		expect(selected).toBe('');
	});
});
