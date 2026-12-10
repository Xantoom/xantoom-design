import { IconButton } from './button';
import { Field, type ControlProps, type FieldProps } from './field';
import {
	type CSSProperties,
	type DragEvent,
	type InputHTMLAttributes,
	type KeyboardEvent,
	type PointerEvent,
	type ReactElement,
	type ReactNode,
	type Ref,
	useEffect,
	useId,
	useMemo,
	useRef,
	useState,
} from 'react';

const ICON = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentcolor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

/** On or off, applied at once (a setting): the native checkbox drawn as a switch, its label beside it. */
export function Switch({
	label,
	checked,
	onChange,
	className,
	...input
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'role'> & {
	/** Without it, the bare switch: named by `aria-label`, or by a SettingRow's label through its `id`. */
	label?: ReactNode;
	checked: boolean;
	onChange: (checked: boolean) => void;
}): ReactElement {
	const control = (
		<input
			{...input}
			type="checkbox"
			// `switch` gives the native switch semantics where it exists (Safari); the role covers the rest.
			{...({ switch: '' } as object)}
			role="switch"
			className={label === undefined && className ? `x-switch ${className}` : 'x-switch'}
			checked={checked}
			onChange={(event) => onChange(event.currentTarget.checked)}
		/>
	);
	if (label === undefined) return control;
	return (
		<label className={className ? `x-check ${className}` : 'x-check'}>
			{control}
			{label}
		</label>
	);
}

/** The decimal and grouping characters of a locale, to read back what it writes. */
function separators(locale?: string): { decimal: string; group: string } {
	const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
	return {
		decimal: parts.find((p) => p.type === 'decimal')?.value ?? '.',
		group: parts.find((p) => p.type === 'group')?.value ?? ',',
	};
}

const decimalsOf = (step: number): number => (String(step).split('.')[1] ?? '').length;

export interface NumberFieldProps extends Partial<Pick<FieldProps, 'label' | 'hint' | 'error' | 'required' | 'className'>> {
	/** Without `label`, the bare control: named by these (a SettingRow passes `id` and `aria-describedby`). */
	id?: string;
	'aria-label'?: string;
	'aria-labelledby'?: string;
	'aria-describedby'?: string;
	value: number;
	onChange: (value: number) => void;
	min?: number;
	max?: number;
	/** The arrows' and the drag's increment (default 1); Shift moves ten. */
	step?: number;
	/** Shown after the value (GB, %, px), and read with it. */
	unit?: string;
	/** How the value shows when the field is not being typed in (Intl.NumberFormat options). */
	format?: Intl.NumberFormatOptions;
	locale?: string;
	disabled?: boolean;
	name?: string;
	ref?: Ref<HTMLInputElement>;
}

type SpinProps = Omit<NumberFieldProps, 'format' | 'locale'> & {
	show: (value: number) => string;
	/** The typed text as a number (NaN when it is not one). */
	read: (text: string) => number;
	decimal: boolean;
	/** Decimals kept (default: the step's). */
	digits?: number;
};

/** What NumberField and DurationField share: typing, keys, the grip and the two arrows. */
function Spin({
	label,
	hint,
	error,
	required,
	className,
	value,
	onChange,
	min = Number.NEGATIVE_INFINITY,
	max = Number.POSITIVE_INFINITY,
	step = 1,
	unit,
	disabled,
	name,
	ref,
	show,
	read,
	decimal,
	digits = decimalsOf(step),
	...named
}: SpinProps): ReactElement {
	const [text, setText] = useState<string | null>(null);
	const [scrubbing, setScrubbing] = useState(false);
	const drag = useRef<{ x: number; from: number } | null>(null);

	const set = (next: number): void => {
		const fitted = Math.min(max, Math.max(min, Number(next.toFixed(digits))));
		if (fitted !== value) onChange(fitted);
	};
	const commit = (): void => {
		if (text === null) return;
		const parsed = read(text);
		if (text.trim() !== '' && Number.isFinite(parsed)) set(parsed);
		setText(null);
	};
	const keys = (event: KeyboardEvent<HTMLInputElement>): void => {
		const big = event.shiftKey ? 10 : 1;
		const by: Record<string, number> = { ArrowUp: step * big, ArrowDown: -step * big, PageUp: step * 10, PageDown: -step * 10 };
		if (event.key === 'Enter') return commit();
		if (event.key === 'Escape' && text !== null) {
			event.preventDefault();
			return setText(null);
		}
		let next: number | undefined;
		if (event.key in by) next = value + (by[event.key] ?? 0);
		else if (event.key === 'Home' && Number.isFinite(min)) next = min;
		else if (event.key === 'End' && Number.isFinite(max)) next = max;
		if (next === undefined) return;
		event.preventDefault();
		setText(null);
		set(next);
	};

	// The grip: 4 px of drag per step (Shift: ten steps), from the value it started at.
	const press = (event: PointerEvent<HTMLSpanElement>): void => {
		if (disabled || event.button !== 0) return;
		event.preventDefault();
		event.currentTarget.setPointerCapture(event.pointerId);
		commit();
		drag.current = { x: event.clientX, from: value };
		setScrubbing(true);
	};
	const move = (event: PointerEvent<HTMLSpanElement>): void => {
		if (!drag.current) return;
		const rtl = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1;
		const steps = Math.trunc(((event.clientX - drag.current.x) * rtl) / 4);
		set(drag.current.from + steps * step * (event.shiftKey ? 10 : 1));
	};
	const release = (): void => {
		drag.current = null;
		setScrubbing(false);
	};

	const shown = text ?? (Number.isFinite(value) ? show(value) : '');
	const body = (control: Partial<ControlProps> & typeof named): ReactElement => (
				// data-x-ready: React drives it, extras.js `numbers()` leaves it alone.
				<div className={label === undefined && className ? `x-number ${className}` : 'x-number'} data-x-ready="" data-scrubbing={scrubbing ? '' : undefined}>
					<span className="x-number-scrub" aria-hidden="true" onPointerDown={press} onPointerMove={move} onPointerUp={release} onPointerCancel={release}>
						<svg {...ICON}>
							<path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
						</svg>
					</span>
					<input
						{...control}
						ref={ref}
						name={name}
						type="text"
						inputMode={decimal || min < 0 ? 'decimal' : 'numeric'}
						role="spinbutton"
						autoComplete="off"
						disabled={disabled}
						aria-valuenow={Number.isFinite(value) ? value : undefined}
						aria-valuemin={Number.isFinite(min) ? min : undefined}
						aria-valuemax={Number.isFinite(max) ? max : undefined}
						aria-valuetext={unit ? `${show(value)} ${unit}` : show(value)}
						value={shown}
						onChange={(event) => setText(event.target.value)}
						onBlur={commit}
						onKeyDown={keys}
					/>
					{unit ? <span className="x-number-unit">{unit}</span> : null}
					<span className="x-number-steps" aria-hidden="true">
						<button type="button" tabIndex={-1} data-step="up" disabled={disabled || value >= max} onClick={() => set(value + step)} />
						<button type="button" tabIndex={-1} data-step="down" disabled={disabled || value <= min} onClick={() => set(value - step)} />
					</span>
				</div>
	);
	if (label === undefined) return body(named);
	return (
		<Field label={label} hint={hint} error={error} required={required} className={className}>
			{body}
		</Field>
	);
}

/**
 * A number: typed freely (checked against the limits when the field is left or on Enter), dragged sideways from the
 * grip, stepped with the arrow keys, Page Up and Down (ten steps), Home and End, or the two small arrows.
 */
export function NumberField({ format, locale, step = 1, ...props }: NumberFieldProps): ReactElement {
	const formatter = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: decimalsOf(step), ...format }), [locale, format, step]);
	const { decimal, group } = useMemo(() => separators(locale), [locale]);
	const read = (text: string): number =>
		Number(text.replaceAll(group, '').replaceAll(/\s/g, '').replace(decimal, '.').replace(',', '.'));
	return <Spin {...props} step={step} show={(n) => formatter.format(n)} read={read} decimal={decimalsOf(step) > 0} />;
}

