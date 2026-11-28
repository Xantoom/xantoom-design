// Bundles demo/react.tsx for the demo server and the public site. The page loads xantoom.js, theme.js and the
// catalogue itself; the bundle imports those same files instead of carrying copies (one toaster, one tooltip).
import { join } from 'node:path';

/** Where the page serves the files the bundle shares with it. */
export interface Shared {
	js: string;
	theme: string;
	i18n: string;
}

export async function bundleReact(shared: Shared, production: boolean): Promise<string> {
	const urls: Record<string, string> = { 'xantoom-design/js': shared.js, 'xantoom-design/theme.js': shared.theme, './i18n.js': shared.i18n };
	const out = await Bun.build({
		entrypoints: [join(import.meta.dir, 'react.tsx')],
		target: 'browser',
		minify: production,
		define: { 'process.env.NODE_ENV': production ? '"production"' : '"development"' },
		plugins: [
			{
				name: 'shared',
				setup: (build) =>
					build.onResolve({ filter: /^(\.\/i18n\.js|xantoom-design\/(js|theme\.js))$/ }, ({ path }) => ({ path: urls[path] ?? path, external: true })),
			},
		],
	});
	const [js] = out.outputs;
	if (!out.success || js === undefined) throw new AggregateError(out.logs, 'demo bundle failed');
	return js.text();
}
