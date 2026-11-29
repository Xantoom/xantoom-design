/** Marks the link of the section being read in each `.x-toc` under `root` (aria-current="true"). */
export function contents(root?: ParentNode): void;
/** Gives each plain `.x-number` field under `root` its keys, steps and grip (React's NumberField has its own). */
export function numbers(root?: ParentNode): void;
/**
 * Lets each plain `.x-dropzone` under `root` take dropped files (React's DropZone has its own): they go to its file
 * input, filtered by its `accept` and `multiple`, which fires `input` and `change` as if they had been picked.
 */
export function dropzones(root?: ParentNode): void;
