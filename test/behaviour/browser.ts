// A page in memory (happy-dom) to press, type in and read, as a person would. happy-dom has no layout and no top
// layer: the popover methods below follow the specification as far as the components need it (state, toggle events,
// auto popovers closing each other, focus given back). What needs real pixels is checked in a browser, by eye.
import { GlobalWindow } from 'happy-dom';

const window = new GlobalWindow({ url: 'http://localhost/' });
const native = { setTimeout, clearTimeout, setInterval, clearInterval, queueMicrotask, performance, fetch, Response, Request, Headers, URL, console, process };
for (const key of [...Object.getOwnPropertyNames(window), 'Event', 'CustomEvent', 'KeyboardEvent', 'PointerEvent', 'MouseEvent', 'FocusEvent', 'InputEvent']) {
	if (key in native || /^(?:undefined|NaN|Infinity|globalThis|Array|Object|Function|Promise|Error|Symbol|JSON|Math|Intl|Reflect|Proxy|Map|Set|WeakMap|WeakSet|WeakRef|Date|RegExp|String|Number|Boolean|BigInt|eval|.*Array|.*Error)$/.test(key)) continue;
	try {
		Object.defineProperty(globalThis, key, { configurable: true, writable: true, value: (window as unknown as Record<string, unknown>)[key] });
	} catch {
		// A global the runtime keeps to itself.
	}
}
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const open = new Set<HTMLElement>();
const before = new WeakMap<HTMLElement, Element | null>();
const modal = new WeakSet<Element>();

class Toggle extends Event {
	oldState: string;
	newState: string;
	source: Element | null;
	constructor(type: string, newState: string, source: Element | null = null) {
		super(type);
		this.newState = newState;
		this.oldState = newState === 'open' ? 'closed' : 'open';
		this.source = source;
	}
}

const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
const invokerOf = (panel: Element): Element | null => document.querySelector(`[popovertarget="${panel.id}"]`);
/** Whether `panel` stays open under `child`: it holds it, or holds the button that opens it. */
const holds = (panel: Element, child: Element): boolean => panel.contains(child) || (invokerOf(child) !== null && panel.contains(invokerOf(child)));

proto.showPopover = function (this: HTMLElement, options?: { source?: Element }) {
	if (open.has(this)) return;
	if (this.getAttribute('popover') !== 'manual') for (const other of open) if (other.getAttribute('popover') !== 'manual' && !holds(other, this)) other.hidePopover();
	before.set(this, document.activeElement);
	this.dispatchEvent(new Toggle('beforetoggle', 'open', options?.source));
	open.add(this);
	this.dispatchEvent(new Toggle('toggle', 'open', options?.source));
};
proto.hidePopover = function (this: HTMLElement) {
	if (!open.has(this)) return;
	for (const other of open) if (other !== this && this.contains(other)) other.hidePopover();
	const held = this.contains(document.activeElement);
	this.dispatchEvent(new Toggle('beforetoggle', 'closed'));
	open.delete(this);
	if (held) (before.get(this) as HTMLElement | null)?.focus();
	this.dispatchEvent(new Toggle('toggle', 'closed'));
};
proto.togglePopover = function (this: HTMLElement, force?: boolean) {
	if (force ?? !open.has(this)) this.showPopover();
	else this.hidePopover();
};
proto.getAnimations = () => [];
proto.scrollIntoView = () => undefined;
proto.setPointerCapture = () => undefined;

const dialog = HTMLDialogElement.prototype;
const { showModal, close } = dialog;
dialog.showModal = function () {
	modal.add(this);
	showModal.call(this);
	this.dispatchEvent(new Toggle('toggle', 'open'));
};
dialog.close = function (value) {
	modal.delete(this);
	close.call(this, value);
};

// The two states happy-dom's selectors do not know.
const matches = Element.prototype.matches;
Element.prototype.matches = function (selector: string) {
	if (selector === ':popover-open') return open.has(this as HTMLElement);
	if (selector === ':modal') return modal.has(this);
	return matches.call(this, selector);
};
const all = Document.prototype.querySelectorAll;
Document.prototype.querySelectorAll = function (this: Document, selector: string) {
	if (selector === 'dialog:modal') return [...all.call(this, 'dialog')].filter((node) => modal.has(node)) as unknown as NodeListOf<Element>;
	return all.call(this, selector);
} as typeof all;

