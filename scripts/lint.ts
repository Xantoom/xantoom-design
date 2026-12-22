// `xantoom-design lint [paths…] [--all] [--json] [--github]`: checks an app's interface code against the design system's
// rules. Every message says what to write instead, so an agent can fix it from the output alone.
//
// Errors exit 1; advice does not. It reads the files git tracks (tests, builds and generated files aside). An exception
// carries its reason, on the line or the one above: `x-lint-ignore <rule>: <reason>`. A whole project's goes in its
// package.json: "xantoom-design": { "ignore": ["src/legacy/**"], "off": { "em-dash": "why" } }.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cwd } from 'node:process';

export type Level = 'error' | 'advice';
type Kind = 'css' | 'markup' | 'script' | 'text';

interface Rule {
	readonly id: string;
	readonly level: Level;
	/** What is wrong and what to write instead. */
	readonly fix: string;
	readonly in: readonly Kind[];
	readonly find: RegExp;
	/** Drops a match that is fine where it stands. */
	readonly unless?: (match: RegExpExecArray, text: string) => boolean;
}

export interface Finding {
	readonly rule: string;
	readonly level: Level;
	readonly file: string;
	readonly line: number;
	readonly found: string;
}

const ALL = ['css', 'markup', 'script'] as const;
const VIEW = ['css', 'markup'] as const;
const WORDS = ['markup', 'text'] as const;
const PALETTE = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const COLOUR = String.raw`#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b|\b(?:rgba?|hsla?|oklch|oklab)\((?!\s*from)`;
const BUZZ = [
	'supercharge[ds]?', 'seamless(?:ly)?', 'effortless(?:ly)?', 'unlock the (?:power|potential)', 'next[- ]generation', 'revolutionary', 'blazing(?:ly)?[- ]fast',
	'game[- ]chang(?:er|ing)', 'cutting[- ]edge', 'world[- ]class', 'elevate your', 'empower(?:s|ing)?', 'all[- ]in[- ]one', 'révolutionn\\w+', 'nouvelle génération',
	'boostez', 'libérez (?:la puissance|le potentiel)', 'sans effort', 'tout[- ]en[- ]un', 'propulsez',
].join('|');

