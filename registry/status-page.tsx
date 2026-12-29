import type { ReactNode } from 'react';

export interface StatusPageProps {
	code?: string;
	title: string;
	description?: string;
	children?: ReactNode;
}

/** Calm centered status view (404, offline, access denied). */
export function StatusPage({ code, title, description, children }: StatusPageProps) {
	return (
		<div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-6 py-16 text-center">
			{code ? <p className="font-mono text-sm font-medium text-muted-foreground">{code}</p> : null}
			<h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
			{description ? <p className="max-w-md text-sm text-muted-foreground">{description}</p> : null}
			{children ? <div className="mt-3 flex flex-wrap items-center justify-center gap-2">{children}</div> : null}
		</div>
	);
}

export interface ErrorPageProps {
	title: string;
	description: string;
	retryLabel: string;
	onRetry: () => void;
}

/** Error boundary fallback view with a single retry action. */
export function ErrorPage({ title, description, retryLabel, onRetry }: ErrorPageProps) {
	return (
		<StatusPage title={title} description={description}>
			<button
				type="button"
				onClick={onRetry}
				className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
			>
				{retryLabel}
			</button>
		</StatusPage>
	);
}