/** Seconds as m:ss.cc (h:mm:ss.cc from an hour), with the locale's decimal mark. */
function clock(value: number, decimal: string, digits: number): string {
	// Rounded first, so 59.999 reads 1:00.00 and never 0:60.00.
	const seconds = Number(value.toFixed(digits));
	const whole = Math.floor(seconds);
	const h = Math.floor(whole / 3600);
	const m = Math.floor((whole % 3600) / 60);
	const s = (seconds % 60).toFixed(digits).padStart(digits ? digits + 3 : 2, '0').replace('.', decimal);
	return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}

/** "1:04.25", "1:02:03", "64.25" or "64,25" as seconds. */
function seconds(text: string): number {
	const parts = text.trim().replace(',', '.').split(':');
	if (parts.length > 3 || parts.some((p) => !/^\d+(\.\d*)?$/.test(p))) return Number.NaN;
	return parts.reduce((total, part) => total * 60 + Number(part), 0);
}

/**
 * A duration in seconds, shown m:ss.cc: the grip, arrows and keys of NumberField (a tenth of a second by default,
 * Shift ten times that), and free typing ("2:30", "150.5" or "150,5").
 */
export function DurationField({ locale, step = 0.1, min = 0, ...props }: Omit<NumberFieldProps, 'format' | 'unit'>): ReactElement {
	const { decimal } = useMemo(() => separators(locale), [locale]);
	const digits = Math.max(2, decimalsOf(step));
	return <Spin {...props} step={step} min={min} show={(n) => clock(n, decimal, digits)} read={seconds} decimal digits={digits} />;
}

