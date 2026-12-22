// The React components, live: the demo server and the site build bundle this file into #react.
// Every export of xantoom-design/react appears here (test/demo.test.ts checks it).
import { StrictMode, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
	AppBar,
	Avatar,
	BackToTop,
	Card,
	Checks,
	Chip,
	ChoiceMenu,
	LanguageMenu,
	LanguagesIcon,
	Brand,
	Button,
	buttonProps,
	ColorField,
	ColorPicker,
	Combobox,
	CommandPalette,
	Dialog,
	ErrorPage,
	Field,
	FilePicker,
	Flag,
	Gallery,
	hueOf,
	IconButton,
	ListHead,
	Loading,
	Mark,
	Menu,
	MenuCheck,
	MenuGroup,
	MenuItem,
	MenuLabel,
	MenuSeparator,
	Meter,
	NumberField,
	Options,
	Radios,
	PasswordInput,
	PictureCard,
	Popover,
	SearchField,
	Select,
	SettingRow,
	Settings,
	Shares,
	Slider,
	Spinner,
	StatusPage,
	Switch,
	TextArea,
	TextField,
	SystemIcon,
	Tabs,
	ThemeCycle,
	toast,
	Tooltip,
	useClose,
	useConfirm,
	useModal,
	VirtualRows,
} from 'xantoom-design/react';
import { currentLang, onLang, t } from './i18n.js';

const icon = (d: string): ReactElement<Record<string, unknown>> => (
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d={d} />
	</svg>
);
const I = {
	more: icon('M5 12h.01M12 12h.01M19 12h.01'),
	bold: icon('M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z'),
	trash: icon('M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14'),
	edit: icon('M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z'),
	filter: icon('M3 5h18M6 12h12M10 19h4'),
	upload: icon('M12 15V3M7 8l5-5 5 5M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'),
	globe: icon('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20'),
	list: icon('M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01'),
	grid: icon('M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z'),
	// The system theme: half light, half dark, as the colour scheme follows the device.
	system: <SystemIcon />,
	sun: icon('M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2'),
	moon: icon('M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'),
	folder: icon('M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z'),
	file: icon('M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5ZM14 3v5h5'),
	compass: icon('M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M16 8l-2 6-6 2 2-6z'),
};

function RemotePlace({ t }: { t: (text: string) => string }): ReactElement {
	const [place, setPlace] = useState<string | null>(null);
	const [found, setFound] = useState<string[]>([]);
	return (
		<Combobox label={t('Place on the server')} value={place} onChange={setPlace} empty={t('No place matches.')} placeholder={t('Type a name')}
			options={found.map((p) => ({ value: p.toLowerCase(), label: p, icon: I.globe }))}
			onQuery={(text) => {
				const fold = (s: string): string => s.normalize('NFD').replaceAll(/\p{M}/gu, '').toLowerCase();
				setTimeout(() => setFound(text === '' ? [] : PLACE_NAMES.filter((p) => fold(p).includes(fold(text)))), 150);
			}} />
	);
}

const PLACE_NAMES = ['Aster', 'Brume', 'Caldera', 'Dune', 'Éclat', 'Fjord', 'Grève', 'Havre', 'Isthme', 'Jade', 'Karst', 'Lagune', 'Mistral', 'Nacre'];
const LANGUAGES = ['fr', 'en', 'de', 'it', 'es', 'pt', 'nl', 'pl', 'sv', 'da', 'fi', 'cs', 'ja', 'ko'];
const colourLabels = (): { plane: string; hue: string; hex: string } => ({ plane: t('Saturation and brightness'), hue: t('Hue'), hex: t('Hex code') });

function Demo({ title, children }: { title: string; children: ReactNode }): ReactElement {
	return (
		<section className="demo-cell">
			<h3>{title}</h3>
			{children}
		</section>
	);
}

