// `bun run site`: the demo as a static site in site/ (served by Cloudflare Workers, see wrangler.jsonc).
// The page is demo/index.html with dist/ beside it instead of above it.
import { mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { bundleReact } from '../demo/bundle.ts';

const ROOT = join(import.meta.dir, '..');
const OUT = join(ROOT, 'site');
const at = (path: string): string => join(ROOT, path);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const page = await Bun.file(at('demo/index.html')).text();
const used = new Set([...page.matchAll(/\.\.\/dist\/([\w./-]+\.(?:css|js))/g)].map((m) => m[1] ?? ''));
for (const file of used) {
	mkdirSync(dirname(join(OUT, 'dist', file)), { recursive: true });
	await Bun.write(join(OUT, 'dist', file), Bun.file(at(`dist/${file}`)));
}
await Bun.write(join(OUT, 'index.html'), page.replaceAll('../dist/', './dist/'));
await Bun.write(join(OUT, 'i18n.js'), Bun.file(at('demo/i18n.js')));
await Bun.write(join(OUT, 'favicon.svg'), Bun.file(at('demo/favicon.svg')));
await Bun.write(join(OUT, 'react.js'), await bundleReact('./dist', true));
console.log(`site/: index.html, react.js, i18n.js, favicon.svg and ${used.size} files of dist/`);
