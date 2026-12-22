/** Gives each plain `.x-number` field under `root` its keys, steps and grip (React's NumberField has its own). */
export function numbers(root?: ParentNode): void;
/**
 * Lets each plain `.x-dropzone` under `root` take dropped files (React's DropZone has its own): they go to its file
 * input, filtered by its `accept` and `multiple`, which fires `input` and `change` as if they had been picked.
 */
export function dropzones(root?: ParentNode): void;
/**
 * Wires the copy button (`.x-code-copy`) of each `.x-code` block under `root`: it copies the block's text, then for two
 * seconds has `data-state="copied"` and its `data-copied` label (the app's word for it), read out by screen readers.
 *
 * A section's anchor (`.x-anchor`) with `data-copied` goes to its section and copies its address, with the same
 * copied state: its second icon, if it has two, shows meanwhile.
 */
export function copies(root?: ParentNode): void;
/**
 * Runs `update`, which filters or sorts the cards of an `.x-gallery`, while they glide to their new place. `update`
 * changes the page before it returns or resolves (in React: `() => flushSync(() => setSort(next))`).
 */
export function glide(update: () => void | Promise<void>): Promise<void>;
