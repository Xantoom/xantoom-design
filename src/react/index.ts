// xantoom-design/react: thin components that put the design system's classes on native elements. The CSS draws
// them; React adds only behaviour (ids, popovers, showModal, busy state), through xantoom.js where it has it.
export { Button, IconButton, buttonProps, type ButtonProps, type ButtonSize, type ButtonVariant, type IconButtonProps } from './button';
export { Avatar, BackToTop, Card, ErrorPage, Flag, Loading, StatusPage, Options, Spinner, LanguagesIcon, SystemIcon, ThemeCycle, Toaster, hueOf, type ErrorPageProps, type FlagCode, type Option } from './content';
export { Brand } from './brand';
export { Checks, FilePicker, NumberField, PasswordInput, Radios, SearchField, Slider, Switch, type NumberFieldProps, type RadioChoice } from './controls';
export { ColorField, ColorPicker, Combobox, Select, SettingRow, Settings, type Choice, type SelectProps } from './pickers';
export { CommandPalette, type CommandGroup, type CommandItem, type CommandPaletteProps } from './command';
export { Dialog, useConfirm, useModal, type ConfirmOptions, type DialogProps } from './dialog';
export { VirtualRows } from './data';
export { Field, TextArea, TextField, type ControlProps, type FieldProps } from './field';
export { AppBar, Chip, Gallery, ListHead, Mark, Meter, PictureCard, Shares, type Share } from './library';
export { ChoiceMenu, LanguageMenu, Menu, MenuCheck, MenuGroup, MenuItem, MenuLabel, MenuSeparator, type Language, type MenuItemProps, type MenuTriggerProps } from './menu';
export { CloseProvider, Popover, useClose, type PopoverTriggerProps } from './popover';
export { Tabs, type Tab } from './tabs';
export { Tooltip } from './tooltip';
export { toast } from 'xantoom-design/js';

// HTML attributes React passes through but its types do not know yet.
declare module 'react' {
	interface DialogHTMLAttributes<T> {
		/** Which user actions close the dialog: `any` adds a click outside. */
		closedby?: 'any' | 'closerequest' | 'none';
	}
}