function Fields({ lang }: { lang: string }): ReactElement {
	const [name, setName] = useState('');
	const [notes, setNotes] = useState('');
	const [font, setFont] = useState('sans');
	const [language, setLanguage] = useState('fr');
	const [place, setPlace] = useState<string | null>(null);
	const names = new Intl.DisplayNames([lang], { type: 'language' });
	return (
		<Demo title={t('Fields and pickers')}>
			<TextField label={t('World name')} hint={t('Shown on the cover.')} required value={name} onChange={(e) => setName(e.target.value)}
				error={name.trim().length === 1 ? t('Pick a longer name.') : undefined} />
			<TextArea label={t('Notes')} value={notes} onChange={(e) => setNotes(e.target.value)} />
			<Field label={t('Password')} hint={t('At least 12 characters.')}>
				{(control) => <PasswordInput labels={{ show: t('Show the password'), hide: t('Hide the password') }} autoComplete="new-password" {...control} />}
			</Field>
			<Select
				label={t('Font')}
				value={font}
				onChange={setFont}
				options={[
					{ value: 'sans', label: t('Sans'), detail: t('Default'), group: t('Built in') },
					{ value: 'serif', label: t('Serif'), group: t('Built in'), style: { fontFamily: 'serif' } },
					{ value: 'mono', label: t('Mono'), group: t('Built in'), style: { fontFamily: 'monospace' } },
					{ value: 'brand', label: t('Brand font'), group: t('Custom'), disabled: true, reason: t('Upload a font first') },
				]}
			/>
			<Select label={t('Language')} value={language} onChange={setLanguage} icon={<LanguagesIcon />} search={{ label: t('Search languages'), empty: t('No language matches.') }} rows={6}
				options={LANGUAGES.map((v) => ({ value: v, label: names.of(v) ?? v }))} />
			<Combobox label={t('Place')} value={place} onChange={setPlace} options={PLACE_NAMES.map((p) => ({ value: p.toLowerCase(), label: p, detail: t('Place') }))}
				empty={t('No place matches.')} placeholder={t('Type a name')} rows={6} />
			<RemotePlace t={t} />
		</Demo>
	);
}

function Numbers({ lang }: { lang: string }): ReactElement {
	const [size, setSize] = useState(20);
	const [warmth, setWarmth] = useState(20);
	const [volume, setVolume] = useState(60);
	const [colour, setColour] = useState('#5c86ff');
	const [tint, setTint] = useState('#ff8a5c');
	const percent = new Intl.NumberFormat(lang, { style: 'percent' });
	return (
		<Demo title={t('Numbers, sliders and colours')}>
			<NumberField label={t('Storage')} value={size} onChange={setSize} min={1} max={500} unit={t('GB')} locale={lang} />
			<Slider label={t('Warmth')} value={warmth} onChange={setWarmth} onCommit={() => toast(t('Warmth saved.'), { timeout: 3000 })} min={-100} max={100} neutral={0}
				format={(v) => (v > 0 ? `+${v}` : String(v))} reset={t('Back to neutral')} hint={t('Double-click the thumb to reset.')}
				track="linear-gradient(to right, #5c86ff, #f2f2f2, #ff8a5c)" />
			<Slider label={t('Volume')} value={volume} onChange={setVolume} format={(v) => percent.format(v / 100)} />
			<ColorField label={t('Accent')} value={colour} onChange={setColour} labels={colourLabels()} />
			<div className="x-cluster" data-gap="2">
				<Popover label={t('Tint')} trigger={(props) => <button {...props} type="button" className="x-button" data-icon aria-label={t('Tint')} style={{ background: tint }} />}>
					<ColorPicker value={tint} onChange={setTint} labels={colourLabels()} />
				</Popover>
				<span className="x-muted">{t('ColorPicker in a Popover:')} <code>{tint}</code></span>
			</div>
		</Demo>
	);
}

