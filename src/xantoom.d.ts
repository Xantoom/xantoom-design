/** Closes a dialog or hides a popover with its exit transition, in every browser. */
export function closeTopLayer(element: HTMLElement, returnValue?: string): Promise<void>;
/** Resolves once an element that has just closed finished its exit transition (at once when it has none). */
export function exited(element: HTMLElement): Promise<void>;
/** Focuses a dialog's `[autofocus]` element, else its first field, else its first action. */
export function focusInitial(dialog: HTMLDialogElement): void;
/** Shows a toast in the page's `.x-toaster` region (over an open modal too) and announces it; persistent unless `timeout` (ms) is given. */
export function toast(
	message: string,
	options?: {
		tone?: 'success' | 'warning' | 'danger' | 'info';
		timeout?: number;
		closeLabel?: string;
		/** One button (Undo), which closes the toast as it runs. What it does must stay possible elsewhere. */
		action?: { label: string; onSelect: () => void };
	},
): { dismiss(): void };
/** Wires every component under `root`, and `root` itself (idempotent: call it again after inserting content). */
export function enhance(root?: ParentNode): void;
/**
 * Wires `data-tip` tooltips for the document, in every browser; `enhance()` calls it. `data-tip-sub` adds a second line,
 * `data-tip-img` a picture and `data-tip-poster` a 3:4 cover above the text. On touch, a tap on anything but a control
 * shows the tooltip.
 */
export function tooltips(root?: ParentNode): void;
