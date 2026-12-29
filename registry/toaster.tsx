import { Toast } from '@base-ui/react/toast';
import { X } from 'lucide-react';

export interface ToastAction {
	label: string;
	onSelect: () => void;
}

export interface ToastOptions {
	tone?: 'default' | 'success' | 'danger';
	timeout?: number;
	closeLabel?: string;
	action?: ToastAction;
}

interface ToastData {
	closeLabel?: string;
	action?: ToastAction;
}

function isAction(value: unknown): value is ToastAction {
	if (typeof value !== 'object' || value === null) return false;
	return (
		'label' in value &&
		typeof value.label === 'string' &&
		'onSelect' in value &&
		typeof value.onSelect === 'function'
	);
}

function readData(value: unknown): ToastData {
	if (typeof value !== 'object' || value === null) return {};
	const closeLabel = 'closeLabel' in value && typeof value.closeLabel === 'string' ? value.closeLabel : undefined;
	const action = 'action' in value && isAction(value.action) ? value.action : undefined;
	return {
		...(closeLabel === undefined ? {} : { closeLabel }),
		...(action === undefined ? {} : { action }),
	};
}

export const toastManager = Toast.createToastManager();

/** Shows a CSP-safe toast notification via Base UI Toast. */
export function toast(title: string, options: ToastOptions = {}): string {
	return toastManager.add({
		title,
		type: options.tone ?? 'default',
		timeout: options.timeout ?? 4000,
		data: {
			closeLabel: options.closeLabel,
			action: options.action,
		},
	});
}

function ToastList({ defaultCloseLabel }: { defaultCloseLabel: string }) {
	const { toasts } = Toast.useToastManager();
	return (
		<Toast.Portal>
			<Toast.Viewport className="fixed right-4 bottom-4 z-50 flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2 outline-none">
				{toasts.map((item) => {
					const data = readData(item.data);
					const toneClass =
						item.type === 'danger'
							? 'border-destructive/40 bg-card text-foreground'
							: item.type === 'success'
								? 'border-success/40 bg-card text-foreground'
								: 'border-border bg-card text-foreground';
					return (
						<Toast.Root
							key={item.id}
							toast={item}
							className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm shadow-md transition-[opacity,transform] duration-150 data-[ending-style]:translate-y-2 data-[ending-style]:opacity-0 data-[starting-style]:translate-y-2 data-[starting-style]:opacity-0 ${toneClass}`}
						>
							<Toast.Title className="flex-1 leading-snug font-medium">{item.title}</Toast.Title>
							{data.action ? (
								<Toast.Action
									onClick={() => {
										data.action?.onSelect();
										toastManager.close(item.id);
									}}
									className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-accent-text transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
								>
									{data.action.label}
								</Toast.Action>
							) : null}
							<Toast.Close
								aria-label={data.closeLabel ?? defaultCloseLabel}
								className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
							>
								<X className="size-3.5" aria-hidden="true" />
							</Toast.Close>
						</Toast.Root>
					);
				})}
			</Toast.Viewport>
		</Toast.Portal>
	);
}

export function Toaster({ label, closeLabel }: { label: string; closeLabel: string }) {
	return (
		<Toast.Provider toastManager={toastManager}>
			<div aria-label={label}>
				<ToastList defaultCloseLabel={closeLabel} />
			</div>
		</Toast.Provider>
	);
}