function Choices({ lang }: { lang: string }): ReactElement {
	const [view, setView] = useState<'list' | 'grid'>('list');
	const [align, setAlign] = useState<'start' | 'center' | 'end'>('start');
	const [notify, setNotify] = useState(true);
	const [chat, setChat] = useState(true);
	const [quality, setQuality] = useState('1080');
	const [bitrate, setBitrate] = useState(6000);
	const [q, setQ] = useState('');
	const [plans, setPlans] = useState<string[]>(['pro']);
	const [encoding, setEncoding] = useState<'copy' | 'encode' | 'sound'>('copy');
	return (
		<Demo title={t('Choices and settings')}>
			<div className="x-cluster">
				<Options legend={t('View')} name="r-view" value={view} onChange={setView}
					options={[{ value: 'list', label: t('List'), icon: I.list }, { value: 'grid', label: t('Grid'), icon: I.grid }]} />
				<Options legend={t('Alignment')} name="r-align" value={align} onChange={setAlign}
					options={[{ value: 'start', label: t('Start') }, { value: 'center', label: t('Centre') }, { value: 'end', label: t('End'), disabled: true }]} />
			</div>
			<Switch label={t('Notifications')} checked={notify} onChange={setNotify} />
			<Checks legend={t('Shown to')} hint={t('None ticked: every plan.')} value={plans} onChange={setPlans}
				options={[{ value: 'free', label: t('Left') }, { value: 'pro', label: 'Pro' }, { value: 'ultra', label: 'Ultra' }]} />
			<Radios legend={t('Encoding')} value={encoding} onChange={setEncoding}
				options={[
					{ value: 'copy', label: t('Original'), detail: 'MKV', description: t('Nothing is encoded again: the picture stays intact.') },
					{ value: 'encode', label: t('Convert'), detail: 'MP4, H.264', description: t('Applies every edit, at the size you choose.') },
					{ value: 'sound', label: t('Sound only'), detail: 'Opus', disabled: true, reason: t('This video has no sound.') },
				]} />
			<SearchField label={t('Search recordings')} value={q} onChange={setQ} shortcut="/" clearLabel={t('Clear')} />
			<Settings title={t('Recording')}>
				<SettingRow label={t('Save the chat')} description={t('Keeps the messages next to the video.')}>
					{(control) => <Switch checked={chat} onChange={setChat} {...control} />}
				</SettingRow>
				<SettingRow label={t('Quality')}>
					{(control) => <Select value={quality} onChange={setQuality} options={[{ value: '720', label: '720p' }, { value: '1080', label: '1080p' }, { value: '2160', label: '4K' }]} {...control} />}
				</SettingRow>
				<SettingRow label={t('Bitrate')} description={t('Higher looks better and takes more room.')}>
					{(control) => <NumberField value={bitrate} onChange={setBitrate} min={1000} max={50000} step={500} unit="kb/s" locale={lang} {...control} />}
				</SettingRow>
			</Settings>
		</Demo>
	);
}

function FilterForm(): ReactElement {
	const close = useClose();
	return (
		<form className="x-stack" data-gap="3" onSubmit={(e) => { e.preventDefault(); toast(t('Filters applied.'), { tone: 'success', timeout: 4000 }); close(); }}>
			<label className="x-check"><input type="checkbox" className="x-checkbox" defaultChecked /> {t('Characters')}</label>
			<label className="x-check"><input type="checkbox" className="x-checkbox" /> {t('Places')}</label>
			<Button variant="primary" type="submit" size="sm">{t('Apply')}</Button>
		</form>
	);
}

/** A native modal driven by useModal(), the hook behind Dialog. */
function Lightbox({ open, onClose }: { open: boolean; onClose: () => void }): ReactElement {
	const { ref, shown, closed } = useModal(open, onClose);
	return (
		<dialog ref={ref} onClose={closed} className="x-dialog" aria-label={t('Brand tile, large')} closedby="any">
			{shown && <span className="x-tile" style={{ inlineSize: '12rem', blockSize: '12rem' }} aria-hidden="true" />}
		</dialog>
	);
}