const editable = (target: EventTarget | null): boolean =>
	target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

/**
 * A search box: its icon, the shortcut that focuses it while it is empty (a single key such as "/"), then a button
 * that clears it. Escape clears it too.
 */
export function SearchField({
	label,
	value,
	onChange,
	shortcut,
	clearLabel,
	className,
	placeholder,
	ref,
	...input
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> & {
	/** The field's accessible name (it has no visible label). */
	label: string;
	value: string;
	onChange: (value: string) => void;
	shortcut?: string;
	clearLabel: string;
	ref?: Ref<HTMLInputElement>;
}): ReactElement {
	const own = useRef<HTMLInputElement | null>(null);
	useEffect(() => {
		if (!shortcut) return;
		const listen = (event: globalThis.KeyboardEvent): void => {
			if (event.key !== shortcut || event.ctrlKey || event.metaKey || event.altKey || editable(event.target)) return;
			event.preventDefault();
			own.current?.focus();
		};
		document.addEventListener('keydown', listen);
		return () => document.removeEventListener('keydown', listen);
	}, [shortcut]);
	return (
		<div className={className ? `x-search ${className}` : 'x-search'}>
			<svg {...ICON}>
				<circle cx="11" cy="11" r="7" />
				<path d="m20 20-3.5-3.5" />
			</svg>
			<input
				{...input}
				ref={(node) => {
					own.current = node;
					if (typeof ref === 'function') ref(node);
					else if (ref) ref.current = node;
				}}
				className="x-input"
				type="search"
				aria-label={label}
				placeholder={placeholder ?? ' '}
				value={value}
				onChange={(event) => onChange(event.target.value)}
				onKeyDown={(event) => {
					input.onKeyDown?.(event);
					// Cleared first; a second Escape reaches what holds the field (a dialog, a popover).
					if (event.key === 'Escape' && value) {
						event.preventDefault();
						event.stopPropagation();
						onChange('');
					}
				}}
			/>
			{shortcut ? <kbd className="x-kbd" aria-hidden="true">{shortcut}</kbd> : null}
			<button
				type="button"
				aria-label={clearLabel}
				onClick={() => {
					onChange('');
					own.current?.focus();
				}}
			>
				<svg {...ICON}>
					<path d="M18 6 6 18M6 6l12 12" />
				</svg>
			</button>
		</div>
	);
}

interface FileOptions {
	/** File types, as the input's `accept` ("image/*", ".srt,.vtt"). */
	accept?: string;
	multiple?: boolean;
	/** The chosen files (never an empty list). */
	onFiles: (files: File[]) => void;
}

/** A hidden file input that any button opens: `{(pick) => <Button onClick={pick}>Import</Button>}`. */
export function FilePicker({ accept, multiple, onFiles, children }: FileOptions & { children: (pick: () => void) => ReactNode }): ReactElement {
	const input = useRef<HTMLInputElement>(null);
	return (
		<>
			{children(() => input.current?.click())}
			<FileInput ref={input} accept={accept} multiple={multiple} onFiles={onFiles} hidden />
		</>
	);
}

function FileInput({ onFiles, ...props }: FileOptions & Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { ref?: Ref<HTMLInputElement> }): ReactElement {
	return (
		<input
			{...props}
			type="file"
			onChange={(event) => {
				const files = [...(event.currentTarget.files ?? [])];
				// Cleared, so choosing the same file again fires again.
				event.currentTarget.value = '';
				if (files.length > 0) onFiles(files);
			}}
		/>
	);
}

/** Whether an accept list (".srt", "video/*", "image/png") takes `file`. */
function takes(accept: string | undefined, file: File): boolean {
	const types = (accept ?? '').toLowerCase().split(',').map((a) => a.trim()).filter(Boolean);
	const name = file.name.toLowerCase();
	const type = file.type.toLowerCase();
	return types.length === 0 || types.some((a) => (a.startsWith('.') ? name.endsWith(a) : a.endsWith('/*') ? type.startsWith(a.slice(0, -1)) : type === a));
}

const carriesFiles = (event: DragEvent): boolean => event.dataTransfer.types.includes('Files');

/**
 * A drop zone that is also a button: drop files on it, or press it to choose them. A dropped file that its `accept`
 * refuses is left out, and only the first is kept unless `multiple`.
 */
export function DropZone({
	title,
	hint,
	detail,
	icon,
	className,
	...options
}: FileOptions & { title: ReactNode; hint?: ReactNode; detail?: ReactNode; icon?: ReactNode; className?: string }): ReactElement {
	const [over, setOver] = useState(false);
	// Enter and leave fire on every child crossed: a count says when the file has really left the zone.
	const depth = useRef(0);
	const end = (): void => {
		depth.current = 0;
		setOver(false);
	};
	return (
		<label
			className={className ? `x-dropzone ${className}` : 'x-dropzone'}
			// Marked ready, so extras.js dropzones() leaves it to React.
			data-x-ready=""
			data-drag={over ? '' : undefined}
			onDragEnter={(event) => {
				if (!carriesFiles(event)) return;
				event.preventDefault();
				depth.current += 1;
				setOver(true);
			}}
			onDragOver={(event) => {
				if (!carriesFiles(event)) return;
				event.preventDefault();
				event.dataTransfer.dropEffect = 'copy';
			}}
			onDragLeave={() => {
				depth.current -= 1;
				if (depth.current <= 0) end();
			}}
			onDrop={(event) => {
				if (!carriesFiles(event)) return;
				event.preventDefault();
				end();
				const files = [...event.dataTransfer.files].filter((file) => takes(options.accept, file));
				if (files.length > 0) options.onFiles(options.multiple === true ? files : files.slice(0, 1));
			}}
		>
			{icon}
			<strong>{title}</strong>
			{hint ? <span>{hint}</span> : null}
			{detail ? <small>{detail}</small> : null}
			<FileInput {...options} />
		</label>
	);
}

/**
 * A setting on a range: its label, the value (`format`), and the range filled from the neutral value to the thumb, or
 * `track` in its place (a gradient showing what the setting does). `onChange` follows the drag, `onCommit` comes once
 * it is released or the keyboard leaves, so a drag can be previewed live and kept as one undo step. With `neutral`, a
 * double click goes back to it, and `reset` names a button beside the value that does the same.
 */
export function Slider({
	label,
	value,
	onChange,
	onCommit,
	min = 0,
	max = 100,
	step = 1,
	neutral,
	format = String,
	track,
	reset,
	hint,
	hideLabel = false,
	disabled,
	className,
}: {
	label: string;
	value: number;
	onChange: (value: number) => void;
	onCommit?: () => void;
	min?: number;
	max?: number;
	step?: number;
	/** The value the setting does nothing at: the fill starts there. */
	neutral?: number;
	format?: (value: number) => string;
	/** A CSS background for the track, instead of the fill. */
	track?: string;
	/** The name of the button back to `neutral`, shown once the value moved away from it. */
	reset?: string;
	hint?: ReactNode;
	/** Under a title that already says it: the label is left to assistive technology. */
	hideLabel?: boolean;
	disabled?: boolean;
	className?: string;
}): ReactElement {
	const id = useId();
	const at = (n: number): number => ((Math.min(max, Math.max(min, n)) - min) / (max - min || 1)) * 100;
	const from = at(neutral ?? min);
	const back = (): void => {
		if (neutral === undefined) return;
		onChange(neutral);
		onCommit?.();
	};
	const style = {
		'--_low': `${Math.min(from, at(value))}%`,
		'--_high': `${Math.max(from, at(value))}%`,
		...(track ? { '--x-range-track': track } : {}),
	} as CSSProperties;
	return (
		<div className={className ? `x-slider ${className}` : 'x-slider'}>
			<div>
				<label htmlFor={id} className={hideLabel ? 'x-visually-hidden' : undefined}>
					{label}
				</label>
				{reset !== undefined && neutral !== undefined ? (
					<IconButton label={reset} size="sm" disabled={disabled || value === neutral} onClick={back}>
						<svg {...ICON}>
							<path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
							<path d="M3 3v5h5" />
						</svg>
					</IconButton>
				) : null}
				<output htmlFor={id} aria-hidden="true">
					{format(value)}
				</output>
			</div>
			<input
				id={id}
				className="x-range"
				type="range"
				min={min}
				max={max}
				step={step}
				value={value}
				disabled={disabled}
				aria-valuetext={format(value)}
				aria-describedby={hint ? `${id}-hint` : undefined}
				style={style}
				onChange={(event) => onChange(Number(event.currentTarget.value))}
				// Keyboard steps stay one commit until the range loses focus.
				onPointerUp={onCommit}
				onBlur={onCommit}
				onDoubleClick={back}
			/>
			{hint ? <small id={`${id}-hint`}>{hint}</small> : null}
		</div>
	);
}

/** A password with a button that shows what was typed, easier than typing it twice blind. `labels` name the button. */
export function PasswordInput({
	labels,
	className,
	ref,
	...input
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
	labels: { show: string; hide: string };
	ref?: Ref<HTMLInputElement>;
}): ReactElement {
	const [shown, setShown] = useState(false);
	return (
		<div className={className ? `x-password ${className}` : 'x-password'}>
			<input {...input} ref={ref} className="x-input" type={shown ? 'text' : 'password'} />
			<IconButton label={shown ? labels.hide : labels.show} size="sm" aria-pressed={shown} onClick={() => setShown(!shown)}>
				<svg {...ICON}>
					<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
					<circle cx="12" cy="12" r="3" />
					{shown ? <path d="m3 3 18 18" /> : null}
				</svg>
			</IconButton>
		</div>
	);
}

/**
 * A few choices of which any may be ticked: `x-fieldset` with its legend and an `x-check` per option, `x-cluster` to
 * wrap them. None ticked is a value of its own: the hint says what it means ("None: every plan").
 */
export function Checks<T extends string>({
	legend,
	hint,
	value,
	onChange,
	options,
}: {
	legend: ReactNode;
	hint?: ReactNode;
	value: readonly T[];
	onChange: (value: T[]) => void;
	options: readonly { value: T; label: ReactNode; disabled?: boolean }[];
}): ReactElement {
	const hintId = useId();
	return (
		<fieldset className="x-fieldset" aria-describedby={hint ? hintId : undefined}>
			<legend>{legend}</legend>
			<div className="x-cluster">
				{options.map((option) => (
					<label key={option.value} className="x-check">
						<input
							type="checkbox"
							className="x-checkbox"
							checked={value.includes(option.value)}
							disabled={option.disabled}
							onChange={(event) =>
								onChange(
									event.currentTarget.checked
										? [...value, option.value]
										: value.filter((item) => item !== option.value),
								)
							}
						/>
						{option.label}
					</label>
				))}
			</div>
			{hint ? (
				<p className="x-hint" id={hintId}>
					{hint}
				</p>
			) : null}
		</fieldset>
	);
}

export interface RadioChoice<T extends string> {
	value: T;
	label: string;
	/** What the choice does, on a line of its own under the label. */
	description?: ReactNode;
	/** A short fact at the end of the row: a format, a size, a level. */
	detail?: ReactNode;
	disabled?: boolean;
	/** Why it is disabled: a lock by its label, and this in place of the description. */
	reason?: ReactNode;
}

/**
 * One choice among a few that need a word each (`x-radios`): a row per choice, with what it does and a short fact at its
 * end. Each radio is named by its label alone; the rest is its description. `Options` is for short labels side by side.
 */
export function Radios<T extends string>({
	legend,
	hideLegend = false,
	value,
	onChange,
	options,
	className,
}: {
	legend: ReactNode;
	/** Under a title that already says it: the legend is left to assistive technology. */
	hideLegend?: boolean;
	/** The chosen one, or null while nothing is. */
	value: T | null;
	onChange: (value: T) => void;
	options: readonly RadioChoice<T>[];
	className?: string;
}): ReactElement {
	const name = useId();
	return (
		<fieldset className={className ? `x-radios ${className}` : 'x-radios'}>
			<legend className={hideLegend ? 'x-visually-hidden' : undefined}>{legend}</legend>
			{options.map((option) => {
				const id = `${name}-${option.value}`;
				const locked = Boolean(option.disabled && option.reason);
				const line = locked ? option.reason : option.description;
				const about = [option.detail ? `${id}-detail` : '', line ? `${id}-line` : ''].filter(Boolean).join(' ');
				return (
					<label key={option.value} data-locked={locked ? '' : undefined}>
						<input
							type="radio"
							className="x-radio"
							name={name}
							value={option.value}
							checked={option.value === value}
							disabled={option.disabled}
							aria-labelledby={`${id}-label`}
							aria-describedby={about || undefined}
							onChange={() => onChange(option.value)}
						/>
						<span id={`${id}-label`}>{option.label}</span>
						{option.detail ? (
							<small data-detail="" id={`${id}-detail`}>
								{option.detail}
							</small>
						) : null}
						{line ? <small id={`${id}-line`}>{line}</small> : null}
					</label>
				);
			})}
		</fieldset>
	);
}
