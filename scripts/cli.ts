#!/usr/bin/env bun
// The `xantoom-design` command.
//
//   xantoom-design skill [--force]   installs the agent skill (~/.claude/skills and ~/.agents/skills)
//   xantoom-design contrast …        checks a theme's WCAG AA contrast (scripts/contrast.ts)
//   xantoom-design visual <url> …    captures phone/wide × light/dark screenshots and checks overflow via agent-browser
import { cpSync, lstatSync, mkdirSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { argv, exit } from 'node:process';

const NAME = 'xantoom-design';
const [command, ...args] = argv.slice(2);

if (command === 'contrast') {
	const { main } = await import('./contrast.ts');
	exit(await main(args));
}

if (command === 'visual') {
	const { main } = await import('./visual.ts');
	exit(await main(args));
}

if (command === 'skill') {
	const source = join(import.meta.dir, '..', 'skills', NAME);
	for (const root of [join(homedir(), '.claude', 'skills'), join(homedir(), '.agents', 'skills')]) {
		const target = join(root, NAME);
		let link = false;
		try {
			link = lstatSync(target).isSymbolicLink();
		} catch {
			// Not installed yet.
		}
		if (link && !args.includes('--force')) {
			console.log(`${target}: a link to a checkout, left as it is`);
			continue;
		}
		rmSync(target, { recursive: true, force: true });
		mkdirSync(root, { recursive: true });
		cpSync(source, target, { recursive: true });
		console.log(`${target}: installed`);
	}
	exit(0);
}

console.error(`Usage: ${NAME} skill [--force] | contrast … | visual <url> [options]`);
exit(command ? 1 : 0);
