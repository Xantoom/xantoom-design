import type { ReactElement, ReactNode } from 'react';

/**
 * The bar of an app whose pages are one place (no sections to go through): its logo and name, the field that adds or
 * finds in the middle, what the app says and the account at the end. Needs site.css.
 */
export function AppBar({
	name,
	middle,
	phone = true,
	children,
}: {
	/** The home link, `<Link className="x-site-name">` with the logo and the name in a `<span>`. */
	name: ReactNode;
	/** Usually an `x-search` or a `Combobox`. */
	middle?: ReactNode;
	/** Whether the field keeps a line of its own on a phone: on the home page, not on the others. */
	phone?: boolean;
	/** At the end. */
	children?: ReactNode;
}): ReactElement {
	return (
		<header className="x-site-header">
			<div className="x-container">
				{name}
				{middle ? <div data-middle={phone ? '' : 'wide'}>{middle}</div> : null}
				<div data-end="">{children}</div>
			</div>
		</header>
	);
}

/**
 * The head of a page of things: how many there are (its title, read out as it changes), what narrows them (`Chip`s, a
 * live count), then the quiet tools that change it (a folded `SearchField`, `Menu`s on ghost buttons whose label is in
 * a `<span>`: narrow, only their icon stays). Needs library.css, like everything here.
 */
export function ListHead({ title, level = 1, chips, children }: { title: ReactNode; level?: 1 | 2; chips?: ReactNode; children?: ReactNode }): ReactElement {
	const Heading = level === 1 ? 'h1' : 'h2';
	return (
		<header className="x-list-head">
			<div className="x-list-row">
				<Heading aria-live="polite">{title}</Heading>
				{chips ? <div data-chips="">{chips}</div> : null}
				{children ? <div data-end="">{children}</div> : null}
			</div>
		</header>
	);
}

/** A filter that is on, and the cross that removes it. */
export function Chip({ children, removeLabel, onRemove }: { children: ReactNode; /** "Remove Live". */ removeLabel: string; onRemove: () => void }): ReactElement {
	return (
		<span className="x-chip">
			{children}
			<button type="button" aria-label={removeLabel} onClick={onRemove}>
				<svg viewBox="0 0 24 24" fill="none" stroke="currentcolor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
					<path d="M18 6 6 18M6 6l12 12" />
				</svg>
			</button>
		</span>
	);
}

/** The cards of a page of things, as many to a row as fit. `min`: `sm` for tall pictures, `lg` for few large ones. */
export function Gallery({ min, children }: { min?: 'sm' | 'lg'; /** `PictureCard`s. */ children: ReactNode }): ReactElement {
	return (
		<ul className="x-gallery" data-min={min}>
			{children}
		</ul>
	);
}

/** What is out of the ordinary on a card, in the corner of its picture; `tip` says why. */
export function Mark({ tone, tip, children }: { /** `live`: running right now. `warning`: it should be, and is not. */ tone?: 'live' | 'warning'; tip?: string; children: ReactNode }): ReactElement {
	return (
		<span className="x-mark" data-tone={tone} data-tip={tip}>
			{children}
		</span>
	);
}

/**
 * One thing and its picture (a channel, a film, a world), in a `Gallery`. Every card holds the same facts at the same
 * place, and one line under the name; `mark` is only for what is out of the ordinary.
 */
export function PictureCard({
	picture,
	standIn,
	mark,
	face,
	title,
	level = 2,
	children,
	action,
	off = false,
}: {
	/** An address, or the app's own `<img>`, `<svg>` or `<video>`. */
	picture?: ReactNode;
	/** No picture: another one's address, whose colours fill its place. */
	standIn?: string | null | undefined;
	/** A `Mark`. */
	mark?: ReactNode;
	/** An `Avatar` over the picture's edge, for a person or a channel. */
	face?: ReactNode;
	/** The link to the thing, its name inside: the whole card presses it. */
	title: ReactNode;
	level?: 2 | 3 | 4;
	/** The one line under the name. Cut when long: a link with the whole text in `data-tip`, `tabIndex={-1}`. */
	children?: ReactNode;
	/** The one thing to do without opening it: a link or a button, `className="x-picture-act"`, named by `aria-label`. */
	action?: ReactNode;
	/** There, but nothing happens with it: without its colours. */
	off?: boolean;
}): ReactElement {
	const Heading = `h${level}` as 'h2' | 'h3' | 'h4';
	const image = (src: string, stand?: string) => <img src={src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" data-stand-in={stand} />;
	return (
		<li className="x-picture-card" data-off={off ? '' : undefined}>
			<div className="x-picture">{typeof picture === 'string' ? image(picture) : (picture ?? (standIn ? image(standIn, '') : null))}</div>
			{mark}
			{face}
			<div className="x-picture-words">
				<Heading>{title}</Heading>
				{children === undefined ? null : <p>{children}</p>}
			</div>
			{action}
		</li>
	);
}

/** A part of a `Meter`: `own` is the app's, drawn in its colours; the others are grey. */
export interface Share {
	label: string;
	/** In the unit of `total`. */
	value: number;
	/** The value as people read it ("412 GB"). */
	text: string;
	own?: boolean;
}

const share = (value: number, total: number) => ({ '--share': `${total > 0 ? Math.min(100, (Math.max(0, value) / total) * 100) : 0}%` }) as React.CSSProperties;

/** How much of something is taken (a disk, a quota), at a glance. Its figures go in `Shares`, in a `Popover` with `hover`. */
export function Meter({ label, shares, total, low = false }: { /** What it says in words: "126 GB free of 1 TB". Left out where a button around it says it. */ label?: string; shares: readonly Share[]; total: number; /** Running out. */ low?: boolean }): ReactElement {
	return (
		<span className="x-meter" data-tone={low ? 'danger' : undefined} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
			{shares.map((part) => (
				<i key={part.label} data-own={part.own ? '' : undefined} style={share(part.value, total)} />
			))}
		</span>
	);
}

/** The figures of a `Meter`: the same parts in the same order, then what is `left`. */
export function Shares({ shares, left, low = false }: { shares: readonly Share[]; left?: { label: string; text: string }; low?: boolean }): ReactElement {
	return (
		<dl className="x-shares" data-tone={low ? 'danger' : undefined}>
			{shares.map((part) => (
				<div key={part.label} data-own={part.own ? '' : undefined}>
					<dt>{part.label}</dt>
					<dd>{part.text}</dd>
				</div>
			))}
			{left ? (
				<div data-left="">
					<dt>{left.label}</dt>
					<dd>{left.text}</dd>
				</div>
			) : null}
		</dl>
	);
}
