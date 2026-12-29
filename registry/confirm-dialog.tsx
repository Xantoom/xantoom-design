import { AlertDialog } from '@base-ui/react/alert-dialog';
import { type ReactNode, useCallback, useRef, useState } from 'react';

export interface ConfirmOptions {
	title: string;
	description: string;
	confirm: string;
	cancel: string;
	tone?: 'default' | 'danger';
}

/** Promise-based confirmation dialog backed by Base UI AlertDialog. */
export function useConfirm(): [ReactNode, (options: ConfirmOptions) => Promise<boolean>] {
	const [options, setOptions] = useState<ConfirmOptions | null>(null);
	const resolver = useRef<((value: boolean) => void) | null>(null);

	const ask = useCallback(async (next: ConfirmOptions) => {
		setOptions(next);
		return new Promise<boolean>((resolve) => {
			resolver.current = resolve;
		});
	}, []);

	const finish = useCallback((value: boolean) => {
		resolver.current?.(value);
		resolver.current = null;
		setOptions(null);
	}, []);

	const dialog = (
		<AlertDialog.Root
			open={options !== null}
			onOpenChange={(open) => {
				if (!open) finish(false);
			}}
		>
			<AlertDialog.Portal>
				<AlertDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] transition-opacity duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
				<AlertDialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card p-6 text-card-foreground shadow-lg transition-[opacity,transform] duration-150 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
					<AlertDialog.Title className="text-base font-semibold tracking-tight text-foreground">
						{options?.title}
					</AlertDialog.Title>
					<AlertDialog.Description className="mt-2 text-sm leading-relaxed text-muted-foreground">
						{options?.description}
					</AlertDialog.Description>
					<div className="mt-6 flex justify-end gap-2">
						<AlertDialog.Close
							onClick={() => {
								finish(false);
							}}
							className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-secondary px-3.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
						>
							{options?.cancel}
						</AlertDialog.Close>
						<button
							type="button"
							onClick={() => {
								finish(true);
							}}
							className={
								options?.tone === 'danger'
									? 'inline-flex h-9 items-center justify-center rounded-md bg-destructive px-3.5 text-sm font-medium text-destructive-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
									: 'inline-flex h-9 items-center justify-center rounded-md bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
							}
						>
							{options?.confirm}
						</button>
					</div>
				</AlertDialog.Popup>
			</AlertDialog.Portal>
		</AlertDialog.Root>
	);

	return [dialog, ask];
}
