import { fold, pageLocale } from '../shared.js';
import { Button } from './button';
import { SearchField } from './controls';
import { Popover } from './popover';
import { type CSSProperties, type DragEvent, type KeyboardEvent, type ReactElement, type ReactNode, useEffect, useId, useRef, useState } from 'react';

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
	/** The label as plain text when it is not: what typing finds, and what renaming starts from. */
	text?: string;
	icon?: ReactNode;
	/** A folder: its children, even an empty list. */
	children?: readonly TreeNode[];
	/** A folder whose children are not loaded yet: load them in `onExpandedChange`. */
	folder?: boolean;
	/** At the end of the row, on hover and focus (always on touch): one small button, usually a Menu. */
	actions?: ReactNode;
}

/** Where a node goes: its new parent (null at the root), and the sibling it follows (null: first). */
export interface TreeMove {
	parent: string | null;
	after: string | null;
}

const nameOf = (node: TreeNode): string => node.text ?? (typeof node.label === 'string' ? node.label : '');

/**
 * A tree (pages, folders, channels) with the ARIA tree keys: Up and Down move, Right opens or goes in, Left closes
 * or goes up, Home and End, letters go to a name, Enter or Space selects. A click selects, and opens or closes a folder.
 *
 * `onRename` lets F2 or a double click edit a name in place (`renaming` starts it from a menu). `onMove` lets a row be
 * dragged before, after or into another, and Alt with the arrows do the same from the keyboard: Up and Down among its
 * siblings, Right into the folder above it, Left out of its folder. The app applies both and passes the new `nodes`.
 * A long list draws only the rows near the screen.
 */
