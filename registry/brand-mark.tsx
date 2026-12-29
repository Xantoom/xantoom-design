import { useId } from 'react';
import { type BrandName, brand } from 'xantoom-design/brand';

export interface BrandMarkProps {
	name: BrandName;
	size?: number;
	label?: string;
	className?: string;
}

/** Renders a Xantoom app logo from xantoom-design/brand with unique SVG gradient IDs. */
export function BrandMark({ name, size = 24, label, className }: BrandMarkProps) {
	const id = useId().replaceAll(':', '');
	const svg = brand(name, label === undefined ? { size, id } : { size, label, id });
	return (
		<span
			className={className ? `inline-flex shrink-0 items-center justify-center ${className}` : 'inline-flex shrink-0 items-center justify-center'}
			// oxlint-disable-next-line react/no-danger -- trusted SVG bundled from xantoom-design/brand
			dangerouslySetInnerHTML={{ __html: svg }}
		/>
	);
}
