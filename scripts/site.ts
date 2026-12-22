// `bun run site`: the demo as a static site in site/, served by Cloudflare Workers (wrangler.jsonc).
// Every page gets one stylesheet, its theme script inline and module preloads; every asset a content hash in its
// name, so _headers can cache it for a year. React is fetched only when its section nears the screen.
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { transform } from 'lightningcss';
import { bundleReact } from '../demo/bundle.ts';

const ROOT = join(import.meta.dir, '..');
const DEMO = join(ROOT, 'demo');
const OUT = join(ROOT, 'site');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'files'), { recursive: true });

const hash = (content: string | Uint8Array): string => new Bun.CryptoHasher('sha256').update(content).digest('hex').slice(0, 10);

/** Writes `content` to /files/<name>-<hash><ext> and returns its URL. */
async function emit(name: string, content: string | Uint8Array): Promise<string> {
	const ext = extname(name);
	const file = `${basename(name, ext)}-${hash(content)}${ext}`;
	await Bun.write(join(OUT, 'files', file), content);
	return `/files/${file}`;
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
	// The catalogue's font menu: each font's stylesheet (and its files) as an asset.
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
	// What every page type shares (the theme switch, the language menu, the logo), its imports pointed
	// at their files.
	'./pages.js': () =>
		asset(join(DEMO, 'pages.js'), async () => {
			const shared = ['../dist/xantoom.js', '../dist/brand.js', '../dist/theme.js', './i18n.js'];
			let js = await minified(join(DEMO, 'pages.js'), shared);
			for (const specifier of shared) js = js.replace(new RegExp(`(["'])${specifier.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}\\1`, 'g'), `"${await modules[specifier]!()}"`);
			return js;
		}),
	'./react.js': async () => {
		const shared = { js: await modules['../dist/xantoom.js']!(), theme: await modules['../dist/theme.js']!(), i18n: await modules['./i18n.js']!() };
		return asset(join(DEMO, 'react.tsx'), async () => pictures(await bundleReact(shared, true)), 'react.js');
	},
};

/** Pictures of the demo (`./pictures/…`) in a page or a module, each pointed at its hashed asset. */
async function pictures(text: string): Promise<string> {
	let out = text;
	for (const [, file] of new Set([...text.matchAll(/\.\/pictures\/([\w-]+\.webp)/g)].map((m) => [m[0], m[1] ?? ''] as const))) {
		const path = join(DEMO, 'pictures', file);
		out = out.replaceAll(`./pictures/${file}`, await asset(path, async () => new Uint8Array(await Bun.file(path).arrayBuffer())));
	}
	return out;
}

async function page(name: string): Promise<void> {
	let html = await Bun.file(join(DEMO, name)).text();

	// The theme script runs before the first paint: inline, as the design system asks of apps.
	html = html.replace(/<script src="\.\.\/dist\/theme-head\.js"><\/script>/, `<script>${(await Bun.file(join(ROOT, 'dist/theme-head.js')).text()).trim()}</script>`);

	// One stylesheet for the page, in the order of its links.
	const links = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">\n?/g)];
	const css = (await Promise.all(links.map(([, href]) => stylesheet(join(DEMO, href ?? ''))))).join('\n');
	const cssUrl = await emit('site.css', css);
	const font = css.match(/url\((\/files\/geist-latin-wght-normal-[^)]+)\)/)?.[1];
	const fontLink = font ? `<link rel="preload" href="${font}" as="font" type="font/woff2" crossorigin>` : '';
	const head = [`<link rel="stylesheet" href="${cssUrl}">`, fontLink];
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

	html = await pictures(html);

	// The page's own styles, minified.
	html = html.replace(/<style>([\s\S]*?)<\/style>/g, (_, code: string) => `<style>${transform({ filename: 'page.css', code: Buffer.from(code), minify: true }).code.toString()}</style>`);

	// Root-relative links, so the 404 page works at any path; comments and indentation go.
	html = html.replaceAll('href="favicon.svg', 'href="/favicon.svg');
	html = html.replace(/href="\.\/([\w-]*\.html)?"/g, (_, file: string | undefined) => `href="/${file ?? ''}"`);
	html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/^\s+/gm, '').replace(/\n{2,}/g, '\n');
	await Bun.write(join(OUT, name), html);
}

for (const name of readdirSync(DEMO).filter((f) => f.endsWith('.html'))) await page(name);
await Bun.write(join(OUT, 'favicon.svg'), Bun.file(join(DEMO, 'favicon.svg')));
// Never `immutable`: the header goes on 404s too, and while a deployment spreads a new file answers 404 for some seconds. A
// browser would keep that answer for a year. This way it shows what it has at once, and checks behind.
await Bun.write(
	join(OUT, '_headers'),
	`/files/*
  Cache-Control: public, max-age=0, stale-while-revalidate=31536000
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
`,
);
const files = [...new Bun.Glob('**/*').scanSync(OUT)];
console.log(`site/: ${files.length} files`);
