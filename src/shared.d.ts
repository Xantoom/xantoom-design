export function pageLocale(locale?: string): string | undefined;
export function separators(locale?: string): { decimal: string; group: string };
export function numberReader(locale?: string, format?: Intl.NumberFormatOptions): (text: string) => number;
export function accepts(accept: string | undefined, file: File): boolean;
export function fold(text: string): string;
