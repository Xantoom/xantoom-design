import { brand, type BrandName } from 'xantoom-design/brand';
import { type ReactElement, useId } from 'react';
import { svgElement } from './svg';

/** An app's logo, inline (its gradient ids made unique). Decorative beside the app's name; give `label` when alone. */
export function Brand({ name, size = 32, label, className }: { name: BrandName; size?: number; label?: string; className?: string }): ReactElement {
	// useId keeps server and client markup equal; ids may hold only letters, digits, - and _.
	const id = useId().replaceAll(/[^\w-]/g, '');
	return (
		<span className={className} style={{ display: 'inline-flex', lineHeight: 0 }}>
			{svgElement(brand(name, { size, id }), label ? { role: 'img', 'aria-label': label, 'aria-hidden': undefined } : {})}
		</span>
	);
}
