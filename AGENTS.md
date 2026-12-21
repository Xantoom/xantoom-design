# Xantoom design system: agent guide

This repository is the design system itself. Its rules for apps are in
[skills/xantoom-design/SKILL.md](skills/xantoom-design/SKILL.md); read them first, since the design system follows
them too.

## Layout

- `tokens/`: DTCG 2025.10 tokens, the source of truth. `xantoom.tokens.json` is the signature; `themes/` holds one
  file per app.
- `src/`: CSS by layer (`reset`, `base`, `layout`, `components/*`, `motion`, `utilities`), plus `xantoom.js`.
  `src/tokens.css` is generated.
- `dist/`: built output (committed: projects install this repository as a git dependency, with no build step).
- `scripts/build.ts`: tokens to CSS, then the lightningcss bundle and the minified script. `scripts/cli.ts` is the
  `xantoom-design` command (`skill`, `contrast`, `migrate`, `lint`, `audit`, `visual`). `scripts/lint.ts` holds the rules a command can
  see, checked here too; `scripts/audit.ts` compares a project with the latest version, from `CHANGELOG.md`; `scripts/visual.ts` captures a local phone/wide × light/dark matrix and checks overflow/images/errors via `agent-browser`.
- `skills/xantoom-design/`: the cross-agent skill (Agent Skills format), installed on each machine by
  `xantoom-design skill`, never into projects. It ships apart from the CSS: either installs without the other.
- `demo/`: everything the design system offers on one page (`bun run demo`): `index.html` for the CSS and scripts,
  `react.tsx` for every React component (bundled by `bundle.ts`), `i18n.js` for the language switch and `fr.js` for
  the French, loaded only for French readers. The other pages are page types, one whole screen each in its app's theme,
  sharing `pages.js` (theme switch, language menu, logo). `font.js` adds a menu to every page's bar to compare
  Geist with other free fonts (devDependencies, loaded once chosen) and the system's and the browser's fonts. A new page joins the footer of every other one and the
  catalogue's list.
- Public demo: `bun run site` (`scripts/site.ts`) builds `site/` (ignored): every page of `demo/`
  with one hashed stylesheet each, the fonts and modules hashed under `/assets/` (cached a year by `_headers`), the
  theme script inline and React loaded near its section. CI deploys it from main to the `xantoom-design` Worker
  (`wrangler.jsonc`), at https://xantoom-design.xantoom.workers.dev, with the `CLOUDFLARE_API_TOKEN` secret.

## Rules

- Bun only, exact versions. `bun run check` must pass before every commit (build, lint, types, tests, `dist/` up to date).
- Types go through `bun check`, never `tsc`: the type checks in `lint` and the React declarations in `scripts/build.ts`.
- Change a token in `tokens/`, never in `src/tokens.css` or `dist/`.
- Every component change updates its family in `references/components/` and the demo. A new rule for apps goes in the
  lint when a command can see it (with a case in `test/lint.test.ts`), else once in the skill: in the reference it belongs
  to, never in two places.
  `test/demo.test.ts` fails when the demo misses a class of the reference, a React export, the current version or a
  French text for one of its English ones (add each new string to `demo/fr.js`, React strings through `t()`).
- Keep to the tests' guards: logical properties, no `transition: all`, no raw colours in `src/`, `!important` only for
  `hidden`. No size budgets: the build prints each file's weight, and what a page does not need goes in an optional
  family or module.
- Before using a newer CSS or HTML feature, check its coverage against
  [references/browsers.md](skills/xantoom-design/references/browsers.md) and give it a fallback that leaves the page
  usable.
- Every changelog entry ends with `**In apps:**`: what an app changes to follow it, and the local copies it can delete
  ("Nothing to change." when so). The update audit reads that part, and a test holds it.
- No text in components: every label comes from the app.
- Rejected designs, never propose them again: an `x-options` / segmented control variant where the chosen option is a
  raised or floating "pill" bubble (the joined cells with a thin divider and an accent-tinted choice stay).
- Release: bump `version` in `package.json`, the skill's metadata and the demo (badge and banner), update `CHANGELOG.md`,
  tag `vX.Y.Z`, push the tag, then `gh release create vX.Y.Z --title X.Y.Z` with that version's CHANGELOG entry as notes.
