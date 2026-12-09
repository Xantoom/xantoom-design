// `xantoom-design audit [--from <version>] [--all]`: what a project has to change to follow the design system's latest
// version. Run it from the project, with the latest package: `bunx github:Xantoom/xantoom-design audit`. It reads the
// version the project installs, then prints as Markdown: what changed for apps since, what breaks today's rules, what
// the project still draws itself, and the stylesheets it loads for nothing. It changes nothing: references/updating.md
// says what to do with it.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { cwd } from 'node:process';
import { lintProject, report } from './lint.ts';

const ROOT = join(import.meta.dir, '..');
const read = (path: string): string => readFileSync(path, 'utf8');

const tracked = (root: string): string[] =>
	Bun.spawnSync(['git', '-C', root, 'ls-files', '--cached', '--others', '--exclude-standard']).stdout.toString().split('\n').filter((file) => file !== '' && existsSync(join(root, file)));

const parts = (version: string): number[] => version.replace(/^v/, '').split('.').map(Number);
/** Whether version `a` comes after `b`. */
export function after(a: string, b: string): boolean {
	const [x, y] = [parts(a), parts(b)];
	const at = x.findIndex((n, i) => n !== (y[i] ?? 0));
	return at >= 0 && (x[at] ?? 0) > (y[at] ?? 0);
}

/** The changelog's entries after `from`, newest first. */
export function changes(changelog: string, from: string): { version: string; text: string }[] {
	return changelog
		.split(/^## /m)
		.slice(1)
		.map((entry) => ({ version: entry.slice(0, entry.indexOf('\n')).trim(), text: entry.slice(entry.indexOf('\n')).trim() }))
		.filter(({ version }) => /^\d+\.\d+\.\d+$/.test(version) && after(version, from));
}

/** The version each of the project's manifests installs. */
function installed(root: string, files: readonly string[]): { file: string; version: string }[] {
	return files
		.filter((file) => basename(file) === 'package.json')
		.flatMap((file) => {
			const version = /"xantoom-design":\s*"[^"]*#v?(\d+\.\d+\.\d+)"/.exec(read(join(root, file)))?.[1];
			return version === undefined ? [] : [{ file, version }];
		});
}

/** Names of components the design system has; a file called so that never mentions it is probably a copy. */
const OWN = /^(?:site-?)?(?:header|footer|button|tooltip|dropdown|menu|modal|dialog|drawer|sheet|toasts?|toaster|select|combobox|switch|toggle|checkbox|radio|slider|tabs?|badge|avatar|spinner|skeleton|progress|accordion|pagination|breadcrumbs?|callout|alert|banner|empty(?:-?state)?|card|table|tree|kbd|command(?:-?palette)?|lang(?:uage)?-?(?:menu|switch)|theme-?(?:toggle|switch|cycle)|code-?block|number-?(?:field|input)|password-?input|color-?picker|file-?drop|drop-?zone)$/i;

const copies = (root: string, files: readonly string[]): string[] =>
	files.filter((file) => /\.(?:tsx|jsx|astro|vue|svelte)$/.test(file) && OWN.test(basename(file).replace(/\.\w+$/, '')) && !/xantoom-design|\bx-[a-z]+[\s"'`]/.test(read(join(root, file))));

/** The component families a project imports without using one of their classes, itself or through a React component. */
function idle(root: string, files: readonly string[]): string[] {
	const text = files.filter((file) => /\.(?:css|tsx?|jsx?|astro|html|vue|svelte|mdx)$/.test(file)).map((file) => read(join(root, file))).join('\n');
	const families = new Set([...text.matchAll(/@import\s+["']xantoom-design\/components\/([a-z]+)\.css/g)].map((m) => m[1] ?? ''));
	const index = read(join(ROOT, 'src/react/index.ts'));
	const react = readdirSync(join(ROOT, 'src/react'))
		.filter((file) => file.endsWith('.tsx'))
		.filter((file) => {
			const names = [...index.matchAll(new RegExp(String.raw`export \{([^}]+)\} from '\./${basename(file, '.tsx')}`, 'g'))].flatMap((m) => (m[1] ?? '').split(','));
			return names.some((name) => new RegExp(String.raw`\b${name.replace('type ', '').trim()}\b`).test(text));
		})
		.map((file) => read(join(ROOT, 'src/react', file)))
		.join('\n');
	return [...families].filter((family) => {
		const path = join(ROOT, `src/components/${family}.css`);
		if (!existsSync(path)) return false;
		const classes = new Set([...read(path).replaceAll(/\/\*[\s\S]*?\*\//g, '').matchAll(/(?:^|[\s,(}])\.(x-[\w-]+)/g)].map((m) => m[1] ?? ''));
		return ![...classes].some((name) => new RegExp(String.raw`(?<![\w-])${name}(?![\w-])`).test(`${text}\n${react}`));
	});
}

export function audit(root: string, from?: string, all = false): string {
	const { version } = JSON.parse(read(join(ROOT, 'package.json'))) as { version: string };
	const files = tracked(root);
	const found = installed(root, files);
	const oldest = from ?? found.map((f) => f.version).sort((a, b) => (after(a, b) ? 1 : -1))[0];
	const out: string[] = [`# Design system audit: ${basename(root)}`, ''];
	if (oldest === undefined) out.push(`The project does not install xantoom-design (latest: ${version}). See references/new-app.md, or pass --from.`);
	else out.push(`Installed: ${found.map((f) => `${f.version} (${f.file})`).join(', ') || oldest}. Latest: ${version}.`);

	const entries = oldest === undefined ? [] : changes(read(join(ROOT, 'CHANGELOG.md')), oldest);
	out.push('', '## Changed since', '');
	if (entries.length === 0) out.push('Nothing: the project is on the latest version.');
	for (const entry of entries) {
		// An entry written for apps says what they do; an older one is given whole.
		const apps = /\*\*In apps:\*\*([\s\S]*)$/.exec(entry.text)?.[1]?.trim();
		out.push(`### ${entry.version}`, '', apps ?? entry.text, '');
	}

	const { findings, files: count } = lintProject(root);
	const errors = findings.filter((f) => f.level === 'error').length;
	out.push('', `## Against today's rules (${count} files, ${errors} errors, ${findings.length - errors} advice)`, '', report(findings, all) || 'Nothing to fix.');

	const own = copies(root, files);
	out.push('', '## Drawn by the project, offered by the design system', '', ...(own.length > 0 ? own.map((file) => `- ${file}`) : ['Nothing found by name.']));
	const unused = idle(root, files);
	out.push('', '## Loaded for nothing', '', ...(unused.length > 0 ? unused.map((family) => `- components/${family}.css: none of its classes is used`) : ['Every imported family is used.']));
	out.push('', '## To check by eye', '', 'The rules no command can read: references/review.md, on each main page. Then follow references/updating.md.');
	return out.join('\n');
}

export function main(args: string[]): number {
	const at = args.indexOf('--from');
	console.log(audit(cwd(), at >= 0 ? args[at + 1] : undefined, args.includes('--all')));
	return 0;
}
