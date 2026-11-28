// `bun run demo`: serves the repository so demo/index.html can load dist/ (PORT, default 4318).
// demo/react.js is demo/react.tsx, bundled on each request against dist/ (xantoom-design/react).
import { join, normalize } from 'node:path';

const ROOT = join(import.meta.dir, '..');

async function react(): Promise<Response> {
	const out = await Bun.build({
		entrypoints: [join(import.meta.dir, 'react.tsx')],
		target: 'browser',
		define: { 'process.env.NODE_ENV': '"development"' },
	});
	const [js] = out.outputs;
	if (!out.success || js === undefined) return new Response(out.logs.map(String).join('\n'), { status: 500 });
	return new Response(js, { headers: { 'content-type': 'text/javascript' } });
}

const server = Bun.serve({
	port: Number(Bun.env['PORT'] ?? 4318),
	fetch(request) {
		const path = normalize(decodeURIComponent(new URL(request.url).pathname));
		if (path === '/') return Response.redirect('/demo/', 302);
		if (path === '/demo/react.js') return react();
		const file = Bun.file(join(ROOT, path.endsWith('/') ? `${path}index.html` : path));
		return file.exists().then((ok) => (ok && !path.includes('..') ? new Response(file) : new Response('Not found', { status: 404 })));
	},
});
console.log(`http://localhost:${server.port}/demo/`);
