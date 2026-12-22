// The app lint: what it finds, what it lets through, and how a project says why it keeps an exception.
import { describe, expect, test } from 'bun:test';
import { lint, report, RULES } from '../scripts/lint.ts';

const ids = (file: string, text: string): string[] => lint(file, text).map((f) => f.rule);

describe('lint', () => {
	const BAD: [string, string, string][] = [
		['raw-colour', 'a.css', '.a { color: #ff0000; }'],
		['raw-colour', 'a.tsx', '<p className="bg-[#123456]">a</p>'],
		['raw-colour', 'a.tsx', "<p style={{ color: 'rgb(1 2 3)' }}>a</p>"],
		['palette', 'a.tsx', '<p className="text-zinc-500">a</p>'],
		['type-scale', 'a.tsx', '<p className="text-[13px]">a</p>'],
		['type-scale', 'a.css', '.a { font-size: 14px; }'],
		['type-scale', 'a.css', '.a { font-size: 0.875rem; }'],
		['small-text', 'a.tsx', '<p className="text-xs text-fg-muted">a</p>'],
		['small-text', 'a.tsx', '<p className="text-sm">a</p>'],
		['small-text', 'a.css', 'body { font-size: var(--x-text-sm); }'],
		['type-weight', 'a.tsx', '<h2 className="text-xl font-semibold">a</h2>'],
		['type-weight', 'a.css', '.a { font-weight: 550; }'],
		['own-scale', 'app.css', '@theme { --text-caption: 0.875rem; }'],
		['own-scale', 'app.css', '@theme { --text-sm: 14px; }'],
		['side-stripe', 'a.tsx', '<p className="border-l-4 border-red">a</p>'],
		['side-stripe', 'a.css', '.a { border-inline-start: 3px solid var(--x-accent); }'],
		['small-caps', 'a.tsx', '<p className="text-xs uppercase tracking-wide">a</p>'],
		['gradient-text', 'a.css', '.a { background-clip: text; }'],
		['transition-all', 'a.tsx', '<p className="transition-all">a</p>'],
		['browser-dialog', 'a.ts', "if (window.confirm('Delete?')) go();"],
		['emoji', 'fr.mdx', 'Nouveau 🚀'],
		['dot-soup', 'a.tsx', '<p>Fast · Secure · Free</p>'],
		['dot-soup', 'a.tsx', '<p>MP4 · 4 GB</p>'],
		['eyebrow', 'a.tsx', '<p className="text-fg-muted">{t.library}</p>\n<h1>Streamers</h1>'],
		['eyebrow', 'a.html', '<span class="x-badge">New</span><h1>Vixion</h1>'],
		['pure-ground', 'a.tsx', '<main className="bg-black">a</main>'],
		['pure-ground', 'a.css', 'body { background: white; }'],
		['halo', 'a.css', '.a { box-shadow: 0 0 40px var(--x-accent); }'],
		['halo', 'a.tsx', '<div className="shadow-[0_0_24px_var(--x-accent)]">a</div>'],
		['tab-link', 'a.tsx', '<Link to="/library" role="tab">Library</Link>'],
		['em-dash', 'messages/en.json', '{"a": "It is quick — and free."}'],
		['buzzword', 'messages/fr.json', '{"a": "Une application révolutionnaire."}'],
		['buzzword', 'a.tsx', '<p>Supercharge your day</p>'],
		['placeholder', 'a.tsx', '<h3>Feature 1</h3>'],
		['removed', 'a.css', '.a { gap: var(--x-space-5); }'],
		['removed', 'a.tsx', '<p className="sm:text-2xl">a</p>'],
		['removed', 'a.html', '<section class="x-reveal x-stack">'],
		['retired', 'a.html', '<dl class="x-stats"><div class="x-stat">'],
		['retired', 'a.html', '<div class="x-grid" data-gap="6">'],
		['retired', 'a.tsx', "import { Button, Delta } from 'xantoom-design/react';"],
		['retired', 'a.tsx', '<section className="x-card" data-flush>'],
		['retired', 'a.tsx', "import {\n\tButton,\n\tDurationField,\n} from 'xantoom-design/react';"],
		['retired', 'a.tsx', '<Card title={t.alerts} count={open.length} flush className="reveal">'],
		['retired', 'a.tsx', '<Card\n\ttitle={<>{t.logs}<span>live</span></>}\n\tactions={<Button onClick={() => go()}>Go</Button>}\n\tflush\n>'],
		['entrance', 'a.tsx', '<motion.ul transition={{ staggerChildren: 0.05 }}>'],
		['entrance', 'a.css', '.a > * { animation-delay: calc(var(--i) * 40ms); }'],
		['entrance', 'a.tsx', '<div className="animate-in fade-in slide-in-from-bottom-4">'],
		['stat-trend', 'a.html', '<dd>27</dd><span data-trend>steady</span>'],
		['old-font', 'main.tsx', "import '@fontsource-variable/inter/opsz.css';"],
		['old-font', 'vite.config.ts', "preloadFonts: ['inter-latin-opsz-normal.woff2'],"],
		['old-font', 'sw.ts', 'const FONT = /(inter|jetbrains-mono)-cyrillic/;'],
		['old-font', 'astro.config.mjs', 'name: "Inter",'],
		['old-font', 'main.tsx', "import '@fontsource-variable/google-sans-flex/rond.css';"],
		['old-font', 'vite.config.ts', "preloadFonts: ['google-sans-flex-latin-rond-normal.woff2'],"],
		['old-font', 'a.css', 'h1 { font-variation-settings: "ROND" var(--x-round); }'],
		['old-radius', 'a.css', '.sheet { border-radius: var(--x-radius-xl); }'],
		['old-radius', 'a.tsx', '<div className="rounded-2xl border">'],
		['one-way', 'a.tsx', '<p className="ml-2">a</p>'],
		['raw-space', 'a.css', '.a { padding: 14px; }'],
		['own-component', 'a.tsx', '<dialog className="box">a</dialog>'],
		['duplicate-token', 'a.css', ':root { --sunken: gray; }'],
		['motion', 'a.css', '.a { transition: opacity 1s cubic-bezier(0, 0, 1, 1); }'],
		['glass', 'a.tsx', '<p className="backdrop-blur-md">a</p>'],
	];
	for (const [rule, file, text] of BAD) test(`finds ${rule} in ${text}`, () => expect(ids(file, text)).toContain(rule));

	const GOOD: [string, string][] = [
		['a.tsx', "import { Button } from 'xantoom-design/react';\nimport { Tree } from './tree';"],
		['a.tsx', '<Card title="Logs" actions={<Button>flush</Button>}>\n\t<p>flush the queue</p>\n</Card>'],
		['a.tsx', 'const flush = () => {};\nreturn <Card title="A">a</Card>;'],
		['main.tsx', "import '@fontsource-variable/geist/wght.css';"],
		['a.tsx', '<div className="rounded-lg border">'],
		['a.css', ':root { --live: #e5262f; }'],
		['a.css', '.a { mask-image: linear-gradient(#000, transparent); color: oklch(0.6 0.1 var(--hue)); }'],
		['a.css', '/* was #ff0000, with transition: all */ .a { color: var(--x-fg); }'],
		['a.tsx', '<p className="text-sm text-fg-muted rounded-md transition-colors ms-2">MP4, WebM</p>'],
		['a.html', '<title>Streamers · Vixion</title>'],
		['messages/en.json', '{"pageTitle": "Streamers · Vixion"}'],
		['a.tsx', 'const title = `${name} · Vixion`;'],
		['a.html', '<p class="lead">A sentence that ends the section above.</p>\n<h2>Next</h2>'],
		['a.html', '<p data-code>404</p><h1>This page does not exist</h1>'],
		['a.tsx', '<span className="size-3 rounded-full bg-white" />'],
		['a.css', '.a { box-shadow: 0 0 0 4px var(--x-bg); background: var(--x-bg); }'],
		['a.css', '@font-face { font-family: Brand; font-weight: 100 900; } .a { font-weight: var(--x-weight-medium); }'],
		['a.tsx', '<b className="font-medium">a</b>'],
		['a.tsx', '<i className="border-l-2 border-t-2" />'],
		['a.tsx', '<a href="#feed">a</a>'],
		['a.tsx', '<dialog className="x-dialog">a</dialog>'],
		['a.ts', 'const ok = await confirm({ title });'],
		['a.css', '.a { --text-lg: initial; }'],
		['a.tsx', '<article className="text-lg">a</article>'],
		['a.css', '@theme { --text-muted: var(--x-fg-muted); --text-sm--line-height: 1.5rem; }'],
		['a.ts', "import { inter } from './inter-language';"],
		['messages/en.json', '{"range": "2010 - 2020", "word": "seamless_tile"}'],
		['a.tsx', "import { Tree } from './tree';"],
		['a.tsx', '<Tree nodes={pages} />'],
		['a.css', '.a { animation-delay: 400ms; }'],
	];
	for (const [file, text] of GOOD) test(`lets through ${text}`, () => expect(ids(file, text)).toEqual([]));

	test('an exception needs its reason', () => {
		expect(ids('a.css', '.a {\n\t/* x-lint-ignore raw-colour: the printer has no theme */\n\tcolor: #000;\n}')).toEqual([]);
		expect(ids('a.css', '.a {\n\t/* x-lint-ignore raw-colour: */\n\tcolor: #000;\n}')).toEqual(['raw-colour']);
		expect(ids('a.css', '.a {\n\t/* x-lint-ignore palette: wrong rule */\n\tcolor: #000;\n}')).toEqual(['raw-colour']);
	});

	test('gives the line, and says each fix once', () => {
		const found = lint('a.css', '.a {\n\tcolor: #111;\n\tbackground: #222;\n}');
		expect(found.map((f) => f.line)).toEqual([2, 3]);
		expect(report(found).match(/A raw colour/g)).toHaveLength(1);
	});

	test('every rule of the list has a case above', () => {
		const tried = new Set(BAD.map(([rule]) => rule));
		expect([...new Set(RULES.map((rule) => rule.id))].filter((id) => !tried.has(id))).toEqual([]);
	});

	test('the references its messages name exist', async () => {
		for (const [path] of RULES.flatMap((rule) => [...rule.fix.matchAll(/references\/[\w-]+\.md/g)]))
			expect([path, await Bun.file(`${import.meta.dir}/../skills/xantoom-design/${path}`).exists()]).toEqual([path, true]);
	});
});
