// Xantoom design system: behaviour few pages need, apart from xantoom.js so that one stays small.
// `numbers()` gives a plain .x-number field (no
// React) its keys, steps and grip; `dropzones()` lets a plain .x-dropzone take dropped files; `copies()` wires the copy
// button of each .x-code block and the anchors that copy their section's address. Call them once the page is parsed,
// and again on content inserted later. `glide()` moves the cards of a gallery to their new place.

import { accepts, numberReader, pageLocale } from './shared.js';

const within = (root, selector) => [
	...(root instanceof Element && root.matches(selector) ? [root] : []),
	...root.querySelectorAll(selector),
];

// --- Number fields: <div class="x-number" data-step="1"><span class="x-number-scrub">…</span><input role="spinbutton"
// aria-valuemin aria-valuemax …>…<span class="x-number-steps"><button data-step="up">…</div> ----------------------

export function numbers(root = document) {
	for (const box of within(root, '.x-number:not([data-x-ready])')) {
		box.setAttribute('data-x-ready', '');
		const input = box.querySelector('input');
		const step = Number(box.dataset.step ?? 1);
		const limit = (name, fallback) => (input.hasAttribute(name) ? Number(input.getAttribute(name)) : fallback);
		const min = limit('aria-valuemin', -Infinity);
		const max = limit('aria-valuemax', Infinity);
		const digits = (String(step).split('.')[1] ?? '').length;
		const format = new Intl.NumberFormat(pageLocale(), { maximumFractionDigits: digits });
		const parse = numberReader(pageLocale());
		const read = () => parse(input.value);
		let value = read();
		const set = (next) => {
			if (Number.isFinite(next)) value = Math.min(max, Math.max(min, Number(next.toFixed(digits))));
			input.value = format.format(value);
			input.setAttribute('aria-valuenow', String(value));
			box.querySelector('[data-step="up"]')?.toggleAttribute('disabled', value >= max);
			box.querySelector('[data-step="down"]')?.toggleAttribute('disabled', value <= min);
			input.dispatchEvent(new Event('change', { bubbles: true }));
		};
		input.addEventListener('keydown', (event) => {
			const by = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[event.key];
			let next;
			if (by) next = value + by * step * (event.shiftKey && Math.abs(by) === 1 ? 10 : 1);
			else if (event.key === 'Home' && min > -Infinity) next = min;
			else if (event.key === 'End' && max < Infinity) next = max;
			else if (event.key === 'Enter') return set(read());
			else return;
			event.preventDefault();
			set(next);
		});
		input.addEventListener('blur', () => set(read()));
		box.addEventListener('click', (event) => {
			const button = event.target.closest('[data-step]');
			if (button) set(value + (button.dataset.step === 'up' ? step : -step));
		});
		// The grip: 4 px of drag per step (Shift: ten), from the value it started at.
		const grip = box.querySelector('.x-number-scrub');
		let drag = null;
		grip?.addEventListener('pointerdown', (event) => {
			if (event.button !== 0 || input.disabled) return;
			event.preventDefault();
			grip.setPointerCapture(event.pointerId);
			set(read());
			drag = [event.clientX, value, getComputedStyle(box).direction === 'rtl' ? -1 : 1];
			box.setAttribute('data-scrubbing', '');
		});
		grip?.addEventListener('pointermove', (event) => {
			if (drag) set(drag[1] + Math.trunc(((event.clientX - drag[0]) * drag[2]) / 4) * step * (event.shiftKey ? 10 : 1));
		});
		for (const type of ['pointerup', 'pointercancel'])
			grip?.addEventListener(type, () => {
				drag = null;
				box.removeAttribute('data-scrubbing');
			});
		set(value);
	}
}

// --- Drop zones: a dropped file goes to the zone's file input, which fires input and change as if it was picked -----

