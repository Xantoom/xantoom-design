import { themeCycle } from 'xantoom-design/theme.js';
import { flagDrawing, type FlagCode } from 'xantoom-design/flags';
import { cloneElement, type ReactElement, type ReactNode, type SVGProps, useCallback, useState } from 'react';
import { Button } from './button';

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
	className?: string;
}): ReactElement {
	const [failed, setFailed] = useState<string | null>(null);
	const named = size === 'sm' || size === 'lg';
	const style = { ...(size && !named ? { '--_size': size } : {}), ...(seed === undefined ? {} : { '--x-hue': hueOf(seed) }) };
	return (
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
}

export type { FlagCode };

/** A country's flag, drawn (Windows shows flag emojis as two letters). It always sits next to the language's name. */
export function Flag({ code, className }: { code: FlagCode; className?: string }): ReactElement {
	const { viewBox, body } = flagDrawing(code);
	return (
		<svg
			className={className ? `x-flag ${className}` : 'x-flag'}
			viewBox={viewBox}
			preserveAspectRatio="xMidYMid slice"
			aria-hidden="true"
			// The markup is the design system's own drawings (xantoom-design/flags), not user input.
			dangerouslySetInnerHTML={{ __html: body }}
		/>
	);
}

/** A spinner, named for screen readers. Show it after about 200 ms, for at least about 400 ms. */
export function Spinner({ label, size }: { label: string; size?: 'sm' | 'lg' }): ReactElement {
	return <span className="x-spinner" role="status" aria-label={label} data-size={size} />;
}

/** People together (who is here, who took part): their avatars overlapping, past `max` the rest as "+N". */
export function AvatarStack({
	people,
	label,
	max = 4,
	size,
}: {
	people: readonly { id: string; name: string; src?: string | null }[];
	/** Names the group, with its count ("3 people here"). */
	label: string;
	max?: number;
	size?: 'sm' | 'lg';
}): ReactElement {
	const shown = people.length > max ? people.slice(0, max - 1) : people;
	const rest = people.length - shown.length;
	return (
		<div className="x-avatars" role="group" aria-label={label}>
			{shown.map((person) => (
				<Avatar key={person.id} name={person.name} src={person.src} seed={person.id} size={size} />
			))}
			{rest > 0 ? (
				<span className="x-avatar" data-size={size} aria-hidden="true">
					+{rest}
				</span>
			) : null}
		</div>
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

/** A titled block (a card): its head with a mark, a count and actions, then what it holds. */
export function Card({
	title,
	count,
	mark,
	actions,
	level = 3,
	flush,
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
	/** The content edge to edge (a table, a list): the head keeps its padding and a line under it. */
	flush?: boolean;
	variant?: 'flat';
	children?: ReactNode;
	className?: string;
}): ReactElement {
	const Heading = `h${level}` as const;
	return (
		<section className={className ? `x-card ${className}` : 'x-card'} data-flush={flush ? '' : undefined} data-variant={variant}>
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

/**
 * `.x-delta`: a value against the period before, as a signed percentage ("+12.5 %"), up in success and down in
 * danger; `invert` when less is better (a cost, a load time). `label` puts the change in the app's words ("{change}
 * vs last month"), `fresh` says something started from nothing, `children` come first (a key figure's own line,
 * then " · " and the change). From 0 to 0 it shows only `children`, or nothing.
 */
export function Delta({
	now,
	before,
	invert = false,
	label,
	fresh,
	locale,
	children,
}: {
	now: number;
	before: number;
	invert?: boolean;
	label?: (change: string) => ReactNode;
	fresh?: ReactNode;
	/** For the percentage; the page's language by default. */
	locale?: string;
	children?: ReactNode;
}): ReactElement | null {
	const change = before === 0 ? undefined : (now - before) / Math.abs(before);
	const text =
		change === undefined
			? now === 0 ? null : (fresh ?? null)
			: (() => {
					const formatted = new Intl.NumberFormat(locale ?? (typeof document === 'undefined' ? undefined : document.documentElement.lang || undefined), {
						style: 'percent',
						signDisplay: 'exceptZero',
						maximumFractionDigits: 1,
					}).format(change);
					return label ? label(formatted) : formatted;
				})();
	if (text === null && children === undefined) return null;
	const good = change !== undefined && (invert ? change < 0 : change > 0);
	return (
		<span className="x-delta" data-trend={change === undefined || change === 0 ? undefined : good ? 'up' : 'down'}>
			{children}
			{children !== undefined && text !== null ? ' · ' : null}
			{text}
		</span>
	);
}
