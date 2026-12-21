// `xantoom-design visual <url>`: capture a fast visual matrix (phone & wide × light & dark) and check real layout
// metrics (horizontal overflow, broken images, fonts, page errors) using `agent-browser` over CDP.
//
// Intended for local agent-driven visual verification during development, never as a CI screenshot suite.
import { existsSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pid } from 'node:process';

export interface Viewport {
	name: string;
	width: number;
	height: number;
}

export interface VisualOptions {
	url: string;
	outDir: string;
	viewports: Viewport[];
	themes: string[];
	full: boolean;
	baselineDir?: string;
	json: boolean;
	session: string;
}

export interface StateMetrics {
	vw: number;
	scrollW: number;
	overflowX: boolean;
	offender: string | null;
	fonts: string;
	brokenImages: number;
}

export interface StateResult {
	name: string;
	viewport: Viewport;
	theme: string;
	screenshot: string;
	metrics: StateMetrics;
	diff?: string;
}

export interface VisualReport {
	url: string;
	outDir: string;
	elapsedMs: number;
	states: StateResult[];
	pageErrors: string[];
	ok: boolean;
}

export const DEFAULT_VIEWPORTS: readonly Viewport[] = [
	{ name: 'phone', width: 360, height: 800 },
	{ name: 'wide', width: 1440, height: 900 },
];

export const DEFAULT_THEMES: readonly string[] = ['light', 'dark'];

/** Parse a comma-separated list of `name=WxH` (or `WxH`) viewport specs. */
export function parseViewports(spec: string): Viewport[] {
	const items = spec
		.split(',')
		.map((part) => part.trim())
		.filter(Boolean);
	if (items.length === 0) throw new Error('Expected at least one viewport (e.g. phone=360x800,wide=1440x900).');
	return items.map((item) => {
		const match = /^(?:([a-zA-Z0-9_-]+)=)?(\d+)x(\d+)$/.exec(item);
		if (!match) throw new Error(`Invalid viewport "${item}". Use name=WxH (e.g. phone=360x800).`);
		const width = Number(match[2]);
		const height = Number(match[3]);
		if (width < 100 || height < 100) throw new Error(`Viewport "${item}" is too small.`);
		return { name: match[1] ?? `${width}x${height}`, width, height };
	});
}

/** Parse CLI arguments for `xantoom-design visual`. */
export function parseArgs(args: readonly string[]): VisualOptions | { help: true } {
	let url = '';
	let outDir = '';
	let viewports: Viewport[] = [...DEFAULT_VIEWPORTS];
	let themes: string[] = [...DEFAULT_THEMES];
	let full = false;
	let baselineDir: string | undefined;
	let json = false;
	let session = `xantoom-visual-${pid}`;

	for (let i = 0; i < args.length; i++) {
		const arg = args[i] ?? '';
		if (arg === '-h' || arg === '--help') return { help: true };
		if (arg === '--full') {
			full = true;
			continue;
		}
		if (arg === '--json') {
			json = true;
			continue;
		}
		const next = (): string => {
			const value = args[++i];
			if (!value) throw new Error(`Missing value after ${arg}.`);
			return value;
		};
		if (arg === '--out') {
			outDir = next();
		} else if (arg === '--viewports') {
			viewports = parseViewports(next());
		} else if (arg === '--themes') {
			themes = next()
				.split(',')
				.map((t) => t.trim())
				.filter(Boolean);
			if (themes.length === 0) throw new Error('Expected at least one theme (light, dark).');
		} else if (arg === '--baseline') {
			baselineDir = next();
		} else if (arg === '--session') {
			session = next();
		} else if (arg.startsWith('-')) {
			throw new Error(`Unknown option: ${arg}`);
		} else if (!url) {
			url = arg;
		} else {
			throw new Error(`Unexpected argument: ${arg}`);
		}
	}

	if (!url) throw new Error('Missing <url>. Usage: xantoom-design visual <url> [options]');
	return { url, outDir, viewports, themes, full, baselineDir, json, session };
}

/** Format a visual report as concise human- and agent-readable text. */
export function formatReport(report: VisualReport): string {
	const lines: string[] = [
		`Visual check: ${report.url} (${report.elapsedMs} ms)`,
		`Output: ${report.outDir}`,
		'',
	];
	for (const state of report.states) {
		const issues: string[] = [];
		if (state.metrics.overflowX) {
			const who = state.metrics.offender ? ` (${state.metrics.offender})` : '';
			issues.push(`overflowX ${state.metrics.scrollW}px > ${state.metrics.vw}px${who}`);
		}
		if (state.metrics.brokenImages > 0) issues.push(`${state.metrics.brokenImages} broken image(s)`);
		if (state.metrics.fonts !== 'loaded') issues.push(`fonts=${state.metrics.fonts}`);
		const status = issues.length === 0 ? 'OK' : `FAIL: ${issues.join(', ')}`;
		lines.push(`- ${state.name} (${state.viewport.width}x${state.viewport.height}, ${state.theme}): ${status}`);
		lines.push(`  ${state.screenshot}`);
		if (state.diff) lines.push(`  diff: ${state.diff}`);
	}
	if (report.pageErrors.length > 0) {
		lines.push('', 'Page errors:');
		for (const err of report.pageErrors) lines.push(`- ${err}`);
	}
	return lines.join('\n');
}