function Overlays(): ReactElement {
	const [dialog, setDialog] = useState<'none' | 'plain' | 'alert' | 'sheet' | 'box'>('none');
	const [palette, setPalette] = useState(false);
	const [query, setQuery] = useState('');
	const [busy, setBusy] = useState(false);
	const [files, setFiles] = useState<string[]>([]);
	const close = (): void => setDialog('none');
	const all = [
		{
			id: 'pages',
			label: t('Pages'),
			items: ['Map of Aster', 'Tide charts', 'Northern coast'].map((label) => ({
				id: label,
				label: t(label),
				detail: t('Place'),
				onSelect: () => toast(t('Opened “{name}”.', { name: t(label) }), { timeout: 3000 }),
			})),
		},
		{
			id: 'actions',
			label: t('Actions'),
			items: [{ id: 'new', label: t('New character'), hint: <kbd className="x-kbd" data-mod>N</kbd>, onSelect: () => toast(t('New character.'), { timeout: 3000 }) }],
		},
	];
	const groups = all
		.map((g) => ({ ...g, items: g.items.filter((i) => i.label.toLowerCase().includes(query.toLowerCase())) }))
		.filter((g) => g.items.length > 0);
	return (
		<Demo title={t('Buttons, menus and overlays')}>
			<div className="x-cluster" data-gap="2">
				<Button variant="primary" busy={busy} onClick={() => { setBusy(true); setTimeout(() => setBusy(false), 1500); }}>{t('Save')}</Button>
				<Button onClick={() => setDialog('plain')}>{t('Dialog')}</Button>
				<Button variant="danger" onClick={() => setDialog('alert')}>{t('Delete…')}</Button>
				<Button variant="ghost" onClick={() => setDialog('sheet')}>{t('Sheet')}</Button>
				<a {...buttonProps({ variant: 'ghost' })} href="#react">{t('A link as a button')}</a>
			</div>
			<div className="x-cluster" data-gap="2">
				<IconButton label={t('Bold')} shortcut="Ctrl B" aria-pressed="true">{I.bold}</IconButton>
				<Menu label={t('Actions')} trigger={(props) => <IconButton label={t('More')} {...props}>{I.more}</IconButton>}>
					<MenuLabel>{t('Recording')}</MenuLabel>
					<MenuItem icon={I.edit} shortcut={<kbd className="x-kbd">F2</kbd>} onSelect={() => toast(t('Rename.'), { timeout: 3000 })}>{t('Rename…')}</MenuItem>
					<MenuGroup label={t('Subtitles')}>
						<MenuItem description={t('298 lines')} detail="SRT" checked>{t('English')}</MenuItem>
						<MenuItem description={t('301 lines')} detail="VTT">Français</MenuItem>
					</MenuGroup>
					<MenuItem items={<>
						<MenuItem onSelect={() => toast(t('Exported as PDF.'), { timeout: 3000 })}>PDF</MenuItem>
						<MenuItem onSelect={() => toast(t('Exported as text.'), { timeout: 3000 })}>{t('Plain text')}</MenuItem>
					</>}>{t('Export')}</MenuItem>
					<MenuItem href="https://github.com/Xantoom/xantoom-design" target="_blank">{t('Source')}</MenuItem>
					<MenuSeparator />
					<MenuItem icon={I.trash} tone="danger" onSelect={() => setDialog('alert')}>{t('Delete…')}</MenuItem>
				</Menu>
				<Popover label={t('Filters')} trigger={(props) => <IconButton label={t('Filters')} {...props}>{I.filter}</IconButton>}>
					<FilterForm />
				</Popover>
				<Button onClick={() => setPalette(true)}>{t('Command palette')}</Button>
				<Button variant="ghost" onClick={() => setDialog('box')}>useModal()</Button>
				<Tooltip content={t('Syncing')} sub={t('Last sync 2 min ago')}><span tabIndex={0}><Spinner label={t('Syncing')} size="sm" /></span></Tooltip>
			</div>
			<FilePicker accept="image/*" multiple onFiles={(f) => setFiles(f.map((x) => x.name))}>
				{(pick) => <Button onClick={pick}>{I.upload}{t('Choose pictures')}</Button>}
			</FilePicker>
			{files.length > 0 && <p className="x-muted x-truncate">{files.join(', ')}</p>}

			<Dialog open={dialog === 'plain'} onClose={close} title={t('Rename the world')} closeLabel={t('Close')}
				actions={<><Button onClick={close}>{t('Cancel')}</Button><Button variant="primary" onClick={close}>{t('Rename')}</Button></>}>
				<TextField label={t('Name')} defaultValue="Aster" />
			</Dialog>
			<Dialog open={dialog === 'alert'} onClose={close} variant="alert" tone="danger" icon={I.trash} title={t('Delete this recording?')}
				description={t('“Northern coast, 26 November” and its 2.4 GB leave the disk for good.')}
				actions={<><Button onClick={close}>{t('Cancel')}</Button><Button variant="danger" onClick={() => { close(); toast(t('Recording deleted.'), { tone: 'danger', timeout: 4000 }); }}>{t('Delete')}</Button></>} />
			<Dialog open={dialog === 'sheet'} onClose={close} variant="sheet" title={t('Filters')} closeLabel={t('Close')}><FilterForm /></Dialog>
			<Lightbox open={dialog === 'box'} onClose={close} />
			<CommandPalette open={palette} onClose={() => { setPalette(false); setQuery(''); }} label={t('Commands')} placeholder={t('Search commands')}
				query={query} onQueryChange={setQuery} groups={groups} empty={t('No command matches.')} />
		</Demo>
	);
}

