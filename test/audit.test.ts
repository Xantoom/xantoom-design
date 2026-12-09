// The update audit: what changed since a project's version, read from the changelog, and what the project holds itself.
import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, audit, changes } from '../scripts/audit.ts';

const changelog = await Bun.file(join(import.meta.dir, '../CHANGELOG.md')).text();
const { version } = (await Bun.file(join(import.meta.dir, '../package.json')).json()) as { version: string };

describe('audit', () => {
	test('orders versions by number', () => {
		expect(after('0.18.0', '0.9.0')).toBe(true);
		expect(after('1.0.0', '0.18.0')).toBe(true);
		expect(after('0.17.0', '0.17.0')).toBe(false);
		expect(after('0.9.8', '0.10.0')).toBe(false);
	});

	test('reads the entries after a version, newest first', () => {
		expect(changes('# Changelog\n\n## 0.3.0\n\n- c\n\n## 0.2.0\n\n- b\n\n## 0.1.0\n\n- a\n', '0.1.0')).toEqual([
			{ version: '0.3.0', text: '- c' },
			{ version: '0.2.0', text: '- b' },
		]);
	});

	test('the changelog starts at the current version and, since 0.18.0, says what apps do', () => {
		expect(/^## (\S+)/m.exec(changelog)?.[1]).toBe(version);
		for (const entry of changes(changelog, '0.17.0')) expect([entry.version, entry.text.includes('**In apps:**')]).toEqual([entry.version, true]);
	});

	describe('on a project', () => {
		let root = '';
		beforeAll(async () => {
			root = mkdtempSync(join(tmpdir(), 'xantoom-audit-'));
			Bun.spawnSync(['git', 'init', '-q', root]);
			await Bun.write(join(root, 'package.json'), '{ "dependencies": { "xantoom-design": "github:Xantoom/xantoom-design#v0.17.0" } }');
			await Bun.write(join(root, 'src/app.css'), '@import "xantoom-design/components/forms.css";\n@import "xantoom-design/components/data.css";\n.a { color: #ff0000; }');
			await Bun.write(join(root, 'src/Tooltip.tsx'), 'export const Tooltip = () => <span className="absolute">tip</span>;');
			await Bun.write(join(root, 'src/Page.tsx'), '<input className="x-input" />');
		});
		afterAll(() => {
			rmSync(root, { recursive: true, force: true });
		});

		test('reports the version, the broken rules, the copies and the idle families', () => {
			const text = audit(root);
			expect(text).toContain(`Installed: 0.17.0 (package.json). Latest: ${version}.`);
			expect(text).toContain('src/app.css:3');
			expect(text).toContain('- src/Tooltip.tsx');
			expect(text).toContain('components/data.css: none');
			expect(text).not.toContain('components/forms.css: none');
		});
	});
});