const METRICS_EXPR = `JSON.stringify((() => {
	const vw = window.innerWidth;
	const scrollW = document.documentElement.scrollWidth;
	let offender = null;
	if (scrollW > vw) {
		let maxRight = vw;
		for (const el of document.querySelectorAll('*')) {
			const r = el.getBoundingClientRect().right;
			if (r > maxRight + 0.5) {
				maxRight = r;
				const id = el.id ? '#' + el.id : '';
				const cls = typeof el.className === 'string' && el.className.trim()
					? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.')
					: '';
				offender = el.tagName.toLowerCase() + id + cls;
			}
		}
	}
	return {
		vw,
		scrollW,
		overflowX: scrollW > vw,
		offender,
		fonts: document.fonts ? document.fonts.status : 'unknown',
		brokenImages: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).length,
	};
})())`;

function runAgentBrowser(session: string, args: readonly string[]): string {
	const proc = Bun.spawnSync(['agent-browser', '--session', session, ...args], {
		stdout: 'pipe',
		stderr: 'pipe',
	});
	if (proc.exitCode !== 0) {
		const err = proc.stderr.toString().trim() || proc.stdout.toString().trim();
		throw new Error(`agent-browser ${args[0] ?? ''} failed: ${err}`);
	}
	return proc.stdout.toString().trim();
}

/** Run the visual matrix against a live URL using `agent-browser`. */
export function runVisual(options: VisualOptions): VisualReport {
	if (!Bun.which('agent-browser')) {
		throw new Error(
			'agent-browser is not installed on PATH. Install it with: bun add -g agent-browser && agent-browser install',
		);
	}

	const outDir = options.outDir || mkdtempSync(join(tmpdir(), 'xantoom-visual-'));
	mkdirSync(outDir, { recursive: true });

	const start = performance.now();
	const states: StateResult[] = [];
	const pageErrors: string[] = [];

	try {
		runAgentBrowser(options.session, ['open', options.url]);
		runAgentBrowser(options.session, ['wait', '--load', 'networkidle']);

		for (const viewport of options.viewports) {
			runAgentBrowser(options.session, ['set', 'viewport', String(viewport.width), String(viewport.height)]);
			for (const theme of options.themes) {
				const name = `${viewport.name}-${theme}`;
				const mediaTheme = theme === 'dark' ? 'dark' : 'light';
				runAgentBrowser(options.session, ['set', 'media', mediaTheme, 'reduced-motion']);
				runAgentBrowser(options.session, [
					'eval',
					`localStorage.setItem('x-theme', ${JSON.stringify(theme)}); document.documentElement.dataset.theme = ${JSON.stringify(theme)}; document.documentElement.style.colorScheme = ${JSON.stringify(mediaTheme)};`,
				]);
				runAgentBrowser(options.session, ['eval', 'new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))']);

				const screenshot = join(outDir, `${name}.png`);
				const shotArgs = options.full ? ['screenshot', '--full', screenshot] : ['screenshot', screenshot];
				runAgentBrowser(options.session, shotArgs);

				const raw = runAgentBrowser(options.session, ['eval', METRICS_EXPR]);
				// `agent-browser eval` prints a JSON string literal when the expression returns a string.
				const decoded = raw.startsWith('"') ? (JSON.parse(raw) as string) : raw;
				const metrics = JSON.parse(decoded) as StateMetrics;

				let diff: string | undefined;
				if (options.baselineDir) {
					const baseFile = join(options.baselineDir, `${name}.png`);
					if (existsSync(baseFile)) {
						const diffOut = join(outDir, `${name}.diff.png`);
						diff = runAgentBrowser(options.session, ['diff', 'screenshot', '--baseline', baseFile, '--output', diffOut]);
					} else {
						diff = `baseline missing (${baseFile})`;
					}
				}

				states.push({ name, viewport, theme, screenshot, metrics, diff });
			}
		}

		const errorsText = runAgentBrowser(options.session, ['errors']);
		if (errorsText) {
			for (const line of errorsText.split('\n').map((l) => l.trim()).filter(Boolean)) {
				pageErrors.push(line);
			}
		}
	} finally {
		Bun.spawnSync(['agent-browser', '--session', options.session, 'close'], { stdout: 'ignore', stderr: 'ignore' });
	}

	const elapsedMs = Math.round(performance.now() - start);
	const ok =
		pageErrors.length === 0 &&
		states.every((s) => !s.metrics.overflowX && s.metrics.brokenImages === 0);

	return { url: options.url, outDir, elapsedMs, states, pageErrors, ok };
}

const HELP = `Usage: xantoom-design visual <url> [options]

Capture phone & wide × light & dark screenshots and check horizontal overflow,
fonts, broken images and page errors via agent-browser (CDP).

Options:
  --out <dir>          Output directory for PNGs (default: temp dir)
  --viewports <list>   Comma-separated name=WxH list (default: phone=360x800,wide=1440x900)
  --themes <list>      Comma-separated themes (default: light,dark)
  --full               Capture full-page screenshots
  --baseline <dir>     Compare each state against PNGs in <dir>
  --session <name>     Isolated agent-browser session name
  --json               Print JSON report`;

/** CLI entrypoint. */
export function main(args: readonly string[]): number {
	try {
		const parsed = parseArgs(args);
		if ('help' in parsed) {
			console.log(HELP);
			return 0;
		}
		const report = runVisual(parsed);
		console.log(parsed.json ? JSON.stringify(report, null, 2) : formatReport(report));
		return report.ok ? 0 : 1;
	} catch (err) {
		console.error(err instanceof Error ? err.message : String(err));
		return 1;
	}
}
