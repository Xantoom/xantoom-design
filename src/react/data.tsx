import { Button } from './button';
import { SearchField } from './controls';
import { Popover } from './popover';
import { type CSSProperties, type KeyboardEvent, type ReactElement, type ReactNode, useEffect, useId, useRef, useState } from 'react';

/** What a click inside a row leaves to itself: a control there does its own thing, not the row's action. */
const CONTROLS = 'a[href], button, input, label, select, textarea, [role="checkbox"], [role="button"]';

/**
 * A long list (thousands of rows, a log, a library) that draws only the rows in view. Rows have one fixed height;
 * `render` gives a row's content. The list takes the keyboard as one stop: arrows, Page Up and Down, Home and End
 * move, Enter (or a click) calls `onAction`; a control inside a row (a checkbox, a link) keeps its own click and keys.
 * Give it a height in the app's CSS (`block-size`).
 *
 * With `columns` it is a table: `render` returns the row's cells (`role="gridcell"`, one `role="rowheader"` naming
 * the row), `header` the column headers (`role="columnheader"`), kept on top while the rows scroll, and `minWidth`
 * the width under which it scrolls sideways. `narrow` rearranges it instead when the list is narrower than `at`
 * (640 px by default): its `columns` replace the others, and `render` and `header` (then a function) get `true` to
 * draw only those cells (the row's name and what matters most).
 *
 * `fit` makes it as tall as its rows, up to `--x-rows-max`: a short list shows whole, a long one scrolls inside.
 */
