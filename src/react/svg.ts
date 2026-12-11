import { createElement, type ReactElement, type SVGProps } from 'react';

type Open = { name: string; props: Record<string, unknown>; children: ReactElement[] };

const prop = (name: string): string => (name === 'class' ? 'className' : /^(aria|data)-/.test(name) ? name : name.replaceAll(/-(\w)/g, (_, letter: string) => letter.toUpperCase()));

/**
 * The design system's own drawings (brand/*.svg, src/flags.js) as React elements, never through innerHTML: a page whose
 * security policy requires Trusted Types refuses that, and the app fails with it. Reads only what those files hold:
 * elements and double-quoted attributes, no text, comments or entities. `root` adds to the outer <svg>.
 */
export function svgElement(markup: string, root: SVGProps<SVGSVGElement> = {}): ReactElement {
	const top: Open = { name: '', props: {}, children: [] };
	const open = [top];
	for (const [, closing, name = '', attributes = '', alone] of markup.matchAll(/<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g)) {
		if (!closing) {
			const props = Object.fromEntries([...attributes.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key = '', value]) => [prop(key), value]));
			open.push({ name, props: open.length === 1 ? { ...props, ...root } : props, children: [] });
		}
		if (closing || alone) {
			const done = open.pop() ?? top;
			(open.at(-1) ?? top).children.push(createElement(done.name, { key: open.at(-1)?.children.length, ...done.props }, ...done.children));
		}
	}
	const [svg] = top.children;
	if (!svg) throw new Error('xantoom: not an SVG drawing');
	return svg;
}
