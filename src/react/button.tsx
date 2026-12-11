import type { ButtonHTMLAttributes, ReactElement, ReactNode, Ref } from 'react';
import { Tooltip } from './tooltip';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	size?: ButtonSize;
	/** Full width. */
	block?: boolean;
	/**
	 * Working: a spinner before the kept label, and no second press. It keeps the keyboard focus, unlike `disabled`,
	 * and the label stays the button's name.
	 */
	busy?: boolean;
	ref?: Ref<HTMLButtonElement>;
}

/** The attributes that give any element (a link that looks like a button) the button's look. */
export function buttonProps({ variant, size, block }: Pick<ButtonProps, 'variant' | 'size' | 'block'> = {}) {
	return {
		className: 'x-button',
		'data-variant': variant === 'secondary' ? undefined : variant,
		'data-size': size === 'md' ? undefined : size,
		'data-block': block ? '' : undefined,
	};
}

export function Button({ variant, size, block, busy = false, type = 'button', className, onClick, ...props }: ButtonProps): ReactElement {
	const look = buttonProps({ variant, size, block });
	return (
		<button
			{...look}
			type={type}
			className={className ? `${look.className} ${className}` : look.className}
			aria-busy={busy || undefined}
			aria-disabled={busy || props['aria-disabled'] || undefined}
			// Prevented, so a busy submit button sends nothing, even by Enter in a field.
			onClick={busy ? (event) => event.preventDefault() : onClick}
			{...props}
		/>
	);
}

export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'block'> {
	/** The accessible name, also shown as a tooltip (`tooltip={false}` to show none). */
	label: string;
	tooltip?: boolean | string;
	/** A keyboard shortcut, shown on the tooltip's second line, e.g. "Ctrl K". */
	shortcut?: string;
	/** The icon, `aria-hidden`. */
	children: ReactNode;
}

/** A square button holding one icon: named by `label`, which its tooltip repeats. */
export function IconButton({ label, tooltip = true, shortcut, variant = 'ghost', ...props }: IconButtonProps): ReactElement {
	const button = <Button variant={variant} data-icon="" aria-label={label} {...props} />;
	if (tooltip === false) return button;
	return (
		<Tooltip content={tooltip === true ? label : tooltip} sub={shortcut}>
			{button}
		</Tooltip>
	);
}
