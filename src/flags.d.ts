export type FlagCode = 'de' | 'es' | 'fr' | 'gb' | 'it';
/** The countries with a flag. */
export const flags: readonly FlagCode[];
/** A flag's `viewBox` and its drawing (the SVG's content), for a renderer that builds its own element. */
export function flagDrawing(code: FlagCode): { viewBox: string; body: string };
/** A flag as an SVG string with the `x-flag` class, decorative: it always sits next to the language's name. */
export function flag(code: FlagCode, options?: { className?: string }): string;