/** A colour worked out from a variable or the app's data, which no token can hold. */
const computed = (text: string, at: number): boolean => /^[^;"'`]*(?:var\(|\$\{)/.test(text.slice(at, at + 160).split(')')[0] ?? '');
/** The start of the CSS declaration or rule `at` sits in. */
const declaration = (text: string, at: number): string => text.slice(Math.max(text.lastIndexOf(';', at), text.lastIndexOf('{', at), text.lastIndexOf('}', at)) + 1, at);
/** The opening tag `at` sits in, from its `<` to a little after. */
const tag = (text: string, at: number): string => text.slice(Math.max(0, text.lastIndexOf('<', at)), at + 400);
/** The string or the CSS rule body `at` sits in. */
const around = (text: string, at: number): string => {
	const before = /["'`{}][^"'`{}]*$/.exec(text.slice(0, at))?.[0] ?? '';
	return before + (/^[^"'`{}]*/.exec(text.slice(at))?.[0] ?? '');
};

export const RULES: readonly Rule[] = [
	{
		id: 'raw-colour', level: 'error', in: ['css'], find: new RegExp(COLOUR, 'gi'),
		fix: 'A raw colour outside a token. Use --x-* (references/tokens.md), or name it once as the app’s own custom property.',
		// An app's own token (`--live: #e5262f`), a mask's opaque black and a picture's data are where raw colours belong.
		unless: (m, text) => computed(text, m.index) || /^\s*--[\w-]+\s*:/.test(declaration(text, m.index)) || /mask/.test(declaration(text, m.index)) || /url\([^)]*$/.test(declaration(text, m.index)),
	},
	{
		id: 'raw-colour', level: 'error', in: ['markup'], find: new RegExp(String.raw`(?:\b(?:bg|text|border|ring|fill|stroke|from|via|to|outline|shadow)-\[[^\]]*(?:${COLOUR})|\bstyle=\{\{[^}]*(?:${COLOUR}))`, 'gi'),
		fix: 'A raw colour outside a token. Use --x-* (references/tokens.md), or name it once as the app’s own custom property.',
		unless: (m, text) => computed(text, m.index + m[0].length) || /['"]--[\w-]+['"]\s*:\s*[^,]*$/.test(m[0]),
	},
	{
		id: 'palette', level: 'error', in: VIEW, find: new RegExp(String.raw`\b(?:bg|text|border|ring|fill|stroke|from|via|to|divide|outline|accent)-(?:${PALETTE})-\d{2,3}\b`, 'g'),
		fix: 'Tailwind’s palette is cleared, so this class draws nothing. Use bg-raised, text-fg-muted, border-line, text-danger…',
	},
	{
		id: 'type-scale', level: 'error', in: VIEW, find: /\btext-\[(?:clamp\(|\d*\.?\d+(?:px|rem))[^\]]*\]|font-size:\s*(?!0(?![.\d]))\d*\.?\d+(?:px|rem)/g,
		fix: 'A size outside the seven steps. Use --x-text-xs, -sm, -md, -lg, -xl, -3xl or -5xl (--x-text-display for a hero).',
	},
	{
		id: 'small-text', level: 'error', in: VIEW, find: /(?<![\w-])text-xs(?![\w-])|font-size:\s*var\(--x-text-xs\)/g,
		fix: 'Text at 12 px. That size belongs to badges and counts (x-badge, x-count, x-live), which set it themselves. A detail is text-sm (14 px) and muted, everything else text-md (16 px).',
	},
	{
		id: 'small-text', level: 'error', in: VIEW, find: /(?<![\w-])text-sm(?![\w-])|font-size:\s*var\(--x-text-sm\)/g,
		fix: 'Ordinary text at 14 px. An interface reads at text-md (16 px); text-sm is for a detail under or beside a text, and says so with its colour (text-fg-muted, var(--x-fg-muted)).',
		unless: (m, text) => /fg-(?:muted|faint)|text-(?:danger|warning|success|info)\b|--x-(?:danger|warning|success|info)\b/.test(around(text, m.index)),
	},
	{
		id: 'type-weight', level: 'error', in: VIEW, find: /(?<![\w-])font-(?:thin|extralight|light|normal|semibold|extrabold|black|\[(?:weight:)?\d{3}\])(?![\w-])|(?<![\w-])font-weight:\s*(?:\d{1,4}\b|normal\b|bold(?:er)?\b|lighter\b)/g,
		fix: 'A weight outside the three. Text is regular, a control, a label or the current item medium, a title or a key figure bold: font-regular, -medium, -bold, or --x-weight-*.',
		// A font file says which weights it holds.
		unless: (m, text) => /@font-face\s*$/.test(text.slice(0, Math.max(0, text.lastIndexOf('{', m.index)))),
	},
	{
		id: 'own-scale', level: 'error', in: ['css'], find: /(?<![\w-])--text-[a-z0-9]+(?:-[a-z0-9]+)*\s*:\s*(?:clamp\(|calc\(|\d*\.?\d+(?:px|rem|em)\b)/g,
		fix: 'A text scale of the app’s own. Delete it and use the seven steps: text-xs, -sm, -md, -lg, -xl, -3xl, -5xl, or x-display for a page title.',
		// The line height or spacing of a step is not a size.
		unless: (m) => /^--text-[\w-]+?--/.test(m[0]),
	},
	{
		id: 'side-stripe', level: 'error', in: VIEW, find: /\bborder-[lrse]-(?:[2-9]|\[[2-9]px\])(?=[\s"'`])|border-(?:left|right|inline-start|inline-end)(?:-width)?:\s*[2-9]px\s+solid(?!\s+transparent)|inset\s+-?[2-9]px\s+0\s+0/g,
		fix: 'A coloured stripe down one side of a box. Say the tone with a tint (x-callout, data-tone) or an icon.',
		// Two sides make a corner (a crop handle, a chevron): not a stripe.
		unless: (m, text) => /\bborder-(?:[tby]-(?:\d|\[)|block)/.test(around(text, m.index)),
	},
	{
		id: 'small-caps', level: 'error', in: VIEW, find: /\btracking-(?:wide|wider|widest|\[)[^"'`]*\buppercase\b|\buppercase\b[^"'`]*\btracking-(?:wide|wider|widest|\[)|text-transform:\s*uppercase/g,
		fix: 'A small spaced capital label. Labels read as headings: x-dl, x-card-head or x-menu-label, in sentence case; live media takes x-live.',
	},
	{
		id: 'gradient-text', level: 'error', in: VIEW, find: /\bbg-clip-text\b|background-clip:\s*text/g,
		fix: 'Gradient text. The gradient is for the logo and the fill; a title takes --x-fg.',
	},
	{
		id: 'transition-all', level: 'error', in: VIEW, find: /\btransition-all\b|transition(?:-property)?:\s*all\b/g,
		fix: 'List the properties that change (transition-colors, transition: opacity …).',
	},
	{
		id: 'motion', level: 'advice', in: VIEW, find: /cubic-bezier\([^)]*\)|\banimate-(?:bounce|ping|pulse)\b/g,
		fix: 'Motion of its own. Use --x-ease-out and --x-duration-* (references/motion.md).',
	},
	{
		id: 'entrance', level: 'error', in: [...VIEW, 'script'], find: /\bstaggerChildren\b|\bwhileInView\b|\bslide-in-from-[a-z]+\b|\bfade-in-(?:up|down)\b|animation-delay:\s*calc\([^;]*(?:--(?:i|index|x-index)\b|sibling-index\(\))/g,
		fix: 'Content that fades or slides in by itself, one piece after another. Show it: motion answers a gesture (references/motion.md).',
	},
	{
		id: 'glass', level: 'advice', in: VIEW, find: /\bbackdrop-blur(?:-\w+)?\b|backdrop-filter:\s*blur/g,
		fix: 'A blur costs a pass on every frame and dates the page. A bar takes a solid --x-bg or --x-raised; over a picture, a dark scrim.',
	},
	{
		id: 'raw-space', level: 'advice', in: VIEW, find: /\b(?:[pm][trblxyse]?|gap(?:-[xy])?)-\[\d{1,3}px\]|(?:^|[\s;{])(?:padding|margin|gap)(?:-[a-z-]+)?:\s*(?:[4-9]|\d{2,})px/g,
		fix: 'A space outside the seven steps. Use --x-space-1, -2, -3, -4, -6, -10 or -16 (4 to 64 px).',
	},
	{
		id: 'one-way', level: 'advice', in: VIEW, find: /(?<![\w-])-?(?:[mp][lr]-[\w.[]+|text-(?:left|right)|rounded-[lr]-\w+|border-[lr])(?![\w-])|(?:^|[\s;{])(?:margin|padding)-(?:left|right):|text-align:\s*(?:left|right)/g,
		fix: 'A physical side, wrong in right-to-left. Use ms-, me-, ps-, pe-, text-start, rounded-s-, or margin-inline-start.',
		unless: (m, text) => text.slice(m.index, m.index + 120).split(';')[0]?.includes('safe-area-inset') ?? false,
	},
	{
		id: 'browser-dialog', level: 'error', in: ['markup', 'script'], find: /\bwindow\.(?:confirm|alert|prompt)\(|(?<![\w.])(?:confirm|alert)\(\s*(?:['"`]|m\.|t[.(])/g,
		fix: 'The browser’s own dialog. Ask with useConfirm() or <dialog class="x-dialog" role="alertdialog">; tell with toast() or x-callout.',
	},
	{
		id: 'emoji', level: 'error', in: WORDS, find: /\p{Emoji_Presentation}/gu,
		fix: 'An emoji standing for an icon. Use a Lucide icon, or a word; a language takes x-flag.',
	},
	{
		id: 'dot-soup', level: 'error', in: ['css', ...WORDS], find: /\s·\s|&middot;|content(?:-\[|:\s*)['"][\s_]*·/g,
		fix: 'Facts strung together with dots. One fact per line: a second line, a column (x-dl), a comma, or only the one that matters.',
		// The browser's tab names the page and the app: `<title>`, a `title` prop or variable, a message whose key says so.
		unless: (m, text) => /title[\w.-]*["'`]?\s*(?:>|[:=]\s*\{?)[^\n<>]*$/i.test(text.slice(text.lastIndexOf('\n', m.index) + 1, m.index)),
	},
	{
		id: 'eyebrow', level: 'error', in: ['markup'], find: /<(p|span|div)\b(?=[^>]*\bclass)(?![^>]*\bdata-code\b)[^>]*>\s*[^<>]{1,60}(?<![.?!…\s])\s*<\/\1>\s*<h[12]\b/g,
		fix: 'A small label above a title. The title says it alone: delete the label, or put a real fact under the title.',
	},
	{
		// The page's own ground: a handle over a video may well be white.
		id: 'pure-ground', level: 'error', in: VIEW, find: /(?<![\w.#-])(?:html|body|:root|main)\b[^{}<>]*\{[^}]*?(?<![\w-])background(?:-color)?:\s*(?:#000(?:000)?|#fff(?:fff)?|black|white)\s*(?=[;}])|<(?:html|body|main)\b[^>]*?(?<![\w-])bg-(?:black|white)(?![\w/-])/gi,
		fix: 'Pure black or white as the page’s ground. Use --x-bg; --x-stage behind a picture.',
	},
	{
		id: 'halo', level: 'error', in: VIEW, find: /box-shadow:\s*(?:inset\s+)?0(?:px)?\s+0(?:px)?\s+[1-9][\d.]*(?:px|rem|em)|(?<![\w-])shadow-\[(?:inset_)?0(?:px)?_0(?:px)?_[1-9]/g,
		fix: 'A halo around a box. An edge (--x-line) sets it apart; what floats takes --x-shadow-*.',
	},
	{
		id: 'tab-link', level: 'error', in: ['markup'], find: /<(?:a|Link|NavLink)\b[^>]*\brole="tab"/g,
		fix: 'Tabs that change the page. Pages reached from a title or a card need none; a few sections are links with aria-current (x-navlink).',
	},
	{
		id: 'em-dash', level: 'error', in: WORDS, find: /[\p{L}\p{N}.)»”] — (?=[\p{L}\p{N}«“(])/gu,
		fix: 'A long dash inside a sentence. Use a comma, a colon, brackets or two sentences (references/voice.md).',
	},
	{
		id: 'buzzword', level: 'error', in: WORDS, find: new RegExp(String.raw`(?<![\p{L}/_.-])(?:${BUZZ})(?![\p{L}/_(=-])`, 'giu'),
		fix: 'A slogan word that says nothing. Say what the thing does, with its real numbers (references/voice.md).',
	},
	{
		id: 'placeholder', level: 'error', in: WORDS, find: /\blorem ipsum\b|\bJ(?:ohn|ane) Doe\b|>\s*(?:Item|Card|Feature) \d\s*</gi,
		fix: 'Invented content. Use the app’s real words, names and numbers.',
	},
	{
		id: 'own-component', level: 'advice', in: ['markup'], find: /<dialog\b(?![^>]*\bx-dialog\b)|<select\b(?![^>]*\bx-select\b)|role="tooltip"|<progress\b(?![^>]*\bx-progress\b)/g,
		fix: 'A component the design system has. Use its class or React component (x-dialog, x-select, data-tip, x-progress).',
		unless: (m, text) => /className=\{|\{\.\.\./.test(tag(text, m.index + 1).split('>')[0] ?? ''),
	},
	{
		id: 'duplicate-token', level: 'advice', in: ['css'], find: /--(?:canvas|stage|sunken(?:-2)?|shadow-(?:sm|md|lg)|ease-spring|radius-(?:sm|md|lg))\s*:/g,
		fix: 'A token of the app’s own for what the design system names: --x-stage, --x-sunken, --x-sunken-strong (bg-stage, bg-sunken, bg-sunken-strong in Tailwind), --x-shadow-*, --x-ease-out, --x-radius-*.',
	},
	{
		id: 'removed', level: 'error', in: ALL, find: /--x-space-(?:5|8|12|24)\b|--x-text-(?:2xl|4xl)\b|(?<![\w-])text-(?:base|2xl|4xl|[6-9]xl)(?![\w-])|\bdata-gap="(?:8|12)"|\binterestfor=/g,
		fix: 'Gone since 0.18.0. Spaces 5, 8, 12, 24 are now 4 or 6, 10, 16, 16; text base is md (lg is back since 0.29.0, for long reading), 2xl is xl, 4xl is 5xl; data-gap 8 and 12 are 10 and 16; interestfor is data-tip.',
	},
	{
		id: 'removed', level: 'error', in: VIEW, find: /(?<![\w-])x-(?:reveal|pressable|cq)(?![\w-])/g,
		fix: 'Gone since 0.23.0. x-reveal is the theatre references/motion.md rules out: show the content. Buttons already answer a press, so x-pressable goes. x-cq is `container-type: inline-size` (Tailwind: @container).',
	},
	{
		id: 'retired', level: 'error', in: [...VIEW, 'script'], find: /(?<![\w-])x-(?:enter|stagger|stats?|delta|avatars|toc|lightbox|banner(?:-close)?|breadcrumb|pagination|button-group|scrubber(?:-track|-thumb)?|player(?:-bar|-time)?|volume|tree(?:-row|-actions)?|facet|chart-tip)(?![\w-])|\bdata-flush\b|\bdata-context-menu\b|components\/media\.css|\b(?:AvatarStack|ContextMenu|Delta|DropZone|DurationField|FacetFilter|Tree)\b(?=[^;{}]*\}\s*from\s*['"]xantoom-design\/react['"])/g,
		// x-lint-ignore retired: the rule itself
		fix: 'Gone since 0.24.0 (no app used it, or one alone). Content comes in without x-enter or x-stagger; a figure is said in a sentence or a column, never x-stats tiles; a table is a section with an x-card-head, not data-flush. For the rest, copy it from v0.23.1 into the app (CHANGELOG.md says where).',
	},
	{
		id: 'retired', level: 'error', in: VIEW, find: /(?<![\w-])x-(?:chat(?:-badge)?|shell|split|grid|state|file|card-link|mono|scrollbar-none|surface|raised)(?![\w-])/g,
		// x-lint-ignore retired: the rule itself
		fix: 'Gone since 0.33.0 (no app used it). Columns and frames are the app’s own CSS grid; a whole-card link is an x-picture-card or an x-list row; a state is an x-badge; a file is an x-dropzone. For the rest, copy it from v0.32.1 into the app.',
	},
	{
		// Card's `flush`, anywhere in its opening tag (props may hold arrows and JSX, so the tag is walked, not matched).
		id: 'retired', level: 'error', in: ['markup'], find: /<Card\b/g,
		unless: (match, text) => !/^\s*flush$/m.test(openingTag(text, match.index).replaceAll(/\s+/g, '\n')),
		fix: 'Card’s `flush` is gone since 0.24.0: a table, a log or a list is a <section> with its <header class="x-card-head"> (the title, x-count, x-card-actions), then the rows in their own frame.',
	},
	{
		id: 'stat-trend', level: 'error', in: VIEW, find: /<\/dd>\s*<span\b[^>]*\bdata-trend\b/g,
		fix: 'A key figure’s trend is a second <dd data-trend>: a <dl> holds only <dt> and <dd>, so screen readers skip a <span> there (0.23.0).',
	},
	{
		// x-lint-ignore old-radius: the rule itself
		id: 'old-radius', level: 'error', in: ALL, find: /--x-radius-xl\b|(?<![\w-])rounded(?:-[a-z]{1,2})?-(?:[234]?xl)\b/g,
		fix: 'Gone in 0.25.0: three radii by role. A window (dialog, sheet, palette) takes --x-radius-lg (rounded-lg), a block (card, menu, table) --x-radius-md, a control --x-radius-sm, a mark inside one --x-radius-xs.',
	},
	{
		// x-lint-ignore old-font: the rule itself
		id: 'old-font', level: 'error', in: ALL, find: /@fontsource(?:-variable)?\/(?:inter|jetbrains-mono|google-sans-(?:flex|code))\b|(?<![\w-])(?:inter|google-sans-(?:flex|code))-(?:latin|cyrillic|greek|vietnamese)\b|--font-(?:inter|jetbrains|google-sans)\b|(["'])(?:Inter|Google Sans (?:Flex|Code))(?: Variable| Fallback)?\1|\bjetbrains[- ]mono\b|--x-round\b|["']ROND["']/gi,
		// x-lint-ignore old-font: the rule's own advice
		fix: 'Not the signature\'s fonts: Geist and Geist Mono are (again since 0.27.0, which drops Google Sans Flex and its per-app --x-round). Load @fontsource-variable/geist/wght.css and @fontsource-variable/geist-mono/wght.css; a preload, a build script or a service worker names their files, geist-latin-wght-normal and geist-mono-latin-wght-normal.',
	},
];

const KINDS: Record<string, Kind> = { css: 'css', scss: 'css', tsx: 'markup', jsx: 'markup', astro: 'markup', html: 'markup', vue: 'markup', svelte: 'markup', mdx: 'text', ts: 'script', js: 'script', mts: 'script', mjs: 'script', cjs: 'script', json: 'text' };
const SKIP = /(?:^|\/)(?:dist|build|node_modules|vendor|generated|paraglide|coverage|public|fixtures|__tests__|tests?|e2e)\/|\.(?:test|spec|min|gen)\.|(?:^|\/)(?:package|tsconfig|wrangler|manifest|bun|components)[\w.-]*\.jsonc?$|(?:^|\/)\.|(?:^|\/)e?mails?\//i;
/** JSON holds an app's words only in its messages. */
const MESSAGES = /(?:^|\/)(?:messages|locales?|i18n|lang|translations)\//i;

/** How to read a file. A script among the messages holds words, like a page. */
function kindOf(file: string): Kind | undefined {
	const kind = KINDS[file.slice(file.lastIndexOf('.') + 1)];
	return kind === 'script' && MESSAGES.test(file) ? 'markup' : kind;
}

/** Blanks the comments out, keeping every offset, so a rule never fires on an explanation. */
function code(text: string, kind: Kind): string {
	if (kind === 'text') return text;
	const blank = (s: string): string => s.replaceAll(/[^\n]/g, ' ');
	let out = text.replaceAll(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, blank);
	if (kind !== 'css') out = out.replaceAll(/(^|[\s;{}(,])\/\/[^\n]*/g, (line, before: string) => before + blank(line.slice(before.length)));
	return out;
}

/** A JSX element's opening tag from `start`, its attribute values (in braces or quotes) left out. */
function openingTag(text: string, start: number): string {
	let depth = 0;
	let quote = '';
	let out = '';
	for (let i = start + 1; i < text.length; i++) {
		const c = text[i] ?? '';
		if (quote) {
			if (c === quote) quote = '';
		} else if (depth > 0) {
			if (c === '{') depth++;
			else if (c === '}') depth--;
		} else if (c === '{') depth++;
		else if (c === '"' || c === "'") quote = c;
		else if (c === '>') return out;
		else out += c;
	}
	return out;
}

/** What breaks the rules in one file. `file` gives its kind (and its name in the result). */
export function lint(file: string, text: string, off: ReadonlySet<string> = new Set()): Finding[] {
	const kind = kindOf(file);
	if (kind === undefined) return [];
	const lines = text.split('\n');
	const source = code(text, kind);
	const found: Finding[] = [];
	for (const rule of RULES) {
		if (off.has(rule.id) || !rule.in.includes(kind)) continue;
		for (const match of source.matchAll(rule.find)) {
			if (rule.unless?.(match, source)) continue;
			const at = match.index + (match[0].length - match[0].trimStart().length);
			const line = source.slice(0, at).split('\n').length;
			const waiver = new RegExp(String.raw`x-lint-ignore ${rule.id}:\s*\p{L}`, 'u');
			if (waiver.test(lines[line - 1] ?? '') || waiver.test(lines[line - 2] ?? '')) continue;
			found.push({ rule: rule.id, level: rule.level, file, line, found: match[0].trim().replaceAll(/\s+/g, ' ').slice(0, 60) });
		}
	}
	return found;
}

interface Config {
	readonly ignore?: readonly string[];
	readonly off?: Readonly<Record<string, string>>;
}

/** Every finding in `root`'s tracked interface files, or in every interface file under `paths` when given. */
export function lintProject(root: string, paths: readonly string[] = []): { findings: Finding[]; files: number } {
	const manifest = join(root, 'package.json');
	const config = existsSync(manifest) ? ((JSON.parse(readFileSync(manifest, 'utf8')) as Record<string, unknown>)['xantoom-design'] as Config | undefined) : undefined;
	const ignore = (config?.ignore ?? []).map((glob) => new Bun.Glob(glob));
	const off = new Set(Object.entries(config?.off ?? {}).filter(([, why]) => why.trim() !== '').map(([id]) => id));
	const git = Bun.spawnSync(['git', '-C', root, 'ls-files', '--cached', '--others', '--exclude-standard', '--', ...paths]);
	if (git.exitCode !== 0) throw new Error(`${root} is not in a git repository`);
	// A path named on the command line is linted even when git ignores it (a scratch page, an excluded folder).
	const named = paths.length === 0 ? '' : Bun.spawnSync(['git', '-C', root, 'ls-files', '--others', '--ignored', '--exclude-standard', '--', ...paths]).stdout.toString();
	const files = [...new Set(`${git.stdout.toString()}\n${named}`.split('\n'))].filter((file) => {
		return kindOf(file) !== undefined && !SKIP.test(file) && (!file.endsWith('.json') || MESSAGES.test(file)) && !ignore.some((glob) => glob.match(file)) && existsSync(join(root, file));
	});
	return { findings: files.flatMap((file) => lint(file, readFileSync(join(root, file), 'utf8'), off)), files: files.length };
}

/** The findings as text: one block per rule (its fix said once), errors first, a long list cut unless `all`. */
export function report(findings: readonly Finding[], all = false): string {
	const ids = [...new Set(RULES.map((rule) => rule.id))].filter((id) => findings.some((f) => f.rule === id));
	const level = (id: string): number => (findings.find((f) => f.rule === id)?.level === 'error' ? 0 : 1);
	return ids
		.sort((a, b) => level(a) - level(b))
		.map((id) => {
			const own = findings.filter((f) => f.rule === id);
			const shown = all ? own : own.slice(0, 8);
			const more = own.length > shown.length ? [`  … ${own.length - shown.length} more (--all)`] : [];
			return [`${own[0]?.level} ${id} (${own.length}): ${RULES.find((rule) => rule.id === id)?.fix}`, ...shown.map((f) => `  ${f.file}:${f.line}  ${f.found}`), ...more].join('\n');
		})
		.join('\n\n');
}

export function main(args: string[]): number {
	const { findings, files } = lintProject(cwd(), args.filter((arg) => !arg.startsWith('--')));
	const errors = findings.filter((f) => f.level === 'error').length;
	if (args.includes('--json')) console.log(JSON.stringify(findings));
	else if (args.includes('--github')) for (const f of findings) console.log(`::${f.level === 'error' ? 'error' : 'notice'} file=${f.file},line=${f.line},title=xantoom-design ${f.rule}::${RULES.find((rule) => rule.id === f.rule)?.fix}`);
	else {
		if (findings.length > 0) console.log(`${report(findings, args.includes('--all'))}\n`);
		console.log(`${files} files: ${errors} errors, ${findings.length - errors} advice`);
	}
	return errors > 0 ? 1 : 0;
}
