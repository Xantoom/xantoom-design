import type { ReactElement, ReactNode } from 'react';
/**
 * The bar of an app whose pages are one place (no sections to go through): its logo and name, the field that adds or
 * finds in the middle, what the app says and the account at the end. Needs site.css.
 */
export declare function AppBar({ name, middle, phone, children, }: {
    /** The home link, `<Link className="x-site-name">` with the logo and the name in a `<span>`. */
    name: ReactNode;
    /** Usually an `x-search` or a `Combobox`. */
    middle?: ReactNode;
    /** Whether the field keeps a line of its own on a phone: on the home page, not on the others. */
    phone?: boolean;
    /** At the end. */
    children?: ReactNode;
}): ReactElement;
/**
 * The head of a page of things: how many there are (its title, read out as it changes), what narrows them (`Chip`s, a
 * live count), then the quiet tools that change it (a folded `SearchField`, `Menu`s on ghost buttons whose label is in
 * a `<span>`: narrow, only their icon stays). Needs library.css, like everything here.
 */
export declare function ListHead({ title, level, chips, children }: {
    title: ReactNode;
    level?: 1 | 2;
    chips?: ReactNode;
    children?: ReactNode;
}): ReactElement;
/** A filter that is on, and the cross that removes it. */
export declare function Chip({ children, removeLabel, onRemove }: {
    children: ReactNode;
    removeLabel: string;
    onRemove: () => void;
}): ReactElement;
/** The cards of a page of things, as many to a row as fit. `min`: `sm` for tall pictures, `lg` for few large ones. */
export declare function Gallery({ min, children }: {
    min?: 'sm' | 'lg';
    children: ReactNode;
}): ReactElement;
/** What is out of the ordinary on a card, in the corner of its picture; `tip` says why. */
export declare function Mark({ tone, tip, children }: {
    tone?: 'live' | 'warning';
    tip?: string;
    children: ReactNode;
}): ReactElement;
/**
 * One thing and its picture (a channel, a film, a world), in a `Gallery`. Every card holds the same facts at the same
 * place, and one line under the name; `mark` is only for what is out of the ordinary.
 */
export declare function PictureCard({ picture, standIn, mark, face, title, level, children, action, off, }: {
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
}): ReactElement;
/** A part of a `Meter`: `own` is the app's, drawn in its colours; the others are grey. */
export interface Share {
    label: string;
    /** In the unit of `total`. */
    value: number;
    /** The value as people read it ("412 GB"). */
    text: string;
    own?: boolean;
}
/** How much of something is taken (a disk, a quota), at a glance. Its figures go in `Shares`, in a `Popover` with `hover`. */
export declare function Meter({ label, shares, total, low }: {
    label?: string;
    shares: readonly Share[];
    total: number;
    low?: boolean;
}): ReactElement;
/** The figures of a `Meter`: the same parts in the same order, then what is `left`. */
export declare function Shares({ shares, left, low }: {
    shares: readonly Share[];
    left?: {
        label: string;
        text: string;
    };
    low?: boolean;
}): ReactElement;
