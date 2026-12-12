import { type CSSProperties, type ReactElement, type ReactNode, useEffect, useId, useRef, useState } from 'react';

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
