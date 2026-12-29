// Xantoom design system: colour scheme choice (system, light, dark), applied before first paint and synced across tabs.
//
// In <head>, inline dist/theme-head.js (classic script, ~350 bytes) after the theme-color metas and before stylesheets.
// In React, use storedTheme(), setTheme(), cycleTheme(), subscribeTheme(). In Astro/HTML, use themeCycle(button).

const KEY = 'x-theme';
const STATES = ['system', 'light', 'dark'];
const listeners = new Set();

/** The stored choice; "system" when none, or when storage is blocked. */
export function storedTheme() {
	try {
		const value = localStorage.getItem(KEY);
		return STATES.includes(value) ? value : 'system';
	} catch {
		return 'system';
	}
}

/**
 * Applies a choice to the page: `data-theme` on <html> for light or dark, nothing for system.
 * Updates `<meta name="theme-color" media="(prefers-color-scheme: …)">` to match.
 * Keep src/theme-head.js in step.
 */
export function applyTheme(choice = storedTheme()) {
	if (choice === 'system') document.documentElement.removeAttribute('data-theme');
	else document.documentElement.setAttribute('data-theme', choice);
	const metas = [...document.querySelectorAll('meta[name="theme-color"][media]')];
	for (const meta of metas) meta.dataset.xColor ??= meta.content;
	const forced = metas.find((meta) => meta.media.includes(choice))?.dataset.xColor;
	for (const meta of metas) meta.content = forced ?? meta.dataset.xColor;
}

/** Applies a choice with a cross-fade where View Transitions are supported, at once elsewhere. */
export function switchTheme(choice) {
	const root = document.documentElement;
	if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
		return applyTheme(choice);
	}
	root.setAttribute('data-x-theming', '');
	document
		.startViewTransition(() => applyTheme(choice))
		.finished.finally(() => root.removeAttribute('data-x-theming'));
}

function store(choice) {
	try {
		if (choice === 'system') localStorage.removeItem(KEY);
		else localStorage.setItem(KEY, choice);
	} catch {
		// Storage blocked: the choice lasts for this page only.
	}
}

function notify(choice) {
	for (const listener of listeners) listener(choice);
}

/** Persists and applies a theme choice, notifying subscribers in this tab. */
export function setTheme(choice) {
	const next = STATES.includes(choice) ? choice : 'system';
	store(next);
	switchTheme(next);
	notify(next);
	return next;
}

/** Cycles system -> light -> dark -> system. */
export function cycleTheme() {
	const current = storedTheme();
	const next = STATES[(STATES.indexOf(current) + 1) % STATES.length] ?? 'system';
	return setTheme(next);
}

/** Subscribes to theme changes in this tab and other tabs. Returns an unsubscribe function. */
export function subscribeTheme(listener) {
	listeners.add(listener);
	const onStorage = (event) => {
		if (event.key !== KEY) return;
		const next = storedTheme();
		applyTheme(next);
		listener(next);
	};
	addEventListener('storage', onStorage);
	return () => {
		listeners.delete(listener);
		removeEventListener('storage', onStorage);
	};
}

/**
 * Turns a button with `<svg data-v="system|light|dark">` children into a theme switch (for Astro/HTML).
 * Returns a function that removes the wiring.
 */
export function themeCycle(button, { onChange } = {}) {
	const order = [...button.querySelectorAll(':scope > svg[data-v]')].map((svg) => svg.dataset.v);
	const show = (choice) => {
		for (const svg of button.querySelectorAll(':scope > svg[data-v]'))
			svg.toggleAttribute('data-current', svg.dataset.v === choice);
		const label = button.getAttribute(`data-label-${choice}`);
		if (label) button.setAttribute('aria-label', label);
	};
	const press = () => {
		const current = storedTheme();
		const next = order[(order.indexOf(current) + 1) % order.length] ?? 'system';
		setTheme(next);
		show(next);
		onChange?.(next);
	};
	const stop = subscribeTheme((next) => {
		show(next);
		onChange?.(next);
	});
	show(storedTheme());
	button.addEventListener('click', press);
	return () => {
		button.removeEventListener('click', press);
		stop();
	};
}
