// Tooltips and toasts, in plain pages.
import { describe, expect, test } from 'bun:test';
import { isOpen, one, page, text, wait } from './browser';
import { enhance, toast } from 'xantoom-design/js';

describe('tooltips', () => {
	test('it stays while the pointer is on it, and leaves after', async () => {
		const user = await page('<button data-tip="Save the page">S</button><p>Elsewhere</p>');
		enhance(document);
		await user.hover(one('[data-tip]'));
		await wait(480);
		const tip = one('#x-tip');
		expect(isOpen(tip)).toBe(true);
		await user.hover(tip);
		await wait(220);
		expect(isOpen(tip)).toBe(true);
		await user.hover(one('p'));
		await wait(220);
		expect(isOpen(tip)).toBe(false);
	});

	test('Escape hides it without moving', async () => {
		const user = await page('<button data-tip="Save the page">S</button>');
		enhance(document);
		await user.tab();
		await wait(40);
		expect(isOpen(one('#x-tip'))).toBe(true);
		await user.keyboard('{Escape}');
		expect(isOpen(one('#x-tip'))).toBe(false);
	});

	test('one that repeats its words shows only when they are cut', async () => {
		const user = await page('<button data-tip="A long title" style="text-overflow: ellipsis">A long title</button>');
		enhance(document);
		await user.tab();
		await wait(40);
		expect(isOpen(one('#x-tip'))).toBe(false);
		// No layout here: the width its words would need is given.
		Object.defineProperty(one('button'), 'scrollWidth', { value: 200 });
		one('button').blur();
		await user.tab();
		await wait(40);
		expect(isOpen(one('#x-tip'))).toBe(true);
	});
});

describe('toasts', () => {
	test('an action runs once and closes the toast', async () => {
		const user = await page('<section class="x-toaster" popover="manual" role="region" aria-label="Notifications" data-close-label="Close"></section>');
		let undone = 0;
		toast('Page deleted', { tone: 'success', action: { label: 'Undo', onSelect: () => (undone += 1) } });
		expect([...document.querySelectorAll('.x-toast button')].map((b) => b.getAttribute('aria-label') ?? b.textContent)).toEqual(['Undo', 'Close']);
		await user.click(text('button', 'Undo'));
		await wait(0);
		expect(undone).toBe(1);
		expect(document.querySelectorAll('.x-toast')).toHaveLength(0);
	});

	test('a timed one waits while the focus is in it', async () => {
		await page('<section class="x-toaster" popover="manual" role="region" aria-label="Notifications" data-close-label="Close"></section>');
		toast('Saved', { timeout: 60 });
		one('.x-toast button').focus();
		await wait(120);
		expect(document.querySelectorAll('.x-toast')).toHaveLength(1);
	});
});