export function dropzones(root = document) {
	for (const zone of within(root, '.x-dropzone:not([data-x-ready])')) {
		const input = zone.querySelector('input[type="file"]');
		if (!input) continue;
		zone.setAttribute('data-x-ready', '');
		// Enter and leave fire on every child crossed: a count says when the file has really left the zone.
		let depth = 0;
		const files = (event) => event.dataTransfer?.types.includes('Files') && !input.disabled;
		const end = () => {
			depth = 0;
			zone.removeAttribute('data-drag');
		};
		zone.addEventListener('dragenter', (event) => {
			if (!files(event)) return;
			event.preventDefault();
			depth += 1;
			zone.setAttribute('data-drag', '');
		});
		zone.addEventListener('dragover', (event) => {
			if (!files(event)) return;
			event.preventDefault();
			event.dataTransfer.dropEffect = 'copy';
		});
		zone.addEventListener('dragleave', () => {
			depth -= 1;
			if (depth <= 0) end();
		});
		zone.addEventListener('drop', (event) => {
			if (!files(event)) return;
			event.preventDefault();
			end();
			const taken = [...event.dataTransfer.files].filter((file) => accepts(input.accept, file)).slice(0, input.multiple ? undefined : 1);
			if (taken.length === 0) return;
			const list = new DataTransfer();
			for (const file of taken) list.items.add(file);
			input.files = list.files;
			input.dispatchEvent(new Event('input', { bubbles: true }));
			input.dispatchEvent(new Event('change', { bubbles: true }));
		});
	}
}

// --- Code blocks: the copy button copies the block, then says so for a moment ------------------------------------

export function copies(root = document) {
	// Shows the copied state for two seconds, under the app's word for it (read out by screen readers).
	const copied = (button, label) => {
		clearTimeout(button.xCopied);
		button.setAttribute('data-state', 'copied');
		button.setAttribute('aria-label', button.dataset.copied ?? label ?? '');
		button.xCopied = setTimeout(() => {
			button.removeAttribute('data-state');
			if (label) button.setAttribute('aria-label', label);
		}, 2000);
	};
	for (const button of within(root, '.x-code-copy:not([data-x-ready])')) {
		button.setAttribute('data-x-ready', '');
		const label = button.getAttribute('aria-label');
		button.addEventListener('click', async () => {
			const code = button.closest('.x-code')?.querySelector('pre');
			if (!code) return;
			await navigator.clipboard.writeText(code.innerText);
			copied(button, label);
		});
	}
	// A section's anchor with data-copied: it goes to its section, and copies the section's address too.
	for (const anchor of within(root, '.x-anchor[data-copied]:not([data-x-ready])')) {
		anchor.setAttribute('data-x-ready', '');
		const label = anchor.getAttribute('aria-label');
		anchor.addEventListener('click', async (event) => {
			const target = document.getElementById(decodeURIComponent(anchor.hash.slice(1)));
			if (!target || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
			event.preventDefault();
			history.replaceState(history.state, '', anchor.hash);
			target.scrollIntoView({ block: 'start' });
			try {
				await navigator.clipboard.writeText(anchor.href);
				copied(anchor, label);
			} catch {
				// The clipboard refused: the address bar holds the section's address all the same.
			}
		});
	}
}

// --- Cards that glide to their new place --------------------------------------------------------------------------------

/**
 * Runs `update`, which filters or sorts the cards of an `.x-gallery`, while they glide to their new place. `update`
 * changes the page before it returns or resolves (in React: `() => flushSync(() => setSort(next))`). Past 200 cards, or
 * where the browser has no view transitions, it just runs.
 */
export function glide(update) {
	const root = document.documentElement;
	if (!document.startViewTransition || document.hidden || document.querySelectorAll('.x-gallery > *').length > 200) return Promise.resolve(update());
	root.setAttribute('data-x-gliding', '');
	const transition = document.startViewTransition(update);
	const token = (root.xGliding = transition);
	const end = () => {
		// A second change skips the first one's transition: the attribute stays for the one that runs.
		if (root.xGliding === token) root.removeAttribute('data-x-gliding');
	};
	transition.finished.then(end, end);
	transition.ready.catch(() => {});
	return transition.updateCallbackDone;
}
