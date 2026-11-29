import { Button } from './button';
import { Popover } from './popover';
import { type KeyboardEvent, type ReactElement, type ReactNode, useEffect, useId, useRef, useState } from 'react';

/**
 * A long list (thousands of rows, a log, a library) that draws only the rows in view. Rows have one fixed height;
 * `render` gives a row's content. The list takes the keyboard as one stop: arrows, Page Up and Down, Home and End
 * move, Enter (or a click) calls `onAction`. Give it a height in the app's CSS (`block-size`).
 */
export function VirtualRows({
	count,
	rowHeight,
	render,
	label,
	onAction,
	className,
}: {
	count: number;
	/** In pixels: every row has this height. */
	rowHeight: number;
	render: (index: number) => ReactNode;
	label: string;
	onAction?: (index: number) => void;
	className?: string;
}): ReactElement {
	const id = useId();
	const box = useRef<HTMLDivElement>(null);
	// The first row in view, not the scroll offset: scrolling within a row renders nothing (React skips an equal state).
	const [start, setStart] = useState(0);
	const [height, setHeight] = useState(0);
	const [active, setActive] = useState(0);

	useEffect(() => {
		const node = box.current;
		if (!node) return;
		const observer = new ResizeObserver(() => setHeight(node.clientHeight));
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
		const y = next * rowHeight;
		if (y < node.scrollTop) node.scrollTop = y;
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
				key={index}
				id={`${id}-${index}`}
				role="row"
				aria-rowindex={index + 1}
				data-active={index === active ? '' : undefined}
				style={{ insetBlockStart: index * rowHeight, blockSize: rowHeight }}
				onClick={() => {
					setActive(index);
					onAction?.(index);
				}}
			>
				<div role="gridcell">{render(index)}</div>
			</div>,
		);
	}

	return (
		<div
			ref={box}
			className={className ? `x-rows ${className}` : 'x-rows'}
			role="grid"
			aria-label={label}
			aria-rowcount={count}
			aria-activedescendant={count ? `${id}-${active}` : undefined}
			tabIndex={0}
			onScroll={(event) => setStart(Math.floor(event.currentTarget.scrollTop / rowHeight))}
			onKeyDown={(event) => {
				const move = keys[event.key];
				if (!move) return;
				event.preventDefault();
				move();
			}}
		>
			<div style={{ blockSize: count * rowHeight }}>{rows}</div>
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
 * each with how many records have it.
 */
export function FacetFilter<T extends string>({
	label,
	options,
	selected,
	onChange,
}: {
	label: string;
	options: readonly { value: T; label: ReactNode; count?: number }[];
	selected: readonly T[];
	onChange: (selected: T[]) => void;
}): ReactElement {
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
				{options.map((option) => (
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
			</div>
		</Popover>
	);
}
