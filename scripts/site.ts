// `bun run site`: the demo as a static site in site/, served by Cloudflare Workers (wrangler.jsonc).
// Every page gets one stylesheet, its theme script inline and module preloads; every asset a content hash in its
// name, so _headers can cache it for a year. React is fetched only when its section nears the screen.
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { bundle, transform } from 'lightningcss';
import { bundleReact } from '../demo/bundle.ts';

const ROOT = join(import.meta.dir, '..');
const DEMO = join(ROOT, 'demo');
const OUT = join(ROOT, 'site');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'assets'), { recursive: true });

const hash = (content: string | Uint8Array): string => new Bun.CryptoHasher('sha256').update(content).digest('hex').slice(0, 10);

/** Writes `content` to /assets/<name>-<hash><ext> and returns its URL. */
async function emit(name: string, content: string | Uint8Array): Promise<string> {
	const ext = extname(name);
	const file = `${basename(name, ext)}-${hash(content)}${ext}`;
	await Bun.write(join(OUT, 'assets', file), content);
	return `/assets/${file}`;
}

const emitted = new Map<string, Promise<string>>();
/** One emitted copy per source file. */
const asset = (path: string, content: () => Promise<string | Uint8Array>, name = basename(path)): Promise<string> => {
	let url = emitted.get(path);
	if (!url) emitted.set(path, (url = content().then((c) => emit(name, c))));
	return url;
};

/** A stylesheet of the page, its font files emitted and pointed at. */
async function stylesheet(path: string): Promise<string> {
	const css = await Bun.file(path).text();
	const fonts = [...css.matchAll(/url\((\.\/files\/[^)]+\.woff2)\)/g)];
	let out = css;
	for (const [match, file] of fonts) {
		const source = join(dirname(path), file ?? '');
		out = out.replace(match, `url(${await asset(source, async () => new Uint8Array(await Bun.file(source).arrayBuffer()))})`);
	}
	return out;
}

/** A module, minified, with its own imports already resolved by the caller. */
const minified = async (path: string, external: string[] = []): Promise<string> => {
	// `external` skips relative paths: a plugin keeps those imports as written (the caller points them at their asset).
	const keep: Bun.BunPlugin = {
		name: 'keep',
		setup: (build) => build.onResolve({ filter: /.*/ }, ({ path: p }) => (external.includes(p) ? { path: p, external: true } : undefined)),
	};
	const out = await Bun.build({ entrypoints: [path], minify: true, format: 'esm', target: 'browser', plugins: [keep] });
	const [js] = out.outputs;
	if (!out.success || js === undefined) throw new AggregateError(out.logs, `${path} failed`);
	return js.text();
};

