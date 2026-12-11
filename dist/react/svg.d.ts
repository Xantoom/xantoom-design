import { type ReactElement, type SVGProps } from 'react';
/**
 * The design system's own drawings (brand/*.svg, src/flags.js) as React elements, never through innerHTML: a page whose
 * security policy requires Trusted Types refuses that, and the app fails with it. Reads only what those files hold:
 * elements and double-quoted attributes, no text, comments or entities. `root` adds to the outer <svg>.
 */
export declare function svgElement(markup: string, root?: SVGProps<SVGSVGElement>): ReactElement;
