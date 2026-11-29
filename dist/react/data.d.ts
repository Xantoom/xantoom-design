import { type ReactElement, type ReactNode } from 'react';
/**
 * A long list (thousands of rows, a log, a library) that draws only the rows in view. Rows have one fixed height;
 * `render` gives a row's content. The list takes the keyboard as one stop: arrows, Page Up and Down, Home and End
 * move, Enter (or a click) calls `onAction`. Give it a height in the app's CSS (`block-size`).
 */
export declare function VirtualRows({ count, rowHeight, render, label, onAction, className, }: {
    count: number;
    /** In pixels: every row has this height. */
    rowHeight: number;
    render: (index: number) => ReactNode;
    label: string;
    onAction?: (index: number) => void;
    className?: string;
}): ReactElement;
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
export declare function Tree({ nodes, label, selected, onSelect, defaultExpanded, }: {
    nodes: readonly TreeNode[];
    label: string;
    selected?: string;
    onSelect?: (id: string) => void;
    defaultExpanded?: readonly string[];
}): ReactElement;
/**
 * A filter above a table: a button with the facet's name and how many values are on, opening its values to check,
 * each with how many records have it.
 */
export declare function FacetFilter<T extends string>({ label, options, selected, onChange, }: {
    label: string;
    options: readonly {
        value: T;
        label: ReactNode;
        count?: number;
    }[];
    selected: readonly T[];
    onChange: (selected: T[]) => void;
}): ReactElement;
