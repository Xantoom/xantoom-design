import { themeCycle } from 'xantoom-design/theme.js';
import { flag, type FlagCode } from 'xantoom-design/flags';
import { cloneElement, type ReactElement, type ReactNode, type SVGProps, useCallback, useEffect, useState } from 'react';
import { Button } from './button';
import { svgElement } from './svg';

/** Initials from a name: the first letter of its first two words. */
const initials = (name: string): string =>
	name
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((word) => [...word][0] ?? '')
		.join('');

/** A stable hue (0–359) from an id: the same person keeps one colour on every screen (avatar, cursor, comments). */
export function hueOf(seed: string): number {
	let hash = 0;
	for (const char of seed) hash = (Math.imul(hash, 31) + (char.codePointAt(0) ?? 0)) >>> 0;
	return hash % 360;
}

/**
 * A picture, or the name's initials when there is none or it fails to load: on the theme fill, or with `seed` (the
 * person's id) on a colour of their own.
 */
export function Avatar({
	src,
	name,
	size,
	shape,
	seed,
	decorative,
	live,
	ring = false,
	className,
}: {
	src?: string | null;
	/** Used for the initials and as the picture's text. */
	name: string;
	/** `sm`, `lg`, or a CSS length. */
	size?: 'sm' | 'lg' | (string & {});
	/** `tile`: the app-icon corner. */
	shape?: 'tile';
	/** The person's id: their initials on a colour drawn from it, the same everywhere. */
	seed?: string;
	/** The name is already written beside it: hidden from assistive technology, so it is not read twice. */
	decorative?: boolean;
	/** On air: the app's word for it ("Live"), across the lower edge of a red ring. */
	live?: string | undefined;
	/** The live ring without its word, where the picture is under 48 px. */
	ring?: boolean;
	className?: string;
}): ReactElement {
	const [failed, setFailed] = useState<string | null>(null);
	const named = size === 'sm' || size === 'lg';
	const style = { ...(size && !named ? { '--_size': size } : {}), ...(seed === undefined ? {} : { '--x-hue': hueOf(seed) }) };
	const picture = (
		<span
			className={className ? `x-avatar ${className}` : 'x-avatar'}
			data-size={named ? size : undefined}
			data-shape={shape}
			data-hue={seed === undefined ? undefined : ''}
			style={Object.keys(style).length > 0 ? (style as React.CSSProperties) : undefined}
			role={decorative || (src && failed !== src) ? undefined : 'img'}
			aria-label={decorative || (src && failed !== src) ? undefined : name}
			aria-hidden={decorative || undefined}
		>
			{src && failed !== src ? (
				<img src={src} alt={decorative ? '' : name} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(src)} />
			) : (
				<span aria-hidden="true">{initials(name)}</span>
			)}
		</span>
	);
	if (!live) return picture;
	return (
		<span className="x-on-air" data-ring={ring ? '' : undefined}>
			{picture}
			<span>{live}</span>
		</span>
	);
}

export type { FlagCode };

/** A country's flag, drawn (Windows shows flag emojis as two letters). It always sits next to the language's name. */
export function Flag({ code, className }: { code: FlagCode; className?: string }): ReactElement {
	return svgElement(flag(code, { className }));
}

/** A spinner, named for screen readers. Show it after about 200 ms, for at least about 400 ms. */
export function Spinner({ label, size }: { label: string; size?: 'sm' | 'lg' }): ReactElement {
	return <span className="x-spinner" role="status" aria-label={label} data-size={size} />;
}

/**
 * The way back to the top of a long page, once per page, in the end corner: it shows once the page has scrolled two
 * screens. A press goes up (smoothly unless motion is reduced) and gives the keyboard back to the top. Needs site.css.
 */
export function BackToTop({ label }: { label: string }): ReactElement {
	const [shown, setShown] = useState(false);
	useEffect(() => {
		let frame = 0;
		const check = (): void => {
			if (frame) return;
			frame = requestAnimationFrame(() => {
				frame = 0;
				setShown(scrollY > 2 * innerHeight);
			});
		};
		check();
		addEventListener('scroll', check, { passive: true });
		return () => {
			removeEventListener('scroll', check);
			cancelAnimationFrame(frame);
		};
	}, []);
	return (
		<a
			className="x-to-top"
			href="#"
			aria-label={label}
			data-tip={label}
			data-x-wired=""
			data-shown={shown ? '' : undefined}
			onClick={(event) => {
				event.preventDefault();
				scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
				document.querySelector<HTMLElement>('.x-skip-link, a[href], button, [tabindex="0"]')?.focus({ preventScroll: true });
			}}
		/>
	);
}

