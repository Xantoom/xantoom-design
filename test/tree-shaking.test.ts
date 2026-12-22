// An app ships the components it uses and no others: the React build is one module, and a bundler must see through it.
import { expect, test } from 'bun:test';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = join(import.meta.dir, '..');
const bundled = async (code: string): Promise<string> => {
	const dir = mkdtempSync(join(tmpdir(), 'x-shake-'));
	try {
		const entry = join(dir, 'app.ts');
		await Bun.write(entry, code);
		const own: Record<string, string> = { js: 'dist/xantoom.js', react: 'dist/react.js', brand: 'dist/brand.js', flags: 'dist/flags.js', 'theme.js': 'dist/theme.js' };
		const out = await Bun.build({
			entrypoints: [entry],
			minify: true,
			external: ['react', 'react-dom', 'react/jsx-runtime'],
			plugins: [{ name: 'self', setup: (build) => void build.onResolve({ filter: /^xantoom-design\// }, ({ path }) => ({ path: join(ROOT, own[path.slice('xantoom-design/'.length)] ?? path), sideEffects: false }) as never) }],
		});
		return await out.outputs[0]!.text();
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
};

test('one component brings nothing of the others', async () => {
	const badge = await bundled("import { Mark } from 'xantoom-design/react'; console.log(Mark);");
	expect(badge).toContain('x-mark');
	for (const other of ['x-combobox', 'x-color', 'x-command', 'x-picture-card', 'x-table']) expect(badge).not.toContain(other);
	expect(badge.length).toBeLessThan((await bundled("import * as all from 'xantoom-design/react'; console.log(all);")).length / 10);
});
