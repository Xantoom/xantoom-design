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
- `demo/` (`bun run demo`): the showcase, and what the skill's `pages.md` sends agents to read. `index.html` shows every
  whole page in miniature (live iframes). The whole pages (`library`, `streamer`, `editor`, `codex`, `settings`, `admin`,
  `pricing`, `sign-in`, `changelog`, `offline`, `404`), one app's theme each, hold their own CSS and script in the one file,
  and share `pages.js` (theme, language, logo). `components.html` is the catalogue: every class, `react.tsx` for every React
  component (bundled by `bundle.ts`), and `font.js`, a menu to compare fonts. `i18n.js` switches the language, `fr.js` holds
  the French. A new page joins `index.html` and the table of `pages.md`; its footer links only to these two.
- `demo/pictures/`: landscapes, faces and maps computed by a script, no one's work and nobody's face. Never a real
  channel's picture, a private app's asset or a generated image.
- Public demo: `bun run site` (`scripts/site.ts`) builds `site/` (ignored): every page of `demo/` with its stylesheet, the
  fonts, modules and pictures hashed under `/files/` (shown from the cache, checked behind: `_headers`), the theme script inline and React loaded
  near its section. CI deploys it from main to the `xantoom-design` Worker (`wrangler.jsonc`), at
  https://xantoom-design.xantoom.workers.dev, with the `CLOUDFLARE_API_TOKEN` secret.

## Rules

- Bun only, exact versions. `bun run check` must pass before every commit (build, lint, types, tests, `dist/` up to date).
- Types go through `bun check`, never `tsc`: the type checks in `lint` and the React declarations in `scripts/build.ts`.
- Change a token in `tokens/`, never in `src/tokens.css` or `dist/`.
- Every component change updates its family in `references/components/` and the demo. A new rule for apps goes in the
  lint when a command can see it (with a case in `test/lint.test.ts`), else once in the skill: in the reference it belongs
  to, never in two places.
  `test/demo.test.ts` fails when the demo misses a class of the reference, a React export, the current version or a
  French text for one of its English ones (add each new string to `demo/fr.js`, React strings through `t()`).
- `demo/library.html` follows the page of Vixion the user approved: it is the measure of the art direction. Change what it
  shows only when they ask.
- Keep to the tests' guards: logical properties, no `transition: all`, no raw colours in `src/`, `!important` only for
  `hidden`. No size budgets: the build prints each file's weight, and what a page does not need goes in an optional
  family or module.
- Before using a newer CSS or HTML feature, check its coverage against
  [references/browsers.md](skills/xantoom-design/references/browsers.md) and give it a fallback that leaves the page
  usable.
- Every changelog entry ends with `**In apps:**`: what an app changes to follow it, and the local copies it can delete
  ("Nothing to change." when so). The update audit reads that part, and a test holds it.
- No text in components: every label comes from the app.
- Every app keeps the signature's grounds: a theme never changes the background or text colours (tried in 0.32.0, rejected).
- Rejected designs, never propose them again: an `x-options` / segmented control variant where the chosen option is a
  raised or floating "pill" bubble (the joined cells with a thin divider and an accent-tinted choice stay).
- Release: bump `version` in `package.json`, the skill's metadata and the demo (badge and banner), update `CHANGELOG.md`,
  tag `vX.Y.Z`, push the tag, then `gh release create vX.Y.Z --title X.Y.Z` with that version's CHANGELOG entry as notes.