export function Tree({
	nodes,
	label,
	selected,
	onSelect,
	defaultExpanded = [],
	expanded,
	onExpandedChange,
	onRename,
	renameLabel,
	renaming,
	onRenamingChange,
	onMove,
}: {
	nodes: readonly TreeNode[];
	label: string;
	selected?: string;
	onSelect?: (id: string) => void;
	defaultExpanded?: readonly string[];
	/** The open folders, kept by the app (saved, or loaded one by one); otherwise the tree keeps them. */
	expanded?: readonly string[];
	onExpandedChange?: (expanded: string[]) => void;
	onRename?: (id: string, name: string) => void;
	/** The name of the field a node is renamed in. */
	renameLabel?: string;
	/** The node being renamed, when the app starts it; `onRenamingChange(null)` says it ended. */
	renaming?: string | null;
	onRenamingChange?: (id: string | null) => void;
	onMove?: (id: string, to: TreeMove) => void;
}): ReactElement {
	const base = useId();
	const [own, setOwn] = useState<readonly string[]>(defaultExpanded);
	const open = new Set(expanded ?? own);
	const [focus, setFocus] = useState<string | undefined>(selected);
	const [ownEdit, setOwnEdit] = useState<string | null>(null);
	const editing = renaming === undefined ? ownEdit : renaming;
	const [dragged, setDragged] = useState<string | null>(null);
	const [drop, setDrop] = useState<{ id: string; at: 'before' | 'into' | 'after' } | null>(null);
	const hold = useRef<{ id?: string; timer?: ReturnType<typeof setTimeout> }>({});
	const typed = useRef({ text: '', at: 0 });
	const refocus = useRef<string | null>(null);

	// The visible items in order, each with its parent and siblings: what the keys walk and a move counts from.
	interface Item {
		node: TreeNode;
		parent?: Item;
		siblings: readonly TreeNode[];
	}
	const shown: Item[] = [];
	const items = new Map<string, Item>();
	const walk = (list: readonly TreeNode[], parent?: Item): void => {
		for (const node of list) {
			const item = { node, parent, siblings: list };
			shown.push(item);
			items.set(node.id, item);
			if (node.children && open.has(node.id)) walk(node.children, item);
		}
	};
	walk(nodes);
	const current = focus !== undefined && items.has(focus) ? focus : shown[0]?.node.id;
	const isFolder = (node: TreeNode): boolean => node.children !== undefined || node.folder === true;

	// A moved or renamed node was drawn again, elsewhere perhaps: the focus follows it.
	useEffect(() => {
		if (refocus.current === null) return;
		document.getElementById(`${base}${refocus.current}`)?.focus();
		refocus.current = null;
	});
	useEffect(() => () => clearTimeout(hold.current.timer), []);

	const toggle = (id: string, to = !open.has(id)): void => {
		if (to === open.has(id)) return;
		const next = new Set(open);
		if (to) next.add(id);
		else next.delete(id);
		setOwn([...next]);
		onExpandedChange?.([...next]);
	};
	const go = (id: string | undefined): void => {
		if (!id) return;
		setFocus(id);
		document.getElementById(`${base}${id}`)?.focus();
	};
	const edit = (id: string | null): void => {
		setOwnEdit(id);
		onRenamingChange?.(id);
	};
	const rename = (node: TreeNode, name: string | null): void => {
		refocus.current = node.id;
		edit(null);
		if (name?.trim() && name.trim() !== nameOf(node)) onRename?.(node.id, name.trim());
	};
	const inside = (item: Item | undefined, id: string): boolean => item !== undefined && (item.node.id === id || inside(item.parent, id));
	const place = (id: string, to: TreeMove): void => {
		refocus.current = id;
		setFocus(id);
		if (to.parent !== null) toggle(to.parent, true);
		onMove?.(id, to);
	};
	/** Alt and an arrow: the same moves as dragging. */
	const shift = ({ node, parent, siblings }: Item, key: string): boolean => {
		const at = siblings.indexOf(node);
		const up = parent?.node.id ?? null;
		const above = siblings[at - 1];
		if (key === 'ArrowUp' && above) place(node.id, { parent: up, after: siblings[at - 2]?.id ?? null });
		else if (key === 'ArrowDown' && siblings[at + 1]) place(node.id, { parent: up, after: siblings[at + 1]?.id ?? null });
		else if (key === 'ArrowRight' && above) place(node.id, { parent: above.id, after: above.children?.at(-1)?.id ?? null });
		else if (key === 'ArrowLeft' && parent) place(node.id, { parent: parent.parent?.node.id ?? null, after: parent.node.id });
		else return false;
		return true;
	};

	const onKeyDown = (event: KeyboardEvent): void => {
		// The row's own keys: a field or a button inside it keeps its meaning.
		if (!(event.target instanceof Element) || event.target.getAttribute('role') !== 'treeitem') return;
		const at = shown.findIndex((item) => item.node.id === current);
		const item = shown[at];
		if (!item || event.ctrlKey || event.metaKey) return;
		const { node } = item;
		const folder = isFolder(node);
		const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
		const key = rtl && event.key === 'ArrowLeft' ? 'ArrowRight' : rtl && event.key === 'ArrowRight' ? 'ArrowLeft' : event.key;
		if (event.altKey) {
			if (onMove && shift(item, key)) event.preventDefault();
			return;
		}
		const keys: Record<string, () => void> = {
			ArrowDown: () => go(shown[at + 1]?.node.id),
			ArrowUp: () => go(shown[at - 1]?.node.id),
			Home: () => go(shown[0]?.node.id),
			End: () => go(shown.at(-1)?.node.id),
			ArrowRight: () => (folder && !open.has(node.id) ? toggle(node.id, true) : folder && go(node.children?.[0]?.id)),
			ArrowLeft: () => (folder && open.has(node.id) ? toggle(node.id, false) : go(item.parent?.node.id)),
			Enter: () => onSelect?.(node.id),
			' ': () => onSelect?.(node.id),
			...(onRename ? { F2: () => edit(node.id) } : {}),
		};
		const run = keys[key];
		if (run) run();
		else if (key.length === 1) {
			const t = typed.current;
			t.text = (event.timeStamp - t.at > 700 ? '' : t.text) + fold(key);
			t.at = event.timeStamp;
			const from = t.text.length === 1 ? at + 1 : at;
			go([...shown.slice(from), ...shown.slice(0, from)].find((other) => fold(nameOf(other.node)).startsWith(t.text))?.node.id);
		} else return;
		event.preventDefault();
	};

	const endDrag = (): void => {
		clearTimeout(hold.current.timer);
		hold.current = {};
		setDragged(null);
		setDrop(null);
	};
	const over = (event: DragEvent<HTMLElement>, item: Item): void => {
		if (dragged === null || inside(item, dragged)) return setDrop(null);
		event.preventDefault();
		event.dataTransfer.dropEffect = 'move';
		const { id } = item.node;
		const box = event.currentTarget.getBoundingClientRect();
		const y = (event.clientY - box.top) / box.height;
		// After an open folder would land under its children: there, its lower edge means into it.
		const next = y < 0.25 ? 'before' : y > 0.75 && !open.has(id) ? 'after' : 'into';
		if (drop?.id !== id || drop.at !== next) setDrop({ id, at: next });
		// Held over a closed folder, it opens.
		if (hold.current.id !== id) {
			clearTimeout(hold.current.timer);
			hold.current = { id, timer: isFolder(item.node) && !open.has(id) ? setTimeout(() => toggle(id, true), 700) : undefined };
		}
	};
	const dropOn = (event: DragEvent, { node, parent, siblings }: Item): void => {
		event.preventDefault();
		const id = dragged;
		const at = drop?.at;
		endDrag();
		if (id === null || at === undefined || drop?.id !== node.id) return;
		const up = parent?.node.id ?? null;
		const others = siblings.filter((other) => other.id !== id);
		if (at === 'into') place(id, { parent: node.id, after: node.children?.filter((child) => child.id !== id).at(-1)?.id ?? null });
		else place(id, { parent: up, after: at === 'after' ? node.id : (others[others.indexOf(node) - 1]?.id ?? null) });
	};

	const draw = (list: readonly TreeNode[]): ReactNode =>
		list.map((node) => {
			const item = items.get(node.id);
			if (!item) return null;
			const folder = isFolder(node);
			const isOpen = folder && open.has(node.id);
			return (
				<li
					key={node.id}
					id={`${base}${node.id}`}
					role="treeitem"
					aria-labelledby={`${base}${node.id}-name`}
					aria-expanded={folder ? isOpen : undefined}
					aria-selected={node.id === selected}
					tabIndex={node.id === current ? 0 : -1}
					onFocus={(event) => {
						if (event.target === event.currentTarget) setFocus(node.id);
					}}
				>
					<span
						className="x-tree-row"
						draggable={onMove !== undefined && editing !== node.id}
						data-dragged={dragged === node.id ? '' : undefined}
						data-drop={drop?.id === node.id ? drop.at : undefined}
						onDragStart={(event) => {
							event.dataTransfer.effectAllowed = 'move';
							event.dataTransfer.setData('text/plain', nameOf(node));
							setDragged(node.id);
						}}
						onDragOver={(event) => over(event, item)}
						onDrop={(event) => dropOn(event, item)}
						onDragEnd={endDrag}
						onClick={(event) => {
							// What a field, a button or its menu does is not a press of the row.
							if (editing === node.id || (event.target instanceof Element && event.target.closest('.x-tree-actions'))) return;
							go(node.id);
							onSelect?.(node.id);
							if (folder && event.detail < 2) toggle(node.id);
						}}
						onDoubleClick={(event) => {
							if (!onRename || (event.target instanceof Element && event.target.closest('.x-tree-actions'))) return;
							// The first press of the two opened or closed the folder: it goes back as it was.
							if (folder) toggle(node.id);
							edit(node.id);
						}}
					>
						{node.icon}
						{onRename && editing === node.id ? (
							<input
								className="x-input"
								data-size="sm"
								aria-label={renameLabel}
								defaultValue={nameOf(node)}
								ref={(input) => {
									if (!input || input.dataset.ready !== undefined) return;
									input.dataset.ready = '';
									input.focus();
									input.select();
								}}
								onKeyDown={(event) => {
									if (event.key === 'Enter') rename(node, event.currentTarget.value);
									else if (event.key === 'Escape') rename(node, null);
									else return;
									event.currentTarget.dataset.done = '';
									event.preventDefault();
									event.stopPropagation();
								}}
								onBlur={(event) => {
									// Left by a press elsewhere: the name is kept, and the focus stays where it went.
									const { value, dataset } = event.currentTarget;
									if (dataset.done !== undefined) return;
									rename(node, value);
									refocus.current = null;
								}}
							/>
						) : (
							<span id={`${base}${node.id}-name`}>{node.label}</span>
						)}
						{node.actions ? <span className="x-tree-actions">{node.actions}</span> : null}
					</span>
					{isOpen && node.children?.length ? <ul role="group">{draw(node.children)}</ul> : null}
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
	const needle = fold(query.trim());
	const searching = search !== undefined && options.length > 6;
	const shown = searching && needle
		? options.filter((option) => fold(typeof option.label === 'string' ? option.label : option.value).includes(needle))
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
						{option.count === undefined ? null : <small>{new Intl.NumberFormat(pageLocale()).format(option.count)}</small>}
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
