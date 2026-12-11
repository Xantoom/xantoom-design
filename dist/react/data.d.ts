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
/**
 * A tree (pages, folders, channels) with the ARIA tree keys: Up and Down move, Right opens or goes in, Left closes
 * or goes up, Home and End, letters go to a name, Enter or Space selects. A click selects, and opens or closes a folder.
 *
 * `onRename` lets F2 or a double click edit a name in place (`renaming` starts it from a menu). `onMove` lets a row be
 * dragged before, after or into another, and Alt with the arrows do the same from the keyboard: Up and Down among its
 * siblings, Right into the folder above it, Left out of its folder. The app applies both and passes the new `nodes`.
 * A long list draws only the rows near the screen.
 */
export declare function Tree({ nodes, label, selected, onSelect, defaultExpanded, expanded, onExpandedChange, onRename, renameLabel, renaming, onRenamingChange, onMove, }: {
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
}): ReactElement;
/**
 * A filter above a table: a button with the facet's name and how many values are on, opening its values to check,
 * each with how many records have it. With `search`, a facet of more than six values gets a field that narrows
 * them; with `clearLabel`, a button under them unchecks them all.
 */
export declare function FacetFilter<T extends string>({ label, options, selected, onChange, search, clearLabel, }: {
    label: string;
    /** A value's `label` is what the search matches when it is text; otherwise its `value`. */
    options: readonly {
        value: T;
        label: ReactNode;
        count?: number;
    }[];
    selected: readonly T[];
    onChange: (selected: T[]) => void;
    /** The search's name, its clear button's, and the text shown when nothing matches. */
    search?: {
        label: string;
        clearLabel: string;
        noMatch: string;
    };
    clearLabel?: string;
}): ReactElement;