function People(): ReactElement {
	const broken = useRef('data:image/png;base64,broken');
	return (
		<Demo title={t('Brands, people and flags')}>
			<div className="x-cluster">
				{(['vixion', 'vixely', 'vexode', 'vixeeny'] as const).map((n) => <Brand key={n} name={n} size={40} label={n} />)}
			</div>
			<div className="x-cluster" data-gap="2">
				<Avatar name="Mila Arnaud" seed="mila.arnaud" />
				<Avatar name="Yanis Benali" seed="yanis.benali" size="lg" />
				<Avatar name="Léa Fontaine" seed="lea.fontaine" shape="tile" />
				<Avatar name="Hugo Marchal" src={broken.current} seed="hugo.marchal" />
				<span className="x-readable" style={{ '--x-color': `oklch(0.6 0.2 ${hueOf('mila.arnaud')})` } as CSSProperties}>Mila (hueOf)</span>
			</div>
			<div className="x-cluster" data-gap="2">
				{(['fr', 'gb', 'de', 'it', 'es'] as const).map((c) => <Flag key={c} code={c} />)}
			</div>
			<ThemeCycle labels={{ system: t('Colour scheme: system'), light: t('Colour scheme: light'), dark: t('Colour scheme: dark') }}
				icons={{ system: I.system, light: I.sun, dark: I.moon }} />
		</Demo>
	);
}