// Native exits, so closing needs no transition to end.
const supports = CSS.supports.bind(CSS);
CSS.supports = ((name: string, value?: string) => name === 'overlay' || name === 'position-area' || (value === undefined ? supports(name) : supports(name, value))) as typeof CSS.supports;

// A click on a popover's button toggles it; a press elsewhere and Escape close what is open.
document.addEventListener('click', (event) => {
	const button = (event.target as Element).closest('button[popovertarget]');
	if (!button || event.defaultPrevented || (button as HTMLButtonElement).disabled) return;
	(document.getElementById(button.getAttribute('popovertarget') ?? '') as HTMLElement | null)?.togglePopover();
});
document.addEventListener('pointerdown', (event) => {
	const at = event.target as Element;
	for (const panel of [...open].toReversed()) {
		if (panel.getAttribute('popover') === 'manual' || panel.contains(at) || invokerOf(panel)?.contains(at)) continue;
		if ([...open].some((other) => panel.contains(other) && other !== panel && other.contains(at))) continue;
		panel.hidePopover();
	}
});
document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape' && !event.defaultPrevented) [...open].filter((panel) => panel.getAttribute('popover') !== 'manual').at(-1)?.hidePopover();
});

export const isOpen = (panel: Element | null): boolean => panel !== null && open.has(panel as HTMLElement);

const { default: userEvent } = await import('@testing-library/user-event');
const { act, createElement } = await import('react');
const { createRoot } = await import('react-dom/client');
type Node = import('react').ReactNode;

let root: ReturnType<typeof createRoot> | undefined;

/** Puts `node` on an empty page; the keyboard and pointer of the person using it come back. */
export async function render(node: Node, lang = 'en'): Promise<ReturnType<typeof userEvent.setup>> {
	await clear();
	document.documentElement.lang = lang;
	const box = document.body.appendChild(document.createElement('main'));
	root = createRoot(box);
	await act(async () => root?.render(createElement(() => node)));
	return user();
}

/** Plain HTML on an empty page. */
export async function page(html: string): Promise<ReturnType<typeof userEvent.setup>> {
	await clear();
	const box = document.body.appendChild(document.createElement('main'));
	box.innerHTML = html;
	return user();
}

async function clear(): Promise<void> {
	await act(async () => root?.unmount());
	root = undefined;
	open.clear();
	document.querySelector('main')?.remove();
	document.documentElement.lang = 'en';
}

function user(): ReturnType<typeof userEvent.setup> {
	const person = userEvent.setup({ document, delay: null });
	// React settles after each gesture.
	return new Proxy(person, {
		get: (target, key: keyof typeof person) => {
			const method = target[key];
			if (typeof method !== 'function') return method;
			return async (...args: unknown[]) => {
				let result: unknown;
				await act(async () => {
					result = await (method as (...a: unknown[]) => unknown).apply(target, args);
				});
				return result;
			};
		},
	});
}

/** Waits inside React's `act` (timers, frames). */
export const wait = async (ms: number): Promise<void> => {
	await act(async () => new Promise((resolve) => setTimeout(resolve, ms)));
};

/** The one element matching `selector`, which must be there. */
export function one<T extends HTMLElement = HTMLElement>(selector: string): T {
	const found = document.querySelectorAll<T>(selector);
	if (found.length !== 1) throw new Error(`${found.length} elements match ${selector}`);
	return found[0] as T;
}

/** The one element with this text, among `selector`. */
export function text(selector: string, words: string): HTMLElement {
	const found = [...document.querySelectorAll<HTMLElement>(selector)].filter((node) => node.textContent?.trim() === words);
	if (found.length !== 1) throw new Error(`${found.length} ${selector} read "${words}"`);
	return found[0] as HTMLElement;
}
