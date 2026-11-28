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
  `xantoom-design` command (`skill`, `contrast`, `migrate`).
- `skills/xantoom-design/`: the cross-agent skill (Agent Skills format), installed on each machine by
  `xantoom-design skill`, never into projects. It ships apart from the CSS: either installs without the other.
- `demo/`: everything the design system offers on one page (`bun run demo`): `index.html` for the CSS and scripts,
  `react.tsx` (bundled by `serve.ts` on request) for every React component.

## Rules

- Bun only, exact versions. `bun run check` must pass before every commit (build, oxlint, tests, `dist/` up to date).
- Change a token in `tokens/`, never in `src/tokens.css` or `dist/`.
- Every component change updates `references/components.md` and the demo. Every new rule for apps goes in the skill.
  `test/demo.test.ts` fails when the demo misses a class of the reference, a React export or the current version.
- Keep to the tests' guards: logical properties, no `transition: all`, no raw colours in `src/`, `!important` only for
  `hidden`, size budgets (CSS < 12 KB brotli, JS < 4.5 KB, React < 10 KB, extras < 2 KB each, theme and head script < 0.5 KB).
- Before using a newer CSS or HTML feature, check its coverage against
  [references/browsers.md](skills/xantoom-design/references/browsers.md) and give it a fallback that leaves the page
  usable.
- No text in components: every label comes from the app.
- Rejected designs, never propose them again: an `x-options` / segmented control variant where the chosen option is a
  raised or floating "pill" bubble (the joined cells with a thin divider and an accent-tinted choice stay).
- Release: bump `version` in `package.json`, the skill's metadata and the demo (badge and banner), update `CHANGELOG.md`,
  tag `vX.Y.Z`, push the tag, then `gh release create vX.Y.Z --title X.Y.Z` with that version's CHANGELOG entry as notes.
