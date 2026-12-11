import { type ButtonSize } from './button';
import { type FlagCode } from './content';
import { type ReactElement, type ReactNode } from 'react';
/** What the menu's button must carry: it opens the menu, and says so. */
export interface MenuTriggerProps {
    popoverTarget: string;
    'aria-haspopup': 'menu';
    'aria-expanded': boolean;
}
/**
 * A short list of actions or choices in a popover, anchored to its button: Escape, a click outside and a choice close
 * it, arrow keys, Home and End move through it (xantoom.js), and focus returns to the button.
 */
export declare function Menu({ trigger, label, children, rows, className, }: {
    /** The button; spread the props on it. */
    trigger: (props: MenuTriggerProps) => ReactNode;
    /** The menu's accessible name. */
    label: string;
    children: ReactNode;
    /** Shows this many items and half the next, then scrolls. */
    rows?: number;
    /** Size only. Never a display (flex, grid): it would show the closed menu. */
    className?: string;
}): ReactElement;
/**
 * A menu opened at the pointer by a right click on `children` (one element), a long press on Android, Shift F10 or the
 * Menu key. It cannot be seen and does not exist on iOS: give the same `items` a visible button too (a Menu).
 */
export declare function ContextMenu({ label, items, children, }: {
    /** The menu's accessible name. */
    label: string;
    items: ReactNode;
    /** The element the menu is about: it receives `data-context-menu`. */
    children: ReactElement<Record<string, unknown>>;
}): ReactElement;
export interface MenuItemProps {
    icon?: ReactNode;
    children: ReactNode;
    /** A second line under the label, muted (a count, a note). */
    description?: ReactNode;
    /** A short value at the end (a format, a size). */
    detail?: ReactNode;
    onSelect?: () => void;
    /** One choice among several: `true` marks it current (a check), `false` an other choice. */
    checked?: boolean;
    tone?: 'danger';
    /** A shortcut shown at the end (not wired). */
    shortcut?: ReactNode;
    /** A submenu: the items it opens to the side, on hover, a press or the right arrow. */
    items?: ReactNode;
    /** A link instead of an action. */
    href?: string;
    /** Where the link opens (`_blank`: a new tab, with `rel="noopener"`). */
    target?: string;
    download?: boolean | string;
    disabled?: boolean;
}
export declare function MenuItem({ icon, children, description, detail, onSelect, checked, tone, shortcut, items, href, target, download, disabled, }: MenuItemProps): ReactElement;
export declare function MenuLabel({ children }: {
    children: ReactNode;
}): ReactElement;
/** Choices of which one is current: a named group, so the set is announced. */
export declare function MenuGroup({ label, children }: {
    label: string;
    children: ReactNode;
}): ReactElement;
export declare function MenuSeparator(): ReactElement;
/**
 * A button of the caller's (an icon, a flag) that opens a short list of choices, the current one checked: a language, a
 * theme, a track. Unlike a Select, the button shows nothing of the choice by itself.
 */
export declare function ChoiceMenu<T extends string>({ trigger, label, choices, value, onChange, }: {
    trigger: (props: MenuTriggerProps) => ReactNode;
    label: string;
    choices: readonly {
        value: T;
        label: ReactNode;
        icon?: ReactNode;
        description?: ReactNode;
    }[];
    value: T;
    onChange: (value: T) => void;
}): ReactElement;
/** A language the interface speaks: its code (`lang`), its name in itself ("Français") and its flag. */
export interface Language<T extends string = string> {
    code: T;
    name: string;
    flag: FlagCode;
}
/**
 * The language switch of every Xantoom app: a button with the language icon opens the languages, each with its flag
 * and its own name (in its own `lang`), the current one checked. The tooltip names the current language on its second
 * line. `label` is the app's word for it ("Language", "Langue"): the button's name and the menu's.
 */
export declare function LanguageMenu<T extends string>({ label, languages, value, onChange, size, }: {
    label: string;
    languages: readonly Language<T>[];
    value: T;
    onChange: (code: T) => void;
    size?: ButtonSize;
}): ReactElement;
