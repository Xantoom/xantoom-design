import { closeTopLayer, enhance, exited, focusInitial } from 'xantoom-design/js';
import { Button } from './button';
import { CloseProvider } from './popover';
import {
	type DialogHTMLAttributes,
	type ReactElement,
	type ReactNode,
	type RefCallback,
	useCallback,
	useId,
	useLayoutEffect,
	useRef,
	useState,
} from 'react';

type Passed = Omit<DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'onClose' | 'title' | 'children' | 'className' | 'role'>;

export interface DialogProps extends Passed {
	open: boolean;
	/** Escape, a click outside, a `<form method="dialog">` button or `open` turning false closed it. */
	onClose: () => void;
	title: ReactNode;
	children?: ReactNode;
	/** The buttons at the bottom; the main one last. */
	actions?: ReactNode;
	/** A button in the corner, its accessible name. */
	closeLabel?: string;
	size?: 'lg';
	/** A side sheet, or an alert: a narrow question that needs an answer (role="alertdialog", no click outside). */
	variant?: 'sheet' | 'alert';
	/** An icon beside the title, in the tone's colour. */
	icon?: ReactNode;
	tone?: 'accent' | 'success' | 'warning' | 'danger' | 'info';
	/** The sentence the dialog is about, under the title and announced with it. */
	description?: ReactNode;
	className?: string;
}

/**
 * A modal on the native <dialog>: the browser traps focus, closes on Escape and on a click outside (`closedby`), and
 * returns focus to what opened it. A bottom sheet on phones. The content is rendered only while it is open (and
 * during its exit). The title and actions stay in place while long children scroll between them: a form's submit
 * button goes in `actions` too, tied to it by `form={id}`.
 */
export function Dialog({
	open,
	onClose,
	title,
	children,
	actions,
	closeLabel,
	size,
	variant,
	icon,
	tone,
	description,
	className,
	...rest
}: DialogProps): ReactElement {
	const titleId = useId();
	const descriptionId = useId();
	const { ref, element, shown, closed } = useModal(open, onClose);
	const alert = variant === 'alert';
	return (
		<dialog
			{...rest}
			ref={ref}
			className={className ? `x-dialog ${className}` : 'x-dialog'}
			role={alert ? 'alertdialog' : undefined}
			// Its title and description exist only while it shows: no reference to a missing id while it is closed.
			aria-labelledby={shown ? titleId : undefined}
			aria-describedby={shown && description ? descriptionId : rest['aria-describedby']}
			closedby={rest.closedby ?? (alert ? 'closerequest' : 'any')}
			data-size={size}
			data-variant={variant === 'sheet' ? variant : undefined}
			onClose={closed}
		>
			{shown ? (
				<CloseProvider element={element}>
					{icon || description ? (
						<header className="x-dialog-head" data-tone={tone}>
							{icon}
							<h1 id={titleId}>{title}</h1>
							{description ? <p id={descriptionId}>{description}</p> : null}
						</header>
					) : (
						<h1 id={titleId}>{title}</h1>
					)}
					{closeLabel ? (
						<form method="dialog">
							<button className="x-button x-dialog-close" data-variant="ghost" data-icon="" aria-label={closeLabel}>
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<path d="M18 6 6 18M6 6l12 12" fill="none" stroke="currentcolor" strokeWidth="2" strokeLinecap="round" />
								</svg>
							</button>
						</form>
					) : null}
					{children ? <div className="x-dialog-body">{children}</div> : null}
					{actions ? <div className="x-dialog-actions">{actions}</div> : null}
				</CloseProvider>
			) : null}
		</dialog>
	);
}

/**
 * A native modal <dialog> driven by `open`: shown with showModal(), closed with its exit, content kept only while it
 * shows. Spread `ref` and `onClose={closed}` on the dialog.
 */
export function useModal(
	open: boolean,
	onClose: () => void,
): { ref: RefCallback<HTMLDialogElement>; element: HTMLDialogElement | null; shown: boolean; closed: () => void } {
	const node = useRef<HTMLDialogElement | null>(null);
	// Closed by the cleanup below, not by the user: its close event must not reach onClose.
	const dropped = useRef(false);
	const [shown, setShown] = useState(open);
	const [element, setElement] = useState<HTMLDialogElement | null>(null);
	if (open && !shown) setShown(true);
	const ref = useCallback((dialog: HTMLDialogElement | null) => {
		node.current = dialog;
		setElement(dialog);
		if (dialog) enhance(dialog);
	}, []);

	useLayoutEffect(() => {
		const dialog = node.current;
		if (!dialog) return;
		if (open && !dialog.open) {
			dialog.showModal();
			focusInitial(dialog);
		}
		else if (!open && dialog.open) void closeTopLayer(dialog);
	}, [open, shown]);

	// Removed while open (its parent went): close it first, so focus goes back where it was. Under StrictMode React
	// runs this on a pretend unmount too, then the effect above shows the dialog again: that close is not the user's.
	useLayoutEffect(
		() => () => {
			if (!node.current?.open) return;
			dropped.current = true;
			node.current.close();
		},
		[],
	);

	const closed = useCallback(() => {
		if (dropped.current) {
			dropped.current = false;
			return;
		}
		// Chromium says "close" as the exit starts: the content, and the parent that may unmount it all, wait for its end.
		const dialog = node.current;
		if (!dialog) return;
		void exited(dialog).then(() => {
			// Opened again, or removed by its parent, meanwhile.
			if (dialog.open || node.current !== dialog) return;
			setShown(false);
			onClose();
		});
	}, [onClose]);
	return { ref, element, shown, closed };
}

export interface ConfirmOptions {
	title: ReactNode;
	description?: ReactNode;
	/** The button that says yes (the action's verb: "Delete"), last. */
	confirm: ReactNode;
	/** The button that says no, first and focused. */
	cancel: ReactNode;
	tone?: 'danger';
	icon?: ReactNode;
}

/**
 * A question that waits for its answer, in place of the browser's confirm(): render `dialog` once, then
 * `if (await ask({ title, confirm, cancel }))`. Escape and the cancel button answer false.
 */
export function useConfirm(): [dialog: ReactElement, ask: (options: ConfirmOptions) => Promise<boolean>] {
	const [open, setOpen] = useState(false);
	// The last question stays drawn while the dialog closes.
	const [options, setOptions] = useState<ConfirmOptions | null>(null);
	const resolve = useRef<((yes: boolean) => void) | null>(null);
	const ask = useCallback(
		(next: ConfirmOptions) =>
			new Promise<boolean>((done) => {
				resolve.current?.(false);
				resolve.current = done;
				setOptions(next);
				setOpen(true);
			}),
		[],
	);
	const settle = (yes: boolean): void => {
		resolve.current?.(yes);
		resolve.current = null;
		setOpen(false);
	};
	const dialog = (
		<Dialog
			open={open}
			onClose={() => settle(false)}
			variant="alert"
			tone={options?.tone}
			icon={options?.icon}
			title={options?.title}
			description={options?.description}
			actions={
				<>
					<Button onClick={() => settle(false)}>{options?.cancel}</Button>
					<Button variant={options?.tone === 'danger' ? 'danger' : 'primary'} onClick={() => settle(true)}>
						{options?.confirm}
					</Button>
				</>
			}
		/>
	);
	return [dialog, ask];
}
