// Bundles demo/react.tsx for the demo server and the public site. The page loads xantoom.js, theme.js and the
// catalogue itself; the bundle imports those same files instead of carrying copies (one toaster, one tooltip).
import { join } from 'node:path';

/** `dist` is the URL of dist/ as seen from the page. */
export async function bundleReact(dist: string, production: boolean): Promise<string> {
	const shared: Record<string, string> = {
		'./i18n.js': './i18n.js',
		'xantoom-design/js': `${dist}/xantoom.js`,
		'xantoom-design/theme.js': `${dist}/theme.js`,
	};
	const out = await Bun.build({
		entrypoints: [join(import.meta.dir, 'react.tsx')],
		target: 'browser',
		minify: production,
		define: { 'process.env.NODE_ENV': production ? '"production"' : '"development"' },
		plugins: [
			{
				name: 'shared',
				setup: (build) =>
					build.onResolve({ filter: /^(\.\/i18n\.js|xantoom-design\/(js|theme\.js))$/ }, ({ path }) => ({ path: shared[path] ?? path, external: true })),
			},
		],
	});
	const [js] = out.outputs;
	if (!out.success || js === undefined) throw new AggregateError(out.logs, 'demo bundle failed');
	return js.text();
}
