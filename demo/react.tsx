// The parts of the catalogue only React draws, each in its place in components.html (`data-react="…"`). What the CSS
// draws alone is there in plain HTML: a component is shown once.
import { StrictMode, useState, useSyncExternalStore, type ReactElement } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { Brand, ColorField, Combobox, Field, LanguageMenu, PasswordInput, Slider, SystemIcon, ThemeCycle, toast, VirtualRows } from 'xantoom-design/react';
import { currentLang, onLang, t } from './i18n.js';

const icon = (d: string): ReactElement<Record<string, unknown>> => (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d={d} />
	</svg>
);
const SCHEMES = {
	system: <SystemIcon />,
	light: icon('M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4'),
	dark: icon('M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'),
};
const PLACES = ['Aster', 'Brume', 'Caldera', 'Dune', 'Éclat', 'Fjord', 'Grève', 'Havre', 'Isthme', 'Jade', 'Karst', 'Lagune', 'Mistral', 'Nacre'];

function Place(): ReactElement {
	const [place, setPlace] = useState<string | null>(null);
	return <Combobox label={t('Village')} value={place} onChange={setPlace} options={PLACES.map((p) => ({ value: p.toLowerCase(), label: p }))} empty={t('No village matches.')} placeholder={t('Type a name')} rows={6} />;
}

function Password(): ReactElement {
	return (
		<Field label={t('Password')} hint={t('At least 12 characters.')}>
			{(control) => <PasswordInput labels={{ show: t('Show the password'), hide: t('Hide the password') }} autoComplete="new-password" {...control} />}
		</Field>
	);
}

function Amount({ lang }: { lang: string }): ReactElement {
	const [volume, setVolume] = useState(60);
	const percent = new Intl.NumberFormat(lang, { style: 'percent' });
	return <Slider label={t('Volume')} value={volume} onChange={setVolume} format={(v) => percent.format(v / 100)} />;
}

function Colour(): ReactElement {
	const [colour, setColour] = useState('#5c86ff');
	return <ColorField label={t('Colour of the route')} value={colour} onChange={setColour} labels={{ plane: t('Saturation and brightness'), hue: t('Hue'), hex: t('Hex code') }} />;
}

function Rows({ lang }: { lang: string }): ReactElement {
	const number = new Intl.NumberFormat(lang);
	return (
		<VirtualRows count={5000} rowHeight={36} label={t('Points of the route')} className="demo-rows"
			onAction={(i) => toast(t('Point {n}', { n: number.format(i + 1) }), { timeout: 3000 })}
			render={(i) => <><span className="x-truncate">{t('Point {n}', { n: number.format(i + 1) })}</span><span className="x-muted x-tabular">{number.format(900 + ((i * 7) % 60))} m</span></>} />
	);
}

function Language(): ReactElement {
	const [theme, setTheme] = useState<'system' | 'light' | 'dark'>('system');
	const [language, setLanguage] = useState<'en' | 'fr' | 'de' | 'it'>('en');
	return (
		<div className="x-cluster" data-gap="2">
			<LanguageMenu label={t('Language')} value={language} onChange={setLanguage}
				languages={[{ code: 'en', name: 'English', flag: 'gb' }, { code: 'fr', name: 'Français', flag: 'fr' }, { code: 'de', name: 'Deutsch', flag: 'de' }, { code: 'it', name: 'Italiano', flag: 'it' }]} />
			<ThemeCycle value={theme} onChange={setTheme} icons={SCHEMES} labels={{ system: t('Colour scheme: system'), light: t('Colour scheme: light'), dark: t('Colour scheme: dark') }} />
		</div>
	);
}

const Brands = (): ReactElement => (
	<div className="x-cluster">{(['vixion', 'vixely', 'vexode', 'vixeeny'] as const).map((name) => <Brand key={name} name={name} size={40} label={name} />)}</div>
);

function App(): ReactElement {
	const lang = useSyncExternalStore(onLang, currentLang);
	const parts: Record<string, ReactElement> = {
		combobox: <Place />, password: <Password />, slider: <Amount lang={lang} />, colour: <Colour />, rows: <Rows lang={lang} />, language: <Language />, brands: <Brands />,
	};
	return <>{[...document.querySelectorAll<HTMLElement>('[data-react]')].map((slot) => createPortal(parts[slot.dataset['react'] ?? ''], slot))}</>;
}

createRoot(document.createElement('div')).render(<StrictMode><App /></StrictMode>);
