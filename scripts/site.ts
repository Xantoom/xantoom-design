// `bun run site`: builds site/ for Cloudflare Workers (shadcn registry JSON at /r/*.json + lightweight theme showcase).
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { THEMES } from './build.ts';

const ROOT = join(import.meta.dir, '..');
const at = (...parts: string[]): string => join(ROOT, ...parts);

const HEADERS = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer

/r/*
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300
`;

async function main(): Promise<void> {
	rmSync(at('site'), { recursive: true, force: true });
	mkdirSync(at('site/r'), { recursive: true });
	mkdirSync(at('site/themes'), { recursive: true });

	cpSync(at('dist/r'), at('site/r'), { recursive: true });
	cpSync(at('dist/base.css'), at('site/base.css'));
	cpSync(at('dist/themes'), at('site/themes'), { recursive: true });
	cpSync(at('dist/theme-head.js'), at('site/theme-head.js'));
	cpSync(at('dist/theme.js'), at('site/theme.js'));

	const pkg = (await Bun.file(at('package.json')).json()) as { version: string };
	const themeButtons = THEMES.map(
		(name) => `<button type="button" data-pick="${name}">${name}</button>`,
	).join('\n\t\t\t');

	const html = `<!doctype html>
<html lang="en" data-x-theme="xantoom">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<meta name="color-scheme" content="light dark" />
	<meta name="theme-color" content="#e6e9ef" media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content="#181926" media="(prefers-color-scheme: dark)" />
	<script src="/theme-head.js"></script>
	<title>Xantoom Design System v${pkg.version}</title>
	<link rel="stylesheet" href="/base.css" />
	<link rel="stylesheet" href="/themes/all.css" />
	<style>
		body { margin: 0; padding: 3rem 1.5rem; max-width: 56rem; margin-inline: auto; line-height: 1.5; }
		header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: 2.5rem; }
		h1 { font-size: 1.75rem; font-weight: 600; margin: 0; letter-spacing: -0.02em; }
		.muted { color: var(--muted-foreground); font-size: 0.9375rem; margin: 0.35rem 0 0; }
		.bar { display: flex; flex-wrap: wrap; gap: 0.5rem; }
		button { font: inherit; font-size: 0.875rem; padding: 0.45rem 0.8rem; border-radius: var(--radius); border: 1px solid var(--border); background: var(--card); color: var(--foreground); cursor: pointer; }
		button[aria-pressed="true"] { background: var(--primary); color: var(--primary-foreground); border-color: transparent; font-weight: 500; }
		.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 1rem; margin: 2rem 0; }
		.card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.25rem; }
		.card h2 { font-size: 1rem; font-weight: 600; margin: 0 0 0.35rem; }
		.swatch { height: 2.25rem; border-radius: calc(var(--radius) - 2px); margin-bottom: 0.75rem; }
		pre { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 1rem 1.25rem; overflow-x: auto; font-family: var(--font-mono); font-size: 0.8125rem; }
	</style>
</head>
<body>
	<header>
		<div>
			<h1>Xantoom Design System <span class="muted">v${pkg.version}</span></h1>
			<p class="muted">Catppuccin + Geist tokens for shadcn/ui (Base UI + Tailwind v4), per-app themes, brand SVGs, and registry.</p>
		</div>
		<div class="bar">
			${themeButtons}
			<button type="button" id="mode">Theme</button>
		</div>
	</header>

	<div class="grid">
		<section class="card">
			<div class="swatch" style="background: var(--primary)"></div>
			<h2>Primary &amp; accent</h2>
			<p class="muted">Each app keeps shared Catppuccin surfaces and changes its accent, corners, and ratio.</p>
		</section>
		<section class="card">
			<div class="swatch" style="background: var(--brand-gradient)"></div>
			<h2>Brand gradient</h2>
			<p class="muted">Reserved for logos and primary focus points, never backgrounds or body text.</p>
		</section>
		<section class="card">
			<div class="swatch" style="background: var(--secondary); border: 1px solid var(--border)"></div>
			<h2>Shadcn Registry</h2>
			<p class="muted">Hosted at <code>/r/registry.json</code> with Base UI components ready for <code>shadcn add</code>.</p>
		</section>
	</div>

	<pre>bun add github:Xantoom/xantoom-design#v${pkg.version}
bunx shadcn add https://xantoom-design.xantoom.workers.dev/r/theme-toggle.json</pre>

	<script type="module">
		import { cycleTheme, storedTheme } from '/theme.js';
		const root = document.documentElement;
		const picks = [...document.querySelectorAll('[data-pick]')];
		const sync = (name) => {
			root.setAttribute('data-x-theme', name);
			for (const b of picks) b.setAttribute('aria-pressed', String(b.dataset.pick === name));
		};
		for (const b of picks) b.addEventListener('click', () => sync(b.dataset.pick));
		sync('xantoom');
		const mode = document.getElementById('mode');
		const label = (c) => (mode.textContent = 'Mode: ' + c);
		label(storedTheme());
		mode.addEventListener('click', () => label(cycleTheme()));
	</script>
</body>
</html>
`;

	await Bun.write(at('site/index.html'), html);
	await Bun.write(at('site/_headers'), HEADERS);
	console.log('site/ built with registry at /r/*.json');
}

if (import.meta.main) await main();
