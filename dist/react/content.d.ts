import { type FlagCode } from 'xantoom-design/flags';
import { type ReactElement, type ReactNode, type SVGProps } from 'react';
/** A stable hue (0–359) from an id: the same person keeps one colour on every screen (avatar, cursor, comments). */
export declare function hueOf(seed: string): number;
/**
 * A picture, or the name's initials when there is none or it fails to load: on the theme fill, or with `seed` (the
 * person's id) on a colour of their own.
 */
export declare function Avatar({ src, name, size, shape, seed, decorative, className, }: {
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
}): ReactElement;
export type { FlagCode };
/** A country's flag, drawn (Windows shows flag emojis as two letters). It always sits next to the language's name. */
export declare function Flag({ code, className }: {
    code: FlagCode;
    className?: string;
}): ReactElement;
/** A spinner, named for screen readers. Show it after about 200 ms, for at least about 400 ms. */
export declare function Spinner({ label, size }: {
    label: string;
    size?: 'sm' | 'lg';
}): ReactElement;
/** People together (who is here, who took part): their avatars overlapping, past `max` the rest as "+N". */
export declare function AvatarStack({ people, label, max, size, }: {
    people: readonly {
        id: string;
        name: string;
        src?: string | null;
    }[];
    /** Names the group, with its count ("3 people here"). */
    label: string;
    max?: number;
    size?: 'sm' | 'lg';
}): ReactElement;
/** A page or a panel that waits: it fills its box, and shows only after a beat (a quick answer never flashes it). */
export declare function Loading({ label }: {
    label: string;
}): ReactElement;
/** A titled block (a card): its head with a mark, a count and actions, then what it holds. */
export declare function Card({ title, count, mark, actions, level, flush, variant, children, className, }: {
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
}): ReactElement;
/** 404, an error, offline: what happened and a way out (`children`: the buttons). The same layout in every app. */
export declare function StatusPage({ title, text, code, icon, children, as: Root, }: {
    title: ReactNode;
    text?: ReactNode;
    /** "404", "500": small, above the title. */
    code?: ReactNode;
    icon?: ReactNode;
    children?: ReactNode;
    /** `div` inside a page that has its own <main>. */
    as?: 'main' | 'div';
}): ReactElement;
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
export declare function ErrorPage({ title, text, code, icon, retryLabel, onRetry, children, as, }: ErrorPageProps): ReactElement;
/** The page's toast region, for `toast()`. One per page. */
export declare function Toaster({ label, closeLabel }: {
    label: string;
    closeLabel: string;
}): ReactElement;
/**
 * The system theme's icon: a circle half filled, "light or dark, as the device says" (never a monitor). Drawn like
 * the common icon sets (24 units, a 2-unit stroke in the current colour), for a ThemeCycle, a menu or a setting.
 */
export declare function SystemIcon({ size, ...props }: SVGProps<SVGSVGElement> & {
    size?: number | string;
}): ReactElement;
/**
 * The language icon: a script sign over a Latin A, "change the language" (never a globe, which reads as a region, and
 * never a flag, which reads as one country). Drawn like SystemIcon, for a LanguageMenu's button or a setting.
 */
export declare function LanguagesIcon({ size, ...props }: SVGProps<SVGSVGElement> & {
    size?: number | string;
}): ReactElement;
/**
 * The colour scheme switch (system, light, dark), on `xantoom-design/theme.js`. Call `applyTheme()` before paint.
 * An app that keeps the choice itself (its own palettes for light and dark) passes `value`: the button then shows it
 * and calls `onChange` with the next one, and the app applies it.
 */
export declare function ThemeCycle({ labels, icons, value, onChange, className, }: {
    /** The button's name in each state, e.g. "Theme: system. Switch to light". */
    labels: Record<'system' | 'light' | 'dark', string>;
    /** One <svg> per state, in the order of the cycle. */
    icons: Record<'system' | 'light' | 'dark', ReactElement<Record<string, unknown>>>;
    /** The current choice, when the app keeps it; theme.js keeps it otherwise. */
    value?: 'system' | 'light' | 'dark';
    onChange?: (choice: 'system' | 'light' | 'dark') => void;
    className?: string;
}): ReactElement;
export interface Option<T extends string> {
    value: T;
    label: string;
    /** Shown instead of the label, which stays its accessible name. */
    icon?: ReactNode;
    /** Cannot be picked now: shown faded, skipped by the arrow keys. */
    disabled?: boolean;
}
/** One choice among a few that stay visible (a view, an alignment): radios joined into one control. */
export declare function Options<T extends string>({ legend, name, value, options, onChange, className, }: {
    legend: string;
    name: string;
    value: T;
    options: readonly Option<T>[];
    onChange: (value: T) => void;
    className?: string;
}): ReactElement;
/**
 * `.x-delta`: a value against the period before, as a signed percentage ("+12.5 %"), up in success and down in
 * danger; `invert` when less is better (a cost, a load time). `label` puts the change in the app's words ("{change}
 * vs last month"), `fresh` says something started from nothing, `children` come first (a key figure's own line,
 * then the change, set apart by a space). From 0 to 0 it shows only `children`, or nothing.
 */
export declare function Delta({ now, before, invert, label, fresh, locale, children, }: {
    now: number;
    before: number;
    invert?: boolean;
    label?: (change: string) => ReactNode;
    fresh?: ReactNode;
    /** For the percentage; the page's language by default. */
    locale?: string;
    children?: ReactNode;
}): ReactElement | null;
