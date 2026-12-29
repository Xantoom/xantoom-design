import { Monitor, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cycleTheme, storedTheme, subscribeTheme, type ThemeChoice } from 'xantoom-design/theme.js';

export interface ThemeToggleProps {
	labels: Record<ThemeChoice, string>;
	className?: string;
}

const ICONS = {
	system: Monitor,
	light: Sun,
	dark: Moon,
} as const;

/** Three-state theme button (system -> light -> dark) synced across tabs via xantoom-design/theme.js. */
export function ThemeToggle({ labels, className }: ThemeToggleProps) {
	const [choice, setChoice] = useState<ThemeChoice>(() => storedTheme());

	useEffect(() => subscribeTheme(setChoice), []);

	const Icon = ICONS[choice];
	const label = labels[choice];

	return (
		<button
			type="button"
			aria-label={label}
			title={label}
			onClick={() => {
				setChoice(cycleTheme());
			}}
			className={
				className ??
				'inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
			}
		>
			<Icon className="size-4" aria-hidden="true" />
		</button>
	);
}