export function VirtualRows({
	count,
	rowHeight,
	render,
	label,
	onAction,
	rowKey,
	columns,
	header,
	minWidth,
	narrow,
	fit = false,
	className,
	style,
}: {
	count: number;
	/** In pixels: every row has this height. */
	rowHeight: number;
	render: (index: number, narrow: boolean) => ReactNode;
	label: string;
	onAction?: (index: number) => void;
	/** A row's stable key (its record's id): React keeps its cells across a scroll or a sort. */
	rowKey?: (index: number) => string;
	/** The table's columns, as `grid-template-columns` (`"48px minmax(220px, 2fr) repeat(3, minmax(140px, 1fr))"`). */
	columns?: string;
	/** The column headers' cells, with `columns`; a function when the table has a `narrow` layout. */
	header?: ReactNode | ((narrow: boolean) => ReactNode);
	/** In pixels: narrower than this, the table scrolls sideways (not in its `narrow` layout). */
	minWidth?: number;
	/** The table's layout under `at` pixels (640 by default): fewer `columns`, which `render` and `header` draw. */
	narrow?: { columns: string; at?: number };
	/** As tall as its rows, up to `--x-rows-max`. Without it, give the list a height. */
	fit?: boolean;
	className?: string;
	style?: CSSProperties;
}): ReactElement {
	const id = useId();
	const box = useRef<HTMLDivElement>(null);
	const head = useRef<HTMLDivElement>(null);
	// The first row in view, not the scroll offset: scrolling within a row renders nothing (React skips an equal state).
	const [start, setStart] = useState(0);
	const [height, setHeight] = useState(0);
	const [width, setWidth] = useState(Number.POSITIVE_INFINITY);
	const [active, setActive] = useState(0);
	const table = columns !== undefined;
	const small = table && narrow !== undefined && width < (narrow.at ?? 640);
	const heading = typeof header === 'function' ? header(small) : header;
	const above = table && header !== undefined ? 1 : 0;

	useEffect(() => {
		const node = box.current;
		if (!node) return;
		const observer = new ResizeObserver(() => {
			setHeight(node.clientHeight);
			setWidth(node.clientWidth);
		});
		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	const first = Math.max(0, start - 4);
	const last = Math.min(count, start + Math.ceil(height / rowHeight) + 5);
	const page = Math.max(1, Math.floor(height / rowHeight) - 1);

	const go = (index: number): void => {
		const next = Math.min(count - 1, Math.max(0, index));
		setActive(next);
		const node = box.current;
		if (!node) return;
		// The header stays on top: the rows start under it, and it hides what scrolls beneath.
		const top = head.current?.offsetHeight ?? 0;
		const y = next * rowHeight + top;
		if (y - top < node.scrollTop) node.scrollTop = y - top;
		else if (y + rowHeight > node.scrollTop + node.clientHeight) node.scrollTop = y + rowHeight - node.clientHeight;
	};

	const keys: Record<string, () => void> = {
		ArrowDown: () => go(active + 1),
		ArrowUp: () => go(active - 1),
		PageDown: () => go(active + page),
		PageUp: () => go(active - page),
		Home: () => go(0),
		End: () => go(count - 1),
		Enter: () => onAction?.(active),
	};

	const rows: ReactElement[] = [];
	for (let index = first; index < last; index++) {
		rows.push(
			<div
				key={rowKey ? rowKey(index) : index}
				id={`${id}-${index}`}
				role="row"
				aria-rowindex={index + 1 + above}
				data-active={index === active ? '' : undefined}
				style={{ insetBlockStart: index * rowHeight, blockSize: rowHeight }}
				onClick={(event) => {
					setActive(index);
					if (event.target instanceof Element && event.target.closest(CONTROLS)) return;
					onAction?.(index);
				}}
			>
				{table ? render(index, small) : <div role="gridcell">{render(index, small)}</div>}
			</div>,
		);
	}

	return (
		<div
			ref={box}
			className={className ? `x-rows ${className}` : 'x-rows'}
			role="grid"
			aria-label={label}
			aria-rowcount={count + above}
			aria-activedescendant={count ? `${id}-${active}` : undefined}
			tabIndex={0}
			data-columns={table ? '' : undefined}
			data-narrow={small ? '' : undefined}
			data-fit={fit ? '' : undefined}
			style={table ? ({ ...style, '--x-columns': small ? narrow?.columns : columns } as CSSProperties) : style}
			onScroll={(event) => setStart(Math.floor(event.currentTarget.scrollTop / rowHeight))}
			onKeyDown={(event) => {
				// The list's own keys: a key inside a control of a row (a checkbox, a field) keeps its meaning.
				if (event.target !== event.currentTarget) return;
				const move = keys[event.key];
				if (!move) return;
				event.preventDefault();
				move();
			}}
		>
			<div style={minWidth && !small ? { minInlineSize: minWidth } : undefined}>
				{above ? (
					<div ref={head} role="row" aria-rowindex={1} data-head="">
						{heading}
					</div>
				) : null}
				<div data-body="" style={{ blockSize: count * rowHeight }}>
					{rows}
				</div>
			</div>
		</div>
	);
}

export interface TreeNode {
	id: string;
	label: ReactNode;
	icon?: ReactNode;
	/** A folder: its children, even an empty list. */
	children?: readonly TreeNode[];
}

/**
 * A tree (pages, folders, channels) with the ARIA tree keys: Up and Down move, Right opens or goes in, Left closes
 * or goes up, Home and End, Enter or Space selects. A click selects, and opens or closes a folder.
 */
export function Tree({
	nodes,
	label,
	selected,
	onSelect,
	defaultExpanded = [],
}: {
	nodes: readonly TreeNode[];
	label: string;
	selected?: string;
	onSelect?: (id: string) => void;
	defaultExpanded?: readonly string[];
}): ReactElement {
	const base = useId();
	const [open, setOpen] = useState(() => new Set(defaultExpanded));
	const [focus, setFocus] = useState<string | undefined>(selected);

	// The visible items in order, each with its parent: what the keys walk.
	const shown: { node: TreeNode; parent?: string }[] = [];
	const walk = (list: readonly TreeNode[], parent?: string): void => {
		for (const node of list) {
			shown.push({ node, parent });
			if (node.children && open.has(node.id)) walk(node.children, node.id);
		}
	};
	walk(nodes);
	const current = shown.some((item) => item.node.id === focus) ? focus : shown[0]?.node.id;

	const toggle = (id: string, to?: boolean): void =>
		setOpen((before) => {
			const next = new Set(before);
			if (to ?? !next.has(id)) next.add(id);
			else next.delete(id);
			return next;
		});
	const move = (id: string | undefined): void => {
		if (!id) return;
		setFocus(id);
		document.getElementById(`${base}${id}`)?.focus();
	};

	const onKeyDown = (event: KeyboardEvent): void => {
		const at = shown.findIndex((item) => item.node.id === current);
		const item = shown[at];
		if (!item) return;
		const { node } = item;
		const folder = node.children !== undefined;
		const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
		const key = rtl && event.key === 'ArrowLeft' ? 'ArrowRight' : rtl && event.key === 'ArrowRight' ? 'ArrowLeft' : event.key;
		const keys: Record<string, () => void> = {
			ArrowDown: () => move(shown[at + 1]?.node.id),
			ArrowUp: () => move(shown[at - 1]?.node.id),
			Home: () => move(shown[0]?.node.id),
			End: () => move(shown.at(-1)?.node.id),
			ArrowRight: () => (folder && !open.has(node.id) ? toggle(node.id, true) : folder && move(node.children?.[0]?.id)),
			ArrowLeft: () => (folder && open.has(node.id) ? toggle(node.id, false) : move(item.parent)),
			Enter: () => onSelect?.(node.id),
			' ': () => onSelect?.(node.id),
		};
		const run = keys[key];
		if (!run) return;
		event.preventDefault();
		run();
	};

	const draw = (list: readonly TreeNode[]): ReactNode =>
		list.map((node) => {
			const folder = node.children !== undefined;
			const expanded = folder && open.has(node.id);
			return (
				<li
					key={node.id}
					id={`${base}${node.id}`}
					role="treeitem"
					aria-expanded={folder ? expanded : undefined}
					aria-selected={node.id === selected}
					tabIndex={node.id === current ? 0 : -1}
					onFocus={(event) => {
						if (event.target === event.currentTarget) setFocus(node.id);
					}}
				>
					<span
						className="x-tree-row"
						onClick={() => {
							move(node.id);
							onSelect?.(node.id);
							if (folder) toggle(node.id);
						}}
					>
						{node.icon}
						<span>{node.label}</span>
					</span>
					{expanded && node.children?.length ? <ul role="group">{draw(node.children)}</ul> : null}
				</li>
			);
		});

	return (
		<ul className="x-tree" role="tree" aria-label={label} onKeyDown={onKeyDown}>
			{draw(nodes)}
		</ul>
	);
}

/**
 * A filter above a table: a button with the facet's name and how many values are on, opening its values to check,
 * each with how many records have it. With `search`, a facet of more than six values gets a field that narrows
 * them; with `clearLabel`, a button under them unchecks them all.
 */
export function FacetFilter<T extends string>({
	label,
	options,
	selected,
	onChange,
	search,
	clearLabel,
}: {
	label: string;
	/** A value's `label` is what the search matches when it is text; otherwise its `value`. */
	options: readonly { value: T; label: ReactNode; count?: number }[];
	selected: readonly T[];
	onChange: (selected: T[]) => void;
	/** The search's name, its clear button's, and the text shown when nothing matches. */
	search?: { label: string; clearLabel: string; noMatch: string };
	clearLabel?: string;
}): ReactElement {
	const [query, setQuery] = useState('');
	const needle = query.trim().toLocaleLowerCase();
	const searching = search !== undefined && options.length > 6;
	const shown = searching && needle
		? options.filter((option) => (typeof option.label === 'string' ? option.label : option.value).toLocaleLowerCase().includes(needle))
		: options;
	return (
		<Popover
			label={label}
			trigger={(props) => (
				<Button {...props} aria-haspopup="true">
					{label}
					{selected.length ? <span className="x-count">{selected.length}</span> : null}
				</Button>
			)}
		>
			<div className="x-facet">
				{searching ? <SearchField label={search.label} clearLabel={search.clearLabel} value={query} onChange={setQuery} /> : null}
				{searching && shown.length === 0 ? <p>{search.noMatch}</p> : null}
				{shown.map((option) => (
					<label key={option.value}>
						<input
							type="checkbox"
							className="x-checkbox"
							checked={selected.includes(option.value)}
							onChange={(event) =>
								onChange(event.target.checked ? [...selected, option.value] : selected.filter((value) => value !== option.value))
							}
						/>
						{option.label}
						{option.count === undefined ? null : <small>{new Intl.NumberFormat().format(option.count)}</small>}
					</label>
				))}
				{clearLabel && selected.length ? (
					<Button variant="ghost" size="sm" onClick={() => onChange([])}>
						{clearLabel}
					</Button>
				) : null}
			</div>
		</Popover>
	);
}
