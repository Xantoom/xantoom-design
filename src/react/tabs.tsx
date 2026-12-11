import { type KeyboardEvent, type ReactElement, type ReactNode, useId, useRef, useState } from 'react';

export interface Tab {
	id: string;
	label: ReactNode;
	panel: ReactNode;
}

/**
 * `.x-tabs` over one object's views (an account's projects, its history): one tab stop, the arrow keys, Home and End
 * move and show (automatic activation), and only the shown panel is in the page's order. Uncontrolled, or `value` and
 * `onChange` to keep the choice (in the address).
 */
export function Tabs({
	label,
	tabs,
	value,
	onChange,
}: {
	/** The tab list's accessible name. */
	label: string;
	tabs: readonly Tab[];
	value?: string;
	onChange?: (id: string) => void;
}): ReactElement {
	const base = useId();
	const [own, setOwn] = useState(tabs[0]?.id ?? '');
	const current = tabs.some((tab) => tab.id === (value ?? own)) ? (value ?? own) : (tabs[0]?.id ?? '');
	const list = useRef<HTMLDivElement>(null);
	const show = (id: string): void => {
		setOwn(id);
		onChange?.(id);
	};
	const move = (event: KeyboardEvent<HTMLButtonElement>): void => {
		const index = tabs.findIndex((tab) => tab.id === current);
		const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
		const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
		const backward = rtl ? 'ArrowRight' : 'ArrowLeft';
		const next =
			event.key === forward ? (index + 1) % tabs.length
			: event.key === backward ? (index - 1 + tabs.length) % tabs.length
			: event.key === 'Home' ? 0
			: event.key === 'End' ? tabs.length - 1
			: undefined;
		const tab = next === undefined ? undefined : tabs[next];
		if (!tab) return;
		event.preventDefault();
		show(tab.id);
		list.current?.querySelector<HTMLElement>(`#${CSS.escape(`${base}-${tab.id}`)}`)?.focus();
	};
	return (
		<div className="x-tabs">
			{/* data-x-ready: React drives it, xantoom.js leaves it alone. */}
			<div ref={list} data-x-ready="" className="x-tablist" role="tablist" aria-label={label}>
				{tabs.map((tab) => (
					<button
						key={tab.id}
						id={`${base}-${tab.id}`}
						className="x-tab"
						type="button"
						role="tab"
						aria-selected={tab.id === current}
						aria-controls={`${base}-${tab.id}-panel`}
						tabIndex={tab.id === current ? 0 : -1}
						onKeyDown={move}
						onClick={() => show(tab.id)}
					>
						{tab.label}
					</button>
				))}
			</div>
			{tabs.map((tab) => (
				<div
					key={tab.id}
					id={`${base}-${tab.id}-panel`}
					role="tabpanel"
					aria-labelledby={`${base}-${tab.id}`}
					tabIndex={0}
					hidden={tab.id !== current}
				>
					{tab.id === current ? tab.panel : null}
				</div>
			))}
		</div>
	);
}