/** A page or a panel that waits: it fills its box, and shows only after a beat (a quick answer never flashes it). */
export function Loading({ label }: { label: string }): ReactElement {
	return (
		<div className="x-loading" role="status" aria-label={label}>
			<span className="x-spinner" data-size="lg" aria-hidden="true" />
		</div>
	);
}

/** One object a person opens, moves or deletes: its head with a mark, a count and actions, then what it holds. */
export function Card({
	title,
	count,
	mark,
	actions,
	level = 3,
	variant,
	children,
	className,
}: {
	title: ReactNode;
	/** A total, quiet after the title. */
	count?: ReactNode;
	/** A number or an icon before the title. */
	mark?: ReactNode;
	/** Buttons at the end of the head. */
	actions?: ReactNode;
	level?: 2 | 3 | 4;
	variant?: 'flat';
	children?: ReactNode;
	className?: string;
}): ReactElement {
	const Heading = `h${level}` as const;
	return (
		<section className={className ? `x-card ${className}` : 'x-card'} data-variant={variant}>
			<header className="x-card-head">
				{mark === undefined ? null : <span className="x-card-mark">{mark}</span>}
				<Heading>
					{title}
					{count === undefined ? null : <> <span className="x-count">{count}</span></>}
				</Heading>
				{actions ? <div className="x-card-actions">{actions}</div> : null}
			</header>
			{children}
		</section>
	);
}

/** 404, an error, offline: what happened and a way out (`children`: the buttons). The same layout in every app. */
export function StatusPage({
	title,
	text,
	code,
	icon,
	children,
	as: Root = 'main',
}: {
	title: ReactNode;
	text?: ReactNode;
	/** "404", "500": small, above the title. */
	code?: ReactNode;
	icon?: ReactNode;
	children?: ReactNode;
	/** `div` inside a page that has its own <main>. */
	as?: 'main' | 'div';
}): ReactElement {
	return (
		<Root className="x-status-page">
			{icon ? <span className="x-status-icon">{icon}</span> : null}
			{code === undefined ? null : <p data-code="">{code}</p>}
			<h1>{title}</h1>
			{text ? <p>{text}</p> : null}
			{children ? <div className="x-cluster">{children}</div> : null}
		</Root>
	);
}

const DEFAULT_ERROR_ICON = (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={1.5}
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
		<path d="M12 9v4" />
		<path d="M12 17h.01" />
	</svg>
);

export interface ErrorPageProps {
	title: ReactNode;
	text?: ReactNode;
	/** Optional status code (e.g. "500") shown above the title. */
	code?: ReactNode;
	/** Defaults to a subtle warning triangle when omitted. */
	icon?: ReactNode;
	/** Label of the primary recovery button (from the app's translations). */
	retryLabel: ReactNode;
	onRetry: () => void;
	/** Secondary way out (e.g. a link styled with `buttonProps`). */
	children?: ReactNode;
	/** `div` inside a page that has its own <main>. */
	as?: 'main' | 'div';
}

/** Error boundary view: `StatusPage` with a primary retry action and an optional secondary way out (`children`). */
export function ErrorPage({
	title,
	text,
	code,
	icon = DEFAULT_ERROR_ICON,
	retryLabel,
	onRetry,
	children,
	as = 'main',
}: ErrorPageProps): ReactElement {
	return (
		<StatusPage as={as} code={code} icon={icon} title={title} text={text}>
			<Button variant="primary" onClick={onRetry}>
				{retryLabel}
			</Button>
			{children}
		</StatusPage>
	);
}

/** The page's toast region, for `toast()`. One per page. */
export function Toaster({ label, closeLabel }: { label: string; closeLabel: string }): ReactElement {
	return <section className="x-toaster" popover="manual" role="region" aria-label={label} data-close-label={closeLabel} />;
}