// The modules a page imports, by the specifier it uses in demo/.
const modules: Record<string, () => Promise<string>> = {
	'../dist/xantoom.js': () => asset(join(ROOT, 'dist/xantoom.js'), () => Bun.file(join(ROOT, 'dist/xantoom.js')).text()),
	'../dist/extras.js': () => asset(join(ROOT, 'dist/extras.js'), () => Bun.file(join(ROOT, 'dist/extras.js')).text()),
	'../dist/theme.js': () => asset(join(ROOT, 'dist/theme.js'), () => Bun.file(join(ROOT, 'dist/theme.js')).text()),
	'../dist/brand.js': () => asset(join(ROOT, 'dist/brand.js'), () => Bun.file(join(ROOT, 'dist/brand.js')).text()),
	// The French, fetched by i18n.js only for a French page (and early by the page's head for a French visitor).
	'./fr.js': () => asset(join(DEMO, 'fr.js'), () => minified(join(DEMO, 'fr.js'))),
	'./i18n.js': () =>
		asset(join(DEMO, 'i18n.js'), async () => {
			const fr = await modules['./fr.js']!();
			return (await minified(join(DEMO, 'i18n.js'), ['./fr.js'])).replace(/(["'])\.\/fr\.js\1/g, `"${fr}"`);
		}),
	// The demo's font menu, shared by the index and the page types: each font's stylesheet (and its files) as an asset.
	'./font.js': () =>
		asset(join(DEMO, 'font.js'), async () => {
			let js = (await minified(join(DEMO, 'font.js'), ['./i18n.js'])).replace(/(["'])\.\/i18n\.js\1/g, `"${await modules['./i18n.js']!()}"`);
			const sheets = new Set([...js.matchAll(/\.\.\/node_modules\/(@fontsource-variable\/[\w-]+\/[\w-]+\.css)/g)].map(([, sheet]) => sheet ?? ''));
			if (sheets.size === 0) throw new Error('font.js: no font stylesheet found');
			for (const sheet of sheets) {
				const path = join(ROOT, 'node_modules', sheet);
				js = js.replaceAll(`../node_modules/${sheet}`, await asset(path, () => stylesheet(path), sheet.split('/').slice(1).join('-')));
			}
			return js;
		}),
	// What every page type shares (the theme switch, the language menu, the font switch, the logo), its imports pointed
	// at their assets.
	'./pages.js': () =>
		asset(join(DEMO, 'pages.js'), async () => {
			const shared = ['../dist/xantoom.js', '../dist/brand.js', '../dist/theme.js', './i18n.js', './font.js'];
			let js = await minified(join(DEMO, 'pages.js'), shared);
			for (const specifier of shared) js = js.replace(new RegExp(`(["'])${specifier.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}\\1`, 'g'), `"${await modules[specifier]!()}"`);
			return js;
		}),
	'./react.js': async () => {
		const shared = { js: await modules['../dist/xantoom.js']!(), theme: await modules['../dist/theme.js']!(), i18n: await modules['./i18n.js']!() };
		return asset(join(DEMO, 'react.tsx'), () => bundleReact(shared, true), 'react.js');
	},
};

/**
 * What the index's first screen (banner, bar, heading, buttons) needs, inlined so that screen paints from the first
 * round trip (about 14 KB): the full stylesheet's rules for the classes up to the end of the first section, in its order.
 * The full stylesheet follows and restates all of it in that order, so the cascade ends the same.
 */
async function firstScreen(html: string): Promise<string> {
	const entry = join(OUT, 'first-screen.css');
	const src = (file: string): string => `../src/${file}`;
	await Bun.write(
		entry,
		[
			'@layer x.reset, x.tokens, x.theme, x.base, x.layout, x.components, x.motion, x.utilities;',
			`@import "${src('tokens.css')}";`,
			`@import "${src('reset.css')}" layer(x.reset);`,
			`@import "${src('base.css')}" layer(x.base);`,
			`@import "${src('layout.css')}" layer(x.layout);`,
			`@import "${src('icons.css')}" layer(x.components);`,
			...['actions', 'forms', 'content', 'feedback', 'navigation', 'overlays', 'site'].map((f) => `@import "${src(`components/${f}.css`)}" layer(x.components);`),
			`@import "${src('motion.css')}" layer(x.motion);`,
			`@import "${src('utilities.css')}" layer(x.utilities);`,
		].join('\n'),
	);
	// Only the rules of the classes the first screen holds: a rule whose every selector names another x- class goes.
	const top = html.slice(0, html.indexOf('</section>'));
	const used = new Set([...top.matchAll(/class="([^"]+)"/g)].flatMap(([, list]) => (list ?? '').split(/\s+/)));
	const elsewhere = (selector: { type: string; name?: string }[]): boolean =>
		selector.some((part) => part.type === 'class' && part.name?.startsWith('x-') === true && !used.has(part.name));
	const bundled = bundle({ filename: entry, errorRecovery: false }).code;
	rmSync(entry);
	// A visitor on bundle() fails on the imports it rewrites: the bundled sheet goes through transform() instead.
	const { code } = transform({
		filename: 'first-screen.css',
		code: bundled,
		minify: true,
		visitor: {
			Rule: {
				style: (rule) => (rule.value.selectors.every((selector) => elsewhere(selector as { type: string; name?: string }[])) ? { type: 'ignored', value: null } : undefined),
			},
		},
	});
	const fonts = (await stylesheet(join(ROOT, 'node_modules/@fontsource-variable/google-sans-flex/rond.css'))).replace(/\/\*[\s\S]*?\*\//g, '');
	const themes = await Bun.file(join(ROOT, 'dist/themes/all.css')).text();
	return transform({ filename: 'first.css', code: Buffer.from(fonts + code.toString() + themes), minify: true }).code.toString();
}

async function page(name: string, split = false): Promise<void> {
	let html = await Bun.file(join(DEMO, name)).text();

	// The theme script runs before the first paint: inline, as the design system asks of apps.
	html = html.replace(/<script src="\.\.\/dist\/theme-head\.js"><\/script>/, `<script>${(await Bun.file(join(ROOT, 'dist/theme-head.js')).text()).trim()}</script>`);

	// One stylesheet for the page, in the order of its links.
	const links = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">\n?/g)];
	const css = (await Promise.all(links.map(([, href]) => stylesheet(join(DEMO, href ?? ''))))).join('\n');
	const cssUrl = await emit('site.css', css);
	const font = css.match(/url\((\/assets\/google-sans-flex-latin-rond-normal-[^)]+)\)/)?.[1];
	if (split) {
		// The sprite's symbols the first screen does not draw move to the end of the page, out of the first round trip.
		const sprite = html.match(/<svg width="0" height="0"[^>]*>\n?([\s\S]*?)<\/svg>/);
		const top = html.slice(0, html.indexOf('</section>'));
		if (sprite?.[1]) {
			const symbols = sprite[1].match(/<symbol[\s\S]*?<\/symbol>/g) ?? [];
			const shown = (symbol: string): boolean => top.includes(`href="#${symbol.match(/id="([^"]+)"/)?.[1]}"`);
			const later = symbols.filter((symbol) => !shown(symbol));
			html = html.replace(sprite[1], symbols.filter(shown).join('\n'));
			html = html.replace('</body>', `<svg width="0" height="0" style="position: absolute" aria-hidden="true">${later.join('')}</svg>\n</body>`);
		}
	}
	const fontLink = font ? `<link rel="preload" href="${font}" as="font" type="font/woff2" crossorigin>` : '';
	const head = split
		? [
				`<style>${await firstScreen(html)}</style>`,
				fontLink,
				// The rest without holding the paint; a French visitor's paint still waits for it, so the page never shows
				// in English before i18n.js translates it (the language script before has preloaded the French).
				`<script>if(document.querySelector('link[rel=modulepreload][href*="/fr-"]'))document.write('<link rel="stylesheet" href="${cssUrl}">')</script>`,
				`<link rel="preload" href="${cssUrl}" as="style" onload="this.onload=null;this.rel='stylesheet'">`,
				`<noscript><link rel="stylesheet" href="${cssUrl}"></noscript>`,
			]
		: [`<link rel="stylesheet" href="${cssUrl}">`, fontLink];
	links.forEach(([tag], i) => {
		html = html.replace(tag, i === 0 ? `${head.join('\n')}\n` : '');
	});

	// Modules by their hashed URLs; the ones the page imports at once are preloaded.
	const preload: string[] = [];
	for (const [specifier, url] of Object.entries(modules)) {
		const quoted = new RegExp(`(['"])${specifier.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}\\1`, 'g');
		if (!quoted.test(html)) continue;
		const target = await url();
		html = html.replace(quoted, `$1${target}$1`);
		// React and the French load on demand: never preloaded for every visitor.
		if (specifier !== './react.js' && specifier !== './fr.js') preload.push(`<link rel="modulepreload" href="${target}">`);
	}
	html = html.replace('</head>', `${preload.join('\n')}\n</head>`);

	// The page's own styles, minified.
	html = html.replace(/<style>([\s\S]*?)<\/style>/g, (_, code: string) => `<style>${transform({ filename: 'page.css', code: Buffer.from(code), minify: true }).code.toString()}</style>`);

	// Root-relative links, so the 404 page works at any path; comments and indentation go.
	html = html.replaceAll('href="favicon.svg', 'href="/favicon.svg');
	html = html.replace(/href="\.\/([\w-]*\.html)?"/g, (_, file: string | undefined) => `href="/${file ?? ''}"`);
	html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/^\s+/gm, '').replace(/\n{2,}/g, '\n');
	await Bun.write(join(OUT, name), html);
}

await page('index.html', true);
// The page types: every other page of the demo, 404.html among them.
for (const name of readdirSync(DEMO).filter((f) => f.endsWith('.html') && f !== 'index.html')) await page(name);
await Bun.write(join(OUT, 'favicon.svg'), Bun.file(join(DEMO, 'favicon.svg')));
await Bun.write(
	join(OUT, '_headers'),
	`/assets/*
  Cache-Control: public, max-age=31536000, immutable
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
`,
);
const files = [...new Bun.Glob('**/*').scanSync(OUT)];
console.log(`site/: ${files.length} files`);
