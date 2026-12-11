import { closeTopLayer, enhance } from 'xantoom-design/js';
import { type ButtonSize, IconButton } from './button';
import { Flag, type FlagCode, LanguagesIcon } from './content';
import { CloseProvider } from './popover';
import { cloneElement, createContext, type ReactElement, type ReactNode, useCallback, useContext, useId, useState } from 'react';

/** What the menu's button must carry: it opens the menu, and says so. */
export interface MenuTriggerProps {
	popoverTarget: string;
	'aria-haspopup': 'menu';
	'aria-expanded': boolean;
}

const MenuContext = createContext<HTMLElement | null>(null);

/**
 * A short list of actions or choices in a popover, anchored to its button: Escape, a click outside and a choice close
 * it, arrow keys, Home and End move through it (xantoom.js), and focus returns to the button.
 */
export function Menu({
	trigger,
	label,
	children,
	rows,
	className,
}: {
	/** The button; spread the props on it. */
	trigger: (props: MenuTriggerProps) => ReactNode;
	/** The menu's accessible name. */
	label: string;
	children: ReactNode;
	/** Shows this many items and half the next, then scrolls. */
	rows?: number;
	/** Size only. Never a display (flex, grid): it would show the closed menu. */
	className?: string;
}): ReactElement {
	const id = useId();
	const [open, setOpen] = useState(false);
	const [panel, setPanel] = useState<HTMLElement | null>(null);
	const ref = useCallback((node: HTMLDivElement | null) => {
		setPanel(node);
		if (node) enhance(node);
	}, []);
	return (
		<>
			{trigger({ popoverTarget: id, 'aria-haspopup': 'menu', 'aria-expanded': open })}
			<div
				ref={ref}
				id={id}
				className={className ? `x-menu ${className}` : 'x-menu'}
				popover="auto"
				role="menu"
				aria-label={label}
				style={rows ? ({ '--rows': rows } as React.CSSProperties) : undefined}
				onToggle={(event) => {
					if (event.target === event.currentTarget) setOpen((event.nativeEvent as ToggleEvent).newState === 'open');
				}}
			>
				<MenuContext value={panel}>
					<CloseProvider element={panel}>{children}</CloseProvider>
				</MenuContext>
			</div>
		</>
	);
}

/**
 * A menu opened at the pointer by a right click on `children` (one element), a long press on Android, Shift F10 or the
 * Menu key. It cannot be seen and does not exist on iOS: give the same `items` a visible button too (a Menu).
 */
export function ContextMenu({
	label,
	items,
	children,
}: {
	/** The menu's accessible name. */
	label: string;
	items: ReactNode;
	/** The element the menu is about: it receives `data-context-menu`. */
	children: ReactElement<Record<string, unknown>>;
}): ReactElement {
	const id = useId();
	const [panel, setPanel] = useState<HTMLElement | null>(null);
	const ref = useCallback((node: HTMLDivElement | null) => {
		setPanel(node);
		if (node) enhance(node);
	}, []);
	return (
		<>
			{cloneElement(children, { 'data-context-menu': id })}
			<div ref={ref} id={id} className="x-menu" popover="auto" role="menu" aria-label={label}>
				<MenuContext value={panel}>
					<CloseProvider element={panel}>{items}</CloseProvider>
				</MenuContext>
			</div>
		</>
	);
}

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

export function MenuItem({
	icon,
	children,
	description,
	detail,
	onSelect,
	checked,
	tone,
	shortcut,
	items,
	href,
	target,
	download,
	disabled,
}: MenuItemProps): ReactElement {
	const menu = useContext(MenuContext);
	const id = useId();
	const [open, setOpen] = useState(false);
	const wire = useCallback((node: HTMLDivElement | null) => {
		if (node) enhance(node);
	}, []);
	const choose = () => {
		if (menu) void closeTopLayer(menu);
		onSelect?.();
	};
	const content = (
		<>
			{icon}
			{description ? (
				<span className="x-menu-text">
					<span>{children}</span>
					<small>{description}</small>
				</span>
			) : (
				<span className="x-truncate">{children}</span>
			)}
			{detail ? <span data-detail="">{detail}</span> : null}
			{shortcut ? <kbd className="x-kbd">{shortcut}</kbd> : null}
		</>
	);
	if (items !== undefined)
		return (
			<>
				<button className="x-menu-item" type="button" role="menuitem" aria-haspopup="menu" aria-expanded={open} popoverTarget={id} tabIndex={-1} disabled={disabled} id={`${id}-item`}>
					{content}
				</button>
				<div
					ref={wire}
					id={id}
					className="x-menu"
					popover="auto"
					role="menu"
					aria-labelledby={`${id}-item`}
					onToggle={(event) => {
						if (event.target === event.currentTarget) setOpen((event.nativeEvent as ToggleEvent).newState === 'open');
					}}
				>
					{items}
				</div>
			</>
		);
	if (href)
		return (
			<a
				className="x-menu-item"
				role="menuitem"
				tabIndex={-1}
				href={href}
				target={target}
				rel={target === '_blank' ? 'noopener' : undefined}
				download={download}
				data-tone={tone}
				onClick={choose}
			>
				{content}
			</a>
		);
	return (
		<button
			className="x-menu-item"
			type="button"
			role={checked === undefined ? 'menuitem' : 'menuitemradio'}
			aria-checked={checked}
			tabIndex={-1}
			disabled={disabled}
			data-tone={tone}
			onClick={choose}
		>
			{content}
		</button>
	);
}

export function MenuLabel({ children }: { children: ReactNode }): ReactElement {
	return (
		<p className="x-menu-label" role="presentation">
			{children}
		</p>
	);
}

/** Choices of which one is current: a named group, so the set is announced. */
export function MenuGroup({ label, children }: { label: string; children: ReactNode }): ReactElement {
	return (
		<div role="group" aria-label={label}>
			{children}
		</div>
	);
}

export function MenuSeparator(): ReactElement {
	return <hr className="x-menu-separator" />;
}

/**
 * A button of the caller's (an icon, a flag) that opens a short list of choices, the current one checked: a language, a
 * theme, a track. Unlike a Select, the button shows nothing of the choice by itself.
 */
export function ChoiceMenu<T extends string>({
	trigger,
	label,
	choices,
	value,
	onChange,
}: {
	trigger: (props: MenuTriggerProps) => ReactNode;
	label: string;
	choices: readonly { value: T; label: ReactNode; icon?: ReactNode; description?: ReactNode }[];
	value: T;
	onChange: (value: T) => void;
}): ReactElement {
	return (
		<Menu trigger={trigger} label={label}>
			{choices.map((choice) => (
				<MenuItem key={choice.value} icon={choice.icon} description={choice.description} checked={choice.value === value} onSelect={() => onChange(choice.value)}>
					{choice.label}
				</MenuItem>
			))}
		</Menu>
	);
}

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
export function LanguageMenu<T extends string>({
	label,
	languages,
	value,
	onChange,
	size,
}: {
	label: string;
	languages: readonly Language<T>[];
	value: T;
	onChange: (code: T) => void;
	size?: ButtonSize;
}): ReactElement {
	const current = languages.find((language) => language.code === value);
	return (
		<ChoiceMenu
			label={label}
			value={value}
			onChange={onChange}
			choices={languages.map((language) => ({
				value: language.code,
				label: <span lang={language.code}>{language.name}</span>,
				icon: <Flag code={language.flag} />,
			}))}
			trigger={(props) => (
				<IconButton {...props} label={label} shortcut={current?.name} size={size}>
					<LanguagesIcon />
				</IconButton>
			)}
		/>
	);
}
