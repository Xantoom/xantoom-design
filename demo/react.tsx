// The React components, live: the demo server and the site build bundle this file into #react.
// Every export of xantoom-design/react appears here (test/demo.test.ts checks it).
import { StrictMode, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
	Avatar,
	AvatarStack,
	Card,
	Checks,
	ChoiceMenu,
	ContextMenu,
	LanguageMenu,
	LanguagesIcon,
	Brand,
	Button,
	buttonProps,
	ColorField,
	ColorPicker,
	Combobox,
	CommandPalette,
	Delta,
	Dialog,
	DropZone,
	DurationField,
	ErrorPage,
	FacetFilter,
	Field,
	FilePicker,
	Flag,
	hueOf,
	IconButton,
	Loading,
	Menu,
	MenuGroup,
	MenuItem,
	MenuLabel,
	MenuSeparator,
	NumberField,
	Options,
	Radios,
	PasswordInput,
	Popover,
	SearchField,
	Select,
	SettingRow,
	Settings,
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
	Tree,
	type TreeNode,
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

/** A combobox whose app does the search (here a pretend server, answering a moment later). */
interface Page {
	id: string;
	name: string;
	folder?: boolean;
	children?: Page[];
}

/** `pages` without `id`, and `id` alone. */
function pull(pages: Page[], id: string): [Page[], Page | undefined] {
	let found: Page | undefined;
	const rest = pages
		.filter((page) => (page.id === id ? ((found = page), false) : true))
		.map((page) => {
			if (!page.children || found) return page;
			const [children, inside] = pull(page.children, id);
			found ??= inside;
			return { ...page, children };
		});
	return [rest, found];
}

/** `page` put under `parent` (null: the root), after `after` (null: first). */
function put(pages: Page[], page: Page, parent: string | null, after: string | null): Page[] {
	if (parent === null) {
		const at = after === null ? 0 : pages.findIndex((p) => p.id === after) + 1;
		return [...pages.slice(0, at), page, ...pages.slice(at)];
	}
	return pages.map((p) => (p.id === parent ? { ...p, children: put(p.children ?? [], page, null, after) } : p.children ? { ...p, children: put(p.children, page, parent, after) } : p));
}

/** The tree with what a world's pages need: rename in place, drag or Alt and the arrows to move, a menu per page, undo. */
function Pages({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }): ReactElement {
	const [pages, setPages] = useState<Page[]>(() => [
		{ id: 'aster', name: 'Aster', folder: true, children: [{ id: 'cities', name: t('Cities') }, { id: 'coast', name: t('Northern coast') }] },
		{ id: 'timeline', name: t('Timeline'), folder: true, children: [{ id: 'first', name: t('First age') }] },
	]);
	const [renaming, setRenaming] = useState<string | null>(null);
	const map = (list: Page[], change: (page: Page) => Page): Page[] => list.map((page) => change({ ...page, children: page.children && map(page.children, change) }));
	const remove = (page: Page): void => {
		const before = pages;
		setPages(pull(pages, page.id)[0]);
		toast(t('“{name}” moved to the trash.', { name: page.name }), { timeout: 8000, action: { label: t('Undo'), onSelect: () => setPages(before) } });
	};
	const actions = (page: Page): ReactNode => (
		<>
			<MenuItem icon={I.edit} shortcut={<kbd className="x-kbd">F2</kbd>} onSelect={() => setRenaming(page.id)}>{t('Rename…')}</MenuItem>
			<MenuItem icon={I.trash} tone="danger" onSelect={() => remove(page)}>{t('Move to the trash')}</MenuItem>
		</>
	);
	const nodes = (list: Page[]): TreeNode[] =>
		list.map((page) => ({
			id: page.id,
			label: <ContextMenu label={t('Page actions')} items={actions(page)}><span>{page.name}</span></ContextMenu>,
			text: page.name,
			icon: page.folder ? I.folder : I.file,
			children: page.children && nodes(page.children),
			actions: (
				<Menu label={t('Page actions')} trigger={(props) => <IconButton {...props} size="sm" label={t('Page actions')}>{I.more}</IconButton>}>
					{actions(page)}
				</Menu>
			),
		}));
	return (
		<Tree label={t('Pages')} nodes={nodes(pages)} selected={selected} onSelect={onSelect} defaultExpanded={['aster']}
			renameLabel={t('Name')} renaming={renaming} onRenamingChange={setRenaming}
			onRename={(id, name) => setPages(map(pages, (page) => (page.id === id ? { ...page, name } : page)))}
			onMove={(id, to) => {
				const [rest, page] = pull(pages, id);
				if (page) setPages(put(rest, page, to.parent, to.after));
			}} />
	);
}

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
		<section className="x-stack" data-gap="4">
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
	const [time, setTime] = useState(92.5);
	const [warmth, setWarmth] = useState(20);
	const [volume, setVolume] = useState(60);
	const [colour, setColour] = useState('#5c86ff');
	const [tint, setTint] = useState('#ff8a5c');
	const percent = new Intl.NumberFormat(lang, { style: 'percent' });
	return (
		<Demo title={t('Numbers, sliders and colours')}>
			<NumberField label={t('Storage')} value={size} onChange={setSize} min={1} max={500} unit={t('GB')} locale={lang} />
			<DurationField label={t('Start at')} value={time} onChange={setTime} max={3600} locale={lang} />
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
				options={[{ value: 'free', label: t('Free') }, { value: 'pro', label: 'Pro' }, { value: 'ultra', label: 'Ultra' }]} />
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
		<dialog ref={ref} onClose={closed} className="x-dialog x-lightbox" aria-label={t('Brand tile, large')} closedby="any">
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
			<DropZone title={t('Drop a video here')} hint={t('or click to choose')} detail={t('MP4, WebM · 4 GB')} icon={I.upload} accept="video/*" onFiles={(f) => setFiles(f.map((x) => x.name))} />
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
	const [status, setStatus] = useState<string[]>(['done']);
	const [page, setPage] = useState('cities');
	const [theme, setTheme] = useState<'system' | 'light' | 'dark'>('system');
	const [language, setLanguage] = useState<'en' | 'fr' | 'de' | 'it'>('en');
	const [places, setPlaces] = useState<string[]>([]);
	const [picked, setPicked] = useState<ReadonlySet<number>>(new Set([2]));
	const [confirm, ask] = useConfirm();
	const number = new Intl.NumberFormat(lang);
	const people = ['Mila Arnaud', 'Yanis Benali', 'Léa Fontaine', 'Hugo Marchal', 'Aster', 'Nyx', 'Orin'].map((name) => ({ id: name.toLowerCase(), name }));
	const schemes = { system: I.system, light: I.sun, dark: I.moon };
	return (
		<Demo title={t('Data and pages')}>
			<div className="x-cluster" data-gap="2">
				<FacetFilter label={t('Status')} selected={status} onChange={setStatus}
					options={[{ value: 'done', label: t('Done'), count: 128 }, { value: 'queued', label: t('Queued'), count: 12 }, { value: 'failed', label: t('Failed'), count: 3 }]} />
				<FacetFilter label={t('Place')} selected={places} onChange={setPlaces} clearLabel={t('Clear filter')}
					search={{ label: t('Search places'), clearLabel: t('Clear search'), noMatch: t('No place matches.') }}
					options={['Aster', 'Brume', 'Cendre', 'Dorval', 'Estran', 'Falaise', 'Givre', 'Hautval'].map((name, i) => ({ value: name, label: name, count: (i * 7) % 23 + 1 }))} />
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
				<AvatarStack people={people} label={t('{count} people here', { count: String(people.length) })} />
			</div>
			{confirm}
			<Pages selected={page} onSelect={setPage} />
			<Tabs label={t('Recordings')} tabs={[
				{ id: 'week', label: t('This week'), panel: (
					<dl className="x-stats">
						<div className="x-stat"><dt>{t('Recordings')}</dt><dd>{number.format(1284)}</dd>
							<Delta now={1284} before={1142} locale={lang} label={(change) => t('{change} vs last week', { change })}>{t('{n} new', { n: number.format(38) })}</Delta></div>
						<div className="x-stat"><dt>{t('Load time')}</dt><dd>{t('{n} ms', { n: number.format(212) })}</dd>
							<Delta now={212} before={190} locale={lang} invert label={(change) => t('{change} vs last week', { change })} /></div>
					</dl>
				) },
				{ id: 'month', label: t('This month'), panel: <p>{t('Channels')} <Delta now={27} before={27} locale={lang} /> <Delta now={31} before={27} locale={lang} /></p> },
			]} />
			<Card title={t('Log')} count={number.format(5000)} flush>
				<VirtualRows count={5000} rowHeight={36} label={t('Log')} className="demo-rows"
					onAction={(i) => toast(t('Opened “{name}”.', { name: t('Line {n}', { n: number.format(i + 1) }) }), { timeout: 3000 })}
					render={(i) => <><span className="x-muted x-tabular">{number.format(i + 1)}</span><span className="x-truncate">{t('Frame {n} written', { n: number.format(i * 25) })}</span></>} />
			</Card>
			<Card title={t('Recordings')} count={number.format(2000)} flush>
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
			</Card>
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

function App(): ReactElement {
	const lang = useSyncExternalStore(onLang, currentLang);
	return (
		<div className="x-grid" data-min="lg" data-gap="10">
			<Fields lang={lang} />
			<Numbers lang={lang} />
			<Choices lang={lang} />
			<Overlays />
			<People />
			<Data lang={lang} />
		</div>
	);
}

const root = document.getElementById('react');
if (root) createRoot(root).render(<StrictMode><App /></StrictMode>);