/**
 * The system theme's icon: a circle half filled, "light or dark, as the device says" (never a monitor). Drawn like
 * the common icon sets (24 units, a 2-unit stroke in the current colour), for a ThemeCycle, a menu or a setting.
 */
export function SystemIcon({ size, ...props }: SVGProps<SVGSVGElement> & { size?: number | string }): ReactElement {
	return (
		<svg
			viewBox="0 0 24 24"
			width={size}
			height={size}
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinejoin="round"
			aria-hidden="true"
			{...props}
		>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
		</svg>
	);
}

/**
 * The language icon: a script sign over a Latin A, "change the language" (never a globe, which reads as a region, and
 * never a flag, which reads as one country). Drawn like SystemIcon, for a LanguageMenu's button or a setting.
 */
export function LanguagesIcon({ size, ...props }: SVGProps<SVGSVGElement> & { size?: number | string }): ReactElement {
	return (
		<svg
			viewBox="0 0 24 24"
			width={size}
			height={size}
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			{...props}
		>
			<path d="M2 5h11M7.5 2v3M11 5c-.7 4.3-3.3 7.6-7.5 9.8M4.6 8.7c1.4 2.4 3.6 4.3 6.4 5.5M12 22l5-11 5 11M13.8 18.5h6.4" />
		</svg>
	);
}

/**
 * The colour scheme switch (system, light, dark), on `xantoom-design/theme.js`. Call `applyTheme()` before paint.
 * An app that keeps the choice itself (its own palettes for light and dark) passes `value`: the button then shows it
 * and calls `onChange` with the next one, and the app applies it.
 */
export function ThemeCycle({
	labels,
	icons,
	value,
	onChange,
	className,
}: {
	/** The button's name in each state, e.g. "Theme: system. Switch to light". */
	labels: Record<'system' | 'light' | 'dark', string>;
	/** One <svg> per state, in the order of the cycle. */
	icons: Record<'system' | 'light' | 'dark', ReactElement<Record<string, unknown>>>;
	/** The current choice, when the app keeps it; theme.js keeps it otherwise. */
	value?: 'system' | 'light' | 'dark';
	onChange?: (choice: 'system' | 'light' | 'dark') => void;
	className?: string;
}): ReactElement {
	const controlled = value !== undefined;
	const ref = useCallback(
		(button: HTMLButtonElement | null) => (button && !controlled ? themeCycle(button, { onChange }) : undefined),
		[onChange, controlled],
	);
	const order = Object.keys(icons) as (keyof typeof icons)[];
	return (
		<button
			ref={ref}
			type="button"
			className={className ? `x-cycle ${className}` : 'x-cycle'}
			data-label-system={labels.system}
			data-label-light={labels.light}
			data-label-dark={labels.dark}
			aria-label={controlled ? labels[value] : undefined}
			onClick={controlled ? () => onChange?.(order[(order.indexOf(value) + 1) % order.length] ?? 'system') : undefined}
		>
			{order.map((state) =>
				cloneElement(icons[state], {
					key: state,
					'data-v': state,
					'data-current': controlled && state === value ? '' : undefined,
					'aria-hidden': true,
				}),
			)}
		</button>
	);
}

export interface Option<T extends string> {
	value: T;
	label: string;
	/** Shown instead of the label, which stays its accessible name. */
	icon?: ReactNode;
	/** Cannot be picked now: shown faded, skipped by the arrow keys. */
	disabled?: boolean;
}

/** One choice among a few that stay visible (a view, an alignment): radios joined into one control. */
export function Options<T extends string>({
	legend,
	name,
	value,
	options,
	onChange,
	className,
}: {
	legend: string;
	name: string;
	value: T;
	options: readonly Option<T>[];
	onChange: (value: T) => void;
	className?: string;
}): ReactElement {
	const icons = options.every((option) => option.icon);
	return (
		<fieldset className={className ? `x-options ${className}` : 'x-options'} data-icons={icons ? '' : undefined}>
			<legend>{legend}</legend>
			{options.map((option) => (
				<label key={option.value}>
					<input
						type="radio"
						name={name}
						value={option.value}
						checked={option.value === value}
						disabled={option.disabled}
						aria-label={icons ? option.label : undefined}
						onChange={() => onChange(option.value)}
					/>
					{icons ? option.icon : option.label}
				</label>
			))}
		</fieldset>
	);
}
