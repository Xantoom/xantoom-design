// `bun run demo`: serves the repository so demo/index.html can load dist/ (PORT, default 4318).
// demo/react.js is demo/react.tsx, bundled on each request (demo/bundle.ts).
import { join, normalize } from 'node:path';
import { bundleReact } from './bundle.ts';

const ROOT = join(import.meta.dir, '..');

const server = Bun.serve({
	port: Number(Bun.env['PORT'] ?? 4318),
	async fetch(request) {
		const path = normalize(decodeURIComponent(new URL(request.url).pathname));
		if (path === '/') return Response.redirect('/demo/', 302);
		if (path === '/demo/react.js')
			return bundleReact({ js: '../dist/xantoom.js', theme: '../dist/theme.js', i18n: './i18n.js' }, false).then(
				(js) => new Response(js, { headers: { 'content-type': 'text/javascript' } }),
				(error: unknown) => new Response(String(error), { status: 500 }),
			);
		const file = Bun.file(join(ROOT, path.endsWith('/') ? `${path}index.html` : path));
		return (await file.exists()) && !path.includes('..') ? new Response(file) : new Response('Not found', { status: 404 });
	},
});
console.log(`http://localhost:${server.port}/demo/`);