function Data({ lang }: { lang: string }): ReactElement {
	const [theme, setTheme] = useState<'system' | 'light' | 'dark'>('system');
	const [language, setLanguage] = useState<'en' | 'fr' | 'de' | 'it'>('en');
	const [picked, setPicked] = useState<ReadonlySet<number>>(new Set([2]));
	const [confirm, ask] = useConfirm();
	const number = new Intl.NumberFormat(lang);
	const schemes = { system: I.system, light: I.sun, dark: I.moon };
	return (
		<Demo title={t('Data and pages')}>
			<div className="x-cluster" data-gap="2">
				<ThemeCycle value={theme} onChange={setTheme}
					labels={{ system: t('Colour scheme: system'), light: t('Colour scheme: light'), dark: t('Colour scheme: dark') }}
					icons={schemes} />
				<LanguageMenu label={t('Language')} value={language} onChange={setLanguage}
					languages={[{ code: 'en', name: 'English', flag: 'gb' }, { code: 'fr', name: 'Français', flag: 'fr' }, { code: 'de', name: 'Deutsch', flag: 'de' }, { code: 'it', name: 'Italiano', flag: 'it' }]} />
				<ChoiceMenu label={t('Colour scheme')} value={theme} onChange={setTheme}
					trigger={(props) => <IconButton label={t('Colour scheme')} {...props}>{schemes[theme]}</IconButton>}
					choices={[{ value: 'system', label: t('System'), icon: I.system }, { value: 'light', label: t('Light'), icon: I.sun }, { value: 'dark', label: t('Dark'), icon: I.moon }]} />
				<Button variant="danger" onClick={async () => {
					if (await ask({ title: t('Delete this recording?'), description: t('“Northern coast, 26 November” and its 2.4 GB leave the disk for good.'), confirm: t('Delete'), cancel: t('Cancel'), tone: 'danger', icon: I.trash }))
						toast(t('Recording deleted.'), { tone: 'danger', timeout: 4000 });
				}}>{t('Delete…')}</Button>
				{/* Fixed in the corner on a page; shown in place here. */}
				<span className="demo-in-place"><BackToTop label={t('Back to top')} /></span>
			</div>
			{confirm}
			<Card title={t('Northern coast')} mark={I.file} variant="flat"
				actions={<Menu label={t('Page actions')} trigger={(props) => <IconButton {...props} size="sm" label={t('Page actions')}>{I.more}</IconButton>}>
					<MenuItem icon={I.edit}>{t('Rename…')}</MenuItem>
					<MenuItem icon={I.trash} tone="danger">{t('Delete…')}</MenuItem>
				</Menu>}>
				<p className="x-muted">{t('2.4 GB')}</p>
			</Card>
			<Tabs label={t('Recordings')} tabs={[
				{ id: 'week', label: t('This week'), panel: <p>{t('{n} recordings, {size} on the disk.', { n: number.format(38), size: t('{n} GB', { n: number.format(41.2) }) })}</p> },
				{ id: 'month', label: t('This month'), panel: <p>{t('{n} recordings, {size} on the disk.', { n: number.format(164), size: t('{n} GB', { n: number.format(178) }) })}</p> },
			]} />
			<section className="x-stack" data-gap="3">
				<header className="x-card-head"><h3>{t('Log')} <span className="x-count">{number.format(5000)}</span></h3></header>
				<VirtualRows count={5000} rowHeight={36} label={t('Log')} className="demo-rows"
					onAction={(i) => toast(t('Opened “{name}”.', { name: t('Line {n}', { n: number.format(i + 1) }) }), { timeout: 3000 })}
					render={(i) => <><span className="x-muted x-tabular">{number.format(i + 1)}</span><span className="x-truncate">{t('Frame {n} written', { n: number.format(i * 25) })}</span></>} />
			</section>
			<section className="x-stack" data-gap="3">
				<header className="x-card-head"><h3>{t('Recordings')} <span className="x-count">{number.format(2000)}</span></h3></header>
				<VirtualRows count={2000} rowHeight={44} label={t('Recordings')} fit style={{ '--x-rows-max': '16rem' } as CSSProperties} minWidth={480}
					columns="3rem minmax(12rem, 2fr) minmax(6rem, 1fr) minmax(6rem, 1fr)"
					narrow={{ columns: '3rem minmax(0, 1fr) 5rem', at: 480 }}
					onAction={(i) => toast(t('Opened “{name}”.', { name: t('Recording {n}', { n: number.format(i + 1) }) }), { timeout: 3000 })}
					header={(narrow) => <>
						<span role="columnheader"><input type="checkbox" className="x-checkbox" aria-label={t('Select all')} checked={picked.size === 2000}
							onChange={(event) => setPicked(event.target.checked ? new Set(Array.from({ length: 2000 }, (_, i) => i)) : new Set())} /></span>
						<span role="columnheader">{t('Name')}</span>
						{narrow ? null : <span role="columnheader">{t('Length')}</span>}
						<span role="columnheader">{t('Size')}</span>
					</>}
					render={(i, narrow) => {
						const name = t('Recording {n}', { n: number.format(i + 1) });
						return <>
							<span role="gridcell"><input type="checkbox" className="x-checkbox" aria-label={t('Select {name}', { name })} checked={picked.has(i)}
								onChange={(event) => { const next = new Set(picked); if (event.target.checked) next.add(i); else next.delete(i); setPicked(next); }} /></span>
							<span role="rowheader" className="x-truncate">{name}</span>
							{narrow ? null : <span role="gridcell" className="x-tabular">{`${String(1 + (i % 9))}:${String((i * 17) % 60).padStart(2, '0')}`}</span>}
							<span role="gridcell" className="x-tabular x-muted">{t('{n} MB', { n: number.format(((i * 37) % 900) / 10 + 1) })}</span>
						</>;
					}} />
			</section>
			<div className="x-card demo-status" data-variant="flat">
				<StatusPage as="div" code="404" title={t('This page does not exist')} text={t('The link may be old, or the page has moved.')} icon={I.compass}>
					<a {...buttonProps({ variant: 'primary' })} href="#main">{t('Back home')}</a>
				</StatusPage>
			</div>
			<div className="x-card demo-status" data-variant="flat">
				<ErrorPage
					as="div"
					title={t('Something went wrong')}
					text={t('An unexpected error interrupted this screen.')}
					retryLabel={t('Try again')}
					onRetry={() => toast(t('Retrying…'))}
				>
					<a {...buttonProps({ variant: 'secondary' })} href="#main">{t('Back home')}</a>
				</ErrorPage>
			</div>
			<div style={{ blockSize: '8rem' }}><Loading label={t('Loading…')} /></div>
		</Demo>
	);
}

