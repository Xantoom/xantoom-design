export type ThemeChoice = 'system' | 'light' | 'dark';

/** The stored choice; "system" when none, or when storage is blocked. */
export function storedTheme(): ThemeChoice;
/** Applies a choice to the page: `data-theme` on <html> for light or dark, nothing for system. */
export function applyTheme(choice?: ThemeChoice): void;
/** Applies a choice with a cross-fade where View Transitions are supported, at once elsewhere. */
export function switchTheme(choice: ThemeChoice): void;
/** Persists and applies a theme choice, notifying subscribers in this tab. */
export function setTheme(choice: ThemeChoice): ThemeChoice;
/** Cycles system -> light -> dark -> system. */
export function cycleTheme(): ThemeChoice;
/** Subscribes to theme changes in this tab and other tabs. Returns an unsubscribe function. */
export function subscribeTheme(listener: (choice: ThemeChoice) => void): () => void;
/** Turns a button with `<svg data-v="...">` children into a theme switch. Returns a cleanup function. */
export function themeCycle(
	button: HTMLButtonElement,
	options?: { onChange?: (choice: ThemeChoice) => void },
): () => void;
