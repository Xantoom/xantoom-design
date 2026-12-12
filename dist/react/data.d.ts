import { type CSSProperties, type ReactElement, type ReactNode } from 'react';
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
export declare function VirtualRows({ count, rowHeight, render, label, onAction, rowKey, columns, header, minWidth, narrow, fit, className, style, }: {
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
    narrow?: {
        columns: string;
        at?: number;
    };
    /** As tall as its rows, up to `--x-rows-max`. Without it, give the list a height. */
    fit?: boolean;
    className?: string;
    style?: CSSProperties;
}): ReactElement;