const STREAMERS = [
	{ name: 'Fennec', face: 'fox', picture: 'dusk', live: true, off: false },
	{ name: 'Nocturne', face: 'owl', picture: 'moon', live: false, off: false },
	{ name: 'Cobalt Wave', face: 'wave', picture: 'sea', live: true, off: true },
];

/** A page of things known by their picture, and the bar of an app that has one home. */
function Library(): ReactElement {
	const [name, setName] = useState('');
	const [adding, setAdding] = useState('');
	const [live, setLive] = useState(false);
	const found = STREAMERS.filter((one) => one.name.toLowerCase().includes(name.toLowerCase()) && (!live || one.live));
	const shares = [
		{ label: t('Recordings'), value: 820, text: '820 GB', own: true },
		{ label: t('Other files'), value: 540, text: '540 GB' },
	];
	return (
		<Demo title={t('Library')}>
			<AppBar
				name={<a className="x-site-name" href="#react-title"><Brand name="vixion" size={30} /><span translate="no">Vixion</span></a>}
				middle={<SearchField label={t('Add a streamer')} placeholder={t('Add a streamer')} clearLabel={t('Clear the search')} value={adding} onChange={setAdding} />}
			>
				<Popover
					hover
					label={t('Disk')}
					trigger={(props) => <button {...props} type="button" className="x-meter-button" aria-label={t('Disk: 640 GB free of 2 TB')}><Meter shares={shares} total={2000} /></button>}
				>
					<Shares shares={shares} left={{ label: t('Left'), text: '640 GB' }} />
				</Popover>
			</AppBar>
			<ListHead
				level={2}
				title={t(found.length === 1 ? '{count} streamer' : '{count} streamers', { count: found.length })}
				chips={live ? <Chip removeLabel={t('Remove the filter {name}', { name: t('Live now') })} onRemove={() => setLive(false)}>{t('Live now')}</Chip> : null}
			>
				<SearchField fold label={t('Find by name')} placeholder={t('Name')} clearLabel={t('Clear the search')} value={name} onChange={setName} />
				<Menu label={t('Filter')} trigger={(props) => <Button {...props} variant="ghost" aria-label={t('Filter')}>{I.filter}<span>{t('Filter')}</span></Button>}>
					<MenuCheck checked={live} detail={2} onChange={setLive}>{t('Live now')}</MenuCheck>
				</Menu>
			</ListHead>
			<Gallery>
				{found.map((one) => (
					<PictureCard
						key={one.name}
						level={4}
						off={one.off}
						picture={`./pictures/${one.picture}.webp`}
						mark={one.off ? <Mark>{t('Not monitored')}</Mark> : one.live ? <Mark tone="live">{t('Recording')} 0:55:12</Mark> : null}
						face={<Avatar name={one.name} src={`./pictures/${one.face}.webp`} live={one.live ? t('Live') : undefined} decorative />}
						title={<a href="#react-title" translate="no">{one.name}</a>}
					>
						{one.live ? t('Live now') : t('Last stream yesterday')}
					</PictureCard>
				))}
			</Gallery>
		</Demo>
	);
}

function App(): ReactElement {
	const lang = useSyncExternalStore(onLang, currentLang);
	return (
		<div className="demo-grid">
			<Fields lang={lang} />
			<Numbers lang={lang} />
			<Choices lang={lang} />
			<Overlays />
			<People />
			<Data lang={lang} />
			<Library />
		</div>
	);
}

const root = document.getElementById('react');
if (root) createRoot(root).render(<StrictMode><App /></StrictMode>);
