import { type FieldProps } from './field';
import { type InputHTMLAttributes, type ReactElement, type ReactNode, type Ref } from 'react';
/** On or off, applied at once (a setting): the native checkbox drawn as a switch, its label beside it. */
export declare function Switch({ label, checked, onChange, className, ...input }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'onChange' | 'role'> & {
    /** Without it, the bare switch: named by `aria-label`, or by a SettingRow's label through its `id`. */
    label?: ReactNode;
    checked: boolean;
    onChange: (checked: boolean) => void;
}): ReactElement;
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
    /**
     * How the value shows when the field is not being typed in (Intl.NumberFormat options). With `style: 'percent'`,
     * 0.6 shows as 60 % and typing 60 gives 0.6.
     */
    format?: Intl.NumberFormatOptions;
    /** The page's language by default. */
    locale?: string;
    disabled?: boolean;
    name?: string;
    ref?: Ref<HTMLInputElement>;
}
/**
 * A number: typed freely (checked against the limits when the field is left or on Enter), dragged sideways from the
 * grip, stepped with the arrow keys, Page Up and Down (ten steps), Home and End, or the two small arrows.
 */
export declare function NumberField({ format, locale, step, ...props }: NumberFieldProps): ReactElement;
/**
 * A duration in seconds, shown m:ss.cc: the grip, arrows and keys of NumberField (a tenth of a second by default,
 * Shift ten times that), and free typing ("2:30", "150.5" or "150,5").
 */
export declare function DurationField({ locale, step, min, ...props }: Omit<NumberFieldProps, 'format' | 'unit'>): ReactElement;
/**
 * A search box: its icon, the shortcut that focuses it while it is empty (a single key such as "/"), then a button
 * that clears it. Escape clears it too.
 */
export declare function SearchField({ label, value, onChange, shortcut, clearLabel, className, placeholder, ref, ...input }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> & {
    /** The field's accessible name (it has no visible label). */
    label: string;
    value: string;
    onChange: (value: string) => void;
    shortcut?: string;
    clearLabel: string;
    ref?: Ref<HTMLInputElement>;
}): ReactElement;
interface FileOptions {
    /** File types, as the input's `accept` ("image/*", ".srt,.vtt"). */
    accept?: string;
    multiple?: boolean;
    /** The chosen files (never an empty list). */
    onFiles: (files: File[]) => void;
}
/** A hidden file input that any button opens: `{(pick) => <Button onClick={pick}>Import</Button>}`. */
export declare function FilePicker({ accept, multiple, onFiles, children }: FileOptions & {
    children: (pick: () => void) => ReactNode;
}): ReactElement;
/**
 * A drop zone that is also a button: drop files on it, or press it to choose them. A dropped file that its `accept`
 * refuses is left out, and only the first is kept unless `multiple`.
 */
export declare function DropZone({ title, hint, detail, icon, className, ...options }: FileOptions & {
    title: ReactNode;
    hint?: ReactNode;
    detail?: ReactNode;
    icon?: ReactNode;
    className?: string;
}): ReactElement;
/**
 * A setting on a range: its label, the value (`format`), and the range filled from the neutral value to the thumb, or
 * `track` in its place (a gradient showing what the setting does). `onChange` follows the drag, `onCommit` comes once
 * per change, when it is released or the keyboard leaves, so a drag can be previewed live and kept as one undo step. With `neutral`, a
 * double click goes back to it, and `reset` names a button beside the value that does the same.
 */
export declare function Slider({ label, value, onChange, onCommit, min, max, step, neutral, format, track, reset, hint, hideLabel, disabled, className, }: {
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
}): ReactElement;
/** A password with a button that shows what was typed, easier than typing it twice blind. `labels` name the button. */
export declare function PasswordInput({ labels, className, ref, ...input }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
    labels: {
        show: string;
        hide: string;
    };
    ref?: Ref<HTMLInputElement>;
}): ReactElement;
/**
 * A few choices of which any may be ticked: `x-fieldset` with its legend and an `x-check` per option, `x-cluster` to
 * wrap them. None ticked is a value of its own: the hint says what it means ("None: every plan").
 */
export declare function Checks<T extends string>({ legend, hint, value, onChange, options, }: {
    legend: ReactNode;
    hint?: ReactNode;
    value: readonly T[];
    onChange: (value: T[]) => void;
    options: readonly {
        value: T;
        label: ReactNode;
        disabled?: boolean;
    }[];
}): ReactElement;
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
export declare function Radios<T extends string>({ legend, hideLegend, value, onChange, options, className, }: {
    legend: ReactNode;
    /** Under a title that already says it: the legend is left to assistive technology. */
    hideLegend?: boolean;
    /** The chosen one, or null while nothing is. */
    value: T | null;
    onChange: (value: T) => void;
    options: readonly RadioChoice<T>[];
    className?: string;
}): ReactElement;
export {};
